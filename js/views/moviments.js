// js/views/moviments.js — Pestanya Moviments.

const mr = (m) => {
  const x = m.t == 'Ingrés';
  return `<div class=row onclick="ed(${m.id})"><i>${m.t == 'Transferència' ? '↔️' : m.t == 'Inversió' ? '📈' : em(m.c)}</i><div><b>${m.s || m.c || m.t}</b><small class=mu>${m.c || m.t} · ${m.a}${m.t == 'Transferència' ? ' → ' + m.to : ''}${done(m) ? '' : ' · pendent'}</small></div><b class="${x ? 'ok' : ''}">${x ? '+' : m.t == 'Despesa' ? '−' : ''}${fm(m.v).replace('−', '')}</b></div>`;
};

function lst() {
  let l = S.mv.filter((m) => m.d.startsWith(M));
  if (Q) l = l.filter((m) => ((m.s || '') + m.c + m.a).toLowerCase().includes(Q.toLowerCase()));
  l.sort((a, b) => b.d.localeCompare(a.d) || b.id - a.id);
  let h = '',
    ld = '';
  for (const m of l) {
    if (m.d != ld) {
      ld = m.d;
      h += `<div class=dh>${+m.d.slice(8)} ${MN[+m.d.slice(5, 7) - 1]}</div>`;
    }
    h += mr(m);
  }
  return `<div class=card>${h || '<p class=mu>Cap moviment.</p>'}</div>`;
}

const vM = () =>
  `<input class=in placeholder="Cerca moviments…" value="${Q}" oninput="Q=this.value;$('#lst').innerHTML=lst()"><div id=lst>${lst()}</div>`;
