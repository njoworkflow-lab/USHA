// /next/: the elevated home page's behaviour (markup: next.mjs, styles: next.css).
//   the sky     one WebGL point field behind the page: stars, soft bokeh dust
//               and "signals" that stream into whichever USHA is on screen.
//               Tiers by device; it stops when the tab is hidden and draws a
//               single still frame for reduced motion. No WebGL: a CSS sky.
//   the stages  each one explains a part by being touched: the eight readings,
//               her team's orbit, the thread, the recorded mission, the hub,
//               the CRM, the scoreboard, the plans.
// One clock for everything; a stage only works while it is on screen.
(() => {
  const D = document, H = D.documentElement, B = D.body;
  const $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const phone = () => innerWidth < 820;
  // the clock's state (declared first: the stages below wake it while they set up)
  let raf = 0, last = 0, still = reduce;
  const t0 = performance.now(), keep = new Set();
  const low = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);

  // ---------- which section is on screen: tone, live stages, the header ----------
  const sections = $$('.nx-hero,.nx-s');
  const TONES = { ember: '#FF6A2B', violet: '#9B7BFF', gold: '#F6B53F', sapphire: '#4C97FF', teal: '#2FD0B5' };
  const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  let tone = hexRgb(TONES.ember), toneTo = tone.slice();
  const live = new Set();
  if ('IntersectionObserver' in window) {
    const near = new IntersectionObserver((es) => es.forEach((e) => {
      e.target.classList.toggle('live', e.isIntersecting);
      if (e.isIntersecting) live.add(e.target.id); else live.delete(e.target.id);
      kick();
    }), { rootMargin: '80px 0px' });
    const mid = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const c = TONES[e.target.dataset.tone] || TONES.ember;
      B.style.setProperty('--tone', c); toneTo = hexRgb(c);
    }), { rootMargin: '-45% 0px -45% 0px' });
    sections.forEach((s) => { near.observe(s); mid.observe(s); });
  } else sections.forEach((s) => { s.classList.add('live'); live.add(s.id); });

  const hdr = $('.nx-h');
  const solid = () => hdr && hdr.classList.toggle('on', scrollY > 8);
  addEventListener('scroll', solid, { passive: true }); solid();

  // ---------- the sky ----------
  const cv = $('.nx-sky');
  let gl = null, prog = null, uni = {}, count = 0, dpr = 1, W = 0, Hh = 0;
  const focus = { x: 0, y: 0, k: 0, kTo: 0 };
  function skyInit() {
    if (!cv) return;
    try { gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' }); } catch (e) { gl = null; }
    if (!gl) { H.classList.add('nx-nogl'); return; }
    const vs = `attribute vec3 p;attribute vec4 s;uniform float t,sc,dp,fk;uniform vec2 res,f;uniform vec3 tone;varying float va;varying vec3 vc;varying float vk;
void main(){float z=p.z;vec2 q=p.xy;q.x+=sin(t*.05*(.4+z)+s.y)*.014*(.3+z);q.y=fract(q.y-sc*(.03+z*.2)-t*.003*(.2+z));vec2 px=q*res;
float a=s.w*(.72+.28*sin(t*(.6+z*1.7)+s.y*7.));float size=s.x;vec3 c=vec3(1.,.96,.93);
if(s.z>2.5){float u=fract(t*(.07+.07*z)+s.y);float e=u*u*(3.-2.*u);vec2 d=f-px;vec2 n=normalize(vec2(-d.y,d.x)+.0001);px=mix(px,f,e)+n*sin(u*3.1416)*(18.+60.*z)*sin(s.y*20.);a=s.w*sin(u*3.1416)*fk*1.5;size=s.x*(1.15-.6*e);c=mix(vec3(1.,.62,.36),tone,.35);}
else if(s.z>1.5){c=tone;}else if(s.z>.5){c=vec3(1.,.74,.58);}
vk=step(7.,s.x);va=a;vc=c;gl_Position=vec4(px.x/res.x*2.-1.,1.-px.y/res.y*2.,0.,1.);gl_PointSize=size*dp;}`;
    const fs = `precision mediump float;varying float va;varying vec3 vc;varying float vk;
void main(){float r=length(gl_PointCoord-.5)*2.;float soft=smoothstep(1.,0.,r);float disc=smoothstep(1.,.82,r)*(.5+.5*smoothstep(.2,1.,r));float a=mix(soft*soft,disc,vk)*va;gl_FragColor=vec4(vc*a,a);}`;
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { gl = null; H.classList.add('nx-nogl'); return; }
    gl.useProgram(prog);
    for (const k of ['t', 'sc', 'dp', 'fk', 'res', 'f', 'tone']) uni[k] = gl.getUniformLocation(prog, k);
    count = reduce ? 520 : low ? 700 : phone() ? 1250 : 2400;
    let seed = 7; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const P = new Float32Array(count * 3), S = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      const z = rnd() * rnd(), k = rnd();
      // kinds: 0 star, 1 warm star, 2 a star in the section's colour, 3 a signal; big sizes are bokeh discs
      const signal = !reduce && i % 9 === 0, bokeh = !signal && k > 0.9;
      P[i * 3] = rnd(); P[i * 3 + 1] = rnd(); P[i * 3 + 2] = z;
      S[i * 4] = signal ? 2.2 + rnd() * 2.6 : bokeh ? 8 + rnd() * 20 * (0.4 + z) : 1 + z * 2.6 + rnd() * 0.8;
      S[i * 4 + 1] = rnd() * 6.283;
      S[i * 4 + 2] = signal ? 3 : k < 0.07 ? 2 : k < 0.2 ? 1 : 0;
      S[i * 4 + 3] = signal ? 0.85 : bokeh ? 0.035 + rnd() * 0.06 : 0.2 + z * 0.75;
    }
    const buf = (data, name, n) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); const l = gl.getAttribLocation(prog, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 0, 0); };
    buf(P, 'p', 3); buf(S, 's', 4);
    gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 0);
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); gl = null; H.classList.add('nx-nogl'); });
    skySize();
  }
  function skySize() {
    if (!gl) return;
    dpr = Math.min(devicePixelRatio || 1, low ? 1 : 1.5);
    W = cv.clientWidth; Hh = cv.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr);
    gl.viewport(0, 0, cv.width, cv.height);
  }
  // the signals stream into the USHA nearest the middle of the screen
  const faces = $$('.nx-u');
  function findFocus() {
    let best = null, bd = 1e9;
    for (const f of faces) {
      const sec = f.closest('.nx-hero,.nx-s');
      if (sec && !live.has(sec.id)) continue;
      const r = f.getBoundingClientRect();
      if (!r.width || r.bottom < 0 || r.top > innerHeight) continue;
      const d = Math.abs(r.top + r.height / 2 - innerHeight * 0.4);
      if (d < bd && r.width > 60) { bd = d; best = r; }
    }
    if (best) { focus.x = best.left + best.width / 2; focus.y = best.top + best.height * 0.55; focus.kTo = 1; } else focus.kTo = 0;
  }
  function skyDraw(t, dt) {
    if (!gl) return;
    focus.k += (focus.kTo - focus.k) * Math.min(1, dt * 2.5);
    for (let i = 0; i < 3; i++) tone[i] += (toneTo[i] - tone[i]) * Math.min(1, dt * 2);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uni.t, t); gl.uniform1f(uni.sc, scrollY / Math.max(1, innerHeight)); gl.uniform1f(uni.dp, dpr); gl.uniform1f(uni.fk, focus.k);
    gl.uniform2f(uni.res, W, Hh); gl.uniform2f(uni.f, focus.x, focus.y); gl.uniform3f(uni.tone, tone[0], tone[1], tone[2]);
    gl.drawArrays(gl.POINTS, 0, count);
  }

  // ---------- stages ----------
  const ticks = []; // [sectionId, fn(t, dt)]
  const onTick = (id, fn) => ticks.push([id, fn]);
  const pick = (root, sel, i) => $$(sel, root).forEach((el) => el.classList.toggle('on', +el.dataset.i === i));

  // 01 the eight readings
  (() => {
    const root = $('#reads'); if (!root) return;
    const segs = $$('.nx-rg', root);
    let cur = -1, auto = true, next = 0;
    function set(i, user) {
      if (user) auto = false;
      if (i === cur) return;
      cur = i; pick(root, '.nx-rg', i); pick(root, '.nx-rp', i);
      segs.forEach((g) => g.setAttribute('aria-pressed', String(+g.dataset.i === i)));
    }
    segs.forEach((g) => {
      g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0');
      g.setAttribute('aria-label', $('h3', $(`.nx-rp[data-i="${g.dataset.i}"]`, root)).textContent);
      g.addEventListener('click', () => set(+g.dataset.i, true));
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(+g.dataset.i, true); } });
    });
    set(0);
    onTick('reads', (t) => { if (auto && !reduce && t > next) { if (next) set((cur + 1) % segs.length); next = t + 3.4; } });
  })();

  // 02 her team: the orbit
  (() => {
    const root = $('#nxOrbit'); if (!root) return;
    const obs = $$('.nx-ob', root), n = obs.length, step = Math.PI * 2 / n, sec = root.closest('.nx-s');
    let sel = 0, rot = 0, to = 0, idle = 0, nextAuto = 0, drawn = '';
    function choose(i, user) {
      i = (i % n + n) % n;
      let d = (-i * step - to) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2;
      to += d; sel = i;
      pick(sec, '.nx-oc', i);
      obs.forEach((b, k) => { $('.nt', b).classList.toggle('say', k === i); b.setAttribute('aria-pressed', String(k === i)); });
      if (user) idle = performance.now() + 9000;
      kick();
    }
    function place() {
      const w = root.clientWidth, h = root.clientHeight, rx = Math.min(w * 0.4, 300), ry = h * 0.33;
      const key = `${rot.toFixed(3)}|${w}|${h}`;
      if (key === drawn) return; drawn = key;
      obs.forEach((b, i) => {
        const a = rot + i * step, depth = Math.cos(a), d01 = (depth + 1) / 2;
        const x = Math.sin(a) * rx, y = depth * ry - Math.max(0, -depth - 0.45) * h * 0.2, s = 0.46 + 0.6 * d01 * d01;
        b.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(3)})`;
        b.style.opacity = (0.38 + 0.62 * d01).toFixed(2);
        b.style.zIndex = depth > 0.1 ? 7 + Math.round(depth * 3) : 1 + Math.round(d01 * 3);
      });
    }
    obs.forEach((b) => b.addEventListener('click', () => choose(+b.dataset.i, true)));
    $$('.nx-arrow', root).forEach((b) => b.addEventListener('click', () => choose(sel + +b.dataset.d, true)));
    let sx = null;
    root.addEventListener('pointerdown', (e) => { sx = e.clientX; }, { passive: true });
    root.addEventListener('pointerup', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 36) choose(sel + (e.clientX < sx ? 1 : -1), true); sx = null; }, { passive: true });
    root.addEventListener('pointercancel', () => { sx = null; }, { passive: true });
    choose(0); rot = to; place();
    addEventListener('resize', () => { drawn = ''; place(); });
    onTick('team', (t, dt) => {
      if (!reduce && performance.now() > idle && t > nextAuto) { if (nextAuto) choose(sel + 1); nextAuto = t + 4.2; }
      rot += (to - rot) * (reduce ? 1 : 1 - Math.exp(-dt * 4.5));
      if (Math.abs(to - rot) < 0.0005) rot = to;
      place();
    });
  })();

  // 03 the thread: answer the card
  (() => {
    const dc = $('.nx-dc'); if (!dc) return;
    dc.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-a]'); if (!b) return;
      const a = b.dataset.a;
      dc.dataset.state = a;
      $$('.nx-dc-r', dc).forEach((r) => { r.hidden = r.dataset.r !== a; });
      dispatchEvent(new Event(a === 'yes' ? 'usha:happy' : 'usha:think'));
    });
  })();

  // 04 the office: a recorded mission
  (() => {
    const root = $('#nxOffice'); if (!root) return;
    const beats = $$('.nx-beat', root), pips = $$('.nx-pips i', root), seats = $$('.nx-of-seat', root), usha = $('.nx-fu', root);
    const play = $('.nx-play', root), label = $('span', play), memo = $('.nx-memo', root), svg = $('.nx-of-beam', root), stage = $('.nx-of-stage', root);
    const N = beats.length, HOLD = 6.4, YOU = beats.findIndex((b) => b.dataset.who === 'you');
    let cur = 0, playing = false, left = HOLD, approved = false, ended = false;
    const lines = seats.map(() => { const l = D.createElementNS('http://www.w3.org/2000/svg', 'line'); svg.appendChild(l); return l; });
    function wire() {
      const s = stage.getBoundingClientRect(), u = usha.getBoundingClientRect();
      const ux = ((u.left + u.width / 2 - s.left) / s.width) * 100, uy = ((u.top + u.height * 0.86 - s.top) / s.height) * 100;
      seats.forEach((seat, i) => {
        const r = $('.nt', seat).getBoundingClientRect(), l = lines[i];
        l.setAttribute('x1', ux); l.setAttribute('y1', uy);
        l.setAttribute('x2', ((r.left + r.width / 2 - s.left) / s.width) * 100); l.setAttribute('y2', ((r.top + r.height * 0.1 - s.top) / s.height) * 100);
        l.style.setProperty('--c', getComputedStyle($('.nt', seat)).getPropertyValue('--c'));
      });
    }
    function show(i) {
      cur = clamp(i, 0, N - 1); left = HOLD;
      const who = beats[cur].dataset.who;
      root.dataset.beat = cur; root.dataset.who = who;
      beats.forEach((b, k) => b.classList.toggle('on', k === cur));
      pips.forEach((p, k) => { p.classList.toggle('done', k < cur); p.classList.toggle('on', k === cur); $('b', p).style.transform = k < cur ? 'none' : 'scaleX(0)'; });
      seats.forEach((s, k) => { const on = s.dataset.who === who; s.classList.toggle('on', on); $('.nt', s).classList.toggle('say', on); lines[k].classList.toggle('on', on || (who === 'usha' && cur !== N - 1)); });
      usha.classList.toggle('on', who === 'usha');
      memo.dataset.open = approved ? 2 : cur >= 6 ? 1 : 0;
      if (who === 'usha' && playing) dispatchEvent(new Event('usha:think'));
    }
    function setPlay(on) {
      playing = on; root.classList.toggle('playing', on);
      label.textContent = on ? label.dataset.pause : ended ? label.dataset.again : label.dataset.play;
      play.setAttribute('aria-pressed', String(on));
      if (on) keep.add('office'); else keep.delete('office');
      kick();
    }
    play.addEventListener('click', () => {
      if (playing) return setPlay(false);
      if (ended || cur === N - 1) { approved = false; ended = false; show(0); }
      setPlay(true); show(cur);
    });
    $$('.nx-step', root).forEach((b) => b.addEventListener('click', () => { ended = false; show(cur + +b.dataset.d); if (playing && cur === YOU && !approved) setPlay(true); }));
    $('.nx-yes', root).addEventListener('click', () => { approved = true; dispatchEvent(new Event('usha:happy')); show(YOU + 1); });
    addEventListener('resize', wire);
    wire(); show(0);
    onTick('office', (t, dt) => {
      if (!playing) return;
      if (cur === YOU && !approved) return; // the mission waits for your yes
      left -= dt;
      $('b', pips[cur]).style.transform = `scaleX(${clamp(1 - left / HOLD, 0, 1).toFixed(3)})`;
      if (left > 0) return;
      if (cur === N - 1) { ended = true; setPlay(false); return; }
      show(cur + 1);
    });
    // the seats settle after fonts and images arrive
    addEventListener('load', wire);
  })();

  // 05 the hub: one group open at a time
  (() => {
    const root = $('#nxHub'); if (!root) return;
    const rows = $$('.nx-hr', root);
    const open = (i) => rows.forEach((r, k) => { const on = k === i && !r.classList.contains('open'); r.classList.toggle('open', on); $('.nx-hr-b', r).setAttribute('aria-expanded', String(on)); $('.nt', r).classList.toggle('say', on); });
    rows.forEach((r, i) => $('.nx-hr-b', r).addEventListener('click', () => open(i)));
    open(1);
  })();

  // 06 the CRM: seven phones into one record
  (() => {
    const root = $('#nxCrm'); if (!root) return;
    const st = $('.nx-crm-st', root), chips = $$('.nx-chip', root), btn = $('.nx-crm-t', root);
    let on = false, done = false;
    function set(v) {
      on = v;
      if (v) {
        const s = st.getBoundingClientRect();
        chips.forEach((c) => { const r = c.getBoundingClientRect(); c.style.setProperty('--dx', `${(s.left + s.width / 2 - r.left - r.width / 2).toFixed(0)}px`); c.style.setProperty('--dy', `${(s.top + s.height / 2 - r.top - r.height / 2).toFixed(0)}px`); });
      }
      root.dataset.on = v ? 1 : 0;
    }
    btn.addEventListener('click', () => { done = true; set(!on); });
    if (reduce) { set(true); return; }
    let at = 0;
    onTick('crm', (t) => { if (done) return; if (!at) at = t + 1.6; else if (t > at) { done = true; set(true); } });
  })();

  // 07 the scoreboard: 492 dots
  (() => {
    const root = $('#nxScore'); if (!root) return;
    const c = $('.nx-dots', root), x = c.getContext('2d'), big = $('.nx-big b', root), opts = $$('.nx-bars button', root);
    const COLS = 41, ROWS = 12, TOTAL = 492;
    let n = 0, to = 428, col = '#FF6A2B', shown = -1;
    function draw() {
      const v = Math.round(n);
      if (v === shown) return; shown = v;
      const w = c.width, cell = w / COLS, r = cell * 0.3;
      x.clearRect(0, 0, w, c.height);
      for (let i = 0; i < TOTAL; i++) {
        x.fillStyle = i < v ? col : 'rgba(243,238,232,.13)';
        x.beginPath(); x.arc((i % COLS + 0.5) * cell, (Math.floor(i / COLS) + 0.5) * cell, i < v ? r : r * 0.72, 0, 6.2832); x.fill();
      }
      big.textContent = v;
    }
    function size() { const w = Math.round(c.clientWidth * Math.min(devicePixelRatio || 1, 2)); if (!w) return; c.width = w; c.height = Math.round(w / COLS * ROWS); shown = -1; draw(); }
    opts.forEach((b) => b.addEventListener('click', () => {
      opts.forEach((o) => o.setAttribute('aria-checked', String(o === b)));
      to = +b.dataset.n; col = getComputedStyle(b).getPropertyValue('--c').trim() || col; root.style.setProperty('--c', col);
      if (reduce) { n = to; shown = -1; draw(); } else { shown = -1; kick(); }
    }));
    addEventListener('resize', size); size();
    if (reduce) { n = to; shown = -1; draw(); }
    onTick('score', (t, dt) => { if (n !== to) { n += (to - n) * (1 - Math.exp(-dt * 5)); if (Math.abs(to - n) < 0.6) n = to; } draw(); });
  })();

  // 08 plans
  (() => {
    const root = $('#nxPlans'); if (!root) return;
    const tabs = $$('[role=tab]', root);
    const set = (i) => { tabs.forEach((t, k) => t.setAttribute('aria-selected', String(k === i))); pick(root, '.nx-pp', i); root.dataset.i = i; };
    tabs.forEach((t, i) => t.addEventListener('click', () => set(i)));
    set(1);
  })();

  // ---------- one clock ----------
  function frame(now) {
    raf = 0;
    const t = (now - t0) / 1000, dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    findFocus();
    skyDraw(t, dt);
    for (const [id, fn] of ticks) if (live.has(id)) fn(t, dt);
    if (!D.hidden && (!still || keep.size)) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && !D.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  skyInit();
  // reduced motion: no running clock; one frame whenever something changes
  D.addEventListener('visibilitychange', kick);
  addEventListener('resize', () => { skySize(); kick(); });
  if (reduce) addEventListener('scroll', kick, { passive: true });
  kick();
})();
