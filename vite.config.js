import { defineConfig } from 'vite';
import { readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = resolve(import.meta.dirname);
// Fresh process each time so edits to shared modules (layout.js, content) are picked up.
const generate = () => execFileSync(process.execPath, ['scripts/generate.mjs'], { cwd: root, stdio: 'inherit' });

// Every generated .html file outside node_modules/dist/src/figma-ref becomes a build entry.
function htmlEntries(dir = root, out = {}) {
  for (const name of readdirSync(dir)) {
    if (['node_modules', 'dist', 'dist-demo', 'dist-pages', 'src', 'figma-ref', 'public', 'scripts', 'review', 'docs', '.claude', '.git'].includes(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) htmlEntries(full, out);
    else if (name.endsWith('.html')) out[relative(root, full).replace(/\.html$/, '').replace(/\//g, '_') || 'index'] = full;
  }
  return out;
}

const pages = () => ({
  name: 'aleph-pages',
  async config() {
    generate();
    return { build: { rollupOptions: { input: htmlEntries() } } };
  },
  async handleHotUpdate({ file, server }) {
    if (file.includes('/src/site/')) {
      generate();
      server.ws.send({ type: 'full-reload' });
      return [];
    }
  },
});

export default defineConfig({
  plugins: [pages()],
  appType: 'mpa',
});
