'use strict';
// „Ce literă lipsește?”: cuvântul cu o literă lipsă se spune pe litere, iar locul gol e „liniuță”.
// Citit întreg, vocea lipea literele („p_ine” → „pine”) sau inventa un cuvânt („sw_ng” → „switching”).
process.env.DB_FILE = ':memory:';
const test = require('node:test');
const assert = require('node:assert/strict');
const { textCurat } = require('../server/kooli');

test('litera lipsă: pe litere, cu „liniuță” la locul gol', () => {
  assert.equal(textCurat('Ce literă lipsește? „p_ine”'), 'Ce literă lipsește? pe, liniuță, i, en, e.');
  assert.equal(textCurat('Ce literă lipsește? „_nger”'), 'Ce literă lipsește? liniuță, en, ge, e, er.');
  assert.match(textCurat('Ce literă lipsește? sw_ng („leagăn”)'), /^Ce literă lipsește\? es, dublu ve, liniuță, en, ge\. \( ?leagăn ?\)$/);
  assert.equal(textCurat('Ana are __ mere.'), 'Ana are ... mere.', 'spațiul de completat rămâne o pauză');
});
