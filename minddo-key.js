'use strict';

const fs = require('node:fs');
const path = require('node:path');

// Node does not need dotenv for this small helper. Load the local .env file
// without overwriting environment variables supplied by the host.
function loadEnvFile(filePath = path.join(__dirname, '.env')) {
  if (!fs.existsSync(filePath)) return;

  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const separator = trimmed.indexOf('=');
    if (separator < 1) continue;

    const name = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
    if (!process.env[name]) process.env[name] = value;
  }
}

// Local development may use .env. Vercel must use only its environment
// variables, so do not read a file in the hosted function.
if (!process.env.VERCEL) loadEnvFile();

let cachedKey = null;
let cachedExpiresAt = 0;
let lookupInFlight = null;

class MindDoKeyError extends Error {
  constructor(message, fix, status) {
    super(message);
    this.name = 'MindDoKeyError';
    this.fix = fix || 'Check the MindDo configuration and server logs.';
    this.status = status;
  }
}

function expiryToMilliseconds(expiresAt) {
  if (typeof expiresAt === 'number' && Number.isFinite(expiresAt)) {
    return expiresAt < 1e12 ? expiresAt * 1000 : expiresAt;
  }

  const parsed = Date.parse(String(expiresAt || ''));
  return Number.isFinite(parsed) ? parsed : 0;
}

function isCachedKeyUsable() {
  return Boolean(cachedKey) && Date.now() < cachedExpiresAt;
}

async function requestNewKey() {
  const keygenUrl = String(process.env.KEYGEN_URL || '').replace(/\/+$/, '');
  const keygenToken = String(process.env.KEYGEN_TOKEN || '');

  if (!keygenUrl || keygenUrl === 'paste-here' || !keygenToken || keygenToken === 'paste-here') {
    throw new MindDoKeyError(
      'The AI key service is not configured yet.',
      'Fill in KEYGEN_URL and KEYGEN_TOKEN in the server .env file, then restart the server.'
    );
  }

  let response;
  try {
    response = await fetch(`${keygenUrl}/api/lookup-key`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${keygenToken}`,
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    throw new MindDoKeyError(
      'The AI key service could not be reached.',
      error.message || 'Check the server network connection and KEYGEN_URL.'
    );
  }

  let body = {};
  try {
    body = await response.json();
  } catch {
    throw new MindDoKeyError(
      'The AI key service returned an invalid response.',
      `Expected JSON from ${keygenUrl}/api/lookup-key.`,
      response.status
    );
  }

  if (!response.ok || body.error) {
    const message = body.error?.message || `The AI key service returned HTTP ${response.status}.`;
    const fix = body.error?.fix || 'Check the MindDo service configuration and server logs.';
    console.error(`[MindDo] ${fix}`);
    // Do not retry lookup failures. The caller gets the safe message once.
    throw new MindDoKeyError(message, fix, response.status);
  }

  const expiresAt = expiryToMilliseconds(body.expiresAt);
  if (!body.apiKey || !expiresAt) {
    const message = 'The AI key service returned an incomplete key response.';
    const fix = 'Make sure the response contains apiKey and a valid expiresAt value.';
    console.error(`[MindDo] ${fix}`);
    throw new MindDoKeyError(message, fix, response.status);
  }

  cachedKey = body.apiKey;
  cachedExpiresAt = expiresAt;
  return cachedKey;
}

/**
 * Get the server-side AI key. The browser must never call this function.
 * A cached key is reused until expiresAt; a forced refresh is used after a
 * provider rejects the current key.
 */
async function getKey({ forceRefresh = false } = {}) {
  if (!forceRefresh && isCachedKeyUsable()) return cachedKey;

  // Share one lookup when several server requests arrive at the same time.
  if (!lookupInFlight) {
    lookupInFlight = requestNewKey().finally(() => {
      lookupInFlight = null;
    });
  }

  return lookupInFlight;
}

function isOpenAIKeyRejected(error) {
  const status = Number(error?.status || error?.response?.status || 0);
  const code = String(error?.code || error?.error?.code || '').toLowerCase();
  const message = String(error?.message || '').toLowerCase();
  return [401, 403].includes(status)
    || /invalid_api_key|incorrect_api_key|invalid api key|expired api key|revoked api key|unauthorized/.test(`${code} ${message}`);
}

/**
 * Run one server-side AI request. If OpenAI rejects the cached key, get one
 * fresh key and retry the request exactly once. Other errors are not retried.
 */
async function withApiKey(request) {
  let apiKey = await getKey();

  try {
    return await request(apiKey);
  } catch (error) {
    if (!isOpenAIKeyRejected(error)) throw error;

    cachedKey = null;
    cachedExpiresAt = 0;
    apiKey = await getKey({ forceRefresh: true });
    return request(apiKey);
  }
}

/**
 * Convert a server error to the only error shape the page should receive.
 * The fix stays in the server log and is intentionally not sent to the page.
 */
function clientError(error) {
  if (error?.fix) console.error(`[MindDo] ${error.fix}`);
  return { error: { message: error?.message || 'The AI request could not be completed.' } };
}

module.exports = {
  MindDoKeyError,
  clientError,
  getKey,
  withApiKey
};
