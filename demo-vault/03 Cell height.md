# Cell height

In an Auto table every column wraps in full by default, so one long value makes its whole row tall. **Cell height** lets each column choose how much of its value it shows: wrap in full, or stop at 1, 2, 3 or 5 lines with an ellipsis at the cut. A long description column can then stay short while a title or status column keeps one tidy line, and the table stays easy to scan.

The setting belongs to one column of one table view, and only an Auto table uses it.

## Clamp a column

Open the sample table and limit its `summary` column to two lines:

```codescript-toolkit-button
---
caption: Show at most 2 lines of each summary
---
await require('/demoSetup.ts').setSummaryLines(app, 2);
```

Every long summary now stops after its second line with an ellipsis, and every row is at most two lines tall. Click into a clamped cell to edit it: while you edit, the cell shows its whole value.

## Expand a trimmed row

A clamped cell that hides part of its value shows a small expand button in its bottom corner. Click it (tap it on mobile) to show that whole row in full: every clamped cell of the row shows its complete value, and the rows below move down to make room. Click the button again, or press Escape while it has focus, to trim the row again. The button can also be reached with Tab and pressed with Enter or Space.

A click anywhere else in the cell still selects or edits it as before. The expansion lasts while the table is open and is never written to the base file.

To let the column wrap in full again:

```codescript-toolkit-button
---
caption: Wrap each summary in full
---
await require('/demoSetup.ts').setSummaryLines(app, null);
```

Manual equivalent: open [Projects](<./Materials/01 Auto row height/Projects.base>), right-click the **summary** column header (tap it on mobile), open **Cell height** and pick **2 lines** or **Wrap in full**.

## Where it is stored

The choice is saved in the base file, next to `rowHeight: auto`, as a map from each clamped column to its line count:

```yaml
rowHeight: auto
cellLines:
  note.summary: 2
```

A column the map does not name wraps in full, and **Wrap in full** removes the column from the map. Without the plugin, Obsidian ignores the map, so the base stays valid.
