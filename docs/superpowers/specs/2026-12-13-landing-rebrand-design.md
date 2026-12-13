# Onlyfold home page rebrand — design

Date: 2026-12-13 · Deadline: 2026-12-19 (before travel)

## Intent

Rebuild `/` on onlyfold.com so it stops reading like every other WhatsApp tool (green bubbles,
AI gradients, feature lists) and starts with the customer's problem: **leads they already paid
for are leaking**. The look, type, spacing and scroll storytelling come from Mira Mace
(miramace.com, miramace.com/partners/primary-care). The same theme later carries to reels,
banners and the logo, so the tokens set here are the brand's, not just the site's.

Source: 2026-12-12 meeting notes ("Form builder feature walkthrough and landing page strategy"),
the two Mira pages, and the current site.

## Goals

- 5 sections at most, plus header and footer. Today there are 8.
- Problem first, product second. Hero stays "Don't lose leads you've already paid for."
- One continuous, scroll-driven story in place of the 6-card how-it-works grid.
- A rewritten Meta Conversions API section: Onlyfold tells Meta **which leads bought**, so ads
  find more people like them. It no longer repeats lead capture.
- Credibility in plain sight: **Meta Tech Provider** and **Official WhatsApp Business API**
  labels where trust is decided.
- Copy kept, tightened: shorter sentences, fewer words per block.

## Non-goals

- New logo, reels or banners (same theme later, separate work).
- New routes, pricing page, blog, forms or backend. Every CTA stays a link.
- Legal pages get the new header/footer/tokens for free, but no layout redesign.

## Anti-goals (a failure even if it ships)

- WhatsApp-green or neon-gradient look. Mira's green is deep forest + sage, not `#25D366`.
- A wall of text, or more sections than today.
- Motion that blocks reading: everything is readable with reduced motion and on mobile.
- Lost SEO: one `<h1>`, JSON-LD (FAQ, Organization, SoftwareApplication) still matches the copy,
  `/` still prerenders static.

## Approaches considered

1. **Rebuild in place in this repo (chosen).** Swap tokens and font, rewrite section folders,
   delete retired ones. Reuses GSAP + ScrollTrigger + Lenis, SEO, config, legal pages. Only
   sensible path for a 6-day deadline.
2. New page alongside the old one (e.g. `/new`) and swap later. Doubles maintenance, splits SEO,
   gains nothing since nothing ships until it's done anyway.
3. Rebuild in a site builder (Framer/Webflow). Fast to mock, but throws away the SEO and
   animation stack and the repo conventions.

## Visual system (from Mira)

### Type

DM Sans (via `next/font/google`, replaces Inter), weights 400/500/600.

| Role    | Size / line-height | Weight | Tracking | Notes                                   |
| ------- | ------------------ | ------ | -------- | --------------------------------------- |
| H1      | 60 / 64            | 500    | -0.03em  | 40/44 on mobile                         |
| H2      | 48 / 56            | 500    | -0.03em  | 34/40 on mobile                         |
| H3      | 22 / 28            | 500    | -0.01em  |                                         |
| Body L  | 18 / 26            | 400    | 0        | section intros                          |
| Body    | 16 / 24            | 400    | 0        |                                         |
| Eyebrow | 13 / 16            | 600    | 0.08em   | uppercase, sage on dark, green on light |
| Button  | 14 / 24            | 600    | 0        | pill                                    |

### Colour (replaces the navy/purple/orange palette in `theme.css`)

| Token          | Value                 | Use                                    |
| -------------- | --------------------- | -------------------------------------- |
| `ink`          | `#151E1C`             | dark sections, footer                  |
| `forest`       | `#22332E`             | text on light, primary button on light |
| `forest-panel` | `#243530`             | cards on dark                          |
| `glass`        | `rgb(41 58 50 / 0.8)` | floating nav pill on dark              |
| `sage`         | `#8FD3B4`             | accent: eyebrows, highlights, ticks    |
| `green`        | `#2E8B6A`             | accent on light, status dots           |
| `green-deep`   | `#2E6B57`             | eyebrow on light                       |
| `mist`         | `#F1F3F2`             | light section bg (end of story, ROI)   |
| `paper`        | `#F5F5F5`             | card wells                             |
| `line`         | `#E5E5E5`             | hairlines                              |
| `mint`         | `#DCFCE7`             | "done" chips                           |
| text on dark   | white at 100/85/60 %  | heading / body / muted                 |
| text on light  | forest at 100/75/45 % | heading / body / muted                 |

Radii 12 (chips, inner cards), 20–28 (cards, phone), pill (buttons, nav). Shadows: Mira's soft
forest-tinted pair (`0 2px 6px rgb(20 36 31/.06), 0 28px 64px -8px rgb(20 36 31/.14)`).
WhatsApp mockup tokens stay as they are (the phone shows real WhatsApp).

`DESIGN_SYSTEM.md` (navy/electric-blue guideline from Nov) is superseded; it gets replaced with
this system so the next contributor doesn't follow the old one.

### Motion

- GSAP + ScrollTrigger only, through `@/lib/animations/gsap`. Lenis stays.
- Patterns: fade-up reveals; a pinned story (text beats change, sticky visual morphs); background
  colour scrubbed from `ink` to `mist` across the story (night → morning, as Mira does); number
  count-ups in the ROI cards; a looping dash animation on the Meta loop.
- `gsap.matchMedia(MOTION_OK)`: reduced motion shows final states, no pinning.
- Below `lg`, the story un-pins and stacks (beat text, then its visual).

## Page, section by section

### Header (floating pill)

Mira-style: logo left, centred glass pill with 3 anchors — **How it works** (`#story`),
**Meta Ads** (`#meta-loop`), **FAQ** (`#faq`) — and a white pill **Book a demo** right. Turns
light-on-light after the story's background flip (header reads section theme via a
`data-theme` attribute). Industry/Features dropdowns and "Start Free Trial" are dropped (their
anchors were placeholders). Mobile: logo + Book a demo + menu button with the same 3 links.

### 1. Hero (`ink`, subtle radial glow)

- Label row: `Meta Tech Provider` · `Official WhatsApp Business API` (small glass chips with a
  Meta / WhatsApp mark).
- H1: **Don't lose leads you've already paid for.** ("Don't lose leads" in sage.)
- Sub: AI that replies, qualifies and follows up on WhatsApp — so your team only talks to buyers.
- CTAs: **Book a free demo** (white pill) · **See what you're losing →** (text link to `#roi`).
- Three product cards below (Mira's three photo cards, but UI instead of photos — we have no
  photography): "Every lead in one place" (source logos flowing into one list), "Qualified on
  WhatsApp" (chat snippet), "Never miss a follow-up" (reminder card). Each lifts on hover.
- Trusted-by: "Trusted by teams who sell on WhatsApp" + the 5 client logos as a monochrome white
  marquee.

The hero video modal and poster are removed: the video id is a placeholder. When a real video
exists, it comes back as a "Watch the 2-min demo" link.

### 2. The story — "Meet Rohan" (`#story`, pinned)

Mira's "Meet Ella" pattern, told from the business's side. Intro: eyebrow **HOW IT WORKS**, H2
**One lead. Followed all the way to closed.** Then four beats, each with a timestamp, title,
one or two lines, and a sage tick-line outcome. The 6 steps from the notes are grouped into 4.

| #   | Time         | Beat (H3)                          | Body                                                                                      | Outcome chip                              | Sticky visual                                      |
| --- | ------------ | ---------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------- | -------------------------------------------------- |
| 1   | Tue, 9:02 PM | Rohan clicks your Instagram ad.    | Leads from Meta, Google, your site, JustDial and missed calls land in one list.           | Replied on WhatsApp in 3 seconds.         | Source icons converge into a CRM row "Rohan · New" |
| 2   | Tue, 9:04 PM | Onlyfold asks what your rep would. | Budget, dates, group size — in English, Hindi or Hinglish. It learns your offer and FAQs. | Qualified before anyone picks up a phone. | Phone: WhatsApp chat, AI qualifies; lead tag "Hot" |
| 3   | Tue, 9:06 PM | Your rep gets the hot lead.        | A summary lands on their WhatsApp with what Rohan wants and when to call.                 | No serious buyer waits till morning.      | Alert card to the rep with summary                 |
| 4   | Wed → Fri    | Followed up until he says yes.     | Reminders go out on WhatsApp; your rep gets a call date and a nudge. Nothing slips.       | Booked: Goa, 4 nights, ₹48,000.           | Timeline of follow-ups → "Closed" mint chip        |

Background scrubs `ink → mist` across beats 3–4 (night to morning). Persona is a travel lead
(Tour & Travel is the first listed industry); industries appear after the story as a single chip
row: "Built for teams that close on WhatsApp" + the 8 industries (no emoji).

Existing `how-it-works/visuals/*` are reused where they fit, restyled to the new tokens.
Testimonial quotes currently in `how-it-works.content.ts` are not shown (unattributed; see
open item).

### 3. Meta loop (`#meta-loop`, `mist` / white)

- Eyebrow **META CONVERSIONS API** · label `Meta Tech Provider`.
- H2: **Tell Meta who actually bought.**
- Body: Meta optimises for whatever you report. Report form fills and it finds more form fillers.
  Onlyfold reports who qualified, booked and paid — so Meta finds more buyers.
- Visual: a two-node loop (Meta ⇄ Onlyfold). Outbound "Leads" travels right; inbound
  "Qualified · Booked · Paid" events travel back, animated as dashes along the arc.
- Three short points: **Live the same day** (connect Pixel and Ad Account in onboarding, no
  code) · **Real buying signals** (qualified, booked and closed events, in real time) · **Lower
  cost per qualified lead** (ad spend moves to people like your buyers).

### 4. What it adds up to (`#roi`, `paper`)

- Eyebrow **WHAT IT ADDS UP TO** · H2 **See what you're leaving on the table.**
- Three Mira-style stat cards: **Leads recovered / month** and **Revenue recovered / year** (₹,
  big count-up number), both driven by the sliders, plus a fixed **Replies in 3 seconds, 24/7**
  card (from today's "10x / 24/7" stats). Each card has a one-line caption. _(Builder's call:
  the existing maths treats a recovered lead as a won deal, so a "deals won back" card would
  only repeat leads × 12; no close-rate assumption is invented.)_
- Sliders below in a quiet card ("Now try your own numbers"): leads per month, average deal
  value (₹), recovery rate. Same maths (`calculate-annual-recovery.ts`).
- Small print: "Estimate for illustration."
- CTA pill: **Book a demo to plug the leak**.

### 5. FAQ + closing CTA

FAQ (`#faq`, white): H2 **Questions founders ask.** Same 7 questions, answers trimmed to one or
two sentences; accordion keeps its a11y. Compliance-sensitive answers (ban risk, refund) keep
their caveats. Then closing CTA on `ink`: H2 **Every lead you don't close, a competitor will.**
Sub: "See Onlyfold on your own leads in a 15-minute demo." CTA **Book your demo**. Trust row:
`Meta Tech Provider` · `Official WhatsApp Business API` · `Done-for-you setup`.

### Footer (`ink`)

Same links and contact, restyled: logo, columns, small legal line, `Meta Tech Provider` mark.

## Constraints

- Repo conventions in `AGENTS.md` (content in `*.content.ts`, tokens only in `theme.css`,
  server by default, GSAP import rule, `below-*` variants, no `!important`).
- `AGENTS.md` currently says the site is a pixel copy of the old reference; it's updated to
  describe this design as the target.
- `pnpm check`, `pnpm build` clean; `/` static; zero console errors; checked at 1440/1024/768/375.
- Meta brand rules: the "Meta Tech Provider" mark should be the official asset from Meta's
  partner materials; until it's in `public/images/`, it renders as a text chip.

## Builder's calls

- Exact glow/gradient on hero, card hover states, animation durations and easing.
- Which existing visuals to restyle vs redraw.
- Mobile layouts beyond "story stacks, cards stack".
- How the one-colour logo files are produced (SVG edit of the existing mark).

## Decided with the user (2026-12-13)

- **Brand name:** official name "Onlyfold AI". Full name in titles, logo alt text, footer, metadata and schema, and the first mention in each section; "Onlyfold" alone is fine in running text after that. Code identifiers and file names unchanged.
- **Palette:** Mira's deep forest green + sage (chosen over black/white + one accent).
- **Meta Tech Provider:** Onlyfold is one; the label sits in the hero, Meta section, closing
  trust row and footer.
- **Demo CTA:** every "Book a demo" opens WhatsApp click-to-chat with `siteConfig.contact.phone`
  and a pre-filled "I'd like a demo of Onlyfold" message (`siteConfig.links.demo`). Swappable for
  a booking URL later in one place.
- **Logo:** one-colour versions of the existing mark and wordmark — white on dark, `forest` on
  light. No redesign.
- **Ownership:** Vivek is aligned; `DESIGN_SYSTEM.md` is replaced by this system.
- **Done by 19 Dec:** a PR with a Vercel preview ready by ~17 Dec for review. The user merges
  (merging deploys production).

## Still open (non-blocking)

- Official "Meta Tech Provider" badge file (text chip until then).
- Real demo video (to restore a "Watch the demo" link).
- Whether the testimonial quotes are real and attributable (to add a quote strip later).
