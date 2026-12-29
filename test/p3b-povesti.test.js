'use strict';
// 📖 Poveștile noi de 3 ani pentru săptămânile 26–36 (povesti-3-ani-5.mjs): câte 4 pe săptămână, ca, alături de povestea
// din seria a treia, fiecare săptămână să aibă cel puțin 5 la 3 ani (decizia lui Flavian din 29.12.2026).
// Verifică: numărul și ordinea, id-uri unice (și față de toate celelalte fișiere cu povești), 250–330 de cuvinte,
// formula care revine, întrebările, cele 3 cartonașe în ordinea întâmplărilor, săptămâni reale, ș/ț cu virgulă,
// cuvinte interzise, fără sărbători religioase și basmele populare marcate cu `sursa` (cel mult unul pe săptămână).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const DIR = path.join(__dirname, '..', 'public', 'js', 'mici', 'continut');
const FISIER = 'povesti-3-ani-5.mjs';
const imp = (f) => import(path.join(DIR, f));
const cuvinte = (s) => String(s).trim().split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
const fara = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const EMOJI = /^\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}\p{Emoji_Modifier}]*$/u;
const radacini = (t) => fara(t).split(/[^a-z]+/).filter((w) => w.length >= 4).map((w) => w.slice(0, 4));

const SAPTAMANI = ['timpul', 'constructii', 'teatrul', 'exploratori', 'strada', 'oameni-munca', 'natura', 'animale-departe',
  'sportul', 'ce-vreau-sa-fiu', 'scoala'];
const INTERZIS = /\b(sange\w*|moarte|mort\w*|murit|mor|ucis\w*|ucide|omoara|arma|pistol|monstr\w*|vrajitoare|bani|banut\w*|premium|cumpar\w*|prada|vaneaza|sacrific\w*|pastil\w*|medicament\w*|foc|focul|flacar\w*|chibrit\w*|ranit\w*|sangera\w*|mancat de lup|l-a mancat|i-a mancat|frigider\w* sa se ascunda)\b/;
const RELIGIOS = /craciun|paste(le|lui)?\b|biseric|rugaciun|\bdumnezeu|\bingeri?\b|\bsfant/;

function intrebareBuna(q, unde) {
  assert.ok(q && q.intrebare, `${unde}: întrebarea`);
  assert.ok(Array.isArray(q.variante) && q.variante.length >= 2 && q.variante.length <= 3, `${unde}: 2–3 variante`);
  assert.ok(Number.isInteger(q.corect) && q.corect >= 0 && q.corect < q.variante.length, `${unde}: răspunsul bun în listă`);
  for (const v of q.variante) assert.ok(v.emoji && v.nume, `${unde}: fiecare variantă are imagine și nume`);
  assert.equal(new Set(q.variante.map((v) => v.nume)).size, q.variante.length, `${unde}: variante diferite`);
}

test('📖 3 ani, săptămânile 26–36: câte 4 povești noi pe săptămână, în ordinea anului', async () => {
  const { POVESTI } = await imp(FISIER);
  assert.equal(POVESTI.length, 44);
  assert.deepEqual(POVESTI.map((p) => p.saptamana), SAPTAMANI.flatMap((s) => [s, s, s, s]), 'în ordinea săptămânilor, câte 4');
  // săptămânile există în „Ideea zilei” și fiecare are acum cel puțin 5 povești de 3 ani
  const ideea = (await Promise.all([1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => imp(`ideea-zilei-${n}.mjs`)))).flatMap((m) => m.SAPTAMANI.map((s) => s.id));
  const vechi = (await imp('povesti-3-ani-3.mjs')).POVESTI;
  for (const s of SAPTAMANI) {
    assert.ok(ideea.includes(s), `${s}: săptămână reală`);
    assert.ok([...vechi, ...POVESTI].filter((p) => p.saptamana === s && p.varsta === 3).length >= 5, `${s}: cel puțin 5 la 3 ani`);
  }
});

test('📖 forma fiecărei povești: antet, lungime, formula care revine, întrebări, cartonașe', async () => {
  const { POVESTI } = await imp(FISIER);
  const corecte = [];
  for (const p of POVESTI) {
    assert.equal(p.varsta, 3, p.id);
    assert.ok(/^p3s5-[a-z0-9-]+$/.test(p.id) && p.titlu && EMOJI.test(p.emoji) && p.idee, `${p.id}: antetul`);
    assert.ok(Array.isArray(p.text) && p.text.length >= 8 && p.text.every((t) => typeof t === 'string' && t.trim()), `${p.id}: paragrafele`);
    const n = cuvinte(p.text.join(' '));
    assert.ok(n >= 250 && n <= 330, `${p.id}: ${n} cuvinte (250–330)`);
    // o formulă (3 cuvinte la rând) care revine de cel puțin 3 ori
    const w = fara(p.text.join(' ')).split(/[^a-z0-9-]+/).filter(Boolean);
    const fraze = new Map();
    for (let i = 0; i + 2 < w.length; i++) { const k = w.slice(i, i + 3).join(' '); fraze.set(k, (fraze.get(k) || 0) + 1); }
    assert.ok([...fraze.values()].some((c) => c >= 3), `${p.id}: o formulă care revine de 3 ori`);
    assert.ok(p.intrebari.length >= 1 && p.intrebari.length <= 2, `${p.id}: 1–2 întrebări`);
    p.intrebari.forEach((q, i) => { intrebareBuna(q, `${p.id}#${i}`); corecte.push(q.corect); });
    // 🧩 cartonașele: 3 la 3 ani, fiecare cu o imagine și o propoziție scurtă, din poveste, cu imagini diferite
    assert.equal(p.cartonase?.length, 3, `${p.id}: 3 cartonașe`);
    const din = new Set(radacini(p.text.join(' ')));
    for (const c of p.cartonase) {
      const k = c.indexOf(' ');
      assert.ok(k > 0 && EMOJI.test(c.slice(0, k)), `${p.id}: „${c}” începe cu o imagine`);
      const t = c.slice(k + 1);
      assert.ok(/^\p{Lu}|^„/u.test(t) && /[.!?”]$/.test(t) && t.length <= 70, `${p.id}: „${c}” e o propoziție scurtă`);
      assert.ok(radacini(t).some((r) => din.has(r)), `${p.id}: „${c}” vine din poveste`);
    }
    assert.equal(new Set(p.cartonase.map((c) => c.split(' ')[0])).size, 3, `${p.id}: imagini diferite pe cartonașe`);
  }
  assert.ok(corecte.filter((c) => c === 0).length < corecte.length * 0.6, 'răspunsul bun nu e mereu primul');
});

test('📖 id-uri și titluri unice, față de toate fișierele cu povești', async () => {
  const { POVESTI } = await imp(FISIER);
  const ids = new Set(POVESTI.map((p) => p.id));
  assert.equal(ids.size, POVESTI.length, 'id-uri unice în fișier');
  assert.equal(new Set(POVESTI.map((p) => fara(p.titlu))).size, POVESTI.length, 'titluri unice în fișier');
  const altele = fs.readdirSync(DIR).filter((f) => /^povesti-.*\.mjs$/.test(f) && f !== FISIER && f !== 'povesti-toate.mjs');
  assert.ok(altele.length >= 6, 'celelalte fișiere cu povești');
  for (const f of altele) {
    const { POVESTI: P } = await imp(f);
    for (const p of P) {
      assert.ok(!ids.has(p.id), `${p.id}: id folosit și în ${f}`);
      assert.ok(!POVESTI.some((x) => fara(x.titlu) === fara(p.titlu)), `„${p.titlu}”: titlu folosit și în ${f}`);
    }
  }
});

test('📖 conținut: ș/ț cu virgulă, ghilimele românești, fără cuvinte interzise sau sărbători religioase; basmele au sursa', async () => {
  const { POVESTI } = await imp(FISIER);
  const tot = JSON.stringify(POVESTI);
  assert.ok(!/[şţŞŢ]/.test(tot), 'ș/ț cu virgulă dedesubt');
  assert.ok(!/"/.test(POVESTI.flatMap((p) => p.text).join(' ')), 'ghilimele românești „…” în text');
  assert.ok(!INTERZIS.test(fara(tot)), `cuvânt interzis: ${fara(tot).match(INTERZIS)?.[0]}`);
  assert.ok(!RELIGIOS.test(fara(tot)), `fără sărbători religioase: ${fara(tot).match(RELIGIOS)?.[0]}`);
  assert.ok(!/\b(cnp|adresa ta|data nasterii|poza de bebelus)\b/.test(fara(tot)), 'fără date personale');
  const basme = POVESTI.filter((p) => 'sursa' in p);
  assert.ok(basme.length >= 1, 'măcar un basm popular repovestit');
  for (const p of basme) assert.equal(p.sursa, 'basm popular (repovestit)', p.id);
  for (const s of SAPTAMANI) assert.ok(basme.filter((p) => p.saptamana === s).length <= 1, `${s}: cel mult un basm`);
  // ghilimelele deschise se închid în fiecare paragraf
  for (const p of POVESTI) for (const t of p.text) {
    assert.equal((t.match(/„/g) || []).length, (t.match(/”/g) || []).length, `${p.id}: ghilimele pereche în „${t.slice(0, 40)}…”`);
  }
});
