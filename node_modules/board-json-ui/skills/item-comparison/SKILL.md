---
name: item-comparison
description: Make a conclusion-first horizontal bar chart comparing categories as editable Board JSON, with optional explicit emphasis, insights and next actions.
---

# Item comparison (項目の比較)

Compare 2–6 categories using a shared zero-based scale. Put the actual value just after each bar, not in a separate value column. Keep the order and data supplied by the user. Never invent values, highlights, conclusions, or suggestions.

## Input

Make one JSON object:
- title: supplied conclusion
- subtitle: optional context
- unit: measurement unit, supplied by the user
- items: ordered array of 2–6 objects with label, value and optional highlight (boolean)
- insight: optional supplied interpretation
- action: optional supplied next action
- footer: optional supplied note

Use non-negative numeric values, or exact numeric display strings with optional thousands separators and decimal places. Copy provided strings exactly. Do not compute a new value, reorder categories, or infer that higher/lower is better. Only set highlight when explicitly instructed. Omit it otherwise. Ask for any missing required data or a shorter approved label if the layout cannot fit.

## Output

Run `node skills/item-comparison/scripts/build.mjs < input.json`. It returns a one-page 1200 × 675 Board JSON array. Display the page.

Bars are native editable rectangles, using a regular five- or six-tick grid beginning at zero. All lengths are proportional to the actual numeric value. Zero is shown as zero with no artificial bar. Ordinary bars are #A4BBCA, explicitly highlighted bars #446C89. Values sit beside bar ends with their units and do not clip; category labels can wrap to two lines. Optional insight and action cards are pale grayish blue with a geometric arrow linking them when both are present.
