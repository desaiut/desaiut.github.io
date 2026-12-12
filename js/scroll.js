'use strict';

import { prefersReducedMotion, softNavigate } from './motion.js?v=20261212nofloat';

/** Scroll progress bar, stage labels, and scrolled-past-hero flag. */
function initScrollProgress() {
    const scrollBar = document.getElementById('scrollProgress');
    const stageLabels = document.querySelectorAll('.stage-label');
    const heroSection = document.getElementById('home');

    window.addEventListener('scroll', () => {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
        if (scrollBar) scrollBar.style.width = pct + '%';

        document.body.classList.toggle('scrolled-past-hero',
            heroSection && window.scrollY > heroSection.offsetHeight * 0.5);

        const idx = Math.min(Math.floor(pct / 25), 3);
        stageLabels.forEach((el, i) => el.classList.toggle('active', i === idx));
    }, { passive: true });
}

/** Navbar scrolled state + active section link. */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nl');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 10);

        let current = '';
        sections.forEach(s => {
            if (window.scrollY >= s.offsetTop - 140) current = s.id;
        });
        navLinks.forEach(l => {
            l.classList.toggle('active', l.getAttribute('href') === '#' + current);
        });
    }, { passive: true });
}

/** Mobile hamburger menu. */
function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const mMenu = document.getElementById('mobileMenu');
    if (!toggle || !mMenu) return;

    toggle.addEventListener('click', () => mMenu.classList.toggle('open'));
    mMenu.querySelectorAll('.ml').forEach(l => {
        l.addEventListener('click', () => mMenu.classList.remove('open'));
    });
}

/** Same-document hash links with optional soft view transition. */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const href = a.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            softNavigate(() => {
                target.scrollIntoView({
                    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
                    block: 'start'
                });
                history.pushState(null, '', href);
            });
        });
    });
}

function showReveal(el) {
    el.classList.add('visible');
}

/** Cancel the inline HTML fallback once modules successfully boot. */
function cancelRevealFallback() {
    if (window.__revealFallback != null) {
        clearTimeout(window.__revealFallback);
        window.__revealFallback = null;
    }
}

/**
 * IntersectionObserver scroll reveals with staggered siblings.
 * Also force-reveals children when a <details> opens — closed details
 * often never (or only partially) fire intersection callbacks.
 */
function initReveal() {
    cancelRevealFallback();

    if (prefersReducedMotion()) {
        document.querySelectorAll('.reveal, .exp-item').forEach(showReveal);
        return;
    }

    const revealObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const parent = entry.target.parentElement;
            const siblings = parent
                ? [...parent.children].filter(el =>
                    el.classList.contains('reveal') || el.classList.contains('exp-item'))
                : [];
            const idx = siblings.indexOf(entry.target);
            const delay = Math.min(Math.max(idx, 0) * 90, 400);
            setTimeout(() => showReveal(entry.target), delay);
            revealObs.unobserve(entry.target);
        });
    }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal, .exp-item').forEach(el => {
        revealObs.observe(el);
    });

    document.querySelectorAll('details').forEach(details => {
        details.addEventListener('toggle', () => {
            if (!details.open) return;
            details.querySelectorAll('.reveal, .exp-item').forEach(el => {
                showReveal(el);
                revealObs.unobserve(el);
            });
        });
    });
}

/** Career pipeline stage highlight as experience items enter view. */
function initPipeline() {
    const pipelineStages = document.querySelectorAll('.pipeline-stage');
    const expItems = document.querySelectorAll('.exp-item');
    if (!pipelineStages.length || !expItems.length) return;

    const pipelineObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const idx = [...expItems].indexOf(entry.target);
            if (idx >= 0) {
                pipelineStages.forEach((s, i) => s.classList.toggle('active', i === (3 - idx)));
            }
        });
    }, { threshold: 0.4, rootMargin: '-10% 0px -40% 0px' });

    expItems.forEach(el => pipelineObs.observe(el));
}

/** Fixed bottom-right back-to-top control; visible after scroll. */
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    const threshold = 240;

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
            behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
    });
}

export function initScroll() {
    initScrollProgress();
    initNavbar();
    initMobileMenu();
    initSmoothScroll();
    initReveal();
    initPipeline();
    initBackToTop();
}
