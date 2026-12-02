/* 第十二批渲染器（2026-11-02）：A01–A08 AI 狀態、F01–F08 表單回饋、E01–E20 文字效果。樣式 stage13.css，前綴 k3-。 */
const k3id = () => 'k3' + Math.random().toString(36).slice(2, 8);
const k3c = (ui, sel) => ui.querySelector(sel);
const k3cls = (el, add, rm = '') => { if (!el) return; rm.split(' ').filter(Boolean).forEach(c => el.classList.remove(c)); add.split(' ').filter(Boolean).forEach(c => el.classList.add(c)); };
const k3cur = (ui, el, dx = .5, dy = .6) => { const r = ui.getBoundingClientRect(), b = el.getBoundingClientRect(), em = (parseFloat(getComputedStyle(ui).fontSize) || 8) * ((ui.offsetWidth && r.width / ui.offsetWidth) || 1); return cursor(ui, ((b.left - r.left + b.width * dx) / em) + 'em', ((b.top - r.top + b.height * dy) / em) + 'em'); };
const k3chunks = s => { const a = Array.from(s), out = []; let i = 0, k = 0; while (i < a.length) { const n = 2 + (k++ * 7 % 3); out.push(a.slice(i, i + n).join('')); i += n; } return out; };
const K3_CHECK = '<svg viewBox="0 0 24 24" class="k3-ck"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1"/></svg>';
const K3_COPY = '<svg viewBox="0 0 24 24" class="k3-cp"><rect x="8" y="8" width="11" height="11" rx="2"/><path d="M5 15V6a1 1 0 0 1 1-1h9"/></svg>';

/* ===== AI 狀態 ===== */
R.k3_token = (root, p, ctx) => {
  const parts = k3chunks(p.text), t0 = 0.12, t1 = 0.74, st = (t1 - t0) / Math.max(1, parts.length);
  const steps = [[0.02, ui => k3cls(k3c(ui, '.k3-b.ai'), 'gen')]];
  parts.forEach((s, i) => steps.push([t0 + i * st, ui => { const sp = h('span', { class: 'k3-tk', text: s }); k3c(ui, '.k3-tok').appendChild(sp); }]));
  steps.push([t1 + 0.03, ui => { k3cls(k3c(ui, '.k3-b.ai'), 'fin', 'gen'); k3cls(k3c(ui, '.k3-done'), 'on'); }]);
  return seq(root, ctx, p.dur, `<div class="k3-chat"><div class="k3-b me">低收入戶證明怎麼申請？</div><div class="k3-b ai"><span class="k3-tok"></span><i class="k3-caret"></i></div><div class="k3-done">✓ 已完成 · <b>複製</b></div></div>`, steps);
};
R.k3_typing = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="k3-chat"><div class="k3-b me k3-pop">${esc(p.text)}</div><div class="k3-b ai k3-dots k3-pop"><i></i><i></i><i></i></div><div class="k3-b ai k3-ans k3-pop">可以，請到「停車費查詢繳納」頁面，用信用卡或行動支付繳費。</div></div>`, [
  [0.04, ui => k3cls(k3c(ui, '.me'), 'in')], [0.2, ui => k3cls(k3c(ui, '.k3-dots'), 'in')],
  [0.58, ui => { k3cls(k3c(ui, '.k3-dots'), 'out'); setTimeout(() => k3cls(k3c(ui, '.k3-ans'), 'in'), 160); }],
]);
R.k3_confidence = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="k3-card k3-conf"><div class="k3-h">${esc(p.text)}</div><div class="k3-row"><span>可信度</span><div class="k3-bar"><i></i></div><b class="v">--</b><em class="lv">查證中</em></div><div class="ui-txt w90"></div><div class="ui-txt w70"></div><div class="k3-src">✓ 已查證 3 筆來源</div></div>`, [
  [0.08, ui => {
    const bar = k3c(ui, '.k3-bar i'), v = k3c(ui, '.v'), lv = k3c(ui, '.lv'), T = p.dur * 0.42, t0 = performance.now();
    const tick = () => { if (!ui.isConnected) return; const t = (performance.now() - t0) / 1000, k = Math.min(1, t / T);
      const val = k < 1 ? 86 - 40 * Math.exp(-t * 4.2 / T) * Math.cos(t * 26 / T) : 86; bar.style.width = val + '%'; v.textContent = Math.round(val) + '%';
      if (k < 1) requestAnimationFrame(tick); else { k3cls(k3c(ui, '.k3-conf'), 'done'); lv.textContent = '高'; } };
    tick();
  }],
]);
R.k3_handoff = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="k3-ho"><div class="k3-st"><span>AI 小幫手</span></div><div class="av ai">AI</div><div class="av hu">客服</div><div class="mv"><div class="my"><div class="k3doc">對話紀錄</div></div></div><div class="k3-sub">${esc(p.text)}</div></div>`, [
  [0.18, ui => { k3cls(k3c(ui, '.k3-ho'), 'go'); k3c(ui, '.k3-st span').textContent = '轉接中…'; }],
  [0.42, ui => { k3cls(k3c(ui, '.k3-ho'), 'got'); const s = k3c(ui, '.k3-st'); s.innerHTML = '<span class="nw">真人客服 王小姐 已接手</span>'; }],
]);
R.k3_partial = (root, p, ctx) => {
  const bad = [4, 8], steps = [];
  for (let i = 0; i < 12; i++) steps.push([0.1 + i * 0.035, ui => { const c = ui.querySelectorAll('.k3-cell')[i]; k3cls(c, bad.includes(i) ? 'bad' : 'ok', 'run'); }]);
  steps.push([0.62, ui => k3cls(k3c(ui, '.k3-pm'), 'fin')]);
  return seq(root, ctx, p.dur, `<div class="k3-pm"><div class="k3-h">${esc(p.text)}</div><div class="k3-grid">${Array.from({ length: 12 }, (_, i) => `<div class="k3-cell run"><i class="sp"></i><b class="ok">✓</b><b class="bad">!</b></div>`).join('')}</div><div class="k3-sum"><span>10 件成功、<em>2 件需補件</em></span><span class="ui-btn">只重送 2 件</span></div></div>`, steps);
};
R.k3_retry = (root, p, ctx) => {
  const cd = (p.dur * 0.24).toFixed(2);
  return seq(root, ctx, p.dur, `<div class="k3-rt run" style="--cd:${cd}s"><div class="rg"><svg viewBox="0 0 60 60"><circle class="tr" cx="30" cy="30" r="26"/><circle class="cd" cx="30" cy="30" r="26" pathLength="1"/></svg><div class="orb"><i></i></div><div class="core">${esc(chars(p.text)[0] || '同')}</div>${K3_CHECK}</div><div class="msg">${esc(p.text)} · 連線中…</div></div>`, [
    [0.26, ui => { k3cls(k3c(ui, '.k3-rt'), 'fail', 'run'); k3c(ui, '.msg').textContent = '連線失敗，3 秒後重試（第 1 次）'; }],
    [0.52, ui => { k3cls(k3c(ui, '.k3-rt'), 'run', 'fail'); k3c(ui, '.msg').textContent = '重新連線中…'; }],
    [0.7, ui => { k3cls(k3c(ui, '.k3-rt'), 'ok', 'run'); k3c(ui, '.msg').textContent = p.text + ' · 已連線'; }],
  ]);
};
R.k3_cooldown = (root, p, ctx) => {
  const T = p.dur * 0.55, N = 4, steps = [];
  steps.push([0.06, ui => k3cur(ui, k3c(ui, '.k3-cbtn'))]);
  steps.push([0.14, ui => { press(k3c(ui, '.ui-cur')); const b = k3c(ui, '.k3-cbtn'); b.style.setProperty('--cd', T + 's'); k3cls(b, 'cool'); k3c(ui, '.k3-cbtn .lb').textContent = `請稍候 ${N} 秒`; cursor(ui, '26em', '14em'); }]);
  for (let s = 1; s < N; s++) steps.push([0.14 + (T / p.dur) * s / N, ui => k3c(ui, '.k3-cbtn .lb').textContent = `請稍候 ${N - s} 秒`]);
  steps.push([0.14 + T / p.dur, ui => { const b = k3c(ui, '.k3-cbtn'); k3cls(b, 'back', 'cool'); k3c(ui, '.k3-cbtn .lb').textContent = p.text; }]);
  return seq(root, ctx, p.dur, `<div class="k3-cool"><div class="k3-in">請問我的補助審核到哪了？</div><div class="k3-cbtn"><svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" pathLength="1"/></svg><span class="lb">${esc(p.text)}</span></div><div class="k3-note">每分鐘最多詢問 5 次</div></div>`, steps);
};
R.k3_rollback = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="k3-rb"><div class="k3-li"><div class="ic"></div><div><b>${esc(p.text)}</b><div class="ui-txt w60" style="margin:.3em 0 0"></div></div><div class="k3-star"><span class="st">★</span><span class="cnt"><i>128</i><i>129</i></span></div></div><div class="ui-txt w80"></div><div class="ui-txt w60"></div><div class="k3-toast1"><span>收藏失敗，已還原。</span><b>重試</b></div></div>`, [
  [0.04, ui => k3cur(ui, k3c(ui, '.k3-star .st'))],
  [0.14, ui => { press(k3c(ui, '.ui-cur')); k3cls(k3c(ui, '.k3-star'), 'on'); }],
  [0.38, ui => { k3cls(k3c(ui, '.k3-star'), 'rb', 'on'); k3cls(k3c(ui, '.k3-toast1'), 'in'); cursor(ui, '20em', '6em'); }],
  [0.86, ui => k3cls(k3c(ui, '.k3-toast1'), '', 'in')],
]);

/* ===== 表單與回饋 ===== */
R.k3_otp = (root, p, ctx) => {
  const code = '482915', steps = [[0.04, ui => k3cls(ui.querySelectorAll('.k3-box')[0], 'f')]];
  for (let i = 0; i < 6; i++) steps.push([0.12 + i * 0.075, ui => { const bs = ui.querySelectorAll('.k3-box'); bs[i].innerHTML = `<b>${code[i]}</b>`; k3cls(bs[i], 'has', 'f'); if (bs[i + 1]) k3cls(bs[i + 1], 'f'); }]);
  steps.push([0.62, ui => k3cls(k3c(ui, '.k3-otp'), 'ok')]);
  return seq(root, ctx, p.dur, `<div class="k3-otp"><div class="k3-h">${esc(p.text)}</div><div class="k3-boxes">${Array.from({ length: 6 }, (_, i) => `<div class="k3-box" style="--i:${i}">${K3_CHECK}</div>`).join('')}</div><div class="k3-note">驗證碼已傳送至 0912-***-678 · 58 秒後可重寄</div></div>`, steps);
};
R.k3_copy = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="k3-cpw"><div class="k3-url">${esc(p.text)}</div><div class="k3-cpb"><span class="ics">${K3_COPY}${K3_CHECK}</span><span class="lb"><i>複製</i><i>已複製</i></span></div></div>`, [
  [0.05, ui => k3cur(ui, k3c(ui, '.k3-cpb'))], [0.22, ui => { press(k3c(ui, '.ui-cur')); k3cls(k3c(ui, '.k3-cpb'), 'done'); }],
  [0.3, ui => cursor(ui, '27em', '13.5em')], [0.68, ui => k3cls(k3c(ui, '.k3-cpb'), '', 'done')],
]);
R.k3_submit = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="k3-sf"><div class="ui-txt w60"></div><div class="ui-txt w90 t"></div><div class="ui-txt w40"></div><div class="k3-sbw"><div class="k3-sb"><span class="lb">${esc(p.text)}</span><i class="spin"></i>${K3_CHECK}<span class="lb2">已送出</span></div></div></div>`, [
  [0.05, ui => k3cur(ui, k3c(ui, '.k3-sb'))], [0.18, ui => { press(k3c(ui, '.ui-cur')); k3cls(k3c(ui, '.k3-sb'), 'load'); cursor(ui, '28em', '14em'); }],
  [0.5, ui => k3cls(k3c(ui, '.k3-sb'), 'ok', 'load')], [0.64, ui => k3cls(k3c(ui, '.k3-sb'), 'wide')],
]);
R.k3_toasts = (root, p, ctx) => {
  const msgs = words(p.text).slice(0, 4); const steps = [];
  const add = (ui, m) => { const box = k3c(ui, '.k3-ts'); [...box.children].forEach(t => t.style.setProperty('--k', +t.style.getPropertyValue('--k') + 1)); const t = h('div', { class: 'k3-toast', style: { '--k': 0 }, html: `<i>✓</i><span>${esc(m)}</span><b>×</b>` }); box.appendChild(t); requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('in'))); };
  msgs.forEach((m, i) => steps.push([0.05 + i * 0.14, ui => add(ui, m)]));
  steps.push([0.56, ui => { k3cur(ui, k3c(ui, '.k3-ts'), .5, .7); }], [0.62, ui => k3cls(k3c(ui, '.k3-ts'), 'open')], [0.84, ui => { k3cls(k3c(ui, '.k3-ts'), '', 'open'); cursor(ui, '6em', '13em'); }]);
  return seq(root, ctx, p.dur, `${PAGE()}<div class="k3-ts"></div>`, steps);
};
R.k3_focus = (root, p, ctx) => {
  const go = i => ui => { const f = ui.querySelectorAll('.k3-fld')[i], w = k3c(ui, '.k3-ff'), r = w.getBoundingClientRect(), b = f.getBoundingClientRect(), em = parseFloat(getComputedStyle(w).fontSize) || 8, ring = k3c(ui, '.k3-ring');
    Object.assign(ring.style, { left: (b.left - r.left) / em + 'em', top: (b.top - r.top) / em + 'em', width: b.width / em + 'em', height: b.height / em + 'em', opacity: 1 }); ui.querySelectorAll('.k3-fld').forEach((x, j) => x.classList.toggle('f', j === i)); };
  return seq(root, ctx, p.dur, `<div class="k3-ff"><label>姓名<div class="k3-fld s">王小明</div></label><label>電話<div class="k3-fld m"></div></label><label>${esc(p.text)}<div class="k3-fld l"></div></label><i class="k3-ring"></i></div>`, [
    [0.08, go(0)], [0.36, go(1)], [0.64, go(2)],
  ]);
};
R.k3_tooltip = (root, p, ctx) => {
  const show = (i, on) => ui => { ui.querySelectorAll('.k3-tip').forEach((t, j) => t.classList.toggle('on', on && j === i)); };
  const at = i => ui => k3cur(ui, ui.querySelectorAll('.k3-tb')[i], .55, .7);
  const d = 0.5 / p.dur;
  return seq(root, ctx, p.dur, `<div class="k3-tbar">${[['🖨', '列印本頁'], ['↗', '分享'], ['A+', p.text]].map(([ic, t]) => `<div class="k3-tb"><span>${esc(ic)}</span><div class="k3-tip">${esc(t)}</div></div>`).join('')}</div><div class="k3-dl">停留 0.5 秒才顯示</div>`, [
    [0.04, at(0)], [0.13, at(1)], [0.13 + 0.07 + d, show(1, true)], [0.56, at(2)], [0.56 + 0.07, show(2, true)], [0.8, ui => cursor(ui, '27em', '14em')], [0.8 + 0.3 / p.dur + 0.06, show(0, false)],
  ]);
};
R.k3_check = (root, p, ctx) => {
  const items = [p.text, '我同意以電子郵件接收通知', '資料正確無誤'];
  const steps = []; items.forEach((_, i) => { steps.push([0.08 + i * 0.22, ui => k3cur(ui, ui.querySelectorAll('.k3-cb')[i], .5, .6)]); steps.push([0.16 + i * 0.22, ui => { press(k3c(ui, '.ui-cur')); k3cls(ui.querySelectorAll('.k3-cr')[i], 'on'); }]); });
  steps.push([0.8, ui => cursor(ui, '28em', '14em')]);
  return seq(root, ctx, p.dur, `<div class="k3-cl">${items.map(t => `<div class="k3-cr"><span class="k3-cb">${K3_CHECK}</span><span>${esc(t)}</span></div>`).join('')}</div>`, steps);
};
R.k3_status = (root, p, ctx) => {
  const S = [['draft', '草稿'], ['rev', '審核中'], ['ok', '已核准']];
  const set = k => ui => { const pill = k3c(ui, '.k3-pill'), lb = k3c(ui, '.k3-pill .lb'), m = k3c(ui, '.k3-pill .ms'); m.textContent = S[k][1];
    pill.style.width = (m.offsetWidth / (parseFloat(getComputedStyle(pill).fontSize) || 8) + (k === 2 ? 3.3 : 2.7)) + 'em';
    const old = lb.querySelector('i:not(.out)'); if (old) { old.classList.add('out'); setTimeout(() => old.remove(), 350); } const n = h('i', { text: S[k][1], class: 'enter' }); lb.appendChild(n); requestAnimationFrame(() => requestAnimationFrame(() => n.classList.remove('enter')));
    S.forEach(([c]) => pill.classList.remove(c)); pill.classList.add(S[k][0]); };
  return seq(root, ctx, p.dur, `<div class="k3-sp"><div class="k3-li"><div class="ic"></div><div><b>${esc(p.text)}</b><div class="ui-txt w50" style="margin:.3em 0 0"></div></div><div class="k3-pill"><span class="dot">${K3_CHECK}</span><span class="lb"></span><span class="ms"></span></div></div><div class="ui-txt w90"></div><div class="ui-txt w70"></div></div>`, [
    [0.03, set(0)], [0.3, set(1)], [0.62, set(2)],
  ]);
};

/* ===== 文字效果 ===== */
const k3fit = (op, max = .74) => { const W = op.clientWidth * max, base = parseFloat(getComputedStyle(op).fontSize) || 16; if (!W) return;
  op.querySelectorAll('.k3-t').forEach(t => { const w = t.scrollWidth; if (w > W) t.style.fontSize = (parseFloat(getComputedStyle(t).fontSize) * W / w / base).toFixed(3) + 'em'; });
  op.querySelectorAll('.k3-svgt text').forEach(tx => { let w = 0; try { w = tx.getComputedTextLength(); } catch (e) {} if (w > W) tx.style.fontSize = (parseFloat(getComputedStyle(tx).fontSize) * W / w / base).toFixed(3) + 'em'; }); };
const OPK = (root, ctx, dur, build) => OP(root, ctx, dur, op => { build(op); k3fit(op); requestAnimationFrame(() => op.isConnected && k3fit(op)); setTimeout(() => op.isConnected && k3fit(op), 350); });
const K3T_ = (inner, cls = '', style = '') => `<div class="k3-t ${cls}" style="${style}">${inner}</div>`;
const k3ch = (t, f) => chars(t).map((c, i) => `<span class="c" style="--i:${i};${f ? f(i) : ''}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('');
const K3_GRAIN = (id, freq = .85) => `<svg class="k3-defs" aria-hidden="true"><filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3 2.3" result="a"/><feComposite in="SourceGraphic" in2="a" operator="in"/></filter></svg>`;

R.k3_annotate = (root, p, ctx) => OPK(root, ctx, p.dur, op => {
  op.classList.add('k3-an'); const ws = words(p.text), n = ws.length;
  op.innerHTML = K3T_(ws.map((w, i) => i === n - 1 ? `<span class="w circ">${esc(w)}<svg viewBox="0 0 100 40" preserveAspectRatio="none"><path pathLength="1" d="M10,24 C8,8 86,2 95,17 C102,31 58,40 28,37 C6,35 1,24 16,11"/></svg></span>` : i === n - 2 ? `<span class="w und">${esc(w)}<svg viewBox="0 0 100 10" preserveAspectRatio="none"><path pathLength="1" d="M2,6 Q12,1 22,6 T42,6 T62,6 T82,6 T98,5"/></svg></span>` : `<span class="w">${esc(w)}</span>`).join(''));
});
R.k3_redact = (root, p, ctx) => OPK(root, ctx, p.dur, op => { op.classList.add('k3-rd'); op.innerHTML = K3T_(words(p.text).map((w, i) => `<span class="w" style="--i:${i}">${esc(w)}</span>`).join('')); });
R.k3_scan = (root, p, ctx) => OPK(root, ctx, p.dur, op => { op.classList.add('k3-sc'); op.innerHTML = `<div class="wrap">${K3T_(esc(p.text))}<i class="ln"></i></div>`; });
R.k3_textload = (root, p, ctx) => OPK(root, ctx, p.dur * 4, op => { op.classList.add('k3-tl'); const n = chars(p.text).length; op.innerHTML = `<div class="wrap">${K3T_(k3ch(p.text) + [0, 1, 2].map(j => `<span class="c d" style="--i:${n + j}">.</span>`).join(''))}<i class="bar"></i></div>`; });
R.k3_gentle = (root, p, ctx) => OPK(root, ctx, p.dur, op => { op.classList.add('k3-gn'); op.innerHTML = K3T_(k3ch(p.text)); });
R.k3_gradStroke = (root, p, ctx) => OPK(root, ctx, p.dur * 3, op => {
  const id = k3id(); op.classList.add('k3-gs');
  op.innerHTML = `<svg class="k3-svgt" role="img" aria-label="${esc(p.text)}"><defs><linearGradient id="${id}" x1="0" x2="1" spreadMethod="reflect"><stop offset="0" stop-color="var(--accent)"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="var(--accent)"/><animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="1 0" dur="${p.dur}s" repeatCount="indefinite"/></linearGradient></defs><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" stroke="url(#${id})">${esc(p.text)}</text></svg>`;
});
R.k3_letterpress = (root, p, ctx) => OPK(root, ctx, p.dur, op => { op.classList.add('k3-lp'); op.innerHTML = K3T_(esc(p.text)); });
R.k3_label = (root, p, ctx) => OPK(root, ctx, p.dur, op => { op.classList.add('k3-lb'); const n = chars(p.text).length; op.innerHTML = `<div class="k3tape" style="--n:${n}">${K3T_(k3ch(p.text))}</div>`; });
R.k3_riso = (root, p, ctx) => OPK(root, ctx, p.dur * 4, op => { const id = k3id(); op.classList.add('k3-ri'); op.innerHTML = `${K3_GRAIN(id)}<div class="k3-stack" style="filter:url(#${id})">${K3T_(esc(p.text), 'pk')}${K3T_(esc(p.text), 'ac')}</div>`; });
R.k3_halftone = (root, p, ctx) => OPK(root, ctx, p.dur * 2, op => { op.classList.add('k3-ht'); op.innerHTML = K3T_(esc(p.text)); });
R.k3_grain = (root, p, ctx) => OPK(root, ctx, p.dur, op => {
  const id = k3id(); op.classList.add('k3-gr');
  op.innerHTML = `<svg class="k3-defs" aria-hidden="true"><filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="5" result="n"/><feColorMatrix in="n" type="saturate" values="0" result="g"/><feComposite in="SourceGraphic" in2="g" operator="arithmetic" k1="0" k2="1" k3=".45" k4="-.22" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in"/></filter></svg>${K3T_(esc(p.text), '', `filter:url(#${id})`)}`;
});
R.k3_iridescent = (root, p, ctx) => OPK(root, ctx, p.dur, op => { op.classList.add('k3-ir'); op.innerHTML = `<div class="k3-stack">${K3T_(esc(p.text), 'base')}${K3T_(esc(p.text), 'sheen')}</div>`; });
R.k3_glass = (root, p, ctx) => OPK(root, ctx, p.dur, op => { op.classList.add('k3-gl'); op.innerHTML = `<i class="bl a"></i><i class="bl b"></i><i class="bl c"></i>${K3T_(esc(p.text))}`; });
R.k3_embroider = (root, p, ctx) => OPK(root, ctx, p.dur, op => {
  const id = k3id(); op.classList.add('k3-em');
  op.innerHTML = `<svg class="k3-svgt" role="img" aria-label="${esc(p.text)}"><defs><clipPath id="${id}"><rect x="0" y="0" height="100%" width="0"><animate attributeName="width" from="0" to="100%" dur="${(p.dur * 0.7).toFixed(2)}s" fill="freeze"/></rect></clipPath></defs><text class="patch" x="50%" y="54%" text-anchor="middle" dominant-baseline="middle">${esc(p.text)}</text><text class="ef" x="50%" y="54%" text-anchor="middle" dominant-baseline="middle">${esc(p.text)}</text><text class="thread" x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" clip-path="url(#${id})">${esc(p.text)}</text></svg>`;
});
R.k3_chalk = (root, p, ctx) => OPK(root, ctx, p.dur, op => {
  const id = k3id(), id2 = k3id(); op.classList.add('k3-ck2');
  op.innerHTML = `<svg class="k3-defs" aria-hidden="true"><filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="2" seed="8" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="3"/></filter></svg>${K3_GRAIN(id2, .95)}<div class="wrap" style="filter:url(#${id})"><div style="filter:url(#${id2})">${K3T_(esc(p.text))}</div><i class="ul"></i></div>`;
});
R.k3_aurora = (root, p, ctx) => OPK(root, ctx, p.dur * 2, op => { op.classList.add('k3-au'); op.innerHTML = `<div class="k3-stack">${K3T_(esc(p.text), 'glow')}${K3T_(esc(p.text), 'main')}</div>`; });
R.k3_crt = (root, p, ctx) => OPK(root, ctx, p.dur, op => {
  op.classList.add('k3-crt'); op.innerHTML = `<div class="scr"><div class="k3-t" style="font-size:${Math.min(2, 26 / (Array.from(p.text).reduce((n, c) => n + (c.charCodeAt(0) > 255 ? 2 : 1), 0) + 2)).toFixed(2)}em"><span class="pr">&gt;&nbsp;</span><span class="ty"></span><i class="cur"></i></div><div class="sub">hyweb-gov:~$ boot --a11y=AA</div></div>`;
  const ty = op.querySelector('.ty'), cs = chars(p.text), step = p.dur * 500 / Math.max(1, cs.length);
  cs.forEach((c, i) => setTimeout(() => { if (op.isConnected) ty.textContent += c; }, 250 + i * step));
});
R.k3_dotmatrix = (root, p, ctx) => {
  const col = stageColors(p); let grid = null, cols = 0, rows = 9, txtKey = '';
  const build = () => { const oc = document.createElement('canvas'), x = oc.getContext('2d'); x.font = `bold ${rows + 1}px "Noto Sans TC", sans-serif`; cols = Math.ceil(x.measureText(p.text).width) + 2; oc.width = cols; oc.height = rows + 2; x.font = `bold ${rows + 1}px "Noto Sans TC", sans-serif`; x.fillStyle = '#000'; x.textBaseline = 'middle'; x.fillText(p.text, 1, (rows + 2) / 2 + .5); const d = x.getImageData(0, 0, cols, rows + 2).data; grid = []; for (let r = 0; r < rows + 2; r++) for (let c = 0; c < cols; c++) if (d[(r * cols + c) * 4 + 3] > 110) grid.push([c, r]); rows += 2; txtKey = p.text; };
  return canvas(root, ctx, (c, w, h2, t) => {
    if (!grid || txtKey !== p.text) { rows = 9; build(); }
    const pitch = Math.min(w * 0.72 / cols, h2 * 0.5 / rows), ox = (w - pitch * cols) / 2, oy = (h2 - pitch * rows) / 2, rr = pitch * 0.38, u = (t % p.dur) / p.dur;
    c.fillStyle = col.accent; c.globalAlpha = 0.13;
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { c.beginPath(); c.arc(ox + (k + .5) * pitch, oy + (r + .5) * pitch, rr, 0, 7); c.fill(); }
    c.globalAlpha = 1; c.shadowColor = col.accent; c.shadowBlur = pitch * 0.8;
    grid.forEach(([k, r]) => { const lit = u < .5 ? k < cols * u / .5 : u < .78 ? true : k >= cols * (u - .78) / .22; if (!lit) return; c.beginPath(); c.arc(ox + (k + .5) * pitch, oy + (r + .5) * pitch, rr, 0, 7); c.fill(); });
    c.shadowBlur = 0;
  });
};
R.k3_anaglyph = (root, p, ctx) => OPK(root, ctx, p.dur * 2, op => { op.classList.add('k3-ag'); op.innerHTML = `<div class="k3-t" data-t="${esc(p.text).replace(/"/g, '&quot;')}">${esc(p.text)}</div>`; });
R.k3_duotone = (root, p, ctx) => OPK(root, ctx, p.dur * 2, op => { op.classList.add('k3-dt'); op.innerHTML = `<div class="k3-stack">${K3T_(esc(p.text), 'sh')}${K3T_(esc(p.text), 'main')}</div>`; });
