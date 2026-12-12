// js/prices.js — Preus actuals d'ETF i cripto (Yahoo via proxy, CoinGecko).

async function yf(t) {
  const u = 'https://query1.finance.yahoo.com/v8/finance/chart/' + t;
  for (const x of ['https://api.allorigins.win/raw?url=', 'https://corsproxy.io/?'])
    try {
      return (await (await fetch(x + encodeURIComponent(u))).json()).chart.result[0].meta.regularMarketPrice;
    } catch (e) {}
}

async function px() {
  if (!S.h.length) return;
  const b = $('#rf');
  if (b) b.textContent = 'Actualitzant…';
  let ok = 0;
  for (const h of S.h) {
    let p;
    try {
      p = h.cg
        ? (
            await (
              await fetch('https://api.coingecko.com/api/v3/simple/price?ids=' + h.cg + '&vs_currencies=eur')
            ).json()
          )[h.cg].eur
        : await yf(h.tk);
    } catch (e) {}
    if (p > 0) {
      h.p = p;
      ok++;
    }
  }
  if (ok) {
    S.pt = Date.now();
    save();
  }
  if (b && !ok)
    alert('No s\u2019han pogut obtenir preus. Prova-ho de nou en uns minuts o edita el preu a mà.');
  render();
}
