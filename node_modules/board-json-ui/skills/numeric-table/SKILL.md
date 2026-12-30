---
name: numeric-table
description: Create a conclusion-first numeric comparison table as editable Board JSON, with exact right-aligned numeric columns and optional insights and next actions.
---

# Numeric table (数字の一覧表)

Present the supplied conclusion and numbers in a compact comparison table. Do not invent values, highlights, formulas, insights, or actions. Do not infer that high or low numbers are good or bad.

## Input

Create one JSON object:
- title: supplied conclusion
- subtitle: optional context
- columns: 2–5 ordered objects with label and type ("text" or "number")
- rows: 1–6 ordered arrays; each row has exactly one value per column. Use exact display strings for formatted numbers, units, decimal places, and thousands separators; numeric values are also accepted.
- highlights: optional array of explicit numeric cell positions, with zero-based row and column integers
- insight: optional supplied interpretation
- action: optional supplied action
- footer: optional note or formula

Copy all data and labels exactly. Do not round, calculate, reorder, duplicate, or omit values. A highlight is only an explicit instruction, not inferred from a threshold. If the content cannot fit the layout or the Board JSON object limit, ask the user to approve fewer rows/columns per page or shorter wording.

## Output

Run `node skills/numeric-table/scripts/build.mjs < input.json`. It returns a one-page 1200 × 675 Board JSON array. Display the page.

Header uses #D7E5EE; fine grid lines use #DCE5EB. Text cells are left-aligned. Numeric columns, including headers, use one exact right anchor derived from Arial-compatible 600-weight glyph advances and kerning. Text remains editable; no leading spaces or rasterized text. A custom host can supply a measurement callback for its actual font. Explicit highlighted numeric values use #123449; other numeric values use #65798A. Optional cards below use #E9EFF4 with a geometric arrow when both are present.
