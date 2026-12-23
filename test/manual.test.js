// 📘 Manualul aplicației: fiecare pagină din meniu are cel puțin un articol, iar articolele trimit doar spre pagini care există.
// Când adăugați o pagină nouă: scrieți și articolul (public/js/manual/art-*.js), în același commit.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const manual = require('../server/manual');

const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'app.js'), 'utf8');
// rutele aplicației, așa cum sunt scrise în lista routes
const RUTE = new Set([...app.matchAll(/^\s*\['(\/[^']*)',\s*\w/gm)].map((m) => m[1]));
// clasa: rutele din sectiuneClasa sunt scrise cu .map(k => [`/clasa/:id/${k}`, ...])
for (const m of app.matchAll(/\[([^\]]+)\]\.map\(\(k\) => \[`\/clasa\/:id\/\$\{k\}`/g)) for (const k of m[1].matchAll(/'([\w-]+)'/g)) RUTE.add(`/clasa/:id/${k[1]}`);
const ROLURI = new Set(['director', 'profesor', 'secretariat', 'contabilitate', 'proiect']);

test('rutele aplicației se citesc din app.js', () => {
  for (const r of ['/manual', '/scoala/:orgId/alop', '/clasa/:id', '/clasa/:id/teme', '/profil']) assert.ok(RUTE.has(r), `lipsește ${r}`);
});

test('articolele sunt complete și au id-uri unice', () => {
  const a = manual.articole();
  assert.ok(a.length >= 60, `doar ${a.length} articole`);
  const ids = new Set();
  for (const x of a) {
    assert.ok(/^[a-z0-9-]+$/.test(x.id), `id ${x.id}`);
    assert.ok(!ids.has(x.id), `id dublu: ${x.id}`);
    ids.add(x.id);
    assert.ok(x.titlu && /\?$/.test(x.titlu), `titlul trebuie să fie o întrebare: ${x.titlu}`);
    assert.ok(Array.isArray(x.roluri) && x.roluri.length && x.roluri.every((r) => ROLURI.has(r)), `roluri: ${x.id}`);
    assert.ok(Array.isArray(x.pasi) && Array.isArray(x.note) && x.pasi.length + x.note.length > 0, `fără conținut: ${x.id}`);
    for (const t of [...x.pasi, ...x.note]) assert.ok(!/<[a-z]/i.test(t), `HTML în ${x.id}`);
  }
});

test('articolele trimit doar spre pagini care există', () => {
  for (const x of manual.articole()) for (const p of x.pagini) assert.ok(RUTE.has(p), `${x.id}: pagina ${p} nu există în aplicație`);
});

test('fiecare pagină din meniu are cel puțin un articol', () => {
  const acoperite = new Set(manual.articole().flatMap((x) => x.pagini));
  // linkurile din meniu (fără zona administratorului platformei)
  const linkuri = [...app.matchAll(/navLink\((`[^`]+`|'[^']+'|\w+),/g)].map((m) => m[1]);
  const tipar = (l) => {
    if (l === 'base') return '/scoala/:orgId';
    if (l === 'b') return '/clasa/:id';
    return l.replace(/^[`']|[`']$/g, '').replace('${base}', '/scoala/:orgId').replace('${b}', '/clasa/:id');
  };
  const pagini = [...new Set(linkuri.map(tipar))].filter((p) => p.startsWith('/') && !p.startsWith('/platforma') && p !== '/manual');
  assert.ok(pagini.length > 30, `meniul citit greșit: ${pagini.length}`);
  const lipsa = pagini.filter((p) => !acoperite.has(p));
  assert.deepEqual(lipsa, [], `pagini din meniu fără articol în manual: ${lipsa.join(', ')}`);
});

test('căutarea găsește articolul potrivit, și fără diacritice', () => {
  const primul = (q) => manual.cauta(q, 1)[0]?.articol.id || '';
  assert.match(primul('cum trec orele platite cu ora'), /pco/);
  assert.match(primul('viza CFP registru'), /cfp/);
  assert.match(primul('pontaj ore lucrate'), /pontaj/);
  assert.deepEqual(manual.cauta('xyzw qqqq'), []);
});

test('Kooli are manualul în ce știe și răspunde din el fără AI', () => {
  const asistent = require('../server/asistent');
  assert.ok(asistent.cunostinte().tot.includes('# Manualul aplicației'));
  const r = asistent.raspunsClasic('Cum aprob plata cu ora și descarc statul pentru salarizare?');
  assert.match(r.text, /Aprobă/);
});
