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

    /* LOOP STEPS: one live scene per step. Capture pulls attention into a funnel, Qualify checks each lead at a gate,
       Route sends every lead to the right buyer, Learn feeds outcomes back into ad spend. Scenes only run while on screen. */
    const BODY = getComputedStyle(root).getPropertyValue('--body').trim() || 'system-ui, sans-serif';
    const T = '79,227,207', LI = '171,164,255', WH = '238,241,244', RED = '255,138,128';
    const ease = u => u * u * (3 - 2 * u);
    const rrect = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
    const label = (g, txt, x, y, size, color, align) => { g.font = `500 ${size}px ${BODY}`; g.fillStyle = color; g.textAlign = align || 'left'; g.fillText(txt, x, y); };

    const stepScenes = {
      capture(){
        const src = ['Meta', 'YouTube', 'Streaming TV', 'Search'];
        let ps = [], last = 0;
        return (g, w, h, t, dt) => {
          const fx = w * .8, fy = h * .5, R = Math.min(w, h) * .42;
          const sy = i => h * (.2 + i * .2);
          if (t - last > .025){ last = t; const i = Math.random() * 4 | 0; ps.push({x: w * .1, y: sy(i), vx: 40 + Math.random() * 60, vy: (Math.random() - .5) * 60, cap: false, life: 0}); }
          // funnel rings
          for (let k = 0; k < 5; k++){
            const a = t * (.6 + k * .15) + k;
            g.beginPath(); g.ellipse(fx, fy, R * (.18 + k * .1), R * (.42 + k * .14), 0, a, a + 4.2); g.strokeStyle = `rgba(${T},${.5 - k * .08})`; g.lineWidth = 1.3; g.stroke();
          }
          const glow = g.createRadialGradient(fx, fy, 0, fx, fy, R * .5); glow.addColorStop(0, `rgba(${T},.35)`); glow.addColorStop(1, `rgba(${T},0)`);
          g.fillStyle = glow; g.beginPath(); g.arc(fx, fy, R * .5, 0, 6.283); g.fill();
          src.forEach((s, i) => { g.beginPath(); g.arc(w * .1, sy(i), 5, 0, 6.283); g.fillStyle = `rgba(${LI},.9)`; g.fill(); label(g, s, w * .1 + 12, sy(i) - 10, 12, `rgba(${WH},.75)`); });
          ps = ps.filter(p => p.life < 9 && p.x < w + 20);
          for (const p of ps){
            p.life += dt;
            const dx = fx - p.x, dy = fy - p.y, d = Math.hypot(dx, dy);
            if (d < R){ const f = (1 - d / R) * 900; p.vx += dx / d * f * dt; p.vy += dy / d * f * dt; p.cap = p.cap || d < R * .6; }
            p.vx += (110 - p.vx) * Math.min(1, dt * 1.2); p.vy *= Math.pow(.6, dt);
            p.vy += Math.sin(p.life * 3 + p.x * .01) * 40 * dt;
            p.x += p.vx * dt; p.y += p.vy * dt;
            if (d < 10){ p.x = w + 40; }
            g.fillStyle = p.cap ? `rgba(${T},.95)` : `rgba(${WH},.55)`;
            g.beginPath(); g.arc(p.x, p.y, p.cap ? 2.2 : 1.6, 0, 6.283); g.fill();
          }
          // beam out of the funnel
          const beam = g.createLinearGradient(fx, 0, w, 0); beam.addColorStop(0, `rgba(${T},.9)`); beam.addColorStop(1, `rgba(${T},0)`);
          g.fillStyle = beam; g.fillRect(fx, fy - 1.5, w - fx, 3);
        };
      },
      qualify(){
        const rows = ['Accident < 2 yrs', 'Not at fault', 'Saw a doctor', 'No lawyer yet'];
        let cards = [], last = -9, id = 4810;
        return (g, w, h, t, dt) => {
          const gx = w * .5, cw = Math.min(170, w * .34), ch = cw * 1.05;
          const every = 1.5, speed = (cw + 46) / every;
          if (t - last > every){ last = t; cards.push({x: -cw, y: h / 2 - ch / 2, fail: Math.random() < .35 ? 1 + (Math.random() * 3 | 0) : -1, vy: 0, id: id++}); }
          // gate
          const scan = (Math.sin(t * 3) + 1) / 2;
          const gl = g.createLinearGradient(gx - 30, 0, gx + 30, 0); gl.addColorStop(0, `rgba(${T},0)`); gl.addColorStop(.5, `rgba(${T},.18)`); gl.addColorStop(1, `rgba(${T},0)`);
          g.fillStyle = gl; g.fillRect(gx - 30, 0, 60, h);
          g.fillStyle = `rgba(${T},.9)`; g.fillRect(gx - 1, 0, 2, h);
          g.fillStyle = `rgba(${T},1)`; g.fillRect(gx - 6, h * (.1 + scan * .8) - 1, 12, 2);
          label(g, 'Buyer rules', gx, 22, 12, `rgba(${T},.95)`, 'center');
          cards = cards.filter(c => c.x < w + 20 && c.y < h + 40);
          for (const c of cards){
            c.x += speed * dt;
            const p = Math.max(0, Math.min(1, (c.x + cw - gx) / cw));
            const done = Math.min(4, Math.floor(p * 4.999));
            const failed = c.fail >= 0 && done > c.fail, passed = c.fail < 0 && done >= 4;
            if (failed){ c.vy += 500 * dt; c.y += c.vy * dt; }
            const a = failed ? Math.max(0, 1 - c.vy / 400) : 1;
            g.globalAlpha = a;
            rrect(g, c.x, c.y, cw, ch, 12);
            g.fillStyle = 'rgba(17,24,32,.96)'; g.fill();
            g.strokeStyle = passed ? `rgba(${T},.95)` : failed ? `rgba(${RED},.7)` : `rgba(${WH},.18)`; g.lineWidth = passed ? 2 : 1; g.stroke();
            if (passed){ g.shadowColor = `rgba(${T},.6)`; g.shadowBlur = 18; g.stroke(); g.shadowBlur = 0; }
            label(g, `Lead ${c.id}`, c.x + 14, c.y + 24, 12, `rgba(${WH},.9)`);
            rows.forEach((r, i) => {
              const ry = c.y + 50 + i * (ch - 64) / 4;
              label(g, r, c.x + 14, ry, 11, `rgba(${WH},.62)`);
              if (i < done){
                const ok = i !== c.fail;
                g.fillStyle = ok ? `rgba(${T},1)` : `rgba(${RED},1)`;
                g.beginPath(); g.arc(c.x + cw - 18, ry - 4, 6, 0, 6.283); g.fill();
                g.strokeStyle = '#05080C'; g.lineWidth = 1.8; g.beginPath();
                if (ok){ g.moveTo(c.x + cw - 21, ry - 4); g.lineTo(c.x + cw - 19, ry - 2); g.lineTo(c.x + cw - 15, ry - 7); }
                else { g.moveTo(c.x + cw - 21, ry - 7); g.lineTo(c.x + cw - 15, ry - 1); g.moveTo(c.x + cw - 15, ry - 7); g.lineTo(c.x + cw - 21, ry - 1); }
                g.stroke();
              } else { g.strokeStyle = `rgba(${WH},.2)`; g.lineWidth = 1; g.beginPath(); g.arc(c.x + cw - 18, ry - 4, 6, 0, 6.283); g.stroke(); }
            });
            if (passed){ label(g, 'Qualified', c.x + cw / 2, c.y + ch + 20, 12, `rgba(${T},1)`, 'center'); }
            g.globalAlpha = 1;
          }
        };
      },
      route(){
        const buyers = ['PI firm · TX', 'PI firm · FL', 'PI firm · GA', 'Lender · AZ', 'Debt relief · NV'];
        let leads = [], last = 0, pulses = buyers.map(() => -9);
        return (g, w, h, t, dt) => {
          const S = [w * .1, h * .5], H = [w * .44, h * .5];
          const B = buyers.map((_, i) => [w * .78, h * (.14 + i * .18)]);
          const bez = (p0, p1, u, k) => { const cx = p0[0] + (p1[0] - p0[0]) * k; return [ (1-u)**3*p0[0] + 3*(1-u)**2*u*cx + 3*(1-u)*u*u*cx + u**3*p1[0], (1-u)**3*p0[1] + 3*(1-u)**2*u*p0[1] + 3*(1-u)*u*u*p1[1] + u**3*p1[1] ]; };
          const pos = (L, u) => u < .4 ? bez(S, H, u / .4, .5) : bez(H, B[L.b], (u - .4) / .6, .5);
          // static paths
          g.lineWidth = 1;
          B.forEach((b, i) => { g.beginPath(); for (let k = 0; k <= 24; k++){ const [x, y] = bez(H, b, k / 24, .5); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = `rgba(${WH},.1)`; g.stroke(); });
          g.beginPath(); g.moveTo(S[0], S[1]); g.lineTo(H[0], H[1]); g.strokeStyle = `rgba(${WH},.12)`; g.stroke();
          if (t - last > .55){ last = t; leads.push({b: Math.random() * 5 | 0, t0: t, trail: []}); }
          leads = leads.filter(L => t - L.t0 < 1.1);
          for (const L of leads){
            const u = Math.min(1, (t - L.t0) / .9), [x, y] = pos(L, ease(u));
            L.trail.push([x, y]); if (L.trail.length > 14) L.trail.shift();
            L.trail.forEach(([tx, ty], k) => { g.fillStyle = `rgba(${T},${k / L.trail.length * .5})`; g.beginPath(); g.arc(tx, ty, 1.5 + k / L.trail.length * 1.5, 0, 6.283); g.fill(); });
            g.fillStyle = `rgba(${WH},1)`; g.shadowColor = `rgba(${T},1)`; g.shadowBlur = 12; g.beginPath(); g.arc(x, y, 4, 0, 6.283); g.fill(); g.shadowBlur = 0;
            if (u >= 1 && !L.hit){ L.hit = true; pulses[L.b] = t; }
          }
          // hub
          for (let k = 0; k < 2; k++){ g.beginPath(); g.arc(H[0], H[1], 18 + k * 9, t * (1.5 - k * 2.4), t * (1.5 - k * 2.4) + 4.4); g.strokeStyle = `rgba(${LI},${.8 - k * .35})`; g.lineWidth = 1.6; g.stroke(); }
          g.beginPath(); g.arc(H[0], H[1], 7, 0, 6.283); g.fillStyle = `rgba(${LI},1)`; g.fill();
          label(g, 'Match rules', H[0], H[1] + 50, 12, `rgba(${WH},.7)`, 'center');
          g.beginPath(); g.arc(S[0], S[1], 8, 0, 6.283); g.fillStyle = `rgba(${T},1)`; g.fill();
          label(g, 'Lead', S[0], S[1] + 28, 12, `rgba(${WH},.7)`, 'center');
          B.forEach((b, i) => {
            const k = Math.max(0, 1 - (t - pulses[i]) / .8);
            if (k > 0){ g.beginPath(); g.arc(b[0], b[1], 7 + (1 - k) * 18, 0, 6.283); g.strokeStyle = `rgba(${T},${k})`; g.lineWidth = 2; g.stroke(); label(g, '0.4s', b[0] - 14, b[1] - 14 - (1 - k) * 10, 11, `rgba(${T},${k})`, 'right'); }
            g.beginPath(); g.arc(b[0], b[1], 6, 0, 6.283); g.fillStyle = k > 0 ? `rgba(${T},1)` : `rgba(${WH},.35)`; g.fill();
            label(g, buyers[i], b[0] + 14, b[1] + 4, 12, k > 0 ? `rgba(${WH},1)` : `rgba(${WH},.65)`);
          });
        };
      },
      learn(){
        const q = [.9, .35, .7, .2, .5];
        let share = [.2, .2, .2, .2, .2], wins = [1, 1, 1, 1, 1], sig = [], last = 0, flash = [-9, -9, -9, -9, -9];
        return (g, w, h, t, dt) => {
          const x0 = w * .1, bw = w * .52, top = h * .16, gap = h * .15, bh = h * .075;
          if (t - last > .7){
            last = t; const tot = q.reduce((a, b) => a + b, 0); let r = Math.random() * tot, i = 0; while ((r -= q[i]) > 0) i++;
            sig.push({i, t0: t, kind: Math.random() < .55 ? 'Signed' : 'Funded'});
          }
          sig = sig.filter(s => t - s.t0 < 1.4);
          label(g, 'Spend by ad', x0, top - 20, 12, `rgba(${WH},.7)`);
          share.forEach((s, i) => {
            const y = top + i * gap;
            rrect(g, x0, y, bw, bh, bh / 2); g.fillStyle = `rgba(${WH},.06)`; g.fill();
            const k = Math.max(0, 1 - (t - flash[i]) / .6);
            rrect(g, x0, y, Math.max(bh, bw * s * 2.2), bh, bh / 2);
            const grd = g.createLinearGradient(x0, 0, x0 + bw, 0); grd.addColorStop(0, `rgba(${T},.95)`); grd.addColorStop(1, `rgba(${LI},.95)`);
            g.fillStyle = grd; g.globalAlpha = .45 + s * 1.6 + k * .3; g.fill(); g.globalAlpha = 1;
            if (k > 0){ g.shadowColor = `rgba(${T},${k})`; g.shadowBlur = 20; g.fill(); g.shadowBlur = 0; }
            label(g, `Ad ${String(i + 1).padStart(2, '0')}`, x0, y + bh + 15, 11, `rgba(${WH},.6)`);
            label(g, `${Math.round(s * 100)}%`, x0 + bw, y + bh + 15, 11, `rgba(${WH},.8)`, 'right');
          });
          for (const s of sig){
            const u = Math.min(1, (t - s.t0) / 1.1), e = ease(u);
            const sx = w * .9, sy = h * (.25 + (s.i * 37 % 55) / 100), ty = top + s.i * gap + bh / 2, tx = x0 + bw * share[s.i] * 2.2;
            const x = sx + (tx - sx) * e, y = sy + (ty - sy) * e - Math.sin(e * Math.PI) * h * .12;
            const col = s.kind === 'Signed' ? T : LI;
            g.font = `600 11px ${BODY}`; const tw = g.measureText(s.kind).width + 16;
            g.globalAlpha = u < 1 ? 1 : 0;
            rrect(g, x - tw / 2, y - 10, tw, 20, 10); g.fillStyle = `rgba(${col},.18)`; g.fill(); g.strokeStyle = `rgba(${col},.9)`; g.lineWidth = 1; g.stroke();
            label(g, s.kind, x, y + 4, 11, `rgba(${col},1)`, 'center');
            g.globalAlpha = 1;
            if (u >= 1 && !s.done){ s.done = true; wins[s.i] += 1; flash[s.i] = t; }
          }
          const tot = wins.reduce((a, b) => a + b, 0);
          share = share.map((s, i) => s + (wins[i] / tot - s) * Math.min(1, dt * 2));
          if (tot > 60) wins = wins.map(v => v * .5);
        };
      }
    };
    const stepCvs = [...root.querySelectorAll('canvas[data-step]')].map(c => ({c, draw: stepScenes[c.dataset.step](), g: null, w: 0, h: 0, on: false, lt: 0}));
    const sizeSteps = () => stepCvs.forEach(s => { [s.g, s.w, s.h] = fit(s.c); });
    sizeSteps(); onWin('resize', sizeSteps);
    if ('IntersectionObserver' in window){
      const io = new IntersectionObserver(es => es.forEach(e => { const s = stepCvs.find(x => x.c === e.target); if (s) s.on = e.isIntersecting; }), {rootMargin: '100px'});
      stepCvs.forEach(s => io.observe(s.c));
    } else stepCvs.forEach(s => { s.on = true; });
    const stepLoop = ts => {
      const t = ts / 1000;
      stepCvs.forEach(s => {
        if (!s.on && s.lt) return;
        const dt = s.lt ? Math.min(.05, t - s.lt) : .016; s.lt = t;
        s.g.clearRect(0, 0, s.w, s.h); s.draw(s.g, s.w, s.h, t, dt);
      });
      if (!reduce) raf(stepLoop);
    };
    raf(stepLoop);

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
