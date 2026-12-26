// 分享到社群時的預覽圖（SPEC 第 7 節）：從燈全亮的房間截下來的，1200 × 630，沒有字，中英文共用。
// 房間改了畫法就要重截；有封面的作品用自己的封面
import type { EntryId } from '../i18n/ui';

const files = import.meta.glob<ImageMetadata>('../assets/share/*.jpg', { eager: true, import: 'default' });

export const share = Object.fromEntries(
  Object.entries(files).map(([path, { src }]) => [path.match(/(\w+)\.jpg$/)![1], src]),
) as Record<EntryId | 'home' | 'works', string>;
