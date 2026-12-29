'use strict';
// 📖 G1, seria a patra la 3 ani: săptămânile 14–25 primesc câte 4 povești noi (povesti-3-ani-4.mjs), ca împreună cu
// povestea din seria a treia să fie cel puțin 5 pe săptămână (decizia lui Flavian, 29.12.2026). Verificăm:
// numărul și ordinea, vârsta, id-uri unice față de toate seriile, lungimea (250–330 de cuvinte), 3 cartonașe din poveste,
// întrebări bune, ș/ț cu virgulă, fără cuvinte interzise și fără sărbători religioase, cel mult un basm repovestit pe săptămână.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const DIR = path.join(__dirname, '..', 'public', 'js', 'mici', 'continut');
const imp = (f) => import(path.join(DIR, f));
const cuvinte = (s) => String(s).trim().split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
const fara = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const SEDILA = /[şţŞŢ]/;
const INTERZIS = /\b(sange|sangele|moarte|mort|moarta|murit|mor|ucis|ucide|omoara|arma|pistol|monstr\w*|vrajitoare|bani|banut\w*|premium|cumpar\w*|prada|vaneaza|sacrific\w*|taie gatul|mancat de lup|pastile|pastila|medicament\w*|foc|focul|incendiu|chibrit\w*|bricheta|aragaz|sangera\w*|ranit\w*|accident\w*|lovit)\b/;
const RELIGIOS = /craciun|paste(le|lui)?\b|biseric|rugaciun|\bdumnezeu|\bingeri?\b|\bsfant/;
const EMOJI = /^\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}\p{Emoji_Modifier}]*$/u;
const radacini = (t) => fara(t).split(/[^a-z]+/).filter((w) => w.length >= 4).map((w) => w.slice(0, 4));

const SAPTAMANI = ['la-gradinita', 'emotiile', 'bunatatea', 'casa', 'hrana', 'hainele', 'cresc', 'vremea', 'petrecerea', 'povestile', 'muzica', 'culorile'];

test('📖 seria a patra, 3 ani: câte 4 povești noi în fiecare din săptămânile 14–25, în ordinea anului', async () => {
  const { POVESTI } = await imp('povesti-3-ani-4.mjs');
  assert.equal(POVESTI.length, 48);
  assert.deepEqual(POVESTI.map((p) => p.saptamana), SAPTAMANI.flatMap((s) => [s, s, s, s]));
  const reale = new Set((await Promise.all([4, 5, 6].map((n) => imp(`ideea-zilei-${n}.mjs`)))).flatMap((m) => m.SAPTAMANI.map((s) => s.id)));
  for (const s of SAPTAMANI) assert.ok(reale.has(s), `${s}: e o săptămână din „Ideea zilei”`);
  for (const p of POVESTI) {
    assert.equal(p.varsta, 3, p.id);
    assert.ok(/^p3s4-[a-z0-9-]+$/.test(p.id), `${p.id}: prefixul seriei`);
    assert.ok(p.titlu && EMOJI.test(p.emoji) && p.idee, `${p.id}: antetul`);
  }
});

test('📖 seria a patra, 3 ani: id-uri și titluri unice față de toate poveștile', async () => {
  const fisiere = fs.readdirSync(DIR).filter((f) => /^povesti-[34]-ani.*\.mjs$/.test(f));
  assert.ok(fisiere.includes('povesti-3-ani-3.mjs') && fisiere.includes('povesti-4-ani-3.mjs'));
  const toate = (await Promise.all(fisiere.map((f) => imp(f)))).flatMap((m) => m.POVESTI);
  const ids = toate.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length, 'id-uri unice în toate seriile');
  const titluri = toate.map((p) => fara(p.titlu));
  assert.equal(new Set(titluri).size, titluri.length, 'titluri unice în toate seriile');
});

test('📖 seria a patra, 3 ani: lungimea, întrebările și cartonașele pentru „🧩 Ordonează povestea”', async () => {
  const { POVESTI } = await imp('povesti-3-ani-4.mjs');
  for (const p of POVESTI) {
    const n = cuvinte(p.text.join(' '));
    assert.ok(n >= 250 && n <= 330, `${p.id}: ${n} cuvinte (250–330)`);
    assert.ok(p.text.every((par) => typeof par === 'string' && par.length > 0), `${p.id}: paragrafe`);
    assert.ok(p.text.join(' ').includes('„'), `${p.id}: dialog cu ghilimele românești`);
    assert.equal(p.intrebari.length, 2, `${p.id}: 2 întrebări`);
    p.intrebari.forEach((q, i) => {
      const u = `${p.id}#${i}`;
      assert.ok(q.intrebare && Array.isArray(q.variante) && q.variante.length >= 2 && q.variante.length <= 3, `${u}: 2–3 variante`);
      assert.ok(Number.isInteger(q.corect) && q.corect >= 0 && q.corect < q.variante.length, `${u}: răspunsul bun în listă`);
      for (const v of q.variante) assert.ok(v.emoji && v.nume, `${u}: imagine și nume`);
      assert.equal(new Set(q.variante.map((v) => v.nume)).size, q.variante.length, `${u}: variante diferite`);
    });
    assert.equal(p.cartonase?.length, 3, `${p.id}: 3 cartonașe`);
    const text = new Set(radacini(p.text.join(' ')));
    for (const c of p.cartonase) {
      const k = c.indexOf(' ');
      assert.ok(k > 0 && EMOJI.test(c.slice(0, k)), `${p.id}: „${c}” începe cu o imagine`);
      const t = c.slice(k + 1);
      assert.ok(/^\p{Lu}|^„/u.test(t) && /[.!?”]$/.test(t) && t.length <= 70, `${p.id}: „${c}” e o propoziție scurtă`);
      assert.ok(radacini(t).some((w) => text.has(w)), `${p.id}: „${c}” vine din poveste`);
    }
    assert.equal(new Set(p.cartonase.map((c) => c.split(' ')[0])).size, 3, `${p.id}: imagini diferite pe cartonașe`);
  }
  // răspunsul bun nu stă mereu pe primul loc
  const corecte = POVESTI.flatMap((p) => p.intrebari.map((q) => q.corect));
  assert.ok(corecte.filter((c) => c === 0).length < corecte.length * 0.7, 'răspunsul bun e amestecat');
});

test('📖 seria a patra, 3 ani: limba, conținutul interzis și basmele repovestite', async () => {
  const { POVESTI } = await imp('povesti-3-ani-4.mjs');
  const tot = JSON.stringify(POVESTI);
  assert.ok(!SEDILA.test(tot), 'ș/ț cu virgulă, nu cu sedilă');
  assert.ok(!INTERZIS.test(fara(tot)), `cuvânt interzis: ${fara(tot).match(INTERZIS)?.[0]}`);
  assert.ok(!RELIGIOS.test(fara(tot)), 'fără sărbători religioase');
  assert.ok(!/"/.test(POVESTI.map((p) => p.text.join(' ')).join(' ')), 'ghilimele românești „…”, nu "…"');
  const basme = POVESTI.filter((p) => 'sursa' in p);
  for (const p of basme) assert.equal(p.sursa, 'basm popular (repovestit)', p.id);
  for (const s of SAPTAMANI) assert.ok(basme.filter((p) => p.saptamana === s).length <= 1, `${s}: cel mult un basm repovestit`);
  assert.ok(basme.length >= 1 && basme.length <= 6, `basme repovestite: ${basme.length}`);
});
