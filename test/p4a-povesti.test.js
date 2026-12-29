'use strict';
// 📖 Poveștile noi de 4 ani, seria a patra, partea întâi (povesti-4-ani-4.mjs): săptămânile 14–25, câte 4 pe săptămână
// pe lângă cea din seria a treia (Flavian, 29.12.2026: „cel puțin 5 pe vârstă pe săptămână”).
// - câte 4 pe fiecare săptămână, în ordinea anului, toate de 4 ani, cu săptămâni care există în „Ideea zilei”;
// - id-uri unice, și față de toate celelalte fișiere cu povești; 450–560 de cuvinte; 1–2 întrebări bune;
// - 4 cartonașe în ordinea întâmplărilor, fiecare cu o imagine și o propoziție scurtă din poveste;
// - ș/ț cu virgulă, ghilimele românești, fără cuvinte interzise și fără sărbători religioase;
// - cel mult un basm repovestit pe săptămână, cu `sursa`; personaje diferite de povestea din seria a treia.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const DIR = path.join(__dirname, '..', 'public', 'js', 'mici', 'continut');
const imp = (f) => import(path.join(DIR, f));
const cuvinte = (s) => String(s).trim().split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
const fara = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const EMOJI = /^\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}\p{Emoji_Modifier}]*$/u;
const radacini = (t) => fara(t).split(/[^a-z]+/).filter((w) => w.length >= 4).map((w) => w.slice(0, 4));
const INTERZIS = /\b(sange|sangele|moarte|mort|moarta|murit|mor|ucide|ucis|omoara|arma|pistol|monstr\w*|vrajitoare|bani|banut\w*|premium|cumpar\w*|prada|vaneaza|sacrific\w*|taie gatul|foc|incendiu|pastil\w*|medicament\w*|ranit\w*|raneste|mancat de lup|l-a mancat|i-a mancat)\b/;
const RELIGIOS = /craciun|paste(le|lui)?\b|biseric|rugaciun|\bdumnezeu|\bingeri?\b|mos craciun/;
const SAPTAMANI = ['la-gradinita', 'emotiile', 'bunatatea', 'casa', 'hrana', 'hainele', 'cresc', 'vremea', 'petrecerea', 'povestile', 'muzica', 'culorile'];

test('📖 povesti-4-ani-4: câte 4 povești noi de 4 ani în fiecare din săptămânile 14–25, în ordinea anului', async () => {
  const { POVESTI } = await imp('povesti-4-ani-4.mjs');
  assert.equal(POVESTI.length, SAPTAMANI.length * 4);
  assert.deepEqual(POVESTI.map((p) => p.saptamana), SAPTAMANI.flatMap((s) => [s, s, s, s]), 'în ordinea săptămânilor');
  const { saptamani } = await imp('ideea-zilei-toate.mjs');
  const S = await saptamani();
  assert.deepEqual(S.slice(13, 25).map((s) => s.id), SAPTAMANI, 'săptămânile 14–25 din „Ideea zilei”');
  const idei = new Map(S.map((s) => [s.id, s.zile.map((z) => z.idee)]));
  for (const p of POVESTI) {
    assert.equal(p.varsta, 4, p.id);
    assert.ok(idei.has(p.saptamana), `${p.id}: săptămână reală`);
    assert.ok(idei.get(p.saptamana).includes(p.idee), `${p.id}: ideea e una din ideile zilelor săptămânii`);
  }
});

test('📖 povesti-4-ani-4: id-uri unice (și față de celelalte fișiere), lungimea, întrebările și cartonașele', async () => {
  const { POVESTI } = await imp('povesti-4-ani-4.mjs');
  const altele = fs.readdirSync(DIR).filter((f) => /^povesti-.*\.mjs$/.test(f) && f !== 'povesti-toate.mjs' && f !== 'povesti-4-ani-4.mjs');
  assert.ok(altele.length >= 6, 'celelalte fișiere cu povești');
  const vechi = new Set();
  for (const f of altele) for (const p of (await imp(f)).POVESTI) vechi.add(p.id);
  assert.equal(new Set(POVESTI.map((p) => p.id)).size, POVESTI.length, 'id-uri unice în fișier');
  for (const p of POVESTI) {
    assert.ok(/^p4s4-[a-z0-9-]+$/.test(p.id), `${p.id}: prefixul seriei`);
    assert.ok(!vechi.has(p.id), `${p.id}: nu mai există în alt fișier`);
    assert.ok(p.titlu && EMOJI.test(p.emoji) && p.idee, `${p.id}: antetul`);
    assert.ok(Array.isArray(p.text) && p.text.length >= 8, `${p.id}: textul, în paragrafe`);
    const n = cuvinte(p.text.join(' '));
    assert.ok(n >= 450 && n <= 560, `${p.id}: ${n} cuvinte (450–560)`);
    assert.ok(p.intrebari.length >= 1 && p.intrebari.length <= 2, `${p.id}: 1–2 întrebări`);
    for (const q of p.intrebari) {
      assert.ok(q.intrebare && q.variante.length >= 2 && q.variante.length <= 3, `${p.id}: 2–3 variante`);
      assert.ok(Number.isInteger(q.corect) && q.corect >= 0 && q.corect < q.variante.length, `${p.id}: răspunsul bun în listă`);
      for (const v of q.variante) assert.ok(v.emoji && v.nume, `${p.id}: imagine și nume la fiecare variantă`);
      assert.equal(new Set(q.variante.map((v) => v.nume)).size, q.variante.length, `${p.id}: variante diferite`);
    }
    assert.equal(p.cartonase?.length, 4, `${p.id}: 4 cartonașe`);
    const din = new Set(radacini(p.text.join(' ')));
    for (const c of p.cartonase) {
      const k = c.indexOf(' ');
      assert.ok(k > 0 && EMOJI.test(c.slice(0, k)), `${p.id}: „${c}” începe cu o imagine`);
      const t = c.slice(k + 1);
      assert.ok(/^\p{Lu}|^„/u.test(t) && /[.!?”]$/.test(t) && t.length <= 70, `${p.id}: „${c}” e o propoziție scurtă`);
      assert.ok(radacini(t).some((w) => din.has(w)), `${p.id}: „${c}” vine din poveste`);
    }
    assert.equal(new Set(p.cartonase.map((c) => c.split(' ')[0])).size, 4, `${p.id}: imagini diferite pe cartonașe`);
  }
});

test('📖 povesti-4-ani-4: ș/ț cu virgulă, fără cuvinte interzise; basmele repovestite au sursa, cel mult unul pe săptămână', async () => {
  const { POVESTI } = await imp('povesti-4-ani-4.mjs');
  const tot = JSON.stringify(POVESTI);
  assert.ok(!/[şţŞŢ]/.test(tot), 'ș/ț cu virgulă dedesubt');
  assert.ok(!INTERZIS.test(fara(tot)), `cuvânt interzis: ${fara(tot).match(INTERZIS)?.[0]}`);
  assert.ok(!RELIGIOS.test(fara(tot)), 'fără sărbători religioase');
  for (const p of POVESTI) assert.ok(!/"/.test(p.text.join(' ')), `${p.id}: ghilimele românești „…”`);
  const basme = POVESTI.filter((p) => p.sursa);
  for (const p of basme) assert.match(p.sursa, /\(repovestit[ă]?\)$/, `${p.id}: sursa spune că e repovestit`);
  for (const s of SAPTAMANI) assert.ok(basme.filter((p) => p.saptamana === s).length <= 1, `${s}: cel mult un basm`);
  // poveștile noi ale unei săptămâni nu repetă titlul și emoji-ul celei din seria a treia, nici între ele
  const { POVESTI: SERIA3 } = await imp('povesti-4-ani-3.mjs');
  for (const s of SAPTAMANI) {
    const l = [...SERIA3.filter((p) => p.saptamana === s), ...POVESTI.filter((p) => p.saptamana === s)];
    assert.equal(l.length, 5, `${s}: 5 povești de 4 ani`);
    assert.equal(new Set(l.map((p) => p.titlu)).size, 5, `${s}: titluri diferite`);
    assert.equal(new Set(l.map((p) => p.emoji)).size, 5, `${s}: imagini diferite`);
  }
});
