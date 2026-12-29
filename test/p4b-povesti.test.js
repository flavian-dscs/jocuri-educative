'use strict';
// 📖 Poveștile noi de 4 ani, săptămânile 26–36 (povesti-4-ani-5.mjs): câte 4 pe săptămână, pe lângă cea din seria a treia
// (Flavian, 29.12.2026: cel puțin 5 pe vârstă și săptămână). Verifică numărul, id-urile unice (și față de celelalte fișiere
// cu povești), lungimea, întrebările, cartonașele pentru „🧩 Ordonează povestea”, săptămânile reale, ș/ț cu virgulă,
// cuvintele interzise și basmele repovestite (cel mult unul pe săptămână).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const DIR = path.join(__dirname, '..', 'public', 'js', 'mici', 'continut');
const FISIER = 'povesti-4-ani-5.mjs';
const imp = (f) => import(path.join(DIR, f));
const cuvinte = (s) => String(s).trim().split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
const fara = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const EMOJI = /^\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}\p{Emoji_Modifier}]*$/u;
const radacini = (t) => fara(t).split(/[^a-z]+/).filter((w) => w.length >= 4).map((w) => w.slice(0, 4));
const SAPTAMANI = ['timpul', 'constructii', 'teatrul', 'exploratori', 'strada', 'oameni-munca', 'natura', 'animale-departe', 'sportul', 'ce-vreau-sa-fiu', 'scoala'];
const INTERZIS = /\b(sange|sangele|moarte|mort|moarta|murit|mor|moare|ucide|ucis|omoara|arma|pistol|monstr\w*|vrajitoare|bani|banut\w*|premium|cumpar\w*|prada|vaneaza|sacrific\w*|foc|focul|pastile|medicament\w*|injectie|accident\w*|ranit|mancat de lup|l-a mancat|i-a mancat|taie gatul)\b/;
const RELIGIOS = /craciun|paste(le|lui)?\b|biseric|rugaciun|\bdumnezeu|\bingeri?\b/;

const povesti = async () => (await imp(FISIER)).POVESTI;

test('📖 p4b: 44 de povești de 4 ani, câte 4 pe fiecare săptămână 26–36, în ordinea anului', async () => {
  const P = await povesti();
  assert.equal(P.length, 44);
  assert.deepEqual(P.map((p) => p.saptamana), SAPTAMANI.flatMap((s) => [s, s, s, s]));
  for (const p of P) assert.equal(p.varsta, 4, p.id);
  // săptămânile sunt cele reale din „Ideea zilei”
  const reale = new Set();
  for (let n = 1; n <= 9; n++) for (const s of (await imp(`ideea-zilei-${n}.mjs`)).SAPTAMANI) reale.add(s.id);
  for (const s of SAPTAMANI) assert.ok(reale.has(s), `${s}: săptămână reală`);
});

test('📖 p4b: id-uri unice (prefixul seriei, și față de toate celelalte povești), titluri diferite', async () => {
  const P = await povesti();
  const ids = P.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.ok(/^p4s5-[a-z0-9-]+$/.test(id), `${id}: prefixul p4s5-`);
  const altele = fs.readdirSync(DIR).filter((f) => /^povesti-[34]-ani.*\.mjs$/.test(f) && f !== FISIER);
  assert.ok(altele.length >= 6, 'celelalte fișiere cu povești');
  for (const f of altele) {
    const { POVESTI } = await imp(f);
    for (const q of POVESTI) {
      assert.ok(!ids.includes(q.id), `${q.id} există deja în ${f}`);
      assert.ok(!P.some((p) => fara(p.titlu) === fara(q.titlu)), `titlul „${q.titlu}” există deja în ${f}`);
    }
  }
  assert.equal(new Set(P.map((p) => fara(p.titlu))).size, P.length, 'titluri diferite');
});

test('📖 p4b: forma fiecărei povești (450–560 de cuvinte, întrebări, 4 cartonașe din poveste)', async () => {
  for (const p of await povesti()) {
    assert.ok(p.titlu && EMOJI.test(p.emoji) && p.idee, `${p.id}: antetul`);
    assert.ok(Array.isArray(p.text) && p.text.length >= 8, `${p.id}: textul în paragrafe`);
    const n = cuvinte(p.text.join(' '));
    assert.ok(n >= 450 && n <= 560, `${p.id}: ${n} cuvinte (450–560)`);
    assert.ok(p.intrebari.length >= 1 && p.intrebari.length <= 2, `${p.id}: 1–2 întrebări`);
    p.intrebari.forEach((q, i) => {
      const u = `${p.id}#${i}`;
      assert.ok(q.intrebare && Array.isArray(q.variante) && q.variante.length >= 2 && q.variante.length <= 3, `${u}: 2–3 variante`);
      assert.ok(Number.isInteger(q.corect) && q.corect >= 0 && q.corect < q.variante.length, `${u}: răspunsul bun în listă`);
      for (const v of q.variante) assert.ok(v.emoji && v.nume, `${u}: imagine și nume`);
      assert.equal(new Set(q.variante.map((v) => v.nume)).size, q.variante.length, `${u}: variante diferite`);
    });
    assert.equal(p.cartonase?.length, 4, `${p.id}: 4 cartonașe`);
    const text = new Set(radacini(p.text.join(' ')));
    for (const c of p.cartonase) {
      const k = c.indexOf(' ');
      assert.ok(k > 0 && EMOJI.test(c.slice(0, k)), `${p.id}: „${c}” începe cu o imagine`);
      const t = c.slice(k + 1);
      assert.ok(/^\p{Lu}|^„/u.test(t) && /[.!?”]$/.test(t) && t.length <= 70, `${p.id}: „${c}” e o propoziție scurtă`);
      assert.ok(radacini(t).some((w) => text.has(w)), `${p.id}: „${c}” vine din poveste`);
    }
    assert.equal(new Set(p.cartonase.map((c) => c.split(' ')[0])).size, 4, `${p.id}: imagini diferite pe cartonașe`);
  }
});

test('📖 p4b: în fiecare săptămână, poveștile diferă (personaj și titlu); basmele repovestite, cel mult unul pe săptămână', async () => {
  const P = await povesti();
  for (const s of SAPTAMANI) {
    const ale = P.filter((p) => p.saptamana === s);
    assert.equal(new Set(ale.map((p) => p.emoji)).size, 4, `${s}: imagini diferite`);
    assert.ok(ale.filter((p) => p.sursa).length <= 1, `${s}: cel mult un basm repovestit`);
  }
  for (const p of P) if ('sursa' in p) assert.equal(p.sursa, 'basm popular (repovestit)', p.id);
  assert.ok(P.some((p) => p.sursa), 'măcar un basm repovestit');
});

test('📖 p4b: ș/ț cu virgulă, ghilimele românești, fără cuvinte interzise și fără sărbători religioase', async () => {
  const P = await povesti();
  const tot = JSON.stringify(P);
  assert.ok(!/[şţŞŢ]/.test(tot), 'ș/ț cu virgulă, nu cu sedilă');
  for (const p of P) assert.ok(!p.text.join(' ').includes('"'), `${p.id}: ghilimele „…”`);
  assert.ok(!INTERZIS.test(fara(tot)), `cuvânt interzis: ${fara(tot).match(INTERZIS)?.[0]}`);
  assert.ok(!RELIGIOS.test(fara(tot)), `fără sărbători religioase: ${fara(tot).match(RELIGIOS)?.[0]}`);
});
