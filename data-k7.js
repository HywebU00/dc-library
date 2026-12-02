/* 第十六批（2026-11-14）：經典前端動畫小庫重寫
 *   S41–S50 載入動畫（SpinKit）、F09–F12 抖動提醒（CSShake）、U20–U30 按鈕滑入（Hover.css，與 U01–U19 不重複的部分）、
 *   Y14–Y19 圖片說明卡（iHover）。全部依效果描述重寫，不沿用原始程式碼；渲染器 anims-k7.js、樣式 stage18.css（前綴 k7）。
 *   particles.js 與動畫庫 B45「點線網絡」相同，只收進收藏網站。 */
const K7_SRC = (lib, url, name) => `構想參考：${lib}（${url}）${name ? '的 ' + name : ''}。本頁為設計中心依效果重寫的版本，另補上鍵盤、焦點與減少動態規格。`;
const K7_LOAD = '共同規格：載入圖示外層加 role="status" 與 aria-live="polite"，內含視覺隱藏文字「載入中」；圖示本身 aria-hidden；超過 10 秒要改成文字說明或進度；prefers-reduced-motion 時改成緩慢淡入淡出或靜態圖示加文字。';
const K7_SHAKE = '共同規格：抖動只用來提醒「需要注意」，同一個元素一次抖 0.5～1 秒就停，不要無限循環；同時要有文字或顏色說明原因（不能只靠動態）；每秒閃動不得超過 3 次（WCAG 2.3.1）；prefers-reduced-motion 時改成外框變色。';
const K7_CAPTION = '共同規格：整張卡片是一個連結，說明文字放在 HTML 裡（不只出現在 hover 狀態），鍵盤 :focus-visible 時呈現與滑入相同的狀態；觸控裝置直接顯示說明；圖片要有替代文字；prefers-reduced-motion 時改成淡入。';
const K7HU = 'ianlunn.github.io/Hover', K7SU = 'tobiasahlin.com/spinkit', K7CU = 'elrumordelaluz.github.io/csshake', K7IU = 'gudh.github.io/ihover';

const K7L = (id, zh, en, desc, spec, motion, name, dur = 1.6) => ({ id, cat: 'shape', group: 'draw', zh, en, ja: '', desc, tags: ['載入中', '等待'], bg: 'l', spec: spec + K7_LOAD,
  params: [P.dur(dur, 0.6, 4), P.c1(), P.bg('l')], motion, render: 'k7_s' + name, srcText: K7_SRC('SpinKit', K7SU, en) });
const K7S = (id, zh, en, desc, tags, spec, motion, name, text) => ({ id, cat: 'ui', group: 'feedback', zh, en, ja: '', desc, tags: ['抖動', '提醒', ...tags], bg: 'l', spec: spec + K7_SHAKE,
  params: [P.text(text, '提示文字'), { key: 'dur', label: '示範週期（秒）', type: 'range', def: 3, min: 1.5, max: 8, step: 0.5 }, P.c1(), P.bg('l')], motion, render: 'k7_k' + name, srcText: K7_SRC('CSShake', K7CU, en) });
const K7_KH = (id, zh, en, desc, tags, spec, name) => K6E(id, 'hover', zh, en, desc, ['按鈕', ...tags], spec + K6_BTN, '三顆並排的按鈕（「{text}」等），游標依序移到每顆上停一下再離開，按鈕依本條目的方式變化。示範週期 {dur} 秒。', 'k7_h' + name, K7_SRC('Hover.css', K7HU, en), { text: '立即申辦/下載表單/聯絡我們', textLabel: '按鈕文字（用 / 分隔）' });
const K7_KI = (id, zh, en, desc, tags, spec, name) => K6E(id, 'card', zh, en, desc, ['卡片', '圖片', ...tags], spec + K7_CAPTION, '一張圖片卡（標題「{text}」），游標移入後圖片讓開、說明文字出現，移開時恢復。示範週期 {dur} 秒。', 'k7_i' + name, K7_SRC('iHover', K7IU, en), { text: '市民活動中心/開放預約與交通資訊', textLabel: '標題/說明（用 / 分隔）' });

ENTRIES.push(
  /* ===== S41–S50 載入動畫（SpinKit） ===== */
  K7L('S41', '翻轉方塊', 'Plane', '一塊方板輪流沿橫軸、縱軸翻面', '方塊 2.6em，perspective 6em；keyframes 0% rotateX(0) rotateY(0) → 50% rotateX(-180deg) → 100% rotateX(-180deg) rotateY(-180deg)，ease-in-out，一輪 {dur} 秒。', '一塊主色方板在畫面中央，先沿水平軸往後翻 180 度，再沿垂直軸翻 180 度，翻面時有透視感；週期 {dur} 秒，無限循環。', 'Plane', 1.2),
  K7L('S42', '追逐圓點', 'Chase', '六顆小圓點沿圓周追逐，整圈同時旋轉', '外框 3.2em 整體 rotate 360deg（{dur} 秒、linear）；六顆點各自繞中心，以 ::before 做 scale(1→0.4→1) 與位置 rotate(0→360deg)，依序延遲 0.1 秒，ease-in-out。', '六顆主色小圓點排在一個圓周上，彼此追逐前進，前面的點變小、後面的點變大，整個圓同時慢慢旋轉；週期 {dur} 秒，無限循環。', 'Chase', 2.2),
  K7L('S43', '雙圓呼吸', 'Bounce', '兩個半透明圓交替放大縮小', '兩個 3em 圓重疊、opacity 0.6，scale(0)↔scale(1) ease-in-out，第二個延遲半個週期；一輪 {dur} 秒。', '兩個半透明主色圓疊在同一個位置，一個放大時另一個縮小，像呼吸一樣交替；週期 {dur} 秒，無限循環。', 'Bounce', 2),
  K7L('S44', '音波條', 'Wave', '五根直條依序拉高再縮回，像音量波形', '五根 0.5em 寬直條，scaleY(0.4→1→0.4)，相鄰延遲 0.1 秒、ease-in-out，一輪 {dur} 秒。', '五根主色直條排成一列，從左到右依序拉高再縮回，形成一道往右移動的波；週期 {dur} 秒，無限循環。', 'Wave', 1.2),
  K7L('S45', '擴散圓', 'Pulse', '圓從中心放大並淡出', '3.2em 圓 scale(0→1)、opacity(1→0)，ease-in-out，一輪 {dur} 秒；最簡單、最不干擾的載入提示。', '一個主色圓從中心點放大到最大並同時淡出消失，再從中心重新出現；週期 {dur} 秒，無限循環。', 'Pulse', 1.2),
  K7L('S46', '雙點擺盪', 'Swing', '兩顆圓點一大一小繞著中心擺盪', '外框 3.2em rotate 360deg（linear）；上下兩顆點 scale(0.2↔1) ease-in-out，第二顆延遲半個週期；一輪 {dur} 秒。', '兩顆主色圓點一上一下繞著中心旋轉，一顆變大時另一顆變小，像在盪鞦韆；週期 {dur} 秒，無限循環。', 'Swing', 1.8),
  K7L('S47', '圓周點陣', 'Circle', '十二顆點排成圓，依序放大像時鐘指針掃過', '十二顆點每 30 度一顆，各自 scale(0→1→0) ease-in-out，依序延遲 {dur}/12 秒，形成一道繞圈的亮點。', '十二顆主色小點排成一個圓，像時鐘刻度；亮起放大的點依序繞圈移動，後面的點逐漸縮小；週期 {dur} 秒，無限循環。', 'Circle', 1.2),
  K7L('S48', '九宮格', 'Grid', '3×3 小方塊從左下往右上依序縮小再長回', '九個 1em 方塊，scale3d(1→0→1) ease-in-out；延遲依對角線距離 0～0.4 秒，一輪 {dur} 秒。', '九個主色小方塊排成三乘三，從左下角開始沿對角線依序縮小消失再長回來，像一陣波浪掃過；週期 {dur} 秒，無限循環。', 'Grid', 1.3),
  K7L('S49', '摺紙方塊', 'Fold', '菱形的四個角像摺紙一樣依序翻開與摺回', '外框 rotate(45deg)，四個 1.3em 方塊各以內角為軸；::before 依序 rotateX(-180deg) 透明 → 0 不透明 → rotateY(180deg) 透明，相鄰延遲 0.3 秒，一輪 {dur} 秒。', '一個菱形由四個小方塊組成，四個角依順時針一片片翻開出現、再一片片摺回消失，像摺紙；週期 {dur} 秒，無限循環。', 'Fold', 2.4),
  K7L('S50', '方塊巡遊', 'Wander', '三個小方塊沿正方形路徑移動、邊走邊轉', '三個 0.8em 方塊沿 2.4em 正方形的四邊移動，轉角時 rotate(-90deg) 並 scale(0.5→1)，ease-in-out，相鄰延遲 -0.4 秒；一輪 {dur} 秒。', '三個主色小方塊沿著一個正方形路徑前後跟隨移動，每到轉角就縮小並轉 90 度再放大；週期 {dur} 秒，無限循環。', 'Wander', 2),

  /* ===== F09–F12 抖動提醒（CSShake） ===== */
  K7S('F09', '鈴鐺搖晃', 'Bell Ring', '通知鈴鐺以頂端為軸左右搖晃，提醒有新通知', ['通知', '圖示'], '圖示 transform-origin: 50% 0；rotate(0→14→-12→10→-8→4→0deg) 在 0.8 秒內衰減停下，只在有新通知時播放一次；徽章數字同時 scale(0→1.2→1)。', '一個鈴鐺圖示按鈕右上角有紅色數字徽章「{text}」；有新通知時鈴鐺以頂端為軸左右搖晃、幅度逐漸變小，數字徽章彈出；週期 {dur} 秒。', 'Bell', '3'),
  K7S('F10', '間歇抖動', 'Chunk Shake', '安靜一段時間後短促抖一下，再安靜', ['按鈕', '提醒'], 'keyframes 前 70% 不動，最後 30% 內 translateX(±0.15em) 抖 5 下；用在「未儲存」「尚未完成」這類需要被注意但不緊急的提醒；動畫最多播放 3 次。', '一顆按鈕「{text}」平常靜止，每隔一段時間快速左右抖幾下再停住，像在輕聲提醒；週期 {dur} 秒。', 'Chunk', '尚有未儲存的變更'),
  K7S('F11', '上下彈抖', 'Vertical Shake', '元素只沿垂直方向快速上下抖，像收到訊息的手機', ['通知'], 'translateY(±0.12em) 10 下，0.6 秒，水平位置不動；適合數字徽章、訊息圖示。', '一張訊息卡「{text}」在收到新訊息時快速上下抖動，像手機震動，抖完後停住；週期 {dur} 秒。', 'Vertical', '你有 1 則新訊息'),
  K7S('F12', '劇烈亂抖', 'Crazy Shake', '位移、旋轉、透明度同時隨機跳動，表示嚴重錯誤', ['錯誤'], '每 50ms 一格（steps），translate(±0.3em)、rotate(±6deg)、opacity(0.5～1) 隨機組合，持續 0.7 秒後停住並保留紅色外框；只用在連線失敗、付款失敗等嚴重錯誤，且必須附文字說明。', '一張錯誤卡片「{text}」出錯時劇烈亂抖（位置、角度、透明度隨機跳動）約 0.7 秒，停下後保持紅色外框；週期 {dur} 秒。', 'Crazy', '連線失敗，請重新嘗試'),

  /* ===== U20–U30 按鈕滑入（Hover.css，去除與 U01–U19 重複者） ===== */
  K7_KH('U20', '嗡嗡震動', 'Buzz', '游標停留時按鈕持續小幅快速震動', ['震動'], 'hover 期間 animation 0.15 秒 linear infinite：translateX(3px) rotate(2deg) ↔ translateX(-3px) rotate(-2deg)；只在 hover 時播放，離開立即停止。', 'Buzz'),
  K7_KH('U21', '前傾', 'Skew Forward', '按鈕往前傾斜，像準備出發', ['變形'], 'transform: skew(-10deg)，0.3 秒 ease-out；transform-origin: 0 100%。', 'Skew'),
  K7_KH('U22', '下沉晃動', 'Hang', '按鈕往下沉一點，再上下輕晃停住', ['彈跳'], '先 0.3 秒 ease-out 移到 translateY(8px)，接著 1.5 秒 ease-in-out 在 translateY(4px)～(8px) 之間晃動（alternate infinite）。', 'Hang'),
  K7_KH('U23', '浮起投影', 'Float Shadow', '按鈕浮起，下方出現橢圓形影子', ['陰影', '浮起'], '按鈕 translateY(-5px)；::before 為按鈕下方的橢圓 radial-gradient 陰影，由 opacity 0、translateY(0) 變成 opacity 1、translateY(5px)；0.3 秒。按鈕 overflow 需為 visible。', 'FloatShadow'),
  K7_KH('U24', '中央開門', 'Shutter Out', '主色從按鈕中央往左右兩側展開填滿', ['填色'], '::before 主色底 transform: scaleX(0)、transform-origin: 50%，hover 時 scaleX(1)，0.3 秒 ease-out；文字同時轉白。', 'Shutter'),
  K7_KH('U25', '放射填色', 'Radial Out', '主色圓從按鈕中心擴散成滿版', ['填色'], '::before 為 border-radius: 100% 的主色圓，scale(0)，hover 時 scale(2) 填滿按鈕（overflow hidden 裁切），0.3 秒 ease-out。', 'Radial'),
  K7_KH('U26', '內縮露色', 'Rectangle In', '按鈕本來是主色，hover 時中間的底色往內縮小露出主色', ['填色', '反向'], '按鈕底為主色，::before 為底色層 scale(1)，hover 時 scale(0)，露出整片主色並文字轉白；0.3 秒 ease-out。和 U24／U25 方向相反，適合原本是線框、需要加重的按鈕。', 'RectIn'),
  K7_KH('U27', '內框修邊', 'Trim', '按鈕內側出現一圈細框', ['外框'], '::before 為 inset 4px 的 2px 白色或主色細框，opacity 0→1，0.3 秒；按鈕本身不移動，最低調的一款。', 'Trim'),
  K7_KH('U28', '漣漪外擴', 'Ripple Out', '一圈外框從按鈕邊緣往外擴散消失', ['外框', '擴散'], '::before 與按鈕同大的外框，hover 時 animation 1 秒：inset 0 → inset -10px、opacity 1 → 0；只播放一次。按鈕 overflow 需為 visible。', 'Ripple'),
  K7_KH('U29', '對話框尾巴', 'Bubble Bottom', '按鈕下方長出一個小三角，變成對話框', ['形狀'], '::before 為按鈕下方中央的 CSS 三角形（border 技巧），translateY(0) 藏在按鈕後，hover 時 translateY(10px) 露出，0.3 秒；可改成上、左、右方向。', 'Bubble'),
  K7_KH('U30', '頁角捲起', 'Curl Top Right', '按鈕右上角像紙張一樣捲起', ['紙張', '立體'], '::before 為右上角 0×0 的正方形，背景 linear-gradient(225deg, transparent 45%, #aaa 50%, #ccc 56%, white 80%)，hover 時寬高長到 25px，0.3 秒；加一點陰影更像捲起的紙角。', 'Curl'),

  /* ===== Y14–Y19 圖片說明卡（iHover） ===== */
  K7_KI('Y14', '圓形翻面', 'Circle Flip', '圓形照片沿縱軸翻面，背面是說明', ['圓形', '翻面', '3D'], '外框 perspective 50em；照片與說明各自 backface-visibility: hidden，說明預設 rotateY(-180deg)，hover 時照片 rotateY(180deg)、說明 rotateY(0)，0.4 秒 ease-in-out。', 'Flip'),
  K7_KI('Y15', '說明推入', 'Push In', '說明面板從左側滑入，同時把照片推出右側', ['方形', '滑入'], '照片與說明並排，說明預設 translateX(-100%)，hover 時說明 translateX(0)、照片 translateX(100%)，0.35 秒 ease-in-out。', 'Push'),
  K7_KI('Y16', '照片縮到角落', 'Shrink to Corner', '照片縮小退到右上角，說明在剩下的空間淡入', ['方形', '縮放'], '照片 transform-origin: 100% 0，hover 時 scale(0.35)，並加 box-shadow 當小縮圖；說明 opacity 0→1、translateY(0.5em→0)，延遲 0.15 秒。', 'Corner'),
  K7_KI('Y17', '旋轉換面', 'Spin Out', '圓形照片旋轉縮小消失，說明從中心旋轉放大出現', ['圓形', '旋轉'], '照片 hover 時 rotate(360deg) scale(0)，0.5 秒；說明由 rotate(-360deg) scale(0) 到 rotate(0) scale(1)，延遲 0.2 秒。', 'Spin'),
  K7_KI('Y18', '上下拉門', 'Split Doors', '照片從中間切開，上半往上、下半往下拉開，露出說明', ['方形', '分割'], '照片分成上下兩半（各自 background-position 對齊），hover 時上半 translateY(-100%)、下半 translateY(100%)，0.4 秒 ease-in-out；說明在底層，opacity 0→1。', 'Doors'),
  K7_KI('Y19', '光環說明', 'Halo Caption', '圓形照片外圈亮起光環，說明以半透明色層蓋上照片', ['圓形', '光暈'], '外框 box-shadow 0 0 0 0.4em 主色 → 0 0 0 0.7em 主色 40% 透明；說明層主色 85% 透明度，opacity 0→1 並 scale(1.15→1)，0.35 秒。', 'Halo'),
);
