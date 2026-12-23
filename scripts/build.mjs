// Builds the static site into dist/ from data/themes.json and prompts/.
// No dependencies: run with `node scripts/build.mjs`. ﹏𓊝﹏
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist');
const SITE = (process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://slidewright-woad.vercel.app')).replace(/\/$/, '');
const REPO = 'https://github.com/404rush/slidewright';

const { groups, themes } = JSON.parse(readFileSync(join(root, 'data/themes.json'), 'utf8'));
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const promptOf = slug => readFileSync(join(root, 'prompts', slug, 'PROMPT.md'), 'utf8').trim();
const ROLES = [['bg', 'Background'], ['surface', 'Surface'], ['border', 'Border'], ['accent', 'Accent'], ['soft', 'Accent tint'], ['onAccent', 'On accent'], ['heading', 'Headings'], ['body', 'Body text'], ['muted', 'Muted text']];

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'assets'), { recursive: true });
cpSync(join(root, 'assets'), join(out, 'assets'), { recursive: true });
cpSync(join(root, 'site/site.css'), join(out, 'assets/site.css'));
cpSync(join(root, 'site/app.js'), join(out, 'assets/app.js'));

const FONTS = 'https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,600;6..72,700&family=DM+Mono&family=Karla:wght@400;500;600&family=Noto+Sans+Egyptian+Hieroglyphs&display=swap';

function page({ title, description, path, image, body, depth }) {
  const up = depth ? '../'.repeat(depth) : './';
  const url = SITE + path;
  return `<!DOCTYPE html>
<!-- ﹏𓊝﹏ Slidewright by Arush Giri -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="rush">
<link rel="canonical" href="${url}">
<link rel="icon" href="${up}assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}assets/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Slidewright">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${image || '/assets/og.png'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f4f2ec">
<script>try{if(localStorage.getItem('slidewright-mode')==='dark'){document.documentElement.dataset.theme='dark';document.querySelector('meta[name=theme-color]').content='#15161a'}}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${up}assets/site.css">
</head>
<body>
<header class="top"><div class="wrap">
  <a class="brand" href="${up}" aria-label="Slidewright home"><img class="logo-light" src="${up}assets/logo.svg" alt="Slidewright" width="135" height="32"><img class="logo-dark" src="${up}assets/logo-dark.svg" alt="Slidewright" width="135" height="32"></a>
  <nav class="nav"><a href="${up}#library">Browse</a><a class="hide-sm" href="${REPO}/blob/main/docs/CHANGES.md">Changelog</a><a href="${REPO}">GitHub</a><button class="mode-toggle" type="button" aria-label="Switch to dark mode" title="Switch to dark mode"><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button></nav>
</div></header>
${body}
<footer class="foot"><div class="wrap">
  <span>Made by <a href="https://github.com/404rush">Arush Giri</a>. MIT licensed. <span class="sig" title="sign of creation">﹏𓊝﹏</span></span>
  <span>Brand-inspired themes are unofficial homages, not affiliated with the brands they reference.</span>
</div></footer>
<script src="${up}assets/app.js" defer></script>
</body>
</html>
`;
}

// index
const card = t => `<a class="card" href="./t/${t.slug}/" data-part="${t.part}" data-group="${esc(t.group)}" data-mode="${t.mode.toLowerCase()}" data-text="${esc([t.name, t.tagline, t.group, t.style.join(' '), t.fonts.join(' '), t.best || ''].join(' ').toLowerCase())}">
  <div class="shot"><img src="./t/${t.slug}/0.webp" alt="${esc(t.name)} cover preview" loading="lazy" width="768" height="432"></div>
  <h3>${esc(t.name)}${t.isNew ? ' <small>New</small>' : ''}</h3>
  <p>${esc(t.tagline)}</p>
</a>`;
let lib = '';
for (const part of ['use-case', 'style']) {
  lib += `<div class="part" data-part="${part}">${part === 'use-case' ? 'Part 1 · By use case' : 'Part 2 · Style collection'}</div>`;
  for (const g of groups.filter(g => g.part === part)) {
    const ts = themes.filter(t => t.part === part && t.group === g.name);
    lib += `<section class="group" data-part="${part}"><h2>${esc(g.name)}</h2><p>${esc(g.intro)}</p><div class="grid">${ts.map(card).join('\n')}</div></section>`;
  }
}
const opts = groups.map(g => `<option value="${esc(g.name)}">${esc(g.name)}</option>`).join('');
const index = `<main>
<div class="wrap hero">
  <h1>${themes.length} slide design prompts for <em>ChatGPT</em> and <em>Claude</em></h1>
  <div>
    <p>Each prompt is a complete visual system: palette, type, layouts and the one device that makes the theme recognisable. Every theme shows six example slides.</p>
    <ol class="steps"><li><span>01</span>Pick a theme and copy its prompt.</li><li><span>02</span>Paste it into ChatGPT, Claude or any AI chat.</li><li><span>03</span>Say what the talk is about. The model builds the deck in that design.</li></ol>
  </div>
</div>
<div class="bar"><div class="wrap">
  <input id="q" class="search" type="search" placeholder="Search themes, fonts, uses  ( / )" aria-label="Search themes">
  <div class="seg" data-key="part" role="group" aria-label="Collection"><button data-value="all" aria-pressed="true">All</button><button data-value="use-case" aria-pressed="false">Use case</button><button data-value="style" aria-pressed="false">Style</button></div>
  <select id="group" aria-label="Category"><option value="">Every category</option>${opts}</select>
  <div class="seg" data-key="mode" role="group" aria-label="Mode"><button data-value="any" aria-pressed="true">Any</button><button data-value="light" aria-pressed="false">Light</button><button data-value="dark" aria-pressed="false">Dark</button></div>
  <span class="count" id="count"></span>
</div></div>
<div class="wrap" id="library">${lib}<p class="empty">No theme matches that. Try a font name, a use like "pitch", or clear the filters.</p></div>
</main>`;
writeFileSync(join(out, 'index.html'), page({ title: `Slidewright: ${themes.length} slide design prompts for ChatGPT and Claude`, description: `${themes.length} copy-and-paste prompts that give ChatGPT or Claude a complete slide design, each shown on six example slides.`, path: '/', body: index, depth: 0 }));

// theme pages
const gfont = f => `https://fonts.google.com/specimen/${f.replace(/ /g, '+')}`;
themes.forEach((t, i) => {
  const dir = join(out, 't', t.slug);
  mkdirSync(dir, { recursive: true });
  for (let k = 0; k < 6; k++) cpSync(join(root, 'prompts', t.slug, 'previews', `${k}.webp`), join(dir, `${k}.webp`));
  const prompt = promptOf(t.slug);
  const q = encodeURIComponent(prompt);
  const prev = themes[(i - 1 + themes.length) % themes.length], next = themes[(i + 1) % themes.length];
  const facts = [['Collection', t.part === 'style' ? 'Style collection' : 'Use case'], ['Category', t.group], ['Style', t.style.join(', ')], ['Mode', t.mode], ['Fonts', t.fonts.join(' + ')]];
  if (t.best) facts.splice(2, 0, ['Best for', t.best]);
  const body = `<main class="wrap">
<div class="crumb"><a href="../../">All themes</a> / <a href="../../?q=${encodeURIComponent(t.group.toLowerCase())}">${esc(t.group)}</a></div>
<div class="th">
  <div><h1>${esc(t.name)}</h1><p class="tag">${esc(t.tagline)}</p><p>${esc(t.description)}</p></div>
  <dl class="facts">${facts.map(f => `<div><dt>${f[0]}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>
</div>
<div class="gallery">${t.captions.map((c, k) => `<figure><button data-full="./${k}.webp" data-cap="${esc(c)}" aria-label="Enlarge: ${esc(c)}"><img src="./${k}.webp" alt="${esc(t.name)}: ${esc(c)}" width="768" height="432" ${k > 2 ? 'loading="lazy"' : ''}></button><figcaption>${esc(c)}</figcaption></figure>`).join('')}</div>
<p class="note">Example slides with invented content. Your own material replaces it.</p>
<section class="block"><h2>The prompt</h2>
  <div class="prompt"><pre id="prompt">${esc(prompt)}</pre></div>
  <div class="actions"><button class="btn primary" id="copy">Copy prompt</button><a class="btn" href="https://chatgpt.com/?q=${q}" target="_blank" rel="noopener">Open in ChatGPT</a><a class="btn" href="https://claude.ai/new?q=${q}" target="_blank" rel="noopener">Open in Claude</a><a class="btn" href="${REPO}/blob/main/prompts/${t.slug}/PROMPT.md">PROMPT.md</a></div>
</section>
<section class="block"><h2>Palette</h2>
  <div class="swatches">${ROLES.map(([k, lab]) => `<button class="sw" data-hex="${t.palette[k].toUpperCase()}" title="Copy ${t.palette[k].toUpperCase()}"><i style="background:${t.palette[k]}"></i><b>${lab}</b><span>${t.palette[k].toUpperCase()}</span></button>`).join('')}</div>
  <div class="series">Chart series ${t.series.map(c => `<i style="background:${c}" title="${c.toUpperCase()}"></i>`).join('')}</div>
</section>
<section class="block"><h2>Fonts</h2>
  <ul class="fonts">${t.fontRoles.map(([f, r]) => `<li><a href="${gfont(f)}" target="_blank" rel="noopener">${esc(f)}</a> · ${esc(r)}</li>`).join('')}</ul>
</section>
<nav class="pn"><a href="../${prev.slug}/"><small>Previous</small><b>${esc(prev.name)}</b></a><a href="../${next.slug}/" style="text-align:right"><small>Next</small><b>${esc(next.name)}</b></a></nav>
<dialog><img alt=""><p></p></dialog>
</main>`;
  writeFileSync(join(dir, 'index.html'), page({ title: `${t.name} · Slidewright`, description: `${t.tagline}. ${t.description}`, path: `/t/${t.slug}/`, image: `/t/${t.slug}/0.webp`, body, depth: 2 }));
});

// 404, sitemap, robots
writeFileSync(join(out, '404.html'), page({ title: 'Not found · Slidewright', description: 'This page does not exist.', path: '/404', body: `<main class="wrap lost"><h1>Slide not found</h1><p>This page is not in the deck. <a href="/">Back to all themes</a>.</p><p class="sig" style="margin-top:30px">﹏𓊝﹏</p></main>`, depth: 0 }).replace(/"\.\/assets/g, '"/assets').replace('href="./"', 'href="/"').replace('href="./#library"', 'href="/#library"'));
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>${SITE}/</loc></url>\n${themes.map(t => `<url><loc>${SITE}/t/${t.slug}/</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${themes.length} theme pages into dist/ for ${SITE}`);
