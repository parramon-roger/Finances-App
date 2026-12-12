// js/views/inversions.js — Pestanya Inversions i editor de posicions.

function tri() {
  const y = td().slice(0, 4),
    q = {};
  S.mv
    .filter((m) => m.c == 'Interessos Trade Republic')
    .forEach((m) => {
      const k = m.d.slice(0, 7);
      q[k] = (q[k] || 0) + m.v;
    });
  const r = Object.entries(q)
      .filter(([k]) => k.startsWith(y))
      .reduce((a, [, v]) => a + v, 0),
    e = (bal()['Trade Republic'] || 0) * (Math.pow(1 + S.tae, 1 / 12) - 1);
  return `<div class=card><h3>Interessos Trade Republic</h3><div class=kp><div><span class=mu>Cobrat ${y}</span><b>${fm(r)}</b></div><div><span class=mu>Esperat al mes (${S.tae * 100}% TAE)</span><b>${fm(e)}</b></div></div><div style="margin-top:12px">${Object.keys(
    q,
  )
    .sort()
    .reverse()
    .map((k) => `<div class=rw><small class=mu>${lb(k)}</small><b>${fm(q[k])}</b></div>`)
    .join('')}</div></div>`;
}

function vI() {
  const n = inv(),
    c = cost(),
    g = n - c,
    H = S.h.filter((h) => h.q > 0),
    m = Math.max(n, c, 1),
    mx = Math.max(1, ...H.map((h) => Math.max(h.q * h.p, h.c))),
    ma = Math.max(1, ...H.map((h) => Math.abs(pc(h.q * h.p - h.c, h.c)))),
    col = g >= 0 ? 'var(--ok)' : 'var(--ac)',
    d = H.map((h) => ({ l: h.n, v: h.q * h.p })).sort((a, b) => b.v - a.v);
  return `<div class=g><div class="card hero"><span class=mu>Valor actual</span><div class="big dot">${fm(n)}</div><b class="${g >= 0 ? 'ok' : 'bad'}">${sg(g)} (${pc(g, c).toFixed(1)}%)</b>
<div class=cr style="margin-top:14px"><div class=rw><small class=mu>Invertit</small><small>${fm(c)}</small></div><div class=bar style="height:10px"><i style="width:${(c / m) * 100}%;opacity:.5"></i></div></div>
<div class=cr><div class=rw><small class=mu>Valor actual</small><small>${fm(n)}</small></div><div class=bar style="height:10px"><i style="width:${(n / m) * 100}%;background:${col}"></i></div></div>
<button class=btn id=rf onclick="px()">Actualitza preus</button><button class=btn onclick="ph(-1)">+ Afegeix posició</button><br><small class=mu>${S.pt ? 'Últims preus: ' + new Date(S.pt).toLocaleString('ca') : 'Preus guardats'}.</small></div>
${
  H.length
    ? `<div class=card><h3>Invertit i valor actual</h3>${H.map((h) => {
        const v = h.q * h.p,
          l = v - h.c;
        return `<div class=cr><div class=rw><b>${h.n}</b><small class="${l >= 0 ? 'ok' : 'bad'}">${sg(l)}</small></div><div class=bar><i style="width:${(h.c / mx) * 100}%;opacity:.5"></i></div><div class=bar><i style="width:${(v / mx) * 100}%;background:${l >= 0 ? 'var(--ok)' : 'var(--ac)'}"></i></div><small class=mu>Invertit ${fm(h.c)} · Actual ${fm(v)}</small></div>`;
      }).join('')}</div>
<div class=card><h3>Guany o pèrdua per posició</h3>${H.map((h) => {
        const p = pc(h.q * h.p - h.c, h.c),
          w = (Math.abs(p) / ma) * 50;
        return `<div class=cr><div class=rw><span>${h.n}</span><b class="${p >= 0 ? 'ok' : 'bad'}">${p >= 0 ? '+' : ''}${p.toFixed(1)}%</b></div><div style="position:relative;height:8px;background:var(--ln);border-radius:9px"><i style="position:absolute;top:0;bottom:0;border-radius:9px;background:${p >= 0 ? 'var(--ok)' : 'var(--ac)'};${p >= 0 ? 'left' : 'right'}:50%;width:${w}%"></i><u style="position:absolute;left:50%;top:-2px;bottom:-2px;width:1px;background:var(--mu)"></u></div></div>`;
      }).join('')}</div>
<div class=card><h3>Distribució</h3><div class=dn>${donut(d, n)}<div style="flex:1;min-width:150px">${d.map((x, i) => `<div class=rw style="margin:6px 0"><small><span style="color:${COL(i)}">●</span> ${x.l}</small><small class=mu>${((x.v / n) * 100).toFixed(0)}%</small></div>`).join('')}</div></div></div>`
    : '<div class=card><p class=mu>Afegeix la teva primera posició amb el botó de dalt.</p></div>'
}
<div class="card hero"><h3>Cartera</h3>${S.h
    .map((h, i) => {
      const v = h.q * h.p,
        l = v - h.c;
      return `<div class=pr onclick="ph(${i})"><div class=rw><b>${h.n}</b><b>${fm(v)}</b></div><div class=rw><small class=mu>${h.q.toFixed(4)} part. · mitjana ${fm(h.q ? h.c / h.q : 0)} · actual ${fm(h.p)}</small><small class="${l >= 0 ? 'ok' : 'bad'}">${sg(l)} (${pc(l, h.c).toFixed(1)}%)</small></div></div>`;
    })
    .join(
      '',
    )}<small class=mu>Toca una posició per editar-ne la quantitat, el preu mitjà o el ticker.</small></div>${tri()}</div>`;
}

let G = {};

function ph(i) {
  const h = i < 0 ? { id: Date.now(), n: '', tk: '', cg: '', q: 0, c: 0, p: 0 } : S.h[i];
  G = {
    i,
    id: h.id,
    n: h.n,
    k: h.cg ? 'c' : 'y',
    tk: h.cg || h.tk || '',
    q: h.q ? String(+h.q.toFixed(6)).replace('.', ',') : '',
    a: h.q ? (h.c / h.q).toFixed(4).replace('.', ',') : '',
    p: h.p ? String(h.p).replace('.', ',') : '',
  };
  hs();
}

function hs() {
  const q = num(G.q),
    a = num(G.a);
  $('#sh').innerHTML =
    `<div class=bk onclick="cl()"></div><div class=sheet><h3>${G.i < 0 ? 'Nova posició' : 'Edita la posició'}</h3>
<input placeholder="Nom (p. ex. iShares Core MSCI World)" value="${esc(G.n)}" oninput="G.n=this.value">
<div class=seg><button class="${G.k == 'y' ? 'on' : ''}" onclick="G.k='y';hs()">ETF o acció</button><button class="${G.k == 'c' ? 'on' : ''}" onclick="G.k='c';hs()">Cripto</button></div>
<input placeholder="${G.k == 'y' ? 'Ticker de Yahoo (p. ex. EUNL.DE)' : 'Id de CoinGecko (p. ex. bitcoin)'}" value="${G.tk}" oninput="G.tk=this.value">
<input inputmode=decimal placeholder="Quantitat (participacions)" value="${G.q}" oninput="G.q=this.value;hi()">
<input inputmode=decimal placeholder="Preu mitjà de compra (€)" value="${G.a}" oninput="G.a=this.value;hi()">
<input inputmode=decimal placeholder="Preu actual (€), opcional" value="${G.p}" oninput="G.p=this.value">
<small class=mu id=hi>${q > 0 && a > 0 ? 'Invertit: ' + fm(q * a) : ''}</small><button class=sv onclick="hv()">Desa</button>${G.i >= 0 ? '<div class=chips><button class=chip onclick="hd()">Elimina la posició</button></div>' : ''}</div>`;
}

function hi() {
  const q = num(G.q),
    a = num(G.a),
    e = $('#hi');
  if (e) e.textContent = q > 0 && a > 0 ? 'Invertit: ' + fm(q * a) : '';
}

function hv() {
  const q = num(G.q) || 0,
    a = num(G.a) || 0,
    t = G.tk.trim();
  if (!G.n.trim() || !t) return alert('Posa un nom i un ticker');
  if (q > 0 && !(a > 0)) return alert('Posa el preu mitjà de compra');
  const h = {
    id: G.id,
    n: G.n.trim(),
    tk: G.k == 'y' ? t.toUpperCase() : null,
    cg: G.k == 'c' ? t.toLowerCase() : null,
    q,
    c: q * a,
    p: num(G.p) || (G.i >= 0 ? S.h[G.i].p : 0) || a,
  };
  if (G.i < 0) S.h.push(h);
  else S.h[G.i] = h;
  save();
  cl();
  render();
  if (G.i < 0) px();
}

function hd() {
  if (!confirm('Eliminar aquesta posició? Els moviments ja registrats es mantenen.')) return;
  S.h.splice(G.i, 1);
  save();
  cl();
  render();
}
