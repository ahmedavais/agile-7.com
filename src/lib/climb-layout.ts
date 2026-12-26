interface ClimbStep {
  row: number;
  column: 1 | 2;
  x: number;
  y: number;
}

export function climbLayout(count: number): ClimbStep[] {
  return Array.from({ length: count }, (_, index) => {
    const row = count - index;
    const onLeft = index % 2 === 0;
    return { row, column: onLeft ? 1 : 2, x: onLeft ? 25 : 75, y: (row / (count + 1)) * 100 };
  });
}
