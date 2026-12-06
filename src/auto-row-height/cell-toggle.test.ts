import {
  describe,
  expect,
  it
} from 'vitest';

import {
  CELL_TOGGLE_CLASS,
  getCellToggle,
  hasCellToggle,
  isCellCut,
  syncCellToggle
} from './cell-toggle.ts';

function createCell(contentHeights: [number, number], textHeights?: [number, number]): HTMLElement {
  const tdEl = createDiv('bases-td');
  const contentEl = tdEl.createDiv('bases-table-cell');
  setHeights(contentEl, contentHeights);
  if (textHeights) {
    setHeights(contentEl.createDiv('metadata-input-longtext'), textHeights);
  }
  return tdEl;
}

function setHeights(el: HTMLElement, [scrollHeight, clientHeight]: [number, number]): void {
  Object.defineProperties(el, {
    clientHeight: { configurable: true, value: clientHeight },
    scrollHeight: { configurable: true, value: scrollHeight }
  });
}

describe('isCellCut', () => {
  it('reads a cell whose content or text box holds more than it shows as cut', () => {
    expect(isCellCut(createCell([60, 40]))).toBe(true);
    expect(isCellCut(createCell([40, 40], [80, 40]))).toBe(true);
  });

  it('reads a cell that shows all its content, or has no content element, as whole', () => {
    expect(isCellCut(createCell([40.4, 40], [40, 40]))).toBe(false);
    expect(isCellCut(createDiv('bases-td'))).toBe(false);
  });
});

describe('syncCellToggle', () => {
  it('adds an expand toggle, turns it into a collapse toggle, and removes it', () => {
    const tdEl = createCell([60, 40]);
    expect(hasCellToggle(tdEl)).toBe(false);

    syncCellToggle(tdEl, 'collapsed');
    const toggleEl = tdEl.querySelector<HTMLElement>(`:scope > .${CELL_TOGGLE_CLASS}`);
    expect(toggleEl?.tagName).toBe('BUTTON');
    expect(toggleEl?.getAttribute('type')).toBe('button');
    expect(toggleEl?.getAttribute('aria-expanded')).toBe('false');
    expect(toggleEl?.getAttribute('aria-label')).toBe('Expand row');
    expect(hasCellToggle(tdEl)).toBe(true);

    syncCellToggle(tdEl, 'collapsed');
    expect(tdEl.querySelectorAll(`.${CELL_TOGGLE_CLASS}`)).toHaveLength(1);

    syncCellToggle(tdEl, 'expanded');
    expect(tdEl.querySelector(`.${CELL_TOGGLE_CLASS}`)).toBe(toggleEl);
    expect(toggleEl?.getAttribute('aria-expanded')).toBe('true');
    expect(toggleEl?.getAttribute('aria-label')).toBe('Collapse row');

    syncCellToggle(tdEl, null);
    expect(hasCellToggle(tdEl)).toBe(false);
    syncCellToggle(tdEl, null);
    expect(hasCellToggle(tdEl)).toBe(false);
  });
});

describe('getCellToggle', () => {
  it('finds the toggle an event targets, from inside it too', () => {
    const tdEl = createCell([60, 40]);
    syncCellToggle(tdEl, 'collapsed');
    const toggleEl = tdEl.querySelector<HTMLElement>(`.${CELL_TOGGLE_CLASS}`);
    const iconEl = toggleEl?.createDiv() ?? null;
    expect(getCellToggle(toggleEl)).toBe(toggleEl);
    expect(getCellToggle(iconEl)).toBe(toggleEl);
    expect(getCellToggle(tdEl)).toBeNull();
    expect(getCellToggle(document.createTextNode('text'))).toBeNull();
    expect(getCellToggle(null)).toBeNull();
  });
});
