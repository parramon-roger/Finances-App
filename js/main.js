// js/main.js — Navegació, render i arrencada. Es carrega l'últim.

const nav = () =>
  `<div class=top><button onclick="mv(-1)">‹</button><b class=dot style="font-size:20px">${tab == 'y' ? M.slice(0, 4) : lb(M)}</b><button onclick="mv(1)">›</button></div>`;

function render() {
  $('#app').innerHTML =
    (tab == 'r' || tab == 'm' || tab == 'y' ? nav() : '') + { r: vR, m: vM, y: vY, i: vI, x: vX }[tab]();
  document.querySelectorAll('nav button').forEach((b) => b.classList.toggle('on', b.dataset.t == tab));
}

const go = (t) => {
    tab = t;
    render();
    scrollTo(0, 0);
  },
  mv = (n) => {
    M = shift(M, tab == 'y' ? n * 12 : n);
    render();
  };

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) sync();
});

ap();

render();

sync();

if (!S.pt || Date.now() - S.pt > 216e5) px();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
