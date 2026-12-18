# Portal Refined

## Everyday changes

Use [andylobban/hermes-portal-refined](https://github.com/andylobban/hermes-portal-refined).
You can work directly on `main` or use a branch and pull request. Follow
the maintainer’s preference for the task. Start from the latest `origin/main`
and preserve any work in progress. Merge a PR only when asked.

Edit `desktop/plugin.js`. Keep the local `plugin.js` symlink out of Git.
Run `node --test` and `git diff --check` before pushing. For visual changes,
check both color modes in Hermes Desktop. Use fictional data in previews.

**Release automation is off.** Ordinary commits, pushes and merges leave the
release version and Marketplace submission alone.

## Release on request

“Create a release” starts with a proposal. Wait for the maintainer to
approve the release notes before publishing on GitHub and submitting the
same commit to the Hermes Marketplace. Honor any limits on that request.
For a draft-only request, stop after sharing the draft.

### Choose the version and source

1. Fetch `origin/main` and tags. Release the changes on `origin/main`.
   Leave uncommitted work and unmerged branches out. If the maintainer
   names a change that is missing from `main`, flag it before publishing.
2. Check `plugin.yaml`, GitHub releases, tags and the latest Portal Refined
   catalog submission. Use the requested version, or bump the patch number
   by default. For example, `0.1.0` becomes `0.1.1`. On a retry, resume the
   same version and commit. Stop if its tag points to a different commit.
3. Read the [Hermes catalog rules](https://github.com/NousResearch/hermes-agent/blob/main/apps/docs/content/en/developer-guide/plugins/catalog-submission.md).
   Find the latest PR for `plugin-catalog/portal-refined.yaml` in
   `NousResearch/hermes-agent`. If a reviewer declined the last submission,
   address the reason before resubmitting.

### Review the release notes with the maintainer

1. Record the proposed `origin/main` SHA. Compare it with the last published
   release, or the last catalog submission if there’s no release yet.
   For a first release with neither, describe what the theme does.
2. Show the proposed version and full draft notes in chat. Describe what
   changed for users and flag any compatibility or setup changes. Ask the
   maintainer what to edit or whether to publish this version as written.
3. **Stop and wait for explicit approval.** The initial release request
   doesn’t count as approval. Apply requested edits and show the revised
   notes for approval. Until then, leave the version, tags, GitHub releases
   and Marketplace PRs untouched.
4. Before publishing, fetch `origin/main` again. If the proposed changes
   or version have changed, refresh the draft and get approval again.

### Publish on GitHub

1. In a clean checkout, update `version` in `plugin.yaml`. Review the README
   and both screenshots.
   Run `node --test`, `git diff --check` and
   `hermes plugins validate . --install-deps`. Resolve failures before publishing.
2. Commit and push the version change to `main`. If the maintainer requested
   a PR or branch protection requires one, use `release/<version>` and wait
   for the approved merge. Never force-push or bypass branch protection.
3. Fetch and verify the exact release commit on `origin/main`. Set `sha` to
   its full 40-character SHA and `version` to the manifest version without
   a leading `v`. Use the same SHA throughout, even if `main` moves.
   Run `gh release create "v$version" --target "$sha" --notes-file "$notes"`
   with `notes` set to a file containing the approved text verbatim. Verify
   the published notes match. Reuse a matching release on retry.

### Submit to the Hermes Marketplace

1. If a Portal Refined PR is open, update its branch and description.
   Otherwise, create a branch in `andylobban/hermes-agent` from the latest
   `NousResearch/hermes-agent` main. After a previous submission merges,
   each update needs a new PR.
2. Change only `plugin-catalog/portal-refined.yaml` in the Hermes checkout.
   Pin `sha`, the README link and both screenshot URLs to the release commit.
   Match the quoted `version` and `requires_hermes` to `plugin.yaml`. Check
   capabilities and known issues against the released code.
3. From the Hermes checkout, validate a clean copy of the theme at that SHA
   with `hermes plugins validate <theme-path> --install-deps --catalog-entry plugin-catalog/portal-refined.yaml`.
   Fix any failure before submitting. Never move a published tag.
4. Push the catalog branch and open or update the upstream PR. Include the
   release link, approved notes, screenshots and validation results. Disclose
   the Portal CSS selectors, native bridge access and any changes to permissions
   or data use. Return both the release and PR links. Report the submission
   as pending until a Hermes maintainer merges it.
