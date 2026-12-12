// js/sync.js — Sincronització opcional amb un repositori privat de GitHub.

function mg(l, r) {
  const dl = [...new Set([...(l.dl || []), ...(r.dl || [])])],
    m = new Map();
  [...l.mv, ...r.mv].forEach((x) => {
    const o = m.get(x.id);
    if (!o || (x.u || 0) > (o.u || 0)) m.set(x.id, x);
  });
  const w = (r.ts || 0) > (l.ts || 0) ? r : l;
  return {
    ...w,
    bg: w.bg || {},
    mv: [...m.values()].filter((x) => !dl.includes(x.id)),
    dl,
    sn: { ...r.sn, ...l.sn, ...w.sn },
  };
}

async function sync(man) {
  if (!SY.t || !SY.r) return;
  const u = `https://api.github.com/repos/${SY.r}/contents/finances.json`,
    H = { Authorization: 'Bearer ' + SY.t, Accept: 'application/vnd.github+json' };
  try {
    const g = await fetch(u, { cache: 'no-store', headers: H });
    let sha,
      ch = SY.d;
    if (g.ok) {
      const j = await g.json();
      sha = j.sha;
      S = mg(S, JSON.parse(b64d(j.content)));
    } else if (g.status == 404) ch = 1;
    else throw g.status;
    if (ch) {
      S.ts = Date.now();
      lsv();
      const w = await fetch(u, {
        method: 'PUT',
        headers: { ...H, 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: 'sync', content: b64e(JSON.stringify(S)), sha }),
      });
      if (!w.ok) throw w.status;
      SY.d = 0;
    } else lsv();
    SY.s =
      'Sincronitzat a les ' + new Date().toLocaleTimeString('ca', { hour: '2-digit', minute: '2-digit' });
    lsy();
    render();
  } catch (e) {
    SY.s = 'Error de sincronització (' + e + ')';
    lsy();
    if (man) alert(SY.s);
    render();
  }
}

function cs() {
  const r = prompt('Repositori privat de GitHub (usuari/repo)', SY.r || '');
  if (!r) return;
  const t = prompt('Token de GitHub (permís Contents, només aquest repositori)', SY.t || '');
  if (!t) return;
  SY = { r: r.trim(), t: t.trim(), d: 1 };
  lsy();
  sync(1);
}
