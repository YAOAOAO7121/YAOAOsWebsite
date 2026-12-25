// 每個作品分類用哪一組顏色，對照 tokens.css 的 data-tone（SPEC 3.1）
import type { Category } from '../i18n/ui';

export type Tone = 'gold' | 'orange' | 'red' | 'paper';

export const categoryTone: Record<Category, Tone> = {
  game: 'gold',
  installation: 'orange',
  video: 'orange',
  music: 'red',
  drawing: 'paper',
};
