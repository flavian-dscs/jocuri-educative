'use strict';
// Provocarea zilnică: seria (luni–vineri), linkul comun / personal, recompensa, lecțiile alese, setarea școlii.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, run } = require('../server/db');
const Z = require('../server/routes/zi');

const L1 = '2-matematica-adunare-0-100-cu';
const raspuns = (k, ok) => ({ subject: 'matematica', topic: 'Adunare', lesson: L1, prompt: `${k} + 1 = ?`, answer: String(k + 1), correct: ok, ex: { subject: 'matematica', topic: 'Adunare', prompt: `${k} + 1 = ?`, choices: [String(k + 1), String(k + 2)], correctIndex: 0, lectie: L1 } });

test('seria: doar zilele de școală, weekendul nu o strică', () => {
  // 2026-12-07 e luni … 2026-12-11 vineri, 12–13 weekend, 14 luni
  const f = (...z) => new Set(z);
  assert.equal(Z.serie(f('2026-12-07', '2026-12-08', '2026-12-09'), '2026-12-09'), 3);
  assert.equal(Z.serie(f('2026-12-07', '2026-12-08'), '2026-12-09'), 2, 'azi încă nefăcută nu strică seria');
  assert.equal(Z.serie(f('2026-12-07'), '2026-12-09'), 0, 'o zi sărită o oprește');
  assert.equal(Z.serie(f('2026-12-10', '2026-12-11'), '2026-12-13'), 2, 'duminică: contează vineri');
  assert.equal(Z.serie(f('2026-12-10', '2026-12-11', '2026-12-14'), '2026-12-14'), 3, 'peste weekend');
  assert.equal(Z.luni('2026-12-13'), '2026-12-07');
  assert.equal(Z.luni('2026-12-07'), '2026-12-07');
  assert.equal(Z.deScoala('2026-12-12'), false);
});

test('provocarea zilei: link comun, link personal, recompensă o dată pe zi, zile pe săptămână și total', async () => {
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
  process.env.ZI_AZI = '2026-12-11'; // vineri
  const azi = Z.ziRo();
  const scoala = true;
  try {
    assert.equal((await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;

    let r = await inv('GET', `/classes/${cls}/zi`);
    assert.equal(r.status, 200);
    const code = r.body.code;
    assert.equal(code.length, 7);
    assert.equal(r.body.mod, 'comun');
    assert.equal(r.body.zile.length, 5);
    assert.equal(r.body.clasament, true, 'implicit obiectivul comun se vede');
    assert.equal(r.body.obiectiv.facute, 0);

    // lecțiile săptămânii alese de învățător
    assert.equal((await inv('PUT', `/classes/${cls}/zi`, { lessons: ['gresit'] })).status, 400);
    await inv('PUT', `/classes/${cls}/zi`, { lessons: [L1] });
    r = await inv('GET', `/classes/${cls}/zi`);
    assert.deepEqual([r.body.lessons, r.body.alese], [[L1], true]);

    // linkul comun
    r = await anonim('GET', `/zi/${code}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.homework.kind, 'zi');
    assert.equal(r.body.homework.count, 5);
    assert.deepEqual(r.body.homework.lessons, [L1]);
    const elevi = r.body.students;
    assert.ok(elevi.length > 3);
    assert.equal(elevi[0].serie, undefined, 'colegii nu își văd seriile');
    assert.equal(elevi[0].sapt, undefined, 'nici zilele');
    assert.equal(r.body.zi.obiectiv.tinta, 3 * elevi.length, 'ținta clasei: 3 × numărul elevilor');

    // o greșeală veche a elevului revine
    run("INSERT INTO answers (org_id, class_id, student_id, subject, lesson, cheie, prompt, answer, correct, exercise) VALUES (?, ?, ?, 'matematica', ?, 'g', '7 + 7 = ?', '15', 0, ?)", org, cls, elevi[0].id, L1, JSON.stringify({ subject: 'matematica', prompt: '7 + 7 = ?', choices: ['14', '15'], correctIndex: 0 }));
    r = await anonim('GET', `/zi/${code}/elev/${elevi[0].id}`);
    assert.equal(r.body.greseli[0].prompt, '7 + 7 = ?');
    assert.deepEqual([r.body.sapt, r.body.total], [{ facute: 0, din: 5 }, 0]);

    const lista = [raspuns(1, true), raspuns(2, true), raspuns(3, true), raspuns(4, false), raspuns(5, true)];
    process.env.ZI_AZI = '2026-12-12'; // sâmbătă
    assert.equal((await anonim('POST', `/zi/${code}/trimite`, { student_id: elevi[0].id, answers: lista })).status, 400, 'în weekend nu se trimite');
    process.env.ZI_AZI = azi;
    r = await anonim('POST', `/zi/${code}/trimite`, { student_id: elevi[0].id, answers: lista });
    {
      assert.equal(r.status, 201, JSON.stringify(r.body));
      assert.deepEqual([r.body.correct, r.body.xp, r.body.coins, r.body.zile, r.body.first], [4, 18, 2, 1, true]);
      assert.deepEqual(r.body.sapt, { facute: 1, din: 5 });
      assert.equal(r.body.serie, undefined);
      assert.equal(r.body.clasament, undefined, 'fără clasamentul seriilor');
      assert.deepEqual([r.body.obiectiv.facute, r.body.obiectiv.tinta], [1, 3 * elevi.length]);
      r = await anonim('POST', `/zi/${code}/trimite`, { student_id: elevi[0].id, answers: lista });
      assert.deepEqual([r.body.first, r.body.xp], [false, 0], 'o singură recompensă pe zi');
      // 5 zile făcute în total (nu la rând: cu goluri între ele) aduc un plic
      const zileCuGoluri = (n) => {
        const l = [];
        for (let z = Z.plus(azi, -2); l.length < n; z = Z.plus(z, -2)) if (Z.deScoala(z)) l.push(z);
        return l;
      };
      for (const z of zileCuGoluri(4)) run('INSERT INTO daily (student_id, day) VALUES (?, ?)', elevi[1].id, z);
      assert.equal(Z.serie(Z.zileFacute([elevi[1].id], azi).get(elevi[1].id), azi), 0, 'nu are zile la rând');
      r = await anonim('POST', `/zi/${code}/trimite`, { student_id: elevi[1].id, answers: lista });
      assert.equal(r.body.zile, 5);
      assert.equal(r.body.plic.prag, 5);
      assert.equal(r.body.plic.stickers.length, 4);
      // cine a primit deja plicul pentru 5 (pe vremea seriei) nu-l primește a doua oară
      for (const z of zileCuGoluri(4)) run('INSERT INTO daily (student_id, day) VALUES (?, ?)', elevi[3].id, z);
      run("INSERT INTO sticker_events (student_id, kind, detail) VALUES (?, 'plic', 'serie-5')", elevi[3].id);
      r = await anonim('POST', `/zi/${code}/trimite`, { student_id: elevi[3].id, answers: lista });
      assert.equal(r.body.zile, 5);
      assert.equal(r.body.plic, null, 'același prag nu se dă de două ori');
      // săptămâna nu se „pierde”: elevul vede câte zile a făcut în săptămâna asta (luni, miercuri și azi, vineri)
      assert.deepEqual(r.body.sapt, { facute: 3, din: 5 });
    }

    // link personal; în modul „personal” linkul comun nu mai merge
    r = await inv('GET', `/classes/${cls}/zi/linkuri`);
    const tok = r.body.elevi.find((x) => x.id === elevi[2].id).token;
    assert.ok(tok.length >= 12);
    await inv('PUT', `/classes/${cls}/zi`, { mod: 'personal' });
    assert.equal((await anonim('GET', `/zi/${code}`)).status, 403);
    r = await anonim('GET', `/zi/p/${tok}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.students.length, 1);
    assert.equal(r.body.zi.personal, true);
    if (scoala) assert.equal((await anonim('POST', `/zi/p/${tok}/trimite`, { answers: lista })).status, 201);
    const nou = (await inv('POST', `/classes/${cls}/zi/linkuri/${elevi[2].id}/nou`)).body.token;
    assert.notEqual(nou, tok);
    assert.equal((await anonim('GET', `/zi/p/${tok}`)).status, 404, 'linkul vechi nu mai merge');

    // directorul ascunde obiectivul comun
    assert.equal((await inv('PUT', `/orgs/${org}/setari`, { zi_clasament: false })).status, 403, 'doar directorul');
    const dir = sesiune();
    assert.equal((await dir('POST', '/auth/login', { email: 'director@scoala-demo.ro', password: 'demo1234' })).status, 200);
    assert.equal((await dir('PUT', `/orgs/${org}/setari`, { zi_clasament: false })).status, 200);
    assert.equal((await inv('GET', `/classes/${cls}/zi`)).body.clasament, false);
    await inv('PUT', `/classes/${cls}/zi`, { mod: 'comun' });
    r = await anonim('GET', `/zi/${code}`);
    assert.equal(r.body.students[0].serie, undefined, 'fără serii ale colegilor');
    assert.equal(r.body.zi.obiectiv, null, 'fără obiectivul comun');
    r = await anonim('GET', `/zi/p/${nou}`);
    assert.deepEqual(r.body.students[0].sapt, { facute: 1, din: 5 }, 'zilele lui le vede mereu');
    assert.equal(r.body.students[0].total, 1);

    // pagina părinților are linkul personal și seria
    const pt = 'p'.repeat(24);
    run('UPDATE students SET parent_token = ? WHERE id = ?', pt, elevi[2].id);
    r = await anonim('GET', `/parinte/${pt}`);
    assert.equal(r.body.zi.link, `/zi/p/${nou}`);
    assert.deepEqual([r.body.zi.sapt, r.body.zi.total, r.body.zi.serie], [{ facute: 1, din: 5 }, 1, undefined]);

    // învățătorul vede zilele fiecărui elev (săptămâna și totalul)
    r = await inv('GET', `/classes/${cls}/zi`);
    const e1 = r.body.elevi.find((x) => x.id === elevi[1].id);
    assert.deepEqual([e1.sapt, e1.total], [{ facute: 3, din: 5 }, 5]);
    assert.equal(r.body.obiectiv.facute, 8, 'clasa: 8 provocări săptămâna asta');
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});
