/* 第六批渲染器：數字 N01–N40（stage7.css）。以 seq() 排程、CSS transition/keyframes 表現，計數用 tw()。 */
const nseq = (root, ctx, dur, html, steps, cls = '') => seq(root, ctx, dur, `<div class="u2-center nm ${cls}">${html}</div>`, steps);
const tw = (el, ms, fn, ease = E.out) => { if (!el || !el.isConnected) return; const t0 = performance.now(); const step = now => { if (!el.isConnected) return; const k = Math.min(1, (now - t0) / ms); fn(ease(k), k); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
const fmtN = (v, d = 0) => Number(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const cnt = (el, from, to, ms, f = v => fmtN(v), ease = E.out) => tw(el, ms, k => { el.textContent = f(from + (to - from) * k); }, ease);
const ncard = (lbl, inner, style = '') => `<div class="nm-card" style="${style}">${lbl ? `<div class="nm-lbl">${lbl}</div>` : ''}${inner}</div>`;
const esc = s => String(s).replace(/</g, '&lt;');
const retrig = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
const nburst = (parent, n = 14, colors = ['#f5c842', '#f25ca2', '#3fd9ac', '#9b7dff', '#fff']) => { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, r = 3 + Math.random() * 3; parent.appendChild(h('span', { class: 'nm-burst', style: { background: colors[i % colors.length], '--dx': Math.cos(a) * r + 'em', '--dy': Math.sin(a) * r + 'em', animationDelay: (Math.random() * 80) + 'ms' } })); } };
const DIGITS = '0123456789';

/* ===== COUNTER ===== */
R.nm_slideIn = (root, p, ctx) => nseq(root, ctx, p.dur, ncard('REVENUE / MONTH', `<div class="nm-big">${Array.from(p.text).map((c, i) => `<span class="nm-clip"><span style="transition-delay:${i * 60}ms">${esc(c)}</span></span>`).join('')}</div><div class="nm-line"></div>`), [
  [0.04, ui => ui.querySelectorAll('.nm-clip').forEach(c => c.classList.add('on'))], [0.3, ui => ui.querySelector('.nm-line').classList.add('on')],
]);
R.nm_odometer = (root, p, ctx) => nseq(root, ctx, p.dur, ncard('VIEWS', `<div class="nm-big"><div class="nm-odo">${Array.from(p.text).map(c => /\d/.test(c) ? `<span class="cell" data-d="${c}"><i>${DIGITS.split('').map(d => `<b style="display:block">${d}</b>`).join('')}</i></span>` : `<span class="sep">${esc(c)}</span>`).join('')}</div></div>`), [
  [0.06, ui => ui.querySelectorAll('.cell').forEach((c, i) => { const s = c.querySelector('i'); s.style.transitionDelay = i * 80 + 'ms'; s.style.transform = `translateY(-${+c.dataset.d * 1.15}em)`; })],
]);
R.nm_slot = (root, p, ctx) => nseq(root, ctx, p.dur, `<div style="text-align:center;position:relative"><div class="nm-jackpot">JACKPOT</div><div class="nm-slot">${[0, 1, 2].map(() => `<div class="nreel"><div class="strip">${(DIGITS + DIGITS).split('').map(d => `<i>${d}</i>`).join('')}</div></div>`).join('')}<div class="lever"></div></div></div>`, [
  [0.04, ui => ui.querySelector('.lever').classList.add('pull')], [0.12, ui => ui.querySelector('.lever').classList.remove('pull')],
  ...[0, 1, 2].map(i => [0.3 + i * 0.09, ui => { const r = ui.querySelectorAll('.nreel')[i]; r.classList.add('stop'); r.querySelector('.strip').style.transform = 'translateY(-44.2em)'; }]),
  [0.62, ui => { ui.querySelector('.nm-slot').classList.add('win'); ui.querySelector('.nm-jackpot').classList.add('on'); nburst(ui.querySelector('.nm-slot').parentElement, 18); }],
]);
R.nm_pop = (root, p, ctx) => nseq(root, ctx, p.dur, `<div style="text-align:center;position:relative"><div class="nm-big nm-popn" style="font-size:3.2em">0<small style="font-size:.45em">%</small></div><div class="nm-lbl cpl" style="margin-top:.3em;opacity:0;transition:opacity .4s">COMPLETE</div></div>`, [
  [0.04, ui => { const n = ui.querySelector('.nm-popn'); let last = 0; tw(n, 1800, k => { const v = Math.round(100 * k); if (v !== last) { last = v; n.innerHTML = `${v}<small style="font-size:.45em">%</small>`; retrig(n, 'tick'); if (v === 100) { n.classList.add('nm-accent', 'nm-glow'); nburst(n.parentElement, 16); ui.querySelector('.cpl').style.opacity = 1; } } }, E.inOut); }],
]);
R.nm_rain = (root, p, ctx) => {
  let pts = [], parts = [], W = 0, H = 0, cyc = -1;
  const sample = (w, hh) => {
    W = w; H = hh; const off = document.createElement('canvas'); off.width = w; off.height = hh; const c = off.getContext('2d');
    c.fillStyle = '#fff'; c.font = `900 ${Math.floor(hh * 0.5)}px ${getComputedStyle(root).fontFamily}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(p.text, w / 2, hh / 2);
    const d = c.getImageData(0, 0, w, hh).data; pts = []; const st = Math.max(3, Math.round(hh / 60));
    for (let y = 0; y < hh; y += st) for (let x = 0; x < w; x += st) if (d[(y * w + x) * 4 + 3] > 128) pts.push([x, y]);
    while (pts.length > 420) pts.splice(Math.floor(Math.random() * pts.length), 1);
    parts = pts.map(([tx, ty]) => ({ tx, ty, x: Math.random() * w, y: Math.random() * hh, v: 40 + Math.random() * 60, ch: DIGITS[Math.floor(Math.random() * 10)], col: Math.random() < 0.6 ? p.c1 : '#3fd9ac', sx: 0, sy: 0 }));
  };
  const fs = () => Math.max(8, H / 28);
  return canvas(root, ctx, (c, w, hh, t) => {
    const u = (((t % p.dur) + p.dur) % p.dur) / p.dur, ci = Math.floor(Math.max(0, t) / p.dur);
    if (ci !== cyc) { cyc = ci; parts.forEach(q => { q.x = Math.random() * w; q.y = Math.random() * hh; }); }
    c.font = `700 ${fs()}px monospace`; c.textAlign = 'center'; c.textBaseline = 'middle';
    parts.forEach(q => {
      let x, y, a = 1;
      if (u < 0.33) { q.y = (q.y + q.v * 0.016) % (hh + 10); x = q.x; y = q.y; q.sx = x; q.sy = y; a = 0.55; }
      else if (u < 0.5) { const k = E.out((u - 0.33) / 0.17); x = q.sx + (q.tx - q.sx) * k; y = q.sy + (q.ty - q.sy) * k; a = 0.55 + 0.45 * k; }
      else if (u < 0.82) { x = q.tx; y = q.ty; a = 1; }
      else { const k = E.in((u - 0.82) / 0.18); x = q.tx; y = q.ty + k * hh * 0.8; a = 1 - k; }
      c.globalAlpha = a; c.fillStyle = q.col; c.fillText(q.ch, x, y);
    });
    c.globalAlpha = 1;
  }, sample);
};
R.nm_zoom = (root, p, ctx) => nseq(root, ctx, p.dur, `<div class="nm-flash"></div><div style="text-align:center"><div class="nm-big nm-zoom" style="font-size:3.4em;color:#fff">${esc(p.text)}</div><div class="nm-lbl vw" style="margin-top:.3em;opacity:0;transition:opacity .4s .5s;letter-spacing:.4em">VIEWS</div></div>`, [
  [0.02, ui => ui.querySelector('.vw').style.opacity = 1],
]);
R.nm_flipClock = (root, p, ctx) => {
  const card = d => `<div class="fcard"><div class="t"><span>${d}</span></div><div class="b"><span>${d}</span></div><div class="f"><span>${d}</span></div></div>`;
  const flip = (c, d) => { const t = c.querySelector('.t span'), b = c.querySelector('.b span'), f = c.querySelector('.f span'); if (t.textContent === d) return; t.textContent = d; c.classList.add('go'); setTimeout(() => { b.textContent = d; f.textContent = d; c.classList.remove('go'); }, 300); };
  const set = (ui, s) => ui.querySelectorAll('.fcard').forEach((c, i) => setTimeout(() => flip(c, s[i]), i * 70));
  return nseq(root, ctx, p.dur, `<div class="nm-fc">${card('0')}${card('9')}<div class="colon">:</div>${card('5')}${card('9')}</div>`, [
    [0.3, ui => set(ui, '1000')], [0.55, ui => set(ui, '1001')], [0.8, ui => set(ui, '1002')],
  ]);
};
R.nm_stepper = (root, p, ctx) => {
  let val = 13;
  const bump = (ui, dir) => { const win = ui.querySelector('.win'), old = win.querySelector('span:not(.out-up):not(.out-dn)'); val += dir; old.classList.add(dir > 0 ? 'out-up' : 'out-dn'); setTimeout(() => old.remove(), 300); const nw = h('span', { class: dir > 0 ? 'in-up' : 'in-dn', text: val }); win.appendChild(nw); void nw.offsetWidth; nw.classList.remove('in-up', 'in-dn'); const b = ui.querySelector(dir > 0 ? '.plus' : '.minus'); b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 150); };
  return nseq(root, ctx, p.dur, `<div style="text-align:center"><div class="nm-lbl">QUANTITY</div><div class="nm-step"><div class="sbtn minus">−</div><div class="win"><span>13</span></div><div class="sbtn plus">+</div></div></div>`, [
    [0.02, ui => { val = 13; cursor(ui, '24em', '13em'); }], [0.12, ui => cursor(ui, '20.4em', '8.6em')], [0.22, ui => { press(ui.querySelector('.ui-cur')); bump(ui, 1); }], [0.38, ui => { press(ui.querySelector('.ui-cur')); bump(ui, 1); }],
    [0.52, ui => cursor(ui, '11.6em', '8.6em')], [0.66, ui => { press(ui.querySelector('.ui-cur')); bump(ui, -1); }], [0.84, ui => cursor(ui, '8em', '13em')],
  ]);
};

/* ===== FLIP & TICK ===== */
R.nm_countUp = (root, p, ctx) => nseq(root, ctx, p.dur, `<div style="position:relative">${ncard('TOTAL SALES', `<div class="nm-big n" style="font-size:3em">0</div><div class="nm-line"></div>`)}<span class="nm-badge" style="position:absolute;right:.6em;top:.6em">↑ 24.8%</span></div>`, [
  [0.04, ui => { cnt(ui.querySelector('.n'), 0, +String(p.text).replace(/\D/g, '') || 12480, 1600); ui.querySelector('.nm-line').classList.add('on'); }],
  [0.46, ui => { ui.querySelector('.n').classList.add('nm-glow', 'nm-accent'); ui.querySelector('.nm-badge').classList.add('on'); }],
]);
R.nm_water = (root, p, ctx) => {
  const wave = cls => `<i class="${cls}"><svg viewBox="0 0 200 20" preserveAspectRatio="none"><path d="M0 10 Q25 0 50 10 T100 10 T150 10 T200 10 V20 H0z" fill="var(--accent)"/></svg></i>`;
  const v = Math.max(0, Math.min(100, parseFloat(p.text) || 76));
  return nseq(root, ctx, p.dur, `<div class="nm-water"><div class="lv">${wave('w1')}${wave('w2')}<b></b></div><div class="num">0%</div></div>`, [
    [0.04, ui => { ui.querySelector('.lv').style.transform = `translateY(-${v / 2}%)`; cnt(ui.querySelector('.num'), 0, v, 1800, x => Math.round(x) + '%'); }],
  ]);
};
R.nm_drop = (root, p, ctx) => nseq(root, ctx, p.dur, `<div class="nm-big" style="font-size:3.2em">${Array.from(p.text).map((c, i, a) => `<span class="nm-dropc${i === a.length - 1 ? ' nm-green' : ''}" style="animation-delay:${i * 120}ms">${esc(c)}</span>`).join('')}</div>`, [
  [0.03, ui => ui.querySelectorAll('.nm-dropc').forEach(c => c.classList.add('on'))],
]);
R.nm_countdown = (root, p, ctx) => {
  const L = 276.5;
  const tick = (ui, v, go) => { const cd = ui.querySelector('.nm-cd'), n = cd.querySelector('.n'), arc = cd.querySelector('.arc'); n.querySelectorAll('span').forEach(s => { s.classList.add('old'); setTimeout(() => s.remove(), 400); }); n.appendChild(h('span', { text: v, class: go ? 'nm-green' : '' })); if (go) { cd.classList.add('go'); return; } arc.style.transition = 'none'; arc.style.strokeDashoffset = 0; void arc.getBoundingClientRect(); arc.style.transition = 'stroke-dashoffset 1s linear'; arc.style.strokeDashoffset = L; };
  return nseq(root, ctx, p.dur, `<div class="nm-cd"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="var(--line)" stroke-width="5"/><circle class="arc" cx="50" cy="50" r="44" stroke-dasharray="${L}" stroke-dashoffset="0"/></svg><div class="n"></div></div>`, [
    [0.02, ui => tick(ui, '3')], [0.27, ui => tick(ui, '2')], [0.52, ui => tick(ui, '1')], [0.77, ui => tick(ui, 'GO', true)],
  ]);
};
R.nm_scramble = (root, p, ctx) => nseq(root, ctx, p.dur, `<div style="text-align:center"><div class="nm-lbl">ACCESS CODE</div><div class="nm-big nm-scr" style="font-size:2.8em">${Array.from(p.text).map(c => /\d/.test(c) ? `<span data-d="${c}">${Math.floor(Math.random() * 10)}</span>` : `<span class="nm-lock">${esc(c)}</span>`).join('')}</div><div class="nm-line"></div></div>`, [
  [0.02, ui => { const sp = [...ui.querySelectorAll('.nm-scr span[data-d]')]; const iv = setInterval(() => { if (!ui.isConnected) return clearInterval(iv); sp.forEach(s => { if (!s.classList.contains('nm-lock')) s.textContent = Math.floor(Math.random() * 10); }); }, 50); sp.forEach((s, i) => setTimeout(() => { if (!ui.isConnected) return; s.textContent = s.dataset.d; s.classList.add('nm-lock'); if (i === sp.length - 1) { clearInterval(iv); ui.querySelector('.nm-line').classList.add('on'); } }, 500 + i * 150)); }],
]);
R.nm_sevenSeg = (root, p, ctx) => {
  const MAP = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
  const target = String(p.text).replace(/\D/g, '') || '48616', n = target.length;
  const show = (ui, v) => { const s = String(Math.max(0, Math.round(v))).padStart(n, '0').slice(-n); ui.querySelectorAll('.nm-seg .d').forEach((d, i) => { const on = MAP[s[i]] || ''; d.querySelectorAll('i').forEach(seg => seg.classList.toggle('on', on.includes(seg.dataset.s))); }); };
  return nseq(root, ctx, p.dur, `<div style="text-align:center"><div class="nm-lbl">ENERGY kWh</div><div class="nm-seg">${Array(n).fill(0).map(() => `<div class="d">${'abcdefg'.split('').map(s => `<i class="sg-${s}" data-s="${s}"></i>`).join('')}</div>`).join('')}</div></div>`, [
    [0.02, ui => { show(ui, 0); let last = -1; tw(ui, 1600, k => { const v = Math.round(+target * k); if (v !== last) { last = v; show(ui, v); } }); }],
  ]);
};
R.nm_ticker = (root, p, ctx) => {
  const rows = [['NIKKEI', 38408.3, 1, -0.03], ['USD/JPY', 149.19, 2, 0.42], ['BTC', 66656, 0, -0.82]];
  const row = ([n, v, d, c]) => `<div class="row"><span>${n}</span><span class="chg ${c >= 0 ? 'g' : 'r'}">${c >= 0 ? '▲' : '▼'} ${Math.abs(c).toFixed(2)}%</span><b>${fmtN(v, d)}</b></div>`;
  return nseq(root, ctx, p.dur, `<div class="nm-tk">${rows.map(row).join('')}</div>`, Array.from({ length: Math.max(1, Math.floor(p.dur / 0.8) - 1) }, (_, i) => [(i + 0.5) * 0.8 / p.dur, ui => {
    const r = ui.querySelectorAll('.row')[(i + Math.floor(Math.random() * 3)) % 3], idx = [...ui.querySelectorAll('.row')].indexOf(r), base = rows[idx], dir = Math.random() < 0.5 ? -1 : 1, old = parseFloat(r.querySelector('b').textContent.replace(/,/g, '')), nv = old * (1 + dir * (0.001 + Math.random() * 0.006));
    cnt(r.querySelector('b'), old, nv, 300, x => fmtN(x, base[2])); r.classList.remove('up', 'dn'); void r.offsetWidth; r.classList.add(dir > 0 ? 'up' : 'dn'); setTimeout(() => r.classList.remove('up', 'dn'), 450);
    const ch = r.querySelector('.chg'); ch.className = 'chg ' + (dir > 0 ? 'g' : 'r'); ch.textContent = `${dir > 0 ? '▲' : '▼'} ${(Math.random() * 0.9 + 0.05).toFixed(2)}%`;
  }]));
};
R.nm_decimal = (root, p, ctx) => nseq(root, ctx, p.dur, `<div style="text-align:center"><div class="nm-lbl">CONVERSION RATE</div><div class="nm-big" style="font-size:3em"><span class="int">0</span><span class="dec" style="font-size:.6em">.00</span><span style="font-size:.45em;opacity:.7">%</span></div><div class="nm-line"></div></div>`, [
  [0.03, ui => { const I = ui.querySelector('.int'), D = ui.querySelector('.dec'), big = I.parentElement; cnt(I, 0, 87, 800); ui.querySelector('.nm-line').classList.add('on'); const t0 = performance.now(); const spin = () => { if (!ui.isConnected) return; const el = performance.now() - t0; if (el > 1900) { D.textContent = '.36'; big.classList.add('nm-accent'); setTimeout(() => big.classList.remove('nm-accent'), 300); return; } D.textContent = '.' + String(Math.floor(Math.random() * 100)).padStart(2, '0'); const slow = Math.max(0, (el - 800) / 1100); setTimeout(spin, 30 + slow * slow * 260); }; spin(); }],
]);

/* ===== CHART & KPI ===== */
R.nm_bars = (root, p, ctx) => {
  const data = [[42, '1月'], [68, '2月'], [55, '3月'], [90, '4月'], [76, '5月']], mx = Math.max(...data.map(d => d[0]));
  return nseq(root, ctx, p.dur, `<div class="nm-bars">${data.map(([v, l]) => `<div class="bar${v === mx ? ' top' : ''}"><b>0</b><i data-v="${v}"></i><small>${l}</small></div>`).join('')}</div>`, [
    [0.04, ui => ui.querySelectorAll('.bar').forEach((b, i) => setTimeout(() => { if (!ui.isConnected) return; const v = +b.querySelector('i').dataset.v; b.querySelector('i').style.height = (v / mx * 70) + '%'; cnt(b.querySelector('b'), 0, v, 600); }, i * 100))],
  ]);
};
R.nm_donut = (root, p, ctx) => {
  const segs = [['Mobile', 60, 'var(--accent)'], ['Desktop', 25, '#9b7dff'], ['Tablet', 15, 'color-mix(in srgb,var(--fg) 30%,transparent)']], C = 251.3; let acc = 0;
  const circles = segs.map(([n, v, col]) => { const s = `<circle cx="50" cy="50" r="40" stroke="${col}" stroke-dasharray="0 ${C}" transform="rotate(${acc / 100 * 360} 50 50)" data-len="${v / 100 * C}"/>`; acc += v; return s; }).join('');
  return nseq(root, ctx, p.dur, `<div class="nm-donut"><div class="c"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" stroke="var(--line)"/>${circles}</svg><b><span class="tot">0</span><small>TOTAL %</small></b></div><div class="lg">${segs.map(([n, v, col]) => `<span style="color:${col};opacity:1">● ${n}</span><b class="pv">0%</b>`).join('')}</div></div>`, [
    [0.04, ui => cnt(ui.querySelector('.tot'), 0, 100, 1500)],
    ...segs.map((s, i) => [0.05 + i * 0.13, ui => { const c = ui.querySelectorAll('svg circle')[i + 1]; c.style.strokeDasharray = `${c.dataset.len} ${C}`; cnt(ui.querySelectorAll('.pv')[i], 0, s[1], 500, x => Math.round(x) + '%'); }]),
  ]);
};
R.nm_line = (root, p, ctx) => {
  const vals = [20, 46, 34, 70, 58, 96], xs = vals.map((_, i) => 8 + i * 28.8), ys = vals.map(v => 56 - v * 0.5), d = xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${ys[i]}`).join(' ');
  return nseq(root, ctx, p.dur, `<div class="nm-lc"><svg viewBox="0 0 160 60" preserveAspectRatio="none"><defs><linearGradient id="nmlg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".35"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs><path class="lfill" d="${d} L${xs[xs.length - 1]} 60 L${xs[0]} 60 Z"/><path class="ln" d="${d}"/>${xs.map((x, i) => `<circle class="pt" cx="${x}" cy="${ys[i]}" r="3.2" fill="${i === xs.length - 1 ? '#3fd9ac' : 'var(--accent)'}" ${i === xs.length - 1 ? 'style="filter:drop-shadow(0 0 3px #3fd9ac)"' : ''}/>`).join('')}</svg>${vals.map((v, i) => `<span class="v${i === vals.length - 1 ? ' nm-green' : ''}" style="left:${xs[i] / 160 * 100}%;top:${ys[i] / 60 * 100 - 18}%">${v}</span>`).join('')}</div>`, [
    [0.04, ui => { const ln = ui.querySelector('.ln'), L = ln.getTotalLength(); ln.style.strokeDasharray = L; ln.style.strokeDashoffset = L; void ln.getBoundingClientRect(); ln.style.transition = 'stroke-dashoffset 1.4s linear'; ln.style.strokeDashoffset = 0; ui.querySelector('.lfill').style.opacity = 1; ui.querySelectorAll('.pt').forEach((c, i) => setTimeout(() => { c.classList.add('on'); ui.querySelectorAll('.v')[i].classList.add('on'); }, i / (vals.length - 1) * 1400)); }],
  ]);
};
R.nm_rank = (root, p, ctx) => {
  const ppl = [['Mika', 910, '#3fd9ac'], ['Aoi', 820, 'var(--accent)'], ['Ren', 760, '#9b7dff'], ['Sora', 640, '#8a8a8a']];
  const swap = (ui, a, b) => { const rows = ui.querySelectorAll('.row'), ra = rows[a], rb = rows[b]; const ta = ra.style.top; ra.style.top = rb.style.top; rb.style.top = ta; const na = ra.querySelector('.no'), nb = rb.querySelector('.no'); [na.textContent, nb.textContent] = [nb.textContent, na.textContent]; };
  return nseq(root, ctx, p.dur, `<div class="nm-rank">${ppl.map(([n, v, c], i) => `<div class="row${i === 0 ? ' lead' : ''}" style="top:${i * 2.3}em"><span class="no">${i + 1}</span><span class="av" style="background:${c}"></span><span>${n}</span><b data-v="${v}">0</b></div>`).join('')}</div>`, [
    [0.04, ui => ui.querySelectorAll('.row b').forEach(b => cnt(b, 0, +b.dataset.v, 700))],
    [0.38, ui => { const b = ui.querySelectorAll('.row')[1].querySelector('b'); cnt(b, 820, 960, 350); }],
    [0.5, ui => { swap(ui, 0, 1); const rows = ui.querySelectorAll('.row'); rows[0].classList.remove('lead'); rows[1].classList.add('lead'); }],
    [0.68, ui => cnt(ui.querySelectorAll('.row')[3].querySelector('b'), 640, 790, 350)], [0.8, ui => swap(ui, 2, 3)],
  ]);
};
R.nm_gauge = (root, p, ctx) => {
  const v = Math.max(0, Math.min(240, parseFloat(p.text) || 156)), L = 141.4;
  return nseq(root, ctx, p.dur, `<div class="nm-gauge"><svg viewBox="0 0 110 70"><defs><linearGradient id="nmgg" x1="0" x2="1"><stop offset="0" stop-color="var(--accent)"/><stop offset="1" stop-color="#3fd9ac"/></linearGradient></defs><path class="bg" d="M10 55 A45 45 0 0 1 100 55"/><path class="val" d="M10 55 A45 45 0 0 1 100 55" stroke-dasharray="${L}" stroke-dashoffset="${L}"/><g class="needle"><line x1="55" y1="55" x2="55" y2="18" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="55" cy="55" r="4" fill="#fff"/></g></svg><div class="num"><span class="n">0</span><small>km/h</small></div></div>`, [
    [0.04, ui => { ui.querySelector('.val').style.strokeDashoffset = L * (1 - v / 240); ui.querySelector('.needle').style.transform = `rotate(${-90 + 180 * v / 240}deg)`; cnt(ui.querySelector('.n'), 0, v, 1200); }],
  ]);
};
R.nm_kpi = (root, p, ctx) => nseq(root, ctx, p.dur, `<div class="nm-kpi">${ncard('LAST MONTH', `<div class="nm-big sm a">¥0.0M</div><div class="pb"><i></i></div>`)}<span class="nm-badge mid">+25%</span>${ncard('THIS MONTH', `<div class="nm-big sm b nm-accent">¥0.0M</div><div class="pb"><i></i></div>`)}</div>`, [
  [0.04, ui => { cnt(ui.querySelector('.a'), 0, 1.2, 1000, x => '¥' + x.toFixed(1) + 'M'); cnt(ui.querySelector('.b'), 0, 1.8, 1000, x => '¥' + x.toFixed(1) + 'M'); const pb = ui.querySelectorAll('.pb i'); pb[0].style.width = '66%'; pb[1].style.width = '100%'; }],
  [0.34, ui => ui.querySelector('.mid').classList.add('on')],
]);
R.nm_spark = (root, p, ctx) => nseq(root, ctx, p.dur, `<div class="nm-spark"><div><div class="nm-lbl">REVENUE</div><div class="nm-big nm-green n">+0.0%</div><div class="nm-lbl sub" style="opacity:0;transition:opacity .4s .8s;text-transform:none;letter-spacing:0"><span class="nm-green">▲</span> vs last month</div></div><svg viewBox="0 0 120 50"><path d="M2 40 L16 34 L30 38 L44 26 L58 30 L72 18 L86 24 L100 10 L118 6"/><circle cx="118" cy="6" r="3.5"/></svg></div>`, [
  [0.04, ui => { cnt(ui.querySelector('.n'), 0, 12.4, 1000, x => '+' + x.toFixed(1) + '%'); const ln = ui.querySelector('path'), L = ln.getTotalLength(); ln.style.strokeDasharray = L; ln.style.strokeDashoffset = L; void ln.getBoundingClientRect(); ln.style.transition = 'stroke-dashoffset 1s ease-out'; ln.style.strokeDashoffset = 0; ui.querySelector('.sub').style.opacity = 1; setTimeout(() => ui.querySelector('circle').style.opacity = 1, 900); }],
]);
R.nm_sum = (root, p, ctx) => {
  const blocks = [[12, '#9b7dff'], [8, 'var(--accent)'], [15, '#3fd9ac']]; let tot = 0;
  return nseq(root, ctx, p.dur, `<div class="nm-sum"><div class="blk">${blocks.map(([v, c]) => `<span style="background:${c}">+${v}</span>`).join('')}</div>${ncard('TOTAL', `<div class="nm-big t">0</div>`)}</div>`, [
    [0.02, () => { tot = 0; }],
    ...blocks.map(([v], i) => [0.1 + i * 0.12, ui => { ui.querySelectorAll('.blk span')[i].classList.add('on'); const t = ui.querySelector('.t'); cnt(t, tot, tot + v, 300); tot += v; if (i === blocks.length - 1) setTimeout(() => { if (!ui.isConnected) return; t.classList.add('nm-accent', 'nm-glow'); setTimeout(() => t.classList.remove('nm-accent', 'nm-glow'), 350); }, 320); }]),
  ]);
};

/* ===== SHOP & SCORE ===== */
R.nm_discount = (root, p, ctx) => nseq(root, ctx, p.dur, `<div class="nm-disc"><div class="nm-lbl" style="text-align:left">SPECIAL PRICE</div><div class="old">¥9,800</div><div class="new">¥6,980</div><span class="nm-badge ntag">-29%</span></div>`, [
  [0.08, ui => ui.querySelector('.old').classList.add('cut')], [0.22, ui => ui.querySelector('.old').classList.add('gone')], [0.3, ui => ui.querySelector('.new').classList.add('on')], [0.42, ui => ui.querySelector('.ntag').classList.add('on')],
]);
R.nm_cart = (root, p, ctx) => {
  let n = 0;
  const add = ui => { const bd = ui.querySelector('.bd'); n++; bd.textContent = n; retrig(bd, 'pop'); setTimeout(() => bd.classList.remove('pop'), 350); retrig(ui.querySelector('.cartic'), 'wig'); };
  const fly = ui => { const f = h('span', { class: 'fly' }); ui.querySelector('.nm-cart').appendChild(f); setTimeout(() => f.remove(), 600); };
  return nseq(root, ctx, p.dur, `<div class="nm-cart"><div class="ui-btn" style="border-radius:2em;background:var(--accent);color:#fff">加入購物車</div><div class="cartic">🛒<span class="bd">0</span></div></div>`, [
    [0.02, ui => { n = 0; cursor(ui, '8em', '14em'); }], [0.12, ui => cursor(ui, '11em', '8.6em')], [0.22, ui => { press(ui.querySelector('.ui-cur')); fly(ui); }], [0.34, ui => add(ui)],
    [0.5, ui => { press(ui.querySelector('.ui-cur')); fly(ui); }], [0.62, ui => add(ui)], [0.8, ui => cursor(ui, '6em', '14em')],
  ]);
};
R.nm_splitFlap = (root, p, ctx) => {
  const cell = d => `<div class="c" data-d="${d}"><div class="t"><span>${Math.floor(Math.random() * 10)}</span></div><div class="b"><span>${Math.floor(Math.random() * 10)}</span></div></div>`;
  return nseq(root, ctx, p.dur, `<div style="text-align:center;position:relative"><div class="nm-lbl">USD / JPY <span class="up nm-green" style="opacity:0;transition:opacity .3s">▲</span></div><div class="nm-sf">${Array.from('150.37').map(c => /\d/.test(c) ? cell(c) : `<div style="font-size:2em;font-weight:800;align-self:flex-end;color:var(--accent)">${c}</div>`).join('')}</div></div>`, [
    [0.1, ui => { const cs = [...ui.querySelectorAll('.c')]; cs.forEach((c, i) => { c.classList.add('flap'); const iv = setInterval(() => { if (!ui.isConnected) return clearInterval(iv); c.querySelectorAll('span').forEach(s => s.textContent = Math.floor(Math.random() * 10)); }, 80); setTimeout(() => { clearInterval(iv); if (!ui.isConnected) return; c.classList.remove('flap'); c.querySelectorAll('span').forEach(s => s.textContent = c.dataset.d); if (i === cs.length - 1) ui.querySelector('.up').style.opacity = 1; }, 300 + i * 120 + Math.random() * 150); }); }],
  ]);
};
R.nm_points = (root, p, ctx) => nseq(root, ctx, p.dur, `<div class="nm-pts"><span class="nm-badge purple" style="font-size:.8em">任務達成</span><span class="fly">+100</span>${ncard('POINTS', `<div class="nm-big sm n">1,300</div>`)}</div>`, [
  [0.06, ui => ui.querySelector('.nm-badge').classList.add('on')], [0.26, ui => ui.querySelector('.fly').classList.add('go')],
  [0.42, ui => { const n = ui.querySelector('.n'); cnt(n, 1300, 1400, 400); n.classList.add('nm-green', 'nm-glow'); setTimeout(() => n.classList.remove('nm-green', 'nm-glow'), 600); }],
]);
R.nm_combo = (root, p, ctx) => {
  let sc = 0;
  return nseq(root, ctx, p.dur, `<div class="nm-combo">${ncard('SCORE', `<div class="nm-big sc" style="font-size:3em">0</div>`)}<div style="text-align:center"><div class="mul">×0</div><div class="nm-lbl" style="color:#f5c842;opacity:.8">COMBO</div></div></div>`, [
    [0.02, () => { sc = 0; }],
    ...[0, 1, 2, 3, 4].map(i => [0.12 + i * 0.09, ui => { const s = ui.querySelector('.sc'), m = ui.querySelector('.mul'); cnt(s, sc, sc + 100 * (i + 1), 150); sc += 100 * (i + 1); retrig(s, 'hit'); m.textContent = '×' + (i + 1); retrig(m, 'pop'); if (i === 4) { ui.querySelector('.nm-combo').classList.add('max'); nburst(m.parentElement, 10); } }]),
  ]);
};
R.nm_stock = (root, p, ctx) => nseq(root, ctx, p.dur, `<div class="nm-stock nm-card" style="min-width:12em"><div style="display:flex;align-items:baseline;gap:.4em;justify-content:center"><span style="opacity:.7">剩餘</span><span class="n">10</span><span style="opacity:.7">点</span></div><div class="bar"><i style="width:100%"></i></div><span class="nm-badge ntag">所剩不多</span></div>`,
  [1, 2, 3, 4, 5, 6, 7].map(i => [0.08 + i * 0.07, ui => { const v = 10 - i; ui.querySelector('.n').textContent = v; ui.querySelector('.bar i').style.width = v * 10 + '%'; if (v === 3) ui.querySelector('.nm-stock').classList.add('low'); }]));
R.nm_rating = (root, p, ctx) => {
  const r = Math.max(0, Math.min(5, parseFloat(p.text) || 4.8));
  return nseq(root, ctx, p.dur, `<div class="nm-rate"><div><div class="nm-big n" style="font-size:3em">0.0<small style="font-size:.35em;opacity:.6"> / 5.0</small></div><div class="nm-lbl rv" style="opacity:0;transition:opacity .4s .9s;text-transform:none;letter-spacing:0">(1,284 reviews)</div></div><div class="stars">${'★★★★★'.split('').map(() => `<span class="st">★<i>★</i></span>`).join('')}</div></div>`, [
    [0.04, ui => { tw(ui, 1200, k => { ui.querySelector('.n').innerHTML = `${(r * k).toFixed(1)}<small style="font-size:.35em;opacity:.6"> / 5.0</small>`; }); ui.querySelectorAll('.st i').forEach((s, i) => setTimeout(() => { s.style.width = Math.max(0, Math.min(1, r - i)) * 100 + '%'; }, 200 + i * 200)); ui.querySelector('.rv').style.opacity = 1; }],
  ]);
};
R.nm_timer = (root, p, ctx) => {
  const L = 289, start = parseFloat(p.text) || 12.24;
  return nseq(root, ctx, p.dur, `<div class="nm-timer"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="var(--line)" stroke-width="4"/><circle class="arc" cx="50" cy="50" r="46" stroke-dasharray="${L}" stroke-dashoffset="0"/><g class="dg" style="transform-origin:50px 50px"><circle class="dot" cx="96" cy="50" r="4"/></g></svg><div class="n"><div><b>${start.toFixed(2)}</b><small>SECONDS</small></div></div></div>`, [
    [0.02, ui => { const T = p.dur * 0.94; const arc = ui.querySelector('.arc'), dg = ui.querySelector('.dg'); arc.style.transition = `stroke-dashoffset ${T}s linear`; arc.style.strokeDashoffset = L; dg.style.transition = `transform ${T}s linear`; dg.style.transform = 'rotate(360deg)'; const b = ui.querySelector('b'); tw(ui, T * 1000, k => { const v = start * (1 - k); b.textContent = v.toFixed(2); ui.querySelector('.nm-timer').classList.toggle('low', v < 3); }, x => x); }],
  ]);
};

/* ===== GAME ===== */
R.nm_levelUp = (root, p, ctx) => nseq(root, ctx, p.dur, `<div class="nm-lv"><div class="bdg"><small>LV</small><span class="lvn" style="font-size:1.6em">7</span></div><div class="xp"><small class="xpt">220 / 1,000 XP</small><div class="bar"><i></i></div></div><div class="lu">LEVEL UP!</div></div>`, [
  [0.05, ui => { ui.querySelector('.bar i').style.width = '100%'; const t = ui.querySelector('.xpt'); tw(t, 1000, k => t.textContent = `${fmtN(220 + 780 * k)} / 1,000 XP`, x => x); }],
  [0.32, ui => { const b = ui.querySelector('.bdg'); b.classList.add('up'); ui.querySelector('.lvn').textContent = '8'; nburst(b, 10); }], [0.38, ui => ui.querySelector('.lu').classList.add('on')],
  [0.55, ui => { const i = ui.querySelector('.bar i'); i.style.transition = 'width .3s'; i.style.width = '4%'; ui.querySelector('.xpt').textContent = '40 / 1,500 XP'; }],
]);
R.nm_damage = (root, p, ctx) => {
  const hit = (ui, txt, crit) => { const d = ui.querySelector('.nm-dmg'), t = d.querySelector('.tgt'); t.classList.add('hit'); setTimeout(() => t.classList.remove('hit'), 120); const n = h('div', { class: 'num' + (crit ? ' crit' : ''), html: txt + (crit ? '<small>CRITICAL!</small>' : ''), style: { '--dx': (Math.random() * 4 - 2).toFixed(1) + 'em' } }); d.appendChild(n); setTimeout(() => n.remove(), 950); if (crit) retrig(d, 'shake'); };
  return nseq(root, ctx, p.dur, `<div class="nm-dmg"><div class="tgt"></div></div>`, [
    [0.1, ui => hit(ui, '980')], [0.25, ui => hit(ui, '1,240')], [0.4, ui => hit(ui, '5,120', true)], [0.62, ui => hit(ui, '860')],
  ]);
};
R.nm_highScore = (root, p, ctx) => nseq(root, ctx, p.dur, `<div class="nm-hs"><div class="nm-lbl">HIGH SCORE</div><div class="old">13,250</div><div class="nm-big hsbig" style="font-size:3em">0</div><div><span class="ban">★ NEW RECORD</span></div></div>`, [
  [0.04, ui => { const b = ui.querySelector('.hsbig'); let rec = false; tw(b, 1700, k => { const v = Math.round(14120 * k); b.textContent = fmtN(v); if (v > 13250 && !rec) { rec = true; b.classList.add('rec'); const o = ui.querySelector('.old'); o.classList.add('cut'); setTimeout(() => o.classList.add('gone'), 250); setTimeout(() => ui.querySelector('.ban').classList.add('on'), 200); } }); }],
]);
R.nm_roulette = (root, p, ctx) => nseq(root, ctx, p.dur, `<div class="nm-rou"><div class="wrap"><div class="ptr"></div><div class="wheel" style="background:conic-gradient(from -22.5deg,${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `${i % 2 ? '#2a2a30' : 'var(--accent)'} ${i * 45}deg ${(i + 1) * 45}deg`).join(',')})">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<span style="transform:rotate(${i * 45}deg)"><i>${i + 1}</i></span>`).join('')}</div></div><div style="text-align:center"><div class="nm-lbl">RESULT</div><div class="res">?</div></div></div>`, [
  [0.04, ui => ui.querySelector('.wheel').style.transform = 'rotate(1890deg)'], [0.62, ui => { const r = ui.querySelector('.res'); r.textContent = '7'; r.classList.add('on'); }],
]);
R.nm_dice = (root, p, ctx) => {
  const PIP = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  const face = (ui, v) => ui.querySelectorAll('.die i').forEach((d, i) => d.style.opacity = PIP[v].includes(i) ? 1 : 0);
  return nseq(root, ctx, p.dur, `<div class="nm-dice"><div class="die">${Array(9).fill('<i></i>').join('')}</div><div style="text-align:center"><div class="nm-lbl">ROLL</div><div class="res">6</div></div></div>`, [
    [0.04, ui => { face(ui, 3); ui.querySelector('.die').classList.add('roll'); const iv = setInterval(() => { if (!ui.isConnected) return clearInterval(iv); face(ui, 1 + Math.floor(Math.random() * 6)); }, 80); setTimeout(() => { clearInterval(iv); if (ui.isConnected) face(ui, 6); }, 720); }],
    [0.3, ui => ui.querySelector('.res').classList.add('on')],
  ]);
};
R.nm_bounce = (root, p, ctx) => {
  const html = () => `<div class="nm-big nm-bn" style="font-size:3.2em">${Array.from(p.text).map((c, i) => `<span class="${i === 0 ? 'nm-accent' : ''}" style="--d:${i * 80}ms">${esc(c)}</span>`).join('')}</div>`;
  return nseq(root, ctx, p.dur, `<div class="nm-dots" style="position:absolute;inset:0;opacity:.6"></div><div class="wrap">${html()}</div>`, [[0.5, ui => ui.querySelector('.wrap').innerHTML = html()]]);
};
R.nm_neon = (root, p, ctx) => nseq(root, ctx, p.dur, `<div class="nm-neon">${Array.from(p.text).map((c, i, a) => `<span class="${i === a.length - 1 ? 'lag' : ''}">${esc(c)}</span>`).join('')}</div>`, [
  [0.02, ui => ui.querySelector('.nm-neon').classList.add('flk')], [0.02 + 1 / p.dur, ui => { const n = ui.querySelector('.nm-neon'); n.classList.remove('flk'); n.classList.add('on'); }],
]);
R.nm_slice = (root, p, ctx) => {
  const layer = (t, cls) => `<div class="ly ${cls}">${[0, 1, 2, 3, 4].map(i => `<i style="top:${i * 20}%;height:20%;transition-delay:${i * 50}ms"><b style="transform:translateY(-${i * 20}%)">${t}</b></i>`).join('')}</div>`;
  return nseq(root, ctx, p.dur, `<div style="text-align:center"><div class="nm-lbl">YEAR</div><div class="nm-slc">${layer('2025', 'a')}${layer('2026', 'b pre')}</div></div>`, [
    [0.45, ui => { ui.querySelector('.a').classList.add('out'); const b = ui.querySelector('.b'); b.classList.remove('pre'); void b.offsetWidth; b.querySelectorAll('i').forEach(i => { i.style.transition = ''; }); }],
  ]);
};
