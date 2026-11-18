/* FloWave homepage motion: particle wordmark, streams, loop ring, agent scenes, vertical waves, closing wave and the partner form.
   startHome() runs once the page mounts and returns a cleanup that stops every loop and listener. */
export function startHome(root) {
  let dead = false;
  const winListeners = [];
  const raf = fn => (dead ? 0 : requestAnimationFrame(fn));
  const later = (fn, ms) => setTimeout(() => { if (!dead) fn(); }, ms);
  const onWin = (type, fn, opts) => { window.addEventListener(type, fn, opts); winListeners.push([type, fn, opts]); };

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fit = cv => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); cv.width = r.width * d; cv.height = r.height * d; const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return [c, r.width, r.height]; };

    /* HERO: the wordmark is built from points (each letter drawn on its own, so no "fl" ligature). They rush in on load, a wave keeps rippling through them, sparks fly off and return, and streams of light flow around the word like water around a rock. The cursor pushes everything away. */
    const cv = document.getElementById('hero'), slot = document.getElementById('slot'), heroEl = document.querySelector('.hero');
    let ctx, W, H, pts = [], streams = [], sz = 2, mx = -9999, my = -9999, t0 = 0, box = {l: 0, r: 0, cy: 0, hh: 0};
    const FAM = getComputedStyle(root).getPropertyValue('--display').trim() || '"Helvetica Neue", Arial, sans-serif';
    const FONT = fs => `800 ${fs}px ${FAM}`;
    function build(){
      [ctx, W, H] = fit(cv);
      const hr = heroEl.getBoundingClientRect(), sr = slot.getBoundingClientRect();
      const ox = sr.left - hr.left, oy = sr.top - hr.top, sw = sr.width, sh = sr.height;
      const gap = Math.max(3, Math.round(sw / 250)); sz = gap * .66;
      const off = document.createElement('canvas'); off.width = Math.ceil(sw); off.height = Math.ceil(sh);
      const o = off.getContext('2d'), word = 'flowave';
      let fs = sh * 1.05; o.font = FONT(fs);
      const track = () => -fs * .012;
      const total = () => [...word].reduce((s, ch) => s + o.measureText(ch).width, 0) + track() * (word.length - 1);
      fs *= Math.min(1, (sw * .96) / total()); o.font = FONT(fs);
      let x = (sw - total()) / 2; o.fillStyle = '#fff'; o.textBaseline = 'alphabetic';
      for (const ch of word){ o.fillText(ch, x, sh * .8); x += o.measureText(ch).width + track(); }
      const img = o.getImageData(0, 0, off.width, off.height).data;
      const old = pts; pts = [];
      let minY = 1e9, maxY = 0;
      for (let y = 0; y < off.height; y += gap) for (let x2 = 0; x2 < off.width; x2 += gap){
        if (img[(y * off.width + x2) * 4 + 3] > 120){
          const p = old[pts.length];
          minY = Math.min(minY, y); maxY = Math.max(maxY, y);
          pts.push({tx: ox + x2, ty: oy + y, x: p ? p.x : (Math.random() < .5 ? -40 : W + 40), y: p ? p.y : Math.random() * H, vx: p ? p.vx : 0, vy: 0, k: .7 + Math.random() * .6});
        }
      }
      box = {l: ox + (sw - total()) / 2, r: ox + (sw + total()) / 2, cy: oy + (minY + maxY) / 2, hh: (maxY - minY) / 2};
      const n = Math.round(Math.min(W, 1600) / 3.2);
      streams = Array.from({length: n}, () => newStream(true));
      if (reduce) pts.forEach(p => { p.x = p.tx; p.y = p.ty; });
    }
    const COLS = ['79,227,207', '171,164,255', '238,241,244'];
    function newStream(init){
      const lane = (Math.random() * 2 - 1);
      return {x: init ? Math.random() * W : -20 - Math.random() * 200, lane, v: 1.6 + Math.random() * 3.4, ph: Math.random() * 6.28, c: COLS[Math.random() < .55 ? 0 : Math.random() < .6 ? 1 : 2], a: .25 + Math.random() * .6, w: .6 + Math.random() * 1.4, len: 8 + Math.random() * 22, px: 0, py: 0};
    }
    function streamY(s, x, t){
      const base = box.cy + s.lane * H * .5;
      let y = base + Math.sin(x * .006 + t * 1.2 + s.ph) * 26 + Math.sin(x * .0021 - t * .6) * 40;
      const d = y - box.cy, need = box.hh * 1.25 + 14;
      if (Math.abs(d) < need){
        const pad = 160, u = x < box.l - pad || x > box.r + pad ? 0 : Math.min(1, Math.min(x - (box.l - pad), (box.r + pad) - x) / pad);
        const e = u * u * (3 - 2 * u), sign = d === 0 ? 1 : Math.sign(d);
        y += (box.cy + sign * (need + Math.abs(d) * .35) - y) * e;
      }
      return y;
    }
    function frame(ts){
      if (!t0) t0 = ts; const t = (ts - t0) / 1000;
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = 'round';
      for (const s of streams){
        s.x += s.v * (reduce ? 0 : 1);
        if (s.x > W + 40){ Object.assign(s, newStream(false)); continue; }
        let y = streamY(s, s.x, t);
        const dx = s.x - mx, dy = y - my, d2 = dx * dx + dy * dy;
        if (d2 < 14000){ y += dy / Math.sqrt(d2 || 1) * (14000 - d2) / 14000 * 40; }
        const tx = s.x - s.len, ty = streamY(s, tx, t);
        const g = ctx.createLinearGradient(tx, ty, s.x, y);
        g.addColorStop(0, `rgba(${s.c},0)`); g.addColorStop(1, `rgba(${s.c},${s.a})`);
        ctx.strokeStyle = g; ctx.lineWidth = s.w;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(s.x, y); ctx.stroke();
      }
      const pull = Math.min(1, t / .9), k = .05 + pull * .1;
      const front = ((t % 3.6) / 3.6) * (box.r - box.l + 600) + box.l - 300;
      for (const p of pts){
        if (!reduce && Math.random() < .0009){ p.vx += (Math.random() - .5) * 22; p.vy -= 6 + Math.random() * 14; }
        const pulse = Math.exp(-Math.pow((p.tx - front) / 50, 2));
        const wy = Math.sin(p.tx * .012 - t * 2.6) * 2.4 - pulse * 9;
        let ax = (p.tx - p.x) * k * p.k, ay = (p.ty + wy - p.y) * k * p.k;
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 10000){ const f = (10000 - d2) / 10000 * 7; const d = Math.sqrt(d2) || 1; ax += dx / d * f; ay += dy / d * f; }
        p.vx = (p.vx + ax) * .8; p.vy = (p.vy + ay) * .8; p.x += p.vx; p.y += p.vy;
        const band = Math.max(0, Math.sin(p.tx * .004 - t * 1.7 + p.ty * .002)), b = Math.min(1, band * band * band + pulse);
        ctx.fillStyle = b > .03 ? `rgb(${238 - b * 159 | 0},${241 - b * 14 | 0},${244 - b * 37 | 0})` : '#EEF1F4';
        ctx.fillRect(p.x, p.y, sz, sz);
      }
      if (!reduce) raf(frame);
    }
    const start = () => { build(); raf(frame); };
    (document.fonts && document.fonts.load) ? Promise.race([document.fonts.load(`800 200px ${FAM}`), new Promise(r => later(r, 1500))]).then(start) : start();
    heroEl.addEventListener('pointermove', e => { const r = heroEl.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    heroEl.addEventListener('pointerleave', () => { mx = my = -9999; });

    /* LOOP RING */
    const NS = 'http://www.w3.org/2000/svg', mk = (tag, at, p) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); p.appendChild(e); return e; };
    const names = ['Capture', 'Qualify', 'Route', 'Learn'], R = 170, C = 220;
    const st = names.map((n, i) => {
      const a = -Math.PI / 2 + i * Math.PI / 2, g = mk('g', {class: 'station'}, document.getElementById('stations'));
      mk('circle', {cx: C + R * Math.cos(a), cy: C + R * Math.sin(a), r: 9}, g);
      const lx = C + (R + 28) * Math.cos(a), ly = C + (R + 28) * Math.sin(a) + 5 + (i === 0 ? -6 : i === 2 ? 10 : 0);
      mk('text', {x: lx, y: ly, 'text-anchor': i === 1 ? 'start' : i === 3 ? 'end' : 'middle'}, g).textContent = n;
      return g;
    });
    const orb = Array.from({length: 8}, (_, k) => ({c: mk('circle', {r: k % 3 ? 2.2 : 3.4, fill: k % 3 ? '#4FE3CF' : '#ABA4FF'}, document.getElementById('orbit')), a: k / 8 * 6.283, v: .22 + (k % 3) * .07}));
    const arc = document.getElementById('arc'), cName = document.getElementById('cName'), CIRC = 2 * Math.PI * R;
    arc.setAttribute('stroke-dasharray', CIRC);
    const panels = [...document.querySelectorAll('.panel')]; let cur = -1;
    function loopScroll(){
      const mark = innerHeight * .5; let i = 0, frac = .06;
      panels.forEach((p, k) => { const r = p.getBoundingClientRect(); if (r.top < mark){ i = k; frac = (k + Math.min(1, (mark - r.top) / r.height)) / 4; } });
      arc.setAttribute('stroke-dashoffset', CIRC * (1 - Math.max(.06, Math.min(1, frac))));
      if (i === cur) return; cur = i;
      st.forEach((g, k) => { g.classList.toggle('on', k === i); g.classList.toggle('done', k < i); });
      panels.forEach((p, k) => p.classList.toggle('on', k === i));
      cName.textContent = names[i];
    }
    onWin('scroll', loopScroll, {passive: true}); loopScroll();
    let lt = 0;
    function orbit(ts){
      const dt = lt ? (ts - lt) / 1000 : 0; lt = ts;
      for (const o of orb){ o.a += o.v * dt; const a = o.a - Math.PI / 2; o.c.setAttribute('cx', C + R * Math.cos(a)); o.c.setAttribute('cy', C + R * Math.sin(a)); }
      if (!reduce) raf(orbit);
    }
    raf(orbit);

    /* AGENTS */
    const agents = [
      ['Scout', 'Watches every competitor ad in the vertical and flags the angles worth testing.', ['3 new rival hooks worth testing', 'Two rivals paused their slip-and-fall ads', 'New debt relief angle spotted in Texas']],
      ['Creative', 'Turns one winning ad into hundreds of variations, inside each buyer\'s rules.', ['18 variations drafted, 6 cleared to launch', 'New hook beating the control by 22%', 'Cutting a 15-second version for streaming']],
      ['Listener', 'Listens to calls from every ad and scores whether the buyer will want them.', ['8 of 10 callers knew exactly why they called', 'Flagged an ad sending low-intent calls', 'Scoring calls from the newest variation']],
      ['Router', 'Sends every qualified person to the right buyer while their intent is still hot.', ['Live transfer, Texas auto accident, 0.4s', 'Lead posted to buyer CRM, Florida', 'Matched a caller to a settlement firm in Georgia']],
      ['Optimizer', 'Reads every outcome and moves spend toward what closes.', ['Budget shifted to the top creative', 'Signed-case signal sent to Meta', 'Paused a placement with no closes']]
    ];
    const list = document.getElementById('agentList');
    agents.forEach(([n, d, lines]) => {
      const row = document.createElement('div'); row.className = 'agent';
      row.innerHTML = `<div class="name"><canvas class="anim" data-a="${n}" aria-hidden="true"></canvas><h3>${n}</h3></div><div><p class="what">${d}</p><div class="now"><span></span></div></div>`;
      list.appendChild(row);
      const span = row.querySelector('.now span'); let i = 0;
      const show = instant => {
        const txt = lines[i++ % lines.length];
        if (instant || reduce){ span.textContent = txt; return; }
        let c = 0; const tick = () => { span.textContent = txt.slice(0, ++c); if (c < txt.length) later(tick, 22); }; tick();
      };
      show(true);
      if (!reduce) later(function loop(){ show(false); later(loop, 3200 + Math.random() * 2600); }, 1200 + Math.random() * 2500);
    });

    /* AGENT ANIMATIONS: one small scene per agent */
    const TEAL = '79,227,207', LIL = '171,164,255', WHT = '238,241,244';
    const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
    const scenes = {
      Scout(g, s, t){ // radar sweep, blips light up as the beam passes
        const c = s / 2, R = s * .38, a = t * 1.8;
        g.strokeStyle = `rgba(${WHT},.14)`; g.lineWidth = 1;
        [1, .66, .33].forEach(f => { g.beginPath(); g.arc(c, c, R * f, 0, 6.283); g.stroke(); });
        for (let k = 0; k < 24; k++){ const aa = a - k * .045; g.strokeStyle = `rgba(${TEAL},${(1 - k / 24) * .5})`; g.lineWidth = 2; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(aa) * R, c + Math.sin(aa) * R); g.stroke(); }
        [[.8, .55], [2.3, .8], [3.6, .4], [5.1, .7]].forEach(([ang, r]) => {
          const diff = ((a - ang) % 6.283 + 6.283) % 6.283, al = Math.exp(-diff * 1.4);
          g.fillStyle = `rgba(${ang > 3 ? LIL : TEAL},${.15 + al * .85})`; g.beginPath(); g.arc(c + Math.cos(ang) * R * r, c + Math.sin(ang) * R * r, 2.5 + al * 2, 0, 6.283); g.fill();
        });
      },
      Creative(g, s, t){ // one card fans out into many variations, then folds back
        const c = s / 2, u = (Math.sin(t * 1.6) + 1) / 2, e = u * u * (3 - 2 * u), cw = s * .2, ch = s * .28;
        for (let k = 0; k < 7; k++){
          const ang = (k - 3) * .38 * e, dx = (k - 3) * s * .07 * e, dy = Math.abs(k - 3) * s * .025 * e;
          g.save(); g.translate(c + dx, c + dy + s * .04); g.rotate(ang);
          rr(g, -cw / 2, -ch / 2, cw, ch, 4); g.fillStyle = k === 3 ? `rgba(${TEAL},.95)` : `rgba(${k % 2 ? LIL : TEAL},${.18 + e * .3})`; g.fill();
          g.strokeStyle = `rgba(${WHT},.35)`; g.lineWidth = 1; g.stroke(); g.restore();
        }
      },
      Listener(g, s, t){ // live call waveform
        const n = 13, bw = s * .035, gap = (s * .7 - n * bw) / (n - 1), x0 = s * .15, c = s / 2;
        for (let k = 0; k < n; k++){
          const h = s * (.08 + .3 * Math.abs(Math.sin(t * (3 + k * .37) + k * 1.3)) * Math.sin((k + .5) / n * Math.PI));
          rr(g, x0 + k * (bw + gap), c - h / 2, bw, h, bw / 2); g.fillStyle = `rgba(${k % 4 === 0 ? LIL : TEAL},.9)`; g.fill();
        }
      },
      Router(g, s, t){ // a lead picks the right branch every cycle
        const L = [s * .18, s * .5], ends = [.24, .5, .76].map(f => [s * .84, s * f]), cyc = 1.5, n = Math.floor(t / cyc), u = (t % cyc) / cyc, pick = [1, 0, 2, 1, 2, 0][n % 6];
        const pt = (e, u) => { const mx = s * .5; const x = (1 - u) ** 3 * L[0] + 3 * (1 - u) ** 2 * u * mx + 3 * (1 - u) * u * u * mx + u ** 3 * e[0]; const y = (1 - u) ** 3 * L[1] + 3 * (1 - u) ** 2 * u * L[1] + 3 * (1 - u) * u * u * e[1] + u ** 3 * e[1]; return [x, y]; };
        ends.forEach((e, k) => { g.beginPath(); for (let i = 0; i <= 20; i++){ const [x, y] = pt(e, i / 20); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = k === pick ? `rgba(${TEAL},${.4 + u * .6})` : `rgba(${WHT},.16)`; g.lineWidth = k === pick ? 2 : 1.2; g.stroke();
          g.beginPath(); g.arc(e[0], e[1], 4, 0, 6.283); g.fillStyle = k === pick && u > .9 ? `rgba(${TEAL},1)` : `rgba(${WHT},.3)`; g.fill(); });
        g.beginPath(); g.arc(L[0], L[1], 5, 0, 6.283); g.fillStyle = `rgba(${LIL},.95)`; g.fill();
        const [x, y] = pt(ends[pick], Math.min(1, u * 1.15)); g.beginPath(); g.arc(x, y, 3.5, 0, 6.283); g.fillStyle = `rgba(${WHT},1)`; g.shadowColor = `rgba(${TEAL},1)`; g.shadowBlur = 10; g.fill(); g.shadowBlur = 0;
      },
      Optimizer(g, s, t){ // spend shifts toward the bar that closes
        const n = 5, cyc = 2.4, k0 = Math.floor(t / cyc), u = Math.min(1, (t % cyc) / .8), e = u * u * (3 - 2 * u);
        const seed = i => [.35, .55, .9, .45, .25, .7, .5][(i) % 7];
        const win = (k0 * 2 + 2) % n, prevWin = ((k0 - 1) * 2 + 2 + n * 9) % n;
        const bw = s * .1, gap = (s * .66 - n * bw) / (n - 1), x0 = s * .17, base = s * .8;
        for (let i = 0; i < n; i++){
          const from = i === prevWin ? .92 : seed(i + k0 - 1) * .55, to = i === win ? .92 : seed(i + k0) * .55, h = s * .62 * (from + (to - from) * e);
          rr(g, x0 + i * (bw + gap), base - h, bw, h, 3); g.fillStyle = i === win ? `rgba(${TEAL},${.4 + e * .6})` : `rgba(${WHT},.2)`; g.fill();
        }
        g.strokeStyle = `rgba(${LIL},.8)`; g.lineWidth = 1.5; g.beginPath();
        for (let i = 0; i <= 20; i++){ const x = x0 + i / 20 * s * .66, y = s * .36 - i / 20 * s * .14 + Math.sin(i * .9 + t * 2) * 2.5; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      }
    };
    const animCvs = [...document.querySelectorAll('canvas.anim')].map(c => ({c, f: scenes[c.dataset.a], g: null, s: 0}));
    const sizeAnims = () => animCvs.forEach(a => { const [g, w] = fit(a.c); a.g = g; a.s = w; });
    sizeAnims(); onWin('resize', sizeAnims);
    const animLoop = ts => { const t = ts / 1000; animCvs.forEach(a => { a.g.clearRect(0, 0, a.s, a.s); a.f(a.g, a.s, t); }); if (!reduce) raf(animLoop); };
    raf(animLoop);

    /* VERTICAL SIGNATURES */
    document.querySelectorAll('canvas[data-wave]').forEach(c => {
      const pi = c.dataset.wave === 'pi'; let g, w, h;
      const size = () => { [g, w, h] = fit(c); }; size(); onWin('resize', size);
      const draw = ts => {
        const t = ts / 1000; g.clearRect(0, 0, w, h);
        for (let L = 0; L < 3; L++){
          g.beginPath();
          for (let x = 0; x <= w; x += 3){
            const u = x / w;
            const y = pi ? h / 2 + Math.sin(u * 10 - t * 1.4 + L * .6) * h * .34 * Math.sin(u * Math.PI)
                         : h / 2 + (Math.sin(u * 22 - t * 2 + L) * .5 + Math.sin(u * 5 - t * .7) * .5) * h * .32 * Math.sin(u * Math.PI);
            x ? g.lineTo(x, y) : g.moveTo(x, y);
          }
          g.strokeStyle = pi ? `rgba(79,227,207,${.9 - L * .3})` : `rgba(171,164,255,${.9 - L * .3})`; g.lineWidth = L ? 1 : 2; g.stroke();
        }
        if (!reduce) raf(draw);
      };
      raf(draw);
    });

    /* CLOSE WAVE */
    const cw = document.getElementById('closeWave'); let cc, cW, cH;
    const csize = () => { [cc, cW, cH] = fit(cw); }; csize();
    const cdraw = ts => {
      const t = ts / 1000; cc.clearRect(0, 0, cW, cH);
      for (let L = 0; L < 6; L++){
        cc.beginPath();
        for (let x = 0; x <= cW; x += 4){ const u = x / cW; const y = cH * .84 + Math.sin(u * 6 - t * .8 + L * .45) * cH * .07 * (1 - L * .1); x ? cc.lineTo(x, y) : cc.moveTo(x, y); }
        cc.strokeStyle = `rgba(79,227,207,${.5 - L * .07})`; cc.lineWidth = L ? 1 : 2; cc.stroke();
      }
      if (!reduce) raf(cdraw);
    };
    raf(cdraw);

    let rt; onWin('resize', () => { clearTimeout(rt); rt = setTimeout(() => { build(); csize(); if (reduce){ raf(frame); raf(cdraw); } }, 150); });

    /* FORM (prototype: nothing is sent) */
    document.getElementById('form').addEventListener('submit', e => {
      e.preventDefault();
      const nm = document.getElementById('fName'), em = document.getElementById('fEmail'), note = document.getElementById('note');
      if (!nm.value.trim()){ note.textContent = 'Add your name to continue.'; nm.focus(); return; }
      if (!/^\S+@\S+\.\S+$/.test(em.value)){ note.textContent = 'Enter a work email like you@company.com.'; em.focus(); return; }
      const v = id => document.getElementById(id).value.trim();
      const subject = `Partner inquiry: ${v('fCompany') || v('fName')}`;
      const body = [`Name: ${v('fName')}`, `Email: ${v('fEmail')}`, `Company: ${v('fCompany')}`, `Vertical: ${v('fVertical')}`, `Monthly volume: ${v('fVolume')}`].join('\n');
      window.location.href = `mailto:jake@flowave.co?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      note.textContent = 'Opening your email app. If nothing opens, email jake@flowave.co.';
    });

  return () => { dead = true; winListeners.forEach(([t, f, o]) => window.removeEventListener(t, f, o)); };
}
