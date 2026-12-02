請用 HTML + CSS（必要時加少量原生 JavaScript）實作一個網頁微動畫：「{zh}」（{en}）。
用途：{cat}動畫，風格群組 {group}，關鍵字：{tags}。

效果概要：{desc}。
動作描述：{motion（佔位符已代入）}

外觀參數（請以 CSS 變數或可改的常數暴露）：
- 主色：{c1}
- 背景：{深色 #17171a｜淺色 #f4f0e6｜直接使用主色}
- 文字內容：「{text}」（有文字時）
- {其他參數，例如數量}
- 容器：預設 16:8 的區塊，寬度自適應（用 em / % 做尺寸）

時間與節奏：
- 時長（duration）：{dur} 秒
- 延遲（delay）：{delay} 秒
- Easing：{easing}
- 播放次數：{infinite｜N 次，結束後 fill-mode: forwards}
- 方向：{normal｜reverse｜alternate}
- 若有多個元素依序動作，彼此錯開 {stagger} 秒
- 觸發方式：{持續循環｜載入播放一次｜捲動進入視窗（IntersectionObserver）｜hover 與 :focus-visible｜click 與鍵盤}

技術要求：
- （依 SKILL.md 實作規範列出，HyUI5 專案加上 HyUI5 那一組）

請先用一句話確認你理解的動作，再給程式碼；程式碼附簡短註解說明每段 keyframes 對應哪個動作，並把時長、延遲、easing、次數放在最上面的變數區。
