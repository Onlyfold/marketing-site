> **Superseded for the home page by `docs/design/v2/`** (the v2 boards). This folder is the v1 design-system snapshot.

Onlyfold AI runs sales and customer support on WhatsApp for Indian businesses that close deals in chat. The look is calm and grown-up, taken from Mira Mace's system: deep forest green, one sage accent, DM Sans at medium weight with tight tracking, generous space, and product UI shown as real-looking screens. It is deliberately not WhatsApp green and not an AI gradient. Every competitor is one of those.

## Content fundamentals

- **Lead with the problem, then the product.** The hero names the leak ("Don't lose leads you've already paid for."), not a feature list.
- **Short sentences, plain words.** One idea per sentence. Section intros stay under 25 words; H2s under 12.
- **You and your.** Speak to the business owner: "your rep", "your leads". "Onlyfold AI" is the official name: use it in page and document titles, the logo's alt text, the footer, metadata, and the first mention in each section. After that, "Onlyfold" alone reads better in running text. Never "OnlyFold", and never "we" in headlines (fine in FAQ answers).
- **Sentence case everywhere**: headings, buttons, labels. Eyebrows are written in sentence case in content files and uppercased by CSS.
- **Concrete over abstract.** Rupees, times and names: "Booked: Goa, 4 nights, ₹48,000", "Tue, 9:02 PM". Use ₹ and Indian digit grouping (₹48,000; ₹2.9L).
- **Hinglish is a feature, shown not told.** Chat mockups mix English and Hinglish ("4 log, January end").
- **No hype words**: no "revolutionary", "seamless", "unlock", "supercharge". No exclamation marks outside chat bubbles.
- **No emoji in UI copy.** Emoji appear only inside WhatsApp chat bubbles, where real people use them.
- **Credentials are stated, not shouted**: "Meta Tech Provider" and "Official WhatsApp Business API" as `TrustBadge`s, never in headlines.
- **Every CTA is a verb**: "Book a free demo", "See what you're losing →". Book a demo opens WhatsApp click-to-chat.

## Visual foundations

### Colour
- Two grounds, set per section with `data-theme`: **night** (`ground` = `palette-ink`) for the hero, story start, closing CTA and footer; **day** (`ground` = `palette-mist`) for the story end, Meta loop, ROI (`ground-alt`) and FAQ. The page moves night to day as you scroll, like an evening lead closing the next morning.
- Text: `text` for headings, `text-body` for paragraphs, `text-muted` for captions and timestamps, all on `ground`, `ground-alt` or `surface`.
- `accent` (sage on night, deep green on day) is the only accent: eyebrows, the one highlighted phrase in the hero H1, ticks, slider fill. Use it on less than 10% of any screen.
- Status: `done-bg`/`done-ink` (qualified, closed), `hot`/`hot-soft` (hot lead, always with the word "Hot"), `accent-soft` (new, due).
- WhatsApp's own colours (`wa-*`) appear only inside the phone mockup. Meta blue (`meta-blue`) only on Meta's mark.
- One `action` (primary button) per view: white on night, forest on day.

### Type
- DM Sans 400/500/600 from Google Fonts. Headings at 500 with negative tracking (`display` -1.8px, `h2` -1.44px); never bold 700.
- Scale: `display` 60/64 (one H1), `h2` 48/56 (one per section), `beat-title` 32/38, `h3` 22/28, `body-lg` 18/26, `body` 16/24, `small` 14/20, `caption` 13/18, `eyebrow` 13/16 uppercase, `stat` 64/64.
- Below 768px: `display-mobile` 40/44, `h2-mobile` 34/40, beat titles 26/32.
- Headings use `text-wrap: balance`. Numbers use tabular figures.

### Space and layout
- Content max width `container` (1200px), 24px side padding (20px on mobile).
- Section padding `space-32` (128px) desktop, `space-24` (96px) mobile. Eyebrow → H2 `space-3`; heading block → content `space-12`.
- Layouts: centred hero; two-column story (5/11 text, 6/11 visual); two-column Meta loop; three-up cards. Everything stacks below 768px.

### Shape, depth, borders
- Radii: `radius-sm` 12 (rows, inputs, bubbles), `radius-md` 20 (small cards, FAQ), `radius-lg` 28 (hero cards, stat cards, panels), `radius-pill` (buttons, nav, chips), `radius-phone` 44.
- Cards are `surface` with a 1px inset `border` hairline and `shadow-card` on day, `shadow-dark` on night. Floating story visuals use `shadow-float`.
- No left-border accent cards, no gradients other than the soft radial sage glow behind the hero, story stage and closing panel.

### Motion
- GSAP + ScrollTrigger, Lenis smooth scroll. Default reveal: fade up 24px, 600ms, `power3.out`, 80ms stagger.
- The story section pins: one viewport per beat, beats cross-fade (inactive at 32%), the visual morphs, the ground scrubs night → day over beats 3–4 and the header follows.
- Micro: buttons scale 0.98 on press; cards lift 6px on hover; chat bubbles arrive 180ms apart after a typing indicator; stat numbers count up over 1.2s; Meta loop dashes flow continuously; logo marquee 28s loop.
- `prefers-reduced-motion`: no pin, no scrub, no loops; everything shows in its final state.

### States and accessibility
- Focus: 2px solid `focus` ring, 2px offset, on every interactive element (≥3:1 on both grounds).
- Text contrast ≥4.5:1 on its ground in both themes; `text-muted` is tuned to pass (`rgba(34,51,46,.68)` on mist, `rgba(255,255,255,.62)` on ink).
- Status never by colour alone: chips always carry the word.
- One `<h1>` per page; one `<h2>` per section; `<h3>` inside.

### Imagery
- No stock photography. The product is the picture: lead rows, chats, alerts, timelines built from components with realistic Indian names, rupee amounts and times.
- Client logos sit on white tiles in greyscale.

## Iconography

- Inline SVG line icons, 1.6–2px stroke, round caps and joins, drawn in `currentColor` and sized 14–20px. The tick (`of-outcome`, chips, trust row) and the arrow "→" are the most used.
- Brand marks: the Meta glyph (in `meta-blue`) and the WhatsApp glyph (in WhatsApp green) appear only in `TrustBadge`, the Meta loop and the Book a demo button's leading icon.
- Lead-source icons come from the **Lead sources** asset group, shown on a white 28px tile.
- The official "Meta Tech Provider" badge file has not been supplied yet; until then the `TrustBadge` uses the Meta glyph plus text.

## Logos

Use `onlyfold-logo-white.svg` on night grounds and `onlyfold-logo-forest.svg` on day grounds, 28px tall in header and footer. The sage mark alone (`onlyfold-mark-sage.svg`) is for small square spots. The old multi-colour gradient logo is retired from this site.

## Page map

Header · Hero (`#top`) · Story "Meet Rohan" (`#story`) · Industries · Meta loop (`#meta-loop`) · What it adds up to (`#roi`) · FAQ (`#faq`) · Closing CTA · Footer. See the `HomeDesktop` and `HomeMobile` pages for the whole composition.
