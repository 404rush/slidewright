# IBM Style

> The Carbon design system, set as slides

An homage to the public Carbon design system: IBM Plex Sans at regular weight for sentence headlines, the 16-column grid, square tiles, pill tags, a progress indicator, data tables and inline notifications, with Blue 60 as the only accent.

**Category:** Tech & product &nbsp;·&nbsp; **Style:** Corporate, Tech &nbsp;·&nbsp; **Mode:** Light &nbsp;·&nbsp; **Fonts:** IBM Plex Sans + IBM Plex Mono

<table>
    <tr>
      <td align="center" width="33%"><img src="./previews/0.webp" alt="IBM Style: Cover on the 16-column grid" width="260"><br><sub>Cover on the 16-column grid</sub></td>
      <td align="center" width="33%"><img src="./previews/1.webp" alt="IBM Style: Tiles and tags" width="260"><br><sub>Tiles and tags</sub></td>
      <td align="center" width="33%"><img src="./previews/2.webp" alt="IBM Style: Progress indicator" width="260"><br><sub>Progress indicator</sub></td>
    </tr>
    <tr>
      <td align="center" width="33%"><img src="./previews/3.webp" alt="IBM Style: Data table" width="260"><br><sub>Data table</sub></td>
      <td align="center" width="33%"><img src="./previews/4.webp" alt="IBM Style: Bar chart with notification" width="260"><br><sub>Bar chart with notification</sub></td>
      <td align="center" width="33%"><img src="./previews/5.webp" alt="IBM Style: Gray 100 closing" width="260"><br><sub>Gray 100 closing</sub></td>
    </tr>
</table>

## The prompt

Copy the prompt below into **ChatGPT**, **Claude** or any AI chat, or grab the raw [`PROMPT.md`](./PROMPT.md). It asks what your presentation is about first, then applies the design to every slide.

```text
Create a presentation in the 'IBM Style' theme, an unofficial homage to the public IBM Carbon design system. Background: white (#ffffff) on content slides; one closing or section slide may switch to the Gray 100 theme (#161616 background, #262626 tiles, #393939 dividers, white and #c6c6c6 text). Typography: 'IBM Plex Sans' (Google Fonts) for everything, weight 400 for headlines (54px on the cover, 28 to 32px on content slides), 400 to 600 for body at 13 to 18px; 'IBM Plex Mono' only for IDs, code and token names, never for labels or headings. Text colors: #161616 primary, #393939 body, #525252 secondary, #6f6f6f helper. Layout: the IBM 2x grid, 16 columns with a 32px margin; every block starts on a column line, text is left-aligned, and every corner is square except tags. On the cover, draw the 16 column lines in #e0e0e0 behind the content and put a small solid Blue 60 (#0f62fe) block top-left; below the title, one line naming the client, the author and the date under a 1px #161616 rule. Headlines are full-sentence takeaways. Blue 60 #0f62fe is the only interactive/accent color, with Blue 10 #edf5ff for info fills. Components to reuse: tiles (#f4f4f4 fill, no border, no shadow); a Carbon progress indicator for any real sequence (2px top bar, blue check for complete, blue ring for current, gray ring for upcoming); Carbon data tables (gray title bar with title and description, #e0e0e0 header row with 600 weight, 1px #e0e0e0 row rules, 44 to 48px rows, numbers right-aligned); pill tags for status (green #defbe6/#0e6027, blue #d0e2ff/#0043ce, red #fff1f1/#a2191f, gray #e0e0e0/#161616); inline notifications for risks (3px left border and round icon: error #da1e28 on #fff1f1, warning #f1c21b on #fcf4d6, info #0f62fe on #edf5ff, success #24a148 on #defbe6). Charts follow the Carbon categorical order: Purple 70 #6929c4, Cyan 50 #1192e8, Teal 70 #005d5d, Magenta 70 #9f1853; square legend swatches above the plot, #e0e0e0 horizontal gridlines, 12px #525252 axis labels, value labels on bars, a source line in 11px #6f6f6f. Footer: a 1px #e0e0e0 rule, the deck name bottom-left and the page number bottom-right in 11px #6f6f6f. Strictly avoid: the IBM logo or eight-bar mark, claiming affiliation with IBM, rounded cards, drop shadows, gradients, stock photos, emoji, icons in every block, centered body text, more than four chart series, bold headlines at 700, monospace headings, and decoration that is not a Carbon component.

Copy and layout rules: build every title, label and number from my material. Where a figure is missing, show a visible placeholder such as [number] instead of inventing one, and treat any bracketed example in this prompt as a format, never as content. Write titles as plain statements of what the slide shows. Do not use em dashes, 'X, not Y' or 'not X but Y' lines, lists of three used for rhythm, two-line slogans or rhetorical questions. Frame elements this theme puts on every slide stay; beyond them, a content slide uses at most one signature motif, and neighbouring slides should not share the same layout.

Use this theme for my slides. Ask me what the presentation is about first, then apply the theme to every slide.
```

**[Open ChatGPT ↗](https://chatgpt.com/)** &nbsp;·&nbsp; **[Open Claude ↗](https://claude.ai/new)**

## Palette

| Role | Hex |
| --- | --- |
| Background | `#FFFFFF` |
| Surface / panel | `#F4F4F4` |
| Border | `#E0E0E0` |
| Primary accent | `#0F62FE` |
| Primary (soft tint) | `#EDF5FF` |
| Text on primary | `#FFFFFF` |
| Heading text | `#161616` |
| Body text | `#393939` |
| Muted text | `#6F6F6F` |

**Chart series:** `#6929C4` `#1192E8` `#005D5D` `#9F1853`

## Fonts

- **IBM Plex Sans** (everything, Google Fonts)
- **IBM Plex Mono** (IDs, code and tokens only, Google Fonts)

*The preview slides use invented example content to show the design. Your own material replaces it.*

---
