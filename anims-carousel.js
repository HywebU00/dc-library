/* 第十一批渲染器：輪播 K01–K44（stage12.css，前綴 k-）。K01–K35 用 vendor/swiper（Swiper 14.3.0）實際跑，K36–K44 為原生做法。 */
const K_PAL = i => `--k:${[22, 48, 70, 35, 58, 82, 28, 64][i % 8]}%`;
const kSlide = (t, i, extra = '', attrs = '') => `<div class="swiper-slide kc-sl" style="${K_PAL(i)}" ${attrs}><div class="kc-card">${extra}<b class="kc-no">${String(i + 1).padStart(2, '0')}</b><span class="kc-ti">${esc(t)}</span></div></div>`;
const kCtl = ui => `${ui.nav ? '<div class="swiper-button-prev"></div><div class="swiper-button-next"></div>' : ''}${ui.pag ? `<div class="swiper-pagination ${ui.pagTop ? 'kc-pagtop' : ''} ${ui.pagNum ? 'kc-pagnum' : ''}"></div>` : ''}${ui.scrollbar ? '<div class="swiper-scrollbar"></div>' : ''}`;
/* 預覽：沒有 autoplay 的條目，用計時器替使用者按「下一張」，讓卡片會動；看不到時暫停 */
function kDrive(ctx, sw, sec, opts = {}) {
  const ap = !!(sw.params.autoplay && sw.params.autoplay.enabled);
  const iv = setInterval(() => {
    if (!sw || sw.destroyed) return;
    if (ap) { if (ctx.visible && sw.autoplay.paused) sw.autoplay.resume(); else if (!ctx.visible && sw.autoplay.running && !sw.autoplay.paused) sw.autoplay.pause(); return; }
    if (!ctx.visible || sw.animating || opts.manual) return;
    if (sw.isEnd && !sw.params.loop) sw.slideTo(0); else sw.slideNext();
    if (opts.tick) opts.tick(sw);
  }, sec * 1000);
  return () => clearInterval(iv);
}
const kMake = e => (root, p, ctx) => {
  if (typeof Swiper === 'undefined') { root.innerHTML = '<div class="center" style="font-size:.6em;color:var(--fg2)">Swiper 未載入</div>'; return; }
  ctx.js = true;
  const ui = e.ui || {}, ts = words(p.text), cleanups = [];
  let slides;
  if (ui.parallax) slides = ts.map((t, i) => `<div class="swiper-slide kc-sl kc-px" style="${K_PAL(i)}"><div class="kc-pxbg" data-swiper-parallax="-23%"></div><div class="kc-pxin"><div class="kc-pxt" data-swiper-parallax="-300">${esc(t)}</div><div class="kc-pxs" data-swiper-parallax="-200">第 ${i + 1} 篇・專題</div><div class="kc-pxp" data-swiper-parallax="-100">視差：背景、標題、內文以不同速度移動。</div></div></div>`).join('');
  else if (ui.autoW) slides = ts.map((t, i) => `<div class="swiper-slide kc-chip ${i === 0 ? 'on' : ''}">${esc(t)}</div>`).join('');
  else if (ui.autoH) slides = ts.map((t, i) => kSlide(t, i, `<i class="kc-lines" style="--n:${1 + (i * 3) % 4}"></i>`)).join('');
  else if (ui.zoom) slides = ts.map((t, i) => `<div class="swiper-slide kc-sl" style="${K_PAL(i)}"><div class="swiper-zoom-container"><div class="kc-card kc-zoomimg"><b class="kc-no">${String(i + 1).padStart(2, '0')}</b><span class="kc-ti">${esc(t)}</span><i class="kc-detail"></i></div></div></div>`).join('');
  else if (ui.lazy) slides = ts.map((t, i) => `<div class="swiper-slide kc-sl kc-lz" style="${K_PAL(i)}"><div class="kc-card"><b class="kc-no">${String(i + 1).padStart(2, '0')}</b><span class="kc-ti">${esc(t)}</span></div><div class="swiper-lazy-preloader"></div></div>`).join('');
  else if (ui.hash) slides = ts.map((t, i) => kSlide(t, i, '', `data-hash="slide-${i + 1}"`)).join('');
  else if (ui.nested) slides = ts.slice(0, 4).map((t, i) => i === 1 ? `<div class="swiper-slide kc-sl" style="${K_PAL(i)}"><div class="swiper kc-inner"><div class="swiper-wrapper">${['A', 'B', 'C'].map((s, j) => `<div class="swiper-slide kc-sl" style="${K_PAL(i + j + 3)}"><div class="kc-card"><b class="kc-no">2-${s}</b><span class="kc-ti">內層 ${s}</span></div></div>`).join('')}</div><div class="swiper-pagination kc-pv"></div></div></div>` : kSlide(t, i)).join('');
  else slides = ts.map((t, i) => kSlide(t, i)).join('');
  const cls = ['kc-wrap', ui.vertical && 'kc-vert', ui.cards && 'kc-cards', ui.grid && 'kc-grid', ui.narrow && 'kc-narrow', ui.square && 'kc-square', ui.dimSides && 'kc-dim', ui.big && 'kc-big', ui.autoW && 'kc-autow', ui.autoH && 'kc-autoh', ui.thumbs && 'kc-thumbs', ui.controller && 'kc-ctrl', ui.hash && 'kc-hash', ui.virtual && 'kc-virt'].filter(Boolean).join(' ');
  if (ui.thumbs) {
    root.innerHTML = `<div class="${cls}"><div class="swiper kc-main"><div class="swiper-wrapper">${slides}</div>${kCtl({ nav: 1 })}</div><div class="swiper kc-th"><div class="swiper-wrapper">${ts.map((t, i) => `<div class="swiper-slide kc-ths" style="${K_PAL(i)}"><span>${i + 1}</span></div>`).join('')}</div></div></div>`;
    const th = new Swiper(root.querySelector('.kc-th'), { spaceBetween: 6, slidesPerView: 5, freeMode: true, watchSlidesProgress: true });
    const mn = new Swiper(root.querySelector('.kc-main'), { spaceBetween: 10, navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }, thumbs: { swiper: th } });
    cleanups.push(kDrive(ctx, mn, p.dur), () => { mn.destroy(true, true); th.destroy(true, true); });
    return () => cleanups.forEach(f => f());
  }
  if (ui.controller) {
    root.innerHTML = `<div class="${cls}"><div class="swiper kc-a"><div class="swiper-wrapper">${slides}</div></div><div class="swiper kc-b"><div class="swiper-wrapper">${ts.map((t, i) => `<div class="swiper-slide kc-txt"><b>${String(i + 1).padStart(2, '0')}</b> ${esc(t)}：圖片與說明分開排版，兩個輪播互相控制。</div>`).join('')}</div></div></div>`;
    const a = new Swiper(root.querySelector('.kc-a'), { spaceBetween: 10 }), b = new Swiper(root.querySelector('.kc-b'), { spaceBetween: 10 });
    a.controller.control = b; b.controller.control = a;
    cleanups.push(kDrive(ctx, a, p.dur), () => { a.destroy(true, true); b.destroy(true, true); });
    return () => cleanups.forEach(f => f());
  }
  let cfg; try { cfg = new Function('thumbsSwiper', 'textSwiper', 'return (' + e.sw + ')')(null, null); } catch (err) { console.error(e.id, err); cfg = {}; }
  if (cfg.autoplay) cfg.autoplay = Object.assign({}, cfg.autoplay, { delay: p.dur * 1000 });
  if (cfg.hashNavigation) { delete cfg.hashNavigation; }
  if (cfg.virtual) cfg.virtual = { slides: Array.from({ length: 1000 }, (_, i) => `<div class="kc-card" style="${K_PAL(i)}"><b class="kc-no">${i + 1}</b><span class="kc-ti">第 ${i + 1} 筆</span></div>`), renderSlide: (s, i) => `<div class="swiper-slide kc-sl" style="${K_PAL(i)}">${s}</div>` };
  if (cfg.mousewheel) cfg.mousewheel = Object.assign({ releaseOnEdges: true }, cfg.mousewheel === true ? {} : cfg.mousewheel);
  if (cfg.keyboard) cfg.keyboard = { enabled: false };
  if (cfg.breakpoints) { cfg.breakpointsBase = 'container'; cfg.breakpoints = { 300: { slidesPerView: 1, spaceBetween: 10 }, 420: { slidesPerView: 2, spaceBetween: 14 }, 560: { slidesPerView: 3, spaceBetween: 18 } }; }
  root.innerHTML = `<div class="${cls}">${ui.hash ? '<div class="kc-url">example.gov.tw/news<b class="kc-h">#slide-1</b></div>' : ''}<div class="swiper kc-sw"><div class="swiper-wrapper">${ui.virtual ? '' : slides}</div>${kCtl(ui)}</div>${ui.pause ? '<button class="kc-pause" aria-label="暫停自動播放" type="button"><svg viewBox="0 0 36 36"><circle class="tr" cx="18" cy="18" r="15"/><circle class="pg" cx="18" cy="18" r="15"/></svg><i></i></button>' : ''}${ui.hint ? `<div class="kc-hint">${esc(ui.hint)}</div>` : ''}</div>`;
  const el = root.querySelector('.kc-sw');
  const sw = new Swiper(el, cfg);
  if (ui.nested) { const inner = root.querySelector('.kc-inner'); if (inner) { const isw = new Swiper(inner, { direction: 'vertical', nested: true, pagination: { el: inner.querySelector('.kc-pv'), clickable: true } }); cleanups.push(() => isw.destroy(true, true)); let k = 0; const iv = setInterval(() => { if (ctx.visible && sw.activeIndex === 1) { isw.slideTo((++k) % 3); } }, p.dur * 400); cleanups.push(() => clearInterval(iv)); } }
  if (ui.hash) { const hb = root.querySelector('.kc-h'); sw.on('slideChange', () => { hb.textContent = '#slide-' + (sw.realIndex + 1); hb.classList.remove('flash'); void hb.offsetWidth; hb.classList.add('flash'); }); }
  if (ui.zoom) { let z = 0; const iv = setInterval(() => { if (!ctx.visible || sw.destroyed) return; z = (z + 1) % 3; if (z === 1) sw.zoom.in(2.2); else if (z === 2) sw.zoom.out(); else sw.slideNext(); }, p.dur * 700); cleanups.push(() => clearInterval(iv)); }
  if (ui.lazy) { const reveal = () => root.querySelectorAll('.kc-lz').forEach((s, i) => { if (Math.abs(i - sw.activeIndex) <= 1 && !s.classList.contains('ok')) setTimeout(() => s.classList.add('ok'), 600); }); reveal(); sw.on('slideChange', reveal); }
  if (ui.pause) { const b = root.querySelector('.kc-pause'); b.addEventListener('click', ev => { ev.stopPropagation(); if (sw.autoplay.paused || !sw.autoplay.running) { sw.autoplay.resume(); b.classList.remove('off'); b.setAttribute('aria-label', '暫停自動播放'); } else { sw.autoplay.pause(); b.classList.add('off'); b.setAttribute('aria-label', '開始自動播放'); } }); }
  if (!ui.zoom) cleanups.push(kDrive(ctx, sw, p.dur));
  cleanups.push(() => sw.destroy(true, true));
  return () => cleanups.forEach(f => f());
};
ENTRIES.filter(e => e.sw).forEach(e => { R[e.render] = kMake(e); });

/* ===== 其他輪播用法（原生） ===== */
R.k_marquee = (root, p, ctx) => { const ts = words(p.text), row = ts.map((t, i) => `<span class="kc-logo" style="${K_PAL(i)}"><i></i>${esc(t)}</span>`).join(''); root.innerHTML = `<div class="kc-mq"><div class="kc-mqt" style="--t:${(p.dur * 9).toFixed(1)}s">${row}${row}</div></div>`; };
R.k_snap = (root, p, ctx) => {
  const ts = words(p.text);
  root.innerHTML = `<div class="kc-snapw"><div class="kc-snap">${ts.map((t, i) => `<div class="kc-snap-i" style="${K_PAL(i)}"><div class="kc-card"><b class="kc-no">${String(i + 1).padStart(2, '0')}</b><span class="kc-ti">${esc(t)}</span></div></div>`).join('')}</div><div class="kc-dots">${ts.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div><div class="kc-tag">scroll-snap・無 JS 也能滑</div></div>`;
  const sc = root.querySelector('.kc-snap'), dots = [...root.querySelectorAll('.kc-dots i')]; let i = 0;
  const upd = () => { const w = sc.firstElementChild.getBoundingClientRect().width; const k = Math.round(sc.scrollLeft / (w * 1.05)); dots.forEach((d, j) => d.classList.toggle('on', j === k)); };
  sc.addEventListener('scroll', upd, { passive: true });
  return loop(ctx, p.dur * 1000, () => { const items = sc.children; i = (i + 1) % items.length; sc.scrollTo({ left: items[i].offsetLeft - sc.offsetLeft, behavior: 'smooth' }); });
};
R.k_stories = (root, p, ctx) => {
  const ts = words(p.text), n = ts.length;
  root.innerHTML = `<div class="kc-st"><div class="kc-phone"><div class="kc-bars">${ts.map(() => '<i><b></b></i>').join('')}</div>${ts.map((t, i) => `<div class="kc-story" style="${K_PAL(i)}"><span>${esc(t)}</span></div>`).join('')}<div class="kc-user"><i></i>設計中心</div></div></div>`;
  const bars = [...root.querySelectorAll('.kc-bars b')], st = [...root.querySelectorAll('.kc-story')]; let k = -1;
  return loop(ctx, p.dur * 1000, () => { k = (k + 1) % n; st.forEach((s, j) => s.classList.toggle('on', j === k)); bars.forEach((b, j) => { b.style.transition = 'none'; b.style.width = j < k ? '100%' : '0%'; }); const b = bars[k]; void b.offsetWidth; b.style.transition = `width ${p.dur}s linear`; b.style.width = '100%'; });
};
R.k_hero = (root, p, ctx) => {
  const ts = words(p.text), n = ts.length;
  root.innerHTML = `<div class="kc-hero">${ts.map((t, i) => `<div class="kc-hs" style="${K_PAL(i * 2)}"><i class="kc-img"></i><div class="kc-cap"><h4>${esc(t)}</h4><span class="kc-btn">了解更多</span></div></div>`).join('')}<div class="kc-hctl"><span class="kc-frac">1 / ${n}</span><button type="button" class="kc-hp" aria-label="暫停輪播">❚❚</button></div></div>`;
  const hs = [...root.querySelectorAll('.kc-hs')], fr = root.querySelector('.kc-frac'); let k = -1, paused = false;
  root.querySelector('.kc-hp').addEventListener('click', ev => { ev.stopPropagation(); paused = !paused; ev.currentTarget.textContent = paused ? '▶' : '❚❚'; });
  return loop(ctx, p.dur * 2000, () => { if (paused && k >= 0) return; k = (k + 1) % n; hs.forEach((s, j) => s.classList.toggle('on', j === k)); fr.textContent = `${k + 1} / ${n}`; });
};
R.k_ticker = (root, p, ctx) => {
  const ts = words(p.text);
  root.innerHTML = `<div class="kc-tk"><span class="kc-tkl">快訊</span><div class="kc-tkv">${ts.map((t, i) => `<div class="kc-tki">${esc(t)}</div>`).join('')}</div><span class="kc-tkm">全部公告 ›</span></div>`;
  const it = [...root.querySelectorAll('.kc-tki')]; let k = -1;
  return loop(ctx, p.dur * 1000, () => { const prev = k; k = (k + 1) % it.length; it.forEach((x, j) => { x.className = 'kc-tki' + (j === k ? ' on' : j === prev ? ' out' : ''); }); });
};
R.k_quote = (root, p, ctx) => {
  const qs = words(p.text).map(s => s.split('|'));
  root.innerHTML = `<div class="kc-q"><div class="kc-qm">“</div>${qs.map(([q, w], i) => `<div class="kc-qi"><p>${esc(q)}</p><div class="kc-qw"><i style="${K_PAL(i * 3)}"></i>${esc(w || '')}</div></div>`).join('')}<div class="kc-qbar"><b></b></div></div>`;
  const it = [...root.querySelectorAll('.kc-qi')], bar = root.querySelector('.kc-qbar b'); let k = -1;
  return loop(ctx, p.dur * 1000, () => { k = (k + 1) % it.length; it.forEach((x, j) => x.classList.toggle('on', j === k)); bar.style.transition = 'none'; bar.style.width = '0'; void bar.offsetWidth; bar.style.transition = `width ${p.dur}s linear`; bar.style.width = '100%'; });
};
R.k_ring = (root, p, ctx) => {
  const ts = words(p.text).concat(words(p.text)).slice(0, 8);
  root.innerHTML = `<div class="kc-ring"><div class="kc-rot">${ts.map((t, i) => `<div class="kc-rc" style="--a:${i * 45}deg;${K_PAL(i)}"><b>${String(i + 1).padStart(2, '0')}</b><span>${esc(t)}</span></div>`).join('')}</div></div>`;
  const rot = root.querySelector('.kc-rot'); let k = 0;
  return loop(ctx, p.dur * 1000, () => { k++; rot.style.transform = `rotateY(${-k * 45}deg)`; });
};
R.k_timeline = (root, p, ctx) => {
  const it = words(p.text).map(s => s.split('|'));
  root.innerHTML = `<div class="kc-tl"><div class="kc-axis"><i class="kc-fill"></i>${it.map(([y], i) => `<span class="kc-yr" style="left:${(i / (it.length - 1) * 100).toFixed(1)}%"><i></i><b>${esc(y)}</b></span>`).join('')}</div><div class="kc-tlv"><div class="kc-tlt">${it.map(([y, d], i) => `<div class="kc-tlc" style="${K_PAL(i)}"><b>${esc(y)}</b><span>${esc(d || '')}</span></div>`).join('')}</div></div></div>`;
  const yrs = [...root.querySelectorAll('.kc-yr')], fill = root.querySelector('.kc-fill'), tr = root.querySelector('.kc-tlt'); let k = -1;
  return loop(ctx, p.dur * 1000, () => { k = (k + 1) % it.length; yrs.forEach((y, j) => y.classList.toggle('on', j === k)); fill.style.width = (k / (it.length - 1) * 100) + '%'; tr.style.transform = `translateX(${-k * 100}%)`; });
};
R.k_apg = (root, p, ctx) => {
  const ts = words(p.text).slice(0, 4), n = ts.length;
  root.innerHTML = `<section class="kc-apg" aria-roledescription="carousel" aria-label="最新消息"><div class="kc-apc"><button type="button" class="kc-play" aria-label="停止自動輪播">❚❚ 暫停</button><div class="kc-tabs" role="tablist" aria-label="選擇投影片">${ts.map((_, i) => `<button type="button" role="tab" aria-selected="${i ? 'false' : 'true'}" aria-label="第 ${i + 1} 張">${i + 1}</button>`).join('')}</div></div><div class="kc-apv" aria-live="off">${ts.map((t, i) => `<div class="kc-aps ${i ? '' : 'on'}" role="tabpanel" aria-roledescription="slide" aria-label="${i + 1} / ${n}" style="${K_PAL(i)}"><div class="kc-card"><b class="kc-no">${i + 1} / ${n}</b><span class="kc-ti">${esc(t)}</span></div></div>`).join('')}</div><div class="kc-apnote">焦點進入或滑鼠移入 → 停止輪播</div></section>`;
  const sl = [...root.querySelectorAll('.kc-aps')], tabs = [...root.querySelectorAll('[role=tab]')], btn = root.querySelector('.kc-play'), live = root.querySelector('.kc-apv'); let k = 0, playing = true, hold = false;
  const go = j => { k = (j + n) % n; sl.forEach((s, i) => s.classList.toggle('on', i === k)); tabs.forEach((t, i) => { t.setAttribute('aria-selected', String(i === k)); t.tabIndex = i === k ? 0 : -1; }); };
  const setPlay = v => { playing = v; btn.textContent = v ? '❚❚ 暫停' : '▶ 播放'; btn.setAttribute('aria-label', v ? '停止自動輪播' : '開始自動輪播'); live.setAttribute('aria-live', v ? 'off' : 'polite'); };
  btn.addEventListener('click', ev => { ev.stopPropagation(); setPlay(!playing); });
  tabs.forEach((t, i) => t.addEventListener('click', ev => { ev.stopPropagation(); setPlay(false); go(i); }));
  const sec = root.querySelector('.kc-apg'); sec.addEventListener('focusin', () => { hold = true; sec.classList.add('hold'); }); sec.addEventListener('focusout', () => { hold = false; sec.classList.remove('hold'); }); sec.addEventListener('mouseenter', () => { hold = true; sec.classList.add('hold'); }); sec.addEventListener('mouseleave', () => { hold = false; sec.classList.remove('hold'); });
  return loop(ctx, p.dur * 1000, () => { if (playing && !hold) go(k + 1); });
};
