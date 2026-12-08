// Shared helpers for every PlayHub game.
const PH = (() => {
  const todayKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const get = (k, fallback = null) => {
    try { const v = localStorage.getItem('ph:' + k); return v === null ? fallback : JSON.parse(v); } catch { return fallback; }
  };
  const set = (k, v) => { try { localStorage.setItem('ph:' + k, JSON.stringify(v)); } catch {} };

  function seeded(seedStr) {
    let h = 1779033703 ^ seedStr.length;
    for (let i = 0; i < seedStr.length; i++) { h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    return () => {
      h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  }
  const shuffle = (arr, rand = Math.random) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  function toast(msg, ms = 1600) {
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), ms);
  }

  function modal(html, { onClose } = {}) {
    const bg = document.createElement('div');
    bg.className = 'modal-bg';
    bg.innerHTML = `<div class="modal"><button class="close" aria-label="Close">×</button>${html}</div>`;
    const close = () => { bg.remove(); onClose && onClose(); };
    bg.addEventListener('click', (e) => { if (e.target === bg) close(); });
    bg.querySelector('.close').onclick = close;
    document.body.appendChild(bg);
    return { el: bg.querySelector('.modal'), close };
  }

  function topbar(title, helpHtml) {
    const bar = document.createElement('header');
    bar.className = 'topbar';
    bar.innerHTML = `<a class="brand" href="/"><span class="logo">🎮</span>PlayHub</a><span class="title">/ ${title}</span><span class="spacer"></span>${helpHtml ? '<button class="help-btn">How to play</button>' : ''}`;
    document.body.prepend(bar);
    if (helpHtml) {
      bar.querySelector('.help-btn').onclick = () => modal(`<h2>How to play</h2>${helpHtml}`);
      const seenKey = 'seen-help:' + title;
      if (!get(seenKey)) { set(seenKey, true); setTimeout(() => modal(`<h2>How to play</h2>${helpHtml}`), 150); }
    }
  }

  function markPlayed(game) { set('played:' + game + ':' + todayKey(), true); }
  function playedToday(game) { return !!get('played:' + game + ':' + todayKey()); }

  async function share(text) {
    try {
      if (navigator.share && /Mobi/i.test(navigator.userAgent)) { await navigator.share({ text }); return; }
      await navigator.clipboard.writeText(text); toast('Copied to clipboard!');
    } catch { toast('Could not copy'); }
  }

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  return { todayKey, get, set, seeded, shuffle, toast, modal, topbar, markPlayed, playedToday, share, esc };
})();
