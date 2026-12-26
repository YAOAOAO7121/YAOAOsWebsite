// 網站放在 /YAOAOsWebsite 底下，站內連結都要經過 url()，不能直接寫 /開頭
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}/${path.replace(/^\//, '')}`;

// 英文版的每一頁都在 en/ 底下，路徑和中文版一樣（SPEC 第 2 節）
export type Lang = 'zh' | 'en';

/** 這一頁是哪個語言。元件裡用 langOf(Astro.url) */
export const langOf = ({ pathname }: { pathname: string }): Lang => (pathname.startsWith(url('en/')) ? 'en' : 'zh');

/** 同一個路徑在某個語言的網址。教學只有中文，用 url('learn/…') 就好 */
export const pageUrl = (lang: Lang, path: string) => url(lang === 'en' ? `en/${path}` : path);

/** 兩種語言共用一個檔案的頁面（src/pages/[...lang]/）：中文不加前綴，英文是 en/ */
export const langPaths = () => [{ params: { lang: undefined } }, { params: { lang: 'en' } }];
