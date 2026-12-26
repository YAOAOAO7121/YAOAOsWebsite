// 部署前的檢查（SPEC 5.4）：不是草稿的內容裡還有「TODO」就報錯，網站維持舊的樣子。
// 只在 deploy.yml 執行，不擋平常的建置。那時還沒安裝套件，所以只用 Node 內建的功能。
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const folders = ['src/content', 'src/pages', 'src/i18n']; // 作品、教學、房間、關於，還有直接寫在頁面和介面裡的文字
const mark = /\bTODO\b/; // 冒號打成半形或忘了打也要抓到；小寫的 todo list 不算

const isDraft = (text) => {
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1] ?? '';
  return /^draft:\s*true\b/im.test(frontmatter);
};

const found = [];
for (const folder of folders) {
  for (const name of readdirSync(root + folder, { recursive: true })) {
    if (!/\.(mdx?|json|astro|ts)$/.test(name)) continue;
    const file = `${folder}/${name.replaceAll('\\', '/')}`;
    const text = readFileSync(root + file, 'utf8');
    if (/\.mdx?$/.test(name) && isDraft(text)) continue;
    text.split(/\r?\n/).forEach((line, i) => {
      if (mark.test(line)) found.push(`${file}:${i + 1}  ${line.trim()}`);
    });
  }
}

if (found.length > 0) {
  console.error(`還有 ${found.length} 處「TODO」會出現在網站上。補上內容，或把那一篇設成草稿，再部署：\n`);
  console.error(found.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`沒有殘留的「TODO」，可以部署。`);
}
