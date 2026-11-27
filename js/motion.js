'use strict';

export function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Soft same-document / cross-document view transition when supported.
 * Falls back to an immediate update; never blocks navigation.
 */
export function softNavigate(update) {
    if (prefersReducedMotion() || !document.startViewTransition) {
        update();
        return;
    }
    try {
        document.startViewTransition(update);
    } catch {
        update();
    }
}

/** Hero metric counters on first intersect. */
export function initCounters() {
    const counterObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.dataset.count, 10);
            const suffix = el.dataset.suffix || '';

            if (prefersReducedMotion()) {
                el.textContent = target + suffix;
                counterObs.unobserve(el);
                return;
            }

            const duration = 1200;
            const start = performance.now();

            function tick(now) {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.round(target * eased) + suffix;
                if (progress < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
            counterObs.unobserve(el);
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.hm-num[data-count]').forEach(el => {
        counterObs.observe(el);
    });
}

/** Subtle float-card parallax on wide desktops. */
export function initParallax() {
    const floatCards = document.querySelectorAll('.float-card');
    if (!floatCards.length || window.innerWidth <= 900 || prefersReducedMotion()) return;

    document.addEventListener('mousemove', (e) => {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        const dx = (e.clientX - cx) / cx;
        const dy = (e.clientY - cy) / cy;

        floatCards.forEach((card, i) => {
            const depth = (i + 1) * 3;
            card.style.transform = 'translate(' + (dx * depth) + 'px,' + (dy * depth) + 'px)';
        });
    }, { passive: true });
}

/** Opt into CSS view-transition names for page root when supported. */
export function initViewTransitions() {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add('vt-ready');
}
