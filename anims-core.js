/* 渲染核心：所有動畫共用的工具。
 * 每個渲染器簽名：R.name = (root, p, ctx) => cleanupFn | undefined
 *   root：.stage 容器（16em × 8em，font-size 由容器寬度決定）
 *   p   ：參數物件 {text, dur, c1, bg, ...}
 *   ctx ：{alive, visible}（離開視窗時 visible=false，迴圈應暫停）
 */
const R = {};

const BG_COLORS = { d: '#17171a', l: '#f4f0e6' };
function stageColors(p) {
  const bg = p.bg === 'a' ? p.c1 : BG_COLORS[p.bg] || BG_COLORS.d;
  const dark = p.bg === 'd';
  const fg = p.bg === 'd' ? '#f4f0e6' : '#17171a';
  const fg2 = p.bg === 'd' ? 'rgba(244,240,230,.45)' : 'rgba(23,23,26,.4)';
  const accent = p.bg === 'a' ? '#17171a' : p.c1; // 主色底時，主要圖形改用深色
  const alt = p.bg === 'a' ? '#f4f0e6' : (dark ? '#f4f0e6' : '#17171a');
  return { bg, fg, fg2, accent, alt, c1: p.c1, dark };
}

function h(tag, attrs = {}, children = []) {
  const ns = ['svg', 'path', 'circle', 'rect', 'text', 'textPath', 'defs', 'g', 'line', 'polygon', 'ellipse', 'animate'].includes(tag);
  const el = ns ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
  for (const k in attrs) {
    const v = attrs[k];
    if (k === 'style' && typeof v === 'object') { for (const s in v) { if (s.startsWith('--')) el.style.setProperty(s, v[s]); else el.style[s] = v[s]; } }
    else if (k === 'class') el.setAttribute('class', v);
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'text') el.textContent = v;
    else el.setAttribute(k, v);
  }
  (Array.isArray(children) ? children : [children]).forEach(c => { if (c != null) el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
  return el;
}
const words = (t) => String(t || '').split('/').map(s => s.trim()).filter(Boolean);
const chars = (t) => Array.from(String(t || ''));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr, i) => arr[i % arr.length];

/* 定時循環（ctx 失效即停止） */
function loop(ctx, ms, fn) {
  ctx.partial = true;
  let i = 0, t;
  const tick = () => {
    if (!ctx.alive) return;
    if (ctx.visible) fn(i++);
    t = setTimeout(tick, ms);
  };
  tick();
  return () => clearTimeout(t);
}
function after(ctx, ms, fn) { ctx.partial = true; const t = setTimeout(() => ctx.alive && fn(), ms); return () => clearTimeout(t); }

/* rAF 迴圈（含暫停） */
function raf(ctx, fn) {
  ctx.js = true;
  let id, last = performance.now(), t = 0;
  const step = (now) => {
    if (!ctx.alive) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (ctx.visible) { t += dt; fn(t, dt); }
    id = requestAnimationFrame(step);
  };
  id = requestAnimationFrame(step);
  return () => cancelAnimationFrame(id);
}

/* canvas 迴圈：draw(c, w, h, t, dt)，座標以 CSS 像素為單位 */
function canvas(root, ctx, draw, init) {
  ctx.js = true;
  const cv = h('canvas', { class: 'cv', 'aria-hidden': 'true' });
  root.appendChild(cv);
  const c = cv.getContext('2d');
  let w = 0, hh = 0, dpr = Math.min(2, window.devicePixelRatio || 1);
  const resize = () => {
    const r = root.getBoundingClientRect();
    w = Math.max(1, r.width); hh = Math.max(1, r.height);
    cv.width = Math.round(w * dpr); cv.height = Math.round(hh * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (init) init(w, hh);
  };
  resize();
  const ro = new ResizeObserver(resize); ro.observe(root);
  const stop = raf(ctx, (t, dt) => { c.clearRect(0, 0, w, hh); draw(c, w, hh, t, dt); });
  return () => { stop(); ro.disconnect(); };
}

/* 文字共用：大字容器 */
function bigText(txt, cls = '', style = {}) {
  return h('div', { class: 'big ' + cls, style, text: txt });
}
/* 跑馬燈列：把內容複製兩份，無縫捲動 */
function marqueeRow(content, dur, reverse = false, cls = '', style = {}) {
  const inner = h('div', { class: 'mq-inner' + (reverse ? ' rev' : ''), style: { animationDuration: dur + 's' } });
  const a = h('span', { class: 'mq-seg', html: content }), b = h('span', { class: 'mq-seg', html: content, 'aria-hidden': 'true' });
  inner.append(a, b);
  return h('div', { class: 'mq ' + cls, style }, inner);
}
const rep = (s, n, sep = ' • ') => Array(n).fill(s).join(sep) + sep;

/* 簡單 easing */
const E = {
  inOut: t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
  out: t => 1 - Math.pow(1 - t, 3),
  in: t => t * t * t,
  back: t => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
};
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
