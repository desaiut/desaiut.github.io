'use strict';

import { initEmail } from './email.js?v=20261213role';
import { initTheme } from './theme.js?v=20261213role';
import { initSwatch } from './swatch.js?v=20261212dgi20';
import { initScroll } from './scroll.js?v=20261213role';
import { initPalette } from './palette.js?v=20261213role';
import { initViewTransitions } from './motion.js?v=20261212dgi22';
import { initRoleSwap } from './role.js?v=20261213role';

initTheme();
initEmail();
initSwatch();
initScroll();
initPalette();
initViewTransitions();
initRoleSwap();
