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
