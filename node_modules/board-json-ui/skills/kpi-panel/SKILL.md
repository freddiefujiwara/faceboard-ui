---
name: kpi-panel
description: Present one main KPI (or key fact), one or two supporting metrics, and optional action cards as a grayish-blue Board JSON slide.
---

# Conclusion and KPI (結論・KPI)

Lead with the supplied conclusion and most important metric. Place supporting metrics on the right, and any supplied points or actions at the bottom. Never invent values, status, units, times, conclusions, or actions. Ask for missing required data.

## Input

Make one JSON object with:
- title: supplied conclusion
- subtitle: optional supporting context
- primary: object with label, value (number or exact display string), optional unit, optional condition, optional note, optional icon
- secondary: array of one or two objects with label, value (number or exact display string), optional unit
- actions: optional array of up to two objects with label and detail
- actionHeading: optional section heading (default: ポイント)
- footer: optional supplied note

Copy every supplied label, value, unit and description exactly. Do not shorten or round values. Use the icon only if the user asks for it: "sun" or "trend-up"; omit it otherwise. Icons are original built-in monochrome graphics, not downloaded assets or inferred status. If a label is too long, ask the user to approve shorter wording.

## Output

Run `node skills/kpi-panel/scripts/build.mjs < input.json` from the repository. It returns a one-page 1200 × 675 Board JSON array. Display that page.

The primary card is a slightly deeper grayish blue (#D7E5EE), with a prominent value. Secondary and action cards are pale grayish blue (#E9EFF4). The chart uses dark grayish-blue text (#123449), muted supporting text (#496477), and optional geometric #587E9E icons. The deterministic layout fits text without colliding with the optional icon. Icons are three-times-resolution transparent antialiased PNGs for Board JSON schema 1 compatibility.
