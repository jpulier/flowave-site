/* /aeo/best-aeo-agencies motion: drifting streams behind the title, cards that rise in as you scroll, bars that grow when the count comes into view, and the closing wave. Returns a cleanup. */
export function startList(root) {
  let dead = false;
  const observers = [], winListeners = [];
  const raf = fn => (dead ? 0 : requestAnimationFrame(fn));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fit = cv => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); cv.width = r.width * d; cv.height = r.height * d; const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return [c, r.width, r.height]; };

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .15});
  root.querySelectorAll('.reveal, .bars').forEach((el, i) => { if (el.classList.contains('reveal')) el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });
  observers.push(io);

  function scene(cv, draw){
    const s = {on: false};
    const size = () => { [s.c, s.w, s.h] = fit(cv); }; size(); s.size = size;
    const tick = ts => { if (!s.on) return; s.c.clearRect(0, 0, s.w, s.h); draw(s.c, s.w, s.h, ts / 1000); if (!reduce) raf(tick); };
    const o = new IntersectionObserver(([e]) => { const was = s.on; s.on = e.isIntersecting; if (s.on && !was) raf(tick); });
    o.observe(cv); observers.push(o);
    return s;
  }
  const lines = Array.from({length: 12}, (_, i) => ({y: .15 + i * .07, a: 8 + Math.random() * 16, f: .8 + Math.random() * 1.4, s: .15 + Math.random() * .3, p: Math.random() * 6}));
  const hero = scene(root.querySelector('#listHero'), (c, w, h, t) => {
    lines.forEach((L, i) => {
      c.beginPath();
      for (let x = 0; x <= w; x += 6){ const u = x / w; const y = L.y * h + Math.sin(u * L.f * 6 + t * L.s + L.p) * L.a; x ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.strokeStyle = `rgba(${i % 4 === 3 ? '171,164,255' : '79,227,207'},.1)`; c.lineWidth = 1.2; c.stroke();
    });
  });
  const close = scene(root.querySelector('#closeWave'), (c, w, h, t) => {
    for (let L = 0; L < 6; L++){
      c.beginPath();
      for (let x = 0; x <= w; x += 4){ const u = x / w; const y = h * .84 + Math.sin(u * 6 - t * .8 + L * .45) * h * .07 * (1 - L * .1); x ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.strokeStyle = `rgba(79,227,207,${.5 - L * .07})`; c.lineWidth = L ? 1 : 2; c.stroke();
    }
  });
  let rt; const onResize = () => { clearTimeout(rt); rt = setTimeout(() => { hero.size(); close.size(); }, 150); };
  window.addEventListener('resize', onResize); winListeners.push(['resize', onResize]);

  return () => { dead = true; observers.forEach(o => o.disconnect()); winListeners.forEach(([t, f]) => window.removeEventListener(t, f)); };
}
