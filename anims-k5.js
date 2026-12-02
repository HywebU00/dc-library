/* 第十四批渲染器：H 捲動標頭、P 浮出選單、L 選單指示線、R 選單滑入、Y 疊層卡片（stage15.css，前綴 k5）。 */
const k5w = p => words(p.text);
/* SVG 路徑變形：同結構路徑之間內插數字（關鍵影格 [時間0~1, 路徑]） */
function k5morph(path, frames, ms, ease = t => t) {
  const nums = s => s.match(/-?\d*\.?\d+/g).map(Number), tpl = frames[0][1].split(/-?\d*\.?\d+/g), F = frames.map(([t, d]) => [t, nums(d)]), t0 = performance.now();
  const step = () => { if (!path.isConnected) return; const u = Math.min(1, (performance.now() - t0) / ms), e = ease(u);
    let k = 0; while (k < F.length - 2 && e > F[k + 1][0]) k++; const [ta, a] = F[k], [tb, b] = F[k + 1], r = tb === ta ? 1 : Math.max(0, Math.min(1, (e - ta) / (tb - ta)));
    path.setAttribute('d', tpl.map((s, i) => s + (i < a.length ? (a[i] + (b[i] - a[i]) * r).toFixed(2) : '')).join('')); if (u < 1) requestAnimationFrame(step); };
  step();
}
const k5cl = (ui, sel, c, on = true) => { const el = ui.querySelector(sel); if (el) el.classList.toggle(c, on); };

/* ===== H 捲動標頭 ===== */
const K5H_PAGE = `<div class="k5h-page"><div class="k5h-hero"></div>${txt('w60', true)}${txt('w100')}${txt('w90')}${txt('w80')}<div class="k5h-sec"></div>${txt('w100')}${txt('w70')}${txt('w90')}<div class="k5h-sec b"></div>${txt('w80')}${txt('w100')}${txt('w60')}</div><i class="k5h-wheel" aria-hidden="true"><b></b></i>`;
const k5hHead = (p, sub) => `<header class="k5h-hd"><div class="k5h-persp"><div class="k5h-front"><b class="k5h-logo"><i></i>市政府</b><nav>${k5w(p).slice(0, 4).map(w => `<a>${esc(w)}</a>`).join('')}</nav><span class="k5h-burger"><i></i><i></i><i></i></span></div><div class="k5h-sub"><nav>${(sub || ['市政新聞', '施政計畫', '便民服務', '開放資料', '雙語']).map(w => `<a>${esc(w)}</a>`).join('')}</nav></div></div></header>`;
const k5H = (cls, steps) => (root, p, ctx) => seq(root, ctx, p.dur, `<div class="k5h ${cls}">${K5H_PAGE}${k5hHead(p)}</div>`, steps.map(([t, f]) => [t, ui => f(ui.querySelector('.k5h'))]));
const sc = (k, y) => k.style.setProperty('--y', y + 'em');
R.k5_hShrink = k5H('k5he-shrink', [[0.12, k => { sc(k, 10); k.classList.add('wh'); }], [0.3, k => k.classList.add('st')], [0.62, k => { sc(k, 0); }], [0.78, k => { k.classList.remove('st', 'wh'); }]]);
R.k5_hHide = k5H('k5he-hide', [[0.12, k => { sc(k, 10); k.classList.add('wh'); }], [0.24, k => k.classList.add('st')], [0.55, k => { sc(k, 7); k.classList.add('up'); }], [0.6, k => k.classList.remove('st')], [0.82, k => { sc(k, 0); k.classList.remove('wh', 'up'); }]]);
R.k5_hSub = k5H('k5he-sub small', [[0.12, k => { sc(k, 9); k.classList.add('wh'); }], [0.3, k => k.classList.add('st')], [0.62, k => sc(k, 0)], [0.74, k => { k.classList.remove('st', 'wh'); }]]);
R.k5_hFloat = k5H('k5he-float', [[0.12, k => { sc(k, 10); k.classList.add('wh'); }], [0.3, k => k.classList.add('st')], [0.62, k => sc(k, 0)], [0.78, k => k.classList.remove('st', 'wh')]]);
R.k5_hCube = k5H('k5he-cube small', [[0.12, k => { sc(k, 10); k.classList.add('wh'); }], [0.3, k => k.classList.add('st')], [0.62, k => sc(k, 0)], [0.76, k => k.classList.remove('st', 'wh')]]);
R.k5_hColor = k5H('k5he-color', [[0.12, k => { sc(k, 10); k.classList.add('wh'); }], [0.32, k => k.classList.add('st')], [0.62, k => sc(k, 0)], [0.78, k => k.classList.remove('st', 'wh')]]);
R.k5_hBox = k5H('k5he-box', [[0.12, k => { sc(k, 10); k.classList.add('wh'); }], [0.3, k => k.classList.add('st')], [0.62, k => sc(k, 0)], [0.78, k => k.classList.remove('st', 'wh')]]);
R.k5_hFull = k5H('k5he-full small', [[0.1, k => k.classList.add('st')], [0.26, k => k.classList.add('st2')], [0.62, k => k.classList.remove('st2')], [0.76, k => k.classList.remove('st')]]);

/* ===== P 浮出選單 ===== */
const K5P_CONTENT = `<div class="k5p-content"><div class="k5p-btn"><i></i><i></i><i></i></div><div class="k5p-in">${txt('w50', true)}${txt('w100')}${txt('w90')}<div class="k5p-cards"><i></i><i></i></div>${txt('w80')}${txt('w60')}</div><i class="k5p-dim"></i></div>`;
const k5pList = p => k5w(p).map((w, i) => `<a style="--i:${i}"><i></i>${esc(w)}</a>`).join('');
const k5P = (cls, menu, extra = []) => (root, p, ctx) => seq(root, ctx, p.dur, `<div class="k5p ${cls}">${menu(p)}${K5P_CONTENT}</div>`, [
  [0.05, ui => k3cur(ui, ui.querySelector('.k5p-btn'))],
  [0.16, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.k5p').classList.add('open'); ui.dispatchEvent(new CustomEvent('k5open')); }],
  [0.3, ui => cursor(ui, '27em', '11em')],
  ...extra,
  [0.7, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.k5p').classList.remove('open', 'open2'); ui.dispatchEvent(new CustomEvent('k5close')); }],
  [0.85, ui => cursor(ui, '30em', '14.5em')],
]);
const k5pBind = (fnOpen, fnClose) => (root, p, ctx, base) => { const stop = base(root, p, ctx); const obs = new MutationObserver(() => { const ui = root.querySelector('.ui'); if (ui && !ui._k5) { ui._k5 = 1; ui.addEventListener('k5open', () => fnOpen(ui)); ui.addEventListener('k5close', () => fnClose && fnClose(ui)); } }); obs.observe(root, { childList: true }); const ui = root.querySelector('.ui'); if (ui && !ui._k5) { ui._k5 = 1; ui.addEventListener('k5open', () => fnOpen(ui)); ui.addEventListener('k5close', () => fnClose && fnClose(ui)); } return () => { obs.disconnect(); stop && stop(); }; };
R.k5_pTopSide = k5P('k5p-topside', p => `<div class="k5p-menu"><div class="k5p-top"><b class="k5p-av"></b>王小明 <span>✉ ☆ ⚙</span></div><nav class="k5p-side">${k5pList(p)}</nav></div>`);
R.k5_pSideSlide = k5P('k5p-sideslide', p => `<nav class="k5p-menu">${k5pList(p)}</nav>`);
R.k5_pCorner = k5P('k5p-corner', p => `<nav class="k5p-menu"><div class="k5p-prof"><b class="k5p-av"></b>王小明</div>${k5pList(p)}</nav>`);
R.k5_pNested = k5P('k5p-nested', p => `<nav class="k5p-menu l1"><h4>選單</h4>${k5pList(p)}</nav><nav class="k5p-menu l2"><h4>‹ ${esc(k5w(p)[2] || '服務')}</h4><a>線上申辦</a><a>表單下載</a><a>進度查詢</a></nav>`,
  [[0.36, ui => { press(ui.querySelector('.ui-cur')); }], [0.32, ui => k3cur(ui, ui.querySelectorAll('.k5p-menu.l1 a')[2])], [0.38, ui => ui.querySelector('.k5p').classList.add('open2')], [0.5, ui => cursor(ui, '27em', '11em')], [0.58, ui => ui.querySelector('.k5p').classList.remove('open2')]]);
R.k5_pTopExpand = k5P('k5p-topexpand', p => `<nav class="k5p-menu">${k5w(p).map((w, i) => `<a style="--i:${i}"><i></i><span>${esc(w)}</span></a>`).join('')}</nav>`);
R.k5_pJelly = k5P('k5p-jelly', p => `<nav class="k5p-menu"><div class="k5p-prof"><b class="k5p-av"></b>王小明</div>${k5pList(p)}</nav>`);
{ const base = k5P('k5p-elastic', p => `<nav class="k5p-menu"><div class="k5p-body">${k5pList(p)}</div><svg class="k5p-edge" viewBox="0 0 40 100" preserveAspectRatio="none"><path d="M0,0 L0,0 Q0,50 0,100 L0,100 Z"/></svg></nav>`);
  R.k5_pElastic = (root, p, ctx) => k5pBind(ui => k5morph(ui.querySelector('.k5p-edge path'), [[0, 'M0,0 L0,0 Q0,50 0,100 L0,100 Z'], [.25, 'M0,0 L0,0 Q38,50 0,100 L0,100 Z'], [.5, 'M0,0 L0,0 Q-14,50 0,100 L0,100 Z'], [.7, 'M0,0 L0,0 Q8,50 0,100 L0,100 Z'], [.85, 'M0,0 L0,0 Q-3,50 0,100 L0,100 Z'], [1, 'M0,0 L0,0 Q0,50 0,100 L0,100 Z']], 900))(root, p, ctx, base); }
{ const base = k5P('k5p-bubble', p => `<nav class="k5p-menu"><svg class="k5p-shape" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0,0 L0,0 C0,30 0,70 0,100 L0,100 Z"/></svg><div class="k5p-body">${k5pList(p)}</div></nav>`);
  const P0 = 'M0,0 L0,0 C0,30 0,70 0,100 L0,100 Z', P1 = 'M0,0 L30,0 C110,25 110,75 30,100 L0,100 Z', P2 = 'M0,0 L100,0 C100,30 100,70 100,100 L0,100 Z';
  R.k5_pBubble = (root, p, ctx) => k5pBind(ui => k5morph(ui.querySelector('.k5p-shape path'), [[0, P0], [.45, P1], [1, P2]], 450), ui => k5morph(ui.querySelector('.k5p-shape path'), [[0, P2], [.5, P1], [1, P0]], 400))(root, p, ctx, base); }
{ const base = k5P('k5p-wave', p => `<nav class="k5p-menu"><svg class="k5p-wavesvg" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0,20 L0,10 Q12.5,0 25,10 T50,10 T75,10 T100,10 L100,20 Z"/></svg><div class="k5p-body">${k5w(p).map((w, i) => `<a style="--i:${i}"><i></i><span>${esc(w)}</span></a>`).join('')}</div></nav>`);
  const W1 = 'M0,20 L0,10 Q12.5,-2 25,10 T50,10 T75,10 T100,10 L100,20 Z', W0 = 'M0,20 L0,10 Q12.5,10 25,10 T50,10 T75,10 T100,10 L100,20 Z';
  R.k5_pWave = (root, p, ctx) => k5pBind(ui => k5morph(ui.querySelector('.k5p-wavesvg path'), [[0, W1], [1, W0]], 700, t => 1 - Math.pow(1 - t, 3)), ui => ui.querySelector('.k5p-wavesvg path').setAttribute('d', W1))(root, p, ctx, base); }

/* ===== L 選單指示線 ===== */
const k5L = name => (root, p, ctx) => {
  const ws = k5w(p).slice(0, 5), order = [1, 3, 0];
  const set = i => ui => { const nav = ui.querySelector('.k5l'), items = ui.querySelectorAll('.k5l-i'); k3cur(ui, items[i], .5, .7); setTimeout(() => { if (!nav.isConnected) return; press(ui.querySelector('.ui-cur')); items.forEach((a, j) => a.classList.toggle('cur', j === i)); nav.style.setProperty('--x', i); nav.classList.remove('mv'); void nav.offsetWidth; nav.classList.add('mv'); }, 260); };
  const steps = [[0.02, ui => { ui.querySelectorAll('.k5l-i')[0].classList.add('cur'); ui.querySelector('.k5l').style.setProperty('--x', 0); }], ...order.map((i, k) => [0.1 + k * 0.3, set(i)])];
  if (name === 'horatio') steps.push([0.25, ui => { const it = ui.querySelectorAll('.k5l-i')[2]; k3cur(ui, it, .5, .7); it.classList.add('hv'); setTimeout(() => it.classList.remove('hv'), 700); }]);
  return seq(root, ctx, p.dur, `<div class="k5l-wrap"><nav class="k5l k5l-${name}${['viola', 'antonio', 'miranda', 'ariel', 'caliban', 'horatio'].includes(name) ? ' k5l-box' : ''}" style="--n:${ws.length}">${ws.map((w, i) => `<a class="k5l-i" style="--i:${i}"><span class="k5l-t">${esc(w)}</span><i class="k5l-a"></i><i class="k5l-b"></i></a>`).join('')}<i class="k5l-bar"></i></nav></div>`, steps);
};
['alonso', 'sebastian', 'prospero', 'viola', 'antonio', 'miranda', 'ariel', 'caliban', 'ferdinand', 'adrian', 'francisco', 'trinculo', 'stephano', 'titania', 'juliet', 'horatio'].forEach(n => { R['k5_l' + n[0].toUpperCase() + n.slice(1)] = k5L(n); });

/* ===== R 選單滑入 ===== */
const k5R = name => (root, p, ctx) => {
  const items = k5w(p).slice(0, 4).map(s => s.split('|')), steps = [];
  items.forEach((_, i) => { steps.push([0.06 + i * 0.2, ui => { const it = ui.querySelectorAll('.k5r-i'); k3cur(ui, it[i].querySelector('.k5r-n'), .6, .8); it.forEach((x, j) => x.classList.toggle('hv', j === i)); }]); });
  steps.push([0.88, ui => { cursor(ui, '30em', '14.5em'); ui.querySelectorAll('.k5r-i').forEach(x => x.classList.remove('hv')); }]);
  const spl = s => chars(s).map((c, j) => `<span style="--j:${j}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('');
  return seq(root, ctx, p.dur, `<nav class="k5r k5r-${name}">${items.map(([n, l], i) => `<a class="k5r-i" style="--i:${i}"><span class="k5r-n">${spl(n || '')}</span><span class="k5r-l">${spl(l || '')}</span></a>`).join('')}</nav>`, steps);
};
['adsila', 'inola', 'ama', 'salal', 'yona', 'dustu', 'tsula', 'mohe'].forEach(n => { R['k5_r' + n[0].toUpperCase() + n.slice(1)] = k5R(n); });

/* ===== Y 疊層卡片 ===== */
const k5Y = name => (root, p, ctx) => seq(root, ctx, p.dur, `<div class="k5y k5y-${name}"><div class="k5y-stack">${[0, 1, 2, 3].map(i => `<i class="k5y-l" style="--i:${i};--s:${i % 2 ? 1 : -1}"></i>`).join('')}<div class="k5y-l top" style="--i:4"><div class="k5y-img"></div></div></div><div class="k5y-cap"><span class="c1">2026</span><b>${esc(p.text)}</b><span class="c2">PDF 4.2MB</span></div></div>`, [
  [0.05, ui => k3cur(ui, ui.querySelector('.k5y-stack'), .5, .55)], [0.2, ui => ui.querySelector('.k5y').classList.add('on')], [0.2 + 0.22 / p.dur, ui => ui.querySelector('.k5y').classList.add('on2')],
  [0.62, ui => cursor(ui, '29em', '14em')], [0.66, ui => ui.querySelector('.k5y').classList.remove('on', 'on2')],
]);
['vega', 'castor', 'hamal', 'polaris', 'alphard', 'altair', 'rigel', 'canopus', 'pollux', 'deneb'].forEach(n => { R['k5_y' + n[0].toUpperCase() + n.slice(1)] = k5Y(n); });
