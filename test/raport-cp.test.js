'use strict';
// Raportul anual de evaluare de la clasa pregătitoare (Anexa 1) și de la clasa I (Anexa 2): propunerile din răspunsuri,
// bifele, finalizarea, trimiterea către părinte, accesul.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all, run } = require('../server/db');
const CP = require('../server/raport-cp');

test('structura raportului: patru domenii, competențele cu coduri unice, legate de lecțiile din programă', () => {
  assert.equal(CP.DOMENII.length, 4);
  assert.equal(CP.COMPETENTE.length, 49);
  assert.equal(new Set(CP.COMPETENTE.map((c) => c.cheie)).size, 49);
  for (const d of ['limbaj', 'cognitiv', 'socio', 'fizic']) assert.ok(CP.COMPETENTE.some((c) => c.domeniu === d), d);
  // fiecare competență care nu e doar de observație are cel puțin o lecție în aplicație
  const cu = new Set([...CP.LECTIE_COMPETENTE.values()].flat());
  for (const c of CP.COMPETENTE.filter((x) => !x.obs)) assert.ok(cu.has(c.cheie), `${c.cheie} nu are lecții`);
  for (const k of cu) assert.equal(CP.COMPETENTE.find((c) => c.cheie === k).obs, false, `${k} e de observație, nu se propune`);
  assert.deepEqual([90, 75, 74, 50, 49, 0].map(CP.nivelDin), [2, 2, 1, 1, 0, 0]);
  // Anexa 2 (clasa I): aceleași domenii, 51 de competențe, legate de lecțiile de clasa I
  const a1 = CP.anexa(1);
  assert.equal(a1.nr, 2);
  assert.deepEqual(a1.domenii.map((d) => d.cheie), ['limbaj', 'cognitiv', 'socio', 'fizic']);
  assert.equal(a1.competente.length, 51);
  assert.equal(new Set(a1.competente.map((c) => c.cheie)).size, 51);
  const cu1 = new Set([...a1.lectii.values()].flat());
  for (const c of a1.competente.filter((x) => !x.obs)) assert.ok(cu1.has(c.cheie), `clasa I: ${c.cheie} nu are lecții`);
  for (const id of a1.lectii.keys()) assert.match(id, /^1-/);
  assert.throws(() => CP.anexa(2), /pregătitoare și la clasa I/);
});

test('raportul de la CP: propunerile, confirmarea, finalizarea, părinții și cine are acces', async () => {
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
  const login = async (email) => {
    const s = sesiune();
    assert.equal((await s('POST', '/auth/login', { email, password: 'demo1234' })).status, 200);
    return s;
  };
  try {
    const inv = await login('invatator0@scoala-demo.ro');
    const strain = await login('invatatoare@scoala-demo.ro');
    const director = await login('director@scoala-demo.ro');
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const c0 = one('SELECT id FROM classes WHERE org_id = ? AND grade = 0', org).id;
    const c2 = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;
    let elevi = all('SELECT id FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', c0);
    for (let i = elevi.length; i < 3; i++) run("INSERT INTO students (org_id, class_id, first_name, last_name) VALUES (?, ?, ?, 'Test')", org, c0, `Elev${i}`);
    elevi = all('SELECT id FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', c0);
    run('DELETE FROM answers WHERE class_id = ?', c0);
    const [bun, slab, putin] = elevi.map((e) => e.id);
    const raspunde = (sid, lectie, subiect, n, ok) => {
      for (let i = 0; i < n; i++) run("INSERT INTO answers (org_id, class_id, student_id, subject, lesson, cheie, prompt, correct) VALUES (?, ?, ?, ?, ?, 'k', 'p', ?)", org, c0, sid, subiect, lectie, i < ok ? 1 : 0);
    };
    // 0-romana-silabe exersează 1.3 la limbaj; 0-matematica-figuri-plane exersează 2.2 la cognitiv
    const lectie = (cheie) => [...CP.LECTIE_COMPETENTE].find(([, k]) => k.includes(cheie))[0];
    const L13 = lectie('limbaj.1.3');
    const G22 = lectie('cognitiv.2.2');
    raspunde(bun, L13, 'romana', 12, 11);
    raspunde(bun, G22, 'matematica', 10, 6);
    raspunde(slab, L13, 'romana', 12, 3);
    raspunde(putin, L13, 'romana', 4, 4);

    assert.equal((await strain('GET', `/classes/${c0}/raport-cp`)).status, 403, 'altă învățătoare nu vede clasa');
    assert.equal((await inv('GET', `/classes/${c2}/raport-cp`)).status, 403, 'nu are acces la clasa a II-a');
    assert.equal((await director('GET', `/classes/${c2}/raport-cp`)).status, 400, 'raportul e doar la clasa pregătitoare și la clasa I');
    let r = await inv('GET', `/classes/${c0}/raport-cp`);
    assert.equal(r.status, 200);
    assert.equal(r.body.poate, true);
    assert.equal(r.body.domenii.length, 4);
    const pe = (id) => r.body.elevi.find((e) => e.id === id);
    assert.equal(pe(bun).propuneri['limbaj.1.3'].nivel, 2, '11 din 12: independent');
    assert.equal(pe(bun).propuneri['cognitiv.2.2'].nivel, 1, '6 din 10: cu sprijin');
    assert.equal(pe(slab).propuneri['limbaj.1.3'].nivel, 0, '3 din 12: nerealizată');
    assert.equal(pe(putin).propuneri['limbaj.1.3'].nivel, null, 'sub 10 răspunsuri nu propunem nimic');
    assert.equal(pe(putin).propuneri['limbaj.1.3'].raspunsuri, 4);
    assert.equal(pe(bun).propuneri['fizic.2.1'], undefined, 'competențele de observație nu primesc propuneri');
    assert.deepEqual(pe(bun).niveluri, {}, 'nimic nu e bifat până nu confirmă învățătorul');

    // tipărirea, înainte de confirmare: fără bife
    r = await inv('GET', `/classes/${c0}/raport-cp/tipar?elev=${bun}`);
    assert.equal(r.body.rapoarte.length, 1);
    assert.deepEqual(r.body.rapoarte[0].niveluri, {});

    // confirmarea unei coloane și a unui domeniu; nu suprascrie ce e deja bifat
    assert.equal((await inv('PUT', `/classes/${c0}/raport-cp/elevi/${slab}/niveluri`, { niveluri: { 'limbaj.1.3': 1 } })).status, 200);
    r = await inv('POST', `/classes/${c0}/raport-cp/confirma`, { cheie: 'limbaj.1.3' });
    assert.equal(r.body.confirmate, 1, 'doar elevul bun avea propunere neconfirmată; cel cu 4 răspunsuri nu are');
    r = await inv('POST', `/classes/${c0}/raport-cp/confirma`, { domeniu: 'cognitiv' });
    assert.equal(r.body.confirmate, 1);
    r = await inv('GET', `/classes/${c0}/raport-cp`);
    assert.deepEqual(pe(bun).niveluri, { 'limbaj.1.3': 2, 'cognitiv.2.2': 1 });
    assert.deepEqual(pe(slab).niveluri, { 'limbaj.1.3': 1 }, 'bifa învățătorului rămâne');
    assert.equal(r.body.rezumat.find((x) => x.cheie === 'limbaj.1.3').pe.join(','), '0,1,1');

    // validări
    assert.equal((await inv('PUT', `/classes/${c0}/raport-cp/elevi/${bun}/niveluri`, { niveluri: { 'limbaj.9.9': 1 } })).status, 400);
    assert.equal((await inv('PUT', `/classes/${c0}/raport-cp/elevi/${bun}/niveluri`, { niveluri: { 'limbaj.1.1': 3 } })).status, 400);
    assert.equal((await inv('POST', `/classes/${c0}/raport-cp/confirma`, {})).status, 400);
    assert.equal((await inv('PUT', `/classes/${c0}/raport-cp/elevi/999999/niveluri`, { niveluri: { 'limbaj.1.1': 1 } })).status, 404);
    assert.equal((await strain('PUT', `/classes/${c0}/raport-cp/elevi/${bun}/niveluri`, { niveluri: { 'limbaj.1.1': 1 } })).status, 403);

    // ciorna punctelor tari vine din bife
    r = await inv('GET', `/classes/${c0}/raport-cp/elevi/${bun}`);
    assert.match(r.body.puncte_tari, /Dezvoltarea limbajului/);
    assert.match(r.body.de_lucrat, /Dezvoltarea cognitivă.*de consolidat/);
    assert.equal(r.body.texte_salvate, false);

    // final: doar cu toate competențele bifate și cu textele completate
    r = await inv('PUT', `/classes/${c0}/raport-cp/elevi/${bun}`, { puncte_tari: 'Citește etichete.', de_lucrat: 'Numărarea.', stare: 'final' });
    assert.equal(r.status, 400);
    assert.match(r.body.error, /47 de competențe/);
    assert.equal((await inv('PUT', `/classes/${c0}/raport-cp/elevi/${bun}/informat`, { zi: '2027-06-01' })).status, 400, 'se comunică doar raportul final');
    const toate = Object.fromEntries(CP.COMPETENTE.map((c) => [c.cheie, 2]));
    assert.equal((await inv('PUT', `/classes/${c0}/raport-cp/elevi/${bun}/niveluri`, { niveluri: toate })).status, 200);
    assert.equal((await inv('PUT', `/classes/${c0}/raport-cp/elevi/${bun}`, { puncte_tari: '', de_lucrat: '', stare: 'final' })).status, 400, 'fără texte nu e final');
    r = await inv('PUT', `/classes/${c0}/raport-cp/elevi/${bun}`, { puncte_tari: 'Citește etichete.', de_lucrat: 'Numărarea din 2 în 2.', stare: 'final' });
    assert.equal(r.status, 200);
    assert.equal(r.body.stare, 'final');
    assert.equal((await inv('PUT', `/classes/${c0}/raport-cp/elevi/${bun}/informat`, { zi: '2027-06-01' })).body.informat_la, '2027-06-01');
    r = await director('GET', `/classes/${c0}/raport-cp/tipar`);
    assert.equal(r.status, 200);
    const t = r.body.rapoarte.find((x) => x.id === bun);
    assert.equal(t.stare, 'final');
    assert.equal(t.puncte_tari, 'Citește etichete.');
    assert.equal(Object.keys(t.niveluri).length, 49);
    // trimis părintelui: îl vede în pagina părinților (linkul secret)
    const token = 'p'.repeat(24);
    run('UPDATE students SET parent_token = ? WHERE id = ?', token, bun);
    const anonim = sesiune();
    assert.equal((await anonim('GET', `/parinte/${token}/raport-anual`)).body.rapoarte.length, 0, 'netrimis: părintele nu-l vede');
    assert.equal((await inv('PUT', `/classes/${c0}/raport-cp/elevi/${slab}/trimis`, { trimis: true })).status, 400, 'ciorna nu se trimite');
    assert.equal((await strain('PUT', `/classes/${c0}/raport-cp/elevi/${bun}/trimis`, { trimis: true })).status, 403);
    r = await inv('PUT', `/classes/${c0}/raport-cp/elevi/${bun}/trimis`, { trimis: true });
    assert.equal(r.status, 200);
    assert.ok(r.body.trimis_la);
    r = await anonim('GET', `/parinte/${token}/raport-anual`);
    assert.equal(r.body.rapoarte.length, 1);
    assert.equal(r.body.rapoarte[0].anexa, 1);
    assert.equal(r.body.rapoarte[0].raport.puncte_tari, 'Citește etichete.');
    assert.equal(Object.keys(r.body.rapoarte[0].raport.niveluri).length, 49);
    assert.equal((await anonim('GET', `/parinte/${token}`)).body.rapoarte_anuale.length, 1);
    assert.equal(CP.trimiseParintelui(bun), 1);
    assert.equal((await anonim('GET', `/parinte/${'x'.repeat(24)}/raport-anual`)).status, 404);
    assert.ok(one("SELECT 1 FROM activity_log WHERE action = 'raport_anual_trimis'"));
    // o bifă schimbată readuce raportul la ciornă și părintele nu-l mai vede
    await inv('PUT', `/classes/${c0}/raport-cp/elevi/${bun}/niveluri`, { niveluri: { 'fizic.3.3': 1 } });
    r = await inv('GET', `/classes/${c0}/raport-cp/elevi/${bun}`);
    assert.equal(r.body.stare, 'ciorna');
    assert.equal(r.body.trimis_la, null);
    assert.equal((await anonim('GET', `/parinte/${token}/raport-anual`)).body.rapoarte.length, 0);
    assert.equal(r.body.puncte_tari, 'Citește etichete.', 'textele salvate rămân');
    assert.ok(one("SELECT 1 FROM activity_log WHERE action = 'raport_cp_final'"));

    // clasa I: Anexa 2, propunerile din lecțiile de clasa I
    const c1 = one('SELECT id FROM classes WHERE org_id = ? AND grade = 1', org).id;
    const e1 = one('SELECT id FROM students WHERE class_id = ? AND active = 1 ORDER BY id LIMIT 1', c1).id;
    run('DELETE FROM answers WHERE class_id = ?', c1);
    const L1 = [...CP.anexa(1).lectii].find(([, k]) => k.includes('cognitiv.1.4'))[0];
    for (let i = 0; i < 12; i++) run("INSERT INTO answers (org_id, class_id, student_id, subject, lesson, cheie, prompt, correct) VALUES (?, ?, ?, 'matematica', ?, 'k', 'p', ?)", org, c1, e1, L1, i < 7 ? 1 : 0);
    r = await director('GET', `/classes/${c1}/raport-cp`);
    assert.equal(r.status, 200);
    assert.equal(r.body.anexa, 2);
    assert.equal(r.body.nume_clasa, 'clasei întâi');
    assert.equal(r.body.domenii.reduce((a, d) => a + d.generale.reduce((b, g) => b + g.specifice.length, 0), 0), 51);
    assert.equal(r.body.elevi.find((e) => e.id === e1).propuneri['cognitiv.1.4'].nivel, 1, '7 din 12: cu sprijin');
    assert.equal((await director('PUT', `/classes/${c1}/raport-cp/elevi/${e1}/niveluri`, { niveluri: { 'limbaj.2.4': 2 } })).status, 200, 'competență care există doar la clasa I');
    assert.equal((await director('PUT', `/classes/${c1}/raport-cp/elevi/${e1}/niveluri`, { niveluri: { 'cognitiv.1.1': 2 } })).status, 200);
    r = await director('PUT', `/classes/${c1}/raport-cp/elevi/${e1}`, { puncte_tari: 'x', de_lucrat: 'y', stare: 'final' });
    assert.match(r.body.error, /49 de competențe/);
  } finally {
    server.close();
  }
});
