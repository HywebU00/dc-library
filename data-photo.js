/* 攝影與光影詞彙（圖片提示詞頁用）。名稱對照 Motion Prompt photo 包 #097–#120，定義與用法由設計中心改寫。
 * 欄位：id, group, zh, en, ja, def（一句定義）, use（什麼時候用）, prompt（可直接拼進圖片提示詞的英文片語）
 */
const PHOTO_GROUPS = [['light', '光線與時段'], ['lens', '鏡頭與相機效果'], ['tone', '色調與後製']];
const PHOTO_TERMS = [
  { id: 'P097', group: 'light', zh: '逆光', en: 'Backlighting', ja: '逆光', def: '光源在主體後方，輪廓發亮、正面偏暗，常有霧感。', use: '想要氛圍、剪影感或柔和的髮絲光。', prompt: 'backlit, rim of light around the subject, soft haze, darker front' },
  { id: 'P098', group: 'light', zh: '輪廓光', en: 'Rim light', ja: 'リムライト', def: '從後側打的光把頭肩邊緣勾出一條亮線，主體與背景分離。', use: '深色背景的人像或產品，要立體感。', prompt: 'rim lighting from behind, bright edge outline on head and shoulders, dark background' },
  { id: 'P099', group: 'light', zh: '剪影', en: 'Silhouette', ja: 'シルエット', def: '以明亮天空曝光，主體變成純黑的形狀。', use: '只要形狀、不要細節；海報與封面。', prompt: 'silhouette against a bright sky, subject as a flat black shape, no facial detail' },
  { id: 'P100', group: 'light', zh: '側光（分割光）', en: 'Split lighting', ja: 'スプリットライティング', def: '光從正側面來，臉一半亮一半暗。', use: '戲劇感、雙面性、硬派人像。', prompt: 'split lighting, light from the side, half the face lit and half in shadow' },
  { id: 'P101', group: 'light', zh: '林布蘭光', en: 'Rembrandt lighting', ja: 'レンブラントライティング', def: '光從側上方來，暗面臉頰留一個三角形亮區。', use: '古典、沉穩的人像。', prompt: 'Rembrandt lighting, small triangle of light on the shadowed cheek, 45-degree key light' },
  { id: 'P102', group: 'light', zh: '蝴蝶光', en: 'Butterfly lighting', ja: 'バタフライライティング', def: '光從正前上方來，臉均勻亮、鼻下有小蝴蝶形陰影。', use: '美妝、時尚、乾淨的正面人像。', prompt: 'butterfly lighting, key light high and in front, small shadow under the nose, even glamour light' },
  { id: 'P103', group: 'light', zh: '黃金時刻', en: 'Golden hour', ja: 'ゴールデンアワー', def: '日出後或日落前的低角度陽光，整體橘黃、影子拉長。', use: '溫暖、懷舊、旅遊與生活感。', prompt: 'golden hour, low warm sunlight, orange tones, long soft shadows' },
  { id: 'P104', group: 'light', zh: '藍色時刻', en: 'Blue hour', ja: 'ブルーアワー', def: '日落後天空深藍、燈光亮起的短暫時段。', use: '城市夜景、安靜、高級感。', prompt: 'blue hour, deep blue sky after sunset, warm lit windows and street lamps' },
  { id: 'P105', group: 'lens', zh: '散景', en: 'Bokeh', ja: 'ボケ', def: '大光圈讓主體清楚、背景化成柔和光斑。', use: '突出主體、浪漫或商品特寫。', prompt: 'shallow depth of field, creamy bokeh, distant lights as soft discs, f/1.8' },
  { id: 'P106', group: 'lens', zh: '移軸', en: 'Tilt-shift', ja: 'ティルトシフト', def: '上下模糊、中間清楚，街景像模型。', use: '俯瞰城市、把場景變成玩具世界。', prompt: 'tilt-shift effect, miniature look, sharp band in the middle with blurred top and bottom, high angle' },
  { id: 'P107', group: 'lens', zh: '長曝光', en: 'Long exposure', ja: '長時間露光', def: '快門開很久，移動的東西化成光軌或霧狀。', use: '車流光軌、絲絹般的水流、星軌。', prompt: 'long exposure, light trails, motion blurred water, static elements sharp' },
  { id: 'P108', group: 'lens', zh: '追焦', en: 'Panning shot', ja: '流し撮り', def: '相機跟著移動主體轉，主體清楚、背景橫向拖影。', use: '表現速度：車、跑者、單車。', prompt: 'panning shot, subject sharp, background streaked horizontally with motion blur' },
  { id: 'P109', group: 'lens', zh: '鏡頭光暈', en: 'Lens flare', ja: 'レンズフレア', def: '強光直射鏡頭產生的光斑與光線條。', use: '電影感、夢幻、對著太陽拍的感覺。', prompt: 'lens flare, sun rays, string of light artifacts across the frame, anamorphic streak' },
  { id: 'P110', group: 'lens', zh: '魚眼', en: 'Fisheye lens', ja: '魚眼レンズ', def: '超廣角讓中央膨脹、直線彎曲。', use: '滑板、極限運動、誇張透視。', prompt: 'fisheye lens, extreme wide angle, curved horizon, barrel distortion' },
  { id: 'P111', group: 'lens', zh: '色差', en: 'Chromatic aberration', ja: '色収差', def: '色版錯位，邊緣出現紅青色邊。', use: '復古鏡頭感、故障風、數位藝術。', prompt: 'chromatic aberration, red and cyan color fringing toward the edges' },
  { id: 'P112', group: 'lens', zh: '暗角', en: 'Vignette', ja: '周辺減光', def: '四角變暗、中央保持明亮，視線集中。', use: '老照片感、聚焦主體。', prompt: 'strong vignette, darkened corners, bright center' },
  { id: 'P113', group: 'tone', zh: '高調', en: 'High-key', ja: 'ハイキー', def: '整體明亮、接近白、影子很淡。', use: '乾淨、輕盈、醫療與美妝。', prompt: 'high-key lighting, bright airy tones, near-white background, minimal shadows' },
  { id: 'P114', group: 'tone', zh: '低調', en: 'Low-key', ja: 'ローキー', def: '整體沉在黑暗裡，只有一道側光勾出形狀。', use: '神祕、高級、戲劇。', prompt: 'low-key lighting, mostly dark frame, single side light, deep shadows' },
  { id: 'P115', group: 'tone', zh: '黑白', en: 'Black and white', ja: 'モノクロ', def: '去掉顏色，只靠明暗讀形狀。', use: '紀實、經典、去除顏色干擾。', prompt: 'black and white photography, strong tonal contrast, fine grain' },
  { id: 'P116', group: 'tone', zh: '雙色調', en: 'Duotone', ja: 'デュオトーン', def: '影像映射到兩個顏色：暗部一色、亮部一色。', use: '海報、社群圖、品牌色套用。', prompt: 'duotone, shadows in indigo and highlights in pink, two-color gradient map' },
  { id: 'P117', group: 'tone', zh: '青橙色調', en: 'Teal and orange', ja: 'ティール＆オレンジ', def: '暗部偏青、亮部與膚色偏橙的電影調色。', use: '好萊塢電影感、旅遊影片。', prompt: 'teal and orange color grading, cinematic look, teal shadows and warm highlights' },
  { id: 'P118', group: 'tone', zh: '底片顆粒', en: 'Film grain', ja: 'フィルムグレイン', def: '細緻的類比顆粒，常帶微暖的奶油色。', use: '底片感、懷舊、減少數位塑膠感。', prompt: 'visible film grain, analog texture, warm cream cast, 35mm film look' },
  { id: 'P119', group: 'tone', zh: '漏光', en: 'Light leak', ja: 'ライトリーク', def: '底片漏進的光形成從邊緣飄進來的黃紅色光帶。', use: '夏天、回憶、Lo-fi。', prompt: 'light leak from the edge, yellow to red glow band, dreamy analog feel' },
  { id: 'P120', group: 'tone', zh: '雙重曝光', en: 'Double exposure', ja: '二重露光', def: '兩張影像疊在一起，常是人像輪廓裡裝著風景。', use: '概念海報、封面、主視覺。', prompt: 'double exposure, landscape visible inside the silhouette of a portrait, white background' },
];
