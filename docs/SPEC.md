# YAOAOAO 個人網站規格書：晚上的小房間

給 Claude Code 讀的規格，也是給我自己看的進度表。
放在專案的 `docs/SPEC.md`，做法見第 11 節。

- 現有 repo：`YAOAOAO7121/YAOAOsWebsite`，沿用同一個網址 `https://yaoaoao7121.github.io/YAOAOsWebsite/`
- 規格日期：2026-12-25（第 3 版：加入房間美術與動態範本）
- 標著「待我確認」的地方，Claude Code 要先問我，不要自己決定

---

## 1. 這個網站是什麼

一間晚上的小房間，也是我的工作室。訪客先站在走廊、我的房門前，推開門走進來。房間是暗的，每樣東西都有自己的一盞燈；燈亮了，就看到那一類作品。

**核心規則：光就是導覽。** 五個顏色只有深藍是暗的，剛好當夜晚；米黃、金黃、橘、紅只出現在被燈照到的地方。

逛過的分類，燈會留著。全部逛完，整個房間就亮了。

### 四種訪客，四條路

| 訪客 | 他們要的 | 網站怎麼給 |
|---|---|---|
| 研究所、實習審查者 | 很快看懂我做過什麼、負責哪部分 | 頁首固定有「作品」連結，不必玩房間；作品頁最上面就是角色、團隊、工具；有英文版 |
| 策展人、藝術圈 | 影像、概念、展出紀錄 | 作品頁大圖優先，創作自述獨立一段 |
| 想學東西的人 | 找得到、讀得下去、程式碼能複製 | 教學區依主題和系列排，閱讀頁安靜，沒有房間動畫 |
| 朋友和我自己 | 好玩 | 房間裡可以亂碰的小東西 |

### 不做的事

- 不做載入畫面。開場只有「推門進來」這一個動作，1.25 秒內走完，站在門口時頁首就能用
- 不把房間當成唯一入口，沒有 JavaScript 時直接看到房間，連結也要能用
- 不做留言、訪客帳號、資料庫。後台只給我一個人用（6.6）
- 不沿用舊站的游標特效、點擊火花、捲動淡入

---

## 2. 網站地圖

| 路徑 | 內容 |
|---|---|
| `/` | 房門口，推門後是房間（中文） |
| `/works/` | 全部作品，`?c=game` 可篩選分類 |
| `/works/<slug>/` | 單一作品 |
| `/learn/` | 教學總覽，依主題與系列 |
| `/learn/<slug>/` | 單篇教學（只有中文） |
| `/about/` | 關於我、聯絡方式 |
| `/en/`、`/en/works/`、`/en/works/<slug>/`、`/en/about/` | 英文版 |
| `/admin/` | 後台，只有我能登入；頁首不放連結，也不給搜尋引擎收錄 |
| `/404` | 房間停電的畫面，附回首頁連結 |

- 頁首：名字、作品、教學、關於、中／EN 切換。每一頁都一樣。
- 切換語言時留在同一頁；那一頁沒有英文版就到 `/en/works/`。
- 作品沒有 `index.en.mdx` 就不產生英文頁，也不要出現在英文列表。
- 舊網址 `/portfolio.html` 用一個靜態頁轉到 `/works/`。

---

## 3. 房間

**畫面和動態以 `docs/room-prototype.html` 為準。** 那是可以直接打開玩的原型，房間、門、燈、動畫都畫好了。做網站時把它拆成 Astro 元件，不要重新畫一套，也不要自己「簡化」。文字和原型不一樣時，先問我。

### 3.1 配置（畫布 1600 × 900）

從門口往裡看：正面的牆 x 100 到 1500、y 70 到 650，兩側牆、天花板、地板往裡收。

| id | 物件 | 通往 | 光的形狀與顏色 | 分類頁底色 |
|---|---|---|---|---|
| `about` | 軟木板、大衣、提袋、鞋子 | 關於我 | 吊燈的梯形，金黃 | 米黃 |
| `learn` | 書架、紙燈籠、盆栽 | 教學 | 拱形，橘 | 金黃 |
| `game` | 書桌上的老電腦、馬克杯 | 遊戲與互動 | 螢幕往外照的梯形，金黃 | 金黃 |
| `drawing` | 桌燈下的素描本和鉛筆 | 繪圖 | 桌燈的小三角，米黃 | 米黃 |
| `video` | 投影幕和投影機 | 影像與投影 | 投影光束，橘 | 橘 |
| `music` | 合成器和音箱 | 音樂 | 兩層半圓，紅與橘 | 紅 |
| `installation` | 工作檯、洞洞板、螺絲起子鏈 | 裝置與動力 | 兩層吊燈梯形，橘與金黃 | 橘 |

不是入口的東西：下雨的窗戶、椅子、地毯、塗鴉小人、前景的盆栽和箱子。

### 3.2 畫法

- 平面色塊剪紙。每個方塊的四個角都偏 1 到 2.5px，像剪刀剪的，不要完美的矩形
- 每樣東西要有一眼認得出來的輪廓，再加兩三個小細節（書背的標籤、大衣的鈕扣、抽屜的把手）
- 不用漸層、模糊、柔邊陰影。**光也是一塊硬邊的紙**，牆上一塊，灑到地板再接一塊不同顏色的
- 柔邊的光試過了：金黃疊在深藍上會變成髒髒的灰綠
- 直接蓋一層半透明深藍也試過了：米黃會變成灰色，看起來像沒畫完。改用 3.3 的做法
- 物件不能和自己那塊光同色，不然會消失

### 3.3 燈光的做法

同一張圖畫兩次，只換顏色變數：

| 變數 | 開燈 | 關燈 |
|---|---|---|
| `--c` | `#EAE2B7` | `#477587` |
| `--g` | `#FCBF49` | `#34637A` |
| `--o` | `#F77F00` | `#245068` |
| `--r` | `#D62828` | `#184159` |
| `--n` | `#003049` | `#00202F` |
| `--d` | `#001D2E` | `#00141F` |

疊放順序：牆和地板 → 關燈版物件 → 光的色塊 → 開燈版物件（用光的形狀當遮罩）→ 標籤 → 塗鴉小人 → 前景。

這樣關燈時是一整片深深淺淺的藍，開燈的地方才有暖色，而且**每樣東西只要畫一次**。

### 3.4 互動規則

| 動作 | 結果 |
|---|---|
| 滑過，或用 Tab 移到物件 | 光像紙扇一樣打開，物件開始動，塗鴉小人跑過來揮手 |
| 離開 | 沒逛過就熄掉，逛過就留著 |
| 點擊或觸控 | 那盞燈的顏色放大填滿畫面，變成分類頁。**只需要點一次** |
| 第一次來 | 只有電腦亮著；電腦永遠開著 |
| 每逛過一類 | 窗外對面大樓多亮一扇窗 |
| 按電燈開關 | 全部開／全部關 |

- 標籤永遠看得到，不用猜哪裡可以點
- 逛過的紀錄存在 `localStorage`，讀寫都包 `try/catch`；key 一律用 `yao-` 開頭，因為我其他的 GitHub Pages 專案共用同一個網域

### 3.5 可以亂碰的小東西

玩具是 `<button>`，和入口連結分開，不要疊在一起。

1. **螺絲起子**（工作檯旁）：點一下轉一點，第三下突然反轉，然後卡住
2. **小鍵盤**：五個琴鍵，用 Web Audio 發聲
3. **窗戶**：點一下切換晴天、下雨；窗外的時鐘顯示台灣現在的時間
4. **便條紙**：可以在上面畫一筆，放開後那一筆會站起來，跟塗鴉小人打招呼
5. **電燈開關**：見 3.4

聲音預設關閉，只有點了會發聲的東西才出聲，頁首有靜音鈕。
系統設定「減少動態效果」時，動畫改成直接切換狀態。

### 3.6 手機版

- 房間高度等於螢幕高度，左右滑動看房間，一開始停在書桌。直式手機上物件一樣大、一樣好點
- 頁首的「作品」「教學」「關於」一直都在，不滑動也找得到所有內容
- 標籤實際顯示不能小於 14px，觸控範圍至少 44 × 44px

### 3.7 之後換成手繪圖

1. 每個物件是獨立檔案 `src/components/room/objects/<id>.astro`
2. 我畫好後存成去背 PNG 或 WebP，寬度是畫面上的 2 倍，檔名就用 id，放進 `src/assets/room/`
3. 開燈版直接顯示那張圖；關燈版用同一張圖加 SVG 濾鏡，先轉成灰階，再對應到 `#00141F` 到 `#477587` 的藍（已測過可行）。我不用畫兩張
4. 可以一次只換一件，沒換的繼續用 SVG

### 3.8 進門

| 時間 | 畫面 |
|---|---|
| 打開網站 | 暗的走廊，正中間是我的房門：名牌、掛著的牌子（我在房間／出門了／趕作業中）、門縫透出光 |
| 滑過門 | 門微微推開，看得到裡面有光 |
| 點門，或按 Enter | 門往裡打開，鏡頭穿過門框走進去，共 1.25 秒 |
| 進到房間 | 先只有電腦亮著，之後逛過的燈一盞一盞亮回來，每盞隔 0.12 秒 |

- 門後面就是真正的房間，不是另外一張圖
- 同一次瀏覽只需要推一次門。從作品頁回首頁，直接在房間裡
- 從 Google 或別人給的作品連結進來，直接看到那一頁，不會被門擋住
- 站在門口時，頁首的「作品」「教學」就能點，趕時間的審查者不用進房間
- 頁首的名字旁邊放一個小小的「走出房間」，按了回到門口

門的畫法和時間點照原型。做成 `src/components/room/Entrance.astro`，門上的牌子讀 `now.json`。站在門口時，房間要設 `inert`，這樣按 Tab 不會跑進房間，頁首不受影響。

首頁的 `<head>` 要放這一段，而且要在畫面出現前執行，才不會先閃一下房間：

```astro
<script is:inline>
  try { if (!sessionStorage.getItem('yao-entered')) document.documentElement.classList.add('at-door'); } catch {}
</script>
```

房間包在 `<main id="room" tabindex="-1">` 裡，頁首的 `z-index` 要比門高。

### 3.9 有人住的痕跡

讓人覺得「主人剛離開座位」，而不是逛一個選單。

- **會變的東西，都從後台改：** 門上的牌子、桌上的便條、電腦螢幕上正在放的作品
- **前景：** 靠近鏡頭的地方放盆栽和箱子的剪影，用 `#000F18`，不能擋到入口
- **深度：** 滑鼠移動時，前景偏移最多 13px，房間本體不動，這樣入口位置才準。手機和減少動態效果時關閉
- **生活感：** 椅子微微轉開、喝一半的杯子、沒收好的線材、便利貼。最多五樣，不要塞滿
- **作品的呼應：** 做完一件作品，可以在房間裡多放一個小物件

### 3.10 動態

**個性：紙片停格動畫。** 物件的動作用 `steps()` 一格一格走，像有人在移動紙片；只有鏡頭、光和換頁是滑順的。不要用通用的淡入、上浮、放大。

| 什麼時候 | 動什麼 |
|---|---|
| 一直在動（只有這三個） | 窗外的雨、塗鴉小人抖動的線、門牌輕輕晃 |
| 滑到「關於我」 | 照片和大衣晃一下 |
| 滑到「教學」 | 四本書輪流跳起來，燈籠搖 |
| 滑到「遊戲與互動」 | 螢幕自己打起乒乓，馬克杯冒煙 |
| 滑到「繪圖」 | 鉛筆把圖重新畫一遍 |
| 滑到「影像與投影」 | 太陽從山後升起，鳥飛過 |
| 滑到「音樂」 | 琴鍵自己彈，音箱震出圓圈 |
| 滑到「裝置與動力」 | 吊燈晃，螺絲起子轉三下、突然反轉、卡住抖 |
| 點進去 | 光放大成一頁（0.55 秒），返回時縮回那盞燈（0.4 秒） |

**塗鴉小人**是整個房間的主角，用程式每秒重畫 12 次，線會抖，像畫在作業本上的火柴人。你看哪裡他就跑到哪裡揮手，太久沒理他會坐下，點他會跳。以後可以換成我自己畫的影格。

- 同時只有一個物件在表演，滑開就停
- 只動 `transform`、`opacity` 和 `clip-path`，桌機保持每秒 60 格
- 系統設定「減少動態效果」時全部停掉，燈直接亮、頁面直接換
- 教學內文和作品內文頁不放任何裝飾動畫

---

## 4. 視覺規格

### 4.1 顏色

| 名稱 | 色碼 | 用途 |
|---|---|---|
| Deep Space Blue | `#003049` | 夜晚的牆、深色頁面底色、淺色頁面的文字 |
| Vanilla Custard | `#EAE2B7` | 深色頁面的文字、閱讀頁底色 |
| Sunflower Gold | `#FCBF49` | 光、深色頁面的連結與聚焦框 |
| Vivid Tangerine | `#F77F00` | 光、色塊 |
| Flag Red | `#D62828` | 光、地板、色塊 |

輔助色：`#001D2E`（天花板、地板、標籤底）、`#A81E1E`（米黃底上的小字連結），以及 3.3 那組只在房間裡用的夜晚藍。不要再加其他色相。

### 4.2 哪些顏色可以疊在一起

對比值是算出來的。一般文字要 4.5 以上，大字（24px 以上）要 3 以上。

| 文字／底色 | 對比 | 可以用在 |
|---|---|---|
| 米黃／深藍，或反過來 | 10.6 | 任何文字 |
| 金黃／深藍，或反過來 | 8.4 | 任何文字 |
| 深藍／橘，或反過來 | 5.3 | 任何文字 |
| `#A81E1E`／米黃 | 5.6 | 任何文字 |
| 米黃／紅 | 3.8 | 只能大字 |
| 金黃／紅 | 3.0 | 只能大字，盡量不用 |
| 紅／深藍 | 2.8 | **不能放文字，也不能當唯一的邊界** |
| 橘／米黃、金黃／米黃、橘／紅 | 2.0 以下 | **不能放文字** |

### 4.3 頁面調性

- **房間、作品列表**：深藍底。作品列表像色票海報，大色塊無縫拼接，大小不一
- **作品內頁**：深藍底，讓影像跳出來
- **教學、關於**：米黃底深藍字，像開著燈讀書

分類的顏色就是它那盞燈的顏色，見 3.1 的「分類頁底色」。米黃、金黃、橘底用深藍字；紅底用米黃字，而且字要 24px 以上，頁首在紅底頁面改用深色底。
每塊都要有分類文字，不能只靠顏色分辨。

### 4.4 字體與排版

- 標題、標籤：粉圓 `@fontsource/huninn`，只有一種粗細，不要加粗
- 內文：`@fontsource-variable/noto-sans-tc`
- 程式碼：`ui-monospace, Consolas, monospace`
- 內文 17px，行高 1.9，每行最多 38 個中文字
- `<html lang="zh-Hant-TW">`，英文頁用 `lang="en"`

---

## 5. 內容

### 5.1 首批作品

狀態：`done` 完成、`wip` 製作中、`concept` 概念、`study` 學習練習。狀態要顯示在頁面上。

| slug | 作品 | 分類 | 狀態 | 備註 |
|---|---|---|---|---|
| `my-doodle-is-alive` | 我的塗鴉活啦 | game | 待我確認 | repo：`YAOAOAO7121/MyDoodleIsAliveeeee`，C++ 桌面遊戲，放試玩影片和 GitHub 連結 |
| `win98-grocery` | Win98 雜貨桌面 | game | wip | 做完後直接放網頁版連結 |
| `farewell` | 一場沒有人來的告別式 | game | 待我確認 | repo：`YAOAOAO7121/farewell`；要不要公開放上來，待我確認 |
| `screwdrivers` | 螺絲起子鎖螺絲起子 | installation | wip | 放機構模擬與製作過程 |
| `yuci-yuci` | 於此、與此 | installation | concept | 放草圖、材料、概念 |
| `time-machine` | 時光機 | installation | done | |
| `edible-ingredients` | 取其成分可食用 | installation | 待我確認 | 團隊作品，寫清楚我負責的部分 |
| `mid-autumn` | 中秋詠月 | video | done | |
| `dome-projection` | 球幕沉浸投影 | video | study | 註明參考的教學 |
| `east-gate` | 東門城投影 | video | study | 註明參考的教學 |
| `game-music` | 遊戲配樂與音效 | music | 待我確認 | 頁面上直接播放 |
| `drawings` | 繪圖選集 | drawing | done | 圖庫形式 |

精選三件（`featured: 1` 到 `3`）建議：我的塗鴉活啦、螺絲起子鎖螺絲起子、時光機。待我確認。

### 5.2 作品頁的順序

1. 標題、一句話、狀態、年份
2. 主視覺（影片優先，其次大圖）
3. 資訊列：我的角色、團隊、工具、連結
4. 這是什麼（2 到 3 段）
5. 為什麼做
6. 怎麼做的：草圖、失敗的版本、關鍵決定
7. 結果與下一步
8. 相關教學、下一件作品

沒有內容的段落整段不顯示。

### 5.3 教學的五個主題

| topic | 名稱 |
|---|---|
| `game-dev` | Unity 與遊戲開發 |
| `creative-code` | Shader、創意程式、TouchDesigner |
| `making` | 硬體與製作 |
| `workflow` | Blender、音樂、影像流程 |
| `drawing-notes` | 繪圖心得與學習紀錄 |

- 難度分「入門、進階、筆記」。學習紀錄用「筆記」，不用寫成完整教學
- 系列文自動顯示上一篇、下一篇和系列目錄
- 每篇開頭寫：會做出什麼、需要先會什麼、用的軟體版本
- 上線時至少要有一篇，哪一篇待我確認；還沒有文章的主題不要顯示空分類

### 5.4 內容鐵則

- **不要替我編內容。** 年份、展出、角色、隊友、得獎、心得，沒有資料就寫 `TODO：`，然後列清單問我
- 標題和摘要用我的說法，不要寫成廣告
- 團隊作品一定列出隊友和分工，放隊友名字前先問過他們
- 用 AI 協作的作品，在工具欄如實寫出
- 不放學號、住址、電話、課表
- 還沒確認的作品先設 `draft: true`；年份、狀態這種不能填 `TODO：` 的欄位先放暫定值，並列進問我的清單
- 草稿在 `npm run dev` 看得到，正式建置時不輸出
- 寫一支 `scripts/check-content.mjs`：非草稿的內容裡還有 `TODO` 就報錯（冒號打成半形也算）。只在部署時執行，不擋平常的建置

---

## 6. 技術

| 項目 | 選擇 | 原因 |
|---|---|---|
| 框架 | Astro 7（需要 Node 22.23.4 以上，建議裝 24） | 輸出純靜態網頁，適合 GitHub Pages；內容用 Markdown 寫 |
| 後台 | Sveltia CMS（`/admin/`） | 直接改 GitHub 裡的檔案，不用伺服器和資料庫；介面有繁體中文 |
| 內容 | MDX + Content Collections | 新增作品只要加一個資料夾，欄位漏填會在建置時報錯 |
| 樣式 | 一般 CSS + CSS 變數 | 顏色不多，不需要 Tailwind |
| 動畫 | CSS transition、Web Animations API | 不裝動畫套件 |
| 互動 | Astro 元件裡的 TypeScript | 不用 React |
| 程式碼區塊 | `astro-expressive-code` | 有複製鈕、檔名、行號標示 |

安裝：

```bash
npm init -y && npm pkg set type=module scripts.dev="astro dev" scripts.build="astro build"
npm i astro @sveltia/cms @astrojs/mdx @astrojs/sitemap astro-expressive-code @fontsource/huninn @fontsource-variable/noto-sans-tc
npm i -D @astrojs/check typescript@6  # @astrojs/check 還不支援 TypeScript 7
```

### 6.1 檔案結構

```
docs/SPEC.md
docs/room-prototype.html         房間的美術與動態範本
CLAUDE.md
astro.config.mjs
public/portfolio.html            舊網址轉址
public/admin/config.yml          後台設定
src/
  content.config.ts
  content/works/<slug>/index.zh.mdx   作品，圖片放同一個資料夾
  content/works/<slug>/index.en.mdx
  content/learn/<slug>/index.mdx
  content/room/now.json          門牌、便條、螢幕上的作品
  content/about/about.json       關於頁的自介、聯絡方式
  components/room/               房間、物件、玩具
  components/                    WorkTile、VideoEmbed、AudioPlayer、ShaderDemo
  layouts/                       Base、Work、Learn
  i18n/ui.ts                     介面文字的中英對照
  lib/url.ts
  pages/[...lang]/               中英文共用的頁面：首頁、作品、關於
  pages/                         只有中文的頁面：教學、404、後台
  styles/tokens.css
  assets/room/                   之後的手繪圖
  assets/share/                  分享預覽圖，從房間截下來的，1200 × 630
```

### 6.2 `astro.config.mjs`

```js
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import expressiveCode from 'astro-expressive-code';

export default defineConfig({
  site: 'https://yaoaoao7121.github.io',
  base: '/YAOAOsWebsite',
  trailingSlash: 'always',
  integrations: [
    expressiveCode({ themes: ['night-owl'] }), // 必須放在 mdx() 前面
    mdx(),
    sitemap({ filter: (page) => !page.includes('/admin/') }),
  ],
});
```

因為網址後面有 `/YAOAOsWebsite`，**所有站內連結都要經過 `url()`**，不能直接寫 `href="/works/"`。

`src/lib/url.ts`：

```ts
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}/${path.replace(/^\//, '')}`;
```

### 6.3 `src/content.config.ts`

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 檔案：<slug>/index.zh.mdx、<slug>/index.en.mdx → id 是 "<slug>/zh"、"<slug>/en"
const works = defineCollection({
  loader: glob({
    base: './src/content/works',
    pattern: '*/index.{zh,en}.mdx',
    generateId: ({ entry }) => entry.replace(/\/index\.(zh|en)\.mdx$/, '/$1'),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(80),
      category: z.enum(['game', 'installation', 'video', 'music', 'drawing']),
      status: z.enum(['done', 'wip', 'concept', 'study']),
      year: z.number(),
      role: z.string(),
      team: z.array(z.string()).default([]),
      tools: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      video: z.string().optional(),
      links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
      featured: z.number().optional(), // 1、2、3 = 精選順序
      draft: z.boolean().default(false),
    }),
});

const learn = defineCollection({
  loader: glob({
    base: './src/content/learn',
    pattern: '*/index.mdx',
    generateId: ({ entry }) => entry.replace(/\/index\.mdx$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(80),
    topic: z.enum(['game-dev', 'creative-code', 'making', 'workflow', 'drawing-notes']),
    level: z.enum(['入門', '進階', '筆記']),
    series: z.string().optional(),
    part: z.number().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    relatedWork: z.string().optional(), // works 的 slug
    draft: z.boolean().default(false),
  }),
});

// 房間現在的樣子，由後台編輯
const room = defineCollection({
  loader: glob({ base: './src/content/room', pattern: 'now.json' }),
  schema: z.object({
    status: z.enum(['in', 'out', 'busy']),
    note: z.string().max(40),
    noteEn: z.string().max(60).optional(), // 沒填就貼中文那張
    onScreen: z.string().optional(), // works 的 slug
  }),
});

// 關於頁的文字，由後台編輯
const about = defineCollection({
  loader: glob({ base: './src/content/about', pattern: 'about.json' }),
  schema: z.object({
    name: z.string(),
    summary: z.string().max(80), // 搜尋結果和分享連結時的介紹，頁面上看不到
    summaryEn: z.string().optional(),
    intro: z.string(), // 空一行就是下一段
    introEn: z.string().optional(),
    contacts: z
      .array(z.object({ label: z.string(), labelEn: z.string().optional(), text: z.string(), url: z.string().optional() }))
      .default([]),
  }),
});

export const collections = { works, learn, room, about };
```

### 6.4 影音與遊戲

- **影片**：放 YouTube 或 Vimeo，頁面先顯示封面，點了才載入播放器。不要把影片放進 repo
- **圖片**：用 Astro 的 `<Image />`。從後台上傳會自動縮圖，手動放的長邊先縮到 2400px
- **音樂**：MP3 或 M4A，按播放才載入
- **Unity 遊戲**：放 itch.io 再嵌入。真的要放自己網站時，匯出設定要開 Decompression Fallback，因為 GitHub Pages 不能設定壓縮標頭
- **Shader 範例**：`<ShaderDemo>` 用 WebGL 畫在 canvas，捲到畫面內才跑，離開就停
- 整個網站上限 1 GB，每月流量約 100 GB（GitHub Pages 的限制）

### 6.5 部署 `.github/workflows/deploy.yml`

```yaml
name: Deploy
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
# 在後台連續存檔時一個一個來，舊的才不會蓋掉新的
concurrency:
  group: pages
  cancel-in-progress: false
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: node scripts/check-content.mjs
      - uses: withastro/action@v6
        with:
          node-version: 26 # 和本機一樣
          build-cmd: npx astro check && npm run build
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5
```

`package-lock.json` 要一起 commit。

### 6.6 後台 `/admin/`

在瀏覽器裡新增作品、寫教學、換圖片、改門牌。按儲存就是在 GitHub 的 `main` 上 commit，接著自動重新部署，幾分鐘後網站更新。

**為什麼只有我能編輯**

- 登入要用 GitHub 權杖，而且這個帳號必須有這個 repo 的寫入權限。別人打開 `/admin/` 只會看到登入畫面
- 真正的鎖在 GitHub，不在網頁上，所以不要另外做密碼頁
- 不要把別人加成 repo 的協作者，加了他就能登入後台

**第一次登入**

1. GitHub → Settings → Developer settings → Fine-grained personal access tokens → 建立新權杖
2. Repository access 只選 `YAOAOsWebsite`
3. 權限只開 **Contents：Read and write**，設定到期日（例如 90 天）
4. 打開 `/admin/`，選「使用存取權杖登入」，貼上權杖

**在自己電腦上試**（不用權杖，也不會推到 GitHub）

1. `npm run dev`，用 Chrome 或 Edge 打開 `/YAOAOsWebsite/admin/index.html`。其他瀏覽器不能選資料夾
2. 選「使用本機儲存庫」，再選電腦上的專案資料夾。畫面上寫的是 repo 名稱，和資料夾名稱不同沒關係
3. 儲存會直接改資料夾裡的檔案，不會 commit
4. 剛新增的作品如果內頁打不開，重開一次 `npm run dev`。這是 Astro 開發伺服器的問題，正式建置不受影響

**新增和修改**

- 新增作品或教學：按「新增」，填「網址代號」和其他欄位，寫好後關掉「草稿」再儲存。網址代號在右邊的面板；手機要按右上角「⋮」→「網址代號」
- 網址代號存檔後不能在後台改。要改就請 Claude Code 改資料夾名稱，並更新教學的「相關作品」和 `now.json`
- 封面和內文圖片直接上傳，會存進那一篇自己的資料夾。刪除作品時，圖片會一起刪掉
- 音檔從「媒體」→「全域媒體」上傳，內文用原始碼模式寫 `<AudioPlayer title="曲名" src="uploads/檔名.mp3" />`
- 門牌、便條、螢幕上的作品，在「房間現在的樣子」改
- 作品的英文版在同一頁切到「英文」寫。分類、年份、封面、草稿、連結的網址跟著中文走；名稱、介紹、工具、團隊、連結的文字、內文要另外填
- 自介和聯絡方式，在「關於我」改

**要注意的事**

- 權杖會存在那台電腦的瀏覽器裡。只在自己的電腦登入，不要貼給任何人，也不要貼給 Claude 或寫進檔案；弄丟就到 GitHub 撤銷
- 我所有的 GitHub Pages 專案共用同一個網域，瀏覽器儲存空間也共用，所以那些網站都不要放來路不明的第三方程式
- **草稿不是秘密。** repo 是公開的，草稿不會出現在網站上，但在 GitHub 看得到。不能公開的東西不要放進來
- 後台會直接推到 `main`，所以用 Claude Code 改東西之前，先 `git pull`
- 文章裡還有 `TODO：` 又沒勾草稿時，部署會失敗，網站維持舊的樣子

**分工**

| 我在後台做 | 交給 Claude Code |
|---|---|
| 新增、修改作品和教學 | 版面、房間、動畫 |
| 上傳圖片（自動縮到 2400px 並轉 WebP） | 換上手繪物件 |
| 門牌、便條、螢幕上的作品 | 新增欄位或分類 |
| 關於頁的自介、聯絡方式 | |

教學預設用原始碼模式編輯，因為文章裡會放 `<ShaderDemo>` 這類元件。

**設定為什麼這樣寫**

- 圖片和 mdx 放同一個資料夾，`image()` 才找得到。封面如果是 `/YAOAOsWebsite/uploads/…` 或外部網址，建置會失敗，所以這些選法都關掉了
- 網址代號用後台內建的欄位，不寫進 mdx。做成必填欄位的話，現有的作品檔裡沒有它，打開後會存不了
- `index.astro` 裡的 `partial` 和 `vite:beforeFullReload`，是為了開發時存檔不會重新整理頁面、退回登入畫面。升級 Astro 或 `@sveltia/cms` 後，用本機模式存一次檔確認

`src/pages/admin/index.astro`：

```astro
---
// 後台入口。頁面本身誰都打得開，但沒有這個 repo 的寫入權限就登入不了（SPEC 6.6）

// 不讓 Astro 在開發時加上工具列和重新整理用的程式；doctype 也會一起被拿掉，所以在下面自己補
export const partial = true;
---
<Fragment set:html="<!doctype html>" />
<html lang="zh-Hant-TW">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>房間後台</title>
  </head>
  <body>
    <script>
      import CMS from '@sveltia/cms';

      // 開發時檔案一變動，Vite 就會重新整理頁面；後台每次存檔都會動到檔案，會被踢回登入畫面，還可能存到一半。
      // Vite 會等這個 Promise 結束才重新整理，所以給它一個不會結束的。正式建置時這一行會被拿掉
      import.meta.hot?.on('vite:beforeFullReload', () => new Promise(() => {}));

      CMS.init();
    </script>
  </body>
</html>
```

`public/admin/config.yml`（用 `@sveltia/cms` 5.22.0 測過：新增作品和教學、上傳圖片和音檔、改門牌、修改舊作品，存出的檔案都能直接建置）：

```yaml
# 後台設定（SPEC 6.6）。欄位要和 src/content.config.ts 一致，改了一邊就要改另一邊
app_title: 房間後台
site_url: https://yaoaoao7121.github.io/YAOAOsWebsite
backend:
  name: github
  repo: YAOAOAO7121/YAOAOsWebsite
  branch: main
  auth_methods: [token]
# 全站共用的檔案，例如音檔。作品和教學的圖片放在各自的資料夾，見下面的 media_folder
media_folder: public/uploads
public_folder: /YAOAOsWebsite/uploads
media_libraries:
  default:
    config:
      folders: [entry] # 插圖時只列出那一篇自己的圖片。封面選到 public/uploads 的圖，建置會失敗
      max_file_size: 20000000
      slugify_filename: true
      transformations:
        raster_image: { format: webp, quality: 85, width: 2400, height: 2400 }
  stock_assets: false # 圖庫照片會存成外部網址，用在封面建置會失敗
field_defaults:
  richtext:
    captioned_images: false # 圖說會存成 HTML，Astro 不處理裡面的圖片，網站上會破圖
output:
  omit_empty_optional_fields: true
slug:
  encoding: ascii
i18n:
  structure: multiple_files
  locales: [zh, en]
  default_locale: zh
  initial_locales: default

singletons:
  - name: room
    label: 房間現在的樣子
    file: src/content/room/now.json
    fields:
      - name: status
        label: 門上的牌子
        widget: select
        default: in
        options:
          - { label: 我在房間, value: in }
          - { label: 出門了, value: out }
          - { label: 趕作業中，請小聲, value: busy }
      - { name: note, label: 桌上的便條（中文）, widget: string, pattern: ['^.{0,40}$', 最多 40 字] }
      - { name: noteEn, label: 桌上的便條（英文）, hint: 留空就貼中文那張。, widget: string, required: false, pattern: ['^.{0,60}$', 最多 60 個字母] }
      - name: onScreen
        label: 電腦螢幕上正在放的作品
        widget: relation
        collection: works
        value_field: '{{slug}}'
        display_fields: [title]
        search_fields: [title]
        required: false
  - name: about
    label: 關於我
    file: src/content/about/about.json
    preview_path: about/
    fields:
      - { name: name, label: 名字, widget: string }
      - { name: summary, label: 一句話介紹（中文）, hint: 出現在搜尋結果和分享連結時，頁面上看不到。, widget: string, pattern: ['^.{1,80}$', 最多 80 字] }
      - { name: summaryEn, label: 一句話介紹（英文）, hint: 留空就顯示中文。, widget: string, required: false }
      - { name: intro, label: 自我介紹（中文）, hint: 空一行就是下一段。只能寫純文字。, widget: text }
      - { name: introEn, label: 自我介紹（英文）, hint: 留空就顯示中文。, widget: text, required: false }
      - name: contacts
        label: 聯絡方式
        label_singular: 聯絡方式
        hint: 會公開在網站上，只填願意給所有人看到的。
        widget: list
        required: false
        summary: '{{label}}：{{text}}'
        fields:
          - { name: label, label: 名稱, hint: 例如 Instagram, widget: string }
          - { name: labelEn, label: 名稱（英文）, hint: 和中文一樣就留空。, widget: string, required: false }
          - { name: text, label: 顯示的文字, hint: 例如帳號或信箱, widget: string }
          - { name: url, label: 連結, hint: '網址要有 https://。信箱寫成 mailto:你的信箱。留空就不能點。', widget: string, required: false, pattern: ['^(https?://|mailto:).+$', '要用 https:// 或 mailto: 開頭'] }

collections:
  - name: works
    label: 作品
    label_singular: 作品
    folder: src/content/works
    path: '{{slug}}/index'
    media_folder: '' # 圖片和 mdx 放同一個資料夾，image() 才找得到
    public_folder: ''
    extension: mdx
    format: yaml-frontmatter
    i18n: true
    slug:
      editable: [create]
      hint: 會變成網址的最後一段，例如 my-doodle。存檔後就不能在後台改了。
      pattern: ['^[a-z0-9-]+$', 只能用小寫英文、數字和連字號]
    preview_path: works/{{slug}}/
    link_path: /YAOAOsWebsite/works/{{slug}}/ # 內文加連結時建議的網址
    fields:
      - { name: title, label: 作品名稱, widget: string, i18n: true }
      - { name: summary, label: 一句話介紹, widget: string, i18n: true, pattern: ['^.{1,80}$', 最多 80 字] }
      - name: category
        label: 分類
        widget: select
        i18n: duplicate
        options:
          - { label: 遊戲與互動, value: game }
          - { label: 裝置與動力, value: installation }
          - { label: 影像與投影, value: video }
          - { label: 音樂, value: music }
          - { label: 繪圖, value: drawing }
      - name: status
        label: 狀態
        widget: select
        i18n: duplicate
        options:
          - { label: 完成, value: done }
          - { label: 製作中, value: wip }
          - { label: 概念, value: concept }
          - { label: 學習練習, value: study }
      - { name: year, label: 年份, widget: number, value_type: int, i18n: duplicate }
      - { name: role, label: 我負責的部分, widget: string, i18n: true }
      - { name: team, label: 團隊成員, widget: list, required: false, i18n: true }
      - { name: tools, label: 工具, widget: list, required: false, i18n: true }
      - { name: cover, label: 封面圖, widget: image, choose_url: false, required: false, i18n: duplicate }
      - { name: coverAlt, label: 封面圖的文字描述, widget: string, required: false, i18n: true }
      - { name: video, label: 影片網址（YouTube 或 Vimeo）, widget: string, required: false, i18n: duplicate }
      - name: links
        label: 相關連結
        widget: list
        required: false
        i18n: true
        fields:
          - { name: label, label: 文字, widget: string, i18n: true }
          - { name: url, label: 網址, widget: string, i18n: duplicate }
      - { name: featured, label: 精選順序（1 到 3，不精選就留空）, widget: number, value_type: int, min: 1, max: 3, required: false, i18n: duplicate }
      - { name: draft, label: 草稿（網站上不顯示）, widget: boolean, default: true, required: false, i18n: duplicate }
      - { name: body, label: 內文, widget: richtext, i18n: true, required: false }

  - name: learn
    label: 教學與筆記
    label_singular: 文章
    folder: src/content/learn
    path: '{{slug}}/index'
    media_folder: '' # 圖片和 mdx 放同一個資料夾，image() 才找得到
    public_folder: ''
    extension: mdx
    format: yaml-frontmatter
    slug:
      editable: [create]
      hint: 會變成網址的最後一段，例如 my-doodle。存檔後就不能在後台改了。
      pattern: ['^[a-z0-9-]+$', 只能用小寫英文、數字和連字號]
    preview_path: learn/{{slug}}/
    link_path: /YAOAOsWebsite/learn/{{slug}}/
    fields:
      - { name: title, label: 標題, widget: string }
      - { name: summary, label: 一句話介紹, widget: string, pattern: ['^.{1,80}$', 最多 80 字] }
      - name: topic
        label: 主題
        widget: select
        options:
          - { label: Unity 與遊戲開發, value: game-dev }
          - { label: Shader、創意程式、TouchDesigner, value: creative-code }
          - { label: 硬體與製作, value: making }
          - { label: Blender、音樂、影像流程, value: workflow }
          - { label: 繪圖心得與學習紀錄, value: drawing-notes }
      - { name: level, label: 難度, widget: select, options: [入門, 進階, 筆記] }
      - { name: series, label: 系列名稱, widget: string, required: false }
      - { name: part, label: 系列第幾篇, widget: number, value_type: int, required: false }
      - { name: date, label: 日期, widget: datetime, type: date }
      - { name: updated, label: 更新日期, widget: datetime, type: date, required: false }
      - name: relatedWork
        label: 相關作品
        widget: relation
        collection: works
        value_field: '{{slug}}'
        display_fields: [title]
        search_fields: [title]
        required: false
      - { name: draft, label: 草稿（網站上不顯示）, widget: boolean, default: true, required: false }
      - { name: body, label: 內文, widget: richtext, modes: [raw, rich_text] }
```

欄位要和 6.3 一致。改了其中一邊，另一邊要一起改。

---

## 7. 品質標準

- 只用鍵盤可以走完整個網站，聚焦框看得見
- 每張圖有替代文字，裝飾用的圖用空的 `alt`
- 360px 寬的手機不會出現整頁的橫向捲軸（房間自己的滑動區除外）
- 後台的程式不能被其他頁面載入
- 首頁傳輸量在 600 KB 以內，字型只載入用到的分段
- 每頁有自己的標題、摘要和分享預覽圖；中英頁互相標 `hreflang`
- 手機模式 Lighthouse：無障礙 95 以上、效能 90 以上

---

## 8. 開工前，我要自己做的事

- [ ] **先救舊作品資料。** 舊站的作品卡只存在瀏覽器裡，沒有存進 GitHub。用當初填資料的那個瀏覽器打開舊站的 Works 頁，按 F12，在 Console 執行下面這行，貼到文字檔存好：

  ```js
  copy(JSON.stringify({ v2: localStorage.getItem('works_shi_en_v2'), v1: localStorage.getItem('works_shi_en') }))
  ```

  如果當初是在電腦上直接開 HTML 檔填的，那個檔案也要打開做一次。沒填過就跳過。
- [ ] 確認聯絡信箱。舊站的 `hello@shi-en.com` 看起來是範例，Instagram、GitHub、Behance 也都是空連結
- [ ] 三件精選作品，各準備 1 張主圖、3 到 6 張過程圖、一段 30 到 90 秒影片
- [ ] 每件作品用自己的話寫三句：這是什麼、為什麼做、我負責哪部分
- [ ] 回答 5.1 和 5.3 的「待我確認」

---

## 9. 分階段製作

每個階段開一個新的 Claude Code 對話，做完、我看過、commit，再進下一階段。

### 階段 0：備份與空站

> 讀 `docs/SPEC.md`。先做階段 0：把目前的 main 標成 tag `v1-autumn` 並推上去，開分支 `rebuild`，在上面移除舊檔案，建立 Astro 專案、`astro.config.mjs`、`url.ts`、`tokens.css`、基本版型和頁首。依第 10 節建立 `CLAUDE.md`。先給我計畫，我同意後再動手。不要合併到 main。

完成標準：`npm run build` 成功；`npm run dev` 看得到頁首和空白首頁；舊站還在線上。

### 階段 1：內容系統

> 做階段 1：`content.config.ts`、作品列表與篩選、作品內頁、教學總覽與內頁、關於頁。依 5.1 建立 12 個作品的 `index.zh.mdx`，已知的資訊填進去，不知道的寫 TODO。最後把所有 TODO 整理成一張清單問我。

完成標準：開發模式下每個作品頁都打得開；篩選後網址會變，重新整理還在；故意漏填一個必填欄位，建置會報錯。

### 階段 2：後台

> 做階段 2：依 6.6 加上 `/admin/`。用本機模式測試：新增一件測試作品、上傳封面、改門牌，確認存出來的檔案能通過 `npm run build`，再把測試資料刪掉。不要向我要權杖。

我自己試：`npm run dev`，用 Chrome 或 Edge 打開 `/YAOAOsWebsite/admin/index.html`，選「使用本機儲存庫」再選專案資料夾。這樣不用權杖，也不會推到 GitHub。

完成標準：我能自己新增一件作品、改門牌，不用碰程式碼。

### 階段 3：房間（靜態）

> 做階段 3：把 `docs/room-prototype.html` 的房間拆成 Astro 元件，每樣東西一個檔案，畫面要和原型一樣。這階段先做靜態和燈光，不做動畫。連結要是真的 `<a href>`，標籤和入口在建置時就產生。完成後把原型和網站各截一張 1440 × 810 的圖並排給我看。

完成標準：和原型看不出差別；關掉 JavaScript 還看得到房間、點得到連結；手機可以左右滑。

### 階段 4：進門與生活感

> 做階段 4：接上原型裡的門、進門、七組物件動畫、塗鴉小人、光放大成頁面。門牌、便條、螢幕接上 `now.json`。做完錄下或截圖：門口、門開一半、剛進房間、滑過工作檯、換頁中途。

完成標準：第 3.10 節的表逐項對得上；第一次來會看到門，回首頁不會再看到；在門口時頁首能點；只用鍵盤也能進門；直接打開作品連結不會遇到門；減少動態效果時正常。

### 階段 5：玩具

> 做階段 5：依 3.5 一次做一個玩具，順序是電燈開關、螺絲起子、小鍵盤、窗戶、便條紙。畫法和動作要跟原型同一種個性。每做完一個停下來讓我試。

完成標準：玩具不會擋到入口；鍵盤也能操作；減少動態效果時正常。

### 階段 6：英文版與檢查

> 做階段 6：加上英文介面和 `/en/` 頁面，門和房間也要有英文。把三件精選作品翻成英文初稿，翻不準的詞標出來問我。接著照第 7 節逐項檢查，回報哪些沒過。

完成標準：第 7 節全部通過；沒有連到 404 的站內連結。

### 階段 7：上線

> 做階段 7：加入 `deploy.yml`，確認要公開的內容沒有殘留的 TODO，列出這次合併會改變什麼，等我說可以再合併到 main。

合併前，我要到 repo 的 Settings → Pages，把 Source 改成 **GitHub Actions**。
上線後，我照 6.6 建立權杖，登入線上的後台，改一次門牌，確認網站會跟著更新。
要退回舊站時：Source 改回 Deploy from a branch，從 `v1-autumn` 開一個分支指定給它。

### 之後

- 用自己的手繪圖逐件替換房間物件（3.7）
- Win98 雜貨桌面做完後，讓房間裡的電腦可以直接開起來玩
- 補完其他作品的英文版

---

## 10. `CLAUDE.md` 的內容

```md
# YAOAOAO 個人網站

Astro 靜態網站，部署在 GitHub Pages 的 /YAOAOsWebsite 子路徑。
完整規格在 `docs/SPEC.md`，動手前先讀相關章節。

## 指令
- `npm run dev`：開發
- `npx astro check && npm run build`：每次改完都要通過

## 規則
- 用繁體中文回覆我，程式碼註解也用繁體中文
- 站內連結一律用 `url()`，不直接寫 `/開頭`
- 顏色只用 `src/styles/tokens.css` 裡的變數，搭配方式看 SPEC 4.2
- 房間的美術和動態以 `docs/room-prototype.html` 為準；不用漸層、模糊、陰影
- 物件動畫用 `steps()`，不用通用的淡入上浮
- 不編造作品資訊，缺資料寫 `TODO：` 並問我
- 不新增套件，除非先說明原因並得到我同意
- 改畫面後要截圖自己看過，桌機和手機各一張
- 不要直接推到 main
- 後台會直接 commit 到 main，開始改之前先 `git pull`
- `content.config.ts` 和 `public/admin/config.yml` 的欄位要同步
- 不要向我要 GitHub 權杖，也不要把權杖寫進任何檔案
```

---

## 11. 怎麼開始

1. 做完第 8 節的第一項
2. 把 repo 複製到電腦：`git clone https://github.com/YAOAOAO7121/YAOAOsWebsite.git`
3. 建立 `docs` 資料夾，把 `SPEC.md` 和 `room-prototype.html` 都放進去
4. 在專案資料夾開啟 Claude Code，貼上階段 0 的指令

## 12. 日後新增內容

平常自己在後台新增就好，下面是想請 Claude Code 幫忙時用的：

- 新作品：「依 SPEC 5.2 新增作品 `<slug>`，素材在 `<資料夾>`，先問我缺什麼。」
- 新教學：「把這份筆記整理成 `/learn/` 的文章，主題 `<topic>`，保留我的語氣，程式碼要實際跑過。」
- 換手繪圖：「我畫好 `workbench.png` 了，依 SPEC 3.7 換掉，前後各截一張圖。」
