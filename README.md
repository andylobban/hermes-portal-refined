# Portal Refined

A Hermes Desktop theme with a simpler sidebar and more room for conversations.
It keeps Portal’s light and dark colors, places Search above Chats, and moves the
group chat button into the Chats header.

## Install

This version targets Hermes Desktop 1.0.7 or later. It uses the same theme ID
as the original Portal Refined. Install only one version at a time.

1. Save [desktop/plugin.js](desktop/plugin.js) as `plugin.js`. On GitHub,
   click **Download raw file**.
2. Create the folder `~/.hermes/desktop-plugins/theme-portal-refined/` and
   move `plugin.js` into it. If you set `HERMES_HOME`, use that path in place
   of `~/.hermes`.
3. In Hermes Desktop, open **Settings → Appearance → Advanced → Theme**
   and select **Portal Refined**.

If the theme doesn’t appear, open the command palette (⌘K on Mac) and run
**Reload desktop plugins**.

### Install from a Git checkout on macOS

If you already have this branch checked out, you can link its `desktop` folder
instead of copying the file. For a fresh install, run these commands from the
repository root.

```sh
plugins="${HERMES_HOME:-$HOME/.hermes}/desktop-plugins"
mkdir -p "$plugins"
test ! -e "$plugins/theme-portal-refined" && ln -s "$PWD/desktop" "$plugins/theme-portal-refined"
```

Select **Portal Refined** in Appearance. To update a checkout that tracks a
remote branch, run `git pull --ff-only` from the repository root.

## How it works

Portal Refined styles the built-in Search button. Click it in either sidebar
layout, or press ⌘K on Mac. When the sidebar is collapsed or partly open,
Hermes skips the button in the Tab order and hides it from screen readers.

The theme reads connection names and types through the Desktop SDK to draw
the machine icons. If two machines share a name but have different types,
the theme leaves out the icon. It listens for connection changes and uses
the macOS zoom level to keep the sidebar aligned with the window controls.

The theme makes no network requests, writes no files, and runs no shell
commands. Its CSS depends on the Portal layout and may need updates when
Hermes changes that layout.

## Contributing and releases

Make every change on a branch from `main` and open a pull request.
We use `main` for releases. **Release automation is off.** Merging a PR
doesn’t publish the theme or submit it to the Hermes Marketplace.

The maintainer can ask an agent with GitHub access to follow the
[release steps](AGENTS.md#release-on-request). For example, “Prepare the
next patch release of Portal Refined. After I approve the merge, publish
the GitHub release and submit it to the Hermes Marketplace.”

Hermes maintainers review each submission before it appears in the catalog.

## Screenshots

These previews use Hermes Desktop components with a sample conversation and fictional agents. The [cabin photo](https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1250&q=90) comes from Unsplash.

### Light mode

![Portal Refined in light mode with the Chats sidebar, a conversation, and the agent overview](screenshots/portal-refined-light.png)

### Dark mode

![The same conversation and sidebars in Portal Refined’s dark mode](screenshots/portal-refined-dark.png)
