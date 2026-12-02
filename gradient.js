/* 漸層分頁：產生 CSS 漸層（線性／放射／錐形／網格／流動），可拖曳色點，輸出 CSS、提示詞與 PNG */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const TYPES = [['linear', '線性'], ['radial', '放射'], ['conic', '錐形'], ['mesh', '網格'], ['flow', '流動（動畫）']];
  const RATIOS = [['16/9', '16:9'], ['4/3', '4:3'], ['1/1', '1:1'], ['3/4', '3:4'], ['9/16', '9:16'], ['21/9', '21:9']];
  const TEXTURES = [['none', '無'], ['grain', '顆粒'], ['lines', '細線'], ['dots', '網點'], ['glass', '霧面']];
  const PRESETS = [
    ['晨霧', ['#dfe7fd', '#b6ccfe', '#f8e1ff', '#ffffff']], ['海岸', ['#0f4c81', '#3fb0ac', '#f6f1d1']], ['夕照', ['#ff7a45', '#ff4d6d', '#5b2a86']],
    ['青瓷', ['#1b4332', '#52b788', '#d8f3dc']], ['霓虹', ['#0d0221', '#ff2a6d', '#05d9e8']], ['琥珀', ['#3d1c02', '#c9772e', '#f5e0b7']],
    ['政府藍', ['#0156a2', '#326dc7', '#cfe5fc']], ['櫻', ['#fde2e4', '#f7a1b5', '#9d4edd']], ['墨', ['#111111', '#444444', '#9a9a9a']],
    ['薄荷', ['#e0fbfc', '#98f5e1', '#3457e0']], ['熔岩', ['#1a0000', '#8b0000', '#ff6b00', '#ffd166']], ['極光', ['#001219', '#0a9396', '#94d2bd', '#e9d8a6']],
  ];
  const state = { type: 'mesh', colors: ['#3457e0', '#9b7dff', '#f25ca2', '#f4f0e6'], angle: 135, cx: 50, cy: 50, scale: 60, soft: 60, texture: 'grain', ratio: '16/9', speed: 1, text: '', textColor: '#ffffff', textSize: 10, spots: [] };
  let t = 0, rafId = null;

  const rnd = (a, b) => a + Math.random() * (b - a);
  const hex = () => '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
  function ensureSpots() { while (state.spots.length < state.colors.length) state.spots.push({ x: rnd(10, 90), y: rnd(10, 90), ph: rnd(0, 6.28), r: rnd(.6, 1.2) }); state.spots.length = state.colors.length; }
  function spotPos(i, time) { const s = state.spots[i]; if (state.type !== 'flow' || time == null) return [s.x, s.y]; const a = 14 * state.speed; return [s.x + Math.sin(time * .35 * s.r + s.ph) * a, s.y + Math.cos(time * .28 * s.r + s.ph * 1.3) * a]; }

  function cssBackground(time) {
    const c = state.colors; if (!c.length) return '#000';
    const stops = c.map((col, i) => `${col} ${Math.round(i / Math.max(1, c.length - 1) * 100)}%`).join(', ');
    if (state.type === 'linear') return `linear-gradient(${state.angle}deg, ${stops})`;
    if (state.type === 'radial') return `radial-gradient(circle at ${state.cx}% ${state.cy}%, ${stops})`;
    if (state.type === 'conic') return `conic-gradient(from ${state.angle}deg at ${state.cx}% ${state.cy}%, ${stops}, ${c[0]})`;
    ensureSpots();
    const size = 40 + state.scale * .8, fade = 30 + state.soft * .6;
    const layers = c.map((col, i) => { const [x, y] = spotPos(i, time); return `radial-gradient(ellipse ${size}% ${size * .8}% at ${x.toFixed(1)}% ${y.toFixed(1)}%, ${col} 0%, transparent ${fade}%)`; });
    return layers.join(', ') + `, ${c[c.length - 1]}`;
  }
  function cssText() {
    const bg = cssBackground(null);
    let css = `.gradient {\n  background: ${bg};\n  aspect-ratio: ${state.ratio};\n}`;
    if (state.type === 'flow') {
      ensureSpots();
      const size = 40 + state.scale * .8, fade = 30 + state.soft * .6, amp = 14 * state.speed, dur = Math.round(24 / state.speed);
      const base = state.colors[state.colors.length - 1];
      const html = `<div class="gradient">\n${state.colors.map((c, i) => `  <i class="blob b${i + 1}"></i>`).join('\n')}\n</div>`;
      const blobs = state.colors.map((c, i) => { const sp = state.spots[i]; const k = (f) => `translate(${(Math.sin(f * 6.283 * sp.r + sp.ph) * amp).toFixed(1)}%, ${(Math.cos(f * 6.283 * sp.r + sp.ph * 1.3) * amp).toFixed(1)}%)`; return `.gradient .b${i + 1} { left: ${sp.x.toFixed(1)}%; top: ${sp.y.toFixed(1)}%; background: radial-gradient(ellipse at center, ${c} 0%, transparent ${fade}%); animation-duration: ${Math.round(dur * sp.r)}s; animation-delay: ${-(sp.ph * 2).toFixed(1)}s; }\n@keyframes drift-${i + 1} { 0% { transform: translate(-50%,-50%) ${k(0)}; } 33% { transform: translate(-50%,-50%) ${k(.33)}; } 66% { transform: translate(-50%,-50%) ${k(.66)}; } 100% { transform: translate(-50%,-50%) ${k(1)}; } }\n.gradient .b${i + 1} { animation-name: drift-${i + 1}; }`; }).join('\n');
      css = `/* HTML */\n${html}\n\n/* CSS：每個顏色一個色塊，只動 transform，所以是純 CSS、可平滑流動 */\n.gradient { position: relative; overflow: hidden; aspect-ratio: ${state.ratio}; background: ${base}; }\n.gradient .blob { position: absolute; width: ${size * 1.6}%; aspect-ratio: 1.25; border-radius: 50%; filter: blur(${Math.round(state.soft / 4)}px); animation: drift ${dur}s ease-in-out infinite alternate; will-change: transform; }\n${blobs}\n@media (prefers-reduced-motion: reduce) { .gradient .blob { animation: none; } }`;
    }
    if (state.texture !== 'none') css += `\n/* 質感：${TEXTURES.find(x => x[0] === state.texture)[1]}，用 ::after 疊一層 ${state.texture === 'grain' ? 'SVG feTurbulence 雜訊（opacity .18，mix-blend-mode: soft-light）' : state.texture === 'lines' ? 'repeating-linear-gradient 細線（opacity .12）' : state.texture === 'dots' ? 'radial-gradient 網點（opacity .15）' : 'backdrop-filter: blur(40px) 的半透明白色薄層'} */`;
    return css;
  }
  function promptText() {
    const typeName = TYPES.find(x => x[0] === state.type)[1];
    const lines = [`請幫我做一個 CSS 漸層背景，類型：${typeName}。`, `顏色依序：${state.colors.join('、')}。`];
    if (state.type === 'linear' || state.type === 'conic') lines.push(`角度 ${state.angle}°。`);
    if (state.type === 'radial' || state.type === 'conic') lines.push(`中心位置 ${state.cx}% ${state.cy}%。`);
    if (state.type === 'mesh' || state.type === 'flow') lines.push(`用多層 radial-gradient 疊成網格漸層：每個顏色一個色點，色點位置：${state.colors.map((c, i) => { const [x, y] = spotPos(i, null); return `${c} 在 (${Math.round(x)}%, ${Math.round(y)}%)`; }).join('；')}；色點大小約 ${40 + state.scale * .8}%，邊緣柔和度 ${state.soft}%（越高越模糊）。`);
    if (state.type === 'flow') lines.push(`色點要緩慢漂移（週期約 ${Math.round(24 / state.speed)} 秒，ease-in-out 來回）：每個顏色做成一個獨立的模糊色塊元素，只用 transform 做位移動畫（純 CSS 即可平滑流動），底色用最後一個顏色；支援 prefers-reduced-motion 時停止漂移。`)
    if (state.texture !== 'none') lines.push(`上面疊一層${TEXTURES.find(x => x[0] === state.texture)[1]}質感（用 ::after 覆蓋，不影響內容的可讀性與選取）。`);
    lines.push(`容器比例 ${state.ratio.replace('/', ':')}，寬度自適應。`);
    lines.push('請直接給我可貼進頁面的 CSS（含變數），並附上目前的 CSS 作為對照：');
    lines.push(cssText());
    return lines.join('\n');
  }

  /* ---------- UI ---------- */
  function build() {
    const root = $('#view-grad'); root.innerHTML = '';
    const wrap = h('div', { class: 'grad-wrap' });
    const preview = h('div', { class: 'grad-preview', id: 'grad-preview' }, [h('div', { class: 'grad-tex', id: 'grad-tex' }), h('div', { class: 'grad-spots', id: 'grad-spots' })]);
    const panel = h('div', { class: 'grad-panel' });
    wrap.append(h('div', { class: 'grad-left' }, [preview, h('div', { class: 'grad-hint', text: '網格／流動模式可以直接拖曳色點改位置。' })]), panel);
    root.appendChild(wrap);

    const sec = (title) => { const s = h('div', { class: 'sec' }); s.appendChild(h('h3', { text: title })); panel.appendChild(s); return s; };
    const chips = (list, get, set) => { const box = h('div', { class: 'chips' }); const draw = () => { box.innerHTML = ''; list.forEach(([v, l]) => { const b = h('button', { class: 'chip', 'aria-pressed': String(get() === v), text: l }); b.addEventListener('click', () => { set(v); draw(); update(); }); box.appendChild(b); }); }; draw(); return box; };
    const range = (label, key, min, max, step, onInput) => { const w = h('label', { class: 'param' }); const inp = h('input', { type: 'range', min, max, step, value: state[key], id: 'g-' + key }); const val = h('span', { class: 'val', text: state[key] }); inp.addEventListener('input', () => { state[key] = +inp.value; val.textContent = inp.value; (onInput || update)(); }); w.append(h('span', { text: label }), inp, val); return w; };

    sec('類型').appendChild(chips(TYPES, () => state.type, v => { state.type = v; }));
    const sPre = sec('推薦配色'); const pre = h('div', { class: 'chips' }); PRESETS.forEach(([name, cols]) => { const b = h('button', { class: 'chip preset', text: name }); b.style.background = `linear-gradient(90deg, ${cols.join(',')})`; b.addEventListener('click', () => { state.colors = [...cols]; state.spots = []; renderColors(); update(); }); pre.appendChild(b); }); sPre.appendChild(pre);
    const sCol = sec('顏色'); const colBox = h('div', { class: 'grad-colors', id: 'grad-colors' }); sCol.appendChild(colBox);
    const colActions = h('div', { class: 'actions' }, [h('button', { class: 'btn', id: 'g-add', text: '＋ 新增顏色' }), h('button', { class: 'btn', id: 'g-shuffle', text: '隨機配色' }), h('button', { class: 'btn', id: 'g-respot', text: '重排色點' })]); sCol.appendChild(colActions);
    colActions.children[0].addEventListener('click', () => { if (state.colors.length < 8) { state.colors.push(hex()); renderColors(); update(); } });
    colActions.children[1].addEventListener('click', () => { state.colors = state.colors.map(() => hex()); renderColors(); update(); });
    colActions.children[2].addEventListener('click', () => { state.spots = []; update(); });
    function renderColors() { colBox.innerHTML = ''; state.colors.forEach((c, i) => { const row = h('div', { class: 'grad-color' }); const inp = h('input', { type: 'color', value: c, 'aria-label': '顏色 ' + (i + 1) }); const txt = h('input', { type: 'text', value: c, class: 'hexin' }); const del = h('button', { class: 'iconbtn', text: '✕', 'aria-label': '移除' }); inp.addEventListener('input', () => { state.colors[i] = inp.value; txt.value = inp.value; update(); }); txt.addEventListener('change', () => { if (/^#[0-9a-f]{6}$/i.test(txt.value)) { state.colors[i] = txt.value; inp.value = txt.value; update(); } }); del.addEventListener('click', () => { if (state.colors.length > 2) { state.colors.splice(i, 1); state.spots.splice(i, 1); renderColors(); update(); } }); row.append(inp, txt, del); colBox.appendChild(row); }); }
    renderColors();
    const sGeo = sec('方向與位置'); const geo = h('div', { class: 'params' }); geo.append(range('角度（線性／錐形）', 'angle', 0, 360, 1), range('中心 X（放射／錐形）', 'cx', 0, 100, 1), range('中心 Y（放射／錐形）', 'cy', 0, 100, 1)); sGeo.appendChild(geo);
    const sMesh = sec('網格色點'); const mesh = h('div', { class: 'params' }); mesh.append(range('色點大小', 'scale', 0, 100, 1), range('柔和度', 'soft', 0, 100, 1), range('流動速度', 'speed', 0.2, 3, 0.1)); sMesh.appendChild(mesh);
    sec('質感').appendChild(chips(TEXTURES, () => state.texture, v => { state.texture = v; }));
    sec('比例').appendChild(chips(RATIOS, () => state.ratio, v => { state.ratio = v; }));
    const sOut = sec('輸出'); sOut.appendChild(h('textarea', { class: 'prompt', id: 'g-css', spellcheck: 'false', 'aria-label': 'CSS', style: { minHeight: '9rem' } }));
    const act = h('div', { class: 'actions' }, [h('button', { class: 'btn primary', id: 'g-copycss', text: '複製 CSS' }), h('button', { class: 'btn', id: 'g-copyprompt', text: '複製提示詞' }), h('button', { class: 'btn', id: 'g-png', text: '下載 PNG（1600px）' }), h('span', { class: 'toast', id: 'g-toast', text: '已複製' })]); sOut.appendChild(act);
    sOut.appendChild(h('p', { class: 'grad-note', text: 'PNG 下載在自架版可用；在 claude.ai 的預覽視窗裡瀏覽器會擋下載，請用自架版或複製 CSS 自行輸出。' }));
    const toast = () => { const el = $('#g-toast'); el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 1500); };
    const copy = (txt) => { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(toast).catch(() => { const ta = $('#g-css'); ta.value = txt; ta.select(); try { document.execCommand('copy'); toast(); } catch (_) { } }); };
    $('#g-copycss').addEventListener('click', () => copy(cssText()));
    $('#g-copyprompt').addEventListener('click', () => copy(promptText()));
    $('#g-png').addEventListener('click', exportPng);

    /* 拖曳色點 */
    let drag = null;
    preview.addEventListener('pointerdown', ev => { const s = ev.target.closest('.grad-spot'); if (!s) return; drag = +s.dataset.i; preview.setPointerCapture(ev.pointerId); ev.preventDefault(); });
    preview.addEventListener('pointermove', ev => { if (drag == null) return; const r = preview.getBoundingClientRect(); state.spots[drag].x = Math.max(0, Math.min(100, (ev.clientX - r.left) / r.width * 100)); state.spots[drag].y = Math.max(0, Math.min(100, (ev.clientY - r.top) / r.height * 100)); update(); });
    preview.addEventListener('pointerup', () => { drag = null; });
    update();
  }

  function update() {
    const pv = $('#grad-preview'); if (!pv) return;
    pv.style.aspectRatio = state.ratio;
    pv.style.background = cssBackground(state.type === 'flow' ? t : null);
    $('#grad-tex').className = 'grad-tex tex-' + state.texture;
    const sp = $('#grad-spots'); sp.innerHTML = '';
    if (state.type === 'mesh' || state.type === 'flow') { ensureSpots(); state.colors.forEach((c, i) => { const [x, y] = spotPos(i, state.type === 'flow' ? t : null); sp.appendChild(h('button', { class: 'grad-spot', 'data-i': i, 'aria-label': '色點 ' + (i + 1), style: { left: x + '%', top: y + '%', background: c } })); }); }
    $('#g-css').value = cssText();
    document.querySelectorAll('#view-grad .sec').forEach(s => { const title = s.querySelector('h3').textContent; if (title === '方向與位置') s.hidden = !(['linear', 'radial', 'conic'].includes(state.type)); if (title === '網格色點') s.hidden = !(['mesh', 'flow'].includes(state.type)); });
    if (state.type === 'flow' && !rafId && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) { let last = performance.now(); const step = now => { if ($('#view-grad').hidden || state.type !== 'flow') { rafId = null; return; } t += (now - last) / 1000; last = now; const pvv = $('#grad-preview'); pvv.style.background = cssBackground(t); document.querySelectorAll('.grad-spot').forEach((s, i) => { const [x, y] = spotPos(i, t); s.style.left = x + '%'; s.style.top = y + '%'; }); rafId = requestAnimationFrame(step); }; rafId = requestAnimationFrame(step); }
  }

  function exportPng() {
    const [rw, rh] = state.ratio.split('/').map(Number); const W = rw >= rh ? 1600 : Math.round(1600 * rw / rh), H = rw >= rh ? Math.round(1600 * rh / rw) : 1600;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
    const stops = state.colors;
    const addStops = g => stops.forEach((col, i) => g.addColorStop(i / Math.max(1, stops.length - 1), col));
    if (state.type === 'linear') { const a = (state.angle - 90) * Math.PI / 180, L = Math.abs(W * Math.cos(a)) + Math.abs(H * Math.sin(a)); const g = c.createLinearGradient(W / 2 - Math.cos(a) * L / 2, H / 2 - Math.sin(a) * L / 2, W / 2 + Math.cos(a) * L / 2, H / 2 + Math.sin(a) * L / 2); addStops(g); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    else if (state.type === 'radial') { const g = c.createRadialGradient(W * state.cx / 100, H * state.cy / 100, 0, W * state.cx / 100, H * state.cy / 100, Math.hypot(W, H) / 2); addStops(g); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    else if (state.type === 'conic') { const g = c.createConicGradient((state.angle - 90) * Math.PI / 180, W * state.cx / 100, H * state.cy / 100); stops.forEach((col, i) => g.addColorStop(i / stops.length, col)); g.addColorStop(1, stops[0]); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    else { c.fillStyle = stops[stops.length - 1]; c.fillRect(0, 0, W, H); const size = (40 + state.scale * .8) / 100 * W, fade = (30 + state.soft * .6) / 100; [...stops].reverse().forEach((col, ri) => { const i = stops.length - 1 - ri; const [x, y] = spotPos(i, state.type === 'flow' ? t : null); const g = c.createRadialGradient(W * x / 100, H * y / 100, 0, W * x / 100, H * y / 100, size); g.addColorStop(0, col); g.addColorStop(Math.min(1, fade), col + '00'); c.fillStyle = g; c.fillRect(0, 0, W, H); }); }
    if (state.texture === 'grain') { const img = c.getImageData(0, 0, W, H), d = img.data; for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - .5) * 28; d[i] += n; d[i + 1] += n; d[i + 2] += n; } c.putImageData(img, 0, 0); }
    const a = document.createElement('a'); a.download = 'gradient.png'; a.href = cv.toDataURL('image/png'); a.click();
  }

  window.GradientTab = { build, update };
})();
