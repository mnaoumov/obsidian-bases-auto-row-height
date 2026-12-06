import { setIcon } from 'obsidian';

/**
 * The class a clamped body cell carries while its row is expanded, which lifts the clamp.
 */
export const EXPANDED_CELL_CLASS = 'mod-line-clamp-expanded';

/**
 * The class of the button that expands or collapses a row whose clamped cell is cut.
 */
export const CELL_TOGGLE_CLASS = 'bases-auto-row-height-cell-toggle';

/**
 * Whether a cell's toggle expands its row, collapses it, or the cell has no toggle.
 */
export type CellToggleState = 'collapsed' | 'expanded' | null;

const COLLAPSE_ICON = 'lucide-chevrons-down-up';
const COLLAPSE_LABEL = 'Collapse row';
const EXPAND_ICON = 'lucide-chevrons-up-down';
const EXPAND_LABEL = 'Expand row';
const LONGTEXT_SELECTOR = ':scope > .bases-table-cell > .metadata-input-longtext';
const CONTENT_SELECTOR = ':scope > .bases-table-cell';
const SIZE_TOLERANCE_IN_PIXELS = 0.5;

/**
 * Finds the cell toggle an event targets.
 *
 * @param target - The event target.
 * @returns The toggle, or `null` when the target is not inside one.
 */
export function getCellToggle(target: EventTarget | null): HTMLElement | null {
  return target instanceof Element ? target.closest<HTMLElement>(`.${CELL_TOGGLE_CLASS}`) : null;
}

/**
 * Reads whether a cell shows a toggle.
 *
 * @param tdEl - The body cell.
 * @returns Whether it has one.
 */
export function hasCellToggle(tdEl: HTMLElement): boolean {
  return findToggle(tdEl) !== null;
}

/**
 * Reads whether a clamped cell hides part of its content: its content element, or the text box the line clamp
 * caps, holds more than it shows.
 *
 * @param tdEl - The body cell.
 * @returns Whether the cell is cut.
 */
export function isCellCut(tdEl: HTMLElement): boolean {
  return [tdEl.querySelector<HTMLElement>(CONTENT_SELECTOR), tdEl.querySelector<HTMLElement>(LONGTEXT_SELECTOR)]
    .some((el) => el !== null && el.scrollHeight > el.clientHeight + SIZE_TOLERANCE_IN_PIXELS);
}

/**
 * Adds, updates or removes the toggle of a body cell.
 *
 * @param tdEl - The body cell.
 * @param state - What the toggle does, or `null` to remove it.
 */
export function syncCellToggle(tdEl: HTMLElement, state: CellToggleState): void {
  let toggleEl = findToggle(tdEl);
  if (state === null) {
    toggleEl?.remove();
    return;
  }
  toggleEl ??= tdEl.createEl('button', { attr: { type: 'button' }, cls: [CELL_TOGGLE_CLASS, 'clickable-icon'] });
  const ariaExpanded = String(state === 'expanded');
  if (toggleEl.getAttribute('aria-expanded') === ariaExpanded) {
    return;
  }
  toggleEl.setAttribute('aria-expanded', ariaExpanded);
  toggleEl.setAttribute('aria-label', state === 'expanded' ? COLLAPSE_LABEL : EXPAND_LABEL);
  setIcon(toggleEl, state === 'expanded' ? COLLAPSE_ICON : EXPAND_ICON);
}

function findToggle(tdEl: HTMLElement): HTMLElement | null {
  return tdEl.querySelector<HTMLElement>(`:scope > .${CELL_TOGGLE_CLASS}`);
}
