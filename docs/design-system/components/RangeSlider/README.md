# RangeSlider
Native range input with a label, a live value pill and min/max under the track.

**Provide:** id, label, min, max, step, default, unit (`count | currency | percent`).

- Track fill uses `accent-fill`; thumb is `surface` with a 2px accent ring; 44px hit area.
- `<label for>` and `aria-valuetext` with the formatted value. Keyboard: arrows step, Page keys ×10.
