/* 第四批渲染器：互動 UI（I01–I48）。每個示範是一小段「假頁面」+ 游標，用 JS 排程切換 class，動態本身交給 CSS transition（stage4.css）。
 * 工具：seq(root, ctx, dur, html, steps) — 每個週期重建 html，steps = [[週期比例, fn(ui)], ...]
 */
const CURSOR_SVG = '<svg viewBox="0 0 16 16"><path d="M2 1l4 13 2.2-5.3L13.5 6z" fill="#fff" stroke="#17171a" stroke-width="1.2" stroke-linejoin="round"/></svg>';
function uiRoot(root, html, cls = '') { root.innerHTML = `<div class="ui ${cls}">${html}</div>`; return root.firstChild; }
function cursor(ui, x, y) { let c = ui.querySelector('.ui-cur'); if (!c) { c = h('div', { class: 'ui-cur', html: CURSOR_SVG, 'aria-hidden': 'true' }); ui.appendChild(c); } c.style.left = x; c.style.top = y; return c; }
function press(c) { if (!c) return; c.classList.add('press'); setTimeout(() => c.classList.remove('press'), 140); }
function seq(root, ctx, dur, html, steps, cls = '') {
  ctx.partial = true;
  let timers = [];
  const run = () => {
    timers.forEach(clearTimeout); timers = [];
    const ui = uiRoot(root, html, cls);
    steps.forEach(([f, fn]) => timers.push(setTimeout(() => { if (ctx.alive && ctx.visible && ui.isConnected) fn(ui); }, f * dur * 1000)));
  };
  const stop = loop(ctx, dur * 1000, run);
  return () => { stop(); timers.forEach(clearTimeout); };
}
const txt = (w = 'w80', t = false) => `<div class="ui-txt ${w}${t ? ' t' : ''}"></div>`;
const PAGE = (extra = '') => `<div class="ui-hd"><div class="ui-logo"></div><div class="ui-txt w40" style="margin:0"></div><div class="ui-nav"><span>首頁</span><span>服務</span><span>關於</span></div></div><div class="ui-page" style="top:2.6em">${extra}${txt('w60', true)}${txt('w100')}${txt('w80')}${txt('w40')}</div>`;

/* ===== 開啟與浮層 ===== */
R.ui_modal = (root, p, ctx) => seq(root, ctx, p.dur, PAGE(`<div class="ui-btn" style="float:right">開啟</div>`) + `<div class="ui-dim"></div><div class="ui-modal"><div class="ui-x">×</div><h4>確認送出？</h4>${txt('w100')}${txt('w60')}<div class="ui-btn" style="margin-top:.5em">確定</div></div>`, [
  [0.02, ui => cursor(ui, '70%', '60%')], [0.14, ui => cursor(ui, '27.6em', '3.9em')],
  [0.26, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-dim').classList.add('on'); ui.querySelector('.ui-modal').classList.add('on'); }],
  [0.4, ui => cursor(ui, '22.6em', '5.2em')],
  [0.72, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-dim').classList.remove('on'); ui.querySelector('.ui-modal').classList.remove('on'); }],
]);
R.ui_drawer = (root, p, ctx) => seq(root, ctx, p.dur, PAGE() + `<div class="ui-dim"></div><div class="ui-drawer"><div class="ui-logo" style="margin-bottom:1em"></div>${txt('w60')}${txt('w80')}${txt('w40')}${txt('w60')}</div>`, [
  [0.02, ui => { ui.querySelector('.ui-hd').insertAdjacentHTML('afterbegin', '<div class="ui-burger"><i></i><i></i><i></i></div>'); ui.querySelector('.ui-burger').style.marginLeft = '0'; cursor(ui, '60%', '70%'); }],
  [0.12, ui => cursor(ui, '1.9em', '1.3em')],
  [0.24, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-dim').classList.add('on'); ui.querySelector('.ui-drawer').classList.add('on'); }],
  [0.4, ui => cursor(ui, '22em', '9em')],
  [0.7, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-dim').classList.remove('on'); ui.querySelector('.ui-drawer').classList.remove('on'); }],
]);
R.ui_sheet = (root, p, ctx) => seq(root, ctx, p.dur, PAGE() + `<div class="ui-dim"></div><div class="ui-sheet"><div class="ui-handle"></div>${txt('w40', true)}${txt('w80')}${txt('w60')}</div>`, [
  [0.1, ui => { ui.querySelector('.ui-dim').classList.add('on'); ui.querySelector('.ui-sheet').classList.add('on'); cursor(ui, '16em', '13em'); }],
  [0.35, ui => cursor(ui, '16em', '10.8em')],
  [0.5, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-sheet').classList.add('drag'); cursor(ui, '16em', '13.5em'); }],
  [0.66, ui => { ui.querySelector('.ui-sheet').classList.add('off'); ui.querySelector('.ui-dim').classList.remove('on'); cursor(ui, '16em', '15em'); }],
]);
R.ui_accordion = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-page"><div class="ui-acc">${['運費怎麼算？', '可以退換貨嗎？', '多久會到貨？'].map(q => `<div class="ui-acc-item"><div class="ui-acc-h">${q}</div><div class="ui-acc-b"><div>${txt('w100')}${txt('w70')}</div></div></div>`).join('')}</div></div>`, [
  [0.05, ui => cursor(ui, '14em', '3.2em')], [0.18, ui => { press(ui.querySelector('.ui-cur')); ui.querySelectorAll('.ui-acc-item')[0].classList.add('on'); }],
  [0.5, ui => cursor(ui, '14em', '9.4em')], [0.62, ui => { press(ui.querySelector('.ui-cur')); const it = ui.querySelectorAll('.ui-acc-item'); it[0].classList.remove('on'); it[1].classList.add('on'); }],
  [0.9, ui => { press(ui.querySelector('.ui-cur')); ui.querySelectorAll('.ui-acc-item')[1].classList.remove('on'); }],
]);
R.ui_dropdown = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-page" style="padding-top:2.2em"><div style="font-size:.85em;margin-bottom:.4em">所在縣市</div><div style="position:relative;display:inline-block"><div class="ui-field"><span class="val" style="color:var(--muted)">請選擇</span></div><div class="ui-list"><div>臺北市</div><div>新北市</div><div>臺中市</div><div>高雄市</div></div></div></div>`, [
  [0.05, ui => cursor(ui, '8em', '5.2em')], [0.18, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-list').classList.add('on'); }],
  [0.36, ui => cursor(ui, '7em', '9.6em')], [0.46, ui => ui.querySelectorAll('.ui-list div')[2].classList.add('hov')],
  [0.6, ui => { press(ui.querySelector('.ui-cur')); const v = ui.querySelector('.val'); v.textContent = '臺中市'; v.style.color = 'var(--fg)'; }],
  [0.68, ui => ui.querySelector('.ui-list').classList.remove('on')],
]);
R.ui_tooltip = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-page" style="padding-top:5em;text-align:center;font-size:1.1em">統一編號<span class="ui-q">?</span><div class="ui-tip" style="left:55.5%;top:3.1em">請輸入 8 位數字，不含符號</div></div>`, [
  [0.05, ui => cursor(ui, '24em', '12em')], [0.2, ui => cursor(ui, '18.4em', '6.6em')],
  [0.38, ui => ui.querySelector('.ui-tip').classList.add('on')],
  [0.78, ui => { cursor(ui, '26em', '12em'); ui.querySelector('.ui-tip').classList.remove('on'); }],
]);
R.ui_popover = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-page"><div class="ui-btn ghost" style="position:absolute;left:3em;top:9.5em">說明</div><div class="ui-pop" style="left:2.4em;top:2.6em">這個欄位會顯示在對外網頁上。<div class="ui-btn" style="margin-top:.6em;padding:.35em .9em">OK</div></div></div>`, [
  [0.05, ui => cursor(ui, '20em', '12em')], [0.18, ui => cursor(ui, '5.4em', '10.6em')],
  [0.3, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-pop').classList.add('on'); }],
  [0.5, ui => cursor(ui, '5.2em', '7.4em')],
  [0.72, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-pop').classList.remove('on'); }],
]);
R.ui_toast = (root, p, ctx) => seq(root, ctx, p.dur, PAGE(`<div class="ui-btn" style="float:right">儲存</div>`) + `<div class="ui-toast" style="--hold:${(p.dur * 0.45).toFixed(2)}s"><span style="color:#4fd1a1">✓</span> 已儲存變更<i></i></div>`, [
  [0.02, ui => cursor(ui, '60%', '65%')], [0.12, ui => cursor(ui, '27.6em', '3.9em')],
  [0.22, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-toast').classList.add('on'); }],
  [0.72, ui => ui.querySelector('.ui-toast').classList.add('off')],
]);

/* ===== 選擇與切換 ===== */
R.ui_tabs = (root, p, ctx) => {
  const names = ['總覽', '規格', '評價'];
  const go = (ui, i) => { const t = ui.querySelectorAll('.ui-tabs span'); t.forEach((s, k) => s.classList.toggle('on', k === i)); const el = t[i], bar = ui.querySelector('.ui-tabs i'); bar.style.width = el.offsetWidth + 'px'; bar.style.transform = `translateX(${el.offsetLeft}px)`; const pn = ui.querySelector('.ui-panel'); pn.classList.add('out'); setTimeout(() => { pn.innerHTML = `${txt(['w80', 'w60', 'w100'][i], true)}${txt(['w100', 'w40', 'w60'][i])}${txt('w60')}`; pn.classList.remove('out'); }, 110); };
  return seq(root, ctx, p.dur, `<div class="ui-page"><div class="ui-tabs">${names.map((n, i) => `<span class="${i ? '' : 'on'}">${n}</span>`).join('')}<i></i></div><div class="ui-panel">${txt('w80', true)}${txt('w100')}${txt('w60')}</div></div>`, [
    [0.01, ui => { const el = ui.querySelector('.ui-tabs span'); const bar = ui.querySelector('.ui-tabs i'); bar.style.transition = 'none'; bar.style.width = el.offsetWidth + 'px'; bar.style.transform = `translateX(${el.offsetLeft}px)`; requestAnimationFrame(() => bar.style.transition = ''); cursor(ui, '12em', '9em'); }],
    [0.12, ui => cursor(ui, '6.5em', '2.4em')], [0.24, ui => { press(ui.querySelector('.ui-cur')); go(ui, 1); }],
    [0.42, ui => cursor(ui, '10.2em', '2.4em')], [0.54, ui => { press(ui.querySelector('.ui-cur')); go(ui, 2); }],
    [0.72, ui => cursor(ui, '3em', '2.4em')], [0.84, ui => { press(ui.querySelector('.ui-cur')); go(ui, 0); }],
  ]);
};
R.ui_carousel = (root, p, ctx) => {
  const cols = ['var(--c1)', 'var(--t2)', 'var(--t3)'];
  const go = (ui, i) => { ui.querySelector('.ui-track').style.transform = `translateX(${-i * 100}%)`; ui.querySelectorAll('.ui-dots i').forEach((d, k) => d.classList.toggle('on', k === i)); };
  return seq(root, ctx, p.dur, `<div class="ui-page" style="padding:1.2em 4em .6em"><div style="position:relative;height:9.6em;border-radius:.7em;overflow:hidden"><div class="ui-track">${cols.map((c, i) => `<div style="background:${c}">${i + 1}</div>`).join('')}</div></div><div class="ui-dots"><i class="on"></i><i></i><i></i></div><div class="ui-arrow" style="left:1.2em">‹</div><div class="ui-arrow" style="right:1.2em">›</div></div>`, [
    [0.03, ui => cursor(ui, '24em', '13em')], [0.14, ui => cursor(ui, '29.3em', '7.3em')],
    [0.26, ui => { press(ui.querySelector('.ui-cur')); go(ui, 1); }], [0.5, ui => { press(ui.querySelector('.ui-cur')); go(ui, 2); }], [0.74, ui => { press(ui.querySelector('.ui-cur')); go(ui, 0); }],
  ]);
};
R.ui_toggle = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-page" style="padding:2.2em 6em">${['電子郵件通知', '推播通知', '行銷訊息'].map(t => `<div class="ui-sw"><i></i><span>${t}</span></div>`).join('')}</div>`, [
  [0.02, ui => cursor(ui, '20em', '12em')], [0.14, ui => cursor(ui, '7.6em', '3.2em')], [0.24, ui => { press(ui.querySelector('.ui-cur')); ui.querySelectorAll('.ui-sw')[0].classList.add('on'); }],
  [0.32, ui => cursor(ui, '7.6em', '6.3em')], [0.42, ui => { press(ui.querySelector('.ui-cur')); ui.querySelectorAll('.ui-sw')[1].classList.add('on'); }],
  [0.5, ui => cursor(ui, '7.6em', '9.4em')], [0.6, ui => { press(ui.querySelector('.ui-cur')); ui.querySelectorAll('.ui-sw')[2].classList.add('on'); }],
  [0.78, ui => { press(ui.querySelector('.ui-cur')); ui.querySelectorAll('.ui-sw')[2].classList.remove('on'); }], [0.86, ui => cursor(ui, '7.6em', '6.3em')], [0.93, ui => { press(ui.querySelector('.ui-cur')); ui.querySelectorAll('.ui-sw')[1].classList.remove('on'); ui.querySelectorAll('.ui-sw')[0].classList.remove('on'); }],
]);
R.ui_segment = (root, p, ctx) => {
  const data = [[40, 70, 55, 90, 60, 75, 50], [60, 85, 70, 95, 80, 90, 65], [90, 60, 75, 50, 85, 70, 95]];
  const go = (ui, i) => { ui.querySelectorAll('.ui-seg span').forEach((s, k) => s.classList.toggle('on', k === i)); ui.querySelector('.ui-seg i').style.transform = `translateX(${i * 100}%)`; ui.querySelectorAll('.ui-bars i').forEach((b, k) => b.style.height = data[i][k] + '%'); };
  return seq(root, ctx, p.dur, `<div class="ui-page" style="padding:1.6em 6em"><div class="ui-seg"><span class="on">日</span><span>週</span><span>月</span><i></i></div><div class="ui-bars">${data[0].map(v => `<i style="height:${v}%"></i>`).join('')}</div></div>`, [
    [0.03, ui => cursor(ui, '20em', '12em')], [0.14, ui => cursor(ui, '12em', '2.6em')], [0.26, ui => { press(ui.querySelector('.ui-cur')); go(ui, 1); }],
    [0.42, ui => cursor(ui, '16em', '2.6em')], [0.52, ui => { press(ui.querySelector('.ui-cur')); go(ui, 2); }],
    [0.72, ui => cursor(ui, '8em', '2.6em')], [0.82, ui => { press(ui.querySelector('.ui-cur')); go(ui, 0); }],
  ]);
};
R.ui_chips = (root, p, ctx) => {
  const cats = ['設計', '開發', '設計', '行銷', '開發', '設計'];
  const set = (ui, name) => { ui.querySelectorAll('.ui-chip').forEach(c => c.classList.toggle('on', c.textContent === name)); ui.querySelectorAll('.ui-mini div').forEach((d, k) => d.classList.toggle('dim', !!name && cats[k] !== name)); };
  return seq(root, ctx, p.dur, `<div class="ui-page"><div>${['全部', '設計', '開發', '行銷'].map(c => `<span class="ui-chip">${c}</span>`).join('')}</div><div class="ui-mini">${cats.map(() => '<div></div>').join('')}</div>${txt('w100')}${txt('w60')}</div>`, [
    [0.03, ui => cursor(ui, '20em', '12em')], [0.14, ui => cursor(ui, '6.2em', '2.2em')], [0.26, ui => { press(ui.querySelector('.ui-cur')); set(ui, '設計'); }],
    [0.46, ui => cursor(ui, '9.6em', '2.2em')], [0.56, ui => { press(ui.querySelector('.ui-cur')); set(ui, '開發'); }],
    [0.78, ui => { press(ui.querySelector('.ui-cur')); set(ui, ''); }],
  ]);
};
R.ui_range = (root, p, ctx) => {
  const set = (ui, lo, hi) => { ui.querySelector('.ui-rng i').style.left = lo + '%'; ui.querySelector('.ui-rng i').style.right = (100 - hi) + '%'; const b = ui.querySelectorAll('.ui-rng b'); b[0].style.left = lo + '%'; b[1].style.left = hi + '%'; ui.querySelector('.ui-rng-l').textContent = `$${lo} – $${hi}`; };
  return seq(root, ctx, p.dur, `<div class="ui-page" style="padding:3.4em 5em"><div style="font-size:.85em;margin-bottom:1.2em">價格範圍</div><div class="ui-rng"><div class="ui-rng-l">$0 – $100</div><i style="left:0;right:0"></i><b style="left:0"></b><b style="left:100%"></b></div></div>`, [
    [0.03, ui => cursor(ui, '27em', '7.6em')], [0.14, ui => { ui.querySelectorAll('.ui-rng b')[1].classList.add('drag'); press(ui.querySelector('.ui-cur')); }],
    [0.2, ui => { let v = 100; const t = setInterval(() => { v -= 2; if (!ui.isConnected || v <= 70) { clearInterval(t); ui.querySelectorAll('.ui-rng b')[1].classList.remove('drag'); } const lo = +ui.querySelectorAll('.ui-rng b')[0].style.left.replace('%', '') || 0; set(ui, lo, Math.max(70, v)); cursor(ui, (5 + 22 * Math.max(70, v) / 100) + 'em', '7.6em'); }, 30); }],
    [0.46, ui => cursor(ui, '5em', '7.6em')], [0.58, ui => { ui.querySelectorAll('.ui-rng b')[0].classList.add('drag'); press(ui.querySelector('.ui-cur')); }],
    [0.64, ui => { let v = 0; const t = setInterval(() => { v += 2; if (!ui.isConnected || v >= 30) { clearInterval(t); ui.querySelectorAll('.ui-rng b')[0].classList.remove('drag'); } set(ui, Math.min(30, v), 70); cursor(ui, (5 + 22 * Math.min(30, v) / 100) + 'em', '7.6em'); }, 30); }],
    [0.9, ui => { ui.querySelectorAll('.ui-rng b').forEach(b => b.style.transition = 'left .4s ease-out'); ui.querySelector('.ui-rng i').style.transition = 'left .4s,right .4s'; set(ui, 0, 100); cursor(ui, '27em', '11em'); }],
  ]);
};
R.ui_stepper = (root, p, ctx) => {
  const set = (ui, v) => { const b = ui.querySelector('.ui-step b'); b.textContent = v; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); ui.querySelectorAll('.ui-step span')[0].style.opacity = v <= 1 ? .35 : 1; };
  const hit = (ui, i) => { const s = ui.querySelectorAll('.ui-step span')[i]; press(ui.querySelector('.ui-cur')); s.classList.add('press'); setTimeout(() => s.classList.remove('press'), 120); };
  return seq(root, ctx, p.dur, `<div class="ui-page" style="display:grid;place-items:center"><div style="text-align:center"><div style="font-size:.85em;margin-bottom:.6em">數量</div><div class="ui-step"><span style="opacity:.35">−</span><b>1</b><span>+</span></div></div></div>`, [
    [0.03, ui => cursor(ui, '20em', '13em')], [0.14, ui => cursor(ui, '18.4em', '9em')],
    [0.26, ui => { hit(ui, 1); set(ui, 2); }], [0.36, ui => { hit(ui, 1); set(ui, 3); }], [0.46, ui => { hit(ui, 1); set(ui, 4); }],
    [0.58, ui => cursor(ui, '13.6em', '9em')], [0.7, ui => { hit(ui, 0); set(ui, 3); }], [0.78, ui => { hit(ui, 0); set(ui, 2); }], [0.86, ui => { hit(ui, 0); set(ui, 1); }],
  ]);
};
R.ui_pagination = (root, p, ctx) => {
  const go = (ui, i) => { ui.querySelectorAll('.ui-pg span').forEach((s, k) => s.classList.toggle('on', k === i)); const rows = ui.querySelector('.ui-rows'); rows.classList.add('out'); setTimeout(() => { rows.innerHTML = [0, 1, 2].map(k => `<div><div class="ui-av" style="opacity:${.4 + ((i + k) % 3) * .3}"></div>${txt(['w60', 'w80', 'w40'][(i + k) % 3])}</div>`).join(''); rows.classList.remove('out'); }, 130); };
  return seq(root, ctx, p.dur, `<div class="ui-page" style="padding:1.2em 4em"><div class="ui-rows">${[0, 1, 2].map(k => `<div><div class="ui-av"></div>${txt(['w60', 'w80', 'w40'][k])}</div>`).join('')}</div><div class="ui-pg"><span class="on">1</span><span>2</span><span>3</span><span>›</span></div></div>`, [
    [0.03, ui => cursor(ui, '26em', '4em')], [0.14, ui => cursor(ui, '15.6em', '10.6em')], [0.26, ui => { press(ui.querySelector('.ui-cur')); go(ui, 1); }],
    [0.46, ui => cursor(ui, '17.8em', '10.6em')], [0.56, ui => { press(ui.querySelector('.ui-cur')); go(ui, 2); }],
    [0.74, ui => cursor(ui, '13.4em', '10.6em')], [0.84, ui => { press(ui.querySelector('.ui-cur')); go(ui, 0); }],
  ]);
};

/* ===== 導覽與狀態 ===== */
R.ui_hamburger = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-hd"><div class="ui-logo"></div><div class="ui-txt w40" style="margin:0"></div><div class="ui-burger"><i></i><i></i><i></i></div></div><div class="ui-menu">${['首頁', '服務項目', '最新消息', '聯絡我們'].map((t, i) => `<div style="transition-delay:${i * 60}ms">${t}</div>`).join('')}</div><div class="ui-page" style="top:2.6em">${txt('w60', true)}${txt('w100')}${txt('w80')}</div>`, [
  [0.03, ui => cursor(ui, '20em', '10em')], [0.14, ui => cursor(ui, '29.8em', '1.6em')],
  [0.26, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-burger').classList.add('on'); ui.querySelector('.ui-menu').classList.add('on'); }],
  [0.72, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-burger').classList.remove('on'); ui.querySelector('.ui-menu').classList.remove('on'); }],
]);
R.ui_breadcrumb = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-page"><div class="ui-crumb"><span>首頁</span><span>›</span><span>產品</span><span class="sep">›</span><span class="cur">詳細</span></div><div class="ui-view" style="height:9em"><div class="detail"><div style="display:flex;gap:1em"><div style="width:7em;height:5em;border-radius:.5em;background:var(--ph)"></div><div style="flex:1">${txt('w80', true)}${txt('w100')}${txt('w60')}</div></div></div><div class="list r"><div class="ui-mini" style="margin:0;grid-template-columns:repeat(4,1fr)">${[0, 1, 2, 3].map(() => '<div style="height:4em;background:var(--soft)"></div>').join('')}</div>${txt('w100')}</div></div></div>`, [
  [0.03, ui => cursor(ui, '20em', '12em')], [0.14, ui => cursor(ui, '5.2em', '2.1em')],
  [0.26, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.detail').classList.add('l'); ui.querySelector('.list').classList.remove('r'); const c = ui.querySelectorAll('.ui-crumb span'); c[2].classList.add('cur'); c[3].classList.add('hid'); c[4].classList.add('hid'); }],
  [0.5, ui => cursor(ui, '9em', '6.5em')],
  [0.64, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.detail').classList.remove('l'); ui.querySelector('.list').classList.add('r'); const c = ui.querySelectorAll('.ui-crumb span'); c[2].classList.remove('cur'); c[3].classList.remove('hid'); c[4].classList.remove('hid'); }],
]);
R.ui_megamenu = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-hd"><div class="ui-logo"></div><div class="ui-nav" style="font-size:1em"><span class="t">產品</span><span>方案</span><span>資源</span></div></div><div class="ui-mega">${[0, 1, 2].map(i => `<div style="transition-delay:${i * 60 + 80}ms">${txt('w60', true)}${txt('w80')}${txt('w60')}${txt('w70')}</div>`).join('')}<div style="transition-delay:260ms"><div class="img"></div></div></div><div class="ui-page" style="top:2.6em">${txt('w60', true)}${txt('w100')}${txt('w80')}</div>`, [
  [0.03, ui => cursor(ui, '18em', '11em')], [0.16, ui => cursor(ui, '24.4em', '1.4em')],
  [0.3, ui => { ui.querySelector('.ui-mega').classList.add('on'); ui.querySelector('.t').style.color = 'var(--accent)'; }],
  [0.45, ui => cursor(ui, '14em', '5.5em')], [0.7, ui => cursor(ui, '10em', '13em')],
  [0.78, ui => { ui.querySelector('.ui-mega').classList.remove('on'); ui.querySelector('.t').style.color = ''; }],
]);
R.ui_steps = (root, p, ctx) => {
  const go = (ui, n) => { const b = ui.querySelectorAll('.ui-steps b'), l = ui.querySelectorAll('.ui-steps i'); b.forEach((x, k) => { x.classList.toggle('done', k < n); x.classList.toggle('cur', k === n); }); l.forEach((x, k) => x.classList.toggle('on', k < n)); };
  return seq(root, ctx, p.dur, `<div class="ui-page" style="padding:1.4em 4em"><div class="ui-steps"><b class="cur"><span>1</span></b><i></i><b><span>2</span></b><i></i><b><span>3</span></b><i></i><b><span>4</span></b></div><div style="text-align:center"><div class="ui-btn">下一步</div></div></div>`, [
    [0.03, ui => cursor(ui, '26em', '4em')], [0.14, ui => cursor(ui, '16.6em', '8em')],
    [0.26, ui => { press(ui.querySelector('.ui-cur')); go(ui, 1); }], [0.44, ui => { press(ui.querySelector('.ui-cur')); go(ui, 2); }], [0.62, ui => { press(ui.querySelector('.ui-cur')); go(ui, 3); }], [0.8, ui => { press(ui.querySelector('.ui-cur')); go(ui, 4); ui.querySelector('.ui-btn').textContent = '完成'; }],
  ]);
};
R.ui_skeleton = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-page" style="padding:2em 5em"><div class="ui-card" style="display:flex;gap:1em;align-items:flex-start;padding:1.2em"><div style="position:relative;width:3.2em;height:3.2em;flex:none"><div class="ui-sk" style="position:absolute;inset:0;border-radius:50%"></div><div class="ui-fade hid real" style="position:absolute;inset:0;border-radius:50%;background:var(--accent)"></div></div><div style="flex:1;position:relative"><div class="sk"><div class="ui-sk" style="height:.9em;width:45%;border-radius:.3em;margin:.2em 0 .7em"></div><div class="ui-sk" style="height:.6em;width:90%;border-radius:.3em;margin:.5em 0"></div><div class="ui-sk" style="height:.6em;width:70%;border-radius:.3em;margin:.5em 0"></div></div><div class="ui-fade hid real" style="position:absolute;inset:0"><div style="font-weight:700;margin:.1em 0 .5em">王小明</div><div style="font-size:.9em;line-height:1.5;color:color-mix(in srgb,var(--fg) 70%,transparent)">設計中心 UI 設計師。<br>負責入口網與無障礙檢測。</div></div></div></div></div>`, [
  [0.5, ui => { ui.querySelectorAll('.ui-sk').forEach(s => s.classList.add('ui-fade', 'hid')); ui.querySelectorAll('.real').forEach(r => r.classList.remove('hid')); }],
]);
R.ui_spinner = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-page" style="padding:1.6em 7em"><div class="ui-card" style="padding:1.2em;position:relative;transition:opacity .2s">${txt('w50', true)}${txt('w100')}${txt('w70')}<div class="ui-btn" style="margin-top:.4em">送出</div><div class="ov" style="position:absolute;inset:0;display:grid;place-items:center;background:color-mix(in srgb,var(--bg) 80%,transparent);opacity:0;transition:opacity .2s;border-radius:.7em"><div style="position:relative;display:grid;place-items:center"><div class="ui-spin" style="opacity:0"></div><div class="ui-check" style="position:absolute"></div></div></div></div></div>`, [
  [0.03, ui => cursor(ui, '24em', '12em')], [0.14, ui => cursor(ui, '10.4em', '10.4em')],
  [0.26, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ov').style.opacity = 1; ui.querySelector('.ui-spin').style.opacity = 1; cursor(ui, '24em', '12em'); }],
  [0.6, ui => { ui.querySelector('.ui-spin').style.opacity = 0; ui.querySelector('.ui-check').classList.add('on'); }],
  [0.85, ui => { ui.querySelector('.ov').style.opacity = 0; }],
]);
R.ui_badge = (root, p, ctx) => {
  const bump = (ui, n) => { const b = ui.querySelector('.ui-badge'), bell = ui.querySelector('.ui-bell'); b.textContent = n; b.classList.add('on'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); bell.classList.remove('ring'); void bell.offsetWidth; bell.classList.add('ring'); };
  return seq(root, ctx, p.dur, `<div class="ui-hd"><div class="ui-logo"></div><div class="ui-txt w40" style="margin:0"></div><div style="margin-left:auto;position:relative"><div class="ui-bell"><svg viewBox="0 0 24 24" width="60%" height="60%"><path d="M12 2a6 6 0 0 0-6 6v4l-2 3v1h16v-1l-2-3V8a6 6 0 0 0-6-6zm-2 17a2 2 0 0 0 4 0" fill="currentColor"/></svg></div><div class="ui-badge"></div></div></div><div class="ui-page" style="top:2.6em">${txt('w60', true)}${txt('w100')}${txt('w80')}${txt('w40')}</div>`, [
    [0.02, ui => cursor(ui, '14em', '11em')],
    [0.16, ui => bump(ui, 1)], [0.34, ui => bump(ui, 2)], [0.52, ui => bump(ui, 3)],
    [0.62, ui => cursor(ui, '29.4em', '1.4em')], [0.78, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-badge').classList.remove('on'); }],
  ]);
};
R.ui_empty = (root, p, ctx) => {
  const del = (ui, i) => { const r = ui.querySelectorAll('.ui-rows>div')[i]; press(ui.querySelector('.ui-cur')); r.classList.add('gone'); setTimeout(() => r.classList.add('zero'), 220); };
  return seq(root, ctx, p.dur, `<div class="ui-page" style="padding:1.2em 4em"><div class="ui-rows">${[0, 1, 2].map(k => `<div><div class="ui-av"></div>${txt(['w60', 'w80', 'w40'][k])}<span style="opacity:.5">🗑</span></div>`).join('')}</div><div class="ui-emptybox"><div class="box"></div><div style="font-size:.9em;margin-bottom:.5em">還沒有項目</div><div class="ui-btn" style="padding:.4em 1em">＋ 新增</div></div></div>`, [
    [0.03, ui => cursor(ui, '27.4em', '2.2em')], [0.16, ui => del(ui, 0)], [0.34, ui => del(ui, 1)], [0.52, ui => del(ui, 2)],
    [0.7, ui => { ui.querySelector('.ui-emptybox').classList.add('on'); cursor(ui, '22em', '12em'); }],
  ]);
};

/* ===== 捲動效果 ===== */
R.ui_parallax = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-scroll" style="background:linear-gradient(#7d8fc9,#3a4a7a)"><div class="ui-layer far" style="top:5em;height:12em;background:#55679f;clip-path:polygon(0 60%,15% 30%,30% 55%,45% 20%,60% 50%,75% 25%,90% 45%,100% 35%,100% 100%,0 100%)"></div><div class="ui-layer mid" style="top:7em;height:12em;background:#2f3f6e;clip-path:polygon(0 50%,20% 25%,35% 45%,55% 15%,70% 40%,85% 20%,100% 45%,100% 100%,0 100%)"></div><div class="ui-layer near" style="top:11em;height:10em;background:#141a30"></div><div class="ui-layer near" style="top:3em;text-align:center;color:#f4f0e6;font-size:1.8em;font-weight:900;letter-spacing:.05em">山與海</div></div>`, [
  [0.15, ui => { ui.querySelectorAll('.ui-layer').forEach(l => l.style.setProperty('--t', (p.dur * 0.45) + 's')); ui.querySelector('.far').style.transform = 'translateY(-1.2em)'; ui.querySelector('.mid').style.transform = 'translateY(-3em)'; ui.querySelectorAll('.near').forEach(n => n.style.transform = 'translateY(-6em)'); }],
  [0.72, ui => ui.querySelectorAll('.ui-layer').forEach(l => { l.style.setProperty('--t', '.5s'); l.style.transform = ''; })],
]);
R.ui_reveal = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-scroll"><div style="padding:1.4em 1.6em;--t:${(p.dur * 0.55).toFixed(2)}s">${txt('w60', true)}${txt('w100')}${txt('w80')}<div style="height:3em"></div><div class="ui-reveal" style="height:.9em;width:40%;background:var(--soft);border-radius:.3em;margin-bottom:.8em"></div><div style="display:flex;gap:.8em;margin-bottom:1em">${[0, 1, 2].map(i => `<div class="ui-card ui-reveal" style="flex:1;height:4.2em;transition-delay:${i * 100}ms"></div>`).join('')}</div><div class="ui-reveal" style="transition-delay:200ms">${txt('w100')}${txt('w70')}</div><div style="height:6em"></div></div></div>`, [
  [0.1, ui => ui.querySelector('.ui-scroll>div').style.transform = 'translateY(-7.4em)'],
  [0.42, ui => ui.querySelectorAll('.ui-reveal').forEach(r => r.classList.add('on'))],
]);
R.ui_sticky = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-scroll"><div style="padding:3.4em 1.6em 0;--t:${(p.dur * 0.55).toFixed(2)}s">${txt('w60', true)}${txt('w100')}${txt('w80')}${txt('w90')}${txt('w60')}${txt('w100')}${txt('w70')}${txt('w100')}${txt('w80')}${txt('w90')}${txt('w60')}${txt('w100')}</div></div><div class="ui-hd" style="position:absolute;left:0;right:0;top:0;height:3em"><div class="ui-logo"></div><div class="ui-txt w40" style="margin:0"></div><div class="ui-nav"><span>首頁</span><span>服務</span><span>關於</span></div></div>`, [
  [0.1, ui => { ui.querySelector('.ui-scroll>div').style.transform = 'translateY(-9em)'; }],
  [0.14, ui => ui.querySelector('.ui-hd').classList.add('small')],
  [0.7, ui => { ui.querySelector('.ui-scroll>div').style.setProperty('--t', '.6s'); ui.querySelector('.ui-scroll>div').style.transform = ''; }],
  [0.78, ui => ui.querySelector('.ui-hd').classList.remove('small')],
]);
R.ui_pinning = (root, p, ctx) => {
  const sw = (ui, n, t) => { const b = ui.querySelector('.ui-pin b'), s = ui.querySelector('.ui-pin span'); b.classList.add('sw'); s.style.opacity = 0; setTimeout(() => { b.textContent = n; s.textContent = t; b.classList.remove('sw'); s.style.opacity = 1; }, 300); };
  return seq(root, ctx, p.dur, `<div class="ui-scroll"><div style="padding:1.4em 1.6em 0 13em;--t:${(p.dur * 0.7).toFixed(2)}s">${[0, 1, 2].map(() => `<div style="height:7.6em">${txt('w60', true)}${txt('w100')}${txt('w90')}${txt('w70')}</div>`).join('')}</div></div><div class="ui-pin"><b>01</b><span style="font-weight:700;transition:opacity .3s">需求訪談</span></div>`, [
    [0.1, ui => ui.querySelector('.ui-scroll>div').style.transform = 'translateY(-15.2em)'],
    [0.32, ui => sw(ui, '02', '線框與原型')], [0.58, ui => sw(ui, '03', '視覺與切版')],
  ]);
};
R.ui_hscroll = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-scroll"><div style="padding:1.4em 1.6em;--t:${(p.dur * 0.6).toFixed(2)}s">${txt('w50', true)}<div class="track" style="display:flex;gap:1em;margin-top:1em;transition:transform ${(p.dur * 0.6).toFixed(2)}s cubic-bezier(.4,0,.2,1)">${['var(--c1)', 'var(--t2)', 'var(--t3)', 'var(--t1)'].map((c, i) => `<div class="ui-hcard" style="background:${c}">0${i + 1}</div>`).join('')}</div></div></div><div style="position:absolute;right:.6em;top:1em;bottom:1em;width:.35em;border-radius:.2em;background:var(--soft)"><i class="thumb" style="position:absolute;left:0;right:0;top:0;height:30%;border-radius:.2em;background:var(--muted);transition:top ${(p.dur * 0.6).toFixed(2)}s cubic-bezier(.4,0,.2,1)"></i></div>`, [
  [0.12, ui => { ui.querySelector('.track').style.transform = 'translateX(-11.2em)'; ui.querySelector('.thumb').style.top = '70%'; }],
  [0.76, ui => { ui.querySelector('.track').style.transitionDuration = '.6s'; ui.querySelector('.thumb').style.transitionDuration = '.6s'; ui.querySelector('.track').style.transform = ''; ui.querySelector('.thumb').style.top = '0'; }],
]);
R.ui_snap = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-scroll"><div style="--t:.5s">${['var(--c1)', 'var(--t2)', 'var(--t3)'].map((c, i) => `<div style="height:16em;background:${c};display:grid;place-items:center;color:#fff;font-size:2em;font-weight:900">區塊 ${i + 1}</div>`).join('')}</div></div>`, [
  [0.1, ui => { const d = ui.querySelector('.ui-scroll>div'); d.style.setProperty('--t', '.35s'); d.style.transform = 'translateY(-6em)'; }],
  [0.22, ui => ui.querySelector('.ui-scroll>div').style.transform = 'translateY(-16em)'],
  [0.46, ui => ui.querySelector('.ui-scroll>div').style.transform = 'translateY(-24em)'],
  [0.58, ui => ui.querySelector('.ui-scroll>div').style.transform = 'translateY(-32em)'],
  [0.86, ui => { const d = ui.querySelector('.ui-scroll>div'); d.style.setProperty('--t', '.6s'); d.style.transform = ''; }],
]);
R.ui_progress = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-prog"></div><div class="ui-scroll"><div style="padding:1.6em 3em;--t:${(p.dur * 0.6).toFixed(2)}s">${txt('w60', true)}${txt('w100')}${txt('w90')}${txt('w100')}${txt('w70')}${txt('w100')}${txt('w90')}${txt('w60')}${txt('w100')}${txt('w80')}${txt('w100')}${txt('w90')}${txt('w40')}</div></div>`, [
  [0.1, ui => { ui.querySelector('.ui-scroll>div').style.transform = 'translateY(-10em)'; const b = ui.querySelector('.ui-prog'); b.style.transition = `transform ${(p.dur * 0.6).toFixed(2)}s cubic-bezier(.4,0,.2,1)`; b.style.transform = 'scaleX(1)'; }],
  [0.8, ui => { ui.querySelector('.ui-scroll>div').style.setProperty('--t', '.5s'); ui.querySelector('.ui-scroll>div').style.transform = ''; const b = ui.querySelector('.ui-prog'); b.style.transition = 'transform .5s'; b.style.transform = 'scaleX(0)'; }],
]);
R.ui_highlight = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-scroll"><div class="ui-para" style="padding:1.6em 2.4em;--t:${(p.dur * 0.4).toFixed(2)}s">${txt('w40', true)}${txt('w100')}${txt('w90')}<div style="height:8em"></div><p style="margin:0">政府網站的無障礙檢測會看<span class="ui-mark">自動播放內容</span>：連續動畫超過 5 秒要提供<span class="ui-mark">暫停機制</span>，閃爍不可超過每秒 3 次。</p><div style="height:6em"></div></div></div>`, [
  [0.1, ui => ui.querySelector('.ui-scroll>div').style.transform = 'translateY(-10.5em)'],
  [0.48, ui => ui.querySelectorAll('.ui-mark').forEach((m, i) => setTimeout(() => m.classList.add('on'), i * 150))],
]);

/* ===== 滑入與點擊 ===== */
R.ui_lift = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-cards3" style="padding-top:3.4em">${[0, 1, 2].map(() => `<div class="ui-card">${txt('w60', true)}${txt('w100')}</div>`).join('')}</div>`, [
  [0.02, ui => cursor(ui, '2em', '13em')],
  [0.14, ui => cursor(ui, '6.4em', '6.8em')], [0.2, ui => ui.querySelectorAll('.ui-card')[0].classList.add('lift')],
  [0.4, ui => { cursor(ui, '16em', '6.8em'); ui.querySelectorAll('.ui-card')[0].classList.remove('lift'); }], [0.47, ui => ui.querySelectorAll('.ui-card')[1].classList.add('lift')],
  [0.66, ui => { cursor(ui, '25.6em', '6.8em'); ui.querySelectorAll('.ui-card')[1].classList.remove('lift'); }], [0.73, ui => ui.querySelectorAll('.ui-card')[2].classList.add('lift')],
  [0.9, ui => { cursor(ui, '30em', '13em'); ui.querySelectorAll('.ui-card')[2].classList.remove('lift'); }],
]);
R.ui_imgzoom = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-page" style="padding-top:1.2em"><div class="ui-card" style="width:13em;margin:0 auto;padding:.6em"><div class="ui-frame" style="margin:0;width:100%;height:7.6em"><div class="img"></div><div class="cap">臺中市政府入口網</div></div>${txt('w60', true)}</div></div>`, [
  [0.02, ui => cursor(ui, '27em', '13em')], [0.16, ui => cursor(ui, '17em', '6em')], [0.26, ui => ui.querySelector('.ui-frame').classList.add('on')],
  [0.7, ui => { cursor(ui, '28em', '14em'); ui.querySelector('.ui-frame').classList.remove('on'); }],
]);
R.ui_follower = (root, p, ctx) => {
  const ui = uiRoot(root, `<div class="ui-page" style="display:grid;place-items:center"><div class="ui-btn ghost" style="padding:.8em 2em">了解更多</div></div><div class="ui-dot"></div>`);
  const cur = cursor(ui, '50%', '50%'); cur.style.transition = 'none';
  const dot = ui.querySelector('.ui-dot'), btn = ui.querySelector('.ui-btn');
  let x = 0, y = 0;
  return raf(ctx, t => {
    const r = root.getBoundingClientRect(), u = (t % p.dur) / p.dur * Math.PI * 2;
    const mx = r.width * (0.5 + 0.38 * Math.cos(u)), my = r.height * (0.5 + 0.34 * Math.sin(2 * u));
    cur.style.left = mx + 'px'; cur.style.top = my + 'px';
    x += (mx - x) * 0.15; y += (my - y) * 0.15; dot.style.left = x + 'px'; dot.style.top = y + 'px';
    const b = btn.getBoundingClientRect(); const over = mx > b.left - r.left && mx < b.right - r.left && my > b.top - r.top && my < b.bottom - r.top; dot.classList.toggle('big', over);
  });
};
R.ui_magnetic = (root, p, ctx) => {
  const ui = uiRoot(root, `<div class="ui-mag">GO</div>`);
  const cur = cursor(ui, '50%', '50%'); cur.style.transition = 'none';
  const btn = ui.querySelector('.ui-mag');
  return raf(ctx, t => {
    const r = root.getBoundingClientRect(), u = (t % p.dur) / p.dur; const cx = r.width / 2, cy = r.height / 2;
    let mx, my, inRange;
    if (u < 0.15) { const k = u / 0.15; mx = r.width * 0.1 + (cx - 40 - r.width * 0.1) * k; my = r.height * 0.85 + (cy - r.height * 0.85) * k; inRange = false; }
    else if (u < 0.7) { const a = (u - 0.15) / 0.55 * Math.PI * 2; mx = cx + Math.cos(a) * r.width * 0.09; my = cy + Math.sin(a) * r.height * 0.12; inRange = true; }
    else { const k = (u - 0.7) / 0.3; mx = cx + (r.width * 0.9 - cx) * k; my = cy + (r.height * 0.85 - cy) * k; inRange = false; }
    cur.style.left = mx + 'px'; cur.style.top = my + 'px';
    if (inRange) { btn.classList.remove('back'); btn.style.transform = `translate(${(mx - cx) * 0.35}px, ${(my - cy) * 0.35}px)`; } else { btn.classList.add('back'); btn.style.transform = ''; }
  });
};
R.ui_ripple = (root, p, ctx) => {
  const rip = (ui, x) => { const b = ui.querySelector('.ui-btn'); press(ui.querySelector('.ui-cur')); b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 100); const r = h('div', { class: 'ui-ripple', style: { left: x, top: '50%' } }); b.appendChild(r); setTimeout(() => r.remove(), 600); };
  return seq(root, ctx, p.dur, `<div class="ui-page" style="display:grid;place-items:center"><div class="ui-btn" style="width:14em;padding:1em 0;font-size:1.1em">立即申請</div></div>`, [
    [0.03, ui => cursor(ui, '6em', '13em')], [0.16, ui => cursor(ui, '11.6em', '8em')], [0.28, ui => rip(ui, '20%')],
    [0.5, ui => cursor(ui, '20.4em', '8em')], [0.62, ui => rip(ui, '80%')], [0.82, ui => cursor(ui, '26em', '13em')],
  ]);
};
R.ui_underline = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-page"><div class="ui-links"><span>關於我們</span><span>服務項目</span><span>聯絡資訊</span></div></div>`, [
  [0.03, ui => cursor(ui, '6em', '13em')], [0.16, ui => cursor(ui, '16.4em', '5.5em')], [0.24, ui => ui.querySelectorAll('.ui-links span')[1].classList.add('on')],
  [0.5, ui => { cursor(ui, '24.4em', '5.5em'); ui.querySelectorAll('.ui-links span')[1].classList.remove('on'); }], [0.58, ui => ui.querySelectorAll('.ui-links span')[2].classList.add('on')],
  [0.82, ui => { cursor(ui, '28em', '13em'); ui.querySelectorAll('.ui-links span')[2].classList.remove('on'); }],
]);
R.ui_compare = (root, p, ctx) => {
  const ui = uiRoot(root, `<div class="ui-cmp"><div class="b">AFTER</div><div class="a">BEFORE</div><div class="bar"></div></div>`);
  const a = ui.querySelector('.a'), bar = ui.querySelector('.bar'), cur = cursor(ui, '50%', '50%'); cur.style.transition = 'none';
  return raf(ctx, t => { const u = (t % p.dur) / p.dur; const pos = 50 + 32 * Math.sin(u * Math.PI * 2); a.style.clipPath = `inset(0 0 0 ${pos}%)`; bar.style.left = pos + '%'; const r = root.getBoundingClientRect(); cur.style.left = (r.width * (0.09375 + 0.8125 * pos / 100) + 6) + 'px'; cur.style.top = (r.height * 0.5 + 8) + 'px'; });
};
R.ui_exit = (root, p, ctx) => seq(root, ctx, p.dur, PAGE() + `<div class="ui-dim"></div><div class="ui-modal" style="text-align:center"><div class="ui-x">×</div><h4>等一下！</h4><div style="font-size:.9em;margin-bottom:.6em">現在訂閱，首月免費</div><div class="ui-btn">我要訂閱</div></div>`, [
  [0.03, ui => cursor(ui, '18em', '10em')], [0.14, ui => { const c = ui.querySelector('.ui-cur'); c.style.transition = 'left .3s ease-in,top .3s ease-in'; cursor(ui, '20em', '-2em'); }],
  [0.26, ui => { ui.querySelector('.ui-dim').classList.add('on'); ui.querySelector('.ui-modal').classList.add('on'); }],
  [0.5, ui => { const c = ui.querySelector('.ui-cur'); c.style.transition = ''; cursor(ui, '22.6em', '4.9em'); }],
  [0.76, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-dim').classList.remove('on'); ui.querySelector('.ui-modal').classList.remove('on'); }],
]);

/* ===== 載入與循環 ===== */
R.ui_preloader = (root, p, ctx) => {
  const ui = uiRoot(root, PAGE() + `<div class="ui-pre">0%</div>`);
  const pre = ui.querySelector('.ui-pre'); let lifted = false;
  return raf(ctx, t => { const u = (t % p.dur) / p.dur; if (u < 0.55) { if (lifted) { pre.style.transition = 'none'; pre.classList.remove('up'); void pre.offsetWidth; pre.style.transition = ''; lifted = false; } pre.textContent = Math.round(E.out(u / 0.55) * 100) + '%'; } else if (u > 0.62 && !lifted) { pre.classList.add('up'); lifted = true; } });
};
R.ui_lazy = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-scroll"><div style="padding:1.4em 1.6em;--t:${(p.dur * 0.5).toFixed(2)}s"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:.8em">${[0, 1, 2, 3, 4, 5].map(i => `<div class="ui-ph ${i < 3 ? 'on' : ''}"><div class="img" style="filter:brightness(${1 - (i % 3) * .12})"></div><div class="ui-spin"></div></div>`).join('')}</div>${txt('w100')}${txt('w60')}</div></div>`, [
  [0.1, ui => ui.querySelector('.ui-scroll>div').style.transform = 'translateY(-4.6em)'],
  [0.5, ui => ui.querySelectorAll('.ui-ph').forEach((ph, i) => { if (i >= 3) setTimeout(() => ph.classList.add('on'), (i - 3) * 160); })],
]);
R.ui_infinite = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-scroll"><div style="padding:1em 4em;--t:${(p.dur * 0.35).toFixed(2)}s"><div class="ui-rows">${[0, 1, 2, 3].map(k => `<div><div class="ui-av"></div>${txt(['w60', 'w80', 'w40', 'w70'][k])}</div>`).join('')}</div><div class="more" style="display:grid;place-items:center;height:3em"><div class="ui-spin" style="width:1.6em;height:1.6em;border-width:2px;opacity:0"></div></div><div class="ui-rows nw">${[0, 1, 2].map(k => `<div class="ui-new" style="transition-delay:${k * 80}ms"><div class="ui-av"></div>${txt(['w50', 'w90', 'w60'][k])}</div>`).join('')}</div></div></div>`, [
  [0.1, ui => ui.querySelector('.ui-scroll>div').style.transform = 'translateY(-4em)'],
  [0.3, ui => ui.querySelector('.more .ui-spin').style.opacity = 1],
  [0.55, ui => { ui.querySelector('.more').style.height = '0'; ui.querySelector('.more').style.overflow = 'hidden'; ui.querySelectorAll('.ui-new').forEach(n => n.classList.add('on')); }],
  [0.72, ui => ui.querySelector('.ui-scroll>div').style.transform = 'translateY(-8em)'],
]);
R.ui_pagetrans = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-page list" style="padding:1.2em 1.6em">${txt('w40', true)}<div class="ui-mini" style="grid-template-columns:repeat(3,1fr);margin-top:.6em">${[0, 1, 2].map(() => '<div style="height:5em"></div>').join('')}</div>${txt('w100')}</div><div class="ui-page detail" style="padding:1.2em 1.6em;opacity:0"><div style="display:flex;gap:1em"><div style="width:9em;height:7em;border-radius:.5em;background:var(--ph)"></div><div style="flex:1">${txt('w80', true)}${txt('w100')}${txt('w60')}${txt('w90')}</div></div></div><div class="ui-wipe"></div>`, [
  [0.03, ui => cursor(ui, '24em', '13em')], [0.14, ui => cursor(ui, '10em', '5em')],
  [0.24, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-wipe').classList.add('mid'); }],
  [0.36, ui => { ui.querySelector('.list').style.opacity = 0; ui.querySelector('.detail').style.opacity = 1; ui.querySelector('.ui-wipe').classList.add('out'); cursor(ui, '26em', '13em'); }],
  [0.66, ui => { const w = ui.querySelector('.ui-wipe'); w.classList.remove('mid', 'out'); w.style.transition = 'none'; w.style.transform = 'translateX(-100%)'; void w.offsetWidth; w.style.transition = ''; w.classList.add('mid'); }],
  [0.78, ui => { ui.querySelector('.list').style.opacity = 1; ui.querySelector('.detail').style.opacity = 0; ui.querySelector('.ui-wipe').classList.add('out'); }],
]);
R.ui_smooth = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="ui-scroll"><div style="--t:.8s"><div class="ui-hd"><div class="ui-logo"></div><div class="ui-nav"><span>關於</span><span class="t">服務</span><span>聯絡</span></div></div><div class="ui-sec" style="height:9em;border:0">${txt('w60', true)}${txt('w100')}${txt('w80')}</div><div class="ui-sec" style="height:10em">關於${txt('w100')}${txt('w70')}</div><div class="ui-sec" style="height:10em;color:var(--accent)">服務${txt('w90')}${txt('w60')}${txt('w100')}</div><div class="ui-sec">聯絡${txt('w80')}</div></div></div><div class="ui-top">↑</div>`, [
  [0.03, ui => cursor(ui, '18em', '12em')], [0.14, ui => cursor(ui, '24em', '1.4em')],
  [0.26, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-scroll>div').style.transform = 'translateY(-21.6em)'; }],
  [0.34, ui => ui.querySelector('.ui-top').classList.add('on')],
  [0.5, ui => cursor(ui, '30em', '14em')], [0.66, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.ui-scroll>div').style.transform = ''; }],
  [0.74, ui => ui.querySelector('.ui-top').classList.remove('on')],
]);
R.ui_marquee = (root, p, ctx) => {
  const ws = words(p.text); const seg = ws.map(w => `${w}<b>•</b>`).join('');
  return seq(root, ctx, p.dur, `<div class="ui-mqwrap"><div class="mq-inner" style="animation-duration:${(p.dur * 2).toFixed(1)}s"><span class="mq-seg">${seg}</span><span class="mq-seg" aria-hidden="true">${seg}</span></div></div>`, [
    [0.02, ui => cursor(ui, '6em', '14em')], [0.4, ui => cursor(ui, '14em', '8em')], [0.48, ui => ui.querySelector('.ui-mqwrap').classList.add('hold')],
    [0.78, ui => { cursor(ui, '26em', '14em'); ui.querySelector('.ui-mqwrap').classList.remove('hold'); }],
  ]);
};
R.ui_gradient = (root, p) => {
  const cols = ['var(--accent)', '#f25ca2', '#f5c842', '#3fd9ac'];
  uiRoot(root, cols.map((c, i) => `<div class="ui-blob" style="background:${c};left:${[5, 55, 30, 70][i]}%;top:${[-10, -20, 40, 30][i]}%;--dx:${[6, -5, 4, -6][i]}em;--dy:${[4, 5, -5, -3][i]}em;animation-duration:${(p.dur * [1, 1.3, 1.6, 1.15][i]).toFixed(1)}s;animation-delay:-${i * 1.7}s"></div>`).join('') + `<div style="position:absolute;inset:0;display:grid;place-items:center;font-size:2.4em;font-weight:900;color:var(--fg);letter-spacing:.04em">${p.text}</div>`);
};
R.ui_floating = (root, p) => {
  uiRoot(root, `<div class="ui-fshadow" style="animation-duration:${p.dur}s"></div><div class="ui-float ui-phone" style="animation-duration:${p.dur}s"></div><div class="ui-float ui-fcard" style="left:8em;top:3em;animation-duration:${(p.dur * 1.2).toFixed(1)}s;animation-delay:-1s"><span style="color:#e5484d">♥</span> 1,284</div><div class="ui-float ui-fcard" style="left:19em;top:9em;animation-duration:${(p.dur * 1.4).toFixed(1)}s;animation-delay:-2s"><span style="color:#f5c842">★★★★★</span> 4.9</div>`);
};

/* ===== 動畫原則補充 M41–M46 ===== */
R.scramble = (root, p, ctx) => {
  const target = Array.from(String(p.text)); const el = h('div', { class: 'big mono', style: { fontSize: '1.9em', letterSpacing: '.05em' } }); root.appendChild(el);
  const pool = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*';
  let last = 0;
  return raf(ctx, t => { const u = (t % p.dur) / p.dur; if (t - last < 0.05) return; last = t; const lockN = u < 0.8 ? Math.floor(u / 0.8 * (target.length + 1)) : target.length; el.textContent = target.map((c, i) => c === ' ' ? ' ' : i < lockN ? c : pool[Math.floor(Math.random() * pool.length)]).join(''); });
};
R.varWeight = (root, p) => { root.appendChild(h('div', { class: 'big k-wght', text: p.text, style: { fontSize: '3em', animationDuration: p.dur + 's' } })); };
R.anticipation = (root, p) => { root.appendChild(h('div', { class: 'k-anticipation', style: { animationDuration: p.dur + 's' }, html: '<i></i><i></i>' })); root.appendChild(h('div', { class: 'floor-line' })); };
R.followThrough = (root, p) => { root.appendChild(h('div', { class: 'k-ft-body', style: { animationDuration: p.dur + 's' }, html: `<div class="k-ft-flag" style="animation-duration:${p.dur}s"></div><div class="k-ft-tail" style="animation-duration:${p.dur}s"></div>` })); root.appendChild(h('div', { class: 'floor-line' })); };
R.stopMotion = (root, p, ctx) => {
  const star = h('div', { class: 'spark', style: { position: 'absolute', width: '1.8em', height: '1.8em', background: 'var(--accent)', left: '0', top: '0' } }); root.appendChild(star); root.appendChild(h('div', { class: 'floor-line' }));
  const seed = Array.from({ length: 64 }, () => (Math.random() - .5)); let lastF = -1;
  return raf(ctx, t => { const u = (t % p.dur) / p.dur; const f = Math.floor(u * p.dur * 8); if (f === lastF) return; lastF = f; const k = f / (p.dur * 8); const x = 1.5 + k * 12 + seed[f % 64] * .3, y = 5.2 - Math.abs(Math.sin(k * Math.PI * 3)) * 3.2 + seed[(f + 7) % 64] * .25; star.style.transform = `translate(${x}em, ${y}em) rotate(${k * 540 + seed[(f + 13) % 64] * 20}deg)`; });
};
R.textOnPath = (root, p, ctx) => {
  const txt2 = rep(String(p.text), 6, '');
  root.innerHTML = `<svg class="fill" viewBox="0 0 160 80" aria-hidden="true"><defs><path id="tp-${ctx._id = Math.random().toString(36).slice(2)}" d="M-80 40 C -50 10, -30 70, 0 40 S 50 10, 80 40 S 130 70, 160 40 S 210 10, 240 40 S 290 70, 320 40"/></defs><text font-size="11" font-weight="900" fill="var(--accent)" letter-spacing="1"><textPath href="#tp-${ctx._id}" startOffset="0">${txt2}</textPath></text></svg>`;
  const tp = root.querySelector('textPath'); const len = root.querySelector('path').getTotalLength ? root.querySelector('path').getTotalLength() : 420;
  return raf(ctx, t => { const u = (t % p.dur) / p.dur; tp.setAttribute('startOffset', (-u * len / 2.5) + 0); });
};
