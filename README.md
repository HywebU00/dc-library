# 設計中心設計資料庫（自行架設版）

把整個資料夾放到任何靜態網站空間（或直接雙擊 index.html）即可使用。

分頁：
- 動畫庫：518 個，依網頁用途分八類（文字、開場與載入、互動元件、導覽與浮層、頁面轉場、背景與氛圍、圖形與動態圖形、數字與圖表）；分類與標籤規則在 taxonomy.js（改 MAP 即可重新歸類），技術標籤由 gen-tech.js 掃描渲染器產生，參數可調、提示詞可複製、純 CSS 的可直接複製 HTML + CSS；卡片右上角「＋」加入挑選清單，底部可複製清單給 AI 或同事。
- 影片：24 個運鏡、拍法與剪接（V01–V24），提示詞為影片模型格式。
- 漸層：線性／放射／錐形／網格／流動漸層產生器，輸出 CSS、提示詞、PNG。
- 圖片提示詞：Notion「圖像prompt」資料庫 21 筆（data-images.js，縮圖 img/）＋ 攝影與光影詞彙 24 個（data-photo.js）可拼成英文片語。網頁上的修改存在瀏覽器 localStorage，「還原原設定」回到原文。
- 資料版型：100 種簡報／文件／資訊圖表版型（data-layouts.js 結構與動態、layout-draw.js 畫 SVG 示意圖），點選後填內容、選輸出格式與動態方式產生提示詞。
- 收藏網站：清單在 sites.js（title、url、cat、intro、thumb），快照放 img/sites/（800×500 webp）。

skill/ 內是給 Claude 用的技能包（motion-prompt-library）：catalog.tsv 索引 + entries/ 每條目一檔，AI 只讀挑到的條目。

互動類與影片類的名稱與規格對照 Motion Prompt（showheyohtaki/motion-prompt，MIT）。
