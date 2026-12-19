<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md - Onlyfold marketing site

## What This Is

Public marketing site for Onlyfold AI, an AI sales and customer-support system on WhatsApp. One
static page (`/`) plus the legal pages and SEO routes, deployed on Vercel. The look is the
forest/sage design system (tokens summarised in `DESIGN_SYSTEM.md`). The current design is the v2
boards in `docs/design/v2/` (`*.dc.html`; `Mobile*.dc.html` are the 390px layouts; copy lives in each
board's `renderVals()`); the plan is `docs/superpowers/plans/2026-12-14-landing-v2.md`. The older
`docs/design-system/` and `docs/superpowers/specs/2026-12-13-landing-rebrand-design.md` are the v1
snapshot and still govern anything the v2 boards do not change. Match the boards unless a change is
explicitly requested. No backend, no forms, no auth: every CTA is a link.

## Repo Map

**Where does X live?** Everything for one page section sits in one folder. Check this table
before grepping.

| Area                    | Path                                          | What lives there                                                                                                                                                               |
| ----------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Routes + SEO files      | `src/app/`                                    | `layout.tsx`, `page.tsx`, `globals.css`, `favicon.ico`, `icon.svg`, `apple-icon.png`, `opengraph-image`, `twitter-image`, `manifest`, `robots`, `sitemap`. **No UI logic.**    |
| Site chrome             | `src/layout/site-header/`, `site-footer/`     | Header (glass pill nav, mobile nav, theme sync) and footer, each with its own `*.content.ts`                                                                                   |
| Page sections           | `src/sections/<name>/`                        | In page order: `hero`, `trusted-by`, `story` (pinned "Meet Rohan"), `industries`, `meta-loop`, `why-speed`, `faq`, `closing-cta`; plus `legal` (privacy, terms, data deletion) |
| Shared UI               | `src/components/ui/`                          | `Button`, `Badge`, `Chip`, `TrustBadge`, `Eyebrow`, `Logo`, `Container`, `Section`, `SectionHeading`, `RevealOnScroll` — **used by 2+ places only**                            |
| Icons / SEO / providers | `src/components/icons/`, `seo/`, `providers/` | Inline SVG icons, `JsonLd`, `SmoothScrollProvider`                                                                                                                             |
| Config                  | `src/config/site.ts`, `src/config/env.ts`     | Identity, shared CTA links, SEO defaults. `env.ts` is the **only** file that reads `process.env`                                                                               |
| Design tokens           | `src/styles/theme.css`                        | Every colour, radius, shadow, tracking value (`@theme`)                                                                                                                        |
| Reset + globals         | `src/styles/base.css`, `utilities.css`        | Preflight replacement; `below-lg`/`below-md` variants; `header-day` variant                                                                                                    |
| Library code            | `src/lib/`                                    | `cn`, `css-vars`, `animations/` (GSAP entry, reveal presets, hooks), `seo/` (metadata + JSON-LD builders)                                                                      |
| Shared types            | `src/types/links.ts`, `content.ts`            | `Href`, `SectionId`, `ImageAsset`, `CtaContent`, …                                                                                                                             |
| Static assets           | `public/images/`                              | `brand/` (logo and mark SVGs, manifest icons, `onlyfold-email-logo.png` for Gmail signatures: keep its URL), `lead-sources/`                                                   |

Section folder anatomy (`src/sections/industries/` and `src/sections/why-speed/` are good examples):

```
WhySpeed.tsx                   root — server component, composes the section
SpeedRace.tsx                  client leaf (the stepped race animation)
TimelineCard.tsx               presentational piece of the leaf
why-speed.content.ts           every string, label, asset (as const)
why-speed.types.ts             local types
speed-race.ts                  pure step logic (+ speed-race.test.ts)
index.ts                       exports the root (+ any *.schema.ts builder)
```

## Commands

| Command                    | Purpose                                                                  |
| -------------------------- | ------------------------------------------------------------------------ |
| `pnpm dev`                 | Dev server on http://localhost:3000                                      |
| `pnpm build && pnpm start` | Production build + server; every route prerenders statically             |
| `pnpm check`               | `lint` + `typecheck` + `format:check` + `test` — must be clean when done |
| `pnpm test`                | Vitest (`vitest run`); config in `vitest.config.mts`                     |
| `pnpm format`              | Prettier (sorts Tailwind classes; run it before `pnpm check`)            |

Tests are Vitest, colocated as `*.test.ts` next to the code they pin (pure logic, content
invariants, token values, JSON-LD). Keep them independent of the working directory (resolve files
with `import.meta.url`). Add one when you add a calculation or a content invariant.

Node 24 (`.nvmrc`), pnpm 10, one lockfile. ESLint is pinned to 9.x: `eslint-config-next` 16
bundles a React plugin that crashes on ESLint 10. TypeScript is 6.x, not 7 (native), for the same
toolchain reason. Off Vercel, `@vercel/analytics` and `speed-insights` are not rendered
(`env.isVercel`), so a local production run has zero console errors.

## Code Conventions

- **Naming:** folders and non-component files `kebab-case`, named for what the thing _is on the
  page_ (`trusted-by`, not `logo-bar`; `why-speed`, not `race-widget`). Components
  `PascalCase.tsx`, one export per file, file name = component name, acronyms in PascalCase
  (`Faq`, `Cta`). Hooks `use-<thing>.ts` → `useThing`. Client components are named for what they
  do (`HeroIntro`), never `*Client`; the `"use client"` directive is the marker.
- **Imports:** always `@/…` absolute inside `src`. Sections are imported through their
  `index.ts` (`@/sections/faq`), never by deep path from outside the folder.
- **Copy and links never live in components.** Strings, labels, image assets go in the section's
  `*.content.ts` (typed, `as const`); shared destinations (the WhatsApp demo link, `#why-speed`, socials)
  in `src/config/site.ts`. A component that contains a sentence or an `href` literal is a defect.
- **Colocate on first write.** A helper, type or style used by one section lives in that
  section's folder. Promote to `src/components/ui` or `src/lib` only when a second section
  imports it; waiting for a second caller is the rule, not the exception.
- **Server by default.** Only components that hold state or run GSAP/motion carry
  `"use client"` (`SiteHeader`, `HeaderThemeSync`, `MobileNav`, `HeroIntro`, `LeadJourney`,
  `StoryScroller`, `QualifyChat`, `RepAlert`, `IndustryTour`, `MetaCompare`, `SpeedRace`,
  `FaqList`, `RevealOnScroll`, `SmoothScrollProvider`). Looping animations share the hooks in
  `src/lib/animations` (`use-in-view`, `use-motion-ok`, `use-hover-focus-pause`, `use-row-swipe`). Never pass a
  function from a server component to a client one — pass data (a `unit: "currency"` string,
  not a formatter).
- **Types:** strict + `noUncheckedIndexedAccess`; `readonly` on content/props interfaces; typed
  routes are on, so every `href` must be a real `Route` (`/`, `#anchor`, or an absolute URL).
- **Numbers** shown on the page come from content files as fixed strings, so server and client
  render the same text; never call `toLocaleString()` without a locale.
- **Derive, don't sync.** Computed values (the race step in `speed-race.ts`) are derived in
  render, not `useEffect` + `setState`; the React Compiler and `react-hooks/set-state-in-effect`
  both assume it.

## Styling — Tailwind v4, CSS-first

- Tokens are the only source of colour, radius, shadow and tracking: add to
  `src/styles/theme.css`, never write a hex value in a component or arbitrary class. The only
  exceptions are places that cannot read CSS variables: `social-image.tsx`, `themeColor` in
  `build-metadata.ts` and `theme_color` in `manifest.ts` (copies of `--color-ink`).
- **Preflight is intentionally not imported.** It changes line-heights and image display and
  breaks parity with the design. `base.css` is the reset. The first line of `globals.css`
  declares layer order (`theme, base, components, utilities`) — without it, `base` is declared
  after `utilities` and its `* { margin: 0; padding: 0 }` silently beats every `p-*`/`m-*`.
- Every `--text-*` size has `line-height: normal`; use `leading-[…]` where the design sets one.
- Breakpoints: `md:`/`lg:` for the design's `min-width` rules; the inclusive custom variants
  `below-lg | below-md` for its `max-width` rules (add one only when the design needs it). They are declared
  widest-first in `utilities.css` on purpose — Tailwind emits variants in declaration order, so
  the narrowest must come last to win. Never use `max-md:` (exclusive; wrong at exactly 768px).
- No `!important` / `!` utilities. Conflicts are resolved with `cn()` (tailwind-merge) or a new
  `Button` variant.
- Never set `transform` via Tailwind on an element `motion` animates (it writes inline
  `transform`); `translate-*` / `rotate-*` are separate CSS properties and are fine.
- Section-owned CSS (`<section>.css`) holds only keyframes (`@theme --animate-*`), section
  gradients (`@utility bg-gradient-<section>`) and pseudo-element styling, and is `@import`ed
  from `globals.css` so it compiles in the same Tailwind graph.
- **Credentials and status labels:** "Meta Partner" and "Official WhatsApp Business API"
  are always a `TrustBadge` (glass pill with the mark), never plain text or a headline. Status
  labels are `Chip` (`accent | amber | heat | done | neutral`); `amber` and `heat` always carry
  the word "Hot". The industry labels are card buttons (`IndustryCard`), not chips. Meta blue
  (`meta-blue`) appears only on Meta's own mark, and `wa-*` only inside the WhatsApp mockups and
  on WhatsApp's own mark. No gradients other than the soft sage radial glows
  (`bg-gradient-<section>` utilities).
- **Font:** DM Sans through `next/font/google` as a variable font with the `opsz` axis (static
  weights render large headings about 12% wider and re-break lines), exposed as
  `--font-dm-sans`. The OG/Twitter images load DM Sans too.
- **Header theming:** every home section carries `data-header-theme` (`Section theme="night|day"`);
  `HeaderThemeSync` (rendered by `SiteHeader`) flips `<html data-header-theme>` as sections cross
  the header line, and the story rewrites its own value as it scrubs night to day. Style the
  header with the `header-day:` variant.

## Animation & Scrolling

- Import GSAP only from `@/lib/animations/gsap` (ESLint blocks `gsap`, `gsap/ScrollTrigger`,
  `@gsap/react` elsewhere); plugins register once there.
- Scroll reveals: `<RevealOnScroll variant="fade-up|scale-up">`. Anything GSAP reveals carries
  `data-reveal` so CSS hides it before hydration (no flash) and gate with
  `gsap.matchMedia(MOTION_OK)` so reduced-motion users see content immediately. Reveals of
  readable or focusable content animate `opacity` only: `autoAlpha` sets `visibility: hidden`,
  which drops the content from the tab order until it scrolls in. `autoAlpha` is fine for the
  above-the-fold hero intro and for `aria-hidden` decorative visuals (the `StoryScroller` stage).
- The story pins with GSAP ScrollTrigger, not CSS `position: sticky`: `body` has
  `overflow-x: hidden`, which makes it the sticky container and the stage would never stick.
- The story pins at every width with motion allowed and enough height (40rem from `lg`, 34rem
  below). Below `lg` the pinned stage puts the copy above the visual (`story-pin-phone:`) and
  StoryScroller fits each visual to the room left. With reduced motion, without scripting, or
  on a shorter screen, the story un-pins and stacks all four beats with their visuals; nothing
  may stay at `autoAlpha: 0`.
- `motion/react` is used only by `MobileNav`; there is no shared preset file.
- **Breakpoint exception:** `MetaCompare` uses `sm:` on purpose (two-column panels from 640px).
  It is the only place that does; everything else is `md:`/`lg:` or `below-lg`/`below-md`.
- Lenis: `SmoothScrollProvider` disables Lenis's own RAF and drives it from GSAP's ticker so
  ScrollTrigger stays in sync. The instance must be read with `useLenis()` from inside
  `<ReactLenis>` — the ref is only populated after a state update, and an effect that reads the
  ref on mount sees `undefined`, which leaves wheel scrolling dead (that bug shipped once). Do
  not add a second RAF loop. Do not import `lenis/dist/lenis.css` (it disables pointer events
  on iframes).
- Programmatic `scrollTo` bypasses Lenis; when testing scrolling, use a real wheel event.

## Accessibility Baseline

Mobile nav is `inert` + `aria-hidden` when closed, and the page behind it is `inert` while it is
open. FAQ triggers have `aria-expanded/controls` with `role="region"` panels. Industry cards and
the Meta toggle are buttons with `aria-pressed`; using one stops its auto-advance. Decorative
emoji, icons and CTA arrows (`CtaContent.arrow`) are `aria-hidden`. One `<h1>`, one `<h2>` per
section, `<h3>` inside.

## SEO

- Metadata: `src/lib/seo/build-metadata.ts` from `siteConfig` (canonical, OG, Twitter, robots
  directives, Google and Bing verification, `en-IN`). Route files in `src/app/` generate the OG/Twitter
  images (1200×630, DM Sans fetched from Google Fonts at build, falls back to the default font),
  manifest, robots and sitemap. The favicon, `icon.svg`, `apple-icon.png` and the manifest PNGs are
  static exports of the design system's **Avatars and app icons** group (sage mark on ink), and the
  wordmark SVGs (DM Sans 600, outlined) of its **Logos** group; replace
  them from there, never redraw them.
- JSON-LD is one `@graph` composed in `page.tsx`: `Organization`, `WebSite`, `WebPage`,
  `SoftwareApplication` from `src/lib/seo/`, plus the section-owned `faq.schema.ts`,
  which reads the same content the page renders. Shared descriptions come from `siteConfig`, so
  schema can never drift from copy.
- `siteConfig.about` holds the plain company facts (summary, audience, languages, India, setup)
  that the Organization/SoftwareApplication JSON-LD and `/llms.txt` read. `/llms.txt`
  (`src/app/llms.txt/route.ts`, built by `src/lib/seo/llms-txt.ts`) is the brief for AI assistants:
  facts, industries and the FAQ, from the same content the page renders. Change the facts there,
  never in the route.
- Sitemap: the home page has no `lastModified` (a build time would claim a change on every
  deploy); legal pages use their printed "Last Updated" date.
- Previews are `noindex` + `Disallow: /` automatically (`VERCEL_ENV !== "production"`).
- `next/image`: use `preload` (not the deprecated `priority`) and a real `sizes`; keep source
  PNGs unchanged — the optimizer serves AVIF/WebP.

## Environment & Deployment

| Variable                                                | Where             | Purpose                                                             |
| ------------------------------------------------------- | ----------------- | ------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                  | Vercel production | Canonical origin for metadata, sitemap, JSON-LD (no trailing slash) |
| `GOOGLE_SITE_VERIFICATION`                              | Vercel production | Optional Search Console token                                       |
| `BING_SITE_VERIFICATION`                                | Vercel production | Optional Bing Webmaster Tools token (`msvalidate.01`)               |
| `VERCEL`, `VERCEL_ENV`, `VERCEL_PROJECT_PRODUCTION_URL` | set by Vercel     | Analytics gating, preview `noindex`, URL fallback                   |

Vercel preset **Next.js**, no `vercel.json`, no custom build settings. `www` ↔ apex redirect is
a Vercel domain setting. After the first production deploy: submit `/sitemap.xml` in Search
Console and run the Rich Results Test.

## Known Placeholders

- **Meta Partner badge:** `TrustBadge` renders a text chip with a mark until the official
  badge file exists.
- **Demo video:** removed; there is no "Watch the demo" link until a real video exists.
- **Testimonials:** not shown; the old quotes are unattributed. Add a quote strip only once they
  are confirmed real.
- Social links (`siteConfig.socials`) are `#`; the footer does not show them, and the
  Organization JSON-LD `sameAs` skips `#` entries. Fill them in `src/config/site.ts` only.

## Development Cycle

1. **Read before writing:** the section folder you are touching, its `*.content.ts`, and the
   matching board in `docs/design/v2/` (desktop and `Mobile*`).
2. **Implement** inside the section folder; add tokens to `theme.css`, not components.
3. **`pnpm format && pnpm check`** — clean, no warnings.
4. **Visual parity:** compare against the design previews at 1440 / 1024 / 768 / 375 for every section
   you touched (tall-viewport screenshots reveal scroll-triggered content).
5. **Interaction pass:** keyboard-only through anything interactive you touched; real wheel
   scroll; zero console errors.
6. **Self-review** with the `code-review` skill; fix findings before reporting.
7. **Commit** only when asked, following Git Workflow below.

## Git Workflow

- `main` is production; Vercel deploys every push to `main` and builds a preview for every
  branch. Feature branches from `main`, descriptive `kebab-case` names.
- **Commit only when asked**, and stage only the files of the change you were asked for.
- Conventional commits: `type(scope): short description`. Types `feat` · `fix` · `refactor` ·
  `style` · `chore` · `docs` · `deps` · `seo` · `perf`. Scopes: a section (`hero`, `faq`,
  `why-speed`, …), `header`, `footer`, `ui`, `styles`, `config`, `seo`, `deps`. Body optional:
  short bullets, one per logical change.
- PR body: why, what, how it was verified (parity widths checked, interaction pass). **Never
  merge a PR unless the user explicitly says to merge that PR**; merging deploys production.

## Definition of Done

1. `pnpm check` and `pnpm build` pass; `/` is still prerendered static (`○ /` in build output).
2. Every touched section matches the design at the four widths.
3. Keyboard-only pass and real wheel scroll work (also with reduced motion emulated); zero console errors locally.
4. No new copy, hrefs or hex values inside components; no new `"use client"` without state or animation.
