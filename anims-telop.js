/* 第十批渲染器：テロップデザイン 40 選（C01–C40；stage11.css，前綴 tl-）。沿用 anims-open.js 的 OP()。 */
const TLT = (inner, cls = '', style = '') => `<div class="tl-t ${cls}" style="${style}">${inner}</div>`;
const tlChars = (text, f) => chars(text).map((c, i, a) => `<span class="c" style="--i:${i};${f ? f(i, a.length) : ''}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('');
const tlFit = (text, base = 2.6, max = 7) => { const n = chars(text).reduce((s, c) => s + (/[\x00-\xff]/.test(c) ? 0.55 : 1), 0); return Math.min(base, (max * 2) / Math.max(1, n) * 0.9).toFixed(2); };

/* VARIETY */
R.tl_outlinePop = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-op'); op.innerHTML = TLT(esc(p.text), 'pop', `font-size:${tlFit(p.text, 2.4)}em`); });
R.tl_doubleStroke = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-ds'); op.innerHTML = TLT(esc(p.text), 'ds', `font-size:${tlFit(p.text, 3)}em`); });
R.tl_gradImpact = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-gi'); op.innerHTML = `<div class="wrap">${TLT(esc(p.text), 'shadow', `font-size:${tlFit(p.text, 3.2)}em`)}${TLT(esc(p.text), 'grad', `font-size:${tlFit(p.text, 3.2)}em`)}</div>`; });
R.tl_sticker = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-st'); op.innerHTML = `<div class="stk">${TLT(esc(p.text), '', `font-size:${tlFit(p.text, 1.8, 6)}em`)}<i class="tl-tape"></i></div>`; });
R.tl_shake = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-sk'); op.innerHTML = TLT(esc(p.text), 'pop', `font-size:${tlFit(p.text, 2.6)}em`); });
R.tl_burst = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-bb'); op.innerHTML = `<div class="tl-star"></div>${TLT(esc(p.text), 'pop', `font-size:${tlFit(p.text, 2, 3)}em`)}`; });
R.tl_colorBlock = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-cb'); const [a, b] = words(p.text); op.innerHTML = `<div class="blk"><span class="l1">${esc(a || '')}</span><br><span class="l2">${esc(b || '')}</span></div>`; });
R.tl_popNumber = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-pn'); const [pre, num, suf, note] = words(p.text); op.innerHTML = `<div class="row"><span class="pre">${esc(pre || '')}</span><span class="num">${esc(num || '1')}</span><span class="suf">${esc(suf || '')}</span><span class="note">${esc(note || '')}</span></div>`; });

/* LABEL & BAR */
R.tl_lowerThird = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-lt'); const [n, r] = words(p.text); op.innerHTML = `<div class="lt"><i class="bar"></i><div class="txt"><div class="name">${esc(n || '')}</div><div class="role">${esc(r || '')}</div></div></div>`; });
R.tl_tape = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-tp'); op.innerHTML = `<div class="tl-tape">${TLT(esc(p.text), '', `font-size:${tlFit(p.text, 1.8, 6)}em`)}</div>`; });
R.tl_ribbon = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-rb'); op.innerHTML = `<div class="rib"><i class="end l"></i><i class="end r"></i><div class="body">${TLT(esc(p.text), '', `font-size:${tlFit(p.text, 1.8, 6)}em`)}</div></div>`; });
R.tl_sideTab = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-sd'); op.innerHTML = `<div class="sd"><div class="tab">NEWS</div><div class="strip">${TLT(esc(p.text), '', 'font-size:1.3em')}</div></div>`; });
R.tl_caution = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-ca'); op.innerHTML = `<div class="band"><i class="tl-stripes"></i><div class="lab">${TLT(esc(p.text), '', `font-size:${tlFit(p.text, 1.7, 5)}em`)}</div></div>`; });
R.tl_speech = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-sp'); op.innerHTML = `<div class="bub">${TLT(tlChars(p.text), '', `font-size:${tlFit(p.text, 1.6, 5)}em`)}</div>`; });
R.tl_thought = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-th'); op.innerHTML = `<div class="cl"><i class="d d1"></i><i class="d d2"></i><i class="d d3"></i><div class="tl-cloud"><i class="bump b1"></i><i class="bump b2"></i><i class="bump b3"></i>${TLT(esc(p.text), '', `font-size:${tlFit(p.text, 1.6, 5)}em`)}</div></div>`; });

/* SUBTITLE：字幕放在畫面下方，背景用簡單的「影片畫面」示意 */
const tlScene = () => `<div class="tl-scene"><i class="sun"></i><i class="hill h1"></i><i class="hill h2"></i></div>`;
const SUB = (cls, inner) => (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-sub', cls); op.innerHTML = tlScene() + `<div class="cap">${inner(p)}</div>`; });
R.tl_subClean = SUB('s-clean', p => TLT(esc(p.text)));
R.tl_subBox = SUB('s-box', p => `<div class="box">${TLT(esc(p.text))}</div>`);
R.tl_subYellow = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-sub', 's-yel'); op.innerHTML = tlScene() + `<i class="lb t"></i><i class="lb b"></i><div class="cap">${TLT(esc(p.text))}</div>`; });
R.tl_karaoke = SUB('s-kara', p => `<div class="kw">${TLT(esc(p.text), 'base')}${TLT(esc(p.text), 'kfill')}</div>`);
R.tl_subType = (root, p, ctx) => OP(root, ctx, p.dur, op => {
  op.classList.add('tl-sub', 's-type'); op.innerHTML = tlScene() + `<div class="cap"><div class="box">${TLT('<span class="tx"></span><i class="cur"></i>')}</div></div>`;
  const tx = op.querySelector('.tx'), cs = chars(p.text); let i = 0; const iv = setInterval(() => { if (!op.isConnected || i >= cs.length) return clearInterval(iv); tx.textContent = cs.slice(0, ++i).join(''); }, 70);
});
R.tl_wordPop = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-sub', 's-word'); const ws = words(p.text), s = p.dur / Math.max(1, ws.length); op.innerHTML = tlScene() + `<div class="cap">${TLT(ws.map((w, i) => `<span class="w" style="--d:${(i * s).toFixed(2)}s;--s:${s.toFixed(2)}s">${esc(w)}</span>`).join(''))}</div>`; });
R.tl_twoTone = SUB('s-two', p => { const [a, b, c] = words(p.text); return TLT(`${esc(a || '')}<span class="key">${esc(b || '')}</span>${esc(c || '')}`); });
R.tl_subGrad = SUB('s-grad', p => TLT(esc(p.text)));

/* NEON & GRAPHIC */
R.tl_neon = (root, p, ctx) => OP(root, ctx, p.dur * 2, op => { op.classList.add('tl-ne'); op.innerHTML = TLT(esc(p.text), '', `font-size:${tlFit(p.text, 3)}em`); });
R.tl_glitch = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-gl'); const t = esc(p.text), fs = `font-size:${tlFit(p.text, 2.6)}em`; op.innerHTML = `<div class="g">${TLT(t, 'r', fs)}${TLT(t, 'c', fs)}${TLT(t, 'm', fs)}</div>`; });
R.tl_pixel = (root, p, ctx) => OP(root, ctx, p.dur, op => {
  op.classList.add('tl-px'); op.innerHTML = TLT('<span class="tx"></span><i class="cur"></i>', '', `font-size:${tlFit(p.text, 1.9, 6.5)}em`);
  const tx = op.querySelector('.tx'), cs = chars(p.text); let i = 0; const iv = setInterval(() => { if (!op.isConnected || i >= cs.length) return clearInterval(iv); tx.textContent = cs.slice(0, ++i).join(''); }, 100);
});
R.tl_chrome = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-cr'); op.innerHTML = `<div class="wrap">${TLT(esc(p.text), 'metal', `font-size:${tlFit(p.text, 3)}em`)}${TLT(esc(p.text), 'shine', `font-size:${tlFit(p.text, 3)}em`)}</div>`; });
R.tl_gold = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-gd'); op.innerHTML = `${[[22, 30, 0], [76, 26, .8], [70, 72, 1.5], [26, 70, 2.1]].map(([x, y, d]) => `<i class="tl-spark" style="left:${x}%;top:${y}%;--d:${d}s"></i>`).join('')}<div class="wrap">${TLT(esc(p.text), 'tl-gold', `font-size:${tlFit(p.text, 3.4)}em`)}${TLT(esc(p.text), 'shine', `font-size:${tlFit(p.text, 3.4)}em`)}</div>`; });
R.tl_block3d = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-b3'); op.innerHTML = TLT(esc(p.text), '', `font-size:${tlFit(p.text, 2.8)}em`); });
R.tl_outlineDraw = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-od'); const ff = getComputedStyle(root).fontFamily.replace(/"/g, ''); op.innerHTML = `<svg viewBox="0 0 320 120"><text class="st" x="160" y="62" text-anchor="middle" dominant-baseline="central" font-family="${ff}">${esc(p.text)}</text><text class="fi" x="160" y="62" text-anchor="middle" dominant-baseline="central" font-family="${ff}">${esc(p.text)}</text></svg>`; });
R.tl_spotlight = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-sl'); const cs = chars(p.text), k = Math.max(0, cs.length - 3); op.innerHTML = `<div class="wrap">${TLT(esc(p.text), 'dim', `font-size:${tlFit(p.text, 2.4)}em`)}${TLT(tlChars(p.text, i => i >= k ? 'color:var(--accent)' : ''), 'lit', `font-size:${tlFit(p.text, 2.4)}em`)}</div>`; });

/* ELEGANT */
R.tl_mincho = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-mc'); op.innerHTML = `<div class="wrap"><i class="ln"></i>${TLT(esc(p.text), 'serif')}<i class="ln"></i></div>`; });
R.tl_vertical = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-vt'); op.innerHTML = `<div class="wrap">${TLT(tlChars(p.text), 'serif v')}<i class="seal">印</i></div>`; });
R.tl_hanko = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-hk'); const cs = chars(p.text).slice(0, 4); op.innerHTML = `<i class="ink"></i><div class="seal ${cs.length > 2 ? 'four' : ''}">${cs.map(c => `<b>${esc(c)}</b>`).join('')}</div>`; });
R.tl_fadeElegant = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-fe'); op.innerHTML = TLT(esc(p.text), 'serif'); });
R.tl_underline = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-ul'); const [a, b] = words(p.text); op.innerHTML = `<div class="wrap"><div class="mask">${TLT(esc(a || ''), 'serif')}</div><i class="ln"></i><div class="sub">${esc(b || '')}</div></div>`; });
R.tl_corner = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-cn'); op.innerHTML = `<div class="frame">${['tl', 'tr', 'bl', 'br'].map(c => `<i class="k ${c}"></i>`).join('')}${TLT(esc(p.text), '', `font-size:${tlFit(p.text, 2.4, 5)}em`)}</div>`; });
R.tl_chapter = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-ch'); const [n, c, t] = words(p.text); op.innerHTML = `<div class="tl-card"><div class="no">${esc(n || '')}</div><div class="cn">${esc(c || '')}</div><div class="tt serif">${esc(t || '')}</div></div>`; });
R.tl_credit = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tl-ec'); const rows = words(p.text).map(r => r.split('|')); const list = rows.map(([a, b]) => `<div class="r"><span class="a">${esc(a || '')}</span><span class="b">${esc(b || '')}</span></div>`).join(''); op.innerHTML = `<div class="roll"><div class="in">${list}</div></div>`; });
