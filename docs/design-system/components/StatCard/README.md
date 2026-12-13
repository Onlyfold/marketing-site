# StatCard
A big number with an eyebrow label and a one-line caption. The middle card is the feature (ink ground) and carries the rupee figure.

**Provide:** label, value, unit, caption; `feature` for the money card.

- Numbers count up over 1.2s (ease-out) when the card enters the viewport, and re-tween when a slider moves.
- Format through `format-number.ts`: rupees in lakh/crore short form (`₹2.9L`, `₹1.2Cr`), tabular numerals.
