// Menù mobile, voce attiva, comparsa delle sezioni, luce sul vetro, PC che si monta e anno nel footer.
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Chiudi il menù' : 'Apri il menù');
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

if ('IntersectionObserver' in window) {
  // Sottolinea nel menù la sezione che si sta guardando
  const links = [...menu.querySelectorAll('a:not(.btn)')];
  const spy = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    const link = links.find(l => l.hash === '#' + target.id);
    if (link) link.classList.toggle('on', isIntersecting);
  }), { rootMargin: '-45% 0px -55% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

  // Rivelazione leggera, solo per ciò che sta sotto la prima schermata
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const reveal = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add('in');
      reveal.unobserve(target);
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.section-head, .feature, .rows, .app, .works li, .about-text, .values li, .faq, .contact-text').forEach(el => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('rv');
      reveal.observe(el);
    });
  }
}

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Vetro: la luce segue il puntatore, con un po' di ritardo. Gira solo mentre si muove.
if (!calm && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.hero, .contact, .feature').forEach(area => {
    const glass = area.querySelector('.glass-cut');
    const now = { x: .3, y: .12 };
    const goal = { ...now };
    let frame = 0;
    const step = () => {
      now.x += (goal.x - now.x) * .09;
      now.y += (goal.y - now.y) * .09;
      glass.style.setProperty('--mx', now.x.toFixed(4));
      glass.style.setProperty('--my', now.y.toFixed(4));
      frame = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) > .002 ? requestAnimationFrame(step) : 0;
    };
    const aim = (x, y) => {
      goal.x = x;
      goal.y = y;
      frame ||= requestAnimationFrame(step);
    };
    area.addEventListener('pointermove', e => {
      const box = glass.getBoundingClientRect();
      aim((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height);
    });
    area.addEventListener('pointerleave', () => aim(.3, .12));
  });
}

// PC su misura: ogni pezzo scende al suo posto nel tratto di scorrimento indicato in data-in
const build = document.querySelector('.build');
if (build && !calm) {
  const pc = build.querySelector('.pc');
  const steps = [...build.querySelectorAll('.steps li')];
  const parts = [...pc.querySelectorAll('.part')].map(el => {
    const [from, to] = el.dataset.in.split(' ').map(Number);
    return { el, from, to, lift: +el.dataset.lift, label: el.querySelector('.lb') };
  });
  const caseLabel = [...pc.querySelectorAll('.lb')].find(l => !l.closest('.part'));
  let queued = false;
  const draw = () => {
    queued = false;
    // Schermi troppo bassi (telefoni piccoli o in orizzontale): niente blocco, il PC resta esploso
    const live = innerHeight >= (innerWidth <= 860 ? 660 : 560);
    build.classList.toggle('live', live);
    const box = build.getBoundingClientRect();
    const top = document.querySelector('.site-header').offsetHeight;
    const run = box.height - (innerHeight - top);
    const p = live ? Math.min(1, Math.max(0, (top - box.top) / run)) : 0;
    parts.forEach(({ el, from, to, lift, label }) => {
      const t = Math.min(1, Math.max(0, (p - from) / (to - from)));
      const up = 1 - t * t * (3 - 2 * t);
      el.setAttribute('transform', `translate(0 ${(-lift * up).toFixed(1)})`);
      if (label) label.style.opacity = up;
    });
    // Man mano che si chiude, il PC sale al centro e si avvicina
    const near = Math.min(1, Math.max(0, (p - .5) / .26));
    pc.style.transform = `translateY(${-19 * near}%) scale(${1 + .3 * near})`;
    caseLabel.style.opacity = 1 - near;
    pc.classList.toggle('powered', p > .78);
    const active = p < .16 ? 0 : p < .78 ? 1 : 2;
    steps.forEach((li, i) => li.classList.toggle('on', i === active));
  };
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(draw);
    }
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  draw();
}

document.getElementById('year').textContent = new Date().getFullYear();
