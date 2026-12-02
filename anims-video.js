/* 影片分頁渲染器：運鏡、拍法與剪接（V01–V24）。共用一個小場景（天空、遠山、丘陵、地面、高塔、樹、人），用 CSS keyframes 模擬相機動作。 */
function camScene(variant = 'a', extra = '') {
  const trees = [1.5, 4.2, 7.5, 10.4, 13.2, 16.6, 19.8, 22.5].map((x, i) => `<div class="cam-tree" style="left:${x}em;--s:${(0.8 + (i % 3) * 0.15).toFixed(2)}"></div>`).join('');
  return `<div class="cam v-${variant}"><div class="cam-world"><div class="cam-sky"></div><div class="cam-sun"></div><div class="cam-far"></div><div class="cam-mid"></div><div class="cam-ground"></div><div class="cam-tower"></div><div class="cam-trees">${trees}</div><div class="cam-person"><i></i></div>${extra}</div></div>`;
}
const camRoot = (root, p, cls, variant = 'a', extra = '') => { root.innerHTML = camScene(variant, extra); const c = root.querySelector('.cam'); c.classList.add(cls); c.style.setProperty('--dur', p.dur + 's'); return c; };

R.cam_pan = (root, p) => camRoot(root, p, 'k-cam-pan');
R.cam_tilt = (root, p) => camRoot(root, p, 'k-cam-tilt');
R.cam_dollyIn = (root, p) => camRoot(root, p, 'k-cam-dolly');
R.cam_zoomIn = (root, p) => camRoot(root, p, 'k-cam-zoom');
R.cam_tracking = (root, p) => camRoot(root, p, 'k-cam-track', 'a', '<div class="cam-posts">' + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<i style="left:${i * 3.2}em"></i>`).join('') + '</div>');
R.cam_orbit = (root, p) => { root.innerHTML = `<div class="cam v-a k-cam-orbit" style="--dur:${p.dur}s"><div class="cam-world"><div class="cam-sky"></div><div class="cam-far"></div><div class="cam-ground"></div></div><div class="cam-stage3d"><div class="cam-cube"><b class="f"></b><b class="b"></b><b class="l"></b><b class="r"></b><b class="t"></b></div></div></div>`; };
R.cam_crane = (root, p) => camRoot(root, p, 'k-cam-crane');
R.cam_dollyZoom = (root, p) => { camRoot(root, p, 'k-cam-vertigo'); };
R.cam_rackFocus = (root, p) => camRoot(root, p, 'k-cam-rack', 'a', '<div class="cam-flower"><i></i><i></i><i></i><b></b></div>');
R.cam_handheld = (root, p, ctx) => { const c = camRoot(root, p, 'k-cam-hand'); const w = c.querySelector('.cam-world'); let x = 0, y = 0, r = 0, tx = 0, ty = 0, tr = 0, nt = 0; return raf(ctx, (t, dt) => { if (t > nt) { nt = t + rand(.15, .5); tx = rand(-.25, .25); ty = rand(-.2, .2); tr = rand(-.8, .8); } x += (tx - x) * dt * 6 + rand(-.01, .01); y += (ty - y) * dt * 6 + rand(-.01, .01); r += (tr - r) * dt * 5; w.style.transform = `translate(${x}em, ${y}em) rotate(${r}deg) scale(1.08)`; }); };
R.cam_fpv = (root, p) => { root.innerHTML = `<div class="cam v-a k-cam-fpv" style="--dur:${p.dur}s"><div class="cam-world cam-bank"><div class="cam-sky"></div><div class="cam-far"></div><div class="cam-ground"></div><div class="cam-fpv-trees">${[0, 1, 2, 3, 4, 5].map(i => `<div class="fl" style="animation-delay:-${i * p.dur / 6}s"></div><div class="fr" style="animation-delay:-${i * p.dur / 6}s"></div>`).join('')}</div></div></div>`; };
R.cam_dutch = (root, p) => camRoot(root, p, 'k-cam-dutch');
R.cam_slowmo = (root, p) => camRoot(root, p, 'k-cam-slowmo', 'a', [0, 1, 2, 3, 4].map(i => `<div class="cam-leaf" style="left:${4 + i * 3.6}em;animation-delay:-${i * 0.9}s"></div>`).join(''));
R.cam_speedRamp = (root, p) => camRoot(root, p, 'k-cam-ramp', 'a', '<div class="cam-car"><i></i><i></i></div>');
R.cam_timelapse = (root, p) => camRoot(root, p, 'k-cam-lapse', 'a', '<div class="cam-shadow"></div><div class="cam-crowd">' + [0, 1, 2, 3, 4, 5].map(i => `<i style="animation-delay:-${i * 0.37}s;top:${10.4 + (i % 3) * .5}em"></i>`).join('') + '</div>');
R.cam_freeze = (root, p) => camRoot(root, p, 'k-cam-freeze', 'a', '<div class="cam-flash"></div>');
R.cam_jumpCut = (root, p) => camRoot(root, p, 'k-cam-jump', 'b', '<div class="cam-clock"><i></i></div>');
R.cam_matchCut = (root, p) => camRoot(root, p, 'k-cam-match', 'a', '<div class="cam-ball"></div><div class="cam-scene-b"></div>');
R.cam_whipPan = (root, p) => { root.innerHTML = `<div class="cam k-cam-whip" style="--dur:${p.dur}s"><div class="cam-pair">${camScene('a')}${camScene('b')}</div></div>`; };
R.cam_dissolve = (root, p) => { root.innerHTML = `<div class="cam k-cam-dissolve" style="--dur:${p.dur}s">${camScene('b')}<div class="cam-top">${camScene('a')}</div></div>`; };
R.cam_wipe = (root, p) => { root.innerHTML = `<div class="cam k-cam-wipe" style="--dur:${p.dur}s">${camScene('a')}<div class="cam-top">${camScene('b')}</div></div>`; };
R.cam_smashCut = (root, p) => { root.innerHTML = `<div class="cam k-cam-smash" style="--dur:${p.dur}s">${camScene('b')}<div class="cam-top">${camScene('a')}</div><div class="cam-vu">${[0, 1, 2, 3, 4, 5, 6].map(() => '<i></i>').join('')}</div></div>`; };
R.cam_jcut = (root, p) => { root.innerHTML = `<div class="cam k-cam-jcut" style="--dur:${p.dur}s">${camScene('b')}<div class="cam-top">${camScene('a')}</div><div class="cam-wave"><div class="wa">${Array(24).fill('<i></i>').join('')}</div><div class="wb">${Array(24).fill('<i></i>').join('')}</div></div><div class="cam-label"></div></div>`; };
R.cam_lcut = (root, p) => { root.innerHTML = `<div class="cam k-cam-lcut" style="--dur:${p.dur}s">${camScene('b')}<div class="cam-top">${camScene('a')}</div><div class="cam-wave"><div class="wa">${Array(24).fill('<i></i>').join('')}</div><div class="wb">${Array(24).fill('<i></i>').join('')}</div></div><div class="cam-label"></div></div>`; };
