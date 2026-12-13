# MobileNav
Full-screen menu on night ground, opened by the header's menu button below 1024px.

- Large 26px links with hairline rules, then the primary CTA and the two trust badges.
- `inert` + `aria-hidden` when closed; focus moves to the first link on open and back to the menu button on close; Escape closes.
- Opens with a 240ms fade + 12px slide down; reduced motion: no slide.
