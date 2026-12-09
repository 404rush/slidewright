# Telemetry

> Your deck as a dashboard

A deck read like a race engineer's telemetry screen: stacked traces sharing one time axis, dashed sector markers, a green-and-red delta strip, mono figures everywhere and one signal yellow for the lap that matters.

**Category:** Tech & product &nbsp;·&nbsp; **Style:** Tech, Dark &nbsp;·&nbsp; **Mode:** Dark &nbsp;·&nbsp; **Fonts:** Chakra Petch + Azeret Mono

<table>
    <tr>
      <td align="center" width="33%"><img src="./previews/0.webp" alt="Telemetry: Cover with one long trace" width="260"><br><sub>Cover with one long trace</sub></td>
      <td align="center" width="33%"><img src="./previews/1.webp" alt="Telemetry: Timing row summary" width="260"><br><sub>Timing row summary</sub></td>
      <td align="center" width="33%"><img src="./previews/2.webp" alt="Telemetry: Trace stack with sectors" width="260"><br><sub>Trace stack with sectors</sub></td>
    </tr>
    <tr>
      <td align="center" width="33%"><img src="./previews/3.webp" alt="Telemetry: Delta strip" width="260"><br><sub>Delta strip</sub></td>
      <td align="center" width="33%"><img src="./previews/4.webp" alt="Telemetry: Annotated single trace" width="260"><br><sub>Annotated single trace</sub></td>
      <td align="center" width="33%"><img src="./previews/5.webp" alt="Telemetry: Summary timing row" width="260"><br><sub>Summary timing row</sub></td>
    </tr>
</table>

## The prompt

Copy the prompt below into **ChatGPT**, **Claude** or any AI chat, or grab the raw [`PROMPT.md`](./PROMPT.md). It asks what your presentation is about first, then applies the design to every slide.

```text
Create a presentation in the 'Telemetry' theme, a deck read like a race engineer's telemetry screen: stacked traces sharing one time axis, sector markers, a delta line and one yellow for the lap that matters. Background: #0D1117 on every slide, flat. Text: #E6EDF3 headings and figures, #A3ADB8 body, #7D8792 labels. Traces: reference series in #C9D1D9 at 1.5px, the current series in signal yellow #F5C400 at 2px; the delta line in #E6EDF3 with the area above zero filled #3FB950 at 30 percent and below zero #F85149 at 30 percent; gridlines 1px #21262D. Typography: 'Chakra Petch' (Google Fonts) 600 for headlines at 32 to 56px; 'Azeret Mono' (Google Fonts) for every number, label and axis, labels 11px uppercase with 0.12em tracking. Signature motifs: (1) the trace stack: two to four horizontal charts stacked tightly with one shared time axis at the bottom, each labeled at the left in mono (speed, throttle and so on, or my own metrics), so a change in one can be read straight down through the others; (2) sector markers: thin vertical dashed lines through the whole stack at the phase boundaries, numbered S1, S2, S3 at the top; (3) the delta line: a thin strip under the stack showing gain or loss against the reference, green above zero and red below, the only place those two colors appear; (4) the timing row: at the top of the cover and summary slides, one row of mono figures (best, current, delta) separated by 1px vertical rules. Cover: the title, a one-line purpose, and a single long yellow trace crossing the slide over a faint reference trace. Content slides: a headline that states what changed and where, then the trace stack or one chart with annotations pinned to the exact moment. Strictly avoid: rounded panels and cards, glowing status dots, neon teal and violet, gauge dials, gradients, light backgrounds, serif type, decorative illustrations, more than one yellow series per slide.

Copy and layout rules: build every title, label and number from my material. Where a figure is missing, show a visible placeholder such as [number] instead of inventing one, and treat any bracketed example in this prompt as a format, never as content. Write titles as plain statements of what the slide shows. Do not use em dashes, 'X, not Y' or 'not X but Y' lines, lists of three used for rhythm, two-line slogans or rhetorical questions. Frame elements this theme puts on every slide stay; beyond them, a content slide uses at most one signature motif, and neighbouring slides should not share the same layout.

Use this theme for my slides. Ask me what the presentation is about first, then apply the theme to every slide.
```

**[Open ChatGPT ↗](https://chatgpt.com/)** &nbsp;·&nbsp; **[Open Claude ↗](https://claude.ai/new)**

## Palette

| Role | Hex |
| --- | --- |
| Background | `#0D1117` |
| Surface / panel | `#161B22` |
| Border | `#21262D` |
| Primary accent | `#F5C400` |
| Primary (soft tint) | `#2A2410` |
| Text on primary | `#0D1117` |
| Heading text | `#E6EDF3` |
| Body text | `#A3ADB8` |
| Muted text | `#7D8792` |

**Chart series:** `#F5C400` `#C9D1D9` `#3FB950` `#F85149`

## Fonts

- **Chakra Petch** (headlines, Google Fonts)
- **Azeret Mono** (numbers, labels and axes, Google Fonts)

*The preview slides use invented example content to show the design. Your own material replaces it.*

---
