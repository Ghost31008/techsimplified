'use strict';

const { askOpenAI } = require('../server');
const { clientError } = require('../minddo-key');

function sendError(response, error) {
  const status = error?.fix ? (Number.isInteger(error.status) && error.status >= 400 ? error.status : 502) : 502;
  const payload = error?.fix
    ? clientError(error)
    : { error: { message: 'The AI could not answer right now. Please check your internet connection and try again.' } };
  response.status(status).json(payload);
}

module.exports = async function techHelp(request, response) {
  if (request.method !== 'POST') {
    response.status(405).json({ error: { message: 'Method not allowed.' } });
    return;
  }

  let payload = request.body || {};
  if (typeof payload === 'string') {
    try {
      payload = JSON.parse(payload);
    } catch {
      response.status(400).json({ error: { message: 'Request body must be valid JSON.' } });
      return;
    }
  }

  const question = typeof payload.question === 'string' ? payload.question.trim() : '';
  if (!question) {
    response.status(400).json({ error: { message: 'Ask a technology question to get started.' } });
    return;
  }

  try {
    response.status(200).json({ answer: await askOpenAI(question) });
  } catch (error) {
    sendError(response, error);
  }
};
