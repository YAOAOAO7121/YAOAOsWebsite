// 介面文字。英文版在階段 6 加進來
import type { CollectionEntry } from 'astro:content';

export type Category = CollectionEntry<'works'>['data']['category'];
type Status = CollectionEntry<'works'>['data']['status'];
type Topic = CollectionEntry<'learn'>['data']['topic'];

// 順序就是篩選列的順序
export const categoryLabel: Record<Category, string> = {
  game: '遊戲與互動',
  installation: '裝置與動力',
  video: '影像與投影',
  music: '音樂',
  drawing: '繪圖',
};

// 房間裡七個入口的標籤：五個分類，加上關於我和教學（SPEC 3.1）
export const entryLabel = { about: '關於我', learn: '教學', ...categoryLabel };

// 門上的牌子（SPEC 3.8）
export const doorSign: Record<CollectionEntry<'room'>['data']['status'], string> = {
  in: '我在房間',
  out: '出門了',
  busy: '趕作業中',
};

export const statusLabel: Record<Status, string> = {
  done: '完成',
  wip: '製作中',
  concept: '概念',
  study: '學習練習',
};

// 順序就是教學總覽的順序（SPEC 5.3）
export const topicLabel: Record<Topic, string> = {
  'game-dev': 'Unity 與遊戲開發',
  'creative-code': 'Shader、創意程式、TouchDesigner',
  making: '硬體與製作',
  workflow: 'Blender、音樂、影像流程',
  'drawing-notes': '繪圖心得與學習紀錄',
};
