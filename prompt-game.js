// Shared engine for Deep Dive (rare answers win) and Crowd Pleaser (common answers win).
function PromptGame(cfg) {
  const root = document.getElementById('app');
  let prompts = [], idx = 0, results = [], timerId = null, timeLeft = 0, isDaily = true, busy = false;
  const pct = (x) => (x * 100 >= 1 ? Math.round(x * 100) : (x * 100).toFixed(1)) + '%';

  function home() {
    const saved = PH.get(cfg.id + ':daily');
    const doneToday = saved && saved.day === PH.todayKey();
    root.innerHTML = `
      <div class="pg-hero">
        <div class="pg-emoji">${cfg.emoji}</div>
        <h1>${cfg.name}</h1>
        <p class="muted">${cfg.tagline}</p>
        <div class="row" style="justify-content:center;margin-top:22px">
          <button class="btn" id="dailyB" style="background:${cfg.color}">${doneToday ? 'See today\'s result' : 'Play today\'s 7'}</button>
          <button class="btn alt" id="practiceB">Practice round</button>
        </div>
        ${doneToday ? `<p style="margin-top:16px">Today: <b>${saved.total}</b> points</p>` : ''}
      </div>`;
    root.querySelector('#dailyB').onclick = () => doneToday ? finish(saved.results, true) : begin(true);
    root.querySelector('#practiceB').onclick = () => begin(false);
  }

  async function begin(daily) {
    isDaily = daily; idx = 0; results = [];
    root.innerHTML = '<p class="center muted" style="padding:60px">Loading prompts…</p>';
    try {
      const r = await fetch(`/api/prompts?mode=${cfg.mode}${daily ? '&date=' + PH.todayKey() : ''}`);
      prompts = (await r.json()).prompts;
      ask();
    } catch { root.innerHTML = '<p class="center">Could not reach the server. Refresh to try again.</p>'; }
  }

  function ask() {
    const p = prompts[idx];
    timeLeft = cfg.seconds;
    root.innerHTML = `
      <div class="pg-meta"><span>Prompt ${idx + 1} / ${prompts.length}</span><span>${results.reduce((a, r) => a + r.points, 0)} pts</span></div>
      <div class="pg-timer"><div id="bar" style="background:${cfg.color}"></div></div>
      <h2 class="pg-q">${PH.esc(p.q)}</h2>
      <form id="f" autocomplete="off"><input class="input" id="inp" maxlength="40" placeholder="${cfg.placeholder}" autofocus>
      <button class="btn" style="background:${cfg.color};width:100%;margin-top:10px">Submit</button></form>
      <p id="msg" class="center muted" style="min-height:24px"></p>`;
    const inp = root.querySelector('#inp');
    inp.focus();
    root.querySelector('#f').onsubmit = (e) => { e.preventDefault(); if (inp.value.trim()) send(inp.value.trim()); };
    const bar = root.querySelector('#bar');
    const t0 = Date.now();
    clearInterval(timerId);
    timerId = setInterval(() => {
      const left = cfg.seconds - (Date.now() - t0) / 1000;
      timeLeft = left;
      bar.style.width = Math.max(0, left / cfg.seconds * 100) + '%';
      bar.style.opacity = left < 5 ? (Math.floor(left * 4) % 2 ? .5 : 1) : 1;
      if (left <= 0) { clearInterval(timerId); send(inp.value.trim() || '', true); }
    }, 100);
  }

  async function send(answer, timedOut) {
    if (busy) return;
    busy = true;
    const p = prompts[idx];
    let data;
    try {
      const r = await fetch('/api/answer', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ promptId: p.id, answer, mode: cfg.mode }) });
      data = await r.json();
    } catch { data = { valid: false, points: 0, top: [], rarest: [] }; }
    busy = false;
    if (!data.valid && !timedOut && timeLeft > 0.5) {
      const msg = root.querySelector('#msg');
      msg.innerHTML = `<span style="color:var(--red)">"${PH.esc(answer)}" doesn't count. Try another!</span>`;
      const inp = root.querySelector('#inp'); inp.value = ''; inp.focus();
      return;
    }
    clearInterval(timerId);
    results.push({ q: p.q, answer: data.valid ? data.answer : (answer || '—'), valid: data.valid, points: data.points, tier: data.tier, share: data.share });
    reveal(data, answer);
  }

  function reveal(data, typed) {
    const list = cfg.mode === 'crowd' ? data.top : data.rarest;
    root.innerHTML = `
      <div class="pg-meta"><span>Prompt ${idx + 1} / ${prompts.length}</span><span>${results.reduce((a, r) => a + r.points, 0)} pts</span></div>
      <div class="panel pg-result">
        <p class="muted" style="margin:0">${PH.esc(prompts[idx].q)}</p>
        ${data.valid ? `
          <h2>${PH.esc(data.answer)}</h2>
          <div class="pg-points" style="color:${cfg.color}">+${data.points}</div>
          ${cfg.mode === 'rare' ? `<div class="pill">${data.tier}</div>` : `<div class="pill">#${data.rank} most popular</div>`}
          <p class="muted">${pct(data.share)} of answers</p>`
        : `<h2>${typed ? '"' + PH.esc(typed) + '"' : 'Time\'s up!'}</h2><div class="pg-points" style="color:var(--red)">+0</div><p class="muted">${typed ? 'Not a valid answer.' : 'No answer given.'}</p>`}
        <div class="pg-list"><b>${cfg.mode === 'crowd' ? 'Most common answers' : 'Some of the rarest answers'}</b>
          ${list.map(a => `<div><span>${PH.esc(a.answer)}</span><span class="muted">${pct(a.share)}</span></div>`).join('')}</div>
      </div>
      <button class="btn" id="nextB" style="background:${cfg.color};width:100%;margin-top:14px">${idx + 1 < prompts.length ? 'Next prompt →' : 'See results'}</button>`;
    const next = () => { document.removeEventListener('keydown', onKey); idx++; idx < prompts.length ? ask() : finish(results, false); };
    const onKey = (e) => { if (e.key === 'Enter') next(); };
    setTimeout(() => document.addEventListener('keydown', onKey), 300);
    root.querySelector('#nextB').onclick = next;
  }

  function finish(res, already) {
    const total = res.reduce((a, r) => a + r.points, 0);
    if (isDaily && !already) {
      PH.set(cfg.id + ':daily', { day: PH.todayKey(), total, results: res });
      PH.markPlayed(cfg.id);
      const best = PH.get(cfg.id + ':best', 0); if (total > best) PH.set(cfg.id + ':best', total);
    }
    root.innerHTML = `
      <div class="pg-hero" style="padding-top:10px">
        <div class="pg-emoji">${cfg.emoji}</div>
        <p class="muted" style="margin:0">${cfg.scoreLabel(total)}</p>
        <h1 style="margin:4px 0">${total} <span style="font-size:.5em">/ 700</span></h1>
        <p class="muted">Best daily: ${PH.get(cfg.id + ':best', 0)}</p>
      </div>
      <div class="panel pg-summary">${res.map(r => `
        <div><span class="muted">${PH.esc(r.q)}</span><span><b>${PH.esc(r.answer)}</b> ${r.valid ? cfg.badge(r) : '❌'} <b style="color:${cfg.color}">${r.points}</b></span></div>`).join('')}</div>
      <div class="row" style="justify-content:center;margin-top:16px">
        <button class="btn" id="shareB" style="background:${cfg.color}">Share</button>
        <button class="btn alt" id="practiceB">Practice round</button>
        <a class="btn alt" href="/" style="text-decoration:none;color:var(--text)">More games</a>
      </div>`;
    root.querySelector('#shareB').onclick = () =>
      PH.share(`${cfg.name} ${isDaily || already ? PH.todayKey() : '(practice)'}\n${res.map(r => r.valid ? cfg.badge(r) : '❌').join('')}\n${total} points: ${cfg.scoreLabel(total)}`);
    root.querySelector('#practiceB').onclick = () => begin(false);
  }

  home();
}
