import { prefersReducedMotion, softNavigate } from './motion';

function initScrollProgress(): void {
  const scrollBar = document.getElementById('scrollProgress');
  const stageLabels = document.querySelectorAll('.stage-label');
  const heroSection = document.getElementById('home');

  window.addEventListener(
    'scroll',
    () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
      if (scrollBar) scrollBar.style.width = pct + '%';

      document.body.classList.toggle(
        'scrolled-past-hero',
        !!heroSection && window.scrollY > heroSection.offsetHeight * 0.5,
      );

      const idx = Math.min(Math.floor(pct / 25), 3);
      stageLabels.forEach((el, i) => el.classList.toggle('active', i === idx));
    },
    { passive: true },
  );
}

function initNavbar(): void {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nl');
  if (!navbar) return;

  window.addEventListener(
    'scroll',
    () => {
      navbar.classList.toggle('scrolled', window.scrollY > 10);

      let current = '';
      sections.forEach((s) => {
        const el = s as HTMLElement;
        if (window.scrollY >= el.offsetTop - 140) current = el.id;
      });
      navLinks.forEach((l) => {
        const href = l.getAttribute('href') || '';
        const hash = href.includes('#') ? '#' + href.split('#')[1] : href;
        l.classList.toggle('active', hash === '#' + current);
      });
    },
    { passive: true },
  );
}

function initMobileMenu(): void {
  const toggle = document.getElementById('navToggle');
  const mMenu = document.getElementById('mobileMenu');
  if (!toggle || !mMenu) return;

  toggle.addEventListener('click', () => mMenu.classList.toggle('open'));
  mMenu.querySelectorAll('.ml').forEach((l) => {
    l.addEventListener('click', () => mMenu.classList.remove('open'));
  });
}

function initSmoothScroll(): void {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      softNavigate(() => {
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
        history.pushState(null, '', href);
      });
    });
  });
}

function showReveal(el: Element): void {
  el.classList.add('visible');
}

function cancelRevealFallback(): void {
  const w = window as Window & { __revealFallback?: ReturnType<typeof setTimeout> | null };
  if (w.__revealFallback != null) {
    clearTimeout(w.__revealFallback);
    w.__revealFallback = null;
  }
}

function initReveal(): void {
  cancelRevealFallback();

  if (prefersReducedMotion()) {
    document.querySelectorAll('.reveal, .exp-item').forEach(showReveal);
    return;
  }

  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const parent = entry.target.parentElement;
        const siblings = parent
          ? [...parent.children].filter(
              (el) => el.classList.contains('reveal') || el.classList.contains('exp-item'),
            )
          : [];
        const idx = siblings.indexOf(entry.target);
        const delay = Math.min(Math.max(idx, 0) * 90, 400);
        setTimeout(() => showReveal(entry.target), delay);
        revealObs.unobserve(entry.target);
      });
    },
    { threshold: 0.07, rootMargin: '0px 0px -40px 0px' },
  );

  document.querySelectorAll('.reveal, .exp-item').forEach((el) => {
    revealObs.observe(el);
  });

  document.querySelectorAll('details').forEach((details) => {
    details.addEventListener('toggle', () => {
      if (!details.open) return;
      details.querySelectorAll('.reveal, .exp-item').forEach((el) => {
        showReveal(el);
        revealObs.unobserve(el);
      });
    });
  });
}

function initPipeline(): void {
  const pipelineStages = document.querySelectorAll('.pipeline-stage');
  const expItems = document.querySelectorAll('.exp-item');
  if (!pipelineStages.length || !expItems.length) return;

  const pipelineObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const idx = [...expItems].indexOf(entry.target);
        if (idx >= 0) {
          pipelineStages.forEach((s, i) => s.classList.toggle('active', i === 3 - idx));
        }
      });
    },
    { threshold: 0.4, rootMargin: '-10% 0px -40% 0px' },
  );

  expItems.forEach((el) => pipelineObs.observe(el));
}

function initBackToTop(): void {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const threshold = 400;

  const update = () => {
    const show = window.scrollY > threshold;
    btn.classList.toggle('is-visible', show);
    btn.setAttribute('aria-hidden', show ? 'false' : 'true');
    if (show) btn.removeAttribute('tabindex');
    else btn.setAttribute('tabindex', '-1');
  };

  window.addEventListener('scroll', update, { passive: true });
  update();

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  });
}

export function initScroll(): void {
  initScrollProgress();
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initReveal();
  initPipeline();
  initBackToTop();
}
