// js/utils.js — Funcions petites i sense estat: formats, dates, text.

const em = (c) => EM[c] || '•',
  $ = (q) => document.querySelector(q),
  MN = [
    'Gener',
    'Febrer',
    'Març',
    'Abril',
    'Maig',
    'Juny',
    'Juliol',
    'Agost',
    'Setembre',
    'Octubre',
    'Novembre',
    'Desembre',
  ];

const fm = (n) =>
  (n < 0 ? '−' : '') +
  Math.abs(n).toLocaleString('ca-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) +
  ' €';

const td = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);

const done = (m) => m.st !== 'Pendent',
  num = (v) => parseFloat(String(v).replace(',', '.'));

const lb = (y) => MN[+y.slice(5) - 1] + ' ' + y.slice(0, 4),
  shift = (y, n) => {
    let i = +y.slice(0, 4) * 12 + (+y.slice(5) - 1) + n;
    return Math.floor(i / 12) + '-' + String((i % 12) + 1).padStart(2, '0');
  };

const pc = (g, c) => (c ? (g / c) * 100 : 0),
  sg = (n) => (n >= 0 ? '+' : '') + fm(n);

const b64e = (t) => btoa(unescape(encodeURIComponent(t))),
  b64d = (t) => decodeURIComponent(escape(atob(t.replace(/\n/g, ''))));

const esc = (t) => String(t).replace(/"/g, '&quot;');
