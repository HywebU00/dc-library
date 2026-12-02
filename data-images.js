/* 圖片提示詞資料庫：來源為設計中心 Notion「圖像prompt」資料庫（2026-08-25 匯出）。
 * 欄位：id、title、cat（分類）、thumb（縮圖）、notion（原頁連結）、prompt（原始提示詞；網頁上修改會存在瀏覽器 localStorage，不改這裡）。
 */
const IMAGE_PROMPTS = [
 {
  "id": "I01",
  "title": "圖片轉單色鉛筆手繪風",
  "cat": "圖片轉換",
  "thumb": "img/01.webp",
  "notion": "https://app.notion.com/p/3c79028d09f280f29bdedc6b9a2c9959",
  "prompt": "整體竪向構圖，畫布垂直對半分割，上下區域嚴格各佔 50% 畫幅。\n畫面上半部分：載入參考圖實景照片的核心畫面並智能裁切，需要保持原圖實景拍攝，完整保留實拍原生質感，不對照片做風格改寫與藝術化重繪。\n畫面下半部分：為雙層紙張質感，外層是 米白色粗糙粗纖維手工紙底紋 ，畫面中間一塊橫向窄矩形色塊區域（周邊隨性不規整），低飽和顏色，顏色自動適配上方照片。用畫面種深色啞光蠟粉筆手繪，簡化提取照片里的主體輪廓，極簡鬆弛手繪線條，造型概括稚拙，去掉繁雜細節，保留物象核心形態，手繪隨性不規整，輕微粗糙筆觸感，色塊的上方與下方留出充足大面積留白，點綴隨性潦草的柔軟手寫英文短句。\n整體氛圍安靜復古治癒，紙面帶著淺淺舊化肌理，疊加 Risograph 孔印淡淡的細碎顆粒噪點。整體色調偏向低飽和莫蘭迪，走簡約文藝卡片調性，摒棄厚重陰影、寫實渲染效果，畫面不增加多餘裝飾元素"
 },
 {
  "id": "I02",
  "title": "圖片轉醜醜插畫風",
  "cat": "圖片轉換",
  "thumb": "img/02.webp",
  "notion": "https://app.notion.com/p/3c79028d09f280fdb947e708936c8420",
  "prompt": "（這是一個 ChatGPT GPTs：圖片丟進去即可）\nhttps://chatgpt.com/g/g-6a5007a719948191add3cf261499f4ea-bbiddulbbaeddul-gongbang-by-gyeouljagga-hansijeog-gonggae"
 },
 {
  "id": "I03",
  "title": "手寫字體Ai提示詞分享",
  "cat": "文字字體",
  "thumb": "img/03.webp",
  "notion": "https://app.notion.com/p/3c79028d09f280579c47e80e25d2101d",
  "prompt": "【主題文字】（例如：手寫字體Ai提示詞分享）\n黑色或深灰背景，極簡設計風格\n\n主標文字：\n「【主題文字】」\n手寫創意字體，保留筆觸與流動感\n但降低浪漫曲線，增加俐落直線比例\n筆畫有粗細變化，主筆穩重、輔筆細緻\n收筆乾淨果斷，不拖泥帶水\n字體風格：\n現代手寫設計風（非書法、非塗鴉）\n線條乾淨、邊緣俐落、轉折清楚\n帶節奏感與結構感\n排版：\n橫向排列，略微傾斜（約5-10度）\n字與字之間保留呼吸空間，不重疊、不纏繞\n整體偏中間但可略微偏左或右增加設計感\n顏色：\n白色 / 淡灰\n或低飽和冷色（冷藍 / 冷紫）\n避免高飽和或過於浪漫色彩\n光影：\n微弱外光暈（subtle glow）\n亮度低，偏科技感，不要夢幻柔光\n強調元素（可選）：\n可將關鍵字（如 Ai / 教學 / 提示詞）做微亮或微色差強調\n副標文字：\n「FuFu Studio」\n極細無襯線字體\n字距拉開（tracking增加）\n低對比、低存在感，置於下方"
 },
 {
  "id": "I04",
  "title": "塗鴉文字",
  "cat": "文字字體",
  "thumb": "img/04.webp",
  "notion": "https://app.notion.com/p/3c79028d09f280b6b919fd2c7729b63f",
  "prompt": "標題字體設計,文字“一天就是24小時”極具個性和街頭感的塗鴉字體，充滿力度與不規則感流動的、跳躍的效果,字體超大，白色字體, 純黑色背景"
 },
 {
  "id": "I05",
  "title": "紙雕風格（桌球主題）",
  "cat": "紙雕工藝",
  "thumb": "img/05.webp",
  "notion": "https://app.notion.com/p/3c79028d09f280bc8f35e5c0f722d47a",
  "prompt": "➊ 將照片改成「paper craft 紙雕風格」插畫。\n➋ 整體像手工紙模型場景（handmade paper diorama），使用多層紙張堆疊呈現立體感（layered paper art），保留人物開心互動的氛圍，但簡化五官與細節。\n➌ 畫面加入明顯的紙張紋理、紙層陰影、紙雕切割邊緣，呈現溫暖療癒的手作感。\n➍ 色彩使用柔和日系粉彩色調（warm pastel colors），光線柔和、氣氛可愛。\n➎ 主題元素改為「桌球運動風格」，加入：\n• 桌球拍\n• 乒乓球\n• 計分板\n• 小獎盃\n• 運動海報\n• 運動旗幟\n• 可愛桌球 icon\n➏ 整體像高質感兒童運動主題紙雕插畫。"
 },
 {
  "id": "I06",
  "title": "圖片轉插畫風格（民俗扁平）",
  "cat": "圖片轉換",
  "thumb": "img/06.webp",
  "notion": "https://app.notion.com/p/3c79028d09f2808b8a4df98dbfb7d54c",
  "prompt": "Please transform the entire image into a single Decorative Folk Flat Illustration with Doodle elements. Use a bold and playful color palette, completely different from the original image. Simplify all details into clean, flat shapes with a handmade, slightly imperfect feel, as if drawn on a sheet of white paper. The overall style should look cute, childlike, and whimsical"
 },
 {
  "id": "I07",
  "title": "插畫風格（Risograph 海報）",
  "cat": "插畫",
  "thumb": "img/07.webp",
  "notion": "https://app.notion.com/p/3c79028d09f280a4bb65c19fefdac600",
  "prompt": "Flat modern risograph-style poster illustration of [HUMAN], wearing [CLOTHING], sitting front-facing behind a simple café table with [ANIMAL] in [SCENERY]. Use [COLORS] as flat solid color blocks on warm cream paper, with simple black hand-drawn outlines, naive proportions, minimal facial features, tiny dash textures, visible speckled print grain, slightly imperfect registration, clean graphic shapes, playful folk-poster composition, and a calm centered layout. The background is [BACKGROUND], simplified into flat wall shapes, one framed poster, one window shape, one potted plant, and a few rounded hanging lanterns. Keep the table objects simple: one bottle, one glass, one plate of food, and two tiny charms. Rounded cream border, retro Japanese picture-book poster feel, aspect ratio 4:5."
 },
 {
  "id": "I08",
  "title": "紙雕風格（分層紙藝）",
  "cat": "紙雕工藝",
  "thumb": "img/08.webp",
  "notion": "https://app.notion.com/p/3c79028d09f280a8b5fdfc199bfdec26",
  "prompt": "Convert this image into a soft, handcrafted paper-cut layered illustration style, inspired by papercraft diorama aesthetics. Use smooth rounded shapes, simplified cute character proportions, and minimal facial details (dot eyes, blush cheeks) to create a warm, charming look. Apply stacked paper layers with visible depth, subtle shadows between layers, and clean cut edges that resemble laser-cut cardstock. Add a distinct white outer outline layer surrounding each main character, resembling a thick sticker border or white cut-paper backing, clearly separating the characters from the background. This white layer should feel like an intentional paper layer, not a glow. Use a pastel color palette with muted blues, greens, and warm neutrals, balanced and calming. Lighting should feel soft, diffused, and even, enhancing the dimensional paper layers without harsh contrast. Textures should appear matte and tactile, like thick art paper or craft foam. Overall mood: cozy, wholesome, gentle, and storybook-like, with a playful yet polished handcrafted feel suitable for modern illustration, children's books, or decorative art."
 },
 {
  "id": "I09",
  "title": "圖片轉徽章風格",
  "cat": "圖片轉換",
  "thumb": "img/09.webp",
  "notion": "https://app.notion.com/p/3c79028d09f2809ea28cd2ea03459346",
  "prompt": "从照片中提取最有识别度的视觉主体，做成一个旅行纪念徽章，保留核心轮廓并适度简化。工艺为金色金属边 + 微浮雕高度 + 珐琅填色，同时带有左上高光 + 右下补光 + 柔和投影，不要扁平贴纸 / 2D 矢量 / 满版 / 卡通 / 写实场景。同时将生成的徽章置入3:2的横向版面中，图标居中偏上、占画面25%-30%、四周大留白留白，背景颜色为原图提取的和谐深色，带有粗麻布的质感，然后与原照片形成上下版面的构图，整体比例为3:4"
 },
 {
  "id": "I10",
  "title": "旅遊風景明信片",
  "cat": "海報",
  "thumb": "img/10.webp",
  "notion": "https://app.notion.com/p/3c79028d09f2805da118e5cc94f5b73d",
  "prompt": "[DESTINATION] = (Havana)\nCreate a premium editorial travel poster illustration of [DESTINATION].\nStyle:\nflat vector illustration, ultra clean minimalism,\nmid-century modern aesthetic,\neditorial travel poster style (Scandinavian design inspired),\nno photorealism, no textures, no noise, no gradients\nComposition:\nvertical 4:5 poster layout,\nforeground: calm waterfront / road / natural edge\nmidground: colorful local houses or buildings with clean geometric shapes\nbackground: iconic natural landscape or mountain of [DESTINATION]\nadd 1–2 landmark structures (church, tower, bridge, etc.) subtly\nArchitecture:\nsimplified geometric buildings,\nclean edges, flat colors,\nslightly varied roof colors (harmonious palette, not random)\nColor palette:\nsoft, cohesive, location-inspired colors\npastel tones + muted contrast\nbright but not saturated\n(example: sky blue, coral, mustard, navy, soft green)\nLighting:\nbright daylight, soft shadows,\nclean and fresh atmosphere\nTypography:\nadd text at bottom center:\n\"[DESTINATION]\" (large, modern sans-serif, spaced letters)\n\"[COUNTRY]\" (small subtitle below)\nMood:\ncalm, clean, premium, slightly dreamy travel magazine feel\nQuality:\nultra clean edges,\nperfect alignment,\nno distortion,\nhigh resolution, print-ready"
 },
 {
  "id": "I11",
  "title": "照片加上插畫（白色線條人物）",
  "cat": "圖片轉換",
  "thumb": "img/11.webp",
  "notion": "https://app.notion.com/p/3c79028d09f28079a8e4c65a1fa383cc",
  "prompt": "在這張照片中添加簡潔的白色線條人物插畫。插畫的視角、光線和比例應與照片中的場景相符。人物應與環境自然而有意義地互動，反映空間的氛圍、用途和活動。保持線條簡潔流暢、富有表現力，無需添加臉部細節。保持現代、溫暖且略帶奇幻的基調，與整體美感相得益彰。不要遮擋任何原有元素。插畫人物應像友好而富有想象力的點綴，與場景環境完美融合。"
 },
 {
  "id": "I12",
  "title": "手繪城市風格（單色線稿海報）",
  "cat": "海報",
  "thumb": "img/12.webp",
  "notion": "https://app.notion.com/p/3c79028d09f2809c9349c53d315b7bc2",
  "prompt": "Ultra-high-resolution minimalist line-art travel poster of [CITY] as an everyday urban street scene with locals, commuters, cafés, architecture, signage, and subtle landmarks. Swiss modernist monoline vector style, thin precise lines, clean geometry, organized detail, strong negative space. Single-color palette: [COLOR] on neutral background. Vertical layout. Bold title: [CITY]. Subtitle: [City], [Country]. print-ready."
 },
 {
  "id": "I13",
  "title": "插畫風格（扁平向量海報）",
  "cat": "插畫",
  "thumb": "img/13.webp",
  "notion": "https://app.notion.com/p/3c79028d09f2807e842be7b1bb316a39",
  "prompt": "Playful flat-vector poster illustration of [HUMAN] posing with [ANIMAL] in [POSE], wearing [CLOTHING], set in [SCENERY]. Use clean thick black outlines, simple rounded geometric shapes, flat solid color fills, minimal facial details, small neutral eyes, calm deadpan expression, simplified hands and body proportions, pastel color blocking, sparse confetti doodles, tiny abstract icons, clean negative space, crisp graphic poster layout, and a controlled [PALETTE]. Vertical 4:5 composition."
 },
 {
  "id": "I14",
  "title": "插畫風格（溫柔繪本人物）",
  "cat": "插畫",
  "thumb": "img/14.webp",
  "notion": "https://app.notion.com/p/3c79028d09f28078a9c8fa6f257e506c",
  "prompt": "Use the attached image as the character reference. Preserve the subject's gender, hairstyle, body shape, and overall clothing concept, while simplifying the outfit into stylish and comfortable everyday fashion. A warm and gentle 2D storybook illustration, delicate hand-drawn black ink lines, slightly imperfect organic outlines, soft and relaxed drawing style. A simple and adorable face with tiny vertical oval eyes, a very small subtle mouth, minimal or omitted nose, soft peach blush on the cheeks, calm and innocent expression. Avoid realistic facial details. Soft flowing hair illustrated with simple shapes and a few loose strands moving gently in the breeze. Relaxed oversized shirt, knitwear, striped top or wide pants, minimal folds and decorations, clean casual fashion silhouette. A minimal poetic pastel background with a wide open sky, smooth pastel sky-blue to creamy ivory gradient, soft grass field, small plants and flowers, muted sage green vegetation. Plenty of negative space above the character. Low-saturation pastel palette using cream white, beige, warm brown, dusty blue and sage green. Subtle paper texture, fine pen drawing combined with light watercolor washes, soft natural sunlight, peaceful everyday atmosphere, clean composition, full-body or knee-up portrait, character positioned near the lower center, large open sky above, vertical composition, charming and refined children's book illustration.\n\nanti-prompts: photorealistic, realistic face, detailed facial features, detailed nose, detailed lips, heavy makeup, complex eyes, dramatic expression, muscular body, exaggerated anatomy, chibi proportions, 3D rendering, glossy texture, thick outlines, sharp vector lines, neon colors, high saturation, strong contrast, dark background, crowded scenery, complex patterns, excessive accessories, excessive wrinkles, dramatic shadows, cinematic realism, text, logo, watermark, distorted hands, extra fingers, malformed limbs."
 },
 {
  "id": "I15",
  "title": "轉模型風格（移軸 3D 微縮）",
  "cat": "3D",
  "thumb": "img/15.webp",
  "notion": "https://app.notion.com/p/3c79028d09f2809eb7f6f2f3bedb3b03",
  "prompt": "Tilt-shift 3D model diorama in 4:5 aspect ratio, highlighting Tokyo Tower and the Shibuya Crossing at sunset. Tiny pedestrians and cyclists navigate the bustling streets, while cherry blossoms drift gently from nearby trees. Neon signs and LED billboards glow softly in the background."
 },
 {
  "id": "I16",
  "title": "插畫風格（地標幾何藝術海報）",
  "cat": "海報",
  "thumb": "img/16.webp",
  "notion": "https://app.notion.com/p/3c79028d09f280f5bf84d349411c6587",
  "prompt": "DESTINATION LANDMARK-LED GEOMETRIC ART POSTER\nCreate a sophisticated vertical travel art poster featuring [DESTINATION] = Chennai\n\nFORMAT\nVertical poster\nAspect ratio: 2:3 or 3:4\nHigh-resolution editorial travel poster\nGenerous negative space with a stable vertical composition\nThe entire image should feel like a complete, refined work of contemporary art\n\nCORE CONCEPT\nThe most important principle of this poster is:\nLANDMARK 70% + GEOMETRIC ABSTRACTION 30%\nFirst, clearly depict the iconic landmarks and cityscape that make [DESTINATION] instantly recognizable.\nThen apply geometric simplification and contemporary color-block composition on top of that recognizable foundation.\nThe order of priority must always be:\nrecognizable landmark first + artistic geometric simplification second\nDo not reduce the landmarks to vague hints or abstract them so heavily that they lose their identity.\nThe viewer should immediately think:\n\"This is [DESTINATION].\"\n\nLANDMARK PRIORITY\nSelect 3–5 iconic visual elements that represent [DESTINATION].\nAmong them, choose the 1–2 most recognizable landmarks as the primary visual protagonists of the composition.\nThe main landmarks should:\nRetain enough of their real-world form and silhouette to remain clearly recognizable\nPreserve their essential proportions and distinctive architectural features\nHave sufficient scale and visual presence within the composition\nBe visually dominant over the surrounding abstract geometric forms\nDo not break landmarks down excessively into circles, rectangles, semicircles, or other primitive shapes to the point where they lose their identity.\nPreserve their silhouette and defining architectural characteristics while simplifying only unnecessary details.\nIf the destination includes towers, cathedrals, palaces, bridges, mountains, skylines, or other iconic structures, their defining structural features must remain clearly identifiable.\n\nGEOMETRIC ABSTRACTION\nGeometric abstraction should not replace the landmarks.\nInstead, use it as a supporting design language that elegantly organizes and simplifies the landmarks and surrounding cityscape.\nPossible geometric forms include: Circles, Semicircles, Rectangles, Arches, Triangles, Stepped blocks, Simplified rooftops, Layered color fields\nUse these geometric forms primarily to simplify: Surrounding architecture, Roads, Rivers, Hills, Trees, Background skylines, Negative spaces between buildings\nThe landmarks themselves should retain approximately 70% of their recognizable real-world form, with only about 30% geometric simplification.\n\nCOMPOSITION\nKeep approximately the upper 40–50% of the composition as spacious, quiet sky or open negative space.\nAt the upper center, place only the destination name: [DESTINATION]\nUse small, refined uppercase English typography: Thin sans-serif, Wide letter spacing, Clean solid color\nNo additional text, No slogan, No subtitle, No small descriptive copy\nBuild the cityscape in the lower portion of the poster.\nThe most iconic landmark should be the first visual element that attracts the eye within the lower cityscape.\nArrange secondary architecture, natural features, bridges, rooftops, trees, rivers, hills, and other elements around the main landmark to create a coherent and natural urban landscape.\n\nDESTINATION INTERPRETATION\nSelect 4–7 visually distinctive elements associated with [DESTINATION].\nPossible elements include: Iconic landmark, Famous architecture, City skyline, River or sea, Mountain or hill, Distinctive local rooftops, Bridges, Regional vegetation, Characteristic street patterns\nDo not abstract every element to the same degree.\nThe most important landmarks should remain clear and specific, while the surrounding environment can be more simplified and geometric.\nThe visual hierarchy should be: Primary landmark → Overall city silhouette → Regional architectural characteristics → Natural environment → Decorative geometric forms\n\nRECOGNIZABILITY RULE\nEven when viewed as a small thumbnail, the destination should remain reasonably recognizable.\nAvoid turning the image into a beautiful but generic geometric composition where the viewer cannot tell which city it represents.\nThe goal is: a fine-art poster with a strong and unmistakable destination identity\n\nCOLOR PALETTE\nDraw inspiration from the atmosphere of the destination, but do not feel obligated to reproduce realistic colors literally.\nUse a limited, sophisticated palette of approximately 6–10 colors.\nPossible colors include: Soft sky blue, Mineral blue, Deep ultramarine, Muted coral, Dusty salmon, Faded terracotta, Pale mint, Muted teal, Soft cream, Warm off-white\nAvoid overly saturated primary colors.\nMaintain the feeling of a: museum print / artist gouache artwork\nCreate sufficient color contrast between the main landmarks and their surroundings so that the landmarks never disappear into the geometric background.\n\nTEXTURE\nDo not make the artwork look like perfectly smooth digital vector graphics.\nIntroduce extremely subtle handmade surface textures such as: Paper fibers, Dry brush, Pastel, Gouache, Colored pencil, Silkscreen printing texture\nAllow slight tonal variation, pigment irregularity, and subtle brush texture within the color fields.\nHowever, do NOT use: Aged paper, Vintage brown filters, Sepia tones, Yellowed backgrounds\nThe desired result is: clean contemporary fine-art print + subtle handmade texture\n\nVISUAL STYLE\nScandinavian editorial illustration, Mid-century geometric art, Contemporary travel poster, Landmark-led architectural illustration, Fine-art print, Gouache and colored-pencil texture, Restrained geometric simplification, Sophisticated museum-shop poster, Modern architectural illustration, Quiet cosmopolitan mood\n\nIMPORTANT BALANCE\nStrictly maintain the following visual balance:\n70% — recognizable destination / landmark / architecture\n30% — geometric abstraction / color blocking / simplified forms\nThe geometric elements must never become visually stronger than the landmarks.\nDo not overwhelm the composition with giant circles, semicircles, or abstract blocks.\nGeometric elements should function only as a visual system for organizing the structure, rhythm, and atmosphere of the cityscape.\n\nAVOID\nAbstraction so extreme that landmarks become unrecognizable; Giant circles or semicircles dominating most of the composition; Generic geometric cityscapes with weak destination identity; Simplifying every building to the same degree; Hiding the landmark as a small decorative element; Excessive Bauhaus-style abstraction; Photorealism; Excessive architectural detail; Crowding the poster with too many landmarks; Travel sticker aesthetics; Cute characters; Cartoon style; 3D rendering; Strong dramatic shadows; Neon colors; Excessive gradients; Gold decorative elements; Vintage brown filters; Yellowed paper; Complex typography; Small descriptive text\n\nFINAL VISUAL TEST\nThe final image must satisfy both of the following conditions:\n1. Within the first second, the viewer should immediately sense that this is [DESTINATION].\n2. On closer inspection, it should feel like a sophisticated contemporary artwork rather than a conventional tourism poster.\nThe final result should feel like:\n\"A remembered view of a real city, artistically refined through shape and color while preserving its identity.\"\n\nFINAL MOOD\nRecognizable, landmark-driven, airy, artistic, architectural, poetic, sophisticated, geometric, refined, collectible travel art print.\n\nDESTINATION\n[Destination]"
 },
 {
  "id": "I17",
  "title": "海報風格（側臉四色版畫）",
  "cat": "海報",
  "thumb": "img/17.webp",
  "notion": "https://app.notion.com/p/3c79028d09f2801b99ccc30f332d8c9f",
  "prompt": "Editorial poster featuring [CHARACTER] in strict left-facing profile, cropped from mid-torso, with [HAIR] forming a dominant graphic silhouette and [CLOTHING]. Place one large flat circular disk directly behind the head. Render crisp flat vector shapes, angular facial features, controlled black contour lines, screen-print grain, halftone dots, and woven grid texture. Construct the background from layered [BACKGROUND] while keeping the composition clean and the subject dominant. Limit the entire artwork to exactly four high-contrast colors: [PALETTE]. Add the minimalist title \"[TITLE]\" at the upper left in bold condensed uppercase sans serif, with the smaller headline \"[HEADLINE]\" directly beneath it; clear hierarchy, generous negative space, Vertical 4:5 AR."
 },
 {
  "id": "I18",
  "title": "刺繡風格（刺繡布章）",
  "cat": "紙雕工藝",
  "thumb": "img/18.webp",
  "notion": "https://app.notion.com/p/3c79028d09f280fcbde9ce86f46ff905",
  "prompt": "A high-quality, hyper-realistic embroidered patch of the [insert logo or text here], crafted with vibrant thread in its original or brand-specific colors: [list specific colors and their placement if needed]. The stitched border is [insert border color] to complement the design. The patch is displayed on a soft [insert fabric color and type] background. The embroidery features tight, detailed stitching with visible thread texture and soft lighting that enhances the 3D depth of the stitches."
 },
 {
  "id": "I19",
  "title": "美國復古漫畫（1950 年代賽璐珞）",
  "cat": "插畫",
  "thumb": "img/19.webp",
  "notion": "https://app.notion.com/p/3c79028d09f28010ba82c1582ac747a3",
  "prompt": "Mid-century theatrical cartoon still featuring [CHARACTER], with [HAIR TYPE], wearing [CLOTHING], and [CHARACTER], with [HAIR], wearing [CLOTHING], seated, inside [SCENERY]. Stage them in a lighthearted, good-humored interaction, with both characters fully visible, relaxed, and clearly reacting to each other. Design the figures with exaggerated early-1950s animation caricature: clean black contour lines, sharply simplified anatomy, elegant angular silhouettes, expressive eyebrows, stylized facial shapes, graceful hand gestures, and cheerful readable expressions. Render the entire image in a unified traditional cel-animation aesthetic, with the background following the same stylized visual language as the characters, using flat opaque colors, minimal hard-edged shading, simplified furniture and décor, subtle hand-painted texture, controlled perspective, and crisp theatrical staging. Use a [COLORS] palette and maintain a witty, charming, visually snappy mood."
 },
 {
  "id": "I20",
  "title": "3D 卡通人物",
  "cat": "3D",
  "thumb": "img/20.webp",
  "notion": "https://app.notion.com/p/3c79028d09f280318683e7ee0d7dd3ea",
  "prompt": "（Notion 原頁只存了貼文說明，沒有提示詞公式；以下是設計中心補寫的參考版本，可依需求修改）\n\n3D avatar of [CHARACTER], [AGE], [HAIR], wearing [CLOTHING], Pixar-style stylized character design, soft rounded features, big expressive eyes, friendly smile, clean studio lighting, subtle subsurface scattering on skin, matte clay-like materials, pastel [COLOR] background, centered bust composition, consistent character sheet style, high detail, 8k, octane render, UI avatar asset, 1:1 aspect ratio.\n\n原貼文說明：Stop searching for the perfect avatar pack. You can generate exactly what you need for your next project. Swipe through for the exact formulas I use to get clean, consistent 3D personas without opening Blender. — 3D avatars, Midjourney prompts, character design, Pixar style AI, UI design assets, prompt engineering, digital illustration."
 },
 {
  "id": "I21",
  "title": "插畫（立體派極簡向量肖像）",
  "cat": "插畫",
  "thumb": "img/21.webp",
  "notion": "https://app.notion.com/p/3c79028d09f2804dadc0fbaa99cae959",
  "prompt": "Create a cute neo-expressionist cubist minimal vector portrait illustration, Picasso meets kawaii minimalism, inspired by stylized fashion editorials and playful modern art. Ultra-simplified exaggerated facial features with oversized abstract eyes, flat cartoon eye shapes, minimal black dots or single curved strokes, no realistic iris details, no eyelashes, extremely reduced facial detail. Tiny abstract nose drawn with one short angular line. Small single-stroke lips, tiny soft geometric mouth shape, minimal expression marks, no realistic mouth anatomy. Rounded cheeks, dreamy innocent expression, playful asymmetrical proportions, elongated elegant neck, simplified geometric facial planes, stylized angular hair shapes, subtle caricature aesthetics, childlike artistic distortion. Use clean scalable vector shapes, flat color blocking, bold primitive contour lines, sharp Bézier curves, abstract polygon composition, minimal linework, naive handmade drawing quality, expressive empty space, icon-like facial abstraction, no realistic rendering, 2D primitive facial symbols. Add subtle oil pastel grain overlays, rough handmade brush accents, raw scribbled handwritten marks, visible pigment texture, silkscreen poster feeling. Vibrant limited color palette against deep matte black background. Luxury editorial gallery poster composition, contemporary fashion illustration, artsy modern cubist poster, stylish and adorable, premium print-ready vector artwork."
 }
];
