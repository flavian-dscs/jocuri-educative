// Paginile anunță din <head> toate modulele pe care le vor cere (scripts/modulepreload.mjs), ca browserul să le
// descarce deodată. Dacă un import nou nu e în listă, pagina merge, dar mai încet pe internet lent.
const { test } = require('node:test');
const assert = require('node:assert');

test('lista modulepreload din pagini e la zi', async () => {
  const { PAGINI, paginaLaZi } = await import('../scripts/modulepreload.mjs');
  for (const p of PAGINI) {
    const { text, rezultat } = paginaLaZi(p);
    assert.ok(text === rezultat, `${p.html}: rulează „node scripts/modulepreload.mjs”`);
  }
});

test('modulele mari se încarcă la cerere, nu la pornirea paginii de acasă', async () => {
  const { modulePagina } = await import('../scripts/modulepreload.mjs');
  const lista = modulePagina('/js/familie.js');
  for (const m of ['/js/povesti-familie.js', '/js/muzeu.js', '/js/atelier-familie.js', '/js/sah.js']) assert.ok(!lista.includes(m), m);
  assert.strictEqual(lista[0], '/js/familie.js');
});
