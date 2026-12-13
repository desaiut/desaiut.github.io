'use strict';

const WORDS = ['SRE', 'Cloud', 'Reliability', 'Platform'];

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Click/tap cycles the starred hero role word. No auto-rotation. */
export function initRoleSwap() {
    const btn = document.getElementById('roleSwap');
    const wordEl = document.getElementById('roleWord');
    if (!btn || !wordEl) return;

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
            wordEl.removeEventListener('transitionend', onOutEnd);
            setWord(next);
            wordEl.classList.remove('is-out');
            wordEl.classList.add('is-in');
            void wordEl.offsetWidth;
            requestAnimationFrame(() => {
                wordEl.classList.remove('is-in');
                window.setTimeout(() => {
                    busy = false;
                }, 240);
            });
        };

        const onOutEnd = (ev) => {
            if (ev.target !== wordEl) return;
            if (ev.propertyName && ev.propertyName !== 'opacity') return;
            enter();
        };

        wordEl.classList.remove('is-in');
        wordEl.classList.add('is-out');
        wordEl.addEventListener('transitionend', onOutEnd);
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
