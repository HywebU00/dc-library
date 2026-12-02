/* 第十五批（2026-11-13）：Codrops 七組示範重寫
 *   J01–J08 立體傾斜卡片（Tilt Hover Effects demo 2）、U01–U19 按鈕（Button Styles Inspiration＋Creative Buttons，已去除重複）、
 *   Q01–Q08 圖示滑入（Icon Hover Effects）、Z01–Z08 提示框（Tooltip Animations）、G01–G12 圓點導覽（Dot Navigation Styles）、
 *   Y11–Y13 形狀滑入卡片（Shape Hover Effect with SVG）。數值取自原始碼並換算成 em；渲染器 anims-k6.js、樣式 stage16.css（前綴 k6）。 */
const K6_SRC = (demo, url, name) => `構想參考：Codrops「${demo}」（${url}）${name ? '的 ' + name : ''}。本頁為設計中心重寫版本，數值取自原始碼並換算成 em，另補上鍵盤、焦點與減少動態規格。`;
const K6_BTN = '共同規格：使用原生 <button>（連結用 <a>），文字是真實文字，複製用的 data-text 或 ::before 文字層要加 aria-hidden；效果同時綁 :hover 與 :focus-visible，並保留清楚的焦點外框；最小點擊區 44×44px；prefers-reduced-motion 時只換顏色。';
const K6_ICON = '共同規格：圖示按鈕必須有 aria-label（或可見文字），裝飾圈與陰影用 pseudo-element；效果同時綁 :hover 與 :focus-visible；循環旋轉類只在 hover 期間播放，prefers-reduced-motion 時停用。';
const K6_TIP = '共同規格：提示框用 role="tooltip"，觸發元素以 aria-describedby 連結；滑鼠移入與鍵盤聚焦都要顯示，Esc 可關閉，游標移到提示框上不得消失（WCAG 1.4.13）；形狀用 SVG 時加 aria-hidden，文字放在 HTML 裡；prefers-reduced-motion 時改成單純淡入。';
const K6_DOT = '共同規格：圓點是 <button aria-label="第 N 張"> 或連結，目前項目加 aria-current="true"；圓點視覺可以小，但點擊區至少 24×24px（WCAG 2.5.8），焦點外框清楚；目前狀態除了動畫也要有顏色或形狀差異；prefers-reduced-motion 時直接切換。';
const K6_CARD = '共同規格：整張卡片是一個連結，標題用 h3；傾斜與位移只是裝飾，鍵盤 :focus-visible 時給一個固定的傾斜或陰影狀態；觸控裝置不做跟隨效果；prefers-reduced-motion 時不做 3D 傾斜。';
const K6E = (id, sg, zh, en, desc, tags, spec, motion, render, src, extra = {}) => ({ id, cat: 'ui', group: sg, srcGroup: sg, zh, en, ja: '', desc, tags, bg: extra.bg || 'l', spec, near: extra.near,
  params: [P.text(extra.text, extra.textLabel || '文字'), { key: 'dur', label: '示範週期（秒）', type: 'range', def: extra.dur || 4, min: 2, max: 12, step: 0.5 }, P.c1(), P.bg(extra.bg || 'l')], motion, render, srcText: src });
const K6JU = 'tympanus.net/Development/TiltHoverEffects/index2.html', K6BU = 'tympanus.net/Development/ButtonStylesInspiration', K6CBU = 'tympanus.net/Development/CreativeButtons', K6QU = 'tympanus.net/Development/IconHoverEffects', K6ZU = 'tympanus.net/Development/TooltipAnimations', K6GU = 'tympanus.net/Development/DotNavigationStyles', K6SU = 'tympanus.net/Tutorials/ShapeHoverEffectSVG';
const K6_KJ = (id, zh, en, desc, spec, n) => K6E(id, 'hover', zh, en, desc, ['卡片', '傾斜', '3D'], spec + K6_CARD, '一張作品卡片（圖片、細線框、色塊、標題「{text}」），游標在卡片上移動時各層依本條目的比例跟著傾斜與位移，游標離開後各自以不同速度回正。示範週期 {dur} 秒。', 'k6_tilt' + n, K6_SRC('Tilt Hover Effects', K6JU, `第 ${n} 組設定`), { text: '城市散步地圖', textLabel: '卡片標題', dur: 5 });
const K6_KU = (id, zh, en, desc, tags, spec, render, name, extra = {}) => K6E(id, 'hover', zh, en, desc, ['按鈕', ...tags], spec + K6_BTN, '三顆並排的按鈕（「{text}」等），游標依序移到每顆上停一下再離開，按鈕依本條目的方式變化。示範週期 {dur} 秒。', render, K6_SRC(extra.creative ? 'Creative Button Styles' : 'Button Styles Inspiration', extra.creative ? K6CBU : K6BU, name), { text: '立即申辦/下載表單/聯絡我們', textLabel: '按鈕文字（用 / 分隔）', ...extra });
const K6_KQ = (id, zh, en, desc, tags, spec, render, name, extra = {}) => K6E(id, 'hover', zh, en, desc, ['圖示', ...tags], spec + K6_ICON, '一排圓形圖示按鈕，游標依序移到每個圖示上，圖示依本條目的方式變化。示範週期 {dur} 秒。', render, K6_SRC('Icon Hover Effects', K6QU, name), { text: '首頁/搜尋/設定/分享', textLabel: '圖示名稱（aria-label，用 / 分隔）', bg: 'a', ...extra });
const K6_KZ = (id, zh, en, desc, tags, spec, render, name, extra = {}) => K6E(id, 'overlay', zh, en, desc, ['提示', ...tags], spec + K6_TIP, '一段文字中的關鍵詞「{text}」，游標移上去時提示框依本條目的形狀與動畫出現，移開時收起。示範週期 {dur} 秒。', render, K6_SRC('Tooltip Animations', K6ZU, name + ' 樣式'), { text: '電子公文', textLabel: '觸發詞', ...extra });
const K6_KG = (id, zh, en, desc, spec, render, name, extra = {}) => K6E(id, 'tabs', zh, en, desc, ['圓點', '分頁', '輪播'], spec + K6_DOT, '一排 5 個圓點導覽，目前項目依序從第 1 個跳到第 3、第 5、第 2 個，切換時依本條目的方式變化。示範週期 {dur} 秒。', render, K6_SRC('Dot Navigation Styles', K6GU, name), { text: '第 1 張/第 2 張/第 3 張/第 4 張/第 5 張', textLabel: '圓點標籤（用 / 分隔）', bg: 'a', ...extra });
const K6_KS = (id, zh, en, desc, spec, render, demo) => K6E(id, 'card', zh, en, desc, ['卡片', 'SVG', '形狀'], spec + K6_CARD, '一排三張卡片，上方是彩色 SVG 形狀蓋住圖片，游標移入時形狀變形收起、露出圖片與按鈕，移開時恢復。示範週期 {dur} 秒。', render, K6_SRC('Shape Hover Effect with SVG', K6SU + '/' + demo, ''), { text: '市政建設/文化活動/觀光景點', textLabel: '卡片標題（用 / 分隔）' });

ENTRIES.push(
  /* ===== J 立體傾斜卡片 ===== */
  K6_KJ('J01', '浮起傾斜', 'Float & Tilt', '圖片往前浮出並往游標方向傾斜，細線框落在後面', '圖片層隨游標 translate3d(±10px, ±10px, 30px) 並 rotateY(±10deg)；細線框 translateZ(0→70px)、rotateZ(±2deg)；標題 rotateZ(±2deg)；色塊 translate(±10px,∓10px)；光澤 translate(±100px)。離開時圖片 0.2 秒 easeOutQuad 回正，線框與色塊 2 秒 easeOutExpo 慢慢歸位。', 1),
  K6_KJ('J02', '標題浮出', 'Caption Pop', '整張微傾，標題往前浮出並往下翻', '圖片層 rotateX(±5deg) rotateY(±10deg)；標題 translate3d(±30px, ±30px, 0→40px) 並 rotateX(0→15deg)；色塊 translateZ(0→20px)；離開時 0.9～1.2 秒 easeOutExpo 回正。', 2),
  K6_KJ('J03', '快速回正', 'Snap Back', '傾斜靈敏、離開立刻回正，色塊轉一個小角度', '圖片層 rotateX(±5deg) rotateY(±10deg)，離開時只用 0.05 秒回正；標題位移 ±20px；色塊位移 ±5px 並 rotateZ(±6deg)，1 秒回正。', 3),
  K6_KJ('J04', '上浮細框', 'Lift Frame', '卡片微微上浮，細線框往游標方向拉開', '圖片層 translateY(-8px) rotateX(±3deg) rotateY(±3deg)；細線框 translate3d(±15px, ±15px, 0→15px)；色塊 translateY(8px)；皆 1.2 秒 easeOutExpo 回正。', 4),
  K6_KJ('J05', '彈性標題', 'Elastic Caption', '標題跟著游標轉，離開時像彈簧一樣晃回去', '標題 translate(±15px) rotateZ(±3deg)，離開時 1.5 秒 easeOutElastic 回正（明顯回彈）；色塊 translate(±15px, ∓15px) 0.5 秒回正；光澤位移 ±50px。', 5),
  K6_KJ('J06', '景深標題', 'Depth Caption', '圖片只平移，標題往前浮出拉開景深', '圖片層 translate(±5px)；標題 translate3d(±10px, ±10px, 0→50px)；0.8～1 秒 easeOutQuart 回正，最低調的一組，適合正式網站。', 6),
  K6_KJ('J07', '線框反向', 'Counter Lines', '細線框往游標方向大幅移動，色塊往反方向', '細線框 translate(±40px)，離開時 1.5 秒 easeOutElastic 彈回；色塊 translate(∓30px) rotateZ(±3deg)；標題 rotateZ(∓5deg)，製造層與層反向的視差。', 7),
  K6_KJ('J08', '光澤掃過', 'Shine Tilt', '基本傾斜加上一道跟著游標移動的光澤', '圖片層 rotateX(±8deg) rotateY(±10deg)，上方一層 linear-gradient 白色光澤隨游標反向平移 ±100px（opacity 0.3～0.5），離開時 0.5 秒回正；最接近 vanilla-tilt 的預設效果。', 8),

  /* ===== U 按鈕（去重後） ===== */
  K6_KU('U01', '文字上滑換位', 'Text Lift Swap', '原文字往上淡出，同樣文字從下方升上來', ['換字'], '按鈕內原文字 span 與 ::after（content: attr(data-text)）疊在一起；hover 時原文字 translateY(-25%) 淡出、::after 由 translateY(25%) 回到 0 並淡入，0.3 秒 cubic-bezier(0.2,1,0.3,1)；底色同時加上 10% 主色。', 'k6_bWinona', 'Winona'),
  K6_KU('U02', '文字推出換入', 'Push Swap', '原文字往下推出，主色底的同字從左側滑入', ['換字', '滑入'], '::before（同文字、主色底）由 translateX(-100%) 滑到 0，原文字 translateY(100%) 往下推出，0.3 秒 cubic-bezier(0.75,0,0.125,1)。', 'k6_bRayen', 'Rayen'),
  K6_KU('U03', '文字旋轉切入', 'Swing In', '新文字以左側為軸從 45 度轉進來', ['換字', '旋轉'], '::after 文字層 transform-origin: -25% 50%、rotate(45deg) 藏在按鈕外，hover 時轉到 0deg（0.3 秒 ease-out），同時按鈕底色換主色；離開用 ease-in。', 'k6_bSaqui', 'Saqui'),
  K6_KU('U04', '逐字落下', 'Letter Drop', '按鈕文字一個字一個字從上方落下取代原文字', ['逐字'], '原文字用 ::before 疊在上面；hover 時 ::before 往上淡出，拆成 span 的每個字由 translateY(-10px) 淡入落下，每字延遲 0.045 秒（0.3 秒 cubic-bezier(0.75,0,0.125,1)），底色換主色。', 'k6_bNina', 'Nina'),
  K6_KU('U05', '逐字跳動', 'Letter Hop', '每個字依序上下跳一下，奇偶字方向相反', ['逐字', '彈跳'], '文字拆成 span，hover 時奇數字往上（-100%）、偶數字往下（+100%）出去再從另一側回來，每字延遲 0.05 秒、0.5 秒 cubic-bezier(0.75,0,0.125,1)，底色同時換主色。', 'k6_bNanuk', 'Nanuk'),
  K6_KU('U06', '上下裂開', 'Split Open', '按鈕從中間上下裂開，露出放大的文字', ['分割'], '按鈕上下兩半是 ::before／::after（各 50% 高、同文字），hover 時上半 translateY(-100%)、下半 translateY(100%) 分開，中間的文字 span 由 scale(0.2) 透明放大到 1；0.3 秒 cubic-bezier(0.2,1,0.3,1)。', 'k6_bTamaya', 'Tamaya'),
  K6_KU('U07', '圓形擴散填色', 'Circle Fill', '一顆圓從右側邊緣長出、擴散填滿按鈕', ['填色'], '::before 為 30px 圓、放在按鈕右緣外（left:100%），hover 時 scale(9) 填滿（0.3 秒 cubic-bezier(0.7,0,0.9,1)），文字轉白。按鈕 overflow:hidden。', 'k6_bIsi', 'Isi'),
  K6_KU('U08', '雙層色幕', 'Double Curtain', '兩層顏色先後從上方落下蓋滿', ['填色', '依序'], '::before、::after 兩層（不同深淺的主色）起始 translateY(-100%)，hover 時依序 translateY(0)，第二層延遲 0.175 秒，0.3 秒 cubic-bezier(0.75,0,0.125,1)。', 'k6_bAylen', 'Aylen'),
  K6_KU('U09', '斜幕帶圖示', 'Diagonal + Icon', '斜向色塊掃過，同時圖示從上方換掉文字', ['填色', '圖示'], '200% 大的 ::before 以 rotate(-10deg) 從上方 translateY(-100%) 掃到 0，文字往下滑出、圖示從上方滑入（0.3 秒）；上傳類按鈕方向相反（從下往上）。', 'k6_bNaira', 'Naira'),
  K6_KU('U10', '外環放大內縮', 'Ring Out', '外框往外放大的同時，內部色塊縮小', ['外框'], '::before 為外框環、::after 為底色塊；hover 時外框 scale(0.7→1)、底色 scale(1→0.7) 並換色，0.3 秒 cubic-bezier(0.25,0,0.3,1)，像按鈕被往內按。', 'k6_bPipaluk', 'Pipaluk'),
  K6_KU('U11', '光暈壓縮', 'Halo Squeeze', '底色往內收、外圍光暈往外撐', ['外框', '光暈'], '::before 是外擴 4px 的半透明光暈（scaleX 0.7→1）、::after 是底色（scaleX 1.1→1 並換色），0.3 秒 cubic-bezier(0.2,1,0.3,1)。', 'k6_bNuka', 'Nuka'),
  K6_KU('U12', '果凍彈跳', 'Jelly Bump', '按鈕像果凍一樣壓扁彈起，背後擴散一圈光暈', ['彈性'], 'hover 時按鈕跑 0.3 秒關鍵影格（scale 1→0.8/1.2→1 壓扁回彈），接著背後 ::before 光暈由 scale(0.8,0.5) 擴散淡出（0.3 秒，延遲 0.3 秒）；顏色在 0.3 秒後換成主色。', 'k6_bMoema', 'Moema'),
  K6_KU('U13', '實心變空心', 'Fill to Ring', '圓形圖示鈕的實心色塊縮成細框', ['圖示', '外框'], '70×70px 圓鈕以 inset box-shadow 0 0 0 35px 填滿，hover 時變成 inset 0 0 0 2px（只剩細框）並 scale(0.9→1)，圖示轉主色；0.3 秒。', 'k6_bSacnite', 'Sacnite', { text: '會員/收藏/通知' }),
  K6_KU('U14', '圖示升起', 'Icon Rise', '左側圖示從下方升起，文字同時往右讓位', ['圖示', '滑入'], '圖示 translate(-40px, 2.5em) 藏在左下，hover 時回到 0，文字 translateX(-10px→0)，底色換主色；0.3 秒 cubic-bezier(0.75,0,0.125,1)。', 'k6_bShikoba', 'Shikoba'),
  K6_KU('U15', '方向填色', 'Directional Fill', '色塊從左、上或中央展開填滿按鈕', ['填色'], '::after 色塊依方向從寬或高 0 展開到 100%（中央展開用 translate(-50%,-50%) 加寬度），0.3 秒；同一組可做左→右、上→下、中央三種變化，示範依序展示。', 'k6_bFill', 'Creative Buttons #1', { creative: true }),
  K6_KU('U16', '立體按壓', '3D Press', '按鈕有實體厚度，滑入下沉、按下壓平', ['立體', '按壓'], '底部用 box-shadow: 0 6px 深色做厚度；hover 時 top 2px、陰影 4px；按下（:active）時 top 6px、陰影 0，完全壓平；不使用 transition，回饋要即時。', 'k6_b3dPress', 'Creative Buttons #2', { creative: true }),
  K6_KU('U17', '文字換圖示', 'Text to Icon', '文字往下滑出，圖示從上方滑進來', ['圖示', '換字'], '文字 span translateY(300%) 滑出、::before 圖示從 top:-100% 滑到 0，0.3 秒；適合「下一步」「下載」等需要強化語意的按鈕，aria-label 仍要保留文字。', 'k6_bToIcon', 'Creative Buttons #5', { creative: true }),
  K6_KU('U18', '3D 翻面', '3D Flip Edge', '按鈕往後翻一個角度，露出上方的側面', ['立體', '3D'], '按鈕 transform-style: preserve-3d，::after 是側面（高 40%、rotateX(90deg) 立在上緣）；hover 時按鈕 rotateX(-15deg)，像一塊有厚度的板子往後倒；perspective 約 800px。', 'k6_b3dFlip', 'Creative Buttons #8', { creative: true }),
  K6_KU('U19', '圖示鈕外環', 'Icon Ring Burst', '圓形圖示外出現一圈外環並放大到位', ['圖示', '外框'], '圖示鈕 ::after 為外擴 7px 的外環，起始 scale(0.8) 透明，hover 時 scale(1) 不透明，底色與圖示色互換；0.2 秒。', 'k6_iRing', 'Icon Hover #1', { text: '首頁/搜尋/分享' }),

  /* ===== Q 圖示滑入 ===== */
  K6_KQ('Q01', '內實心縮回', 'Fill Shrink', '圖示內的實心色塊縮小消失，只留外框', ['外框'], '圖示圓本體 box-shadow 0 0 0 3px 做外框，::after 為內部填色；hover 時 ::after scale(0.85→0) 並淡出（0.4 秒），圖示轉成白色線框。', 'k6_iShrink', '#2'),
  K6_KQ('Q02', '虛線旋轉', 'Dashed Spin', '外框換成虛線並慢慢旋轉', ['旋轉'], 'hover 時實線外框（box-shadow）淡出，::after 的 4px dashed 邊框以 9 秒 linear infinite 旋轉；適合「載入中」「同步」類圖示。', 'k6_iDashed', '#4'),
  K6_KQ('Q03', '圖示穿越', 'Slide Through', '圖示從一側滑出、再從另一側滑回來', ['滑動'], '圓 overflow:hidden；hover 時圖示跑 0.3 秒關鍵影格：49% translateX(100%) → 50% 瞬移到 -100% 透明 → 100% 回到 0；可做左右、上下四個方向。', 'k6_iThrough', '#5'),
  K6_KQ('Q04', '圖示旋轉', 'Icon Spin', '游標停留時圖示持續旋轉', ['旋轉'], 'hover 時圖示 rotate 360deg，2 秒 linear infinite；底色同時換主色。旋轉只在 hover 期間，prefers-reduced-motion 時停用。', 'k6_iSpin', '#6'),
  K6_KQ('Q05', '硬陰影位移', 'Offset Shadow', '圖示放大，背後出現一圈錯位的實心陰影', ['陰影'], '圖示由 scale(0.8)、opacity 0.7 變成 1；::after 外環出現 3px 3px 0 的硬陰影（0.2 秒），帶一點復古印刷感。', 'k6_iShadow', '#7'),
  K6_KQ('Q06', '聲納脈衝', 'Sonar Pulse', '游標移入時一圈光從圖示往外擴散一次', ['脈衝'], '圖示本體 scale(0.93)，::after 跑 1.3 秒 sonarEffect：box-shadow 從 0 擴散到 10px 光暈並 scale(1.5) 淡出，只播一次（延遲 75ms）。', 'k6_iSonar', '#8', { near: 'I63' }),
  K6_KQ('Q07', '外框加粗', 'Thick Ring', '外框往外加粗成光環，內框同時內縮', ['外框'], 'hover 時圖示 box-shadow 0 0 0 10px rgba(白, .4) 往外長出粗環，內部 ::after 細框 scale(0.85)，0.2 秒。', 'k6_iThick', '#9'),
  K6_KQ('Q08', '外環收合', 'Ring Collapse', '外環從大縮回貼合圖示', ['外框'], '::after 外環起始 scale(1.3) 透明，hover 時 scale(1) 不透明，底色同時換白、圖示換主色；與 U19 相反方向。', 'k6_iCollapse', '#3'),

  /* ===== Z 提示框 ===== */
  K6_KZ('Z01', '旋轉彈出', 'Spin Pop', '圓角泡泡旋轉放大出現，文字隨後上浮', ['旋轉'], '提示框底由 scale(0) rotate(-180deg) 到 1、0deg（0.6 秒 easeOutQuint）；文字延遲 0.25 秒由 translateY(20px) 淡入；觸發詞 scale(0.9) 並變主色；收起時 0.15 秒縮回。', 'k6_tCora', 'Cora'),
  K6_KZ('Z02', '擺動甩入', 'Swing', '提示框擺動進場，觸發詞左右晃一下', ['彈性'], '提示框 rotate(35deg→0)（0.2 秒），文字 translateX(50px→0) rotate(10deg→0) 以 1 秒 easeOutElastic 甩進來；觸發詞先往左 30% 消失、再從右側彈回並變主色。', 'k6_tSmaug', 'Smaug'),
  K6_KZ('Z03', '枕形撐開', 'Pillow Stretch', '內凹的枕頭形狀彈性撐開成矩形', ['SVG', '變形'], 'SVG 路徑由四邊內凹的枕形以 0.9 秒 easeOutElastic 變成矩形，底 scale(0.5→1)；文字 scale(0.8→1) 延遲 0.1 秒；觸發詞上下翻一下換色。', 'k6_tUldor', 'Uldor'),
  K6_KZ('Z04', '彈跳對話框', 'Bounce Bubble', '帶尖角的對話框從下方彈上來，邊緣波浪撫平', ['SVG', '彈性'], '整體 translateY(60px→0) scale(0.5→1)，0.8 秒 easeOutElastic；SVG 路徑上下緣的波浪 1.2 秒彈性撫平成直線；文字延遲 0.1 秒上浮。', 'k6_tDori', 'Dori'),
  K6_KZ('Z05', '膠囊回彈', 'Capsule', '中間內凹的膠囊往左右回彈成完整膠囊', ['SVG', '變形'], '底 scaleX(1.2→1)（0.4 秒 easeOutQuint），SVG 路徑中央的內凹在 0.6 秒內撐平成膠囊；文字 scale(0.8→1) 延遲 0.1 秒；觸發詞 scale(0.9) 變主色。', 'k6_tGram', 'Gram'),
  K6_KZ('Z06', '豎線逐字', 'Line & Letters', '一條豎線先長出，文字再一個字一個字浮上來', ['逐字'], '左側裝飾豎線 scaleY(0→1)（0.5 秒 easeOutExpo），文字拆成字逐字 translateY(50%→0) 淡入，每字延遲 15ms；觸發詞往右閃一下換色。', 'k6_tWalda', 'Walda'),
  K6_KZ('Z07', '爆炸對話框', 'Comic Burst', '鋸齒狀的爆炸框彈出，像漫畫的強調框', ['SVG', '可愛'], '鋸齒多邊形 SVG 從 scale(0) rotate(-20deg) 以彈性曲線放大到位（0.5 秒），文字延遲 0.2 秒放大；適合「新功能」「限時」提示，正式網站慎用。', 'k6_tMalva', 'Malva'),
  K6_KZ('Z08', '方框落下', 'Drop Box', '帶小尖角的方框從上方落下就位', ['落下'], '方框 translateY(-30px→0) 並淡入（0.4 秒 easeOutExpo），底部小三角最後彈出；文字延遲 0.1 秒淡入。最正式的一款，可直接當 HyUI 的提示框。', 'k6_tSadoc', 'Sadoc'),

  /* ===== G 圓點導覽 ===== */
  K6_KG('G01', '由下填滿', 'Fill Up', '空心圓由下往上被填滿', '圓點為 2px 內框空心圓（inset box-shadow），目前項目的 ::after 高度 0→100% 由下往上填色，0.3 秒 ease。', 'k6_dFillup', 'Fill Up'),
  K6_KG('G02', '放大', 'Scale Up', '目前的圓點放大 1.5 倍', '目前項目 transform: scale(1.5) 並換成白色，0.3 秒 ease；最簡單也最容易辨識。', 'k6_dScale', 'Scale Up'),
  K6_KG('G03', '實心轉細框', 'Dot to Ring', '半透明實心點變成細白框', '圓點 inset box-shadow 0 0 0 8px 半透明（看起來是實心），目前項目變成 inset 0 0 0 2px 白色細框，0.3 秒。', 'k6_dDotstroke', 'Dot Stroke'),
  K6_KG('G04', '中心長出', 'Circle Grow', '空心圓中心長出實心圓', '空心框圓點，目前項目 ::after 由 scale(0) 長到 1，0.3 秒 ease。', 'k6_dGrow', 'Circle Grow'),
  K6_KG('G05', '描圓', 'Draw Circle', '一筆畫出圍住目前圓點的圓圈', '圓點外圍 SVG circle stroke-dasharray 39、dashoffset 39→0（0.3 秒）描出外圈，目前圓點本身降為 50% 透明。', 'k6_dDraw', 'Draw Circle'),
  K6_KG('G06', '縮點加框', 'Small Dot Ring', '圓點縮成小點，外圍出現圓框', '目前項目 a 縮到 scale(0.4)、外層 li 出現 0 0 0 2px 白框，0.3 秒。', 'k6_dSmall', 'Small Dot Stroke'),
  K6_KG('G07', '膨脹縮回', 'Puff', '一顆大圓從外面縮回填進框內', '框圓點的 ::after 起始 scale(3) 透明，目前項目時 scale(1) 不透明填進框內，0.3 秒。', 'k6_dPuff', 'Puff'),
  K6_KG('G08', '跳躍', 'Hop', '實心點從上一個位置以弧線跳到新位置', '::after 實心點以遠處為圓心 rotate(-100deg→0) 做弧線跳躍，transform-origin 依跳的方向放在 -200% 或 300%；0.3 秒、延遲 0.3 秒。示範用 JS 判斷方向。', 'k6_dHop', 'Hop'),
  K6_KG('G09', '從上落下', 'Fall', '實心點從上方落進目前的位置', '::after 實心點 translateY(-200%) 透明 → 0 不透明（0.3 秒 ease），離開的點往下掉出去。', 'k6_dFall', 'Fall'),
  K6_KG('G10', '翻面', 'Flip', '圓點 3D 翻面換成另一個顏色', '圓點 transform-style: preserve-3d，正反兩面不同色（::before／::after，反面 rotateY(180deg)），目前項目 rotateY(180deg)，0.3 秒。', 'k6_dFlip', 'Flip'),
  K6_KG('G11', '標籤浮現', 'Tooltip Dot', '目前圓點上方浮出文字標籤', '圓點為空心框，目前項目框換主色並在上方 250% 處浮出標籤（translateY(-50%→0) 淡入，0.3 秒）；標籤文字就是圓點的名稱，對螢幕閱讀器不重複報讀（aria-hidden）。', 'k6_dTip', 'Tooltip'),
  K6_KG('G12', '滑動圓點', 'Dot Move', '一顆圓點在空心圓之間滑動', '所有項目是空心框，另有一顆獨立實心點以 translateX(index × 100%) 滑到目前項目，0.3 秒 ease。', 'k6_dMove', 'Dot Move'),

  /* ===== Y 形狀滑入卡片 ===== */
  K6_KS('Y11', '斜切收起', 'Slant Reveal', '卡片上方的斜切色塊收成細條，露出圖片', '圖片上方疊一塊 SVG 色塊（viewBox 0 0 180 320、preserveAspectRatio="none"），路徑 M180,160 0,218 0,0 180,0 z 呈斜切；hover 時 0.25 秒 easeinout 變成 m180,34.6 -180,0 L0,0 180,0 z（只剩上緣細條），標題與按鈕在色塊上。', 'k6_sSlant', 'index.html'),
  K6_KS('Y12', '弧形收起', 'Curve Reveal', '底部呈弧形的色塊收起成微彎的細條', '路徑由底緣弧形（高約 196）變成頂部 48 高的細條且弧度反向，0.25 秒 easeinout；圖片隨之露出。', 'k6_sCurve', 'index2.html'),
  K6_KS('Y13', 'V 形收起', 'Chevron Reveal', '倒 V 形底緣的色塊收成小 V 形', '路徑 M0,0 0,182 90,126.5 180,182 180,0 z（底緣倒 V）變成 M0,0 0,38 90,58 180.5,38 180,0 z（細條加小 V 尖），0.25 秒 easeinout。', 'k6_sChevron', 'index3.html'),
);
