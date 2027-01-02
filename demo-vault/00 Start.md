# Start here

This is an [Obsidian](https://obsidian.md/) vault that documents the [Bases Auto Row Height](https://github.com/mnaoumov/obsidian-bases-auto-row-height/) plugin by demonstrating it. Every feature has a note that says what it does and why you would want it, and a button you can press to watch it happen.

`Bases Auto Row Height` adds **Auto** to the Row height of a Bases table view. With it, each row grows to fit its content, the way a row of a Markdown table does, instead of every row sharing one fixed height and cutting long text off.

## Your first minute

Below this paragraph is a **code button** — a captioned rectangle. It is not a picture of a button: **clicking it runs the code**, and the result appears underneath it. The `</>` toggle beside the caption reveals the code it runs, so nothing here is a black box.

```codescript-toolkit-button
---
caption: Open the sample base
---
await require('/demoSetup.ts').openSampleBase(app);
```

The table that opens has short rows for short summaries and tall rows for long ones, each wrapped in full.

Every button in this vault also states its **manual equivalent**, so you learn the real steps rather than depending on the buttons. This one is: open [Projects](<./Materials/01 Auto row height/Projects.base>).

## Features

| Note | What it covers |
| --- | --- |
| [01 Auto row height](<./01 Auto row height.md>) | Turning Auto on for a table view, and what changes when it is on. |
| [02 Settings](<./02 Settings.md>) | Every setting, by the key it is stored under in `data.json`. |
| [03 Cell height](<./03 Cell height.md>) | Letting one column wrap in full while another stops at a few lines. |

## Materials

`Materials/` holds the notes the walkthroughs operate on, so you never have to build a fixture to see a feature working.
