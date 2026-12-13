'use strict';

import { initEmail } from './email.js?v=20261213gap';
import { initTheme } from './theme.js?v=20261213gap';
import { initSwatch } from './swatch.js?v=20261212dgi20';
import { initScroll } from './scroll.js?v=20261213gap';
import { initPalette } from './palette.js?v=20261213gap';
import { initViewTransitions } from './motion.js?v=20261212dgi22';
import { initRoleSwap } from './role.js?v=20261213gap';

initTheme();
initEmail();
initSwatch();
initScroll();
initPalette();
initViewTransitions();
initRoleSwap();
