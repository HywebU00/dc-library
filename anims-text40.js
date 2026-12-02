/* 第九批渲染器：文字演出 40 選（W01–W40；stage10.css，前綴 tw-）。沿用 anims-open.js 的 OP()。 */
const TWT = (inner, cls = '', style = '') => `<div class="tw-t ${cls}" style="${style}">${inner}</div>`;
const twChars = (text, f) => chars(text).map((c, i, a) => `<span class="c" style="--i:${i};${f ? f(i, a.length) : ''}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('');

R.tw_lightning = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-ls'); op.innerHTML = `<i class="flash"></i><svg class="bolt" viewBox="0 0 40 100" preserveAspectRatio="none"><polyline points="24,0 14,42 26,46 12,100"/></svg>${TWT(esc(p.text))}`; });
R.tw_laser = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-lc'); op.innerHTML = `<div class="tw-half t">${TWT(esc(p.text))}</div><div class="tw-half b">${TWT(esc(p.text))}</div><i class="beam"></i>`; });
R.tw_coin = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-coin'); op.innerHTML = TWT(twChars(p.text, i => i % 2 ? '' : 'color:var(--accent)')); });
R.tw_explode = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-ex'); op.innerHTML = TWT(twChars(p.text, i => `--x:${rnd(-5, 5)}em;--y:${rnd(-3, 3)}em;--r:${rnd(-200, 200)}deg;${i % 2 ? 'color:var(--accent)' : ''}`)); });
R.tw_disintegrate = (root, p, ctx) => OP(root, ctx, p.dur, op => {
  op.classList.add('tw-di'); const cs = chars(p.text);
  op.innerHTML = TWT(cs.map((c, i) => `<span class="c" style="--i:${i}">${esc(c)}${Array.from({ length: 6 }, () => `<b style="--x:${rnd(0.3, 1.6)}em;--y:${rnd(-1.4, -0.2)}em;left:${rnd(10, 80)}%;top:${rnd(10, 80)}%;${Math.random() < .4 ? 'background:var(--accent)' : ''}"></b>`).join('')}</span>`).join(''));
});
R.tw_heartbeat = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-hb'); op.innerHTML = `<i class="tw-ring"></i><i class="tw-ring r2"></i>${TWT(esc(p.text))}`; });
R.tw_kaleido = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-ka'); op.innerHTML = `<div class="wheel">${Array.from({ length: 12 }, (_, i) => `<span style="--a:${i * 30}deg;${i % 2 ? 'color:var(--accent)' : ''}">${esc(chars(p.text)[0] || '花')}</span>`).join('')}</div>`; });
R.tw_slam = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-sl'); const ws = words(p.text), step = p.dur / Math.max(1, ws.length); op.innerHTML = ws.map((w, i) => TWT(esc(w), 'n', `--d:${(i * step).toFixed(2)}s;--s:${step.toFixed(2)}s;${i === ws.length - 1 ? 'color:var(--accent)' : ''}`)).join(''); });
R.tw_wave = (root, p, ctx) => OP(root, ctx, p.dur * 4, op => { op.classList.add('tw-wv'); op.innerHTML = TWT(twChars(p.text, i => i % 2 ? '' : 'color:var(--accent)')); });
R.tw_rain = (root, p, ctx) => OP(root, ctx, p.dur * 3, op => {
  op.classList.add('tw-rn'); const s = esc(chars(p.text).join('\n'));
  op.innerHTML = Array.from({ length: 12 }, (_, i) => `<div class="col ${i % 4 === 1 ? 'ac' : ''}" style="left:${i * 8.4 + 1}%;--t:${(p.dur * (1 + (i * 37 % 10) / 16)).toFixed(2)}s;--o:${-(i * 1.3 % 3).toFixed(2)}s"><pre>${s}\n${s}</pre></div>`).join('');
});
R.tw_magnifier = (root, p, ctx) => OP(root, ctx, p.dur * 2, op => { op.classList.add('tw-mg'); op.innerHTML = `${TWT(esc(p.text), 'base')}<div class="lens"><div class="in">${TWT(esc(p.text))}</div></div><i class="handle"></i>`; });
R.tw_domino = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-dm'); op.innerHTML = `<div style="position:relative">${TWT(twChars(p.text))}<i class="floor"></i></div>`; });
R.tw_gradflow = (root, p, ctx) => OP(root, ctx, p.dur * 3, op => { op.classList.add('tw-gf'); op.innerHTML = TWT(esc(p.text)); });
R.tw_circle = (root, p, ctx) => OP(root, ctx, p.dur * 2, op => {
  op.classList.add('tw-cr'); const t = esc(p.text.repeat(Math.max(1, Math.ceil(24 / chars(p.text).length))));
  op.innerHTML = `<svg viewBox="-100 -100 200 200"><defs><path id="twc1" d="M0,-80 a80,80 0 1,1 -0.1,0"/><path id="twc2" d="M0,-52 a52,52 0 1,1 -0.1,0"/></defs><g class="o"><text><textPath href="#twc1" textLength="500">${t}</textPath></text></g><g class="i"><text><textPath href="#twc2" textLength="325">${t}</textPath></text></g></svg>`;
});
R.tw_reflection = (root, p, ctx) => OP(root, ctx, p.dur * 3, op => { op.classList.add('tw-rf'); op.innerHTML = `<div class="wrap">${TWT(esc(p.text), 'top')}<i class="line"></i>${TWT(esc(p.text), 'ref')}</div>`; });
R.tw_letterBounce = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-lb'); const n = chars(p.text).length; op.innerHTML = TWT(twChars(p.text, i => `--d:${(i * p.dur / n).toFixed(2)}s;--s:${(p.dur / n * 1.1).toFixed(2)}s`)); });
R.tw_flag = (root, p, ctx) => OP(root, ctx, p.dur * 4, op => { op.classList.add('tw-fl'); op.innerHTML = `<i class="pole"></i>${TWT(twChars(p.text, i => i === 0 ? 'color:var(--accent)' : ''))}`; });
R.tw_gravity = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-gv'); op.innerHTML = TWT(twChars(p.text)); });
R.tw_magnet = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-mn'); const cs = chars(p.text), m = (cs.length - 1) / 2; op.innerHTML = TWT(twChars(p.text, (i, n) => `--x:${((i - m) * 1.6).toFixed(2)}em;${i >= n - 2 ? 'color:var(--accent)' : ''}`)); });
R.tw_pulseGrid = (root, p, ctx) => OP(root, ctx, p.dur * 3, op => {
  op.classList.add('tw-pg'); const c = esc(chars(p.text)[0] || '動');
  op.innerHTML = `<div class="g">${Array.from({ length: 36 }, (_, i) => { const x = i % 9 - 4, y = Math.floor(i / 9) - 1.5; return `<span style="--d:${(Math.hypot(x, y * 1.6) * 0.12).toFixed(2)}s">${c}</span>`; }).join('')}</div>`;
});
R.tw_fan = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-fan'); const c = esc(chars(p.text)[0] || '扇'); op.innerHTML = `<div class="fan">${[-3, -2, -1, 0, 1, 2, 3].map(k => `<span style="--a:${k * 20}deg;${k === 0 ? 'opacity:1;color:var(--accent);z-index:2' : ''}">${c}</span>`).join('')}</div>`; });
R.tw_karaoke = (root, p, ctx) => OP(root, ctx, p.dur, op => {
  op.classList.add('tw-kk'); const n = chars(p.text).length, step = Math.min(0.38, (p.dur - 0.8) / n), fs = Math.min(2.4, 13 / n).toFixed(2);
  op.innerHTML = `<div style="position:relative;font-size:${fs}em">${TWT(twChars(p.text, i => `--d:${(i * step + 0.15).toFixed(2)}s`))}<i class="ball" style="--n:${n};--s:${step.toFixed(2)}s"></i></div>`;
});
R.tw_swing = (root, p, ctx) => OP(root, ctx, p.dur * 4, op => { op.classList.add('tw-sw'); op.innerHTML = TWT(twChars(p.text, i => `--d:${(-i * 0.21).toFixed(2)}s`)); });
R.tw_pixel = (root, p, ctx) => OP(root, ctx, p.dur, op => {
  op.classList.add('tw-px'); const cells = Array.from({ length: 64 }, (_, i) => `<i style="--a:${rnd(0, 0.8)}s;--b:${rnd(1.1, 1.9)}s;${Math.random() < .15 ? 'background:var(--accent)' : ''}"></i>`).join('');
  op.innerHTML = `<div class="box">${TWT(esc(p.text))}<div class="cells">${cells}</div></div>`;
});
R.tw_rotWords = (root, p, ctx) => {
  const ws = words(p.text); let k = 0;
  root.innerHTML = `<div class="op tw-rw"><svg class="tw-rring" viewBox="-100 -100 200 200"><defs><path id="twrw" d="M0,-82 a82,82 0 1,1 -0.1,0"/></defs><text><textPath href="#twrw" textLength="510" lengthAdjust="spacingAndGlyphs">${esc(ws.join(' · ').toUpperCase() + ' · ').repeat(3)}</textPath></text></svg><div class="box"><span class="w">${esc(ws[0] || '')}</span></div></div>`;
  const w = root.querySelector('.w');
  return loop(ctx, (p.dur + 0.4) * 1000, () => { w.textContent = ws[k++ % ws.length] || ''; w.style.animation = 'none'; void w.offsetWidth; w.style.animation = ''; });
};
R.tw_dash = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-ds'); op.innerHTML = `${[18, 34, 62, 78].map((t, i) => `<i class="sp" style="top:${t}%;--d:${0.05 + i * 0.05}s"></i>`).join('')}<div class="run">${[4, 3, 2, 1].map(k => TWT(esc(p.text), 'ghost', `--k:${k}`)).join('')}${TWT(esc(p.text))}</div>`; });
R.tw_checker = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-ck'); const c = esc(chars(p.text)[0] || '翻'); op.innerHTML = `<div class="g">${Array.from({ length: 40 }, (_, i) => { const x = i % 10, y = Math.floor(i / 10); return `<span class="${(x + y) % 2 ? 'd' : ''}" style="--d:${((x + y) * 0.06).toFixed(2)}s"><b>${c}</b><b class="bk">${c}</b></span>`; }).join('')}</div>`; });
R.tw_roller = (root, p, ctx) => {
  /* ∞ 形（雙紐線）軌道：x = a·cos t /(1+sin²t)，y = a·sin t·cos t /(1+sin²t)，單位 em */
  const a = 6.2, pt = t => { const s = Math.sin(t), c = Math.cos(t), d = 1 + s * s; return [a * c / d, a * s * c / d * 1.15]; };
  const pts = Array.from({ length: 121 }, (_, k) => pt(k / 120 * Math.PI * 2)).map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
  const cs = chars(p.text);
  root.innerHTML = `<div class="op tw-ro"><svg class="track" viewBox="-7 -3 14 6"><polyline points="${pts}"/></svg>${cs.map((c, i) => `<span class="c" style="${i === 0 ? 'color:var(--accent)' : ''}">${esc(c)}</span>`).join('')}</div>`;
  const els = [...root.querySelectorAll(".tw-ro .c")], gap = 0.3;
  return raf(ctx, t => { els.forEach((el, i) => { const u = t / p.dur * Math.PI * 2 - i * gap, [x, y] = pt(u), [x2, y2] = pt(u + 0.01); el.style.transform = `translate(${x.toFixed(3)}em,${y.toFixed(3)}em) rotate(${Math.atan2(y2 - y, x2 - x).toFixed(3)}rad)`; }); });
};
R.tw_shuffle = (root, p, ctx) => OP(root, ctx, p.dur, op => {
  op.classList.add('tw-sh'); const cs = chars(p.text), n = cs.length;
  const perm = () => { const a = cs.map((_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const P1 = perm(), P2 = perm(), P3 = perm();
  op.innerHTML = TWT(cs.map((c, i) => `<span class="c" style="--p1:${P1[i] - i}em;--p2:${P2[i] - i}em;--p3:${P3[i] - i}em;--r1:${rnd(-10, 10)}deg;--r2:${rnd(-10, 10)}deg">${esc(c)}</span>`).join(''), 'mono');
});
R.tw_jitter = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-jt'); op.innerHTML = TWT(esc(p.text)); });
R.tw_stretchWave = (root, p, ctx) => OP(root, ctx, p.dur * 3, op => { op.classList.add('tw-swv'); op.innerHTML = TWT(twChars(p.text, (i, n) => i === n - 1 ? 'color:var(--accent)' : '')); });
R.tw_ink = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-ik'); op.innerHTML = TWT(twChars(p.text)); });
R.tw_mosaic = (root, p, ctx) => OP(root, ctx, p.dur, op => {
  op.classList.add('tw-mo'); const cs = chars(p.text.replace(/\s/g, '')).slice(0, 8), F = ['"Noto Sans TC",sans-serif;font-weight:900', 'serif;font-weight:700', 'monospace;font-weight:700', '"Noto Sans TC",sans-serif;font-weight:300', 'cursive;font-weight:400', 'sans-serif;font-weight:900;font-style:italic', 'serif;font-weight:300', 'sans-serif;font-weight:500;letter-spacing:.1em'];
  op.innerHTML = `<div class="g">${cs.map((c, i) => `<span style="font-family:${F[i]};--d:${(i * p.dur / 8).toFixed(2)}s">${esc(c)}</span>`).join('')}</div>`;
});
R.tw_crumble = (root, p, ctx) => OP(root, ctx, p.dur, op => { op.classList.add('tw-cb'); op.innerHTML = TWT(twChars(p.text, () => `--r:${rnd(-8, 8)}deg;--r2:${rnd(-120, 120)}deg`)); });
R.tw_float = (root, p, ctx) => OP(root, ctx, p.dur * 4, op => { op.classList.add('tw-fd'); op.innerHTML = TWT(twChars(p.text, i => `--t:${(p.dur * (0.85 + (i * 7 % 5) * 0.12)).toFixed(2)}s;--o:${(-i * 0.7).toFixed(2)}s`)); });
