// 逛過哪幾類，燈就留著（SPEC 3.4），點塗鴉小人可以全部關掉。存在瀏覽器裡；
// key 用 yao- 開頭，因為我其他的 GitHub Pages 專案共用同一個網域
import type { EntryId } from './room';

const VISITED = 'yao-room-lights';
const OFF = 'yao-room-off'; // 逛過，但燈被關掉的

function read(key: string): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(key) ?? '[]'));
  } catch {
    return new Set();
  }
}

function write(key: string, ids: Set<string>) {
  try {
    localStorage.setItem(key, JSON.stringify([...ids]));
  } catch {
    // 瀏覽器不給存也沒關係，只是燈不會留著
  }
}

/** 逛過的，窗外大樓的燈看這個 */
export const visited = () => read(VISITED);

/** 現在留著的燈 */
export function lamps(): Set<string> {
  const off = read(OFF);
  return new Set([...visited()].filter((id) => !off.has(id)));
}

/** 逛了一類，那盞燈從此留著；之前關掉的話也會重新亮起來 */
export function visit(id: EntryId) {
  write(VISITED, visited().add(id));
  const off = read(OFF);
  if (off.delete(id)) write(OFF, off);
}

export const turnOff = () => write(OFF, visited());
