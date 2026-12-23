// 👉 „Arată-mi”: numele butoanelor se scot corect din pașii manualului și se potrivesc cu textul de pe ecran.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const manual = require('../server/manual');
const { etichete, potrivire, normal } = require('../public/js/arata-mi-etichete.mjs');

test('numele butoanelor dintr-un pas, ultimul întâi', () => {
  assert.deepEqual(etichete('În meniul din stânga, la **Clasa mea**, apăsați **🔁 Recapitularea de azi**.'), ['🔁 Recapitularea de azi', 'Clasa mea']);
  assert.deepEqual(etichete('Apăsați **„+ Adaugă orele”**.'), ['+ Adaugă orele']);
  assert.deepEqual(etichete('Alegeți „👧 Fată” sau „👦 Băiat”.'), ['👦 Băiat', '👧 Fată']);
  assert.deepEqual(etichete('Ca să scoateți o lecție, apăsați **✕**.'), ['✕']);
  assert.deepEqual(etichete('Vedeți lecțiile de reluat azi.'), []);
});

test('potrivirea cu textul butoanelor de pe ecran', () => {
  assert.equal(normal('🏫 Pagina clasei'), 'pagina clasei');
  assert.equal(potrivire('🏫 Pagina clasei', '🏫 Pagina clasei'), 3);
  assert.equal(potrivire('🏫Pagina clasei', 'Pagina clasei'), 3);
  assert.equal(potrivire('Ștergeți', 'Stergeti'), 3);
  assert.equal(potrivire('+ Elev', '+ Elev'), 3);
  assert.equal(potrivire('📋 Test (3)', '📋 Test'), 2);
  assert.equal(potrivire('✕', '✕'), 3);
  assert.equal(potrivire('✕ Închide', '✕'), 0);
  assert.equal(potrivire('Elevii clasei și profesorii lor, cu toate notele din semestrul întâi și al doilea', 'Elevii clasei'), 0);
  assert.equal(potrivire('Salvează', 'Clasa mea'), 0);
});

test('jumătate din pașii manualului numesc un buton (restul se arată doar ca text)', () => {
  const pasi = manual.articole().flatMap((a) => a.pasi);
  const cu = pasi.filter((p) => etichete(p).length);
  assert.ok(pasi.length > 400, `doar ${pasi.length} pași`);
  assert.ok(cu.length / pasi.length > 0.5, `${cu.length} din ${pasi.length}`);
  for (const p of pasi) for (const e of etichete(p)) assert.ok(e.length <= 60, `nume prea lung: ${e}`);
});
