# Release faceboard-ui

1. Merge the release PR and wait for green main CI.
2. Set the next package version. Merge and check CI again.
3. Just before the first CI release, add a GitHub trusted publisher in npm package settings:
   - Owner: freddiefujiwara
   - Repository: faceboard-ui
   - Workflow: publish.yml
   - Environment: leave blank.
   - Allow npm publish.
4. Push the matching version tag, for example v1.0.1, at the green main commit.
5. The publish workflow checks main CI, the tag, tests and the packed package, then publishes directly.
6. Check the new registry version and install it in a clean directory.

No npm token is required in GitHub. The new trusted publisher must complete its first publish within two days. Never tag an already published version.
