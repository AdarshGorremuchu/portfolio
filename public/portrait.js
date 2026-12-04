/*
  The hero portrait as particles. The headshot is sampled on a grid; every pixel that differs from
  the grey studio backdrop becomes a particle in the page's colours (the light of the face in the
  ink, the darks of the suit in the accent). They fly in from a scattered cloud once on load,
  settle, and step aside from the pointer. The real photograph stays in the frame underneath, dim,
  so the face reads even before the particles land.

  It holds still once settled (no constant churn), stops while off screen or in a hidden tab, and
  does nothing under reduced motion: the plain photograph stands.
*/
const host = document.querySelector('[data-particles]');
const img = host && host.querySelector('img');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (host && img && !reduced) {
  const ready = img.complete && img.naturalWidth ? Promise.resolve() : new Promise((r) => img.addEventListener('load', r, { once: true }));
  ready.then(start).catch(() => {});
}

function start() {
  const css = getComputedStyle(document.documentElement);
  const hex = (v, d) => (css.getPropertyValue(v).trim() || d);
  const rgbOf = (h) => { const n = parseInt(h.replace('#', ''), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const ACC = rgbOf(hex('--p-accent', '#5ab9fc'));
  const INK = rgbOf(hex('--p-ink', '#e9edf3'));

  const canvas = document.createElement('canvas');
  canvas.className = 'particles';
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let W = 0, H = 0, dpr = 1, P = [], raf = 0, onScreen = true, settled = false;
  const pointer = { x: -1e4, y: -1e4, active: false };

  // the frame crops the photograph like object-fit: cover, centred on --ly-pos
  function layout() {
    const r = host.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    dpr = Math.min(1.5, devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    sample();
  }

  function sample() {
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const s = Math.max(W / iw, H / ih);
    const pos = (getComputedStyle(img).objectPosition || '50% 30%').split(' ').map((v) => parseFloat(v) / 100);
    const ox = (W - iw * s) * (isNaN(pos[0]) ? 0.5 : pos[0]);
    const oy = (H - ih * s) * (isNaN(pos[1]) ? 0.3 : pos[1]);
    const off = document.createElement('canvas');
    off.width = W; off.height = H;
    const o = off.getContext('2d', { willReadFrequently: true });
    o.drawImage(img, ox, oy, iw * s, ih * s);
    const data = o.getImageData(0, 0, W, H).data;

    // the backdrop: a plain grey, measured row by row at the frame's left and right edges; where the
    // shoulders reach an edge (a dark or coloured pixel) the last clean row's grey carries on
    const step = W < 500 ? 4 : 4;
    const old = P;
    P = [];
    const px = (x, y) => { const i = (y * W + x) * 4; return [data[i], data[i + 1], data[i + 2]]; };
    const greyish = (c) => { const m = Math.max(...c), n = Math.min(...c), l = (c[0] + c[1] + c[2]) / 3; return m - n < 22 && l > 120 && l < 215; };
    let lastL = [156, 160, 166], lastR = [160, 164, 170];
    for (let y = 0; y < H; y += step) {
      const l = px(3, y), r = px(W - 4, y);
      if (greyish(l)) lastL = l;
      if (greyish(r)) lastR = r;
      for (let x = 0; x < W; x += step) {
        const f = x / W;
        const bg = [0, 1, 2].map((c) => lastL[c] + (lastR[c] - lastL[c]) * f);
        const i = (y * W + x) * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const dist = Math.hypot(r - bg[0], g - bg[1], b - bg[2]);
        if (dist < 38 || (greyish([r, g, b]) && dist < 60)) continue;   // the backdrop: no particle
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        const k = Math.min(1, Math.max(0, (lum - 0.22) / 0.38));    // dark suit -> accent, lit face -> ink
        const col = [0, 1, 2].map((c) => Math.round(ACC[c] + (INK[c] - ACC[c]) * k));
        const a = 0.45 + 0.55 * k;
        const prev = old[P.length];
        P.push({
          tx: x, ty: y,
          x: prev ? prev.x : W / 2 + (Math.random() - 0.5) * W * 1.6,
          y: prev ? prev.y : H / 2 + (Math.random() - 0.5) * H * 1.6,
          vx: 0, vy: 0,
          r: step * (0.26 + 0.2 * k),
          c: `rgba(${col[0]},${col[1]},${col[2]},${a.toFixed(3)})`,
          d: Math.random() * 0.6,                                     // a little delay, so they arrive as a swarm
        });
      }
    }
  }

  let t0 = performance.now();
  function frame(now) {
    raf = 0;
    const t = (now - t0) / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    let moving = 0;
    const R = 90, R2 = R * R;
    for (const p of P) {
      if (t < p.d) { draw(p); moving++; continue; }
      let ax = (p.tx - p.x) * 0.06, ay = (p.ty - p.y) * 0.06;
      if (pointer.active) {
        const dx = p.x - pointer.x, dy = p.y - pointer.y, d2 = dx * dx + dy * dy;
        if (d2 < R2) { const f = (1 - d2 / R2) * 6; const d = Math.sqrt(d2) || 1; ax += (dx / d) * f; ay += (dy / d) * f; }
      }
      p.vx = (p.vx + ax) * 0.82; p.vy = (p.vy + ay) * 0.82;
      p.x += p.vx; p.y += p.vy;
      if (Math.abs(p.vx) + Math.abs(p.vy) > 0.02 || Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) > 0.3) moving++;
      draw(p);
    }
    if (!settled && t > 1.2) host.classList.add('is-assembled');
    settled = moving === 0 && !pointer.active;
    if (!settled) loop();
  }
  function draw(p) { ctx.fillStyle = p.c; ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); }
  function loop() { if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(frame); }

  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine) {
    host.addEventListener('pointermove', (e) => { const r = host.getBoundingClientRect(); pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; pointer.active = true; loop(); });
    host.addEventListener('pointerleave', () => { pointer.active = false; pointer.x = pointer.y = -1e4; loop(); });
  }
  new IntersectionObserver((es) => { onScreen = es[0].isIntersecting; if (onScreen) loop(); }).observe(host);
  document.addEventListener('visibilitychange', loop);
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { layout(); loop(); }, 150); });

  layout();
  host.classList.add('has-particles');
  loop();
}
