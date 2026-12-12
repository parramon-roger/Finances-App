// js/charts.js — Gràfics SVG: donut, barres i línia.

const COL = (i) => (i == 0 ? 'var(--ac)' : `hsl(${(i * 47 + 190) % 360} 38% ${i % 2 ? 58 : 42}%)`);

function donut(d, t) {
  let o = 0;
  return (
    '<svg viewBox="0 0 42 42" width="170"><circle cx=21 cy=21 r=15.9 fill=none stroke="var(--ln)" stroke-width=5 />' +
    d
      .map((x, i) => {
        const p = (x.v / t) * 100,
          s = `<circle cx=21 cy=21 r=15.9 fill=none stroke="${COL(i)}" stroke-width=5 stroke-dasharray="${p} ${100 - p}" stroke-dashoffset="${25 - o}"/>`;
        o += p;
        return s;
      })
      .join('') +
    `<text x=21 y=22.5 text-anchor=middle font-size=4.6 fill="var(--tx)" class=dot>${Math.round(t)}€</text></svg>`
  );
}

function bars(ms) {
  const d = ms.map((y) => {
      const l = mvM(y);
      return [y, sm(l, 'Ingrés'), sm(l, 'Despesa')];
    }),
    mx = Math.max(1, ...d.flatMap((r) => [r[1], r[2]])),
    w = 300 / ms.length,
    bw = w * 0.36;
  return (
    '<svg viewBox="0 0 300 125" width="100%">' +
    d
      .map((r, i) => {
        const x = i * w + w * 0.1,
          a = (r[1] / mx) * 90,
          b = (r[2] / mx) * 90;
        return `<rect x=${x} y=${100 - a} width=${bw} height=${a} rx=2 fill="var(--ok)"/><rect x=${x + bw + 1} y=${100 - b} width=${bw} height=${b} rx=2 fill="var(--ac)"/><text x=${x + bw} y=118 text-anchor=middle font-size=8.5 fill="var(--mu)">${MN[+r[0].slice(5) - 1].slice(0, 3)}</text>`;
      })
      .join('') +
    '</svg><small class=mu>Verd: ingressos · Vermell: despeses</small>'
  );
}

const last = (k) => [...Array(k)].map((_, i) => shift(M, i - k + 1)),
  yr = () => [...Array(12)].map((_, i) => M.slice(0, 4) + '-' + String(i + 1).padStart(2, '0'));

function line() {
  const k = Object.keys(S.sn).sort();
  if (k.length < 2) return '';
  const v = k.map((x) => S.sn[x].c + S.sn[x].i),
    mn = Math.min(...v) * 0.98,
    mx = Math.max(...v) * 1.02,
    pt = v.map((y, i) => [12 + i * (276 / (k.length - 1)), 100 - ((y - mn) / (mx - mn || 1)) * 88]);
  return (
    `<svg viewBox="0 0 300 120" width="100%"><polyline points="${pt.map((p) => p.join(',')).join(' ')}" fill=none stroke="var(--tx)" stroke-width=2 stroke-linejoin=round />` +
    pt
      .map(
        (p, i) =>
          `<circle cx=${p[0]} cy=${p[1]} r=${i == pt.length - 1 ? 4.5 : 2.5} fill="${i == pt.length - 1 ? 'var(--ac)' : 'var(--tx)'}"/><text x=${p[0]} y=116 text-anchor=middle font-size=9 fill="var(--mu)">${MN[+k[i].slice(5) - 1].slice(0, 3)}</text>`,
      )
      .join('') +
    '</svg>'
  );
}
