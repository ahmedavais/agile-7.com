import { describe, expect, it } from 'vitest';
import { climbLayout } from './climb-layout';

describe('climbLayout', () => {
  it('draws nothing for a climb without steps', () => {
    expect(climbLayout(0)).toEqual([]);
  });

  it('puts the first step at the bottom left and the last at the top', () => {
    const steps = climbLayout(3);

    expect(steps.map(({ row, column }) => ({ row, column }))).toEqual([
      { row: 3, column: 1 },
      { row: 2, column: 2 },
      { row: 1, column: 1 },
    ]);
  });

  it('finds the middle of each step, where the line between steps passes', () => {
    const steps = climbLayout(3);

    expect(steps.map(({ x, y }) => ({ x, y }))).toEqual([
      { x: 25, y: 75 },
      { x: 75, y: 50 },
      { x: 25, y: 25 },
    ]);
  });
});
