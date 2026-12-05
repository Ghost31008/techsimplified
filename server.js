'use strict';

const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { clientError, withApiKey } = require('./minddo-key');

const PORT = Number(process.env.PORT || 5500);
const OPENAI_URL = process.env.OPENAI_URL || 'https://api.openai.com/v1/chat/completions';
const MAX_BODY_SIZE = 16 * 1024;

function projectFile(fileName) {
  const workingDirectoryPath = path.join(process.cwd(), fileName);
  return fs.existsSync(workingDirectoryPath) ? workingDirectoryPath : path.join(__dirname, fileName);
}

function readAiInstructions() {
  const brief = fs.readFileSync(projectFile('BRIEF.md'), 'utf8');
  const match = brief.match(/## My AI[’']s instructions\s*([\s\S]*?)(?=\r?\n## |$)/i);
  if (!match) throw new Error('BRIEF.md is missing the My AI’s instructions section.');
  return match[1].trim();
}

function readModelFromNotes() {
  try {
    const notes = fs.readFileSync(projectFile('NOTES.md'), 'utf8');
    return notes.match(/(?:Available OpenAI model containing ["']luna["']|The model is)\s*:?\s*`([^`]+)`/i)?.[1] || 'gpt-5.6-luna';
  } catch {
    return 'gpt-5.6-luna';
  }
}

const AI_INSTRUCTIONS = readAiInstructions();
const OPENAI_MODEL = process.env.OPENAI_MODEL || readModelFromNotes();

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp'
};

function sendJson(response, status, payload) {
  response.writeHead(status, {
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  response.end(JSON.stringify(payload));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    request.setEncoding('utf8');
    request.on('data', chunk => {
      body += chunk;
      if (Buffer.byteLength(body) > MAX_BODY_SIZE) {
        reject(new Error('Request is too large.'));
        request.destroy();
      }
    });
    request.on('end', () => {
      try {
        resolve(JSON.parse(body || '{}'));
      } catch {
        reject(new Error('Request body must be valid JSON.'));
      }
    });
    request.on('error', reject);
  });
}

async function askOpenAI(question) {
  return withApiKey(async apiKey => {
    const response = await fetch(OPENAI_URL, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        messages: [
          {
            role: 'system',
            content: AI_INSTRUCTIONS
          },
          { role: 'user', content: question }
        ]
      })
    });

    let body = {};
    try {
      body = await response.json();
    } catch {
      const error = new Error('The AI returned an invalid response.');
      error.status = response.status;
      throw error;
    }

    if (!response.ok) {
      const error = new Error(body.error?.message || `The AI request returned HTTP ${response.status}.`);
      error.status = response.status;
      error.code = body.error?.code;
      throw error;
    }

    const answer = body.choices?.[0]?.message?.content?.trim();
    if (!answer) {
      const error = new Error('The AI returned an empty answer.');
      error.status = 502;
      throw error;
    }
    return answer;
  });
}

async function handleTechHelp(request, response) {
  let payload;
  try {
    payload = await readJson(request);
  } catch (error) {
    sendJson(response, 400, { error: { message: error.message } });
    return;
  }

  const question = typeof payload.question === 'string' ? payload.question.trim() : '';
  if (!question) {
    sendJson(response, 400, { error: { message: 'Ask a technology question to get started.' } });
    return;
  }

  try {
    const answer = await askOpenAI(question);
    sendJson(response, 200, { answer });
  } catch (error) {
    const status = Number.isInteger(error.status) && error.status >= 400 ? error.status : 502;
    const safeError = error.fix
      ? clientError(error)
      : { error: { message: 'The AI could not answer right now. Please check your internet connection and try again.' } };
    sendJson(response, status, safeError);
  }
}

function serveStatic(request, response, pathname) {
  const requestedPath = pathname === '/' ? '/index.html' : pathname;
  const filePath = path.resolve(__dirname, `.${requestedPath}`);
  const rootPath = path.resolve(__dirname) + path.sep;
  if (!filePath.startsWith(rootPath)) {
    sendJson(response, 403, { error: { message: 'That file is not available.' } });
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      sendJson(response, error.code === 'ENOENT' ? 404 : 500, { error: { message: 'The requested page was not found.' } });
      return;
    }
    response.writeHead(200, { 'Content-Type': contentTypes[path.extname(filePath)] || 'application/octet-stream' });
    response.end(data);
  });
}

function createServer() {
  return http.createServer(async (request, response) => {
    const requestUrl = new URL(request.url, `http://${request.headers.host || 'localhost'}`);

    if (request.method === 'OPTIONS') {
      sendJson(response, 204, {});
      return;
    }
    if (request.method === 'POST' && requestUrl.pathname === '/api/tech-help') {
      await handleTechHelp(request, response);
      return;
    }
    if (request.method === 'GET') {
      serveStatic(request, response, decodeURIComponent(requestUrl.pathname));
      return;
    }
    sendJson(response, 405, { error: { message: 'Method not allowed.' } });
  });
}

if (require.main === module) {
  createServer().listen(PORT, () => {
    console.log(`TechSimplified server running at http://localhost:${PORT}`);
  });
}

module.exports = { askOpenAI, createServer };
