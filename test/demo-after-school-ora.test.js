'use strict';
// 🎒 After-school demo (testarea v138, SARCINI r. 1088–1094): datele de azi țin de ora prezentării (dimineața nu există
// sosiri „din viitor”), iar anul are zilele libere legale, fără sosiri, prezență sau teme în ele.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, all } = require('../server/db');
const G = require('../server/gradinita');
const D = require('../server/demo-after-school');

test('demo after-school: fără ore din viitor, cu zilele libere ale anului', async () => {
  createApp();
  await ensureSuperadmin();
  const admin = one("SELECT * FROM users WHERE is_superadmin = 1 LIMIT 1");
  const org = D.refa(admin);
  const azi = G.azi();
  const copii = `SELECT id FROM gr_copii WHERE org_id = ${org.id}`;
  // zilele libere: în anul școlar al zilei de azi, doar luni–vineri; nimic notat în ele
  const libere = D.zileLibereAn(azi);
  assert.ok(libere.length >= 3 && libere.every(([z]) => ![0, 6].includes(new Date(`${z}T12:00:00Z`).getUTCDay())));
  assert.deepEqual(all('SELECT zi FROM gr_zile_libere WHERE org_id = ? ORDER BY zi', org.id).map((r) => r.zi), libere.map(([z]) => z).sort());
  for (const [z] of libere) {
    for (const t of ['gr_prezenta', 'as_preluare', 'as_teme']) assert.equal(one(`SELECT COUNT(*) AS n FROM ${t} WHERE zi = ? AND copil_id IN (${copii})`, z).n, 0, `${t} în ziua liberă ${z}`);
  }
  // ora prezentării: la 08:00 nu a sosit nimeni azi și nu a plecat nimeni; tura nu e bifată înainte de ora ei
  D.faraViitor(org, azi, '08:00');
  assert.equal(one(`SELECT COUNT(*) AS n FROM as_preluare WHERE zi = ? AND copil_id IN (${copii}) AND (sosit_la > '08:00' OR plecat_la > '08:00')`, azi).n, 0);
  assert.equal(one(`SELECT COUNT(*) AS n FROM as_tura_bifa WHERE zi = ? AND la > '08:00' AND copil_id IN (${copii})`, azi).n, 0);
  assert.equal(one(`SELECT COUNT(*) AS n FROM gr_prezenta p WHERE zi = ? AND prezent = 1 AND copil_id IN (${copii}) AND NOT EXISTS (SELECT 1 FROM as_preluare a WHERE a.copil_id = p.copil_id AND a.zi = p.zi)`, azi).n, 0, 'prezent fără sosire');
  // zilele trecute rămân întregi
  assert.ok(one(`SELECT COUNT(*) AS n FROM as_preluare WHERE zi < ? AND plecat_la IS NOT NULL AND copil_id IN (${copii})`, azi).n > 100);
});
