import { $, t, onLang, copyText, track } from '../lib/core.js';
import { config } from '../config.js';

/** Sticky mobile bar: shows once the hero is gone, hides at the contact form. */
export function initActionBar() {
  const bar = $('#actionbar');
  const hero = $('#hero');
  const contact = $('#contact');
  if (!bar || !hero) return;
  let heroVisible = true;
  let contactVisible = false;
  const update = () => bar.classList.toggle('is-on', !heroVisible && !contactVisible);
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }, { threshold: 0.1 }).observe(hero);
  if (contact) new IntersectionObserver(([e]) => { contactVisible = e.isIntersecting; update(); }, { threshold: 0.15 }).observe(contact);
}

/** Referral links: ?ref=<code> travels with the lead. */
export function initReferral() {
  const sec = $('#refer');
  if (!sec || !config.referral.enabled) return;
  sec.hidden = false;
  const render = () => { $('#ref-reward').textContent = t(config.referral.reward); };
  render();
  onLang(render);

  const form = $('#ref-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const who = String(new FormData(form).get('who') || '').trim();
    if (!who) return;
    const code = who.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 24) || 'friend';
    const url = `${location.origin}/ai-assistant/?ref=${encodeURIComponent(code)}`;
    const msg = t({
      en: `This answers Facebook page messages automatically, even at 2 AM. Free demo: ${url}`,
      bn: `এটা ফেসবুক পেজের মেসেজের উত্তর নিজে নিজে দেয়, রাত ২টায়ও। ফ্রি ডেমো: ${url}`,
    });
    $('#ref-link').value = url;
    $('#ref-wa').href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    $('#ref-fb').href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    $('#ref-out').hidden = false;
    track('referral_link', { code });
  });
  $('#ref-copy').addEventListener('click', () => copyText($('#ref-link').value));
  ['#ref-wa', '#ref-fb'].forEach((s) => $(s).addEventListener('click', () => track('referral_share', { via: s.slice(5) })));
}
