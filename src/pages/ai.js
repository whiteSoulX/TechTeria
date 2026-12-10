import { boot } from '../shell.js';
import { initHero } from '../modules/hero.js';
import { initBuilder } from '../modules/builder.js';
import { initExamples, initComments } from '../modules/examples.js';
import { initCalc } from '../modules/calc.js';
import { initPricing } from '../modules/pricing.js';
import { initAudit } from '../modules/audit.js';
import { initReviews } from '../modules/reviews.js';
import { initReferral } from '../modules/misc.js';
import { initIndustry } from '../modules/industry.js';

boot(
  initHero,
  initBuilder,
  initExamples,
  initComments,
  initCalc,
  initPricing,
  initAudit,
  initReviews,
  initReferral,
  initIndustry, // last: may tailor the sections above
);
