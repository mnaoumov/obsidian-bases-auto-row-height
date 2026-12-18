import type { AutoRowHeightScope } from './auto-row-height/auto-row-height-scope.ts';

import { DEFAULT_AUTO_ROW_HEIGHT_SCOPE } from './auto-row-height/auto-row-height-scope.ts';

const DEFAULT_MAX_ROWS = 500;

export class PluginSettings {
  /**
   * Which table views are laid out by content: only those set to Auto, also those on Short (stored as no row
   * height), or every table view, with its own row height as the least height of a row.
   */
  public autoRowHeightScope: AutoRowHeightScope = DEFAULT_AUTO_ROW_HEIGHT_SCOPE;

  /**
   * The most rows a table with the Auto row height may have and still be laid out by its content. A larger
   * table keeps fixed-height rows, because an auto table renders every row.
   */
  public maxRows = DEFAULT_MAX_ROWS;
}
