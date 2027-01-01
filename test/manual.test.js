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
const ROLURI = new Set(['director', 'profesor', 'secretariat', 'contabilitate', 'proiect', 'parinte']);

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

test('trei manuale separate: școala, acasă, grădinița; niciunul nu le conține pe celelalte (Flavian, 27.12)', () => {
  const idx = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'manual', 'index.js'), 'utf8');
  assert.ok(!/art-familie|art-gradinita/.test(idx), 'manualul școlii nu încarcă manualele de acasă și de la grădiniță');
  const scoala = manual.articole('scoala');
  const familie = manual.articole('familie');
  const gradinita = manual.articole('gradinita');
  assert.ok(!scoala.some((a) => a.id.startsWith('familie-') || a.id.startsWith('gradinita-')));
  assert.ok(familie.length >= 10 && familie.every((a) => a.id.startsWith('familie-')));
  assert.ok(gradinita.length >= 5 && gradinita.every((a) => a.id.startsWith('gradinita-')));
  assert.deepEqual(manual.articole(), scoala, 'implicit: manualul școlii');
  // fiecare manual: articole complete, id-uri unice în toate trei
  const ids = new Set();
  for (const x of [...scoala, ...familie, ...gradinita]) {
    assert.ok(!ids.has(x.id), `id dublu: ${x.id}`);
    ids.add(x.id);
    assert.ok(/\?$/.test(x.titlu) && x.pasi.length + x.note.length > 0, x.id);
  }
  // căutarea rămâne în manualul cerut
  assert.ok(manual.cauta('PIN-ul părintelui', 3, { produs: 'familie' }).every((r) => r.articol.id.startsWith('familie-')));
  assert.ok(manual.cauta('PIN-ul părintelui', 3).every((r) => !r.articol.id.startsWith('familie-')));
  // Kooli: școala știe manualul școlii, părintele pe al lui; vizitatorul (încă fără cont) pe amândouă
  const asistent = require('../server/asistent');
  const k = (p) => asistent.cunostinte(p).tot;
  assert.ok(k('scoala').includes('# Manualul aplicației (pentru școli)') && !k('scoala').includes('pentru acasă (părinți)'));
  assert.ok(k('familie').includes('pentru acasă (părinți)') && !k('familie').includes('(pentru școli)'));
  assert.ok(k('vizitator').includes('(pentru școli)') && k('vizitator').includes('pentru acasă (părinți)'));
  assert.ok(!k('vizitator').includes('Portalul grădiniței'));
  // la școală, un articol spune unde e ajutorul părinților
  assert.ok(scoala.some((a) => a.id === 'elevi-ajutor-parinti'));
});

test('manualul de acasă: articolele aplicației pentru acasă, butoanele ca pe ecran, ajutorul din zona părintelui', () => {
  const ale = manual.articole('familie');
  assert.ok(ale.length >= 10, `doar ${ale.length} articole pentru părinți`);
  for (const a of ale) {
    assert.deepEqual(a.roluri, ['parinte'], `${a.id}: e doar pentru părinți`);
    assert.deepEqual(a.pagini, [], `${a.id}: paginile aplicației școlii nu sunt ale familiei`);
  }
  for (const id of ['familie-cont-nou', 'familie-pin', 'familie-timp', 'familie-setari-joc', 'familie-premium', 'familie-duel', 'familie-prieteni', 'familie-harta', 'familie-banuti']) assert.ok(ale.some((a) => a.id === id), `lipsește ${id}`);
  // fiecare buton numit cu **…** într-un pas există în aplicația familiei (scris la fel)
  const dir = path.join(__dirname, '..', 'public');
  const surse = ['js/familie.js', 'js/nivel-potrivit.js', 'js/ajutor-familie.js', 'js/muzeu.js', 'js/povesti-familie.js', 'js/en-acasa.js', 'js/mici/app.js', 'js/mici/joaca.js', 'js/mici/joaca-date.mjs', 'js/mici/poienita.js', 'js/mici/frigider.js', 'js/mici/atelier.js', 'js/lume.js', 'js/lume-provocari.js', 'js/lume-viata.js', 'parinte.html', 'js/notificari-familie.js', 'js/atelier-familie.js', 'js/sezon/mici.js', 'js/sah.js', 'js/mici/drum-date.mjs', 'js/piese/acasa.mjs', 'js/piese/atelier.mjs', 'js/joaca-libera.mjs', 'js/tutorial.mjs', 'js/tutoriale-date.mjs', 'js/teatru/ecran.js', 'js/teatru/player.js', 'js/motor/hud.mjs', 'jocuri-mari/tinutul-mesterilor/joc.mjs', 'js/experimente/acasa.mjs', 'js/experimente/mici.mjs', 'js/mici/gata-cp.js', 'js/citire-voce.js', 'js/ghicitori/acasa.mjs', 'js/ghicitori/mici.mjs', 'js/trecere-cp.mjs'].map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
  const curat = (t) => t.replace(/^[„"]|[”"]$/g, '').trim();
  const lipsa = [];
  for (const a of ale) for (const p of a.pasi) for (const m of p.matchAll(/\*\*(.+?)\*\*/g)) {
    const t = curat(m[1]);
    if (t.includes('…')) continue; // numele copilului
    if (!surse.includes(t)) lipsa.push(`${a.id}: „${t}”`);
  }
  assert.deepEqual(lipsa, [], 'butoane din articole care nu (mai) sunt în aplicația familiei');
  // intrarea spre ajutor: din zona părintelui și de pe ecranul de intrare
  const fam = fs.readFileSync(path.join(dir, 'js', 'familie.js'), 'utf8');
  assert.match(fam, /'📘 Ajutor'/);
  assert.match(fam, /'📘 Cum încep\?'/);
  assert.match(fam, /import\('\.\/ajutor-familie\.js'\)/);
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

test('„❔ Cum fac?”: doar articolele rolului și, pe pagina clasei, ale clasei (C-28, B-16)', () => {
  const src = fs.readFileSync(path.join(__dirname, '../public/js/manual/index.js'), 'utf8');
  const fn = src.match(/export function pentruPagina\([\s\S]*?\n\}/)[0].replace('export ', '');
  const ARTICOLE = manual.articole();
  const pentruPagina = new Function('ARTICOLE', `${fn}; return pentruPagina;`)(ARTICOLE);
  for (const x of ARTICOLE) if (x.clase) assert.ok(Array.isArray(x.clase) && x.clase.every((g) => [0, 1, 2, 3, 4].includes(g)), `clase: ${x.id}`);
  // la CP: fără calificative și fără Evaluarea Națională
  assert.ok(!pentruPagina('/clasa/:id/teste', 'profesor', 0).some((a) => a.id === 'elevi-test-calificative'));
  assert.ok(pentruPagina('/clasa/:id/teste', 'profesor', 2).some((a) => a.id === 'elevi-test-calificative'));
  assert.equal(pentruPagina('/clasa/:id/evaluare-nationala', 'profesor', 0).length, 0);
  assert.ok(pentruPagina('/clasa/:id/evaluare-nationala', 'profesor', 4).length >= 6);
  // rolul: secretariatul nu vede pe birou articolele altor roluri
  for (const [p, rol] of [['/scoala/:orgId/birou', 'proiect'], ['/profil', 'secretariat'], ['/scoala/:orgId/birou', 'secretariat']])
    for (const a of pentruPagina(p, rol)) assert.ok(a.roluri.includes(rol), `${p} ${rol}: ${a.id}`);
});
