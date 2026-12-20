'use strict';
// 💡 „Știai că?”: materia curiozităților pe drum (și la pregătitoare), faptul zilei cu „Știam!” / „Nu știam!”,
// abțibildul sclipitor după 7 zile, lecția trecută intră în recapitulare și în duel.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run, one } = require('../server/db');
const { catalog } = require('../server/catalog');

test('catalogul: fiecare lecție „Știai că?” are 5 fapte și 10 întrebări', () => {
  const C = catalog();
  for (const g of [0, 1, 2, 3, 4]) {
    const ls = [...C.lectii.values()].filter((l) => l.subject === 'stiai' && l.grade === g);
    assert.equal(ls.length, 28, `clasa ${g}: 28 de lecții`);
    assert.equal(new Set(ls.map((l) => l.unitate)).size, 7, `clasa ${g}: 7 unități`);
    for (const l of ls) {
      assert.equal(C.stiai[l.id]?.fapte.length, 5, l.id);
      assert.equal(C.L.gaseste(l.id).items.length, 10, l.id);
    }
  }
});

test('Știai că?: drum, faptul zilei, abțibild, recapitulare, duel', async () => {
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
  try {
    await p('POST', '/inscriere', { email: 'tata@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 1, gender: 'F' })).body.copil;
    const mic = (await p('POST', '/copii', { first_name: 'Mihai', grade: 0, gender: 'M' })).body.copil;

    // pe drum, ultima materie; prima lecție deschisă, a doua blocată
    let d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    const st = d.materii.find((m) => m.subject === 'stiai');
    assert.ok(st, 'materia e pe drum la clasa I');
    assert.equal(st.nume, 'Știai că?');
    assert.equal(d.materii.at(-1).subject, 'stiai');
    const [l0, l1] = st.unitati[0].lectii;
    assert.equal(l0.blocata, false);
    assert.equal(l1.blocata, true);
    const dCP = (await p('GET', `/copii/${mic.id}/drum`)).body;
    const stCP = dCP.materii.find((m) => m.subject === 'stiai');
    assert.ok(stCP && stCP.unitati.length === 7, 'și la pregătitoare');
    assert.ok(!stCP.unitati[0].lectii[0].doarAnimata, 'lecție cu întrebări, nu animată');

    // faptul zilei: vine cu drumul, același toată ziua
    const f = d.stiai;
    assert.ok(f && f.text && f.emoji && f.lectie.id.startsWith('1-stiai-'));
    assert.equal(f.raspuns, null);
    assert.equal(f.pana_la_abtibild, 6);
    assert.equal((await p('GET', `/copii/${ana.id}/stiai-azi`)).body.fapt.text, f.text);
    assert.ok(dCP.stiai.lectie.id.startsWith('0-stiai-'), 'pregătitoarea primește fapte de vârsta ei');
    assert.equal((await p('POST', `/copii/${ana.id}/stiai-azi`, { raspuns: 'poate' })).status, 400);
    let r = (await p('POST', `/copii/${ana.id}/stiai-azi`, { raspuns: 'nou' })).body;
    assert.equal(r.fapt.raspuns, 'nou');
    assert.equal((await p('POST', `/copii/${ana.id}/stiai-azi`, { raspuns: 'stiam' })).body.fapt.raspuns, 'nou', 'o singură dată pe zi');

    // 6 zile în urmă cu alte fapte → a 7-a zi aduce abțibildul sclipitor
    const zi = one('SELECT zi FROM stiai_zi WHERE student_id = ?', ana.id).zi;
    const alte = require('../server/stiai').fapteClasa(1).filter((x) => x.lesson !== f.lectie.id).slice(0, 6);
    alte.forEach((x, i) => run("INSERT INTO stiai_zi (student_id, zi, lesson, idx, raspuns) VALUES (?, date(?, ?), ?, ?, 'nou')", ana.id, zi, `-${i + 1} days`, x.lesson, x.idx));
    run('DELETE FROM abtibilduri_joc WHERE student_id = ?', ana.id);
    run('UPDATE stiai_zi SET raspuns = NULL WHERE student_id = ? AND zi = ?', ana.id, zi);
    r = (await p('POST', `/copii/${ana.id}/stiai-azi`, { raspuns: 'stiam' })).body;
    assert.ok(r.abtibilduri_noi?.some((a) => a.cheie === 'stiai-7'), 'abțibildul „O săptămână de curiozități”');

    // lecția trecută: deschide următoarea, intră în album și în recapitulare
    const C = catalog();
    const answers = C.L.gaseste(l0.id).items.map((it) => ({ subject: 'stiai', lesson: l0.id, prompt: it[0], answer: it[1], correct: true }));
    r = (await p('POST', `/copii/${ana.id}/lectie/${l0.id}/gata`, { answers, sec: 60 })).body;
    assert.equal(r.reusita, true);
    assert.equal(r.urmatoarea.id, l1.id);
    assert.equal(r.urmatoarea.noua, true);
    assert.equal(one('SELECT COUNT(*) AS n FROM answers WHERE student_id = ? AND lesson = ?', ana.id, l0.id).n, 10, 'răspunsurile au lecția');
    const album = require('../server/album-copil').albumClasa(one('SELECT * FROM students WHERE id = ?', ana.id), 1);
    const pag = album.materii.find((m) => m.subject === 'stiai');
    assert.equal(pag.nume, '💡 Colecția curioșilor');
    assert.equal(pag.castigate, 1);
    require('../server/recap-familie').stare(one('SELECT * FROM students WHERE id = ?', ana.id));
    assert.ok(one('SELECT 1 AS da FROM recap_familie WHERE student_id = ? AND lesson = ?', ana.id, l0.id), 'intră în recapitulare');

    // lecția de pregătitoare se salvează cu lecția (id-ul începe cu 0-)
    const c0 = stCP.unitati[0].lectii[0];
    const a0 = C.L.gaseste(c0.id).items.map((it) => ({ subject: 'stiai', lesson: c0.id, prompt: it[0], answer: it[1], correct: true }));
    r = (await p('POST', `/copii/${mic.id}/lectie/${c0.id}/gata`, { answers: a0, sec: 60 })).body;
    assert.equal(r.reusita, true);
    assert.equal(one('SELECT COUNT(*) AS n FROM answers WHERE student_id = ? AND lesson = ?', mic.id, c0.id).n, 10);

    // duelul „cine știe mai multe?”: domeniul există și dă întrebări (și la pregătitoare)
    const Du = require('../server/duel');
    for (const g of [0, 1, 2, 3, 4]) {
      assert.ok(Du.domenii(g).some((x) => x.id === 'stiai'), `domeniu la clasa ${g}`);
      const q = Du.intrebari(g, 'stiai', 12345);
      assert.ok(q.length === Du.N && q.every((x) => x.materie === 'stiai'), `întrebări la clasa ${g}`);
    }
  } finally {
    server.close();
  }
});
