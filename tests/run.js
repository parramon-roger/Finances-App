// Executa els scripts de l'app (en l'ordre d'index.html) en un navegador simulat i després els casos de cases.js.
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const srcs = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
const prelude = `
const el = { innerHTML: '', classList: { toggle() {} }, focus() {}, textContent: '' };
const store = {};
var localStorage = { getItem: (k) => store[k] || null, setItem: (k, v) => (store[k] = v) };
var document = { addEventListener() {}, documentElement: { dataset: {} }, querySelector: () => el, querySelectorAll: () => [], createElement: () => ({ click() {} }) };
var navigator = {}, scrollTo = () => {}, alert = () => {}, confirm = () => true, prompt = () => null;
var fetch = () => Promise.reject(new Error('sense xarxa'));
let failed = 0;
function test(name, fn) { try { fn(); console.log('  ok   ' + name); } catch (e) { failed++; console.log('  FALLA ' + name + '\\n       ' + e.message); } }
`;
const code = prelude + srcs.map((s) => fs.readFileSync(path.join(root, s), 'utf8')).join('\n') +
  '\n' + fs.readFileSync(path.join(__dirname, 'cases.js'), 'utf8') + '\nfailed;';
const failed = vm.runInNewContext(code, { assert, console, Date, Math, JSON, Promise, setTimeout, clearTimeout });
console.log(failed ? `\n${failed} prova(es) han fallat` : '\nTotes les proves han passat');
process.exit(failed ? 1 : 0);
