# SiteHeader
Fixed header: logo left, a centred glass pill with four section links, and the primary "Book a demo" right.

**Provide:** nothing; links come from `site-header.content.ts` (How it works `#story`, Meta Ads `#meta-loop`, ROI `#roi`, FAQ `#faq`).

- Theme follows the section under it: it reads `data-theme` of the section at the top of the viewport and swaps logo (white/forest) and tokens.
- The link of the section in view gets `aria-current="true"` (solid `surface` fill).
- Below 1024px the pill hides and a 40px menu button opens `MobileNav`. "Book a demo" stays visible at every width.
- Book a demo opens WhatsApp click-to-chat (`siteConfig.links.demo`).
- Removed from the old header: Industry and Features dropdowns, "Start free trial".
