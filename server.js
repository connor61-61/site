// PlayHub server — zero dependencies (Node built-ins only), ready for Koyeb.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const COUNTS_FILE = path.join(__dirname, 'counts.json');
const { scoreAnswer, getPrompts, state } = require('./lib/game');

// Save crowd counts to disk now and then (resets on hosts without a persistent disk).
try { state.counts = JSON.parse(fs.readFileSync(COUNTS_FILE, 'utf8')); } catch { state.counts = {}; }
setInterval(() => {
  if (!state.dirty) return;
  state.dirty = false;
  fs.writeFile(COUNTS_FILE, JSON.stringify(state.counts), () => {});
}, 30000).unref();
if (!fs.existsSync(PUBLIC_DIR)) console.warn('WARNING: the "public" folder is missing. Make sure it was uploaded to your repo.');

// ---------- http plumbing ----------
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon', '.webp': 'image/webp', '.txt': 'text/plain; charset=utf-8',
};

function sendJSON(res, code, obj) {
  res.writeHead(code, { 'Content-Type': MIME['.json'], 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => { data += chunk; if (data.length > 10000) { reject(new Error('too big')); req.destroy(); } });
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch (e) { reject(e); } });
  });
}

function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel.endsWith('/')) rel += 'index.html';
  let file = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!file.startsWith(PUBLIC_DIR)) { res.writeHead(403); return res.end('Forbidden'); }
  if (!path.extname(file) && fs.existsSync(file + '.html')) file += '.html';
  fs.readFile(file, (err, buf) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': MIME['.html'] });
      return res.end('<!doctype html><meta charset="utf-8"><title>Not found</title><body style="font-family:sans-serif;background:#0d0f1a;color:#eee;text-align:center;padding:80px"><h1>404</h1><p>That page wandered off.</p><a style="color:#7cf" href="/">Back to PlayHub</a></body>');
    }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
    });
    res.end(buf);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const p = url.pathname;
  try {
    if (p === '/health') return sendJSON(res, 200, { ok: true });
    if (p === '/api/prompts' && req.method === 'GET') {
      const mode = url.searchParams.get('mode') === 'crowd' ? 'crowd' : 'rare';
      return sendJSON(res, 200, { prompts: getPrompts(mode, url.searchParams.get('date')) });
    }
    if (p === '/api/answer' && req.method === 'POST') {
      const body = await readBody(req);
      const mode = body.mode === 'crowd' ? 'crowd' : 'rare';
      const r = scoreAnswer(String(body.promptId || ''), String(body.answer || '').slice(0, 60), mode);
      return sendJSON(res, r.error ? 400 : 200, r);
    }
    if (p.startsWith('/api/')) return sendJSON(res, 404, { error: 'Not found' });
    return serveStatic(req, res, p);
  } catch (e) {
    return sendJSON(res, 500, { error: 'Server error' });
  }
});

server.listen(PORT, '0.0.0.0', () => console.log(`PlayHub running on port ${PORT}`));

function shutdown() {
  try { fs.writeFileSync(COUNTS_FILE, JSON.stringify(state.counts)); } catch {}
  process.exit(0);
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
