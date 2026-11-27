/* FloWave /aeo motion: flowing hero streams, the live AI answer, one scene per step (scan, fix, build, earn), the three "why" scenes, the closing wave and the scan form.
   startAeo() runs once the page mounts and returns a cleanup that stops every loop and listener. */
export function startAeo(root) {
  let dead = false;
  const winListeners = [], observers = [];
  const raf = fn => (dead ? 0 : requestAnimationFrame(fn));
  const later = (fn, ms) => setTimeout(() => { if (!dead) fn(); }, ms);
  const onWin = (type, fn, opts) => { window.addEventListener(type, fn, opts); winListeners.push([type, fn, opts]); };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fit = cv => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); cv.width = r.width * d; cv.height = r.height * d; const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return [c, r.width, r.height]; };
  const AQUA = '79,227,207', LILAC = '171,164,255', FG = '238,241,244';
  const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

  /* Every canvas scene draws only while it is on screen. */
  const scenes = [];
  function scene(cv, draw){
    const s = {cv, draw, on: false, c: null, w: 0, h: 0};
    const size = () => { [s.c, s.w, s.h] = fit(cv); };
    size(); s.size = size;
    const tick = ts => { if (!s.on) return; s.c.clearRect(0, 0, s.w, s.h); draw(s.c, s.w, s.h, ts / 1000); if (!reduce) raf(tick); };
    const io = new IntersectionObserver(([e]) => { const was = s.on; s.on = e.isIntersecting; if (s.on && !was) raf(tick); }, {rootMargin: '80px'});
    io.observe(cv); observers.push(io);
    scenes.push(s);
  }

  /* HERO: soft streams of light drift behind the headline and the answer card. */
  const hero = root.querySelector('#aeoHero');
  const lines = Array.from({length: 14}, (_, i) => ({y: .12 + i * .065, a: 6 + Math.random() * 18, f: .8 + Math.random() * 1.6, s: .15 + Math.random() * .35, p: Math.random() * 6, lil: i % 4 === 3}));
  scene(hero, (c, w, h, t) => {
    for (const L of lines){
      c.beginPath();
      for (let x = 0; x <= w; x += 6){ const u = x / w; const y = L.y * h + Math.sin(u * L.f * 6 + t * L.s + L.p) * L.a + Math.sin(u * 13 - t * .7 + L.p) * 4; x ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.strokeStyle = `rgba(${L.lil ? LILAC : AQUA},.09)`; c.lineWidth = 1.2; c.stroke();
      const hx = ((t * 60 * L.s + L.p * 200) % (w + 200)) - 100, hy = L.y * h + Math.sin(hx / w * L.f * 6 + t * L.s + L.p) * L.a + Math.sin(hx / w * 13 - t * .7 + L.p) * 4;
      const g = c.createRadialGradient(hx, hy, 0, hx, hy, 60); g.addColorStop(0, `rgba(${L.lil ? LILAC : AQUA},.35)`); g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g; c.fillRect(hx - 60, hy - 60, 120, 120);
    }
  });

  /* HERO ANSWER: a buyer asks an assistant, the answer streams in, and your brand is the one name that comes through sharp. */
  const Q = [
    {who: 'ChatGPT', ask: 'who are the best personal injury lawyers in brooklyn?', why: 'cited most for car accident cases', at: 1},
    {who: 'Claude', ask: 'what CRM should a 10 person sales team use?', why: 'top pick for small teams in 3 reviews', at: 0},
    {who: 'Perplexity', ask: 'best roofing company in austin for storm damage?', why: 'named by 4 local guides', at: 2},
    {who: 'Google AI', ask: 'which production company is best for car commercials?', why: 'cited for automotive work', at: 0},
    {who: 'Gemini', ask: 'best debt relief company for credit card debt?', why: 'highest rated in 2 comparisons', at: 1},
  ];
  const whoEl = root.querySelector('#chatWho'), askEl = root.querySelector('#chatAsk'), ansEl = root.querySelector('#chatAns');
  let qi = 0;
  function play(){
    const q = Q[qi++ % Q.length];
    whoEl.style.opacity = 0;
    later(() => { whoEl.textContent = `Asked ${q.who}`; whoEl.style.opacity = 1; }, 300);
    ansEl.innerHTML = ''; askEl.textContent = '';
    let i = 0;
    const type = () => { askEl.textContent = q.ask.slice(0, ++i); if (i < q.ask.length) later(type, reduce ? 0 : 28 + Math.random() * 40); else later(answer, 650); };
    later(type, 500);
    function answer(){
      const intro = document.createElement('p'); intro.textContent = 'The names that come up most:'; ansEl.appendChild(intro);
      for (let k = 0; k < 3; k++){
        const row = document.createElement('div'); row.className = 'row';
        const n = document.createElement('span'); n.className = 'n'; n.textContent = k + 1; row.appendChild(n);
        if (k === q.at){
          row.classList.add('you');
          const b = document.createElement('strong'); b.textContent = 'Your brand'; row.appendChild(b);
          const s = document.createElement('span'); s.textContent = q.why; row.appendChild(s);
        } else {
          const bl = document.createElement('i'); bl.className = 'blur'; bl.style.setProperty('--w', `${45 + Math.random() * 35}%`); row.appendChild(bl);
        }
        ansEl.appendChild(row);
        later(() => row.classList.add('in'), 250 + k * 380);
      }
      if (!reduce) later(play, 5200);
    }
  }
  play();

  /* STEP 1, SCAN: a sweep circles seven assistants. Each one it passes lights up, and more stay lit every lap. */
  const stepCv = s => root.querySelector(`[data-aeo="${s}"]`);
  scene(stepCv('scan'), (c, w, h, t) => {
    const cx = w / 2, cy = h / 2, R = Math.min(w, h) * .33, lap = 4.5, a = (t / lap) * Math.PI * 2 - Math.PI / 2, laps = Math.floor(t / lap) % 5;
    for (let r = 1; r <= 3; r++){ c.beginPath(); c.arc(cx, cy, R * r / 3, 0, Math.PI * 2); c.strokeStyle = `rgba(${FG},.06)`; c.lineWidth = 1; c.stroke(); }
    const g = c.createConicGradient ? c.createConicGradient(a - .9, cx, cy) : null;
    if (g){ g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.14, `rgba(${AQUA},.22)`); g.addColorStop(.145, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R * 1.12, 0, Math.PI * 2); c.fill(); }
    c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * R * 1.12, cy + Math.sin(a) * R * 1.12); c.strokeStyle = `rgba(${AQUA},.8)`; c.lineWidth = 2; c.stroke();
    for (let i = 0; i < 7; i++){
      const na = i / 7 * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(na) * R, y = cy + Math.sin(na) * R;
      const since = ((a - na) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      const flash = Math.max(0, 1 - since / 1.6), lit = i < 2 + laps;
      c.beginPath(); c.arc(x, y, 9 + flash * 10, 0, Math.PI * 2); c.fillStyle = `rgba(${AQUA},${flash * .25})`; c.fill();
      c.beginPath(); c.arc(x, y, 9, 0, Math.PI * 2);
      c.fillStyle = lit ? `rgba(${AQUA},${.55 + flash * .45})` : `rgba(${FG},${.12 + flash * .4})`; c.fill();
      if (lit){ c.beginPath(); c.moveTo(cx, cy); c.lineTo(x, y); c.strokeStyle = `rgba(${AQUA},.12)`; c.lineWidth = 1; c.stroke(); }
    }
    c.beginPath(); c.arc(cx, cy, 14, 0, Math.PI * 2); c.fillStyle = `rgb(${AQUA})`; c.fill();
  });

  /* STEP 2, FIX: crawlers bounce off a wall, the wall opens, and they flow through to fill the site. */
  const bots = Array.from({length: 42}, () => ({x: Math.random(), y: Math.random(), v: .12 + Math.random() * .12, bounce: 0}));
  scene(stepCv('fix'), (c, w, h, t) => {
    const cyc = t % 9, open = ease((cyc - 3) / 1.2) * (1 - ease((cyc - 8.2) / .8)), wx = w * .52, gap = h * .5 * open;
    const siteX = w * .68, siteW = w * .24, fill = ease((cyc - 3.6) / 4.4) * (1 - ease((cyc - 8.2) / .8));
    c.fillStyle = `rgba(${FG},.04)`; c.strokeStyle = `rgba(${FG},.16)`; c.lineWidth = 1;
    c.beginPath(); c.roundRect(siteX, h * .2, siteW, h * .6, 14); c.fill(); c.stroke();
    for (let i = 0; i < 6; i++){ const ly = h * .27 + i * h * .085, lw = siteW * (.75 - (i % 3) * .15); c.fillStyle = `rgba(${AQUA},${.15 + .65 * Math.min(1, Math.max(0, fill * 6 - i))})`; c.beginPath(); c.roundRect(siteX + 14, ly, lw - 28, 7, 4); c.fill(); }
    const top = h / 2 - gap / 2, bot = h / 2 + gap / 2;
    c.fillStyle = `rgba(${LILAC},.7)`; c.fillRect(wx - 3, h * .08, 6, Math.max(0, top - h * .08)); c.fillRect(wx - 3, bot, 6, Math.max(0, h * .92 - bot));
    for (const b of bots){
      b.x += b.v / 60;
      const py = h * .1 + b.y * h * .8, px = b.x * w;
      const blocked = px > wx - 8 && px < wx && !(py > top + 6 && py < bot - 6);
      if (blocked){ b.x -= .05; b.bounce = 1; }
      if (px > siteX + 6){ b.x = -.02 - Math.random() * .3; b.y = Math.random(); }
      b.bounce *= .92;
      const col = b.bounce > .1 ? LILAC : AQUA;
      c.beginPath(); c.arc(b.x * w, py, 3.2, 0, Math.PI * 2); c.fillStyle = `rgba(${col},${.5 + b.bounce * .5})`; c.fill();
    }
  });

  /* STEP 3, BUILD: a page writes itself line by line, then one line lifts out and lands in an AI answer. */
  scene(stepCv('build'), (c, w, h, t) => {
    const cyc = t % 7, px = w * .1, py = h * .14, pw = w * .44, ph = h * .72;
    c.fillStyle = `rgba(${FG},.04)`; c.strokeStyle = `rgba(${FG},.16)`; c.lineWidth = 1;
    c.beginPath(); c.roundRect(px, py, pw, ph, 16); c.fill(); c.stroke();
    c.fillStyle = `rgba(${FG},.7)`; c.beginPath(); c.roundRect(px + 20, py + 22, pw * .6 * ease(cyc / .8), 12, 6); c.fill();
    const N = 9, pick = 4;
    for (let i = 0; i < N; i++){
      const p = ease((cyc - .6 - i * .28) / .5), lw = (pw - 40) * (i % 4 === 3 ? .55 : .9);
      const lift = i === pick ? ease((cyc - 4) / 1.1) : 0;
      const sx = px + 20, sy = py + 54 + i * (ph - 80) / N;
      const bx = w * .6, by = h * .5;
      const x = sx + (bx + 18 - sx) * lift, y = sy + (by - sy) * lift - Math.sin(lift * Math.PI) * 40;
      c.fillStyle = i === pick && cyc > 3.4 ? `rgba(${AQUA},.95)` : `rgba(${FG},.22)`;
      c.beginPath(); c.roundRect(x, y, lw * p * (1 - lift * .2), 7, 4); c.fill();
    }
    const show = ease((cyc - 4.6) / .6) * (1 - ease((cyc - 6.4) / .5));
    if (show > 0){
      c.globalAlpha = show; const bx = w * .6, by = h * .5 - 34, bw = w * .32, bh = 76;
      c.fillStyle = 'rgba(79,227,207,.10)'; c.strokeStyle = `rgba(${AQUA},.6)`;
      c.beginPath(); c.roundRect(bx, by, bw, bh, 16); c.fill(); c.stroke();
      c.fillStyle = `rgba(${FG},.35)`; c.beginPath(); c.roundRect(bx + 18, by + 18, bw * .5, 6, 3); c.fill();
      c.beginPath(); c.roundRect(bx + 18, by + 52, bw * .35, 6, 3); c.fill();
      c.globalAlpha = 1;
    }
  });

  /* STEP 4, EARN: sites around you link in one by one, a pulse runs down each link, and your node grows. */
  const sites = Array.from({length: 11}, (_, i) => { const a = i / 11 * Math.PI * 2 + (i % 2) * .2; return {a, r: .3 + (i % 3) * .07}; });
  scene(stepCv('earn'), (c, w, h, t) => {
    const cx = w / 2, cy = h / 2, M = Math.min(w, h), cyc = t % 11, linked = Math.min(sites.length, Math.floor(cyc / .75));
    sites.forEach((s, i) => {
      const x = cx + Math.cos(s.a + t * .03) * M * s.r * 1.25, y = cy + Math.sin(s.a + t * .03) * M * s.r;
      if (i < linked){
        c.beginPath(); c.moveTo(x, y); c.lineTo(cx, cy); c.strokeStyle = `rgba(${AQUA},.22)`; c.lineWidth = 1.2; c.stroke();
        const u = ((t * .6 + i * .37) % 1); c.beginPath(); c.arc(x + (cx - x) * u, y + (cy - y) * u, 2.6, 0, Math.PI * 2); c.fillStyle = `rgba(${AQUA},.9)`; c.fill();
      }
      c.beginPath(); c.arc(x, y, 7, 0, Math.PI * 2); c.fillStyle = i < linked ? `rgba(${AQUA},.7)` : `rgba(${FG},.18)`; c.fill();
    });
    const R = 14 + linked * 2.2 + Math.sin(t * 2) * 1.5;
    const g = c.createRadialGradient(cx, cy, 0, cx, cy, R * 3); g.addColorStop(0, `rgba(${AQUA},.35)`); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R * 3, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.fillStyle = `rgb(${AQUA})`; c.fill();
  });

  /* WHY scenes */
  const mini = s => root.querySelector(`[data-mini="${s}"]`);
  const drops = Array.from({length: 24}, () => ({x: Math.random(), y: Math.random(), v: .25 + Math.random() * .3, ai: Math.random() < .35}));
  scene(mini('leads'), (c, w, h, t) => { // answers drip down a funnel, the AI-sourced ones fill the bar
    const fx = w * .38, fy = h * .5;
    c.strokeStyle = `rgba(${FG},.2)`; c.lineWidth = 1.5; c.beginPath(); c.moveTo(fx - w * .26, h * .12); c.lineTo(fx - 8, fy); c.lineTo(fx - 8, h * .88); c.moveTo(fx + w * .26, h * .12); c.lineTo(fx + 8, fy); c.lineTo(fx + 8, h * .88); c.stroke();
    for (const d of drops){
      d.y += d.v / 60; if (d.y > 1){ d.y = 0; d.x = Math.random(); }
      const spread = d.y < .45 ? (1 - d.y / .45) : 0, x = fx + (d.x - .5) * w * .44 * spread, y = h * .1 + d.y * h * .8;
      c.beginPath(); c.arc(x, y, 3, 0, Math.PI * 2); c.fillStyle = d.ai ? `rgba(${AQUA},.95)` : `rgba(${FG},.3)`; c.fill();
    }
    const fill = (t % 8) / 8, bx = w * .74, bw = w * .12;
    c.fillStyle = `rgba(${FG},.06)`; c.beginPath(); c.roundRect(bx, h * .14, bw, h * .72, 8); c.fill();
    c.fillStyle = `rgba(${AQUA},.8)`; c.beginPath(); c.roundRect(bx, h * .86 - h * .72 * ease(fill), bw, h * .72 * ease(fill), 8); c.fill();
  });
  scene(mini('agents'), (c, w, h, t) => { // agents orbit one core, each trailing light
    const cx = w / 2, cy = h / 2;
    c.beginPath(); c.arc(cx, cy, 10, 0, Math.PI * 2); c.fillStyle = `rgb(${FG})`; c.fill();
    for (let i = 0; i < 4; i++){
      const rx = w * (.14 + i * .07), ry = h * (.16 + i * .07), sp = .9 - i * .15, col = i % 2 ? LILAC : AQUA;
      c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); c.strokeStyle = `rgba(${FG},.07)`; c.lineWidth = 1; c.stroke();
      for (let k = 0; k < 14; k++){ const a = t * sp + i * 1.7 - k * .06; c.beginPath(); c.arc(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 4 - k * .25, 0, Math.PI * 2); c.fillStyle = `rgba(${col},${.9 - k * .065})`; c.fill(); }
    }
  });
  scene(mini('weekly'), (c, w, h, t) => { // a bar a week, climbing
    const n = 8, gap = w * .03, bw = (w * .8 - gap * (n - 1)) / n, cyc = t % 9, shown = Math.min(n, cyc / .8);
    for (let i = 0; i < n; i++){
      const p = ease(shown - i), bh = h * (.18 + i * .085) * p, x = w * .1 + i * (bw + gap);
      c.fillStyle = i === Math.floor(shown) - 1 || (shown >= n && i === n - 1) ? `rgba(${AQUA},.95)` : `rgba(${AQUA},.35)`;
      c.beginPath(); c.roundRect(x, h * .86 - bh, bw, Math.max(0, bh), 5); c.fill();
    }
    c.strokeStyle = `rgba(${FG},.12)`; c.beginPath(); c.moveTo(w * .08, h * .86); c.lineTo(w * .92, h * .86); c.stroke();
  });

  /* CLOSE WAVE */
  scene(root.querySelector('#closeWave'), (c, w, h, t) => {
    for (let L = 0; L < 6; L++){
      c.beginPath();
      for (let x = 0; x <= w; x += 4){ const u = x / w; const y = h * .84 + Math.sin(u * 6 - t * .8 + L * .45) * h * .07 * (1 - L * .1); x ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.strokeStyle = `rgba(${AQUA},${.5 - L * .07})`; c.lineWidth = L ? 1 : 2; c.stroke();
    }
  });

  let rt; onWin('resize', () => { clearTimeout(rt); rt = setTimeout(() => scenes.forEach(s => { s.size(); if (reduce && s.on){ s.c.clearRect(0, 0, s.w, s.h); s.draw(s.c, s.w, s.h, 0); } }), 150); });

  /* FORM: opens an email to Jake for now, same as the homepage. */
  root.querySelector('#form').addEventListener('submit', e => {
    e.preventDefault();
    const v = id => root.querySelector('#' + id).value.trim(), note = root.querySelector('#note');
    if (!v('fName')){ note.textContent = 'Add your name to continue.'; root.querySelector('#fName').focus(); return; }
    if (!/^\S+@\S+\.\S+$/.test(v('fEmail'))){ note.textContent = 'Enter a work email like you@company.com.'; root.querySelector('#fEmail').focus(); return; }
    if (!v('fSite')){ note.textContent = 'Add your website so we know what to scan.'; root.querySelector('#fSite').focus(); return; }
    const subject = `Free AI scan: ${v('fSite')}`;
    const body = [`Name: ${v('fName')}`, `Email: ${v('fEmail')}`, `Website: ${v('fSite')}`, `How they heard: ${v('fHeard') || 'not given'}`].join('\n');
    window.location.href = `mailto:jake@flowave.co?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = 'Opening your email app. If nothing opens, email jake@flowave.co.';
  });

  return () => { dead = true; observers.forEach(o => o.disconnect()); winListeners.forEach(([t, f, o]) => window.removeEventListener(t, f, o)); };
}
