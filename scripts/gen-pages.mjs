/**
 * Writes one page per project (work/<slug>/index.html) and per guide
 * (blog/<id>/index.html), plus public/sitemap.xml, from the data in
 * src/data/site.js and src/blog.js. Runs before every build; run it by
 * hand (`npm run pages`) after editing projects or guides.
 */
import { mkdirSync, writeFileSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

globalThis.location ??= { search: '', href: '' }; // data files touch `location` only inside functions
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { projects } = await import('../src/data/site.js');
const { posts } = await import('../src/blog.js');

const SITE = 'https://techteria.vercel.app';
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Text that may hold our own <a> links goes in as-is; attributes are escaped.
const bn = (v) => (v && v.bn ? ` data-bn="${esc(v.bn)}"` : '');
const txt = (v) => (v && typeof v === 'object' ? v.en : v ?? '');

function page({ title, description, path, body, script, extraHead = '' }) {
  return `<!doctype html>
<html lang="en">
<head>
<!--#include head.html -->
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${SITE}${path}" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${SITE}${path}" />
${extraHead}</head>
<body>
<!--#include header.html -->
  <main id="main">
${body}
  </main>
<!--#include footer.html -->
<!--#include overlays.html -->
  <script type="module" src="${script}"></script>
</body>
</html>
`;
}

const arrow = '<svg class="i" aria-hidden="true"><use href="#i-arrow"/></svg>';
const ext = '<svg class="i" aria-hidden="true"><use href="#i-ext"/></svg>';

/* ── Projects ─────────────────────────────────────────────── */
function casePage(p, i) {
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const feats = p.features.en.map((f, k) => `<li data-bn="${esc(p.features.bn[k])}">${f}</li>`).join('');
  const tags = p.tech.map((x) => `<span class="tag">${esc(x)}</span>`).join('');
  const results = p.results ? `
            <section>
              <h2 data-bn="ফলাফল">Results</h2>
              <div class="case-results">${p.results.map((r) => `<div><strong>${esc(r.value)}</strong><span${bn(r.label)}>${r.label.en}</span></div>`).join('')}</div>
              <p class="small-note"${bn(p.resultsNote)}>${txt(p.resultsNote)}</p>
            </section>` : '';
  const body = `    <section class="case-hero" id="hero">
      <div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/" data-bn="হোম">Home</a><span aria-hidden="true">/</span><a href="/work/" data-bn="কাজ">Work</a><span aria-hidden="true">/</span><span>${esc(p.name)}</span></nav>
        <div class="proj-tags"><span class="tag"${bn(p.industry)}>${txt(p.industry)}</span><span class="tag"${bn(p.kind)}>${txt(p.kind)}</span></div>
        <h1 style="margin-top:.75rem">${esc(p.name)}</h1>
        <p class="lede-lg"${bn(p.line)}>${txt(p.line)}</p>
        <dl class="case-facts">
          <div><dt data-bn="ধরন">Industry</dt><dd${bn(p.industry)}>${txt(p.industry)}</dd></div>
          <div><dt data-bn="কী বানিয়েছি">What we built</dt><dd${bn(p.kind)}>${txt(p.kind)}</dd></div>
          <div><dt data-bn="মূল টুল">Main tools</dt><dd>${esc(p.tech.slice(0, 3).join(', '))}</dd></div>
          <div><dt data-bn="লাইভ">Live</dt><dd><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.url.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</a></dd></div>
        </dl>
        <div class="case-shot"><img src="${esc(p.img)}" alt="${esc(p.name)}: ${esc(p.line.en)}" width="720" height="450" /></div>
      </div>
    </section>

    <section class="section light">
      <div class="wrap case-body">
        <aside>
          <a class="btn btn-ink" href="${esc(p.url)}" target="_blank" rel="noopener" data-track="project_open" data-where="${p.slug}"><span data-bn="লাইভ চালিয়ে দেখুন">Try it live</span>${ext}</a>
          ${p.code ? `<a class="arrow-link" href="${esc(p.code)}" target="_blank" rel="noopener"><span data-bn="কোড দেখুন">See the code</span>${ext}</a>` : ''}
          <p class="muted" style="margin-top:.5rem" data-bn="এরকম কিছু দরকার?">Need something like this?</p>
          <a class="btn btn-green btn-sm" href="/contact/" data-open="book" data-track="cta_case" data-bn="ফ্রি কল বুক করুন">Book a free call</a>
          <a class="arrow-link" href="/estimate/"><span data-bn="খরচের হিসাব দেখুন">Estimate my project</span>${arrow}</a>
        </aside>
        <div>
          <section>
            <h2 data-bn="সমস্যা">The problem</h2>
            <p${bn(p.problem)}>${txt(p.problem)}</p>
          </section>
          <section>
            <h2 data-bn="আমরা যা বানিয়েছি">What we built</h2>
            <p${bn(p.built)}>${txt(p.built)}</p>
            <ul class="ticks">${feats}</ul>
          </section>
          <section>
            <h2 data-bn="যে টুল দিয়ে">Tools</h2>
            <div class="proj-tags">${tags}</div>
          </section>${results}
          <section>
            <div class="case-next">
              <a class="arrow-link" href="/work/${prev.slug}/"><svg class="i" aria-hidden="true" style="transform:scaleX(-1)"><use href="#i-arrow"/></svg><span>${esc(prev.name)}</span></a>
              <a class="arrow-link" href="/work/${next.slug}/"><span>${esc(next.name)}</span>${arrow}</a>
            </div>
          </section>
        </div>
      </div>
    </section>`;
  const ld = `  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.name, description: p.line.en, url: `${SITE}/work/${p.slug}/`,
    image: `${SITE}${p.img}`, creator: { '@type': 'Organization', name: 'TechTeria', url: `${SITE}/` },
  })}</script>\n`;
  return page({ title: `${p.name}: ${p.kind.en} · TechTeria`, description: `${p.line.en} ${p.built.en}`.slice(0, 300), path: `/work/${p.slug}/`, body, script: '/src/pages/case.js', extraHead: ld });
}

/* ── Guides ───────────────────────────────────────────────── */
function block(en, bnb) {
  if (en.p) return `<p data-bn="${esc(bnb.p)}">${en.p}</p>`;
  if (en.h) return `<h2 data-bn="${esc(bnb.h)}">${esc(en.h)}</h2>`;
  if (en.ol || en.ul) {
    const tag = en.ol ? 'ol' : 'ul';
    const a = en[tag]; const b = bnb[tag];
    return `<${tag}>${a.map((x, k) => `<li data-bn="${esc(b[k])}">${x}</li>`).join('')}</${tag}>`;
  }
  if (en.qa) return `<ol>${en.qa.map(([q, w], k) => `<li data-bn="${esc(`<strong>${bnb.qa[k][0]}</strong><span>${bnb.qa[k][1]}</span>`)}"><strong>${q}</strong><span>${w}</span></li>`).join('')}</ol>`;
  return '';
}
function postPage(p) {
  const blocks = p.body.en.map((b, k) => block(b, p.body.bn[k])).join('\n          ');
  const body = `    <section class="page-hero" id="hero">
      <div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/" data-bn="হোম">Home</a><span aria-hidden="true">/</span><a href="/blog/" data-bn="ব্লগ">Blog</a></nav>
        <span class="guide-tag"${bn(p.tag)}>${txt(p.tag)}</span>
        <h1 style="margin-top:.8rem;max-width:24ch"${bn(p.title)}>${esc(p.title.en)}</h1>
        <p class="article-meta"><span data-bn="TechTeria টিমের লেখা">By the TechTeria team</span><span aria-hidden="true">·</span><span data-bn="${p.minutes} মিনিটে পড়া">${p.minutes} min read</span></p>
      </div>
    </section>
    <section class="section light">
      <div class="wrap">
        <article class="article">
          ${blocks}
        </article>
        <div class="cta-band" style="margin-top:3rem">
          <div>
            <h2 data-bn="আপনার ব্যবসার জন্য দেখতে চান?">Want to see it for your business?</h2>
            <p data-bn="৩০ সেকেন্ডে নিজের ডেমো বট বানান, অথবা ১৫ মিনিটের ফ্রি কলে কথা বলুন।">Build your own demo bot in 30 seconds, or talk to us on a free 15-minute call.</p>
          </div>
          <div class="cta-band-btns">
            <a class="btn btn-green btn-lg" href="/ai-assistant/#build" data-bn="লাইভ ডেমো">Try the live demo</a>
            <a class="btn btn-ghost btn-lg" href="/contact/" data-open="book" data-bn="ফ্রি কল বুক করুন">Book a free call</a>
          </div>
        </div>
      </div>
    </section>
    <section class="section mist">
      <div class="wrap">
        <div class="section-head"><h2 data-bn="আরও গাইড">More guides</h2></div>
        <div class="guides" id="posts" data-exclude="${p.id}"></div>
      </div>
    </section>`;
  const ld = `  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Article', headline: p.title.en, description: p.summary.en,
    inLanguage: ['en', 'bn'], author: { '@type': 'Organization', name: 'TechTeria' }, publisher: { '@type': 'Organization', name: 'TechTeria' },
    mainEntityOfPage: `${SITE}/blog/${p.id}/`,
  })}</script>\n`;
  return page({ title: `${p.title.en} · TechTeria`, description: p.summary.en, path: `/blog/${p.id}/`, body, script: '/src/pages/post.js', extraHead: ld });
}

/* ── Write ─────────────────────────────────────────────────── */
function writeDir(base, items, slugOf, html) {
  const dir = join(root, base);
  // Remove pages whose item was deleted
  const keep = new Set(items.map(slugOf));
  if (existsSync(dir)) for (const name of readdirSync(dir, { withFileTypes: true })) {
    if (name.isDirectory() && !keep.has(name.name)) rmSync(join(dir, name.name), { recursive: true });
  }
  items.forEach((it, i) => {
    mkdirSync(join(dir, slugOf(it)), { recursive: true });
    writeFileSync(join(dir, slugOf(it), 'index.html'), html(it, i));
  });
}
writeDir('work', projects, (p) => p.slug, casePage);
writeDir('blog', posts, (p) => p.id, postPage);

const urls = ['/', '/ai-assistant/', '/services/', '/work/', ...projects.map((p) => `/work/${p.slug}/`), '/estimate/', '/about/', '/contact/', '/blog/', ...posts.map((p) => `/blog/${p.id}/`), '/tools/messenger-link.html'];
writeFileSync(join(root, 'public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`pages: ${projects.length} projects, ${posts.length} guides, sitemap ${urls.length} URLs`);
