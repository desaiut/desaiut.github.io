'use strict';

const WORDS = ['SRE', 'Cloud', 'Reliability', 'Platform'];

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Click/tap cycles the starred hero role word. No auto-rotation. */
export function initRoleSwap() {
    const btn = document.getElementById('roleSwap');
    const wordEl = document.getElementById('roleWord');
    const liveEl = btn && btn.querySelector('.role-swap-live');
    if (!btn || !wordEl || !liveEl) return;

    let index = Math.max(0, WORDS.indexOf(wordEl.textContent.trim()));
    let busy = false;

    function setWord(nextIndex) {
        index = nextIndex;
        wordEl.textContent = WORDS[index];
    }

    function animateTo(next) {
        let settled = false;

        const enter = () => {
            if (settled) return;
            settled = true;
            liveEl.removeEventListener('transitionend', onOutEnd);
            setWord(next);
            liveEl.classList.remove('is-out');
            liveEl.classList.add('is-in');
            void liveEl.offsetWidth;
            requestAnimationFrame(() => {
                liveEl.classList.remove('is-in');
                window.setTimeout(() => {
                    busy = false;
                }, 240);
            });
        };

        const onOutEnd = (ev) => {
            if (ev.target !== liveEl) return;
            if (ev.propertyName && ev.propertyName !== 'opacity') return;
            enter();
        };

        liveEl.classList.remove('is-in');
        liveEl.classList.add('is-out');
        liveEl.addEventListener('transitionend', onOutEnd);
        window.setTimeout(enter, 280);
    }

    function cycle() {
        if (busy) return;
        const next = (index + 1) % WORDS.length;

        if (prefersReducedMotion()) {
            setWord(next);
            return;
        }

        busy = true;
        animateTo(next);
    }

    btn.addEventListener('click', cycle);
}
