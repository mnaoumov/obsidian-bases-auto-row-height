# Settings

Every setting `Bases Auto Row Height` stores, listed by the **key it is written under in `data.json`** rather than by its display label — that is what you see when you open the file, hit a sync conflict, or read a support thread.

Find them in Obsidian under **Settings → Community plugins → `Bases Auto Row Height`**.

## General

- `autoRowHeightScope`
  - which table views fit their rows to their content, shown in the settings tab as **Auto row height for**. The default is `autoOnly`.
  - `autoOnly`, **Views set to Auto**: only a view whose **Row height** is **Auto**.
  - `autoOrShort`, **Views set to Auto or Short**: also a view on **Short**. Obsidian saves Short as no row height at all, so this also takes every view whose row height was never set. Pick **Medium**, **Tall** or **Extra tall** to keep fixed rows in a view.
  - `allTables`, **Every table view, at least its row height**: every table view. A view's own row height is the least height of each of its rows, and a row grows past it only when its content needs more. A view on Auto has Short as that least height.
  - `maxRows` still applies in every choice, and the **Toggle Auto row height** command still switches the view's own row height, which in `autoOrShort` changes nothing you see on a Short view.
- `maxRows`
  - the most rows a table with the Auto row height may have and still fit its rows to their content, shown in the settings tab as **Maximum rows**. The default is `500`.
  - a table with more rows keeps the fixed Short height, because fitting renders every row at once.

## Try it

### Auto row height for

Switch the sample table to Short and make Short views fit their rows too. The table stays laid out by content, although its row height is Short:

```codescript-toolkit-button
---
caption: Set autoRowHeightScope to autoOrShort and the sample table to Short
---
await require('/demoSetup.ts').setAutoRowHeightScope(app, 'autoOrShort');
await require('/demoSetup.ts').setRowHeight(app, '');
```

Manual equivalent: pick **Views set to Auto or Short** in **Auto row height for**, then set the sample table's **Row height** to **Short**.

When you are done, put both back:

```codescript-toolkit-button
---
caption: Reset autoRowHeightScope and the sample table to Auto
---
await require('/demoSetup.ts').resetAutoRowHeightScope(app);
```

Manual equivalent: pick **Views set to Auto** again, then set the **Row height** back to **Auto**.

### Maximum rows

Set the cap below the six rows of the sample table. The change applies live — the open tables are laid out again, so there is no reload.

```codescript-toolkit-button
---
caption: Set maxRows to 3
---
await require('/demoSetup.ts').setMaxRows(app, 3);
```

Manual equivalent: type `3` into **Maximum rows** in the settings tab.

Open [Projects](<./Materials/01 Auto row height/Projects.base>) now: its rows are all the same height again. When you are done, put the cap back:

```codescript-toolkit-button
---
caption: Reset maxRows to its default
---
await require('/demoSetup.ts').resetMaxRows(app);
```

Manual equivalent: type `500` back into the field.
