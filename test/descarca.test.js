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
  querySelector() { return null; }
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

// ---- aplicația instalată (Capacitor): cu pluginurile Filesystem + Share, fișierul se scrie în memoria temporară
// a aplicației și se deschide „Partajează” al telefonului; versiunile vechi (fără pluginuri) rămân ca înainte
const textTot = (n) => (n.childNodes || []).map((x) => (x.childNodes ? textTot(x) : x.textContent)).join(' ');
const inAplicatie = async (Plugins, fn) => {
  globalThis.APLICATIE = { platforma: 'android' };
  if (Plugins) globalThis.Capacitor = { Plugins };
  try { return await fn(); } finally { delete globalThis.APLICATIE; delete globalThis.Capacitor; }
};
const csv = () => new Response(BOM_CSV, { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="plata-cu-ora-2026-12-toate.csv"' } });

test('base64 pe bucăți: aceiași octeți și la un fișier mare', async () => {
  const { inBase64 } = await incarca();
  const mare = Buffer.alloc(300000 + 7);
  for (let i = 0; i < mare.length; i++) mare[i] = (i * 31 + 7) % 256;
  assert.equal(await inBase64(new Blob([mare])), mare.toString('base64'));
  assert.equal(await inBase64(new Blob([BOM_CSV])), BOM_CSV.toString('base64'));
  assert.equal(await inBase64(new Blob([])), '');
});

test('aplicația instalată cu pluginuri: scrie în Cache, apoi „Partajează” cu fișierul; butonul ocupat până atunci', async () => {
  const { descarcaFisier } = await incarca();
  const apeluri = [];
  const buton = new El('button');
  buton.append(new Text('⬇️ Toate orele'));
  const Plugins = {
    Filesystem: { writeFile: async (o) => { apeluri.push(['scrie', o]); return { uri: `file:///data/cache/${o.path}` }; } },
    Share: { share: async (o) => { apeluri.push(['partajeaza', o, buton.getAttribute('aria-busy')]); return {}; } },
  };
  globalThis.fetch = async () => csv();
  salvate.length = 0;
  const inainte = body.childNodes.length;
  assert.equal(await inAplicatie(Plugins, () => descarcaFisier('/api/orgs/1/pco.csv?luna=2026-12&toate=1', { buton })), true);
  assert.equal(apeluri.length, 2);
  const [, scris] = apeluri[0];
  assert.equal(scris.path, 'descarcari/plata-cu-ora-2026-12-toate.csv');
  assert.equal(scris.directory, 'CACHE');
  assert.equal(scris.recursive, true);
  assert.ok(Buffer.from(scris.data, 'base64').equals(BOM_CSV), 'aceiași octeți, cu BOM');
  const [, partajat, ocupat] = apeluri[1];
  assert.deepEqual(partajat.files, ['file:///data/cache/descarcari/plata-cu-ora-2026-12-toate.csv']);
  assert.equal(partajat.title, 'plata-cu-ora-2026-12-toate.csv');
  assert.match(partajat.dialogTitle, /Salvează/);
  assert.equal(ocupat, 'true', 'butonul e încă ocupat cât e deschis „Partajează”');
  assert.equal(buton.textContent, '⬇️ Toate orele');
  assert.equal(salvate.length, 0, 'nu și descărcare de browser');
  assert.equal(body.childNodes.length, inainte, 'fără fereastră');

  // numele cu „/” nu iese din folder
  apeluri.length = 0;
  await inAplicatie(Plugins, () => descarcaFisier('/api/x.csv', { nume: '../stat/dec.csv' }));
  assert.equal(apeluri[0][1].path, 'descarcari/..-stat-dec.csv');
});

test('aplicația instalată: renunțarea la „Partajează” nu arată alt mesaj; o eroare a pluginului trece la varianta veche', async () => {
  const { descarcaFisier } = await incarca();
  globalThis.fetch = async () => csv();
  const ferestre = () => body.childNodes.filter((x) => /nu se poate salva din aplicație/.test(textTot(x)));
  const scrie = async (o) => ({ uri: `file:///c/${o.path}` });

  const inainte = ferestre().length;
  await inAplicatie({ Filesystem: { writeFile: scrie }, Share: { share: async () => { throw new Error('Share canceled'); } } },
    () => descarcaFisier('/api/orgs/1/pco.csv'));
  assert.equal(ferestre().length, inainte, 'utilizatorul a renunțat: nimic în plus');

  await inAplicatie({ Filesystem: { writeFile: async () => { throw new Error('disc plin'); } }, Share: { share: async () => ({}) } },
    () => descarcaFisier('/api/orgs/1/pco.csv'));
  assert.equal(ferestre().length, inainte + 1, 'eroare: fereastra de dinainte');
  assert.match(textTot(ferestre().at(-1)), /nu se poate salva din aplicație/);
  ferestre().at(-1).remove();
});

test('aplicația instalată fără pluginuri (versiunea veche din magazin): ca înainte, fereastra cu browserul', async () => {
  const { descarcaFisier } = await incarca();
  globalThis.fetch = async () => csv();
  salvate.length = 0;
  for (const Plugins of [null, {}, { Filesystem: {} }, { Share: { share() {} } }]) {
    const inainte = body.childNodes.length;
    assert.equal(await inAplicatie(Plugins, () => descarcaFisier('/api/orgs/1/pco.csv')), true);
    const f = body.childNodes.at(-1);
    assert.equal(body.childNodes.length, inainte + 1);
    assert.match(textTot(f), /nu se poate salva din aplicație/);
    assert.match(textTot(f), /în browser/);
    f.remove();
  }
  assert.equal(salvate.length, 0);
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
