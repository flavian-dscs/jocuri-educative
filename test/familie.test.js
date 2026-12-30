'use strict';
// Aplicația pentru familii: cont, PIN, copii, drumul cu lecții deblocate pe rând, limita zilnică,
// Premium (deblocare), „Sari aici” și legătura cu clasa de la școală.
process.env.DB_FILE = ':memory:';
process.env.LIMITA_ZILNICA = 'da'; // testele verifică și limita de timp (oprită în perioada de test)
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all, run } = require('../server/db');
const F = require('../server/familie');

test('familie: cont, drum, limită, premium, școală', async () => {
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
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body), redirect: 'manual' });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: res.headers.get('content-type')?.includes('json') ? await res.json() : await res.text() };
    };
  };
  const p = sesiune();
  const alt = sesiune();
  try {
    assert.equal((await p('GET', '/eu')).body.parinte, null);
    assert.equal((await p('GET', '/google')).status, 404, 'Google neconfigurat');
    assert.equal((await p('POST', '/inscriere', { email: 'x', password: '12345678', acord: true })).status, 400);
    assert.equal((await p('POST', '/inscriere', { email: 'mama@ex.ro', password: '123', acord: true })).status, 400);
    assert.equal((await p('POST', '/inscriere', { name: 'Maria', email: 'Mama@ex.ro', password: 'parola123' })).status, 400, 'fără acord');
    assert.equal((await p('POST', '/inscriere', { name: 'Maria', email: 'Mama@ex.ro', password: 'parola123', acord: true })).status, 201);
    assert.equal((await alt('POST', '/inscriere', { email: 'mama@ex.ro', password: 'parola123', acord: true })).status, 409);
    let eu = (await p('GET', '/eu')).body;
    assert.equal(eu.parinte.email, 'mama@ex.ro');
    assert.equal(eu.zona, true, 'fără PIN, zona e deschisă');
    assert.equal(eu.parinte.premium, false);

    // PIN și copil
    assert.equal((await p('PUT', '/pin', { pin: '12a4' })).status, 400);
    assert.equal((await p('PUT', '/pin', { pin: '1234' })).status, 200);
    let r = await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' });
    assert.equal(r.status, 201);
    const ana = r.body.copil;
    assert.equal(ana.grade, 2);
    assert.equal(ana.ramas, F.LIMITA_SEC);
    assert.equal(one('SELECT o.type FROM students s JOIN organizations o ON o.id = s.org_id WHERE s.id = ?', ana.id).type, 'familie');
    assert.equal((await p('POST', '/pin/inchide', {})).status, 200);
    assert.equal((await p('POST', '/copii', { first_name: 'Ion', grade: 1, gender: 'M' })).status, 403, 'zona închisă');
    assert.equal((await p('POST', '/pin/verifica', { pin: '0000' })).status, 401);
    assert.equal((await p('POST', '/pin/verifica', { pin: '1234' })).status, 200);
    assert.equal((await p('GET', '/eu')).body.zona, true);

    // alt părinte nu vede copilul
    await alt('POST', '/inscriere', { email: 'tata@ex.ro', password: 'parola123', acord: true });
    assert.equal((await alt('GET', `/copii/${ana.id}/drum`)).status, 404);

    // drumul după programa clasei a II-a: română, matematică, celelalte materii (fără educație fizică) și „Știai că?”
    let d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    assert.deepEqual(d.materii.map((m) => m.subject), ['romana', 'matematica', 'engleza', 'dezvoltare', 'arte', 'muzica', 'stiai']);
    assert.ok(d.materii.find((m) => m.subject === 'matematica').unitati.flatMap((u) => u.lectii).every((l) => l.programa && l.animata), 'fiecare lecție: din programă, cu lecția ei animată');
    // fără internet, telefonul păstrează limita: după Premium, contul gratuit are 15 minute pe zi
    assert.equal(d.limite.fara_premium, 900);
    assert.ok(d.limite.zi && 'premium_pana' in d.limite);
    const mate = d.materii.find((m) => m.subject === 'matematica').unitati.flatMap((u) => u.lectii);
    assert.equal(mate[0].blocata, false);
    assert.equal(mate[1].blocata, true);
    assert.equal(d.materii.find((m) => m.subject === 'matematica').aici, mate[0].id);
    assert.equal((await p('POST', `/copii/${ana.id}/lectie/${mate[1].id}/start`, {})).status, 403);
    assert.equal((await p('POST', `/copii/${ana.id}/lectie/${mate[0].id}/start`, {})).status, 200);

    const rasp = (lesson, ok) => Array.from({ length: 10 }, (_, k) => ({ subject: 'matematica', topic: 't', lesson, prompt: `${lesson} întrebarea ${k}`, answer: 'a', correct: k < ok }));
    r = await p('POST', `/copii/${ana.id}/lectie/${mate[0].id}/gata`, { answers: rasp(mate[0].id, 5), sec: 120 });
    assert.equal(r.body.reusita, false, '5 din 10 nu ajunge');
    assert.equal(r.body.prima, false);
    assert.equal(r.body.coins, 0);
    // pragul: 8 din 10 (7 nu ajung)
    assert.equal(F.PRAG_LECTIE, 8);
    assert.equal((await p('GET', `/copii/${ana.id}/drum`)).body.prag, 8);
    r = await p('POST', `/copii/${ana.id}/lectie/${mate[0].id}/gata`, { answers: rasp(mate[0].id, 7), sec: 0 });
    assert.equal(r.body.reusita, false, '7 din 10 nu ajung');
    // răspunsul scris la tastatură: serverul îl verifică singur, fără să conteze spațiile, punctele sau zerourile din față
    const scrise = rasp(mate[0].id, 0).map((x, k) => ({ ...x, answer: k < 3 ? '1 000' : '25', scris: ['1000', '1.000', '01 000', '25', ' 25 ', '025', '26', 'abc', '', '250'][k], correct: k === 6 }));
    r = await p('POST', `/copii/${ana.id}/lectie/${mate[0].id}/gata`, { answers: scrise, sec: 0 });
    assert.equal(r.body.correct, 6, '1000 = 1 000 = 1.000 = 01 000, 25 = 025; 26, abc, gol și 250 nu (chiar dacă clientul zice „corect”)');
    assert.equal(r.body.reusita, false);
    assert.equal(one("SELECT COUNT(*) AS n FROM answers WHERE student_id = ? AND answer IN ('1 000', '25') AND correct = 1", ana.id).n, 6);
    r = await p('POST', `/copii/${ana.id}/lectie/${mate[0].id}/start`, {});
    assert.ok(r.body.greseli.includes(`${mate[0].id} întrebarea 9`), 'întrebările greșite recent vin la start');
    r = await p('POST', `/copii/${ana.id}/lectie/${mate[0].id}/gata`, { answers: rasp(mate[0].id, 8), sec: 120 });
    assert.equal(r.body.reusita, true);
    assert.equal(r.body.prima, true);
    assert.equal(r.body.xp, 10 + 2 * 8);
    assert.equal(r.body.coins, 5);
    assert.equal(r.body.urmatoarea.id, mate[1].id);
    assert.equal(r.body.urmatoarea.noua, true);
    // 120 + 120 de secunde trimise, plus câte 30 (cel puțin) pentru cele două încercări trimise cu „sec: 0”
    assert.equal(r.body.ramas, F.LIMITA_SEC - 300);
    r = await p('POST', `/copii/${ana.id}/lectie/${mate[0].id}/gata`, { answers: rasp(mate[0].id, 10), sec: 60 });
    assert.equal(r.body.prima, false, 'bănuții doar prima dată');
    assert.equal(r.body.coins, 0);
    d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    let lm = d.materii.find((m) => m.subject === 'matematica').unitati.flatMap((u) => u.lectii);
    assert.equal(lm[0].parcursa, true);
    assert.equal(lm[1].blocata, false);
    assert.equal(lm[2].blocata, true);
    assert.ok(one('SELECT COUNT(*) AS n FROM answers WHERE student_id = ? AND class_id IS NULL', ana.id).n >= 30);

    // limita zilnică: 15 minute
    F.adaugaTimp(ana.id, 900);
    assert.equal((await p('POST', `/copii/${ana.id}/lectie/${mate[1].id}/start`, {})).status, 429);
    assert.equal((await p('GET', `/copii/${ana.id}/drum`)).body.ramas, 0);

    // Premium: fără limită și deblocare
    assert.equal((await p('POST', `/copii/${ana.id}/deblocheaza`, { lesson: lm[5].id })).status, 402);
    const parentId = one("SELECT id FROM parents WHERE email = 'mama@ex.ro'").id;
    run('UPDATE parents SET premium_until = ? WHERE id = ?', new Date(Date.now() + 864e5).toISOString(), parentId);
    d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    assert.equal(d.premium, true);
    assert.equal(d.ramas, null);
    assert.equal((await p('POST', `/copii/${ana.id}/lectie/${mate[1].id}/start`, {})).status, 200);

    // limita pusă de părinte (A5): se aplică și la Premium; 0 = fără limită
    const SC = require('../server/setari-copil');
    const copilEu = async () => (await p('GET', '/eu')).body.copii.find((x) => x.id === ana.id);
    assert.equal((await copilEu()).limita_sec, null, 'Premium fără limită pusă');
    let timpInainte = F.timpAzi(ana.id);
    await p('POST', `/copii/${ana.id}/joc/timp`, { sec: 20 });
    assert.equal(F.timpAzi(ana.id), timpInainte, 'Premium fără limită: timpul din jocuri nu se numără');
    SC.salveaza(ana.id, { limita_min: 30 });
    assert.equal(F.limitaSec(ana.id), 1800);
    assert.equal(F.ramas(ana.id), Math.max(0, 1800 - F.timpAzi(ana.id)));
    assert.equal((await copilEu()).limita_sec, 1800);
    timpInainte = F.timpAzi(ana.id);
    await p('POST', `/copii/${ana.id}/joc/timp`, { sec: 20 });
    assert.ok(F.timpAzi(ana.id) > timpInainte, 'Premium cu limită pusă: și jocurile intră în timp');
    run('UPDATE timp_zi SET sec = ? WHERE student_id = ? AND day = ?', 1800, ana.id, F.ziRo());
    assert.equal((await p('GET', `/copii/${ana.id}/drum`)).body.ramas, 0);
    assert.equal((await p('POST', `/copii/${ana.id}/lectie/${mate[1].id}/start`, {})).status, 429, 'limita părintelui oprește și la Premium');
    SC.salveaza(ana.id, { limita_min: 0 });
    assert.equal(F.ramas(ana.id), null, '0 = fără limită');
    assert.equal((await copilEu()).limita_sec, null);
    assert.equal((await p('POST', `/copii/${ana.id}/lectie/${mate[1].id}/start`, {})).status, 200);
    SC.salveaza(ana.id, { limita_min: 'implicit' });
    assert.equal(F.ramas(ana.id), null, 'implicit la Premium: fără limită');
    r = await p('POST', `/copii/${ana.id}/deblocheaza`, { lesson: lm[5].id });
    assert.equal(r.status, 200);
    lm = r.body.materii.find((m) => m.subject === 'matematica').unitati.flatMap((u) => u.lectii);
    assert.equal(lm[5].blocata, false);
    assert.equal(lm[5].deParinte, true);
    assert.equal(lm[4].blocata, true);
    assert.equal((await p('POST', `/copii/${ana.id}/lectie/${lm[5].id}/start`, {})).status, 200);
    await p('POST', '/pin/inchide', {});
    assert.equal((await p('POST', `/copii/${ana.id}/deblocheaza`, { lesson: lm[6].id })).status, 403, 'deblocarea cere PIN');
    await p('POST', '/pin/verifica', { pin: '1234' });
    r = await p('POST', `/copii/${ana.id}/deblocheaza`, { lesson: lm[5].id, deblocata: false });
    assert.equal(r.body.materii.find((m) => m.subject === 'matematica').unitati.flatMap((u) => u.lectii)[5].blocata, true);

    // „Sari aici”: prima unitate blocată
    const m0 = r.body.materii.find((m) => m.subject === 'matematica');
    const ui = m0.unitati.findIndex((u) => u.sari);
    assert.ok(ui > 0);
    const deSarit = m0.unitati[ui].sari.lectii;
    assert.ok(!deSarit.includes(mate[0].id));
    r = await p('POST', `/copii/${ana.id}/sari`, { materie: 'matematica', unitate: ui, start: true });
    assert.deepEqual(r.body.lectii, deSarit);
    const test8 = (ok) => Array.from({ length: 8 }, (_, k) => ({ subject: 'matematica', topic: 't', lesson: deSarit[k % deSarit.length], prompt: `sari ${k}`, answer: 'a', correct: k < ok }));
    r = await p('POST', `/copii/${ana.id}/sari`, { materie: 'matematica', unitate: ui, answers: test8(6), sec: 60 });
    assert.equal(r.body.reusit, false);
    r = await p('POST', `/copii/${ana.id}/sari`, { materie: 'matematica', unitate: ui, answers: test8(7), sec: 60 });
    assert.equal(r.body.reusit, true);
    d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    const u = d.materii.find((m) => m.subject === 'matematica').unitati[ui];
    assert.equal(u.lectii[0].blocata, false);
    assert.equal(d.materii.find((m) => m.subject === 'matematica').aici, u.lectii[0].id);
    assert.ok(d.materii.find((m) => m.subject === 'matematica').unitati.flatMap((x) => x.lectii).filter((l) => deSarit.includes(l.id)).every((l) => l.sarita));

    // legătura cu școala: copilul din aplicație se mută în contul de la școală
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT * FROM classes WHERE org_id = ? AND grade = 2', org);
    const sc = one('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY id LIMIT 1', cls.id);
    const tok = crypto.randomBytes(16).toString('hex');
    run('UPDATE students SET parent_token = ? WHERE id = ?', tok, sc.id);
    const xpAna = one('SELECT xp FROM students WHERE id = ?', ana.id).xp;
    assert.equal((await p('POST', `/copii/${ana.id}/leaga`, { link: 'https://x.ro/parinte/gresit' })).status, 404);
    // întâi previzualizarea (părintele vede al cui e linkul), fără nicio legare
    r = await p('POST', `/copii/${ana.id}/leaga`, { link: tok, doar_verifica: 1 });
    assert.equal(r.status, 200);
    assert.equal(r.body.copil.first_name, sc.first_name);
    assert.match(r.body.copil.clasa, /a II-a/);
    assert.equal(one('SELECT active FROM students WHERE id = ?', ana.id).active, 1, 'previzualizarea nu leagă');
    // setările de siguranță ale părintelui trebuie să treacă și ele la contul de la școală
    run("INSERT INTO setari_copil (student_id, limita_min, culcare, microfon, online) VALUES (?, 20, '20:30', 0, 0) ON CONFLICT (student_id) DO UPDATE SET limita_min = 20, culcare = '20:30', microfon = 0, online = 0", ana.id);
    run('UPDATE students SET chat_oprit = 1 WHERE id = ?', ana.id);
    r = await p('POST', `/copii/${ana.id}/leaga`, { link: `https://jocuri.dscs.ro/parinte/${tok}` });
    assert.equal(r.status, 200);
    assert.equal(r.body.unit, true);
    assert.equal(r.body.copil.id, sc.id);
    assert.match(r.body.copil.clasa, /a II-a/);
    assert.equal(one('SELECT active FROM students WHERE id = ?', ana.id).active, 0);
    assert.equal(one('SELECT xp FROM students WHERE id = ?', sc.id).xp, sc.xp + xpAna);
    const st = one('SELECT limita_min, culcare, microfon, online FROM setari_copil WHERE student_id = ?', sc.id);
    assert.deepEqual({ ...st }, { limita_min: 20, culcare: '20:30', microfon: 0, online: 0 }, 'setările părintelui au trecut la contul școlii');
    assert.equal(one('SELECT chat_oprit FROM students WHERE id = ?', sc.id).chat_oprit, 1);
    assert.equal(one('SELECT COUNT(*) AS n FROM answers WHERE student_id = ?', ana.id).n, 0);
    assert.ok(one('SELECT COUNT(*) AS n FROM drum WHERE student_id = ?', sc.id).n > 0);
    eu = (await p('GET', '/eu')).body;
    assert.deepEqual(eu.copii.map((c) => c.id), [sc.id]);
    d = (await p('GET', `/copii/${sc.id}/drum`)).body;
    assert.equal(d.materii.find((m) => m.subject === 'matematica').unitati.flatMap((x) => x.lectii)[0].parcursa, true);
    // al doilea părinte îl adaugă direct, cu linkul
    assert.equal((await alt('POST', '/copii/nou/leaga', { link: tok })).status, 201);
    assert.equal((await alt('POST', '/copii/nou/leaga', { link: tok })).status, 409);
    assert.equal((await alt('GET', `/copii/${sc.id}/drum`)).body.premium, true, 'premium dacă oricare părinte are');
    assert.equal((await alt('POST', `/copii/${sc.id}/leaga`, { link: tok })).status, 200);

    // ieșire și login
    assert.equal((await p('POST', '/logout', {})).status, 200);
    assert.equal((await p('GET', '/eu')).body.parinte, null);
    assert.equal((await p('POST', '/login', { email: 'mama@ex.ro', password: 'gresita1' })).status, 401);
    assert.equal((await p('POST', '/login', { email: 'mama@ex.ro', password: 'parola123' })).status, 200);
    assert.equal((await p('GET', '/eu')).body.zona, true, 'după login, zona e deschisă câteva minute');
    // administratorul platformei vede familiile și dă Premium
    run('UPDATE users SET must_change_password = 0 WHERE is_superadmin = 1');
    let adm = '';
    const ra = await fetch(root + '/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'admin@jocuri-educative.ro', password: 'parola-admin' }) });
    adm = ra.headers.get('set-cookie').split(';')[0];
    const lf = await (await fetch(root + '/api/platform/familii', { headers: { cookie: adm } })).json();
    assert.equal(lf.total, 2);
    const tata = lf.familii.find((f) => f.email === 'tata@ex.ro');
    assert.equal(tata.copii, 1);
    const rp = await fetch(root + `/api/platform/familii/${tata.id}/premium`, { method: 'PUT', headers: { 'Content-Type': 'application/json', cookie: adm }, body: JSON.stringify({ zile: 30 }) });
    assert.ok((await rp.json()).premium_until > new Date(Date.now() + 29 * 864e5).toISOString());
    assert.equal((await alt('GET', '/eu')).body.parinte.premium, true);
    // școala „Familii” nu apare la școli
    assert.ok(!all("SELECT * FROM organizations WHERE type != 'familie'").some((o) => o.name.startsWith('Familii')));
  } finally {
    server.close();
  }
});

test('limita pe zi: cea pusă de părinte se aplică și la Premium și în perioada de test; 0 = fără limită', () => {
  const SC = require('../server/setari-copil');
  const parinte = Number(run("INSERT INTO parents (email) VALUES ('limita@ex.ro')").lastInsertRowid);
  const s = F.copilNou(parinte, { first_name: 'Lia', grade: 1, gender: 'F' });
  const vechi = process.env.LIMITA_ZILNICA;
  try {
    // contul gratuit, limita pornită: limita contului
    process.env.LIMITA_ZILNICA = 'da';
    assert.equal(F.limitaSec(s.id), F.LIMITA_SEC);
    assert.equal(F.ramas(s.id), F.LIMITA_SEC);
    // perioada de test (limita oprită): fără limită, dar limita pusă de părinte se aplică
    process.env.LIMITA_ZILNICA = 'nu';
    assert.equal(F.ramas(s.id), null);
    SC.salveaza(s.id, { limita_min: 10 });
    assert.equal(F.limitaSec(s.id), 600);
    F.adaugaTimp(s.id, 200);
    assert.equal(F.ramas(s.id), 400);
    F.adaugaTimp(s.id, 500);
    assert.equal(F.ramas(s.id), 0, 'nu coboară sub 0');
    // Premium: limita pusă de părinte se aplică; „implicit” = fără limită
    run('UPDATE parents SET premium_until = ? WHERE id = ?', new Date(Date.now() + 864e5).toISOString(), parinte);
    SC.salveaza(s.id, { limita_min: 45 });
    assert.equal(F.ramas(s.id), 45 * 60 - 700);
    assert.equal(F.ramas(s.id, true), 45 * 60 - 700, 'și când premium e dat de apelant');
    SC.salveaza(s.id, { limita_min: 0 });
    assert.equal(F.limitaSec(s.id), null, '0 = fără limită');
    assert.equal(F.ramas(s.id), null);
    SC.salveaza(s.id, { limita_min: 'implicit' });
    assert.equal(F.ramas(s.id), null);
    process.env.LIMITA_ZILNICA = 'da';
    assert.equal(F.ramas(s.id), null, 'Premium fără limită pusă');
    assert.equal(F.limitaSec(s.id, false), F.LIMITA_SEC, 'fără Premium: limita contului');
    assert.equal(F.ramas(s.id, false), F.LIMITA_SEC - 700, 'fără Premium: din limita contului se scad cele 700 s de azi');
  } finally {
    if (vechi === undefined) delete process.env.LIMITA_ZILNICA;
    else process.env.LIMITA_ZILNICA = vechi;
  }
});
