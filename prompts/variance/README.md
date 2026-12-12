# Variance

> Against plan, explained, colorblind-safe

An FP&A month-end review where every number is shown against plan and every material gap is explained. Favorable is blue and unfavorable is orange, each tagged F or U, so the deck reads the same for colorblind readers.

**Category:** Finance &nbsp;·&nbsp; **Style:** Corporate, Minimal &nbsp;·&nbsp; **Mode:** Light &nbsp;·&nbsp; **Fonts:** Golos Text + Ubuntu Mono

<table>
    <tr>
      <td align="center" width="33%"><img src="./previews/0.webp" alt="Variance: Cover (bridge)" width="260"><br><sub>Cover (bridge)</sub></td>
      <td align="center" width="33%"><img src="./previews/1.webp" alt="Variance: P&L summary" width="260"><br><sub>P&L summary</sub></td>
      <td align="center" width="33%"><img src="./previews/2.webp" alt="Variance: Bridge with explanations" width="260"><br><sub>Bridge with explanations</sub></td>
    </tr>
    <tr>
      <td align="center" width="33%"><img src="./previews/3.webp" alt="Variance: Opex by department" width="260"><br><sub>Opex by department</sub></td>
      <td align="center" width="33%"><img src="./previews/4.webp" alt="Variance: Forecast" width="260"><br><sub>Forecast</sub></td>
      <td align="center" width="33%"><img src="./previews/5.webp" alt="Variance: Working capital" width="260"><br><sub>Working capital</sub></td>
    </tr>
</table>

## The prompt

Copy the prompt below into **ChatGPT**, **Claude** or any AI chat, or grab the raw [`PROMPT.md`](./PROMPT.md). It asks what your presentation is about first, then applies the design to every slide.

```text
Create a presentation in the 'Variance' theme, an FP&A month-end and budget-versus-actual review where every number is shown against plan and every material gap is explained. Background: white #FFFFFF on every slide; panels #F5F6F8; hairlines 1px #DFE2E7. Text: #1A1D23 headings, #454B55 body, #6F7580 labels. Variance color is colorblind-safe and means one thing: favorable blue #1F63C6 and unfavorable orange #C2410C, each also tagged 'F' or 'U'; actuals are ink #1A1D23, budget #B8BEC8, forecast a 1.5px dashed ink line. Typography: 'Golos Text' (Google Fonts) 600 for titles at 26 to 32px stating the variance, its size and its main driver, 400 to 500 for body at 13 to 16px; 'Ubuntu Mono' for every figure in tables, right-aligned. Signature motifs: (1) the variance table: line item, actual, budget, variance in value and percent with F or U, prior year, a 60px inline bar centered on zero extending left in orange or right in blue, and a short 'Driver' column; subtotal rows sit above a 1px ink rule and the total row is bold above a double rule; (2) the bridge: budget to actual as a waterfall, drivers as floating bars in blue or orange, budget in gray and actual in ink as full columns; (3) direct explanations: every variance over the materiality threshold is explained in a short note placed next to its bar on the bridge, naming its type: volume, price, mix, timing or one-off. Cover: the budget-to-actual bridge for the headline line item, large, with the entity, period and headline variance as the title. Then: a P&L variance summary table; the bridge; opex by department; a forecast slide with actuals solid, forecast dashed and budget gray, ending in full-year outlook versus budget; and cash and working capital with DSO, DPO and inventory days against targets. Footer: 'Management accounts, unaudited' and the page number at bottom-left in 10px. Strictly avoid: red-green variance colors, sign conventions that switch between slides, pie charts, 3D charts, gradients, drop shadows, unexplained variances over threshold, decimals beyond what matters, centered numbers.

Copy and layout rules: build every title, label and number from my material. Where a figure is missing, show a visible placeholder such as [number] instead of inventing one, and treat any bracketed example in this prompt as a format, never as content. Write titles as plain statements of what the slide shows. Do not use em dashes, 'X, not Y' or 'not X but Y' lines, lists of three used for rhythm, two-line slogans or rhetorical questions. Frame elements this theme puts on every slide stay; beyond them, a content slide uses at most one signature motif, and neighbouring slides should not share the same layout.

Use this theme for my slides. Ask me what the presentation is about first, then apply the theme to every slide.
```

**[Open ChatGPT ↗](https://chatgpt.com/)** &nbsp;·&nbsp; **[Open Claude ↗](https://claude.ai/new)**

## Palette

| Role | Hex |
| --- | --- |
| Background | `#FFFFFF` |
| Surface / panel | `#F5F6F8` |
| Border | `#DFE2E7` |
| Primary accent | `#1F63C6` |
| Primary (soft tint) | `#DCE8F8` |
| Text on primary | `#FFFFFF` |
| Heading text | `#1A1D23` |
| Body text | `#454B55` |
| Muted text | `#6F7580` |

**Chart series:** `#1F63C6` `#C2410C` `#1A1D23` `#B8BEC8`

## Fonts

- **Golos Text** (titles and body, Google Fonts)
- **Ubuntu Mono** (figures in tables, Google Fonts)

*The preview slides use invented example content to show the design. Your own material replaces it.*

---
