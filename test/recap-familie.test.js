'use strict';
// Recapitularea din aplicația familiei: lecțiile parcurse revin după 1 zi, 1 săptămână, 1 lună; o dată pe zi;
// 2 bănuți o dată pe zi; o lecție care a mers greu (sub 60%) revine a doua zi.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const F = require('../server/familie');
const R = require('../server/recap-familie');

test('recapitularea în familie: intervale, o dată pe zi, recompensă, revenire', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  const azi = F.ziRo();
  const zi = (n) => (process.env.ZI_AZI = F.plusZile(azi, n));
  try {
    // reguli
    assert.deepEqual(R.INTERVALE, [1, 7, 30]);
    assert.deepEqual(R.urmator(0, 1), { pas: 1, zile: 7 });
    assert.deepEqual(R.urmator(1, 0.6), { pas: 2, zile: 30 });
    assert.deepEqual(R.urmator(2, 1), { pas: 3, zile: null });
    assert.deepEqual(R.urmator(1, 0.5), { pas: 1, zile: 1 }, 'greu: mâine, la același pas');
    assert.deepEqual(R.pasDupaVarsta(azi, azi), { pas: 0, due_on: F.plusZile(azi, 1) });
    assert.deepEqual(R.pasDupaVarsta(F.plusZile(azi, -8), azi), { pas: 1, due_on: F.plusZile(azi, -1) });
    assert.deepEqual(R.pasDupaVarsta(F.plusZile(azi, -31), azi), { pas: 2, due_on: F.plusZile(azi, -1) });
    assert.deepEqual(R.pasDupaVarsta(F.plusZile(azi, -100), azi), { pas: 3, due_on: null });

    assert.equal((await p('POST', '/inscriere', { name: 'Maria', email: 'recap@ex.ro', password: 'parola123', acord: true })).status, 201);
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const cp = (await p('POST', '/copii', { first_name: 'Ion', grade: 0, gender: 'M' })).body.copil;
    assert.equal((await p('GET', `/copii/${cp.id}/recapitulare`)).body.disponibila, false, 'la pregătitoare nu e recapitulare');

    let r = await p('GET', `/copii/${ana.id}/recapitulare`);
    assert.equal(r.status, 200);
    assert.equal(r.body.disponibila, false, 'fără lecții parcurse, fără recapitulare');

    // parcurge prima lecție de matematică (8 din 10)
    const d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    const L = d.materii[0].unitati[0].lectii[0].id;
    const rasp = (lesson, n, ok, extra = {}) => Array.from({ length: n }, (_, k) => ({ subject: 'matematica', topic: 't', lesson, prompt: `${lesson} recap ${k}`, answer: '7', correct: k < ok, ...extra }));
    zi(0);
    // o întrebare greșită (cu exercițiul), ca să revină în recapitulare
    const gresita = { subject: 'matematica', topic: 't', lesson: L, prompt: 'Cât fac 3 + 4?', answer: '7', correct: false, ex: { subject: 'matematica', topic: 't', prompt: 'Cât fac 3 + 4?', choices: ['6', '7', '8'], correctIndex: 1, lectie: L } };
    r = await p('POST', `/copii/${ana.id}/lectie/${L}/gata`, { answers: [...rasp(L, 9, 8), gresita], sec: 60 });
    assert.equal(r.body.reusita, true);
    run('UPDATE drum SET at = ? WHERE student_id = ? AND lesson = ?', `${azi} 10:00:00`, ana.id, L);
    r = await p('GET', `/copii/${ana.id}/recapitulare`);
    assert.equal(r.body.disponibila, false, 'azi a parcurs-o: revine mâine');
    assert.equal(one('SELECT due_on FROM recap_familie WHERE student_id = ? AND lesson = ?', ana.id, L).due_on, F.plusZile(azi, 1));

    // a doua zi: lecția de ieri e scadentă, cu greșeala de ieri
    zi(1);
    r = await p('GET', `/copii/${ana.id}/recapitulare`);
    assert.equal(r.body.disponibila, true);
    assert.deepEqual(r.body.lectii, [L]);
    assert.equal(r.body.intrebari, 6);
    assert.match(r.body.text, /6 întrebări din lecția de acum o zi/);
    assert.equal(r.body.greseli.length, 1);
    assert.equal(r.body.greseli[0].prompt, 'Cât fac 3 + 4?');
    assert.equal(r.body.greseli[0].lectie, L);

    assert.equal((await p('POST', `/copii/${ana.id}/recapitulare/gata`, { answers: rasp(L, 2, 2) })).status, 400, 'prea puține răspunsuri');
    const coins0 = one('SELECT coins FROM students WHERE id = ?', ana.id).coins;
    // greșeala reparată (revine: true nu contează pentru calendarul lecției) + răspunsul scris „0 7”
    r = await p('POST', `/copii/${ana.id}/recapitulare/gata`, { answers: [...rasp(L, 4, 4), { ...gresita, correct: true, revine: true, ex: undefined }, { ...rasp(L, 1, 0)[0], prompt: 'scris', scris: '07' }], sec: 90 });
    assert.equal(r.status, 200);
    assert.equal(r.body.correct, 6, 'și răspunsul scris „07” e bun');
    assert.equal(r.body.banuti, 2);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, coins0 + 2);
    assert.deepEqual(r.body.lectii, [{ lesson: L, pas: 1, due_on: F.plusZile(azi, 8), greu: false }]);
    assert.equal((await p('GET', `/copii/${ana.id}/recapitulare`)).body.greseli.length, 0);

    // azi nu mai apare; a doua oară în aceeași zi: fără bănuți, fără schimbări în calendar
    r = await p('GET', `/copii/${ana.id}/recapitulare`);
    assert.equal(r.body.disponibila, false);
    assert.equal(r.body.facuta_azi, true);
    r = await p('POST', `/copii/${ana.id}/recapitulare/gata`, { answers: rasp(L, 6, 6) });
    assert.equal(r.body.dejaAzi, true);
    assert.equal(r.body.coins, 0);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, coins0 + 2, 'bănuții o dată pe zi');
    assert.equal(one('SELECT pas FROM recap_familie WHERE student_id = ? AND lesson = ?', ana.id, L).pas, 1);

    // după o săptămână: a mers greu (sub 60%) → revine mâine, la același pas
    zi(4);
    assert.equal((await p('GET', `/copii/${ana.id}/recapitulare`)).body.disponibila, false, 'încă nu e scadentă');
    zi(8);
    r = await p('GET', `/copii/${ana.id}/recapitulare`);
    assert.equal(r.body.disponibila, true);
    assert.match(r.body.text, /de acum o săptămână/);
    r = await p('POST', `/copii/${ana.id}/recapitulare/gata`, { answers: rasp(L, 6, 3) });
    assert.deepEqual(r.body.lectii, [{ lesson: L, pas: 1, due_on: F.plusZile(azi, 9), greu: true }]);
    assert.equal(r.body.coins >= 2, true, 'bănuții sunt pentru efort, nu pentru scor');
    zi(9);
    r = await p('POST', `/copii/${ana.id}/recapitulare/gata`, { answers: rasp(L, 6, 5) });
    assert.deepEqual(r.body.lectii, [{ lesson: L, pas: 2, due_on: F.plusZile(azi, 39), greu: false }]);
    // după o lună: învățată
    zi(39);
    r = await p('GET', `/copii/${ana.id}/recapitulare`);
    assert.match(r.body.text, /de acum o lună/);
    r = await p('POST', `/copii/${ana.id}/recapitulare/gata`, { answers: rasp(L, 6, 6) });
    assert.deepEqual(r.body.lectii, [{ lesson: L, pas: 3, due_on: null, greu: false }]);
    zi(80);
    assert.equal((await p('GET', `/copii/${ana.id}/recapitulare`)).body.disponibila, false, 'lecția învățată nu mai revine');

    // lecțiile parcurse înainte de recapitulare intră la pasul potrivit vârstei; mai multe lecții se amestecă
    zi(0);
    const lectii = d.materii[0].unitati.flatMap((u) => u.lectii).map((l) => l.id);
    const [A, B, C] = [lectii[1], lectii[2], lectii[3]];
    const pune = (l, n) => run("INSERT INTO drum (student_id, lesson, facuta, at) VALUES (?, ?, 1, ?) ON CONFLICT (student_id, lesson) DO UPDATE SET facuta = 1, at = excluded.at", ana.id, l, `${F.plusZile(azi, n)} 09:00:00`);
    pune(A, -2); // acum două zile: pasul 0, scadentă de ieri (în fereastră)
    pune(B, -7); // acum o săptămână: pasul 1, scadentă azi
    pune(C, -200); // demult: nu mai revine
    r = await p('GET', `/copii/${ana.id}/recapitulare`);
    assert.equal(r.body.disponibila, true);
    assert.deepEqual(r.body.lectii, [A, B]);
    assert.deepEqual(r.body.pasi, [0, 1]);
    assert.match(r.body.text, /din lecțiile de acum o zi și o săptămână/);
    assert.equal(one('SELECT pas FROM recap_familie WHERE student_id = ? AND lesson = ?', ana.id, C).pas, 3);
    // doar lecția A a avut întrebări: B rămâne scadentă
    r = await p('POST', `/copii/${ana.id}/recapitulare/gata`, { answers: rasp(A, 6, 6) });
    assert.deepEqual(r.body.lectii.map((x) => x.lesson), [A]);
    zi(1);
    assert.deepEqual((await p('GET', `/copii/${ana.id}/recapitulare`)).body.lectii, [B]);

    // limita zilnică: ca la lecții, recapitularea nu pornește după ce s-a terminat timpul de azi
    process.env.LIMITA_ZILNICA = 'da';
    assert.equal((await p('GET', `/copii/${ana.id}/recapitulare?start=1`)).status, 200);
    F.adaugaTimp(ana.id, 900);
    F.adaugaTimp(ana.id, 900);
    assert.equal((await p('GET', `/copii/${ana.id}/recapitulare`)).body.ramas, 0);
    assert.equal((await p('GET', `/copii/${ana.id}/recapitulare?start=1`)).status, 429);
  } finally {
    delete process.env.LIMITA_ZILNICA;
    delete process.env.ZI_AZI;
    server.close();
  }
});
