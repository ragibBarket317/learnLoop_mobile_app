export function getPercent(done: number, total: number) {
  if (total === 0) return 0;
  return Math.round((done / total) * 100);
}
