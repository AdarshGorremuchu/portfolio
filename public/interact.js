/*
  Two small interactions:
  1. The project filter: chips that show one kind of project (client work, case studies, personal,
     academic) or all of them. Without script every card shows.
  2. The card spotlight: each card's border and face light up where the pointer is (--mx, --my).
*/

// 1. filter
const bar = document.querySelector('[data-filters]');
if (bar) {
  const cards = [...document.querySelectorAll('.proj[data-kind]')];
  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    const id = btn.dataset.filter;
    bar.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    for (const c of cards) {
      const show = id === 'all' || c.dataset.kind === id;
      c.hidden = !show;
      c.classList.remove('is-in');
      if (show) { void c.offsetWidth; c.classList.add('is-in'); }
    }
  });
}

// 2. spotlight (pointer devices only)
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const sel = '.case, .proj, .skill, #contact-form .form';
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest && e.target.closest(sel);
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
}

// 3. pause motion (WCAG 2.2.2): stops the data rain and the looping visuals (the hero grid, the
//    pipeline pulses, the process fragments) through their own pause buttons; remembered per visitor.
const toggle = document.querySelector('[data-motion-toggle]');
if (toggle) {
  const root = document.documentElement;
  const label = toggle.querySelector('[data-motion-label]');
  let ours = [];
  const set = (paused, save) => {
    root.classList.toggle('motion-paused', paused);
    toggle.setAttribute('aria-pressed', String(paused));
    if (label) label.textContent = paused ? 'Play motion' : 'Pause motion';
    if (paused) {
      ours = [...document.querySelectorAll('.loop-pause')].filter((b) => !b.classList.contains('is-paused'));
      ours.forEach((b) => b.click());
    } else {
      ours.forEach((b) => { if (b.classList.contains('is-paused')) b.click(); });
      ours = [];
    }
    dispatchEvent(new CustomEvent('motionchange', { detail: { paused } }));
    if (save) { try { localStorage.setItem('motion-paused', paused ? '1' : '0'); } catch { /* storage blocked */ } }
  };
  toggle.addEventListener('click', () => set(!root.classList.contains('motion-paused'), true));
  let saved = null;
  try { saved = localStorage.getItem('motion-paused'); } catch { /* storage blocked */ }
  if (saved === '1') setTimeout(() => set(true, false), 1200);   // after the kit has mounted its loops
}
