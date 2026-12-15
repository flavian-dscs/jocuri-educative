'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { alCui } = require('../server/limba');

test('genitivul numelor: fetele primesc -ei / -ăi, băieții „lui”', () => {
  assert.strictEqual(alCui('Simona', 'F'), 'Simonei');
  assert.strictEqual(alCui('Bianca', 'F'), 'Biancăi');
  assert.strictEqual(alCui('Andreea', 'F'), 'Andreei');
  assert.strictEqual(alCui('Maria', 'F'), 'Mariei');
  assert.strictEqual(alCui('Ana Maria', 'F'), 'Ana Mariei');
  assert.strictEqual(alCui('Carmen', 'F'), 'lui Carmen');
  assert.strictEqual(alCui('Andrei', 'M'), 'lui Andrei');
  assert.strictEqual(alCui('Luca'), 'lui Luca');
  assert.strictEqual(alCui('Ioana'), 'Ioanei');
});
