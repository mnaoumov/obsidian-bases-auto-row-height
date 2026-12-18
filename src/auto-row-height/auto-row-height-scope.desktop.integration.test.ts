import type { BasesTableView } from '@obsidian-typings/obsidian-public-latest';
import type { CommonArguments } from 'obsidian-integration-testing';

import {
  evalInObsidian,
  pollInObsidian
} from 'obsidian-integration-testing';
import { getTemporaryVault } from 'obsidian-integration-testing/vitest-global-setup-plugin';
import {
  describe,
  expect,
  it
} from 'vitest';

import type { AutoRowHeightScope } from './auto-row-height-scope.ts';

// Isolation: `npx vitest run --project integration-tests:desktop src/auto-row-height/auto-row-height-scope.desktop.integration.test.ts`.

interface TableState {
  readonly hasAutoClass: boolean;
  readonly minRowHeight: number;
  readonly renderedRowCount: number;
  readonly rowHeightCount: number;
  readonly viewRowHeight: number;
}

interface TableViewController {
  readonly view: BasesTableView;
}

interface TableViewHost {
  readonly controller: TableViewController;
}

const FOLDER = 'auto-row-height-scope';
const BASE_PATH = `${FOLDER}/Table.base`;
const NOTE_COUNT = 40;
const POLL_TIMEOUT_IN_MILLISECONDS = 20_000;
const PLUGIN_ID = 'bases-auto-row-height';

describe('auto row height scope', () => {
  it('lays out a Short table only from autoOrShort on, and a Tall one from allTables on, with Tall as the least row height', async () => {
    const vaultPath = getTemporaryVault().path;

    async function waitForTable(step: string, isReady: (state: TableState) => boolean): Promise<TableState> {
      return pollInObsidian({
        poll: readTableState,
        timeoutInMilliseconds: POLL_TIMEOUT_IN_MILLISECONDS,
        timeoutMessage: step,
        until: isReady,
        vaultPath
      });
    }

    await evalInObsidian({
      async callback({ app, basePath, folder, noteCount }): Promise<void> {
        await app.vault.createFolder(folder);
        for (let index = 0; index < noteCount; index++) {
          // Every fourth note has a summary long enough to wrap past a Tall row in a 220px column.
          const words = Array.from({ length: index % 4 === 0 ? 120 : 1 }, (_, index_) => `word${String(index_)}`).join(' ');
          await app.vault.create(`${folder}/Note ${String(index).padStart(2, '0')}.md`, `---\nsummary: ${words}\n---\n`);
        }
        // No `rowHeight`: the view is on Short.
        await app.vault.create(
          basePath,
          [
            'filters:',
            '  and:',
            `    - file.inFolder("${folder}")`,
            '    - file.ext == "md"',
            'views:',
            '  - type: table',
            '    name: Table',
            '    order:',
            '      - file.name',
            '      - summary',
            '    sort:',
            '      - property: file.name',
            '        direction: ASC',
            '    columnSize:',
            '      note.summary: 220',
            ''
          ].join('\n')
        );
        const file = app.vault.getFileByPath(basePath);
        if (!file) {
          throw new Error(`No ${basePath}.`);
        }
        await app.workspace.getLeaf(false).openFile(file);
      },
      input: { basePath: BASE_PATH, folder: FOLDER, noteCount: NOTE_COUNT },
      vaultPath
    });

    try {
      await waitForTable('the Short table in the native layout', (state) => !state.hasAutoClass && state.renderedRowCount > 0);

      await setScope(vaultPath, 'autoOrShort');
      const short = await waitForTable('the Short table laid out by content', (state) => state.hasAutoClass && state.renderedRowCount === NOTE_COUNT && state.rowHeightCount > 1);
      expect(short.minRowHeight).toBeGreaterThanOrEqual(short.viewRowHeight - 1);

      await setRowHeight(vaultPath, 'tall');
      await waitForTable('the Tall table in the native layout under autoOrShort', (state) => !state.hasAutoClass && state.renderedRowCount < NOTE_COUNT);

      await setScope(vaultPath, 'allTables');
      const tall = await waitForTable('the Tall table laid out by content', (state) => state.hasAutoClass && state.renderedRowCount === NOTE_COUNT && state.rowHeightCount > 1);
      // The view's own Tall height is the least height of every row, and the long summaries grow past it.
      expect(tall.minRowHeight).toBeGreaterThanOrEqual(tall.viewRowHeight - 1);
      expect(tall.minRowHeight).toBeLessThanOrEqual(tall.viewRowHeight + 1);

      await setScope(vaultPath, 'autoOnly');
      await waitForTable('the Tall table back in the native layout', (state) => !state.hasAutoClass && state.renderedRowCount < NOTE_COUNT);
    } finally {
      await setScope(vaultPath, 'autoOnly');
      await evalInObsidian({
        async callback({ app, folder }): Promise<void> {
          app.workspace.getMostRecentLeaf()?.detach();
          const folderFile = app.vault.getFolderByPath(folder);
          if (folderFile) {
            await app.fileManager.trashFile(folderFile);
          }
        },
        input: { folder: FOLDER },
        vaultPath
      });
    }
  });
});

/**
 * Reads the layout of the table in the most recent leaf.
 *
 * @param params - The app.
 * @returns The state.
 */
function readTableState({ app }: CommonArguments): TableState {
  const leafView = app.workspace.getMostRecentLeaf()?.view;
  const containerEl = leafView?.containerEl.querySelector<HTMLElement>('.bases-table-container');
  if (!leafView || !containerEl) {
    return { hasAutoClass: false, minRowHeight: 0, renderedRowCount: 0, rowHeightCount: 0, viewRowHeight: 0 };
  }
  // eslint-disable-next-line no-restricted-syntax -- A closure runs inside Obsidian, where no cast helper can be imported, and the leaf's `View` shares no members with the Bases view it holds.
  const view = (leafView as unknown as TableViewHost).controller.view;
  const heights = [...containerEl.querySelectorAll<HTMLElement>(':scope .bases-tbody .bases-tr')].map((el) => Math.round(el.getBoundingClientRect().height));
  return {
    hasAutoClass: containerEl.hasClass('mod-auto-row-height'),
    minRowHeight: heights.length > 0 ? Math.min(...heights) : 0,
    renderedRowCount: heights.length,
    rowHeightCount: new Set(heights).size,
    viewRowHeight: Math.round(view.getRowBaseHeight() * view.getRowHeightMult())
  };
}

async function setRowHeight(vaultPath: string, rowHeight: string): Promise<void> {
  await evalInObsidian({
    callback({ app, rowHeight: value }): void {
      // eslint-disable-next-line no-restricted-syntax -- A closure runs inside Obsidian, where no cast helper can be imported, and the leaf's `View` shares no members with the Bases view it holds.
      const view = (app.workspace.getMostRecentLeaf()?.view as unknown as TableViewHost).controller.view;
      // The view-options menu writes the same key the same way.
      view.config.set('rowHeight', value);
    },
    input: { rowHeight },
    vaultPath
  });
}

async function setScope(vaultPath: string, scope: AutoRowHeightScope): Promise<void> {
  await evalInObsidian({
    async callback({ app, lib: { waitUntil }, pluginId, scope: value }): Promise<void> {
      const SETTING_NAME = 'Auto row height for';
      app.setting.open();
      app.setting.openTabById(pluginId);
      function findSelect(): HTMLSelectElement | null {
        const item = [...app.setting.containerEl.querySelectorAll('.setting-item')]
          .find((el) => el.querySelector('.setting-item-name')?.textContent === SETTING_NAME);
        return item?.querySelector('select') ?? null;
      }
      await waitUntil({ predicate: () => findSelect() !== null, timeoutInMilliseconds: 5000 });
      const selectEl = findSelect();
      if (!selectEl) {
        throw new Error(`No ${SETTING_NAME} dropdown.`);
      }
      selectEl.value = value;
      selectEl.dispatchEvent(new Event('change'));
      app.setting.close();
    },
    input: { pluginId: PLUGIN_ID, scope },
    vaultPath
  });
}
