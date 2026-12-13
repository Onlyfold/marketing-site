# Onlyfold AI design system

The look of the site is a calm forest/sage system: deep forest green, one sage accent, DM Sans at
medium weight with tight tracking, generous space, and product UI shown as real-looking screens.
It is deliberately not WhatsApp green and not an AI gradient.

This file is a pointer. The source of truth is:

- **`docs/design-system/`**: `README.md` (content and visual rules), `tokens.json` and
  `tokens.css` (night and day themes), `components/<Name>/preview.html` plus that component's
  `README.md`, and `components/bundle.css` (the `of-*` classes the previews use).
- **Published artifact:** https://claude.ai/artifact/AN66Z9jkHmDUPHdaT76T1L
- **Implementation:** every token below is declared once in `src/styles/theme.css` (`@theme`).
  Values live there only; do not copy hex into components or docs.

## Tokens

| Token (`--color-*`)             | Role                                                  |
| ------------------------------- | ----------------------------------------------------- |
| `ink`                           | Night ground (hero, story start, closing CTA, footer) |
| `forest`                        | Day headings and the day primary button               |
| `forest-panel`, `forest-sunken` | Dark cards and wells on night grounds                 |
| `forest-hover`, `mist-hover`    | Hover states of the day and night primary buttons     |
| `glass`                         | Frosted pill behind the nav and trust badges          |
| `sage`                          | The only accent on night: eyebrows, ticks, glows      |
| `green`, `green-deep`           | The accent on day (deep green for text), slider fill  |
| `mist`, `paper`                 | Day grounds (`mist` primary, `paper` alternate)       |
| `line`                          | 1px hairlines and borders                             |
| `mint`, `mint-ink`              | "Done" status (qualified, closed)                     |
| `hot`, `hot-soft`               | "Hot" lead status                                     |
| `wa-*`, `phone-frame`           | WhatsApp's own colours, inside the phone mockups only |
| `meta-blue`                     | Meta's own mark only                                  |

| Token family | Names                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------- |
| Type scale   | `display`, `display-sm`, `h2`, `h2-sm`, `h3`, `body-lg`, `body`, `label`, `beat`, `beat-sm` |
| Tracking     | `display` (-0.03em), `h3` (-0.01em), `label` (0.08em), `beat` (-0.025em)                    |
| Radii        | `chip` 12, `card` 20, `card-lg` 28, `pill`; `sm`/`md`/`lg`/`xl` for small elements          |
| Shadows      | `soft` and `float` (day cards), `dark` (night cards), `bubble`, `slider-thumb`              |

Font: DM Sans (variable, `opsz` axis) via `next/font/google`, as `--font-dm-sans`.

## Rules

1. **Tokens only.** No hex value, raw `rgb()` or off-scale radius in a component; add a token to
   `theme.css` first. Gradients are limited to the soft sage radial glows
   (`bg-gradient-hero`, `-story-stage`, `-closing-cta`).
2. **One accent.** Sage on night, deep green on day, on less than 10% of any screen. One primary
   button per view: white on night, forest on day.
3. **`TrustBadge` for credentials.** "Meta Tech Provider" and "Official WhatsApp Business API" are
   always a `TrustBadge` (glass pill with its mark), never plain text and never in a headline.
4. **`Chip` for status and industries** (`accent`, `hot`, `done`, `neutral`, `industry`). A `hot`
   chip always carries the word "Hot".
5. **Meta blue only for Meta's mark.** `wa-*` only inside WhatsApp mockups.
6. **Brand name:** "Onlyfold AI" in titles, alt text, the footer, metadata and the first mention
   in a section; "Onlyfold" after that. Never "OnlyFold".
