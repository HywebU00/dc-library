/* 圖形類渲染器 S01–S40 */
const shapeEl = (kind, size, color, extra = {}) => {
  const st = { width: size + 'em', height: size + 'em', background: color, ...extra };
  if (kind === 'circle') st.borderRadius = '50%';
  if (kind === 'tri') { st.clipPath = 'polygon(50% 0,100% 100%,0 100%)'; }
  if (kind === 'tri-down') { st.clipPath = 'polygon(0 0,100% 0,50% 100%)'; }
  if (kind === 'diamond') { st.clipPath = 'polygon(50% 0,100% 50%,50% 100%,0 50%)'; }
  return h('div', { class: 'shp', style: st });
};

R.scalePulse = (root, p) => {
  root.appendChild(h('div', { class: 'center k-ring-out', style: { animationDuration: p.dur + 's', width: '3.2em', height: '3.2em', border: '.12em solid var(--fg2)', borderRadius: '50%' } }));
  root.appendChild(h('div', { class: 'center k-pulse', style: { animationDuration: p.dur + 's', width: '3em', height: '3em', background: 'var(--accent)', borderRadius: '50%' } }));
};
R.rotateSpin = (root, p) => {
  root.appendChild(h('div', { class: 'k-step90', style: { position: 'absolute', left: '28%', top: '50%', marginLeft: '-1.1em', marginTop: '-1.1em', width: '2.2em', height: '2.2em', background: 'var(--alt)', animationDuration: p.dur + 's' } }));
  root.appendChild(h('div', { class: 'k-step120', style: { position: 'absolute', left: '72%', top: '50%', marginLeft: '-1.3em', marginTop: '-1.2em', width: '2.6em', height: '2.4em', background: 'var(--accent)', clipPath: 'polygon(0 0,100% 0,50% 100%)', animationDuration: p.dur + 's', animationDelay: (p.dur / 2) + 's' } }));
};
R.bounceDrop = (root, p) => {
  root.appendChild(h('div', { class: 'k-shadow', style: { position: 'absolute', left: '50%', top: '78%', width: '2.4em', height: '.5em', marginLeft: '-1.2em', background: 'var(--fg2)', borderRadius: '50%', animationDuration: p.dur + 's' } }));
  root.appendChild(h('div', { class: 'k-bounce', style: { position: 'absolute', left: '50%', top: '0', width: '1.6em', height: '1.6em', marginLeft: '-.8em', background: 'var(--accent)', borderRadius: '50%', animationDuration: p.dur + 's', transformOrigin: '50% 100%' } }));
};
R.slideLoop = (root, p) => {
  [['accent', 25, 'k-slide-l'], ['alt', 50, 'k-slide-r'], ['accent', 75, 'k-slide-l']].forEach(([c, y, k], i) => root.appendChild(h('div', { class: k, style: { position: 'absolute', top: y + '%', left: i === 1 ? 'auto' : '10%', right: i === 1 ? '10%' : 'auto', width: (2.5 + i * 0.8) + 'em', height: '1em', marginTop: '-.5em', borderRadius: '.5em', background: `var(--${c})`, animationDuration: p.dur + 's', animationDelay: (i * 0.2) + 's' } })));
};
R.squashStretch = (root, p) => { root.appendChild(h('div', { class: 'k-squash', style: { position: 'absolute', left: '50%', bottom: '18%', width: '1.4em', height: '1.8em', marginLeft: '-.7em', background: 'var(--accent)', borderRadius: '50%', transformOrigin: '50% 100%', animationDuration: p.dur + 's' } })); };
R.elasticPop = (root, p) => {
  const row = h('div', { class: 'row-center gap' });
  ['circle', 'square', 'tri'].forEach((k, i) => { const e = shapeEl(k, 2.2, i === 1 ? 'var(--alt)' : 'var(--accent)'); e.classList.add('k-elastic'); e.style.animationDuration = p.dur + 's'; e.style.animationDelay = (i * 0.15) + 's'; row.appendChild(e); });
  root.appendChild(row);
};
R.wobble = (root, p) => {
  const face = h('div', { class: 'center k-wobble', style: { width: '3.6em', height: '2.6em', background: 'var(--accent)', borderRadius: '.8em', animationDuration: p.dur + 's', transformOrigin: '50% 100%' } });
  face.append(h('span', { class: 'eye', style: { left: '32%' } }), h('span', { class: 'eye', style: { left: '58%' } }));
  root.appendChild(face);
};
R.pendulum = (root, p) => {
  const arm = h('div', { class: 'k-swing', style: { position: 'absolute', left: '50%', top: 0, width: '.08em', height: '5em', marginLeft: '-.04em', background: 'var(--fg)', transformOrigin: '50% 0', animationDuration: p.dur + 's' } });
  arm.appendChild(h('div', { style: { position: 'absolute', left: '50%', bottom: '-.7em', width: '1.4em', height: '1.4em', marginLeft: '-.7em', background: 'var(--accent)', borderRadius: '50%' } }));
  root.appendChild(arm);
};

R.shapeMorph = (root, p) => { root.appendChild(h('div', { class: 'center k-morph', style: { width: '3em', height: '3em', background: 'var(--accent)', animationDuration: p.dur + 's' } })); };
R.patternMorph = (root, p) => {
  const g = h('div', { class: 'sgrid', style: { gridTemplateColumns: 'repeat(6,1fr)' } });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) g.appendChild(h('div', { class: 'k-tilemorph', style: { background: 'var(--alt)', animationDuration: p.dur + 's', animationDelay: ((r + c) * 0.08) + 's' } }));
  root.appendChild(g);
};
R.circleSquare = (root, p) => { root.appendChild(h('div', { class: 'center k-c2s', style: { width: '3em', height: '3em', background: 'var(--accent)', border: '.12em solid var(--fg)', animationDuration: p.dur + 's' } })); };
R.splitMerge = (root, p) => {
  root.appendChild(h('div', { class: 'k-half-l', style: { position: 'absolute', left: '50%', top: '50%', width: '1.6em', height: '3.2em', marginTop: '-1.6em', marginLeft: '-1.6em', background: 'var(--accent)', borderRadius: '1.6em 0 0 1.6em', animationDuration: p.dur + 's' } }));
  root.appendChild(h('div', { class: 'k-half-r', style: { position: 'absolute', left: '50%', top: '50%', width: '1.6em', height: '3.2em', marginTop: '-1.6em', background: 'var(--alt)', borderRadius: '0 1.6em 1.6em 0', animationDuration: p.dur + 's' } }));
};
R.foldUnfold = (root, p) => {
  const w = h('div', { class: 'center', style: { width: '4em', height: '2.4em', perspective: '8em' } });
  w.appendChild(h('div', { style: { position: 'absolute', inset: '0', background: 'var(--alt)', borderRadius: '.1em' } }));
  w.appendChild(h('div', { class: 'k-fold', style: { position: 'absolute', left: 0, right: 0, bottom: '100%', height: '1.2em', background: 'var(--accent)', transformOrigin: '50% 100%', animationDuration: p.dur + 's', borderRadius: '.1em .1em 0 0' } }));
  root.appendChild(w);
};
R.flipTiles = (root, p) => {
  const g = h('div', { class: 'sgrid', style: { gridTemplateColumns: 'repeat(6,1fr)' } });
  for (let i = 0; i < 12; i++) {
    const front = shapeEl(i % 2 ? 'circle' : 'square', 1.6, i % 3 ? 'var(--alt)' : 'var(--accent)', { position: 'absolute', inset: 0, margin: 'auto', backfaceVisibility: 'hidden' });
    const back = shapeEl(i % 2 ? 'square' : 'circle', 1.6, i % 3 ? 'var(--accent)' : 'var(--alt)', { position: 'absolute', inset: 0, margin: 'auto', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' });
    g.appendChild(h('div', { class: 'tile3d k-flip', style: { animationDuration: p.dur + 's', animationDelay: (Math.random() * p.dur * 0.6) + 's' } }, [front, back]));
  }
  root.appendChild(g);
};
R.ringExpand = (root, p) => { root.appendChild(h('div', { class: 'center k-ringexp', style: { width: '3em', height: '3em', borderRadius: '50%', border: '.8em solid var(--accent)', boxShadow: '0 0 0 .08em var(--fg), inset 0 0 0 .08em var(--fg)', animationDuration: p.dur + 's' } })); };
R.triangleTwist = (root, p) => {
  ['var(--accent)', 'var(--alt)', 'var(--fg2)'].forEach((c, i) => root.appendChild(h('div', { class: i % 2 ? 'center k-spin-rev' : 'center k-spin', style: { width: '3.4em', height: '3.2em', background: c, opacity: .7, clipPath: 'polygon(50% 0,100% 100%,0 100%)', animationDuration: (p.dur * (1 + i * 0.5)) + 's', transform: `translate(-50%,-50%) rotate(${i * 40}deg)` } })));
};

R.shapeExplosion = (root, p, ctx) => {
  const col = stageColors(p); let ps = [];
  const spawn = (w, h2) => { ps = []; for (let i = 0; i < p.n; i++) { const a = rand(0, Math.PI * 2), sp = rand(w * .25, w * .6); ps.push({ x: w / 2, y: h2 / 2, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: rand(0, 6.28), vr: rand(-6, 6), s: rand(w * .015, w * .035), k: i % 4, c: i % 3 ? col.accent : col.alt, born: 0 }); } };
  let W = 0, H = 0, t0 = 0;
  return canvas(root, ctx, (c, w, h2, t) => {
    if (!ps.length || t - t0 > p.dur) { spawn(w, h2); t0 = t; }
    const age = t - t0, k = 1 - Math.pow(1 - clamp(age / p.dur, 0, 1), 3);
    ps.forEach(q => { const x = q.x + q.vx * k, y = q.y + q.vy * k; c.save(); c.translate(x, y); c.rotate(q.r + q.vr * k); c.globalAlpha = 1 - clamp((age / p.dur - .6) / .4, 0, 1); c.fillStyle = q.c; drawShape(c, q.k, q.s); c.restore(); });
  });
};
function drawShape(c, k, s) { c.beginPath(); if (k === 0) c.arc(0, 0, s / 2, 0, 6.283); else if (k === 1) c.rect(-s / 2, -s / 2, s, s); else if (k === 2) { c.moveTo(0, -s / 2); c.lineTo(s / 2, s / 2); c.lineTo(-s / 2, s / 2); } else { c.moveTo(0, -s / 2); c.lineTo(s / 2, 0); c.lineTo(0, s / 2); c.lineTo(-s / 2, 0); } c.closePath(); c.fill(); }

R.shapeRain = (root, p, ctx) => {
  const col = stageColors(p); let ps = [];
  return canvas(root, ctx, (c, w, h2, t, dt) => {
    while (ps.length < p.n) ps.push({ x: rand(-w * .2, w), y: rand(-h2, 0), s: rand(w * .02, w * .05), r: rand(0, 6), vr: rand(-2, 2), v: rand(.7, 1.3) });
    ps.forEach(q => { q.y += (h2 * 1.4 / p.dur) * q.v * dt; q.x += (w * .25 / p.dur) * q.v * dt; q.r += q.vr * dt; if (q.y > h2 + q.s) { q.y = -q.s * 2; q.x = rand(-w * .3, w * .9); } c.save(); c.translate(q.x, q.y); c.rotate(q.r); c.fillStyle = col.accent; c.fillRect(-q.s / 2, -q.s / 2, q.s, q.s); c.restore(); });
  });
};
R.bubblePop = (root, p) => {
  root.appendChild(h('div', { class: 'center k-bubble', style: { width: '3em', height: '3em', borderRadius: '50%', background: 'var(--accent)', animationDuration: p.dur + 's' } }));
  root.appendChild(h('div', { class: 'center k-popring', style: { width: '3em', height: '3em', borderRadius: '50%', border: '.1em solid var(--accent)', animationDuration: p.dur + 's' } }));
  for (let i = 0; i < 8; i++) root.appendChild(h('div', { class: 'center k-popdot', style: { width: '.3em', height: '.3em', borderRadius: '50%', background: 'var(--accent)', animationDuration: p.dur + 's', '--a': (i * 45) + 'deg' } }));
};
R.confettiBurst = (root, p, ctx) => {
  const col = stageColors(p); let ps = [], t0 = -99;
  return canvas(root, ctx, (c, w, h2, t, dt) => {
    if (t - t0 > p.dur) { t0 = t; ps = []; for (let i = 0; i < p.n; i++) ps.push({ x: w / 2, y: h2, vx: rand(-w * .5, w * .5), vy: rand(-h2 * 2.2, -h2 * 1.2), r: rand(0, 6), vr: rand(-8, 8), c: [col.accent, col.alt, col.fg2][i % 3], s: rand(w * .012, w * .022) }); }
    ps.forEach(q => { q.vy += h2 * 2.6 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.r += q.vr * dt; q.vx *= 0.995; c.save(); c.translate(q.x, q.y); c.rotate(q.r); c.fillStyle = q.c; c.fillRect(-q.s, -q.s / 2, q.s * 2, q.s); c.restore(); });
  });
};
R.rippleSquares = (root, p) => { for (let i = 0; i < 4; i++) root.appendChild(h('div', { class: 'center k-ripple-sq', style: { width: '2em', height: '2em', border: '.12em solid var(--accent)', animationDuration: p.dur + 's', animationDelay: (-i * p.dur / 4) + 's' } })); };
R.radialFan = (root, p) => {
  for (let i = 0; i < p.n; i++) { const a = -80 + 160 * i / Math.max(1, p.n - 1); root.appendChild(h('div', { class: 'k-fan', style: { position: 'absolute', left: '50%', bottom: '18%', width: '.7em', height: '3.6em', marginLeft: '-.35em', borderRadius: '.35em', background: i % 2 ? 'var(--alt)' : 'var(--accent)', transformOrigin: '50% 100%', '--a': a + 'deg', animationDuration: p.dur + 's', animationDelay: (Math.abs(a) / 80 * 0.3) + 's' } })); }
};
R.spiralDots = (root, p, ctx) => {
  const col = stageColors(p);
  return canvas(root, ctx, (c, w, h2, t) => { const base = (t / p.dur) * Math.PI * 2, R0 = Math.min(w, h2) * .5; for (let i = 0; i < p.n; i++) { const a = i * 2.39996 + base, r = R0 * Math.sqrt(i / p.n); const s = (1 + Math.sin(t * 3 - r / 20)) * 0.5; c.fillStyle = i % 3 ? col.fg : col.accent; c.beginPath(); c.arc(w / 2 + Math.cos(a) * r, h2 / 2 + Math.sin(a) * r, 1 + s * w * .012, 0, 6.283); c.fill(); } });
};
R.particleOrbit = (root, p, ctx) => {
  const col = stageColors(p); const ps = []; for (let i = 0; i < p.n; i++) ps.push({ r: rand(.25, 1), tilt: rand(.2, .6), ph: rand(0, 6.28), sp: rand(.5, 1.5), rot: rand(0, 3.14), c: i % 4 ? col.fg : col.accent });
  return canvas(root, ctx, (c, w, h2, t) => { c.fillStyle = col.accent; c.beginPath(); c.arc(w / 2, h2 / 2, w * .04, 0, 6.283); c.fill(); ps.forEach(q => { const a = q.ph + t / p.dur * 6.283 * q.sp / q.r, R0 = w * .45 * q.r; let x = Math.cos(a) * R0, y = Math.sin(a) * R0 * q.tilt; const d = (Math.sin(a) + 1) / 2; const xr = x * Math.cos(q.rot) - y * Math.sin(q.rot), yr = x * Math.sin(q.rot) + y * Math.cos(q.rot); c.globalAlpha = .4 + d * .6; c.fillStyle = q.c; c.beginPath(); c.arc(w / 2 + xr, h2 / 2 + yr, w * (.006 + d * .008), 0, 6.283); c.fill(); }); c.globalAlpha = 1; });
};

R.shapeParade = (root, p) => {
  const row = h('div', { class: 'row-center gap', style: { top: '48%' } });
  ['circle', 'square', 'tri', 'circle', 'square', 'tri'].forEach((k, i) => { const e = shapeEl(k, 1.5, i % 2 ? 'var(--alt)' : 'var(--accent)'); e.classList.add('k-hop'); e.style.animationDuration = p.dur + 's'; e.style.animationDelay = (i * 0.12) + 's'; e.style.transformOrigin = '50% 100%'; row.appendChild(e); });
  root.appendChild(row); root.appendChild(h('div', { class: 'ground' }));
};
R.conveyor = (root, p) => {
  const col = h('div', { class: 'mq-stack' });
  for (let r = 0; r < 3; r++) { let html = ''; for (let i = 0; i < 8; i++) html += `<i class="shp-i ${(i + r) % 2 ? 'sq' : 'ci'} ${(i + r) % 3 ? 'alt' : 'acc'}"></i>`; col.appendChild(marqueeRow(html, p.dur * (1 + r * 0.3), r % 2 === 1, 'shape-row')); }
  root.appendChild(col);
};
R.shapeStack = (root, p, ctx) => {
  const ms = p.dur * 1000;
  return loop(ctx, ms, () => {
    root.innerHTML = '';
    const tower = h('div', { class: 'tower k-tower-out', style: { animationDuration: p.dur + 's' } });
    [['4em', '1em', 'var(--accent)', '.5em'], ['2.6em', '1em', 'var(--alt)', '.2em'], ['1.6em', '1.6em', 'var(--accent)', '50%']].forEach(([w, hh, c, r], i) => tower.appendChild(h('div', { class: 'k-drop', style: { width: w, height: hh, background: c, borderRadius: r, animationDelay: (i * 0.35) + 's', margin: '0 auto' } })));
    root.appendChild(tower); root.appendChild(h('div', { class: 'ground' }));
  });
};
R.bouncingShapes = (root, p) => {
  const row = h('div', { class: 'row-center gap', style: { top: '55%' } });
  [['circle', 'var(--accent)', 0], ['square', 'var(--alt)', 0.3], ['circle', 'var(--accent)', 0.6]].forEach(([k, c, d], i) => { const e = shapeEl(k, 1.6, c, i === 2 ? { width: '2.2em', height: '1.4em' } : {}); e.classList.add('k-bounce-sq'); e.style.animationDuration = p.dur + 's'; e.style.animationDelay = (-d * p.dur) + 's'; e.style.transformOrigin = '50% 100%'; row.appendChild(e); });
  root.appendChild(row); root.appendChild(h('div', { class: 'ground', style: { top: '68%' } }));
};
R.waveDots = (root, p) => {
  const row = h('div', { class: 'row-center', style: { gap: '.25em' } });
  for (let i = 0; i < p.n; i++) row.appendChild(h('div', { class: 'k-wavedot', style: { width: '.6em', height: '.6em', borderRadius: '50%', background: i % 2 ? 'var(--alt)' : 'var(--accent)', animationDuration: p.dur + 's', animationDelay: (-i * p.dur / p.n) + 's' } }));
  root.appendChild(row);
};
R.gridCascade = (root, p) => {
  const g = h('div', { class: 'sgrid', style: { gridTemplateColumns: 'repeat(7,1fr)' } });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) g.appendChild(h('div', { class: 'k-cascade', style: { background: (r + c) % 2 ? 'var(--alt)' : 'var(--accent)', borderRadius: '.15em', animationDuration: p.dur + 's', animationDelay: ((r + c) * 0.07) + 's' } }));
  root.appendChild(g);
};
R.dominoFall = (root, p) => {
  const row = h('div', { class: 'row-center', style: { top: '60%', gap: '.7em' } });
  for (let i = 0; i < p.n; i++) row.appendChild(h('div', { class: 'k-domino', style: { width: '.4em', height: '2.6em', background: i % 2 ? 'var(--accent)' : 'var(--alt)', transformOrigin: '100% 100%', animationDuration: p.dur + 's', animationDelay: (i * 0.1) + 's', borderRadius: '.05em' } }));
  root.appendChild(row); root.appendChild(h('div', { class: 'ground', style: { top: 'calc(60% + 1.3em)' } }));
};
R.stairsRise = (root, p) => {
  const row = h('div', { class: 'row-center', style: { top: 'auto', bottom: '15%', transform: 'translateX(-50%)', alignItems: 'flex-end', gap: '.3em' } });
  for (let i = 0; i < p.n; i++) row.appendChild(h('div', { class: 'k-rise', style: { width: '1.3em', height: (0.8 + i * 4.2 / p.n) + 'em', background: i % 2 ? 'var(--alt)' : 'var(--accent)', transformOrigin: '50% 100%', animationDuration: p.dur + 's', animationDelay: (i * 0.12) + 's', borderRadius: '.15em .15em 0 0' } }));
  root.appendChild(row);
};

const svgFill = (vb, children) => h('svg', { viewBox: vb, class: 'fill', preserveAspectRatio: 'xMidYMid meet' }, children);
R.squiggleDraw = (root, p) => { root.appendChild(svgFill('0 0 200 100', h('path', { d: 'M15 50 C 35 10, 55 10, 75 50 S 115 90, 135 50 S 175 10, 190 50', fill: 'none', stroke: 'var(--accent)', 'stroke-width': 7, 'stroke-linecap': 'round', class: 'k-draw', style: { animationDuration: p.dur + 's', strokeDasharray: 400, strokeDashoffset: 400 } }))); };
R.circleDraw = (root, p) => { root.appendChild(svgFill('0 0 200 100', [h('circle', { cx: 100, cy: 50, r: 36, fill: 'none', stroke: 'var(--alt)', 'stroke-width': 8, class: 'k-draw', style: { animationDuration: p.dur + 's', strokeDasharray: 227, strokeDashoffset: 227, transform: 'rotate(-90deg)', transformOrigin: '100px 50px' } }), h('circle', { cx: 100, cy: 50, r: 22, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 4, class: 'k-draw', style: { animationDuration: p.dur + 's', animationDelay: '.3s', strokeDasharray: 139, strokeDashoffset: 139, transform: 'rotate(-90deg)', transformOrigin: '100px 50px' } })])); };
R.strokeTrace = (root, p) => { root.appendChild(svgFill('0 0 200 100', [h('rect', { x: 20, y: 20, width: 160, height: 60, rx: 16, fill: 'none', stroke: 'var(--fg2)', 'stroke-width': 3 }), h('rect', { x: 20, y: 20, width: 160, height: 60, rx: 16, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 4, 'stroke-linecap': 'round', class: 'k-dash', style: { animationDuration: p.dur + 's', strokeDasharray: '60 380', '--len': '440' } })])); };
R.dashMarch = (root, p) => { root.appendChild(svgFill('0 0 200 100', [15, 38, 61, 84].map((y, i) => h('line', { x1: 10, y1: y, x2: 190, y2: y, stroke: 'var(--accent)', 'stroke-width': 4, 'stroke-linecap': 'round', class: 'k-dash', style: { animationDuration: (p.dur * (1 + i * 0.2)) + 's', strokeDasharray: [8 + i * 4, 8 + i * 2].join(' '), '--len': String(-(16 + i * 6)) } })))); };
R.pathFollow = (root, p, ctx) => {
  const d = 'M10 50 C 40 0, 60 0, 90 50 S 140 100, 190 50';
  const path = h('path', { d, fill: 'none', stroke: 'var(--fg2)', 'stroke-width': 2 });
  const dots = []; for (let i = 0; i < 6; i++) { const c = h('circle', { r: 6 - i * 0.7, fill: 'var(--accent)', opacity: 1 - i * 0.15 }); dots.push(c); }
  root.appendChild(svgFill('0 0 200 100', [path, ...dots.reverse()]));
  const L = path.getTotalLength();
  return raf(ctx, t => { const u = (t % p.dur) / p.dur, e = E.inOut(u); dots.forEach((c, i) => { const k = dots.length - 1 - i; const pt = path.getPointAtLength(clamp(e - k * 0.03, 0, 1) * L); c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); }); });
};
R.spirograph = (root, p, ctx) => {
  const col = stageColors(p); let last = -1;
  return canvas(root, ctx, (c, w, h2, t) => {
    const u = (t % (p.dur + 1)) / p.dur, R0 = Math.min(w, h2) * .42, k = p.k, r = R0 / k, dd = r * 2.2;
    const total = 2 * Math.PI * k, N = 1200, end = Math.min(1, u) * N;
    c.strokeStyle = col.alt; c.lineWidth = 1.5; c.globalAlpha = u > 1 ? 1 - (t % (p.dur + 1) - p.dur) : 1; c.beginPath();
    for (let i = 0; i <= end; i++) { const a = total * i / N; const x = (R0 - r) * Math.cos(a) + dd * Math.cos((R0 - r) / r * a), y = (R0 - r) * Math.sin(a) - dd * Math.sin((R0 - r) / r * a); i ? c.lineTo(w / 2 + x, h2 / 2 + y) : c.moveTo(w / 2 + x, h2 / 2 + y); }
    c.stroke(); c.globalAlpha = 1;
  });
};
R.arcLoader = (root, p) => { root.appendChild(svgFill('0 0 200 100', [[40, 'var(--accent)', 10, 150, 'k-spin'], [27, 'var(--alt)', 8, 90, 'k-spin-rev'], [15, 'var(--accent)', 6, 60, 'k-spin']].map(([r, s, w, len, k], i) => h('circle', { cx: 100, cy: 50, r, fill: 'none', stroke: s, 'stroke-width': w, 'stroke-linecap': 'round', class: k, style: { strokeDasharray: `${len} ${2 * Math.PI * r}`, animationDuration: (p.dur * (1 + i * 0.4)) + 's', transformOrigin: '100px 50px', transform: 'none' } })))); };
R.checkDraw = (root, p) => {
  root.appendChild(svgFill('0 0 200 100', h('g', { class: 'k-pop-late', style: { animationDuration: p.dur + 's', transformOrigin: '100px 50px' } }, [
    h('circle', { cx: 100, cy: 50, r: 36, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 7, class: 'k-draw-once', style: { animationDuration: p.dur + 's', strokeDasharray: 227, strokeDashoffset: 227, transform: 'rotate(-90deg)', transformOrigin: '100px 50px' } }),
    h('path', { d: 'M80 52 L95 66 L122 36', fill: 'none', stroke: 'var(--alt)', 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'k-draw-once', style: { animationDuration: p.dur + 's', animationDelay: (p.dur * 0.3) + 's', strokeDasharray: 70, strokeDashoffset: 70 } }),
  ])));
};
