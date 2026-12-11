import { boot } from '../shell.js';
import { $, h, t, onLang } from '../lib/core.js';
import { svgUse } from '../lib/people.js';
import { services, serviceGroups } from '../data/site.js';
import { team } from '../catalog.js';
import { renderModels, renderIndustries, renderStack } from '../modules/corp.js';
import { setContext } from '../lib/lead.js';

const L = {
  get: { en: 'What you get', bn: 'যা পাবেন' },
  tools: { en: 'Tools we use', bn: 'যে টুল ব্যবহার করি' },
  time: { en: 'Typical time:', bn: 'সাধারণ সময়:' },
  built: { en: 'Built before:', bn: 'আগে বানিয়েছি:' },
  quote: { en: 'Ask about this', bn: 'এটা নিয়ে জানতে চাই' },
  est: { en: 'Estimate the cost', bn: 'খরচের হিসাব' },
  demo: { en: 'See the live demo and prices', bn: 'লাইভ ডেমো ও দাম দেখুন' },
  hireAsk: { en: 'Ask about hiring', bn: 'নিয়োগ নিয়ে জানতে চাই' },
  who: { en: 'On our team:', bn: 'আমাদের টিমে:' },
  hours: { en: 'Full-time or part-time, billed monthly', bn: 'ফুল-টাইম বা পার্ট-টাইম, মাসিক বিল' },
};

const estType = { chatbot: 'chatbot', voice: 'voice', automation: 'automation', website: 'website', webapp: 'webapp', mobile: 'mobile', software: 'software', 'ai-ml': 'aiml', blockchain: 'blockchain', iot: 'iot' };

function renderServices() {
  const root = $('#svc-root');
  const draw = () => root.replaceChildren(...Object.entries(serviceGroups).map(([gid, g]) =>
    h('div', { class: `wrap ${g.cls}`, id: `group-${gid}` },
      h('div', { class: 'section-head', style: 'margin-bottom:0.5rem;margin-top:1rem' }, h('h2', {}, t(g.name))),
      ...services.filter((s) => s.group === gid).map((s) =>
        h('article', { class: 'svc-detail', id: s.id },
          h('div', { class: 'svc-detail-head' },
            h('span', { class: 'svc-ico' }, svgUse(s.icon, 'i')),
            h('h3', {}, t(s.name)),
            h('p', {}, t(s.line)),
            h('p', {}, t(s.about)),
            h('div', { class: 'svc-actions' },
              s.link ? h('a', { class: 'btn btn-green btn-sm', href: s.link }, t(L.demo)) : h('a', { class: 'btn btn-ink btn-sm', href: '#contact', onclick: () => { setContext('service', { text: t(s.name) }); const sel = $('#f-plan'); if (sel?.querySelector(`option[value="${s.plan}"]`)) sel.value = s.plan; } }, t(L.quote)),
              estType[s.id] ? h('a', { class: 'btn btn-line btn-sm', href: `/estimate/?type=${estType[s.id]}` }, t(L.est)) : null)),
          h('div', { class: 'svc-detail-body' },
            h('div', {}, h('h4', {}, t(L.get)), h('ul', { class: 'ticks' }, ...t(s.includes).map((x) => h('li', {}, x)))),
            h('div', {}, h('h4', {}, t(L.tools)), h('div', { class: 'proj-tags' }, ...s.tech.map((x) => h('span', { class: 'tag' }, x)))),
            h('div', { class: 'svc-meta wide' },
              h('span', {}, h('b', {}, t(L.time)), ' ', t(s.time)),
              s.proof ? h('span', {}, h('b', {}, t(L.built)), ' ', ...s.proof.flatMap((p, i) => [i ? ', ' : '', h('a', { href: p.url, ...(p.url.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {}) }, p.name)])) : null)))))));
  onLang(draw);
  draw();
  // Links like /services/#voice: jump once the section exists
  if (location.hash) {
    const go = () => document.getElementById(location.hash.slice(1))?.scrollIntoView();
    requestAnimationFrame(go);
    (document.fonts?.ready || Promise.resolve()).then(() => setTimeout(go, 60));
  }
}

const roles = [
  { icon: 'i-globe', role: { en: 'Full-stack developer', bn: 'ফুল-স্ট্যাক ডেভেলপার' }, does: { en: 'Builds features end to end: screens, API and database.', bn: 'স্ক্রিন, API আর ডেটাবেসসহ পুরো ফিচার বানান।' }, skills: ['React', 'Next.js', 'Node.js', 'Python'], who: ['Prisom Halder', 'Rifat Akanda'] },
  { icon: 'i-brain', role: { en: 'AI/ML engineer', bn: 'এআই/এমএল ইঞ্জিনিয়ার' }, does: { en: 'Adds AI to your product and tests that its answers are right.', bn: 'আপনার প্রোডাক্টে এআই যোগ করেন আর উত্তর ঠিক কি না পরীক্ষা করেন।' }, skills: ['Python', 'Machine learning', 'Claude & OpenAI APIs'], who: ['Rifat Akanda', 'Rifa Mahmud'] },
  { icon: 'i-cloud', role: { en: 'DevOps engineer', bn: 'ডেভঅপস ইঞ্জিনিয়ার' }, does: { en: 'Sets up hosting, deploys and backups, and keeps them running.', bn: 'হোস্টিং, ডিপ্লয় আর ব্যাকআপ সেট করেন ও চালু রাখেন।' }, skills: ['Docker', 'CI/CD', 'Cloud hosting'], who: ['Rifat Akanda'] },
  { icon: 'i-mobile', role: { en: 'Cross-platform app developer', bn: 'ক্রস-প্ল্যাটফর্ম অ্যাপ ডেভেলপার' }, does: { en: 'Builds Android and iOS apps from one codebase.', bn: 'একটা কোডবেস থেকে অ্যান্ড্রয়েড ও আইওএস অ্যাপ বানান।' }, skills: ['Cross-platform apps', 'Android', 'iOS'], who: ['Rifa Mahmud'] },
  { icon: 'i-pen', role: { en: 'Frontend developer & UI/UX', bn: 'ফ্রন্টএন্ড ডেভেলপার ও ইউআই/ইউএক্স' }, does: { en: 'Designs the screens and builds them, fast on any phone.', bn: 'স্ক্রিন ডিজাইন করেন আর বানান, যেকোনো ফোনে দ্রুত।' }, skills: ['UI/UX design', 'Frontend', 'Responsive web'], who: ['Rudra Halder'] },
  { icon: 'i-chain', role: { en: 'Blockchain developer', bn: 'ব্লকচেইন ডেভেলপার' }, does: { en: 'Writes and tests smart contracts and connects them to your app.', bn: 'স্মার্ট কন্ট্র্যাক্ট লেখেন, পরীক্ষা করেন আর আপনার অ্যাপের সাথে যুক্ত করেন।' }, skills: ['Solidity', 'Smart contracts', 'Edge computing'], who: ['Tithi', 'Muskan', 'Minhaz Hossain'] },
];

function renderHire() {
  const root = $('#hire-root');
  const real = new Set(team.filter((m) => !m.sample && !m.pending).map((m) => m.name));
  const draw = () => root.replaceChildren(...roles.map((r) =>
    h('article', { class: 'hire' },
      h('span', { class: 'svc-ico', style: '--path-soft:var(--paper);--path:var(--ink)' }, svgUse(r.icon, 'i')),
      h('h3', {}, t(r.role)),
      h('p', {}, t(r.does)),
      h('div', { class: 'proj-tags' }, ...r.skills.map((x) => h('span', { class: 'tag' }, x))),
      h('p', {}, h('b', {}, t(L.who)), ' ', r.who.filter((n) => real.has(n)).join(', ')),
      h('p', { style: 'font-size:.85rem' }, t(L.hours)),
      h('a', { class: 'arrow-link', href: '#contact', onclick: () => { setContext('service', { text: `Dedicated: ${r.role.en}` }); const sel = $('#f-plan'); if (sel) sel.value = 'dedicated'; } }, h('span', {}, t(L.hireAsk)), svgUse('i-arrow', 'i')))));
  onLang(draw);
  draw();
}

boot(renderServices, () => renderModels('#models-root'), renderHire, () => renderIndustries('#industries-root'), () => renderStack('#tech-root'));
