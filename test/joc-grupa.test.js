'use strict';
// 🎲 Jocul grupei (grădinița): 36 de săptămâni × 5 zile × 8 întrebări, pe aceleași subiecte ca „Ideea zilei”, pentru
// videoproiector; educatoarea citește, copiii ating imaginile, arată 👍/👎 sau fac o mișcare.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const DIR = path.join(__dirname, '..', 'public', 'js', 'mici', 'continut');
const imp = (f) => import(path.join(DIR, f));
const fara = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const INTERZIS = /\b(sange|sangele|moarte|mort|moarta|murit|mor|ucide|omoara|arma|pistol|monstr\w*|vrajitoare|bani|banut\w*|premium|cumpar\w*|prada|vaneaza|sacrific\w*)\b/;
const ORDINEA = ['alege', 'alege', 'alege', 'alege', 'adevarat', 'alege', 'numara', 'misca'];
const NIVEL_ALEGE = [1, 1, 2, 2, null, 3];
const grafeme = (s) => [...new Intl.Segmenter('ro', { granularity: 'grapheme' }).segment(s)].map((x) => x.segment);

test('🎲 jocul grupei: 36 de săptămâni, 5 zile × 8 întrebări, în forma cerută', async () => {
  const { TEME, temaDe, jocul } = await imp('jocuri-grupa-toate.mjs');
  const { saptamani } = await imp('ideea-zilei-toate.mjs');
  const S = await saptamani();
  const toate = Object.values(TEME).flat();
  assert.equal(toate.length, 36);
  assert.deepEqual([...toate].sort(), S.map((s) => s.id).sort(), 'aceleași 36 de săptămâni ca „Ideea zilei”');
  let n = 0;
  for (const [tema, sapt] of Object.entries(TEME)) {
    const { JOCURI } = await imp(`jocuri-grupa-${tema}.mjs`);
    assert.deepEqual(Object.keys(JOCURI).sort(), [...sapt].sort(), `${tema}: săptămânile temei`);
    const text = JSON.stringify(JOCURI);
    assert.ok(!/[şţŞŢ]/.test(text), `${tema}: diacritice cu virgulă`);
    assert.ok(!INTERZIS.test(fara(text)), `${tema}: cuvânt interzis: ${fara(text).match(INTERZIS)?.[0]}`);
    for (const s of sapt) {
      assert.equal(temaDe(s), tema);
      assert.equal(JOCURI[s].length, 5, `${s}: 5 zile`);
      const corecte = [];
      JOCURI[s].forEach((zi, z) => {
        assert.deepEqual(zi.map((q) => q.fel), ORDINEA, `${s}/${z + 1}: ordinea întrebărilor`);
        zi.forEach((q, k) => {
          const unde = `${s}/${z + 1}#${k + 1}`;
          n += 1;
          if (q.fel === 'alege') {
            assert.equal(q.nivel, NIVEL_ALEGE[k], `${unde}: nivelul`);
            const max = q.nivel === 1 ? 2 : q.nivel === 2 ? 3 : 4;
            assert.ok(q.intrebare && q.indiciu, `${unde}: întrebarea și indiciul`);
            assert.ok(q.variante.length >= 2 && q.variante.length <= max && (q.nivel !== 2 || q.variante.length === 3), `${unde}: ${q.variante.length} variante`);
            assert.ok(q.variante.every((v) => v.emoji && v.nume), `${unde}: imagine și nume`);
            assert.equal(new Set(q.variante.map((v) => v.nume)).size, q.variante.length, `${unde}: variante diferite`);
            assert.ok(Number.isInteger(q.corect) && q.corect >= 0 && q.corect < q.variante.length, `${unde}: răspunsul bun`);
            corecte.push(q.corect);
          } else if (q.fel === 'adevarat') {
            assert.ok(q.afirmatie && typeof q.corect === 'boolean' && q.indiciu, unde);
          } else if (q.fel === 'numara') {
            assert.ok(q.intrebare && Number.isInteger(q.raspuns) && q.raspuns >= 1 && q.raspuns <= 10, unde);
            const g = grafeme(q.arata.replace(/\s/g, ''));
            assert.equal(g.length, q.raspuns, `${unde}: ${q.arata} are ${g.length}, nu ${q.raspuns}`);
            assert.equal(new Set(g).size, 1, `${unde}: aceeași imagine`);
          } else {
            assert.ok(q.text && q.emoji, `${unde}: mișcarea`);
          }
        });
      });
      assert.ok(new Set(corecte).size >= 2, `${s}: răspunsul bun nu stă mereu pe același loc`);
    }
  }
  assert.equal(n, 36 * 5 * 8);
  const j = await jocul('corpul-meu');
  assert.ok(j.titlu && j.zile.length === 5);
  assert.deepEqual(await jocul('nu-exista'), {});
});

test('🎲 jocul grupei: pe ecran (portal, „Arată copiilor”, manualul)', () => {
  // „🗓️ Anul grupei” e în an-grupa.js (încărcat la nevoie din portal.js)
  const portal = ['portal.js', 'an-grupa.js'].map((f) => fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'centru', f), 'utf8')).join('\n');
  const arata = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'centru', 'arata.js'), 'utf8');
  const joc = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'centru', 'joc-grupa.js'), 'utf8');
  assert.ok((portal.match(/🎲 Jocul grupei/g) || []).length >= 3, 'în „Azi la grupă”, în programul săptămânii și în „Anul grupei”');
  assert.match(arata, /🎲 Jocul zilei/);
  for (const t of ['👫 Toată grupa', '✓ Au răspuns bine', '👁 Arată răspunsul', '🔁 Încă o dată', 'Pauză de mișcare']) assert.ok(joc.includes(t), t);
  const manual = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'manual', 'art-gradinita.js'), 'utf8');
  assert.match(manual, /id: 'gradinita-jocul-grupei'/);
});
