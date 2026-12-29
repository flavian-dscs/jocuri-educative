'use strict';
// 🎪 Joacă mai bogat (M1) și ▶ drumul zilei variat (M4), acasă 3–6 ani (docs/analiza-piata/continut-jocuri-2027.md):
// - câte sunt: 60 de poze de puzzle, 10 grupe de umbre, 40 de perechi, 10 cântece de urmat, 60 de misiuni;
// - fiecare poză și fiecare sunet există; Kooli spune doar propoziții înregistrate (și la misiunile noi);
// - 6 trasee valide (o poveste, un joc din 🎪, o construcție din 🧱), alese după zi: aceeași zi, același drum;
// - cu copilul legat de grădiniță, drumul ia activitățile temei săptămânii;
// - ș și ț cu virgulă, fără nimic de strâns sau de vândut.
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');

const PUBLIC = path.join(__dirname, '..', 'public');
const MICI = path.join(PUBLIC, 'js', 'mici');
const citeste = (f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8');
const J = () => import('../public/js/mici/joaca-date.mjs');
const DR = () => import('../public/js/mici/drum-date.mjs');
const exista = (f) => fs.existsSync(path.join(PUBLIC, f));

test('🎪 câte sunt: 60 de poze, 10 grupe de umbre, 40 de perechi, 10 cântece, 60 de misiuni; id-uri unice', async () => {
  const D = await J();
  assert.equal(D.PUZZLE_POZE.length, 60);
  assert.equal(D.GRUPE_UMBRA.length, 10);
  assert.equal(D.PERECHI.length, 40);
  assert.equal(D.CANTECE.length, 10);
  assert.equal(D.MISIUNI.length, 60);
  for (const [l, unde] of [[D.PUZZLE_POZE, 'puzzle'], [D.PERECHI, 'perechi'], [D.CANTECE, 'cântece'], [D.MISIUNI, 'misiuni']]) {
    assert.equal(new Set(l.map((x) => x.id)).size, l.length, `${unde}: id-uri unice`);
  }
  // umbrele: cel puțin 4 în fiecare grupă (la 6 ani sunt 4 variante din aceeași grupă), emoji și nume unice peste tot
  const toate = D.GRUPE_UMBRA.flat();
  assert.ok(D.GRUPE_UMBRA.every((g) => g.length >= 4), 'cel puțin 4 umbre în fiecare grupă');
  assert.equal(new Set(toate.map((x) => x.emoji)).size, toate.length, 'fiecare umbră are emoji-ul ei');
  assert.ok(toate.every((x) => x.nume && x.emoji));
  // perechile: fiecare are poză sau emoji și sunetul ei; poza și sunetul diferă de la o pereche la alta
  assert.equal(new Set(D.PERECHI.map((x) => x.sunet)).size, 40, 'fiecare pereche are sunetul ei');
  assert.ok(D.PERECHI.every((x) => x.sunet && (x.img || x.emoji)));
});

test('🎪 fiecare poză și fiecare sunet există; Kooli spune doar propoziții înregistrate', async () => {
  const D = await J();
  const fisiere = [
    ...D.PUZZLE_POZE.flatMap((p) => [p.img, p.mic, p.sunet]),
    ...D.PERECHI.flatMap((a) => [a.img, a.sunet]),
    ...D.INSTRUMENTE.map((x) => x.sunet),
  ].filter(Boolean);
  const lipsa = fisiere.filter((f) => !exista(f));
  assert.deepEqual(lipsa, [], 'fișiere care lipsesc');
  for (const p of D.PUZZLE_POZE) {
    assert.ok(p.sunet, `${p.id}: puzzle-ul „care sună”`);
    if (!p.img) assert.ok(p.emoji && D.SCENE[p.scena], `${p.id}: scena desenată`);
  }
  for (const sc of Object.values(D.SCENE)) {
    assert.equal(sc.cer.length, 2);
    for (const c of [...sc.cer, sc.jos]) assert.match(c, /^#[0-9a-f]{6}$/);
    assert.equal(sc.decor.length, 3);
  }
  const { cale } = await import('../public/js/voce-inregistrata.mjs');
  const mute = [];
  for (const t of new Set(D.texteJoaca())) if (!exista(await cale('ro', t))) mute.push(t);
  assert.deepEqual(mute, [], 'propoziții fără voce înregistrată');
  // misiunile noi: tot cu desen și un rând pentru părinte
  for (const m of D.MISIUNI) {
    assert.ok(m.emoji || m.culoare || m.forma, `${m.id}: desenul misiunii`);
    assert.ok(m.parinte && /\.$/.test(m.parinte), `${m.id}: rândul pentru părinte`);
    assert.ok([3, 4, 5, 6].includes(m.varsta), m.id);
  }
  for (const v of [3, 4, 5, 6]) assert.ok(D.MISIUNI.filter((m) => m.varsta <= v).length >= 12, `destule misiuni la ${v} ani`);
});

test('🎼 cântecele de urmat: măsuri de 4 bătăi, 2–3 instrumente care există, potrivite vârstei', async () => {
  const D = await J();
  const ids = new Set(D.INSTRUMENTE.map((x) => x.id));
  for (const c of D.CANTECE) {
    assert.ok(c.ic && c.eticheta && c.tempo >= 60 && c.tempo <= 132, c.id);
    assert.equal(c.masuri.length, 4, `${c.id}: 4 măsuri`);
    for (const m of c.masuri) {
      assert.equal(m.length, 4, `${c.id}: 4 bătăi pe măsură`);
      assert.ok(m.every((x) => x === '_' || ids.has(x)), `${c.id}: instrumente cunoscute`);
    }
    assert.notEqual(c.masuri[0][0], '_', `${c.id}: începe cu o bătaie`);
    const folosite = new Set(c.masuri.flat().filter((x) => x !== '_'));
    assert.ok(folosite.size >= 2 && folosite.size <= 3, `${c.id}: 2–3 instrumente`);
    assert.deepEqual([3, 4, 5, 6].map((v) => D.cantecPeVarsta(c, v).batai.length), [8, 8, 12, 16]);
    for (const v of [3, 4, 5, 6]) {
      const p = D.cantecPeVarsta(c, v);
      assert.ok(p.instrumente.length >= 1 && p.instrumente.every((x) => ids.has(x)));
      assert.ok(p.batai.filter((x) => x !== '_').length >= 4, `${c.id}: destule bătăi la ${v} ani`);
    }
  }
  assert.equal(D.masuriPeVarsta(99), D.masuriPeVarsta(5));
  // perechile „poza și sunetul ei”: niciodată doi dinozauri (sunetele lor închipuite seamănă)
  for (let k = 0; k < 60; k++) {
    const c = D.impartePerechi(6, true);
    assert.ok(new Set(c.filter((x) => x.a.grupa === 'dinozauri').map((x) => x.a.id)).size <= 1);
  }
  // orchestra are modul nou, iar pe drum se deschide direct la cântece
  const cod = citeste('js/mici/joaca.js');
  assert.match(cod, /'aria-label': 'Cântece de urmat'/);
  assert.match(cod, /if \(o\.inDrum \|\| o\.mod === 'cantec'\) cantece\(\);/);
});

test('▶ drumul zilei: 6 trasee valide, cu o poveste, un joc din 🎪 și o construcție din 🧱', async () => {
  const R = await DR();
  const { ACTIVITATI } = await import('../public/js/mici/azi-gradinita.mjs');
  assert.equal(R.TRASEE.length, 6);
  assert.equal(new Set(R.TRASEE.map((t) => t.join())).size, 6, 'trasee diferite');
  for (const t of R.TRASEE) {
    assert.equal(t.length, 4, t.join());
    assert.equal(t[0], 'povesti', 'întâi povestea');
    assert.equal(new Set(t).size, t.length, `${t.join()}: fără pași repetați`);
    assert.ok(t.every((id) => R.PASI[id]), t.join());
    assert.ok(t.some((id) => R.PASI[id].fel === 'joaca'), `${t.join()}: un joc din 🎪`);
    assert.ok(t.some((id) => R.PASI[id].fel === 'atelier'), `${t.join()}: o construcție din 🧱`);
  }
  // fiecare joc din 🎪 și ambele moduri din 🧱 apar măcar o dată în rotație
  const folosite = new Set(R.TRASEE.flat());
  for (const id of ['puzzle', 'umbra', 'perechi', 'orchestra', 'miscare', 'statui', 'misiuni', 'construiesc', 'faCaMine']) assert.ok(folosite.has(id), id);
  // pașii au aceleași chei ca „Azi la grădiniță” (și ce se deschide în 🎪 / 🧱)
  for (const [id, p] of Object.entries(R.PASI)) {
    assert.ok(ACTIVITATI[id], `${id}: aceeași cheie ca în azi-gradinita.mjs`);
    if (p.fel === 'joaca') assert.equal(ACTIVITATI[id].casuta, 'joaca');
    if (p.fel === 'atelier') assert.equal(ACTIVITATI[id].casuta, 'atelier');
    assert.ok(p.ic && p.eticheta);
  }
});

test('▶ drumul zilei se alege după zi: aceeași zi, același drum; 6 zile la rând, 6 trasee', async () => {
  const R = await DR();
  const zile = Array.from({ length: 30 }, (_, i) => new Date(Date.UTC(2027, 1, 20 + i)).toISOString().slice(0, 10));
  const idx = zile.map((z) => R.indexTraseu(z));
  for (let i = 0; i + 6 <= idx.length; i++) assert.equal(new Set(idx.slice(i, i + 6)).size, 6, 'oricare 6 zile la rând: toate traseele');
  for (let i = 0; i + 6 < idx.length; i++) assert.equal(idx[i], idx[i + 6], 'se repetă după 6 zile');
  // determinist: de două ori aceeași zi → același drum (frații, telefoanele); fără nimic aleatoriu
  for (const z of zile) assert.deepEqual(R.drumulZilei(z), R.drumulZilei(z));
  const cod = fs.readFileSync(path.join(MICI, 'drum-date.mjs'), 'utf8');
  assert.ok(!/Math\.random|COPIL|copil\.id/.test(cod.replace(/^\s*\/\/.*$/gm, '')), 'nu depinde de copil sau de noroc');
  assert.equal(R.indexTraseu('2026-01-01'), 0);
  assert.equal(R.indexTraseu('2025-12-31'), 5, 'și înainte de 2026');
  assert.equal(R.indexTraseu('nu e o zi'), 0);
  // ziua României: 23:30 UTC pe 31 martie e deja 1 aprilie la București
  assert.equal(R.ziRo(new Date('2027-03-31T23:30:00Z')), '2027-04-01');
  // trei zile diferite, trei drumuri diferite
  const trei = ['2027-03-01', '2027-03-02', '2027-03-03'].map((z) => R.drumulZilei(z).pasi.map((p) => p.id).join());
  assert.equal(new Set(trei).size, 3);
});

test('▶ cu copilul legat de grădiniță, drumul ia activitățile temei săptămânii (și rămâne valid)', async () => {
  const R = await DR();
  const { PE_TEMA } = await import('../public/js/mici/azi-gradinita.mjs');
  const zile = Array.from({ length: 6 }, (_, i) => `2027-03-0${i + 1}`);
  // „Animalele de la fermă”: 🐾 Animale și 🃏 Perechi
  for (const z of zile) {
    const d = R.drumulZilei(z, { id: 'ferma', emoji: '🐄', titlu: 'La fermă' });
    const ids = d.pasi.map((p) => p.id);
    assert.ok(ids.includes('perechi'), `${z}: perechile temei pe drum`);
    assert.ok(d.pasi.find((p) => p.id === 'perechi').tema, 'marcat pe temă');
    assert.deepEqual(d.tema, { id: 'ferma', emoji: '🐄', titlu: 'La fermă' });
  }
  // pe toate temele și toate traseele: tot o poveste întâi, un 🎪, un 🧱, fără repetări; activitățile temei pe drum, unde se poate
  let puse = 0;
  let total = 0;
  for (const [tema, act] of Object.entries(PE_TEMA)) {
    for (const z of zile) {
      const d = R.drumulZilei(z, { id: tema, emoji: '⭐', titlu: tema });
      const ids = d.pasi.map((p) => p.id);
      assert.equal(ids.length, 4);
      assert.equal(ids[0], 'povesti');
      assert.equal(new Set(ids).size, 4, `${tema}/${z}: fără pași repetați`);
      assert.ok(d.pasi.some((p) => p.fel === 'joaca') && d.pasi.some((p) => p.fel === 'atelier'), `${tema}/${z}`);
      for (const a of act) {
        total++;
        if (ids.includes(a)) puse++;
      }
      // primul joc din 🎪 sau prima construcție a temei ajung mereu pe drum
      const prima = act.find((a) => ['joaca', 'atelier'].includes(R.PASI[a]?.fel));
      if (prima) assert.ok(ids.includes(prima), `${tema}/${z}: ${prima}`);
      assert.ok(d.pasi.some((p) => p.tema), `${tema}/${z}: măcar un pas pe temă`);
    }
  }
  assert.ok(puse / total > 0.7, `activitățile temei pe drum: ${puse}/${total}`);
  // fără grădiniță (sau o temă necunoscută): drumul obișnuit al zilei, fără desenul temei
  assert.deepEqual(R.drumulZilei('2027-03-01', null), R.drumulZilei('2027-03-01'));
  assert.equal(R.drumulZilei('2027-03-01', { id: 'nu-exista' }).tema, null);
  assert.ok(R.drumulZilei('2027-03-01').pasi.every((p) => !p.tema));
  // ecranul copilului: traseul de azi, cu tema grupei din starea copilului
  const app = citeste('js/mici/app.js');
  assert.match(app, /drumulZilei\(ziRo\(\), STARE\?\.gradinita\?\.saptamana \|\| null\)/);
  assert.match(app, /inDrum: true/);
  assert.match(citeste('js/mici/atelier.js'), /o\.inDrum/);
  assert.match(R.descrieDrum(R.drumulZilei('2027-03-01', { id: 'ferma', emoji: '🐄', titlu: 'La fermă' })), /pe tema grupei: 🐄 La fermă$/);
});

test('ș și ț cu virgulă; nimic de strâns, de vândut sau de clasat; manualul descrie drumul', () => {
  const fisiere = ['js/mici/joaca-date.mjs', 'js/mici/drum-date.mjs', 'js/mici/joaca.js', 'js/mici/app.js', 'js/mici/atelier.js', 'css/mici.css', 'js/manual/art-familie.js'];
  for (const f of fisiere) {
    const s = citeste(f);
    assert.ok(!/[şţŞŢ]/.test(s), `${f}: ș și ț cu virgulă`);
    if (f.startsWith('js/mici/') && f !== 'js/mici/app.js') {
      assert.ok(!/premium|abonament|bănuți|banuti|coins|clasament|serie de zile|ai pierdut/i.test(s.replace(/^\s*\/\/.*$/gm, '')), `${f}: nimic de strâns sau de vândut`);
    }
  }
  const manual = require('../server/manual').articole('familie');
  const a = manual.find((x) => x.id === 'familie-mici-drum');
  assert.ok(a && /\?$/.test(a.titlu), 'articolul despre drumul zilei');
  const tot = [...a.pasi, ...a.note].join('\n');
  for (const t of ['6 trasee', '🎪', '🧱', 'frații', 'Azi la grădiniță', 'serii de zile']) assert.ok(tot.includes(t), t);
  const joaca = manual.find((x) => x.id === 'familie-mici-joaca');
  const tj = [...joaca.pasi, ...joaca.note].join('\n');
  for (const t of ['60', '10 grupe', '40 de perechi', 'Cântece de urmat', '60 de misiuni']) assert.ok(tj.includes(t), t);
  assert.match(fs.readFileSync(path.join(__dirname, '..', 'docs', 'manual-aplicatie.md'), 'utf8'), /familie-mici-drum/);
});
