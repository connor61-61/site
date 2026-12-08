// PlayHub server — zero dependencies (Node built-ins only), ready for Koyeb.
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 8000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const COUNTS_FILE = path.join(__dirname, 'counts.json');
const PROMPTS = require('./prompts');
if (!fs.existsSync(PUBLIC_DIR)) console.warn('WARNING: the "public" folder is missing. Make sure it was uploaded to your repo.');

// ---------- answer matching ----------
function normalize(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/['’`.]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/^(the|a|an) /, '');
}
const compact = (s) => s.replace(/ /g, '');
function singular(s) {
  if (s.length > 4 && s.endsWith('ies')) return s.slice(0, -3) + 'y';
  if (s.length > 4 && /(ches|shes|xes|oes)$/.test(s)) return s.slice(0, -2);
  if (s.length > 3 && s.endsWith('s') && !s.endsWith('ss')) return s.slice(0, -1);
  return s;
}
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0]; dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}
const titleCase = (s) => s.replace(/\b\w/g, (c) => c.toUpperCase());

// Build lookup tables for every prompt
const PROMPT_MAP = {};
for (const p of PROMPTS) {
  const lookup = new Map(); // compact variant -> canonical index
  const answers = p.answers.map((raw, i) => {
    const variants = raw.split('|').map(normalize).filter(Boolean);
    for (const v of variants) {
      lookup.set(compact(v), i);
      lookup.set(compact(singular(v)), i);
    }
    const first = raw.split('|')[0].trim();
    const display = /[A-Z]/.test(first) ? first : titleCase(variants[0]);
    return { display, seed: Math.round(400 / (i + 1)) };
  });
  PROMPT_MAP[p.id] = { id: p.id, q: p.q, answers, lookup };
}

function matchAnswer(prompt, input) {
  const n = normalize(input);
  if (!n) return -1;
  const c = compact(n);
  const cs = compact(singular(n));
  if (prompt.lookup.has(c)) return prompt.lookup.get(c);
  if (prompt.lookup.has(cs)) return prompt.lookup.get(cs);
  if (c.length < 5) return -1;
  const maxDist = c.length >= 9 ? 2 : 1;
  let best = -1, bestD = 99;
  for (const [variant, idx] of prompt.lookup) {
    if (variant.length < 4) continue;
    const d = lev(c, variant);
    if (d < bestD) { bestD = d; best = idx; }
  }
  return bestD <= maxDist ? best : -1;
}

// ---------- crowd counts (what real players typed) ----------
let counts = {}; // { promptId: { answerIndex: n } }
let dirty = false;
try { counts = JSON.parse(fs.readFileSync(COUNTS_FILE, 'utf8')); } catch { counts = {}; }
setInterval(() => {
  if (!dirty) return;
  dirty = false;
  fs.writeFile(COUNTS_FILE, JSON.stringify(counts), () => {});
}, 30000).unref();

const REAL_WEIGHT = 3; // each real answer counts this much vs. the seed popularity
function weights(prompt) {
  const real = counts[prompt.id] || {};
  return prompt.answers.map((a, i) => a.seed + (real[i] || 0) * REAL_WEIGHT);
}

const TIERS = [
  { min: 0.08, name: 'Shallows', points: 10 },
  { min: 0.03, name: 'Reef', points: 25 },
  { min: 0.01, name: 'Twilight Zone', points: 45 },
  { min: 0.004, name: 'Midnight Zone', points: 70 },
  { min: 0, name: 'The Abyss', points: 100 },
];

function scoreAnswer(promptId, input, mode) {
  const prompt = PROMPT_MAP[promptId];
  if (!prompt) return { error: 'Unknown prompt' };
  const idx = matchAnswer(prompt, input);
  const w = weights(prompt);
  const total = w.reduce((a, b) => a + b, 0);
  const order = w.map((v, i) => i).sort((a, b) => w[b] - w[a]);
  const top = order.slice(0, 5).map((i) => ({ answer: prompt.answers[i].display, share: w[i] / total }));
  const rarest = order.slice(-3).reverse().map((i) => ({ answer: prompt.answers[i].display, share: w[i] / total }));

  if (idx < 0) return { valid: false, points: 0, top, rarest };

  counts[prompt.id] = counts[prompt.id] || {};
  counts[prompt.id][idx] = (counts[prompt.id][idx] || 0) + 1;
  dirty = true;

  const share = w[idx] / total;
  const rank = order.indexOf(idx) + 1;
  const result = { valid: true, answer: prompt.answers[idx].display, share, rank, of: prompt.answers.length, top, rarest };
  if (mode === 'crowd') {
    result.points = Math.round(100 * Math.sqrt(w[idx] / w[order[0]]));
  } else {
    const tier = TIERS.find((t) => share >= t.min);
    result.points = tier.points;
    result.tier = tier.name;
  }
  return result;
}

// ---------- daily prompt selection ----------
function seededShuffle(arr, seedStr) {
  const h = crypto.createHash('sha256').update(seedStr).digest();
  let s = h.readUInt32LE(0) || 1;
  const rand = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function getPrompts(mode, date) {
  const list = PROMPTS.map((p) => ({ id: p.id, q: p.q }));
  if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) return seededShuffle(list, `${mode}:${date}`).slice(0, 7);
  return seededShuffle(list, crypto.randomBytes(8).toString('hex')).slice(0, 7);
}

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
  try { fs.writeFileSync(COUNTS_FILE, JSON.stringify(counts)); } catch {}
  process.exit(0);
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
