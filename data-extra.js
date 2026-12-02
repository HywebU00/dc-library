/* 標準名對照 + 動畫原則補充（M41–M46）
 * STD：既有條目對應 Motion Prompt（showheyohtaki/motion-prompt）的業界通稱與編號；卡片與提示詞會顯示。
 */
const STD = {
  T27: '#006 Typewriter（タイプライター）', T29: '#007 Count-up（カウントアップ）', M10: '#007 Count-up（カウントアップ）',
  S09: '#012 Shape morph（モーフィング）', S10: '#012 Shape morph（モーフィング）', T37: '#013 Liquid motion（リキッドモーション）', M36: '#013 Liquid motion（リキッドモーション）', X17: '#019 Liquid transition（リキッドトランジション）',
  S24: '#015 Particles（パーティクル）', S20: '#015 Particles（パーティクル）', T15: '#016 Parallax（パララックス）', X53: '#016 Parallax（パララックス）',
  X44: '#023 Glitch（グリッチ）', T34: '#023 Glitch（グリッチ）', X46: '#024 Impact shake（インパクトシェイク）',
  X49: '#137 Push transition（プッシュ）', X47: '#139 Cube transition（キューブ）', X73: '#140 Page curl（ページめくり）', M20: '#141 Pixelate（ピクセレート）', X74: '#142 Shatter（ガラス割れ）', M40: '#142 Shatter（ガラス割れ）',
  X59: '#044 Cross dissolve（クロスディゾルブ）', X01: '#045 Wipe（ワイプ）', T14: '#094 Marquee（マーキー）', M39: '#094 Marquee（マーキー）',
  M01: '#123 Bounce（バウンス）', M02: '#011 Squash & stretch（スクワッシュ＆ストレッチ）', S01: '#125 Pulse（パルス）', M07: '#125 Pulse（パルス）', M03: '#124 Wiggle（ウィグル）',
  T26: '#021 Flip（フリップ）', X48: '#021 Flip（フリップ）', S37: '#126 Motion path（モーションパス）', T40: '#014 Motion trail（モーショントレイル）',
  T35: '#133 Text mask（テキストマスク）', M25: '#005 Mask reveal（マスクリビール）', T07: '#020 Zoom through（ズームスルー）', M06: '#003 Burst（バースト）', B19: '#003 Burst（バースト）',
  S29: '#130 Wave text（ウェーブテキスト）', T02: '#002 Stagger（スタガー）', S03: '#123 Bounce（バウンス）', B04: '#022 Light sweep（ライトスイープ）',
};
ENTRIES.forEach(e => { if (STD[e.id] && !e.std) e.std = 'Motion Prompt ' + STD[e.id]; });

GROUPS.motion.push(['principle', 'PRINCIPLE', '動畫原則與技法', '#6d8cff']);
ENTRIES.push(
  MG('M41', 'principle', '文字亂碼收斂', 'Text scramble', 'テキストスクランブル', '隨機字元跳動，從左到右定下來', ['科技', '標題'], 'd', C.mint, '目標文字「{text}」的每個字先以隨機英數字元快速跳動（每 50ms 換一次），然後由左到右依序鎖定成正確的字（每個字相隔約 {dur}/15 秒）；全部定下來後停留，再重頭。', 'scramble', { text: 'DESIGN CENTER', dur: 3 }),
  MG('M42', 'principle', '可變字重', 'Variable font animation', '可変フォントアニメーション', '一個詞從細變到極粗再變回來', ['字體', '標題'], 'l', PRIMARY, '用可變字型（variable font）把「{text}」的 font-variation-settings "wght" 從 100 平滑變到 900 再變回 100，ease-in-out 來回；字距與寬度跟著字重自然變化；週期 {dur} 秒。不支援可變字型時退回 font-weight 400↔900。', 'varWeight', { text: '設計', dur: 2.4 }),
  MG('M43', 'principle', '預備動作', 'Anticipation', 'アンティシペーション', '先往後縮一下，再衝出去', ['原則', '角色'], 'l', C.orange, '一個主色方塊角色：先往反方向退後一小段並壓扁（translateX -0.6em、scaleX 1.2 / scaleY 0.85，約週期的 25%，ease-in），接著用極短時間衝向前方（translateX +5em，ease-out，帶輕微拉長），到位後回彈定住；停留後回到起點；週期 {dur} 秒。這是動畫十二原則的 anticipation。', 'anticipation', { dur: 2 }),
  MG('M44', 'principle', '跟隨動作', 'Follow-through', 'フォロースルー', '身體停了，旗子和尾巴還在晃', ['原則', '角色'], 'l', C.orange, '一個圓形角色往右移動並突然停下（ease-out，週期的 40%）；它身上的小旗子與尾巴在身體停下後繼續往前甩，再以逐漸衰減的擺動（rotate ±25°→±8°→0，約 0.8 秒）回到靜止；週期 {dur} 秒。這是動畫十二原則的 follow-through / overlapping action。', 'followThrough', { dur: 2.4 }),
  MG('M45', 'principle', '定格動畫感', 'Stop-motion style', 'ストップモーション風', '以每秒 8 格跳著走，帶一點不整齊', ['手作', '復古'], 'l', C.yellow, '一顆主色星星沿弧線從左跳到右，但不用平滑補間，而是 steps(8) 的逐格（每秒約 8 格），每格的位置與旋轉帶 ±3% 的隨機誤差，像手工逐格拍攝；週期 {dur} 秒。', 'stopMotion', { dur: 2 }),
  MG('M46', 'principle', '路徑文字', 'Text on a path', 'テキストオンパス', '文字沿著波浪線流動，每個字跟著轉向', ['裝飾', '標題'], 'd', C.pink, '用 SVG <textPath> 把「{text}」放在一條橫跨畫面的波浪曲線上，連續改變 startOffset 讓整串文字沿曲線從右往左流動，每個字的角度跟著切線旋轉；文字複製兩份做無縫循環；週期 {dur} 秒。', 'textOnPath', { text: '沿著路徑流動的文字 • ', dur: 6 }),
);
