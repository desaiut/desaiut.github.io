'use strict';

/** Wire obfuscated mailto links once the DOM is ready. */
export function initEmail() {
    const card = document.getElementById('emailCard');
    const cta = document.getElementById('emailCta');
    const display = document.getElementById('emailDisplay');
    const addr = ['utkarshdesai', 'hotmail.com'].join('@');
    if (card) card.href = 'mailto:' + addr;
    if (cta) cta.href = 'mailto:' + addr;
    if (display) display.textContent = addr;
}
