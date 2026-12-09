/* FINALS LAB — engineering-themed study stopwatches */
(() => {
  'use strict';

  // ------------------------------------------------------------------ config
  const COURSES = [
    {
      id: 'emag', name: 'EMAG', code: 'EENG386', subject: 'Engineering Electromagnetics',
      color: '#00e5ff', scopeLabel: 'E / B FIELD · PLANE WAVE',
      icon: `<svg class="card-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
        <line x1="24" y1="8" x2="24" y2="21"/><line x1="24" y1="27" x2="24" y2="40"/>
        <line x1="20" y1="24" x2="28" y2="24"/>
        <path d="M32 16 a11 11 0 0 1 0 16"/><path d="M37 11 a18 18 0 0 1 0 26"/>
        <path d="M16 16 a11 11 0 0 0 0 16"/><path d="M11 11 a18 18 0 0 0 0 26"/></svg>`,
    },
    {
      id: 'dlog', name: 'DLOG', code: 'EENG284', subject: 'Digital Logic',
      color: '#39ff14', scopeLabel: 'LOGIC ANALYZER · CLK / D / Q',
      icon: `<svg class="card-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
        <path d="M10 12 H22 A12 12 0 0 1 22 36 H10 Z"/><circle cx="37.5" cy="24" r="3.2"/>
        <line x1="2" y1="18" x2="10" y2="18"/><line x1="2" y1="30" x2="10" y2="30"/>
        <line x1="41" y1="24" x2="47" y2="24"/></svg>`,
    },
    {
      id: 'iss1', name: 'ISS1', code: 'EENG310', subject: 'Information Systems Science I',
      color: '#ffb000', scopeLabel: 'FOURIER SYNTHESIS · SQUARE WAVE',
      icon: `<svg class="card-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
        <line x1="2" y1="34" x2="46" y2="34" opacity=".5"/>
        <path d="M2 34 Q6 30 9 36 T15 32 Q19 39 21 20 Q24 2 27 20 Q29 39 33 32 T39 36 T46 34"/></svg>`,
    },
  ];

  const QUOTES = [
    ['The present is theirs; the future, for which I really worked, is mine.', 'Nikola Tesla'],
    ['If you want to find the secrets of the universe, think in terms of energy, frequency and vibration.', 'Nikola Tesla (attributed)'],
    ["I have not failed. I've just found 10,000 ways that won't work.", 'Thomas Edison (attributed)'],
    ['To invent, you need a good imagination and a pile of junk.', 'Thomas Edison'],
    ['Nothing is too wonderful to be true, if it be consistent with the laws of nature.', 'Michael Faraday'],
    ['Work. Finish. Publish.', 'Michael Faraday'],
    ['Scientists study the world as it is; engineers create the world that has never been.', 'Theodore von Kármán'],
    ['Information is the resolution of uncertainty.', 'Claude Shannon (attributed)'],
    ["The most dangerous phrase in the language is, 'We've always done it this way.'", 'Grace Hopper'],
    ['All creative people want to do the unexpected.', 'Hedy Lamarr'],
    ['What I cannot create, I do not understand.', 'Richard Feynman'],
    ['Any sufficiently advanced technology is indistinguishable from magic.', 'Arthur C. Clarke'],
    ["Never trust a computer you can't throw out a window.", 'Steve Wozniak'],
    ['Heat, like gravity, penetrates every substance of the universe.', 'Joseph Fourier'],
    ['Sometimes you gotta run before you can walk.', 'Tony Stark — Iron Man'],
    ["I cannae change the laws of physics!", 'Montgomery "Scotty" Scott — Star Trek'],
    ['1.21 gigawatts?! Great Scott!', 'Dr. Emmett Brown — Back to the Future'],
    ["I'm gonna have to science the heck out of this.", 'Mark Watney — The Martian (paraphrased)'],
    ['The engineer has been, and is, a maker of history.', 'James Kip Finch'],
    ['The resistance is futile — unless it obeys V = IR.', 'Georg Ohm, probably'],
    ['That brain of mine is something more than merely mortal; as time will show.', 'Ada Lovelace'],
  ];

  const FACTS = [
    ['MAXWELL CHECK', 'c = 1/√(μ₀ε₀). Maxwell figured out light is an EM wave.'],
    ['FREE SPACE', 'Impedance of free space: η₀ ≈ 376.73 Ω'],
    ['NYQUIST SAYS', 'Sample at > 2·f_max. Study at > 2× what you think you need.'],
    ['DE MORGAN', '¬(A·B) = ¬A + ¬B   —   flip the gate, bubble the pins.'],
    ['UNIVERSAL GATE', 'NAND is functionally complete. So are you.'],
    ['CONVOLUTION THM', 'x(t) * h(t)  ⟷  X(ω)·H(ω)'],
    ['SKIN DEPTH', 'δ = √(2 / ωμσ) — the field gives up fast in copper.'],
    ['SETUP / HOLD', 'Hold-time violation detected in operator. Hydrate.'],
    ['RECT ⟷ SINC', 'The Fourier transform of a rect is a sinc. Stay sinc-ere.'],
    ['SPEED OF LIGHT', 'At 1 GHz, light travels only ~30 cm per clock period.'],
    ['POYNTING', 'S = E × H — energy flows where the fields point it.'],
    ['FLIP-FLOP', 'A D flip-flop stores 1 bit. Your brain can handle a few more.'],
    ['LTI REMINDER', 'Know h(t), know the system. Know the material, know the final.'],
    ['GAUSS', '∮ E · dA = Q_enc / ε₀ — pick a good Gaussian surface.'],
    ['K-MAP TIP', 'Group in powers of two. Wrap around the edges.'],
  ];

  const START_LINES = [
    'Circuit closed. Current is flowing.', 'Flux capacitor… fluxing.', 'All systems nominal. Begin study sequence.',
    'Arc reactor online.', 'Clock enabled. Rising edge detected.', 'Engage!',
  ];

  const TICKER = [
    '<b>∇·E</b> = ρ/ε₀', '<b>∇·B</b> = 0', '<b>∇×E</b> = −∂B/∂t', '<b>∇×H</b> = J + ∂D/∂t',
    '<b>V</b> = IR', '<b>P</b> = VI', '<b>X(ω)</b> = ∫ x(t) e<sup>−jωt</sup> dt', '<b>Q⁺</b> = D',
    '<b>A ⊕ B</b> = A′B + AB′', '<b>y(t)</b> = x(t) * h(t)', '<b>Z₀</b> = √(L/C)', '<b>Γ</b> = (Z<sub>L</sub> − Z₀)/(Z<sub>L</sub> + Z₀)',
    '<b>F</b> = q(E + v × B)', '<b>e<sup>jπ</sup></b> + 1 = 0', '<b>H(s)</b> = Y(s)/X(s)', '<b>f<sub>s</sub></b> &gt; 2f<sub>max</sub>',
    '<b>ΣV</b> = 0 around any loop', '<b>ΣI</b> = 0 at any node', '<b>Q</b> = CV', '<b>τ</b> = RC',
  ];

  const KEY = 'finals-lab-v1';
  const MILESTONE_MS = 30 * 60 * 1000;

  // ------------------------------------------------------------------ state
  const blankTimer = () => ({ acc: 0, startedAt: null, daily: {}, sessions: 0 });
  let state = load();

  function load() {
    let s;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
    s = s && typeof s === 'object' ? s : {};
    s.timers = s.timers || {};
    COURSES.forEach(c => { s.timers[c.id] = Object.assign(blankTimer(), s.timers[c.id] || {}); });
    if (typeof s.sound !== 'boolean') s.sound = true;
    return s;
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

  const dayKey = d => {
    const x = new Date(d);
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  };
  const midnight = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x.getTime(); };

  function creditDaily(t, from, to) {
    let a = from;
    while (a < to) {
      const nextMid = midnight(a) + 86400000;
      const b = Math.min(to, nextMid);
      const k = dayKey(a);
      t.daily[k] = (t.daily[k] || 0) + (b - a);
      a = b;
    }
  }

  const elapsed = (t, now) => t.acc + (t.startedAt ? now - t.startedAt : 0);
  function today(t, now) {
    let v = t.daily[dayKey(now)] || 0;
    if (t.startedAt) v += now - Math.max(t.startedAt, midnight(now));
    return v;
  }

  function fmt(ms) {
    const s = Math.floor(ms / 1000);
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }

  // ------------------------------------------------------------------ build DOM
  const $ = s => document.querySelector(s);
  const cardsEl = $('#cards');
  const SEC_C = 2 * Math.PI * 108, MIN_C = 2 * Math.PI * 92;
  const ui = {};

  function ticksSvg() {
    let out = '';
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2, major = i % 5 === 0;
      const r1 = major ? 112 : 114, r2 = major ? 122 : 118;
      out += `<line class="${major ? 'major' : ''}" x1="${120 + r1 * Math.sin(a)}" y1="${120 - r1 * Math.cos(a)}" x2="${120 + r2 * Math.sin(a)}" y2="${120 - r2 * Math.cos(a)}"/>`;
    }
    return out;
  }

  COURSES.forEach((c, i) => {
    const el = document.createElement('section');
    el.className = 'card';
    el.style.setProperty('--c', c.color);
    el.innerHTML = `
      <div class="card-head">
        ${c.icon}
        <div class="card-title">
          <h2>${c.name}</h2>
          <div class="code">${c.code} · CH-${i + 1}</div>
          <div class="subject">${c.subject}</div>
        </div>
        <div class="led" title="status"></div>
      </div>
      <div class="dial">
        <svg viewBox="0 0 240 240">
          <g class="ticks">${ticksSvg()}</g>
          <circle class="track" cx="120" cy="120" r="108" stroke-width="4"/>
          <circle class="track" cx="120" cy="120" r="92" stroke-width="9"/>
          <circle class="sec" cx="120" cy="120" r="108" transform="rotate(-90 120 120)" stroke-dasharray="${SEC_C}" stroke-dashoffset="${SEC_C}"/>
          <circle class="min" cx="120" cy="120" r="92" transform="rotate(-90 120 120)" stroke-dasharray="${MIN_C}" stroke-dashoffset="${MIN_C}"/>
          <g class="rotor"><circle cx="120" cy="120" r="76"/></g>
        </svg>
        <div class="readout-inner">
          <div class="time">00:00:00</div>
          <div class="centis">.00</div>
          <div class="status">STANDBY</div>
        </div>
      </div>
      <div class="scope-wrap"><span class="scope-label">${c.scopeLabel}</span><canvas class="scope"></canvas></div>
      <div class="stats">
        <span>TODAY <b class="s-today">00:00:00</b></span>
        <span>SESSIONS <b class="s-sessions">0</b></span>
      </div>
      <div class="controls">
        <button class="btn go">▶ ENERGIZE</button>
        <button class="btn reset" title="Reset this timer (click twice)">⏚ GROUND</button>
      </div>
      <div class="adjust">
        <button data-d="-900000">−15m</button><button data-d="-300000">−5m</button>
        <button data-d="300000">+5m</button><button data-d="900000">+15m</button>
      </div>`;
    cardsEl.appendChild(el);

    const u = ui[c.id] = {
      course: c, el,
      time: el.querySelector('.time'), centis: el.querySelector('.centis'), status: el.querySelector('.status'),
      sec: el.querySelector('.sec'), min: el.querySelector('.min'),
      today: el.querySelector('.s-today'), sessions: el.querySelector('.s-sessions'),
      go: el.querySelector('.go'), reset: el.querySelector('.reset'),
      scope: el.querySelector('.scope'), dial: el.querySelector('.dial'),
      milestone: Math.floor(elapsed(state.timers[c.id], Date.now()) / MILESTONE_MS),
    };
    u.ctx = u.scope.getContext('2d');

    u.go.addEventListener('click', () => toggle(c.id));
    u.reset.addEventListener('click', () => resetClick(c.id));
    el.querySelectorAll('.adjust button').forEach(b => b.addEventListener('click', () => adjust(c.id, +b.dataset.d, b)));
  });

  // ticker
  $('#ticker-track').innerHTML = TICKER.concat(TICKER).map(t => `<span>${t}</span>`).join('');

  // ------------------------------------------------------------------ actions
  function center(el) { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }

  function toggle(id) { state.timers[id].startedAt ? stop(id) : start(id); }

  function start(id) {
    const t = state.timers[id], u = ui[id], c = u.course;
    if (t.startedAt) return;
    t.startedAt = Date.now();
    t.sessions++;
    save();
    retrigger(u.el, 'powerup');
    const [bx, by] = center($('.brand-icon')), [dx, dy] = center(u.dial), [gx, gy] = center(u.go);
    bolt(bx, by, dx, dy, c.color, 1.2);
    setTimeout(() => bolt(bx, by, dx, dy, '#ffffff', 0.6), 90);
    burst(gx, gy, c.color, 60, 7);
    ring(dx, dy, c.color, 260);
    flash();
    sfx.powerUp();
    toast(`${c.name} ENERGIZED`, pick(START_LINES), c.color);
    render(Date.now());
  }

  function stop(id) {
    const t = state.timers[id], u = ui[id], c = u.course;
    if (!t.startedAt) return;
    const now = Date.now(), ran = now - t.startedAt;
    creditDaily(t, t.startedAt, now);
    t.acc += ran;
    t.startedAt = null;
    save();
    retrigger(u.el, 'powerdown');
    const [dx, dy] = center(u.dial);
    discharge(dx, dy, c.color);
    sfx.powerDown();
    toast(`${c.name} CIRCUIT OPEN`, `Session logged: ${fmt(ran)}`, c.color);
    render(now);
  }

  function resetClick(id) {
    const u = ui[id];
    if (!u.reset.classList.contains('arm')) {
      u.reset.classList.add('arm');
      u.reset.textContent = 'CONFIRM?';
      sfx.blip(300);
      clearTimeout(u.armTimer);
      u.armTimer = setTimeout(() => { u.reset.classList.remove('arm'); u.reset.textContent = '⏚ GROUND'; }, 3000);
      return;
    }
    clearTimeout(u.armTimer);
    u.reset.classList.remove('arm');
    u.reset.textContent = '⏚ GROUND';
    state.timers[id] = blankTimer();
    u.milestone = 0;
    save();
    retrigger(u.el, 'grounded');
    const [dx, dy] = center(u.dial);
    ring(dx, dy, '#ff5a6e', 320);
    ring(dx, dy, '#ff5a6e', 200, 0.15);
    burst(dx, dy, '#ff5a6e', 40, 4);
    sfx.thud();
    toast(`${u.course.name} GROUNDED`, 'Timer discharged to 0 V.', '#ff5a6e');
    render(Date.now());
  }

  function adjust(id, d, btn) {
    const t = state.timers[id], now = Date.now();
    const cur = elapsed(t, now);
    const delta = Math.max(-cur, d);
    t.acc += delta;
    const k = dayKey(now);
    t.daily[k] = Math.max(0, (t.daily[k] || 0) + delta);
    save();
    const [x, y] = center(btn);
    burst(x, y, ui[id].course.color, 14, 3);
    sfx.blip(delta >= 0 ? 880 : 440);
    render(now);
  }

  function retrigger(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // ------------------------------------------------------------------ render
  let lastTitle = '';
  function render(now) {
    let total = 0, todayTotal = 0, active = 0;
    const totals = {};
    COURSES.forEach(c => {
      const t = state.timers[c.id], u = ui[c.id];
      const e = elapsed(t, now);
      totals[c.id] = e;
      total += e;
      todayTotal += today(t, now);
      const running = !!t.startedAt;
      if (running) active++;
      u.el.classList.toggle('running', running);
      u.time.textContent = fmt(e);
      u.centis.textContent = '.' + String(Math.floor((e % 1000) / 10)).padStart(2, '0');
      u.status.textContent = running ? '● LIVE — CONDUCTING' : (e > 0 ? 'OPEN CIRCUIT' : 'STANDBY');
      u.go.textContent = running ? '■ DE-ENERGIZE' : '▶ ENERGIZE';
      u.go.classList.toggle('on', running);
      u.sec.setAttribute('stroke-dashoffset', SEC_C * (1 - (e % 60000) / 60000));
      u.min.setAttribute('stroke-dashoffset', MIN_C * (1 - (e % 3600000) / 3600000));
      u.today.textContent = fmt(today(t, now));
      u.sessions.textContent = t.sessions;

      const ms = Math.floor(e / MILESTONE_MS);
      if (running && ms > u.milestone) milestone(c, ms);
      u.milestone = ms;
    });
    $('#grand-total').textContent = fmt(total);
    $('#grand-today').textContent = fmt(todayTotal);
    $('#active-count').textContent = `${active} / 3`;

    const bar = $('#load-bar');
    if (!bar.children.length) COURSES.forEach(c => { const d = document.createElement('div'); d.style.background = c.color; d.style.color = c.color; d.title = c.name; bar.appendChild(d); });
    COURSES.forEach((c, i) => { bar.children[i].style.width = total ? (totals[c.id] / total * 100) + '%' : '33.33%'; bar.children[i].style.opacity = total ? 1 : .15; });

    const runningOnes = COURSES.filter(c => state.timers[c.id].startedAt);
    const title = runningOnes.length
      ? runningOnes.map(c => `▶ ${c.name} ${fmt(totals[c.id])}`).join(' | ')
      : 'Finals Lab — Study Telemetry';
    if (title !== lastTitle) { document.title = title; lastTitle = title; }
  }

  function milestone(c, n) {
    const mins = n * 30;
    const label = mins % 60 === 0 ? `${mins / 60} HOUR${mins === 60 ? '' : 'S'}` : `${Math.floor(mins / 60) ? Math.floor(mins / 60) + 'H ' : ''}30 MIN`;
    overlayBoom(`${c.name} · ${label}`, c.color, 'MILESTONE REACHED');
    teslaArc(c.color);
    toast('MILESTONE', `${label} logged on ${c.name} (${c.code}). Keep the current flowing.`, c.color);
  }

  // ------------------------------------------------------------------ canvases
  const bg = $('#bg'), bctx = bg.getContext('2d');
  const fx = $('#fx'), fctx = fx.getContext('2d');
  let W = 0, H = 0, DPR = 1;
  let traces = [], pcbLayer = null;

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    [bg, fx].forEach(cv => { cv.width = W * DPR; cv.height = H * DPR; });
    bctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    fctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    buildPCB();
    Object.values(ui).forEach(u => {
      const r = u.scope.getBoundingClientRect();
      u.scope.width = r.width * DPR; u.scope.height = r.height * DPR;
      u.sw = r.width; u.sh = r.height;
      u.ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    });
  }

  function buildPCB() {
    const G = 40, dirs = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    traces = [];
    const n = Math.round((W * H) / 26000);
    for (let i = 0; i < n; i++) {
      let x = Math.round(Math.random() * W / G) * G, y = Math.round(Math.random() * H / G) * G;
      let d = Math.floor(Math.random() * 4);
      const pts = [[x, y]];
      const segs = 2 + Math.floor(Math.random() * 4);
      for (let s = 0; s < segs; s++) {
        const len = G * (1 + Math.floor(Math.random() * 4));
        const [dx, dy] = dirs[d];
        x += dx * len; y += dy * len;
        pts.push([x, y]);
        // turn 45° either way (PCB style)
        const turn = Math.random() < .5 ? 1 : -1;
        const order = [0, 4, 1, 6, 2, 7, 3, 5]; // ring of 8 directions
        const idx = order.indexOf(d);
        d = order[(idx + turn + 8) % 8];
      }
      let len = 0; const cum = [0];
      for (let k = 1; k < pts.length; k++) { len += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); cum.push(len); }
      traces.push({ pts, cum, len });
    }
    pcbLayer = document.createElement('canvas');
    pcbLayer.width = W * DPR; pcbLayer.height = H * DPR;
    const p = pcbLayer.getContext('2d');
    p.setTransform(DPR, 0, 0, DPR, 0, 0);
    p.strokeStyle = 'rgba(70, 150, 230, 0.13)'; p.lineWidth = 2; p.lineJoin = 'round';
    traces.forEach(t => {
      p.beginPath(); t.pts.forEach(([x, y], k) => k ? p.lineTo(x, y) : p.moveTo(x, y)); p.stroke();
      [t.pts[0], t.pts[t.pts.length - 1]].forEach(([x, y]) => {
        p.beginPath(); p.arc(x, y, 4, 0, Math.PI * 2); p.fillStyle = 'rgba(70,150,230,0.18)'; p.fill();
        p.beginPath(); p.arc(x, y, 1.6, 0, Math.PI * 2); p.fillStyle = 'rgba(4,7,13,1)'; p.fill();
      });
    });
    // a few chip footprints
    for (let i = 0; i < Math.round(W * H / 300000); i++) {
      const cx = Math.random() * W, cy = Math.random() * H, w = 60 + Math.random() * 60, h = 30 + Math.random() * 30;
      p.strokeStyle = 'rgba(70,150,230,0.12)'; p.lineWidth = 1.5; p.strokeRect(cx, cy, w, h);
      for (let k = 6; k < w - 4; k += 10) { p.fillStyle = 'rgba(70,150,230,0.14)'; p.fillRect(cx + k, cy - 6, 4, 6); p.fillRect(cx + k, cy + h, 4, 6); }
    }
  }

  function pointOn(t, d) {
    let k = 1; while (k < t.cum.length - 1 && t.cum[k] < d) k++;
    const a = t.pts[k - 1], b = t.pts[k], seg = t.cum[k] - t.cum[k - 1] || 1, f = Math.min(1, (d - t.cum[k - 1]) / seg);
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  }

  const pulses = [];
  function spawnPulse(color) {
    if (!traces.length) return;
    const t = pick(traces);
    pulses.push({ t, d: 0, v: 90 + Math.random() * 160, color });
  }

  // fx objects
  const particles = [], bolts = [], rings = [], liss = [], swarms = [], resistors = [];

  function burst(x, y, color, n = 40, speed = 5) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = (0.3 + Math.random()) * speed * 60;
      particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: 300, life: 0, max: .5 + Math.random() * .6, color, size: 1 + Math.random() * 2.2 });
    }
  }
  function discharge(x, y, color) {
    for (let i = 0; i < 70; i++) {
      particles.push({ x: x + (Math.random() - .5) * 180, y: y + (Math.random() - .5) * 120, vx: (Math.random() - .5) * 40, vy: -Math.random() * 60, g: 520, life: 0, max: .8 + Math.random() * .8, color, size: 1 + Math.random() * 2 });
    }
    ring(x, y, color, 180, 0, true);
  }
  function ring(x, y, color, maxR = 240, delay = 0, inward = false) {
    rings.push({ x, y, color, maxR, life: -delay, max: .7, inward });
  }
  function makeBolt(x1, y1, x2, y2, disp) {
    let pts = [[x1, y1], [x2, y2]];
    for (let it = 0; it < 7; it++) {
      const np = [pts[0]];
      for (let k = 1; k < pts.length; k++) {
        const [ax, ay] = pts[k - 1], [bx, by] = pts[k];
        const mx = (ax + bx) / 2, my = (ay + by) / 2, len = Math.hypot(bx - ax, by - ay) || 1;
        const off = (Math.random() - .5) * disp;
        np.push([mx + (-(by - ay) / len) * off, my + ((bx - ax) / len) * off], pts[k]);
      }
      pts = np; disp *= .55;
    }
    return pts;
  }
  function bolt(x1, y1, x2, y2, color, width = 1) {
    const L = Math.hypot(x2 - x1, y2 - y1);
    const main = makeBolt(x1, y1, x2, y2, L * .35);
    const branches = [];
    for (let b = 0; b < 3; b++) {
      const p = main[Math.floor(Math.random() * main.length * .8)];
      const a = Math.atan2(y2 - y1, x2 - x1) + (Math.random() - .5) * 1.6, bl = L * (.12 + Math.random() * .2);
      branches.push(makeBolt(p[0], p[1], p[0] + Math.cos(a) * bl, p[1] + Math.sin(a) * bl, bl * .4));
    }
    bolts.push({ paths: [main, ...branches], color, width, life: 0, max: .45 });
  }

  function flash() { retrigger($('#flash'), 'on'); }

  // ------------------------------------------------------------------ scopes
  function hash(n) { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); }

  function drawScope(u, t, running) {
    const g = u.ctx, w = u.sw, h = u.sh, col = u.course.color;
    if (!w) return;
    g.clearRect(0, 0, w, h);
    g.strokeStyle = 'rgba(120,190,255,0.08)'; g.lineWidth = 1;
    for (let x = 0; x <= w; x += w / 10) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let y = 0; y <= h; y += h / 4) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }

    g.lineWidth = 2; g.shadowColor = col; g.shadowBlur = running ? 8 : 0;
    const mid = h / 2;

    if (!running) {
      g.strokeStyle = col; g.globalAlpha = .45; g.beginPath();
      for (let x = 0; x <= w; x += 2) { const y = mid + (hash(x + Math.floor(t * 20)) - .5) * 2; x ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke(); g.globalAlpha = 1; g.shadowBlur = 0;
      return;
    }

    const id = u.course.id;
    if (id === 'emag') {
      const A = h * .36, k = (Math.PI * 2) / (w / 2.2), om = 5;
      g.strokeStyle = col; g.beginPath();
      for (let x = 0; x <= w; x += 2) { const y = mid - A * Math.sin(k * x - om * t); x ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke();
      g.strokeStyle = '#ff4fd8'; g.shadowColor = '#ff4fd8'; g.setLineDash([5, 4]); g.beginPath();
      for (let x = 0; x <= w; x += 2) { const y = mid - A * .55 * Math.sin(k * x - om * t); x ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke(); g.setLineDash([]);
      // field vectors
      g.globalAlpha = .35; g.strokeStyle = col; g.lineWidth = 1;
      for (let x = 8; x <= w; x += 14) { const y = mid - A * Math.sin(k * x - om * t); g.beginPath(); g.moveTo(x, mid); g.lineTo(x, y); g.stroke(); }
      g.globalAlpha = 1;
      label(g, 'E', col, w - 14, 12); label(g, 'B', '#ff4fd8', w - 14, 24);
    } else if (id === 'dlog') {
      const period = 36, shift = (t * 60) % period, rows = [h * .22, h * .55, h * .86], amp = h * .17;
      const bit = (n, ch) => hash(n * 3.7 + ch * 91.3) > .5;
      const base = Math.floor(t * 60 / period);
      // CLK
      g.strokeStyle = col; g.beginPath();
      for (let x = -period; x <= w + period; x += 1) {
        const ph = ((x + shift) % period + period) % period;
        const y = rows[0] - (ph < period / 2 ? amp : 0) + amp / 2;
        x === -period ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.stroke();
      // D and Q (Q = D delayed by one clock)
      [1, 2].forEach(r => {
        g.strokeStyle = r === 1 ? '#a8ffef' : '#ffe66b'; g.shadowColor = g.strokeStyle; g.beginPath();
        for (let x = -period; x <= w + period; x += 1) {
          const cyc = Math.floor((x + shift) / period);
          const n = base - cyc - (r === 2 ? 1 : 0);
          const y = rows[r] - (bit(n, 0) ? amp : 0) + amp / 2;
          x === -period ? g.moveTo(x, y) : g.lineTo(x, y);
        }
        g.stroke();
      });
      g.shadowBlur = 0;
      label(g, 'CLK', col, w - 26, rows[0] - 6); label(g, 'D', '#a8ffef', w - 14, rows[1] - 6); label(g, 'Q', '#ffe66b', w - 14, rows[2] - 6);
    } else {
      const N = 1 + Math.floor((t * 1.2) % 12); // harmonics count cycles 1..12
      const A = h * .3, k = (Math.PI * 2) / (w / 2.5), ph = t * 1.5;
      g.globalAlpha = .25; g.lineWidth = 1; g.strokeStyle = col;
      for (let n = 1; n <= N; n++) {
        const m = 2 * n - 1; g.beginPath();
        for (let x = 0; x <= w; x += 3) { const y = mid - A * (4 / Math.PI) * Math.sin(m * (k * x - ph)) / m; x ? g.lineTo(x, y) : g.moveTo(x, y); }
        g.stroke();
      }
      g.globalAlpha = 1; g.lineWidth = 2; g.beginPath();
      for (let x = 0; x <= w; x += 1) {
        let s = 0; for (let n = 1; n <= N; n++) { const m = 2 * n - 1; s += Math.sin(m * (k * x - ph)) / m; }
        const y = mid - A * (4 / Math.PI) * s; x ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.stroke();
      g.shadowBlur = 0;
      label(g, `N=${N}`, col, w - 38, 12);
    }
    g.shadowBlur = 0;
  }
  function label(g, s, col, x, y) { g.shadowBlur = 0; g.fillStyle = col; g.font = '10px "Share Tech Mono", monospace'; g.fillText(s, x, y); }

  // ------------------------------------------------------------------ main loop
  let lastT = performance.now(), pulseAcc = 0;
  function frame(nowP) {
    const dt = Math.min(.05, (nowP - lastT) / 1000); lastT = nowP;
    const now = Date.now(), t = nowP / 1000;
    render(now);

    const active = COURSES.filter(c => state.timers[c.id].startedAt);
    COURSES.forEach(c => drawScope(ui[c.id], t, !!state.timers[c.id].startedAt));

    // background PCB + pulses
    bctx.clearRect(0, 0, W, H);
    if (pcbLayer) bctx.drawImage(pcbLayer, 0, 0, W, H);
    pulseAcc += dt * (0.6 + active.length * 2.2);
    while (pulseAcc > 1) { pulseAcc -= 1; spawnPulse(active.length ? pick(active).color : '#5ad1ff'); }
    bctx.globalCompositeOperation = 'lighter';
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i]; p.d += p.v * dt;
      if (p.d > p.t.len) { pulses.splice(i, 1); continue; }
      for (let k = 0; k < 6; k++) {
        const [x, y] = pointOn(p.t, Math.max(0, p.d - k * 5));
        bctx.globalAlpha = (1 - k / 6) * .8; bctx.fillStyle = p.color;
        bctx.beginPath(); bctx.arc(x, y, 2.4 - k * .3, 0, Math.PI * 2); bctx.fill();
      }
      const [hx, hy] = pointOn(p.t, p.d);
      const gr = bctx.createRadialGradient(hx, hy, 0, hx, hy, 14);
      gr.addColorStop(0, p.color + '88'); gr.addColorStop(1, p.color + '00');
      bctx.globalAlpha = 1; bctx.fillStyle = gr; bctx.beginPath(); bctx.arc(hx, hy, 14, 0, Math.PI * 2); bctx.fill();
    }
    bctx.globalAlpha = 1; bctx.globalCompositeOperation = 'source-over';

    drawFX(dt, t);
    requestAnimationFrame(frame);
  }

  function drawFX(dt, t) {
    const g = fctx;
    g.clearRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighter';

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]; p.life += dt;
      if (p.life > p.max) { particles.splice(i, 1); continue; }
      p.vy += p.g * dt; p.vx *= .98; p.x += p.vx * dt; p.y += p.vy * dt;
      const a = 1 - p.life / p.max;
      g.globalAlpha = a; g.fillStyle = p.color;
      g.beginPath(); g.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(p.x, p.y, p.size * .7, 0, Math.PI * 2); g.fill();
    }

    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i]; r.life += dt;
      if (r.life > r.max) { rings.splice(i, 1); continue; }
      if (r.life < 0) continue;
      const f = r.life / r.max, rad = r.inward ? r.maxR * (1 - f) : r.maxR * f;
      g.globalAlpha = 1 - f; g.strokeStyle = r.color; g.lineWidth = 3 * (1 - f) + 1;
      g.beginPath(); g.arc(r.x, r.y, Math.max(1, rad), 0, Math.PI * 2); g.stroke();
    }

    for (let i = bolts.length - 1; i >= 0; i--) {
      const b = bolts[i]; b.life += dt;
      if (b.life > b.max) { bolts.splice(i, 1); continue; }
      const a = (1 - b.life / b.max) * (Math.random() < .25 ? .4 : 1);
      b.paths.forEach((pts, pi) => {
        const wMain = pi ? 1.2 : 3;
        g.globalAlpha = a * .5; g.strokeStyle = b.color; g.lineWidth = wMain * 4 * b.width;
        strokePath(g, pts);
        g.globalAlpha = a; g.strokeStyle = '#ffffff'; g.lineWidth = wMain * b.width;
        strokePath(g, pts);
      });
    }

    for (let i = liss.length - 1; i >= 0; i--) {
      const L = liss[i]; L.life += dt;
      if (L.life > L.max) { liss.splice(i, 1); continue; }
      const prog = Math.min(1, L.life / (L.max * .6)), fade = L.life > L.max * .75 ? 1 - (L.life - L.max * .75) / (L.max * .25) : 1;
      g.globalAlpha = .8 * fade; g.strokeStyle = L.color; g.lineWidth = 1.6; g.beginPath();
      const steps = Math.floor(600 * prog);
      for (let s = 0; s <= steps; s++) {
        const th = (s / 600) * Math.PI * 2;
        const x = L.x + L.r * Math.sin(L.a * th + L.d + t * .3), y = L.y + L.r * Math.sin(L.b * th);
        s ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.stroke();
      g.globalAlpha = .6 * fade; g.fillStyle = L.color; g.font = '11px "Share Tech Mono", monospace';
      g.fillText(`LISSAJOUS ${L.a}:${L.b}`, L.x - L.r, L.y + L.r + 18);
    }

    for (let i = swarms.length - 1; i >= 0; i--) {
      const s = swarms[i]; s.life += dt;
      if (s.life > s.max) { swarms.splice(i, 1); continue; }
      const head = -100 + (W + 300) * (s.life / s.max);
      for (let k = 0; k < s.n; k++) {
        const x = head - k * 16, y = s.y + Math.sin(x * s.f + k * .2) * s.amp;
        g.globalAlpha = .9 - k / s.n * .7; g.fillStyle = s.color;
        g.beginPath(); g.arc(x, y, 3.2, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 1.1, 0, Math.PI * 2); g.fill();
        if (k % 6 === 0) { g.globalAlpha *= .8; g.fillStyle = s.color; g.font = '10px monospace'; g.fillText('e⁻', x - 4, y - 8); }
      }
    }

    g.globalCompositeOperation = 'source-over';
    for (let i = resistors.length - 1; i >= 0; i--) {
      const r = resistors[i]; r.life += dt;
      if (r.life > r.max) { resistors.splice(i, 1); continue; }
      const x = W + 120 - (W + 360) * (r.life / r.max), y = r.y + Math.sin(r.life * 3) * 8;
      g.save(); g.translate(x, y); g.rotate(Math.sin(r.life * 2) * .15); g.globalAlpha = .95;
      g.strokeStyle = '#b9c4cc'; g.lineWidth = 3; g.beginPath(); g.moveTo(-90, 0); g.lineTo(90, 0); g.stroke();
      g.fillStyle = '#d9c39a'; roundRect(g, -48, -14, 96, 28, 12); g.fill();
      r.bands.forEach((c, k) => { g.fillStyle = c; g.fillRect(-32 + k * 16 + (k === 3 ? 10 : 0), -14, 7, 28); });
      g.fillStyle = '#ffe6a8'; g.font = '13px "Share Tech Mono", monospace'; g.textAlign = 'center';
      g.fillText(r.text, 0, 34); g.textAlign = 'left';
      g.restore();
    }
    g.globalAlpha = 1;
  }
  function strokePath(g, pts) { g.beginPath(); pts.forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }
  function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

  // ------------------------------------------------------------------ ambient events
  function teslaArc(color = '#9fd8ff') {
    const side = Math.random() < .5;
    const x1 = side ? -10 : Math.random() * W, y1 = side ? Math.random() * H * .8 : -10;
    const x2 = side ? W + 10 : Math.random() * W, y2 = side ? Math.random() * H * .8 : H * (.5 + Math.random() * .4);
    bolt(x1, y1, x2, y2, color, 1.4);
    setTimeout(() => bolt(x1, y1, x2, y2, color, 1), 120);
    setTimeout(() => bolt(x1, y1, x2, y2, '#ffffff', .7), 260);
    flash(); sfx.zap();
  }

  let quoteTimer;
  function showQuote() {
    const [q, by] = pick(QUOTES);
    const box = $('#quote'), qt = box.querySelector('.quote-text'), qb = box.querySelector('.quote-by');
    qt.textContent = ''; qb.textContent = '';
    box.classList.add('show');
    sfx.blip(1200);
    let i = 0;
    clearInterval(quoteTimer);
    quoteTimer = setInterval(() => {
      qt.textContent = q.slice(0, ++i);
      if (i >= q.length) { clearInterval(quoteTimer); qb.textContent = '— ' + by; setTimeout(() => box.classList.remove('show'), 6500); }
    }, 32);
  }

  function overlaySlide(html, color, size = 38, y) {
    const el = document.createElement('div');
    el.className = 'overlay-text slide';
    el.innerHTML = html;
    Object.assign(el.style, { top: (y ?? (15 + Math.random() * 55)) + '%', left: 0, color, fontSize: size + 'px', textShadow: `0 0 18px ${color}`, opacity: .85 });
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 7200);
  }
  function overlayBoom(text, color, sub) {
    const el = document.createElement('div');
    el.className = 'overlay-text boom';
    el.innerHTML = `<div style="font-size:12px;letter-spacing:8px;text-align:center;opacity:.8">${sub || ''}</div><div>${text}</div>`;
    Object.assign(el.style, { color, fontSize: 'clamp(32px, 6vw, 72px)', textShadow: `0 0 24px ${color}, 0 0 60px ${color}`, textAlign: 'center' });
    document.body.appendChild(el);
    flash();
    const [cx, cy] = [W / 2, H * .42];
    ring(cx, cy, color, Math.max(W, H) * .5); ring(cx, cy, color, Math.max(W, H) * .35, .15);
    burst(cx, cy, color, 80, 9);
    setTimeout(() => el.remove(), 2500);
  }

  const EVENTS = {
    tesla: () => teslaArc(pick(['#9fd8ff', '#c49bff', '#ffffff'])),
    quote: showQuote,
    fact: () => { const [a, b] = pick(FACTS); toast(a, b, pick(['#5ad1ff', '#39ff14', '#ffb000', '#ff4fd8'])); sfx.blip(990); },
    maxwell: () => overlaySlide('∇·E = ρ/ε₀ &nbsp;&nbsp; ∇·B = 0 &nbsp;&nbsp; ∇×E = −∂B/∂t &nbsp;&nbsp; ∇×B = μ₀J + μ₀ε₀∂E/∂t', '#00e5ff', 32),
    lissajous: () => {
      const r = 60 + Math.random() * 40, pairs = [[1, 2], [3, 2], [3, 4], [5, 4], [2, 3], [1, 3]], [a, b] = pick(pairs);
      liss.push({ x: r + 40 + Math.random() * (W - 2 * r - 80), y: r + 120 + Math.random() * (H - 2 * r - 240), r, a, b, d: Math.PI / 2, life: 0, max: 7, color: pick(['#39ff14', '#00e5ff', '#ffb000']) });
      sfx.blip(660);
    },
    electrons: () => { swarms.push({ y: H * (.2 + Math.random() * .6), amp: 20 + Math.random() * 50, f: .01 + Math.random() * .02, n: 30, life: 0, max: 6, color: pick(['#5ad1ff', '#39ff14', '#ffb000']) }); },
    gigawatts: () => {
      overlayBoom('1.21 GIGAWATTS!', '#ffb000', 'GREAT SCOTT');
      setTimeout(() => { bolt(0, 0, W / 2, H * .42, '#ffd36b', 1.3); bolt(W, 0, W / 2, H * .42, '#ffd36b', 1.3); sfx.zap(); }, 120);
    },
    reactor: () => {
      const cx = W / 2, cy = H / 2;
      for (let k = 0; k < 5; k++) ring(cx, cy, '#7fe9ff', 120 + k * 90, k * .12);
      toast('ARC REACTOR', 'Palladium-free core stable at 100%.', '#7fe9ff');
      sfx.hum();
    },
    resistor: () => {
      const vals = [
        [['#a52a2a', '#000', '#ff0000', '#d4af37'], '1 kΩ ±5%'], [['#ffd700', '#8a2be2', '#ff8c00', '#d4af37'], '47 kΩ ±5%'],
        [['#ff0000', '#ff0000', '#a52a2a', '#d4af37'], '220 Ω ±5%'], [['#a52a2a', '#000', '#ffd700', '#c0c0c0'], '100 kΩ ±10%'],
        [['#ff8c00', '#ff8c00', '#ff0000', '#d4af37'], '3.3 kΩ ±5%'],
      ];
      const [bands, text] = pick(vals);
      resistors.push({ bands, text: `${text} — decode it!`, y: H * (.25 + Math.random() * .5), life: 0, max: 8 });
    },
    sweep: () => overlaySlide('0110 1000 0110 0101 0111 0010 0111 0100 0111 1010 &nbsp;·&nbsp; 1 + 1 = 10', '#39ff14', 26),
  };
  let lastEvent = '';
  function scheduleEvent() {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = (reduced ? 60 : 16) * 1000 + Math.random() * 20000;
    setTimeout(() => {
      if (!document.hidden) {
        let k; do { k = pick(Object.keys(EVENTS)); } while (k === lastEvent);
        lastEvent = k;
        EVENTS[k]();
      }
      scheduleEvent();
    }, delay);
  }

  // ------------------------------------------------------------------ toasts
  function toast(t1, t2, color = '#5ad1ff') {
    const el = document.createElement('div');
    el.className = 'toast';
    el.style.setProperty('--c', color);
    el.innerHTML = `<div class="t1"></div><div class="t2"></div>`;
    el.querySelector('.t1').textContent = t1; el.querySelector('.t2').textContent = t2;
    const box = $('#toasts');
    box.appendChild(el);
    while (box.children.length > 4) box.firstChild.remove();
    setTimeout(() => el.remove(), 3700);
  }

  // ------------------------------------------------------------------ sound (Web Audio synth)
  const sfx = (() => {
    let ac = null;
    const ok = () => {
      if (!state.sound) return null;
      if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
      if (ac.state === 'suspended') ac.resume();
      return ac;
    };
    function tone(f1, f2, dur, type = 'sine', vol = .15, delay = 0) {
      const a = ok(); if (!a) return;
      const t0 = a.currentTime + delay, o = a.createOscillator(), g = a.createGain();
      o.type = type; o.frequency.setValueAtTime(f1, t0); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t0 + dur);
      g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
      o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + dur + .02);
    }
    function noise(dur, vol = .2, freq = 3000) {
      const a = ok(); if (!a) return;
      const buf = a.createBuffer(1, a.sampleRate * dur, a.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < .3 ? 1 : .2);
      const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
      s.buffer = buf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = .8;
      g.gain.setValueAtTime(vol, a.currentTime); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + dur);
      s.connect(f).connect(g).connect(a.destination); s.start();
    }
    return {
      powerUp() { tone(110, 880, .45, 'sawtooth', .07); tone(220, 1760, .35, 'square', .03, .05); noise(.25, .15, 4000); },
      powerDown() { tone(700, 60, .6, 'sawtooth', .07); noise(.35, .1, 1200); },
      thud() { tone(140, 40, .5, 'sine', .3); noise(.2, .15, 300); },
      blip(f = 880) { tone(f, f * 1.01, .08, 'square', .04); },
      zap() { noise(.4, .18, 2500); tone(1500, 200, .3, 'sawtooth', .03); },
      hum() { tone(60, 62, 1.2, 'sine', .15); tone(120, 124, 1.2, 'triangle', .05); },
    };
  })();

  const soundBtn = $('#sound-btn');
  const syncSoundBtn = () => { soundBtn.textContent = state.sound ? '🔊' : '🔇'; };
  soundBtn.addEventListener('click', () => { state.sound = !state.sound; save(); syncSoundBtn(); sfx.blip(); });
  syncSoundBtn();

  // ------------------------------------------------------------------ keyboard, clock, sync
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea')) return;
    const idx = ['1', '2', '3'].indexOf(e.key);
    if (idx >= 0) toggle(COURSES[idx].id);
    else if (e.key === 'm' || e.key === 'M') soundBtn.click();
    else if (e.code === 'Space') {
      e.preventDefault();
      COURSES.forEach(c => { if (state.timers[c.id].startedAt) stop(c.id); });
    }
  });

  // keep multiple tabs in sync
  window.addEventListener('storage', e => { if (e.key === KEY) { state = load(); syncSoundBtn(); } });

  const clockEl = $('#clock');
  setInterval(() => { clockEl.textContent = new Date().toLocaleTimeString([], { hour12: false }); }, 1000);
  clockEl.textContent = new Date().toLocaleTimeString([], { hour12: false });

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(frame);

  // intro: boot sequence
  setTimeout(() => {
    toast('SYSTEM BOOT', 'Three channels online: EMAG · DLOG · ISS1', '#5ad1ff');
    const [bx, by] = center($('.brand-icon'));
    COURSES.forEach((c, i) => setTimeout(() => {
      const [dx, dy] = center(ui[c.id].dial);
      bolt(bx, by, dx, dy, c.color, .8);
      ring(dx, dy, c.color, 160);
    }, 250 + i * 220));
  }, 400);
  scheduleEvent();

  // expose for debugging / demo: FinalsLab.fire('gigawatts')
  window.FinalsLab = { fire: k => EVENTS[k] && EVENTS[k](), events: Object.keys(EVENTS) };
})();
