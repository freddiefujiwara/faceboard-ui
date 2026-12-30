---
name: process-flow
description: Create a grayish-blue sequential process diagram as Board JSON. Use for workflows, procedures, or migration steps with two to five stages.
---

# Process flow (プロセス・流れ)

Make a left-to-right diagram of 2–5 sequential steps. Preserve the supplied facts and sequence. Ask for missing information; do not invent steps, split one without approval, or mark a step important unless the user explicitly requests emphasis.

## Input

Make one JSON object:
- title: overall title
- steps: ordered array of 2–5 objects with title, detail, highlight
- highlight: boolean; false by default, true only for explicitly emphasized steps
- subtitle and note: optional plain text supplied by the user

Copy the titles and details exactly, without translation or shortening. Use single-line input strings; the builder handles wrapping. If a string exceeds the layout capacity, ask the user to approve a shorter label. Do not hide text.

## Output

Run `node skills/process-flow/scripts/build.mjs < input.json` from the repo. It returns a JSON array with one landscape Board JSON schema 1 page. Display that page. The exported `buildProcessRow` helper also supports embedding the same process row in another board; supply valid bounds and a unique ID prefix.

Use a 1200 × 675 canvas. The builder numbers the cards 01 onward, with equal widths and gaps. Headings use 21px dark grayish blue (#123449), details use 14px muted grayish blue (#496477), and cards are pale blue (#E9EFF4). Explicit emphasis uses a dark card (#283F55) and white text; it does not imply progress. Right-facing geometric arrows (#587E9E) use a transparent internal PNG and are centered in each gap. Never use a text glyph as an arrow.
