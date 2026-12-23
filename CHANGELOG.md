# Changelog

The detailed, theme-by-theme history is in [docs/CHANGES.md](./docs/CHANGES.md).

## 2.2.0 · December 2026

- Website: a light and dark mode toggle in the header. The site opens in light mode, and the browser remembers the visitor's choice.
- Tested the prompts in ChatGPT, Claude and Gemini.
- Fixed old website links in `package.json`, the issue template and the build script.
- Added the preview renderer: `tools/previews/` holds the HTML deck behind each theme's previews and a script that renders them. Contributors can now fix previews or make them for a new theme. `npm run check` makes sure that every theme has a deck.

## 2.1.0 · December 2026

- Added 14 style themes, taking the library to 200: Isotype, Paperback, Hard Bop, Sumi, Braun, Skeuo, System, Receipt, Zellige, Ankara, Stained Glass, Wood Type, Tarot and Madhubani.
- README: demo, gallery, worked example and FAQ. Added a code of conduct, a security policy and this changelog.
- Consistency pass: thirteen themes moved to fonts no other theme uses, and the index, READMEs and full prompt list were checked against the theme data.

## 2.0.0 · December 2026

- Merged six look-alike themes into the theme they duplicated (Marquee, Bubblegum, Polaroid, TED Style, Boardroom and Pitch Book), taking the library from 192 to 186.
- Rebuilt 14 themes so they match the real style they are named after, among them Memphis, Vaporwave, Art Deco, Dark Academia, Cinema and Herbarium.
- Website: search and filters now hide the themes that don't match.

## 1.0.0 · December 2026

- First public release: 192 themes, each with six previews, a README and a raw prompt.
- Every prompt revised in the anti-slop audit, with the shared copy and layout rules.
- Static website with search, filters, theme pages and copy buttons, ready for Vercel.
