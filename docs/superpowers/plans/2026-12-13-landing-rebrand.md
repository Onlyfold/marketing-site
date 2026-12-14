# Onlyfold AI Home Page Rebrand Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `/` in the Mira-based forest/sage system: header, hero, pinned "Meet Rohan" story, industry chips, Meta loop, ROI, FAQ, closing CTA, footer. The work ships as a PR with a Vercel preview.

**Architecture:** The rebuild happens in place, in this repo. New tokens are added next to the old ones first, so every task builds green. Each section folder is then rewritten or replaced one at a time, and a final task deletes the retired sections and tokens. Copy lives in `*.content.ts`. Motion runs through `@/lib/animations/gsap` (ScrollTrigger pin and scrub for the story; count-ups for ROI). Decorative infinite loops (marquee, Meta-loop dashes) use CSS keyframes behind `motion-safe:`, as the marquee already does.

**Tech Stack:** Next.js 16 (read `node_modules/next/dist/docs/` before touching routing, fonts or images), React 19, Tailwind v4 (CSS-first, tokens in `src/styles/theme.css`), GSAP 3 + ScrollTrigger, Lenis, `next/font/google` (DM Sans), and Vitest, which this plan adds for pure logic and content invariants.

**Spec:** `docs/superpowers/specs/2026-12-13-landing-rebrand-design.md`
**Visual source of truth:** the approved design system, copied into `docs/design-system/` in Task 1 (live: https://claude.ai/artifact/AN66Z9jkHmDUPHdaT76T1L).

- **Previews:** each component's look, spacing and copy are in `docs/design-system/components/<Name>/preview.html`, and its rules are in that folder's `README.md`.
- **Whole pages:** `HomeDesktop` (1440) and `HomeMobile` (390) show the full page. **Their copy is final:** copy strings from them verbatim into `*.content.ts`.
- **Class mapping:** `docs/design-system/components/bundle.css` holds every `of-*` class. Translate it into Tailwind utilities on the new tokens; do not import `bundle.css` itself.

## Global Constraints

- **Brand name:** "Onlyfold AI" in titles, logo alt text, footer, metadata, schema, and the first mention in each section. After that, "Onlyfold" alone is fine. Never "OnlyFold". Code identifiers and file names stay `onlyfold`.
- **Repo rules:**
  - Follow every rule in `AGENTS.md`.
  - Copy, labels and hrefs go only in `*.content.ts` or `src/config/site.ts`.
  - Hex values go only in `src/styles/theme.css`.
  - Components are server components by default. `"use client"` is only for state or animation.
  - GSAP is imported only from `@/lib/animations/gsap`.
  - Use `below-*` variants, never `max-md:`. No `!important`.
- **Font:** DM Sans 400/500/600 via `next/font/google`, variable `--font-dm-sans`. It replaces Inter everywhere, including the OG image.
- **Type scale (desktop / mobile):**

  | Role    | Size                    | Weight | Tracking |
  | ------- | ----------------------- | ------ | -------- |
  | H1      | 60/64, 40/44 below `md` | 500    | -0.03em  |
  | H2      | 48/56, 34/40 below `md` | 500    | -0.03em  |
  | H3      | 22/28                   | 500    | -0.01em  |
  | Body L  | 18/26                   | 400    |          |
  | Body    | 16/24                   | 400    |          |
  | Eyebrow | 13/16, uppercase        | 600    | 0.08em   |
  | Button  | 14/24                   | 600    |          |

- **Colours:** use the spec's table exactly.

  | Token          | Value                 |
  | -------------- | --------------------- |
  | `ink`          | `#151E1C`             |
  | `forest`       | `#22332E`             |
  | `forest-panel` | `#243530`             |
  | `glass`        | `rgb(41 58 50 / 0.8)` |
  | `sage`         | `#8FD3B4`             |
  | `green`        | `#2E8B6A`             |
  | `green-deep`   | `#2E6B57`             |
  | `mist`         | `#F1F3F2`             |
  | `paper`        | `#F5F5F5`             |
  | `line`         | `#E5E5E5`             |
  | `mint`         | `#DCFCE7`             |
  - The design system's semantic tokens (`docs/design-system/tokens.json`, `night`/`day` themes) map onto these.
  - Keep the `wa-*` tokens.
  - Keep `meta-blue` for Meta's own mark only.

- **Radii and shadows:**
  - Radii: 12 for chips and inner cards; 20, 24 or 28 for cards and the phone; pill for buttons and the nav.
  - Card shadow: `0 2px 6px rgb(20 36 31/.06), 0 28px 64px -8px rgb(20 36 31/.14)`.
- **Anchors:** `#story`, `#meta-loop`, `#roi` and `#faq`. Nav links: How it works → `#story`, Meta Ads → `#meta-loop`, FAQ → `#faq`.
- **Demo CTA:**
  - Every "Book a demo" goes to `siteConfig.links.demo`.
  - That is the WhatsApp click-to-chat link `https://wa.me/917209609521?text=<encoded "I'd like a demo of Onlyfold AI">`.
  - It opens in a new tab with `rel="noopener noreferrer"`.
- **Trust labels:** "Meta Tech Provider" and "Official WhatsApp Business API" appear in the hero, the Meta section, the closing trust row and the footer. They render as text chips with a mark until the official badge file exists.
- **Motion:**
  - Everything is readable with `prefers-reduced-motion: reduce`. Gate GSAP with `gsap.matchMedia(MOTION_OK)`; reduced motion shows final states.
  - Below `lg`, the story un-pins and stacks.
  - Anything GSAP reveals carries `data-reveal`.
- **SEO:**
  - One `<h1>`.
  - FAQ, Organization, WebSite, WebPage and SoftwareApplication JSON-LD match the rendered copy.
  - `/` prerenders static (`○ /`).
  - Legal pages keep working with the new header and footer.
- **Done means:**
  - `pnpm format && pnpm check && pnpm build` are clean.
  - Visual check at 1440, 1024, 768 and 375 against the HomeDesktop and HomeMobile previews.
  - Keyboard pass, a real wheel scroll, and zero console errors (`pnpm build && pnpm start`).
- **Git:**
  - Commit per task on `upendra/onlyful-landing-rebrand-4d6a22`. Author is "Upendra Kr". Use conventional commits, and end each message with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
  - Stage files by path only.
  - Push and open the PR only in Task 12. **Never merge.**

## Review Focus

1. **Header legibility while the story scrubs from night to day.** This includes scrolling back up into the pinned story and resizing across `lg` mid-page. The header must never show white on mist or forest on ink. The Task 6 test pins this with a manual scroll script.
2. **ROI extremes:**
   - Minimum sliders (10 leads × 1%) show "<1" leads recovered, not "0" or "0.1".
   - Maximum sliders (1000 × ₹1,00,000 × 20%) show "₹24Cr".
   - A value that rounds to 100 lakh flips to "₹1Cr", never "₹100L".
   - The Task 8 unit tests cover all three.
3. **Demo link encoding.** Apostrophes and spaces in the pre-filled message survive `encodeURIComponent`, and the phone keeps digits only, whatever formatting `siteConfig.contact.phone` has. The Task 2 unit tests cover this.
4. **Reduced motion and mobile.** With reduced motion, or below `lg`:
   - The story shows all four beats with their visuals in order.
   - Nothing stays hidden at `autoAlpha: 0`.
   - Nothing is pinned.

   Tasks 6 and 11 check this with an emulated `prefers-reduced-motion` at 375 and 1440.

5. **Schema drift.**
   - The FAQ JSON-LD answers must equal the trimmed answers on the page.
   - `siteConfig.name` ("Onlyfold AI") must flow into Organization and SoftwareApplication.
   - The VideoObject must be gone with the video.

   The Task 9 and Task 2 unit tests cover this.

---

### Task 1: Test harness, design-system reference, tokens and font

**Files:**

- Create: `vitest.config.mts`, `src/styles/theme.test.ts`, `docs/design-system/**` (copied), `public/images/brand/onlyfold-logo-white.svg`, `public/images/brand/onlyfold-logo-forest.svg`, `public/images/brand/onlyfold-mark-sage.svg`
- Modify: `package.json`, `.prettierignore`, `src/styles/theme.css`, `src/app/layout.tsx`, `src/styles/base.css` (body font/colour only), `src/styles/utilities.css`
- Commit also: `docs/superpowers/specs/2026-12-13-landing-rebrand-design.md`, `docs/superpowers/plans/2026-12-13-landing-rebrand.md`

**Interfaces:**

- **Produces, Tailwind colour utilities:** `ink`, `forest`, `forest-panel`, `glass`, `sage`, `green`, `green-deep`, `mist`, `paper`, `line`, `mint`, `hot` (#B4531F), `hot-soft` (#FBEBDD).
- **Produces, radii:** `rounded-chip` (12px), `rounded-card` (20px), `rounded-card-lg` (28px), `rounded-pill`.
- **Produces, shadows:** `shadow-soft` (the Mira pair), `shadow-float` (`0 4px 12px rgb(20 36 31/.08), 0 44px 100px -12px rgb(20 36 31/.24)`), `shadow-dark` (`0 4px 24px rgb(0 0 0/.4)`).
- **Produces, tracking:** `tracking-display` (-0.03em), `tracking-h3` (-0.01em), `tracking-label` (0.08em).
- **Produces, type sizes:** `text-display` (60px/64px), `text-display-sm` (40px/44px), `text-h2` (48px/56px), `text-h2-sm` (34px/40px), `text-h3` (22px/28px), `text-body-lg` (18px/26px), `text-body` (16px/24px), `text-label` (13px/16px).
- **Produces, font:** `font-sans` resolves to DM Sans.
- **Produces, header variant:** the custom variant `header-day:`, which matches when `:root[data-header-theme="day"]` (used by Task 3).
- **Produces, test command:** `pnpm test` (`vitest run`), included in `pnpm check`.

- [ ] **Step 1: Copy the approved design system into the repo**

Run:

```bash
mkdir -p docs/design-system public/images/brand
cp -R "$HOME/Desktop/Onlyfold AI design system/"{README.md,tokens.json,tokens.css,components} docs/design-system/
mkdir -p docs/design-system/assets && cp -R "$HOME/Desktop/Onlyfold AI design system/assets/Logos" docs/design-system/assets/
cp "$HOME/Desktop/Onlyfold AI design system/assets/Logos/"*.svg public/images/brand/
```

Append `docs/design-system` to `.prettierignore`.
Expected: `ls docs/design-system/components | wc -l` prints 27 (26 components plus `bundle.css`).

- [ ] **Step 2: Add Vitest**

Run: `pnpm add -D vitest`.

- Write `vitest.config.mts`: `environment: "node"`, `include: ["src/**/*.test.ts"]`, and alias `@` to `fileURLToPath(new URL("./src", import.meta.url))`.
- Add the script `"test": "vitest run"`.
- Change `check` to `pnpm lint && pnpm typecheck && pnpm format:check && pnpm test`.

- [ ] **Step 3: Write the failing token test** in `src/styles/theme.test.ts`

```ts
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/styles/theme.css", "utf8");
const token = (name: string) =>
  css
    .match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1]
    ?.trim()
    .toLowerCase();

describe("brand tokens", () => {
  it.each([
    ["color-ink", "#151e1c"],
    ["color-forest", "#22332e"],
    ["color-forest-panel", "#243530"],
    ["color-sage", "#8fd3b4"],
    ["color-green", "#2e8b6a"],
    ["color-green-deep", "#2e6b57"],
    ["color-mist", "#f1f3f2"],
    ["color-paper", "#f5f5f5"],
    ["color-line", "#e5e5e5"],
    ["color-mint", "#dcfce7"],
    ["color-glass", "rgb(41 58 50 / 0.8)"],
  ])("%s is %s", (name, value) => expect(token(name)).toBe(value));

  it("uses DM Sans", () => {
    expect(css).toMatch(/--font-sans:\s*var\(--font-dm-sans\)/);
  });
});
```

- [ ] **Step 4: Run it**

Run: `pnpm test`
Expected: FAIL on `color-ink`, which is undefined.

- [ ] **Step 5: Add the tokens and switch the font**

- **`theme.css`:** add the new tokens from the Interfaces list next to the old ones. Do not delete the old tokens yet; Task 12 removes them. Change `--font-sans` to `var(--font-dm-sans), Arial, Helvetica, sans-serif`.
- **`layout.tsx`:** load `DM_Sans` with weights `["400","500","600"]`, `variable: "--font-dm-sans"`, `display: "swap"`, and drop Inter.
- **`utilities.css`:** add `@custom-variant header-day (:root[data-header-theme="day"] &);`.

- [ ] **Step 6: Run the tests and checks**

Run: `pnpm format && pnpm check && pnpm build`
Expected: all PASS, and `○ /` appears in the build output.

- [ ] **Step 7: Commit**

```bash
git add -- vitest.config.mts package.json pnpm-lock.yaml .prettierignore src/styles src/app/layout.tsx public/images/brand docs/design-system docs/superpowers
git commit -m "feat(styles): add forest/sage tokens, DM Sans and vitest" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: Site config, demo link and section ids

**Files:**

- Create: `src/config/whatsapp-chat-url.ts`, `src/config/site.test.ts`
- Modify: `src/config/site.ts`, `src/types/links.ts`, `src/lib/seo/organization.schema.ts` (logo url → `/images/brand/onlyfold-logo-forest.svg`, width/height from the SVG viewBox)

**Interfaces:**

- **Produces:** `whatsAppChatUrl(phone: string, message: string): Href`. It returns `https://wa.me/<digits>?text=<encodeURIComponent(message)>`.
- **Produces, `siteConfig` values:**
  - `siteConfig.name = "Onlyfold AI"`.
  - `siteConfig.title = "Onlyfold AI | Don't lose leads you've already paid for"`.
  - `siteConfig.description` = the hero sub from HomeDesktop.
  - `siteConfig.links.demo = whatsAppChatUrl(contact.phone, "I'd like a demo of Onlyfold AI")`.
  - `siteConfig.links.story = "#story"`, `metaLoop = "#meta-loop"`, `roi = "#roi"`, `faq = "#faq"`.
  - `siteConfig.links.trial`, `pricing`, `reviews` and `siteConfig.video` are removed.
- **Produces:** `SectionId = "hero" | "story" | "industries" | "meta-loop" | "roi" | "faq" | "closing-cta"`.
- **Produces:** `ThemeName = "night" | "day"`, exported from `src/types/links.ts` (next to `SectionId`).

- [ ] **Step 1: Write the failing tests** in `src/config/site.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { organizationSchema } from "@/lib/seo/organization.schema";
import { softwareApplicationSchema } from "@/lib/seo/software-application.schema";
import { siteConfig } from "./site";
import { whatsAppChatUrl } from "./whatsapp-chat-url";

describe("whatsAppChatUrl", () => {
  it("keeps digits only and encodes the message", () => {
    expect(whatsAppChatUrl("+91 72096-09521", "I'd like a demo")).toBe(
      "https://wa.me/917209609521?text=I'd%20like%20a%20demo",
    );
  });
});

describe("siteConfig", () => {
  it("uses the official brand name", () => {
    expect(siteConfig.name).toBe("Onlyfold AI");
    expect(organizationSchema().name).toBe("Onlyfold AI");
    expect(softwareApplicationSchema().name).toBe("Onlyfold AI");
  });
  it("sends every demo CTA to WhatsApp chat", () => {
    expect(siteConfig.links.demo).toBe(
      "https://wa.me/917209609521?text=I'd%20like%20a%20demo%20of%20Onlyfold%20AI",
    );
  });
  it("never spells the brand OnlyFold", () => {
    expect(JSON.stringify(siteConfig)).not.toContain("OnlyFold");
  });
});
```

`encodeURIComponent` leaves `'` unescaped, so the expected strings are what it produces.

- [ ] **Step 2: Run it**

Run: `pnpm test src/config`
Expected: FAIL, because `whatsapp-chat-url` does not exist yet.

- [ ] **Step 3: Implement**

- Write `whatsapp-chat-url.ts` and update `site.ts`, `links.ts` and `organization.schema.ts` as listed in Interfaces.
- Leave `seo.ogImageAlt` as `"Onlyfold AI — Don't lose leads you've already paid for."`.
- Typecheck will flag the old sections that use `links.trial`, `links.reviews` or `siteConfig.video`. Point those at `links.demo` for now; they are deleted in later tasks.

- [ ] **Step 4: Run the tests and checks**

Run: `pnpm test && pnpm typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

Commit as `feat(config): Onlyfold AI name, WhatsApp demo link, new section ids`, adding only the files above plus any old-section call sites touched.

---

### Task 3: Shared UI primitives

**Files:**

- Modify: `src/components/ui/Button.tsx`, `Badge.tsx`, `Eyebrow.tsx`, `SectionHeading.tsx`, `Section.tsx`
- Create: `src/components/ui/TrustBadge.tsx`, `Chip.tsx`, `Logo.tsx`, `src/components/icons/MetaIcon.tsx`, `WhatsAppIcon.tsx`, `CheckIcon.tsx`, `ArrowRightIcon.tsx`

**Interfaces:**

- **`Button`:**
  - `variant: "primary" | "secondary" | "link"`. Primary is a white pill on night and a forest pill on day, via the `header-day:` variant or the `tone` prop.
  - `tone?: ThemeName` (default `"night"`). `size: "sm" | "md" | "lg"`.
  - An `href` starting with `https://` renders `target="_blank" rel="noopener noreferrer"`.
  - Old variant names are kept as aliases until Task 12, so untouched sections still build.
- **`TrustBadge`:** `({ kind: "meta" | "whatsapp" | "setup", tone?: ThemeName, plain?: boolean })`. The label text comes from `src/components/ui/trust-badges.content.ts`: `{ meta: "Meta Tech Provider", whatsapp: "Official WhatsApp Business API", setup: "Done-for-you setup" }`. Marks are `aria-hidden`.
- **`Chip`:** `({ variant: "accent" | "hot" | "done" | "neutral" | "industry", tone?: ThemeName, children })`. It shows a dot, except for `industry`. The word always carries the meaning.
- **`Logo`:** `({ tone: ThemeName, href?: Href, className? })`. It renders `/images/brand/onlyfold-logo-{white|forest}.svg` with alt "Onlyfold AI" and links to `/`.
- **`Eyebrow`:** `({ tone: ThemeName, dot?: boolean })`. Sage on night, `green-deep` on day, at `text-label tracking-label`.
- **`SectionHeading`:** `({ eyebrow?, title, description?, tone, align?: "center" | "start" })`. It renders an h2 at `text-h2 below-md:text-h2-sm tracking-display font-medium`.
- **`Section`:** adds `theme: ThemeName` and renders `data-header-theme={theme}`.

- [ ] **Step 1: Build each primitive** to match its card in `docs/design-system/components/{Button,TrustBadge,Chip,Eyebrow,Logo,SectionHeading}/preview.html`.

- [ ] **Step 2: Add a temporary dev-only check page** at `src/app/dev-primitives/page.tsx`.
  - It renders every variant on an `ink` panel and on a `mist` panel.
  - Open it with `pnpm dev` and compare against the previews.
  - Delete the page before committing, and do not commit it.

- [ ] **Step 3: Run the checks**

Run: `pnpm format && pnpm check && pnpm build`
Expected: PASS.

- [ ] **Step 4: Commit**

Commit as `feat(ui): forest/sage button, trust badge, chip, logo, eyebrow`.

---

### Task 4: Header (floating pill) and mobile nav

**Files:**

- Modify: `src/layout/site-header/SiteHeader.tsx`, `DesktopNav.tsx`, `MobileNav.tsx`, `MenuToggleButton.tsx`, `site-header.content.ts`, `site-header.types.ts`, `nav-link-styles.ts`
- Create: `src/layout/site-header/HeaderThemeSync.tsx` (client)
- Delete: `src/layout/site-header/NavDropdown.tsx`

**Interfaces:**

- **Consumes:** `Logo`, `Button`, `siteConfig.links.{story,metaLoop,faq,demo}`, and the `header-day:` variant.
- **`navItems`:** `readonly { label: string; href: Href }[]`. Exactly How it works, Meta Ads and FAQ.
- **`navAction`:** `{ label: "Book a demo", href: siteConfig.links.demo }`.
- **Produces:** `HeaderThemeSync()`. It renders `null`. For every `[data-header-theme]` element, it creates a ScrollTrigger with `start: "top 40px"` and `end: "bottom 40px"`. `onToggle` (when active) writes `document.documentElement.dataset.headerTheme`. It refreshes on resize.
- **Produces:** `setHeaderTheme(theme: ThemeName): void`, exported from `src/layout/site-header/header-theme.ts` for the story (Task 6).

- [ ] **Step 1: Build the header** to match `components/SiteHeader` and `components/MobileNav`.
  - **Desktop:** logo left, centred glass pill nav, primary pill on the right.
  - **Below `md`:** logo, Book a demo and the menu button. The mobile nav keeps its `inert`, `aria-hidden`, Escape-to-close and focus-restore behaviour.
  - **Day theme:** colours switch through `header-day:` utilities. The glass pill becomes white with a forest border.

- [ ] **Step 2: Check it**
  - With `pnpm dev`, wheel-scroll from the top. The header is legible on the hero (night).
  - Tab through the nav. Focus rings are visible, and Escape closes the mobile menu.
  - Repeat at 375.

- [ ] **Step 3: Run the checks**

Run: `pnpm format && pnpm check && pnpm build`. Then commit as `feat(header): floating pill nav with night/day theme`.

---

### Task 5: Hero and trusted-by marquee

**Files:**

- Modify: `src/sections/hero/Hero.tsx`, `HeroIntro.tsx`, `hero.content.ts`, `index.ts`; `src/sections/trusted-by/*`
- Create: `src/sections/hero/HeroProductCard.tsx`, `src/sections/hero/cards/LeadInboxCard.tsx`, `QualifiedChatCard.tsx`, `FollowUpCard.tsx`, `src/sections/hero/hero.css`
- Delete: `HeroVideoPoster.tsx`, `VideoModal.tsx`, `hero.schema.ts`, `public/images/hero-video-poster.png`, `src/components/icons/PlayIcon.tsx`, `CloseIcon.tsx` (only if no other importer remains: grep first)
- Modify: `src/app/page.tsx` (drop `heroVideoSchema`), `src/lib/seo/social-image.tsx` (read the headline from the new `heroContent.headline` shape)

**Interfaces:**

- **`heroContent`:**
  - `badges: readonly ("meta" | "whatsapp")[]`.
  - `headline: { highlighted: "Don't lose leads", rest: " you've already paid for." }`. The highlight is sage.
  - `description`.
  - `primaryCta: CtaContent` (demo). `secondaryCta: CtaContent` ("See what you're losing", `#roi`).
  - `cards: readonly { id: "inbox" | "qualified" | "followup"; title: string; tag: string }[]`.
  - The UI strings inside each card are also copied verbatim from `components/HeroProductCard`.
- **`HeroProductCard`:** `({ title, tag, children })`. It lifts on hover with `translate-y` (never `transform`).
- **`TrustedBy` content:** `{ label: "Trusted by teams who sell on WhatsApp", logos: readonly ImageAsset[] }`. Logos sit on white tiles with `grayscale`, in an infinite CSS marquee with `motion-safe:animate-*`, duplicated once with `aria-hidden` on the copy.

- [ ] **Step 1: Build the hero** to match `components/HomeDesktop` (hero block), `HeroProductCard` and `LogoMarquee`.
  - Night ground with a subtle radial glow as an `@utility bg-gradient-hero` in `hero.css`.
  - H1 `text-display below-md:text-display-sm`, with `text-wrap: balance` and `max-w-[820px]`.
  - The `HeroIntro` entrance stays GSAP, gated by `MOTION_OK`, with a total delay of 0.6s or less (the old 1s hurt LCP).

- [ ] **Step 2: Check it**
  - `pnpm build` output still shows `○ /`.
  - In the browser at 1440 and 375, the H1 has no orphan word, the cards stack below `md`, and the marquee pauses under reduced motion.

- [ ] **Step 3: Run the checks**

Run: `pnpm format && pnpm check && pnpm build`. Then commit as `feat(hero): problem-first hero with product cards and trust badges`.

---

### Task 6: The story — "Meet Rohan" (replaces how-it-works)

**Files:**

- Create: `src/sections/story/`
  - `Story.tsx` (server)
  - `StoryScroller.tsx` (client: pin, beat cross-fade, background scrub, header theme)
  - `StoryBeat.tsx`, `StoryStage.tsx`
  - `visuals/SourcesToInbox.tsx`, `visuals/QualifyChat.tsx`, `visuals/RepAlert.tsx`, `visuals/FollowUpTimeline.tsx`
  - `story.content.ts`, `story.types.ts`, `story.css`, `story.content.test.ts`, `index.ts`
- Modify: `src/app/page.tsx`, `src/app/globals.css` (swap the css import)
- Delete: `src/sections/how-it-works/` (after borrowing anything useful from `visuals/`)

**Interfaces:**

- **Consumes:** `Chip`, `Eyebrow`, `SectionHeading`, `setHeaderTheme`, `wa-*` tokens.
- **`StoryBeatContent`:** `{ id: "capture" | "qualify" | "alert" | "followup"; time: string; title: string; body: string; outcome: string }`.
- **`storyContent`:** `{ heading: { eyebrow: "HOW IT WORKS", title: "One lead. Followed all the way to closed." }, beats: readonly StoryBeatContent[] }`.
  - The four beats are the spec's table, with copy verbatim from `components/StoryBeat` and HomeDesktop.
  - Beat 2's title is "Onlyfold AI asks what your rep would." (first mention in the section).
- **Background scrub:** `StoryScroller` scrubs the background `ink` → `mist` across beats 3–4.
- **Header theme:**
  - `StoryScroller` calls `setHeaderTheme("day")` when scrub progress is at or above 0.6, and `setHeaderTheme("night")` below it.
  - `Section theme="night"` carries the default for the un-pinned layout.

- [ ] **Step 1: Write the failing content test** in `story.content.test.ts`

```ts
import { expect, it } from "vitest";
import { storyContent } from "./story.content";

it("tells four beats in order with an outcome each", () => {
  expect(storyContent.beats.map((b) => b.id)).toEqual([
    "capture",
    "qualify",
    "alert",
    "followup",
  ]);
  for (const beat of storyContent.beats) {
    expect(beat.outcome.length).toBeGreaterThan(0);
    expect(beat.title.split(" ").length).toBeLessThanOrEqual(8);
  }
  expect(storyContent.beats[3]?.outcome).toBe(
    "Booked: Goa, 4 nights, ₹48,000.",
  );
});
```

- [ ] **Step 2: Run it**

Run: `pnpm test src/sections/story`
Expected: FAIL (module not found).

- [ ] **Step 3: Write the content and types**

Write `story.content.ts` and `story.types.ts`. Run `pnpm test src/sections/story`. Expected: PASS.

- [ ] **Step 4: Build the components**
  - **Layout:** match `components/StoryBeat`, `StoryStage`, `PhoneChat`, `LeadCard`, `RepAlert` and `FollowUpTimeline`.
  - **`lg` and up, motion OK:** one pinned stage. The four beat texts cross-fade (`autoAlpha`), and the visual swaps per beat. The pin length is 4 × 100vh.
  - **Below `lg` or reduced motion:** stacked beat text, then its visual, ×4, with no pin and no scrub. The story ground stays `ink`.
  - **Scope:** `gsap.matchMedia()` with `"(min-width: 64rem) and (prefers-reduced-motion: no-preference)"`. Clean up through `useGSAP` scope.
  - **Reuse:** the old visuals are a source of shapes only. Restyle to the new tokens, and keep `wa-*` for the phone.

- [ ] **Step 5: Run the manual scroll script (Review Focus 1 and 4)**

At 1440, use the built-in browser and a real wheel:

- From the top to past the story, the header theme flips once, near beat 3.
- Scroll back up into the story: it flips back.
- Resize to 1000px mid-story: the story un-pins and the header shows night.
- With emulated reduced motion, all four beats are visible and stacked.
- At 375, all four beats are stacked.
- The console shows zero errors.

- [ ] **Step 6: Run the checks**

Run: `pnpm format && pnpm check && pnpm build`. Then commit as `feat(story): pinned Meet Rohan story replaces how-it-works`.

---

### Task 7: Industries and Meta loop

**Files:**

- Modify: `src/sections/industries/Industries.tsx`, `industries.content.ts`
- Delete: `src/sections/industries/AmbientGlow.tsx`, `IndustryCard.tsx`
- Create: `src/sections/meta-loop/` with `MetaLoop.tsx`, `MetaLoopDiagram.tsx`, `BenefitList.tsx`, `meta-loop.content.ts`, `meta-loop.css`, `index.ts`
- Delete: `src/sections/integrations/`
- Modify: `src/app/page.tsx`, `src/app/globals.css`

**Interfaces:**

- **`industriesContent`:** `{ title: "Built for teams that close on WhatsApp", industries: readonly string[] }`. The same 8 names, no emoji, rendered as `Chip variant="industry"` on `mist`. There is no h2 of its own: the title is a `<p>` styled as a label, so the page keeps one h2 per section.
- **`metaLoopContent`:**
  - `{ eyebrow: "META CONVERSIONS API", title: "Tell Meta who actually bought.", body, badge: "meta" }`.
  - `diagram: { outbound: "Leads", inbound: "Qualified · Booked · Paid", nodes: ["Meta", "Onlyfold AI"], label: string }`.
  - `benefits: readonly { title: string; body: string }[]`, with three items from the spec.
- **`MetaLoopDiagram`:**
  - An inline SVG with `role="img"` and `aria-label={diagram.label}`.
  - The dashes animate via `@theme --animate-dash-flow` keyframes in `meta-loop.css`, applied with `motion-safe:`.
  - Meta's mark uses `meta-blue` only.

- [ ] **Step 1: Build both sections** to match `components/IndustryChips`, `MetaLoop` and `BenefitList`, and HomeDesktop.

- [ ] **Step 2: Check them**
  - In the browser at 1440, 768 and 375, the loop scales down without clipping its labels.
  - With reduced motion, the dashes are static.

- [ ] **Step 3: Run the checks**

Run: `pnpm format && pnpm check && pnpm build`. Then commit as `feat(meta-loop): Conversions API loop and industry chips`.

---

### Task 8: ROI — "What it adds up to"

**Files:**

- Modify: `src/sections/roi-calculator/RoiCalculator.tsx`, `RoiCalculatorForm.tsx`, `RangeSlider.tsx`, `roi-calculator.content.ts`, `roi-calculator.css`, `calculate-annual-recovery.ts`, `src/lib/format-number.ts`
- Create: `src/sections/roi-calculator/StatCard.tsx`, `calculate-annual-recovery.test.ts`, `src/lib/format-number.test.ts`
- Delete: `RecoveryResult.tsx`, `StatHighlight.tsx`

**Interfaces:**

- **Produces in `calculate-annual-recovery.ts`:** `calculateMonthlyLeadsRecovered(values: SliderValues): number`. It returns the unrounded `(leadsPerMonth * recoveryRate) / 100` (multiply first, so the defaults give exactly 3).
- **Produces in `format-number.ts`:**
  - `formatInrCompact(value: number): string`. It rounds to whole rupees first, then picks the bucket.
    - Below ₹1,00,000, it shows grouped en-IN digits, rounded, as in `₹48,000`.
    - Below ₹1Cr, it shows lakhs to one decimal with a trailing `.0` dropped, as in `₹2.9L` or `₹12L`.
    - At ₹1Cr and above, it shows crores the same way, as in `₹1.2Cr` or `₹24Cr`.
    - A lakh value that rounds to 100.0 is shown as `₹1Cr`.
  - `formatLeadsCount(value: number): string`. It returns `"<1"` for `0 < value < 1`, and otherwise `formatNumber(Math.round(value))`.
  - `formatInrCompact` is the one exception to the `en-US` rule. It uses `Intl.NumberFormat("en-IN")` with a fixed locale, so server and client still match. Note it in AGENTS.md (Task 12).
- **Consumes:** `useCountUp(target, { format, duration: 1.2 })`. The format functions are module-level and stable.
- **`roiCalculatorContent`:** `{ heading: { eyebrow: "WHAT IT ADDS UP TO", title: "See what you're leaving on the table." }, stats: { leads, revenue, reply } (label, unit, caption each; reply value "3s" fixed), slidersTitle: "Now try your own numbers", sliders (unchanged definitions, relabelled per design), note: "Estimate for illustration.", cta }`.
- **Layout:** stat cards above, sliders card below. The revenue card is the feature card (ink).

- [ ] **Step 1: Write the failing tests**

```ts
// src/lib/format-number.test.ts
import { describe, expect, it } from "vitest";
import { formatInrCompact, formatLeadsCount } from "./format-number";

describe("formatInrCompact", () => {
  it.each([
    [48000, "₹48,000"],
    [99999.6, "₹1L"],
    [288000, "₹2.9L"],
    [1200000, "₹12L"],
    [9_995_000, "₹1Cr"],
    [12_000_000, "₹1.2Cr"],
    [240_000_000, "₹24Cr"],
  ])("%d → %s", (value, expected) =>
    expect(formatInrCompact(value)).toBe(expected),
  );
});

describe("formatLeadsCount", () => {
  it.each([
    [0, "0"],
    [0.1, "<1"],
    [3, "3"],
    [2.5, "3"],
  ])("%d → %s", (value, expected) =>
    expect(formatLeadsCount(value)).toBe(expected),
  );
});
```

```ts
// src/sections/roi-calculator/calculate-annual-recovery.test.ts
import { expect, it } from "vitest";
import {
  calculateAnnualRecovery,
  calculateMonthlyLeadsRecovered,
} from "./calculate-annual-recovery";

it("matches the default sliders", () => {
  const v = { leadsPerMonth: 50, averageDealValue: 8000, recoveryRate: 6 };
  expect(calculateMonthlyLeadsRecovered(v)).toBe(3);
  expect(calculateAnnualRecovery(v)).toBeCloseTo(288000);
});

it("handles the slider extremes", () => {
  expect(
    calculateMonthlyLeadsRecovered({
      leadsPerMonth: 10,
      averageDealValue: 500,
      recoveryRate: 1,
    }),
  ).toBeCloseTo(0.1);
  expect(
    calculateAnnualRecovery({
      leadsPerMonth: 1000,
      averageDealValue: 100000,
      recoveryRate: 20,
    }),
  ).toBeCloseTo(240_000_000);
});
```

- [ ] **Step 2: Run them**

Run: `pnpm test src/lib src/sections/roi-calculator`
Expected: FAIL (functions not exported).

- [ ] **Step 3: Implement the two formatters and `calculateMonthlyLeadsRecovered`**

Run `pnpm test`. Expected: PASS.

- [ ] **Step 4: Build the section** to match `components/StatCard`, `RangeSlider` and HomeDesktop's ROI block.
  - Keep the sliders' `<label htmlFor>` and `aria-valuetext`. For currency, `aria-valuetext` uses `formatInrCompact`.

- [ ] **Step 5: Check it**
  - In the browser, drag each slider to both ends and confirm the card values match the tests.
  - Keyboard arrows move the sliders.
  - The count-ups don't jank on fast drags.

- [ ] **Step 6: Run the checks**

Run: `pnpm format && pnpm check && pnpm build`. Then commit as `feat(roi-calculator): stat cards with lakh/crore count-ups`.

---

### Task 9: FAQ and closing CTA

**Files:**

- Modify: `src/sections/faq/Faq.tsx`, `FaqAccordion.tsx`, `FaqAccordionItem.tsx`, `faq.content.ts`; `src/sections/closing-cta/ClosingCta.tsx`, `closing-cta.content.ts`, `closing-cta.css`
- Delete: `src/sections/closing-cta/TrustBadges.tsx` (replaced by `ui/TrustBadge`)
- Create: `src/sections/faq/faq.schema.test.ts`

**Interfaces:**

- **`faqContent`:** `{ heading: { eyebrow: "FAQ", title: "Questions founders ask." }, items }`.
  - Keep the same 7 questions (reworded as in the design), with answers trimmed verbatim from `components/FaqItem` and HomeDesktop.
  - The ban-risk and refund answers keep their caveats.
- **`closingCtaContent`:** `{ title: "Every lead you don't close, a competitor will.", body: "See Onlyfold AI on your own leads in a 15-minute demo.", cta: { label: "Book your demo", href: demo }, trust: ["meta", "whatsapp", "setup"] }`.

- [ ] **Step 1: Write the failing test** in `faq.schema.test.ts`

```ts
import { expect, it } from "vitest";
import { faqContent } from "./faq.content";
import { faqPageSchema } from "./faq.schema";

it("mirrors the rendered FAQ", () => {
  const entities = faqPageSchema().mainEntity as {
    name: string;
    acceptedAnswer: { text: string };
  }[];
  expect(entities).toHaveLength(7);
  entities.forEach((entity, i) => {
    expect(entity.name).toBe(faqContent.items[i]?.question);
    expect(entity.acceptedAnswer.text).toBe(faqContent.items[i]?.answer);
  });
});

it("keeps answers short", () => {
  for (const { answer } of faqContent.items) {
    expect(answer.split(/(?<=[.!?])\s/).length).toBeLessThanOrEqual(2);
  }
});

it("keeps the ban-risk caveat", () => {
  expect(faqContent.items[0]?.answer).toMatch(/no provider can promise/i);
});
```

- [ ] **Step 2: Run it**

Run: `pnpm test src/sections/faq`
Expected: FAIL on "keeps answers short" (the current answers are long).

- [ ] **Step 3: Update `faq.content.ts`**

Run `pnpm test`. Expected: PASS.

- [ ] **Step 4: Restyle both sections** to `components/FaqItem` and `ClosingCta`.
  - The accordion keeps `aria-expanded`, `aria-controls` and `role="region"`.

- [ ] **Step 5: Check them**
  - Keyboard: Tab plus Enter or Space toggles each item.
  - The CTA opens WhatsApp in a new tab.

- [ ] **Step 6: Run the checks**

Run: `pnpm format && pnpm check && pnpm build`. Then commit as `feat(faq): trimmed answers and forest closing CTA`.

---

### Task 10: Footer, legal pages and social image

**Files:**

- Modify: `src/layout/site-footer/SiteFooter.tsx`, `FooterLinkColumn.tsx`, `site-footer.content.ts`, `site-footer.css`; `src/sections/legal/LegalLayout.tsx`; `src/lib/seo/social-image.tsx`
- Delete: `public/images/footer-logo.svg`, `footer-logo.png`, `brand-logo.png` (only if nothing references them: grep first)

**Interfaces:**

- **`footerContent`:** `{ tagline: "AI sales and support on WhatsApp, for businesses that close deals in chat.", badge: "meta", contact, copyright: "© {year} Onlyfold AI. All rights reserved.", madeIn: "Made in India for teams that sell on WhatsApp." }`.
- **`footerLinkGroups`:** Product, Company and Legal, exactly as in `components/SiteFooter`. Product links point at the on-page anchors. Legal links point at `/privacy`, `/terms` and `/data-deletion`.
- **Year:** comes from a constant in content (`2026`), not `new Date()`, so the page stays static.
- **Social image:** `ink` background, white "Onlyfold AI" logo, H1 in DM Sans 500 with "Don't lose leads" in sage, loaded via `loadGoogleFont("DM Sans", 500, text)`. Colours come from a `COLORS` object of the new token hex values; `social-image.tsx` already holds raw colours because `ImageResponse` can't read CSS.

- [ ] **Step 1: Build the footer**

Build it to match `components/SiteFooter`. Re-token `LegalLayout`: `forest` text, `line` borders and the `Badge` neutral style, with no layout change. Update the social image.

- [ ] **Step 2: Check it**

Open `/privacy`, `/terms`, `/data-deletion`, `/opengraph-image` and `/twitter-image` in the browser. Each renders with the new header and footer, and the OG image reads "Onlyfold AI" on ink.

- [ ] **Step 3: Run the checks**

Run: `pnpm format && pnpm check && pnpm build`. Then commit as `feat(footer): forest footer, re-tokened legal pages and OG image`.

---

### Task 11: Page assembly and full verification

**Files:**

- Modify: `src/app/page.tsx`

**Interfaces:**

- **Consumes:** `Hero`, `TrustedBy`, `Story`, `Industries`, `MetaLoop`, `RoiCalculator`, `Faq`, `ClosingCta`, `HeaderThemeSync`.
- **Section order and themes:**
  1. Hero (night), with TrustedBy on the hero ground.
  2. Story (night, then day).
  3. Industries (day, `mist`).
  4. MetaLoop (day, white).
  5. Roi (day, `paper`).
  6. Faq (day, white).
  7. ClosingCta (night).
  8. Footer (night).
- **JSON-LD:** `organizationSchema`, `websiteSchema`, `webPageSchema`, `softwareApplicationSchema` and `faqPageSchema`.

- [ ] **Step 1: Assemble the page**

Assemble `page.tsx` and mount `<HeaderThemeSync />` once, after `<SiteFooter />`.

- [ ] **Step 2: Check the build output** (Review Focus 5)

Run:

```bash
pnpm build && grep -o '<h1' .next/server/app/index.html | wc -l && grep -c '"@type":"VideoObject"' .next/server/app/index.html
```

Expected:

- `○ /` appears in the build output.
- The count of `<h1` is `1`.
- The VideoObject count is `0`.

- [ ] **Step 3: Run the parity pass**

Start `pnpm start` and use the built-in browser.

- At 1440, 1024, 768 and 375, compare each section with HomeDesktop and HomeMobile, using tall-viewport screenshots.
- Fix any drift in the owning section folder.

- [ ] **Step 4: Run the interaction pass**
  - Keyboard only, from the header through the FAQ.
  - Real wheel scroll top to bottom and back (Review Focus 1).
  - Emulate reduced motion and repeat at 1440 and 375 (Review Focus 4).
  - Zero console errors.

- [ ] **Step 5: Commit**

Commit as `feat: assemble rebranded home page`.

---

### Task 12: Cleanup, docs and PR

**Files:**

- Modify: `src/styles/theme.css`, `src/styles/utilities.css`, `src/components/ui/Button.tsx` (drop the old aliases), `AGENTS.md`, `README.md` (only the line describing the site)
- Replace: `DESIGN_SYSTEM.md` with a short pointer doc: the tokens table and a link to `docs/design-system/` and the artifact
- Delete: every token, gradient `@utility` and Button alias that `grep` shows is unused

**Interfaces:**

- **Produces:** no new code. `theme.css` contains only the brand tokens, `wa-*`, `meta-blue`, and the radii, shadows and type from Task 1.

- [ ] **Step 1: Delete the unused tokens and aliases**

For each old token name, run `grep -rn "<name>" src`. Delete it only when nothing references it.

- [ ] **Step 2: Update `AGENTS.md`**
  - **What This Is:** the target is now the design in `docs/design-system/` and the spec, not the old reference site.
  - **Repo Map:** `story`, `meta-loop` and `brand/` assets.
  - **Client components list:** `HeaderThemeSync`, `StoryScroller`. Remove `NavDropdown`, `VideoModal` and `ProcessSteps`.
  - **Numbers:** add the `formatInrCompact` en-IN exception.
  - **Known Placeholders:** the Meta badge file, the demo video and the testimonials.
  - **Badges:** replace "Badges are grey only" with the TrustBadge/Chip rule.
  - **Remove** the line about the teal variant and the hero-video LCP note.

- [ ] **Step 3: Run the checks**

Run: `pnpm format && pnpm check && pnpm build`
Expected: all PASS, and `○ /` appears.

- [ ] **Step 4: Self-review**

Run the `code-review` skill at its default level on the branch diff against `main`. Fix the findings and re-run Step 3.

- [ ] **Step 5: Commit**

Commit as `chore(styles): remove retired tokens; docs for the new design system`.

- [ ] **Step 6: Push and open the PR** (do **not** merge)

```bash
git push -u origin upendra/onlyful-landing-rebrand-4d6a22
gh pr create --base main --title "feat: Onlyfold AI home page rebrand (forest/sage)" --body-file <tmpfile>
```

The PR body covers:

- **Why:** problem-first, Mira look, Meta Tech Provider trust.
- **What:** the section list and the deleted sections.
- **How it was verified:** the 4 widths, keyboard, wheel, reduced motion, `○ /`, one h1.
- **The Vercel preview link,** once it builds.
- **Open items:** the Meta badge file, the demo video and the testimonials.

The body ends with `🤖 Generated with [Claude Code](https://claude.com/claude-code)`. Bind the PR with the ccd_pr tools, and send the preview URL to the user for review.
