// Netlify Function that answers /api/prompts and /api/answer (see netlify.toml).
// Crowd counts live in memory here, so they reset whenever Netlify starts a fresh
// function instance. Scores still work because they fall back to the built-in popularity order.
const { scoreAnswer, getPrompts } = require('../../lib/game');

const json = (code, obj) => ({
  statusCode: code,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  body: JSON.stringify(obj),
});

exports.handler = async (event) => {
  const route = (event.path || '').replace(/\/+$/, '').split('/').pop();
  const q = event.queryStringParameters || {};

  if (route === 'health') return json(200, { ok: true });

  if (route === 'prompts' && event.httpMethod === 'GET') {
    const mode = q.mode === 'crowd' ? 'crowd' : 'rare';
    return json(200, { prompts: getPrompts(mode, q.date) });
  }

  if (route === 'answer' && event.httpMethod === 'POST') {
    let body = {};
    try {
      const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : event.body;
      body = JSON.parse(raw || '{}');
    } catch {
      return json(400, { error: 'Bad JSON' });
    }
    const mode = body.mode === 'crowd' ? 'crowd' : 'rare';
    const r = scoreAnswer(String(body.promptId || ''), String(body.answer || '').slice(0, 60), mode);
    return json(r.error ? 400 : 200, r);
  }

  return json(404, { error: 'Not found' });
};
