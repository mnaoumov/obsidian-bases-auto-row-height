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

// Isolation: `npx vitest run --project integration-tests:desktop src/auto-row-height/compact-rows.desktop.integration.test.ts`.
//
// The core table sets `--input-height` to the row height on the rows of a Short table only. An Auto table carries
// `mod-multiline`, so its inputs took the app-wide `--input-height`, which is 30px on desktop but the touch size on
// a phone, and a theme may raise it anywhere. A one-line row then came out taller than Short. The test raises the
// app-wide value the way a phone does, so it runs on desktop.

interface RowHeights {
  readonly hasAutoClass: boolean;
  readonly heights: number[];
}

interface TableViewController {
  readonly view: BasesTableView;
}

interface TableViewHost {
  readonly controller: TableViewController;
}

const FOLDER = 'compact-rows';
const BASE_PATH = `${FOLDER}/Table.base`;
const NOTE_COUNT = 3;
const POLL_TIMEOUT_IN_MILLISECONDS = 20_000;
// The touch size a phone gives `--input-height`.
const RAISED_INPUT_HEIGHT = '40px';

describe('compact rows', () => {
  it('keeps a one-line row of an Auto table exactly as tall as a Short row, whatever the app-wide input height', async () => {
    const vaultPath = getTemporaryVault().path;

    async function waitForRows(step: string, isReady: (state: RowHeights) => boolean): Promise<RowHeights> {
      return pollInObsidian({
        poll: readRowHeights,
        timeoutInMilliseconds: POLL_TIMEOUT_IN_MILLISECONDS,
        timeoutMessage: step,
        until: isReady,
        vaultPath
      });
    }

    await evalInObsidian({
      async callback({ app, basePath, folder, inputHeight, noteCount }): Promise<void> {
        activeDocument.body.style.setProperty('--input-height', inputHeight);
        await app.vault.createFolder(folder);
        for (let index = 0; index < noteCount; index++) {
          await app.vault.create(
            `${folder}/Note ${String(index)}.md`,
            '---\nsummary: short\ntags:\n  - one\ndue: 2026-01-01\ncount: 5\ndone: true\nowner: "[[Note 0]]"\n---\n'
          );
        }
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
            '      - tags',
            '      - due',
            '      - count',
            '      - done',
            '      - owner',
            ''
          ].join('\n')
        );
        const file = app.vault.getFileByPath(basePath);
        if (!file) {
          throw new Error(`No ${basePath}.`);
        }
        await app.workspace.getLeaf(false).openFile(file);
      },
      input: { basePath: BASE_PATH, folder: FOLDER, inputHeight: RAISED_INPUT_HEIGHT, noteCount: NOTE_COUNT },
      vaultPath
    });

    try {
      const short = await waitForRows('the Short table', (state) => !state.hasAutoClass && state.heights.length === NOTE_COUNT);
      const shortHeight = Math.max(...short.heights);

      await evalInObsidian({
        callback({ app }): void {
          // eslint-disable-next-line no-restricted-syntax -- A closure runs inside Obsidian, where no cast helper can be imported, and the leaf's `View` shares no members with the Bases view it holds.
          const view = (app.workspace.getMostRecentLeaf()?.view as unknown as TableViewHost).controller.view;
          view.config.set('rowHeight', 'auto');
        },
        vaultPath
      });
      const auto = await waitForRows('the Auto table', (state) => state.hasAutoClass && state.heights.length === NOTE_COUNT);
      expect(auto.heights).toEqual(short.heights.map(() => shortHeight));
    } finally {
      await evalInObsidian({
        async callback({ app, folder }): Promise<void> {
          activeDocument.body.style.removeProperty('--input-height');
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
 * Reads the height of every rendered row of the table in the most recent leaf.
 *
 * @param params - The app.
 * @returns The heights, rounded to whole pixels.
 */
function readRowHeights({ app }: CommonArguments): RowHeights {
  const containerEl = app.workspace.getMostRecentLeaf()?.view.containerEl.querySelector<HTMLElement>('.bases-table-container');
  if (!containerEl) {
    return { hasAutoClass: false, heights: [] };
  }
  return {
    hasAutoClass: containerEl.hasClass('mod-auto-row-height'),
    heights: [...containerEl.querySelectorAll<HTMLElement>(':scope .bases-tbody .bases-tr')].map((el) => Math.round(el.getBoundingClientRect().height))
  };
}
