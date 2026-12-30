# Pages preview: SHA-pinned versions

`scripts/build-pages.mjs` publishes `versions/<full-commit-sha>/` for the
current commit and carries every previously published version forward, so
SHA-pinned URLs keep working after the next deploy replaces the Pages
artifact. `versions.json` lists all published SHAs (current first).

## Manifest integrity

Each version's `manifest.json` lists its `files` and, since 01-2B, `hashes`:
the sha256 of every listed file except `manifest.json` itself. Versions
published before 01-2B have no `hashes`; they are still carried forward
unchanged (byte-for-byte), but every listed file must be present.

## Fail closed on deploy

On a deploy run (push to `main` / `workflow_dispatch`, never on PRs) the build
first fetches the published site. Each request has a timeout
(`BOARD_JSON_FETCH_TIMEOUT_MS`, default 15000 ms).

| Situation | Result |
| --- | --- |
| `versions.json` returns 404 (first deploy, no index yet) | start with no previous versions |
| `versions.json` non-404 error, timeout or network error | build fails |
| malformed `versions.json` or an invalid SHA in it | build fails |
| a listed version's manifest or file is missing/unreadable | build fails |
| manifest `commit` mismatch, unsafe/duplicate path, missing `index.mjs` | build fails |
| `hashes` present but malformed, or a file's sha256 mismatches | build fails |

A failed build means the deploy job does not run, so the site currently
published (with all of its old versions) stays in place. Re-run the workflow
once the cause is fixed. There is no retention limit yet: no published
version is ever removed by the build (removal is a separate decision).
