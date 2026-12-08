/**
 * @file
 *
 * Records the README's hero film: the demo vault's sample table on Short, cutting every long summary off,
 * switched to Auto so each row grows to its content, its `summary` column then stopped at two lines, and a
 * trimmed row expanded in place from the toggle in its corner.
 *
 * It writes PNG frames and a manifest into `demo-films/auto-rows/` through `startFilm()`, and
 * `npm run capture:films` then encodes them into `images/films/` with `encode-demo-films`. The frames are
 * ignored by git; the GIF, the MP4 and the poster are committed.
 *
 * **The film ends on the frame it began with**, so the GIF does not jump when it repeats: the last step puts
 * the table back on Short and shoots. `encode-demo-films --loop=fail` refuses the film otherwise.
 *
 * Excluded from `npm run test:integration` by its file name, and routed by file to the
 * `capture-films:desktop` project in `scripts/vitest-config.ts`.
 */

import { startFilm } from '@mnaoumov/obsidian-dev-toolkit/demo-films/film-recorder';
import { join } from 'node:path';
import process from 'node:process';
import {
  applyObsidianTheme,
  buildDemoVaultPopulate,
  captureObsidianScreenshot,
  evalInObsidian,
  pollInObsidian,
  readPngDimensions
} from 'obsidian-integration-testing';
import { getTemporaryVault } from 'obsidian-integration-testing/vitest-global-setup-plugin';
import {
  beforeAll,
  describe,
  expect,
  it
} from 'vitest';

interface TableState {
  readonly distinctHeightCount: number;
  readonly expandedRowCount: number;
  readonly isAuto: boolean;
  readonly rowCount: number;
  readonly toggleCount: number;
}

/**
 * The README film shape: 1200x720 CSS pixels, shown at width 600.
 */
const WIDTH_IN_PIXELS = 1200;
const HEIGHT_IN_PIXELS = 720;

const FILMS_DIRECTORY = join(process.cwd(), 'demo-films');
const FILM_NAME = 'auto-rows';

const DEMO_VAULT_PATH = join(process.cwd(), 'demo-vault');
const SAMPLE_BASE_PATH = 'Materials/01 Auto row height/Projects.base';
const SAMPLE_ROW_COUNT = 6;
const CLAMPED_LINE_COUNT = 2;

const TOGGLE_SELECTOR = '.bases-auto-row-height-cell-toggle';

/**
 * A render settle: a poll can say the state behind a frame has arrived, never that its pixels have.
 */
const SETTLE_DELAY_IN_MILLISECONDS = 900;

const WAIT_TIMEOUT_IN_MILLISECONDS = 60_000;

beforeAll(async () => {
  const vault = getTemporaryVault();

  // Only the `Materials/` fixtures: the sample base and the six notes it lists.
  const demoVaultFiles = buildDemoVaultPopulate({ demoVaultPath: DEMO_VAULT_PATH });
  vault.populate(Object.fromEntries(Object.entries(demoVaultFiles).filter(([path]) => path.startsWith('Materials/'))));
  await vault.syncToDevice();

  await applyObsidianTheme({ theme: 'dark', vaultPath: vaultPath() });

  await evalInObsidian({
    async callback({ app, basePath, lib: { waitUntil } }): Promise<void> {
      await waitUntil({
        message: 'the sample base to appear in the vault',
        predicate: () => Boolean(app.vault.getFileByPath(basePath)),
        timeoutInMilliseconds: 12_000
      });
      // The table is the subject, so it gets the whole window.
      app.workspace.leftSplit.collapse();
      app.workspace.rightSplit.collapse();
    },
    input: { basePath: SAMPLE_BASE_PATH },
    vaultPath: vaultPath()
  });
});

describe('desktop demo film', () => {
  it('auto-rows - Short to Auto, a clamped column, an expanded row', async () => {
    await setView('', null);
    await waitForTable('the sample table on Short', (state) => !state.isAuto && state.distinctHeightCount === 1);

    const film = await startFilm({ filmsFolder: FILMS_DIRECTORY, name: FILM_NAME, theme: 'dark' });

    await film.shot(await shoot(), { caption: 'Short rows cut every long value off', hold: 1.5 });

    await setView('auto', null);
    await waitForTable('the sample table on Auto', (state) => state.isAuto && state.distinctHeightCount > 1);
    await film.shot(await shoot(), { caption: 'Auto: each row grows to fit its content', hold: 2 });

    await setView('auto', CLAMPED_LINE_COUNT);
    await waitForTable('the summary column stopped at two lines', (state) => state.isAuto && state.toggleCount > 0);
    await film.shot(await shoot(), { caption: 'Or stop a column at 2 lines', hold: 1.5 });

    await expandFirstTrimmedRow();
    await waitForTable('a trimmed row expanded', (state) => state.expandedRowCount > 0);
    await film.shot(await shoot(), { caption: 'Expand a trimmed row in place', hold: 1.5 });

    await setView('', null);
    await waitForTable('the sample table back on Short', (state) => !state.isAuto && state.distinctHeightCount === 1);
    await film.shot(await shoot(), { caption: 'Short rows cut every long value off', hold: 0.5 });

    const manifest = await film.finish();
    expect(manifest.frames).toHaveLength(5);
  });
});

/**
 * Clicks the expand toggle of the first trimmed cell, as a click on it does.
 */
async function expandFirstTrimmedRow(): Promise<void> {
  await evalInObsidian({
    callback({ app, toggleSelector }): void {
      const toggleEl = app.workspace.getMostRecentLeaf()?.view.containerEl.querySelector<HTMLElement>(toggleSelector);
      if (!toggleEl) {
        throw new Error('No trimmed cell shows an expand toggle.');
      }
      toggleEl.click();
    },
    input: { toggleSelector: TOGGLE_SELECTOR },
    vaultPath: vaultPath()
  });
}

async function settle(): Promise<void> {
  await evalInObsidian({
    async callback({ settleDelayInMilliseconds }): Promise<void> {
      await sleep(settleDelayInMilliseconds);
    },
    input: { settleDelayInMilliseconds: SETTLE_DELAY_IN_MILLISECONDS },
    vaultPath: vaultPath()
  });
}

/**
 * Rewrites the sample base's view the way the view options and the column menu do, and (re)opens it.
 *
 * @param rowHeight - `auto`, or `` for Short.
 * @param summaryLines - The line count of the `summary` column, or `null` to wrap it in full.
 */
async function setView(rowHeight: '' | 'auto', summaryLines: null | number): Promise<void> {
  await evalInObsidian({
    async callback({ app, basePath, rowHeight: rowHeightValue, summaryLines: lines }): Promise<void> {
      const file = app.vault.getFileByPath(basePath);
      if (!file) {
        throw new Error(`No ${basePath}.`);
      }
      await app.vault.process(file, (content) => {
        const withoutCellLines = content.replace(/^[ \t]*cellLines:\n(?:[ \t]+\S.*\n?)*/mu, '');
        const rowHeightLine = `rowHeight: ${rowHeightValue === '' ? '""' : rowHeightValue}`;
        const cellLinesBlock = lines === null ? '' : `\n    cellLines:\n      note.summary: ${String(lines)}`;
        return withoutCellLines.replace(
          /^(?<indent>\s*)rowHeight:.*$/mu,
          (_match, indent: string) => `${indent}${rowHeightLine}${cellLinesBlock}`
        );
      });
      await app.workspace.getLeaf(false).openFile(file);
    },
    input: { basePath: SAMPLE_BASE_PATH, rowHeight, summaryLines },
    vaultPath: vaultPath()
  });
}

async function shoot(): Promise<Uint8Array> {
  const bytes = await captureObsidianScreenshot({
    heightInPixels: HEIGHT_IN_PIXELS,
    vaultPath: vaultPath(),
    widthInPixels: WIDTH_IN_PIXELS
  });

  expect(readPngDimensions(bytes)).toStrictEqual({
    heightInPixels: HEIGHT_IN_PIXELS,
    widthInPixels: WIDTH_IN_PIXELS
  });

  return bytes;
}

function vaultPath(): string {
  return getTemporaryVault().path;
}

async function waitForTable(step: string, isReady: (state: TableState) => boolean): Promise<void> {
  const state = await pollInObsidian({
    input: { toggleSelector: TOGGLE_SELECTOR },
    poll({ app, toggleSelector }): TableState {
      const containerEl = app.workspace.getMostRecentLeaf()?.view.containerEl.querySelector<HTMLElement>('.bases-table-container');
      const rowEls = [...(containerEl?.querySelectorAll<HTMLElement>(':scope .bases-tbody .bases-tr') ?? [])];
      return {
        distinctHeightCount: new Set(rowEls.map((rowEl) => Math.round(rowEl.getBoundingClientRect().height))).size,
        expandedRowCount: rowEls.filter((rowEl) => rowEl.querySelector('.mod-line-clamp-expanded') !== null).length,
        isAuto: containerEl?.classList.contains('mod-auto-row-height') ?? false,
        rowCount: rowEls.length,
        toggleCount: containerEl?.querySelectorAll(toggleSelector).length ?? 0
      };
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: step,
    until: isReady,
    vaultPath: vaultPath()
  });
  expect(state.rowCount).toBe(SAMPLE_ROW_COUNT);
  await settle();
}
