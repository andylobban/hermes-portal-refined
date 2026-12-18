# Portal Refined

## Work on a branch

Use [andylobban/hermes-portal-refined](https://github.com/andylobban/hermes-portal-refined)
for all work. Start each change, including documentation, on a branch from
the latest `origin/main`. Never commit or push directly to `main`. Open a
pull request and merge only when the maintainer asks.

Treat `main` as the release source. **Automation is off.** A merge alone
does not publish a release or submit anything to the Hermes Marketplace.
If the maintainer enables automatic submission later, a merge to `main`
could send the change for review.

Run `node --test` and `git diff --check` before pushing. For visual changes,
check both color modes in Hermes Desktop. Use fictional data in previews.
Keep the local `plugin.js` symlink out of Git. Edit `desktop/plugin.js`.

## Release on request

Only follow these steps when the maintainer explicitly requests a release
and Marketplace submission. A request to commit, push or merge is separate.

1. Confirm the requested version is newer than the one in `plugin.yaml`
   and check existing tags, releases and catalog PRs. For a patch request,
   increment the last number. On a `release/<version>` branch, update
   `plugin.yaml`, check the README and screenshots, and summarize changes
   since the last submitted commit. Run the tests and
   `hermes plugins validate . --install-deps`. Open the release PR.
2. Once the maintainer authorizes the merge and checks pass, merge the PR.
   Fetch the exact merged commit from `origin/main`. Use its full 40-character
   SHA for the GitHub release and the catalog, even if `main` moves again.
   Use `gh release create "v$version" --target "$sha" --generate-notes`
   in the theme checkout with those values. On retry, reuse a matching
   tag and release. Stop if the tag points elsewhere.
3. Follow the [Hermes catalog rules](https://github.com/NousResearch/hermes-agent/blob/main/apps/docs/content/en/developer-guide/plugins/catalog-submission.md).
   Check for an open Portal Refined submission in `NousResearch/hermes-agent`.
   If one is pending, use its branch. Otherwise, start a new branch in
   `andylobban/hermes-agent` from current upstream `main`.
   If a reviewer declined the previous
   submission, address the reason before resubmitting.
4. Change only `plugin-catalog/portal-refined.yaml` in the Hermes PR. Pin
   `sha`, the README link and both screenshot URLs to the release commit.
   Match the quoted `version` and Hermes requirement to `plugin.yaml`.
   Review capabilities and known issues. From the Hermes checkout, validate
   a clean checkout of the released theme with
   `hermes plugins validate <theme-path> --install-deps --catalog-entry plugin-catalog/portal-refined.yaml`.
5. Push the catalog branch and open or update the PR. Include the release
   link, changes, screenshots and validation results. Disclose the Portal
   CSS selectors, native bridge access and any changes to permissions or
   data use. Return the release and catalog PR links. Report the submission
   as pending until a Hermes maintainer merges it.
