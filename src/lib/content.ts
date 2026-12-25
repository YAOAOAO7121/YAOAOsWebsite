// 讀作品和教學。頁面一律從這裡拿，草稿和排序的規則才會一致
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'works'>;
export type Article = CollectionEntry<'learn'>;

// 草稿只有 npm run dev 看得到，正式建置不輸出（SPEC 5.4）
const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

/** 中文作品：精選的排前面，其他新的在前 */
export async function getWorks(): Promise<Work[]> {
  const works = await getCollection('works', (work) => work.id.endsWith('/zh') && visible(work));
  const rank = ({ data }: Work) => data.featured ?? Infinity;
  return works.sort(
    (a, b) => compare(rank(a), rank(b)) || compare(b.data.year, a.data.year) || compare(a.id, b.id),
  );
}

/** 作品的網址代號：id "<slug>/zh" 去掉語言 */
export const workSlug = (work: Work) => work.id.replace(/\/(zh|en)$/, '');

/** 房間現在的樣子：門牌、便條、電腦上正在放的作品 */
export async function getNow() {
  const { status, note, onScreen } = (await getEntry('room', 'now'))!.data;
  const works = await getWorks();
  // 沒選、或選到的作品還是草稿，就是 undefined
  return { status, note, onScreen: works.find((work) => workSlug(work) === onScreen) };
}

/** 教學：新的在前 */
export async function getArticles(): Promise<Article[]> {
  const articles = await getCollection('learn', visible);
  return articles.sort((a, b) => compare(b.data.date, a.data.date) || compare(a.id, b.id));
}

/** 同一個系列的文章，照第幾篇排 */
export const inSeries = (articles: Article[], series: string) =>
  articles
    .filter(({ data }) => data.series === series)
    .sort((a, b) => compare(a.data.part ?? Infinity, b.data.part ?? Infinity) || compare(a.data.date, b.data.date));

function compare<T extends string | number | Date>(a: T, b: T) {
  return a < b ? -1 : a > b ? 1 : 0;
}
