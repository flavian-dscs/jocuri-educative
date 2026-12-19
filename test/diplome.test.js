'use strict';
// Diplomele: automate (unitate, serie, album), date de învățător, tipărire, pagina părinților.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all, run } = require('../server/db');
const answers = require('../server/answers');
const D = require('../server/diplome');
const { catalog } = require('../server/catalog');

test('diplome: automate, date de învățător, tipărire', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: res.headers.get('content-type')?.includes('json') ? await res.json() : await res.text() };
    };
  };
  const inv = sesiune();
  const anonim = sesiune();
  try {
    assert.equal((await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT * FROM classes WHERE org_id = ? AND grade = 2', org);
    const [a, b] = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY id LIMIT 2', cls.id);
    run('DELETE FROM diplomas');

    // unitatea: toate lecțiile cu cel puțin 3 răspunsuri și 80% corecte
    const C = catalog();
    const [cheie, ids] = [...C.unitati].filter(([k, v]) => k.startsWith('2|matematica|') && v.length >= 2).sort((x, y) => x[1].length - y[1].length)[0];
    const rand = (lesson, k, ok) => ({ subject: 'matematica', topic: 't', lesson, prompt: `${lesson} ${k}`, answer: 'x', correct: ok });
    const ctx = { orgId: org, classId: cls.id, studentId: a.id };
    answers.salveaza(ctx, ids.slice(0, -1).flatMap((l) => [1, 2, 3].map((k) => rand(l, k, true))));
    assert.equal(one('SELECT COUNT(*) AS n FROM diplomas WHERE student_id = ?', a.id).n, 0, 'nu încă: o lecție lipsește');
    answers.salveaza(ctx, [rand(ids.at(-1), 1, true), rand(ids.at(-1), 2, false), rand(ids.at(-1), 3, true)]);
    assert.equal(one('SELECT COUNT(*) AS n FROM diplomas WHERE student_id = ?', a.id).n, 0, '2 din 3 = sub 80%');
    answers.salveaza(ctx, [4, 5, 6, 7].map((k) => rand(ids.at(-1), k, true)));
    let dip = all('SELECT * FROM diplomas WHERE student_id = ?', a.id);
    assert.equal(dip.length, 1);
    assert.equal(dip[0].kind, 'unitate');
    assert.equal(dip[0].key, `unitate:${cheie}`);
    assert.match(dip[0].text, /unitatea „/);
    answers.salveaza(ctx, [8, 9].map((k) => rand(ids[0], k, true)));
    assert.equal(one('SELECT COUNT(*) AS n FROM diplomas WHERE student_id = ?', a.id).n, 1, 'o singură dată');

    // provocarea zilei: 10 zile făcute în total (nu la rând: o zi de școală da, una nu)
    process.env.ZI_AZI = '2026-12-11';
    const zile = [];
    for (let z = new Date('2026-12-09T12:00:00Z'); zile.length < 9; z.setUTCDate(z.getUTCDate() - 2)) if (require('../server/calendar').deScoala(z.toISOString().slice(0, 10))) zile.push(z.toISOString().slice(0, 10));
    zile.forEach((z) => run('INSERT INTO daily (student_id, day) VALUES (?, ?)', b.id, z));
    const code = (await inv('GET', `/classes/${cls.id}/zi`)).body.code;
    const r = await anonim('POST', `/zi/${code}/trimite`, { student_id: b.id, answers: [1, 2, 3, 4, 5].map((k) => rand('2-matematica-adunare-0-100-cu', k, true)) });
    assert.equal(r.body.zile, 10);
    assert.ok(r.body.diplome.some((x) => x.title === '10 zile de provocare!' && x.key === undefined), JSON.stringify(r.body.diplome));
    assert.equal(one("SELECT COUNT(*) AS n FROM diplomas WHERE student_id = ? AND key = 'serie:10'", b.id).n, 1);
    assert.equal(D.verificaSerie(b.id, 10).length, 0, 'aceeași diplomă nu se dă de două ori (cheia rămâne serie:10)');
    delete process.env.ZI_AZI;

    // album
    assert.equal(D.verificaAlbum(b.id, { id: 'istorie', title: 'Eroi și domnitori', icon: '🏰' }).length, 1);
    assert.equal(D.verificaAlbum(b.id, { id: 'istorie', title: 'Eroi și domnitori', icon: '🏰' }).length, 0);

    // diplomă dată de învățător
    assert.equal((await inv('POST', `/classes/${cls.id}/diplome`, { student_ids: [a.id], title: '' })).status, 400);
    assert.equal((await inv('POST', `/classes/${cls.id}/diplome`, { student_ids: [], title: 'X' })).status, 400);
    assert.equal((await inv('POST', `/classes/${cls.id}/diplome`, { student_ids: [999999], title: 'X' })).status, 400);
    let p = await inv('POST', `/classes/${cls.id}/diplome`, { student_ids: [a.id], title: 'Cel mai bun cititor', text: 'pentru cititul frumos', emoji: '📚', model: 7 });
    assert.equal(p.status, 201);
    const manuala = p.body.ids[0];
    p = await inv('POST', `/classes/${cls.id}/diplome`, { student_ids: 'toti', title: 'Sfârșit de semestru' });
    const elevi = one('SELECT COUNT(*) AS n FROM students WHERE class_id = ? AND active = 1', cls.id).n;
    assert.equal(p.body.ids.length, elevi, 'pentru toată clasa');

    let l = await inv('GET', `/classes/${cls.id}/diplome`);
    assert.equal(l.body.model, 1);
    assert.equal(l.body.diplome.length, 4 + elevi, "2 automate pentru b, unitatea și cea manuală pentru a, plus semestrul");
    assert.equal(l.body.diplome.find((x) => x.id === manuala).auto, false);

    // tipărirea: numele, cine semnează, modelul
    const unit = dip[0].id;
    let t = await inv('GET', `/diplome/tipar?ids=${unit},${manuala}`);
    assert.equal(t.body.diplome.length, 2);
    assert.equal(t.body.diplome[0].elev, `${a.first_name} ${a.last_name}`);
    assert.equal(t.body.diplome[0].semneaza, 'Carmen Dobre', 'semnează învățătorul clasei');
    assert.equal(t.body.diplome[0].model, 1, 'modelul clasei');
    assert.equal(t.body.diplome[1].model, 7, 'modelul ales la diplomă');
    await inv('PUT', `/classes/${cls.id}/diplome/model`, { model: 5 });
    assert.equal((await inv('PUT', `/classes/${cls.id}/diplome/model`, { model: 11 })).status, 400);
    t = await inv('GET', `/diplome/tipar?ids=${unit}`);
    assert.equal(t.body.diplome[0].model, 5);
    t = await inv('GET', `/diplome/tipar?ids=${unit}&model=9`);
    assert.equal(t.body.diplome[0].model, 9);
    assert.equal((await anonim('GET', `/diplome/tipar?ids=${unit}`)).status, 401);

    // părinții: doar diplomele copilului lor
    const tok = 'd'.repeat(24);
    run('UPDATE students SET parent_token = ? WHERE id = ?', tok, a.id);
    const par = await anonim('GET', `/parinte/${tok}`);
    assert.equal(par.body.diplome.length, 3);
    t = await anonim('GET', `/parinte/${tok}/diplome/tipar?ids=${unit},${l.body.diplome.find((x) => x.student_id === b.id).id}`);
    assert.equal(t.body.diplome.length, 1, 'diploma altui copil nu apare');
    t = await anonim('GET', `/parinte/${tok}/diplome/tipar`);
    assert.equal(t.body.diplome.length, 3, 'toate ale lui');

    // ștergere
    assert.equal((await inv('DELETE', `/diplome/${manuala}`)).status, 200);
    assert.ok(!one('SELECT 1 AS x FROM diplomas WHERE id = ?', manuala));
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});

test('calendarul școlar 2026–2027: vacanțe, zile libere, module și serii', () => {
  const C = require('../server/calendar');
  const Z = require('../server/routes/zi');
  assert.equal(C.zi('2026-12-15').tip, 'curs');
  assert.equal(C.zi('2026-12-01').tip, 'libera');
  assert.equal(C.zi('2026-12-28').nume, 'vacanța de iarnă');
  assert.equal(C.zi('2027-02-17').tip, 'curs', 'fără vacanța mobilă aleasă');
  assert.equal(C.zi('2027-02-17', '2027-02-15').nume, 'vacanța intersemestrială');
  for (const m of C.ANI[0].mobila) assert.equal(C.pozitie('2027-06-18', m).saptamana, 36, 'anul are 36 de săptămâni');
  assert.equal(C.pozitie('2027-06-18').saptamana, 36);
  assert.deepEqual(C.pozitie('2026-09-07'), { modul: 1, saptamana: 1, din: 36 });
  assert.equal(C.pozitie('2026-11-03').modul, 2);
  assert.equal(C.pozitie('2027-05-05').modul, 5);
  // seria nu se rupe în vacanța de iarnă
  const facute = new Set(['2026-12-21', '2026-12-22', '2027-01-11']);
  assert.equal(Z.serie(facute, '2027-01-11'), 3);
  assert.equal(Z.serie(facute, '2027-01-05'), 2, 'în vacanță seria rămâne');
  assert.match(Z.motivPauza('2026-12-28'), /vacanța de iarnă/);
});
