'use strict';

/** Wire obfuscated mailto links once the DOM is ready. */
export function initEmail() {
    const card = document.getElementById('emailCard');
    const cta = document.getElementById('emailCta');
    const hero = document.getElementById('emailHero');
    const display = document.getElementById('emailDisplay');
    const addr = ['hello', 'utkarshdesai.dev'].join('@');
    if (card) card.href = 'mailto:' + addr;
    if (cta) cta.href = 'mailto:' + addr;
    if (hero) {
        hero.href = 'mailto:' + addr;
        hero.setAttribute('aria-label', 'Email ' + addr);
    }
    if (display) display.textContent = addr;
}
