/* 背景類渲染器 B01–B40 */
const dot = (c, x, y, r, col) => { if (r <= 0.2) return; c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); };

R.halftoneExpand = (root, p, ctx) => {
  const col = stageColors(p);
  return canvas(root, ctx, (c, w, h2, t) => { const g = w / 24, u = (t % p.dur) / p.dur, R0 = u * w * .7, cx = w / 2, cy = h2 / 2; for (let y = g / 2; y < h2; y += g) for (let x = g / 2; x < w; x += g) { const d = Math.hypot(x - cx, y - cy), k = Math.exp(-Math.pow((d - R0) / (w * .08), 2)); dot(c, x, y, g * (0.12 + k * 0.42), k > .3 ? col.accent : col.fg2); } });
};
R.halftoneWave = (root, p, ctx) => {
  const col = stageColors(p);
  return canvas(root, ctx, (c, w, h2, t) => { const g = w / 26; for (let L = 0; L < 2; L++) for (let y = g / 2; y < h2; y += g) for (let x = g / 2 + L * g / 2; x < w; x += g) { const s = Math.sin(x / w * 6.283 * 1.5 - t / p.dur * 6.283 + L * Math.PI + y / h2 * 2); dot(c, x, y, g * (0.22 + s * 0.2), L ? col.alt : col.accent); } });
};
R.comicDots = (root, p, ctx) => {
  const col = stageColors(p);
  return canvas(root, ctx, (c, w, h2, t) => { const g = w / 28, off = (t / p.dur) * g; for (let L = 0; L < 2; L++) { c.globalAlpha = L ? .55 : 1; for (let y = g / 2; y < h2 + g; y += g) for (let x = ((g / 2 + off) % g) - g + L * g * .2; x < w + g; x += g) { const r = g * .5 * clamp(1.15 - (x / w) * 1.3, 0, 1); dot(c, x, y + L * g * .12, r, L ? col.accent : col.alt); } } c.globalAlpha = 1; });
};
R.halftoneSweep = (root, p, ctx) => {
  const col = stageColors(p);
  return canvas(root, ctx, (c, w, h2, t) => { const g = w / 34, u = (t % p.dur) / p.dur; for (let y = g / 2; y < h2; y += g) for (let x = g / 2; x < w; x += g) { const v = ((x + y * 0.6) / (w + h2 * 0.6) - u + 2) % 1; const k = Math.max(0, 1 - Math.abs(v - .5) * 4); dot(c, x, y, g * (0.08 + k * 0.42), k > .6 ? col.alt : k > .2 ? col.accent : col.fg2); } });
};
R.spiralDotsBg = (root, p, ctx) => {
  const col = stageColors(p);
  return canvas(root, ctx, (c, w, h2, t) => { const base = (t / p.dur) * 6.283, br = 1 + Math.sin(t * 0.8) * 0.06, N = 320; for (let i = 0; i < N; i++) { const a = i * 2.39996 + base, r = w * .55 * Math.sqrt(i / N) * br; dot(c, w / 2 + Math.cos(a) * r, h2 / 2 + Math.sin(a) * r, 1 + i / N * w * .012, i % 3 ? col.fg : col.accent); } });
};
R.halftoneRings = (root, p, ctx) => {
  const col = stageColors(p);
  return canvas(root, ctx, (c, w, h2, t) => { const step = w / 22; for (let k = 1; k < 10; k++) { const r = k * step, n = Math.round(k * 7), dir = k % 2 ? 1 : -1, a0 = dir * (t / (p.dur / 2)) * 6.283 / k; for (let i = 0; i < n; i++) { const a = a0 + i * 6.283 / n; dot(c, w / 2 + Math.cos(a) * r, h2 / 2 + Math.sin(a) * r, step * (0.1 + k * 0.03), k % 2 ? col.alt : col.accent); } } });
};
R.halftoneChecker = (root, p, ctx) => {
  const col = stageColors(p);
  return canvas(root, ctx, (c, w, h2, t) => { const g = w / 22, u = (t / p.dur); let r = 0; for (let y = g / 2; y < h2; y += g, r++) { let q = 0; for (let x = g / 2; x < w; x += g, q++) { const odd = (r + q) % 2, wave = (Math.sin((x + y) / w * 6.283 * 1.2 - u * 6.283) + 1) / 2; const big = odd ? wave : 1 - wave; dot(c, x, y, g * (0.12 + big * 0.36), odd ? col.accent : col.fg); } } });
};
R.halftoneSun = (root, p, ctx) => {
  const col = stageColors(p);
  return canvas(root, ctx, (c, w, h2, t) => { const cx = w / 2, cy = h2 * .95, a0 = (t / p.dur) * 6.283; for (let k = 0; k < 36; k++) { const a = a0 + k * 6.283 / 36; for (let i = 1; i < 14; i++) { const r = w * .07 + i * w * .045; dot(c, cx + Math.cos(a) * r, cy + Math.sin(a) * r, Math.max(0.5, w * .012 * (1 - i / 15)), col.fg); } } c.fillStyle = col.accent; c.beginPath(); c.arc(cx, cy, w * .09, 0, 6.283); c.fill(); });
};

R.perspectiveGrid = (root, p) => { const s = h('div', { class: 'pg-scene' }); ['floor', 'ceil'].forEach(k => s.appendChild(h('div', { class: 'pg-plane ' + k + ' k-pg', style: { animationDuration: p.dur + 's' } }))); root.appendChild(s); };
R.gridZoom = (root, p) => { root.appendChild(h('div', { class: 'fill grid-bg k-gridzoom', style: { animationDuration: p.dur + 's' } })); };
R.gridWave = (root, p, ctx) => {
  const col = stageColors(p);
  return canvas(root, ctx, (c, w, h2, t) => { const n = 20, m = 10, u = t / p.dur * 6.283; c.strokeStyle = col.accent; c.lineWidth = 1.2; const P = (i, j) => [i / n * w + Math.sin(j / m * 4 + u) * w * .02 + Math.sin(i / n * 5 - u * 1.3) * w * .015, j / m * h2 + Math.sin(i / n * 6 + u * 1.1) * h2 * .05]; for (let i = 0; i <= n; i++) { c.beginPath(); for (let j = 0; j <= m; j++) { const [x, y] = P(i, j); j ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } for (let j = 0; j <= m; j++) { c.beginPath(); for (let i = 0; i <= n; i++) { const [x, y] = P(i, j); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } });
};
R.rotatingGrid = (root, p) => { root.appendChild(h('div', { class: 'fill grid-bg big-grid k-spin', style: { inset: '-40%', animationDuration: p.dur + 's', opacity: .8 } })); root.appendChild(h('div', { class: 'fill grid-bg big-grid k-spin-rev', style: { inset: '-40%', animationDuration: p.dur + 's', opacity: .8 } })); };
R.isometricGrid = (root, p, ctx) => {
  root.appendChild(h('div', { class: 'fill iso-bg' }));
  return loop(ctx, p.dur * 1000, () => { root.querySelectorAll('.iso-cube').forEach(e => e.remove()); for (let i = 0; i < 4; i++) { const cube = h('div', { class: 'iso-cube k-isorise', style: { left: (15 + i * 22 + rand(-5, 5)) + '%', top: (30 + rand(0, 40)) + '%', animationDuration: p.dur + 's', animationDelay: (i * 0.25) + 's' } }, [h('i', { class: 'top' }), h('i', { class: 'lft' }), h('i', { class: 'rgt' })]); root.appendChild(cube); } });
};
R.hexGrid = (root, p, ctx) => {
  const col = stageColors(p); const cells = [];
  return canvas(root, ctx, (c, w, h2, t) => { const r = w / 22, dx = r * 1.732, dy = r * 1.5; let idx = 0; for (let y = 0; y < h2 + r; y += dy) { const o = (Math.round(y / dy) % 2) * dx / 2; for (let x = -o; x < w + r; x += dx, idx++) { if (!cells[idx]) cells[idx] = { ph: rand(0, 6.28), fl: rand(0, 60) }; const q = cells[idx]; const a = (Math.sin(t / p.dur * 6.283 + q.ph) + 1) / 2 * 0.7; const flash = ((t + q.fl) % 9) < 0.5; c.beginPath(); for (let k = 0; k < 6; k++) { const an = Math.PI / 6 + k * Math.PI / 3; const px = x + Math.cos(an) * r * .92, py = y + Math.sin(an) * r * .92; k ? c.lineTo(px, py) : c.moveTo(px, py); } c.closePath(); c.fillStyle = flash ? col.alt : col.accent; c.globalAlpha = flash ? .9 : a; c.fill(); c.globalAlpha = .5; c.strokeStyle = col.accent; c.lineWidth = 1; c.stroke(); c.globalAlpha = 1; } } });
};
R.truchet = (root, p, ctx) => {
  const col = stageColors(p); const tiles = []; let lastFlip = 0;
  return canvas(root, ctx, (c, w, h2, t) => { const n = 12, g = w / n, rows = Math.ceil(h2 / g); if (!tiles.length) for (let i = 0; i < n * rows; i++) tiles.push({ r: Math.random() < .5 ? 0 : 1, a: 0, target: 0 }); if (t - lastFlip > p.dur / 3) { lastFlip = t; for (let k = 0; k < 6; k++) { const q = tiles[Math.floor(Math.random() * tiles.length)]; q.target += 1; } } c.strokeStyle = col.accent; c.lineWidth = g * .18; c.lineCap = 'round'; tiles.forEach((q, i) => { q.a += (q.target - q.a) * 0.12; const x = (i % n) * g, y = Math.floor(i / n) * g; c.save(); c.translate(x + g / 2, y + g / 2); c.rotate((q.r + q.a) * Math.PI / 2); c.beginPath(); c.arc(-g / 2, -g / 2, g / 2, 0, Math.PI / 2); c.stroke(); c.beginPath(); c.arc(g / 2, g / 2, g / 2, Math.PI, Math.PI * 1.5); c.stroke(); c.restore(); }); });
};
R.weave = (root, p, ctx) => {
  const col = stageColors(p);
  return canvas(root, ctx, (c, w, h2, t) => { const g = w / 12, bw = g * .45, ox = (t / p.dur * g) % g, oy = (t / p.dur * g * .7) % g; const cols = [], rows = []; for (let x = -g + ox; x < w + g; x += g) cols.push(x); for (let y = -g + oy; y < h2 + g; y += g) rows.push(y); c.fillStyle = col.alt; rows.forEach(y => c.fillRect(0, y, w, bw)); c.fillStyle = col.accent; cols.forEach(x => c.fillRect(x, 0, bw, h2)); c.fillStyle = col.alt; rows.forEach((y, j) => cols.forEach((x, i) => { if ((i + j) % 2) c.fillRect(x - 1, y, bw + 2, bw); })); });
};

R.speedLines = (root, p) => { for (let i = 0; i < p.n; i++) root.appendChild(h('div', { class: 'k-speed', style: { position: 'absolute', top: (5 + Math.random() * 90) + '%', left: '100%', width: (1 + Math.random() * 5) + 'em', height: (0.05 + Math.random() * 0.25) + 'em', background: i % 3 ? 'var(--accent)' : 'var(--alt)', borderRadius: '1em', animationDuration: (p.dur * (0.6 + Math.random() * 0.8)) + 's', animationDelay: (-Math.random() * p.dur * 2) + 's' } })); };
R.hLines = (root, p) => { const col = h('div', { class: 'eq' }); for (let i = 0; i < 16; i++) col.appendChild(h('div', { class: 'eq-line k-eq', style: { animationDuration: p.dur + 's', animationDelay: (-i * p.dur / 10) + 's' } })); root.appendChild(col); };
R.lineBurst = (root, p, ctx) => {
  const col = stageColors(p); const ls = [];
  return canvas(root, ctx, (c, w, h2, t, dt) => { while (ls.length < p.n) ls.push({ a: rand(0, 6.283), born: t - rand(0, p.dur), c: Math.random() < .3 ? col.accent : col.fg, lw: rand(.8, 2.2) }); c.lineCap = 'round'; ls.forEach(q => { let u = (t - q.born) / p.dur; if (u > 1) { q.born = t; q.a = rand(0, 6.283); u = 0; } const R0 = w * .7, head = E.out(u) * R0, tail = E.in(u) * R0 + w * .05; c.strokeStyle = q.c; c.lineWidth = q.lw; c.beginPath(); c.moveTo(w / 2 + Math.cos(q.a) * tail, h2 / 2 + Math.sin(q.a) * tail); c.lineTo(w / 2 + Math.cos(q.a) * head, h2 / 2 + Math.sin(q.a) * head); c.stroke(); }); });
};
R.waveLines = (root, p, ctx) => {
  const col = stageColors(p);
  return canvas(root, ctx, (c, w, h2, t) => { const u = t / p.dur * 6.283; c.lineWidth = 1.2; for (let k = 0; k < p.n; k++) { const f = k / p.n; c.strokeStyle = k % 2 ? col.fg : col.accent; c.globalAlpha = .35 + f * .6; c.beginPath(); for (let x = 0; x <= w; x += 4) { const y = h2 * (0.2 + f * 0.65) + Math.sin(x / w * 5 + u + f * 2) * h2 * .08 + Math.sin(x / w * 11 - u * 1.4 + f) * h2 * .04; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.globalAlpha = 1; });
};
R.rippleRings = (root, p, ctx) => {
  const col = stageColors(p);
  return canvas(root, ctx, (c, w, h2, t) => { c.lineWidth = 1.5; [[w * .32, h2 * .5], [w * .7, h2 * .55]].forEach(([cx, cy], s) => { for (let k = 0; k < 6; k++) { const u = ((t + k * p.dur / 6 + s * 0.3) % p.dur) / p.dur; c.strokeStyle = k % 2 ? col.accent : col.fg; c.globalAlpha = 1 - u; c.beginPath(); c.arc(cx, cy, Math.max(0, u * w * .45), 0, 6.283); c.stroke(); } }); c.globalAlpha = 1; });
};
R.stripeTwist = (root, p) => { const row = h('div', { class: 'stripes' }); for (let i = 0; i < 22; i++) row.appendChild(h('div', { class: 'stripe k-twist-bar', style: { animationDuration: p.dur + 's', animationDelay: (-i * p.dur / 14) + 's' } })); root.appendChild(row); };
R.lineTunnel = (root, p) => { for (let i = 0; i < 5; i++) root.appendChild(h('div', { class: 'center k-ripple-sq', style: { width: '2.4em', height: '1.4em', border: '.08em solid ' + (i % 2 ? 'var(--accent)' : 'var(--fg)'), animationDuration: p.dur + 's', animationDelay: (-i * p.dur / 5) + 's', animationTimingFunction: 'ease-in' } })); ['12%', '88%'].forEach(x => root.appendChild(h('div', { style: { position: 'absolute', left: x, top: 0, bottom: 0, width: '.1em', background: 'var(--fg)' } }))); };
R.crosshatch = (root, p) => { root.appendChild(h('div', { class: 'fill hatch k-hatch-a', style: { animationDuration: p.dur + 's' } })); root.appendChild(h('div', { class: 'fill hatch b k-hatch-b', style: { animationDuration: p.dur + 's' } })); };

R.circlePop = (root, p, ctx) => loop(ctx, p.dur * 1000, () => { root.innerHTML = ''; for (let i = 0; i < p.n; i++) { const s = rand(1, 3.4); root.appendChild(h('div', { class: 'k-spring-pop', style: { position: 'absolute', left: rand(5, 90) + '%', top: rand(5, 85) + '%', width: s + 'em', height: s + 'em', borderRadius: '50%', background: ['var(--accent)', 'var(--alt)', 'var(--fg2)'][i % 3], animationDuration: p.dur + 's', animationDelay: (i * p.dur * 0.5 / p.n) + 's' } })); } });
R.floatingShapes = (root, p) => { for (let i = 0; i < 7; i++) { const pill = i % 3 !== 2; root.appendChild(h('div', { class: 'k-float', style: { position: 'absolute', left: (5 + i * 13) + '%', top: (15 + ((i * 37) % 60)) + '%', width: pill ? (2 + (i % 3)) + 'em' : '2em', height: pill ? '.9em' : '.4em', borderRadius: pill ? '1em' : '0', background: pill ? ['var(--alt)', 'var(--accent)', 'var(--fg2)'][i % 3] : 'transparent', borderTop: pill ? 'none' : '.18em solid var(--alt)', borderRadiusTop: '1em', transform: `rotate(${(i * 23) % 60 - 30}deg)`, '--r': ((i * 23) % 60 - 30) + 'deg', animationDuration: (p.dur * (0.7 + (i % 4) * 0.2)) + 's', animationDelay: (-i * 0.9) + 's' } })); } };
R.shapeTunnel = (root, p) => { for (let i = 0; i < 5; i++) root.appendChild(h('div', { class: 'center hex k-hex-out', style: { width: '3em', height: '3em', '--c': i % 2 ? 'var(--accent)' : 'var(--fg)', animationDuration: p.dur + 's', animationDelay: (-i * p.dur / 5) + 's' } })); };
R.orbitShapes = (root, p, ctx) => {
  const orbits = [[44, 14, -12], [30, 9, 20], [18, 6, -30]]; const els = [];
  orbits.forEach(([rx, ry, rot], i) => { root.appendChild(h('div', { class: 'orbit-ring', style: { width: rx * 2 + '%', height: ry * 2 + '%', transform: `translate(-50%,-50%) rotate(${rot}deg)` } })); const e = shapeEl(['square', 'circle', 'circle'][i], 0.7, i === 1 ? 'var(--alt)' : 'var(--accent)', { position: 'absolute' }); root.appendChild(e); els.push(e); });
  return raf(ctx, t => els.forEach((e, i) => { const [rx, ry, rot] = orbits[i], a = t / (p.dur / (i + 1)) * 6.283, ra = rot * Math.PI / 180; const x = Math.cos(a) * rx, y = Math.sin(a) * ry; const X = x * Math.cos(ra) - y * Math.sin(ra) * (root.clientHeight / root.clientWidth || .5), Y = x * Math.sin(ra) / (root.clientHeight / root.clientWidth || .5) + y * Math.cos(ra); const d = (Math.sin(a) + 1) / 2; e.style.left = (50 + X) + '%'; e.style.top = (50 + Y) + '%'; e.style.transform = `translate(-50%,-50%) scale(${.6 + d * .8})`; e.style.opacity = .4 + d * .6; }));
};
R.kaleidoscope = (root, p, ctx) => {
  const col = stageColors(p);
  return canvas(root, ctx, (c, w, h2, t) => { const seg = p.seg, R0 = Math.hypot(w, h2) / 2, u = t / p.dur * 6.283; c.save(); c.translate(w / 2, h2 / 2); c.rotate(u); for (let s = 0; s < seg; s++) { c.save(); c.rotate(s * 6.283 / seg); if (s % 2) c.scale(1, -1); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R0, 0, 6.283 / seg); c.closePath(); c.clip(); [[col.accent, .35, 1.3], [col.alt, .6, -.9], [col.fg2, .8, .6]].forEach(([cc, d, sp]) => { c.fillStyle = cc; const x = Math.cos(t * sp) * R0 * d * .5 + R0 * .3, y = Math.sin(t * sp * .7) * R0 * .2 + R0 * .15; c.save(); c.translate(x, y); c.rotate(t * sp); c.fillRect(-R0 * .12, -R0 * .05, R0 * .24, R0 * .1); c.restore(); c.beginPath(); c.arc(x * .5 + R0 * .1, y + R0 * .1, R0 * .06, 0, 6.283); c.fill(); }); c.restore(); } c.restore(); });
};
R.confettiFall = (root, p, ctx) => {
  const col = stageColors(p); const ps = [];
  return canvas(root, ctx, (c, w, h2, t, dt) => { while (ps.length < p.n) ps.push({ x: rand(0, w), y: rand(-h2, h2), v: rand(.6, 1.4), ph: rand(0, 6.28), sp: rand(2, 5), c: [col.alt, col.accent, col.fg2][ps.length % 3], s: rand(w * .01, w * .02) }); ps.forEach(q => { q.y += h2 / p.dur * q.v * dt; q.ph += q.sp * dt; if (q.y > h2 + q.s) { q.y = -q.s; q.x = rand(0, w); } c.save(); c.translate(q.x + Math.sin(q.ph * .5) * w * .02, q.y); c.rotate(Math.sin(q.ph) * .6); c.scale(Math.cos(q.ph), 1); c.fillStyle = q.c; c.fillRect(-q.s, -q.s * .6, q.s * 2, q.s * 1.2); c.restore(); }); });
};
R.blobShapes = (root, p) => { [['var(--accent)', 10, 15, 3.4], ['var(--alt)', 55, 10, 3], ['var(--fg2)', 32, 45, 2.2], ['var(--alt)', 75, 50, 2.8]].forEach(([c, x, y, s], i) => root.appendChild(h('div', { class: 'k-blob', style: { position: 'absolute', left: x + '%', top: y + '%', width: s + 'em', height: s + 'em', background: c, animationDuration: p.dur + 's', animationDelay: (-i * 1.3) + 's' } }))); };
R.pinwheels = (root, p) => { [[15, 30, 3, 1], [45, 60, 2, -1.5], [70, 25, 2.6, 1.2], [88, 70, 1.6, -2]].forEach(([x, y, s, sp]) => { const pw = h('div', { class: sp > 0 ? 'pinwheel k-spin' : 'pinwheel k-spin-rev', style: { left: x + '%', top: y + '%', width: s + 'em', height: s + 'em', animationDuration: (p.dur / Math.abs(sp)) + 's' } }); for (let i = 0; i < 4; i++) pw.appendChild(h('i', { style: { transform: `rotate(${i * 90}deg)`, background: i % 2 ? 'var(--alt)' : 'var(--accent)' } })); root.appendChild(pw); }); };

R.minimalBlocks = (root, p) => { [['var(--accent)', 'k-blk-a'], ['var(--alt)', 'k-blk-b'], ['var(--fg2)', 'k-blk-c']].forEach(([c, k]) => root.appendChild(h('div', { class: 'fill ' + k, style: { background: c, animationDuration: p.dur + 's' } }))); };
R.minimalCircle = (root, p) => { root.appendChild(h('div', { class: 'center k-orbit-sm', style: { width: '4.4em', height: '4.4em', borderRadius: '50%', background: 'var(--alt)', animationDuration: p.dur + 's' } })); root.appendChild(h('div', { class: 'center k-orbit-sm', style: { width: '4.4em', height: '4.4em', borderRadius: '50%', border: '.08em solid var(--accent)', animationDuration: p.dur + 's', animationDelay: '-.35s' } })); };
R.bauhaus = (root, p) => { const g = h('div', { class: 'sgrid', style: { gridTemplateColumns: 'repeat(6,1fr)', gap: 0 } }); const kinds = ['quarter', 'half', 'circle', 'quarter', 'empty', 'half']; for (let i = 0; i < 12; i++) { const k = kinds[(i * 5) % 6]; g.appendChild(h('div', { class: 'bh ' + k + ' k-turn90', style: { background: i % 2 ? 'var(--alt)' : 'var(--fg)', '--c': i % 3 ? 'var(--accent)' : 'var(--fg)', animationDuration: p.dur + 's', animationDelay: (-Math.random() * p.dur) + 's' } })); } root.appendChild(g); };
R.minimalArcs = (root, p) => { root.appendChild(svgFill('0 0 200 100', [[42, 270], [32, 120], [22, 200], [12, 90]].map(([r, deg], i) => h('circle', { cx: 100, cy: 50, r, fill: 'none', stroke: i % 2 ? 'var(--alt)' : 'var(--accent)', 'stroke-width': 7, 'stroke-linecap': 'round', class: i % 2 ? 'k-spin-rev' : 'k-spin', style: { strokeDasharray: `${2 * Math.PI * r * deg / 360} ${2 * Math.PI * r}`, animationDuration: (p.dur * (1 - i * 0.18)) + 's', transformOrigin: '100px 50px' } })))); };
R.minimalStripes = (root, p) => { [[18, 'var(--accent)', 'k-slide-ab'], [45, 'var(--alt)', 'k-slide-ba'], [72, 'var(--accent)', 'k-slide-ab']].forEach(([y, c, k], i) => root.appendChild(h('div', { class: k, style: { position: 'absolute', top: y + '%', left: '-10%', width: '70%', height: '12%', background: c, animationDuration: (p.dur * (1 + i * 0.2)) + 's' } }))); };
R.minimalSquare = (root, p) => { root.appendChild(h('div', { class: 'center', style: { width: '3.6em', height: '3.6em', border: '.1em solid var(--accent)' } })); root.appendChild(h('div', { class: 'center k-snap', style: { width: '2.4em', height: '2.4em', background: 'var(--alt)', animationDuration: p.dur + 's' } })); };
R.minimalWave = (root, p) => { const d = 'M0 50 C 50 10, 100 10, 150 50 S 250 90, 300 50 S 400 10, 450 50 S 550 90, 600 50 S 700 10, 750 50 S 850 90, 900 50'; root.appendChild(h('svg', { viewBox: '0 0 400 100', preserveAspectRatio: 'none', class: 'fill' }, [h('path', { d, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 18, class: 'k-wave-l', style: { animationDuration: p.dur + 's' } }), h('path', { d, fill: 'none', stroke: 'var(--alt)', 'stroke-width': 4, class: 'k-wave-r', style: { animationDuration: (p.dur * 1.4) + 's' } })])); };
R.nestedSquares = (root, p) => { for (let i = 0; i < p.n; i++) { const s = 7 - i * 6 / p.n; root.appendChild(h('div', { class: 'center k-sway', style: { width: s + 'em', height: s + 'em', border: '.08em solid ' + (i % 2 ? 'var(--alt)' : 'var(--accent)'), animationDuration: p.dur + 's', animationDelay: (-i * 0.15) + 's' } })); } };
