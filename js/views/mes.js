// js/views/mes.js — Pestanya Més: comptes, plantilles, pressupostos, objectius, còpies.

function vX() {
  const b = bal();
  return `<div class=g><div class=card><h3>Comptes</h3>${S.acc.map((a) => `<div class=row onclick="qa('${a.n}')"><i>🏦</i><div><b>${a.n}</b><small class=mu>Toca per quadrar el saldo</small></div><b>${fm(b[a.n])}</b></div>`).join('')}<button class=btn onclick="na()">+ Afegeix compte</button></div>
<div class=card><h3>Plantilles</h3>${S.tp.map((p, i) => `<div class=row style="cursor:default"><i>⚡</i><div><b>${p.n}</b><small class=mu>${p.t} · ${fm(num(p.v))}</small></div><button class=x onclick="dt(${i})">✕</button></div>`).join('')}</div>
<div class="card hero"><h3>Pressupostos mensuals</h3><div class=chips>${S.cx.map((c, i) => `<button class="chip ${S.bg[c] ? 'on' : ''}" onclick="bgt(${i})">${em(c)} ${c}${S.bg[c] ? ' · ' + S.bg[c] + ' €' : ''}</button>`).join('')}</div><small class=mu>Toca una categoria per fixar-ne el límit mensual. Amb 0 s'elimina.</small></div>
<div class=card><h3>Objectius d'estalvi</h3><p>${S.goal ? S.goal.n + ' · ' + fm(S.goal.t) : 'Cap objectiu total'}</p><p>${S.mg ? 'Estalvi mensual: ' + fm(S.mg) : 'Cap objectiu mensual'}</p><button class=btn onclick="go2()">Edita els objectius</button></div>
<div class=card><h3>Sincronització</h3><button class=btn onclick="cs()">Configura</button><button class=btn onclick="sync(1)">Sincronitza ara</button><p class=mu style="margin-top:10px">${SY.t ? SY.s || 'Pendent' : 'Sense configurar. Crea un repositori privat a GitHub i un token amb permís Contents (lectura i escriptura) només per a aquest repositori.'}</p></div>
<div class=card><h3>Aspecte i dades</h3><button class=btn onclick="th()">Tema: ${{ d: 'fosc', l: 'clar', a: 'automàtic' }[TH]}</button><button class=btn onclick="ex()">Exporta còpia</button><label class=btn>Importa còpia<input type=file hidden accept=.json onchange="im(this)"></label><p class=mu style="margin-top:10px">Última còpia: ${S.lb || 'mai'}. Versió 5.</p></div></div>`;
}

const pp = (i) => {
    const p = prompt('Preu actual (€)', S.h[i].p);
    if (p && num(p) > 0) {
      S.h[i].p = num(p);
      save();
      render();
    }
  },
  qa = (n) => {
    const v = num(prompt('Saldo real actual de ' + n + ' (€)') || 'x');
    if (isNaN(v)) return;
    S.acc.find((a) => a.n == n).o += v - bal()[n];
    save();
    render();
  };

function ex() {
  S.lb = td();
  save();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
  a.download = 'finances-' + td() + '.json';
  a.click();
  render();
}

function im(i) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (!d.mv || !d.acc) throw 0;
      if (!confirm('Això substitueix les dades d\u2019aquest dispositiu. Continuar?')) return;
      S = d;
      S.bg = S.bg || {};
      S.dl = S.dl || [];
      save();
      render();
    } catch (e) {
      alert('Aquest fitxer no és una còpia vàlida');
    }
  };
  r.readAsText(i.files[0]);
}

function bgt(i) {
  const c = S.cx[i],
    v = prompt('Límit mensual per a ' + c + ' (€)', S.bg[c] || '');
  if (v == null) return;
  const x = num(v);
  if (x > 0) S.bg[c] = x;
  else delete S.bg[c];
  save();
  render();
}

let O = {};

function go2() {
  O = {
    n: S.goal ? S.goal.n : '',
    t: S.goal ? String(S.goal.t).replace('.', ',') : '',
    m: S.mg ? String(S.mg).replace('.', ',') : '',
  };
  os();
}

function os() {
  $('#sh').innerHTML =
    `<div class=bk onclick="cl()"></div><div class=sheet><h3>Objectius d'estalvi</h3><input placeholder="Nom de l'objectiu total (p. ex. Fons d'emergència)" value="${esc(O.n)}" oninput="O.n=this.value"><input inputmode=decimal placeholder="Import objectiu total (€)" value="${O.t}" oninput="O.t=this.value"><input inputmode=decimal placeholder="Estalvi mensual objectiu (€)" value="${O.m}" oninput="O.m=this.value"><small class=mu>Deixa un import buit per treure aquell objectiu.</small><button class=sv onclick="ov()">Desa</button></div>`;
}

function ov() {
  const t = num(O.t),
    m = num(O.m);
  if (t > 0) S.goal = { n: O.n.trim() || 'Objectiu', t };
  else delete S.goal;
  if (m > 0) S.mg = m;
  else delete S.mg;
  save();
  cl();
  render();
}

function th() {
  TH = { d: 'l', l: 'a', a: 'd' }[TH];
  localStorage.setItem('fin_th', TH);
  ap();
  render();
}

function na() {
  const n = (prompt('Nom del compte') || '').trim();
  if (!n || S.acc.some((a) => a.n == n)) return;
  const o = num(prompt('Saldo actual (€)', '0') || '0') || 0;
  S.acc.push({ n, o });
  save();
  render();
}
