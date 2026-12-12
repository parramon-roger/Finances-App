// js/views/any.js — Pestanya Any.

function vY() {
  const Y = M.slice(0, 4),
    l = S.mv.filter((m) => m.d.startsWith(Y) && done(m)),
    i = sm(l, 'Ingrés'),
    e = sm(l, 'Despesa'),
    ms = yr(),
    ex = ms.map((y) => sm(mvM(y), 'Despesa')),
    n = ex.filter((x) => x > 0).length || 1,
    mx = ex.indexOf(Math.max(...ex));
  return `<div class=g><div class="card hero"><h3>Resum de ${Y}</h3><div class=kp><div><span class=mu>Ingressos</span><b class=ok>${fm(i)}</b></div><div><span class=mu>Despeses</span><b>${fm(e)}</b></div><div><span class=mu>Estalvi</span><b>${fm(i - e)}</b></div><div><span class=mu>% d'estalvi</span><b>${i ? Math.round(((i - e) / i) * 100) : 0}%</b></div><div><span class=mu>Despesa mitjana al mes</span><b>${fm(e / n)}</b></div><div><span class=mu>Mes més car</span><b>${e ? MN[mx] : '—'}</b></div></div>${S.mg ? `<p class=mu style="margin-top:12px">Objectiu anual d'estalvi: ${fm(i - e)} de ${fm(S.mg * 12)}</p>` : ''}</div>
<div class="card hero"><h3>Ingressos i despeses per mes</h3>${bars(ms)}</div>${cb(l, e, 0)}<div class="card hero"><h3>Evolució del patrimoni</h3>${line() || '<p class=mu>Es dibuixarà quan hi hagi dos mesos de dades.</p>'}</div></div>`;
}
