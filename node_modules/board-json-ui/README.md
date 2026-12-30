# Board JSON UI

UI skills make Board JSON. Faceboard and Whiteboard can draw the same Board JSON.

## Use the library

Use Node.js 24 or later.

```sh
npm install board-json-ui
```

```js
import { buildKpiPanel } from 'board-json-ui';

const [board] = buildKpiPanel({
  title: 'Today’s weather (sample)',
  primary: { label: 'Temperature', value: 18, unit: '℃', icon: 'sun' },
  secondary: [{ label: 'Rain chance', value: 10, unit: '%' }]
});
```

The library builds Board JSON from your data. It does not run a language model.
It exports six builders: buildKpiPanel, buildComparison, buildTimeSeries,
buildNumericTable, buildProcess, and buildGantt. Each builder returns an array
of Board JSON pages. The local model is only used for development tests.

## Run the test

Use Node.js 24.24.0 on Linux x64. You need a CPU and at least 4 GB of free RAM.

```sh
npm ci --ignore-scripts
npm test
bash fetch-model.sh
npm run poc
```

The first run downloads a 1.12 GB model file. The next run uses the same file. We check the SHA-256 hash of the file each time.

## How it works

1. Read the rules in `SKILL.md`.
2. Read the sample data in `fixtures/appointments.json`.
3. Give the rules and data to a small local model.
4. The model makes Board JSON.
5. Check the raw output with Board JSON 1.0.0 and our tests. We do not fix the output.
6. Save the output and test time in `results/`.

We test zero, two, and three appointments. We run each case twice. We check the text, order, size, position, and number of items.

All sample data is fake. The input includes the number of appointments. The model still makes all parts of the Board JSON. We do not give the expected output to the model.

Use `BOARD_REPEATS=1 npm run poc` for one run per case. Use `BOARD_CASE=empty npm run poc` for a single case.

## Model

- Qwen2.5-1.5B-Instruct-GGUF (Q4_K_M, Apache-2.0)
- Model source: https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF
- Revision: `91cad51170dc346986eccefdc2dd33a9da36ead9`
- SHA-256: `6a1a2eb6d15622bf3c96857206351ba97e1af16c30d7a74ee38970e434e9407e`
- Runtime: node-llama-cpp 3.22.5
- Board JSON: 1.0.0

The model runs on the CPU. It uses no API key. We use temperature 0. A different CPU or runtime can give a different result.

## GitHub Actions

Actions runs the same test on a Linux CPU runner. The workflow caches the model file and checks its hash. The job has a 20-minute time limit. It saves the output and test time for seven days.

Standard GitHub runners are free for public repositories. Model downloads and GitHub caches still have limits.

This is a test only. It does not add a language model to Faceboard or Whiteboard.

## Progress Gantt

The `skills/progress-gantt/SKILL.md` skill makes a progress chart.
It uses a grayish blue theme. Done, active, and pending tasks have different colors.
The NOW line shows the current hour. It does not change the task status.

The model reads the skill and makes the input JSON. A small script makes the
Board JSON pages. The script does the math and keeps the layout the same.
It does not use an API key.

```sh
node skills/progress-gantt/scripts/build.mjs < input.json
npm run poc:gantt
```

The Gantt tests use fake data. They check the model input, the chart data, the
progress, and the time and color of each bar. They also check the Board JSON.
The test saves raw model input and chart pages in `results/progress-gantt/`.

## Process flow

The `skills/process-flow/SKILL.md` skill makes a sequential process diagram
with two to five equal grayish-blue cards and geometric arrows. Explicitly
requested emphasis is independent of progress status. The deterministic
builder wraps text without losing data and supports reusing the process row.

```sh
node skills/process-flow/scripts/build.mjs < input.json
npm run poc:process
```

The fake fixtures test input preservation, schema 1, geometry, colors and
contrast, arrow count and positioning, and Japanese text layout. The model test
saves raw input and generated boards in `results/process-flow/`.

## Time series

The `skills/time-series/SKILL.md` skill presents a conclusion, time-series
evidence, supplied insights and next actions. Dates use true elapsed time.
A deterministic antialiased transparent PNG draws straight segments and round
markers in Board JSON schema 1. Five y-axis grid lines cover constant and
negative values as well as ordinary values. All sample data is invented.

```sh
node skills/time-series/scripts/build.mjs < input.json
npm run poc:time
```

The tests check exact data, date and value geometry, raster alpha and colors,
layout, Japanese wrapping, invalid inputs, and the CLI. CPU model output and
generated boards are saved in `results/time-series/`.

## Conclusion and KPI

The `skills/kpi-panel/SKILL.md` skill makes a conclusion-first slide with
one primary metric, one or two secondary metrics, and optional action cards.
It preserves supplied values and units, supports explicitly requested original
monochrome icons, and fits labels to the deterministic card layout. Icons use
three-times-resolution transparent PNGs for schema 1 compatibility.

```sh
node skills/kpi-panel/scripts/build.mjs < input.json
npm run poc:kpi
```

The tests check exact data preservation, card geometry, optional fields, icons,
Japanese labels, invalid input, and the CLI. All examples use invented data.

## Numeric table

The `skills/numeric-table/SKILL.md` skill makes an editable conclusion-first
numeric table with 2–5 columns, up to six rows subject to the object limit, and
optional insights and actions. Numbers and their column headings share a
common right edge using deterministic Arial-compatible font advances. Explicit
highlights use dark grayish blue; all examples use invented data.

```sh
node skills/numeric-table/scripts/build.mjs < input.json
npm run poc:table
```

The tests check exact data, alignment, highlights, geometry, object capacity,
and the CLI. CPU model evaluation constrains the supplied field shape and item
counts, not the values, and checks raw output against supplied data.

## Item comparison

The `skills/item-comparison/SKILL.md` skill creates an editable horizontal
bar chart comparing two to six categories. Bars use a common zero-based scale;
exact formatted values and units appear just beyond bar ends. Highlighting is
explicit, not inferred. Optional pale cards show supplied insights and next
actions. All fixtures use invented data.

```sh
node skills/item-comparison/scripts/build.mjs < input.json
npm run poc:comparison
```

Tests check proportional geometry, five or six regular axis ticks, zero values, large
numbers, Japanese text, explicit highlighting, and the CLI. CPU model evaluation
checks exact preservation of supplied fields and values.

## License

[MIT](LICENSE).
