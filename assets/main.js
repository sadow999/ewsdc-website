// year
document.getElementById('yr').textContent = new Date().getFullYear();

// mobile menu
const btn = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') { menu.classList.remove('open'); btn.setAttribute('aria-expanded', false); }
});

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// scroll reveal
const targets = document.querySelectorAll('.band .wrap > *, .mod, .ladder li');
if (!reduce && 'IntersectionObserver' in window) {
  targets.forEach(el => el.classList.add('rv'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en, i) => {
      if (en.isIntersecting) {
        setTimeout(() => en.target.classList.add('in'), i * 60);
        io.unobserve(en.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  targets.forEach(el => io.observe(el));
}

// count-up stats
const fmt = n => n.toLocaleString('en-US');
document.querySelectorAll('[data-count]').forEach(el => {
  const end = +el.dataset.count;
  const suffix = el.dataset.suffix || (end >= 100000 ? '+' : '');
  if (reduce || !('IntersectionObserver' in window)) { el.textContent = fmt(end) + suffix; return; }
  const io = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    io.disconnect();
    const dur = 1400, t0 = performance.now();
    const tick = t => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(end * eased)) + (p === 1 ? suffix : '');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: .4 });
  io.observe(el);
});
