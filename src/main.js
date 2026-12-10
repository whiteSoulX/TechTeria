import './fonts.js';
import { initLang, initTracking, captureAttribution, $ } from './lib/core.js';
import { initOffer } from './modules/offer.js';
import { initHero } from './modules/hero.js';
import { initBuilder } from './modules/builder.js';
import { initExamples, initComments } from './modules/examples.js';
import { initCalc } from './modules/calc.js';
import { initPricing } from './modules/pricing.js';
import { initAudit } from './modules/audit.js';
import { initReviews } from './modules/reviews.js';
import { initContact, initWaLinks } from './modules/contact.js';
import { initChat } from './modules/chat.js';
import { initActionBar, initReferral } from './modules/misc.js';
import { initIndustry } from './modules/industry.js';
import { initGreeter } from './modules/greeter.js';

captureAttribution();
initLang();
initTracking();
initWaLinks();
initOffer();
initHero();
initBuilder();
initExamples();
initComments();
initCalc();
initPricing();
initAudit();
initReviews();
initContact();
initChat();
initActionBar();
initReferral();
initGreeter();
initIndustry(); // last: may tailor the sections above

const y = $('#year');
if (y) y.textContent = new Date().getFullYear();
