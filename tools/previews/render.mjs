// Renders preview decks into the six 768 x 432 WebP previews of each theme.
//
//   npm run render -- vaporwave memphis   render two themes
//   npm run render -- --all               render every deck
//   npm run render -- vaporwave --out out write to out/vaporwave/ instead of prompts/
//   npm run render -- vaporwave --png     also keep the full 2560 x 1440 PNGs
//
// Fonts are downloaded from the npm registry the first time a deck needs them
// and kept in .fonts/. Set CHROME_PATH to use an installed Chrome or Chromium
// instead of the browser that `npx playwright install chromium` downloads.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative, extname } from 'node:path';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const decksDir = join(here, 'decks');
const fontsDir = join(here, '.fonts');
const fontMap = JSON.parse(readFileSync(join(here, 'fonts.json'), 'utf8'));
const W = 768, H = 432, QUALITY = 88;

// ---- arguments ----
const args = process.argv.slice(2);
const opt = { all: false, png: false, out: null };
const slugs = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--all') opt.all = true;
  else if (a === '--png') opt.png = true;
  else if (a === '--out') opt.out = args[++i];
  else if (a.startsWith('--')) die(`Unknown option ${a}`);
  else slugs.push(a.replace(/\.html$/, ''));
}
if (opt.all) slugs.push(...readdirSync(decksDir).filter(f => f.endsWith('.html')).map(f => f.slice(0, -5)).sort());
if (!slugs.length) die('Name at least one theme, for example: npm run render -- vaporwave\nOr render every deck: npm run render -- --all');
for (const s of slugs) if (!existsSync(join(decksDir, `${s}.html`))) die(`No deck at decks/${s}.html`);

const known = new Set(JSON.parse(readFileSync(join(root, 'data/themes.json'), 'utf8')).themes.map(t => t.slug));
for (const s of slugs) if (!known.has(s)) console.warn(`! ${s} is not in data/themes.json yet. Rendering it anyway.`);

// ---- fonts ----
// A deck's fonts: the "roles" in its meta block, every font-family and font
// declaration, and any known family name written in quotes.
function deckFonts(html) {
  const found = new Set();
  const meta = html.match(/<script type="application\/json" id="meta">([\s\S]*?)<\/script>/);
  if (meta) for (const [f] of JSON.parse(meta[1]).roles || []) found.add(f);
  for (const m of html.matchAll(/font-family\s*:\s*([^;}"`<>]+)/g))
    for (const f of m[1].split(',')) found.add(f.trim().replace(/^['"]|['"]$/g, ''));
  for (const m of html.matchAll(/(?<![\w-])font\s*:\s*([^;}"`<>]+)/g))
    for (const q of m[1].matchAll(/'([^']+)'/g)) found.add(q[1]);
  for (const name of Object.keys(fontMap))
    if (html.includes(`'${name}'`) || html.includes(`"${name}"`)) found.add(name);
  const generic = /^(serif|sans-serif|monospace|cursive|fantasy|system-ui|inherit|initial|unset|arial|helvetica|helvetica neue|georgia|times|times new roman|courier|courier new|verdana)$/i;
  // A role named "Anybody" is drawn with "Anybody Variable" when the deck uses that.
  return [...found].filter(f => /^[A-Za-z][A-Za-z0-9 ]*$/.test(f) && !generic.test(f) && !found.has(`${f} Variable`));
}

function metaRoles(html) {
  const meta = html.match(/<script type="application\/json" id="meta">([\s\S]*?)<\/script>/);
  return meta ? (JSON.parse(meta[1]).roles || []).map(r => r[0]) : [];
}

// "Hanken Grotesk" -> @fontsource/hanken-grotesk, for fonts not yet in fonts.json
const guess = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function registryTarball(pkg, version) {
  const res = await fetch(`https://registry.npmjs.org/${pkg.replace('/', '%2F')}`);
  if (!res.ok) return null;
  const info = await res.json();
  const v = version || info['dist-tags']?.latest;
  const url = info.versions?.[v]?.dist?.tarball;
  return url ? { url, version: v } : null;
}

// Minimal .tgz extractor: npm tarballs hold plain files under "package/".
function untar(buf, dest) {
  for (let off = 0; off + 512 <= buf.length;) {
    const header = buf.subarray(off, off + 512);
    if (header.every(b => b === 0)) break;
    const str = (a, b) => header.subarray(a, b).toString('utf8').replace(/\0.*$/s, '');
    const size = parseInt(str(124, 136).trim() || '0', 8);
    const name = (str(345, 500) ? str(345, 500) + '/' : '') + str(0, 100);
    const type = String.fromCharCode(header[156]);
    off += 512;
    if ((type === '0' || type === '\0') && name.startsWith('package/')) {
      const file = join(dest, name.slice('package/'.length));
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, buf.subarray(off, off + size));
    }
    off += Math.ceil(size / 512) * 512;
  }
}

async function ensureFont(name) {
  const spec = fontMap[name] || fontMap[`${name} Variable`];
  const candidates = spec
    ? [[spec.slice(0, spec.lastIndexOf('@')), spec.slice(spec.lastIndexOf('@') + 1)]]
    : [[`@fontsource/${guess(name)}`], [`@fontsource-variable/${guess(name.replace(/ Variable$/, ''))}`]];
  for (const [pkg, version] of candidates) {
    const dir = join(fontsDir, pkg);
    if (existsSync(join(dir, 'package.json'))) return dir;
    const tar = await registryTarball(pkg, version);
    if (!tar) continue;
    const res = await fetch(tar.url);
    if (!res.ok) continue;
    untar(gunzipSync(Buffer.from(await res.arrayBuffer())), dir);
    if (!spec) console.log(`  added ${name}: ${pkg}@${tar.version} (add it to fonts.json to pin the version)`);
    return dir;
  }
  return null;
}

// Imports for every weight and style of the given font folders.
// Fontsource subset files (latin-400.css and so on) are left out.
const cssFiles = dir => readdirSync(dir).filter(f => /^[a-z0-9]+(-italic)?\.css$/.test(f)).sort().map(f => join(dir, f));
const toUrl = (file, from) => relative(from, file).split('\\').join('/');

// fonts.css on disk holds every downloaded font, so a deck opened straight in a
// browser shows its fonts. While rendering, each deck gets only its own fonts.
function writeFontsCss() {
  const lines = [];
  for (const scope of existsSync(fontsDir) ? readdirSync(fontsDir) : [])
    for (const pkg of readdirSync(join(fontsDir, scope)).sort())
      for (const f of cssFiles(join(fontsDir, scope, pkg))) lines.push(`@import url("${toUrl(f, here)}");`);
  writeFileSync(join(here, 'fonts.css'), `/* Generated by render.mjs. Do not edit. */\n${lines.join('\n')}\n`);
}

// ---- render ----
const decks = slugs.map(s => {
  const html = readFileSync(join(decksDir, `${s}.html`), 'utf8');
  return { slug: s, html, fonts: deckFonts(html) };
});
const allFonts = [...new Set(decks.flatMap(d => d.fonts))].sort();
const fontDirs = {};
const missingFonts = [];
for (const f of allFonts) {
  const dir = await ensureFont(f);
  if (dir) fontDirs[f] = dir; else missingFonts.push(f);
}
if (missingFonts.length) console.warn(`! Not found on Fontsource, so the browser falls back: ${missingFonts.join(', ')}`);
writeFontsCss();

let chromium, sharp;
try {
  ({ chromium } = await import('playwright'));
  sharp = (await import('sharp')).default;
} catch {
  die('Install the tools first: run `npm install` and `npx playwright install chromium` in tools/previews.');
}

// A small local server: decks, kit and fonts from this folder, and a fonts.css
// that holds only the fonts of the deck being rendered.
let deckCss = '';
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.woff': 'font/woff' };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  if (path === '/fonts.css') { res.writeHead(200, { 'content-type': 'text/css' }); return res.end(deckCss); }
  const file = join(here, path);
  if (!file.startsWith(here) || !existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
let problems = 0;

for (const { slug, html, fonts } of decks) {
  errors.length = 0;
  deckCss = fonts.filter(f => fontDirs[f]).flatMap(f => cssFiles(fontDirs[f])).map(f => `@import url("/${toUrl(f, here)}");`).join('\n');
  await page.goto(`${base}/decks/${slug}.html`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);
  const loaded = await page.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/["']/g, '')));
  const notLoaded = metaRoles(html).filter(f => !loaded.includes(f) && !loaded.includes(`${f} Variable`));
  const slides = page.locator('section.slide');
  const n = await slides.count();
  const outDir = opt.out ? join(opt.out, slug) : join(root, 'prompts', slug, 'previews');
  mkdirSync(outDir, { recursive: true });
  for (let i = 0; i < n; i++) {
    const png = await slides.nth(i).screenshot();
    if (opt.png) writeFileSync(join(outDir, `${i}.png`), png);
    await sharp(png).resize(W, H, { kernel: 'lanczos3' }).webp({ quality: QUALITY }).toFile(join(outDir, `${i}.webp`));
  }
  const notes = [];
  if (n !== 6) notes.push(`${n} slides, needs 6`);
  if (notLoaded.length) notes.push(`fonts not loaded: ${notLoaded.join(', ')}`);
  if (errors.length) notes.push(`script error: ${errors[0]}`);
  if (notes.length) problems++;
  console.log(`${notes.length ? '!' : ' '} ${slug}: ${n} slides -> ${relative(root, outDir).split('\\').join('/') || outDir}${notes.length ? '  (' + notes.join('; ') + ')' : ''}`);
}

await browser.close();
server.close();
console.log(problems ? `\n${problems} deck(s) need a look.` : `\nRendered ${decks.length} deck(s).`);
process.exit(problems ? 1 : 0);

function die(msg) { console.error(msg); process.exit(1); }
