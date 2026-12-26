const winningLinesCache = new Map<number, number[][]>();

export function winningLines(size: number): number[][] {
  const cached = winningLinesCache.get(size);
  if (cached) return cached;
  const lines: number[][] = [];
  const diag1: number[] = [];
  const diag2: number[] = [];

  for (let i = 0; i < size; i++) {
    const rows: number[] = [];
    const cols: number[] = [];
    for (let j = 0; j < size; j++) {
      rows.push(i * size + j);
      cols.push(j * size + i);
    }
    lines.push(rows, cols);
    diag1.push(i * size + i);
    diag2.push(i * size + (size - 1 - i));
  }
  lines.push(diag1, diag2);
  winningLinesCache.set(size, lines);
  return lines;
}
