# Onlyfold AI design system

The look of the site is a calm forest/sage system: deep forest green, one sage accent, DM Sans at
medium weight with tight tracking, generous space, and product UI shown as real-looking screens.
It is deliberately not WhatsApp green and not an AI gradient.

This file is a pointer. The source of truth is:

- **`docs/design/v2/`**: the current home-page boards (`*.dc.html`, desktop plus `Mobile*`),
  which supersede the v1 snapshot below for the home page.
- **`docs/design-system/`** (v1 snapshot): `README.md` (content and visual rules), `tokens.json` and
  `tokens.css` (night and day themes), `components/<Name>/preview.html` plus that component's
  `README.md`, and `components/bundle.css` (the `of-*` classes the previews use).
- **Published artifact:** https://claude.ai/artifact/AN66Z9jkHmDUPHdaT76T1L
- **Implementation:** every token below is declared once in `src/styles/theme.css` (`@theme`).
  Values live there only; do not copy hex into components or docs.

## Tokens

| Token (`--color-*`)             | Role                                                          |
| ------------------------------- | ------------------------------------------------------------- |
| `ink`                           | Night ground (hero, story start, closing CTA, footer)         |
| `forest`                        | Day headings and the day primary button                       |
| `forest-panel`, `forest-sunken` | Dark cards and wells on night grounds                         |
| `forest-hover`, `mist-hover`    | Hover states of the day and night primary buttons             |
| `glass`                         | Frosted pill behind the nav and trust badges                  |
| `sage`                          | The only accent on night: eyebrows, ticks, glows              |
| `green`, `green-deep`           | The accent on day (deep green for text)                       |
| `mist`, `paper`                 | Day grounds (`mist` primary, `paper` alternate)               |
| `line`                          | 1px hairlines and borders                                     |
| `mint`, `mint-ink`              | "Done" status (qualified, closed)                             |
| `amber`, `amber-ink`            | "Hot lead" on night (amber) and on day (ink text)             |
| `story-1` to `story-4`          | Story grounds, one per beat: night steps lighter, 4 is day    |
| `forest-stage`                  | The hero lead-journey stage                                   |
| `source-web`, `source-call`     | Inline lead-source tiles (website, phone)                     |
| `wa-*`, `phone-frame`           | WhatsApp's own colours: phone mockups and WhatsApp's own mark |
| `meta-blue`                     | Meta's own mark only                                          |

| Token family | Names                                                                                                                                                                                                          |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Type scale   | `hero`, `display-sm`, `h2` (48/56), `h2-sm` (32/38), `body-lg`, `body`, `label`, `beat` (40/46), `beat-sm` (30/36)                                                                                             |
| Tracking     | `display` (-0.03em), `h2` (-1.44px), `label` (0.08em), `eyebrow` (1.04px), `eyebrow-wide` (1.4px), `caps` (1px), `caps-wide` (1.2px), `beat` (-1.2px), `stat` (-1.6px), `amount` (-0.8px), `lock-clock` (-2px) |
| Radii        | `card` 20, `card-md` 24, `card-lg` 28, `pill`; `sm`/`md`/`lg`/`xl` for small elements; story mockups: `icon`, `bubble`, `message`, `tile`, `alert`, `screen`, `phone`                                          |
| Shadows      | `stage`, `traveller`, `header-pill`, `story-card`, `story-card-day`, `story-phone`, `story-alert`, `industry-card`, `chat-panel`                                                                               |
| Easing       | `base` (CSS `ease`), `nav` (the header bar-to-pill morph)                                                                                                                                                      |

Font: DM Sans (variable, `opsz` axis) via `next/font/google`, as `--font-dm-sans`.

## Rules

1. **Tokens only.** No hex value, raw `rgb()` or off-scale radius in a component; add a token to
   `theme.css` first. Gradients are limited to the soft sage radial glows
   (`bg-gradient-hero-glow`, `bg-gradient-closing-cta`).
2. **One accent.** Sage on night, deep green on day, on less than 10% of any screen. One primary
   button per view: white on night, forest on day.
3. **`TrustBadge` for credentials.** "Meta Partner" and "Official WhatsApp Business API" are
   always a `TrustBadge` (glass pill with its mark), never plain text and never in a headline.
4. **`Chip` for status** (`accent`, `amber`, `heat`, `done`, `neutral`). An `amber` or `heat`
   chip always carries the word "Hot". Industries are card buttons, not chips.
5. **Meta blue only for Meta's mark.** `wa-*` only inside WhatsApp mockups and on WhatsApp's own mark.
6. **Brand name:** "Onlyfold AI" in titles, alt text, the footer, metadata and the first mention
   in a section; "Onlyfold" after that. Never "OnlyFold".
