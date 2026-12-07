/* 圖片提示詞頁與收藏網站頁。資料分別在 data-images.js（IMAGE_PROMPTS）與 sites.js（SITES）。
 * 提示詞的線上修改存在 localStorage（key：imgprompt:<id>），「還原原設定」刪掉該 key 即回到 data-images.js 的原文。
 */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, attrs = {}, kids = []) => {
    const n = document.createElement(tag);
    for (const k in attrs) {
      if (k === 'class') n.className = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else if (k === 'html') n.innerHTML = attrs[k];
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    }
    (Array.isArray(kids) ? kids : [kids]).forEach(c => c != null && n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
    return n;
  };
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (_) { } },
    del(k) { try { localStorage.removeItem(k); } catch (_) { } },
  };
  const copyText = (text, toast) => {
    const done = () => { if (toast) { toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1600); } };
    const fallback = () => { const ta = el('textarea', { style: 'position:fixed;opacity:0' }); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (_) { } ta.remove(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(fallback); else fallback();
  };
  /* 抽屜共用的對話框行為（動畫庫、圖片提示詞、資料版型三個抽屜都用）：
   * 開啟時背景設 inert（Tab 不會跑到後面），Esc 關閉，關閉後焦點回到開啟它的卡片。 */
  const Modal = (() => {
    let cur = null; // { d, close, opener }
    const bg = () => [document.querySelector('.app'), document.getElementById('pickbar')].filter(Boolean);
    const restore = opener => {
      if (!opener) return;
      let t = opener.isConnected ? opener : null;
      if (!t && opener.dataset && opener.dataset.id) t = document.querySelector(`[data-id="${CSS.escape(opener.dataset.id)}"]`);
      if (t) t.focus({ preventScroll: true });
    };
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && cur) { ev.preventDefault(); cur.close(); } });
    return {
      open(d, close, label) {
        if (cur && cur.d !== d) Modal.close(cur.d, false);
        const opener = cur ? cur.opener : (document.activeElement !== document.body ? document.activeElement : null);
        d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
        if (label) d.setAttribute('aria-label', label);
        bg().forEach(n => n.inert = true);
        cur = { d, close, opener };
      },
      close(d, refocus = true) {
        if (!cur || cur.d !== d) return;
        const { opener } = cur; cur = null;
        bg().forEach(n => n.inert = false);
        if (refocus) restore(opener);
      },
    };
  })();
  window.Modal = Modal;
  const chips = (cats, current, onPick) => {
    const wrap = el('div', { class: 'chips' });
    ['全部', ...cats].forEach(c => wrap.appendChild(el('button', { class: 'chip', 'aria-pressed': String((c === '全部' && !current) || c === current), text: c, onclick: () => onPick(c === '全部' ? '' : c) })));
    return wrap;
  };

  /* 左欄（非動畫庫分頁）：搜尋＋篩選統一放左邊，與動畫庫同一套操作 */
  const chipsN = (opts, current, onPick) => {
    const wrap = el('div', { class: 'chips' });
    opts.forEach(([v, label, n]) => { const b = el('button', { class: 'chip', type: 'button', 'aria-pressed': String(v === current), onclick: () => onPick(v) }); b.append(document.createTextNode(label)); if (n != null) b.appendChild(el('span', { class: 'n', text: String(n) })); wrap.appendChild(b); });
    return wrap;
  };
  const sideAlt = (placeholder, label, qv, onQ, sections) => {
    const box = $('#side-alt'); const had = box.querySelector('.search'); const focused = had && document.activeElement === had;
    const wasOpen = !!box.querySelector('.side-panel.open'); box.innerHTML = '';
    const inp = el('input', { class: 'search', type: 'search', placeholder, 'aria-label': label, oninput: ev => onQ(ev.target.value) }); inp.value = qv;
    const panel = el('div', { class: 'side-panel' + (wasOpen ? ' open' : ''), id: 'side-alt-panel' });
    const tg = el('button', { class: 'btn filter-toggle', type: 'button', 'aria-expanded': String(wasOpen), 'aria-controls': 'side-alt-panel', text: '篩選', onclick: () => { const o = panel.classList.toggle('open'); tg.setAttribute('aria-expanded', String(o)); } });
    sections.forEach(([t, node]) => { if (node) panel.append(el('h3', { text: t }), node); });
    box.append(el('div', { class: 'side-top' }, [inp, tg]), panel);
    if (focused) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  };
  /* 排序：預設由新到舊（加入日期新→舊，同一天後加的在前）；另一個選項是原本的編號／分類順序。選擇記在瀏覽器。 */
  const sortGet = k => { try { return localStorage.getItem('sort-' + k) || 'new'; } catch (_) { return 'new'; } };
  const sortSet = (k, v) => { try { localStorage.setItem('sort-' + k, v); } catch (_) { } };
  const sortList = (list, all, mode, dateOf) => { if (mode !== 'new') return list; const idx = new Map(all.map((x, i) => [x, i])); return list.slice().sort((a, b) => (dateOf(b) || '').localeCompare(dateOf(a) || '') || idx.get(b) - idx.get(a)); };
  const sortChips = (mode, label, onPick) => chipsN([['new', '最新加入'], ['default', label]], mode, onPick);
  const countOpts = (all, keyOf, cur) => [['', '全部', all.length], ...[...new Set(all.map(keyOf))].map(c => [c, c, all.filter(x => keyOf(x) === c).length])];

  /* ---------- 圖片提示詞 ---------- */
  const ImageTab = (() => {
    let built = false, cat = '', q = '', sort = sortGet('img');
    const key = id => 'imgprompt:' + id;
    const current = e => { const v = store.get(key(e.id)); return v == null ? e.prompt : v; };
    const edited = e => store.get(key(e.id)) != null;

    function build() {
      const root = $('#view-img'); root.innerHTML = '';
      const cats = [...new Set(IMAGE_PROMPTS.map(e => e.cat))];
      const head = el('div', { class: 'pagehead' }, [
        el('div', {}, [el('h2', { text: '圖片提示詞資料庫' })]),
      ]);
      const grid = el('div', { class: 'grid img-grid', id: 'igrid' });
      root.append(head, grid); // 攝影與光影詞彙區塊已依使用者要求移除（2026-12-02）；buildPhoto() 與 data-photo.js 保留以便還原
      built = true; side();
      renderGrid();
    }
    let qRaw = '';
    function side() { sideAlt('搜尋標題或提示詞內容…', '搜尋圖片提示詞', qRaw, v => { qRaw = v; q = v.trim().toLowerCase(); renderGrid(); }, [['分類', chipsN(countOpts(IMAGE_PROMPTS, e => e.cat), cat, c => { cat = c; side(); renderGrid(); })], ['排序', sortChips(sort, '依編號', v => { sort = v; sortSet('img', v); side(); renderGrid(); })]]); }
    /* 攝影與光影詞彙：點選拼成一段可貼進圖片提示詞的英文片語 */
    const chosen = new Set();
    function buildPhoto() {
      const box = el('details', { class: 'photo-box' });
      box.appendChild(el('summary', {}, [el('b', { text: '攝影與光影詞彙' }), el('span', { class: 'hint', text: '24 個通用名詞：點選拼成提示詞片語，貼進任何圖片提示詞的風格段落。名稱對照 Motion Prompt photo 包。' })]));
      const out = el('textarea', { class: 'prompt', id: 'photo-out', spellcheck: 'false', 'aria-label': '選到的攝影詞彙', placeholder: '點下面的詞，會在這裡拼成英文片語…', style: 'min-height:4.5rem' });
      const toast = el('span', { class: 'toast', text: '已複製' });
      const sync = () => { out.value = PHOTO_TERMS.filter(t => chosen.has(t.id)).map(t => t.prompt).join(', '); };
      PHOTO_GROUPS.forEach(([g, label]) => {
        const row = el('div', { class: 'photo-row' }, el('h4', { text: label }));
        const chips = el('div', { class: 'chips' });
        PHOTO_TERMS.filter(t => t.group === g).forEach(t => {
          const c = el('button', { class: 'chip photo-chip', 'aria-pressed': 'false', title: `${t.en}｜${t.def}\n用在：${t.use}`, onclick: () => { chosen.has(t.id) ? chosen.delete(t.id) : chosen.add(t.id); c.setAttribute('aria-pressed', String(chosen.has(t.id))); sync(); } }, [el('b', { text: t.zh }), el('span', { text: ' ' + t.en })]);
          chips.appendChild(c);
        });
        row.appendChild(chips); box.appendChild(row);
      });
      const dl = el('div', { class: 'photo-defs' }, PHOTO_TERMS.map(t => el('div', { class: 'photo-def' }, [el('b', { text: `${t.zh} ${t.en}` }), el('span', { text: `（${t.ja}）${t.def} 用在：${t.use}` })])));
      const defsWrap = el('details', { class: 'photo-defs-wrap' }, [el('summary', { text: '看全部定義' }), dl]);
      box.append(out, el('div', { class: 'actions' }, [el('button', { class: 'btn primary', text: '複製片語', onclick: () => copyText(out.value, toast) }), el('button', { class: 'btn', text: '清除', onclick: () => { chosen.clear(); box.querySelectorAll('.photo-chip').forEach(c => c.setAttribute('aria-pressed', 'false')); sync(); } }), toast]), defsWrap);
      return box;
    }
    function renderGrid() {
      const grid = $('#igrid'); if (!grid) return; grid.innerHTML = '';
      const list = sortList(IMAGE_PROMPTS.filter(e => (!cat || e.cat === cat) && (!q || (e.title + ' ' + e.prompt).toLowerCase().includes(q))), IMAGE_PROMPTS, sort, e => e.added || '2026-08-25');
      if (!list.length) { grid.appendChild(el('div', { class: 'empty', text: '沒有符合的提示詞' })); return; }
      list.forEach(e => {
        const card = el('button', { class: 'card icard', type: 'button', onclick: () => open(e), 'aria-label': e.title, 'data-id': 'img-' + e.id });
        const th = el('div', { class: 'thumb' }, el('img', { src: e.thumb, alt: '', loading: 'lazy' }));
        const meta = el('div', { class: 'meta' }, [el('span', { class: 'id', text: e.id }), el('span', { class: 'name', text: e.title }), edited(e) ? el('span', { class: 'tag edited', text: '已修改' }) : null]);
        const desc = el('p', { class: 'desc', text: current(e).replace(/\s+/g, ' ').slice(0, 90) + '…' });
        card.append(th, meta, el('div', { class: 'tags' }, el('span', { class: 'tag', text: e.cat })), desc);
        grid.appendChild(card);
      });
    }
    function open(e) {
      const d = $('#idrawer'), scrim = $('#scrim');
      d.innerHTML = '';
      const ta = el('textarea', { class: 'prompt', spellcheck: 'false', 'aria-label': '提示詞', style: 'min-height:18rem' });
      ta.value = current(e);
      const toast = el('span', { class: 'toast', text: '已複製' });
      const state = el('span', { class: 'hint', text: edited(e) ? '已修改（存在此瀏覽器）' : '原始版本' });
      const setState = () => { state.textContent = edited(e) ? '已修改（存在此瀏覽器）' : '原始版本'; };
      ta.addEventListener('input', () => { if (ta.value === e.prompt) store.del(key(e.id)); else store.set(key(e.id), ta.value); setState(); });
      const close = () => { d.classList.remove('open'); scrim.classList.remove('show'); renderGrid(); Modal.close(d); };
      d.append(
        el('div', { class: 'head' }, [
          el('div', {}, [el('h2', { text: e.title }), el('div', { class: 'sub' }, [el('span', { class: 'id', text: e.id + ' · ' + e.cat })])]),
          el('button', { class: 'iconbtn', 'aria-label': '關閉', text: '✕', onclick: close }),
        ]),
        el('div', { class: 'bigthumb' }, el('img', { src: e.thumb, alt: e.title + ' 範例圖' })),
        el('div', { class: 'sec' }, [
          el('h3', {}, ['提示詞 ', state]),
          ta,
          el('div', { class: 'actions' }, [
            el('button', { class: 'btn primary', text: '複製提示詞', onclick: () => copyText(ta.value, toast) }),
            el('button', { class: 'btn', text: '還原原設定', title: '回到 Notion 的原始提示詞', onclick: () => { store.del(key(e.id)); ta.value = e.prompt; setState(); } }),
            toast,
          ]),
        ]),
        el('div', { class: 'source' }, [el('a', { href: e.notion, target: '_blank', rel: 'noopener', text: '在 Notion 打開原頁 ↗' })]),
      );
      Modal.open(d, close, e.title);
      d.classList.add('open'); scrim.classList.add('show');
      scrim.onclick = close;
      $('.iconbtn', d).focus();
    }
    return { build: () => built ? (side(), renderGrid()) : build() };
  })();

  /* ---------- 收藏網站 ---------- */
  const SitesTab = (() => {
    let built = false, cat = '', q = '', sort = sortGet('sites');
    const hue = s => { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h % 360; };
    const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (_) { return u; } };
    const autoThumb = s => {
      const h = hue(s.url), hn = host(s.url);
      return el('div', { class: 'thumb auto', style: `--h:${h}` }, [el('span', { class: 'initial', text: (s.title || hn)[0].toUpperCase() }), el('span', { class: 'host', text: hn })]);
    };
    function build() {
      const root = $('#view-sites'); root.innerHTML = '';
      const cats = [...new Set(SITES.map(s => s.cat))];
      root.appendChild(el('div', { class: 'pagehead' }, el('div', {}, [el('h2', { text: '收藏網站' })])));
      const grid = el('div', { class: 'grid sites-grid', id: 'sgrid' });
      root.append(grid); built = true; side(); renderGrid();
    }
    let qRaw = '';
    function side() { sideAlt('搜尋標題、介紹或網址…', '搜尋收藏網站', qRaw, v => { qRaw = v; q = v.trim().toLowerCase(); renderGrid(); }, [['分類', chipsN(countOpts(SITES, s => s.cat), cat, c => { cat = c; side(); renderGrid(); })], ['排序', sortChips(sort, '原本順序', v => { sort = v; sortSet('sites', v); side(); renderGrid(); })]]); }
    function renderGrid() {
      const grid = $('#sgrid'); if (!grid) return; grid.innerHTML = '';
      const list = sortList(SITES.filter(s => (!cat || s.cat === cat) && (!q || (s.title + ' ' + [].concat(s.intro).join(' ') + ' ' + s.url).toLowerCase().includes(q))), SITES, sort, s => s.added);
      if (!list.length) { grid.appendChild(el('div', { class: 'empty', text: '沒有符合的網站' })); return; }
      list.forEach(s => {
        const card = el('article', { class: 'card scard' });
        const link = el('a', { class: 'thumbwrap', href: s.url, target: '_blank', rel: 'noopener', 'aria-label': s.title + '（另開新視窗）' }, s.thumb ? el('div', { class: 'thumb' }, el('img', { src: s.thumb, alt: '', loading: 'lazy' })) : autoThumb(s));
        const meta = el('div', { class: 'meta' }, [el('a', { class: 'name', href: s.url, target: '_blank', rel: 'noopener', text: s.title }), el('span', { class: 'en', text: host(s.url) })]);
        card.append(link, meta, el('div', { class: 'tags' }, el('span', { class: 'tag', text: s.cat })), (Array.isArray(s.intro) ? el('ul', { class: 'desc sdesc' }, s.intro.map(t => el('li', { class: t.startsWith('注意：') ? 'warn' : '', text: t.replace(/^注意：/, '') }))) : el('p', { class: 'desc', text: s.intro })));
        grid.appendChild(card);
      });
    }
    return { build: () => built ? (side(), renderGrid()) : build() };
  })();

  /* ---------- 資料版型 100 選 ---------- */
  const LayoutTab = (() => {
    let built = false, grp = '', q = '', sort = sortGet('layout');
    /* 輸出格式：[代碼, 名稱, 版面怎麼做, 動態怎麼做] */
    const FORMATS = [
      ['pptx', 'PowerPoint（.pptx）', '輸出 PowerPoint 檔，16:9（13.33×7.5 英吋）。所有文字、圖案、圖表都用原生可編輯物件（文字框、圖案、圖表），不要把整頁貼成圖片；用投影片母片的佈局與主題色；字型用 Microsoft JhengHei 或 Noto Sans TC。', '動態用「動畫」窗格設定：依下面的出現順序對每個物件加「進入」效果（淡出、浮入、擦去、縮放），第一個設「按一下」、其餘設「接續前動畫」並用「延遲」做錯開；圖表用「依數列／依類別」逐一出現；數字滾動用多個文字框接續淡入模擬，或註明「此處建議手動用計數器外掛」。'],
      ['gslides', 'Google Slides', '輸出 Google Slides（16:9），物件都用原生文字框、圖案與圖表（可連結 Google Sheets），套用主題色與字型（Noto Sans TC）。', '動態用右側「動態效果」面板：選取物件 → 新增動畫，效果選「淡入」「由下飛入」「放大」，開始條件第一個「按一下」、其餘「在前一個之後」，依下面的順序排列；圖表無法逐段出現時改用疊放多張圖片依序淡入。'],
      ['keynote', 'Keynote', '輸出 Keynote 檔（寬螢幕 16:9），用原生文字、圖案與圖表物件，套用主題；字型 PingFang TC。', '動態用「動畫 → 建立進入」：依下面的順序設定每個物件的 Build In（淡入、移入、縮放、擦除），用「建立順序」面板排序，第一個「按一下」、其餘「與上一個建立同時／之後」加延遲；圖表用「依數列」或「依組合」逐段建立；大數字可用「神奇移動」做兩張投影片之間的變化。'],
      ['figma', 'Figma Slides', '輸出 Figma Slides（1920×1080），用 Auto layout 與元件排版，顏色與字型用變數（variables）；每個會動的元素是獨立圖層並命名。', '動態用 Figma Slides 的物件動畫（Object animations）：依下面的順序對每個圖層設定「出現」動畫（Fade in、Slide in、Scale），用順序與延遲做錯開；需要形狀變化或數字變化的用兩張投影片 + Smart animate。'],
      ['html', 'HTML + CSS（網頁簡報頁、可轉 PDF）', '輸出單一 HTML 檔，畫面 1920×1080（16:9，用 vw 單位縮放），字型 Noto Sans TC，顏色與字級用 CSS 變數放在最上面；可直接截圖或列印成 PDF。', '動態用 CSS @keyframes 與 animation-delay 做錯開（每個元素一個 class，--i 變數算延遲），數字滾動與圖表長出用少量原生 JS（requestAnimationFrame）；支援 prefers-reduced-motion（偏好減少動態時直接顯示結束狀態）；需要「按一下才出現」時用 data-step 與鍵盤 → 鍵逐步揭露。'],
      ['hyui', '網頁區塊（HyUI）', '輸出可放進網頁的一個區塊（section），RWD、尺寸用 em / %，依 HyUI 的寫法（樣式放 scss/pages/_頁面.scss、沿用 _variable.scss 的色票與 mixin），通過無障礙 AA（對比、焦點、語意標籤）。', '動態用 CSS transition / keyframes，以 IntersectionObserver 在區塊捲入視窗時觸發一次，stagger 用 --i 變數；裝飾動畫 aria-hidden，數字滾動結束後才更新可讀文字；支援 prefers-reduced-motion。'],
      ['canva', 'Canva', '輸出 Canva 簡報（16:9），用 Canva 的文字、元素與圖表工具排版，套用品牌套件的顏色與字型。', '動態用 Canva 的「動畫」：整頁動畫選「依序」「上升」或「淡入」，個別元素可在選取後設定動畫與時間軸順序；圖表用「圖表動畫」選項。'],
      ['info', '直式資訊圖表（靜態）', '輸出一張直式資訊圖表（1080×1350，社群用；或 A4 直式），單檔 HTML + CSS 或 PNG，不需要動態。', ''],
      ['doc', '文件示意圖（靜態）', '輸出文件內嵌用的一張示意圖（寬 1600px、高度依內容），白底、線條與字清楚、適合印刷；SVG 或 PNG，不需要動態。', ''],
    ];
    const MOTIONS = [
      ['seq', '依序進場（預設）', '所有元素依閱讀順序自動逐一進入、彼此錯開，整頁 2～3 秒內完成，之後靜止。'],
      ['build', '分段揭露（講到才出現）', '先只顯示標題與框架，其餘區塊依講解順序一次出現一個（按一下、或鍵盤 →），每次出現用下面指定的進場效果；已講過的區塊不消失但可降到 70% 透明。'],
      ['data', '數據演出', '數字從 0 滾動到目標值（1 秒，ease-out，千分位保持）、長條與折線從基線長出或畫出（1 秒）、比例圖順時針畫出；文字類元素用 0.3 秒淡入帶過，讓數據當主角。'],
      ['focus', '聚焦強調', '所有元素先以 40% 透明淡入當底，再依順序逐一提高到 100% 並放大 1.03 倍強調當前元素（每個停 1 秒），講完的降回 60%；適合逐點講解。'],
      ['none', '不要動態', '靜態版面，不加任何動畫。'],
    ];
    /* 節奏 → 預覽的錯開間隔（秒） */
    const STAG = { seq: .15, build: .7, data: .22, focus: .45, none: 0 };
    /* 進場效果：[代碼, 名稱, 說明, 各工具的做法, 單一元素時長] */
    const EFFECTS = [
      ['rise', '上浮', '元素從下方 20px 淡入上移，最通用的簡報進場', { pptx: '進入效果「浮入」（Float In，方向：向上），期間 0.5 秒', gslides: '「從下方飛入」（Fly in from bottom），速度調到快（約 0.4 秒）', keynote: 'Build In「移入」（Move In，方向：從下到上，距離調短），0.5 秒', figma: 'Slide in（從下方，距離 20px）＋ Fade，0.5 秒', canva: '元素動畫「上升」（Rise）', html: 'opacity 0→1 ＋ translateY(20px→0)，0.5s' }, .5],
      ['fade', '淡入', '元素從透明慢慢出現、不位移；最穩重，適合文字多的頁面', { pptx: '進入效果「淡出」（Fade），0.5 秒', gslides: '「淡入」（Fade in）', keynote: 'Build In「溶解」（Dissolve）', figma: 'Dissolve／Fade in', canva: '元素動畫「淡入」（Fade）', html: 'opacity 0→1，0.5s' }, .5],
      ['fly', '側邊飛入', '從左側滑入；適合時間軸、流程、由左到右閱讀的版型', { pptx: '進入效果「飛入」（Fly In，方向：從左），期間 0.5 秒並開啟「平滑結束」', gslides: '「從左側飛入」（Fly in from left）', keynote: 'Build In「移入」（Move In，從左到右）', figma: 'Slide in（從左）', canva: '元素動畫「平移」（Pan）', html: 'opacity ＋ translateX(-40px→0)，0.5s' }, .5],
      ['wipe', '擦去', '由左向右揭開，像畫出來；適合長條圖、折線、時間軸、箭頭與連接線', { pptx: '進入效果「擦去」（Wipe，方向：從左）；圖表在「效果選項」選「依類別」讓每根長條分開長出', gslides: 'Google Slides 沒有擦去：長條改成分開的圖案逐一「從左側飛入」，或整張圖用「淡入」', keynote: 'Build In「擦拭」（Wipe，從左到右）；圖表選「依數列」或「依資料點」', figma: '圖層外包一個遮罩框，用 Smart animate 讓遮罩寬度從 0 變到全寬', canva: '元素動畫「擦除」（Wipe）；圖表用內建圖表動畫', html: 'clip-path: inset(0 100% 0 0) → inset(0)，0.6s；折線用 stroke-dashoffset' }, .6],
      ['zoom', '縮放', '從 80% 放大淡入；適合中心構圖、單一大數字、圖示格', { pptx: '進入效果「縮放」（Zoom，物件中心）', gslides: '「放大」（Zoom in）', keynote: 'Build In「縮放」（Scale，由小到大）', figma: 'Scale in（80% → 100%）', canva: '元素動畫「縮放」（Zoom）', html: 'opacity ＋ scale(.8→1)，transform-origin 置中，0.5s' }, .5],
      ['pop', '彈出', '放大到略超過再回彈，活潑；只用在小元素（圖示、標籤、數字），不要用在整段文字', { pptx: '進入效果「彈跳」（Bounce）；或「縮放」再接強調效果「脈衝」（Pulse）', gslides: 'Google Slides 沒有回彈：用「放大」（Zoom in）並把速度調快', keynote: 'Build In「彈出」（Pop）', figma: 'Scale in，easing 選 Spring（Bouncy）', canva: '元素動畫「流行」（Pop）或「彈跳」', html: 'scale(.3→1.08→1)，cubic-bezier(.3,1.5,.5,1)，0.55s' }, .55],
      ['blur', '模糊對焦', '從模糊變清楚；安靜、高級，適合標題頁、引言、品牌頁', { pptx: 'PowerPoint 沒有模糊進入：用「淡出」（Fade）並把期間拉到 0.8 秒；要真的模糊可先做一張模糊圖片疊在上面交錯淡出', gslides: 'Google Slides 不支援模糊：改用「淡入」', keynote: 'Build In「模糊」（Blur）', figma: '圖層先加 Layer blur 8，用 Smart animate 變成 0，同時 Dissolve', canva: '元素動畫「模糊」（Blur）', html: 'opacity ＋ filter: blur(8px→0)，0.7s' }, .7],
    ];
    /* 換頁轉場：[代碼, 名稱, 各工具的做法] */
    const TRANS = [
      ['none', '不指定', null],
      ['fade', '淡出淡入（最安全）', { pptx: '轉場「淡出」（Fade），期間 0.5 秒', gslides: '轉場「溶解」（Dissolve）', keynote: '轉場「溶解」（Dissolve）', figma: '頁面轉場 Dissolve', canva: '頁面轉場「溶解」（Dissolve）', html: '整頁 opacity 交叉淡化 0.4s' }],
      ['push', '推入', { pptx: '轉場「推入」（Push，從右）', gslides: '轉場「從右側滑入」（Slide from right）', keynote: '轉場「推入」（Push）', figma: '頁面轉場 Push／Slide', canva: '頁面轉場「滑動」（Slide）', html: '新頁 translateX(100%→0)、舊頁 translateX(0→-30%)，0.5s' }],
      ['morph', '平滑變形（前後兩頁同一物件連續移動）', { pptx: '轉場「轉化」（Morph）：前後兩頁相同的物件要用同一個名稱（在「選取窗格」把名稱前面加 !! 可強制配對）', gslides: 'Google Slides 沒有變形轉場：改用「溶解」，並讓兩頁共用的物件放在同一位置', keynote: '轉場「神奇移動」（Magic Move）：前後兩頁複製同一物件再改位置與大小', figma: '頁面轉場 Smart animate：兩頁的圖層名稱一致', canva: '頁面轉場「比對並移動」（Match & Move）', html: 'View Transitions API：共用元素設同一個 view-transition-name' }],
    ];
    const toolKey = f => ({ hyui: 'html' })[f] || f;
    const thumb = (e, cls = 'lthumb') => { const d = el('div', { class: 'thumb ' + cls }); d.innerHTML = LAYOUT_SVG(e.n); return d; };
    function build() {
      const root = $('#view-layout'); root.innerHTML = '';
      const head = el('div', { class: 'pagehead' }, [el('div', {}, [el('h2', { text: '資料版型 100 選' })])]);
      const grid = el('div', { class: 'grid layout-grid', id: 'lgrid' });
      root.append(head, grid); built = true; side(); renderGrid();
    }
    let qRaw = '';
    function side() { sideAlt('搜尋版型名稱、用途…', '搜尋版型', qRaw, v => { qRaw = v; q = v.trim().toLowerCase(); renderGrid(); }, [['分類', chipsN([['', '全部', LAYOUTS.length], ...LAYOUT_GROUPS.map(([k, zh, en]) => [k, zh, LAYOUTS.filter(x => x.group === k).length])], grp, k => { grp = k; side(); renderGrid(); })], ['排序', sortChips(sort, '依編號', v => { sort = v; sortSet('layout', v); side(); renderGrid(); })]]); }
    function renderGrid() {
      const grid = $('#lgrid'); if (!grid) return; grid.innerHTML = '';
      const list = sortList(LAYOUTS.filter(e => (!grp || e.group === grp) && (!q || (e.zh + ' ' + e.desc + ' ' + e.use + ' ' + e.layout).toLowerCase().includes(q))), LAYOUTS, sort, e => e.added || '2026-10-26');
      if (!list.length) { grid.appendChild(el('div', { class: 'empty', text: '沒有符合的版型' })); return; }
      list.forEach(e => {
        const g = LAYOUT_GROUPS.find(x => x[0] === e.group);
        const card = el('button', { class: 'card icard lcard', type: 'button', onclick: () => open(e), 'aria-label': e.zh, 'data-id': 'lay-' + e.n });
        const hov = () => { const t = card.querySelector('.lthumb'); t.classList.remove('play'); void t.offsetWidth; t.classList.add('play'); };
        card.addEventListener('pointerenter', hov); card.addEventListener('focus', hov);
        card.append(thumb(e), el('div', { class: 'meta' }, [el('span', { class: 'id', text: String(e.n).padStart(2, '0') }), el('span', { class: 'name', text: e.zh })]), el('p', { class: 'desc', text: e.desc }), el('div', { class: 'tags' }, [el('span', { class: 'tag grp', text: g[1] }), ...(e.use ? e.use.split('、').map(u => el('span', { class: 'tag', text: u })) : [])]));
        grid.appendChild(card);
      });
    }
    const buildPrompt = (e, content, fmt, mo, extra, fx = 'rise', tr = 'none') => {
      const F = FORMATS.find(x => x[0] === fmt) || FORMATS[0], M = MOTIONS.find(x => x[0] === mo) || MOTIONS[0], g = LAYOUT_GROUPS.find(x => x[0] === e.group);
      const X = EFFECTS.find(x => x[0] === fx) || EFFECTS[0], T = TRANS.find(x => x[0] === tr) || TRANS[0], tk = toolKey(fmt);
      const stat = !F[3] || mo === 'none';
      const L = [`請用「${e.zh}」這種版型做一頁內容，輸出成 ${F[1]}。`, '', `【版型】${e.desc}（${g[1]}）。`, `【版面結構】${e.layout}`, '', `【內容】${content.trim() || '（請把要放進去的標題、數字、條列、圖片說明貼在這裡；沒給的地方請用合理的占位內容並標示為範例）'}`, '', `【輸出】${F[2]}`];
      if (!stat) { L.push('', `【動態節奏】${M[1].replace('（預設）', '')}：${M[2]}`, `【進場效果】${X[1]}：${X[2]}。所有元素統一用這個效果（數據演出模式下，圖表本身照節奏的長出方式）。在 ${F[1]} 裡用：${X[3][tk] || X[3].html}。`, `【時間】每個元素 ${X[4]} 秒，依序錯開 ${STAG[mo] || .15} 秒${mo === 'build' ? '（分段揭露時是按一下才出現，不用自動錯開）' : ''}；第一個元素${fmt === 'pptx' || fmt === 'gslides' || fmt === 'keynote' ? '「按一下」或「隨上一頁之後」開始，其餘「接續前動畫／在前一個之後」' : '在頁面出現後 0.2 秒開始'}。`, `【這個版型的元素出現順序】${e.motion}（這裡只看先後順序；效果以【進場效果】為準，除非是數據演出）`, ...(T[2] ? [`【換頁轉場】${T[1]}：${T[2][tk] || T[2].html}。`] : []), `【在 ${F[1]} 裡怎麼設定】${F[3]}`, '【動態通則】一頁的動態總長 2～4 秒，之後畫面靜止；同一頁只用一種進場方式（不要每個元素一種效果）；easing 用 ease-out 或 cubic-bezier(.2,.9,.3,1)，不用彈跳除非版型本身是活潑風格；閃爍不超過每秒 3 次；動態只是幫助閱讀順序，拿掉動態版面也要成立。'); }
      else L.push('', '【動態】不需要動態，輸出靜態版面。');
      if (extra.trim()) L.push('', `【其他要求】${extra.trim()}`);
      L.push('', '【固定要求】先照上面的結構排，不要自己加結構；字級層級至少三級（標題、副標、內文）；配色只用主色、深色、淺灰三種，圖表用同一組色；留白要夠，不要把版面塞滿；完成後列出你放了哪些占位內容與你調整過的地方。');
      return L.join('\n');
    };
    function open(e) {
      const d = $('#idrawer'), scrim = $('#scrim'); d.innerHTML = '';
      const g = LAYOUT_GROUPS.find(x => x[0] === e.group);
      const prev = thumb(e, 'lbig'); let loopT; const replay = () => { prev.classList.remove('play'); void prev.offsetWidth; prev.classList.add('play'); };
      const loopCb = el('input', { type: 'checkbox', id: 'lay-loop' }); const nEl = prev.querySelectorAll('svg>g').length;
      const setLoop = () => { clearInterval(loopT); if (loopCb.checked) loopT = setInterval(replay, Math.max(2.5, nEl * parseFloat(prev.style.getPropertyValue('--st') || .15) + 2) * 1000); };
      loopCb.addEventListener('change', setLoop);
      const content = el('textarea', { class: 'prompt', spellcheck: 'false', 'aria-label': '要放進版型的內容', placeholder: '把要放進去的標題、數字、條列、圖片說明貼在這裡（可留空）', style: 'min-height:6.5rem' });
      const extra = el('input', { class: 'search', type: 'text', placeholder: '其他要求（選填）：品牌色、語言、字型、張數…', 'aria-label': '其他要求', style: 'width:100%' });
      const fsel = el('select', { 'aria-label': '輸出格式', id: 'lay-fmt' }, FORMATS.map(([v, l]) => el('option', { value: v, text: l })));
      const msel = el('select', { 'aria-label': '動態節奏', id: 'lay-mo' }, MOTIONS.map(([v, l]) => el('option', { value: v, text: l })));
      const xsel = el('select', { 'aria-label': '進場效果', id: 'lay-fx' }, EFFECTS.map(([v, l, d]) => el('option', { value: v, text: `${l}　${d.split('；')[0].split('，')[0]}` })));
      const tsel = el('select', { 'aria-label': '換頁轉場', id: 'lay-tr' }, TRANS.map(([v, l]) => el('option', { value: v, text: l })));
      try { fsel.value = localStorage.getItem('lay-fmt') || 'pptx'; msel.value = localStorage.getItem('lay-mo') || 'seq'; xsel.value = localStorage.getItem('lay-fx') || 'rise'; tsel.value = localStorage.getItem('lay-tr') || 'none'; } catch (e) { }
      const out = el('textarea', { class: 'prompt', spellcheck: 'false', 'aria-label': '產生的提示詞', style: 'min-height:16rem' });
      const toast = el('span', { class: 'toast', text: '已複製' });
      const regen = () => { out.value = buildPrompt(e, content.value, fsel.value, msel.value, extra.value, xsel.value, tsel.value); try { localStorage.setItem('lay-fmt', fsel.value); localStorage.setItem('lay-mo', msel.value); localStorage.setItem('lay-fx', xsel.value); localStorage.setItem('lay-tr', tsel.value); } catch (x) { } };
      const syncPrev = () => { const X = EFFECTS.find(x => x[0] === xsel.value) || EFFECTS[0]; prev.dataset.fx = msel.value === 'none' ? 'none' : X[0]; prev.style.setProperty('--fd', X[4] + 's'); prev.style.setProperty('--st', (STAG[msel.value] || .15) + 's'); };
      const onOpt = () => { regen(); syncPrev(); replay(); };
      [content, extra].forEach(x => x.addEventListener('input', regen)); [fsel, tsel].forEach(x => x.addEventListener('change', regen)); [msel, xsel].forEach(x => x.addEventListener('change', onOpt)); regen(); syncPrev();
      const close = () => { clearInterval(loopT); d.classList.remove('open'); scrim.classList.remove('show'); Modal.close(d); };
      d.append(
        el('div', { class: 'head' }, [el('div', {}, [el('h2', { text: `${String(e.n).padStart(2, '0')} ${e.zh}` }), el('div', { class: 'sub' }, [el('span', { class: 'id', text: `${g[1]} ${g[2]} · ${e.desc}` })])]), el('button', { class: 'iconbtn', 'aria-label': '關閉', text: '✕', onclick: close })]),
        prev,
        el('div', { class: 'stage-tools' }, [el('button', { class: 'btn', text: '重播進場', onclick: replay }), el('label', { class: 'hint-sm lay-loop' }, [loopCb, el('span', { text: '循環預覽' })]), el('span', { class: 'hint-sm', text: '預覽會套用下面選的節奏與進場效果' })]),
        el('div', { class: 'sec' }, [el('h3', { text: '版面結構' }), el('p', { class: 'lead', text: e.layout }), el('h3', { text: '建議的動態' }), el('p', { class: 'lead', text: e.motion }), e.use ? el('p', { class: 'hint', text: '適合：' + e.use }) : null]),
        el('div', { class: 'sec' }, [el('h3', { text: '你的內容與輸出' }), content, el('div', { class: 'lay-opts' }, [el('label', {}, [el('span', { class: 'hint', text: '輸出格式' }), fsel]), el('label', {}, [el('span', { class: 'hint', text: '動態節奏' }), msel])]), el('div', { class: 'lay-opts' }, [el('label', {}, [el('span', { class: 'hint', text: '進場效果' }), xsel]), el('label', {}, [el('span', { class: 'hint', text: '換頁轉場' }), tsel])]), extra]),
        el('div', { class: 'sec' }, [el('h3', { text: '給 AI 的提示詞' }), out, el('div', { class: 'actions' }, [el('button', { class: 'btn primary', text: '複製提示詞', onclick: () => copyText(out.value, toast) }), el('button', { class: 'btn', text: '重新產生', onclick: regen }), toast])]),
        el('div', { class: 'source' }, [el('span', { text: '來源：Threads「AI資料版型100選」#' + String(e.n).padStart(2, '0') + '（名稱與一句說明）；示意圖、結構描述與動態建議由設計中心整理。' })]),
      );
      Modal.open(d, close, `${String(e.n).padStart(2, '0')} ${e.zh}`);
      d.classList.add('open'); scrim.classList.add('show'); scrim.onclick = close; $('.iconbtn', d).focus();
      setTimeout(replay, 320);
    }
    return { build: () => built ? (side(), renderGrid()) : build() };
  })();

  window.ImageTab = ImageTab; window.SitesTab = SitesTab; window.LayoutTab = LayoutTab;
})();
