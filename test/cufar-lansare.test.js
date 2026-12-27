'use strict';
// 🗝️ La lansare (CUFAR_TREPTAT=1), copiii care aveau deja cont păstrează toate jocurile deschise;
// doar copiii adăugați după pornire încep cu cufărul treptat (decizia lui Flavian, 26.12.2026).
process.env.DB_FILE = ':memory:';
process.env.CUFAR_TREPTAT = '1';

const test = require('node:test');
const assert = require('node:assert/strict');
const { run, one } = require('../server/db');

test('cufărul treptat la lansare: conturile vechi rămân cu toate jocurile deschise', () => {
  run("INSERT INTO organizations (name) VALUES ('Familia Pop')");
  const org = one('SELECT id FROM organizations').id;
  const copil = (nume) => Number(run("INSERT INTO students (org_id, first_name, last_name, gender, username, grade) VALUES (?, ?, '', 'F', ?, 2)", org, nume, nume.toLowerCase()).lastInsertRowid);
  const vechi = copil('Ana'); // avea cont înainte de lansare
  require('../server/index').createApp(); // serverul pornește cu cufărul treptat (și își face tabelele)
  const C = require('../server/cufar');
  const nou = copil('Maria');
  assert.equal(C.PENTRU_TESTARE, false);
  const toate = [...C.START, ...C.DESCOPERIRI.map(([, id]) => id), ...C.CU_CHEI].filter((id) => C.stare({ id: vechi }).jocuri.some((j) => j.id === id));
  assert.equal(C.stare({ id: vechi }).toate, true);
  assert.deepEqual(C.stare({ id: vechi }).deschise.sort(), toate.sort());
  assert.equal(C.stare({ id: nou }).toate, false);
  assert.deepEqual(C.stare({ id: nou }).deschise.sort(), [...C.START].sort());
  assert.equal(C.eDeschis(vechi, C.CU_CHEI[0]), true);
  assert.equal(C.eDeschis(nou, C.CU_CHEI[0]), false);
});
