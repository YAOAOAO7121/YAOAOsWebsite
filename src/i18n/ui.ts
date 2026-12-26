// 介面文字的中英對照。元件裡用 ui[langOf(Astro.url)] 拿到這一頁的語言
import type { CollectionEntry } from 'astro:content';
import type { Lang } from '../lib/url';

export type Category = CollectionEntry<'works'>['data']['category'];
type Status = CollectionEntry<'works'>['data']['status'];
type DoorSign = CollectionEntry<'room'>['data']['status'];
type Topic = CollectionEntry<'learn'>['data']['topic'];
/** 房間裡的七個入口（SPEC 3.1）：五個分類，加上關於我和教學 */
export type EntryId = Category | 'about' | 'learn';

const zh = {
  /** <html lang> 和 hreflang */
  code: 'zh-Hant-TW',
  /** 頁面標題的後半 */
  site: '｜YAOAOAO',

  menu: '主選單',
  works: '作品',
  learn: '教學',
  /** 報讀軟體念的 */
  learnAria: '教學',
  about: '關於',
  switchLang: '中／EN，切換到英文版',

  // 順序就是篩選列的順序
  category: {
    game: '遊戲與互動',
    installation: '裝置與動力',
    video: '影像與投影',
    music: '音樂',
    drawing: '繪圖',
  } as Record<Category, string>,
  status: { done: '完成', wip: '製作中', concept: '概念', study: '學習練習' } as Record<Status, string>,

  // 作品列表
  worksSummary: '我做過的遊戲、裝置、影像、音樂和繪圖。',
  all: '全部',
  filters: '作品分類',
  emptyCategory: '這一類的作品還在整理。',
  empty: '作品還在整理。',

  // 關於頁，大標題用下面的 entry.about
  contact: '聯絡我',

  // 作品內頁
  role: '我的角色',
  team: '團隊',
  tools: '工具',
  links: '連結',
  relatedLearn: '相關教學',
  next: '下一件作品',
  play: '播放影片',

  // 房間
  room: 'YAOAOAO 的房間',
  roomSummary: '一間晚上的小房間，也是我的工作室。',
  roomAria: '夜晚的房間',
  /** 房間裡七個入口的標籤 */
  entry: {
    about: '關於我',
    learn: '教學',
    game: '遊戲與互動',
    installation: '裝置與動力',
    video: '影像與投影',
    music: '音樂',
    drawing: '繪圖',
  } as Record<EntryId, string>,
  // 門（SPEC 3.8）。牌子上的字英文最多 9 個字母，再長會超出去
  sign: { in: '我在房間', out: '出門了', busy: '趕作業中' } as Record<DoorSign, string>,
  push: '推門進來',
  pushAria: '推門進來。門牌：',
  leave: '走出房間',
  mute: '靜音',
  onScreen: '正在放',
  doodle: '塗鴉小人：把燈關掉，只留電腦',

  // 玩具（SPEC 3.5）
  lights: '全部的燈',
  window: '窗戶',
  synth: '合成器',
  pickSynth: '把合成器拿到眼前',
  sketchbook: '素描本',
  pickSketchbook: '拿起素描本，畫一筆',
  drawHint: '畫一筆，放開它就會站起來',
  drawForMe: '隨便畫一筆',
};

const en: typeof zh = {
  code: 'en',
  site: ' | YAOAOAO',

  menu: 'Main menu',
  works: 'Works',
  learn: 'Tutorials',
  learnAria: 'Tutorials, in Chinese',
  about: 'About',
  switchLang: '中／EN, switch to Chinese',

  category: {
    game: 'Games & Interactive',
    installation: 'Kinetic Installations',
    video: 'Video & Projection',
    music: 'Music',
    drawing: 'Drawing',
  },
  status: { done: 'Finished', wip: 'In progress', concept: 'Concept', study: 'Study' },

  worksSummary: 'Games, installations, video, music and drawings I have made.',
  all: 'All',
  filters: 'Work categories',
  emptyCategory: 'Nothing here in English yet.',
  empty: 'Nothing here in English yet.',

  contact: 'Contact',

  role: 'My role',
  team: 'Team',
  tools: 'Tools',
  links: 'Links',
  relatedLearn: 'Related tutorials (in Chinese)',
  next: 'Next work',
  play: 'Play video',

  room: 'YAOAOAO’s room',
  roomSummary: 'A small room at night, which is also my studio.',
  roomAria: 'The room at night',
  // 房間的標籤比較窄，用短的
  entry: {
    about: 'About',
    learn: 'Tutorials',
    game: 'Games',
    installation: 'Installations',
    video: 'Video',
    music: 'Music',
    drawing: 'Drawing',
  },
  sign: { in: 'I’m in', out: 'Gone out', busy: 'Deadline!' },
  push: 'Come on in',
  pushAria: 'Come on in. The sign on the door says: ',
  leave: 'Leave room',
  mute: 'Mute',
  onScreen: 'Now playing',
  doodle: 'Doodle: turn off the lights, keep only the computer on',

  lights: 'All lights',
  window: 'Window',
  synth: 'Synth',
  pickSynth: 'Pick up the synth',
  sketchbook: 'Sketchbook',
  pickSketchbook: 'Pick up the sketchbook and draw a line',
  drawHint: 'Draw one line. Let go and it stands up',
  drawForMe: 'Draw one for me',
};

export const ui: Record<Lang, typeof zh> = { zh, en };

// 玩具一邊玩一邊會變的字。瀏覽器裡的程式要用，所以和上面分開，不用把整張對照表都下載下來
export const toyText = {
  zh: {
    screwdriver: '螺絲起子',
    stuck: '螺絲起子，卡住了',
    taiwan: (time: string) => `台灣 ${time}`,
    outside: (clear: boolean, time: string) => `窗外：${clear ? '晴朗' : '下雨'}，台灣時間 ${time}`,
    stoodUp: '那一筆站起來，跟塗鴉小人打招呼了',
  },
  en: {
    screwdriver: 'Screwdriver',
    stuck: 'Screwdriver, stuck',
    taiwan: (time: string) => `Taiwan ${time}`,
    outside: (clear: boolean, time: string) => `Outside: ${clear ? 'clear sky' : 'raining'}. Taiwan time ${time}`,
    stoodUp: 'Your line stood up and is saying hi to Doodle',
  },
};
export type ToyText = (typeof toyText)[Lang];

// 教學只有中文。順序就是教學總覽的順序（SPEC 5.3）
export const topicLabel: Record<Topic, string> = {
  'game-dev': 'Unity 與遊戲開發',
  'creative-code': 'Shader、創意程式、TouchDesigner',
  making: '硬體與製作',
  workflow: 'Blender、音樂、影像流程',
  'drawing-notes': '繪圖心得與學習紀錄',
};
