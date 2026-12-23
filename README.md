<p align="center">
  <img src="./assets/banner.png" alt="Slidewright: 200 slide design prompts for ChatGPT and Claude" width="100%">
</p>

<p align="center">
  <a href="https://slidewright-woad.vercel.app/"><b>Browse the library</b></a> &nbsp;·&nbsp;
  <a href="./prompts/INFO.md">Index on GitHub</a> &nbsp;·&nbsp;
  <a href="./CONTRIBUTING.md">Contribute a theme</a> &nbsp;·&nbsp;
  <a href="./CHANGELOG.md">Changelog</a>
</p>

<p align="center">
  <img alt="Themes" src="https://img.shields.io/badge/themes-200-15161a">
  <img alt="Previews" src="https://img.shields.io/badge/previews-1%2C200-15161a">
  <img alt="Dependencies" src="https://img.shields.io/badge/dependencies-0-15161a">
  <img alt="Node" src="https://img.shields.io/badge/node-%E2%89%A518-15161a">
  <a href="./CONTRIBUTING.md"><img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-e0401f"></a>
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-e0401f"></a>
</p>

# Slidewright

Slidewright is a library of 200 prompts that give ChatGPT, Claude or any other AI chat a complete slide design to work from. Each prompt sets the palette, the fonts, the layouts and the one device that makes the theme recognisable, so the deck you get back looks designed rather than generated.

Every theme comes with six example slides, so you can see what a prompt produces before you use it.

<p align="center">
  <img src="./assets/demo.gif" alt="Searching the Slidewright site for vaporwave, opening the theme and copying its prompt" width="90%">
</p>

## Contents

- [How to use it](#how-to-use-it)
- [Example: one prompt, six slides](#example-one-prompt-six-slides)
- [What's in the library](#whats-in-the-library)
- [How a prompt is built](#how-a-prompt-is-built)
- [Run it locally](#run-it-locally)
- [Deploy your own copy](#deploy-your-own-copy)
- [Contributing](#contributing)
- [FAQ](#faq)
- [License](#license)

## How to use it

1. Find a theme on [the website](https://slidewright-woad.vercel.app/) or in [`prompts/INFO.md`](./prompts/INFO.md). Search by name, font or use, and filter by category or light and dark.
2. Copy its prompt. On the site there is a copy button; on GitHub, open the theme's `PROMPT.md`.
3. Paste it into ChatGPT, Claude or another AI chat. The model asks what your presentation is about, then builds every slide in that design.

Every prompt ends with the same copy rules: the model uses only your facts and figures, leaves a visible `[number]` placeholder where something is missing, and avoids the usual tells of AI writing.

## Example: one prompt, six slides

The [Vaporwave](./prompts/vaporwave/) prompt opens like this:

> Create a presentation in the 'Vaporwave' theme, the internet art style that grew around vaporwave music in the early 2010s: a pastel sky over a checkerboard floor, marble columns, palm trees and dolphins, Windows 95 windows, full-width text, Japanese and a VHS overlay. Background: a vertical gradient from aqua #7FE3E0 at the top through periwinkle #B9C8F2 to pink #F9B8DE...

It goes on to set the window chrome, the fonts, the palette, six signature motifs and a list of things to avoid. These are the example slides it describes:

<table>
  <tr>
    <td width="33%"><img src="./prompts/vaporwave/previews/0.webp" alt="Title window over a checkerboard floor"><br><sub>Title window over a checkerboard floor</sub></td>
    <td width="33%"><img src="./prompts/vaporwave/previews/1.webp" alt="Glitched full-width statement"><br><sub>Glitched full-width statement</sub></td>
    <td width="33%"><img src="./prompts/vaporwave/previews/2.webp" alt="Two stat windows"><br><sub>Two stat windows</sub></td>
  </tr>
  <tr>
    <td width="33%"><img src="./prompts/vaporwave/previews/3.webp" alt="Chart in a desktop window"><br><sub>Chart in a desktop window</sub></td>
    <td width="33%"><img src="./prompts/vaporwave/previews/4.webp" alt="Quote with a dolphin"><br><sub>Quote with a dolphin</sub></td>
    <td width="33%"><img src="./prompts/vaporwave/previews/5.webp" alt="Closing with a column and a palm"><br><sub>Closing with a column and a palm</sub></td>
  </tr>
</table>

## What's in the library

<p align="center">
  <img src="./assets/gallery.webp" alt="Twelve themes from the library: Telemetry, Art Deco, Isotype, Vaporwave, McKinsey Style, Madhubani, System, Hard Bop, Stained Glass, Broadsheet, Memphis and Receipt" width="100%">
</p>

**Part 1, by use case (152 themes)**

| Category | Themes | Category | Themes |
| --- | ---: | --- | ---: |
| Pitch decks | 19 | Creative & portfolio | 20 |
| Business & strategy | 17 | Education & research | 22 |
| Consulting | 21 | Events & seasonal | 13 |
| Marketing & brand | 10 | Finance | 13 |
| Tech & product | 17 | | |

**Part 2, style collection (48 themes):** Desi, Minimalism, Maximalism, Brutalism, Pop art, Bento box, Psychedelic, Experimental, Grunge, Glass & gloss, Cyber, Boho-chic, pre-war and contemporary Modernism, Soft 3D, and Craft & nature.

Each named style was checked against the real movement, object or tradition it is named after. The sources are listed in [`docs/RESEARCH.md`](./docs/RESEARCH.md).

Each theme folder holds:

```
prompts/vaporwave/
├── PROMPT.md        the prompt, ready to paste
├── README.md        previews, prompt, palette and fonts on one page
└── previews/        six example slides, 0.webp to 5.webp (768 × 432)
```

## How a prompt is built

Every `PROMPT.md` has three parts:

1. **The design.** Background, palette with hex values, Google Fonts with sizes and weights, the signature motifs, how charts are drawn, and a list of things to avoid.
2. **The copy and layout rules.** The same paragraph in every prompt: use only the user's material, show placeholders instead of invented numbers, write plain titles, keep text inside its boxes.
3. **The closing line.** It tells the model to ask what the presentation is about before it starts.

[CONTRIBUTING.md](./CONTRIBUTING.md) covers each part in detail.

## Project layout

```
slidewright/
├── prompts/           200 theme folders and INFO.md, the full index
├── data/themes.json   metadata for every theme (names, palettes, fonts, captions)
├── docs/              CHANGES.md, ANALYSIS.md, RESEARCH.md, ALL-PROMPTS.md
├── site/              stylesheet and script for the website
├── scripts/           build.mjs (website) and check.mjs (library checks)
├── tools/previews/    the HTML decks and the renderer that make the previews
├── assets/            logo, favicon, banner, demo and social image
└── vercel.json        deployment settings
```

The website is plain HTML generated by a small Node script with no dependencies.

## Run it locally

You need Node 18 or newer.

```bash
git clone https://github.com/404rush/slidewright.git
cd slidewright
npm run check   # checks every theme folder and data/themes.json
npm run build   # writes the site to dist/
npm run dev     # builds, then serves dist/ at http://localhost:3000
```

## Deploy your own copy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2F404rush%2Fslidewright)

Or import the repository in Vercel by hand. `vercel.json` already sets the build command (`npm run build`) and the output folder (`dist`), so no framework preset is needed. Set `SITE_URL` in the project's environment variables if you use a custom domain, so canonical links, the sitemap and social images point to it.

## Contributing

New themes, fixes to existing prompts and better previews are all welcome. Start with [CONTRIBUTING.md](./CONTRIBUTING.md), and please read the [code of conduct](./CODE_OF_CONDUCT.md). Found a prompt that misbehaves in a particular model? [Open an issue](https://github.com/404rush/slidewright/issues/new/choose) and say which model and what went wrong.

## FAQ

**Which AI chats does this work with?**
The prompts are tested in ChatGPT, Claude and Gemini, and they work with other chat models that can write slides or code. Models that can build files or run code (for example HTML, PowerPoint or Google Slides output) get closest to the previews.

**Do I need the fonts installed?**
No. Every font is on Google Fonts, and the prompts name them so the model can link them. If you export to PowerPoint, install the fonts first or the slides will fall back to system fonts.

**Can I use the prompts in commercial work?**
Yes. The prompts and previews are under the MIT License. See the note on brand-inspired themes below.

**Why are the example slides full of invented companies?**
They show the design, not real data. Your own material replaces them, and the copy rules stop the model from inventing figures.

## A note on brand-inspired themes

Some themes are unofficial homages to the visual style of well-known companies, such as McKinsey, IBM Carbon or Stripe. They describe a look in words and use only Google Fonts and invented content. Slidewright is not affiliated with or endorsed by any of those companies, and their names and trademarks belong to their owners.

## License

[MIT](./LICENSE) © 2026 Arush Giri

<p align="center"><sub>Made by <a href="https://github.com/404rush">Arush Giri</a> &nbsp; ﹏𓊝﹏</sub></p>
