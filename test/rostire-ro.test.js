'use strict';
// Unitățile de măsură și cifrele romane se spun în română: vocea citea „53 meters”, iar „persoana I” ieșea „inițiativă”.
process.env.DB_FILE = ':memory:';
const test = require('node:test');
const assert = require('node:assert/strict');
const K = require('../server/kooli');
const r = (t) => K.deRostit(K.textCurat(t)).text;

test('unitățile de măsură, în română', () => {
  assert.equal(r('53 m'), 'cincizeci și trei de metri');
  assert.equal(r('106 m'), 'o sută șase metri');
  assert.equal(r('1 m'), 'un metru');
  assert.equal(r('7 kg'), 'șapte kilograme');
  assert.equal(r('2000 g = ? kg'), 'două mii de grame egal câte kilograme');
  assert.equal(r('6 m = ? cm'), 'șase metri egal câți centimetri');
  // „? l” lipit de cuvânt nu e o unitate: „Ce literă lipsește? l’_léphant” se citea „lipseștecâți litri’”
  assert.ok(!/câți litri/.test(r('Ce literă lipsește? l’_léphant')));
  assert.equal(r('5 l + 3 l = ? l'), 'cinci litri plus trei litri egal câți litri');
  // „constructor” ca variantă de răspuns se citea „function Object() { [native code] }” (căutare într-un obiect simplu)
  assert.equal(r('constructor'), 'constructor');
  assert.match(r('Un dreptunghi are lungimea de 29 m și lățimea de 24 m.'), /douăzeci și nouă de metri și lățimea de douăzeci și patru de metri/);
  assert.equal(r('5 s, 2 z, 3 u'), 'cinci sute, două zeci, trei unități');
  assert.equal(r('Vlad are cu 6 mai multe.'), 'Vlad are cu 6 mai multe.', 'cuvintele obișnuite rămân');
});

test('cifrele romane', () => {
  assert.equal(r('persoana I'), 'persoana întâi');
  assert.equal(r('persoana a II-a'), 'persoana a doua');
  assert.equal(r('persoana a III-a'), 'persoana a treia');
  assert.match(r('Elevii clasei a IV-a vă invită'), /clasei a patra/);
  assert.equal(r('secolul XV'), 'secolul al cincisprezecelea');
  assert.equal(r('secolul al XXI-lea'), 'secolul al douăzeci și unulea');
  assert.equal(r('Ce număr este scris cu cifre romane: XXIV?'), 'Ce număr este scris cu cifre romane: ics, ics, i, ve?', 'pe litere, ca să nu dea răspunsul');
  assert.equal(r('I like apples'), 'I like apples', 'engleza rămâne');
  assert.equal(r('PISICĂ'), 'PISICĂ');
});
