/*
  Data rain: the page's background, behind every section. Columns of glowing dots fall slowly in the
  accent colour; each stream is led by a bright binary digit (0 or 1) that flips as it falls, with a
  fading tail of dots behind it. A soft light follows the pointer, and the streams it touches burn
  brighter. Bright enough to read as alive, never over the copy's contrast: 30fps at most, a capped
  pixel ratio, paused in a hidden tab, one still frame under reduced motion.
*/
const canvas = document.querySelector('canvas.rain');
const ctx = canvas && canvas.getContext('2d');

if (ctx) {
  const css = getComputedStyle(document.documentElement);
  const hex = (css.getPropertyValue('--p-accent').trim() || '#5ab9fc').replace('#', '');
  const n = parseInt(hex, 16);
  const [R, G, B] = [n >> 16 & 255, n >> 8 & 255, n & 255];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = matchMedia('(max-width: 639px)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const mono = (css.getPropertyValue('--font-mono').trim() || 'monospace');

  const GAP = phone ? 30 : 24;           // px between columns
  const STEP = 14;                       // px between dots in a stream
  let W = 0, H = 0, dpr = 1, cols = [], raf = 0, last = 0;
  const pointer = { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4 };

  function resize() {
    dpr = Math.min(1.5, devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const count = Math.ceil(W / GAP);
    cols = Array.from({ length: count }, (_, i) => cols[i] || make(i, true));
  }
  function make(i, anywhere) {
    return {
      x: i * GAP + GAP / 2,
      y: anywhere ? Math.random() * H : -Math.random() * H * 0.5,
      v: 26 + Math.random() * 60,                 // px per second
      len: 8 + Math.floor(Math.random() * 16),    // dots in the stream
      a: 0.22 + Math.random() * 0.33,             // peak alpha
      glyph: Math.random() < 0.5 ? '0' : '1',
      flip: 0,
      on: Math.random() < 0.7,
    };
  }
  function draw(dt) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // the pointer's light, eased so it trails the cursor a little
    pointer.x += (pointer.tx - pointer.x) * 0.15;
    pointer.y += (pointer.ty - pointer.y) * 0.15;
    if (pointer.x > -1e3) {
      const g = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 320);
      g.addColorStop(0, `rgba(${R},${G},${B},0.10)`);
      g.addColorStop(1, `rgba(${R},${G},${B},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(pointer.x - 320, pointer.y - 320, 640, 640);
    }

    ctx.font = `500 12px ${mono}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      if (!c.on) { if (Math.random() < 0.003) c.on = true; continue; }
      c.y += c.v * dt;
      c.flip += dt;
      if (c.flip > 0.35) { c.flip = 0; if (Math.random() < 0.5) c.glyph = c.glyph === '0' ? '1' : '0'; }
      const near = Math.max(0, 1 - Math.abs(c.x - pointer.x) / 180);
      for (let k = 0; k < c.len; k++) {
        const y = c.y - k * STEP;
        if (y < -STEP || y > H + STEP) continue;
        const fade = 1 - k / c.len;
        const lift = near * Math.max(0, 1 - Math.abs(y - pointer.y) / 300);
        const alpha = Math.min(0.95, c.a * fade * fade + lift * 0.55 * fade);
        if (k === 0) {
          // the head: a binary digit with a soft halo
          ctx.fillStyle = `rgba(${R},${G},${B},${Math.min(0.95, alpha * 1.2).toFixed(3)})`;
          ctx.shadowColor = `rgba(${R},${G},${B},0.9)`;
          ctx.shadowBlur = 8;
          ctx.fillText(c.glyph, c.x, y);
          ctx.shadowBlur = 0;
        } else {
          ctx.fillStyle = `rgba(${R},${G},${B},${alpha.toFixed(3)})`;
          const s = k < 3 ? 2.4 : 1.8;
          ctx.fillRect(c.x - s / 2, y - s / 2, s, s);
        }
      }
      if (c.y - c.len * STEP > H) cols[i] = make(i, false);
    }
  }
  function frame(now) {
    raf = 0;
    const dt = Math.min(0.1, (now - last) / 1000 || 0);
    if (now - last >= 33) { draw(dt); last = now; }
    loop();
  }
  const paused = () => document.documentElement.classList.contains('motion-paused');
  function loop() { if (!raf && !document.hidden && !reduced && !paused()) raf = requestAnimationFrame(frame); }
  addEventListener('motionchange', () => { last = performance.now(); loop(); });

  addEventListener('resize', () => { resize(); if (reduced) draw(0); });
  if (fine) addEventListener('pointermove', (e) => { pointer.tx = e.clientX; pointer.ty = e.clientY; if (pointer.x < -1e3) { pointer.x = e.clientX; pointer.y = e.clientY; } }, { passive: true });
  document.addEventListener('visibilitychange', loop);
  resize();
  if (reduced) draw(0); else { last = performance.now(); loop(); }
}
