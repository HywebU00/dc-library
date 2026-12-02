---
name: motion-prompt-library
description: 設計中心設計資料庫（微動畫、互動元件行為、數字演出、開場標題、影片運鏡）。當使用者要在網頁加動畫、轉場、動態背景、文字特效、UI 元件的互動行為（modal、drawer、tabs、hover、捲動效果等）、數字計數／圖表／價格的動態、影片或簡報的標題開場、影片字幕與字卡（テロップ）、輪播（Swiper 或原生），或要寫影片生成的運鏡提示詞，或要做一頁簡報／資訊圖表／文件示意圖的版面（資料版型 100 選），或貼上「挑選清單」／提到編號（T01、S12、B45、X07、M20、I33、N12、O20、W12、C17、K21、V03）時使用。只讀取需要的條目檔，不整包載入。
---

# 設計中心設計資料庫 skill

約 750 個條目（另有功能重疊、已合併的舊編號，直接給舊編號也找得到）。分類依「放在網頁的哪裡」分十類（編號字母是來源系列，不等於類別）：文字標題（進場與揭示、強調、換字與流動、風格與材質、退場）、字卡字幕（綜藝與質感、標籤與字幕、典雅）、按鈕與互動（按鈕、圖示、表單與開關、卡片、滑入效果、回饋與通知）、選單與導覽（主選單、指示線與分頁、側欄與浮出選單、彈窗與提示框、捲動與標頭）、載入與狀態（載入與進度、AI 狀態 A01–A08）、輪播（K01–K44）、轉場、背景、圖形動態、數字圖表，另有影片 Video（V01–V24）。Codrops 系列：D 側欄轉場、H 捲動標頭、P 浮出選單、L 選單指示線、R 大型選單滑入、Y 疊層與形狀卡片、J 傾斜卡片、U 按鈕、Q 圖示、Z 提示框、G 圓點導覽。用途固定 17 個詞：標題、按鈕、圖示、表單、選單導覽、卡片、通知回饋、提示、載入、AI、數據圖表、電商、輪播、轉場、背景裝飾、開場、影片簡報。每條目的標籤固定三種：觸發（自動循環／載入一次／捲入播放／捲動／滑入／點擊／切換時／等待載入／狀態改變）、技術（純 CSS／CSS+JS／JS 逐格／Canvas／SVG／3D）、用途關鍵字。另有 reference/photo-terms.md（攝影與光影詞彙 24 個，寫圖片提示詞用）。網頁版（可預覽、調參、複製提示詞、挑選清單）由設計中心維護。

## 檔案與讀取原則（省 token）

- `catalog.tsv`：一行一條目的精簡索引（id、類別、群組、中文名、英文名、一句概要、業界通稱、觸發、技術、用途）。要「找」的時候讀這個，不要讀 catalog.json。
- `entries/<ID>.md`：單一條目的完整內容（參數預設值、動作描述、規格、影片英文片語）。只讀使用者選定的那幾個。
- `catalog.json`：全部資料的機器可讀版，給程式用；對話中不要整個載入。
- `reference/prompt-template.md`：給其他 AI 工具的提示詞格式。
- `reference/photo-terms.md`：攝影詞彙與可拼接的英文片語。
- `reference/layouts.md`：資料版型 100 選（簡報／文件／資訊圖表的版面型態，各有結構描述）；使用者要做一頁簡報、資訊圖表、文件示意圖，或說「用 XX 型」時讀這個。
- `reference/loop-craft.md`：無縫循環背景（品牌背景、影片待機畫面）的製作與檢查規則；使用者勾「品牌背景用」或要輸出影片背景時讀這個。

## 使用方式

1. 使用者貼「挑選清單」（以「設計中心設計資料庫｜挑選清單」開頭，每行 `#ID 名稱（英文）— 概要`，可能附備註）或直接給編號時：跳過搜尋，直接讀 `entries/<ID>.md`，每個 ID 一檔。
2. 使用者用描述需求時：先判斷類別，再用 grep 或讀 catalog.tsv 找 2～4 個候選，列出「編號＋中文名＋一句概要（＋業界通稱）」讓他挑；挑定後才讀 entries。
3. 把條目的 motion 內的佔位符（{dur}、{text}、{n}…）換成實際值，預設值在「參數」段；缺的問使用者：時長、主色、背景深淺、文字內容、數量。
4. 動畫與互動類再確認節奏與觸發：delay、easing、播放次數、方向、stagger、觸發方式（持續循環／載入播放一次／捲入視窗／hover／click）。沒說就用：delay 0、easing 依描述、無限循環（轉場與互動則依規格一次）、stagger 0.1s、背景類持續循環、其他類捲入視窗播放。
5. 依「實作規範」產出程式碼；先用一句話覆述你理解的動作再給程式碼。
6. 影片類（V）不產程式碼：輸出給影片模型的提示詞（中文說明＋英文片語，[SUBJECT] 換成主體的英文描述，附秒數、比例、fps），格式見 entries 裡的「影片模型英文提示詞」。

## 數字類（N）與開場類（O）

- 數字類的數值變化（計數、滾動、翻牌）用 requestAnimationFrame 或 CSS transition 驅動，計數要用 ease-out、千分位與小數位數照條目；可及性：數字變化的最終值要能被螢幕閱讀器讀到（aria-live="polite" 或只在結束時更新文字），不要每一幀都更新無障礙樹。
- 開場類是一次性的載入動畫：預設只播一次並停在結束狀態，提供 prefers-reduced-motion 的靜態版（直接顯示標題）；標題文字用條目參數的「標題文字」，多行以「/」分行。

## 輪播類（K）

- K01–K35 是 Swiper 14 的做法：條目的 swiper 設定（catalog.json 的 sw 欄位、entries 的規格段）可直接用；import 用 `swiper/modules`，CSS 用 `swiper/css/bundle`。使用者不想引入套件時改用原生 scroll-snap（K37）。
- K36–K44 不用套件。政府網站一律照 K44（W3C APG Carousel）：自動播放要有暫停鈕且是輪播內第一個可聚焦元素、焦點或滑鼠進入即停播、分頁是有標籤的按鈕、prefers-reduced-motion 不自動播放。

## 互動類（I）的額外規則

- 每個條目有「規格」段：時間、距離、easing、可及性要求（焦點、aria、鍵盤）。這些數值是設計中心的元件動態規範，實作時照數值做，不要自己改快慢。
- AI 只改「皮」不改「骨」：可以換文字、顏色、素材、尺寸，不改規格裡的 timing 與 easing；要改請回報並說明理由。
- 互動類一律附鍵盤操作與 aria 語意（規格段已寫），不可只做滑鼠版。

## AI 狀態類（A）與表單回饋（F）

- A01–A08 用在 AI 客服、智慧問答、批次作業：狀態文字一律放 role="status"（aria-live="polite"），只在狀態真的改變時更新一次，不逐字、不逐秒報讀；逐字生成的視覺層加 aria-hidden，完成後再一次報讀完整內容。
- 狀態不能只靠顏色：成功／失敗／等級一定同時有文字或圖示。冷卻中的按鈕用 aria-disabled（保留可聚焦），不用 disabled。重試用指數退避，超過 3 次改給「重新整理」。
- F01 驗證碼用單一 input（inputmode="numeric"、autocomplete="one-time-code"），視覺上拆格；F05 焦點接力只是加強，原生 :focus-visible 外框要保留；F06 延遲提示鍵盤聚焦時立即顯示、Esc 關閉、游標移到提示上不關閉（WCAG 1.4.13）。

## 實作規範（預設全部適用）

- 以 CSS keyframes / transition、transform、opacity 為主，避免動到 layout 屬性；必要時少量原生 JavaScript，不引入 GSAP／Framer Motion，除非使用者說專案已載入。
- 時長、延遲、easing、次數、顏色都用 CSS 變數放在最上面，方便設計師調。
- 支援 prefers-reduced-motion：使用者偏好減少動態時停用或簡化。
- 無障礙：裝飾元素 aria-hidden="true"，文字內容保持可被螢幕閱讀器讀取；不可每秒閃爍超過 3 次；自動播放超過 5 秒要有暫停／停止控制（WCAG 2.2.2）。
- 在 HyUI5 專案內實作時（目錄含 scss/style.scss、scss/_variable.scss、js/mainJq.js）：
  - 樣式寫在 scss/pages/_<頁面>.scss 並由 scss/style.scss @use 引入；selector 以 .wrapper 或 <main> 上的頁面公開 class 做 scope，不改 body class。
  - 顏色沿用 _variable.scss（@use "../variable" as *）的 $colorPrimary、$colorSecondary、$colorWord 等；RWD 用 basic/_mixin.scss 的 @include screen('mobile') 等，寫在同一個 selector 區塊內。
  - 可用 jQuery 4；新增的頁面互動統一放 js/pages.js，以頁面 class 取得 instance，找不到 root 時安全返回，不重複綁定共用元件。
  - 不覆寫共用元件（menu、tabs、accordion、swiper 等）的 display／position／狀態 class，不用 !important，focus 樣式沿用 _accessibility.scss 的 :focus-visible。
- 轉場類（X）：以兩個區塊（例如 section.a 與 section.b，或 Swiper 的前後 slide）為對象描述，outgoing／incoming 各自一組 keyframes，切換用 class 觸發，不用 inline style。

## 視覺統一規則（2026-11-13 起）
- 底色：介面類（ui、nav、state、car）預設米白 `l`，其他類別預設深色 `d`；主色 `a` 不整片鋪底，只在使用者指定時用。例外：W36、E07、E09、E10、E14 是紙張材質效果，保留米白。
- 示意圖片一律用主色漸層：`--ph: radial-gradient(circle at 74% 30%, rgba(255,255,255,.38) 0 11%, transparent 11.5%), linear-gradient(150deg, var(--t1), var(--c1) 52%, var(--t3))`；`--t1`／`--t2`／`--t3` 是主色的淺、中、深（color-mix 38%白、70%白、62%黑）。
- 裝飾色只用主色三階；成功綠、錯誤紅、密碼強度等語意色才另外用色。
- 實作小元件（開關、圓點、單顆按鈕、輸入框）時，讓主物件約佔容器寬度 40–60%，不要縮成角落的小東西。

## 提示詞格式（給其他 AI 工具時）

照 reference/prompt-template.md 的結構輸出：標題與用途、效果概要、動作描述、（互動類加）動作規格、外觀參數、時間與節奏、技術要求、結尾要求。

## 來源與授權

條目整理自 @ai_tjb、@ai_yunon_ai 的短片（CSS 重現；I49–I96、N、O 三系列為 @ai_yunon_ai 的 UIアニメ48選、数字演出48選、オープニング48選），互動類與影片類的名稱與規格對照 Motion Prompt（showheyohtaki/motion-prompt，MIT，可商用）並由設計中心改寫為真 DOM 實作與中文規格。A／F 系列構想參考 Kinetics（kinetics.colorion.co；原站未標示授權，程式碼與規格為設計中心自行撰寫）；D、H、P、L、R、Y、J、U、Q、Z、G 系列構想參考 Codrops 的 Sidebar Transitions、On Scroll Header Effects、Off-Canvas Menu Effects、Line Menu Styles、Menu Hover Effects、Stack Motion Hover Effects、Shape Hover Effect with SVG、Tilt Hover Effects、Button Styles Inspiration、Creative Buttons、Icon Hover Effects、Tooltip Animations、Dot Navigation Styles，數值取自原始碼並以 em 單位重寫；E 系列構想參考 CSS Text Effects（text-effects.colorion.co，MIT）並由設計中心重寫；S41–S50 載入動畫參考 SpinKit（MIT）、F09–F12 抖動參考 CSShake、Y14–Y19 圖片說明卡參考 iHover，皆依效果重寫；U20–U30 參考 Hover.css 的效果概念重寫（Hover.css 原始碼商用需購買授權，本庫不含其程式碼）。對外交付時保留來源說明即可。
