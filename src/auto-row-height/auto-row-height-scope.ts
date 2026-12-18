/**
 * Which table views are laid out by content.
 *
 * - `autoOnly`: only a view whose Row height is Auto.
 * - `autoOrShort`: also a view on Short. Obsidian stores Short as no row height at all, so this takes every view
 * with no row height too; Medium, Tall and Extra tall keep their fixed rows.
 * - `allTables`: every table view. A view's own row height is then the least height of each of its rows.
 */
export type AutoRowHeightScope = 'allTables' | 'autoOnly' | 'autoOrShort';

/**
 * The scope a fresh install starts with: only views set to Auto, as before the setting existed.
 */
export const DEFAULT_AUTO_ROW_HEIGHT_SCOPE: AutoRowHeightScope = 'autoOnly';

/**
 * The `rowHeight` value that turns the layout on in every scope.
 */
export const AUTO_ROW_HEIGHT = 'auto';

// Short is stored as no value: the key removed, or an empty string written by hand.
const SHORT_OR_AUTO_ROW_HEIGHTS: ReadonlySet<unknown> = new Set(['', AUTO_ROW_HEIGHT, null, undefined]);

/**
 * Tells whether a table view with a stored row height is laid out by content in a scope.
 *
 * @param scope - The scope from the settings.
 * @param rowHeight - The view's stored `rowHeight`: `auto`, a core height, or nothing for Short.
 * @returns Whether the view is laid out by content.
 */
export function isAutoRowHeight(scope: AutoRowHeightScope, rowHeight: unknown): boolean {
  switch (scope) {
    case 'allTables': {
      return true;
    }
    case 'autoOrShort': {
      return SHORT_OR_AUTO_ROW_HEIGHTS.has(rowHeight);
    }
    default: {
      return rowHeight === AUTO_ROW_HEIGHT;
    }
  }
}
