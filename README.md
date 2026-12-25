# Bases Auto Row Height

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/mnaoumov) [![GitHub release](https://img.shields.io/github/v/release/mnaoumov/obsidian-bases-auto-row-height)](https://github.com/mnaoumov/obsidian-bases-auto-row-height/releases) [![Obsidian downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fobsidianmd%2Fobsidian-releases%2Fmaster%2Fcommunity-plugin-stats.json&query=%24%5B%27bases-auto-row-height%27%5D.downloads&label=Obsidian%20downloads)](https://community.obsidian.md/plugins/bases-auto-row-height) [![Minimum Obsidian version](https://img.shields.io/github/manifest-json/minAppVersion/mnaoumov/obsidian-bases-auto-row-height?label=Obsidian)](https://github.com/mnaoumov/obsidian-bases-auto-row-height/blob/main/manifest.json) [![CI](https://img.shields.io/github/actions/workflow/status/mnaoumov/obsidian-bases-auto-row-height/ci.yml?branch=main&label=CI)](https://github.com/mnaoumov/obsidian-bases-auto-row-height/actions/workflows/ci.yml) [![Coverage: 100%](https://img.shields.io/badge/coverage-100%25-brightgreen)](https://github.com/mnaoumov/obsidian-bases-auto-row-height)

Adds an Auto row height to Bases table views, so each row grows to fit its content like a Markdown table.

<!-- markdownlint-disable MD033 -->

<a href="https://github.com/mnaoumov/obsidian-bases-auto-row-height/blob/HEAD/images/films/auto-rows.mp4"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/mnaoumov/obsidian-bases-auto-row-height/HEAD/images/films/auto-rows.png"><img src="images/films/auto-rows.gif" alt="A Bases table on Short cuts every long summary off; switched to Auto, each row grows to its content, the summary column then stops at two lines, and a trimmed row expands in place" width="600"></picture></a>

<!-- markdownlint-enable MD033 -->

- **Auto** row height for every Bases table view: each row as tall as its tallest cell, long text wrapped, per view or by default.
- A table that still works like a table: clicks, selection, the arrow keys, PageUp and PageDown land on the row you see.
- Cell height per column: wrap in full, or stop at 1, 2, 3 or 5 lines, with a button that expands a trimmed row.
- A command to toggle Auto, so a hotkey flips the active table without the view options.
- No lock-in: without the plugin, Obsidian reads `rowHeight: auto` as Short, so the base stays valid.

## Quick start

1. Install the plugin from [the official Community Plugins repository](https://community.obsidian.md/plugins/bases-auto-row-height) and enable it.
2. Open a base with a table view, open the view options and set **Row height** to **Auto**.
3. Optionally, open a column's header menu and pick a line count under **Cell height**.

The documentation is an interactive demo vault, with buttons that show each feature for real. You can open it by:

1. [Browsing it online](https://mnaoumov.dev/obsidian-bases-auto-row-height/), with nothing installed.
2. Running the `Bases Auto Row Height: Open demo vault` command, on desktop.
3. Downloading `bases-auto-row-height-demo-vault.zip` from the [Releases](https://github.com/mnaoumov/obsidian-bases-auto-row-height/releases).

## Feature tour

### Auto row height

A Bases table gives every row one fixed height: Short cuts long values off mid-sentence, and Tall wastes space on every short row. **Auto** sizes each row to its tallest cell and wraps long text, and it is saved per view as `rowHeight: auto`. The table keeps working like a table: clicks, selection, the arrow keys, PageUp and PageDown and scrolling follow the real row heights, and a row grows again when an image or other content in it renders after the table.

<!-- markdownlint-disable MD033 -->

<a href="https://github.com/mnaoumov/obsidian-bases-auto-row-height/blob/HEAD/images/screenshots/screenshot-desktop-1.png"><img src="images/screenshots/screenshot-desktop-1.png" alt="Auto: every row is as tall as its content" width="600"></a>

<!-- markdownlint-enable MD033 -->

More: [Auto row height](https://mnaoumov.dev/obsidian-bases-auto-row-height/guides/auto-row-height/)

### Cell height per column

A column can wrap in full or stop at 1, 2, 3 or 5 lines with an ellipsis, chosen from **Cell height** in its header menu and saved per view as `cellLines`. A cell that hides part of its value shows a small expand button in its corner, which shows the whole row until a second click, or Escape, trims it again. The expansion lasts for the session and is never saved.

More: [Cell height](https://mnaoumov.dev/obsidian-bases-auto-row-height/guides/cell-height/)

### Auto by default

The **Auto row height for** setting makes Auto the default: **Views set to Auto or Short** also fits every view on Short, which Obsidian saves as no row height at all, and **Every table view, at least its row height** fits every table view, each row at least as tall as the view's own Short, Medium, Tall or Extra tall height.

More: [Settings](https://mnaoumov.dev/obsidian-bases-auto-row-height/guides/settings/)

### Large tables

A table with more rows than the `maxRows` setting (500 by default) keeps the native layout, because an Auto table lays out every row on every redraw.

More: [Settings](https://mnaoumov.dev/obsidian-bases-auto-row-height/guides/settings/)

## Documentation

- [Documentation](https://mnaoumov.dev/obsidian-bases-auto-row-height/): the demo vault as a website, one guide per feature.
- [Settings](https://mnaoumov.dev/obsidian-bases-auto-row-height/guides/settings/): every setting, by the key it is stored under.
- [Debugging](https://mnaoumov.dev/obsidian-lib/guides/debugging/): debug messages for this plugin (id: `bases-auto-row-height`) are hidden by default.
- [Changelog](https://github.com/mnaoumov/obsidian-bases-auto-row-height/blob/HEAD/CHANGELOG.md)
- [Contributing](https://github.com/mnaoumov/obsidian-bases-auto-row-height/blob/HEAD/CONTRIBUTING.md)
- [Beta versions](https://github.com/mnaoumov/obsidian-bases-auto-row-height/releases): install the latest beta with [BRAT](https://community.obsidian.md/plugins/obsidian42-brat), by clicking [Install via BRAT](https://intradeus.github.io/http-protocol-redirector?r=obsidian://brat?plugin=https://github.com/mnaoumov/obsidian-bases-auto-row-height).

## See also

[My other Obsidian resources](https://mnaoumov.dev/obsidian/)

| Plugin | Features | How `Bases Auto Row Height` differs |
| --- | --- | --- |
| [`Bases Card Wrap`](https://community.obsidian.md/plugins/bases-card-wrap) | wraps or clamps long property values in Bases card views | Same goal as, for a different view: card views only; this plugin sizes table rows |
| [`Bases Style Enhancer`](https://community.obsidian.md/plugins/bases-style-enhancer) | changes the font size of Bases table views | Unrelated to row height; the two can be combined |
| [`Bases Wrap Text`](https://community.obsidian.md/plugins/bases-wrap-text) | a Wrap Text toggle for Bases table views | Same goal as: it wraps within the fixed Medium, Tall or Extra tall height, so every row stays the same height; this plugin gives each row its own height |
| [`Extended Base`](https://community.obsidian.md/plugins/extended-base) | its own table view with per-column wrap, top-aligned cells, transparent background | Same goal as: a replacement view; this plugin keeps the core table view, its editing and its keyboard model |
| [`Nebula Focus`](https://community.obsidian.md/plugins/nebula-focus) | a workspace restyle for Markdown and Bases; compact tables with a content row height; colored tags; inline editing | Covers part of: its row height comes with a whole workspace restyle; this plugin only adds Auto to the core table view and changes nothing else |

Last searched for similar plugins on 2026-11-24.

## Support

<!-- markdownlint-disable MD033 -->

<a href="https://www.buymeacoffee.com/mnaoumov" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="60" width="217"></a>

<!-- markdownlint-enable MD033 -->

### Filing an issue (for AI agents and humans)

Open issues through the [issue forms](https://github.com/mnaoumov/obsidian-bases-auto-row-height/issues/new/choose), not as blank issues.

To report a bug from inside Obsidian, run the `Bases Auto Row Height: Report a bug` command. It opens the bug form with the plugin version, the Obsidian version and your operating system already filled in. `Bases Auto Row Height: Request a feature` opens the feature request form with the plugin version filled in, and `Bases Auto Row Height: Start a discussion` opens a new question in the repository's Discussions.

Filing from the CLI or the API (`gh issue create --body`, or an AI agent filing for you) skips the form, and `gh issue create --template` cannot load an issue form. In that case, open the matching form in [`.github/ISSUE_TEMPLATE/`](https://github.com/mnaoumov/obsidian-bases-auto-row-height/tree/HEAD/.github/ISSUE_TEMPLATE), copy every field as a `### <label>` heading in the form's order, and fill in each one. Always state the plugin version, the Obsidian version and your operating system.

## License

© [Michael Naumov](https://github.com/mnaoumov/)
