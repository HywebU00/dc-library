/* 應用程式：篩選、卡片格、抽屜、節奏設定、提示詞組合 */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const state = { cat: 'all', group: null, q: '', playing: true, view: 'lib', f: { trig: new Set(), tech: new Set(), use: new Set() }, sort: 'new', preview: '', useAll: false };
  const ADD = typeof ADDED !== 'undefined' ? ADDED : {};
  const LATEST = Object.values(ADD).sort().pop() || '';
  const mounted = new Map(); // stageEl -> handle

  /* ---------- 節奏與觸發（全域設定，套用到抽屜預覽與提示詞） ---------- */
  const EASINGS = [
    ['default', '依動畫預設', ''],
    ['linear', 'linear（等速）', 'linear'],
    ['ease', 'ease', 'ease'],
    ['ease-in', 'ease-in（慢進）', 'ease-in'],
    ['ease-out', 'ease-out（慢出）', 'ease-out'],
    ['ease-in-out', 'ease-in-out', 'ease-in-out'],
    ['snappy', 'snappy  cubic-bezier(.2,.9,.3,1)', 'cubic-bezier(.2,.9,.3,1)'],
    ['overshoot', 'overshoot  cubic-bezier(.3,1.5,.5,1)', 'cubic-bezier(.3,1.5,.5,1)'],
    ['anticipate', 'anticipate  cubic-bezier(.6,-.3,.3,1.3)', 'cubic-bezier(.6,-.3,.3,1.3)'],
    ['steps', 'steps(4)（逐格）', 'steps(4)'],
    ['custom', '自訂 cubic-bezier…', ''],
  ];
  const TRIGGERS = [
    ['loop', '持續循環（背景／裝飾）'],
    ['load', '頁面載入時播放一次'],
    ['scroll', '捲動進入視窗時播放（IntersectionObserver）'],
    ['hover', '滑鼠移入／鍵盤 focus 時播放'],
    ['click', '點擊／按鍵觸發'],
  ];
  const motion = { easing: 'default', bezier: '.25,.1,.25,1', delay: 0, iter: 'infinite', dir: 'normal', trigger: 'loop', stagger: 0.1 };

  /* ---------- 舞台掛載 ---------- */
  function defaults(entry) {
    const p = {}; entry.params.forEach(d => p[d.key] = d.def);
    // 全站預覽文字：只換單純文字參數；多詞（/）換掉第一個詞，欄位型（|）不動
    const t = state.preview.trim(), tp = entry.params.find(d => d.key === 'text' && d.type === 'text');
    if (t && tp && typeof tp.def === 'string' && !tp.def.includes('|')) { const w = tp.def.split('/'); w[0] = t.replace(/[\/|]/g, ' '); p.text = w.join('/'); }
    return p;
  }
  function mount(stage, entry, p, opts = {}) {
    unmount(stage);
    const col = stageColors(p);
    stage.innerHTML = ''; stage.className = 'stage'; stage.style.cssText = stage.dataset.fs ? `font-size:${stage.dataset.fs}` : '';
    stage.dataset.bg = p.bg;
    stage.style.setProperty('--bg', col.bg); stage.style.setProperty('--fg', col.fg); stage.style.setProperty('--fg2', col.fg2);
    stage.style.setProperty('--accent', col.accent); stage.style.setProperty('--alt', col.alt); stage.style.setProperty('--c1', p.c1); stage.style.setProperty('--dur', p.dur + 's');
    if (entry && entry.zoom && entry.zoom !== 1) { stage.dataset.zoom = ''; stage.style.setProperty('--zoom', entry.zoom); } else delete stage.dataset.zoom;
    if (opts.motion) applyMotionVars(stage, opts.motion);
    const ctx = { alive: true, visible: state.playing && !opts.startPaused };
    const fn = R[entry.render];
    let cleanup;
    try { cleanup = fn ? fn(stage, p, ctx) : null; } catch (e) { console.error(entry.id, e); stage.innerHTML = '<div class="center" style="font-size:.8em;color:var(--fg2)">渲染錯誤</div>'; }
    const handle = { ctx, cleanup, entry, timers: [] };
    mounted.set(stage, handle);
    stage.classList.toggle('paused', !ctx.visible);
    return handle;
  }
  function applyMotionVars(stage, m) {
    const ez = EASINGS.find(e => e[0] === m.easing);
    const val = m.easing === 'custom' ? `cubic-bezier(${m.bezier})` : (ez ? ez[2] : '');
    if (val) { stage.classList.add('ease-custom'); stage.style.setProperty('--ease', val); }
    if (m.dir !== 'normal') { stage.classList.add('dir-custom'); stage.style.setProperty('--dir', m.dir); }
    if (m.iter !== 'infinite') { stage.classList.add('iter-custom'); stage.style.setProperty('--iter', m.iter); }
  }
  function unmount(stage) { const hd = mounted.get(stage); if (!hd) return; hd.ctx.alive = false; hd.ctx.visible = false; hd.timers.forEach(clearTimeout); if (hd.cleanup) try { hd.cleanup(); } catch (e) { } mounted.delete(stage); stage.innerHTML = ''; }
  function setVisible(stage, v) { const hd = mounted.get(stage); if (hd) { hd.ctx.visible = v && state.playing; } stage.classList.toggle('paused', !(v && state.playing)); }

  const fontRO = new ResizeObserver(es => es.forEach(e => { const fs = (e.contentRect.width / 16) + 'px'; e.target.style.fontSize = fs; e.target.dataset.fs = fs; }));
  const ioNear = new IntersectionObserver(es => es.forEach(e => { const st = e.target; if (e.isIntersecting) { if (!mounted.has(st)) mount(st, st._entry, defaults(st._entry)); } else unmount(st); }), { rootMargin: '500px 0px' });
  const ioVis = new IntersectionObserver(es => es.forEach(e => setVisible(e.target, e.isIntersecting)), { rootMargin: '40px 0px' });

  /* ---------- 篩選列 ---------- */
  function chip(label, pressed, onClick, color) {
    const b = h('button', { class: 'chip', 'aria-pressed': String(pressed) });
    b.appendChild(document.createTextNode(label)); b.addEventListener('click', onClick); return b;
  }
  const isVideo = () => state.view === 'video';
  function renderFilters() {
    const cc = $('#cat-chips'); cc.innerHTML = ''; cc.previousElementSibling.hidden = isVideo(); cc.hidden = isVideo();
    if (!isVideo()) [['all', '全部'], ...Object.entries(CATS).filter(([k]) => k !== 'camera').map(([k, l]) => [k, typeof CATS2 !== 'undefined' && CATS2[k] ? CATS2[k][0] : l])].map(([k, l]) => [k, l, ENTRIES.filter(e => base(e, true) && facetOk(e) && (k === 'all' || e.cat === k)).length]).filter(([k, l, n]) => n > 0 || state.cat === k).forEach(([k, l, n]) => cc.appendChild(chip(l + ` ${n}`, state.cat === k, () => { state.cat = k; state.group = null; renderFilters(); renderGrid(); })));
    const gc = $('#group-chips'); gc.innerHTML = '';
    const cats = isVideo() ? ['camera'] : state.cat === 'all' ? [] : [state.cat];
    gc.previousElementSibling.hidden = !cats.length; gc.hidden = !cats.length;
    cats.forEach(c => GROUPS[c].forEach(([k, label, desc, color]) => gc.appendChild(chip(label, state.group === c + ':' + k, () => { state.group = state.group === c + ':' + k ? null : c + ':' + k; renderFilters(); renderGrid(); }, color))));
    renderFacets();
    if (typeof updateFilterLabel === 'function') updateFilterLabel();
  }

  /* ---------- 卡片格 ---------- */
  const FACET = { trig: e => e.trigger ? [e.trigger] : [], tech: e => TECH[e.render] || [], use: e => e.use || [] };
  function base(e, skipCat) {
    const q = state.q.trim().toLowerCase();
    return !e.dup && (isVideo() ? e.cat === 'camera' : e.cat !== 'camera' && (skipCat || state.cat === 'all' || e.cat === state.cat)) && (skipCat || !state.group || state.group === e.cat + ':' + e.group) && (!q || [e.id, e.zh, e.en, e.ja, e.desc, e.std || '', e.trigger || '', ...(e.use || []), ...(e.srcTags || e.tags), ...(TECH[e.render] || [])].join(' ').toLowerCase().includes(q));
  }
  // 同一維度內「或」、不同維度之間「且」；except 用來算該維度各選項的即時數量
  function facetOk(e, except) { return Object.keys(FACET).every(k => k === except || !state.f[k].size || FACET[k](e).some(v => state.f[k].has(v))); }
  function filtered() {
    const list = ENTRIES.filter(e => base(e) && facetOk(e));
    if (state.sort === 'new') { const idx = new Map(ENTRIES.map((e, i) => [e, i])); list.sort((a, b) => (ADD[b.id] || '').localeCompare(ADD[a.id] || '') || idx.get(b) - idx.get(a)); }
    return list;
  }
  const FACET_ORDER = { trig: ['載入一次', '等待載入', '捲入播放', '捲動', '滑入', '點擊', '狀態改變', '切換時', '自動循環'], tech: ['純 CSS', 'CSS+JS', 'JS 逐格', 'Canvas', 'SVG', '3D'], use: typeof USE_LIST !== 'undefined' ? USE_LIST : null };
  function renderFacets() {
    const box = $('#facets'); box.hidden = isVideo();
    if (isVideo()) return;
    Object.keys(FACET).forEach(k => {
      const el = $('#f-' + k); el.innerHTML = '';
      const pool = ENTRIES.filter(e => base(e) && facetOk(e, k)), cnt = new Map();
      ENTRIES.filter(e => base(e)).forEach(e => FACET[k](e).forEach(v => { if (!cnt.has(v)) cnt.set(v, 0); }));
      pool.forEach(e => FACET[k](e).forEach(v => cnt.set(v, (cnt.get(v) || 0) + 1)));
      let vals = [...cnt.keys()];
      const ord = FACET_ORDER[k];
      vals.sort((a, b) => ord ? ((ord.indexOf(a) + 1 || 99) - (ord.indexOf(b) + 1 || 99)) : (cnt.get(b) - cnt.get(a)) || a.localeCompare(b));
      if (k === 'use') { const more = $('#f-use-more'); const LIM = 24; more.hidden = vals.length <= LIM; more.textContent = state.useAll ? '只顯示常用' : `顯示全部用途（${vals.length}）`; more.setAttribute('aria-expanded', String(state.useAll)); if (!state.useAll) vals = vals.filter((v, i) => i < LIM || state.f.use.has(v)); }
      vals.forEach(v => {
        const on = state.f[k].has(v), n = cnt.get(v) || 0;
        const b = chip(v, on, () => { on ? state.f[k].delete(v) : state.f[k].add(v); renderFilters(); renderGrid(); });
        b.appendChild(h('span', { class: 'n', text: String(n) })); b.setAttribute('aria-label', `${v}，${n} 條`);
        if (!n && !on) b.disabled = true;
        el.appendChild(b);
      });
    });
    $('#f-clear').hidden = !Object.values(state.f).some(s => s.size);
  }
  /* 標籤：可點擊，點了就篩出同標籤的條目 */
  function tagEls(e) {
    const g = groupOf(e), out = [];
    const mk = (cls, text, fn, title) => { const b = h('button', { class: 'tag ' + cls, type: 'button', text, title: title || `篩選「${text}」` }); b.addEventListener('click', ev => { ev.stopPropagation(); fn(); }); return b; };
    out.push(mk('grp', `${CATS[e.cat]}／${g[1]}`, () => applyTag({ cat: e.cat, group: e.cat + ':' + e.group }), `顯示「${CATS[e.cat]}／${g[1]}」的所有條目`));
    if (e.trigger) out.push(mk('trig', e.trigger, () => applyTag({ f: ['trig', e.trigger] })));
    (TECH[e.render] || []).forEach(t => out.push(mk('tech', t, () => applyTag({ f: ['tech', t] }))));
    (e.use || []).forEach(t => out.push(mk('', t, () => applyTag({ f: ['use', t] }))));
    return out;
  }
  function applyTag(o) {
    const fromDrawer = drawer.classList.contains('open'); if (fromDrawer) closeDrawer(false);
    state.cat = o.cat || 'all'; state.group = o.group || null; state.q = ''; const qi = $('#search'); if (qi) qi.value = '';
    Object.values(state.f).forEach(s => s.clear()); if (o.f) state.f[o.f[0]].add(o.f[1]);
    if (state.view !== 'lib' && typeof setView === 'function') setView('lib');
    renderFilters(); renderGrid(); const m = document.querySelector('main') || document.scrollingElement; window.scrollTo({ top: 0, behavior: 'smooth' }); if (fromDrawer) $('#main').focus({ preventScroll: true });
  }
  function renderGrid() {
    const grid = $('#grid');
    grid.querySelectorAll('.stage').forEach(st => { ioNear.unobserve(st); ioVis.unobserve(st); fontRO.unobserve(st); unmount(st); });
    grid.innerHTML = '';
    const list = filtered();
    $('#count').textContent = `${list.length} / ${ENTRIES.filter(e => !e.dup && (isVideo() ? e.cat === 'camera' : e.cat !== 'camera')).length}`;
    if (!list.length) { grid.appendChild(h('div', { class: 'empty', text: '沒有符合的動畫。' })); return; }
    list.forEach(e => {
      const st = h('div', { class: 'stage', 'aria-hidden': 'true' }); st._entry = e;
      const hit = h('button', { class: 'card-hit', type: 'button', 'aria-label': `${e.zh}（${e.en}）：開啟詳情`, 'data-id': e.id }, [st]);
      hit.addEventListener('click', () => openDrawer(e));
      const card = h('div', { class: 'card' }, [
        hit,
        h('div', { class: 'meta' }, [h('span', { class: 'name', text: e.zh }), h('span', { class: 'en', text: e.en })]),
        h('p', { class: 'desc', text: e.desc }),
        h('div', { class: 'tags' }, tagEls(e)),
      ]);
      const cp = h('button', { class: 'card-copy', type: 'button', 'aria-label': `複製「${e.zh}」的提示詞（預設參數）`, title: '用預設參數複製提示詞；要調整參數請點卡片開啟詳情' }, [h('span', { class: 'card-copy-l', text: '複製提示詞' })]);
      cp.addEventListener('click', ev => { ev.stopPropagation(); copyText(cardPrompt(e)).then(ok => { if (!ok) return; cp.classList.add('done'); cp.firstChild.textContent = '已複製'; clearTimeout(cp._t); cp._t = setTimeout(() => { cp.classList.remove('done'); cp.firstChild.textContent = '複製提示詞'; }, 1600); }); });
      card.appendChild(h('div', { class: 'card-acts' }, [cp]));
      const pk = h('button', { class: 'pick', 'aria-pressed': String(picks.has(e.id)), 'aria-label': '加入挑選清單', title: '加入挑選清單', text: picks.has(e.id) ? '✓' : '＋' });
      pk.addEventListener('click', ev => { ev.stopPropagation(); togglePick(e.id); pk.setAttribute('aria-pressed', String(picks.has(e.id))); pk.textContent = picks.has(e.id) ? '✓' : '＋'; });
      card.appendChild(pk);
      if (LATEST && ADD[e.id] === LATEST) card.appendChild(h('span', { class: 'newb', text: 'NEW', 'aria-hidden': 'true' }));
      grid.appendChild(card);
      fontRO.observe(st); ioNear.observe(st); ioVis.observe(st);
    });
  }
  /* 卡片上的「複製提示詞」：用預設參數與預設時間設定產生，不動抽屜目前的狀態 */
  const MOTION0 = { easing: 'default', bezier: '.25,.1,.25,1', delay: 0, iter: 'infinite', dir: 'normal', trigger: 'loop', stagger: 0.1 };
  function cardPrompt(e) {
    const keep = Object.assign({}, motion); Object.assign(motion, MOTION0);
    try { const p = defaults(e); return e.cat === 'camera' ? buildVideoPrompt(e, p) : e.cat === 'car' && (e.sw || e.native) ? buildCarouselPrompt(e, p) : buildPrompt(e, p); }
    finally { Object.assign(motion, keep); }
  }
  function copyText(t) {
    const fallback = () => { const ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (_) { } ta.remove(); return ok; };
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).then(() => true).catch(() => fallback());
    return Promise.resolve(fallback());
  }
  const groupOf = e => GROUPS[e.cat].find(g => g[0] === e.group) || [e.group, e.group, ''];

  /* ---------- 抽屜 ---------- */
  const drawer = $('#drawer'), dStage = $('#d-stage');
  let cur = null, curP = null, reqState = {};
  TECH_REQS.forEach(([k, , on]) => reqState[k] = on);
  fontRO.observe(dStage);

  function openDrawer(e) {
    cur = e; curP = defaults(e);
    $('#d-title').textContent = `${e.zh}`;
    $('#d-sub').textContent = `${e.id} · ${e.en} · ${groupOf(e)[2]}${e.std ? ' · 標準名：' + e.std : ''}`;
    const dt = $('#d-tags'); if (dt) { dt.innerHTML = ''; if (e.cat !== 'camera') tagEls(e).forEach(b => dt.appendChild(b)); }
    $('#d-source').innerHTML = `編號 ${e.id}（挑選清單與 skill 用的對應鍵）${ADD[e.id] ? '・' + ADD[e.id] + ' 加入' : ''} · ` + sourceOf(e) + (e.merged ? `<br>已合併的同款：${e.merged.map(id => { const d = ENTRIES.find(x => x.id === id); return d ? `${id} ${d.zh}` : id; }).join('、')}（功能重疊，只保留這一條）` : '') + (e.dup ? `<br>此條目與 ${e.dup} 功能重疊，已從清單隱藏，請改用 ${e.dup}。` : '') + (e.scenario ? ` <br>影片用 12 秒無縫循環版：<a href="${SCENARIO_BASE}#${e.scenario.slug}" target="_blank" rel="noopener">Scenario Motion Loops ${e.scenario.slug.startsWith('bg') ? 'bg' : 'sh'}-${String(e.scenario.n).padStart(2, '0')} ${e.scenario.name} ↗</a>（同系列的 Canvas 版，可下載單檔 HTML，改 P 的顏色就能換品牌色、渲染成 MP4）` : '');
    const vid = e.cat === 'camera' || (e.cat === 'car' && (e.sw || e.native));
    $('#d-motion').parentElement.hidden = vid; $('#d-reqs').parentElement.hidden = vid; $('#d-replay').parentElement.hidden = vid;
    renderParams(); remount(); if (!vid) { renderMotion(); renderReqs(); } regen(); renderCode();
    let pb = $('#d-pick'); if (!pb) { pb = h('button', { class: 'btn d-pick', id: 'd-pick' }); $('#d-copy').after(pb); pb.addEventListener('click', () => { togglePick(cur.id); syncPickBtn(); }); } syncPickBtn();
    window.Modal.open(drawer, closeDrawer);
    drawer.classList.add('open'); $('#scrim').classList.add('show'); drawer.scrollTop = 0;
    try { history.replaceState(null, '', '#' + e.id); } catch (_) { }
    $('#d-close').focus();
  }
  function syncPickBtn() { const pb = $('#d-pick'); if (pb && cur) pb.textContent = picks.has(cur.id) ? '✓ 已在挑選清單' : '＋ 加入挑選清單'; }
  function closeDrawer(refocus = true) { window.Modal.close(drawer, refocus !== false); drawer.classList.remove('open'); $('#scrim').classList.remove('show'); unmount(dStage); cur = null; try { history.replaceState(null, '', location.pathname); } catch (_) { } }

  /* 依觸發方式與延遲／次數掛載抽屜預覽 */
  function remount() {
    if (!cur) return;
    const interactive = motion.trigger === 'hover' || motion.trigger === 'click';
    const hd = mount(dStage, cur, curP, { motion, startPaused: interactive });
    dStage.classList.toggle('needs-hover', motion.trigger === 'hover');
    dStage.classList.toggle('needs-click', motion.trigger === 'click');
    if (interactive) { hd.ctx.visible = false; dStage.classList.add('paused'); return; }
    startWithTiming(hd);
  }
  function startWithTiming(hd) {
    hd.ctx.visible = false; dStage.classList.add('paused');
    const go = () => { if (!hd.ctx.alive) return; hd.ctx.visible = true; dStage.classList.remove('paused'); if (motion.iter !== 'infinite') hd.timers.push(setTimeout(() => { if (!hd.ctx.alive) return; hd.ctx.visible = false; dStage.classList.add('paused'); }, curP.dur * Number(motion.iter) * 1000 + 50)); };
    if (motion.delay > 0) hd.timers.push(setTimeout(go, motion.delay * 1000)); else go();
  }
  function replay() { if (!cur) return; const hd = mount(dStage, cur, curP, { motion }); startWithTiming(hd); }
  dStage.addEventListener('mouseenter', () => { if (motion.trigger === 'hover') replay(); });
  dStage.addEventListener('mouseleave', () => { if (motion.trigger === 'hover') { const hd = mounted.get(dStage); if (hd) { hd.ctx.visible = false; dStage.classList.add('paused'); } } });
  dStage.addEventListener('click', () => { if (motion.trigger === 'click') replay(); });
  $('#d-replay').addEventListener('click', replay);

  function sourceOf(e) {
    if (e.srcText) return e.srcText;
    if (e.source === 'mp') return `名稱與規格對照 Motion Prompt（showheyohtaki/motion-prompt，MIT）${e.std ? '的 ' + e.std : ''}；本頁為設計中心以真實 DOM + CSS 重做的版本，可直接貼進 HyUI。`;
    const no = +e.id.slice(1), pad = String(no > 40 ? no - 40 : no).padStart(2, '0');
    const tail = '本頁為 CSS/JS 重現版本，非原影片。';
    if (e.srcCat === 'text') return `來源：@ai_tjb「文字動態 40 招」#${pad}；同系列 @ai_yunon_ai「文字演出 40 選」#${pad}「${e.ja}」。${tail}`;
    if (e.srcCat === 'shape') return `來源：@ai_yunon_ai「図形アニメーション 40 選」#${pad}。${tail}`;
    if (e.srcCat === 'bg') return `來源：@ai_yunon_ai「背景デザイン 40 選」${no > 40 ? 'vol.2 ' : ''}#${pad}。${tail}`;
    if (e.srcCat === 'motion') return `來源：@ai_yunon_ai「モーショングラフィックス 40 選」#${pad}（Threads 轉貼）。${tail}`;
    return `來源：@ai_yunon_ai「画面切り替え 40 選」${no > 40 ? 'vol.2 ' : 'vol.1 '}#${pad}。${tail}`;
  }

  function renderParams() {
    const box = $('#d-params'); box.innerHTML = '';
    cur.params.forEach(d => {
      const wrap = h('label', { class: 'param' + (d.type === 'text' ? ' wide' : '') });
      const lab = h('span', { text: d.label });
      let input, val;
      if (d.type === 'text') { input = h('input', { type: 'text', value: curP[d.key], id: 'p-' + d.key }); lab.textContent = d.label + (String(d.def).includes('/') ? '（用 / 分隔多個詞）' : String(d.def).includes('|') ? '（用 | 分隔欄位）' : ''); }
      else if (d.type === 'range') { input = h('input', { type: 'range', min: d.min, max: d.max, step: d.step, value: curP[d.key], id: 'p-' + d.key }); val = h('span', { class: 'val', text: curP[d.key] }); }
      else if (d.type === 'color') { input = h('input', { type: 'color', value: curP[d.key], id: 'p-' + d.key }); }
      else if (d.type === 'select') { input = h('select', { id: 'p-' + d.key }, d.options.map(([v, l]) => h('option', { value: v, text: l }))); input.value = curP[d.key]; }
      input.addEventListener('input', () => { curP[d.key] = d.type === 'range' ? +input.value : input.value; if (val) val.textContent = input.value; schedule(); });
      wrap.append(lab, input); if (val) wrap.appendChild(val);
      box.appendChild(wrap);
    });
  }
  const jsDriven = () => { const hd = mounted.get(dStage); return !!(hd && hd.ctx.js); };
  function renderMotion() {
    const box = $('#d-motion'); box.innerHTML = '';
    const js = jsDriven(); $('#d-motion-hint').textContent = js ? '這個動畫由 JavaScript／Canvas 逐格計算，沒有 easing 與方向可調' : '套用到預覽，拉動時同步更新';
    const field = (label, input, wide, note) => { const w = h('label', { class: 'param' + (wide ? ' wide' : '') }); w.append(h('span', { text: label }), input); if (note) w.appendChild(h('span', { class: 'val', text: note })); box.appendChild(w); return w; };
    const ez = h('select', { id: 'm-easing' }, EASINGS.map(([v, l]) => h('option', { value: v, text: l }))); ez.value = motion.easing;
    const bz = h('input', { type: 'text', id: 'm-bezier', value: motion.bezier, placeholder: 'x1, y1, x2, y2' });
    const bzWrap = field('自訂 cubic-bezier（x1, y1, x2, y2）', bz, false); bzWrap.hidden = motion.easing !== 'custom';
    const ezWrap = field('Easing 曲線', ez, false); box.insertBefore(ezWrap, bzWrap);
    if (js) { ezWrap.hidden = true; bzWrap.hidden = true; }
    ez.addEventListener('input', () => { motion.easing = ez.value; bzWrap.hidden = ez.value !== 'custom'; schedule(); });
    bz.addEventListener('input', () => { motion.bezier = bz.value; schedule(); });
    const dl = h('input', { type: 'range', min: 0, max: 3, step: 0.1, value: motion.delay, id: 'm-delay' }); const dlNote = field('延遲（秒）', dl, false, motion.delay + ' s').lastChild; dl.addEventListener('input', () => { motion.delay = +dl.value; dlNote.textContent = dl.value + ' s'; schedule(); });
    const it = h('select', { id: 'm-iter' }, [['infinite', '無限循環'], ['1', '1 次'], ['2', '2 次'], ['3', '3 次'], ['5', '5 次']].map(([v, l]) => h('option', { value: v, text: l }))); it.value = motion.iter; field('播放次數', it); it.addEventListener('input', () => { motion.iter = it.value; schedule(); });
    const dr = h('select', { id: 'm-dir' }, [['normal', 'normal（正向）'], ['reverse', 'reverse（反向）'], ['alternate', 'alternate（來回）'], ['alternate-reverse', 'alternate-reverse']].map(([v, l]) => h('option', { value: v, text: l }))); dr.value = motion.dir; const drWrap = field('方向', dr); if (js) drWrap.hidden = true; dr.addEventListener('input', () => { motion.dir = dr.value; schedule(); });
    const tg = h('select', { id: 'm-trigger' }, TRIGGERS.map(([v, l]) => h('option', { value: v, text: l }))); tg.value = motion.trigger; field('觸發方式', tg, true); tg.addEventListener('input', () => { motion.trigger = tg.value; schedule(); });
    const sg = h('input', { type: 'range', min: 0, max: 0.5, step: 0.02, value: motion.stagger, id: 'm-stagger' }); const sgNote = field('多元素錯開間隔 stagger（秒）', sg, false, motion.stagger + ' s').lastChild; sg.addEventListener('input', () => { motion.stagger = +sg.value; sgNote.textContent = sg.value + ' s'; regen(); });
  }
  let timer; function schedule() { clearTimeout(timer); timer = setTimeout(() => { remount(); regen(); renderCode(); }, 120); }
  function renderReqs() {
    const box = $('#d-reqs'); box.innerHTML = '';
    TECH_REQS.forEach(([k, text]) => { const cb = h('input', { type: 'checkbox', id: 'req-' + k }); cb.checked = !!reqState[k]; cb.addEventListener('change', () => { reqState[k] = cb.checked; regen(); }); box.appendChild(h('label', {}, [cb, h('span', { text })])); });
  }

  /* ---------- CSS 擷取：把預覽實際用到的規則與 keyframes 抽出來 ---------- */
  function clone_html_probe(stage) { return stage.innerHTML; }
  function extractCode(stage) {
    const els = [stage, ...stage.querySelectorAll('*')].filter(e => e.tagName !== 'CANVAS');
    const rules = [], kf = {};
    for (const ss of document.styleSheets) { if (!/stage\d*\.css/.test(ss.href || '')) continue; let list; try { list = ss.cssRules; } catch (_) { continue; } for (const r of list) { if (r.type === 7) kf[r.name] = r.cssText; else if (r.type === 1) { const sel = r.selectorText; if (/\.paused|force-motion|data-zoom/.test(sel) || sel === '.stage' || sel === '.stage *') continue; const base = sel.replace(/::?(before|after|placeholder|marker|selection)\b/g, '').replace(/\.(hv|on|act)\b/g, '') || '*'; try { if (els.some(e => e.matches(base))) rules.push(r); } catch (_) { } } } }
    const names = new Set();
    const grab = txt => { (txt.match(/animation(?:-name)?\s*:\s*([^;]+)/g) || []).forEach(x => x.split(/:(.+)/)[1].split(',').forEach(part => part.trim().split(/\s+/).forEach(tok => { if (kf[tok]) names.add(tok); }))); };
    rules.forEach(r => grab(r.cssText)); els.forEach(e => grab(e.getAttribute('style') || ''));
    const vars = ['--bg', '--fg', '--fg2', '--accent', '--alt', '--c1', '--dur'].map(v => `  ${v}: ${stage.style.getPropertyValue(v)};`).join('\n');
    const ruleTxt = rules.map(r => r.cssText).join('\n') + clone_html_probe(stage);
    const tok = /var\(--(ph|t1|t2|t3|ui-r|ui-sh)\)/.test(ruleTxt) ? '\n  /* 共用示意圖與主色深淺 */\n  --t1: color-mix(in srgb, var(--c1) 38%, #fff);\n  --t2: color-mix(in srgb, var(--c1) 70%, #fff);\n  --t3: color-mix(in srgb, var(--c1) 62%, #000);\n  --ph: radial-gradient(circle at 74% 30%, rgba(255,255,255,.38) 0 11%, transparent 11.5%), linear-gradient(150deg, var(--t1) 0%, var(--c1) 52%, var(--t3) 100%);\n  --ui-r: .6em;\n  --ui-sh: 0 .25em .9em rgba(0,0,0,.16);' : '';
    const clone = stage.cloneNode(true); clone.querySelectorAll('canvas,svg[width="0"],.ui-cur').forEach(e => e.remove()); clone.classList.remove('paused', 'ease-custom', 'dir-custom', 'iter-custom', 'needs-hover', 'needs-click'); clone.removeAttribute('style'); clone.removeAttribute('data-hint'); clone.removeAttribute('id'); clone.removeAttribute('data-zoom');
    const html = `<div class="stage" data-bg="${stage.dataset.bg}">\n${clone.innerHTML.replace(/></g, '>\n<')}\n</div>`;
    const css = `/* 舞台：16:8 的容器，font-size = 容器寬度 ÷ 16，內部全部用 em，放到任何寬度都成立 */\n.stage {\n${vars}${tok}\n  position: relative; overflow: hidden; aspect-ratio: 2 / 1; background: var(--bg); color: var(--fg);\n  font-family: "Noto Sans TC", sans-serif; font-weight: 900; line-height: 1;\n}\n.stage * { box-sizing: border-box; }\n\n${rules.map(r => r.cssText).join('\n')}\n\n${[...names].map(n => kf[n]).join('\n')}\n\n@media (prefers-reduced-motion: reduce) { .stage * { animation-play-state: paused !important; } }`;
    return `<!-- HTML -->\n${html}\n\n/* CSS */\n${css.replace(/animation: auto /g, 'animation: var(--dur) ')}\n\n<script>\n// 請在載入後加上：document.querySelector('.stage').style.fontSize = (el.clientWidth / 16) + 'px'（或用 container query 的 cqw 單位：font-size: 6.25cqw）\n</script>`;
  }
  function renderCode() {
    const hd = mounted.get(dStage); const sec = $('#d-code-sec'); if (!hd) return;
    if (hd.ctx.js || (cur && cur.cat === 'camera')) { sec.hidden = true; return; }
    sec.hidden = false;
    $('#d-code-hint').textContent = cur && cur.spec ? '示範頁的 HTML 與 CSS（transition 與狀態 class 可直接沿用；切換狀態的 JS 請依規格自行接事件）' : hd.ctx.partial ? '預覽用的實作；換字／排程另有少量 JS，這裡只列 HTML 與 CSS' : '預覽用的純 CSS 實作，可直接貼用';
    try { $('#d-code').value = extractCode(dStage); } catch (e) { $('#d-code').value = '/* 擷取失敗：' + e.message + ' */'; }
  }

  /* ---------- 提示詞 ---------- */
  function fill(tpl, p) { return tpl.replace(/\{(\w+)\}/g, (_, k) => k in p ? String(p[k]).replace(/\|/g, '｜') : `{${k}}`); }
  function buildPrompt(e, p) {
    const g = groupOf(e), bgName = { d: '深色 #17171a', l: '淺色 #f4f0e6', a: `直接使用主色 ${p.c1}（圖形改用深色 #17171a 與米白 #f4f0e6）` }[p.bg];
    const ez = EASINGS.find(x => x[0] === motion.easing); const ezText = motion.easing === 'default' ? '依動作描述中各段的建議（未指定時用 ease-in-out）' : motion.easing === 'custom' ? `cubic-bezier(${motion.bezier})` : ez[2];
    const trig = { loop: '持續循環播放，作為背景或裝飾；不需要使用者操作', load: '頁面載入後自動播放一次，播完停在結束狀態', scroll: '元素捲動進入視窗時才播放（用 IntersectionObserver 加上 class 觸發），離開視窗不重播', hover: '滑鼠移入時播放，移出時回到初始狀態；鍵盤 :focus-visible 也要能觸發', click: '點擊（或按 Enter／Space）時播放一次，可重複觸發；用 class 切換，不要用 inline style' }[motion.trigger];
    const lines = [];
    const kind = e.cat === 'state' && e.group === 'ai' ? '的 AI 狀態回饋元件' : e.cat === 'trans' ? '轉場' : e.spec ? '互動元件行為' : e.cat === 'data' ? '數字演出動畫' : e.cat === 'state' ? '載入動畫' : e.cat === 'nav' || e.cat === 'ui' ? '互動行為' : '微動畫';
    lines.push(`請用 HTML + CSS${reqState.vanilla || e.spec || e.cat === 'ui' || e.cat === 'nav' ? '（必要時加少量原生 JavaScript）' : ''}實作一個網頁${kind}：「${e.zh}」（${e.en}${e.std ? '，業界通稱 ' + e.std.replace('Motion Prompt ', '') : ''}）。`);
    lines.push(`用途：${CATS[e.cat]}${e.cat === 'trans' ? '效果（兩個區塊／畫面之間的切換）' : e.cat === 'ui' || e.cat === 'nav' || e.cat === 'state' ? '（可及性與鍵盤操作一併處理）' : '動畫'}，風格群組 ${g[1]}（${g[2]}），關鍵字：${e.tags.join('、')}。`);
    lines.push('');
    lines.push(`效果概要：${e.desc}。`);
    lines.push(`動作描述：${fill(e.motion, p)}`);
    if (e.spec) lines.push(`動作規格（請照這些數值實作）：${e.spec}`);
    lines.push('');
    lines.push('外觀參數（請以 CSS 變數或可改的常數暴露）：');
    lines.push(`- 主色：${p.c1}`);
    lines.push(`- 背景：${bgName}`);
    e.params.forEach(d => { if (['dur', 'c1', 'bg', 'hold'].includes(d.key)) return; if (d.type === 'text') lines.push(`- 文字內容：「${String(p[d.key]).replace(/\|/g, '｜')}」`); else lines.push(`- ${d.label}：${p[d.key]}`); });
    lines.push(`- 容器：預設 16:8 的區塊，寬度自適應（請用 em / % 做尺寸，讓它放進任何寬度都成立）`);
    lines.push('');
    lines.push('時間與節奏：');
    if (e.spec || e.srcCat === 'ui') {
      const uiTrig = { overlay: '使用者操作（點擊／Enter／Space 開啟，Esc 或點外面關閉）', choose: '使用者操作（點擊與鍵盤方向鍵）', nav: '使用者操作或狀態改變（載入、通知、刪除）', scroll: '捲動（scroll 事件或 IntersectionObserver，requestAnimationFrame 節流）', hover: '滑鼠移入／移出、:focus-visible；點擊類以 click／Enter 觸發；觸控裝置要有退路', load: '頁面載入或捲到該區時；循環類持續播放並提供暫停' }[e.srcGroup || e.group];
      lines.push(`- 示範週期 ${p.dur} 秒只是預覽用；元件本身的 transition 時間以上面「動作規格」為準`);
      if (motion.easing !== 'default') lines.push(`- Easing 覆寫：${ezText}（若與規格衝突以規格為準）`);
      if (motion.delay > 0) lines.push(`- 延遲（delay）：${motion.delay} 秒`);
      lines.push(`- 若有多個元素依序動作，彼此錯開 ${motion.stagger} 秒（stagger）`);
      lines.push(`- 觸發方式：${uiTrig}`);
    } else {
    lines.push(`- 時長（duration）：${p.dur} 秒${e.cat === 'trans' ? `；切換前後各停留 ${p.hold} 秒` : ''}`);
    lines.push(`- 延遲（delay）：${motion.delay} 秒`);
    if (!jsDriven()) lines.push(`- Easing：${ezText}`);
    lines.push(`- 播放次數：${motion.iter === 'infinite' ? '無限循環（infinite）' : motion.iter + ' 次，結束後停在最後一格（fill-mode: forwards）'}`);
    if (!jsDriven()) lines.push(`- 方向：${motion.dir}`);
    lines.push(`- 若有多個元素依序動作，彼此錯開 ${motion.stagger} 秒（stagger，用 animation-delay 或 --i 變數計算）`);
    lines.push(`- 觸發方式：${trig}`);
    }
    const reqs = TECH_REQS.filter(([k]) => reqState[k]);
    if (reqs.length) { lines.push(''); lines.push('技術要求：'); reqs.forEach(([, t]) => lines.push(`- ${t}`)); }
    lines.push('');
    lines.push('請先用一句話確認你理解的動作，再給程式碼；程式碼請附簡短註解說明每段 keyframes 對應哪個動作，並把時長、延遲、easing、次數都放在最上面的變數區。');
    return lines.join('\n');
  }
  function buildVideoPrompt(e, p) {
    const subj = String(p.text).trim();
    return [
      `請生成一段 ${p.dur} 秒、${p.ratio}、${p.fps} fps 的影片。`,
      `主體與場景：${subj}`,
      `鏡頭／手法：「${e.zh}」（${e.en}${e.std ? '，' + e.std.replace('Motion Prompt ', '') : ''}）—— ${e.desc}。`,
      `動作描述：${fill(e.motion, p)}`,
      `技術規格：${e.spec}`,
      '',
      '英文提示詞（可直接貼給 Seedance / Veo / Kling / Runway，[SUBJECT] 請換成主體的英文描述）：',
      `${e.vp}, ${p.ratio === '9:16' ? 'vertical 9:16' : p.ratio === '1:1' ? 'square 1:1' : p.ratio === '4:5' ? '4:5 portrait' : '16:9'}, ${p.dur}s, ${p.fps}fps, cinematic lighting, high detail, no text, no watermark`,
      `[SUBJECT] = ${subj}`,
      '',
      '其他要求：主體外觀前後一致、動作連續不跳格、不要出現文字或浮水印；若模型支援，請先描述鏡頭再描述主體。',
    ].join('\n');
  }
  /* 輪播：K 系列（Swiper 或原生做法）與移進輪播類的 I10、I95 */
  function buildCarouselPrompt(e, p) {
    const g = groupOf(e), bgName = { d: '深色 #17171a', l: '淺色 #f4f0e6', a: `主色 ${p.c1}` }[p.bg], ts = words(p.text);
    const L = [];
    if (e.sw) {
      const ui = e.ui || {};
      const ctl = [ui.nav && '  <div class="swiper-button-prev" aria-label="上一張"></div>\n  <div class="swiper-button-next" aria-label="下一張"></div>', ui.pag && '  <div class="swiper-pagination"></div>', ui.scrollbar && '  <div class="swiper-scrollbar"></div>'].filter(Boolean).join('\n');
      L.push(`請用 Swiper 14（npm：swiper@14，MIT 授權）實作一個輪播：「${e.zh}」（${e.en}）。`, `類別：輪播／${g[1]}（${g[2]}）。`, '', `效果概要：${e.desc}。`, `動作描述：${fill(e.motion, p)}`, '',
        '一、Swiper 設定（請照這份設定實作，可直接使用）：', '```js', `import Swiper from 'swiper';`, `import { ${e.mods.join(', ')} } from 'swiper/modules';`, `import 'swiper/css/bundle';`, '', `const swiper = new Swiper('.my-carousel', {`, `  modules: [${e.mods.join(', ')}],`, `  ${e.sw.replace(/\s*\/\*([\s\S]*?)\*\//, '').trim().replace(/^\{\s*|\s*\}$/g, '').replace(/delay: \d+/, 'delay: ' + Math.round(p.dur * 1000))},`, `  a11y: { enabled: true, prevSlideMessage: '上一張', nextSlideMessage: '下一張', firstSlideMessage: '這是第一張', lastSlideMessage: '這是最後一張', paginationBulletMessage: '前往第 {{index}} 張', slideLabelMessage: '{{index}} / {{slidesLength}}' },`, `});`, '```');
      const note = (e.sw.match(/\/\*([\s\S]*?)\*\//) || [])[1]; if (note) L.push(`補充設定：${note.trim()}`);
      L.push('', '二、HTML 結構：', '```html', `<div class="swiper my-carousel" aria-label="${ts[0] ? '輪播：' + ts[0] + ' 等' : '輪播'}">`, '  <div class="swiper-wrapper">', ...ts.slice(0, 3).map((t, i) => `    <div class="swiper-slide">${t}</div>`), ts.length > 3 ? `    <!-- 其餘 ${ts.length - 3} 張同上 -->` : '', '  </div>', ctl, '</div>', '```');
      L.push('', '不想引入套件時（例如純 HTML 交付、或只需要基本左右切換）：請改用原生 CSS scroll-snap（scroll-snap-type: x mandatory）＋少量 JS 做到同樣的版面與控制，並在回覆中說明兩者差異。');
    } else {
      L.push(`請用 HTML + CSS（必要時加少量原生 JavaScript，不使用任何套件）實作一個輪播：「${e.zh}」（${e.en}）。`, `類別：輪播／${g[1]}（${g[2]}）。`, '', `效果概要：${e.desc}。`, `動作描述：${fill(e.motion, p)}`);
      if (e.spec) L.push(`動作規格（請照這些數值實作）：${e.spec}`);
    }
    L.push('', '內容與外觀：', `- 每張內容：${ts.map((t, i) => `${i + 1}.「${t.replace(/\|/g, '｜')}」`).join('　')}`, `- 主色：${p.c1}；背景：${bgName}`, `- 自動切換或示範間隔：${p.dur} 秒`, '- 圖片請用 16:9 或 4:3 的占位圖並寫好 alt；文字壓在圖上時加深色漸層確保對比 4.5:1 以上');
    L.push('', '無障礙（政府網站 AA，必做）：', '- 有自動播放就必須有看得到、可用鍵盤操作的「暫停／播放」按鈕（WCAG 2.2.2），且是輪播內第一個可聚焦元素；滑鼠移入或鍵盤焦點進入輪播時停止自動切換', '- prefers-reduced-motion: reduce 時不自動播放，切換改成無動畫或淡入', '- 箭頭、分頁都是 <button> 並有中文 aria-label；分頁可用方向鍵移動', '- 外層 aria-roledescription="carousel"，每張 aria-roledescription="slide" 與 aria-label="n / 總數"；看不到的張設 inert 或 aria-hidden，避免 Tab 跑進去', '- 不能只靠滑動操作；手機上箭頭點擊區至少 44×44 px');
    if (e.a11yNote) L.push(`- 本款特別注意：${e.a11yNote}`);
    L.push('', '交付：樣式寫在可覆寫的 CSS 變數（主色、間距、圓角、箭頭大小），若用於 HyUI 請放在 scss 的頁面檔並沿用 _variable.scss 的色票；先用一句話確認你理解的版面與切換方式，再給完整程式碼。');
    return L.filter(x => x !== '').join('\n').replace(/\n(一、|二、|內容與外觀|無障礙|交付|不想引入)/g, '\n\n$1');
  }
  function regen() { if (cur) $('#d-prompt').value = cur.cat === 'camera' ? buildVideoPrompt(cur, curP) : cur.cat === 'car' && (cur.sw || cur.native) ? buildCarouselPrompt(cur, curP) : buildPrompt(cur, curP); }

  /* ---------- 挑選清單 ---------- */
  const picks = new Set((() => { try { return JSON.parse(localStorage.getItem('picks') || '[]'); } catch (_) { return []; } })());
  function savePicks() { try { localStorage.setItem('picks', JSON.stringify([...picks])); } catch (_) { } }
  function togglePick(id) { if (picks.has(id)) picks.delete(id); else picks.add(id); savePicks(); renderPickbar(); }
  function renderPickbar() {
    const bar = $('#pickbar'), list = $('#picklist'); bar.hidden = !picks.size; list.innerHTML = '';
    const order = ENTRIES.filter(e => picks.has(e.id));
    order.forEach(e => { const c = h('button', { class: 'chip', 'aria-pressed': 'true', text: `${e.id} ${e.zh}`, title: '移除' }); c.addEventListener('click', () => { togglePick(e.id); document.querySelectorAll('#grid .pick').forEach(b => { const id = b.closest('.card').querySelector('.id').textContent; b.setAttribute('aria-pressed', String(picks.has(id))); b.textContent = picks.has(id) ? '✓' : '＋'; }); syncPickBtn(); }); list.appendChild(c); });
    document.body.style.paddingBottom = picks.size ? '4.5rem' : '';
  }
  function pickText() {
    const order = ENTRIES.filter(e => picks.has(e.id)); const note = $('#picknote').value.trim();
    const lines = ['設計中心設計資料庫｜挑選清單', ...order.map(e => `#${e.id} ${e.zh}（${e.en}${e.std ? '；' + e.std.replace('Motion Prompt ', '') : ''}）— ${e.desc}${e.cat === 'camera' ? '［影片運鏡］' : e.cat === 'ui' || e.cat === 'nav' ? '［互動元件］' : e.cat === 'data' ? '［數字演出］' : e.cat === 'state' ? '［載入與狀態］' : ''}`)];
    if (note) lines.push('備註：' + note);
    lines.push('', '給 Claude：請用 motion-prompt-library skill，只讀取 entries/ 底下這幾個編號的檔案取得動作描述與規格，不要載入整個目錄；動畫類依 HyUI5 規範實作，影片類輸出影片模型用的提示詞。');
    return lines.join('\n');
  }
  $('#pickcopy').addEventListener('click', () => { const t = pickText(), toast = $('#picktoast'); const done = () => { toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1600); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done).catch(() => { }); else done(); });
  $('#pickclear').addEventListener('click', () => { picks.clear(); savePicks(); renderPickbar(); renderGrid(); syncPickBtn(); });
  renderPickbar();

  /* ---------- 事件 ---------- */
  $('#d-close').addEventListener('click', () => closeDrawer());
  $('#scrim').addEventListener('click', () => { if (cur) closeDrawer(); });
  $('#d-reset').addEventListener('click', () => { curP = defaults(cur); Object.assign(motion, { easing: 'default', bezier: '.25,.1,.25,1', delay: 0, iter: 'infinite', dir: 'normal', trigger: 'loop', stagger: 0.1 }); renderParams(); renderMotion(); remount(); regen(); });
  $('#d-copy').addEventListener('click', () => {
    const ta = $('#d-prompt'), toast = $('#d-toast');
    const done = () => { toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1600); };
    const fallback = () => { ta.focus(); ta.select(); try { document.execCommand('copy'); done(); } catch (_) { } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(done).catch(fallback); else fallback();
  });
  $('#d-copycode').addEventListener('click', () => {
    const ta = $('#d-code'), toast = $('#d-toast2');
    const done = () => { toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1600); };
    const fallback = () => { ta.focus(); ta.select(); try { document.execCommand('copy'); done(); } catch (_) { } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(done).catch(fallback); else fallback();
  });
  $('#search').addEventListener('input', ev => { state.q = ev.target.value; renderFilters(); renderGrid(); });
  $('#f-clear').addEventListener('click', () => { Object.values(state.f).forEach(s => s.clear()); renderFilters(); renderGrid(); });
  $('#f-use-more').addEventListener('click', () => { state.useAll = !state.useAll; renderFacets(); });
  $('#sort-chips').addEventListener('click', ev => { const b = ev.target.closest('[data-sort]'); if (!b) return; state.sort = b.dataset.sort; $('#sort-chips').querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c === b))); renderGrid(); try { localStorage.setItem('lib-sort2', state.sort); } catch (_) { } });
  let pvT; const pvIn = $('#preview-text'), pvClr = $('#preview-clear');
  const setPreview = v => { state.preview = v; pvClr.hidden = !v; try { localStorage.setItem('lib-preview', v); } catch (_) { } clearTimeout(pvT); pvT = setTimeout(() => { renderGrid(); if (cur && curP && 'text' in curP) { curP.text = defaults(cur).text; renderParams(); remount(); regen(); } }, 300); };
  pvIn.addEventListener('input', () => setPreview(pvIn.value));
  pvClr.addEventListener('click', () => { pvIn.value = ''; setPreview(''); pvIn.focus(); });
  try { const sv = localStorage.getItem('lib-preview'); if (sv) { pvIn.value = sv; state.preview = sv; pvClr.hidden = false; } const so = localStorage.getItem('lib-sort2'); if (so === 'default') { state.sort = 'default'; $('#sort-chips').querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.sort === 'default'))); } } catch (_) { }
  $('#toggle-play').addEventListener('click', ev => { state.playing = !state.playing; ev.currentTarget.setAttribute('aria-pressed', String(state.playing)); ev.currentTarget.textContent = state.playing ? '全部播放' : '全部暫停'; document.querySelectorAll('#grid .stage').forEach(st => { const hd = mounted.get(st); if (hd) hd.ctx.visible = state.playing; st.classList.toggle('paused', !state.playing); }); });
  document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => { setView(t.dataset.view); closeMenu(); }));
  /* 跳到主要內容：直接移焦點，不改網址的 #（網址 # 用來記分頁與條目編號） */
  // 亮暗主題切換：初始值由 index.html head 的內嵌腳本決定，這裡只負責按鈕與記住選擇
  const themeBtn = $('#theme-toggle');
  const syncTheme = () => { const dark = document.documentElement.dataset.theme !== 'light';
    themeBtn.setAttribute('aria-pressed', String(dark));
    const m = document.getElementById('meta-theme'); if (m) m.content = dark ? '#0c0c0f' : '#f6f6f8'; };
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('dc-theme', next); } catch (e) { }
    syncTheme();
  });
  syncTheme();
  $('.skip').addEventListener('click', ev => { ev.preventDefault(); $('#main').focus(); $('#main').scrollIntoView(); });
  /* 分頁列鍵盤操作（WAI-ARIA tabs）：方向鍵／Home／End 移動並切換，整組只占一個 Tab 停點 */
  $('#main-tabs').addEventListener('keydown', ev => {
    const tabs = [...document.querySelectorAll('.tab')], i = tabs.indexOf(document.activeElement); if (i < 0) return;
    const j = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[ev.key];
    if (j === undefined) return;
    ev.preventDefault(); const t = tabs[(j + tabs.length) % tabs.length]; t.focus(); setView(t.dataset.view);
  });
  /* 手機版：漢堡選單與篩選面板 */
  const menuBtn = $('#menu-toggle'), tabsNav = $('#main-tabs');
  const closeMenu = () => { tabsNav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn.addEventListener('click', () => { const open = !tabsNav.classList.contains('open'); tabsNav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); if (open) { const t = tabsNav.querySelector('[aria-selected="true"]'); if (t) t.focus(); } });
  tabsNav.addEventListener('keydown', ev => { if (ev.key === 'Escape' && tabsNav.classList.contains('open')) { closeMenu(); menuBtn.focus(); } });
  document.addEventListener('click', ev => { if (!ev.target.closest('#main-tabs,#menu-toggle')) closeMenu(); });
  const filterBtn = $('#filter-toggle'), sidePanel = $('#side-panel');
  const appEl = document.querySelector('.app'), sideBtn = $('#side-collapse');
  const setSide = min => { appEl.classList.toggle('side-min', min); sideBtn.setAttribute('aria-expanded', String(!min)); const t = min ? '展開側欄' : '收合側欄'; sideBtn.setAttribute('aria-label', t); sideBtn.title = t; try { localStorage.setItem('side-min', min ? '1' : ''); } catch (_) { } };
  sideBtn.addEventListener('click', () => setSide(!appEl.classList.contains('side-min')));
  try { if (localStorage.getItem('side-min')) setSide(true); } catch (_) { }
  const isMobile = () => window.matchMedia('(max-width:760px)').matches;
  filterBtn.addEventListener('click', () => { const open = !sidePanel.classList.contains('open'); sidePanel.classList.toggle('open', open); filterBtn.setAttribute('aria-expanded', String(open)); });
  function updateFilterLabel() { const parts = []; if (!isVideo() && state.cat !== 'all') parts.push(typeof CATS2 !== 'undefined' && CATS2[state.cat] ? CATS2[state.cat][1] : CATS[state.cat]); if (state.group) { const [c, g] = state.group.split(':'); const gg = (GROUPS[c] || []).find(x => x[0] === g); if (gg) parts.push(gg[1]); } const nf = Object.values(state.f).reduce((n, x) => n + x.size, 0); if (nf) parts.push(`+${nf} 條件`); filterBtn.textContent = parts.length ? '篩選：' + parts.join(' / ') : '篩選'; }
  sidePanel.addEventListener('click', ev => { const ch = ev.target.closest('.chip'); if (ch && ch.id !== 'toggle-play' && !ev.composedPath().some(n => n.classList && (n.classList.contains('facet') || n.id === 'sort-chips')) && isMobile()) { sidePanel.classList.remove('open'); filterBtn.setAttribute('aria-expanded', 'false'); } });
  function setView(v) {
    state.view = v;
    document.querySelectorAll('.tab').forEach(t => { const on = t.dataset.view === v; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; if (on) $('#main').setAttribute('aria-labelledby', t.id); });
    const curTab = document.querySelector(`.tab[data-view="${v}"]`); if (curTab) $('#menu-cur').textContent = curTab.textContent;
    const gridView = v === 'lib' || v === 'video';
    const sideView = gridView || ['img', 'layout', 'sites'].includes(v); $('#grid').hidden = !gridView; $('#side').hidden = !sideView; $('#side-body').hidden = !gridView; $('#side-alt').hidden = gridView; $('#main').style.gridColumn = sideView ? '' : '1 / -1'; $('#view-img').hidden = v !== 'img'; $('#view-layout').hidden = v !== 'layout'; $('#view-sites').hidden = v !== 'sites'; $('#view-help').hidden = v !== 'help'; $('#view-grad').hidden = v !== 'grad';
    if (v === 'grad') { if (!$('#view-grad').children.length) window.GradientTab.build(); else window.GradientTab.update(); }
    if (v === 'img') window.ImageTab.build();
    if (v === 'layout') window.LayoutTab.build();
    if (v === 'sites') window.SitesTab.build();
    if (location.hash.replace('#', '') !== v && !/^[A-Z]\d\d$/.test(location.hash.replace('#', ''))) history.replaceState(null, '', '#' + v);
    if (gridView) { if (v === 'video' || state.cat === 'camera') state.group = null; renderFilters(); renderGrid(); }
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { state.playing = false; const b = $('#toggle-play'); b.setAttribute('aria-pressed', 'false'); b.textContent = '全部暫停'; }

  /* ---------- 啟動 ---------- */
  renderFilters();
  const hash = (location.hash || '').replace('#', '');
  setView(['grad', 'img', 'layout', 'sites', 'help', 'video'].includes(hash) ? hash : /^V\d\d$/.test(hash) ? 'video' : 'lib');
  if (/^[A-Z]\d\d$/.test(hash)) { const e = ENTRIES.find(x => x.id === hash); if (e) openDrawer(e); }
})();
