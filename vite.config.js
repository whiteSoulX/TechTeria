import { defineConfig } from 'vite';
import { resolve, join, relative } from 'node:path';
import { readFileSync, readdirSync, statSync } from 'node:fs';

const root = import.meta.dirname;
const SKIP = new Set(['node_modules', 'dist', '.git', '.vercel', '.netlify', 'public', 'src', 'server', 'api', 'netlify', 'partials', 'scripts', 'docs']);

/** Every .html page in the project becomes a build entry. */
function pages(dir = root, out = {}) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name) || name.startsWith('.')) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) pages(p, out);
    else if (name.endsWith('.html')) {
      const key = relative(root, p).replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '').replace(/[/]/g, '_') || 'main';
      out[key] = p;
    }
  }
  return out;
}

/** <!--#include header.html --> pulls in partials/header.html (nested up to 3 deep). */
function expand(html, depth = 0) {
  return html.replace(/<!--#include\s+([\w./-]+)\s*-->/g, (_, file) => {
    const part = readFileSync(resolve(root, 'partials', file), 'utf8');
    return depth < 3 ? expand(part, depth + 1) : part;
  });
}

export default defineConfig({
  plugins: [{
    name: 'html-includes',
    transformIndexHtml: { order: 'pre', handler: (html) => expand(html) },
    handleHotUpdate({ file, server }) {
      if (file.includes('/partials/')) server.ws.send({ type: 'full-reload' });
    },
  }],
  build: { rollupOptions: { input: pages() } },
});
