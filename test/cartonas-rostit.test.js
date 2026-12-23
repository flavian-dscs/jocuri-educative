'use strict';
// Cartonașul „Ține minte” din lecțiile animate îl citește și profesorul: cum se rostește fiecare rând.
const test = require('node:test');
const assert = require('node:assert/strict');

test('rândurile de pe cartonaș se rostesc corect (numere, semne, gen)', async () => {
  const { randRostit, cardRostit, replici, pronunta } = await import('../public/js/lectii-animate/comun.mjs');
  assert.equal(randRostit('24 = 2 zeci și 4 unități.'), 'Douăzeci și patru egal două zeci și patru unități.');
  assert.equal(randRostit('10 unități fac 1 zece.'), 'Zece unități fac o zece.');
  assert.equal(randRostit('Bancnote: 1 leu, 5 lei, 10 lei'), 'Bancnote: un leu, cinci lei, zece lei.');
  assert.equal(randRostit('Vecinul dinainte: cu 1 mai mic.'), 'Vecinul dinainte: cu unu mai mic.');
  assert.equal(randRostit('Verificăm cu înmulțirea: 2 × 3 = 6.'), 'Verificăm cu înmulțirea: doi ori trei egal șase.');
  assert.equal(randRostit('13 − 5: 13 − 3 = 10, 10 − 2 = 8.'), 'Treisprezece minus cinci: treisprezece minus trei egal zece, zece minus doi egal opt.');
  assert.equal(randRostit('⭐ Numerele 10–20'), 'Numerele de la zece la douăzeci.');
  assert.equal(randRostit('🌸 primăvara → ☀️ vara →'), 'Primăvara, vara.');
  assert.equal(randRostit('Sun la 112 doar la urgențe adevărate'), 'Sun la unu-unu-doi doar la urgențe adevărate.');
  assert.deepEqual(cardRostit({ titlu: '⭐ Zeci și unități', randuri: ['Prima cifră: zecile. A doua: unitățile.'] }), ['Zeci și unități.', 'Prima cifră: zecile. A doua: unitățile.']);

  // fiecare rând de pe cartonașele tuturor lecțiilor are rostire și intră în lista vocilor de generat
  const fs = require('node:fs');
  const dir = `${__dirname}/../public/js/lectii-animate/`;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.mjs') && !['comun.mjs', 'index.mjs'].includes(x))) {
    const M = await import(`../public/js/lectii-animate/${f}`);
    if (!M.PASI) continue;
    const voci = new Set(replici(M).map((r) => r.text));
    for (const p of M.PASI || []) {
      if (!p.s?.card) continue;
      for (const r of cardRostit(p.s.card)) {
        assert.ok(voci.has(M.LECTIE?.limba ? r : pronunta(r)), `${f}: lipsește vocea pentru „${r}”`);
        assert.doesNotMatch(r, /\d|[+=×→←·]|,\.$/, `${f}: „${r}” are cifre sau semne necitite`);
      }
    }
  }
});
