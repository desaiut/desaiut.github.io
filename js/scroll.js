'use strict';

import { prefersReducedMotion, softNavigate } from './motion.js?v=20261212dgi22';

/** Optional scroll progress bar + scrolled-past-hero flag. */
function initScrollProgress() {
    const scrollBar = document.getElementById('scrollProgress');
    const heroSection = document.getElementById('home');

    window.addEventListener('scroll', () => {
        if (scrollBar) {
            const docH = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
            scrollBar.style.width = pct + '%';
        }

        document.body.classList.toggle('scrolled-past-hero',
            heroSection && window.scrollY > heroSection.offsetHeight * 0.5);
    }, { passive: true });
}

/** Top bar / navbar scrolled state + active section link. */
function initNavbar() {
    const topbar = document.getElementById('topbar');
    const navbar = document.getElementById('navbar');
    const bar = topbar || navbar;
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nl');
    if (!bar) return;

    window.addEventListener('scroll', () => {
        bar.classList.toggle('scrolled', window.scrollY > 10);

        let current = '';
        sections.forEach(s => {
            if (window.scrollY >= s.offsetTop - 140) current = s.id;
        });
        navLinks.forEach(l => {
            const href = l.getAttribute('href');
            if (!href || !href.startsWith('#')) return;
            l.classList.toggle('active', href === '#' + current);
        });
    }, { passive: true });
}

/** Mobile hamburger menu (resume / case pages). */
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
    }
    window.__revealFallback = null;
}

/** Show section content immediately (no scroll-reveal motion). */
function initReveal() {
    cancelRevealFallback();
    document.querySelectorAll('.reveal, .exp-item').forEach(showReveal);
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
    initBackToTop();
}
