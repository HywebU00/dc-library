/* 第七批渲染器：開場 O01–O48（stage8.css）。每個週期重建 DOM，動態交給 CSS keyframes；少數用 canvas。 */
const OP = (root, ctx, dur, build) => loop(ctx, dur * 1000, () => { root.innerHTML = ''; const op = h('div', { class: 'op' }); root.appendChild(op); build(op); });
const OT = (text, cls = '', style = '', attrs = '') => `<div class="op-t ${cls}" style="${style}" ${attrs}>${esc(text)}</div>`;
const OSUB = (t, d = '1.2s', style = '') => `<div class="op-sub" style="--d:${d};${style}">${esc(t)}</div>`;
const OUL = (d = '1.1s') => `<i class="op-ul" style="--d:${d}"></i>`;
const spanChars = (text, f) => chars(text).map((c, i, a) => `<span style="${f(i, a.length)}">${esc(c)}</span>`).join('');
const rnd = (a, b) => (a + Math.random() * (b - a)).toFixed(2);

/* ===== IMPACT 01–08 ===== */
R.op_scan = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-scan', 'op-dots'); op.innerHTML = `<div class="op-tag">SCAN COMPLETE <span class="pc">0</span>%</div>${['tl', 'tr', 'bl', 'br'].map(c => `<i class="op-corner ${c}"></i>`).join('')}<div class="bar"></div>${OT(p.text, 'lg')}`; const pc = op.querySelector('.pc'); setTimeout(() => tw(pc, 1200, k => pc.textContent = Math.round(100 * k), x => x), 300); });
R.op_shockwave = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-sw'); op.innerHTML = `<i class="op-ring"></i><i class="op-ring" style="animation-delay:.45s"></i>${OT(p.text, 'lg')}${OUL('.8s')}`; });
R.op_explosion = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-ex'); op.innerHTML = `<div class="op-t lg">${spanChars(p.text, i => `--tx:${rnd(-6, 6)}em;--ty:${rnd(-4, 4)}em;--r:${rnd(-180, 180)}deg;--d:${i * 60}ms`)}</div>${OUL('.9s')}${OSUB('NEW ARRIVAL', '1s')}`; });
R.op_glitch = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-gl'); op.innerHTML = `<div class="op-scanlines"></div>${OT(p.text, 'lg', '', `data-t="${esc(p.text)}"`)}${OUL('1s')}${OSUB('AWAKENING', '1s')}`; });
R.op_punchCut = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-pc'); op.innerHTML = `${OT(p.text, 'lg')}<div class="cut"></div>${OUL('1s')}${OSUB('BREAKTHROUGH', '1.1s')}`; });
R.op_tunnel = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-tun'); op.innerHTML = `${[0, 1, 2, 3, 4].map(i => `<i class="rect" style="--d:${i * 0.28}s"></i>`).join('')}<div class="op-frame">${OT(p.text, 'lg', 'opacity:0')}</div>${OT(p.text, 'lg')}${OSUB('SPEED UP', '1.1s', 'color:var(--accent)')}`; });
R.op_crack = (root, p, ctx) => OP(root, ctx, p.dur, op => {
  op.classList.add('op-cr');
  const pieces = [['0 0,52% 0,48% 45%,30% 100%,0 100%', '-30%', '-10%', '-6deg'], ['52% 0,100% 0,100% 40%,70% 60%,48% 45%', '30%', '-20%', '8deg'], ['48% 45%,70% 60%,100% 40%,100% 100%,30% 100%', '25%', '30%', '-5deg']];
  op.innerHTML = `${OT(p.text, 'lg')}<svg viewBox="0 0 100 50" preserveAspectRatio="none"><path d="M52 0 L48 22 L30 50 M48 22 L70 30 L100 20" vector-effect="non-scaling-stroke"/></svg>${pieces.map(([cp, x, y, r]) => `<i class="piece" style="clip-path:polygon(${cp});--tx:${x};--ty:${y};--r:${r}"></i>`).join('')}`;
});
R.op_flashReveal = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-fr'); op.innerHTML = `<i class="op-rays"></i><i class="op-flash" style="--d:.25s"></i>${OT(p.text, 'lg')}${OSUB('NEW ERA', '1.2s', 'color:var(--accent)')}`; });

/* ===== ELEGANT 09–16 ===== */
R.op_cinematic = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-cin'); op.innerHTML = `${OT(p.text, 'serif')}${OSUB('BEFORE DAWN', '1.8s', 'bottom:1.4em')}<i class="bar t"></i><i class="bar b"></i>`; });
R.op_lineDraw = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-ld'); op.innerHTML = `<svg viewBox="0 0 160 80"><path class="ln" d="M0 40 H28 V18 H132 V62 H28 V40"/>${[[28, 18], [132, 18], [132, 62], [28, 62]].map(([x, y], i) => `<circle class="dot" cx="${x}" cy="${y}" r="2" style="--d:${1.2 + i * 0.1}s"/>`).join('')}</svg>${OT(p.text, 'serif', 'font-size:1.5em;letter-spacing:.3em')}${OSUB('COLLECTION 2026', '1.6s')}`; });
R.op_maskSlide = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-ms'); const ws = words(p.text); op.innerHTML = `<div style="text-align:center">${ws.map((w, i) => `${i ? '<div class="rule"></div>' : ''}<div class="ln op-t serif"><span style="--d:${0.2 + i * 0.35}s">${esc(w)}</span></div>`).join('')}</div>${OSUB('— No.11', '1.4s', 'left:auto;right:1.4em;transform:none;letter-spacing:.1em')}`; });
R.op_elegantScale = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-es'); op.innerHTML = `<i class="circle"></i>${OT(p.text, 'serif lg', 'font-size:3.6em')}${OSUB('凜 — 品格', '1.6s', 'animation:op-fade .6s 1.6s forwards')}`; });
R.op_letterSpacing = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-ls'); op.innerHTML = `${OT(p.text, '', 'font-size:1.9em;font-weight:700')}${OUL('1.4s')}${OSUB('留白之美', '1.6s', 'letter-spacing:.3em')}`; });
R.op_splitTypo = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-sp'); const cs = chars(p.text), mid = Math.floor(cs.length / 2); op.innerHTML = `<div class="op-t lg"><span class="l">${esc(cs.slice(0, mid).join(''))}</span><span class="m">${esc(cs[mid] || '')}</span><span class="r">${esc(cs.slice(mid + 1).join(''))}</span></div><i class="sweep"></i>`; });
R.op_mono = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-mono'); const n = 9; op.innerHTML = `${Array.from({ length: n }, (_, i) => `<i class="st" style="left:${i / n * 100}%;width:${100 / n + 0.3}%;background:${i % 2 ? '#17171a' : '#f4f0e6'};--d:${i * 0.07}s"></i>`).join('')}<i class="wash"></i>${OT(p.text, 'lg')}${OUL('1.4s')}`; });
R.op_gridBuild = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-grid'); op.innerHTML = `<i class="g"></i><div class="op-t lg">${spanChars(p.text, i => `--d:${0.3 + i * 0.18}s`)}</div>${OUL('1.2s')}`; });

/* ===== POP 17–24 ===== */
R.op_popBounce = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-pb'); op.innerHTML = `${OT(p.text, 'lg')}${[[18, 22, .8], [78, 18, .9], [22, 76, 1], [82, 72, 1.1]].map(([x, y, d]) => `<i class="sp" style="left:${x}%;top:${y}%;--d:${d}s"></i>`).join('')}`; });
R.op_rubber = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-rb'); op.innerHTML = `<i class="tilde l"></i><i class="tilde r"></i>${OT(p.text, '', 'font-size:2.6em')}`; });
R.op_rhythmStack = (root, p, ctx) => OP(root, ctx, p.dur, op => { const ws = words(p.text), cols = [['var(--accent)', '#fff'], ['#f4f0e6', '#17171a'], ['#f5c842', '#17171a']]; op.innerHTML = `<div class="op-rs" style="position:absolute;inset:0">${ws.map((w, i) => `<div class="row" style="background:${cols[i % 3][0]};color:${cols[i % 3][1]};--d:${0.1 + (ws.length - 1 - i) * 0.3}s">${esc(w)}</div>`).join('')}</div>`; });
R.op_bubble = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-bb'); op.innerHTML = `<div class="op-t lg">${chars(p.text).map((c, i) => `<span class="ch" style="--d:${i * 0.22}s"><i></i><b style="color:${i % 2 ? '#f5c842' : 'var(--fg)'}">${esc(c)}</b></span>`).join('')}</div>`; });
R.op_stamp = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-st', 'op-dots'); const ws = words(p.text), pos = [['22%', '30%', '-12deg'], ['68%', '34%', '8deg'], ['45%', '66%', '-4deg']]; op.innerHTML = ws.slice(0, 3).map((w, i) => `<div class="ostamp" style="left:${pos[i][0]};top:${pos[i][1]};translate:-50% -50%;--r:${pos[i][2]};--d:${0.2 + i * 0.35}s">${esc(w)}</div>`).join(''); });
R.op_shapeDance = (root, p, ctx) => OP(root, ctx, p.dur, op => {
  op.classList.add('op-sd'); const shapes = ['border-radius:50%;background:var(--accent)', 'background:#f4f0e6', 'clip-path:polygon(50% 0,100% 100%,0 100%);background:#f5c842', 'border-radius:1em 1em 0 0;background:var(--accent)'];
  op.innerHTML = `<div class="op-t">${chars(p.text).map((c, i) => `<span class="it" style="--d:${i * 0.15}s"><i style="${shapes[i % 4]}"></i><b>${esc(c)}</b></span>`).join('')}</div>`;
});
R.op_spring = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-sg'); op.innerHTML = `<div class="op-t" style="font-size:2.1em">${chars(p.text).map((c, i) => `<span class="it" style="--d:${i * 0.12}s"><svg viewBox="0 0 10 60" preserveAspectRatio="none"><path d="M5 0 L8 6 L2 12 L8 18 L2 24 L8 30 L2 36 L8 42 L2 48 L8 54 L5 60" fill="none" stroke="var(--fg2)" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg><b style="color:${i % 3 === 1 ? 'var(--accent)' : i % 3 === 2 ? '#f5c842' : 'var(--fg)'}">${esc(c)}</b></span>`).join('')}</div>`; });
R.op_confetti = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-cf'); const cols = ['var(--accent)', '#f5c842', '#3fd9ac', '#9b7dff', '#fff']; op.innerHTML = `${Array.from({ length: 36 }, (_, i) => { const a = Math.random() * Math.PI * 2, r = 4 + Math.random() * 5; return `<i class="pc" style="background:${cols[i % 5]};--tx:${(Math.cos(a) * r).toFixed(2)}em;--ty:${(Math.sin(a) * r * 0.7).toFixed(2)}em;--d:${(Math.random() * 0.15).toFixed(2)}s"></i>`; }).join('')}${OT(p.text, '', 'color:var(--accent);font-size:2.6em')}`; });

/* ===== 3D & SPACE 25–32 ===== */
R.op_flip3d = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-fl'); op.innerHTML = `<div class="op-t" style="font-size:2em">${chars(p.text).map((c, i) => `<span class="flcard" style="--d:${0.1 + i * 0.15}s">${esc(c)}</span>`).join('')}</div>`; });
R.op_cameraThrough = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-ct'); op.innerHTML = `<i class="fr"></i>${OT(p.text, 'lg')}${OUL('1.4s')}`; });
R.op_perspective = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-pz'); op.innerHTML = `<i class="floor"></i>${OT(p.text, 'lg')}${OUL('1.3s')}`; });
R.op_cube = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-cb'); op.innerHTML = `<div class="ocube"><div class="face f1"></div><div class="face f2">${esc(p.text)}</div></div>${OSUB('TRANSITION', '1.5s', 'color:var(--accent)')}`; });
R.op_parallax = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-px'); op.innerHTML = `<svg viewBox="0 0 160 80" preserveAspectRatio="none"><circle class="sun" cx="112" cy="36" r="9" fill="var(--accent)" opacity=".9"/><polygon class="ly" style="--x:60px;--d:.1s" points="0,80 0,58 30,40 60,56 95,34 130,52 160,42 160,80" fill="color-mix(in srgb,var(--accent) 35%,#17171a)"/><polygon class="ly" style="--x:40px;--d:.25s" points="0,80 0,66 25,56 55,66 80,50 110,64 140,56 160,62 160,80" fill="color-mix(in srgb,var(--accent) 20%,#17171a)"/><polygon class="ly" style="--x:20px;--d:.4s" points="0,80 0,72 40,66 70,74 100,68 130,74 160,70 160,80" fill="#0f0f12"/></svg>${OT(p.text, 'lg', 'color:var(--accent);translate:0 -.4em')}${OSUB('JOURNEY', '1.3s')}`; });
R.op_tunnelTypo = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-tt'); op.innerHTML = `${[0, 1, 2, 3, 4].map(i => `<div class="op-t lg copy" style="--d:${i * 0.18}s">${esc(p.text)}</div>`).join('')}${OT(p.text, 'lg main')}`; });
R.op_floating = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-fo'); op.innerHTML = `<i class="ob sph" style="left:12%;top:18%;width:2.4em;height:2.4em;--d:.1s;--p:2.6s"></i><i class="ob sph" style="left:84%;top:62%;width:1.2em;height:1.2em;--d:.4s;--p:3.2s"></i><i class="ob ocube" style="left:14%;top:62%;width:2em;height:2em;--d:.3s;--p:3.6s"></i><i class="ob oring" style="left:76%;top:16%;width:2.4em;height:2.4em;--d:.5s;--p:2.9s"></i><i class="ob sph" style="left:62%;top:78%;width:.8em;height:.8em;--d:.6s;--p:2.2s;background:#f5c842"></i>${OT(p.text, '', 'font-size:2.6em')}`; });
R.op_spiral = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-spi'); op.innerHTML = `<div class="op-t" style="font-size:2.6em">${spanChars(p.text, (i, n) => `--a:${(i / n * 720 + 90).toFixed(0)}deg;--d:${i * 0.1}s`)}</div>`; });

/* ===== TECH 33–40 ===== */
R.op_impactZoom = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-im'); op.innerHTML = `<i class="op-flash" style="--d:.42s"></i>${OT(p.text, 'lg')}${OSUB('IMPACT', '.9s')}`; });
R.op_hud = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-hud'); op.innerHTML = `${['tl', 'tr', 'bl', 'br'].map((c, i) => `<i class="op-corner ${c}" style="animation-delay:${i * 0.08}s"></i>`).join('')}<i class="arc" style="width:7em;height:7em;--d:.3s;--p:7s"></i><i class="arc" style="width:5.6em;height:5.6em;--d:.45s;--p:4s;animation-direction:reverse,normal;border-color:transparent var(--fg2) transparent var(--fg2)"></i>${['0x4F2A', '0xB19E', '0x87D3', '0xFF00'].map((t, i) => `<span class="rd" style="right:1.4em;top:${1.4 + i * 0.9}em;--d:${0.6 + i * 0.12}s">${t}</span>`).join('')}${['SYS 94', 'NET 61', 'PWR 78'].map((t, i) => `<span class="rd" style="left:1.4em;top:${1.6 + i * 1.1}em;--d:${0.5 + i * 0.12}s">${t}</span><i class="bar" style="left:1.4em;top:${2.2 + i * 1.1}em;width:${2 + i * 0.6}em;--d:${0.7 + i * 0.12}s"></i>`).join('')}${OT(p.text, '', 'color:var(--accent);font-size:2.4em')}${OSUB('SYSTEM ONLINE', '1.4s')}`; });
R.op_dataStream = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-ds'); const n = 7; op.innerHTML = `<i class="lines"></i><div class="op-tag">TX COMPLETE</div>${Array.from({ length: n }, (_, i) => `<div class="sl" style="--t:${i / n * 100}%;--b:${(1 - (i + 1) / n) * 100}%;--x:${i % 2 ? '' : '-'}${6 + i * 2}em;--d:${i * 0.07}s">${OT(p.text, 'lg', 'letter-spacing:.12em')}</div>`).join('')}`; });
R.op_pixelBuild = (root, p, ctx) => {
  let off; const stepsN = 7;
  return canvas(root, ctx, (c, w, hh, t) => {
    if (w < 8 || hh < 8) return;
    const u = (((t % p.dur) + p.dur) % p.dur) / p.dur, k = Math.min(1, u / 0.45), lvl = Math.min(stepsN, Math.floor(k * stepsN + 0.0001)), f = [0.04, 0.06, 0.09, 0.14, 0.22, 0.4, 0.7, 1][lvl];
    if (!off) { off = document.createElement('canvas'); }
    off.width = Math.max(2, Math.round(w * f)); off.height = Math.max(2, Math.round(hh * f));
    const o = off.getContext('2d'); o.clearRect(0, 0, off.width, off.height); o.fillStyle = '#f4f0e6'; o.font = `900 ${hh * 0.5 * f}px ${getComputedStyle(root).fontFamily}`; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillText(p.text, off.width / 2, off.height / 2);
    c.imageSmoothingEnabled = false; c.drawImage(off, 0, 0, off.width, off.height, 0, 0, w, hh); c.imageSmoothingEnabled = true;
    c.fillStyle = 'rgba(244,240,230,.5)'; c.font = `${hh * 0.045}px monospace`; c.textAlign = 'right'; c.textBaseline = 'top'; c.fillText(`RES ${Math.round(f * 482)}px`, w - hh * 0.06, hh * 0.06);
    if (u > 0.5) { c.fillStyle = p.c1; c.fillRect(w / 2 - hh * 0.06, hh * 0.78, hh * 0.12, hh * 0.012); }
  });
};
R.op_neonGrid = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-ng'); op.innerHTML = `<i class="hz"></i><i class="floor"></i>${OT(p.text, 'lg')}${OSUB('NIGHT DRIVE', '1.2s', 'color:var(--accent)')}`; });
R.op_hologram = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-ho'); op.innerHTML = `<i class="base"></i><i class="base b2"></i><i class="cone"></i>${OT(p.text, 'lg')}<i class="sc"></i>${OSUB('HOLOGRAM', '1.6s', 'color:#5ee6ff;opacity:0')}`; });
R.op_signal = (root, p, ctx) => {
  const r = h('div', { class: 'op op-sig' }); root.appendChild(r);
  r.innerHTML = `<div class="onair"><i></i>ON AIR</div>${OT(p.text, 'lg', '', `data-t="${esc(p.text)}"`)}`;
  const cv = h('canvas', { class: 'cv', style: { position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' } }); r.insertBefore(cv, r.firstChild);
  const stop = raf(ctx, t => {
    const u = (((t % p.dur) + p.dur) % p.dur) / p.dur, W = root.clientWidth, H = root.clientHeight; if (cv.width !== W) { cv.width = W; cv.height = H; }
    const c = cv.getContext('2d'); c.clearRect(0, 0, W, H); const amt = u < 0.25 ? 1 : u < 0.5 ? 1 - (u - 0.25) / 0.25 : 0; if (amt <= 0) return;
    for (let i = 0; i < 160 * amt; i++) { const y = Math.random() * H, hh = 1 + Math.random() * 3, w = Math.random() * W * 0.4; c.fillStyle = `rgba(244,240,230,${Math.random() * 0.35 * amt})`; c.fillRect(Math.random() * W, y, w, hh); }
    if (Math.random() < 0.3 * amt) { const y = Math.random() * H; c.fillStyle = 'rgba(255,45,85,.35)'; c.fillRect(0, y, W, 2 + Math.random() * 6); }
  });
  const txt = r.querySelector('.op-t'); const rebuild = loop(ctx, p.dur * 1000, () => { const n = txt.cloneNode(true); txt.replaceWith(n); });
  return () => { stop(); rebuild(); };
};
R.op_matrix = (root, p, ctx) => {
  const KATA = '0123456789ABCDEFXYZ<>/=+*#%&'; let cols = [];
  const t2 = h('div', { class: 'op' }); t2.innerHTML = OT(p.text, 'lg', 'opacity:0;transition:opacity .9s;color:#f4f0e6;text-shadow:0 0 .4em rgba(255,255,255,.4)'); const label = t2.firstChild;
  const stop = canvas(root, ctx, (c, w, hh, t) => {
    const u = (((t % p.dur) + p.dur) % p.dur) / p.dur, fs = hh / 18; if (!cols.length) cols = Array.from({ length: Math.ceil(w / fs) }, () => ({ y: Math.random() * -hh, v: hh * (0.35 + Math.random() * 0.5) }));
    c.font = `${fs}px monospace`; c.textAlign = 'center';
    cols.forEach((col, i) => { col.y += col.v * 0.016; if (col.y > hh + fs * 6) { col.y = -fs * (4 + Math.random() * 10); } for (let k = 0; k < 10; k++) { const y = col.y - k * fs; if (y < -fs || y > hh) continue; c.fillStyle = k === 0 ? 'rgba(244,240,230,.9)' : `rgba(${p.c1 === '#3457e0' ? '120,150,255' : '63,217,172'},${0.6 - k * 0.055})`; c.fillText(KATA[(i * 7 + k + Math.floor(t * 8)) % KATA.length], i * fs + fs / 2, y); } });
    label.style.opacity = u > 0.3 && u < 0.95 ? 1 : 0;
  });
  root.appendChild(t2);
  return stop;
};

/* ===== ART 41–48 ===== */
R.op_liquid = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-lq'); op.innerHTML = `<svg width="0" height="0" style="position:absolute"><filter id="opgoo"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -10" result="g"/><feComposite in="SourceGraphic" in2="g" operator="atop"/></filter></svg><div class="goo">${[[-7, -2.5], [7, -2], [-5, 2.6], [5.5, 2.8], [0, -3.4], [0, 3.6]].map(([x, y], i) => `<i class="bl" style="--x:${x}em;--y:${y}em;--d:${i * 0.06}s"></i>`).join('')}<i class="wash"></i></div>${OT(p.text, 'lg')}`; });
R.op_paperCut = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-pp'); const sheets = [['#f5c842', '10% 0,100% 8%,92% 100%,0 90%', '-8em', '-3em', '-20deg', '-6deg'], ['var(--accent)', '0 6%,96% 0,100% 94%,4% 100%', '8em', '-2em', '18deg', '4deg'], ['#17171a', '4% 0,100% 4%,97% 100%,0 96%', '-4em', '4em', '-10deg', '-2deg'], ['#f4f0e6', '2% 3%,98% 0,100% 97%,0 100%', '3em', '5em', '8deg', '1.5deg']]; op.innerHTML = `${sheets.map(([bg, cp, x, y, r, rf], i) => `<i class="sheet" style="background:${bg};clip-path:polygon(${cp});--x:${x};--y:${y};--r:${r};--rf:${rf};--d:${0.15 + i * 0.22}s"></i>`).join('')}${OT(p.text, 'lg')}`; });
R.op_ink = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-ink'); const blobs = [[50, 50, 9, 0], [30, 42, 5, .1], [70, 58, 6, .15], [22, 62, 3.5, .25], [78, 36, 4, .3], [40, 24, 2.5, .35], [62, 78, 2.2, .4], [15, 30, 1.2, .45], [86, 70, 1.4, .5]]; op.innerHTML = `${blobs.map(([x, y, s, d]) => `<i class="blob" style="--x:${x}%;--y:${y}%;--s:${s}em;--d:${d}s;--r:${rnd(-40, 40)}deg"></i>`).join('')}${OT(p.text, 'lg')}`; });
R.op_shapeMorph = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-mo'); op.innerHTML = `<div class="sh">${OT(p.text)}</div>${OSUB('TITLE', '1.8s')}`; });
R.op_ribbon = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-rib'); op.innerHTML = `<i class="rb"></i>${OT(p.text, 'serif lg')}${OUL('1.3s')}`; });
R.op_particle = (root, p, ctx) => {
  let pts = [], parts = [], cyc = -1;
  const sample = (w, hh) => { const off = document.createElement('canvas'); off.width = w; off.height = hh; const c = off.getContext('2d'); c.fillStyle = '#fff'; c.font = `900 ${Math.floor(hh * 0.5)}px ${getComputedStyle(root).fontFamily}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(p.text, w / 2, hh / 2); const d = c.getImageData(0, 0, w, hh).data; pts = []; const st = Math.max(3, Math.round(hh / 70)); for (let y = 0; y < hh; y += st) for (let x = 0; x < w; x += st) if (d[(y * w + x) * 4 + 3] > 128) pts.push([x, y]); while (pts.length > 600) pts.splice(Math.floor(Math.random() * pts.length), 1); parts = pts.map(([tx, ty]) => ({ tx, ty, a: Math.random() * Math.PI * 2, r: Math.max(w, hh) * (0.5 + Math.random() * 0.4), sp: 2 + Math.random() * 3, col: Math.random() < 0.7 ? p.c1 : '#f4f0e6' })); };
  return canvas(root, ctx, (c, w, hh, t) => {
    const u = (((t % p.dur) + p.dur) % p.dur) / p.dur, ci = Math.floor(Math.max(0, t) / p.dur); if (ci !== cyc) { cyc = ci; parts.forEach(q => q.a = Math.random() * Math.PI * 2); }
    const k = u < 0.55 ? E.inOut(u / 0.55) : 1, fade = u > 0.85 ? 1 - (u - 0.85) / 0.15 : 1;
    parts.forEach(q => { const r = q.r * (1 - k), a = q.a + k * q.sp; const x = q.tx + Math.cos(a) * r, y = q.ty + Math.sin(a) * r; c.globalAlpha = (0.4 + 0.6 * k) * fade; c.fillStyle = q.col; c.fillRect(x - 1.5, y - 1.5, 3, 3); });
    c.globalAlpha = 1;
  }, sample);
};
R.op_slice = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-sl'); const pcs = [['0 0,100% 0,100% 28%,0 62%', '-2em', '-.6em'], ['0 62%,100% 28%,100% 66%,0 100%', '2em', '.2em'], ['0 100%,100% 66%,100% 100%', '-1em', '.8em']]; op.innerHTML = `${pcs.map(([cp, x, y], i) => `<div class="pc" style="--cp:polygon(${cp});--x:${x};--y:${y};--d:${0.2 + i * 0.12}s">${OT(p.text, 'lg')}</div>`).join('')}<i class="beam"></i>${OUL('1.2s')}`; });
R.op_collage = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('op-col', 'op-dots'); const cols = ['#f4f0e6', '#f5c842', 'var(--accent)', '#f4f0e6', '#9b7dff']; const cs = chars(p.text), n = cs.length; op.innerHTML = `${cs.map((c, i) => { const x = 50 + (i - (n - 1) / 2) * (n > 5 ? 12 : 15); return `<span class="pc" style="left:${x}%;top:${48 + (i % 2 ? 6 : -6)}%;translate:-50% -50%;background:${cols[i % 5]};--x:${rnd(-8, 8)}em;--y:${rnd(-5, 5)}em;--r:${rnd(-9, 9)}deg;--d:${0.1 + i * 0.12}s">${esc(c)}</span>`; }).join('')}<i class="otape"></i><i class="ostar"></i><span class="arrow">→</span>${OSUB('COLLAGE / 2026', '1.4s', 'left:auto;right:1.4em;transform:none;bottom:.9em')}`; });
