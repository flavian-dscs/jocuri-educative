'use strict';
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
process.env.ZI_AZI = '2026-11-10';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, run } = require('../server/db');
const P = require('../server/routes/planificare');
const C = require('../server/calendar');

test('săptămânile anului 2026–2027: 36, pe cele 5 module, cu vacanța intersemestrială a școlii', () => {
  const an = C.ANI.find((a) => a.nume === '2026–2027');
  for (const lunea of an.mobila) {
    const s = P.saptamani(an, lunea);
    assert.equal(s.length, 36, `cu vacanța din ${lunea}`);
    assert.equal(s[0].luni, '2026-09-07');
    assert.equal(s.at(-1).vineri, '2027-06-18');
    assert.deepEqual([...new Set(s.map((x) => x.modul))], [1, 2, 3, 4, 5]);
    assert.ok(!s.some((x) => x.luni === lunea), 'săptămâna vacanței nu e de cursuri');
  }
  const s = P.saptamani(an, an.mobila[0]);
  assert.ok(s.find((x) => x.luni === '2026-11-30').libere.some((l) => l.includes('Sfântul Andrei')));
  assert.ok(!s.some((x) => x.luni === '2026-12-28'), 'vacanța de iarnă');
});

test('propunerea: orele programei repartizate pe unități, cu recapitularea; săptămânile la rând', () => {
  assert.deepEqual(P.repartizeaza(10, [1, 1, 3]), [3, 2, 5]);
  assert.deepEqual(P.repartizeaza(2, [5, 5, 5]), [1, 1, 0]);
  const an = C.ANI[0];
  const sapt = P.saptamani(an, an.mobila[0]);
  for (const grade of [0, 1, 2, 3, 4])
    for (const p of P.materiiClasa(grade).filter((x) => x.ore_pe_saptamana > 0)) {
      const r = P.propune(grade, p.materie, p.ore_pe_saptamana, sapt.length);
      const total = r.reduce((a, x) => a + x.ore, 0);
      assert.equal(total, p.ore_pe_saptamana * 36, `${grade}-${p.materie}: ${total} ore`);
      assert.equal(r.filter((x) => x.tip === 'unitate').length, p.unitati.length);
      assert.ok(r.every((x) => x.ore >= 1), `${grade}-${p.materie}: fiecare rând are ore`);
      assert.equal(r[0].tip === 'recap', grade >= 1, 'recapitularea inițială de la clasa I');
      const a = P.aseaza(r, p.ore_pe_saptamana, sapt);
      assert.equal(a[0].sapt.de, 1);
      assert.equal(a.at(-1).sapt.pana, 36);
      assert.ok(a.every((x) => !x.sapt.peste));
    }
  // matematica a II-a: competențele vin din lecții
  const m2 = P.propune(2, 'matematica', 4, 36).find((x) => x.tip === 'unitate');
  assert.match(m2.competente, /^1\.1, 1\.2/);
  assert.ok(m2.continuturi.length > 20);
});

test('planificarea în aplicație: cine o vede, salvarea, săptămânile speciale, exportul', async () => {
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
      const tip = res.headers.get('content-type') || '';
      return { status: res.status, tip, antet: res.headers.get('content-disposition'), body: tip.includes('json') ? await res.json() : await res.text() };
    };
  };
  const login = async (email) => {
    const s = sesiune();
    assert.equal((await s('POST', '/auth/login', { email, password: 'demo1234' })).status, 200);
    return s;
  };
  try {
    const inv = await login('invatatoare@scoala-demo.ro');
    const strain = await login('diriginte@scoala-demo.ro');
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const c2 = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;

    assert.equal((await sesiune()('GET', `/classes/${c2}/planificare`)).status, 401);
    assert.equal((await strain('GET', `/classes/${c2}/planificare`)).status, 403);
    let r = await inv('GET', `/classes/${c2}/planificare`);
    assert.equal(r.status, 200);
    assert.equal(r.body.an, '2026–2027');
    assert.equal(r.body.saptamani.length, 36);
    assert.ok(r.body.materii.some((m) => m.materie === 'matematica' && m.stare === null));
    assert.equal(r.body.mobila_aleasa, false);

    r = await inv('GET', `/classes/${c2}/planificare/matematica`);
    assert.equal(r.status, 200);
    assert.equal(r.body.stare, 'propunere');
    assert.equal(r.body.ore_planificate, r.body.ore_disponibile);
    assert.equal(r.body.saptamana_acum, 9, '10 noiembrie 2026 e în săptămâna a 9-a (după vacanța de toamnă)');
    assert.ok(r.body.competente['1.1']);
    assert.equal((await inv('GET', `/classes/${c2}/planificare/necunoscuta`)).status, 404);

    // săptămânile speciale scot 2 săptămâni: orele propuse scad
    const sapt = r.body.saptamani;
    assert.equal((await inv('PUT', `/classes/${c2}/planificare-setari`, { scoala_altfel: '2027-08-02' })).status, 400);
    assert.equal((await inv('PUT', `/classes/${c2}/planificare-setari`, { scoala_altfel: sapt[12].luni, saptamana_verde: sapt[12].luni })).status, 400);
    assert.equal((await inv('PUT', `/classes/${c2}/planificare-setari`, { scoala_altfel: sapt[12].luni, saptamana_verde: sapt[30].luni })).status, 200);
    r = await inv('GET', `/classes/${c2}/planificare/matematica`);
    assert.equal(r.body.disponibile, 34);
    assert.equal(r.body.ore_disponibile, 4 * 34);
    assert.equal(r.body.saptamani[12].speciala, 'Școala altfel');
    assert.ok(!r.body.randuri.some((x) => x.sapt.de === 13 && x.sapt.pana === 13), 'săptămâna 13 (Școala altfel) nu primește ore singură');

    // salvarea: o schimbare a învățătoarei rămâne
    const randuri = r.body.randuri.map(({ sapt: _s, ...x }) => x);
    randuri[1].titlu = 'Numerele până la 1000 (cu jocuri)';
    randuri[1].observatii = 'Proiect: „Magazinul clasei”';
    assert.equal((await inv('PUT', `/classes/${c2}/planificare/matematica`, { ore_sapt: 4, randuri: [{ titlu: '', ore: 1 }] })).status, 400);
    assert.equal((await inv('PUT', `/classes/${c2}/planificare/matematica`, { ore_sapt: 0, randuri })).status, 400);
    assert.equal((await strain('PUT', `/classes/${c2}/planificare/matematica`, { ore_sapt: 4, randuri })).status, 403);
    r = await inv('PUT', `/classes/${c2}/planificare/matematica`, { ore_sapt: 4, randuri, stare: 'finala' });
    assert.equal(r.status, 200);
    assert.equal(r.body.stare, 'finala');
    assert.equal(r.body.randuri[1].titlu, 'Numerele până la 1000 (cu jocuri)');
    assert.ok(r.body.randuri[1].sapt.de >= 2);
    r = await inv('GET', `/classes/${c2}/planificare`);
    assert.equal(r.body.materii.find((m) => m.materie === 'matematica').stare, 'finala');

    // exportul pentru Excel
    r = await inv('GET', `/classes/${c2}/planificare/matematica/csv`);
    assert.equal(r.status, 200);
    assert.match(r.tip, /text\/csv/);
    assert.match(r.antet, /planificare-matematica/);
    assert.match(r.body, /Numerele până la 1000 \(cu jocuri\)/);
    assert.match(r.body, /Școala altfel/);

    // vacanța intersemestrială aleasă de școală mută săptămânile
    run("UPDATE organizations SET vacanta_mobila = '2027-03-01' WHERE id = ?", org);
    r = await inv('GET', `/classes/${c2}/planificare/matematica`);
    assert.equal(r.body.mobila_aleasa, true);
    assert.ok(r.body.saptamani.some((s) => s.luni === '2027-02-15'));
    assert.ok(!r.body.saptamani.some((s) => s.luni === '2027-03-01'));

    // „Propune din nou”
    r = await inv('DELETE', `/classes/${c2}/planificare/matematica`);
    assert.equal(r.body.stare, 'propunere');
    assert.notEqual(r.body.randuri[1].titlu, 'Numerele până la 1000 (cu jocuri)');

    // profesorul de engleză al clasei nu schimbă și nu șterge planificarea de matematică a învățătoarei
    const { hashPassword } = require('../server/auth');
    const eng = Number(run("INSERT INTO users (email, name, password_hash, must_change_password) VALUES ('engleza@scoala-demo.ro', 'Prof. Engleză', ?, 0)", hashPassword('demo1234')).lastInsertRowid);
    run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'profesor')", org, eng);
    run("INSERT INTO class_teachers (class_id, user_id, subject) VALUES (?, ?, 'Limba engleză')", c2, eng);
    const profEng = await login('engleza@scoala-demo.ro');
    const gata = (await inv('GET', `/classes/${c2}/planificare/matematica`)).body;
    assert.equal((await inv('PUT', `/classes/${c2}/planificare/matematica`, { ore_sapt: gata.ore_sapt || 4, randuri: gata.randuri, stare: 'finala' })).status, 200);
    assert.equal((await profEng('GET', `/classes/${c2}/planificare/matematica`)).status, 200, 'o vede');
    assert.equal((await profEng('DELETE', `/classes/${c2}/planificare/matematica`)).status, 403, 'nu o șterge');
    assert.equal((await profEng('PUT', `/classes/${c2}/planificare/matematica`, { ore_sapt: 4, randuri: [], stare: 'ciorna' })).status, 403, 'nu o schimbă');
    assert.equal((await inv('GET', `/classes/${c2}/planificare/matematica`)).body.stare, 'finala');
  } finally {
    server.close();
  }
});
