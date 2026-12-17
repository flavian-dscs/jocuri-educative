'use strict';
// Fracțiile se spun „șapte supra zece”: înainte, bara se pierdea și vocea spunea „șapte zece”.
const test = require('node:test');
const assert = require('node:assert/strict');
const K = require('../server/kooli');

test('fracțiile se rostesc cu „supra”', async () => {
  assert.equal(K.deRostit(K.textCurat('7/10')).text, 'Șapte supra zece.');
  assert.equal(K.deRostit(K.textCurat('5/10 + 1/10 = ?')).text, 'Cinci supra zece plus unu supra zece egal cât.');
  assert.match(K.textCurat('Care e mai mare: 3/4 sau 1/4?'), /3 supra 4 sau 1 supra 4/);
  const { variantaRostita } = await import('../public/js/lectii-animate/comun.mjs');
  assert.equal(variantaRostita('3/8'), 'Trei supra opt.');
});
