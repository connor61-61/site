// Game logic shared by server.js (Koyeb / any Node host) and the Netlify function.
const crypto = require('crypto');
const PROMPTS = require('../prompts');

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
// state.counts = { promptId: { answerIndex: n } }; the host decides whether to save it.
const state = { counts: {}, dirty: false };

const REAL_WEIGHT = 3; // each real answer counts this much vs. the seed popularity
function weights(prompt) {
  const real = state.counts[prompt.id] || {};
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

  state.counts[prompt.id] = state.counts[prompt.id] || {};
  state.counts[prompt.id][idx] = (state.counts[prompt.id][idx] || 0) + 1;
  state.dirty = true;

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


module.exports = { scoreAnswer, getPrompts, state };
