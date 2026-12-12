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

/** Opt into CSS view-transition names for page root when supported. */
export function initViewTransitions() {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add('vt-ready');
}
