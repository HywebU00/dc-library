/* 第十三批（2026-11-13）：側欄轉場 D01–D13 —— 構想參考 Codrops「Sidebar Transitions」（Mary Lou，2013）的 14 種效果；
 * 第 1 種（Slide in on top）與 I02 側邊抽屜相同，不重複收。程式碼為設計中心以 em 單位重寫，補上鍵盤、焦點與減少動態規格。
 * 渲染器 anims-k4.js、樣式 stage14.css（前綴 k4-）。 */
const K4_A11Y = '共同規格：選單按鈕 aria-expanded＋aria-controls，選單是 <nav aria-label="主選單">；關閉時選單加 inert（或 visibility:hidden）讓 Tab 跳不進去；打開後焦點移到選單第一個連結，Esc 或點遮罩關閉，關閉後焦點回到選單按鈕；打開時頁面主體加半透明遮罩（rgba(0,0,0,.2)，0.5 秒淡入）並鎖住背景捲動。prefers-reduced-motion 時一律改成不帶位移的淡入或直接出現（3D 旋轉與整頁縮放容易引發前庭不適，務必提供替代）。';
const K4 = (id, src, zh, en, desc, tags, spec, motion, render, extra = {}) => ({ id, cat: 'ui', group: 'overlay', srcGroup: 'overlay', zh, en, ja: '', desc, tags, bg: 'l', spec: spec + K4_A11Y, near: extra.near || 'I02',
  params: [P.text('最新消息/服務項目/便民服務/關於本府/聯絡我們', '選單項目'), { key: 'dur', label: '示範週期（秒）', type: 'range', def: 4.5, min: 2.5, max: 10, step: 0.5 }, P.c1(), P.bg('l')], motion, render,
  srcText: `構想參考：Codrops「Sidebar Transitions」（tympanus.net/Development/SidebarTransitions）效果 ${src}。本頁為設計中心以 em 單位重寫的版本，並補上鍵盤、焦點與減少動態規格。` });

ENTRIES.push(
  K4('D01', '#2 Reveal', '揭開', 'Reveal', '頁面往右滑開，露出原本就躺在下面的選單', ['選單', '側欄', '推移'],
    '選單固定在左側底層（z-index 低於頁面）、寬度 var(--menu-w)（建議 300px／行動版 80vw）；打開時頁面容器 transform: translateX(var(--menu-w))，0.5 秒 ease；選單本身不動。', '頁面左上角點選單按鈕，整個頁面往右滑開，露出底下的選單；再點頁面遮罩，頁面滑回蓋住選單。示範週期 {dur} 秒。', 'k4_reveal'),
  K4('D02', '#3 Push', '推開', 'Push', '選單從左邊滑入，同時把頁面推往右邊', ['選單', '側欄', '推移'],
    '選單放在頁面容器裡、位置 translateX(-100%)（緊貼頁面左緣外側）；打開時頁面容器 translateX(var(--menu-w))，選單跟著被帶進畫面，兩者 0.5 秒 ease 同步移動，看起來像選單把頁面推開。', '點選單按鈕，選單從左側滑進來，把整個頁面同時往右推；關閉時一起滑回。示範週期 {dur} 秒。', 'k4_push'),
  K4('D03', '#4 Slide along', '同步滑入', 'Slide Along', '選單在底層從半個寬度外滑入，速度比頁面慢，帶出層次', ['選單', '側欄', '視差'],
    '選單在底層，起始 translateX(-50%)；打開時頁面 translateX(var(--menu-w))、選單 translateX(0)，兩者 0.5 秒 ease；選單只移動半個寬度，產生輕微視差。', '點選單按鈕，頁面往右滑開，底下的選單也從左邊半個身位滑入，兩層速度不同。示範週期 {dur} 秒。', 'k4_along'),
  K4('D04', '#5 Reverse slide out', '反向滑出', 'Reverse Slide Out', '選單從右往左歸位，方向與頁面相反', ['選單', '側欄', '視差'],
    '選單在底層，起始 translateX(50%)（往右偏、被頁面蓋住）並覆一層 rgba(0,0,0,.2) 暗影；打開時頁面 translateX(var(--menu-w))、選單 translateX(0) 且暗影淡出，0.5 秒 ease，兩者反向移動。', '點選單按鈕，頁面往右滑開，選單卻從右往左滑回原位、同時由暗變亮。示範週期 {dur} 秒。', 'k4_reverse'),
  K4('D05', '#6 Rotate pusher', '旋轉推開', 'Rotate Pusher', '選單推開頁面時，兩者沿接縫微微折出角度', ['選單', '側欄', '3D'],
    '容器 perspective: 1500px；頁面 transform-origin: 0 50%、選單（放在頁面內、translateX(-100%)）transform-origin: 100% 50%，皆 transform-style: preserve-3d；打開時頁面 translateX(var(--menu-w)) rotateY(-15deg)、選單 rotateY(15deg)，0.5 秒 ease，像一本書從書脊打開。', '點選單按鈕，選單推著頁面往右，兩片在接縫處各折 15 度，像攤開的書。示範週期 {dur} 秒。', 'k4_rotPush', { near: 'I02' }),
  K4('D06', '#7 3D rotate in', '3D 轉入', '3D Rotate In', '選單像門片一樣從 90 度轉進來', ['選單', '側欄', '3D'],
    '容器 perspective: 1500px、perspective-origin: 0 50%；選單在頁面內 translateX(-100%)、transform-origin: 100% 50%，起始 rotateY(-90deg) 並帶暗影；打開時頁面 translateX(var(--menu-w))、選單 rotateY(0) 暗影淡出，0.5 秒 ease。', '點選單按鈕，頁面往右移，選單以右緣為軸從側面 90 度轉進來、由暗轉亮。示範週期 {dur} 秒。', 'k4_rotIn'),
  K4('D07', '#8 3D rotate out', '3D 轉出', '3D Rotate Out', '選單從反方向 90 度轉出來攤平', ['選單', '側欄', '3D'],
    '同 D06，但選單起始 rotateY(90deg)（朝內側翻）；打開時轉回 rotateY(0)，0.5 秒 ease。', '點選單按鈕，頁面往右移，選單以右緣為軸從另一側翻出來攤平。示範週期 {dur} 秒。', 'k4_rotOut'),
  K4('D08', '#9 Scale down pusher', '頁面縮退', 'Scale Down Pusher', '選單蓋上來時，後面的頁面往後縮小', ['選單', '側欄', '景深'],
    '容器 perspective: 1500px；選單在最上層由 translateX(-100%) 滑到 0；頁面同時 translateZ(-300px)（視覺上縮小約 83%），0.5 秒 ease，強調選單是前景。', '點選單按鈕，選單從左側蓋上來，後面的頁面往後退、縮小並變暗。示範週期 {dur} 秒。', 'k4_scaleDown'),
  K4('D09', '#10 Scale up', '選單放大', 'Scale Up', '頁面滑開時，選單從後方放大浮上來', ['選單', '側欄', '景深'],
    '選單在底層起始 translateZ(-300px)（看起來較小、帶暗影），打開時頁面 translateX(var(--menu-w))、選單 translateZ(0) 回到原尺寸並淡去暗影，0.5 秒 ease。', '點選單按鈕，頁面往右滑開，底下的選單從小放大浮上來。示範週期 {dur} 秒。', 'k4_scaleUp'),
  K4('D10', '#11 Scale & rotate pusher', '縮退旋轉', 'Scale & Rotate Pusher', '頁面往後縮並轉一個角度，讓出空間給選單', ['選單', '側欄', '3D'],
    '容器 perspective: 1500px；選單在最上層由 translateX(-100%) 滑入；頁面 translate3d(100px, 0, -600px) rotateY(-20deg)，0.5 秒 ease，像把頁面卡片推到一旁。', '點選單按鈕，選單滑入，頁面往後縮小並向右轉開，像一張卡片被推到旁邊。示範週期 {dur} 秒。', 'k4_scaleRot'),
  K4('D11', '#12 Open door', '開門', 'Open Door', '頁面以右緣為門軸往內轉，選單從左側滑入', ['選單', '側欄', '3D'],
    '容器 perspective: 1500px；頁面 transform-origin: 100% 50%，打開時 rotateY(-10deg)；選單在最上層由 translateX(-100%) 滑到 0，0.5 秒 ease。', '點選單按鈕，頁面像一扇門以右邊為軸微微往內轉，選單同時從左側滑進來。示範週期 {dur} 秒。', 'k4_door'),
  K4('D12', '#13 Fall down', '從上落下', 'Fall Down', '頁面滑開後，選單從上方落下就位', ['選單', '側欄', '落下'],
    '選單在底層起始 translateY(-100%) 並帶暗影；打開時頁面 translateX(var(--menu-w))、選單 translateY(0)，transition-timing-function: ease-in-out、0.5 秒，暗影淡出。', '點選單按鈕，頁面往右滑開，選單從畫面上方直直落下到位。示範週期 {dur} 秒。', 'k4_fall'),
  K4('D13', '#14 Delayed 3D rotate', '延遲 3D 翻開', 'Delayed 3D Rotate', '頁面先移開，選單晚 0.1 秒以左緣為軸翻開', ['選單', '側欄', '3D'],
    '容器 perspective: 1500px、perspective-origin: 0 50%；選單在頁面內 translateX(-100%)、transform-origin: 0 50%、起始 rotateY(90deg)；打開時頁面 translateX(var(--menu-w))，選單 transition-delay: 0.1s、ease-in-out、0.5 秒轉回 rotateY(0)，像一張紙板晚一拍翻開。', '點選單按鈕，頁面先往右移開，選單晚一拍才以左緣為軸翻開攤平。示範週期 {dur} 秒。', 'k4_delayed'),
);
