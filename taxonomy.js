/* 新分類（依網頁上的用途）：覆蓋每個條目的 cat / group，原始系列資訊保留在 srcText / sourceOf。
 * 改分類只改這個檔：MAP 的 [新類別, 新群組]。標籤改成固定詞彙：觸發（依群組預設）＋技術（依渲染器）＋用途（USE）。
 */
/* 2026-11-13 重整：12 類 → 10 類、約 60 群組 → 35 群組。各批次仍用舊鍵 put()，最後由 REMAP 換成新類別／群組。 */
const CATS2 = {
  typo: ['文字標題', 'Typography'],
  cap: ['字卡字幕', 'Captions'],
  ui: ['按鈕與互動', 'Buttons & Interaction'],
  nav: ['選單與導覽', 'Menus & Navigation'],
  state: ['載入與狀態', 'Loading & States'],
  car: ['輪播', 'Carousel'],
  trans: ['轉場', 'Transition'],
  bg: ['背景', 'Background'],
  mg: ['圖形動態', 'Motion Graphics'],
  data: ['數字圖表', 'Numbers & Charts'],
  other: ['其他', 'Others'],
  camera: ['影片', 'Video'],
};
const GROUPS2 = {
  typo: [['enter', '進場與揭示', 'Entrance & Reveal', '標題或段落的出現方式、遮幕與光帶出的標題'], ['emph', '強調', 'Emphasis', '放大、衝擊、搖晃、圈註，讓一個詞被看見'], ['swap', '換字與流動', 'Switch & Flow', '換詞、翻牌、打字、跑馬燈'], ['style', '風格與材質', 'Style & Material', '空心、霓虹、故障、立體、印刷與材質感'], ['exit', '退場', 'Exit', '切斷、炸開、消散、崩落']],
  cap: [['variety', '綜藝與質感', 'Variety & Texture', '描邊、爆炸框、霓虹、金屬、像素'], ['label', '標籤與字幕', 'Labels & Subtitles', '名牌、膠帶、新聞條、影片字幕'], ['elegant', '典雅', 'Elegant', '明體、直書、朱印、章節卡、片尾名單']],
  ui: [['button', '按鈕', 'Buttons', '滑入、按下、換字、填色的按鈕'], ['icon', '圖示', 'Icons', '圓形圖示按鈕的滑入效果'], ['form', '表單與開關', 'Forms & Toggles', '輸入欄、驗證碼、開關、核取、滑桿'], ['card', '卡片', 'Cards', '卡片、清單、疊層、傾斜、形狀卡片'], ['hover', '滑入效果', 'Hover', '游標靠近或移入的反應'], ['feedback', '回饋與通知', 'Feedback', '成功、錯誤、徽章、吐司、狀態標籤']],
  nav: [['menu', '主選單', 'Menus', '漢堡、側欄、大型選單、麵包屑、選單滑入'], ['line', '指示線與分頁', 'Indicators & Tabs', '目前項目底線、頁籤、分頁、圓點導覽'], ['sidebar', '側欄與浮出選單', 'Sidebar & Off-canvas', '打開側欄或浮出選單時，選單與頁面一起動'], ['overlay', '彈窗與提示框', 'Modal & Tooltip', '對話框、抽屜、底部面板、提示框'], ['scroll', '捲動與標頭', 'Scroll & Header', '視差、捲入、固定、吸附、捲動時的標頭變化']],
  state: [['loader', '載入與進度', 'Loading & Progress', '轉圈、骨架、文字載入、進度條'], ['ai', 'AI 狀態', 'AI States', '逐字生成、輸入中、轉接、重試、限流']],
  car: [['basic', '基本與版面', 'Basics & Layout', '箭頭、圓點、自動播放、一次多張、置中'], ['effect', '切換效果', 'Effects', '淡入、立方體、封面流、翻面、疊卡'], ['more', '圖庫與其他', 'Gallery & More', '縮圖連動、跑馬牆、scroll-snap、無障礙輪播']],
  trans: [['wipe', '擦除與遮罩', 'Wipe & Mask', '色面、筆刷掃過，圓形與形狀遮罩'], ['move', '推移與翻轉', 'Slide & Flip', '推出、覆蓋、立方體、翻卡'], ['impact', '縮放與衝擊', 'Zoom & Impact', '推近、模糊、閃白、故障、漏光'], ['split', '分割與破碎', 'Split & Shatter', '面板、馬賽克、碎裂、撕紙']],
  bg: [['pattern', '網點與網格', 'Dots & Grid', '網點、格線、條紋、速度線'], ['geo', '幾何與極簡', 'Geometric & Minimal', '漂浮幾何、大色面'], ['fluid', '粒子與流體', 'Particles & Fluid', '點群、泡泡、流線、漸層'], ['tech', '科技與能量', 'Tech & Energy', '雷達、電路、集中線、等化器']],
  mg: [['basic', '基本動作', 'Basic Motion', '縮放、旋轉、彈跳與動畫原則'], ['shape', '變形與線條', 'Morph & Line', '形狀互換、描邊、路徑'], ['burst', '爆發與序列', 'Burst & Sequence', '爆開、紙花、骨牌、依序動作'], ['fx', '視覺特效', 'Visual FX', '故障、復古、HUD、全像']],
  data: [['counter', '計數與翻牌', 'Counters & Flip', '金額、計數、倒數、翻牌、七段'], ['chart', '圖表 KPI', 'Charts & KPI', '長條、圓環、折線、儀表'], ['fun', '電商與遊戲', 'Commerce & Game', '價格、購物車、評分、拉霸、升級']],
  other: [['misc', '未分類', 'Uncategorized', '還沒歸類的條目']],
  camera: [['move', '運鏡', 'Camera Move', '相機怎麼動'], ['style', '拍法與時間', 'Style & Time', '焦段、速度、時間'], ['cut', '剪接與轉場', 'Transition & Cut', '剪接手法']],
};
/* 舊鍵 → 新鍵 */
const REMAP = {
  'typo:enter': 'typo:enter', 'typo:title': 'typo:enter', 'typo:emph': 'typo:emph', 'typo:swap': 'typo:swap', 'typo:flow': 'typo:swap', 'typo:style': 'typo:style', 'typo:texture': 'typo:style', 'typo:depth': 'typo:style', 'typo:exit': 'typo:exit',
  'cap:variety': 'cap:variety', 'cap:neon': 'cap:variety', 'cap:label': 'cap:label', 'cap:subtitle': 'cap:label', 'cap:elegant': 'cap:elegant',
  'ui:button': 'ui:button', 'ui:icon': 'ui:icon', 'ui:toggle': 'ui:form', 'ui:form': 'ui:form', 'ui:card': 'ui:card', 'ui:stack': 'ui:card', 'ui:hover': 'ui:hover', 'ui:feedback': 'ui:feedback',
  'nav:menu': 'nav:menu', 'nav:menuhover': 'nav:menu', 'nav:line': 'nav:line', 'nav:tabs': 'nav:line', 'nav:sidebar': 'nav:sidebar', 'nav:overlay': 'nav:overlay', 'nav:scroll': 'nav:scroll',
  'open:loader': 'state:loader', 'open:progress': 'state:loader', 'ai:gen': 'state:ai', 'ai:flow': 'state:ai', 'ai:recover': 'state:ai',
  'car:basic': 'car:basic', 'car:layout': 'car:basic', 'car:effect': 'car:effect', 'car:gallery': 'car:more', 'car:other': 'car:more',
  'trans:wipe': 'trans:wipe', 'trans:mask': 'trans:wipe', 'trans:slide': 'trans:move', 'trans:flip': 'trans:move', 'trans:zoom': 'trans:impact', 'trans:impact': 'trans:impact', 'trans:light': 'trans:impact', 'trans:split': 'trans:split',
  'bg:pattern': 'bg:pattern', 'bg:grid': 'bg:pattern', 'bg:geo': 'bg:geo', 'bg:minimal': 'bg:geo', 'bg:fluid': 'bg:fluid', 'bg:tech': 'bg:tech', 'bg:energy': 'bg:tech',
  'mg:basic': 'mg:basic', 'mg:principle': 'mg:basic', 'mg:morph': 'mg:shape', 'mg:draw': 'mg:shape', 'mg:burst': 'mg:burst', 'mg:seq': 'mg:burst', 'mg:fx': 'mg:fx',
  'data:counter': 'data:counter', 'data:tick': 'data:counter', 'data:chart': 'data:chart', 'data:commerce': 'data:fun', 'data:game': 'data:fun',
};
/* 用途：固定 16 個詞，依「放在網頁哪裡」 */
const USE_LIST = ['標題', '按鈕', '圖示', '表單', '選單導覽', '卡片', '通知回饋', '提示', '載入', 'AI', '數據圖表', '電商', '輪播', '轉場', '背景裝飾', '開場', '影片簡報'];
const USE_SIMPLE = { 標題: '標題', 強調: '標題', 開場: '開場', 品牌: '開場', Hero: '背景裝飾', 裝飾: '背景裝飾', 背景: '背景裝飾', 特效: '背景裝飾', 自然: '背景裝飾', 影片: '影片簡報', 簡報: '影片簡報', 字幕: '影片簡報', 直播: '影片簡報', 社群: '影片簡報', 數據: '數據圖表', 儀表板: '數據圖表', 圖表: '數據圖表', 時間: '數據圖表', 倒數: '數據圖表', 電商: '電商', 會員: '電商', 遊戲: '電商', 表單: '表單', 搜尋: '表單', 篩選: '表單', 開關: '表單', 按鈕: '按鈕', CTA: '按鈕', 導覽: '選單導覽', 選單: '選單導覽', 頁籤: '選單導覽', 捲動: '選單導覽', 彈窗: '選單導覽', FAQ: '選單導覽', 卡片: '卡片', 清單: '卡片', 作品集: '卡片', 圖片: '卡片', 產品: '卡片', 內容: '卡片', 通知: '通知回饋', 回饋: '通知回饋', 徽章: '通知回饋', 錯誤處理: '通知回饋', 慶祝: '通知回饋', 公告: '通知回饋', 載入: '載入', 進度: '載入', 輪播: '輪播', 轉場: '轉場', AI: 'AI', 對話: 'AI', 客服: 'AI', 圖示: '圖示', 提示: '提示', 主題切換: '表單', 行動版: '選單導覽' };
const USE_BY_NEWGROUP = { 'typo:*': '標題', 'cap:*': '影片簡報', 'ui:button': '按鈕', 'ui:icon': '圖示', 'ui:form': '表單', 'ui:card': '卡片', 'ui:feedback': '通知回饋', 'nav:*': '選單導覽', 'nav:overlay': '提示', 'state:loader': '載入', 'state:ai': 'AI', 'car:*': '輪播', 'trans:*': '轉場', 'bg:*': '背景裝飾', 'mg:*': '背景裝飾', 'data:*': '數據圖表', 'data:fun': '電商' };
/* id → [cat, group] */
const MAP = {};
const put = (cat, group, ids) => ids.split(/\s+/).filter(Boolean).forEach(id => { MAP[id] = [cat, group]; });
const R_ = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => p + String(a + i).padStart(2, '0')).join(' ');
/* 文字 */
put('typo', 'enter', 'T01 T02 T03 T05 M25 M30 O03 O11 O13 O14 O32 O51 O53 O63 O84');
put('typo', 'emph', 'T04 T06 T07 O05 O18 O33 O47 O56');
put('typo', 'flow', R_('T', 9, 16) + ' M46');
put('typo', 'swap', 'T08 T25 T26 T27 T28 T30 T32 M31 M41');
put('typo', 'depth', R_('T', 17, 24) + ' O76 O77 O78');
put('typo', 'style', 'T31 T33 T34 T35 T36 T37 T38 T39 T40 M29 M36 M42 O04 O36 O46 O61 O64');
/* 文字演出 40 選（W） */
put('typo', 'enter', 'W21 W24 W29 W36');
put('typo', 'emph', 'W01 W03 W06 W08 W12 W20 W34');
put('typo', 'flow', 'W09 W11 W18 W19 W22 W26 W30 W31 W40');
put('typo', 'swap', 'W25 W28 W32');
put('typo', 'depth', 'W07 W16');
put('typo', 'style', 'W15 W17 W35 W38');
put('typo', 'exit', 'W02 W04 W05 W14 W27 W39');
/* 字卡字幕：テロップデザイン 40 選（C） */
put('cap', 'variety', R_('C', 1, 8));
put('cap', 'label', 'C09 C10 C11 C13 C14 C15 C16');
put('cap', 'subtitle', R_('C', 17, 24));
put('cap', 'neon', R_('C', 25, 32));
put('cap', 'elegant', R_('C', 33, 40));
/* 輪播（K；I10、I95 從互動元件移來） */
put('car', 'basic', R_('K', 1, 10) + ' I10');
put('car', 'layout', R_('K', 11, 18) + ' I95');
put('car', 'effect', R_('K', 19, 29));
put('car', 'gallery', R_('K', 30, 35));
put('car', 'other', R_('K', 36, 44));
/* 圖形與動態圖形 */
put('mg', 'basic', 'S01 S02 S03 S04 S05 S06 S07 S08 M04 M07 I48');
put('mg', 'morph', 'S09 S12 S13 S15 S16');
put('mg', 'burst', 'S17 S18 S19 S20 S22 M06');
put('mg', 'seq', 'S25 S27 S28 S31 S32');
put('mg', 'draw', 'S33 S34 S35 S37 S38');
put('mg', 'fx', 'M13 M15 M17 M18 M19 M22 M23 M24 M38');
put('mg', 'principle', 'M43 M44 M45');
/* 背景 */
put('bg', 'pattern', R_('B', 1, 8) + ' B63 B74 B79');
put('bg', 'grid', R_('B', 9, 24) + ' B41 B44 B58 B60 B66 B70 B80 S26 S30 S36');
put('bg', 'geo', R_('B', 25, 32) + ' B43 B46 B68 S10');
put('bg', 'minimal', R_('B', 33, 40));
put('bg', 'fluid', 'B45 B47 B57 B59 B62 B65 B69 B71 B77 I47 S29');
put('bg', 'tech', 'B48 B49 B50 B51 B52 B53 B54 B55 B56 B61 B64 B76');
put('bg', 'energy', 'B42 B67 B72 B73 B75 B78');
/* 開場轉場 */
put('trans', 'wipe', R_('X', 1, 8) + ' X17 X18 X19 I44');
put('trans', 'mask', R_('X', 9, 16) + ' X20 X72');
put('trans', 'impact', 'X21 X41 X42 X43 X44 X45 X46');
put('trans', 'slide', 'X49 X50 X51 X52 X53 X54 X56');
put('trans', 'flip', 'X47 X48 X55 X38 X73 X32');
put('trans', 'zoom', R_('X', 57, 64));
put('trans', 'light', R_('X', 65, 71) + ' X79');
put('trans', 'split', 'X22 X23 X24 X25 X26 X27 X28 X29 X30 X31 X33 X34 X35 X36 X37 X39 X40 X74 X75 X76 X77 X78 X80');
/* 開場（O 系列）依主體拆到文字／圖形／背景；用途一律帶「開場」、觸發為載入一次 */
put('typo', 'enter', 'O16 O17 O21 O23 O35 O48 O52 O71 O80 O87 O88');
put('typo', 'emph', 'O02');
put('typo', 'depth', 'O06 O25 O26 O27 O28 O74');
put('typo', 'style', 'O38 O39 O40');
put('typo', 'title', 'O01 O08 O09 O12 O15 O42 O43 O45 O55 O62 O89 O90 O91 O95 O96');
put('mg', 'fx', 'O07 O34 O93');
put('mg', 'morph', 'O41 O44');
put('mg', 'burst', 'O20 O65');
put('mg', 'seq', 'O19 O22 O72');
put('mg', 'draw', 'O10 O66 O70 O92');
put('bg', 'geo', 'O29 O31');
put('bg', 'tech', 'O37');
put('bg', 'minimal', 'O94');
/* 互動元件 */
put('ui', 'button', 'I37 I50 I54 I57 I58 I59 I60 I63 I64');
put('ui', 'toggle', 'I05 I11 I12 I13 I51 I55 I61 I62');
put('ui', 'form', 'I14 I15 I73 I74 I77 I78 I79 I80');
put('ui', 'card', 'I04 I66 I67 I68 I69 I71');
put('ui', 'hover', 'I33 I34 I35 I36 I38 I39 I53');
put('ui', 'feedback', 'I08 I20 I23 I24 I72 I84 I85 I88');
/* 導覽與浮層 */
put('nav', 'menu', 'I17 I18 I19 I89 I90');
put('nav', 'tabs', 'I09 I16 I56');
put('nav', 'overlay', 'I01 I02 I03 I06 I07 I40');
put('nav', 'scroll', R_('I', 25, 31) + ' I43 I45 I97');
/* 載入 */
put('open', 'loader', 'I21 I22 I41 I42 I83 S39');
put('open', 'progress', 'I81 I82');
/* 數字與圖表 */
put('data', 'counter', 'N01 N02 N04 N05 N09 N12 N32');
put('data', 'tick', 'N07 N11 N14 N15 N16 N39 N40');
put('data', 'chart', R_('N', 17, 24) + ' N10 I96');
put('data', 'commerce', 'N25 N26 N28 N30 N31');
put('data', 'game', 'N03 N29 N33 N34 N35 N36 N37');
/* 第十二批（A／F／E，2026-11-02） */
put('ai', 'gen', 'A01 A02 A03');
put('ai', 'flow', 'A04 A05');
put('ai', 'recover', 'A06 A07 A08');
put('ui', 'form', 'F01 F05');
put('ui', 'button', 'F02 F03');
put('ui', 'toggle', 'F07');
put('ui', 'feedback', 'F04 F08');
put('nav', 'overlay', 'F06');
put('typo', 'emph', 'E01 E03');
put('typo', 'enter', 'E02 E05');
put('open', 'loader', 'E04');
put('typo', 'style', 'E06 E16 E17 E18 E19 E20');
put('typo', 'texture', 'E07 E08 E09 E10 E11 E12 E13 E14 E15');
/* 第十三批：側欄轉場（D，2026-11-13） */
put('nav', 'sidebar', R_('D', 1, 13));
/* 第十四批：Codrops 五組（H／P／L／R／Y，2026-11-13） */
put('nav', 'scroll', R_('H', 1, 8));
put('nav', 'sidebar', R_('P', 1, 9));
put('nav', 'line', R_('L', 1, 16));
put('nav', 'menuhover', R_('R', 1, 8));
put('ui', 'stack', R_('Y', 1, 10));
/* 第十五批：Codrops 七組（J／U／Q／Z／G／Y11–13，2026-11-13） */
put('ui', 'card', R_('J', 1, 8) + ' ' + R_('Y', 11, 13));
put('ui', 'button', R_('U', 1, 18));
put('ui', 'icon', 'U19 ' + R_('Q', 1, 8));
put('nav', 'overlay', R_('Z', 1, 8));
put('nav', 'line', R_('G', 1, 12));
/* 第十六批：SpinKit／CSShake／Hover.css／iHover（2026-11-14） */
put('open', 'loader', R_('S', 41, 50));
put('ui', 'feedback', R_('F', 9, 12));
put('ui', 'button', R_('U', 20, 30));
put('ui', 'card', R_('Y', 14, 19));
/* 已合併（功能重疊）：被隱藏的條目 → 保留的條目 */
const DUPS = { M33: 'T05', M39: 'T14', I46: 'T14', M37: 'T24', O57: 'T27', M26: 'O13', M25: 'O11', O58: 'O11', O50: 'O03', O49: 'O33', O81: 'O17', O86: 'O41', O69: 'O45', O60: 'T06', O84: 'O20', O83: 'O21', O75: 'O25', O73: 'O06', O30: 'T17', O85: 'S31', O67: 'S09', O68: 'B43', O82: 'M04', M05: 'B59', M16: 'O38', M12: 'O01', M28: 'S33', M34: 'T04', M10: 'N09', T29: 'N02', N27: 'T25', I87: 'I23', N13: 'M41', I91: 'I01', I70: 'I04', I76: 'I05', I92: 'I08', I93: 'X49', I49: 'I37', I52: 'I36', I65: 'I33', I86: 'I21', N08: 'I15', I75: 'I12', I94: 'I31', S21: 'B23', S14: 'B43', S23: 'B05', S24: 'B28', M35: 'B29', M08: 'X10', M20: 'O36', M21: 'T34', M40: 'X74', M27: 'T33', M03: 'S07', M01: 'S03', M02: 'S05', M09: 'O34', M11: 'B09', M14: 'O40', M32: 'O90', O59: 'T26', O54: 'T31', I32: 'T38', S11: 'S09', O24: 'S20', S40: 'I84', O79: 'X54', N06: 'O33', N38: 'O61', W10: 'M45', W13: 'M41', W23: 'M42', W33: 'T20', W37: 'O63', C12: 'T38', I59: 'F03' };
Object.keys(DUPS).forEach(id => { delete MAP[id]; });
/* 影片 */
Object.assign(MAP, {});

/* 固定詞彙：觸發（群組預設；互動類依條目）、技術（由渲染器判斷）、用途 */
const TRIGGER_BY = { car: '切換時', cap: '載入一次', bg: '自動循環', mg: '自動循環', typo: '載入一次', open: '載入一次', trans: '切換時', data: '捲入播放', nav: '點擊', ui: '點擊', ai: '狀態改變', state: '等待載入', other: '自動循環', camera: '' };
const TRIGGER_GROUP = { 'typo:flow': '自動循環', 'typo:style': '載入一次', 'nav:scroll': '捲動', 'ui:hover': '滑入', 'open:loader': '等待載入', 'open:progress': '等待載入', 'ui:feedback': '狀態改變', 'data:chart': '捲入播放', 'nav:overlay': '點擊', 'typo:title': '載入一次', 'typo:texture': '自動循環', 'nav:menuhover': '滑入', 'ui:stack': '滑入', 'ui:icon': '滑入' };
const TRIGGER_ID = { I34: '滑入', I36: '滑入', I50: '滑入', I52: '滑入', I57: '滑入', I60: '滑入', I66: '滑入', I19: '滑入', I06: '滑入', I57: '滑入', I63: '自動循環', I81: '等待載入', I82: '等待載入', I21: '等待載入', I86: '等待載入', I24: '狀態改變', I43: '捲動', I45: '點擊', I47: '自動循環', I48: '自動循環', I46: '自動循環', F02: '點擊', F03: '點擊', F05: '鍵盤聚焦', F06: '滑入', F07: '點擊', E04: '等待載入', ...Object.fromEntries([...Array(8)].map((_, i) => ['J0' + (i + 1), '滑入'])), ...Object.fromEntries([...Array(18)].map((_, i) => ['U' + String(i + 1).padStart(2, '0'), '滑入'])), Y11: '滑入', Y12: '滑入', Y13: '滑入', ...Object.fromEntries([...Array(8)].map((_, i) => ['Z0' + (i + 1), '滑入'])), ...Object.fromEntries([...Array(12)].map((_, i) => ['G' + String(i + 1).padStart(2, '0'), '切換時'])) };
(R_('U', 20, 30) + ' ' + R_('Y', 14, 19)).split(' ').forEach(id => TRIGGER_ID[id] = '滑入');
/* 舊標籤 → 用途詞彙（沒對到的丟掉） */
const USE_MAP = { 標題: '標題', 數字: '數據', 背景: '背景', MV: '影片', 科技: '科技', 復古: '復古', 表單: '表單', 遊戲: '遊戲', 導覽: '導覽', 強調: '強調', 科幻: '科技', Logo: '品牌', 卡片: '卡片', 按鈕: '按鈕', 節奏: '節奏', 圖案: '裝飾', 洗鍊: '高級', 導入: '開場', 可愛: '可愛', 節拍: '節奏', 開場: '開場', 解說: '解說', 幻想: '裝飾', UI: '介面', 首頁: 'Hero', 氣勢: '衝擊', 慶祝: '慶祝', 品牌: '品牌', 萬用: '萬用', 回饋: '回饋', 圖表: '圖表', 漫畫: '可愛', 載入: '載入', 裝飾: '裝飾', 柔和: '高級', 速度: '衝擊', 篩選: '篩選', 列表: '清單', 歌詞: '影片', 公告: '公告', 簡約: '高級', 藝術: '藝術', 音樂: '節奏', AI: '科技', 故障: '故障', 數位: '科技', 行動版: '行動版', CTA: 'CTA', 滑入: '滑入', 進度: '進度', 百分比: '數據', KPI: '儀表板', 電商: '電商', 購物車: '電商', 價格: '電商', 金額: '電商', 評價: '電商', 庫存: '電商', 點數: '會員', 會員: '會員', 計數器: '數據', 倒數: '倒數', 計時: '倒數', 慶祝: '慶祝', 通知: '通知', 選單: '選單', 頁籤: '頁籤', 開關: '開關', 輸入: '表單', 搜尋: '搜尋', FAQ: 'FAQ', 直播: '直播', 主題: '主題切換', 電影: '影片', 簡報: '簡報', 社群: '社群', 儀表: '儀表板', 時鐘: '時間', 時間: '時間', 標籤: '標籤', 徽章: '徽章', 清單: '清單', 內容: '內容', 詳情: '內容', 圖片: '圖片', 照片: '圖片', 產品: '產品', 人物: '人物', 設計: '設計', 實驗: '實驗', 戲劇: '戲劇', 情緒: '情緒', 水: '自然', 自然: '自然' };
const USE_BY_GROUP = { 'typo:enter': ['標題'], 'typo:emph': ['標題', '強調'], 'typo:flow': ['裝飾', 'Hero'], 'typo:swap': ['標題'], 'typo:depth': ['Hero'], 'typo:style': ['標題'], 'open:loader': ['載入'], 'open:progress': ['載入', '進度'], 'typo:title': ['開場', '標題'], 'car:basic': ['輪播', '首頁'], 'car:layout': ['輪播', '卡片'], 'car:effect': ['輪播', '3D'], 'car:gallery': ['輪播', '圖片'], 'car:other': ['輪播'], 'typo:exit': ['轉場', '標題'], 'cap:variety': ['影片', '強調'], 'cap:label': ['影片', '標籤'], 'cap:subtitle': ['影片', '字幕'], 'cap:neon': ['影片', '標題'], 'cap:elegant': ['影片', '高級'], 'ui:button': ['按鈕', 'CTA'], 'ui:toggle': ['表單'], 'ui:form': ['表單'], 'ui:card': ['卡片'], 'ui:hover': ['滑入'], 'ui:feedback': ['回饋'], 'nav:menu': ['導覽'], 'nav:tabs': ['導覽'], 'nav:overlay': ['彈窗'], 'nav:scroll': ['捲動'], 'nav:sidebar': ['選單', '導覽'], 'nav:line': ['導覽', '選單'], 'nav:menuhover': ['導覽', '選單'], 'ui:stack': ['卡片', '作品集'], 'bg:pattern': ['背景'], 'bg:grid': ['背景'], 'bg:geo': ['背景'], 'bg:minimal': ['背景', '高級'], 'bg:fluid': ['背景'], 'bg:tech': ['背景', '科技'], 'bg:energy': ['背景', '衝擊'], 'mg:basic': ['圖示'], 'mg:morph': ['圖示'], 'mg:burst': ['慶祝'], 'mg:seq': ['裝飾'], 'mg:draw': ['圖示'], 'mg:fx': ['特效'], 'mg:principle': ['技法'], 'data:counter': ['數據'], 'data:tick': ['數據'], 'data:chart': ['儀表板'], 'data:commerce': ['電商'], 'data:game': ['遊戲'], 'trans:wipe': ['轉場'], 'trans:mask': ['轉場'], 'trans:impact': ['轉場', '影片'], 'trans:slide': ['轉場'], 'trans:flip': ['轉場'], 'trans:zoom': ['轉場', '影片'], 'trans:light': ['轉場', '影片'], 'trans:split': ['轉場'], 'trans:gimmick': ['轉場'], 'typo:enter': ['標題', '開場'], 'typo:texture': ['標題', '裝飾'], 'ai:gen': ['AI', '對話'], 'ai:flow': ['AI', '客服'], 'ai:recover': ['AI', '錯誤處理'] };
const USE_OPEN = ['開場', '標題'];

// 物件佔比：小元件（按鈕、開關、圓點、輸入框）在卡片中以中心放大，讓主物件約佔畫面 40–60%（量測後產生，2026-11-13）
const ZOOM = {"G01": 1.65, "G02": 1.41, "G03": 1.65, "G04": 1.65, "G05": 1.52, "G06": 1.65, "G07": 1.65, "G08": 1.65, "G09": 1.8, "G10": 1.65, "G12": 1.65, "I15": 1.46, "I36": 1.8, "I50": 1.4, "I51": 1.8, "I54": 1.42, "I55": 1.8, "I58": 1.22, "I60": 1.61, "I61": 1.8, "I62": 1.27, "I67": 1.15, "I68": 1.21, "I73": 1.23, "I74": 1.23, "I79": 1.23, "I81": 1.25, "I82": 1.21, "I84": 1.25, "U10": 1.35, "U11": 1.35, "U13": 1.8};
const BG_RULE = { ui: 'l', nav: 'l', state: 'l', car: 'l' };
// 例外：效果本身就是紙張材質（凸版、孔版、刺繡、網點、墨水暈開），保留原本的米白紙底
const BG_KEEP = new Set(['W36', 'E07', 'E09', 'E10', 'E14']);
function applyTaxonomy() {
  ENTRIES.forEach(e => {
    e.srcCat = e.srcCat || e.cat; e.srcGroup = e.srcGroup || e.group; e.srcTags = e.srcTags || e.tags.slice();
    if (e.cat === 'camera') return;
    if (DUPS[e.id]) { e.dup = DUPS[e.id]; const k = ENTRIES.find(x => x.id === e.dup); if (k) (k.merged = k.merged || []).push(e.id); }
    let m = MAP[e.id] || (e.dup && MAP[e.dup]) || ['other', 'misc'];
    const oldKey = m[0] + ':' + m[1];
    e.trigger = TRIGGER_ID[e.id] || TRIGGER_GROUP[oldKey] || TRIGGER_BY[m[0]] || '自動循環';
    if (/^O\d/.test(e.id)) e.trigger = '載入一次';
    const nk = (REMAP[oldKey] || oldKey).split(':'); e.cat = nk[0]; e.group = nk[1];
    const key = e.cat + ':' + e.group, uses = [];
    const add = u => { if (u && !uses.includes(u)) uses.push(u); };
    add(USE_BY_NEWGROUP[key] || USE_BY_NEWGROUP[e.cat + ':*']);
    if (/^O\d/.test(e.id)) add('開場');
    (USE_BY_GROUP[oldKey] || []).forEach(u => add(USE_SIMPLE[u]));
    e.srcTags.forEach(t => add(USE_SIMPLE[USE_MAP[t] || t]));
    e.use = uses.slice(0, 3);
    // 底色規則：介面類（按鈕、選單、表單、卡片、狀態、輪播）預設米白底；其他預設深色底；主色只當強調色，不整片鋪底
    const bgp = (e.params || []).find(x => x.key === 'bg');
    if (bgp) { e.srcBg = e.srcBg || bgp.def; const nb = BG_KEEP.has(e.id) ? e.srcBg : (BG_RULE[e.cat] || 'd'); e.params = e.params.map(x => x === bgp ? { ...bgp, def: nb } : x); e.bg = nb; }
    if (ZOOM[e.id]) e.zoom = ZOOM[e.id];
  });
  for (const k in CATS) delete CATS[k]; for (const k in CATS2) CATS[k] = CATS2[k][0];
  for (const k in GROUPS) delete GROUPS[k]; for (const k in GROUPS2) GROUPS[k] = GROUPS2[k].map(([k2, zh, en, d]) => [k2, zh, d, en]);
}
applyTaxonomy();
