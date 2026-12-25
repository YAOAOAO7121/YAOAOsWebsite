// 作品海報的拼法（桌機版）：12 欄，一段一段往下接，每段都剛好排滿，
// 所以不管有幾件作品都不會留洞

type Cell = readonly [row: number, col: number, rows: number, cols: number];
type Band = readonly Cell[];

// 第一段的左上角（5 欄 × 3 列）留給頁面標題
const first: Band = [[1, 6, 6, 7], [4, 1, 3, 5]];
const only: Band = [[1, 6, 6, 7]]; // 只有一件時，標題往下佔滿 6 列
const single: Band = [[1, 1, 4, 12]];
const pairs: Band[] = [
  [[1, 1, 4, 7], [1, 8, 4, 5]],
  [[1, 1, 4, 4], [1, 5, 4, 8]],
];
const triples: Band[] = [
  [[1, 1, 6, 7], [1, 8, 3, 5], [4, 8, 3, 5]], // 左大右二
  [[1, 1, 4, 4], [1, 5, 4, 5], [1, 10, 4, 3]], // 一排三塊
  [[1, 1, 3, 5], [4, 1, 3, 5], [1, 6, 6, 7]], // 左二右大
];

/** 每件作品的 grid-area，順序和作品一樣 */
export function mosaic(count: number): string[] {
  const areas: string[] = [];
  let top = 0;
  for (const band of bands(count)) {
    for (const [row, col, rows, cols] of band) {
      areas.push(`${top + row} / ${col} / span ${rows} / span ${cols}`);
    }
    top += Math.max(...band.map(([row, , rows]) => row + rows - 1));
  }
  return areas;
}

function bands(count: number): Band[] {
  if (count === 0) return [];
  if (count === 1) return [only];
  if (count === 3) return [first, single];

  // 剩下的三件一段；除不盡就換成一到兩段「兩件」，穿插在中間
  const rest = count - 2;
  const twos = (3 - (rest % 3)) % 3;
  const threes = (rest - twos * 2) / 3;
  const plan = [first];
  for (let i = 0; i < Math.max(threes, twos); i++) {
    if (i < threes) plan.push(triples[i % triples.length]);
    if (i < twos) plan.push(pairs[i % pairs.length]);
  }
  return plan;
}
