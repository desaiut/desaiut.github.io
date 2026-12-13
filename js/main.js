'use strict';

import { initEmail } from './email.js?v=20261213arc';
import { initTheme } from './theme.js?v=20261213arc';
import { initSwatch } from './swatch.js?v=20261212dgi20';
import { initScroll } from './scroll.js?v=20261213arc';
import { initPalette } from './palette.js?v=20261213arc';
import { initViewTransitions } from './motion.js?v=20261212dgi22';

initTheme();
initEmail();
initSwatch();
initScroll();
initPalette();
initViewTransitions();
