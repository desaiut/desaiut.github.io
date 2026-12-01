import { initEmail } from './email';
import { initSwatch } from './swatch';
import { initScroll } from './scroll';
import { initTerminal } from './terminal';
import { initPalette } from './palette';
import { initCounters, initParallax, initViewTransitions } from './motion';

export function initSite(): void {
  initEmail();
  initSwatch();
  initScroll();
  initTerminal();
  initPalette();
  initCounters();
  initParallax();
  initViewTransitions();
}
