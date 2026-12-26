// 逛過哪幾類，燈就留著（SPEC 3.4）。電燈開關可以全部開、全部關，點塗鴉小人也能關。存在瀏覽器裡；
// key 用 yao- 開頭，因為我其他的 GitHub Pages 專案共用同一個網域
import type { EntryId } from '../i18n/ui';

const VISITED = 'yao-room-lights';
const OFF = 'yao-room-off'; // 逛過，但燈被關掉的
const ON = 'yao-room-on'; // 用電燈開關打開的，不一定逛過

const memory = new Map<string, Set<string>>(); // 瀏覽器不給存時，先記在這一頁，開關才有反應

function read(key: string): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(key) ?? '[]'));
  } catch {
    return new Set(memory.get(key));
  }
}

function write(key: string, ids: Set<string>) {
  try {
    localStorage.setItem(key, JSON.stringify([...ids]));
  } catch {
    memory.set(key, new Set(ids)); // 換頁之後燈不會留著，沒關係
  }
}

/** 逛過的，窗外大樓的燈看這個 */
export const visited = () => read(VISITED);

/** 現在留著的燈 */
export function lamps(): Set<string> {
  const off = read(OFF);
  return new Set([...read(ON), ...[...visited()].filter((id) => !off.has(id))]);
}

/** 逛了一類，那盞燈從此留著；之前關掉的話也會重新亮起來 */
export function visit(id: EntryId) {
  write(VISITED, visited().add(id));
  const off = read(OFF);
  if (off.delete(id)) write(OFF, off);
}

export function turnOff() {
  write(OFF, visited());
  write(ON, new Set());
}

export function turnOn(ids: string[]) {
  write(OFF, new Set());
  write(ON, new Set(ids));
}
