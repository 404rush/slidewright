# Preview decks

Every theme's six previews (`prompts/<slug>/previews/0.webp` to `5.webp`) are rendered from one HTML deck in this folder. Use it to fix a preview or to make the previews for a new theme.

The website and `npm run check` do not need anything in this folder. Only people who make previews install it.

## What is here

| Path | What it is |
| --- | --- |
| `decks/<slug>.html` | One deck for each theme: six slides at 1280 x 720 px |
| `kit.js` | Helpers for the decks: `P()` for positions, `render()` for the slides, and `bars()`, `hbars()`, `line()` and `table()` for charts and tables |
| `base.css` | Shared reset and the 1280 x 720 slide size |
| `fonts.json` | Each font name and the Fontsource package and version that supplies it |
| `render.mjs` | Opens each deck in Chromium and saves the six previews |
| `fonts.css`, `.fonts/` | Made by `render.mjs`. Not in git. |

## Set up (one time)

You need Node 18 or newer.

```bash
cd tools/previews
npm run setup
```

This installs Playwright and sharp, then downloads Chromium for Playwright. If you already have Chrome or Chromium, you can skip the download and set `CHROME_PATH` to it:

```bash
npm install
CHROME_PATH="/path/to/chrome" npm run render -- vaporwave
```

## Render previews

```bash
npm run render -- vaporwave              # one theme
npm run render -- vaporwave memphis      # more than one
npm run render -- --all                  # every deck
npm run render -- vaporwave --out out    # write to out/vaporwave/ to compare first
npm run render -- vaporwave --png        # also keep the 2560 x 1440 PNGs
```

By default the previews go straight into `prompts/<slug>/previews/`. Each slide is captured at 2560 x 1440 and saved as a 768 x 432 WebP at quality 88.

The first render downloads the fonts that the deck uses from the npm registry into `.fonts/`. Later renders use that copy.

The script marks a deck with `!` when it does not have six slides, when a font in its `roles` did not load, or when the deck has a script error. Look at those previews before you commit them.

## Make a deck for a new theme

1. Copy the deck of a theme that is close in layout, and save it as `decks/<your-slug>.html`.
2. Change the `<style>` block and the six slides to match your prompt: the same colours, fonts, signature device and layouts.
3. Update the `meta` block at the top of the deck. `roles` lists each font and its job, and must match `fontRoles` in `data/themes.json`.
4. Use invented example content. Make a cover, two or three content slides with at least one chart or table, a section or key-figure slide and a closing slide.
5. Render it with `--out out` and look at the six images. When they are right, render it again without `--out`.

A deck is a plain HTML page, so you can also open it in a browser while you work. Run a render once first, so that `fonts.css` exists.

### Deck rules

- Each slide is a `<section class="slide">`, 1280 x 720 px. `render([...])` in `kit.js` makes them from an array of six items.
- Use only Google Fonts that are on Fontsource. Write the family name in quotes, for example `font-family:'Gantari'`. A font that is not in `fonts.json` is found on Fontsource by its name. Add it to `fonts.json` to pin the version.
- Use no images from the web. Draw with HTML, CSS and inline SVG.
