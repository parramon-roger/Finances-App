// js/state.js — Estat de l'app (localStorage), saldos i càlculs.

let S = JSON.parse(localStorage.getItem('fin1') || 'null') || newState(),
  M = td().slice(0, 7),
  tab = 'r',
  F = null,
  Q = '';

S.bg = S.bg || {};

S.dl = S.dl || [];

let SY = JSON.parse(localStorage.getItem('fin_sync') || '{}'),
  TH = localStorage.getItem('fin_th') || 'd',
  tm;

const lsy = () => localStorage.setItem('fin_sync', JSON.stringify(SY)),
  lsv = () => localStorage.setItem('fin1', JSON.stringify(S)),
  ap = () => (document.documentElement.dataset.th = TH);

function bal() {
  const b = {};
  S.acc.forEach((a) => (b[a.n] = a.o));
  S.mv.forEach((m) => {
    if (!done(m) || m.d < S.od) return;
    const v = m.v;
    if (m.t == 'Ingrés' || m.t == 'Desinversió') b[m.a] += v;
    else if (m.t == 'Despesa' || m.t == 'Inversió') b[m.a] -= v;
    else if (m.t == 'Transferència') {
      b[m.a] -= v;
      if (b[m.to] != null) b[m.to] += v;
    }
  });
  return b;
}

const cash = () => Object.values(bal()).reduce((a, b) => a + b, 0),
  inv = () => S.h.reduce((a, h) => a + h.q * h.p, 0),
  cost = () => S.h.reduce((a, h) => a + h.c, 0);

function save() {
  S.ts = Date.now();
  S.sn[td().slice(0, 7)] = { c: cash(), i: inv() };
  lsv();
  SY.d = 1;
  lsy();
  clearTimeout(tm);
  tm = setTimeout(sync, 1500);
}

const sm = (l, t) => l.filter((m) => m.t == t).reduce((a, m) => a + m.v, 0),
  mvM = (y) => S.mv.filter((m) => m.d.startsWith(y) && done(m));
