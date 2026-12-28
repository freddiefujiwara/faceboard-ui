# Release faceboard-ui

1. Merge the release PR and wait for green main CI.
2. Set the package version for the next release.
3. In npm package settings, add a GitHub trusted publisher:
   - Owner: freddiefujiwara
   - Repository: faceboard-ui
   - Workflow: publish.yml
   - Environment: npm-publish
   - Allow staging only.
4. In GitHub Actions, run the publish workflow on main with the same version.
5. Review the staged package on npmjs.com and approve with 2FA.
6. Check the registry version and install it in a clean directory.

Do not publish on a PR or ordinary merge. No npm token is required in GitHub.
Do not stage a version that has already been published.
