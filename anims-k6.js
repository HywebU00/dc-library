/* 第十五批渲染器：J 傾斜卡片、U 按鈕、Q 圖示、Z 提示框、G 圓點導覽、Y11–Y13 形狀卡片（stage16.css，前綴 k6）。 */
const k6w = p => words(p.text);
const K6_ICONS = {
  home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', search: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>', gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 11l7.6-4M8.2 13l7.6 4"/>', down: '<path d="M12 4v12M6 11l6 6 6-6M5 20h14"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.5-6.5 8-6.5s7 2 8 6.5"/>', star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>', arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>' };
const k6ic = n => `<svg class="k6-ic" viewBox="0 0 24 24" aria-hidden="true">${K6_ICONS[n] || K6_ICONS.arrow}</svg>`;

/* ===== J 傾斜卡片：每層一個彈簧，目標 = 游標位置 × 設定 ===== */
const K6_TILT = {
  1: { img: { t: [10, 10, 30], r: [0, -10, 0], s: 'fast' }, lines: { t: [10, 10, 70], r: [0, 0, -2], s: 'slow' }, cap: { r: [0, 0, 2], s: 'fast' }, ov: { t: [10, -10, 0], r: [0, 0, 2], s: 'slow' }, shine: { t: [100, 100, 0], s: 'fast' } },
  2: { img: { r: [-5, 10, 0], s: 'mid' }, cap: { t: [30, 30, 40], r: [15, 0, 0], s: 'slow' }, ov: { t: [10, 10, 20], s: 'slow' }, shine: { t: [100, 100, 0], s: 'mid' } },
  3: { img: { r: [-5, 10, 0], s: 'snap' }, cap: { t: [20, 20, 0], s: 'fast' }, ov: { t: [5, -5, 0], r: [0, 0, 6], s: 'mid' }, shine: { t: [50, 50, 0], s: 'snap' } },
  4: { img: { t: [0, -8, 0], r: [3, 3, 0], s: 'slow', lift: 1 }, lines: { t: [15, 15, 15], s: 'slow' }, ov: { t: [0, 8, 0], s: 'slow', lift: 1 }, shine: { t: [50, 50, 0], s: 'slow' } },
  5: { img: { r: [-4, 6, 0], s: 'mid' }, cap: { t: [15, 15, 0], r: [0, 0, 3], s: 'elastic' }, ov: { t: [15, -15, 0], s: 'mid' }, shine: { t: [50, 50, 0], s: 'mid' } },
  6: { img: { t: [5, 5, 0], s: 'mid' }, cap: { t: [10, 10, 50], s: 'mid' }, shine: { t: [50, 50, 0], s: 'mid' } },
  7: { lines: { t: [40, 40, 0], s: 'elastic' }, cap: { t: [20, 20, 0], r: [0, 0, -5], s: 'slow' }, ov: { t: [-30, -30, 0], r: [0, 0, 3], s: 'mid' }, shine: { t: [100, 100, 0], s: 'mid' } },
  8: { img: { r: [-8, 10, 0], s: 'mid' }, shine: { t: [100, 100, 0], s: 'mid', op: 1 } },
};
const K6_ZB = { img: 0, lines: 1.2, ov: 0.6, cap: 2, shine: 2.2 };
const K6_SPRING = { fast: [260, 30], mid: [120, 22], slow: [40, 13], snap: [900, 60], elastic: [140, 5] };
const k6Tilt = n => (root, p, ctx) => {
  const cfg = K6_TILT[n], E = 0.035;
  const ui = uiRoot(root, `<div class="k6t k6t-${n}"><div class="k6t-card"><div class="k6t-img"><i class="k6t-pic"></i></div><i class="k6t-lines"></i><i class="k6t-ov"></i><div class="k6t-cap"><b>${esc(p.text)}</b><span>Taipei · 2026</span></div><i class="k6t-shine"></i></div></div>`);
  const cur = cursor(ui, '50%', '50%'); cur.style.transition = 'none';
  const card = ui.querySelector('.k6t-card'), el = { img: '.k6t-img', lines: '.k6t-lines', cap: '.k6t-cap', ov: '.k6t-ov', shine: '.k6t-shine' };
  Object.keys(el).forEach(k => { if (!cfg[k]) { const x = ui.querySelector(el[k]); if (x) x.style.transform = `translateZ(${K6_ZB[k]}em)`; } });
  const L = Object.keys(cfg).map(k => ({ k, c: cfg[k], el: ui.querySelector(el[k]), v: [0, 0, 0, 0, 0, 0, 0], vel: [0, 0, 0, 0, 0, 0, 0] }));
  return raf(ctx, (t, dt) => {
    const r = root.getBoundingClientRect(), cr = card.getBoundingClientRect(), u = (t % p.dur) / p.dur;
    const cx = cr.left - r.left + cr.width / 2, cy = cr.top - r.top + cr.height / 2; let mx, my, inside;
    if (u < 0.15) { const k = u / 0.15; mx = r.width * 0.9 + (cx + cr.width * .3 - r.width * 0.9) * k; my = r.height * 0.95 + (cy - r.height * 0.95) * k; inside = k > .6; }
    else if (u < 0.7) { const a = (u - 0.15) / 0.55 * Math.PI * 2; mx = cx + Math.cos(a) * cr.width * 0.32; my = cy + Math.sin(a * 2) * cr.height * 0.3; inside = true; }
    else { const k = Math.min(1, (u - 0.7) / 0.12); mx = cx + cr.width * .32 + (r.width * 0.92 - cx - cr.width * .32) * k; my = cy + (r.height * 0.9 - cy) * k; inside = k < .35; }
    cur.style.left = mx + 'px'; cur.style.top = my + 'px';
    const nx = inside ? Math.max(-1, Math.min(1, (mx - cx) / (cr.width / 2))) : 0, ny = inside ? Math.max(-1, Math.min(1, (my - cy) / (cr.height / 2))) : 0, on = inside ? 1 : 0;
    const d = Math.min(dt, 1 / 30);
    L.forEach(l => { const c = l.c, tt = c.t || [0, 0, 0], rr = c.r || [0, 0, 0];
      const tg = [nx * tt[0], ny * tt[1], on * tt[2], -ny * rr[0], nx * rr[1], nx * rr[2], on];
      const [k, dmp] = K6_SPRING[inside ? (c.s === 'snap' ? 'fast' : c.s === 'elastic' ? 'mid' : c.s) : c.s];
      for (let i = 0; i < 7; i++) { const a = k * (tg[i] - l.v[i]) - dmp * l.vel[i]; l.vel[i] += a * d; l.v[i] += l.vel[i] * d; }
      const [x, y, z, rx, ry, rz, o] = l.v;
      l.el.style.transform = `translate3d(${(x * E).toFixed(3)}em,${(y * E + (c.lift ? -0.3 * o : 0)).toFixed(3)}em,${(z * E + K6_ZB[l.k]).toFixed(3)}em) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
      if (l.k === 'shine') l.el.style.opacity = (0.15 + 0.45 * Math.max(0, o)).toFixed(2); });
  });
};
for (let n = 1; n <= 8; n++) R['k6_tilt' + n] = k6Tilt(n);

/* ===== U 按鈕 ===== */
const K6B_ICON = { naira: 'down', sacnite: ['user', 'star', 'bell'], shikoba: 'arrow', toIcon: 'arrow' };
const k6B = (name, opts = {}) => (root, p, ctx) => {
  const ws = k6w(p).slice(0, 3);
  const ic = i => { const v = K6B_ICON[name]; return v ? k6ic(Array.isArray(v) ? v[i % v.length] : v) : ''; };
  const letters = w => chars(w).map((c, j) => `<span class="k6l" style="--j:${j}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('');
  const btn = (w, i) => `<span class="k6b-b" data-text="${esc(w).replace(/"/g, '&quot;')}" style="--i:${i}">${opts.letters ? `<span class="k6b-t k6b-ls">${letters(w)}</span>` : `<span class="k6b-t">${name === 'sacnite' ? ic(i) : esc(w)}</span>`}${name !== 'sacnite' ? `<span class="k6b-ic">${ic(i)}</span>` : ''}<span class="k6b-x" aria-hidden="true">${esc(w)}</span></span>`;
  const steps = [];
  ws.forEach((_, i) => { steps.push([0.06 + i * 0.29, ui => { const b = ui.querySelectorAll('.k6b-b')[i]; k3cur(ui, b, .55, .65); setTimeout(() => b.isConnected && b.classList.add('hv'), 280); }]);
    if (opts.press) steps.push([0.06 + i * 0.29 + 0.13, ui => { const b = ui.querySelectorAll('.k6b-b')[i]; press(ui.querySelector('.ui-cur')); b.classList.add('act'); setTimeout(() => b.classList.remove('act'), 220); }]);
    steps.push([0.06 + i * 0.29 + 0.22, ui => ui.querySelectorAll('.k6b-b')[i].classList.remove('hv')]); });
  return seq(root, ctx, p.dur, `<div class="k6b k6b-${name}${opts.fillDir ? '' : ''}">${ws.map(btn).join('')}</div>`, steps);
};
Object.assign(R, {
  k6_bWinona: k6B('winona'), k6_bRayen: k6B('rayen'), k6_bSaqui: k6B('saqui'), k6_bNina: k6B('nina', { letters: 1 }), k6_bNanuk: k6B('nanuk', { letters: 1 }),
  k6_bTamaya: k6B('tamaya'), k6_bIsi: k6B('isi'), k6_bAylen: k6B('aylen'), k6_bNaira: k6B('naira'), k6_bPipaluk: k6B('pipaluk'), k6_bNuka: k6B('nuka'),
  k6_bMoema: k6B('moema'), k6_bSacnite: k6B('sacnite'), k6_bShikoba: k6B('shikoba'), k6_bFill: k6B('fill'), k6_b3dPress: k6B('press3d', { press: 1 }), k6_bToIcon: k6B('toIcon'), k6_b3dFlip: k6B('flip3d'),
});

/* ===== Q 圖示 ===== */
const k6I = name => (root, p, ctx) => {
  const names = ['home', 'search', 'gear', 'share'], ws = k6w(p).slice(0, 4), steps = [];
  ws.forEach((_, i) => { steps.push([0.05 + i * 0.22, ui => { const b = ui.querySelectorAll('.k6i-b')[i]; k3cur(ui, b, .6, .7); setTimeout(() => b.isConnected && b.classList.add('hv'), 260); }]); steps.push([0.05 + i * 0.22 + 0.19, ui => ui.querySelectorAll('.k6i-b')[i].classList.remove('hv')]); });
  return seq(root, ctx, p.dur, `<div class="k6i k6i-${name}">${ws.map((w, i) => `<span class="k6i-b" style="--i:${i}" title="${esc(w)}"><span class="k6i-g">${k6ic(names[i % 4])}</span></span>`).join('')}</div>`, steps);
};
Object.assign(R, { k6_iRing: k6I('ring'), k6_iShrink: k6I('shrink'), k6_iDashed: k6I('dashed'), k6_iThrough: k6I('through'), k6_iSpin: k6I('spin'), k6_iShadow: k6I('shadow'), k6_iSonar: k6I('sonar'), k6_iThick: k6I('thick'), k6_iCollapse: k6I('collapse') });

/* ===== Z 提示框 ===== */
const K6_TIPPATH = {
  uldor: ['M 79.5,66 C 79.5,66 128,106 202,105 276,104 321,66 321,66 321,66 287,84 288,155 289,226 318,232 318,232 318,232 258,198 200,198 142,198 80.5,230 80.5,230 80.5,230 112,222 111,152 110,82 79.5,66 79.5,66 Z', 'M 33.5,31 C 33.5,31 145,31 200,31 256,31 367,31 367,31 367,31 367,110 367,150 367,190 367,269 367,269 367,269 256,269 200,269 145,269 33.5,269 33.5,269 33.5,269 33.5,190 33.5,150 33.5,110 33.5,31 33.5,31 Z', 900, 'elastic'],
  dori: ['M 22,108 22,236 C 22,236 64,216 103,212 142,208 184,212 184,212 L 200,229 216,212 C 216,212 258,207 297,212 336,217 378,236 378,236 L 378,108 C 378,108 318,83.7 200,83.7 82,83.7 22,108 22,108 Z', 'M 22,74.2 22,202 C 22,202 82,202 103,202 124,202 184,202 184,202 L 200,219 216,202 C 216,202 274,202 297,202 320,202 378,202 378,202 L 378,74.2 C 378,74.2 318,73.7 200,73.7 82,73.7 22,74.2 22,74.2 Z', 1200, 'elastic'],
  gram: ['M 92.4,79 C 136,79 154,115 200,116 246,117 263,80.4 308,79 353,77.6 381,111 381,150 381,189 346,220 308,221 270,222 236,188 200,188 164,188 130,222 92.4,221 54.4,220 19,189 19,150 19,111 48.6,79 92.4,79 Z', 'M 92.4,79 C 136,79 156,79.1 200,79.4 244,79.7 262,79 308,79 354,79 381,111 381,150 381,189 346,220 308,221 270,222 236,221 200,221 164,221 130,222 92.4,221 54.4,220 19,189 19,150 19,111 48.6,79 92.4,79 Z', 600, 'out'],
  malva: ['M 94.9,90.2 101,30.7 163,72.3 229,17.7 263,68.2 319,55.9 315,102 375,144 318,170 335,232 270,214 236,272 190,226 128,262 120,206 40,196 84,156 28,108 Z'],
};
const k6Ease = { elastic: u => u === 0 || u === 1 ? u : Math.pow(2, -9 * u) * Math.sin((u * 10 - .75) * (2 * Math.PI / 3)) + 1, out: u => 1 - Math.pow(1 - u, 4) };
const k6T = name => (root, p, ctx) => {
  const sp = K6_TIPPATH[name], quote = '請於上班時間內完成線上簽核，逾期將自動退回。';
  const shape = sp ? `<svg class="k6z-shape" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true"><path d="${sp[0]}"/></svg>` : '';
  const content = name === 'walda' ? chars(quote).map((c, j) => `<span style="--j:${j}">${esc(c)}</span>`).join('') : esc(quote);
  const html = `<div class="k6z k6z-${name}"><p class="k6z-p">公文系統已全面改用<span class="k6z-trig"><span class="k6z-tw">${esc(p.text)}</span><span class="k6z-tip" role="tooltip"><span class="k6z-base">${shape}<i class="k6z-deco"></i></span><span class="k6z-c">${content}</span></span></span>，紙本流程將於年底停止。</p></div>`;
  return seq(root, ctx, p.dur, html, [
    [0.06, ui => k3cur(ui, ui.querySelector('.k6z-tw'), .5, .8)],
    [0.16, ui => { ui.querySelector('.k6z-trig').classList.add('on'); if (sp && sp[1]) k5morph(ui.querySelector('.k6z-shape path'), [[0, sp[0]], [1, sp[1]]], sp[2], k6Ease[sp[3]]); }],
    [0.7, ui => { cursor(ui, '28em', '14em'); ui.querySelector('.k6z-trig').classList.remove('on'); if (sp && sp[1]) k5morph(ui.querySelector('.k6z-shape path'), [[0, sp[1]], [1, sp[0]]], 250); }],
  ]);
};
['cora', 'smaug', 'uldor', 'dori', 'gram', 'walda', 'malva', 'sadoc'].forEach(n => { R['k6_t' + n[0].toUpperCase() + n.slice(1)] = k6T(n); });

/* ===== G 圓點導覽 ===== */
const k6D = name => (root, p, ctx) => {
  const ws = k6w(p).slice(0, 5), order = [0, 2, 4, 1];
  const set = i => ui => { const lis = ui.querySelectorAll('.k6d-li'), nav = ui.querySelector('.k6d'); const prev = [...lis].findIndex(x => x.classList.contains('cur'));
    if (prev >= 0) k3cur(ui, lis[i], .5, .7); setTimeout(() => { if (!nav.isConnected) return; if (prev >= 0) press(ui.querySelector('.ui-cur'));
      lis.forEach((li, j) => { li.classList.toggle('cur', j === i); li.classList.toggle('from-r', j === i && prev > i); li.classList.toggle('was', j === prev); }); nav.style.setProperty('--x', i); }, prev >= 0 ? 260 : 0); };
  return seq(root, ctx, p.dur, `<div class="k6d-wrap"><ul class="k6d k6d-${name}">${ws.map((w, i) => `<li class="k6d-li" style="--i:${i}"><a aria-label="${esc(w)}"></a>${name === 'draw' ? '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2"/></svg>' : ''}${name === 'tip' ? `<span class="k6d-tl">${esc(w)}</span>` : ''}</li>`).join('')}${name === 'move' ? '<li class="k6d-mv" aria-hidden="true"></li>' : ''}</ul></div>`,
    order.map((i, k) => [0.04 + k * 0.24, set(i)]));
};
Object.assign(R, { k6_dFillup: k6D('fillup'), k6_dScale: k6D('scale'), k6_dDotstroke: k6D('dotstroke'), k6_dGrow: k6D('grow'), k6_dDraw: k6D('draw'), k6_dSmall: k6D('small'), k6_dPuff: k6D('puff'), k6_dHop: k6D('hop'), k6_dFall: k6D('fall'), k6_dFlip: k6D('flip'), k6_dTip: k6D('tip'), k6_dMove: k6D('move') });

/* ===== Y11–Y13 形狀卡片 ===== */
const K6_SHAPES = {
  slant: ['M 180,160 0,218 0,0 180,0 z', 'M 180,34.57627 0,34.57627 0,0 180,0 z'],
  curve: ['M 0,0 0,171.14 C 24.58,186.61 55.9,195.9 90,195.9 124.1,195.9 155.42,186.61 180,171.14 L 180,0 0,0 z', 'M 0,0 0,47.78 C 24.58,50.9 55.9,39.58 90,39.58 124.1,39.58 155.42,50.9 180,47.78 L 180,0 0,0 z'],
  chevron: ['M 0,0 0,182 90,126.5 180,182 180,0 z', 'M 0,0 0,38 90,58 180,38 180,0 z'],
};
const k6S = name => (root, p, ctx) => {
  const [a, b] = K6_SHAPES[name], ws = k6w(p).slice(0, 3), steps = [];
  ws.forEach((_, i) => { steps.push([0.06 + i * 0.29, ui => { const c = ui.querySelectorAll('.k6s-card')[i]; k3cur(ui, c, .5, .55); setTimeout(() => { if (!c.isConnected) return; c.classList.add('hv'); k5morph(c.querySelector('path'), [[0, a], [1, b]], 250, u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2); }, 250); }]);
    steps.push([0.06 + i * 0.29 + 0.23, ui => { const c = ui.querySelectorAll('.k6s-card')[i]; c.classList.remove('hv'); k5morph(c.querySelector('path'), [[0, b], [1, a]], 250); }]); });
  return seq(root, ctx, p.dur, `<div class="k6s">${ws.map((w, i) => `<div class="k6s-card" style="--i:${i}"><i class="k6s-img"></i><svg viewBox="0 0 180 320" preserveAspectRatio="none" aria-hidden="true"><path d="${a}"/></svg><div class="k6s-cap"><b>${esc(w)}</b><span>了解更多</span></div></div>`).join('')}</div>`, steps);
};
Object.assign(R, { k6_sSlant: k6S('slant'), k6_sCurve: k6S('curve'), k6_sChevron: k6S('chevron') });
