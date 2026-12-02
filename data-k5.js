/* 第十四批（2026-11-13）：Codrops 五組示範的重寫版
 *   H01–H08 捲動標頭（On Scroll Header Effects）、P01–P09 浮出選單（Off-Canvas Menu Effects）、
 *   L01–L16 選單指示線（Line Menu Styles）、R01–R08 選單滑入（Menu Hover Effects）、Y01–Y10 疊層卡片（Stack Motion Hover Effects）。
 * 參數取自原始碼（px 換算成 em），程式碼為設計中心重寫；渲染器 anims-k5.js、樣式 stage15.css（前綴 k5）。 */
const K5_SRC = (demo, url, name) => `構想參考：Codrops「${demo}」（${url}）${name ? '的 ' + name : ''}。本頁為設計中心重寫版本，數值取自原始碼並換算成 em，另補上鍵盤、焦點與減少動態規格。`;
const K5_H = '共同規格：標頭用 <header>，狀態以 class 切換、transition 0.5s；捲動偵測用 IntersectionObserver 觀察段落（或 scroll 事件＋requestAnimationFrame 節流），不要每次 scroll 都改樣式；標頭內的元素取得鍵盤焦點時一律回到完整可見狀態；保留「跳到主要內容」連結；prefers-reduced-motion 時只換尺寸與顏色，不做 3D 翻轉與滑動。';
const K5_L = '共同規格：目前項目加 aria-current="page"；指示線是裝飾（pseudo-element 或 aria-hidden），目前項目另外要有字重或顏色差異，不能只靠線條；:focus-visible 套用與 hover 相同的指示效果；prefers-reduced-motion 時指示線直接出現不做位移。';
const K5_R = '共同規格：效果同時綁 :hover 與 :focus-visible；說明文字是真實文字（不是圖片），逐字拆開時外層用 aria-label 保留完整字串、內層 span 加 aria-hidden；觸控裝置沒有 hover，預設就顯示說明文字；prefers-reduced-motion 時只換顏色。';
const K5_Y = '共同規格：整張卡片是一個連結（<a> 包 <article>），疊層用 aria-hidden 的裝飾元素；效果同時綁 :hover 與 :focus-visible；容器 perspective 約 1000px；prefers-reduced-motion 時只做陰影與縮圖的輕微變化，不做 3D 旋轉與彈跳。';
const K5E = (id, cat, sg, zh, en, desc, tags, spec, motion, render, src, extra = {}) => ({ id, cat: 'ui', group: sg, srcGroup: sg, zh, en, ja: '', desc, tags, bg: extra.bg || 'l', spec, near: extra.near,
  params: [P.text(extra.text || '首頁/最新消息/服務/關於/聯絡', extra.textLabel || '選單項目'), { key: 'dur', label: '示範週期（秒）', type: 'range', def: extra.dur || 5, min: 2.5, max: 12, step: 0.5 }, P.c1(), P.bg(extra.bg || 'l')], motion, render, srcText: src });
const HU = 'tympanus.net/Development/HeaderEffects', PU = 'tympanus.net/Development/OffCanvasMenuEffects', LU = 'tympanus.net/Development/LineMenuStyles', RU = 'tympanus.net/Development/MenuHoverEffects', YU = 'tympanus.net/Development/StackMotionHoverEffects';
const KH = (id, zh, en, desc, tags, spec, motion, render, name, extra = {}) => K5E(id, 'nav', 'scroll', zh, en, desc, ['標頭', '捲動', ...tags], spec + K5_H, motion, render, K5_SRC('On Scroll Header Effects', HU, name), { near: 'I27', ...extra });
const KP = (id, zh, en, desc, tags, spec, motion, render, page, extra = {}) => K5E(id, 'nav', 'overlay', zh, en, desc, ['選單', '浮出', ...tags], spec + (typeof K4_A11Y !== 'undefined' ? K4_A11Y : ''), motion, render, K5_SRC('Off-Canvas Menu Effects', PU + '/' + page, ''), { near: 'I02', dur: 5, ...extra });
const KL = (id, zh, en, desc, tags, spec, render, name, extra = {}) => K5E(id, 'nav', 'choose', zh, en, desc, ['導覽', '指示線', ...tags], spec + K5_L, '一排水平選單（{text}），游標依序點第 2、第 4、第 1 個項目，目前項目的指示線依本條目的方式出現或移動。示範週期 {dur} 秒。', render, K5_SRC('Line Menu Styles', LU, name + ' 樣式'), { near: 'I38', dur: 4.5, ...extra });
const KR = (id, zh, en, desc, tags, spec, render, name, extra = {}) => K5E(id, 'nav', 'hover', zh, en, desc, ['導覽', '滑入', ...tags], spec + K5_R, '直式大選單，每列是項目名稱與一行說明（{text}）；游標由上而下依序移到各項目上，被指到的項目依本條目的方式變化。示範週期 {dur} 秒。', render, K5_SRC('Menu Hover Effects', RU, name + ' 示範'), { text: '服務項目|線上申辦各項業務/最新消息|公告與新聞稿/便民資訊|常見問答與下載/關於我們|組織與聯絡方式', textLabel: '項目（名稱|說明，用 / 分隔）', dur: 6, ...extra });
const KY = (id, zh, en, desc, tags, spec, render, name, extra = {}) => K5E(id, 'ui', 'hover', zh, en, desc, ['卡片', '滑入', '3D', ...tags], spec + K5_Y, '一張作品卡片，後面疊著 4 層半透明的同尺寸紙片；游標移入時疊層依本條目的方式展開、卡片圖縮到 0.7，移出時收回。示範週期 {dur} 秒。', render, K5_SRC('Stack Motion Hover Effects', YU, name + ' 效果'), { text: '年度成果報告', textLabel: '卡片標題', dur: 4.5, ...extra });

ENTRIES.push(
  /* ===== H 捲動標頭 ===== */
  KH('H01', '大標頭縮小', 'Shrink on Scroll', '捲動後標頭從大變小，留下精簡版', ['縮小'], '頁首初始高度約 420px（大標題＋選單），捲過第一段後切換成 220px 的精簡標頭：height 與標題 font-size 一起 transition 0.5s；內容區預留足夠 padding-top 避免被蓋住。', '頁面往下捲，頂端的大標頭在 0.5 秒內縮成較矮的精簡標頭；捲回頂端時再長回來。示範週期 {dur} 秒。', 'k5_hShrink', 'Large → Small'),
  KH('H02', '下捲隱藏上捲出現', 'Hide on Scroll Down', '往下讀時標頭讓位，往回捲立刻出現', ['隱藏'], '往下捲時標頭 transform: translateY(-100%)（0.5 秒）讓出閱讀空間；只要使用者往上捲，就 translateY(0) 回來。以捲動方向判斷，門檻至少 10px，避免抖動。', '頁面往下捲，標頭往上滑出畫面；接著往回捲一點，標頭立刻滑回來。示範週期 {dur} 秒。', 'k5_hHide', 'Hide / Show'),
  KH('H03', '摺出子選單', 'Fold-down Sub Nav', '捲到特定段落時，第二層選單像紙片一樣往下摺出', ['3D', '子選單'], '標頭分上下兩半，下半（子選單）預設 transform-origin: 50% 0、rotateX(-90deg) 摺在上半後面；捲到指定段落時 rotateX(0) 並 top: 50%，0.5 秒，像從上半往下翻出來；容器 perspective: 1100px、perspective-origin: 50% 0。', '捲到某段時，主選單下方的子選單以上緣為軸往下翻出來；捲回去時再摺回。示範週期 {dur} 秒。', 'k5_hSub', 'Subshow', { text: '首頁/最新消息/服務/關於/聯絡' }),
  KH('H04', '浮動卡片標頭', 'Detached Header', '捲動後標頭脫離頂端，縮成浮在上方的卡片', ['浮動'], '捲動後標頭 top: 50px、左右各內縮 50px，並加圓角與陰影，像一張浮在內容上的卡片；0.5 秒 transition。行動版內縮改為 0.5em。', '頁面往下捲，原本滿版的標頭往內縮成一張浮在上方、帶圓角陰影的卡片。示範週期 {dur} 秒。', 'k5_hFloat', 'Shrink'),
  KH('H05', '方塊翻轉換列', 'Cube Flip Nav', '主選單往上翻走、子選單從下翻上，像方塊轉一面', ['3D', '翻轉'], '同 H03 的上下兩片結構；切換時上片 translateY(-100%) rotateX(90deg)、下片 rotateX(0) translateY(-100%)，兩者 0.5 秒同時進行，像一個方塊往上滾一面，換成另一組選單。', '捲到某段時，標頭像方塊往上轉一面：原本的主選單翻走，換成另一列選單；捲回去再翻回來。示範週期 {dur} 秒。', 'k5_hCube', 'Rotate / RotateBack'),
  KH('H06', '標頭換色', 'Color Change', '捲到不同段落，標頭底色與文字色跟著換', ['顏色'], '依段落主題切換標頭 background 與文字色（transition 0.5s）；換色後的文字對比仍需 ≥ 4.5:1。', '頁面往下捲，白色標頭換成主色底、白字；捲回去再換回白色。示範週期 {dur} 秒。', 'k5_hColor', 'Color'),
  KH('H07', '收合成選單鈕', 'Collapse to Menu Box', '捲動後整條標頭縮成角落的一顆選單方塊', ['收合', '漢堡'], '捲動後標頭寬高收成約 100×96px、固定在左上角（top/left 20px），標題與選單文字透明、選單 opacity 0，同時顯示三條線的選單圖示（0.5 秒）；點方塊再展開完整選單。收合後的方塊要是真正的 <button aria-expanded>。', '頁面往下捲，整條標頭縮成左上角的一顆小方塊，裡面出現三條線；捲回頂端又展開成完整標頭。示範週期 {dur} 秒。', 'k5_hBox', 'Box'),
  KH('H08', '全螢幕展開', 'Fullscreen Header', '標頭向下展開蓋滿畫面，變成全螢幕選單', ['全螢幕'], '標頭 height: 100%、opacity 0.9（0.5 秒），上片撐滿畫面；子選單以 rotateX(0) 在中央出現並改用主色底。展開時鎖住背景捲動、焦點移入選單，Esc 收回。', '標頭往下展開蓋滿整個畫面，中央出現大字的子選單；再收回成一般標頭。示範週期 {dur} 秒。', 'k5_hFull', 'Fullscreen / Subfullscreen'),

  /* ===== P 浮出選單 ===== */
  KP('P01', '頂部側邊雙選單', 'Top & Side', '內容往右下移開，同時露出頂部列與側邊選單', ['推移'], '選單層（頂部個人資訊列＋側邊連結）放在內容後面，預設 opacity 0；打開時內容與選單按鈕 translate3d(300px, 60px, 0)（0.3 秒），選單層 opacity 1（1 秒淡入），內容加 rgba(0,0,0,.3) 遮罩。', '點選單按鈕，整個內容往右下方移開，背後同時露出頂部的使用者列與左側選單。示範週期 {dur} 秒。', 'k5_pTopSide', 'index.html'),
  KP('P02', '側滑選單', 'Side Slide', '選單以加速減速曲線滑入，圖示列依序跟上', ['滑入', '錯開'], '選單寬 300px，由 translate3d(-320px,0,0) 滑到 0：0.8 秒 cubic-bezier(0.7,0,0.3,1)；選單內每個項目各自從左側跟著滑入，duration 0.9 秒（比面板慢一點形成拖尾）；內容遮罩同步淡入。', '點選單按鈕，深色側欄以先慢後快再慢的節奏滑進來，裡面的項目稍微落後地跟著滑入。示範週期 {dur} 秒。', 'k5_pSideSlide', 'sideslide.html', { near: 'D02' }),
  KP('P03', '角落方塊', 'Corner Box', '方形選單從左上角斜斜滑出，內容往右下讓開', ['角落'], '320×320px 的方形面板，由 translate3d(-320px,-320px,0) 移到 0（0.3 秒）；內容同時 translate3d(80px,80px,0) 往右下讓開並加遮罩。', '點選單按鈕，一塊方形選單從左上角斜斜滑出，背後的頁面往右下退一點並變暗。示範週期 {dur} 秒。', 'k5_pCorner', 'cornerbox.html'),
  KP('P04', '巢狀角落方塊', 'Nested Corner Box', '第二層選單從角落再滑出一塊，壓在第一層上面', ['角落', '子選單'], '第一層方塊同 P03（0.5 秒）；點子項目時第二層（高度較矮）從 translate3d(-100%,-100%,0) 滑到 0，第一層 translate3d(40px,40px,0) 往後退並加 0.5 遮罩，層層堆疊；返回時反向。每一層都要有「返回上一層」按鈕。', '點選單按鈕，第一層方塊滑出；再點其中一項，第二層從角落滑出蓋上，第一層往後退並變暗；之後依序收回。示範週期 {dur} 秒。', 'k5_pNested', 'cornerbox_nested.html', { dur: 6 }),
  KP('P05', '頂部展開', 'Top Expand', '選單按鈕本身往右延伸成整條頂部列', ['變形', '展開'], '按鈕與選單底同一個元素：打開時寬度由按鈕大小變成 100%、高度 125px，位置移到 0,0（width/height/transform 0.4 秒 cubic-bezier(0.7,0,0.3,1)）；內容同時下推 125px；圖示依序淡入（0.4 秒，延遲 0.4～0.5 秒，每個多 0.02 秒）。', '點左上角的選單按鈕，按鈕本身往右延伸成一整條頂部選單列並把內容往下推，圖示依序淡入。示範週期 {dur} 秒。', 'k5_pTopExpand', 'topexpand.html'),
  KP('P06', '角落果凍', 'Corner Morph', '從左下角按鈕長出面板，像果凍一樣晃幾下才定型', ['彈性', '果凍'], '面板 transform-origin: 0 100%，從寬高 0 長到 280×340px（0.3 秒），同時跑 0.8 秒的果凍關鍵影格（scale 與 skew 交替回彈 3～4 次後歸位）；內容在 0.3 秒後淡入。', '點左下角的按鈕，面板從角落長出來，像果凍一樣上下左右晃幾下才定型，內容接著出現。示範週期 {dur} 秒。', 'k5_pJelly', 'cornermorph.html'),
  KP('P07', '彈性邊緣', 'Elastic Edge', '側欄滑入時右緣像橡皮一樣鼓起再彈回平整', ['彈性', 'SVG'], '側欄 300px 滑入（0.3 秒），右側 120px 是一個 SVG 形狀：滑入時邊緣路徑從直線鼓成弧形，再以彈性曲線（約 0.8 秒，過衝後回彈）回到直線；內容延遲 0.1 秒右移 100px。路徑變形可用 SVG <animate>、Web Animations 或 CSS d: path()（注意 Safari 支援度）。', '點選單按鈕，深色側欄滑進來，右緣先鼓起一個弧形，再像橡皮筋一樣彈幾下變平。示範週期 {dur} 秒。', 'k5_pElastic', 'elastic.html'),
  KP('P08', '泡泡選單', 'Bubble', '選單從一顆鼓起的泡泡撐開成完整面板', ['SVG', '變形'], '面板背景是 SVG 路徑：先變成右緣鼓起的泡泡形狀，再撐成完整矩形（共約 0.4 秒）；選單文字與關閉鈕在面板到位後 0.4 秒才淡入並由左側滑入（0.3 秒）。', '點選單按鈕，左側先鼓出一顆泡泡，接著撐開成完整的選單面板，文字隨後出現。示範週期 {dur} 秒。', 'k5_pBubble', 'bubble.html'),
  KP('P09', '波浪底欄', 'Wave', '底部面板帶著波浪邊緣升起，浪頭慢慢撫平', ['SVG', '底部'], '高 160px 的底部面板由 translate3d(0,160px,0) 升起（0.4 秒），上緣是比面板寬 400px 的波浪 SVG，同時往右平移並把波浪撫平成直線；圖示依序上浮淡入（每個延遲多 0.05 秒），關閉鈕最後出現（0.3 秒）。', '點左下角的按鈕，底部面板帶著起伏的波浪上緣升起，浪頭慢慢撫平，圖示一個接一個浮上來。示範週期 {dur} 秒。', 'k5_pWave', 'wave.html'),

  /* ===== L 選單指示線 ===== */
  KL('L01', '滑動短線', 'Sliding Bar', '一條短線在項目間滑動，帶一點回彈', ['滑動'], '指示線是選單底部的獨立元素，寬度等於一個項目、兩端用與背景同色的邊框留白成短線（高 2px）；切換時 translateX(index × 100%)，0.5 秒 cubic-bezier(1, 0.01, 0, 1.22) 帶回彈。項目寬度需一致，或改用 JS 量測寬度與位置。', 'k5_lAlonso', 'Alonso', { near: 'I56' }),
  KL('L02', '上下反向展開', 'Opposite Lines', '上線從左、下線從右同時長出', ['展開'], '項目上下各一條 2px 線，上線 transform-origin: 0 50%、下線 100% 50%，由 scaleX(0) 到 1：0.4 秒 cubic-bezier(0.22,0.61,0.36,1)；取消時 0.2 秒收回。', 'k5_lSebastian', 'Sebastian'),
  KL('L03', '中央展開粗線', 'Center Grow', '4px 粗底線從中間往兩側長出', ['展開'], '底部 4px 線由中心 scaleX(0) → 1，0.3 秒 cubic-bezier(0.4,0,0.2,1)；取消 0.1 秒快速收回。', 'k5_lProspero', 'Prospero'),
  KL('L04', '四邊同時框起', 'Box Draw', '左右豎線與上下橫線同時伸展，把目前項目框起來', ['外框'], '四條 2px 線：左線 origin 底、右線 origin 頂做 scaleY(0→1)，上下線做 scaleX(0→1)，四條同時 0.4 秒 cubic-bezier(0.4,0,0.2,1)；取消 0.2 秒。', 'k5_lViola', 'Viola'),
  KL('L05', '先豎後橫框線', 'Two-step Box', '先長出左右豎線，再補上上下橫線', ['外框', '依序'], '4px 粗框：左右豎線先 scaleY 展開（0.4 秒），上下橫線延遲 0.2 秒再 scaleX 展開。', 'k5_lAntonio', 'Antonio'),
  KL('L06', '順時針描框', 'Clockwise Trace', '四條邊依序順時針畫出，像筆繞一圈', ['外框', '依序'], '四條 2px 邊各自 0.1 秒、依序延遲 0／0.1／0.2／0.3 秒，方向依順時針（上→右→下→左），cubic-bezier(1,0.68,0.16,0.9)；取消時反向依序收回。', 'k5_lMiranda', 'Miranda'),
  KL('L07', '短點撐開成框', 'Dots to Box', '四邊從四個短點同時撐開成完整外框', ['外框'], '四邊 4px，起始 scale(0.1, 0)（只剩短點），切換為目前項目時 scale(1) 撐開成框：0.3 秒 cubic-bezier(0.44,0.05,0.55,0.95)。', 'k5_lAriel', 'Ariel'),
  KL('L08', '先側後上下框', 'Sides then Caps', '先畫左右，再從左往右補上上下兩邊', ['外框', '依序'], '兩個 pseudo-element 疊成外框：一個只有左右邊框做 scaleY(0→1)、另一個只有上下邊框做 scaleX(0→1) 且延遲 0.2 秒，皆 0.2 秒。', 'k5_lCaliban', 'Caliban'),
  KL('L09', '壓扁拉長底線', 'Squash Line', '底線從又短又粗的狀態壓扁拉長成細線', ['展開', '彈性'], '2px 底線起始 scale3d(0, 5, 1)（零寬、五倍高），目前項目變成 scale3d(1,1,1)，origin 左側，0.3 秒 cubic-bezier(1,0.68,0.16,0.9)，看起來像墨水被拉成線。', 'k5_lFerdinand', 'Ferdinand'),
  KL('L10', '波浪線劃過', 'Wavy Swipe', '一條手繪波浪線從右滑過，停下時變成直線', ['手繪', 'SVG'], '底部放一條三倍項目寬的 SVG 線（前段波浪、後段直線），起始 translateX(項目寬) 並透明；切換時 translateX(-2 × 項目寬) 0.5 秒，看起來像波浪劃過後拉直；文字同時輕微壓縮回彈（0.3 秒）。', 'k5_lAdrian', 'Adrian'),
  KL('L11', '底線從上落下', 'Drop Line', '底線從文字上方掉下來落到底部', ['落下'], '項目 overflow: hidden；底線起始 translateY(-3em) 透明，目前項目時 translateY(0)、0.3 秒 cubic-bezier(0.4,0,0.2,1)，同時文字先往下讓一下再回來（0.3 秒）。', 'k5_lFrancisco', 'Francisco'),
  KL('L12', '延遲回畫底線', 'Delayed Underline', '文字先跳一下，底線才由右往左畫出', ['依序'], '點擊時文字先做 0.3 秒的小跳動；底線 4px、transform-origin 右側，延遲 0.35 秒後 scaleX(0→1)，0.2 秒 cubic-bezier(0.2,1,0.3,1)。', 'k5_lTrinculo', 'Trinculo'),
  KL('L13', '兩端浮起合線', 'Rising Ends', '兩端短線先浮上來，中段再補滿成完整底線', ['依序'], '三段 2px 線：左右兩段 10px 短線從 translateY(10px) 浮上並淡入（0.3 秒），接著中段全寬線同樣浮上（再延遲約 0.1 秒），合成完整底線。', 'k5_lStephano', 'Stephano'),
  KL('L14', '雙線滑動壓縮', 'Squeeze Slide', '上下兩條線一起滑到新項目，途中先縮短再伸長', ['滑動'], '上下兩條共用線（同 L01 的獨立元素），移動時 translateX 0.5 秒；移動途中兩條線 scaleX 先縮到 0.3 再伸回 1（關鍵影格），像彈簧被拉著走。', 'k5_lTitania', 'Titania', { near: 'L01' }),
  KL('L15', '底線加箭頭', 'Arrow Pointer', '底線展開後，下方冒出一個小三角箭頭', ['箭頭'], '3px 底線 scaleX(0→1) 0.3 秒；下方用 border 做的小三角形從 scale(0) 彈出（0.2 秒，延遲 0.15 秒），指向下方內容，適合頁籤式選單。', 'k5_lJuliet', 'Juliet'),
  KL('L16', '滑入繞框閃動', 'Hover Trace', '游標停在非目前項目時，四邊線依序繞一圈閃過', ['外框', '滑入'], '非目前項目 hover／focus 時，四條邊以 0.6 秒的關鍵影格依序（delay -0.45、-0.3、-0.15、0 秒）各閃現一次，像光繞一圈；目前項目保持完整底線。', 'k5_lHoratio', 'Horatio'),

  /* ===== R 選單滑入（大型直式選單） ===== */
  KR('R01', '螢光筆底色', 'Highlighter', '名稱下半部被螢光色帶從左刷過，說明文字微微右移', ['螢光筆'], '名稱下方 50% 高的半透明色帶 scaleX(0→1)、origin 左（0.5 秒 cubic-bezier(0.2,1,0.3,1)），文字轉主色；說明文字由 translateX(-0.5em) 回到 0，下方一條 25% 寬的細線由右往左長出；奇偶項目可用兩種顏色。', 'k5_rAdsila', 'Adsila'),
  KR('R02', '刪除線與揭示', 'Strike & Reveal', '一條粗線從左劃過名稱，下方說明同時被揭開', ['刪除線', '揭示'], '名稱中線一條 4px 線 scaleX(0→1)（進場 origin 左、離場 origin 右，0.5 秒 cubic-bezier(0.8,0,0.2,1)）；說明文字上蓋一塊背景色遮罩，hover 時遮罩 scaleX(1→0) 由左往右揭開。', 'k5_rInola', 'Inola'),
  KR('R03', '編號色條跳字', 'Number & Jump', '前方編號變色、上方色條長出，名稱字母依序跳一下', ['編號', '逐字'], '每項前面有 01、02 編號（CSS counter），hover 時變成該項主題色；名稱上方 2.5em × 4px 的灰色短條上，同色條 scaleX(0→1) 0.5 秒；名稱逐字 translateY(-0.3em) 再落回，每字延遲 0.03 秒。', 'k5_rAma', 'Ama'),
  KR('R04', '色塊升起逐字說明', 'Rise & Type', '名稱後方色塊從下長上來，說明文字逐字浮現', ['色塊', '逐字'], '名稱後方 50% 高色塊 scaleY(0→1)、origin 底（0.3 秒 cubic-bezier(0.7,0,0.3,1)），名稱轉白字；說明文字逐字由下方 0.5em 淡入上浮，每字延遲 0.02 秒。', 'k5_rSalal', 'Salal'),
  KR('R05', '右移加短橫', 'Nudge & Dash', '名稱往右推一點，左側長出一條短橫線', ['極簡'], '名稱 translateX(0.5em)（0.3 秒），左側 0.75em × 0.25em 短橫線 scaleX(0→1) origin 左；說明文字保持不動。', 'k5_rYona', 'Yona'),
  KR('R06', '色塊掃過留線', 'Wipe & Strike', '色塊從左掃過名稱，掃完留下一條中線', ['掃過'], '名稱上兩個 pseudo-element：整塊色塊從 -100% 滑到 100%（掃過），中線 4px 從 -100% 滑到 0 停住；皆 0.7 秒 cubic-bezier(0.7,0,0.3,1)；說明文字同步由灰轉亮。', 'k5_rDustu', 'Dustu'),
  KR('R07', '反白方塊游標', 'Invert & Cursor', '名稱反白，左側方塊游標閃爍，像終端機選取', ['反白', '終端機'], '名稱文字色與背景色互換（主色底、深色字），左側 0.9em × 1em 半透明方塊以 0.4 秒 alternate 閃爍（每秒不超過 3 次）；適合科技或資料型網站。', 'k5_rTsula', 'Tsula'),
  KR('R08', '掃過換成說明', 'Swap Label', '白色色塊掃過後，名稱換成說明文字', ['換字', '掃過'], '名稱與說明文字疊在同一格（grid-area 相同）；hover 時白色色塊由左掃到右（0.6 秒 cubic-bezier(0.7,0,0.3,1)），掃到一半時名稱隱藏、說明顯示（color 在 0.3 秒時切換）。換字後完整名稱仍需留在 aria-label。', 'k5_rMohe', 'Mohe'),

  /* ===== Y 疊層卡片 ===== */
  KY('Y01', '疊層浮起', 'Lift Layers', '後方紙片沿 Z 軸一層層浮出，先微傾再回正', ['景深'], '4 層紙片 opacity 依序 0.2／0.4／0.6／0.8；先 0.2 秒 translateZ(i×8+8px) 並 rotateX(-(i×2+2)deg)，接著 0.7 秒 cubic-bezier(0.2,1,0.3,1) 到 translateZ(i×20+20px)、rotateX(0)；卡片圖 scale(0.7)（0.9 秒），標題由下方 35px 淡入。', 'k5_yVega', 'Vega'),
  KY('Y02', '從後方翻起', 'Flip Up', '後方紙片從平躺翻起、由遠而近依序就位', ['翻轉'], '後方各層起始 rotateX(70deg) translateZ(-300px) 透明，依序（越後面越晚，間隔 0.1 秒）在 1 秒 easeOutExpo 內翻到 rotateX(0) translateZ(i×20px)；卡片圖縮到 0.7，標題 translateZ(30px) 浮起。', 'k5_yCastor', 'Castor'),
  KY('Y03', '散亂疊紙', 'Messy Pile', '紙片微微放大並左右交錯歪斜，像一疊散開的紙', ['散亂'], '後方各層 scale(1.05)、translateY(-i×5px)，旋轉角度左右交替（偶數層負、奇數層正，越後面角度越大，約 1～4 度），1 秒 easeOutExpo、層間延遲 30ms；兩側說明欄各往外移 30px。', 'k5_yHamal', 'Hamal'),
  KY('Y04', '彈性展開', 'Elastic Spread', '疊層沿 Z 軸彈出，帶明顯的彈性回彈', ['彈性'], '後方各層 translateZ(i×10px)，1 秒 easeOutElastic（cubic-bezier 近似 0.34,1.8,0.5,1 或 linear() 彈簧），層間延遲 20ms；標題 translateZ(30px) 同樣彈出。', 'k5_yPolaris', 'Polaris'),
  KY('Y05', '扇形轉開', 'Fan Out', '整疊先往右甩 12 度，再一層層轉成扇形', ['旋轉', '扇形'], '各層先 0.25 秒 rotate(12deg)（easeOutQuad），接著 1 秒 easeOutExpo 轉到 -(i×3+3)deg，層間延遲 30ms，形成往左展開的扇形；卡片圖同步先甩 12 度再回正。', 'k5_yAlphard', 'Alphard'),
  KY('Y06', '前傾彈開', 'Tilt Spring', '疊層往前傾倒並帶彈性，像書頁被撥開', ['彈性', '傾斜'], '各層 translateZ(i×3px)、rotateX(-i×4deg)，1 秒 easeOutElastic、層間延遲 30ms；標題往下 20px 同樣彈性。', 'k5_yAltair', 'Altair'),
  KY('Y07', '擠壓彈起', 'Squash & Stack', '先被壓扁一下，再彈起堆高', ['彈性', '擠壓'], '前 0.2 秒整疊 scaleY(0.8) scaleX(1.1)（easeOutExpo）被壓扁，之後 0.8 秒彈性回到 1，同時各層 translateY(-i×10px)、translateZ(i×10px) 往上堆，延遲 0.2 秒。', 'k5_yRigel', 'Rigel'),
  KY('Y08', '跳躍堆疊', 'Jump Stack', '頂層蹲一下再跳起，後方紙片在下面接住堆高', ['彈跳'], '頂層先 scaleY(0.6) 蹲下（0.2 秒），接著各層 translateY(-(i×20+30)px)、translateZ(-(n-i-1)×20px) 彈起（0.8 秒彈性，層間延遲 70ms＋0.2 秒），形成上高下低的堆疊。', 'k5_yCanopus', 'Canopus'),
  KY('Y09', '旋轉翻平', 'Spin Flat', '紙片往後翻平同時旋轉一圈，層層錯開', ['旋轉', '3D'], '所有層 translateY(-i×10px)、rotateX(80deg)、rotateZ(360deg)，1 秒 easeInOutCubic，rotateZ 與透明度依層延遲 60ms；卡片圖縮到 0.7，標題輕微擺動。', 'k5_yPollux', 'Pollux'),
  KY('Y10', '整疊轉一圈', 'Full Spin', '整疊紙片依序轉一圈，像撥動一疊卡', ['旋轉'], '所有層 rotate(360deg)、1 秒 cubic-bezier(0.2,1,0.3,1)、層間延遲 30ms，後方層透明度 0.1～0.4；卡片圖同時縮到 0.7 並轉一圈，說明欄在 0.4 秒後由 -20deg 轉正淡入。', 'k5_yDeneb', 'Deneb'),
);
