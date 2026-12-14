# Button
Pill-shaped action; `primary` books the demo, `secondary` is a quieter second action, `link` is an inline text action with an arrow.

**Provide:** a label (verb first, sentence case), an `href` (every CTA is a link), optional leading WhatsApp icon when it opens a chat.

- One `of-btn--primary` per view. On night grounds it is white with forest text; on day grounds it is forest with white text (`action`, `on-action`).
- Sizes: `--lg` (52px) hero and closing CTA, default (44px) in sections, `--sm` (36px) header and cards.
- Pair a primary with a `--link` ("See what you're losing →"), not with a second primary.
- Hover: fill shifts to `action-hover`; links turn `accent` and nudge the arrow 3px. Press: scale 0.98.
- Focus: 2px `focus` ring, 2px offset.
- Don't: gradients, shadows on buttons, ALL CAPS labels, "Click here".
