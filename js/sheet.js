// js/sheet.js — Full d'entrada de moviments (el botó +) i les seves accions.

const cats = () => (F.t == 'Ingrés' ? S.ci : S.cx);

function op(m) {
  F = m
    ? { ...m, v: String(m.v).replace('.', ',') }
    : {
        id: 0,
        t: 'Despesa',
        d: td(),
        a: S.acc[0].n,
        v: '',
        c: '',
        s: '',
        to: '',
        h: S.h[0] && S.h[0].id,
        st: '',
      };
  sh();
}

const ed = (id) => op(S.mv.find((m) => m.id == id)),
  cl = () => ($('#sh').innerHTML = '');

function stp(x) {
  F.t = x;
  F.c = '';
  if (x == 'Inversió') F.a = 'Trade Republic';
  if (x == 'Transferència') F.to = S.acc.find((a) => a.n != F.a).n;
  sh();
}

function sh() {
  const t = F.t,
    o = (l, v) => l.map((x) => `<option ${x == v ? 'selected' : ''}>${x}</option>`).join(''),
    an = S.acc.map((a) => a.n),
    h = S.h.find((x) => x.id == F.h),
    v = num(F.v);
  $('#sh').innerHTML =
    `<div class=bk onclick="cl()"></div><div class=sheet><div class=seg>${['Despesa', 'Ingrés', 'Transferència', 'Inversió'].map((x) => `<button class="${x == t ? 'on' : ''}" onclick="stp('${x}')">${x == 'Transferència' ? 'Transf.' : x}</button>`).join('')}</div>
${F.id ? '' : `<div class=chips>${S.tp.map((p, i) => `<button class=chip onclick="tpl(${i})">⚡ ${p.n}</button>`).join('')}</div>`}
<input class="amt dot" id=am inputmode=decimal placeholder="0,00" value="${F.v}" oninput="F.v=this.value;ci()">
${
  t == 'Despesa' || t == 'Ingrés'
    ? `<div class=chips>${cats()
        .map(
          (c, i) =>
            `<button class="chip ${c == F.c ? 'on' : ''}" onclick="F.c=cats()[${i}];sh()">${em(c)} ${c}</button>`,
        )
        .join('')}<button class=chip onclick="nc()">+ Nova</button></div>`
    : ''
}
${t == 'Inversió' ? `<select onchange="F.h=+this.value;sh()">${S.h.map((x) => `<option value=${x.id} ${x.id == F.h ? 'selected' : ''}>${x.n}</option>`).join('')}</select><small class=mu id=ci>${v > 0 && h && h.p ? '≈ ' + (v / h.p).toFixed(5) + ' participacions a ' + fm(h.p) : ''}</small>` : ''}
<select onchange="F.a=this.value">${o(an, F.a)}</select>${
      t == 'Transferència'
        ? `<select onchange="F.to=this.value">${o(
            an.filter((x) => x != F.a),
            F.to,
          )}</select>`
        : ''
    }
<input type=date value="${F.d}" onchange="F.d=this.value"><input placeholder="Descripció (opcional)" value="${F.s || ''}" oninput="F.s=this.value">
<label class=mu><input type=checkbox style="width:auto" ${F.st ? 'checked' : ''} onchange="F.st=this.checked?'Pendent':''"> Pendent de cobrar o pagar</label>
<button class=sv onclick="sv()">Desa</button><div class=chips><button class=chip onclick="st2()">Desa com a plantilla</button>${F.id ? `<button class=chip onclick="dl(${F.id})">Elimina</button>` : ''}</div></div>`;
  if (!F.id && !F.v) $('#am').focus();
}

function ci() {
  const e = $('#ci'),
    h = S.h.find((x) => x.id == F.h),
    v = num(F.v);
  if (e)
    e.textContent = v > 0 && h && h.p ? '≈ ' + (v / h.p).toFixed(5) + ' participacions a ' + fm(h.p) : '';
}

const tpl = (i) => {
    F = { ...F, ...S.tp[i] };
    sh();
  },
  nc = () => {
    const n = prompt('Nom de la categoria');
    if (n) {
      cats().push(n.replace(/['"]/g, ''));
      save();
      sh();
    }
  };

function rev(m) {
  if (m.t == 'Inversió' && m.h && m.q) {
    const h = S.h.find((x) => x.id == m.h);
    if (h) {
      h.q -= m.q;
      h.c -= m.v;
    }
  }
}

function sv() {
  const v = num(F.v);
  if (!(v > 0)) return alert('Escriu un import més gran que 0');
  if (F.t == 'Despesa' && !F.c && !confirm('Sense categoria. Vols desar-ho igualment?')) return;
  const old = S.mv.find((m) => m.id == F.id);
  if (old) {
    rev(old);
    S.mv = S.mv.filter((m) => m != old);
  }
  const m = { ...F, v, id: F.id || Date.now(), u: Date.now() };
  if (m.t == 'Inversió') {
    const h = S.h.find((x) => x.id == m.h);
    if (!h) return alert('Afegeix primer una posició a Inversions');
    m.q = h.p ? v / h.p : 0;
    h.q += m.q;
    h.c += v;
  } else {
    delete m.h;
    delete m.q;
  }
  if (m.t == 'Transferència' || m.t == 'Inversió') m.c = '';
  if (m.t != 'Transferència') delete m.to;
  S.mv.push(m);
  M = m.d.slice(0, 7);
  save();
  cl();
  render();
}

const dl = (id) => {
  if (!confirm('Eliminar aquest moviment?')) return;
  const m = S.mv.find((x) => x.id == id);
  rev(m);
  S.dl.push(id);
  S.mv = S.mv.filter((x) => x != m);
  save();
  cl();
  render();
};

const st2 = () => {
    const n = prompt('Nom de la plantilla', F.s || F.c);
    if (n) {
      S.tp.push({ n, t: F.t, c: F.c, a: F.a, v: F.v, s: F.s, h: F.h, to: F.to });
      save();
      sh();
    }
  },
  dt = (i) => {
    S.tp.splice(i, 1);
    save();
    render();
  };
