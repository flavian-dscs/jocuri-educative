'use strict';
// ⬇️ descarca.js: fișierele de la server (statul plății cu ora, exporturile pentru Excel, documentele) se cer cu fetch
// și se salvează din octeții primiți. Butonul arată „Se pregătește fișierul…”, o eroare apare ca mesaj, iar după
// timpul de așteptare cererea se oprește (pagina nu mai rămâne „în gând”). Rulare: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// ---- un DOM cât să meargă h(), toast() și butonul
class Node {}
class Text extends Node {
  constructor(t) { super(); this.textContent = String(t); }
}
class El extends Node {
  constructor(tag) {
    super();
    this.tagName = tag.toUpperCase();
    this.childNodes = [];
    this.attrs = {};
    this.style = { setProperty() {} };
    this.dataset = {};
    const cls = new Set();
    this.classList = { add: (c) => cls.add(c), remove: (c) => cls.delete(c), contains: (c) => cls.has(c) };
    this.clicks = 0;
  }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  removeAttribute(k) { delete this.attrs[k]; }
  addEventListener() {}
  append(...c) { for (const x of c) { x.parentNode = this; this.childNodes.push(x); } }
  replaceChildren(...c) { this.childNodes = []; this.append(...c); }
  remove() { if (this.parentNode) this.parentNode.childNodes = this.parentNode.childNodes.filter((x) => x !== this); }
  click() { this.clicks++; salvate.push({ href: this.getAttribute('href'), download: this.getAttribute('download') }); }
  get textContent() { return this.childNodes.map((x) => x.textContent).join(''); }
  set textContent(t) { this.childNodes = [new Text(t)]; }
}
const salvate = [];
const body = new El('body');
globalThis.Node = Node;
globalThis.document = { body, createElement: (t) => new El(t), createTextNode: (t) => new Text(t), fullscreenElement: null, addEventListener() {}, removeEventListener() {} };
globalThis.window = globalThis;
globalThis.location = { href: 'http://localhost/scoala/1/plata-cu-ora' };
const bloburi = new Map();
URL.createObjectURL = (b) => { const u = `blob:test/${bloburi.size}`; bloburi.set(u, b); return u; };
URL.revokeObjectURL = () => {};
const mesaje = () => body.childNodes.flatMap((x) => x.childNodes || []).map((t) => t.textContent);

// modulele paginii sunt ES (în browser); aici le încărcăm ca data: URL, cu ui.js legat la fel
let modul = null;
const incarca = async () => {
  if (modul) return modul;
  const js = (f) => fs.readFileSync(path.join(__dirname, '..', 'public', 'js', f), 'utf8');
  const url = (src) => `data:text/javascript;base64,${Buffer.from(src).toString('base64')}`;
  modul = await import(url(js('descarca.js').replace("from './ui.js'", `from '${url(js('ui.js'))}'`)));
  return modul;
};

const BOM_CSV = Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), Buffer.from('"Numele și prenumele";"Total ore"\r\n"Ana Popa";"12"', 'utf8')]);

test('numele fișierului din antetul Content-Disposition', async () => {
  const { numeDinAntet } = await incarca();
  assert.equal(numeDinAntet('attachment; filename="plata-cu-ora-2026-12-toate.csv"'), 'plata-cu-ora-2026-12-toate.csv');
  assert.equal(numeDinAntet("attachment; filename=\"x.csv\"; filename*=UTF-8''stat-%C8%99coal%C4%83.csv"), 'stat-școală.csv');
  assert.equal(numeDinAntet('attachment; filename=raport.csv'), 'raport.csv');
  assert.equal(numeDinAntet(null), null);
});

test('descarcă: octeții neschimbați (cu BOM), numele, butonul ocupat și apoi refăcut', async () => {
  const { descarcaFisier } = await incarca();
  let laCerere = null;
  const buton = new El('a');
  buton.append(new Text('⬇️ Toate orele'));
  globalThis.fetch = async (url, o) => {
    laCerere = { url, text: buton.textContent, busy: buton.getAttribute('aria-busy'), credentials: o.credentials };
    return new Response(BOM_CSV, { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="plata-cu-ora-2026-12-toate.csv"' } });
  };
  salvate.length = 0;
  assert.equal(await descarcaFisier('/api/orgs/1/pco.csv?luna=2026-12&toate=1', { buton }), true);
  assert.deepEqual(laCerere, { url: '/api/orgs/1/pco.csv?luna=2026-12&toate=1', text: '⏳ Se pregătește fișierul…', busy: 'true', credentials: 'same-origin' });
  assert.equal(buton.textContent, '⬇️ Toate orele', 'textul butonului revine');
  assert.equal(buton.getAttribute('aria-busy'), null);
  assert.equal(salvate.length, 1);
  assert.equal(salvate[0].download, 'plata-cu-ora-2026-12-toate.csv');
  const blob = bloburi.get(salvate[0].href);
  assert.equal(blob.type, 'text/csv; charset=utf-8');
  assert.ok(Buffer.from(await blob.arrayBuffer()).equals(BOM_CSV), 'aceiași octeți, BOM-ul rămâne');

  // numele dat de link are întâietate
  salvate.length = 0;
  await descarcaFisier('/api/orgs/1/pco.csv?luna=2026-12', { nume: 'statul.csv' });
  assert.equal(salvate[0].download, 'statul.csv');
});

test('descarcă: refuzul serverului apare ca mesaj, nu ca pagină', async () => {
  const { descarcaFisier } = await incarca();
  globalThis.fetch = async () => new Response(JSON.stringify({ error: 'Statul îl descarcă directorul, secretariatul și contabilitatea.' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
  salvate.length = 0;
  assert.equal(await descarcaFisier('/api/orgs/1/pco.csv'), false);
  assert.equal(salvate.length, 0);
  assert.ok(mesaje().includes('Statul îl descarcă directorul, secretariatul și contabilitatea.'));
});

test('descarcă: după timpul de așteptare cererea se oprește, iar al doilea clic nu mai cere o dată', async () => {
  const { descarcaFisier } = await incarca();
  let cereri = 0;
  globalThis.fetch = (_url, o) => { cereri++; return new Promise((_ok, nu) => o.signal.addEventListener('abort', () => nu(new DOMException('oprit', 'AbortError')))); };
  const buton = new El('button');
  buton.append(new Text('⬇️ Pentru Excel'));
  const t0 = Date.now();
  const prima = descarcaFisier('/api/orgs/1/cab.csv?an=2026', { buton, asteptam: 150 });
  assert.equal(await descarcaFisier('/api/orgs/1/cab.csv?an=2026', { buton, asteptam: 150 }), false, 'al doilea clic');
  assert.equal(await prima, false);
  assert.ok(Date.now() - t0 < 1000);
  assert.equal(cereri, 1);
  assert.equal(buton.textContent, '⬇️ Pentru Excel');
  assert.ok(mesaje().some((m) => /nu a venit în/.test(m)), 'mesajul de așteptare depășită');
});

test('linkurile de descărcare spre server din pagini au atributul download (le preia descarca.js)', () => {
  const dir = path.join(__dirname, '..', 'public', 'js', 'views');
  const lipsa = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js'))) {
    fs.readFileSync(path.join(dir, f), 'utf8').split('\n').forEach((rand, i) => {
      for (const m of rand.matchAll(/h\('a', \{[^}]*href: `\/api\/[^`]*(\.csv|csv|export|descarca)[^`]*`[^}]*\}/g)) if (!/download:/.test(m[0])) lipsa.push(`${f}:${i + 1}`);
    });
  }
  assert.deepEqual(lipsa, []);
  const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'app.js'), 'utf8');
  assert.match(app, /leagaDescarcarile\(\)/, 'aplicația școlii leagă descărcările');
});
