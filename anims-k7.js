/* 第十六批渲染器：S41–S50 載入動畫、F09–F12 抖動提醒、U20–U30 按鈕、Y14–Y19 圖片說明卡（stage18.css，前綴 k7）。 */
/* ===== 載入動畫：純 CSS，元素數量依種類 ===== */
const K7_SPIN = { Plane: 1, Chase: 6, Bounce: 2, Wave: 5, Pulse: 1, Swing: 2, Circle: 12, Grid: 9, Fold: 4, Wander: 3 };
Object.keys(K7_SPIN).forEach(n => {
  R['k7_s' + n] = (root, p) => {
    const k = n.toLowerCase();
    root.innerHTML = `<div class="k7l"><div class="k7l-${k}">${Array.from({ length: K7_SPIN[n] }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div></div>`;
  };
});

/* ===== 抖動提醒：每個週期觸發一次 ===== */
const K7_BELL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>';
const k7K = kind => (root, p, ctx) => {
  const t = esc(p.text);
  const body = kind === 'Bell' ? `<span class="k7k-bell"><span class="k7k-ic">${K7_BELL}</span><b class="k7k-badge">${t}</b></span>`
    : kind === 'Chunk' ? `<span class="k7k-btn">${t}</span>`
    : kind === 'Vertical' ? `<span class="k7k-msg"><i></i><span>${t}</span></span>`
    : `<span class="k7k-err"><i>!</i><span>${t}</span></span>`;
  return seq(root, ctx, p.dur, `<div class="k7k k7k-m-${kind.toLowerCase()}">${body}</div>`, [
    [0.15, ui => ui.querySelector('.k7k').classList.add('on')],
    [0.85, ui => ui.querySelector('.k7k').classList.remove('on')],
  ]);
};
Object.assign(R, { k7_kBell: k7K('Bell'), k7_kChunk: k7K('Chunk'), k7_kVertical: k7K('Vertical'), k7_kCrazy: k7K('Crazy') });

/* ===== 按鈕：沿用 U 系列的三顆按鈕示範（k6B），樣式在 stage18 ===== */
['Buzz', 'Skew', 'Hang', 'FloatShadow', 'Shutter', 'Radial', 'RectIn', 'Trim', 'Ripple', 'Bubble', 'Curl'].forEach(n => { R['k7_h' + n] = k6B('h' + n.toLowerCase()); });

/* ===== 圖片說明卡 ===== */
const K7_ROUND = { Flip: 1, Spin: 1, Halo: 1 };
const k7I = kind => (root, p, ctx) => {
  const [title, sub] = [...words(p.text), ''].slice(0, 2);
  const k = kind.toLowerCase();
  const img = kind === 'Doors' ? '<i class="k7i-img k7i-top"></i><i class="k7i-img k7i-bot"></i>' : '<i class="k7i-img"></i>';
  return seq(root, ctx, p.dur, `<div class="k7i k7i-${k}"><div class="k7i-card${K7_ROUND[kind] ? ' k7i-round' : ''}">${img}<div class="k7i-info"><b>${esc(title)}</b><span>${esc(sub)}</span><em>了解更多 →</em></div></div></div>`, [
    [0.08, ui => k3cur(ui, ui.querySelector('.k7i-card'), .62, .6)],
    [0.2, ui => ui.querySelector('.k7i-card').classList.add('hv')],
    [0.7, ui => { ui.querySelector('.k7i-card').classList.remove('hv'); cursor(ui, '28em', '13em'); }],
  ]);
};
['Flip', 'Push', 'Corner', 'Spin', 'Doors', 'Halo'].forEach(n => { R['k7_i' + n] = k7I(n); });
