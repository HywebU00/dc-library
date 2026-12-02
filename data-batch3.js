/* 第三批：画面切り替え vol.1 的 25–40（PANEL / MOSAIC）＋ モーショングラフィックス 40 選（M01–M40） */
CATS.motion = '動態圖形';
GROUPS.trans.push(
  ['panel', 'PANEL', '用面板替換畫面', C.purple],
  ['mosaic', 'MOSAIC', '分割與馬賽克', '#ff7a45'],
);
GROUPS.motion = [
  ['pop', 'POP / CUTE', '可愛、社群感', C.hotpink],
  ['cool', 'COOL / TECH', '科技、HUD、資料', C.mint],
  ['glitch', 'GLITCH / DIGITAL', '故障、數位、復古', C.lime],
  ['elegant', 'ELEGANT / STYLISH', '高級、標題、品牌', '#d4b06a'],
  ['experimental', 'IMPACT / EXPERIMENTAL', '衝擊、實驗', '#ff7a45'],
];
const MG = (id, group, zh, en, ja, desc, tags, bg, c1, motion, render, extra = {}) => ({ id, cat: 'motion', group, zh, en, ja, desc, tags, bg,
  params: [...(extra.text ? [P.text(extra.text)] : []), P.dur(extra.dur || 2), ...(extra.params || []), P.c1(c1), P.bg(bg)], motion, render });

ENTRIES.push(
  /* ===== 轉場 vol.1 25–40 ===== */
  TR('X25', 'panel', '上下分割', 'Horizontal Split', 'ホリゾンタルスプリット', '上下兩條帶子從反方向進來', ['基本'], C.purple, '畫面 B 切成上下兩半，上半從左滑入、下半從右滑入（translateX），同時到位合成完整畫面；ease-in-out，{dur} 秒。', 'tx_hSplit'),
  TR('X26', 'panel', '左右分割', 'Vertical Split', 'バーティカルスプリット', '左右像拉霸一樣輪替', ['遊戲', '酷'], C.purple, '畫面 B 切成左右兩半，左半從上往下滑入、右半從下往上滑入（像拉霸滾輪），各帶一點減速；ease-out，{dur} 秒。', 'tx_vSplit'),
  TR('X27', 'panel', '三斜分割', 'Triple Split', 'トリプルスプリット', '斜向三分割骨牌式切換', ['時髦'], C.purple, '畫面切成三條斜向（skew -15°）的面板，由左到右各延遲 0.1 秒繞 Y 軸翻面（正面 A、背面 B），像骨牌；ease-in-out，{dur} 秒。', 'tx_tripleSplit'),
  TR('X28', 'panel', '四格面板', 'Four Panel', 'フォーパネル', '2×2 依序換掉', ['簡約', '彈出'], C.purple, '畫面分成 2×2 四格，依左上、右上、左下、右下的順序各延遲 0.12 秒從該格的外側角落以 scale 彈入 B；cubic-bezier 帶 overshoot，{dur} 秒。', 'tx_fourPanel'),
  TR('X29', 'panel', '滑動面板', 'Sliding Panels', 'スライディングパネル', '直長面板一片片滑入', ['洗鍊', 'MV'], C.purple, '畫面 B 切成 5 條直向面板，由左到右各延遲 0.08 秒從上方滑入（translateY -100%→0），ease-out；{dur} 秒。', 'tx_slidingPanels'),
  TR('X30', 'panel', '斜向面板', 'Diagonal Panels', 'ダイアゴナルパネル', '斜帶面板接連滑入', ['速度感'], C.purple, '畫面 B 切成 6 條斜向（skew -20°）帶狀面板，由左到右各延遲 0.06 秒從左側滑入（translateX），ease-out；{dur} 秒。', 'tx_diagPanels'),
  TR('X31', 'panel', '四角開啟', 'Quad Open', 'クアッドオープン', '十字裂開往四角打開', ['開幕', '開場'], C.purple, '畫面 A 以十字分成四塊，四塊分別朝各自的角落滑出畫面（translate 對角方向），露出底下的 B；ease-in，{dur} 秒。', 'tx_quadOpen'),
  TR('X32', 'panel', '棋盤面板', 'Checker Panels', 'チェッカーパネル', '棋盤格劈啪翻面', ['復古', '數位'], C.purple, '畫面分成 6×3 的格子，依棋盤順序（先奇數格、再偶數格，各自內部由左到右延遲）繞 Y 軸翻面（正面 A、背面 B）；ease-in-out，{dur} 秒。', 'tx_checkerPanels'),
  TR('X33', 'mosaic', '斜線分割', 'Diagonal Split', 'ダイアゴナルスプリット', '斜分界線邊掃邊轉角度', ['銳利', 'MV'], '#ff7a45', '畫面 B 以一條斜線為邊界從右上掃向左下覆蓋 A，分界線的角度在掃過過程中從 60° 慢慢轉到 30°；ease-in-out，{dur} 秒。', 'tx_diagSplit'),
  TR('X34', 'mosaic', '馬賽克閃現', 'Mosaic Flash', 'モザイクフラッシュ', '色塊隨拍子切換', ['節拍', '藝術'], '#ff7a45', '畫面分成 4×2 的大色塊，每一拍（{dur}/8 秒）隨機一到兩塊瞬間（steps）換成 B，少數塊先閃一下白色再換，直到全部換完。', 'tx_mosaicFlash'),
  TR('X35', 'mosaic', '框架堆疊', 'Frame Stack', 'フレームスタック', '四面疊進來，中央留一扇窗', ['標題', '窗'], '#ff7a45', '畫面 B 的上、下、左、右四條邊框狀面板依序（各延遲 0.1 秒）從各自的外側滑入並停在邊緣，中央留下一扇顯示 A 的窗，最後中央也換成 B；ease-out，{dur} 秒。', 'tx_frameStack'),
  TR('X36', 'mosaic', '長條面板', 'Bar Panels', 'バーパネル', '直向色帶像等化器伸長', ['音樂', '節拍'], '#ff7a45', '畫面 B 切成 8 根直條，各根從底部以不同延遲（隨機 0～0.3 秒）與不同 easing 伸長到滿（scaleY 0→1，transform-origin 底部），像等化器跳動；{dur} 秒。', 'tx_barPanels'),
  TR('X37', 'mosaic', '橫帶分割', 'Band Split', 'バンドスプリット', '橫帶以不同速度流進來', ['速度', '彈出'], '#ff7a45', '畫面 B 切成 5 條橫帶，全部從左滑入但速度各不同（時長 {dur}×0.6～1.0 秒），快的先到、慢的後到，最後對齊；ease-out。', 'tx_bandSplit'),
  TR('X38', 'mosaic', '格子翻面', 'Grid Flip', 'グリッドフリップ', '3×3 面板立體翻面', ['科技', '立體'], '#ff7a45', '畫面分成 3×3 面板，由左上往右下（延遲 = 欄+列 × 0.08 秒）繞 Y 軸 3D 翻面（perspective；正面 A、背面 B）；ease-in-out，{dur} 秒。', 'tx_gridFlip'),
  TR('X39', 'mosaic', '面板放大', 'Panel Zoom Out', 'パネルズームアウト', '巢狀面板由內向外展開', ['縮放感', '導入'], '#ff7a45', '畫面 B 從中央一個小矩形開始放大到滿版（scale），後面跟著 3 圈同心的矩形外框一起放大並淡出，像巢狀面板展開；ease-out，{dur} 秒。', 'tx_panelZoomOut'),
  TR('X40', 'mosaic', '直條洗牌', 'Strip Shuffle', 'ストリップシャッフル', '直向色帶交錯換掉', ['節奏', 'MV'], '#ff7a45', '畫面 B 切成 6 條直向帶，奇數帶從上方滑入、偶數帶從下方滑入，各帶再加隨機 0～0.15 秒延遲，像洗牌交錯；ease-out，{dur} 秒。', 'tx_stripShuffle'),

  /* ===== 動態圖形 40 選 ===== */
  MG('M01', 'pop', '彈跳登場', 'Bounce In', 'バウンスイン', '一邊彈一邊登場', ['社群', '彈出'], 'd', C.hotpink, '一個寫著「{text}」的主色圓形徽章從畫面上方掉進來，落地彈跳兩次（第二次較小）後停住，底下有一道隨高度縮放的影子；停留後縮小消失，再掉一次；週期 {dur} 秒。', 'bounceIn', { text: 'POP', dur: 2.4 }),
  MG('M02', 'pop', '壓扁拉長', 'Squash & Stretch', 'スクワッシュ', '伸縮之間帶出氣勢', ['角色', 'Reel'], 'a', C.hotpink, '一顆白色橢圓球從上方落到主色底的畫面底部，落地瞬間壓扁（scaleX 1.4 / scaleY 0.6），彈起時拉長（scaleX 0.8 / scaleY 1.3），transform-origin 在底部；週期 {dur} 秒。', 'squashStretch', { dur: 1.2 }),
  MG('M03', 'pop', '果凍', 'Jelly Wiggle', 'ジェリー', 'QQ 地晃動', ['可愛'], 'l', C.hotpink, '一個有兩顆眼睛的主色圓角方塊像果凍一樣晃動：rotate 與 skewX 交替正負、振幅逐漸衰減後停住，停一會再晃；週期 {dur} 秒。', 'wobble', { dur: 2 }),
  MG('M04', 'pop', '貼紙', 'Sticker Pop', 'ステッカー', '貼紙啪地貼上去', ['縮圖', '字幕'], 'd', C.hotpink, '一張白色、帶粗邊與陰影、略微旋轉的貼紙（寫著「{text}」）從 scale(2) 透明快速壓到 scale(1)（像啪地貼上），貼上時輕微抖一下，右上角有一個摺角；停留後淡出再貼一次；週期 {dur} 秒。', 'stickerPop', { text: 'WOW!', dur: 2.4 }),
  MG('M05', 'pop', '泡泡', 'Bubble Float', 'バブル', '泡泡輕飄飄浮起', ['療癒', '夢幻'], 'd', C.hotpink, '大小不一的半透明圓泡泡（細邊、淡填色）從下方緩慢上升並左右輕擺，到隨機高度啵地放大消失，再從下方重生；單顆上升約 {dur} 秒。', 'bubbleDots', { dur: 5 }),
  MG('M06', 'pop', '閃亮', 'Sparkle Burst', 'スパークル', '閃光啪啪彈開', ['強調', '偶像'], 'a', C.hotpink, '四角星形的閃光（白色與深色）在隨機位置以彈性 easing 彈出（scale 0→1.2→1）並旋轉 45°，閃一下後縮小消失；平均每 {dur}/5 秒出現一個，最多同時 6 個。', 'sparkleBurst', { dur: 2 }),
  MG('M07', 'pop', '心跳', 'Heart Pulse', 'ハートパルス', '咚、咚地脈動', ['戀愛', 'MV'], 'l', C.hotpink, '中央一顆主色愛心做心跳脈動：快速放大 1.2、回到 1、再放大 1.1、回到 1（兩拍一組），每次放大時向外發出一圈淡主色的圓環漣漪；週期 {dur} 秒。', 'heartPulse', { dur: 1.4 }),
  MG('M08', 'pop', '色塊擦除', 'Color Block Wipe', 'ブロックワイプ', '用色面轉場', ['轉換', '彈出'], 'd', C.hotpink, '三個色塊（主色、白、深色）依序各延遲 0.1 秒從左掃到右（translateX -100%→100%），掃完後畫面底色變成下一個顏色；週期 {dur} 秒。', 'colorBlockWipe', { dur: 2.4 }),

  MG('M09', 'cool', 'HUD 介面', 'HUD Overlay', 'HUD', '疊上儀表風 UI', ['科幻', '裝置'], 'd', C.mint, '科幻 HUD：四角有 L 形的角框（主色線），中央一個環形儀表（SVG 弧線）從 0 填到目標值並顯示跳動的數字 {text}，左側三行小字（等寬字型）依序打出，右側一條進度線在伸縮；週期 {dur} 秒。', 'hud', { text: '76', dur: 4 }),
  MG('M10', 'cool', '數字跑上去', 'Count Up', 'カウントアップ', '數字衝上去', ['成績', '資料'], 'a', C.mint, '大型等寬數字從 0 快速跑到目標值（{text}），先快後慢（ease-out），千分位逗號跟著出現，下面一條白色進度條同步填滿；到達後停留再重來，週期 {dur} 秒。', 'countUp', { text: '1278', dur: 2.5 }),
  MG('M11', 'cool', '線框網格', 'Wire Grid', 'ワイヤーグリッド', '3D 格線延伸到深處', ['背景', '未來'], 'd', C.mint, '用 CSS 3D 建立地板與天花板的主色細線方格，透視消失點在中央，方格沿深度方向朝觀者等速移動並無縫循環；週期 {dur} 秒。', 'perspectiveGrid', { dur: 2 }),
  MG('M12', 'cool', '掃描顯示', 'Scan Reveal', 'スキャン', '光線掃過描出內容', ['產品介紹'], 'd', C.mint, '一條垂直的白色發光掃描線從左掃到右（{dur} 秒），線經過之處露出一個寫著「{text}」的主色圓角方塊（用 clip-path 隨掃描線位置揭露）；掃完停留後再從頭。', 'scanReveal', { text: 'AI', dur: 2.5 }),
  MG('M13', 'cool', '鎖定目標', 'Lock-on Target', 'ロックオン', '準星收縮鎖定', ['強調', '遊戲風'], 'd', C.mint, '一個十字準星（圓環＋四條刻線）從大（scale 2，透明）快速收縮到目標大小並旋轉 90° 對齊，鎖定瞬間閃一下並在右下出現「{text}」標籤；停留後淡出重來；週期 {dur} 秒。', 'lockOn', { text: 'LOCK', dur: 2.5 }),
  MG('M14', 'cool', '程式雨', 'Code Rain', 'コードレイン', '字串落下如雨', ['AI', '駭客'], 'd', C.mint, '多欄片假名與數字的字元流由上往下落（像駭客任務的程式雨），每欄速度與起點不同，最前端的字較亮、尾端漸淡；線性，單欄落完約 {dur} 秒。', 'codeRain', { dur: 3 }),
  MG('M15', 'cool', '電路', 'Circuit Line', 'サーキット', '光沿著電路跑', ['科技', 'AI'], 'l', C.mint, '一條由直角轉折組成的電路線（深色細線，轉折處與端點有實心圓點），一段主色光沿著線從左往右跑（stroke-dashoffset），經過的節點短暫發亮；線性，一趟 {dur} 秒。', 'circuitLine', { dur: 3 }),
  MG('M16', 'cool', '全像投影', 'Hologram Flicker', 'ホログラム', '立體影像在閃爍', ['科幻', 'AI'], 'd', C.mint, '一個主色線框立方體（SVG 兩個正方形加四條連線）緩慢繞 Y 軸旋轉並上下漂浮，整體不規則地閃爍（opacity 在 0.6～1 之間 steps 跳動），背景有細掃描線；旋轉一圈 {dur} 秒。', 'hologram', { dur: 6 }),

  MG('M17', 'glitch', 'RGB 分離', 'RGB Split', 'RGBスプリット', '顏色錯開分離', ['衝擊', 'MV'], 'd', C.lime, '白色粗體文字「{text}」疊三層：紅色層與青色層分別向左右錯位（translateX ±0.05em）並間歇抖動，用 mix-blend-mode: screen 疊合，大部分時間對齊、間歇性分離；週期 {dur} 秒。', 'rgbSplit', { text: 'GLITCH', dur: 2 }),
  MG('M18', 'glitch', '方塊雜訊', 'Block Noise', 'ブロックノイズ', '方形雜訊閃過', ['場景轉換'], 'a', C.lime, '主色底上有等寬字型的標題「{text}」，隨機位置不斷短暫出現深色或白色的矩形雜訊塊（steps，每塊存在 2～4 個影格），偶爾整行文字水平錯位一下；週期 {dur} 秒。', 'blockNoise', { text: 'SCENE 02', dur: 1.5 }),
  MG('M19', 'glitch', 'VHS 抖動', 'VHS Tracking', 'VHS揺れ', '老錄影帶的橫向抖動', ['復古', 'Y2K'], 'l', C.lime, '畫面上「▶ {text}」等寬文字，整張畫面間歇性地水平抖動並出現幾條白色橫向雜訊帶由下往上捲（像錄影帶 tracking 失準），文字邊緣帶輕微色偏；週期 {dur} 秒。', 'vhsTracking', { text: 'PLAY', dur: 2 }),
  MG('M20', 'glitch', '像素化', 'Pixelate', 'ピクセレート', '從馬賽克變清晰', ['登場', '切換'], 'a', C.lime, '一個深色圓形與兩條橫線的圖案，從極粗的馬賽克（像素格約畫面 1/8）逐步細化到清晰（用 canvas 低解析繪製再放大、關閉平滑），清晰後停留，再回到馬賽克；週期 {dur} 秒。', 'pixelate', { dur: 3 }),
  MG('M21', 'glitch', '切片錯位', 'Slice Shift', 'スライスずれ', '橫向切片左右錯開', ['強調', '節拍'], 'd', C.lime, '主色粗體文字「{text}」被切成 5 條橫向切片（clip-path），切片在節拍上瞬間左右錯位（translateX ±8%）再回正，用 steps 不帶過渡；週期 {dur} 秒。', 'sliceShift', { text: 'SLICE', dur: 1.6 }),
  MG('M22', 'glitch', 'CRT 掃描線', 'CRT Scanline', 'CRT走査線', '掃描線與映像管感', ['復古', '遊戲'], 'l', C.lime, '一個圓角的深色映像管螢幕，裡面有等寬白字「{text}」，螢幕上鋪滿細掃描線，一條較亮的橫帶由上往下慢慢捲動，文字偶爾閃爍一下，四角有輕微暗角；週期 {dur} 秒。', 'crtScanline', { text: 'GAME START', dur: 3 }),
  MG('M23', 'glitch', '資料損毀', 'Datamosh', 'データモッシュ', '影像溶解崩壞', ['實驗', 'MV'], 'l', C.lime, '幾個幾何圖形（主色圓、深色方塊）在畫面移動，移動時不清除前一影格而留下拖影，拖影再被隨機的橫向錯位與放大疊加，像影像壓縮損毀（datamosh）；週期 {dur} 秒。', 'datamosh', { dur: 4 }),
  MG('M24', 'glitch', 'ASCII 圖', 'ASCII Art', 'ASCII', '用字元重組影像', ['網路文化'], 'd', C.lime, '用等寬字元（@ # * + : . 空白）排成的網格重現一個圖形（一個笑臉），依亮度選字元；圖形緩慢旋轉／縮放時字元跟著重新計算，像即時 ASCII 轉換；週期 {dur} 秒。', 'asciiArt', { dur: 6 }),

  MG('M25', 'elegant', '遮罩顯露', 'Mask Reveal', 'マスクリビール', '文字從框裡升出', ['標題'], 'd', '#d4b06a', '兩行標題（{text}，第一行白色、第二行主色襯線或粗體），每行各在一個 overflow hidden 的容器內從下方滑上來（translateY 100%→0，ease-out，第二行延遲 0.15 秒），行與行之間有一條細線同時從左畫到右；停留後再重來，週期 {dur} 秒。', 'maskReveal', { text: 'REVEAL/THE TITLE', dur: 3 }),
  MG('M26', 'elegant', '字距展開', 'Wide Tracking', 'ワイドトラック', '字距慢慢拉開', ['高級', '品牌'], 'a', '#d4b06a', '深色粗體大寫「{text}」的 letter-spacing 從 0 緩慢增加到 0.4em（ease-out），同時由透明淡入，上下各有一條細線同時從中央向兩側延伸；停留後淡出重來，週期 {dur} 秒。', 'wideTracking', { text: 'ELEGANCE', dur: 3.5 }),
  MG('M27', 'elegant', '輪廓到填色', 'Outline to Fill', 'アウトライン', '從輪廓變成實心', ['洗鍊標題'], 'l', '#d4b06a', '大字「{text}」先以細輪廓（text-stroke，無填色）出現，接著填色從下往上填滿（clip-path 或 background-clip），填滿時整體輕微放大 1.03；停留後退回輪廓，週期 {dur} 秒。', 'outlineToFill', { text: 'Aa', dur: 3 }),
  MG('M28', 'elegant', '線條描繪', 'Line Draw', 'ラインドロー', '線條畫出形狀', ['Logo', '圖解'], 'd', '#d4b06a', '一個圓角方框（白色細線）以 stroke-dashoffset 從左上角開始被畫出來，畫完後一條主色斜線從左下畫到右上，右側一個小點最後出現；停留後擦除重畫，週期 {dur} 秒。', 'lineDraw', { dur: 3 }),
  MG('M29', 'elegant', '金色光澤', 'Gold Shimmer', 'ゴールドシマー', '金屬光澤掃過', ['奢華'], 'd', '#d4b06a', '金色粗體「{text}」（background-clip: text，背景是深金→亮金→深金的漸層），一道亮白光澤帶以 45° 從左到右掃過文字（背景位置動畫），下方一條細金線；每 {dur} 秒掃一次。', 'goldShimmer', { text: 'GOLD', dur: 2.5 }),
  MG('M30', 'elegant', '柔焦淡入', 'Soft Blur In', 'ブラーイン', '從模糊對到焦', ['電影感', '靜'], 'a', '#d4b06a', '深色大字「{text}」從 blur(12px)、透明、略放大 1.1 的狀態慢慢對焦到清晰（ease-out，約佔週期 60%），停留後再緩慢模糊淡出；週期 {dur} 秒。', 'blurIn', { text: 'FOCUS', dur: 3.5 }),
  MG('M31', 'elegant', '襯線交叉淡化', 'Serif Crossfade', 'クロスフェード', '文字重疊著切換', ['歌詞', '詩'], 'l', '#d4b06a', '兩句襯線斜體文字（{text}）交叉淡化：前一句淡出並略微上移，後一句同時淡入並略微上移到定位，中段兩者重疊；ease-in-out，每 {dur} 秒換一句。', 'serifCrossfade', { text: 'Fade into/silence', dur: 3 }),
  MG('M32', 'elegant', '分割線', 'Split Line', 'スプリット', '一條線把畫面分開', ['剪輯', '極簡'], 'd', '#d4b06a', '畫面中央先出現一條垂直細線（從中間向上下延伸），接著畫面以這條線為界分成左右兩半，左半是主色、右半是白色，兩半從線向外展開填滿；停留後收回重來，週期 {dur} 秒。', 'splitLine', { dur: 3 }),

  MG('M33', 'experimental', '動態堆疊', 'Kinetic Stack', 'キネティック', '文字一層層疊上', ['MV', '歌詞'], 'd', '#ff7a45', '詞語（{text}）一個接一個從左右外側滑入垂直堆疊，字級與顏色各不同（最後一個用主色），每行到位時輕微回彈；堆滿後整組淡出重來，週期 {dur} 秒。', 'kineticStack', { text: 'MAKE/IT/MOVE/NOW', dur: 3 }),
  MG('M34', 'experimental', '縮放猛擊', 'Zoom Slam', 'ズームスラム', '一口氣逼近拍上', ['衝擊', '副歌'], 'a', '#ff7a45', '深色粗體「{text}」從遠處（scale 0.05、模糊）衝到正常大小並對焦，到位時整個畫面震一下，後面拖著半透明殘影；停留後淡出，週期 {dur} 秒。', 'punchZoom', { text: 'SLAM', dur: 1.6 }),
  MG('M35', 'experimental', '萬花筒', 'Mirror Kaleido', 'カレイド', '鏡射成萬花筒', ['迷幻', 'MV'], 'l', '#ff7a45', '把一個扇形區域（內含緩慢移動旋轉的主色與深色三角形、圓點）鏡射複製 {seg} 次拼成萬花筒，整體緩慢旋轉；一圈 {dur} 秒。', 'kaleidoscope', { dur: 10, params: [P.n('seg', '鏡片數', 6, 4, 16, 2)] }),
  MG('M36', 'experimental', '液態扭曲', 'Liquid Distort', 'リキッド', '波動的歪斜', ['幻想', '實驗'], 'd', '#ff7a45', '白色空心粗體「{text}」套用 SVG filter（feTurbulence + feDisplacementMap），turbulence 的 baseFrequency 與 displacement 的 scale 隨時間來回變化，讓文字像在水面下波動扭曲；週期 {dur} 秒。', 'liquidDistort', { text: 'LIQUID', dur: 4 }),
  MG('M37', 'experimental', '3D 擠出', '3D Extrude', '3D押し出し', '文字長出立體厚度', ['標題', 'Logo'], 'l', '#ff7a45', '「{text}」用多層 text-shadow 疊出厚度（約 14 層），厚度的方向隨時間繞 360° 旋轉，正面主色、厚度深色；線性一圈 {dur} 秒。', 'extrude', { text: '3D', dur: 4 }),
  MG('M38', 'experimental', '頻閃', 'Strobe Cut', 'ストロボ', '閃光刻出節拍', ['節拍', '現場感'], 'l', '#ff7a45', '大字「{text}」與背景在節拍上瞬間反轉顏色（淺底深字 ↔ 深底淺字，steps 不帶過渡），節拍型態為「長、短、短、長」，反轉瞬間文字略放大 1.05；一組節拍 {dur} 秒（注意：每秒閃爍不可超過 3 次）。', 'strobeCut', { text: 'BEAT', dur: 2 }),
  MG('M39', 'experimental', '跑馬燈', 'Marquee Loop', 'マーキー', '文字無限流動', ['背景', 'BGM 感'], 'l', '#ff7a45', '三條跑馬燈上下堆疊，重複「{text} ●」，中間那條用主色且方向相反，速度各不同；線性無縫循環，基礎週期 {dur} 秒。', 'marqueeLoop', { text: 'MOTION/GRAPHICS', dur: 8 }),
  MG('M40', 'experimental', '碎裂', 'Shatter Break', 'シャッター', '碎成碎片散落', ['終場', '轉換'], 'd', '#ff7a45', '一個主色面板（寫著「{text}」）先出現裂痕線，接著被切成 6～8 片不規則多邊形碎片（clip-path）各自向下掉落並旋轉、淡出；碎完停一下，面板再重新出現；週期 {dur} 秒。', 'shatterBreak', { text: 'END', dur: 3 }),
);
