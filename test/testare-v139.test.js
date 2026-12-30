'use strict';
// Reparațiile din testarea buton cu buton a v139: CNP-ul scris în nume, întrebările jocului „După teme”, fără sărbători religioase în demo.
process.env.DB_FILE = ':memory:';
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const G = require('../server/gradinita');

test('un CNP scris lângă nume nu rămâne în numele copilului', () => {
  assert.equal(G.nume1('Popescu 5190101123456 Ana', 40), 'Popescu Ana');
  assert.equal(G.nume1('Ana 519 0101 123456', 40), 'Ana');
  assert.equal(G.nume1('Ana-Maria', 40), 'Ana-Maria');
  const r = G.citesteImport('Nume\tPrenume\tVârsta\nPopescu 6190101123456\tIoana\t4\nIonescu\tMihai\t5', 'gradinita');
  assert.equal(r.cnp, 1);
  assert.deepEqual(r.copii.map((c) => c.nume), ['Popescu', 'Ionescu']);
  assert.ok(!JSON.stringify(r.copii).match(/\d{13}/));
});

test('jocul „După teme” nu ia întrebările din pașii lecțiilor (cer scena desenului)', async () => {
  const LA = require('../server/lectii-animate');
  await LA.incarca();
  const l = LA.toate().find((x) => x.clasa === 1);
  const q = LA.intrebari(l.id, 'baza');
  assert.ok(q.some((x) => !x.din_pas), 'lecția are exerciții');
});

test('datele demo nu au sărbători religioase (Crăciun, Paște)', () => {
  const dir = path.join(__dirname, '..', 'server');
  for (const f of fs.readdirSync(dir).filter((x) => /^demo.*\.js$/.test(x))) {
    const t = fs.readFileSync(path.join(dir, f), 'utf8').split('\n').filter((r) => !/^\s*\/\//.test(r)).join('\n');
    assert.ok(!/Crăciun|Paște|Paşte/.test(t), `${f} pomenește o sărbătoare religioasă`);
  }
});
