import {
  describe,
  expect,
  it
} from 'vitest';

import { isAutoRowHeight } from './auto-row-height-scope.ts';

const ROW_HEIGHTS = ['auto', undefined, null, '', 'medium', 'tall', 'extra'] as const;

describe('isAutoRowHeight', () => {
  it('takes only Auto in the autoOnly scope', () => {
    expect(ROW_HEIGHTS.map((rowHeight) => isAutoRowHeight('autoOnly', rowHeight))).toStrictEqual([true, false, false, false, false, false, false]);
  });

  it('takes Auto and Short, stored as no value, in the autoOrShort scope', () => {
    expect(ROW_HEIGHTS.map((rowHeight) => isAutoRowHeight('autoOrShort', rowHeight))).toStrictEqual([true, true, true, true, false, false, false]);
  });

  it('takes every row height in the allTables scope', () => {
    expect(ROW_HEIGHTS.map((rowHeight) => isAutoRowHeight('allTables', rowHeight))).toStrictEqual([true, true, true, true, true, true, true]);
  });
});
