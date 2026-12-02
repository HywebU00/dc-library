/* 文字類渲染器 T01–T40 */

R.wordBurst = (root, p, ctx) => {
  const ws = words(p.text), ms = p.dur * 1000;
  return loop(ctx, ms, i => {
    root.innerHTML = '';
    root.appendChild(bigText(pick(ws, i), 'k-burst', { animationDuration: Math.min(0.9, p.dur * 0.6) + 's', color: 'var(--accent)' }));
  });
};

R.letterSeq = (root, p, ctx) => {
  const cs = chars(p.text), ms = p.dur * 1000;
  return loop(ctx, ms, () => {
    root.innerHTML = '';
    const row = h('div', { class: 'row-center' });
    cs.forEach((c, i) => row.appendChild(h('span', { class: 'big-ch k-slam', text: c, style: { animationDelay: (i * 0.18) + 's', color: 'var(--accent)' } })));
    root.appendChild(row);
  });
};

R.stamp = (root, p, ctx) => {
  const ws = words(p.text), ms = p.dur * 1000, per = Math.min(600, ms / (ws.length + 1));
  const stops = [];
  return loop(ctx, ms, () => {
    root.innerHTML = '';
    ws.forEach((w, i) => {
      const x = 12 + (i * 76 / Math.max(1, ws.length - 1 || 1)) * 0.9 + rand(-4, 4), y = rand(25, 60), r = rand(-14, 12);
      stops.push(after(ctx, i * per, () => root.appendChild(h('div', { class: 'stamp k-stamp', text: w, style: { left: x + '%', top: y + '%', '--r': r + 'deg' } }))));
    });
  });
};

R.punchZoom = (root, p, ctx) => {
  const ms = p.dur * 1000;
  return loop(ctx, ms, () => {
    root.innerHTML = '';
    for (let i = 3; i >= 0; i--) root.appendChild(bigText(p.text, 'k-punch', { animationDelay: (i * 0.08) + 's', animationDuration: (p.dur * 0.9) + 's', opacity: i ? 0.25 : 1, color: i ? 'var(--accent)' : 'var(--fg)', filter: i ? 'blur(.02em)' : 'none' }));
  });
};

R.kineticStack = (root, p, ctx) => {
  const ws = words(p.text), ms = p.dur * 1000, per = Math.min(500, ms * 0.5 / ws.length);
  return loop(ctx, ms, () => {
    root.innerHTML = '';
    const col = h('div', { class: 'stack k-fadeout-late', style: { animationDuration: p.dur + 's' } });
    ws.forEach((w, i) => col.appendChild(h('div', { class: 'stack-w ' + (i % 2 ? 'k-in-right' : 'k-in-left'), text: w, style: { animationDelay: (i * per / 1000) + 's', fontSize: (1.1 + (i % 3) * 0.5) + 'em', color: i % 2 ? 'var(--accent)' : 'var(--fg)' } })));
    root.appendChild(col);
  });
};

R.stretch = (root, p) => { root.appendChild(bigText(p.text, 'k-stretch', { color: 'var(--accent)', transformOrigin: '50% 100%' })); };

R.zoomThrough = (root, p, ctx) => {
  const ws = words(p.text), ms = p.dur * 1000;
  return loop(ctx, ms, i => {
    root.innerHTML = '';
    root.appendChild(bigText(pick(ws, i), 'k-zoom-out', { animationDuration: p.dur + 's', color: 'var(--fg)' }));
    root.appendChild(bigText(pick(ws, i + 1), 'k-zoom-in', { animationDuration: p.dur + 's', color: 'var(--accent)' }));
  });
};

R.squeeze = (root, p, ctx) => {
  const ws = words(p.text), ms = p.dur * 1000;
  return loop(ctx, ms, i => {
    root.innerHTML = '';
    root.appendChild(bigText(pick(ws, i), 'k-squeeze', { animationDuration: p.dur + 's', color: i % 2 ? 'var(--fg)' : 'var(--accent)' }));
  });
};

R.hugeScroll = (root, p) => {
  root.appendChild(h('div', { class: 'huge-row', text: rep(p.text, 3, '  ') }));
  root.lastChild.style.animationDuration = p.dur + 's';
  root.appendChild(marqueeRow(rep(p.text, 8), p.dur * 1.5, true, 'band-accent small-mq', { bottom: '0' }));
};

R.verticalReverse = (root, p) => {
  const ws = words(p.text);
  const wrap = h('div', { class: 'vcols' });
  for (let i = 0; i < 8; i++) {
    const t = pick(ws, i);
    const inner = h('div', { class: 'vcol-inner ' + (i % 2 ? 'k-vdown' : 'k-vup'), style: { animationDuration: (p.dur * (0.8 + (i % 3) * 0.2)) + 's' } });
    inner.append(h('span', { text: rep(t, 6, '　') }), h('span', { text: rep(t, 6, '　'), 'aria-hidden': 'true' }));
    wrap.appendChild(h('div', { class: 'vcol', style: { color: i % 2 ? 'var(--alt)' : 'var(--accent)' } }, inner));
  }
  root.appendChild(wrap);
};

R.repeatWave = (root, p) => {
  const g = h('div', { class: 'tgrid' });
  const cols = 7, rows = 4;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++)
    g.appendChild(h('span', { class: 'k-colorwave', text: p.text, style: { animationDelay: ((r + c) * 0.12) + 's', animationDuration: p.dur + 's' } }));
  root.appendChild(g);
};

R.diagonalBands = (root, p) => {
  const w = h('div', { class: 'diag' });
  for (let i = 0; i < 4; i++) w.appendChild(marqueeRow(rep(p.text, 8), p.dur * (0.8 + i * 0.25), i % 2 === 1, i % 2 ? 'band-dark' : 'band-accent'));
  root.appendChild(w);
};

R.ribbon = (root, p) => {
  const path = 'M -50 50 C 50 -20, 150 120, 250 50 S 450 -20, 550 50 S 750 120, 850 50';
  const svg = h('svg', { viewBox: '0 0 800 100', preserveAspectRatio: 'none', class: 'fill' }, [
    h('defs', {}, h('path', { id: 'rb', d: path })),
    h('path', { d: path, fill: 'none', stroke: 'var(--alt)', 'stroke-width': 28, 'stroke-opacity': .18 }),
    h('text', { 'font-size': 26, 'font-weight': 900, fill: 'var(--accent)', dy: 9 }, (() => {
      const tp = h('textPath', { href: '#rb', startOffset: '0' }, rep(p.text, 14));
      tp.appendChild(h('animate', { attributeName: 'startOffset', from: '0%', to: '-50%', dur: p.dur + 's', repeatCount: 'indefinite' }));
      return tp;
    })()),
  ]);
  svg.querySelector('textPath').setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', '#rb');
  root.appendChild(svg);
};

R.marquee = (root, p) => {
  const ws = words(p.text);
  const col = h('div', { class: 'mq-stack' });
  ws.slice(0, 4).forEach((w, i) => col.appendChild(marqueeRow(rep(w, 10), p.dur * (0.6 + i * 0.3), i % 2 === 1, (i % 2 ? 'band-dark' : 'band-accent') + ' w' + i)));
  root.appendChild(col);
};

R.parallaxColumns = (root, p) => {
  const ws = words(p.text);
  [[0.35, 2.2, 0.6], [0.6, 1.4, 1.0], [1, 0.9, 1.9]].forEach(([op, sz, sp], L) => {
    const wrap = h('div', { class: 'vcols layer', style: { opacity: op, fontSize: sz + 'em' } });
    for (let i = 0; i < 6; i++) {
      const inner = h('div', { class: 'vcol-inner ' + (i % 2 ? 'k-vdown' : 'k-vup'), style: { animationDuration: (p.dur / sp) + 's', animationDelay: (-i * 0.7) + 's' } });
      const t = rep(pick(ws, i + L), 5, '　');
      inner.append(h('span', { text: t }), h('span', { text: t, 'aria-hidden': 'true' }));
      wrap.appendChild(h('div', { class: 'vcol', style: { color: L === 2 && i % 2 ? 'var(--accent)' : 'var(--fg)' } }, inner));
    }
    root.appendChild(wrap);
  });
};

R.tapeCross = (root, p) => {
  root.appendChild(marqueeRow(rep(p.text, 10), p.dur, false, 'band-accent tape', { transform: 'translateY(-50%) rotate(-15deg)' }));
  root.appendChild(marqueeRow(rep(p.text, 10), p.dur * 1.2, true, 'band-accent tape', { transform: 'translateY(-50%) rotate(15deg)' }));
};

R.textTunnel = (root, p) => {
  for (let i = 0; i < 5; i++) root.appendChild(h('div', { class: 'tunnel-box k-tunnel', text: p.text, style: { animationDuration: p.dur + 's', animationDelay: (-i * p.dur / 5) + 's', borderColor: i % 2 ? 'var(--accent)' : 'var(--fg2)', color: i % 2 ? 'var(--accent)' : 'var(--fg2)' } }));
};

R.textCorridor = (root, p) => {
  const scene = h('div', { class: 'corridor' });
  ['floor', 'ceil', 'left', 'right'].forEach(side => {
    const inner = h('div', { class: 'cor-inner k-cor', style: { animationDuration: p.dur + 's' } });
    for (let r = 0; r < 14; r++) inner.appendChild(h('div', { class: 'cor-row', text: rep(p.text, 6, '　') }));
    scene.appendChild(h('div', { class: 'cor-plane ' + side }, inner));
  });
  root.appendChild(scene);
};

R.cylinder = (root, p) => {
  const ws = words(p.text), n = 8;
  const row = h('div', { class: 'cyl-row' });
  for (let k = 0; k < 3; k++) {
    const ring = h('div', { class: 'cyl ' + (k % 2 ? 'k-spin-rev' : 'k-spin'), style: { animationDuration: p.dur + 's' } });
    for (let i = 0; i < n; i++) ring.appendChild(h('span', { class: 'cyl-face', text: pick(ws, i + k), style: { transform: `rotateY(${i * 360 / n}deg) translateZ(1.6em)`, color: (i + k) % 2 ? 'var(--accent)' : 'var(--fg)' } }));
    row.appendChild(h('div', { class: 'cyl-wrap' }, ring));
  }
  root.appendChild(row);
};

R.vortex = (root, p) => {
  const w = h('div', { class: 'big k-twist', style: { animationDuration: p.dur + 's', color: 'var(--accent)' } });
  chars(p.text).forEach((c, i) => w.appendChild(h('span', { class: 'k-twist-ch', text: c, style: { animationDuration: p.dur + 's', animationDelay: (-i * 0.15) + 's' } })));
  root.appendChild(w);
};

R.ringTunnel = (root, p) => {
  const cs = chars(p.text), n = Math.max(8, cs.length);
  for (let k = 0; k < 4; k++) {
    const ring = h('div', { class: 'ring k-ring', style: { animationDuration: p.dur + 's', animationDelay: (-k * p.dur / 4) + 's', color: k % 2 ? 'var(--accent)' : 'var(--fg)' } });
    for (let i = 0; i < n; i++) ring.appendChild(h('span', { class: 'ring-ch', text: pick(cs, i), style: { transform: `rotate(${i * 360 / n}deg) translateY(-1.4em)` } }));
    root.appendChild(ring);
  }
};

R.orbit = (root, p, ctx) => {
  const cs = chars(p.text);
  root.appendChild(h('div', { class: 'orbit-track' }));
  const els = cs.map(c => { const e = h('span', { class: 'orbit-ch', text: c, style: { color: 'var(--accent)' } }); root.appendChild(e); return e; });
  return raf(ctx, t => {
    els.forEach((e, i) => {
      const a = (t / p.dur) * Math.PI * 2 + i * Math.PI * 2 / cs.length;
      const x = 50 + Math.cos(a) * 36, y = 50 + Math.sin(a) * 16, d = (Math.sin(a) + 1) / 2;
      e.style.transform = `translate(-50%,-50%) scale(${0.5 + d * 0.9})`; e.style.left = x + '%'; e.style.top = y + '%'; e.style.opacity = 0.25 + d * 0.75; e.style.zIndex = Math.round(d * 10);
    });
  });
};

R.cube = (root, p) => {
  const ws = words(p.text);
  const cube = h('div', { class: 'cube k-cube', style: { animationDuration: p.dur + 's' } });
  for (let i = 0; i < 4; i++) cube.appendChild(h('div', { class: 'cube-face', text: pick(ws, i), style: { transform: `rotateX(${i * 90}deg) translateZ(1.4em)` } }));
  root.appendChild(h('div', { class: 'cube-wrap' }, cube));
};

R.extrude = (root, p, ctx) => {
  const t = bigText(p.text, '', { color: 'var(--accent)' }); root.appendChild(t);
  return raf(ctx, tt => {
    const a = (tt / p.dur) * Math.PI * 2, sh = [];
    for (let i = 1; i <= 14; i++) sh.push(`${(Math.cos(a) * i * 0.012).toFixed(3)}em ${(Math.sin(a) * i * 0.012).toFixed(3)}em 0 var(--alt)`);
    t.style.textShadow = sh.join(',');
  });
};

R.splitFlap = (root, p, ctx) => {
  const ws = words(p.text), n = Math.max(...ws.map(w => chars(w).length)), ms = p.dur * 1000;
  const pool = '日月出發車時刻準末班列夜未眠光下';
  const row = h('div', { class: 'row-center flap-row' });
  const tiles = []; for (let i = 0; i < n; i++) { const t = h('div', { class: 'flap' }, [h('span', { class: 'flap-top', text: '' }), h('span', { class: 'flap-bot', text: '' }), h('span', { class: 'flap-flip', text: '' })]); tiles.push(t); row.appendChild(t); }
  root.appendChild(row);
  const set = (t, c) => { t.children[0].textContent = c; t.children[1].textContent = c; t.children[2].textContent = c; };
  const stops = [];
  stops.push(loop(ctx, ms, i => {
    const target = chars(pick(ws, i));
    tiles.forEach((t, k) => {
      let steps = 5 + k * 2, s = 0;
      const go = () => { if (!ctx.alive) return; set(t, s < steps ? pool[Math.floor(Math.random() * pool.length)] : (target[k] || '　')); t.classList.remove('k-flap'); void t.offsetWidth; t.classList.add('k-flap'); if (s++ < steps) setTimeout(go, 90); };
      setTimeout(go, k * 60);
    });
  }));
  return () => stops.forEach(f => f());
};

R.flipCards = (root, p, ctx) => {
  const ws = words(p.text), n = Math.max(...ws.map(w => chars(w).length)), ms = p.dur * 1000;
  const row = h('div', { class: 'row-center' });
  const cards = []; for (let i = 0; i < n; i++) { const c = h('div', { class: 'card3d' }, [h('div', { class: 'card-face', text: '' }), h('div', { class: 'card-face back', text: '' })]); c.style.transitionDelay = (i * 0.12) + 's'; cards.push(c); row.appendChild(c); }
  root.appendChild(row);
  let flipped = false;
  const apply = i => { const a = chars(pick(ws, i)), b = chars(pick(ws, i + 1)); cards.forEach((c, k) => { c.children[flipped ? 1 : 0].textContent = a[k] || ''; c.children[flipped ? 0 : 1].textContent = b[k] || ''; }); };
  apply(0);
  return loop(ctx, ms, i => { if (i === 0) return; flipped = !flipped; cards.forEach(c => c.classList.toggle('flipped', flipped)); setTimeout(() => ctx.alive && apply(i), ms * 0.6); });
};

R.typewriter = (root, p, ctx) => {
  const ws = words(p.text);
  const box = h('div', { class: 'type-box' });
  const l1 = h('div', { class: 'type-line' }), l2 = h('div', { class: 'type-line', style: { color: 'var(--accent)' } }), cur = h('span', { class: 'cursor k-blink' });
  box.append(l1, l2); root.appendChild(box);
  const a = chars(ws[0] || ''), b = chars(ws[1] || '');
  let i = 0, j = 0, phase = 0, timer;
  const step = () => {
    if (!ctx.alive) return;
    let d = 120;
    if (phase === 0) { if (i < a.length) { l1.textContent = a.slice(0, ++i).join(''); l1.appendChild(cur); } else phase = 1; }
    else if (phase === 1) { if (j < b.length) { l2.textContent = b.slice(0, ++j).join(''); l2.appendChild(cur); } else { phase = 2; d = p.dur * 1000; } }
    else if (phase === 2) { if (j > 0) { l2.textContent = b.slice(0, --j).join(''); l2.appendChild(cur); d = 50; } else if (i > 0) { l1.textContent = a.slice(0, --i).join(''); l1.appendChild(cur); d = 50; } else { phase = 0; d = 500; } }
    timer = setTimeout(step, d);
  };
  step();
  return () => clearTimeout(timer);
};

R.slot = (root, p, ctx) => {
  const cs = chars(p.text), pool = '大吉利福運來好旺發財喜', ms = p.dur * 1000;
  const row = h('div', { class: 'row-center' });
  const reels = cs.map((c, k) => {
    const strip = h('div', { class: 'reel-strip' });
    for (let i = 0; i < 12; i++) strip.appendChild(h('div', { class: 'reel-ch', text: pool[(i + k * 3) % pool.length] }));
    strip.appendChild(h('div', { class: 'reel-ch', text: c }));
    const reel = h('div', { class: 'reel' }, strip); row.appendChild(reel); return strip;
  });
  root.appendChild(row);
  return loop(ctx, ms, () => reels.forEach((s, k) => { s.style.transition = 'none'; s.style.transform = 'translateY(0)'; void s.offsetWidth; s.style.transition = `transform ${(ms * 0.45 + k * 250) / 1000}s cubic-bezier(.2,.9,.3,1.1)`; s.style.transform = 'translateY(-12em)'; }));
};

R.odometer = (root, p, ctx) => {
  const parts = String(p.text).split('|'); const pre = parts[0] || '', num = (parts[1] || '12480').replace(/\D/g, ''), suf = parts[2] || '';
  const row = h('div', { class: 'row-center odo' });
  row.appendChild(h('span', { class: 'odo-side', text: pre }));
  const strips = [];
  chars(num).forEach((d, i) => {
    if ((num.length - i) % 3 === 0 && i) row.appendChild(h('span', { class: 'odo-comma', text: ',' }));
    const strip = h('div', { class: 'odo-strip' }); for (let k = 0; k < 10 * (num.length + 2); k++) strip.appendChild(h('div', { class: 'odo-d', text: k % 10 }));
    strips.push([strip, +d, i]); row.appendChild(h('div', { class: 'odo-digit' }, strip));
  });
  row.appendChild(h('span', { class: 'odo-side', text: suf }));
  root.appendChild(row);
  return loop(ctx, p.dur * 1000 + 1200, () => strips.forEach(([s, d, i]) => { s.style.transition = 'none'; s.style.transform = 'translateY(0)'; void s.offsetWidth; s.style.transition = `transform ${p.dur * (0.5 + i * 0.12)}s cubic-bezier(.2,.8,.3,1)`; s.style.transform = `translateY(-${(10 * (i + 1) + d) * 1.2}em)`; }));
};

R.headlineSwap = (root, p, ctx) => {
  const parts = String(p.text).split('|'); const label = parts[0] || '快訊', items = words(parts[1] || parts[0]);
  const wrap = h('div', { class: 'headline' }, [h('div', { class: 'hl-label', text: label }), h('div', { class: 'hl-box' })]);
  root.appendChild(wrap); const box = wrap.lastChild;
  return loop(ctx, p.dur * 1000, i => { box.innerHTML = ''; box.appendChild(h('div', { class: 'hl-item k-hl', text: pick(items, i), style: { animationDuration: p.dur + 's' } })); });
};

R.led = (root, p) => { root.appendChild(marqueeRow(rep(p.text, 8), p.dur, false, 'led')); };

R.splitHalves = (root, p) => {
  const ws = words(p.text);
  root.appendChild(bigText(ws[1] || ws[0], '', { color: 'var(--accent)' }));
  root.appendChild(bigText(ws[0], 'half top k-half-top', { animationDuration: p.dur + 's', color: 'var(--fg)' }));
  root.appendChild(bigText(ws[0], 'half bot k-half-bot', { animationDuration: p.dur + 's', color: 'var(--fg)' }));
};

R.outlineRows = (root, p) => {
  const col = h('div', { class: 'mq-stack tight' });
  for (let i = 0; i < 4; i++) { const r = marqueeRow(rep(p.text, 8), p.dur * 2, i % 2 === 1, 'outline-row k-fill', {}); r.style.animationDelay = (i * p.dur / 4) + 's'; r.style.animationDuration = p.dur + 's'; col.appendChild(r); }
  root.appendChild(col);
};

R.glitch = (root, p) => {
  root.appendChild(bigText(p.text, '', { color: 'var(--alt)' }));
  [[0, 30, 'var(--fg)'], [30, 55, 'var(--alt)'], [55, 75, 'var(--accent)'], [75, 100, 'var(--alt)']].forEach(([a, b, c], i) => root.appendChild(bigText(p.text, 'k-glitch', { clipPath: `inset(${a}% 0 ${100 - b}% 0)`, color: c, animationDuration: p.dur + 's', animationDelay: (-i * 0.37) + 's' })));
};

R.maskPattern = (root, p) => { root.appendChild(bigText(p.text, 'mask-stripes k-bgmove', { animationDuration: p.dur + 's' })); };

R.longShadow = (root, p, ctx) => {
  const t = bigText(p.text, '', { color: 'var(--alt)' }); root.appendChild(t);
  return raf(ctx, tt => { const a = (tt / p.dur) * Math.PI * 2, sh = []; for (let i = 1; i <= 40; i++) sh.push(`${(Math.cos(a) * i * 0.02).toFixed(3)}em ${(Math.sin(a) * i * 0.02).toFixed(3)}em 0 var(--accent)`); t.style.textShadow = sh.join(','); });
};

R.liquidFill = (root, p) => {
  root.appendChild(bigText(p.text, 'outline-only', {}));
  root.appendChild(bigText(p.text, 'liquid k-liquid', { animationDuration: p.dur + 's' }));
};

R.highlight = (root, p) => { root.appendChild(h('div', { class: 'hl-text' }, h('span', { class: 'hl-mark k-hlmark', text: p.text, style: { animationDuration: p.dur + 's' } }))); };

R.splitInvert = (root, p) => {
  root.appendChild(h('div', { class: 'fill', style: { background: 'var(--accent)' } }, bigText(p.text, '', { color: 'var(--bg)' })));
  root.appendChild(h('div', { class: 'fill k-wipe', style: { background: 'var(--bg)', animationDuration: p.dur + 's' } }, bigText(p.text, '', { color: 'var(--accent)' })));
};

R.echo = (root, p) => {
  for (let i = 6; i >= 0; i--) root.appendChild(bigText(p.text, 'k-echo', { animationDuration: p.dur + 's', animationDelay: (i * 0.07) + 's', '--op': i ? 0.5 - i * 0.07 : 1, filter: i ? `blur(${i * 0.01}em)` : 'none', color: i ? 'var(--accent)' : 'var(--fg)' }));
};
