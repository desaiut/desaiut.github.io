'use strict';

import { initEmail } from './email.js?v=20261212minimal';
import { initTheme } from './theme.js?v=20261212minimal';
import { initSwatch } from './swatch.js?v=20261212dgi20';
import { initScroll } from './scroll.js?v=20261212minimal';
import { initPalette } from './palette.js?v=20261212dgi25';
import { initViewTransitions } from './motion.js?v=20261212dgi22';

initTheme();
initEmail();
initSwatch();
initScroll();
initPalette();
initViewTransitions();
