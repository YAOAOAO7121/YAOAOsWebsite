// 房間的七個入口（SPEC 3.1）。座標都在 1600 × 900 的畫布上，數字照原型的 ITEMS
import { entryLabel } from '../i18n/ui';

export type EntryId = keyof typeof entryLabel;
type Point = readonly [x: number, y: number];

export interface Entry {
  id: EntryId;
  href: string;
  /** 滑過、點得到的範圍。往下接到標籤，滑鼠從物件移到標籤時燈才不會閃一下 */
  hit: readonly [x: number, y: number, width: number, height: number];
  /** 另外一塊也點得到的範圍 */
  extra?: readonly [x: number, y: number, width: number, height: number];
  /** 標籤的中心 */
  tag: Point;
  /** 光也是硬邊的紙：牆上一塊，灑到地板再接一塊。每塊都從 lamp 的位置打開 */
  beams: readonly { shape: string; color: 'c' | 'g' | 'o' | 'r'; lamp: Point }[];
}

// 順序就是按 Tab 的順序，由左到右
export const entries: readonly Entry[] = [
  {
    id: 'about',
    href: 'about/',
    hit: [125, 130, 185, 570], // 左邊 124 以內留給側牆上的電燈開關
    tag: [215, 700],
    beams: [
      { shape: 'M164 158L268 158L300 650L104 650Z', color: 'g', lamp: [215, 150] },
      { shape: 'M104 650L300 650L322 704L76 704Z', color: 'o', lamp: [215, 650] },
    ],
  },
  {
    id: 'learn',
    href: 'learn/',
    hit: [325, 170, 215, 530],
    tag: [430, 700],
    beams: [
      { shape: 'M286 650V338A144 158 0 0 1 574 338V650Z', color: 'o', lamp: [430, 214] },
      { shape: 'M286 650H574L596 700H264Z', color: 'r', lamp: [430, 650] },
    ],
  },
  {
    id: 'game',
    href: 'works/?c=game',
    hit: [600, 345, 212, 225],
    tag: [712, 553],
    beams: [
      { shape: 'M626 346L826 336L872 650L574 650Z', color: 'g', lamp: [725, 430] },
      { shape: 'M574 650H872L930 742H520Z', color: 'o', lamp: [725, 650] },
    ],
  },
  {
    id: 'drawing',
    href: 'works/?c=drawing',
    hit: [824, 512, 160, 136], // 標籤和抽屜
    extra: [824, 378, 160, 46], // 桌燈；中間的素描本是玩具
    tag: [905, 553],
    beams: [{ shape: 'M862 407L905 414L996 502L812 502Z', color: 'c', lamp: [884, 404] }],
  },
  {
    id: 'video',
    href: 'works/?c=video',
    hit: [990, 70, 262, 276],
    tag: [1120, 326],
    beams: [{ shape: 'M1106 98L1134 98L1262 122L1256 304L984 304L978 122Z', color: 'o', lamp: [1120, 96] }],
  },
  {
    id: 'music',
    href: 'works/?c=music',
    hit: [985, 544, 240, 156], // 音箱和標籤；上面的合成器是玩具
    tag: [1110, 700],
    beams: [
      { shape: 'M950 650A160 232 0 0 1 1270 650Z', color: 'r', lamp: [1110, 600] },
      { shape: 'M1000 650A110 160 0 0 1 1220 650Z', color: 'o', lamp: [1110, 600] },
    ],
  },
  {
    id: 'installation',
    href: 'works/?c=installation',
    hit: [1254, 200, 240, 500],
    tag: [1376, 700],
    beams: [
      { shape: 'M1332 246L1420 246L1520 650L1232 650Z', color: 'o', lamp: [1376, 236] },
      { shape: 'M1348 246L1404 246L1462 650L1290 650Z', color: 'g', lamp: [1376, 236] },
      { shape: 'M1232 650H1520L1560 704H1206Z', color: 'r', lamp: [1376, 650] },
    ],
  },
];
