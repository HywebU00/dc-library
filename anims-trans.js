/* 轉場渲染器：共用框架 + X01–X24、X41–X80
 * 每個轉場 = { out, in, under, overlay(root,p), run(ctx) }，畫面 A/B 來回切換，停留 hold 秒、轉場 dur 秒。 */
function trScreen(letter, which) {
  return h('div', { class: 'tr-screen ' + which }, [h('i', { class: 'tr-dot' }), h('span', { class: 'tr-letter', text: letter }), h('i', { class: 'tr-sq' })]);
}
/* 把一個畫面切成 n 片（clip-path），回傳片段陣列（已加到 wrap） */
function split(screen, n, axis = 'y', skew = 0) {
  const wrap = h('div', { class: 'tr-pieces' }); const arr = [];
  for (let i = 0; i < n; i++) {
    const c = screen.cloneNode(true); c.classList.add('tr-piece');
    const a = i / n * 100, b = (1 - (i + 1) / n) * 100;
    const inner = h('div', { class: 'tr-piece-inner', style: { clipPath: axis === 'y' ? `inset(${a}% 0 ${b}% 0)` : `inset(0 ${b}% 0 ${a}%)` } }, c);
    wrap.appendChild(inner); arr.push(inner);
  }
  return { wrap, arr };
}
function trans(spec) {
  return (root, p, ctx) => {
    const ws = words(p.text); const letters = [ws[0] || 'A', ws[1] || 'B'];
    root.classList.add('tr-root');
    let i = 0;
    let cur = trScreen(letters[0], 'a'); root.appendChild(cur);
    const stops = [];
    stops.push(loop(ctx, (p.dur + p.hold) * 1000, () => {
      root.querySelectorAll('.tr-ov,.tr-pieces').forEach(e => e.remove());
      const nextIdx = (i + 1) % 2; i = nextIdx;
      const nxt = trScreen(letters[nextIdx], nextIdx ? 'b' : 'a');
      const st = { root, cur, nxt, p, ctx, done: [] };
      if (spec.under) root.insertBefore(nxt, cur); else root.appendChild(nxt);
      if (spec.run) spec.run(st);
      else { if (spec.out) cur.classList.add(...spec.out.split(' ')); if (spec.in) nxt.classList.add(...spec.in.split(' ')); if (spec.overlay) spec.overlay(st); }
      stops.push(after(ctx, p.dur * 1000 + 30, () => { st.done.forEach(f => f()); root.querySelectorAll('.tr-ov,.tr-pieces').forEach(e => e.remove()); cur.remove(); nxt.className = 'tr-screen ' + (nextIdx ? 'b' : 'a'); nxt.style.cssText = ''; if (!nxt.isConnected) root.appendChild(nxt); cur = nxt; }));
    }));
    return () => stops.forEach(f => f());
  };
}
const ov = (cls, style = {}, html = '') => h('div', { class: 'tr-ov ' + cls, style, html });
const maskRun = (fn) => (st) => { const { nxt, p, ctx } = st; const t0 = performance.now(); const stop = raf(ctx, () => { const u = clamp((performance.now() - t0) / 1000 / p.dur, 0, 1); const m = fn(u); nxt.style.webkitMaskImage = m; nxt.style.maskImage = m; }); st.done.push(stop); };

/* ===== vol.1 ===== */
R.tx_colorWipe = trans({ under: true, out: 'tx-reveal-l', overlay: ({ root }) => ['var(--alt)', 'var(--accent)', '#17171a'].forEach((c, i) => root.appendChild(ov('tx-band-sweep', { background: c, animationDelay: (i * 0.1) + 's' }))) });
R.tx_diagonalWipe = trans({ in: 'tx-diag-in', overlay: ({ root }) => [0, 1, 2].forEach(i => root.appendChild(ov('tx-diag-stripe', { animationDelay: (i * 0.07) + 's', background: i % 2 ? '#17171a' : 'var(--alt)' }))) });
R.tx_multiStripe = trans({ run: ({ root, nxt, p }) => { nxt.remove(); const { wrap, arr } = split(nxt, 5, 'y'); arr.forEach((s, k) => { s.classList.add(k % 2 ? 'tx-in-right' : 'tx-in-left'); s.style.animationDelay = (k * 0.06) + 's'; }); root.appendChild(wrap); } });
R.tx_zigzagWipe = trans({ in: 'tx-zigzag-in' });
R.tx_sliceWipe = trans({ run: ({ root, nxt }) => { nxt.remove(); const { wrap, arr } = split(nxt, 4, 'x'); wrap.style.transform = 'skewX(-15deg) scaleX(1.4)'; arr.forEach((s, k) => { s.classList.add(k % 2 ? 'tx-in-up' : 'tx-in-down'); s.style.animationDelay = (k * 0.08) + 's'; }); root.appendChild(wrap); } });
R.tx_barsWipe = trans({ run: ({ root, nxt }) => { nxt.remove(); const { wrap, arr } = split(nxt, 8, 'x'); arr.forEach((s, k) => { s.classList.add('tx-grow-y'); s.style.animationDelay = (Math.abs(k - 3.5) * 0.05) + 's'; }); root.appendChild(wrap); } });
R.tx_brushWipe = trans({ under: true, run: ({ root, cur }) => { cur.classList.add('tx-brush-hide'); [0, 1, 2].forEach(i => root.appendChild(ov('tx-brush', { top: (i * 34) + '%', animationDelay: (i * 0.3) + 's', animationName: i % 2 ? 'tx-brush-rl' : 'tx-brush-lr' }))); } });
R.tx_curtain = trans({ run: ({ root, nxt }) => { nxt.remove(); const { wrap, arr } = split(nxt, 2, 'x'); arr[0].classList.add('tx-curtain-l'); arr[1].classList.add('tx-curtain-r'); root.appendChild(wrap); } });
R.tx_circleWipe = trans({ run: ({ nxt }) => { nxt.style.setProperty('--cx', rand(15, 85) + '%'); nxt.style.setProperty('--cy', rand(15, 85) + '%'); nxt.classList.add('tx-circle-in'); } });
R.tx_blockWipe = trans({ run: ({ root, nxt, p }) => { nxt.remove(); const wrap = h('div', { class: 'tr-pieces' }); const order = Array.from({ length: 18 }, (_, i) => i).sort(() => Math.random() - .5); for (let i = 0; i < 18 ; i++) { const c = nxt.cloneNode(true); const x = i % 6, y = Math.floor(i / 6); const inner = h('div', { class: 'tr-piece-inner tx-block', style: { clipPath: `inset(${y / 3 * 100}% ${(1 - (x + 1) / 6) * 100}% ${(1 - (y + 1) / 3) * 100}% ${x / 6 * 100}%)`, animationDelay: (order[i] / 18 * p.dur * 0.9) + 's' } }, c); wrap.appendChild(inner); } root.appendChild(wrap); } });
R.tx_shutter = trans({ under: true, run: ({ root, cur, p }) => { cur.classList.add('tx-hide-mid'); for (let i = 0; i < 6; i++) root.appendChild(ov('tx-blade', { transform: `rotate(${i * 60}deg)`, '--r': (i * 60) + 'deg' })); } });
R.tx_clockWipe = trans({ run: maskRun(u => `conic-gradient(#000 ${u * 360}deg, transparent 0)`) });
R.tx_diamondWipe = trans({ in: 'tx-diamond-in', overlay: ({ root }) => [1, 2].forEach(i => root.appendChild(ov('tx-diamond-ring', { animationDelay: (i * 0.12) + 's' }))) });
R.tx_starWipe = trans({ in: 'tx-star-in' });
R.tx_pinwheelWipe = trans({ run: maskRun(u => { const a = E.inOut(u) * 90, rot = u * 60; const stops = []; for (let k = 0; k < 4; k++) stops.push(`#000 ${k * 90 + rot}deg ${k * 90 + rot + a}deg, transparent ${k * 90 + rot + a}deg ${(k + 1) * 90 + rot}deg`); return `conic-gradient(from 0deg, ${stops.join(',')})`; }) });
R.tx_cornerWipe = trans({ run: ({ root, nxt }) => { nxt.remove(); const wrap = h('div', { class: 'tr-pieces' }); ['tl', 'br', 'tr', 'bl'].forEach((k, i) => { const c = nxt.cloneNode(true); wrap.appendChild(h('div', { class: 'tr-piece-inner tx-corner tx-corner-' + k, style: { animationDelay: (i >= 2 ? 0.1 : 0) + 's' } }, c)); }); root.appendChild(wrap); } });
R.tx_liquidWipe = trans({ in: 'tx-liquid-in' });
R.tx_dripWipe = trans({ run: ({ root, nxt }) => { nxt.remove(); const { wrap, arr } = split(nxt, 6, 'x'); arr.forEach((s, k) => { s.classList.add('tx-drip'); s.style.animationDuration = `calc(var(--dur) * ${(0.55 + ((k * 7) % 5) * 0.11).toFixed(2)})`; }); root.appendChild(wrap); } });
R.tx_rippleWipe = trans({ run: ({ root, nxt }) => { [0, 1, 2].forEach(i => root.appendChild(ov('tx-ripple-ring', { animationDelay: (i * 0.15) + 's' }))); nxt.style.setProperty('--cx', '50%'); nxt.style.setProperty('--cy', '50%'); nxt.classList.add('tx-circle-in'); nxt.style.animationDelay = '0.3s'; } });
R.tx_textWipe = trans({ run: ({ cur, nxt }) => { cur.querySelector('.tr-letter').classList.add('tx-letter-grow'); cur.querySelector('.tr-letter').style.color = getComputedStyle(nxt).backgroundColor; nxt.classList.add('tx-fade-in-late'); } });
R.tx_impactFlash = trans({ run: ({ root, cur, nxt }) => { cur.classList.add('tx-squash-out'); nxt.classList.add('tx-shake-in'); root.appendChild(ov('tx-flash')); root.appendChild(ov('tx-shock-ring')); } });
R.tx_waveSplit = trans({ in: 'tx-wave-down' });
R.tx_zigzagSplit = trans({ in: 'tx-zigzag-down' });
R.tx_circleSplit = trans({ run: ({ root, nxt }) => { nxt.classList.add('tx-fade-in-late'); root.appendChild(ov('tx-halfcircle l', { background: 'var(--c-b)' })); root.appendChild(ov('tx-halfcircle r', { background: 'var(--c-b)' })); } });

/* ===== vol.2 ===== */
R.tx_whipPan = trans({ out: 'tx-whip-out', in: 'tx-whip-in' });
R.tx_zoomBurst = trans({ out: 'tx-zoom-out-big', in: 'tx-zoom-settle', overlay: ({ root }) => root.appendChild(ov('tx-burst-lines')) });
R.tx_spinZoom = trans({ out: 'tx-spin-out', in: 'tx-spin-in' });
R.tx_glitchJump = trans({ run: ({ root, cur, nxt }) => { nxt.classList.add('tx-cut-late', 'tx-glitch-settle'); cur.classList.add('tx-cut-early'); for (let i = 0; i < 5; i++) { const c = cur.cloneNode(true); root.appendChild(h('div', { class: 'tr-ov tx-glitch-slice', style: { clipPath: `inset(${i * 20}% 0 ${80 - i * 20}% 0)`, animationDelay: (-i * 0.07) + 's', filter: i % 2 ? 'hue-rotate(90deg)' : 'none' } }, c)); } root.appendChild(ov('tx-noise')); } });
R.tx_flashCut = trans({ under: true, run: ({ root, cur }) => { cur.classList.add('tx-cut-early'); root.appendChild(ov('tx-flash-long')); } });
R.tx_shakeCut = trans({ run: ({ cur, nxt }) => { cur.classList.add('tx-shake-out'); nxt.classList.add('tx-cut-late', 'tx-shake-in'); } });
R.tx_cubeRotate = trans({ run: ({ root, cur, nxt }) => { root.classList.add('tr-3d'); cur.classList.add('tx-cube-out'); nxt.classList.add('tx-cube-in'); } });
R.tx_cardFlip = trans({ run: ({ root, cur, nxt }) => { root.classList.add('tr-3d'); cur.classList.add('tx-flip-out'); nxt.classList.add('tx-flip-in'); } });
R.tx_push = trans({ out: 'tx-push-out', in: 'tx-in-right' });
R.tx_slideOver = trans({ in: 'tx-in-top shadow' });
R.tx_slideReveal = trans({ under: true, out: 'tx-reveal-l' });
R.tx_elasticSlide = trans({ out: 'tx-push-out', in: 'tx-in-elastic' });
R.tx_parallaxSlide = trans({ out: 'tx-parallax-out', in: 'tx-in-right' });
R.tx_stackCards = trans({ out: 'tx-stack-back', in: 'tx-in-bottom card' });
R.tx_rollOver = trans({ run: ({ root, cur, nxt }) => { root.classList.add('tr-3d'); cur.classList.add('tx-roll-out'); nxt.classList.add('tx-roll-in'); } });
R.tx_barnDoor = trans({ under: true, run: ({ root, cur }) => { cur.remove(); const { wrap, arr } = split(cur, 2, 'x'); arr[0].classList.add('tx-door-l'); arr[1].classList.add('tx-door-r'); root.appendChild(wrap); } });
R.tx_zoomIn = trans({ out: 'tx-zoomin-out', in: 'tx-fade-in' });
R.tx_zoomOut = trans({ out: 'tx-zoomout-out', in: 'tx-zoom-settle' });
R.tx_blurDissolve = trans({ out: 'tx-blur-out', in: 'tx-blur-in' });
R.tx_crossZoom = trans({ out: 'tx-crosszoom-out', in: 'tx-crosszoom-in' });
R.tx_spinBlur = trans({ out: 'tx-spinblur-out', in: 'tx-spinblur-in' });
R.tx_defocus = trans({ out: 'tx-defocus-out', in: 'tx-defocus-in' });
R.tx_motionSmear = trans({ out: 'tx-smear-out', in: 'tx-smear-in' });
R.tx_dropZoom = trans({ out: 'tx-drop-out', in: 'tx-drop-in' });
R.tx_lightLeak = trans({ out: 'tx-fade-out-mid', in: 'tx-fade-in-mid', overlay: ({ root }) => root.appendChild(ov('tx-leak')) });
R.tx_dipWhite = trans({ out: 'tx-fade-out-half', in: 'tx-fade-in-half', overlay: ({ root }) => root.appendChild(ov('tx-dip', { background: '#fff' })) });
R.tx_dipBlack = trans({ out: 'tx-fade-out-half', in: 'tx-fade-in-half', overlay: ({ root }) => root.appendChild(ov('tx-dip', { background: '#000' })) });
R.tx_filmBurn = trans({ out: 'tx-fade-out-mid', in: 'tx-fade-in-mid', overlay: ({ root }) => root.appendChild(ov('tx-burn')) });
R.tx_lensFlare = trans({ run: ({ root, cur, nxt }) => { cur.classList.add('tx-cut-mid'); nxt.classList.add('tx-cut-late-mid'); root.appendChild(ov('tx-flare')); } });
R.tx_vhs = trans({ run: ({ root, cur, nxt }) => { cur.classList.add('tx-vhs-jitter', 'tx-cut-early7'); nxt.classList.add('tx-cut-late7', 'tx-vhs-settle'); root.appendChild(ov('tx-vhs-noise')); } });
R.tx_flicker = trans({ run: ({ cur, nxt }) => { nxt.classList.add('tx-flicker-in'); } });
R.tx_iris = trans({ run: ({ root, cur, nxt }) => { root.appendChild(ov('tx-black-under')); root.insertBefore(root.lastChild, cur); cur.classList.add('tx-iris-out'); nxt.classList.add('tx-iris-in'); } });
R.tx_pageCurl = trans({ under: true, run: ({ root, cur }) => { root.classList.add('tr-3d'); cur.classList.add('tx-curl'); } });
R.tx_shatter = trans({ under: true, run: ({ root, cur }) => { cur.remove(); const wrap = h('div', { class: 'tr-pieces' }); const polys = ['0 0,45% 0,30% 55%,0 40%', '45% 0,100% 0,100% 30%,60% 45%,30% 55%', '0 40%,30% 55%,20% 100%,0 100%', '30% 55%,60% 45%,70% 100%,20% 100%', '60% 45%,100% 30%,100% 100%,70% 100%']; polys.forEach((pg, i) => { const c = cur.cloneNode(true); wrap.appendChild(h('div', { class: 'tr-piece-inner tx-shard', style: { clipPath: `polygon(${pg})`, animationDelay: (0.1 + i * 0.05) + 's', '--rz': (rand(-25, 25)) + 'deg', '--dx': rand(-15, 15) + '%' } }, c)); }); root.appendChild(wrap); root.appendChild(ov('tx-cracks', {}, '<svg viewBox="0 0 200 100" preserveAspectRatio="none" width="100%" height="100%"><path d="M90 0 L60 55 L0 40 M60 55 L40 100 M90 0 L120 45 L200 30 M120 45 L140 100" fill="none" stroke="#fff" stroke-width="1"/></svg>')); } });
R.tx_paperTear = trans({ under: true, run: ({ root, cur }) => { cur.remove(); const wrap = h('div', { class: 'tr-pieces' }); const tear = '52% 0,48% 15%,54% 30%,47% 45%,53% 60%,46% 75%,52% 90%,49% 100%'; const l = cur.cloneNode(true), r = cur.cloneNode(true); wrap.appendChild(h('div', { class: 'tr-piece-inner tx-tear-l', style: { clipPath: `polygon(0 0,${tear},0 100%)` } }, l)); wrap.appendChild(h('div', { class: 'tr-piece-inner tx-tear-r', style: { clipPath: `polygon(100% 0,${tear.split(',').reverse().join(',')},100% 100%)` } }, r)); root.appendChild(wrap); } });
R.tx_dominoFlip = trans({ run: ({ root, cur, nxt }) => { root.classList.add('tr-3d'); cur.remove(); nxt.remove(); const a = split(cur, 8, 'x'), b = split(nxt, 8, 'x'); a.arr.forEach((s, k) => { s.classList.add('tx-domino-out'); s.style.animationDelay = (k * 0.06) + 's'; }); b.arr.forEach((s, k) => { s.classList.add('tx-domino-in'); s.style.animationDelay = (k * 0.06) + 's'; }); root.appendChild(a.wrap); root.appendChild(b.wrap); } });
R.tx_rollUp = trans({ under: true, run: ({ root, cur }) => { root.classList.add('tr-3d'); cur.remove(); const { wrap, arr } = split(cur, 6, 'y'); arr.forEach((s, k) => { s.classList.add('tx-blind'); s.style.animationDelay = (k * 0.05) + 's'; s.style.transformOrigin = `50% ${k / 6 * 100}%`; }); root.appendChild(wrap); } });
R.tx_squeezeLine = trans({ out: 'tx-squeeze-out', in: 'tx-squeeze-in', overlay: ({ root }) => root.appendChild(ov('tx-hline')) });
R.tx_tvOff = trans({ out: 'tx-tv-out', in: 'tx-tv-in', overlay: ({ root }) => root.appendChild(ov('tx-black-under tx-blackbg')) });
R.tx_distortWarp = trans({ out: 'tx-warp-out', in: 'tx-warp-in' });
