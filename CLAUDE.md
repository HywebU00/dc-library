# 設計中心設計資料庫：Claude Code 交接文件

> 接手日期：2026-12-02。這份文件放在 repo 根目錄，Claude Code 開啟這個資料夾時會自動讀取。之後這個站的新增與修改都由 Claude Code 在這個 repo 進行。
> 前一階段在 claude.ai（Cowork）開發，歷史紀錄在 claude.ai 專案「設計中心管理」的 `claude/motion-prompt-library.md` 與 `claude/motion-prompt-library-log.md`。

## 1. 這是什麼

凌網設計中心內部用的設計資源網站，給 UI／UX 設計師與前端切版人員使用。純靜態網站：沒有建置步驟、沒有套件管理、沒有後端。

- Repo：https://github.com/HywebU00/dc-library（公開）
- 網站：https://hywebu00.github.io/dc-library/（GitHub Pages，`main` 分支根目錄）
- 舊版：claude.ai Artifact「設計中心設計資料庫」v66 是 2026-12-02 的快照，之後不再更新；以 GitHub Pages 為準。

### 七個分頁
| 分頁 | 內容 | 主要檔案 |
|---|---|---|
| 動畫庫 | 754 個微動畫：可調參數的即時預覽、可複製的 AI 提示詞與 HTML/CSS | `data*.js`、`anims-*.js`、`stage*.css`、`taxonomy.js`、`app.js` |
| 影片 | 24 個運鏡提示詞（V01–V24） | `data-video.js`、`anims-video.js` |
| 漸層 | 漸層產生器（CSS／提示詞／PNG） | `gradient.js` |
| 圖片提示詞 | 設計中心 Notion「圖像prompt」資料庫 21 筆 | `data-images.js`、`img/` |
| 資料版型 | 100 種簡報／資訊圖表版型與提示詞產生器 | `data-layouts.js`、`layout-draw.js` |
| 收藏網站 | 126 個參考網站 | `sites.js`、`img/sites/` |
| 怎麼用 | 使用說明 | `index.html` 內 `#view-help` |

其他：`pages.js`（圖片提示詞、資料版型、收藏網站三頁的渲染）、`skill/`（給 Claude 用的 motion-prompt-library 技能包）、`vendor/swiper`（輪播條目用）、`.nojekyll`（讓 Pages 不經 Jekyll）。

## 2. 和 Veela 合作的規則

- 一律用**繁體中文**（台灣用語）回覆與撰寫內容，不用 emoji。
- Veela 是設計中心主管，喜歡深入、專業、查證過的討論；說明要直接、具體，不要灌水。
- 介紹網站或工具前要**實際打開查證**（授權、價格、是否停更、數量），不要憑印象寫；查不到就寫「未明寫」。
- 公司主要做**政府網站標案**，交付需通過無障礙（台灣無障礙 AA）。任何動畫或建議都要考慮：鍵盤操作、`:focus-visible`、`prefers-reduced-motion`、閃動每秒不超過 3 次、不能只靠動態傳達資訊。
- 改完先在本機看過（見第 6 節）再 commit；commit 訊息用中文寫清楚改了什麼。
- 推送：`git push origin main`，Pages 約 1–2 分鐘後更新。

## 3. 不能動的設定

- `index.html` 的 `<meta name="robots" content="noindex, nofollow, noarchive, noimageindex">` 與 `googlebot` 同設定：Veela 不要被搜尋引擎收錄。**不要加 robots.txt 擋爬蟲**（擋了爬蟲就讀不到 noindex）。
- `.nojekyll` 要保留。
- 所有路徑都用相對路徑（網站在 `/dc-library/` 子路徑下）。
- 不要引入建置工具或框架；新增程式維持原生 JS、CSS。
- 外部資源目前只有 Google Fonts。

## 4. 常見工作：新增收藏網站（最常做）

### 步驟
1. **先查重**：`grep -n -i "<網域關鍵字>" sites.js`。已存在就告訴 Veela，不要重複加。
2. **打開網站查證**：是什麼、規模（數量）、授權／價格、最後更新、和設計中心的關聯（政府網站、HyUI、無障礙）。
3. **截圖當縮圖**：1280×800 視窗截首頁，存成 `img/sites/<slug>.webp`，800×500、quality 80。
   - 先拒絕 cookie 同意、關掉彈窗、移除或裁掉廣告。
   - 動畫或 WebGL 頁面等幾秒再截；首頁太空就捲一點再截，或把標題區和內容區拼起來。
   - 可用 Playwright（`npx playwright screenshot` 或腳本）＋`cwebp`／Pillow 轉檔。
4. **在 `sites.js` 最後的 `];` 前面加一筆**：

```js
  { title: '網站名稱', url: 'https://example.com/', cat: '網站靈感', thumb: 'img/sites/example.webp', added: 'YYYY-MM-DD',
    intro: ['是什麼（含規模）', '主要內容', '功能特色', '適合用在哪裡', '注意：授權／付費／停更／無障礙等'] },
```

### intro 的寫法（2026-12-02 起：條列，每站至少 5 點）
- 字串陣列，**每站最少 5 點、最多 6 點**；每點是短句、不加句號，在卡片上盡量一到兩行內。
- 建議順序：
  1. 是什麼（類型＋規模，例如「日本網站藝廊，收錄 5,500+ 個網站」）
  2. 主要內容或分類
  3. 功能特色（篩選、下載格式、可否複製程式碼、MCP 等）
  4. 適合設計中心用在哪裡（政府網站、HyUI、提案、簡報……）
  5. 注意事項或與本站的關聯
- 以「注意：」開頭的點會顯示成驚嘆號提醒（`pages.js` 的 `li.warn`），只用在授權、付費、停更、無障礙、版權這類風險；可以有兩點「注意：」。
- 和本站動畫庫有關的寫出來，例如「本站 S41–S50 的參考來源」。
- 數字（數量、價格、星數）要以網站當下標示為準，寫「約」或「+」，不要自己估。

範例：

```js
  { title: 'BANNER LIBRARY', url: 'https://design-library.jp/', cat: '網站靈感', thumb: 'img/sites/banner-library.webp', added: '2026-11-23',
    intro: ['日本的廣告 Banner 藝廊', '收錄 8,400+ 張實際投放過的 Banner', '可依產業、風格、主題、形狀、主色、媒體篩選', '有排行榜與當季推薦標籤', '做活動 Banner、輪播圖、社群宣傳圖時參考'] },
```

### 分類（`cat`）
目前使用：`AI 提示詞`、`AI 工具`、`動畫 / 元件`、`動畫函式庫`、`字體`、`漸層 / 色彩`、`網站靈感`、`插圖 / 圖示`、`圖片素材`、`台灣設計公司`、`實用工具`、`設計系統`。分類按鈕由資料自動產生，新增分類直接寫新字串即可，但先和 Veela 確認。

### 刪除收藏網站
刪掉 `sites.js` 那一筆，並刪除對應的 `img/sites/*.webp`。

## 5. 新增動畫條目（較複雜）

### 資料結構
每個條目是 `ENTRIES` 裡的一個物件，主要欄位：

| 欄位 | 說明 |
|---|---|
| `id` | 編號，系列字母＋兩位數（例：`S41`、`U20`）。編號是挑選清單與 skill 的對應鍵，不可重複、不可改。 |
| `zh` / `en` | 中文名／英文名（畫面不顯示日文） |
| `desc` | 一句話概要 |
| `motion` | 動作描述（進提示詞），可用 `{dur}`、`{text}` 等參數佔位 |
| `spec` | 實作規格（數值、easing、無障礙共同規格）；互動元件必填 |
| `params` | 可調參數，用 `P.dur()`、`P.c1()`、`P.bg()`、`P.text()` 等 helper |
| `render` | 渲染器名稱，對應 `R[render] = (root, p, ctx) => {...}` |
| `srcText` | 來源說明（參考哪個網站、是否重寫） |

### 新增一批的做法（照第十六批 `data-k7.js` / `anims-k7.js` / `stage18.css`）
1. 新建 `data-kN.js`（條目）、`anims-kN.js`（渲染器）、`stageNN.css`（樣式，class 加批次前綴避免衝突，例如 `.k7...`）。
2. 在 `index.html` 依序加 `<link>` 與 `<script>`；data 檔要在對應 anims 檔之前，全部要在 `data-added.js`、`taxonomy.js` 之前。
3. `taxonomy.js`：用 `put(cat, group, 'ID ID ...')` 指定分類（舊鍵會經 `REMAP` 轉成新的 10 類 35 群組）；觸發方式特殊的寫進 `TRIGGER_ID`；小元件要放大就加進 `ZOOM`。沒指定的會掉進「其他／未分類」。
4. `data-added.js`：在最後加一行 `'ID ID ...'.split(' ').forEach(id => ADDED[id] = 'YYYY-MM-DD');`，卡片才會顯示 NEW 並能依「最新加入」排序。
5. `data-tech.js`：在 `TECH` 物件加上新渲染器的技術標籤（`純 CSS`、`CSS+JS`、`Canvas`、`SVG`、`3D`、`JS 逐格`）。原本由 `gen-tech.js` 自動掃描產生，該腳本已遺失，目前手動補。
6. 更新 `skill/motion-prompt-library/`：`catalog.tsv`、`catalog.json` 各加一列，`entries/<ID>.md` 每條一檔（格式照現有檔案）。原本由 `export-skill.js` 產生，也已遺失。**建議第一次加動畫時，先重寫一支 `tools/export-skill.mjs`**：用 Playwright 開 `index.html`，讀 `window.ENTRIES`（已套用 taxonomy）輸出 catalog 與 entries，以後就不用手寫。

### 寫動畫的規則
- 一律**依效果描述自己重寫**，不要複製來源網站的程式碼（例：Hover.css 商用需付費授權，U20–U30 是重寫版）。來源寫進 `srcText`。
- 卡片底色規則（`taxonomy.js` 的 `BG_RULE`）：介面類（ui、nav、state、car）用米白底 `l`，其他用深色底 `d`；主色只當強調色，不要整片鋪滿。例外放 `BG_KEEP`。
- 示範物件共用 `stage17.css` 的 token（`--t1/--t2/--t3`、`--ph`、`--ui-r`、`--ui-sh`），讓卡片風格一致。
- 「複製 HTML + CSS」由 `app.js` 的 `extractCode()` 從預覽 DOM 擷取：`animation` 簡寫裡如果用 `var()`，**把 delay 也寫進簡寫**，不要另外寫 `animation-delay`（Chrome 會序列化成空值）。
- 動畫庫卡片底部有「複製提示詞」按鈕（`app.js` 的 `cardPrompt()`，用預設參數產生），新條目不需另外處理。

## 6. 本機預覽與檢查

```bash
python3 -m http.server 8000
# 開 http://localhost:8000/
```

每次修改後至少確認：
- 瀏覽器 console 沒有錯誤。
- 改到的分頁正常顯示（收藏網站的縮圖、條列；動畫卡片會動、點開面板正常、複製按鈕有效）。
- 手機寬度（375px）版面沒有破掉、沒有水平捲軸。
- 可用 Playwright 寫簡單檢查：載入頁面、收集 `pageerror`、計算卡片數量、截圖。

## 7. 其他頁的資料

- **圖片提示詞**（`data-images.js`）：欄位 `id、title、cat、thumb、notion、prompt`，縮圖在 `img/`。使用者在網頁上修改只存在自己的瀏覽器 localStorage。頁首的「攝影與光影詞彙」區塊已依 Veela 要求移除（`pages.js` 不再呼叫 `buildPhoto()`；函式與 `data-photo.js` 保留，要恢復只改一行）。
- **資料版型**（`data-layouts.js`）：100 筆，`layout-draw.js` 畫 SVG 示意圖。
- **README.md**：給人看的簡介，部分數字已過時，有大改時順手更新。

## 8. 待辦與已知狀況

- 動畫庫的建置腳本（`gen-tech.js`、`gen-added.js`、`export-skill.js`、`build.sh`）在雲端工作區被回收時遺失，目前直接維護輸出檔。見第 5 節第 5、6 點。
- 「圖片提示詞」「資料版型」卡片目前沒有卡片上的複製按鈕（卡片本身是 `<button>`，要改結構）；Veela 表示先不用。
- N41–N48 影片條目缺示範影片。
- `.git` 內可能有 `stale-*lock` 檔，是先前在沒有刪除權限的資料夾操作 git 留下的，可直接刪除。
