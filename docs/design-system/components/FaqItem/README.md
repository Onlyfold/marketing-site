# FaqItem
Accordion card: question as a button, plus-icon that turns into a filled ×, answer that expands with a height animation.

**Provide:** question, answer (one or two sentences; keep legal caveats).

- `aria-expanded` / `aria-controls`; answer is `role="region"`. Several can be open at once. First item open on load.
- Answers stay in the page HTML for SEO and for the FAQ schema.
