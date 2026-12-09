# Analysis of the 128-prompt library

*Written before the revision: it describes the original 128 prompts and their old previews as they were.*

## What's in the archive

- 128 theme folders, each holding one `PROMPT.md` and a `previews/` folder of 768×432 WebP slides (117 themes have 6 previews, 11 have 5). An `INFO.md` index groups them by use case with a tagline, style tags and fonts.
- **Categories:** Education & research 20 · Consulting 18 · Creative & portfolio 18 · Pitch decks 16 · Business & strategy 16 · Tech & product 14 · Finance 11 · Events & seasonal 8 · Marketing & brand 7.
- **Style tags** (themes carry 1 to 3): Minimal 48 · Corporate 46 · Bold 35 · Playful 28 · Elegant 24 · Dark 22 · Calm 20 · Warm 18 · Tech 17 · Retro 9.
- **Fonts:** 83 distinct Google Fonts. 82 themes use a pair, 37 use one family and 9 use three. Inter (14), Arimo (8), Barlow Condensed (8), Karla (7) and Archivo (7) are the most used.
- **Length:** 168 to 502 words, median 360.

## The prompts come in two tiers

| Tier | Count | Length | What it carries |
| --- | --- | --- | --- |
| **Metaphor themes** (Ticker, Metro, Herbarium, Field Notes, Chevron…) | 57 | ~170 to 200 words | One visual metaphor, its palette, its fonts, 2 to 4 signature motifs and an avoid list. The model invents the slide types. |
| **Format themes** (Grand Rounds, OKR Deck, Wrapped, Bento, Sermon, every "Style" homage…) | 71 | ~400 to 500 words | All of the above, plus a fixed slide order with a recipe for each slide type, a named signature slide, footer and header chrome, and content rules (word caps, title grammar, data conventions). |

43 of the format themes are "unofficial homages" to a real firm, product or document (McKinsey, Stripe, Airbnb's seed deck, the Economist and so on). Each one ends its avoid list with "the X logo… and claiming affiliation with X".

## Anatomy of a prompt

Every prompt follows the same order:

1. **Opener:** `Create a presentation in the 'Name' theme, <one-line concept or metaphor>.` It names the deck's job or metaphor, never a mood.
2. **Surfaces:** the background hex "on every slide", then panel and hairline hexes.
3. **Text colors:** three tiers, usually heading ink, body and muted labels, each pinned to a hex.
4. **Color rule:** accent discipline stated as a law. Either one accent with a single job ("amber only for gates and alerts"), or *semantic* color where a color means exactly one thing (Grand Rounds: red means abnormal; OKR Deck: color means a score; Economist: red marks only the story's bar).
5. **Typography:** named Google Fonts, each with a role, weights, pixel sizes, tracking and leading. Title grammar is often fixed too: sentence case, or an action title that states the finding rather than the topic.
6. **Signature motifs:** 1 to 3 concrete things you could build in CSS or SVG, specified in px and hex (the ECG strip, the grade ruler, the toran of station dots, the duotone pair, the ticker strip). This is what makes a theme recognizable.
7. **Slide recipes** (format tier only): cover, then each slide type in order, with one named "signature slide" (Airbnb's nested market circles, Sermon's season band, Wrapped's giant number).
8. **Chrome:** footer and header rules. 69 of the prompts specify a footer.
9. **Strictly avoid:** a closing list mixing generic bans with theme-specific clichés. The generic bans are drop shadows (73), gradients (68), stock photos (34), rounded cards (25), centered body text (25), emoji (22), a second accent (12) and 3D charts (10). Theme-specific bans read like "stethoscope clipart" or "trophies and confetti".
10. **Fixed close:** `Use this theme for my slides. Ask me what the presentation is about first, then apply the theme to every slide.`

## The design principles behind them

- **Fewer colors, each with a job.** Most themes allow one accent, and many define exactly where it may appear.
- **Draw it, don't decorate it.** Motifs are built from geometry the model can render (rules, dots, clip-path shapes, SVG polylines), never clip art or photos.
- **The content format shapes the layout.** The strongest prompts encode how a profession actually communicates: case-report order, five-quarter bars, OKR grading, the Amazon memo.
- **Ban the obvious cliché.** Each avoid list names the specific kitsch that the topic attracts.
- **Numbers are typographic.** Tabular figures, units, sources and direct labels instead of legends come up again and again.

## Gaps the new set fills

| Gap in the library | New themes |
| --- | --- |
| Marketing & brand had only 7 themes, all aesthetic. None covered how marketers actually report (briefs, funnels, cohorts, lifecycle messaging, media kits). | Creative Brief, Cohort, Thread, Media Kit, Nutrition Label |
| Events & seasonal was Western-only (Christmas, Thanksgiving, Halloween) and had no work events beyond SKO. | Diya (Diwali), Lantern (Lunar New Year), Crescent (Eid), Hackathon, Exhibitor (trade expo) |
| Finance had outlooks and banking books but no investor-relations, fund or FP&A formats. | Earnings Call, Factsheet, Variance |
| Consulting had 18 firm homages but no themes built on a framework itself. | Issue Tree, Red Flag (diligence), Profit Pool |
| Pitch decks were all software or consumer. | Teardown (hardware), Abatement (climate), Theory of Change (nonprofit) |
| Tech & product had no operational documents. | Postmortem, Changelog, Datasheet |
| Business lacked the founder update and risk governance. | Investor Update, Risk Register |
| Retro was the rarest style (9 themes), and print-craft looks were missing. | Riso, Liner Notes, Brutalist |
| Education had no science-concept, poster or debate format. | Periodic, Poster Session, Motion |

## How the new prompts were checked

- **No overlap:** no name or font pairing repeats any of the 128.
- **Fonts:** all 53 families were confirmed to exist on Google Fonts through the Fontsource registry, and 48 of them are new to the library.
- **Contrast:** every declared text/background pair was run through the WCAG 2.1 contrast formula. Body and label text meets 4.5:1. The few pairs between 3:1 and 4.5:1 are used only for large type or graphics, such as a status circle or a seal character.
- **Structure:** every prompt has the opener, hex-pinned surfaces, named Google Fonts, signature motifs, an avoid list, a copy-and-layout rules paragraph and the library's fixed closing line.
- **No new homages:** none of the 30 impersonates a real firm. Where a real brand sits nearby (messaging apps, social platforms, record labels), the avoid list bans its logo and signature colors.
- **Anti-slop revision:** after a first round of previews, every prompt was audited for the generic "AI slop" look and revised. CHANGES.md lists what changed and why.
