import './fonts.js';
import { initLang, initTracking, captureAttribution, $, $$ } from './lib/core.js';
import { config } from './config.js';
import { initWaLinks, initContact } from './modules/contact.js';
import { initChat } from './modules/chat.js';
import { initGreeter } from './modules/greeter.js';
import { initMenu } from './modules/menu.js';
import { initActionBar } from './modules/misc.js';
import { initOffer } from './modules/offer.js';
import { initHeaderScroll } from './modules/motion.js';

/**
 * Everything every page shares: language, tracking, header menus, Teria,
 * chat, WhatsApp links and the contact form when the page has one.
 * Page scripts pass their own init functions; they run after the language
 * is set and before Teria appears.
 */
export function boot(...pageInits) {
  captureAttribution();
  initLang();
  initTracking();
  initWaLinks();
  $$('[data-email]').forEach((a) => { if (config.founder.email) a.href = `mailto:${config.founder.email}`; });
  initOffer();
  for (const fn of pageInits) {
    try { fn(); } catch (err) { console.error(err); }
  }
  initContact();
  initChat();
  initActionBar();
  initGreeter();
  initMenu();
  initHeaderScroll();
  const y = $('#year');
  if (y) y.textContent = new Date().getFullYear();
}
