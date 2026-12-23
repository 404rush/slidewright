// Checks the library before a build or a pull request. ﹏𓊝﹏
// Run with `npm run check`.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { groups, themes } = JSON.parse(readFileSync(join(root, 'data/themes.json'), 'utf8'));
const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);
const HEX = /^#[0-9a-f]{6}$/i;
const ROLES = ['bg', 'surface', 'border', 'accent', 'soft', 'onAccent', 'heading', 'body', 'muted'];
const groupNames = new Set(groups.map(g => g.name));
const seen = new Set();

for (const t of themes) {
  const w = t.slug || '(no slug)';
  if (seen.has(t.slug)) fail(w, 'duplicate slug'); seen.add(t.slug);
  if (!/^[a-z0-9-]+$/.test(t.slug)) fail(w, 'slug must be lowercase letters, digits and hyphens');
  for (const k of ['name', 'tagline', 'part', 'group', 'mode', 'description']) if (!t[k]) fail(w, `missing ${k}`);
  if (!groupNames.has(t.group)) fail(w, `unknown group "${t.group}"`);
  if (!['Light', 'Dark'].includes(t.mode)) fail(w, 'mode must be Light or Dark');
  if (!Array.isArray(t.captions) || t.captions.length !== 6) fail(w, 'needs exactly 6 captions');
  for (const r of ROLES) if (!HEX.test(t.palette?.[r] || '')) fail(w, `palette.${r} is not a 6-digit hex`);
  const roleFonts = (t.fontRoles || []).map(r => r[0]).sort().join('|');
  if (roleFonts !== [...t.fonts].sort().join('|')) fail(w, 'fonts and fontRoles do not match');
  const dir = join(root, 'prompts', t.slug);
  for (const f of ['PROMPT.md', 'README.md']) if (!existsSync(join(dir, f))) fail(w, `missing ${f}`);
  for (let i = 0; i < 6; i++) if (!existsSync(join(dir, 'previews', `${i}.webp`))) fail(w, `missing previews/${i}.webp`);
  const deck = join(root, 'tools/previews/decks', `${t.slug}.html`);
  if (!existsSync(deck)) fail(w, `missing tools/previews/decks/${t.slug}.html`);
  else {
    const meta = readFileSync(deck, 'utf8').match(/<script type="application\/json" id="meta">([\s\S]*?)<\/script>/);
    const deckFonts = meta ? (JSON.parse(meta[1]).roles || []).map(r => r[0]).sort().join('|') : '';
    if (deckFonts !== [...t.fonts].sort().join('|')) fail(w, 'deck roles in tools/previews do not match fonts in data/themes.json');
  }
  if (existsSync(join(dir, 'PROMPT.md'))) {
    const p = readFileSync(join(dir, 'PROMPT.md'), 'utf8');
    if (!p.includes('Ask me what the presentation is about first')) fail(w, 'PROMPT.md is missing the closing line');
  }
}
for (const d of readdirSync(join(root, 'prompts'))) {
  if (statSync(join(root, 'prompts', d)).isDirectory() && !seen.has(d)) fail(d, 'folder in prompts/ is not listed in data/themes.json');
}

for (const f of readdirSync(join(root, 'tools/previews/decks'))) {
  if (f.endsWith('.html') && !seen.has(f.slice(0, -5))) fail(`tools/previews/decks/${f}`, 'deck is not listed in data/themes.json');
}

// no em dashes in any markdown file
function walk(dir) {
  for (const f of readdirSync(dir)) {
    if (['node_modules', '.git', 'dist', '.fonts'].includes(f)) continue;
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.md') && readFileSync(p, 'utf8').includes('\u2014')) fail(p.replace(root + '/', ''), 'contains an em dash');
  }
}
walk(root);

if (errors.length) { console.error(errors.join('\n')); console.error(`\n${errors.length} problem(s) found.`); process.exit(1); }
console.log(`All ${themes.length} themes look good.`);
