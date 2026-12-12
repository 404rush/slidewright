# Changelog

> Added, changed, fixed, in semver

Release notes laid out like a well-kept changelog file. The six change types are the only color in the deck, every slide carries the version, and features are shown as before-and-after diffs.

**Category:** Tech & product &nbsp;·&nbsp; **Style:** Minimal, Tech &nbsp;·&nbsp; **Mode:** Light &nbsp;·&nbsp; **Fonts:** Atkinson Hyperlegible + Atkinson Hyperlegible Mono

<table>
    <tr>
      <td align="center" width="33%"><img src="./previews/0.webp" alt="Changelog: Cover (version and diff)" width="260"><br><sub>Cover (version and diff)</sub></td>
      <td align="center" width="33%"><img src="./previews/1.webp" alt="Changelog: Summary" width="260"><br><sub>Summary</sub></td>
      <td align="center" width="33%"><img src="./previews/2.webp" alt="Changelog: Added" width="260"><br><sub>Added</sub></td>
    </tr>
    <tr>
      <td align="center" width="33%"><img src="./previews/3.webp" alt="Changelog: Fixed" width="260"><br><sub>Fixed</sub></td>
      <td align="center" width="33%"><img src="./previews/4.webp" alt="Changelog: Breaking change" width="260"><br><sub>Breaking change</sub></td>
      <td align="center" width="33%"><img src="./previews/5.webp" alt="Changelog: Unreleased" width="260"><br><sub>Unreleased</sub></td>
    </tr>
</table>

## The prompt

Copy the prompt below into **ChatGPT**, **Claude** or any AI chat, or grab the raw [`PROMPT.md`](./PROMPT.md). It asks what your presentation is about first, then applies the design to every slide.

```text
Create a presentation in the 'Changelog' theme, release notes for a product update laid out like a well-kept changelog file. Background: white #FFFFFF on every slide; code panels #F6F8FA with 1px #D8DEE4 borders and 6px radius. Text: #1F2328 headings, #424A53 body, #6E7781 metadata. Typography: 'Atkinson Hyperlegible' (Google Fonts) 700 for titles at 32 to 72px and 400 for body at 16 to 19px; 'Atkinson Hyperlegible Mono' for versions, dates, hashes and code. The signature is the change-type label, the only color in the deck: 'Added' #1A7F37, 'Changed' #0969DA, 'Fixed' #8250DF, 'Deprecated' #9A6700, 'Removed' #CF222E, 'Security' #BC4C00, each as a small label with a 1px border and 10 percent tint of its color, text in the full color, set in front of a one-line change. Every slide carries a version header: the version number in mono, the release date in ISO format and the semver bump ('minor'). Feature slides show a before-and-after diff: a code panel with a 32px gutter, removed lines on #FFEBE9 with '−' and added lines on #E6FFEC with '+', line numbers in #6E7781. Cover: the version number at 96px in mono beside the most important diff of the release, with the product name and release date small above it. Summary slide: a count per change type as a row of big numerals, each under its label. Breaking changes get their own slide headed by a 'Breaking' label in #CF222E, with numbered migration steps. Upcoming slide: 'Unreleased' items in #6E7781. Strictly avoid: marketing superlatives, screenshots without callouts, gradients, drop shadows, emoji, rocket and sparkle icons, colors outside the six change types, version numbers that break semver, dense paragraphs.

Copy and layout rules: build every title, label and number from my material. Where a figure is missing, show a visible placeholder such as [number] instead of inventing one, and treat any bracketed example in this prompt as a format, never as content. Write titles as plain statements of what the slide shows. Do not use em dashes, 'X, not Y' or 'not X but Y' lines, lists of three used for rhythm, two-line slogans or rhetorical questions. Frame elements this theme puts on every slide stay; beyond them, a content slide uses at most one signature motif, and neighbouring slides should not share the same layout.

Use this theme for my slides. Ask me what the presentation is about first, then apply the theme to every slide.
```

**[Open ChatGPT ↗](https://chatgpt.com/)** &nbsp;·&nbsp; **[Open Claude ↗](https://claude.ai/new)**

## Palette

| Role | Hex |
| --- | --- |
| Background | `#FFFFFF` |
| Surface / panel | `#F6F8FA` |
| Border | `#D8DEE4` |
| Primary accent | `#0969DA` |
| Primary (soft tint) | `#DDF4FF` |
| Text on primary | `#FFFFFF` |
| Heading text | `#1F2328` |
| Body text | `#424A53` |
| Muted text | `#6E7781` |

**Chart series:** `#1A7F37` `#0969DA` `#8250DF` `#9A6700` `#CF222E` `#BC4C00`

## Fonts

- **Atkinson Hyperlegible** (titles and body, Google Fonts)
- **Atkinson Hyperlegible Mono** (versions, hashes and code, Google Fonts)

*The preview slides use invented example content to show the design. Your own material replaces it.*

---
