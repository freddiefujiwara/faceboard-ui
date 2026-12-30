# Board JSON Core API (01-1A1)

The [Board JSON specification](../README.md) is the source of truth. It supports static `schema: 1` and, since 01-1C, `schema: 2` with the `ellipse` and `polygon` shapes and an optional element `animation` on every element type (invalid animation data fails closed, never dropped). It does not include application transport, persistence, UI, publishing, or runtime dependencies. It is plain browser-compatible ES modules (Node.js 24+ for tests).

## Browser entry point

`src/index.mjs` is the ESM entry. Distribution must preserve relative imports from the same commit, with no mutable `latest` URL or runtime data included. A preview build can place the full `src/*.mjs` set under `versions/<commit>/`. No bundle is required. Use only trusted library versions; Board JSON itself is data, not code.

```js
import { parseBoard, prepareBoard, renderBoard } from './src/index.mjs';

const board = parseBoard(jsonText);
const scene = await prepareBoard(board);
const canvas = document.querySelector('canvas');
renderBoard(canvas, scene, {
  width: canvas.clientWidth,
  height: canvas.clientHeight,
  pixelRatio: window.devicePixelRatio,
});
```

### Contract

- `boardDimensions(board)` returns the authored width and height. `fitViewport(width, height, dimensions)` returns `{scale, left, top}` without rotation or distortion. CSS sizing belongs to the host. `renderBoard` fills the full backing store, clips content to the logical board and returns that transform; the host can position an overlay or selectable text with it.
- `validateBoard(board)` validates and returns a new canonical object (`schema` 1 or 2 is preserved), keeping the current default values and field ordering; `parseBoard(text)` parses and validates JSON. They never access the DOM/network/storage. Invalid schema, duplicate ID, malformed shape or oversized/invalid data URL is rejected. Base64 payloads must consist of complete four-character groups with at most two terminal padding characters; image decoding and MIME-content validity remain the responsibility of `prepareBoard`. Other schemas fail closed. Schema 2 objects are the v1 types plus `ellipse`/`polygon` (canonical order `id, type, x, y, w, h, color, text[, points][, src][, animation]`); v1 boards still reject the new types. A schema 2 `animation` is normalized by `normalizeAnimation` (see `docs/animation.md`) and the board-wide image budget charges every authored keyframe `src` occurrence, repeats included, up to 2,000,000 characters with at most 16 `src` keyframes per image element; re-validating the canonical form is idempotent. V1 unknown fields retain the existing canonicalization behavior (only recognized fields persist).
- `prepareBoard(board, {loadImage}?)` validates, decodes unique embedded images (including every keyframe image an element can switch to) and resolves `{board, dimensions, images}`. It does not mutate or display anything; a rejected decode leaves the old screen unchanged. `loadImage` is a trusted caller-injected function for tests, **not** Board JSON data. The caller prevents stale asynchronous loads from replacing a newer screen, and should cache prepared scenes when displaying the same board repeatedly.
- `renderBoard(canvas, prepared, {width, height, pixelRatio, style, elapsedMs}?)` paints the prepared scene synchronously in array order (ellipse/polygon via `drawShape` from `src/shapes.mjs`). `elapsedMs` is the explicit animation playback position and defaults to 0, the static t=0 appearance; invalid values are rejected and the host owns timers/UI. Animated elements are drawn under their evaluated transform, and image elements draw the evaluated keyframe image. `width`/`height` default to CSS client dimensions; pixel ratio defaults to `devicePixelRatio` (or 1). Canvas buffer size is bounded at 32M pixels / 16,384 per side. Supply a dedicated clean Canvas 2D context (no pre-existing clip, alpha or composite state). Whole viewport background and aspect-fit are explicit. It uses plain text, not HTML. Images always decode before painting.
- Default static appearance: Whiteboard-like radius 14, line width 4, Arial/sans-serif bold, white background; configurable trusted renderer options preserve other styles (`rectRadius`, `lineWidth`, `fontFamily`, `fontWeight`, `lineHeight`, `background`). Exact font glyph rasterization/wrapping can vary between the legacy Fabric and new native Canvas renderers. Whiteboard integration must visually compare representative boards and retain its text editing overlay; Faceboard should compare existing layouts. Faceboard's legacy per-image cap of 2M characters exceeds the v1 common specification's 120K per image; this difference must be explicitly resolved at integration, not silently truncated.

## Extension handoff

- Duet (01-1A2): isolate ellipse and polygon validation/drawing in `src/shapes.mjs`, tests in `test/shapes.test.mjs`. Base validation helper `normalizeObjectBase(object, types)` is available in `src/validation.mjs`; `drawObject` in `src/renderer.mjs` paints a primitive in logical coordinates. Integrate once on the shared base branch, then add the schema 2 dispatch and tests. Do not loosen v1 limits or silently accept unsupported animations.
- 01-1C shapes side (Duet): done — schema 2 dispatch in `validateBoard`, `drawObject` delegation, shape exports in `src/index.mjs`, and all unit tests in the CI coverage gate.
- 01-1C animation side (Muse): done — `normalizeAnimation` registration in `validateBoard` with the authored-occurrence image budget, keyframe image pre-decode in `prepareBoard`, `elapsedMs` evaluation in `renderBoard`/`drawObject`, animation exports in `src/index.mjs`, and real-Chromium pixel checks for rotation, image switching, blink scaling and t=0. Whiteboard/Faceboard adoption (including Whiteboard PPT/image export at t=0) is a later distinct task that depends on this common renderer being merged and reviewed.
- Muse (01-1A3): isolate v2 keyframe validation, time evaluation and transforms in `src/animation.mjs`, tests in `test/animation.test.mjs`. Images need the same embedded-image validator, a predecoded image source map including frames, time-zero evaluation, and context save/restore. Use explicit elapsed time; the common library must not manage UI or playback timers. Integration of the two extensions must coordinate the shared validation/renderer entry points, retain rejected unsupported schema until all supported cases are ready, and include common limits specified in the README.
- Muse (01-2A): independent delivery/build files; do not overwrite `src` or `test`. Build the same committed ESM tree; include only synthetic demonstration data. Source code and documentation are public, whereas the user's live boards are not a deployment artifact.

## Verification

```sh
node --test --experimental-test-coverage --test-coverage-include='src/*.mjs' --test-coverage-lines=100 --test-coverage-functions=100 --test-coverage-branches=100 test/core.test.mjs test/shapes.test.mjs test/animation.test.mjs
CHROMIUM_PATH=/path/to/chromium node --test test/browser.test.mjs
```

Browser check: actual Canvas pixels for all static primitives, schema 2 ellipse/polygon and animation (rotation, image switching, blink scaling, t=0 static state), layer ordering, plain-text handling, image decode failure without screen mutation, portrait/landscape fit and high DPI. v1 static integration in Whiteboard and Faceboard is a later distinct task; this library alone does not modify either application.
