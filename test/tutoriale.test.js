'use strict';
// ❓ „Cum se joacă”: fiecare joc pe care îl poate deschide un copil are prezentarea lui (cele 4 părți, ne-goale),
// legată acolo unde se deschide jocul; vocea e doar cea înregistrată; 🎯 în oraș copilul știe mereu ce are de făcut.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const PUB = path.join(__dirname, '..', 'public');
const citeste = (f) => fs.readFileSync(path.join(PUB, f), 'utf8');
const D = require('../public/js/tutoriale-date.mjs');
const S = require('../public/js/oras-scop.mjs');

/** Jocurile clasei: id-ul din Joc.porneste({ id: … }) al fiecărui dosar din public/games. */
function jocurileClasei() {
  const out = [];
  for (const d of fs.readdirSync(path.join(PUB, 'games'))) {
    if (d === 'shared') continue;
    const f = ['index.html', 'acasa.html'].map((x) => path.join(PUB, 'games', d, x)).filter((x) => fs.existsSync(x));
    const id = f.map((x) => fs.readFileSync(x, 'utf8').match(/Joc\.porneste\(\{\s*id:\s*'([^']+)'/)?.[1]).find(Boolean);
    assert.ok(id, `${d}: nu găsesc Joc.porneste({ id })`);
    out.push(id);
  }
  return out;
}

test('fiecare joc are prezentarea cu toate cele 4 părți (ce ai de făcut, cum joci, ce înveți, povestea)', () => {
  const T = D.TUTORIALE;
  assert.ok(Object.keys(T).length >= 50, `doar ${Object.keys(T).length} jocuri`);
  for (const [id, t] of Object.entries(T)) {
    for (const p of [...D.PARTI, 'titlu']) assert.ok(String(t[p] || '').trim().length >= 2, `${id}: lipsește „${p}”`);
    assert.ok(String(t.icon || '').trim(), `${id}: lipsește iconița`);
    // pentru copii: propoziții scurte (cei mici: și mai scurte)
    const max = t.mic ? 40 : 160;
    for (const p of D.PARTI) assert.ok(t[p].length <= max, `${id}.${p} e prea lung (${t[p].length} > ${max})`);
    for (const k of t.pasi || []) assert.ok(k.text && k.text.length <= 120, `${id}: un pas fără text sau prea lung`);
    assert.ok(!t.pasi || (t.pasi.length >= 2 && t.pasi.length <= 4), `${id}: 2–4 pași`);
    assert.ok(D.deSpus(id).length > 10, `${id}: Kooli nu are ce spune`);
    // fără presiune de vânzare sau de serie de zile
    assert.doesNotMatch(Object.values(t).join(' '), /premium|abonament|cumpără acum|nu rata|serie de zile/i, id);
  }
});

test('inventarul: jocurile clasei, ale aplicației familiei și ale celor mici au toate prezentare și sunt în docs', () => {
  const T = D.TUTORIALE;
  const doc = fs.readFileSync(path.join(__dirname, '..', 'docs', 'tutoriale-jocuri.md'), 'utf8');
  const clasa = jocurileClasei();
  assert.equal(clasa.length, 19);
  // acasă: fiecare introJoc('…') din familie.js
  const fam = citeste('js/familie.js');
  const acasa = [...fam.matchAll(/introJoc\('([^']+)'/g)].map((m) => m[1]);
  acasa.push(...[...fam.matchAll(/introJoc\(cuMina \? '([^']+)' : '([^']+)'/g)].flatMap((m) => [m[1], m[2]]));
  for (const id of ['oras', 'lume', 'mina', 'traseu', 'traseu-meu', 'sah', 'culori', 'cartile', 'scoala-jocuri', 'gradina', 'sporturi', 'meserii', 'animale', 'magazin', 'piese', 'atelier', 'muzeu', 'scriem', 'rapide', 'kooli-intrebari', 'duel']) assert.ok(acasa.includes(id), `familie.js nu arată prezentarea pentru „${id}”`);
  // cei mici: căsuțele (mici/app.js) și cele 7 jocuri din 🎪 Joacă
  const app = citeste('js/mici/app.js');
  const casute = [...app.slice(app.indexOf('const CASUTE')).split('];')[0].matchAll(/\['([a-z]+)', '/g)].map((m) => `mici-${m[1]}`);
  assert.ok(casute.length >= 7);
  const joaca = [...citeste('js/mici/joaca-date.mjs').split('export const JOCURI_JOACA')[1].split('];')[0].matchAll(/id: '([a-z]+)'/g)].map((m) => `mici-joaca-${m[1]}`);
  assert.equal(joaca.length, 7);
  const toate = [...clasa, ...acasa, ...casute, ...joaca];
  for (const id of toate) {
    assert.ok(T[id], `„${id}” nu are prezentare în tutoriale-date.mjs`);
    assert.ok(doc.includes(`\`${id}\``), `„${id}” lipsește din docs/tutoriale-jocuri.md`);
  }
  for (const id of Object.keys(T)) assert.ok(toate.includes(id), `„${id}” e în tutoriale-date.mjs, dar nu se deschide nicăieri`);
  // jocurile clasei o arată din joc.js (acasă singură, la școală din buton); cei mici din app.js și joaca.js
  const joc = fs.readFileSync(path.join(PUB, 'games/shared/joc.js'), 'utf8');
  assert.match(joc, /import\('\/js\/tutorial\.mjs'\)/);
  assert.match(joc, /T\.intro\(joc\.id\)/);
  assert.match(app, /T\.intro\(`mici-\$\{id\}`\)/);
  assert.match(citeste('js/mici/joaca.js'), /T\.intro\(`mici-joaca-\$\{id\}`\)/);
  // lista propozițiilor de înregistrat e în docs, la zi
  for (const t of D.texteDeInregistrat()) assert.ok(doc.includes(t), `propoziția „${t}” lipsește din docs/tutoriale-jocuri.md`);
});

test('vocea: doar fișierele înregistrate, niciodată vocea dispozitivului; modulul se încarcă la nevoie', () => {
  const src = citeste('js/tutorial.mjs');
  assert.doesNotMatch(src, /speechSynthesis|SpeechSynthesisUtterance/);
  assert.doesNotMatch(src, /🤖/);
  assert.match(src, /chei\.bin/);
  assert.match(src, /voce-inregistrata\.mjs/);
  // nu stă în pachetul de pornire: doar import dinamic
  for (const f of ['js/familie.js', 'js/mici/app.js', 'js/mici/joaca.js']) assert.doesNotMatch(citeste(f), /^import .*tutorial\.mjs/m, f);
  // propozițiile se adună pentru înregistrare
  assert.match(fs.readFileSync(path.join(__dirname, '..', 'scripts', 'voci-texte.mjs'), 'utf8'), /colecteazaTutoriale/);
});

// ------------------------------------------------------------------ 🎯 orașul: ce am de făcut acum
const CL = [
  { id: 'casa', icon: '🏠', nume: 'Casa mea', col: 0, rand: 0 },
  { id: 'brutaria', icon: '🥖', nume: 'Brutăria', col: 1, rand: 3 },
  { id: 'posta', icon: '📮', nume: 'Poșta', col: 0, rand: 1 },
  { id: 'spitalul', icon: '🏥', nume: 'Spitalul', col: 0, rand: 2 },
];
const ME = [
  { id: 'brutar', nume: 'Brutar', icon: '🥖', cladire: 'brutaria', stele: 0, ture: 0 },
  { id: 'postas', nume: 'Poștaș', icon: '📮', cladire: 'posta', stele: 2, ture: 1 },
  { id: 'doctor', nume: 'Doctor', icon: '🩺', cladire: 'spitalul', stele: 3, ture: 2 },
];
const dist = (cl) => Math.abs(cl.col) + Math.abs(cl.rand);

test('orașul: tura și misiunea au întâietate, cu „de ce”', () => {
  const t = S.scopOras({ tura: { drum: 'Duci pâinea caldă la', meserie: ME[0], la: CL[1], k: 1, n: 4 }, misiune: { tip: 'livrare', icon: '📦', text: 'Ia coletul.' }, cladiri: CL, meserii: ME });
  assert.equal(t.fel, 'tura');
  assert.equal(t.tinta, 'brutaria');
  assert.match(t.acum, /Duci pâinea caldă la 🥖 Brutăria/);
  assert.match(t.deCe, /brutar.*sarcina 2 din 4/);
  const m = S.scopOras({ misiune: { tip: 'tren', icon: '🚂', text: 'Oprește la barieră.' }, cladiri: CL, meserii: ME });
  assert.equal(m.fel, 'misiune');
  assert.match(m.deCe, /prioritate.*întrebare/);
  for (const tip of ['livrare', 'pasager', 'cursa', 'saritura', 'parcare', 'puzzle', 'tren']) assert.ok(S.DE_CE_MISIUNE[tip], tip);
  const h = S.scopOras({ aleasa: CL[2], cladiri: CL, meserii: ME });
  assert.equal(h.fel, 'harta');
  assert.match(h.deCe, /poștaș/);
});

test('orașul: fără nimic pornit, propune cea mai apropiată meserie neîncercată, apoi alta', () => {
  const o = { cladiri: CL, meserii: ME, aici: 'casa', distanta: dist, ocolite: new Set() };
  const a = S.scopOras(o);
  assert.equal(a.fel, 'sugestie');
  assert.equal(a.tinta, 'brutaria'); // neîncercată (deși Poșta e mai aproape)
  assert.match(a.acum, /săgeata te duce acolo.*lucrează ca brutar/);
  o.ocolite.add('brutaria');
  assert.equal(S.scopOras(o).tinta, 'posta'); // doctorul are deja 3 stele
  o.ocolite.add('posta');
  assert.equal(S.scopOras(o).fel, 'liber');
  // nu propune locul unde stă acum
  assert.equal(S.scopOras({ ...o, ocolite: new Set(), aici: 'brutaria' }).tinta, 'posta');
  // Strada personajelor: casele unde nu e încă prieten
  const casa = [{ id: 'casa-cifo', icon: '🔢', nume: 'Casa lui Cifo', fel: 'casa', personaj: 'cifo', col: 0, rand: 0 }, { id: 'casa-bipo', icon: '📖', nume: 'Casa lui Bipo', fel: 'casa', personaj: 'bipo', col: 1, rand: 0 }];
  const p = S.scopOras({ cladiri: casa, meserii: [], prieteni: ['cifo'], distanta: dist });
  assert.equal(p.tinta, 'casa-bipo');
  assert.match(p.acum, /bate la ușă/);
});

test('orașul: bannerul 🎯 și busola sunt în ecranul orașului, iar oras.js știe direcția spre țintă', () => {
  const fam = citeste('js/familie.js');
  assert.match(fam, /import\('\.\/oras-scop\.mjs'\)/);
  assert.match(fam, /'🎯 Acum: '/);
  assert.match(fam, /'💡 De ce: '/);
  assert.match(fam, /'🔀 Altceva'/);
  assert.match(fam, /directieTinta/);
  assert.match(citeste('js/oras.js'), /directieTinta\(\) \{/);
});
