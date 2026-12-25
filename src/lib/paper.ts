// 剪紙用的亂數。同一個 seed 每次都一樣，重新建置才不會一直變
export function random(seed: string | number): () => number {
  let n = typeof seed === 'number' ? seed : 7;
  if (typeof seed === 'string') for (const char of seed) n = (n * 31 + char.codePointAt(0)!) % 2147483647;
  return () => (n = (n * 16807) % 2147483647) / 2147483647;
}

// 四個角各往內偏 1 到 2.5px，像剪刀剪的，不要完美的矩形（SPEC 3.2）
export function cut(seed: string): string {
  const next = random(seed);
  const nudge = () => `${(1 + next() * 1.5).toFixed(1)}px`;
  const far = () => `calc(100% - ${nudge()})`;
  return `polygon(${nudge()} ${nudge()}, ${far()} ${nudge()}, ${far()} ${far()}, ${nudge()} ${far()})`;
}

// 房間用的剪刀：剪一塊方形，回傳 <path> 的 d。四個角最多偏 k，小東西偏少一點。
// 亂數是一塊接著一塊抽的，中間多剪或少剪一塊，後面每一塊的角都會變
export function scissors(seed: number) {
  const next = random(seed);
  const nudge = (n: number, k: number) => (n + (next() - 0.5) * 2 * k).toFixed(1);
  return (x: number, y: number, width: number, height: number, k = 1.8) => {
    const corner = (cx: number, cy: number) => `${nudge(cx, k)} ${nudge(cy, k)}`;
    return `M${corner(x, y)}L${corner(x + width, y)}L${corner(x + width, y + height)}L${corner(x, y + height)}Z`;
  };
}
