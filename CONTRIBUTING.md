# Contributing to Slidewright

Thanks for helping. Slidewright grows by people adding themes they would actually present with, and by people fixing prompts that produce weak slides. This guide covers both.

## Ways to help

- **Add a theme.** A new prompt with six preview slides.
- **Improve a prompt.** If a theme keeps producing the same mistake in ChatGPT or Claude, tighten the wording and show a before and after in your pull request.
- **Fix previews or metadata.** Wrong hex codes, a caption that doesn't match its slide, a broken link.
- **Report a problem.** Open an issue with the theme name, the AI tool you used and a screenshot.

## How a prompt is built

Every `PROMPT.md` has three parts, in this order.

1. **The theme body.** One paragraph, usually 1,200 to 3,000 characters. It opens with `Create a presentation in the '<Name>' theme, ...` and then covers:
   - the background and surfaces, with hex codes;
   - the text colors, with hex codes;
   - the fonts, all from Google Fonts, with weights and sizes;
   - the signature device: the one or two things that make the theme recognisable, described precisely enough to draw;
   - how the cover, content slides, charts and tables use that device;
   - a `Strictly avoid:` list naming the generic choices the model would otherwise make.
2. **The copy and layout rules.** Copy this paragraph exactly:

   > Copy and layout rules: build every title, label and number from my material. Where a figure is missing, show a visible placeholder such as [number] instead of inventing one, and treat any bracketed example in this prompt as a format, never as content. Write titles as plain statements of what the slide shows. Do not use em dashes, 'X, not Y' or 'not X but Y' lines, lists of three used for rhythm, two-line slogans or rhetorical questions. Frame elements this theme puts on every slide stay; beyond them, a content slide uses at most one signature motif, and neighbouring slides should not share the same layout.

3. **The closing line.** Copy this exactly:

   > Use this theme for my slides. Ask me what the presentation is about first, then apply the theme to every slide.

## House rules for themes

These come from the audit described in [docs/CHANGES.md](./docs/CHANGES.md). A pull request that breaks them will be asked to change.

- **Pick fonts on purpose.** Use Google Fonts only. Avoid the defaults models reach for: Inter, Geist, Space Grotesk, Instrument Serif and Sans, and Syne. Don't reuse another theme's font set. The one exception is brand homages, which may share a Google Font that stands in for each brand's own typeface, such as the Arial and Georgia stand-ins used for consulting firms.
- **Give the theme one signature device** and make the cover out of it. A title over a row of label and value pairs is not a cover.
- **No sample copy.** Don't put example sentences or numbers in quotes; describe them as formats in brackets, such as `[company name]` or `[growth %]`.
- **Skip the usual slop:** rows of identical cards, colored left-border callout boxes, rows of pill chips, glow, gradient text, and the name / "Confidential" / page-number footer used where it adds nothing.
- **Make named styles look like the real thing.** If a theme is named after a movement, an object or a tradition (Memphis, a herbarium sheet, a screenplay page), research it first and describe what the real thing looks like, not a general impression of it. Add your sources to [docs/RESEARCH.md](./docs/RESEARCH.md) in the pull request.
- **Don't duplicate a theme.** If your idea would look like an existing theme once it is done properly, improve that theme instead. Two themes with different names and the same look get merged.
- **Brand-inspired themes** are described as an "unofficial homage", use Google Fonts in place of licensed type, and never include a real logo.
- **Write plainly.** No em dashes anywhere in the repository. `npm run check` fails on them.

## Adding a theme

1. **Pick a slug.** Lowercase letters, digits and hyphens, for example `harbour-lights`. It must not match an existing folder in `prompts/`.
2. **Write `prompts/<slug>/PROMPT.md`** following the structure above.
3. **Make six previews.** Copy a deck in `tools/previews/decks/`, save it as `<slug>.html` and change it to match your prompt. Then run `npm run render -- <slug>` in `tools/previews`. This saves `prompts/<slug>/previews/0.webp` to `5.webp` at 768 × 432 pixels. Use invented example content that fits the theme. A good set is a cover, two or three content slides with at least one chart or table, a section or key-figure slide and a closing slide. [tools/previews/README.md](./tools/previews/README.md) has the setup and the deck rules.
4. **Add an entry to `data/themes.json`.** Keep the list sorted by name. Here is a complete example:

   ```json
   {
     "slug": "ledger",
     "name": "Ledger",
     "tagline": "Every number reconciled",
     "part": "use-case",
     "group": "Finance",
     "best": null,
     "style": ["Elegant", "Calm"],
     "fonts": ["Libre Baskerville", "Cutive Mono"],
     "mode": "Light",
     "description": "An accountant's ledger paper: pale green ruled every 28px with one red margin line, ...",
     "captions": ["Title on ledger paper", "Ledger entries with posted stamp", "Bar chart", "Balance summary", "Notes", "Closing"],
     "palette": {
       "bg": "#F4F7F0", "surface": "#EAF0E4", "border": "#D9E4D2",
       "accent": "#C75146", "soft": "#E9DAD4", "onAccent": "#FFFFFF",
       "heading": "#2E3A2E", "body": "#2E3A2E", "muted": "#5F6E5C"
     },
     "series": ["#2E3A2E", "#7C8F77", "#C75146"],
     "fontRoles": [["Libre Baskerville", "headings and notes"], ["Cutive Mono", "every number"]],
     "isNew": true
   }
   ```

   - `part` is `use-case` or `style`. `group` must be one of the group names listed at the top of the file.
   - `best` is a short "best for" line, used by style-collection themes. Use `null` otherwise.
   - `captions` describe the six previews in order.
   - `fontRoles` lists the same fonts as `fonts`, each with what it is used for.
5. **Write `prompts/<slug>/README.md`.** Copy the README of any existing theme and replace the content. Keep the same sections: title, tagline, description, the facts line, the six-preview table, the prompt, the palette and the fonts.
6. **Add the theme to `prompts/INFO.md`** in its category table.
7. **Run the checks and the build:**

   ```bash
   npm run check
   npm run build
   ```

   Open `dist/index.html` or run `npm run dev` and look at your theme page.

## Pull requests

- One theme or one fix per pull request.
- Explain what you changed and why. For prompt changes, attach a slide made with the old prompt and one made with the new one.
- Make sure `npm run check` passes. The same check runs on every pull request.

## Code changes

The site is generated by `scripts/build.mjs` with no dependencies, styled by `site/site.css` and made interactive by `site/app.js`. Keep it that way: no frameworks, no build tooling, plain HTML that loads fast. The preview renderer in `tools/previews/` has its own `package.json` (Playwright and sharp) and stays separate from the site. Check the pages in both light and dark mode and at phone width before opening a pull request.

## Conduct

Be kind and specific. Critique the slide, not the person who made it. Everyone taking part agrees to the [code of conduct](./CODE_OF_CONDUCT.md).

<sub>﹏𓊝﹏</sub>
