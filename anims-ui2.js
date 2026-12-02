/* 第五批渲染器：UIアニメ48選（I49–I96） */
const U2 = (root, html, cls = '') => uiRoot(root, `<div class="u2-center">${html}</div>`, cls);
const seqC = (root, ctx, dur, html, steps, cls = '') => seq(root, ctx, dur, `<div class="u2-center">${html}</div>`, steps, cls);
const onoff = (ui, sel, cls, on) => ui.querySelector(sel).classList.toggle(cls, on);

/* BUTTON */
R.u2_ripple = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-pill">${p.text}</div>`, [
  [0.05, ui => cursor(ui, '8em', '13em')], [0.25, ui => cursor(ui, '14.4em', '8.4em')],
  [0.42, ui => { const b = ui.querySelector('.u2-pill'); press(ui.querySelector('.ui-cur')); b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 120); b.appendChild(h('div', { class: 'u2-ripple', style: { left: '35%', top: '50%' } })); }],
  [0.75, ui => cursor(ui, '24em', '13em')],
]);
R.u2_neon = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-neon">${p.text}</div>`, [
  [0.05, ui => cursor(ui, '6em', '13em')], [0.22, ui => cursor(ui, '18.6em', '9em')], [0.34, ui => onoff(ui, '.u2-neon', 'hov', true)],
  [0.58, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-neon', 'on', true); }], [0.72, ui => onoff(ui, '.u2-neon', 'on', false)],
  [0.84, ui => { cursor(ui, '27em', '13em'); onoff(ui, '.u2-neon', 'hov', false); }],
]);
R.u2_liquidToggle = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-sw u2liq"><b>ON</b><i></i></div>`, [
  [0.05, ui => cursor(ui, '20em', '12em')], [0.2, ui => cursor(ui, '17.6em', '9em')],
  [0.32, ui => { press(ui.querySelector('.ui-cur')); const s = ui.querySelector('.u2-sw'); s.classList.add('on', 'going'); setTimeout(() => s.classList.remove('going'), 500); }],
  [0.68, ui => { press(ui.querySelector('.ui-cur')); const s = ui.querySelector('.u2-sw'); s.classList.remove('on'); s.classList.add('going', 'back'); setTimeout(() => s.classList.remove('going', 'back'), 500); }],
]);
R.u2_magnet = (root, p, ctx) => {
  const ui = uiRoot(root, `<div class="u2-center"><div class="ui-btn ghost" style="padding:.9em 2em;border-radius:3em;transition:transform .15s ease-out">${p.text}</div></div>`);
  const cur = cursor(ui, '50%', '50%'); cur.style.transition = 'none'; const btn = ui.querySelector('.ui-btn');
  return raf(ctx, t => { const r = root.getBoundingClientRect(), u = (t % p.dur) / p.dur, cx = r.width / 2, cy = r.height / 2; let mx, my, near;
    if (u < 0.2) { const k = u / 0.2; mx = r.width * 0.15 + (cx - 60 - r.width * 0.15) * k; my = r.height * 0.85 + (cy - r.height * 0.85) * k; near = false; }
    else if (u < 0.75) { const a = (u - 0.2) / 0.55 * Math.PI * 2; mx = cx + Math.cos(a) * r.width * 0.1; my = cy + Math.sin(a) * r.height * 0.14; near = true; }
    else { const k = (u - 0.75) / 0.25; mx = cx + (r.width * 0.88 - cx) * k; my = cy + (r.height * 0.85 - cy) * k; near = false; }
    cur.style.left = mx + 'px'; cur.style.top = my + 'px';
    if (near) { btn.style.transition = 'transform .15s ease-out'; btn.style.transform = `translate(${(mx - cx) * 0.3}px, ${(my - cy) * 0.3}px)`; } else { btn.style.transition = 'transform .6s cubic-bezier(.3,1.6,.5,1)'; btn.style.transform = ''; } });
};
R.u2_card3d = (root, p, ctx) => {
  const ui = uiRoot(root, `<div class="u2-center" style="perspective:30em"><div class="u2-shadow"></div><div class="u2-card3d"><i></i><div class="ui-txt w40" style="position:absolute;left:1em;top:3.4em;margin:0"></div><div class="ui-txt w60" style="position:absolute;left:1em;top:4.4em;margin:0"></div></div></div>`);
  const cur = cursor(ui, '50%', '50%'); cur.style.transition = 'none'; const card = ui.querySelector('.u2-card3d'), sh = ui.querySelector('.u2-shadow');
  return raf(ctx, t => { const r = root.getBoundingClientRect(), u = (t % p.dur) / p.dur, cx = r.width / 2, cy = r.height / 2; let mx, my, over;
    if (u < 0.2) { const k = u / 0.2; mx = r.width * 0.1 + (cx - r.width * 0.1) * k; my = r.height * 0.9 + (cy - r.height * 0.9) * k; over = false; }
    else if (u < 0.78) { const a = (u - 0.2) / 0.58 * Math.PI * 2; mx = cx + Math.cos(a) * r.width * 0.14; my = cy + Math.sin(a) * r.height * 0.16; over = true; }
    else { const k = (u - 0.78) / 0.22; mx = cx + (r.width * 0.9 - cx) * k; my = cy + (r.height * 0.9 - cy) * k; over = false; }
    cur.style.left = mx + 'px'; cur.style.top = my + 'px';
    if (over) { const rx = -(my - cy) / r.height * 24, ry = (mx - cx) / r.width * 24; card.style.transform = `translateY(-8px) rotateX(${rx}deg) rotateY(${ry}deg)`; card.style.boxShadow = '0 18px 30px rgba(0,0,0,.5)'; sh.style.transform = 'scale(1.15)'; sh.style.opacity = .6; } else { card.style.transform = ''; card.style.boxShadow = ''; sh.style.transform = ''; sh.style.opacity = 1; } });
};
R.u2_bounceCta = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-pill" style="transition:transform .12s">${p.text}</div>`, [
  [0.05, ui => cursor(ui, '8em', '13em')], [0.25, ui => cursor(ui, '16em', '8.6em')],
  [0.4, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.u2-pill').style.transform = 'scale(.9,.85)'; }],
  [0.5, ui => { const b = ui.querySelector('.u2-pill'); b.style.transition = 'transform .5s cubic-bezier(.3,1.8,.5,1)'; b.style.transform = 'translateY(-6px) scale(1.08)'; }],
  [0.66, ui => { const b = ui.querySelector('.u2-pill'); b.style.transform = ''; }], [0.8, ui => cursor(ui, '26em', '13em')],
]);
R.u2_slimeCheck = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-chk"><i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></i><div><b style="font-size:1.2em">我同意</b><div style="font-size:.75em;opacity:.6">同意服務條款</div></div></div>`, [
  [0.05, ui => cursor(ui, '20em', '13em')], [0.22, ui => cursor(ui, '12.4em', '8.8em')], [0.36, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-chk', 'on', true); }],
  [0.74, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-chk', 'on', false); }],
]);
R.u2_slideTab = (root, p, ctx) => {
  const names = [['⌂', 'Home'], ['⌕', 'Find'], ['♡', 'Like'], ['◉', 'Me']];
  const go = (ui, i) => { const sp = ui.querySelectorAll('.u2-tabs span'), bar = ui.querySelector('.u2-tabs i'); const cur = [...sp].findIndex(s => s.classList.contains('on')); const a = sp[Math.min(cur, i)], b = sp[Math.max(cur, i)];
    bar.style.left = a.offsetLeft + 'px'; bar.style.width = (b.offsetLeft + b.offsetWidth - a.offsetLeft) + 'px';
    setTimeout(() => { bar.style.left = sp[i].offsetLeft + 'px'; bar.style.width = sp[i].offsetWidth + 'px'; sp.forEach((s, k) => s.classList.toggle('on', k === i)); }, 200); };
  return seqC(root, ctx, p.dur, `<div class="u2-tabs">${names.map(([ic, n], i) => `<span class="${i ? '' : 'on'}">${ic} ${n}</span>`).join('')}<i></i></div>`, [
    [0.01, ui => { const s = ui.querySelector('.u2-tabs span'), bar = ui.querySelector('.u2-tabs i'); bar.style.transition = 'none'; bar.style.left = s.offsetLeft + 'px'; bar.style.width = s.offsetWidth + 'px'; requestAnimationFrame(() => bar.style.transition = ''); }],
    [0.2, ui => go(ui, 1)], [0.45, ui => go(ui, 3)], [0.7, ui => go(ui, 2)], [0.9, ui => go(ui, 0)],
  ]);
};
R.u2_gradBtn = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-pill u2-grad" style="--dur:${p.dur}s;color:#fff">${p.text}<i class="u2-shine"></i></div>`, [
  [0.05, ui => cursor(ui, '8em', '13em')], [0.25, ui => cursor(ui, '15em', '8.4em')], [0.36, ui => onoff(ui, '.u2-shine', 'go', true)], [0.75, ui => cursor(ui, '26em', '13em')],
]);
R.u2_shutter = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-pill u2-shutter"><span class="lbl">送出</span><b></b><em></em></div>`, [
  [0.05, ui => cursor(ui, '8em', '13em')], [0.22, ui => cursor(ui, '16em', '8.4em')],
  [0.34, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-shutter', 'closing', true); }],
  [0.44, ui => { ui.querySelector('.lbl').textContent = '✓ 已完成'; onoff(ui, '.u2-shutter', 'done', true); }],
  [0.5, ui => onoff(ui, '.u2-shutter', 'closing', false)], [0.78, ui => cursor(ui, '26em', '13em')],
]);
R.u2_loadingBtn = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-lbtn"><span class="lbl">送出</span><i class="arc"></i><span class="ck">✓</span></div>`, [
  [0.05, ui => cursor(ui, '8em', '13em')], [0.2, ui => cursor(ui, '16em', '8.4em')],
  [0.3, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-lbtn', 'round', true); cursor(ui, '22em', '12em'); }],
  [0.62, ui => onoff(ui, '.u2-lbtn', 'ok', true)],
  [0.78, ui => { const b = ui.querySelector('.u2-lbtn'); b.classList.remove('round', 'ok'); ui.querySelector('.lbl').textContent = '完成'; }],
]);
R.u2_invert = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-inv"><i></i><b>${p.text}</b></div>`, [
  [0.05, ui => cursor(ui, '6em', '13em')], [0.22, ui => cursor(ui, '13em', '8.4em')],
  [0.32, ui => { const b = ui.querySelector('.u2-inv'); const i = b.querySelector('i'); i.style.left = '20%'; i.style.top = '50%'; b.classList.add('on'); }],
  [0.68, ui => { cursor(ui, '26em', '13em'); onoff(ui, '.u2-inv', 'on', false); }],
]);
R.u2_springToggle = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-sw u2spr"><i></i></div>`, [
  [0.05, ui => cursor(ui, '20em', '12em')], [0.2, ui => cursor(ui, '17.6em', '9em')],
  [0.32, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-sw', 'on', true); }], [0.7, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-sw', 'on', false); }],
]);
R.u2_snapSwitch = (root, p, ctx) => seqC(root, ctx, p.dur, `<div style="display:flex;align-items:center;gap:2em"><div class="u2-rocker"><i class="t"></i><i class="b"></i></div><div style="text-align:center"><div class="u2-led" style="margin:0 auto .4em"></div><div style="font-size:.7em;letter-spacing:.2em;opacity:.6">POWER</div><b class="st" style="font-size:1.3em;color:var(--muted)">OFF</b></div></div>`, [
  [0.05, ui => cursor(ui, '8em', '13em')], [0.22, ui => cursor(ui, '13.6em', '7em')],
  [0.34, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-rocker', 'on', true); onoff(ui, '.u2-led', 'on', true); const s = ui.querySelector('.st'); s.textContent = 'ON'; s.style.color = '#4fd1a1'; }],
  [0.72, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-rocker', 'on', false); onoff(ui, '.u2-led', 'on', false); const s = ui.querySelector('.st'); s.textContent = 'OFF'; s.style.color = 'var(--muted)'; }],
]);
R.u2_pulseBtn = (root, p) => U2(root, `<div class="u2-pulse-wrap" style="--p:${(p.dur / 2).toFixed(2)}s"><i></i><div class="u2-pill u2-breathe" style="background:#4fd1a1">● LIVE</div></div>`);
R.u2_energyRing = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-ring" style="--t:${(p.dur * 0.45).toFixed(2)}s"><div class="dots">${[0, 1, 2, 3, 4, 5].map(i => `<i style="transform:rotate(${i * 60}deg)"></i>`).join('')}</div><svg viewBox="0 0 72 72"><circle class="track" cx="36" cy="36" r="32"/><circle class="bar" cx="36" cy="36" r="32"/></svg><div class="wave"></div><div class="core">⚡</div></div>`, [
  [0.05, ui => cursor(ui, '8em', '13em')], [0.2, ui => cursor(ui, '17em', '9.4em')],
  [0.3, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-ring', 'charge', true); }],
  [0.78, ui => { const r = ui.querySelector('.u2-ring'); r.classList.remove('charge'); r.classList.add('release'); r.querySelector('.bar').style.transition = 'stroke-dashoffset .3s'; }],
  [0.95, ui => onoff(ui, '.u2-ring', 'release', false)],
]);

/* CARD / LIST */
R.u2_elevate = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-ecard"><div class="img"></div><div class="body">Aurora Pass<div style="font-size:.7em;font-weight:400;opacity:.6">次世代 UI 套件</div></div><div class="act">詳細 →</div></div>`, [
  [0.05, ui => cursor(ui, '26em', '13em')], [0.22, ui => cursor(ui, '17em', '7em')], [0.32, ui => onoff(ui, '.u2-ecard', 'on', true)],
  [0.74, ui => { cursor(ui, '27em', '14em'); onoff(ui, '.u2-ecard', 'on', false); }],
]);
R.u2_glowEdge = (root, p, ctx) => {
  const ui = uiRoot(root, `<div class="u2-center"><div style="display:flex;gap:1em">${[['⚡', 'Speed'], ['☆', 'Quality'], ['◎', 'Global']].map(([i, n]) => `<div class="u2-gcard"><b>${i}</b><span>${n}</span><small style="font-size:.6em;opacity:.5">滑入發光</small></div>`).join('')}</div></div>`);
  const cur = cursor(ui, '50%', '50%'); cur.style.transition = 'none'; const cards = [...ui.querySelectorAll('.u2-gcard')];
  return raf(ctx, t => { const r = root.getBoundingClientRect(), u = (t % p.dur) / p.dur; const mx = r.width * (0.18 + 0.64 * (0.5 - 0.5 * Math.cos(u * Math.PI * 2))), my = r.height * (0.5 + 0.12 * Math.sin(u * Math.PI * 4)); cur.style.left = mx + 'px'; cur.style.top = my + 'px';
    cards.forEach(c => { const b = c.getBoundingClientRect(); const over = mx > b.left - r.left && mx < b.right - r.left && my > b.top - r.top && my < b.bottom - r.top; c.classList.toggle('on', over); if (over) { c.style.setProperty('--mx', ((mx - (b.left - r.left)) / b.width * 100) + '%'); c.style.setProperty('--my', ((my - (b.top - r.top)) / b.height * 100) + '%'); } }); });
};
R.u2_stackSpread = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-stack">${['var(--t3)', 'var(--c1)', 'var(--t2)', 'var(--t1)'].map(c => `<i style="background:${c}"></i>`).join('')}</div>`, [
  [0.05, ui => cursor(ui, '22em', '13em')], [0.22, ui => cursor(ui, '16.6em', '9em')], [0.34, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-stack', 'open', true); }],
  [0.76, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-stack', 'open', false); }],
]);
R.u2_flipCard = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-flip"><div class="in"><div class="f">FRONT</div><div class="b">BACK<small>詳細內容放這裡</small></div></div></div>`, [
  [0.05, ui => cursor(ui, '24em', '13em')], [0.22, ui => cursor(ui, '17em', '8.6em')], [0.34, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-flip', 'on', true); }],
  [0.74, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-flip', 'on', false); }],
]);
R.u2_swipeList = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-rows2" style="width:22em">${['Mika Sato', 'Ren Ito', 'Aoi Mori'].map((n, i) => `<div class="u2-row"><div class="act"><i style="background:var(--accent)">📌</i><i style="background:#4fd1a1">✓</i></div><div class="fg"><div class="u2-av" style="background:${['var(--c1)', 'var(--t2)', 'var(--t3)'][i]}"></div><div><b style="font-size:.9em">${n}</b><div class="ui-txt w100" style="margin:.2em 0 0;width:9em"></div></div><span style="margin-left:auto;font-size:.7em;opacity:.5">9:4${i}</span></div></div>`).join('')}</div>`, [
  [0.05, ui => cursor(ui, '22em', '8.2em')], [0.2, ui => { press(ui.querySelector('.ui-cur')); cursor(ui, '12em', '8.2em'); onoff(ui, '.u2-row:nth-child(2)', 'open', true); }],
  [0.7, ui => { onoff(ui, '.u2-row:nth-child(2)', 'open', false); cursor(ui, '26em', '13em'); }],
]);
R.u2_foldAcc = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="ui-acc" style="width:20em">${[['🛒', '配送說明'], ['↪', '退換貨'], ['🔒', '付款方式']].map(([ic, q]) => `<div class="ui-acc-item"><div class="ui-acc-h"><span><span style="opacity:.6;margin-right:.5em">${ic}</span>${q}</span></div><div class="ui-acc-b"><div>${txt('w100')}${txt('w60')}</div></div></div>`).join('')}</div>`, [
  [0.05, ui => cursor(ui, '24em', '13em')], [0.2, ui => cursor(ui, '15em', '10.6em')], [0.32, ui => { press(ui.querySelector('.ui-cur')); ui.querySelectorAll('.ui-acc-item')[2].classList.add('on'); }],
  [0.76, ui => { press(ui.querySelector('.ui-cur')); ui.querySelectorAll('.ui-acc-item')[2].classList.remove('on'); }],
]);
R.u2_menuExpand = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-expand"><b>▣ Photo</b><span style="font-size:.8em">整理與分享照片</span><div class="open">開啟</div></div>`, [
  [0.05, ui => cursor(ui, '24em', '13em')], [0.2, ui => cursor(ui, '7em', '4.5em')], [0.3, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-expand', 'on', true); cursor(ui, '27em', '13em'); }],
  [0.76, ui => onoff(ui, '.u2-expand', 'on', false)],
]);
R.u2_notifStack = (root, p, ctx) => {
  const items = [['✓', '#4fd1a1', '完了', '上傳已完成'], ['♥', 'var(--t2)', '讚', 'Ren 收藏了你的貼文'], ['✉', 'var(--accent)', '訊息', 'Mika: 現在方便通話嗎？']];
  return seqC(root, ctx, p.dur, items.map(([ic, c, t, s]) => `<div class="u2-notif"><div class="ic" style="background:${c}">${ic}</div><div><b style="font-size:.85em">${t}</b><div style="font-size:.7em;opacity:.6">${s}</div></div><span style="margin-left:auto;font-size:.65em;opacity:.5">now</span></div>`).join(''), [
    [0.02, ui => ui.querySelectorAll('.u2-notif').forEach((n, i) => { n.style.top = (3 + i * 3.6) + 'em'; })],
    [0.1, ui => ui.querySelectorAll('.u2-notif')[0].classList.add('in')],
    [0.3, ui => { const n = ui.querySelectorAll('.u2-notif'); n[1].classList.add('in'); }],
    [0.5, ui => ui.querySelectorAll('.u2-notif')[2].classList.add('in')],
    [0.85, ui => ui.querySelectorAll('.u2-notif').forEach(n => { n.style.opacity = 0; n.style.transform = 'translateY(-1em)'; })],
  ], '');
};

/* FORM */
R.u2_focusInput = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-field"><svg class="border" preserveAspectRatio="none"><rect x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="8"/></svg><span style="opacity:.6">✉</span><span class="val"></span></div>`, [
  [0.05, ui => cursor(ui, '24em', '13em')], [0.2, ui => cursor(ui, '14em', '8.4em')], [0.3, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-field', 'focus', true); ui.querySelector('.val').innerHTML = '<i class="u2-caret"></i>'; }],
  [0.45, ui => { const v = ui.querySelector('.val'); const s = 'hello@mail.com'; let i = 0; const t = setInterval(() => { if (!ui.isConnected || i > s.length) return clearInterval(t); v.innerHTML = s.slice(0, i++) + '<i class="u2-caret"></i>'; }, 60); cursor(ui, '26em', '13em'); }],
]);
R.u2_floatLabel = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="u2-field"><span class="lbl">電子郵件</span><span class="val"></span></div>`, [
  [0.05, ui => cursor(ui, '24em', '13em')], [0.2, ui => cursor(ui, '14em', '8.4em')], [0.3, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-field', 'up', true); ui.querySelector('.val').innerHTML = '<i class="u2-caret"></i>'; }],
  [0.45, ui => { const v = ui.querySelector('.val'); const s = 'mika@mail.jp'; let i = 0; const t = setInterval(() => { if (!ui.isConnected || i > s.length) return clearInterval(t); v.innerHTML = s.slice(0, i++) + '<i class="u2-caret"></i>'; }, 70); cursor(ui, '26em', '13em'); }],
]);
R.u2_segment = R.ui_segment;
R.u2_dropdown = (root, p, ctx) => seqC(root, ctx, p.dur, `<div style="position:relative;width:12em;transform:translateY(-2.6em)"><div class="ui-field" style="width:100%"><span class="val">English ✓</span></div><div class="u2-dd">${['English', '日本語', '繁體中文', '한국어'].map((o, i) => `<div style="transition-delay:${i * 50}ms">${o}</div>`).join('')}</div></div>`, [
  [0.05, ui => cursor(ui, '22em', '13em')], [0.18, ui => cursor(ui, '20em', '8.4em')], [0.28, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-dd', 'on', true); }],
  [0.46, ui => cursor(ui, '14em', '13.2em')], [0.54, ui => ui.querySelectorAll('.u2-dd div')[2].classList.add('hov')],
  [0.68, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.val').textContent = '繁體中文 ✓'; onoff(ui, '.u2-dd', 'on', false); }],
]);
R.u2_stepForm = (root, p, ctx) => {
  const go = (ui, n) => { const b = ui.querySelectorAll('.u2-steps b'), l = ui.querySelectorAll('.u2-steps i'); b.forEach((x, k) => { x.classList.toggle('done', k < n); x.classList.toggle('cur', k === n); }); l.forEach((x, k) => x.classList.toggle('on', k < n)); const pn = ui.querySelectorAll('.u2-panes>div'); pn.forEach((x, k) => { x.classList.toggle('l', k < n); x.classList.toggle('r', k > n); }); };
  return seqC(root, ctx, p.dur, `<div style="width:18em"><div class="u2-steps"><b class="cur">1</b><i></i><b>2</b><i></i><b>3</b></div><div class="u2-panes"><div><div style="width:12em">${txt('w100')}${txt('w70')}</div></div><div class="r"><div style="width:12em">${txt('w60')}${txt('w100')}</div></div><div class="r"><div style="text-align:center"><div class="ui-check on" style="margin:0 auto .4em;width:2.4em;height:2.4em"></div><b>送信完了！</b></div></div></div><div style="text-align:center"><div class="ui-btn" style="padding:.4em 1.2em">下一步</div></div></div>`, [
    [0.05, ui => cursor(ui, '22em', '13em')], [0.18, ui => cursor(ui, '16.6em', '13.2em')],
    [0.3, ui => { press(ui.querySelector('.ui-cur')); go(ui, 1); }], [0.55, ui => { press(ui.querySelector('.ui-cur')); go(ui, 2); ui.querySelector('.ui-btn').textContent = '完了'; }], [0.78, ui => { press(ui.querySelector('.ui-cur')); go(ui, 3); }],
  ]);
};
R.u2_radio = (root, p, ctx) => {
  const pick = (ui, i) => ui.querySelectorAll('.u2-radio').forEach((r, k) => r.classList.toggle('on', k === i));
  return seqC(root, ctx, p.dur, `<div style="width:18em">${[['標準版', '¥0'], ['進階版', '¥980'], ['企業版', '¥2,980']].map(([n, pr]) => `<div class="u2-radio"><i></i><span>${n}</span><b style="margin-left:auto;font-family:var(--font-mono)">${pr}</b></div>`).join('')}</div>`, [
    [0.05, ui => cursor(ui, '24em', '13em')], [0.2, ui => cursor(ui, '8.2em', '5.2em')], [0.3, ui => { press(ui.querySelector('.ui-cur')); pick(ui, 0); }],
    [0.5, ui => cursor(ui, '8.2em', '11.2em')], [0.6, ui => { press(ui.querySelector('.ui-cur')); pick(ui, 2); }],
  ]);
};
R.u2_pwToggle = (root, p, ctx) => {
  const pw = 'Pa55w0rd';
  const set = (ui, show) => ui.querySelectorAll('.u2-pw span').forEach((s, i) => setTimeout(() => { s.classList.remove('flip'); void s.offsetWidth; s.classList.add('flip'); setTimeout(() => s.textContent = show ? pw[i] : '•', 170); }, i * 40));
  return seqC(root, ctx, p.dur, `<div class="u2-field" style="width:16em"><span style="opacity:.6">🔒</span><span class="u2-pw">${[...pw].map(() => '<span>•</span>').join('')}</span><span class="eye" style="margin-left:auto;font-size:1.1em;opacity:.7">◉</span></div>`, [
    [0.05, ui => cursor(ui, '24em', '13em')], [0.2, ui => cursor(ui, '22.8em', '8.4em')], [0.3, ui => { press(ui.querySelector('.ui-cur')); set(ui, true); ui.querySelector('.eye').textContent = '⊘'; }],
    [0.72, ui => { press(ui.querySelector('.ui-cur')); set(ui, false); ui.querySelector('.eye').textContent = '◉'; }],
  ]);
};
R.u2_searchExpand = (root, p, ctx) => seqC(root, ctx, p.dur, `<div style="width:18em"><div class="u2-search"><span style="font-size:1.2em">⌕</span><span class="val"></span></div><div class="u2-sugg">${['motion design', 'motion graphics', 'motion ui'].map((s, i) => `<div style="transition-delay:${i * 80}ms">⌕ ${s}</div>`).join('')}</div></div>`, [
  [0.05, ui => cursor(ui, '24em', '13em')], [0.2, ui => cursor(ui, '8.6em', '5.4em')], [0.3, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-search', 'on', true); }],
  [0.45, ui => { const v = ui.querySelector('.val'); const s = 'motion'; let i = 0; const t = setInterval(() => { if (!ui.isConnected || i > s.length) return clearInterval(t); v.innerHTML = s.slice(0, i++) + '<i class="u2-caret"></i>'; }, 80); cursor(ui, '26em', '13em'); }],
  [0.66, ui => onoff(ui, '.u2-sugg', 'on', true)],
]);

/* FEEDBACK */
R.u2_linearProg = (root, p, ctx) => {
  const ui = uiRoot(root, `<div class="u2-center"><div><div style="display:flex;justify-content:space-between;font-size:.9em;margin-bottom:.5em"><span>上傳中</span><b class="pct" style="color:var(--accent);font-family:var(--font-mono)">0%</b></div><div class="u2-bar" style="--t:${(p.dur * 0.6).toFixed(2)}s"><i></i></div></div></div>`);
  const bar = ui.querySelector('.u2-bar'), pct = ui.querySelector('.pct');
  return raf(ctx, t => { const u = (t % p.dur) / p.dur; const on = u > 0.1 && u < 0.9; bar.classList.toggle('on', on); if (!on) { bar.querySelector('i').style.transition = 'none'; setTimeout(() => bar.querySelector('i').style.transition = '', 50); } const k = on ? E.out(Math.min(1, (u - 0.1) / 0.6)) : 0; pct.textContent = Math.round(k * 86) + '%'; });
};
R.u2_circProg = (root, p, ctx) => {
  const ui = uiRoot(root, `<div class="u2-center"><div class="u2-circ" style="--t:${(p.dur * 0.6).toFixed(2)}s"><svg viewBox="0 0 80 80"><circle class="t" cx="40" cy="40" r="36"/><circle class="b" cx="40" cy="40" r="36"/></svg><div style="text-align:center"><div class="num">0</div><div class="sub">PERCENT</div></div></div></div>`);
  const c = ui.querySelector('.u2-circ'), num = ui.querySelector('.num');
  return raf(ctx, t => { const u = (t % p.dur) / p.dur; const on = u > 0.1 && u < 0.9; c.classList.toggle('on', on); if (!on) { c.querySelector('.b').style.transition = 'none'; setTimeout(() => c.querySelector('.b').style.transition = '', 50); } num.textContent = Math.round((on ? E.out(Math.min(1, (u - 0.1) / 0.6)) : 0) * 86); });
};
R.u2_loadingDots = (root, p) => U2(root, `<div style="display:flex;gap:7em;align-items:center"><div style="text-align:center"><div class="u2-dots3"><i></i><i></i><i></i></div><div style="font-size:.7em;letter-spacing:.2em;opacity:.5;margin-top:1em">PLEASE WAIT</div></div><div style="text-align:center"><div class="u2-dots8">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<i style="transform:rotate(${i * 45}deg);animation-delay:-${(i * 0.15).toFixed(2)}s"></i>`).join('')}</div><div style="font-size:.7em;letter-spacing:.2em;opacity:.5;margin-top:1em">LOADING</div></div></div>`);
R.u2_successCheck = (root, p, ctx) => seqC(root, ctx, p.dur, `<div style="text-align:center"><div class="u2-check" style="margin:0 auto"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27"/><path d="M18 31l8 8 16-17"/></svg>${Array.from({ length: 14 }, (_, i) => `<i class="u2-conf" style="background:${['#4fd1a1', 'var(--accent)', '#f5c842', '#f25ca2'][i % 4]};--dx:${(Math.cos(i / 14 * 6.28) * 5).toFixed(2)}em;--dy:${(Math.sin(i / 14 * 6.28) * 5).toFixed(2)}em"></i>`).join('')}</div><div class="msg" style="margin-top:.8em;font-weight:700;opacity:0;transition:opacity .4s">完成了！</div></div>`, [
  [0.1, ui => { onoff(ui, '.u2-check', 'on', true); }], [0.4, ui => ui.querySelector('.msg').style.opacity = 1],
]);
R.u2_errorShake = (root, p, ctx) => seqC(root, ctx, p.dur, `<div style="width:18em;text-align:center"><div class="u2-field fld" style="width:100%"><span style="opacity:.6">🔒</span><span style="letter-spacing:.2em">••••••</span><span class="ex" style="margin-left:auto;color:#f0458a;font-weight:900;opacity:0;transition:opacity .2s">!</span></div><div class="err" style="color:#f0458a;font-size:.75em;margin:.5em 0;opacity:0;transition:opacity .3s">密碼不正確</div><div class="ui-btn" style="padding:.45em 1.4em">登入</div></div>`, [
  [0.05, ui => cursor(ui, '24em', '13em')], [0.2, ui => cursor(ui, '16em', '12.4em')],
  [0.32, ui => { press(ui.querySelector('.ui-cur')); const f = ui.querySelector('.fld'); f.classList.add('u2-shake', 'u2-err'); ui.querySelector('.ex').style.opacity = 1; ui.querySelector('.err').style.opacity = 1; }],
  [0.8, ui => { const f = ui.querySelector('.fld'); f.classList.remove('u2-shake', 'u2-err'); ui.querySelector('.ex').style.opacity = 0; ui.querySelector('.err').style.opacity = 0; }],
]);
R.u2_skeleton = (root, p, ctx) => seqC(root, ctx, p.dur, `<div class="ui-card" style="width:18em;display:flex;gap:1em;align-items:flex-start;padding:1em;background:var(--panel)"><div style="position:relative;width:3em;height:3em;flex:none"><div class="ui-sk" style="position:absolute;inset:0;border-radius:50%"></div><div class="ui-fade hid real" style="position:absolute;inset:0;border-radius:50%;background:var(--accent)"></div></div><div style="flex:1;position:relative"><div class="ui-sk" style="height:.9em;width:45%;border-radius:.3em;margin:.2em 0 .7em"></div><div class="ui-sk" style="height:.6em;width:90%;border-radius:.3em;margin:.5em 0"></div><div class="ui-sk" style="height:.6em;width:70%;border-radius:.3em;margin:.5em 0"></div><div class="ui-fade hid real" style="position:absolute;inset:0"><div style="font-weight:700;margin:.1em 0 .5em">Mika Sato</div><div style="font-size:.85em;line-height:1.5;opacity:.7">UI Designer<br>光的波紋掃過、內容隨之替換</div></div></div></div>`, [
  [0.5, ui => { ui.querySelectorAll('.ui-sk').forEach(s => s.classList.add('ui-fade', 'hid')); ui.querySelectorAll('.real').forEach(r => r.classList.remove('hid')); }],
]);
R.u2_countBadge = (root, p, ctx) => {
  const digits = '12,480';
  return seqC(root, ctx, p.dur, `<div class="ui-card" style="width:18em;padding:1em 1.2em;background:var(--panel)"><div style="display:flex;justify-content:space-between;font-size:.75em;opacity:.6"><span>FOLLOWERS</span><span>♥</span></div><div style="display:flex;align-items:center;gap:1em"><div class="u2-odo" style="--t:${(p.dur * 0.5).toFixed(2)}s">${[...digits].map(ch => ch === ',' ? '<span style="width:.3em">,</span>' : `<span><i data-d="${ch}">${Array.from({ length: 10 }, (_, k) => `<b>${k}</b>`).join('')}</i></span>`).join('')}</div><span class="tag2" style="padding:.1em .5em;border-radius:1em;background:#4fd1a1;color:#0d1117;font-size:.7em;font-weight:800;transform:scale(0);transition:transform .3s cubic-bezier(.3,1.6,.5,1)">↑24%</span></div></div>`, [
    [0.1, ui => ui.querySelectorAll('.u2-odo i').forEach((i, k) => { i.style.transitionDelay = (k * 0.12) + 's'; i.style.transform = `translateY(-${i.dataset.d}em)`; })],
    [0.7, ui => ui.querySelector('.tag2').style.transform = 'scale(1)'],
  ]);
};
R.u2_strength = (root, p, ctx) => {
  const cols = ['#f0458a', '#e8704f', '#f5c842', '#4fd1a1'], labels = ['弱', '普通', '強', '最強！'];
  return seqC(root, ctx, p.dur, `<div style="width:18em"><div class="u2-field" style="width:100%;border-color:var(--accent)"><span class="val" style="letter-spacing:.2em"></span></div><div class="u2-str"><i></i><i></i><i></i><i></i></div><div style="display:flex;justify-content:space-between;margin-top:.5em;font-size:.8em"><b class="lbl2" style="color:#f0458a"></b><span class="ok" style="color:#4fd1a1;opacity:0;transition:opacity .3s">✓</span></div></div>`, [
    [0.1, ui => { let n = 0; const t = setInterval(() => { if (!ui.isConnected || n >= 12) { clearInterval(t); if (ui.isConnected) ui.querySelector('.ok').style.opacity = 1; return; } n++; ui.querySelector('.val').textContent = '•'.repeat(n); const lvl = Math.min(3, Math.floor((n - 1) / 3)); ui.querySelectorAll('.u2-str i').forEach((b, k) => b.style.background = k <= lvl ? cols[lvl] : ''); const l = ui.querySelector('.lbl2'); l.textContent = labels[lvl]; l.style.color = cols[lvl]; }, p.dur * 1000 * 0.05); }],
  ]);
};

/* NAVI / PAGE */
R.u2_bottomNav = (root, p, ctx) => {
  const go = (ui, i) => ui.querySelectorAll('.u2-bnav span').forEach((s, k) => s.classList.toggle('on', k === i));
  return seq(root, ctx, p.dur, `${txt('w40', true)}${txt('w100')}${txt('w80')}<div class="u2-bnav">${[['⌂', 'Home'], ['◷', 'Clock'], ['♡', 'Like'], ['◉', 'Find']].map(([ic, n], i) => `<span class="${i ? '' : 'on'}">${ic}<small>${n}</small></span>`).join('')}</div>`, [
    [0.05, ui => cursor(ui, '20em', '8em')], [0.2, ui => cursor(ui, '27.3em', '13.4em')], [0.3, ui => { press(ui.querySelector('.ui-cur')); go(ui, 3); }],
    [0.55, ui => cursor(ui, '12.2em', '13.4em')], [0.64, ui => { press(ui.querySelector('.ui-cur')); go(ui, 1); }], [0.9, ui => go(ui, 0)],
  ], 'ui-page');
};
R.u2_sideMenu = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="u2-smenu">${['⌂ 首頁', '✉ 訊息', '☆ 收藏', '⚙ 設定'].map((t, i) => `<div style="transition-delay:${i * 70}ms">${t}</div>`).join('')}</div><div class="u2-page2">${PAGE()}</div>`, [
  [0.02, ui => { ui.querySelector('.ui-hd').insertAdjacentHTML('afterbegin', '<div class="ui-burger" style="margin-left:0"><i></i><i></i><i></i></div>'); cursor(ui, '20em', '10em'); }],
  [0.16, ui => cursor(ui, '1.9em', '1.3em')], [0.28, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-page2', 'push', true); onoff(ui, '.ui-burger', 'on', true); onoff(ui, '.u2-smenu', 'on', true); }],
  [0.74, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-page2', 'push', false); onoff(ui, '.ui-burger', 'on', false); onoff(ui, '.u2-smenu', 'on', false); }],
]);
R.u2_modalPop = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="u2-blur">${PAGE(`<div class="ui-btn" style="float:right">登録</div>`)}</div><div class="u2-mpop"><div class="ui-check on" style="margin:0 auto .6em;width:2.6em;height:2.6em"></div><b>註冊完成</b><div style="font-size:.75em;opacity:.6;margin:.3em 0 .8em">感謝您的加入</div><div class="ui-btn" style="padding:.4em 1.6em">OK</div></div>`, [
  [0.05, ui => cursor(ui, '20em', '10em')], [0.18, ui => cursor(ui, '27.6em', '3.9em')],
  [0.3, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-blur', 'on', true); onoff(ui, '.u2-mpop', 'on', true); }],
  [0.5, ui => cursor(ui, '16em', '11.4em')], [0.76, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.u2-blur', 'on', false); onoff(ui, '.u2-mpop', 'on', false); }],
]);
R.u2_toast2 = (root, p, ctx) => seq(root, ctx, p.dur, PAGE() + `<div class="u2-toast2" style="--hold:${(p.dur * 0.5).toFixed(2)}s"><span style="color:#4fd1a1">✓</span> 已儲存 <span style="color:var(--accent);font-weight:700;margin-left:.6em">復原</span><i></i></div>`, [
  [0.1, ui => onoff(ui, '.u2-toast2', 'in', true)], [0.72, ui => onoff(ui, '.u2-toast2', 'out', true)],
]);
R.u2_pageSlide = (root, p, ctx) => seq(root, ctx, p.dur, `<div class="u2-pages"><div class="list">${txt('w40', true)}<div class="ui-mini" style="grid-template-columns:repeat(3,1fr)">${[0, 1, 2].map(() => '<div style="height:5em"></div>').join('')}</div>${txt('w100')}</div><div class="detail"><div style="font-size:.85em;margin-bottom:.8em">← <b>Detail</b></div><div style="height:4.5em;border-radius:.6em;background:var(--ph)"></div>${txt('w100')}${txt('w60')}</div></div>`, [
  [0.05, ui => cursor(ui, '26em', '13em')], [0.18, ui => cursor(ui, '10em', '5em')], [0.28, ui => { press(ui.querySelector('.ui-cur')); onoff(ui, '.list', 'away', true); onoff(ui, '.detail', 'in', true); cursor(ui, '26em', '13em'); }],
  [0.72, ui => { onoff(ui, '.list', 'away', false); onoff(ui, '.detail', 'in', false); }],
]);
R.u2_scrollInd = (root, p, ctx) => {
  const ui = uiRoot(root, `<div class="ui-scroll"><div style="padding:1.4em 4em 1.4em 1.6em;--t:${(p.dur * 0.6).toFixed(2)}s"><div style="height:5em;border-radius:.7em;background:var(--ph);margin-bottom:1em"></div>${txt('w100')}${txt('w80')}${txt('w90')}<div style="height:4em;border-radius:.7em;background:var(--panel);margin:1em 0"></div>${txt('w100')}${txt('w60')}${txt('w90')}${txt('w70')}</div></div><div class="u2-sbar" style="--t:${(p.dur * 0.6).toFixed(2)}s"><i></i></div><div class="u2-pct">0%</div>`);
  const sc = ui.querySelector('.ui-scroll>div'), bar = ui.querySelector('.u2-sbar'), pct = ui.querySelector('.u2-pct');
  return raf(ctx, t => { const u = (t % p.dur) / p.dur; const on = u > 0.1 && u < 0.85; sc.style.transform = on ? 'translateY(-9em)' : ''; bar.classList.toggle('on', on); if (!on) { sc.style.setProperty('--t', '.5s'); bar.querySelector('i').style.transition = 'top .5s'; } else { sc.style.setProperty('--t', (p.dur * 0.6).toFixed(2) + 's'); bar.querySelector('i').style.transition = ''; } pct.textContent = Math.round((on ? Math.min(1, (u - 0.1) / 0.6) : 0) * 100) + '%'; });
};
R.u2_carousel = (root, p, ctx) => {
  const cards = [['Forest', 'var(--t3)'], ['Dusk', 'var(--c1)'], ['Aurora', 'var(--t2)'], ['Night', '#2b2f4a']];
  let i = 0;
  const render = ui => { const wrap = ui.querySelector('.u2-car'); wrap.innerHTML = ''; [-1, 0, 1].forEach(off => { const c = cards[(i + off + cards.length) % cards.length]; wrap.appendChild(h('div', { class: off === 0 ? 'mid' : '', style: { background: c[1] }, text: c[0] })); }); ui.querySelectorAll('.ui-dots i').forEach((d, k) => d.classList.toggle('on', k === i)); };
  return seq(root, ctx, p.dur, `<div class="u2-car"></div><div class="ui-dots" style="position:absolute;left:0;right:0;bottom:1.2em">${cards.map(() => '<i></i>').join('')}</div>`, [
    [0.01, ui => { i = 0; render(ui); }], [0.5, ui => { i = 1; render(ui); }],
  ]);
};
R.u2_dashboard = (root, p, ctx) => {
  const data = [[48920, [40, 70, 55, 90, 60], 88], [12480, [80, 45, 65, 50, 95], 62]];
  const set = (ui, k) => { const d = data[k]; ui.querySelectorAll('.u2-dash .bars i').forEach((b, j) => b.style.height = d[1][j] + '%'); ui.querySelector('.u2-dash .b').style.strokeDashoffset = 113 * (1 - d[2] / 100); ui.querySelector('.pct2').textContent = d[2] + '%'; const num = ui.querySelector('.num'); const from = +num.dataset.v || 0, to = d[0]; num.dataset.v = to; const t0 = performance.now(); const tick = () => { const u = Math.min(1, (performance.now() - t0) / 600); num.textContent = Math.round(from + (to - from) * E.out(u)).toLocaleString(); if (u < 1 && ui.isConnected) requestAnimationFrame(tick); }; tick(); ui.querySelectorAll('.ui-seg span').forEach((s, j) => s.classList.toggle('on', j === k)); ui.querySelector('.ui-seg i').style.transform = `translateX(${k * 100}%)`; };
  return seqC(root, ctx, p.dur, `<div style="width:26em"><div class="ui-seg" style="width:8em;margin:0 auto .8em"><span class="on">週間</span><span>月間</span><i style="width:calc((100% - .4em)/2)"></i></div><div class="u2-dash"><div><div style="font-size:.65em;letter-spacing:.2em;opacity:.6">REVENUE</div><div class="big num" data-v="0">0</div><div style="font-size:.7em;color:#4fd1a1">↑ 31%</div></div><div><div class="bars">${[0, 1, 2, 3, 4].map(() => '<i style="height:10%"></i>').join('')}</div></div><div><div style="position:relative;display:grid;place-items:center"><svg viewBox="0 0 44 44"><circle class="t" cx="22" cy="22" r="18"/><circle class="b" cx="22" cy="22" r="18" style="stroke-dashoffset:113"/></svg><b class="pct2" style="position:absolute;font-size:.8em">0%</b></div></div></div></div>`, [
    [0.05, ui => set(ui, 0)], [0.55, ui => { cursor(ui, '19em', '3.2em'); press(ui.querySelector('.ui-cur')); set(ui, 1); }],
  ]);
};

/* I97 依序頂替標題：真的 position: sticky，容器自動捲動示範 */
R.u3_stackSticky = (root, p, ctx) => {
  const secs = words(p.text);
  root.innerHTML = `<div class="u3-ss"><div class="u3-ssv">${secs.map((s, i) => `<section><h4 class="u3-ssh"><span>${String.fromCharCode(65 + i)}</span>${esc(s)}</h4>${Array.from({ length: 4 }, (_, j) => `<div class="u3-ssr"><i></i><b style="width:${40 + ((i * 7 + j * 13) % 40)}%"></b><em>#${(i + 1) * 100 + j + 1}</em></div>`).join('')}</section>`).join('')}</div></div>`;
  const v = root.querySelector('.u3-ssv');
  return raf(ctx, t => { const max = v.scrollHeight - v.clientHeight; const u = (t % p.dur) / p.dur; const k = u < .85 ? u / .85 : 1; v.scrollTop = max * (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2); });
};
