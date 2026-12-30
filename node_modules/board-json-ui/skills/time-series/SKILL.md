---
name: time-series
description: Make a grayish-blue time-series line chart in Board JSON, with a conclusion, data evidence, supplied insights and next actions.
---

# Time series (時系列の推移)

Show the conclusion first, then the measured change, then insights and next actions. Do not invent conclusions, dates, numbers, units, insights, or actions. Use only the user's approved text and data. Ask for missing fields.

## Input

Create one JSON object with these keys:
- title: the supplied conclusion
- subtitle: optional context
- heading: series name
- unit: measurement unit
- points: 2–100 ordered objects, each with date (YYYY-MM-DD) and value (number)
- insights: one or two supplied insight sentences
- actions: one or two supplied action sentences
- note: optional supplied footer text

Copy all supplied values exactly. Do not adjust, round, reorder, or interpolate points. Keep dates strictly increasing; ask about duplicates or invalid dates. Use one-line text inputs; the builder handles wrapping. If text is too long, ask the user for a shorter wording. Never silently hide information.

## Output

Run `node skills/time-series/scripts/build.mjs < input.json` from the repo. It returns a one-page Board JSON array. Display the page. The script uses actual elapsed days for x coordinates, a five-line y grid, exact endpoints, round point markers, and straight line segments in #446C89. The chart is a transparent antialiased 3× PNG for schema 1 compatibility. Pale grayish-blue cards below show the supplied insights and next actions. No extrapolation or smoothing changes the underlying data.
