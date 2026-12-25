// 逛過哪幾類，燈就留著（SPEC 3.4）。存在瀏覽器裡；key 用 yao- 開頭，
// 因為我其他的 GitHub Pages 專案共用同一個網域
import type { EntryId } from './room';

const KEY = 'yao-room-lights';

export function visited(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(KEY) ?? '[]'));
  } catch {
    return new Set();
  }
}

export function visit(id: EntryId) {
  try {
    localStorage.setItem(KEY, JSON.stringify([...visited().add(id)]));
  } catch {
    // 瀏覽器不給存也沒關係，只是燈不會留著
  }
}
