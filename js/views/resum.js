// js/views/resum.js — Pestanya Resum.

function cb(l, e, B) {
  const g = {};
  l.filter((m) => m.t == 'Despesa').forEach((m) => {
    const k = m.c || 'Altres despeses';
    g[k] = (g[k] || 0) + m.v;
  });
  const d = Object.entries(g)
    .map(([k, v]) => ({ l: k, v }))
    .sort((a, b) => b.v - a.v);
  return `<div class="card hero"><h3>Despeses per categoria</h3>${
    d.length
      ? `<div class=dn>${donut(d, e)}<div style="flex:1;min-width:230px">${d
          .map((x, i) => {
            const L = B && S.bg[x.l],
              w = L ? Math.min(100, (x.v / L) * 100) : (x.v / d[0].v) * 100;
            return `<div class=cr><div class=rw><span>${em(x.l)} ${x.l}</span><b class="${L && x.v > L ? 'bad' : ''}">${fm(x.v)}${L ? ' / ' + fm(L) : ''}</b></div><div class=bar><i style="width:${w}%;background:${L && x.v > L ? 'var(--ac)' : COL(i)}"></i></div></div>`;
          })
          .join('')}</div></div>`
      : '<p class=mu>Cap despesa en aquest període. Toca + per afegir-ne.</p>'
  }</div>`;
}

function vR() {
  const l = mvM(M),
    i = sm(l, 'Ingrés'),
    e = sm(l, 'Despesa'),
    pe = sm(mvM(shift(M, -1)), 'Despesa'),
    c = cash(),
    n = inv(),
    pd = S.mv.filter((m) => !done(m));
  return `<div class=g><div class="card hero"><span class=mu>Patrimoni total</span><div class="big dot">${fm(c + n)}</div><small class=mu>Efectiu ${fm(c)} · Inversions ${fm(n)}</small>${line()}${S.goal ? `<div class=bar style="margin-top:12px"><i style="width:${Math.min(100, ((c + n) / S.goal.t) * 100)}%;background:var(--ac)"></i></div><small class=mu>${S.goal.n}: ${fm(c + n)} de ${fm(S.goal.t)}${S.mg && S.goal.t > c + n ? ' · a ' + fm(S.mg) + '/mes, en ' + Math.ceil((S.goal.t - c - n) / S.mg) + ' mesos' : ''}</small>` : ''}</div>
<div class=card><div class=kp><div><span class=mu>Ingressos</span><b class=ok>${fm(i)}</b></div><div><span class=mu>Despeses</span><b>${fm(e)}</b></div><div><span class=mu>Estalvi</span><b>${fm(i - e)}</b></div><div><span class=mu>% d'estalvi</span><b>${i ? Math.round(((i - e) / i) * 100) : 0}%</b></div></div>${S.mg ? `<div class=cr style="margin-top:12px"><div class=rw><small class=mu>Objectiu d'estalvi del mes</small><small>${fm(i - e)} de ${fm(S.mg)}</small></div><div class=bar style="height:10px"><i style="width:${Math.max(0, Math.min(100, ((i - e) / S.mg) * 100))}%;background:${i - e >= S.mg ? 'var(--ok)' : 'var(--ac)'}"></i></div></div>` : ''}${pe ? `<p class=mu style="margin-top:12px">Despeses respecte ${lb(shift(M, -1))}: <b class="${e > pe ? 'bad' : 'ok'}">${e > pe ? '+' : ''}${Math.round(((e - pe) / pe) * 100)}%</b></p>` : ''}</div>
<div class=card><h3>Ingressos i despeses</h3>${bars(last(6))}</div>${pd.length ? `<div class=card><h3>Pendents</h3>${pd.map(mr).join('')}</div>` : ''}${cb(l, e, 1)}</div>`;
}
