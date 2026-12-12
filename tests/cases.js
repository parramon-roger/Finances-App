test('un estat nou és buit i totes les pestanyes es poden dibuixar', () => {
  assert.equal(cash(), 0);
  assert.equal(inv(), 0);
  assert.equal(S.h.length, 0);
  for (const t of ['r', 'm', 'y', 'i', 'x']) {
    tab = t;
    render();
    assert(!/NaN|undefined/.test(el.innerHTML), 'NaN o undefined a la pestanya ' + t);
  }
});

test('saldos: ingrés, despesa i transferència', () => {
  const base = { d: '2026-01-02', a: 'BBVA', c: '', s: '', st: '' };
  S.mv.push({ ...base, id: 1, t: 'Ingrés', v: 1000 }, { ...base, id: 2, t: 'Despesa', v: 200 },
    { ...base, id: 3, t: 'Transferència', to: 'Revolut', v: 300 });
  const b = bal();
  assert.equal(b.BBVA, 500);
  assert.equal(b.Revolut, 300);
  S.mv.push({ ...base, id: 4, t: 'Despesa', v: 50, st: 'Pendent' });
  assert.equal(bal().BBVA, 500, 'un moviment pendent no ha de comptar');
  S.mv = [];
});

test('afegir una posició amb quantitat i preu mitjà', () => {
  ph(-1);
  Object.assign(G, { n: 'Test ETF', tk: 'tst.de', q: '10', a: '50,5', p: '60' });
  hv();
  assert.equal(S.h[0].tk, 'TST.DE');
  assert.equal(S.h[0].c, 505);
  assert.equal(inv(), 600);
});

test('una compra des del formulari suma participacions i cost', () => {
  op();
  Object.assign(F, { t: 'Inversió', h: S.h[0].id, v: '120' });
  sv();
  assert.equal(S.h[0].q, 12);
  assert.equal(S.h[0].c, 625);
});

test('eliminar la compra desfà la posició', () => {
  dl(S.mv.find((m) => m.t == 'Inversió').id);
  assert.equal(S.h[0].q, 10);
  assert.equal(S.h[0].c, 505);
});

test('eliminar una posició no trenca el formulari de moviments', () => {
  ph(0);
  hd();
  assert.equal(S.h.length, 0);
  op();
  sh();
  tab = 'i';
  render();
  assert(!/NaN|undefined/.test(el.innerHTML));
});

test('fusió de dades: unió de moviments i esborrats', () => {
  const a = { mv: [{ id: 1, u: 1 }, { id: 2, u: 1 }], dl: [], ts: 5, sn: {} };
  const b = { mv: [{ id: 1, u: 9, x: 1 }, { id: 3, u: 1 }], dl: [2], ts: 3, sn: {} };
  const m = mg(a, b).mv;
  assert.deepEqual(m.map((x) => x.id).sort(), [1, 3]);
  assert.equal(m.find((x) => x.id == 1).x, 1, 'guanya la versió més recent');
});

test('objectius: desar i eliminar', () => {
  go2();
  Object.assign(O, { n: 'Fons', t: '5000', m: '300' });
  ov();
  assert.equal(S.goal.t, 5000);
  assert.equal(S.mg, 300);
  go2();
  Object.assign(O, { t: '', m: '' });
  ov();
  assert(!S.goal && !S.mg);
});
