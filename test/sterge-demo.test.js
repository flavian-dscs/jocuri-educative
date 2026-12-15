'use strict';
// La lansare (SEED_DEMO=0) școala demo și conturile ei dispar, iar restul datelor rămân neatinse.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo, stergeDemo } = require('../server/seed-demo');
const { one, all, run } = require('../server/db');

test('ștergerea școlii demo la lansare', () => {
  createApp();
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  // o școală adevărată, cu un elev adăugat de un cont demo (de ex. după o invitație)
  const org = Number(run("INSERT INTO organizations (name, type) VALUES ('Școala Adevărată', 'scoala')").lastInsertRowid);
  const demo = one("SELECT id FROM users WHERE email = 'director@scoala-demo.ro'").id;
  run("INSERT INTO licenses (org_id, plan, starts_on, ends_on, created_by) VALUES (?, 'demo', '2026-09-01', '2027-08-31', ?)", org, demo);
  run("INSERT INTO students (org_id, first_name, last_name, gender, username, created_by) VALUES (?, 'Ana', 'Pop', 'F', 'ana.pop.x', ?)", org, demo);
  assert.equal(stergeDemo(), true);
  console.log = log;
  assert.equal(one("SELECT COUNT(*) AS n FROM users WHERE email LIKE '%@scoala-demo.ro'").n, 0);
  assert.deepEqual(all('SELECT name FROM organizations').map((o) => o.name), ['Școala Adevărată']);
  assert.equal(one('SELECT COUNT(*) AS n FROM students WHERE org_id = ?', org).n, 1);
  assert.ok(one("SELECT 1 AS x FROM users WHERE email = 'admin@jocuri-educative.ro'"));
  assert.equal(stergeDemo(), false); // a doua oară nu mai are ce șterge
});
