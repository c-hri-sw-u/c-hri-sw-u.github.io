// Fills the generated parts of index.html: node tools/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { eyePanel } from './eye.mjs';
const here = new URL('.', import.meta.url).pathname;
const file = new URL('../../public/Risee/index.html', import.meta.url).pathname;
const run = (...a) => execFileSync('node', [here + 'panel.mjs', ...a], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
const parts = {
  blur: run('blur'),
  panel: run(),
  chain: run('chain'),
  'eye-hero': eyePanel(),
  'eye-closed': eyePanel({ theme: 'dark' }),
  'eye-open': eyePanel({ theme: 'dark', revealed: true }),
};
let html = readFileSync(file, 'utf8');
for (const [name, body] of Object.entries(parts)) {
  const re = new RegExp(`(<!-- ${name} -->)[\\s\\S]*?(<!-- /${name} -->)`);
  if (!re.test(html)) throw new Error('missing marker ' + name);
  html = html.replace(re, `$1\n${body}\n$2`);
}
writeFileSync(file, html);
