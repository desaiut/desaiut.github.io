'use strict';

/** Site defaults to reduced motion; keep the hook for callers. */
export function prefersReducedMotion() {
    return true;
}

/**
 * Soft same-document / cross-document view transition when supported.
 * With reduced motion as the site default, always apply immediately.
 */
export function softNavigate(update) {
    update();
}

/** Hero metric counters — set final values immediately (no count-up). */
export function initCounters() {
    document.querySelectorAll('.hm-num[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        el.textContent = target + suffix;
    });
}

/** View-transition opt-in disabled (reduced motion default). */
export function initViewTransitions() {
    /* no-op */
}
