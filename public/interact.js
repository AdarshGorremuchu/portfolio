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
