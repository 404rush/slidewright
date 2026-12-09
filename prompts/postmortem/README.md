# Postmortem

> Blameless, timestamped, in UTC

A blameless incident review: what happened, when, why, what it cost and what changes. Severity is the only color, every time is in UTC, and the timeline brackets time to detect, mitigate and resolve.

**Category:** Tech & product &nbsp;·&nbsp; **Style:** Minimal, Corporate &nbsp;·&nbsp; **Mode:** Light &nbsp;·&nbsp; **Fonts:** Red Hat Display + Red Hat Mono

<table>
    <tr>
      <td align="center" width="33%"><img src="./previews/0.webp" alt="Postmortem: Cover (timeline)" width="260"><br><sub>Cover (timeline)</sub></td>
      <td align="center" width="33%"><img src="./previews/1.webp" alt="Postmortem: Summary" width="260"><br><sub>Summary</sub></td>
      <td align="center" width="33%"><img src="./previews/2.webp" alt="Postmortem: Timeline log" width="260"><br><sub>Timeline log</sub></td>
    </tr>
    <tr>
      <td align="center" width="33%"><img src="./previews/3.webp" alt="Postmortem: Causal chain" width="260"><br><sub>Causal chain</sub></td>
      <td align="center" width="33%"><img src="./previews/4.webp" alt="Postmortem: Contributing factors" width="260"><br><sub>Contributing factors</sub></td>
      <td align="center" width="33%"><img src="./previews/5.webp" alt="Postmortem: Action items" width="260"><br><sub>Action items</sub></td>
    </tr>
</table>

## The prompt

Copy the prompt below into **ChatGPT**, **Claude** or any AI chat, or grab the raw [`PROMPT.md`](./PROMPT.md). It asks what your presentation is about first, then applies the design to every slide.

```text
Create a presentation in the 'Postmortem' theme, a blameless incident review: what happened, when, why, what it cost and what changes. Background: white #FFFFFF on every slide; panels #F6F7F9; hairlines 1px #DFE3E8. Text: ink #15191E headings, #3F4750 body, #6A737C labels. Severity is the only color, one per incident: SEV1 #C62828, SEV2 #B35300, SEV3 #8A6800, SEV4 #5F6B76, used on its badge, the impact window and the mitigation marker, nowhere else; resolution green #1E7F52 marks only the resolved point. Typography: 'Red Hat Display' (Google Fonts) 700 for titles at 28 to 36px written as plain facts that blame no one, 400 to 500 for body at 14 to 17px; 'Red Hat Mono' for timestamps, durations, IDs and commands, always in UTC with the zone written. Signature motifs: (1) the incident header on every slide: severity badge ('SEV2' in white on the severity color), incident ID, date and status in Red Hat Mono 12px above a 1px rule; (2) the timeline: a horizontal 2px ink axis in UTC with labeled 12px markers for trigger, detected, acknowledged, mitigated and resolved, a 15 percent severity tint covering the impact window, and brackets beneath the axis measuring time to detect, time to mitigate and time to resolve; (3) the causal chain: five whys as linked 1px boxes from left to right, the root cause in a 2px ink box. Cover: the incident timeline drawn across the full width with the impact window shaded, the incident title above it, and severity, duration and review date beneath. Summary slide: impact takes the left half with users, requests, revenue and error budget burned as a bar; detection and resolution share the right half, each led by one number at 40px. Timeline slide: the timeline plus a log table of time, actor role (never a person's name) and event. Contributing factors: grouped as technical, process and detection, each with evidence. What went well: three plain lines. Action items: a table of action, type (prevent, detect, mitigate), owning team, priority P0 to P2 and due date, sorted by priority. Footer: page number at bottom-right in 11px. Strictly avoid: naming individuals as causes, 'human error' as a root cause, fire and explosion imagery, alarm-red backgrounds, dashboard screenshots without annotation, gradients, drop shadows, emoji, decorative icons, local time zones, bullet walls.

Copy and layout rules: build every title, label and number from my material. Where a figure is missing, show a visible placeholder such as [number] instead of inventing one, and treat any bracketed example in this prompt as a format, never as content. Write titles as plain statements of what the slide shows. Do not use em dashes, 'X, not Y' or 'not X but Y' lines, lists of three used for rhythm, two-line slogans or rhetorical questions. Frame elements this theme puts on every slide stay; beyond them, a content slide uses at most one signature motif, and neighbouring slides should not share the same layout.

Use this theme for my slides. Ask me what the presentation is about first, then apply the theme to every slide.
```

**[Open ChatGPT ↗](https://chatgpt.com/)** &nbsp;·&nbsp; **[Open Claude ↗](https://claude.ai/new)**

## Palette

| Role | Hex |
| --- | --- |
| Background | `#FFFFFF` |
| Surface / panel | `#F6F7F9` |
| Border | `#DFE3E8` |
| Primary accent | `#B35300` |
| Primary (soft tint) | `#F8E5D6` |
| Text on primary | `#FFFFFF` |
| Heading text | `#15191E` |
| Body text | `#3F4750` |
| Muted text | `#6A737C` |

**Chart series:** `#C62828` `#B35300` `#8A6800` `#5F6B76` `#1E7F52`

## Fonts

- **Red Hat Display** (titles and body, Google Fonts)
- **Red Hat Mono** (timestamps, IDs and commands, Google Fonts)

*The preview slides use invented example content to show the design. Your own material replaces it.*

---
