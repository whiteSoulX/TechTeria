import { boot } from '../shell.js';
import { $, t, track } from '../lib/core.js';
import { initTeam } from '../modules/team.js';
import { submitLead, cleanPhone } from '../lib/lead.js';

const L = {
  name: { en: 'Please add your name.', bn: 'আপনার নাম লিখুন।' },
  phone: { en: 'Please add a phone or WhatsApp number we can reach.', bn: 'যোগাযোগের জন্য একটা ফোন বা হোয়াটসঅ্যাপ নম্বর দিন।' },
  link: { en: 'Please add a link to your work.', bn: 'আপনার কাজের একটা লিংক দিন।' },
  sending: { en: 'Sending…', bn: 'পাঠানো হচ্ছে…' },
  ok: { en: 'Thanks! We read every application and reply on WhatsApp if there is a fit.', bn: 'ধন্যবাদ! আমরা প্রতিটা আবেদন পড়ি, মিললে হোয়াটসঅ্যাপে জানাব।' },
  fail: { en: 'Couldn’t send. Please message us on WhatsApp instead.', bn: 'পাঠানো যায়নি। হোয়াটসঅ্যাপে মেসেজ দিন।' },
};

function initCareers() {
  const form = $('#career-form');
  if (!form) return;
  const status = $('#career-status');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    if (fd.get('company')) return;
    const name = String(fd.get('name') || '').trim();
    const phone = cleanPhone(fd.get('phone'));
    const link = String(fd.get('link') || '').trim();
    const fail = (m, f) => { status.textContent = t(m); status.classList.add('is-error'); form.elements.namedItem(f)?.focus(); };
    status.classList.remove('is-error');
    if (!name) return fail(L.name, 'name');
    if (!phone) return fail(L.phone, 'phone');
    if (!link) return fail(L.link, 'link');
    status.textContent = t(L.sending);
    const ok = await submitLead({
      name, phone, link, business: `Career: ${fd.get('area')}`, plan: 'career', reach: 'message',
      email: String(fd.get('email') || '').trim(), note: String(fd.get('note') || '').trim(), source: 'careers',
    });
    status.textContent = t(ok ? L.ok : L.fail);
    if (ok) { form.reset(); track('career_apply', { area: fd.get('area') }); }
  });
}

boot(initTeam, initCareers);
