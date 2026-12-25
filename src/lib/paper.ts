// 剪紙用的亂數。同一個 seed 每次都一樣，重新建置才不會一直變
export function random(seed: string): () => number {
  let n = 7;
  for (const char of seed) n = (n * 31 + char.codePointAt(0)!) % 2147483647;
  return () => (n = (n * 16807) % 2147483647) / 2147483647;
}

// 四個角各往內偏 1 到 2.5px，像剪刀剪的，不要完美的矩形（SPEC 3.2）
export function cut(seed: string): string {
  const next = random(seed);
  const nudge = () => `${(1 + next() * 1.5).toFixed(1)}px`;
  const far = () => `calc(100% - ${nudge()})`;
  return `polygon(${nudge()} ${nudge()}, ${far()} ${nudge()}, ${far()} ${far()}, ${nudge()} ${far()})`;
}
