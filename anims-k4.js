/* 第十三批渲染器：側欄轉場 D01–D13（stage14.css，前綴 k4-）。
 * 結構：.k4（透視容器） > .k4-menu（底層／上層） + .k4-push（頁面，部分效果的選單放在頁面內）。 */
const K4_INSIDE = { k4_push: 1, k4_rotPush: 1, k4_rotIn: 1, k4_rotOut: 1, k4_delayed: 1 };
const k4menu = p => `<nav class="k4-menu"><div class="k4-mh">選單</div>${words(p.text).map(w => `<div class="k4-mi">${esc(w)}</div>`).join('')}</nav>`;
const k4page = `<div class="k4-hd"><div class="k4-burger"><i></i><i></i><i></i></div><div class="ui-logo"></div><div class="ui-txt w40" style="margin:0"></div></div><div class="k4-body">${txt('w60', true)}${txt('w100')}${txt('w80')}<div class="k4-cards"><i></i><i></i><i></i></div>${txt('w90')}${txt('w50')}</div><i class="k4-dim"></i>`;
['k4_reveal', 'k4_push', 'k4_along', 'k4_reverse', 'k4_rotPush', 'k4_rotIn', 'k4_rotOut', 'k4_scaleDown', 'k4_scaleUp', 'k4_scaleRot', 'k4_door', 'k4_fall', 'k4_delayed'].forEach(name => {
  R[name] = (root, p, ctx) => {
    const inside = K4_INSIDE[name], m = k4menu(p);
    return seq(root, ctx, p.dur, `<div class="k4 ${name.replace('k4_', 'k4e-')}">${inside ? '' : m}<div class="k4-push">${inside ? m : ''}${k4page}</div></div>`, [
      [0.05, ui => k3cur ? k3cur(ui, ui.querySelector('.k4-burger')) : cursor(ui, '2em', '1.5em')],
      [0.16, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.k4').classList.add('open'); }],
      [0.3, ui => cursor(ui, '26em', '9em')],
      [0.66, ui => { press(ui.querySelector('.ui-cur')); ui.querySelector('.k4').classList.remove('open'); }],
      [0.82, ui => cursor(ui, '30em', '14.5em')],
    ]);
  };
});
