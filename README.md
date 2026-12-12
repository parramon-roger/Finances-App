# Finances

App personal de finances que funciona al navegador (PC i mòbil) i s'instal·la com a PWA.
Sense compilació, sense frameworks i sense servidor: només HTML, CSS i JavaScript.

## Què fa

- **Resum:** patrimoni, ingressos, despeses, estalvi, pressupostos per categoria, pendents i objectius d'estalvi.
- **Moviments:** entrada ràpida (import primer, després categoria), plantilles i cerca.
- **Any:** resum anual, despesa per mes i per categoria, evolució del patrimoni.
- **Inversions:** posicions (quantitat i preu mitjà), valor actual i guany o pèrdua, preus automàtics (ETF i cripto).
- **Més:** comptes, plantilles, pressupostos, objectius, tema, còpies i sincronització opcional.

## Estructura

```
index.html          pàgina única; carrega els scripts en ordre
manifest.json       dades de la PWA (icona, nom)
sw.js               memòria cau per treballar sense xarxa
css/style.css       disseny (variables de tema fosc i clar)
js/
  config.js         emojis de les categories
  defaults.js       estat inicial buit i llista de categories
  utils.js          formats, dates i helpers sense estat
  state.js          estat, localStorage, saldos i càlculs
  charts.js         gràfics SVG (donut, barres, línia)
  sync.js           sincronització opcional amb un repositori privat
  prices.js         preus d'ETF (Yahoo via proxy) i cripto (CoinGecko)
  sheet.js          full d'entrada de moviments (botó +)
  views/            una pestanya per fitxer: resum, moviments, any, inversions, mes
  main.js           navegació, render i arrencada (es carrega l'últim)
tests/              proves automàtiques dels càlculs
```

Els scripts són clàssics (no mòduls) i comparteixen l'àmbit global; l'ordre de `index.html` importa.

## Desplegament (GitHub Pages)

1. Puja el contingut d'aquesta carpeta a un repositori públic (arrossega la carpeta a la web de GitHub).
2. Settings → Pages → Deploy from a branch → `main` / `/ (root)`.
3. Obre `https://USUARI.github.io/REPO/` al mòbil i instal·la l'app des de Chrome.

El repositori només conté el codi. **Les teves dades viuen al navegador** (localStorage) i mai surten del dispositiu,
tret que activis la sincronització. Fes còpies amb *Més → Exporta còpia* i restaura-les amb *Importa còpia*.
`.gitignore` evita pujar `finances-*.json` per error.

## Sincronització (opcional)

Desa les dades en un repositori **privat** de GitHub, via l'API de contingut. Crea el repositori, genera un token
*fine-grained* amb permís *Contents: Read and write* només per a aquest repositori, i introdueix-los a
*Més → Sincronització → Configura*. Els moviments es fusionen per identificador, amb esborrats propagats.

## Preus

- ETF i accions: Yahoo Finance mitjançant proxies CORS gratuïts. Cal el ticker de Yahoo (p. ex. `EUNL.DE`).
- Cripto: CoinGecko, amb l'identificador (p. ex. `bitcoin`).
- Si els preus no es poden obtenir, es pot escriure el preu actual a mà a l'editor de la posició.

## Desenvolupament

```
npm install     # només per a Prettier
npm test        # proves dels càlculs, sense navegador
npm run format
```

Per servir-la en local: `python3 -m http.server` i obre `http://localhost:8000`.

### Afegir una pestanya

1. Crea `js/views/nom.js` amb una funció `vNom()` que retorni HTML.
2. Afegeix el `<script>` a `index.html` (abans de `main.js`) i el fitxer a `sw.js`.
3. Afegeix el botó a `<nav>` i la funció al mapa de `render()` a `js/main.js`.

### Afegir una categoria per defecte

Edita `CATS_EXPENSE` o `CATS_INCOME` a `js/defaults.js` i l'emoji a `js/config.js`.
