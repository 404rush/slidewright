# Changes

## December 2026: consistency pass

Every file was checked against `data/themes.json`: prompts, theme READMEs, the index, the full prompt list, the previews and the website. Fixes:

- **No two themes share a font set any more**, except a few brand homages where the same Google Font stands in for each brand's own typeface (Arial and Georgia stand-ins for consulting firms, for example). Thirteen themes moved to fonts of their own, with new previews:

| Theme | Before | After |
| --- | --- | --- |
| [10/20/30 Rule](../prompts/10-20-30-rule/) | Manrope | Geologica |
| [Basel](../prompts/basel/) | Archivo | Hanken Grotesk |
| [Benchmark](../prompts/benchmark/) | IBM Plex Sans + IBM Plex Mono | Golos Text + JetBrains Mono |
| [Braun](../prompts/braun/) | Archivo | Albert Sans |
| [Field Notes](../prompts/field-notes/) | Courier Prime | Cutive Mono |
| [Grand Rounds](../prompts/grand-rounds/) | Public Sans | Atkinson Hyperlegible |
| [Metro](../prompts/metro/) | Barlow Condensed + Barlow | Overpass + Source Sans 3 |
| [Monolith](../prompts/monolith/) | Jost + DM Mono | Jost + Martian Mono |
| [Operator](../prompts/operator/) | IBM Plex Sans + IBM Plex Mono | Familjen Grotesk + Fragment Mono |
| [Riso](../prompts/riso/) | Rubik Mono One + Instrument Sans | Rubik Mono One + Gantari |
| [Sumi](../prompts/sumi/) | Shippori Mincho + Zen Kaku Gothic New | Shippori Mincho + BIZ UDPGothic |
| [Tarot](../prompts/tarot/) | Alegreya SC + Alegreya | Spectral SC + Spectral |
| [Telemetry](../prompts/telemetry/) | IBM Plex Sans + IBM Plex Mono | Chakra Petch + Azeret Mono |

- **Riso** used Instrument Sans, one of the default fonts the contributing guide tells themes to avoid. It now uses Gantari.
- **System** listed a second font that its slides never used; it now lists only Pixelify Sans.
- **Tarot**'s prompt now names the middle colour of its velvet gradient, which is the theme's background colour.
- **Clay** and **Scrapbook** listed their fonts in a different order from their font roles; both now follow the roles.
- The note on the Pitch Book merge no longer claims a football-field page that Goldman Sachs Style doesn't have.

## December 2026: fourteen new styles (200 themes)

Fourteen styles were added to Part 2, each researched against the movement, object or tradition it names. Sources are in [RESEARCH.md](./RESEARCH.md).

| Theme | Group | Based on |
| --- | --- | --- |
| [Isotype](../prompts/isotype/) | Modernism (pre-war) | Neurath and Arntz picture statistics: more symbols, never bigger ones |
| [Paperback](../prompts/paperback/) | Modernism (pre-war) | The 1935 three-band paperback cover with genre colour coding |
| [Hard Bop](../prompts/hard-bop/) | Modernism (contemporary) | Reid Miles jazz sleeves: cropped type, tinted photos, one colour |
| [Riso](../prompts/riso/) | Rubik Mono One + Instrument Sans | Rubik Mono One + Gantari |
| [Sumi](../prompts/sumi/) | Minimalism | Sumi-e ink painting: brush strokes, an ensō, a red seal |
| [Braun](../prompts/braun/) | Minimalism | Rams-era Braun: dot grilles, sliders, colour only for function |
| [Skeuo](../prompts/skeuo/) | Glass & gloss | iOS 4 to 6: linen, stitched leather, glossy buttons |
| [System](../prompts/system/) | Cyber | The one-bit 1984 desktop: dither, striped title bars, an alert box |
| [Receipt](../prompts/receipt/) | Experimental | A thermal till receipt with typed block-character charts |
| [Zellige](../prompts/zellige/) | Maximalism | Moroccan glazed tile: eight-point stars, a dado and a frieze |
| [Ankara](../prompts/ankara/) | Maximalism | African wax-print cloth with its printed selvedge line |
| [Stained Glass](../prompts/stained-glass/) | Craft & nature | Gothic leaded glass: lancets, medallions, a rose window |
| [Wood Type](../prompts/wood-type/) | Craft & nature | Letterpress show posters printed from wood type in two inks |
| [Tarot](../prompts/tarot/) | Boho-chic | The 1909 tarot card layout, laid out as a three-card spread |
| [Madhubani](../prompts/madhubani/) | Desi | Mithila painting: double lines, hatching, fish and the sun |

## December 2026: style authenticity pass

Some themes were the same look under two names, and some named styles did not look like the real thing. Every theme was checked against the movement, format or brand it names, using the sources in [RESEARCH.md](./RESEARCH.md). The library went from 192 to 186 themes.

### Merged

| Removed | Now part of | Why |
| --- | --- | --- |
| Marquee | [Art Deco](../prompts/art-deco/) | Both were 1920s Deco on black and gold. The bulb-lit marquee is now one of Art Deco's motifs. |
| Bubblegum | [Y2K](../prompts/y2k/) | Bubblegum was described as glossy Y2K. Its strawberry pink survives as one of the candy-plastic colours. |
| Polaroid | [Scrapbook](../prompts/scrapbook/) | Scrapbook already pins polaroid frames with washi tape. |
| TED Style | [Keynote Minimal](../prompts/keynote-minimal/) | Both put one idea per slide in huge type on black. |
| Boardroom | [McKinsey Style](../prompts/mckinsey-style/) | Both were navy strategy decks with action titles. |
| Pitch Book | [Goldman Sachs Style](../prompts/goldman-sachs-style/) | Both were investment-bank discussion materials with valuation and sensitivity pages. |

Mainframe and Ticker stay separate. One is a green-screen operator console and the other is a Bloomberg-style amber terminal, which are different real interfaces.

### Rebuilt to match the real style

Each of these has a new prompt and six new previews.

| Theme | Before | Now |
| --- | --- | --- |
| [Memphis](../prompts/memphis/) | Thick borders and hard offset shadows, which is neubrutalism | Sottsass's Bacterio squiggles, grid laminate, Du Pasquier confetti, Carlton-style stacked solids |
| [Vaporwave](../prompts/vaporwave/) | A grid floor and striped sun, which is outrun | Checkerboard floor, marble column, palm, dolphin, Windows 95 windows, full-width text, VHS overlay |
| [Art Deco](../prompts/art-deco/) | Spaced Roman capitals in a gold keyline | Limelight lettering, sunbursts, stepped frames, setback-tower bars, chevrons, a bulb-lit marquee |
| [Dark Academia](../prompts/dark-academia/) | The same gold-keyline frame as Art Deco | Candlelit desk, bookplate, catalogue card, marginalia, wax seal, book-spine charts |
| [Cinema](../prompts/cinema/) | Sprocket holes and letterbox bars | Mid-century cut-paper title design with hand-cut capitals |
| [Collage](../prompts/collage/) | Torn paper strips and tape, like Scrapbook | Dada photomontage: halftone cut-outs, newsprint, mixed headline type |
| [Herbarium](../prompts/herbarium/) | A line-drawn sprig on cream, like Wildflower | A real specimen sheet: taped plant, label lower right, accession stamp, annotation slips |
| [Sorbet](../prompts/sorbet/) | Generic pale lilac cards | Danish pastel: wavy checkerboards, blob mirrors, gingham, scallops |
| [Y2K](../prompts/y2k/) | Pale pink with a pixel font | Liquid chrome bubble type, translucent candy plastic, glossy aqua buttons |
| [Manuscript](../prompts/manuscript/) | A double-rule frame and Garamond | Gold illuminated initial, ivy border, red and blue rubrics, blackletter headings |
| [Logline](../prompts/logline/) | A serif treatment page | A real screenplay page: Courier, scene headings, centred cues, brads |
| [Nouveau](../prompts/nouveau/) | A flat gold disc on olive | Mucha-style halos, mosaic arch panels, lettered bands, whiplash lines |
| [Coquette](../prompts/coquette/) | Plain blush cards | Satin bows, lace edges, a doily, pearl strands, cherries |
| [Holo](../prompts/holo/) | Pastel argyle that did not read as foil | Rainbow holographic foil with diffraction lines |

All other themes were checked and kept: their look already matched the reference.

## Earlier: the anti-slop audit

Both halves of the library went through the same anti-slop audit. Part 1 covers the 128 original themes, Part 2 the 64 new ones.

## Part 1: the original 128

Every prompt in the original library was audited with the same rules used for the 64 new themes. 

### At a glance

- **14 themes rewritten** from scratch around a stronger signature device.
- **70 themes edited** in place: specific lines removed or reworded.
- **44 themes kept as written**, apart from the shared rules paragraph below.
- **20 font changes**, mostly replacing Inter, Geist and Fraunces.
- **All 128 themes have six new previews** (0 to 5) built from the revised prompt.

### What changed in every prompt

A copy-and-layout rules paragraph now sits before the closing line. It tells the model to build titles, labels and numbers only from your material, to show a visible placeholder such as [number] when a figure is missing, and to treat bracketed examples as formats. It bans em dashes, "X, not Y" lines, lists of three used for rhythm, two-line slogans and rhetorical questions, and it limits each content slide to one signature motif beyond the theme's frame elements.

### Patterns removed in the edits

- **Default fonts.** Inter, Geist and similar defaults were swapped for a face that fits the theme. Brand homages keep their real-world type where it is not a default.
- **Rows of equal cards, chip rows and colored left-border callouts**, replaced with tables, one large element with smaller ones, a direct label or a plain heading. Brand homages keep components that the real system uses, such as Carbon's inline notifications and the bordered QBR scorecard.
- **Sample copy that leaked into decks.** Quoted example sentences and numbers became bracketed formats.
- **Boilerplate footers and covers.** Generic name, "Confidential" and page-number footers were dropped where they added nothing, and covers now use the theme's own signature device.
- **Glow and gradient titles** where they were not the point of the theme.

### Theme by theme

#### Pitch decks

| Theme | Change | Fonts |
| --- | --- | --- |
| [10/20/30 Rule](../prompts/10-20-30-rule/) | Edited (1 change) | Unchanged |
| [Airbnb Pitch Deck](../prompts/airbnb-pitch-deck/) | Edited (5 changes) | Unchanged |
| [Aurora](../prompts/aurora/) | Rewritten | Unchanged |
| [Demo Day](../prompts/demo-day/) | Edited (1 change) | Unchanged |
| [Hearth](../prompts/hearth/) | Rewritten | Fraunces + Karla → Young Serif + Karla |
| [Holo](../prompts/holo/) | Rewritten | Sora + Inter → Sora + Rethink Sans |
| [Keynote Minimal](../prompts/keynote-minimal/) | Edited (4 changes) | Inter + Source Sans 3 → Albert Sans + Source Sans 3 |
| [LinkedIn Pitch Deck](../prompts/linkedin-pitch-deck/) | Edited (1 change) | Unchanged |
| [Midnight Pitch](../prompts/midnight-pitch/) | Rewritten | Sora + Inter → Sora + Barlow + Barlow Condensed |
| [Monolith](../prompts/monolith/) | Rules paragraph only | Unchanged |
| [Runway](../prompts/runway/) | Rewritten | Unchanged |
| [Sequoia Pitch Deck](../prompts/sequoia-pitch-deck/) | Rules paragraph only | Unchanged |
| [Spark](../prompts/spark/) | Rewritten | Unchanged |
| [Term Sheet](../prompts/term-sheet/) | Rewritten | Unchanged |
| [Traction](../prompts/traction/) | Rewritten | Unchanged |
| [Uber Pitch Deck](../prompts/uber-pitch-deck/) | Rules paragraph only | Unchanged |

#### Business & strategy

| Theme | Change | Fonts |
| --- | --- | --- |
| [Atlas](../prompts/atlas/) | Rewritten | Plus Jakarta Sans + Inter → Plus Jakarta Sans + Red Hat Mono |
| [Atlassian Style](../prompts/atlassian-style/) | Edited (2 changes) | Bricolage Grotesque + Inter → Bricolage Grotesque + Schibsted Grotesk |
| [Benchmark](../prompts/benchmark/) | Edited (1 change) | Unchanged |
| Boardroom (merged into [McKinsey Style](../prompts/mckinsey-style/)) | Edited (2 changes) | Unchanged |
| [Business Model Canvas](../prompts/business-model-canvas/) | Rules paragraph only | Unchanged |
| [Chevron](../prompts/chevron/) | Edited (1 change) | Archivo + Inter → Archivo + Public Sans |
| [Harvey](../prompts/harvey/) | Edited (1 change) | Unchanged |
| [Internet Trends](../prompts/internet-trends/) | Edited (2 changes) | Unchanged |
| [Memo](../prompts/memo/) | Edited (1 change) | Unchanged |
| [Metro](../prompts/metro/) | Rules paragraph only | Unchanged |
| [Netflix Culture Deck](../prompts/netflix-culture-deck/) | Edited (3 changes) | Unchanged |
| [OKR Deck](../prompts/okr-deck/) | Rules paragraph only | Unchanged |
| [Operator](../prompts/operator/) | Rewritten | Unchanged |
| [QBR](../prompts/qbr/) | Rewritten | Inter + IBM Plex Mono → Figtree + IBM Plex Mono |
| [Six-Pager](../prompts/six-pager/) | Edited (4 changes) | Unchanged |
| [Whiteboard](../prompts/whiteboard/) | Rules paragraph only | Unchanged |

#### Consulting

| Theme | Change | Fonts |
| --- | --- | --- |
| [Accenture Style](../prompts/accenture-style/) | Edited (1 change) | Archivo + Inter → Archivo |
| [Alvarez & Marsal Style](../prompts/alvarez-marsal-style/) | Edited (2 changes) | Barlow Condensed + Inter → Barlow Condensed + Source Sans 3 |
| [Arthur D. Little Style](../prompts/arthur-d-little-style/) | Rules paragraph only | Unchanged |
| [Bain Style](../prompts/bain-style/) | Edited (1 change) | Unchanged |
| [BCG Style](../prompts/bcg-style/) | Edited (1 change) | Unchanged |
| [Booz Allen Style](../prompts/booz-allen-style/) | Edited (1 change) | Inter → Public Sans |
| [Capgemini Style](../prompts/capgemini-style/) | Rules paragraph only | Unchanged |
| [Deloitte Style](../prompts/deloitte-style/) | Edited (2 changes) | Unchanged |
| [EY Style](../prompts/ey-style/) | Edited (4 changes) | Unchanged |
| [Forrester Style](../prompts/forrester-style/) | Edited (2 changes) | Unchanged |
| [Gartner Style](../prompts/gartner-style/) | Edited (1 change) | Unchanged |
| [Kearney Style](../prompts/kearney-style/) | Edited (2 changes) | Unchanged |
| [KPMG Style](../prompts/kpmg-style/) | Edited (2 changes) | Unchanged |
| [L.E.K. Style](../prompts/lek-style/) | Edited (1 change) | Unchanged |
| [McKinsey Style](../prompts/mckinsey-style/) | Edited (3 changes) | Unchanged |
| [Oliver Wyman Style](../prompts/oliver-wyman-style/) | Edited (1 change) | Unchanged |
| [PwC Style](../prompts/pwc-style/) | Edited (1 change) | Unchanged |
| [Roland Berger Style](../prompts/roland-berger-style/) | Rules paragraph only | Unchanged |

#### Marketing & brand

| Theme | Change | Fonts |
| --- | --- | --- |
| [Billboard](../prompts/billboard/) | Edited (1 change) | Unchanged |
| [Brand Guidelines](../prompts/brand-guidelines/) | Edited (2 changes) | Unchanged |
| Bubblegum (merged into [Y2K](../prompts/y2k/)) | Rules paragraph only | Unchanged |
| [Memphis](../prompts/memphis/) | Rules paragraph only | Unchanged |
| [Outrun](../prompts/outrun/) | Edited (1 change) | Unchanged |
| Polaroid (merged into [Scrapbook](../prompts/scrapbook/)) | Rules paragraph only | Unchanged |
| [Sorbet](../prompts/sorbet/) | Edited (1 change) | Unchanged |

#### Tech & product

| Theme | Change | Fonts |
| --- | --- | --- |
| [a16z Style](../prompts/a16z-style/) | Edited (1 change) | Unchanged |
| [Arcade](../prompts/arcade/) | Edited (1 change) | Unchanged |
| [Bento](../prompts/bento/) | Edited (1 change) | Geist → Red Hat Display |
| [Circuit](../prompts/circuit/) | Rules paragraph only | Unchanged |
| [Drafting Room](../prompts/drafting-room/) | Rules paragraph only | Unchanged |
| [Fluent Style](../prompts/fluent-style/) | Rules paragraph only | Unchanged |
| [IBM Style](../prompts/ibm-style/) | Edited (1 change) | Unchanged |
| [Linear Style](../prompts/linear-style/) | Edited (4 changes) | Inter → Onest |
| [Mainframe](../prompts/mainframe/) | Edited (2 changes) | Unchanged |
| [Material Style](../prompts/material-style/) | Rules paragraph only | Unchanged |
| [Notion Style](../prompts/notion-style/) | Edited (2 changes) | Inter → Figtree |
| [Stripe Style](../prompts/stripe-style/) | Rules paragraph only | Unchanged |
| [Telemetry](../prompts/telemetry/) | Rewritten | Unchanged |
| [Wireframe](../prompts/wireframe/) | Edited (2 changes) | Inter + Roboto Mono → Atkinson Hyperlegible + Roboto Mono |

#### Creative & portfolio

| Theme | Change | Fonts |
| --- | --- | --- |
| [Art Deco](../prompts/art-deco/) | Edited (1 change) | Unchanged |
| [Atelier](../prompts/atelier/) | Edited (5 changes) | Unchanged |
| [Basel](../prompts/basel/) | Edited (1 change) | Unchanged |
| [Bauhaus](../prompts/bauhaus/) | Rules paragraph only | Unchanged |
| [Cinema](../prompts/cinema/) | Rules paragraph only | Unchanged |
| [Collage](../prompts/collage/) | Rules paragraph only | Unchanged |
| [Coquette](../prompts/coquette/) | Rules paragraph only | Unchanged |
| [Dark Academia](../prompts/dark-academia/) | Rules paragraph only | Unchanged |
| [Logline](../prompts/logline/) | Edited (5 changes) | Unchanged |
| [Lookbook](../prompts/lookbook/) | Edited (2 changes) | Unchanged |
| [Manuscript](../prompts/manuscript/) | Rules paragraph only | Unchanged |
| Marquee (merged into [Art Deco](../prompts/art-deco/)) | Rules paragraph only | Unchanged |
| [Oat](../prompts/oat/) | Edited (2 changes) | Fraunces + Jost → Bodoni Moda + Jost |
| [One Sheet](../prompts/one-sheet/) | Rules paragraph only | Unchanged |
| [Origami](../prompts/origami/) | Rules paragraph only | Unchanged |
| [Passepartout](../prompts/passepartout/) | Rules paragraph only | Unchanged |
| [Scrapbook](../prompts/scrapbook/) | Rules paragraph only | Unchanged |
| [Y2K](../prompts/y2k/) | Edited (1 change) | Unchanged |

#### Education & research

| Theme | Change | Fonts |
| --- | --- | --- |
| [Atrium](../prompts/atrium/) | Rewritten | Fraunces + Work Sans → Literata + Work Sans |
| [Chalkboard](../prompts/chalkboard/) | Rules paragraph only | Unchanged |
| [Expedition](../prompts/expedition/) | Rules paragraph only | Unchanged |
| [Field Notes](../prompts/field-notes/) | Rules paragraph only | Unchanged |
| [Grand Rounds](../prompts/grand-rounds/) | Edited (2 changes) | Unchanged |
| [Harvard Style](../prompts/harvard-style/) | Edited (4 changes) | Unchanged |
| [Herbarium](../prompts/herbarium/) | Edited (1 change) | Unchanged |
| [Lesson Plan](../prompts/lesson-plan/) | Rules paragraph only | Unchanged |
| [Level Up](../prompts/level-up/) | Edited (3 changes) | Unchanged |
| [Notebook](../prompts/notebook/) | Rules paragraph only | Unchanged |
| [Observatory](../prompts/observatory/) | Rules paragraph only | Unchanged |
| [Oxford Style](../prompts/oxford-style/) | Edited (4 changes) | Unchanged |
| [Research Paper](../prompts/research-paper/) | Edited (1 change) | Unchanged |
| [Seminar](../prompts/seminar/) | Edited (1 change) | Unchanged |
| [Stanford Style](../prompts/stanford-style/) | Edited (2 changes) | Unchanged |
| [Syllabus](../prompts/syllabus/) | Rewritten | Poppins + DM Mono → Lexend + DM Mono |
| TED Style (merged into [Keynote Minimal](../prompts/keynote-minimal/)) | Edited (5 changes) | Inter → Hanken Grotesk |
| [Thesis Defense](../prompts/thesis-defense/) | Edited (1 change) | Unchanged |
| [Trailhead](../prompts/trailhead/) | Edited (3 changes) | Fraunces + Karla + Space Mono → Zilla Slab + Karla + Space Mono |
| [Wildflower](../prompts/wildflower/) | Rules paragraph only | Unchanged |

#### Events & seasonal

| Theme | Change | Fonts |
| --- | --- | --- |
| [Christmas](../prompts/christmas/) | Edited (3 changes) | Unchanged |
| [Halloween](../prompts/halloween/) | Rules paragraph only | Unchanged |
| [Quiz Night](../prompts/quiz-night/) | Rules paragraph only | Unchanged |
| [Sales Kickoff](../prompts/sales-kickoff/) | Rules paragraph only | Unchanged |
| [Sermon](../prompts/sermon/) | Edited (1 change) | Unchanged |
| [Thanksgiving](../prompts/thanksgiving/) | Rules paragraph only | Unchanged |
| [Varsity](../prompts/varsity/) | Edited (1 change) | Unchanged |
| [Wrapped](../prompts/wrapped/) | Edited (4 changes) | Unchanged |

#### Finance

| Theme | Change | Fonts |
| --- | --- | --- |
| [Annual Report](../prompts/annual-report/) | Rules paragraph only | Unchanged |
| [BlackRock Outlook](../prompts/blackrock-outlook/) | Edited (2 changes) | Unchanged |
| [Broadsheet](../prompts/broadsheet/) | Rules paragraph only | Unchanged |
| [Economist Style](../prompts/economist-style/) | Edited (1 change) | Unchanged |
| [Goldman Sachs Style](../prompts/goldman-sachs-style/) | Edited (1 change) | Unchanged |
| [Guide to the Markets](../prompts/guide-to-the-markets/) | Edited (1 change) | Unchanged |
| [Ledger](../prompts/ledger/) | Edited (1 change) | Unchanged |
| [Letterhead](../prompts/letterhead/) | Edited (1 change) | Unchanged |
| [Morgan Stanley Style](../prompts/morgan-stanley-style/) | Rules paragraph only | Unchanged |
| Pitch Book (merged into [Goldman Sachs Style](../prompts/goldman-sachs-style/)) | Rules paragraph only | Unchanged |
| [Ticker](../prompts/ticker/) | Edited (2 changes) | Unchanged |

### Notes

- Two themes still use a colored left border on purpose: QBR, where it marks the scorecard status, and IBM Style, where it is part of Carbon's inline notification.

## Part 2: the 64 new themes

All 64 prompts (the 30 new themes and the 34 style themes) were audited against what designers call "AI slop": the generic look a model falls back on when nobody has made the taste decisions. The audit used a first round of previews for the 30 themes, plus reading the prompt text for all 64.

### What was changed in every prompt

- **A copy-and-layout rules paragraph** now sits before the closing line. It tells the model to use only your own facts and numbers, to show a visible placeholder like [number] when a figure is missing, and never to reuse example text from the prompt. It bans em dashes, "X, not Y" lines, lists of three used for rhythm, two-line slogans and rhetorical questions. It also limits each content slide to one signature motif and stops neighboring slides from repeating the same layout.
- **Example text that leaked into slides was removed.** The first previews reused sample sentences and numbers from the prompts word for word, so any deck made with them would have said the same things. Those examples are now described as formats.
- **Em dashes were removed** from the prompt text.

### Patterns that were removed

- **Rows of equal cards.** Hackathon tracks, Exhibitor personas, Diya's five days, Lantern's envelopes, the Theory of Change logic model, Poster Session's methods and others now use tables, one large element with smaller ones, or a single line of steps.
- **Colored left-border callout boxes.** Issue Tree, Red Flag, Variance and Changelog now use a sentence, a direct label or a heading instead.
- **Rows of pill-shaped chips and tags.** Thread's metric pills became one quiet line, Red Flag's chips became a text column, and Hackathon's code-style tags are gone.
- **The shared skeleton.** Most themes had the same three-part footer (name, "Confidential", page number) and a cover with a title over one row of label-and-value pairs. Each cover is now built from the theme's own signature device and your real headline. For example, the Risk Register cover is the heat map, the Cohort cover is the retention triangle and the Variance cover is the bridge.
- **Warm off-white grounds.** These dropped from 27 themes to 10, kept only where paper is the subject (Riso, Photocopy, Chhipa, Miniature, Woodblock, Stitch and a few others). Theory of Change, Liner Notes, Media Kit, Ma, Boho, Nouveau, Solarpunk, Studio, Motion, De Stijl, New Wave, Abatement and Brutalist moved to other grounds.
- **Default fonts.** Space Grotesk (Hackathon), Instrument Serif and Instrument Sans (Creative Brief), Geist Mono (Hairline) and Syne (Media Kit) were replaced.
- **Default colors.** Thread's indigo bubbles are now ink. Acid moved off the near-black-with-acid-green default onto silver. Neon Noir lost its glow. Hairline lost its single orange dot and now uses weight for emphasis.

### Themes rebuilt from scratch

Thread, Hackathon, Exhibitor, Brutalist, Theory of Change, Media Kit, Poster Session, Creative Brief, Hairline, Clay, Acid and Frost.

**Frost** is now based on real architectural frosted glass instead of glowing blobs behind glass cards. It uses sandblasted panes over your own photograph, an aluminium mullion frame that splits the slide into panes of different sizes, the green tint glass shows at its cut edge, and the frosted safety band with dots that runs across real office glazing at eye level.

### Sources for the audit

- 925 Studios, AI slop design tells: https://www.925studios.co/blog/ai-slop-design-tells
- The Fountain Institute, seven signs of vibe-coded UI: https://www.thefountaininstitute.com/blog/signs-vibe-coded-ui
- Anthropic's frontend-design skill revision, as summarized on DEV: https://dev.to/kenimo49/anthropic-rewrote-frontend-design-skill-3-ai-design-cliches-named-with-hex-codes-22m4
- Anthropic, Improving frontend design through Skills: https://claude.com/blog/improving-frontend-design-through-skills
- Superdesign, why AI design looks generic: https://www.superdesign.dev/blog/why-ai-design-looks-generic
- Robots on Payroll, avoiding the vibe-coded look: https://robotsonpayroll.substack.com/p/how-to-avoid-that-vibe-coded-look
