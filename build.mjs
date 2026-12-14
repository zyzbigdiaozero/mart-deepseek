import { build } from 'esbuild';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
process.chdir(root);

const result = await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  minify: true,
  legalComments: 'none',
  write: false,
  logLevel: 'info',
});

let js = result.outputFiles[0].text;
// keep inline script safe inside HTML
js = js.replace(/<\/script/gi, '<\\/script');

const template = await fs.readFile(path.join(root, 'src/template.html'), 'utf8');
const html = template.replace('<!--APP_SCRIPT-->', () => `<script>\n${js}\n</script>`);

await fs.mkdir(path.join(root, 'dist'), { recursive: true });
await fs.writeFile(path.join(root, 'index.html'), html, 'utf8');
await fs.writeFile(path.join(root, 'dist/index.html'), html, 'utf8');
await fs.writeFile(path.join(root, 'dist/bundle.js'), js, 'utf8');

console.log(`[build] ${(html.length / 1024).toFixed(1)} KiB -> index.html, dist/index.html`);
