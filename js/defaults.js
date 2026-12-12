// js/defaults.js — Estat inicial d'una instal·lació nova (sense dades personals).

const CATS_EXPENSE = [
  'Supermercat',
  'Restaurants i sopars',
  'Begudes / bar',
  'Sortir de festa',
  'Barbacoes i àpats amb amics',
  'Concerts i esdeveniments',
  'Cinema i oci',
  'Subscripcions',
  'Gasolina',
  'Cotxe',
  'Transport públic',
  'Impostos',
  'Assegurances',
  'Telèfon i internet',
  'Habitatge',
  'Llar i bricolatge',
  'Compres',
  'Roba',
  'Tecnologia',
  'Esport',
  'Salut',
  'Cura personal',
  'Formació',
  'Viatges',
  'Regals',
  'Loteria i jocs',
  'Comissions bancàries',
  'Altres despeses',
];
const CATS_INCOME = [
  'Nòmina',
  'Interessos Trade Republic',
  'Dividends',
  'Reemborsaments',
  'Declaració de la renta',
  'Altres ingressos',
];

const newState = () => ({
  od: '2000-01-01', // els saldos compten els moviments des d'aquesta data
  acc: ['BBVA', 'Trade Republic', 'Revolut', 'Efectiu'].map((n) => ({ n, o: 0 })),
  mv: [],
  h: [],
  tp: [],
  sn: {},
  bg: {},
  dl: [],
  cx: [...CATS_EXPENSE],
  ci: [...CATS_INCOME],
  tae: 0.03,
});
