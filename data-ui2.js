/* 第五批：@ai_yunon_ai「思わず触りたくなるUIアニメ48選」（UI MOTION 48）→ 互動 I49–I96
 * 與 I01–I48（Motion Prompt 對照版）同類別、不同群組；相近的條目在 near 欄標出。
 */
GROUPS.ui.push(
  ['btn', 'BUTTON', '按鈕與開關', '#5ee6c8'],
  ['card', 'CARD / LIST', '卡片與清單', '#8ad1ff'],
  ['form', 'FORM', '表單輸入', '#b49cff'],
  ['feedback', 'FEEDBACK', '進度與回饋', '#7bffb4'],
  ['page', 'NAVI / PAGE', '導覽與頁面', '#ffd36a'],
);
const UI2 = (id, group, zh, en, ja, desc, tags, motion, render, extra = {}) => ({ id, cat: 'ui', group, zh, en, ja, desc, tags, bg: extra.bg || 'd', near: extra.near,
  params: [...(extra.text ? [P.text(extra.text)] : []), { key: 'dur', label: '示範週期（秒）', type: 'range', def: extra.dur || 3, min: 1.5, max: 10, step: 0.5 }, ...(extra.params || []), P.c1(extra.c1 || C.mint), P.bg(extra.bg || 'd')], motion, render, srcText: '來源：@ai_yunon_ai「思わず触りたくなるUIアニメ48選」#' + String(+id.slice(1) - 48).padStart(2, '0') + '。本頁為 CSS/JS 重現版本，非原影片。' });

ENTRIES.push(
  /* ===== BUTTON 01–16 ===== */
  UI2('I49', 'btn', '波紋按鈕', 'Ripple Button', '波紋ボタン', '按下的瞬間漣漪擴散', ['按鈕', 'Material'], '膠囊形主色按鈕，游標點下的位置出現一個半透明白色圓從 scale(0) 放大到蓋過整顆按鈕並淡出（約 0.5 秒 ease-out），按鈕本身短暫 scale(0.97)；每 {dur} 秒點一次。', 'u2_ripple', { text: '開始', near: 'I37' }),
  UI2('I50', 'btn', '霓虹發光按鈕', 'Neon Glow Button', '発光ネオンボタン', '滑入時光沿邊緣跑，按下強烈發光', ['按鈕', '霓虹'], '深色膠囊按鈕，文字「{text}」有主色外光暈；滑鼠移入時一道光沿著邊框繞一圈（conic-gradient 旋轉的遮罩邊框，0.8 秒），按下時整顆亮度與光暈放大（box-shadow 0 0 2em）；週期 {dur} 秒。', 'u2_neon', { text: 'NEON' }),
  UI2('I51', 'btn', '液體切換開關', 'Liquid Toggle', '液体トグルスイッチ', '開關時圓鈕像液體一樣變形', ['開關', '表單'], '膠囊開關，圓鈕從左滑到右時先被拉長成橢圓（scaleX 1.4 / scaleY 0.8）再回彈成圓，軌道顏色灰→主色；關閉時反向；週期 {dur} 秒切一次。', 'u2_liquidToggle'),
  UI2('I52', 'btn', '磁吸滑入按鈕', 'Magnet Hover Button', 'マグネットホバーボタン', '按鈕被游標吸過去跟著走', ['按鈕', 'CTA'], '外框按鈕「{text}」，游標靠近時按鈕往游標方向偏移（偏移量 = 距離 × 0.3），游標繞著按鈕走按鈕就跟著晃；離開後以彈性 easing 回到原位；週期 {dur} 秒。', 'u2_magnet', { text: 'Hover me', near: 'I36' }),
  UI2('I53', 'btn', '3D 漂浮卡片', '3D Floating Card', '3Dフローティングカード', '傾斜、浮起、影子一啟動', ['卡片', '滑入'], '一張深色卡片（右上角有 PRO 標籤、左上一顆主色圓點），游標移入時卡片依游標位置 rotateX / rotateY 各 ±12°（perspective），同時 translateY(-8px) 浮起、底下影子變大變淡；游標離開回正；週期 {dur} 秒。', 'u2_card3d'),
  UI2('I54', 'btn', '彈跳 CTA 按鈕', 'Bounce CTA Button', 'バウンスCTAボタン', '按下壓扁、放開彈飛', ['按鈕', 'CTA'], '主色膠囊按鈕「{text}」，按下時 scale(0.9, 0.85) 壓扁（0.1 秒），放開後用 overshoot 彈回 scale(1.08) 再回 1，同時向上跳 6px；週期 {dur} 秒。', 'u2_bounceCta', { text: '立即試用 →' }),
  UI2('I55', 'btn', '史萊姆核取方塊', 'Slime Checkbox', 'スライムチェックボックス', '勾選時啵一下變形', ['表單', '可愛'], '圓角方形核取方塊與旁邊的標籤「我同意」，點選時方塊像果凍一樣先壓扁再拉長（scale(1.2,.8)→(.9,1.1)→1）同時底色由透明變主色、勾勾用 stroke-dashoffset 畫出；取消時反向；週期 {dur} 秒。', 'u2_slimeCheck'),
  UI2('I56', 'btn', '滑動高亮頁籤', 'Slide Highlight Tab', 'スライドハイライトタブ', '選取的高亮膠囊伸長後滑過去', ['導覽', '頁籤'], '一列四個圖示＋文字的頁籤（Home、Find、Like、Me），選取項目有主色膠囊底；切換時膠囊先往目標方向拉長（寬度變成兩個項目的距離）再收縮到新項目上，cubic-bezier(.2,.9,.3,1) 0.35 秒；週期 {dur} 秒換一個。', 'u2_slideTab', { near: 'I09' }),
  UI2('I57', 'btn', '漸層流動按鈕', 'Gradient Flow Button', 'グラデボタン', '漸層流動，滑入時掃過一道光', ['按鈕', 'CTA'], '膠囊按鈕「{text}」底色是主色到紫色的線性漸層，background-position 持續左右流動（background-size 200%，週期 {dur} 秒）；滑鼠移入時一道斜向白色光帶從左掃到右（0.6 秒）。', 'u2_gradBtn', { text: 'Get Started →' }),
  UI2('I58', 'btn', '快門按鈕', 'Shutter Button', 'シャッターボタン', '左右像快門一樣合上再打開，狀態改變', ['按鈕', '狀態'], '按鈕「送出」被按下後，兩片與底色相同的遮片從左右合上蓋住文字（0.25 秒），合上時文字換成「✓ 已完成」並改成綠色底，遮片再向兩側打開（0.25 秒）露出新狀態；週期 {dur} 秒。', 'u2_shutter'),
  UI2('I59', 'btn', '載入按鈕', 'Loading Button', 'ローディングボタン', '按下縮成圓圈轉，完成變回', ['按鈕', '送出'], '寬按鈕「送出」按下後寬度收縮成一個圓（0.3 秒），圓內出現旋轉的主色弧線，轉 1 秒後弧線變成打勾、圓再展開回按鈕並顯示「完成」；週期 {dur} 秒。', 'u2_loadingBtn', { near: 'I22' }),
  UI2('I60', 'btn', '反轉按鈕', 'Invert Button', '反転ボタン', '背景與文字顏色斜向反轉', ['按鈕', '滑入'], '主色底白字按鈕「{text}」，滑鼠移入時一個白色圓從游標進入點放大（scale 0→3，0.4 秒）填滿按鈕，文字變成主色；離開時圓縮回；週期 {dur} 秒。', 'u2_invert', { text: 'INVERT' }),
  UI2('I61', 'btn', '彈簧切換', 'Spring Toggle', 'スプリングトグル', '圓鈕像彈簧一樣衝過頭再回來', ['開關', '主題'], '深色開關，圓鈕上有月亮圖示；切換時圓鈕以彈性 easing（cubic-bezier(.3,1.6,.5,1)）滑到另一端、衝過頭再彈回，軌道同時換色、圖示換成太陽並旋轉 180°；週期 {dur} 秒。', 'u2_springToggle'),
  UI2('I62', 'btn', '喀答開關', 'Snap Switch', 'スナップスイッチ', '像搖頭開關一樣喀地切換', ['開關', '實體感'], '一個直立的搖頭開關（rocker），按下時上半翻下、下半翻上（rotateX 以中線為軸，steps 式瞬間切換加一點回彈），旁邊的 POWER 燈由暗變亮綠並顯示 ON；週期 {dur} 秒。', 'u2_snapSwitch'),
  UI2('I63', 'btn', '脈動按鈕', 'Pulse Button', 'パルスボタン', '同心波紋不停往外脈動', ['按鈕', '直播'], '膠囊按鈕「● LIVE」四周持續發出同心的方形圓角波紋（每 {dur}/2 秒一圈，從 scale(1) 放大到 scale(1.6) 並淡出，三圈錯開）；按鈕本身輕微 scale 1→1.04 呼吸。', 'u2_pulseBtn'),
  UI2('I64', 'btn', '能量環按鈕', 'Energy Ring Button', 'エナジーリングボタン', '長按蓄力，放開釋放', ['按鈕', '長按'], '圓形按鈕外圍有一圈進度環，長按時環從 0 畫到 360°（stroke-dashoffset，{dur}×0.5 秒）、外圈粒子點加速旋轉；放開時環閃一下白光並擴散一圈衝擊波後歸零；週期 {dur} 秒。', 'u2_energyRing'),

  /* ===== CARD / LIST 17–24 ===== */
  UI2('I65', 'card', '浮起卡片', 'Elevate Card', 'エレベートカード', '滑入浮起，操作鈕浮現', ['卡片', '滑入'], '一張上半是漸層圖片、下半是標題「Aurora Pass」的卡片，滑鼠移入時整張 translateY(-10px)、陰影加深，右下角滑出一個「詳細 →」小按鈕（從透明＋右移 8px 到定位）；離開時復原；週期 {dur} 秒。', 'u2_elevate', { near: 'I33' }),
  UI2('I66', 'card', '光邊卡片', 'Glow Edge Card', 'グローエッジカード', '追著游標的光照亮邊緣', ['卡片', '滑入'], '三張並排的圖示卡片（Speed / Quality / Global），游標移到哪張，那張的邊框出現一道跟著游標位置的主色光暈（radial-gradient 以游標座標為中心的遮罩邊框），卡片略微放大 1.03；週期 {dur} 秒輪流。', 'u2_glowEdge'),
  UI2('I67', 'card', '堆疊卡片展開', 'Stack Card Spread', 'スタックカード展開', '疊著的卡片扇形散開', ['卡片', '選擇'], '四張不同顏色的卡片疊在一起，點擊後以底部為軸扇形散開（rotate -24°、-8°、8°、24°，translateX 各自分開，cubic-bezier(.3,1.4,.5,1)），再點一次收回；週期 {dur} 秒。', 'u2_stackSpread'),
  UI2('I68', 'card', '翻轉卡片', 'Flip Card', 'フリップカード', '點擊正反面翻轉', ['卡片', '詳情'], '一張漸層卡片「FRONT」，點擊時繞 Y 軸翻 180°（perspective，backface-visibility hidden，0.6 秒 ease-in-out）露出背面「BACK 詳細內容放這裡」；再點翻回；週期 {dur} 秒。', 'u2_flipCard', { near: 'X48' }),
  UI2('I69', 'card', '滑動清單', 'Swipe List', 'スワイプリスト', '向左滑出操作按鈕', ['清單', '行動版'], '三列訊息清單，中間一列被向左滑動 96px，露出右側兩個方形操作鈕（釘選、完成）；停一下後滑回；用 translateX 與 cubic-bezier(.2,.9,.3,1)；週期 {dur} 秒。', 'u2_swipeList'),
  UI2('I70', 'card', '折疊手風琴', 'Fold Accordion', '折りたたみアコーディオン', '展開時內容跟著高度長出', ['FAQ', '內容'], '三列有圖示的 FAQ（配送說明、退換貨、付款方式），點第三列時它的內容區由高度 0 展開（grid-template-rows 0fr→1fr 0.3 秒），箭頭轉 180°；再點收合；週期 {dur} 秒。', 'u2_foldAcc', { near: 'I04' }),
  UI2('I71', 'card', '選單卡片擴張', 'Menu Card Expand', 'メニューカード拡張', '選到的卡片放大到滿版', ['卡片', '導覽'], '一張「Photo 整理與分享照片」的卡片，點擊後從原位放大到填滿整個容器（transform scale + translate，0.5 秒 cubic-bezier(.2,.9,.3,1)），內容跟著放大、右下出現「開啟」按鈕；停一下後縮回原位；週期 {dur} 秒。', 'u2_menuExpand'),
  UI2('I72', 'card', '通知卡片滑入', 'Notification Slide-in', '通知カードスライドイン', '通知彈進來一張張疊上去', ['通知', '回饋'], '三張通知卡片依序從右側彈入（translateX 120%→0 加一點 overshoot，各相隔 0.4 秒），後來的疊在上面、前面的往下擠（translateY）並略縮小變淡；最後整疊淡出；週期 {dur} 秒。', 'u2_notifStack', { near: 'I08' }),

  /* ===== FORM 25–32 ===== */
  UI2('I73', 'form', '聚焦輸入欄', 'Focus Input', 'フォーカス入力欄', '框線跑一圈亮起，文字打進去', ['表單', '輸入'], '圓角輸入欄，點擊聚焦時主色邊框從左上角沿邊繞一圈畫出（用 stroke-dashoffset 的 SVG 邊框，0.5 秒）並發出淡光暈，接著文字「hello@mail.com」逐字打入；週期 {dur} 秒。', 'u2_focusInput'),
  UI2('I74', 'form', '浮動標籤', 'Floating Label', 'フローティングラベル', '標籤浮到框線上方', ['表單', '輸入'], '輸入欄內原本有佔位文字「電子郵件」，聚焦時標籤縮小（scale 0.8）並上移到框線上方、顏色變主色、框線變主色（0.2 秒 ease-out），然後輸入文字；失焦且有內容時標籤留在上方；週期 {dur} 秒。', 'u2_floatLabel'),
  UI2('I75', 'form', '分段切換', 'Segment Switch', 'セグメント切替', '滑塊滑動，圖表跟著換', ['篩選', '圖表'], '三段膠囊「日／週／月」，主色滑塊滑到被點的段（0.3 秒 cubic-bezier(.2,.9,.3,1)），下方的長條圖每根高度同時變化（0.4 秒 ease-out）；週期 {dur} 秒換一段。', 'u2_segment', { near: 'I12' }),
  UI2('I76', 'form', '下拉展開', 'Dropdown Reveal', 'ドロップダウン展開', '清單一項項依序展開再選取', ['表單', '選擇'], '選擇欄「English ✓」點開後清單四個項目由上而下依序滑入（各延遲 50ms，translateY -6px + opacity），游標移到第二項變底色、點選後清單收起、欄位更新；週期 {dur} 秒。', 'u2_dropdown', { near: 'I05' }),
  UI2('I77', 'form', '步驟表單', 'Step Form', 'ステップフォーム', '按下一步，畫面滑到下一步', ['表單', '流程'], '上方三個步驟圓點連線，下方是表單內容；按「下一步」時目前的內容向左滑出、下一步的內容從右滑入（translateX，0.35 秒），上方圓點填滿主色並打勾、連線延伸；最後一步顯示「送信完了！」與大勾勾；週期 {dur} 秒。', 'u2_stepForm', { near: 'I20' }),
  UI2('I78', 'form', '單選波紋', 'Radio Ripple', 'ラジオボタン選択', '選取時伴隨波紋填入', ['表單', '選擇'], '三個方案的單選列（標準版 ¥0、進階版 ¥980、企業版 ¥2,980），點選時圓圈中心的主色點以 overshoot 彈出、同時一圈主色波紋從圓圈擴散淡出，整列底色微亮；週期 {dur} 秒換一個。', 'u2_radio'),
  UI2('I79', 'form', '密碼顯示切換', 'Password Toggle', 'パスワード表示切替', '點眼睛圖示，字元翻面顯示', ['表單', '密碼'], '密碼欄顯示「••••••••」，點右側眼睛圖示後每個字元依序繞 X 軸翻面（rotateX 90°→0，各延遲 40ms）變成「Pa55w0rd」，眼睛圖示切換為劃線；再點翻回；週期 {dur} 秒。', 'u2_pwToggle'),
  UI2('I80', 'form', '搜尋列展開', 'Search Bar Expand', 'サーチバー展開', '圖示展開成搜尋列，出現建議', ['導覽', '搜尋'], '一個圓形放大鏡圖示，點擊後向右展開成整條搜尋列（width 2.4em→100%，0.35 秒），輸入「motion」後下方三條建議（motion design、motion graphics、motion ui）依序滑入；週期 {dur} 秒。', 'u2_searchExpand'),

  /* ===== FEEDBACK 33–40 ===== */
  UI2('I81', 'feedback', '線性進度條', 'Linear Progress', 'リニアプログレスバー', '光帶在前方跑，進度往前伸', ['進度', '上傳'], '「上傳中」的細進度條，填色從 0 伸到 86%（ease-out，{dur}×0.6 秒），填色區表面有一道亮光帶不停從左掃到右（background-position 動畫），右側百分比數字同步跳動；週期 {dur} 秒。', 'u2_linearProg', { near: 'I31' }),
  UI2('I82', 'feedback', '環形進度', 'Circular Progress', 'サーキュラープログレス', '圓環畫出，中央數字增加', ['進度', '數據'], '一個主色圓環從 12 點方向順時針畫到 86%（SVG stroke-dashoffset，{dur}×0.6 秒 ease-out），環的末端有一顆亮點跟著走，中央數字 0→86 同步增加、底下寫 PERCENT；週期 {dur} 秒。', 'u2_circProg'),
  UI2('I83', 'feedback', '載入點', 'Loading Dots', 'ローディングドット', '點依序跳躍，或繞圈', ['載入', '等待'], '左邊三顆主色點依序上下跳（translateY -6px，各延遲 0.15 秒，週期 1 秒），右邊八顆點排成圓圈依序亮起像在繞圈（opacity 由 1 到 0.2 的拖尾，週期 1.2 秒）；底下分別寫 Please wait 與 Loading。', 'u2_loadingDots'),
  UI2('I84', 'feedback', '成功打勾', 'Success Check', '成功チェック演出', '圓圈畫出、勾勾畫出、撒出祝福粒子', ['回饋', '完成'], '一個綠色圓圈先用 stroke 畫出（0.4 秒），接著勾勾畫出（0.3 秒）並整體 scale 彈一下（1.15→1），同時從中心撒出十幾顆小粒子向外飛散淡出，底下文字「完成了！」淡入；週期 {dur} 秒。', 'u2_successCheck', { near: 'I22' }),
  UI2('I85', 'feedback', '錯誤抖動', 'Error Shake', 'エラーシェイク', '輸入錯誤時整欄左右抖一下', ['表單', '錯誤'], '密碼輸入欄按下「登入」後邊框變紅、欄位左右快速抖動（translateX ±6px，4 次，共 0.4 秒），右側出現紅色驚嘆號圖示，下方紅字「密碼不正確」淡入；週期 {dur} 秒。', 'u2_errorShake'),
  UI2('I86', 'feedback', '骨架載入', 'Skeleton Loading', 'スケルトンローディング', '光波掃過灰色占位，然後換成內容', ['載入', '卡片'], '一張卡片位置先是灰色的圓形頭像與三條長條占位，表面有一道斜向亮光不停從左掃到右（1.5 秒 linear）；{dur}×0.5 秒後占位淡出、真正內容淡入；週期 {dur} 秒。', 'u2_skeleton', { near: 'I21' }),
  UI2('I87', 'feedback', '計數徽章', 'Count-up Badge', 'カウントアップバッジ', '位數滾動往上加', ['數據', '社群'], '「FOLLOWERS」卡片，數字從 0 滾動到 12,480：每一位數像計數器滾輪一樣向上滾動（translateY 的數字條），高位先停、低位後停（{dur}×0.6 秒），右側 +24% 標籤彈出；週期 {dur} 秒。', 'u2_countBadge', { near: 'T29' }),
  UI2('I88', 'feedback', '強度計', 'Strength Meter', 'ストレングスメーター', '隨輸入長度，四格強度逐格點亮', ['表單', '密碼'], '密碼欄逐字輸入時，下方四格強度條依字數逐格點亮（紅→橙→黃→綠，各 0.2 秒），文字從「弱」變到「最強！」，最後出現綠色勾勾；週期 {dur} 秒。', 'u2_strength'),

  /* ===== NAVI / PAGE 41–48 ===== */
  UI2('I89', 'page', '底部導覽動畫', 'Bottom Nav Anim', 'ボトムナビアニメ', '選到的圖示浮起成主色圓鈕', ['導覽', '行動版'], '底部四個圖示的導覽列，被點選的圖示浮起（translateY -12px）成一顆主色圓形按鈕並帶陰影、底下出現文字標籤，前一個圖示落回；用 cubic-bezier(.3,1.4,.5,1)；週期 {dur} 秒換一個。', 'u2_bottomNav'),
  UI2('I90', 'page', '側邊選單展開', 'Side Menu Expand', 'サイドメニュー展開', '畫面被推開，選單依序排列', ['導覽', '選單'], '點擊左上角的 × 圖示，整個頁面縮小（scale 0.85）並往右推（translateX 40%），左側露出的空間裡四個選單項目（首頁、訊息、收藏、設定）依序滑入；再點收回；週期 {dur} 秒。', 'u2_sideMenu', { near: 'I02' }),
  UI2('I91', 'page', '模態彈入', 'Modal Pop-in', 'モーダルポップイン', '背景模糊，視窗彈出來', ['視窗', '確認'], '按下按鈕後背景加上 blur(6px) 與變暗，中央視窗從 scale(0.7) 透明用 overshoot 彈到 scale(1)（cubic-bezier(.3,1.4,.5,1) 0.35 秒），裡面是綠色勾勾與「註冊完成」；按 OK 後縮小淡出、背景清晰；週期 {dur} 秒。', 'u2_modalPop', { near: 'I01' }),
  UI2('I92', 'page', '吐司通知', 'Toast Notice', 'トースト通知', '由下浮出，計時後消失', ['通知', '回饋'], '畫面底部中央浮出一條深色膠囊通知「✓ 已儲存　復原」（translateY 120%→0 加一點 overshoot），停留 {dur}×0.5 秒（右側有倒數細線），然後向下滑出淡掉；週期 {dur} 秒。', 'u2_toast2', { near: 'I08' }),
  UI2('I93', 'page', '頁面轉場滑動', 'Page Slide Transition', 'ページ遷移スライド', '目前頁被推走，新頁滑入', ['導覽', '轉場'], '清單頁點一項後，整頁向左滑出（translateX -30% 並變暗），詳細頁從右側滑入（translateX 100%→0，0.4 秒 cubic-bezier(.2,.9,.3,1)），上方出現「← Detail」標題；停一下後反向回到清單；週期 {dur} 秒。', 'u2_pageSlide', { near: 'I44' }),
  UI2('I94', 'page', '捲動指示器', 'Scroll Indicator', 'スクロールインジケーター', '位置與進度看得見', ['捲動', '回饋'], '右側一條細軌道上有一截主色滑塊隨內容捲動往下移，旁邊的百分比數字跟著增加到 100%；內容區的卡片往上捲動；週期 {dur} 秒捲到底再回頂。', 'u2_scrollInd', { near: 'I31' }),
  UI2('I95', 'page', '輪播滑動', 'Carousel Slide', 'カルーセルスライド', '中央卡片換人，兩側縮小變暗', ['輪播', '卡片'], '三張卡片並排（Forest、Dusk、Aurora），中央那張放大且清楚，兩側縮小變暗；每 {dur}/2 秒整排向左滑一張，新的中央卡片放大、舊的縮小，底下圓點跟著換；用 0.5 秒 cubic-bezier(.2,.9,.3,1)。', 'u2_carousel', { near: 'I10' }),
  UI2('I96', 'page', '儀表板數字演出', 'Dashboard Numbers', 'ダッシュボード数字演出', '切換時所有元件連動', ['數據', '儀表板'], '上方「週間／月間」切換，切換時左側 REVENUE 數字滾動到新值、中間長條圖各根高度變化、右側圓環重新畫到新百分比（全部 0.6 秒 ease-out 同時進行）；週期 {dur} 秒切一次。', 'u2_dashboard'),
);

/* 補充：依序頂替的段落標題（使用者指定新增，2026-10-30） */
ENTRIES.push(Object.assign(UI('I97', 'scroll', '依序頂替標題', 'Stacked Sticky Headers', '', '每段標題釘在頂端，下一段標題推上來把它頂走', ['捲動', '清單', '通訊錄'], '',
  '每個段落包一個 <section>，段落標題 position: sticky; top: 0（頂端若有固定標題列則 top 等於其高度）；sticky 的範圍是自己的 section，所以下一段標題捲上來時會把上一個自然推出畫面，不需要 JS。標題底色不透明、z-index 高於內容；目前釘住的標題可加 0 1px 0 分隔線（用 IntersectionObserver 偵測 sentinel 加 class）。標題用 <h2>/<h3> 保持文件結構，螢幕閱讀器可用標題跳轉；側邊加 A–Z 快速索引時用 <nav> + 錨點連結。',
  '一份分段清單（例如通訊錄 A、B、C… 或年度 2024、2025、2026），每段上方有一條主色底的段落標題。往下捲時目前段落的標題釘在頂端；捲到下一段時，下一段的標題從下方推上來，把上一個標題往上頂出畫面後取而代之。示範週期 {dur} 秒。', 'u3_stackSticky', { dur: 6, text: '機關首長/秘書室/人事室/資訊室/政風室' }), { source: null, srcText: '設計中心補充：依序頂替的 sticky 段落標題（通訊錄、法規條文、大事記常用）。預覽是真正的 position: sticky。' }));
