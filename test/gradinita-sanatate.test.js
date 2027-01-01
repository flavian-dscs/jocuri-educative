'use strict';
// 🩹 Registrul incidentelor și 💊 medicamentele (grădinița și after-school-ul): cine vede și cine scrie, notificarea familiei
// o singură dată (și emailul pe loc), „Am luat la cunoștință”, cererea familiei fără diagnostic și cu confirmarea, bifele
// „dat / nu s-a dat”, refuzul, oprirea, registrul și procesul-verbal, păstrarea (6 luni la medicamente; incidentele până la
// 1 septembrie de după anul următor plecării, în arhiva copilului plecat de la grădiniță), demo-ul.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.AFTER_SCHOOL;
delete process.env.GRADINITA;
const crypto = require('node:crypto');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');
const { one, all, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const G = require('../server/gradinita');
const SAN = require('../server/gradinita-sanatate');
const PS = require('../server/gradinita-pastrare');
const E = require('../server/email');
const Produse = require('../server/produse');

let server;
let root;
const sesiune = () => {
  let cookie = '';
  return async (method, url, body) => {
    const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.7.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    let json = null;
    try { json = await res.json(); } catch {}
    return { status: res.status, body: json };
  };
};
const intra = async (email, org, rol) => {
  const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, email.split('@')[0], hashPassword('parola123')).lastInsertRowid);
  run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', org, id, rol);
  const s = sesiune();
  assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200);
  s.id = id;
  return s;
};
const familie = sesiune();
let nr = 0;
const copil = (org, gid, prenume) => {
  const token = `tokenSanatate${String(++nr).padStart(3, '0')}xxxxxxxxxxxx`;
  return { id: Number(run('INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, token) VALUES (?, ?, ?, ?, ?)', org, gid, prenume, 'Test', token).lastInsertRowid), token };
};
/** Adresa de email a familiei, confirmată (fără telefon abonat: „auto” înseamnă că primește emailuri). */
const emailConfirmat = (c, email) => run("INSERT INTO nf_email (familie, email, link, confirmat_la, mod) VALUES (?, ?, ?, datetime('now'), 'auto')",
  `c:${c.id}`, email, crypto.createHash('sha256').update(c.token).digest('base64url').slice(0, 32));
const notif = (c, tip) => all('SELECT * FROM nf_notificari WHERE familie = ? AND tip = ? ORDER BY id', `c:${c.id}`, tip);

const trimise = [];
test.before(async () => {
  server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  root = `http://localhost:${server.address().port}`;
  Produse.seteaza('after_school', true);
  Produse.seteaza('gradinita', true);
  E.setTransport(async (m) => { trimise.push(m); return true; });
});
test.after(() => {
  Produse.seteaza('after_school', false);
  Produse.seteaza('gradinita', false);
  E.setTransport(null);
  server.close();
});

test('incidentele: cine notează și cine vede, notificarea o singură dată (și emailul pe loc), „Am luat la cunoștință”, nota, registrul, ștergerea', async () => {
  const org = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Siguranța', 'gradinita')").lastInsertRowid);
  const dir = await intra('dir@san.ro', org, 'director');
  const sec = await intra('sec@san.ro', org, 'secretariat');
  const ct = await intra('ct@san.ro', org, 'contabilitate');
  const ed = await intra('ed@san.ro', org, 'profesor');
  const ed2 = await intra('ed2@san.ro', org, 'profesor');
  const g1 = Number(run("INSERT INTO gr_grupe (org_id, nume) VALUES (?, 'Fluturii')", org).lastInsertRowid);
  const g2 = Number(run("INSERT INTO gr_grupe (org_id, nume) VALUES (?, 'Albinuțele')", org).lastInsertRowid);
  run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', g1, ed.id);
  run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', g2, ed2.id);
  const ana = copil(org, g1, 'Ana');
  const ion = copil(org, g1, 'Ion');
  const dan = copil(org, g2, 'Dan');
  emailConfirmat(ana, 'mama.anei@exemplu.ro');
  const B = `/api/gradinita/${org}/grupe/${g1}/incidente`;

  assert.equal((await sec('GET', B)).status, 403, 'secretariatul nu vede incidentele');
  assert.equal((await ct('GET', B)).status, 403);
  assert.equal((await ed2('GET', B)).status, 403, 'educatoarea altei grupe nu');
  let r = await ed('GET', B);
  assert.equal(r.status, 200);
  assert.deepEqual(r.body.copii.map((c) => c.prenume).sort(), ['Ana', 'Ion']);
  assert.equal(r.body.director, false);

  // validarea
  assert.equal((await ed('POST', B, { copii: [], tipuri: ['cucui'] })).status, 400, 'fără copil');
  assert.equal((await ed('POST', B, { copii: [dan.id], tipuri: ['cucui'] })).status, 400, 'un copil din altă grupă');
  assert.equal((await ed('POST', B, { copii: [ana.id] })).status, 400, 'fără ce s-a întâmplat');
  assert.equal((await ed('POST', B, { copii: [ana.id], tipuri: ['cucui'], zi: G.ziPlus(G.azi(), 1) })).status, 400, 'nu în viitor');
  assert.equal((await ed('POST', B, { copii: [ana.id], tipuri: ['cucui'], zi: G.ziPlus(G.azi(), -30) })).status, 400, 'cel mult 14 zile în urmă');
  assert.equal((await ed('POST', B, { copii: [ana.id], tipuri: ['cucui'], ora: '25:00' })).status, 400);

  trimise.length = 0;
  r = await ed('POST', B, { copii: [ana.id, ion.id], tipuri: ['cazatura', 'cucui'], loc: 'curte', loc_text: 'la tobogan', ora: '10:20', descriere: 'S-a lovit ușor la frunte.', prim_ajutor: 'Comprese reci 10 minute.', informat: 'Directorul', informat_la: '10:25', familie_cum: 'telefon', familie_la: '10:30', diagnostic: 'nu se păstrează' });
  assert.equal(r.status, 201);
  const inc = r.body.incident;
  assert.equal(inc.copii.length, 2);
  assert.equal(inc.tipuri_text, 'Căzătură, Cucui sau lovitură');
  assert.ok(!JSON.stringify(one('SELECT * FROM gr_incidente WHERE id = ?', inc.id)).includes('nu se păstrează'), 'niciun câmp de diagnostic');
  // o notificare pentru fiecare familie, cu ancora cardului, și emailul pleacă pe loc doar la familia cu adresa confirmată
  assert.equal(notif(ana, 'incident').length, 1);
  assert.equal(notif(ion, 'incident').length, 1);
  assert.equal(notif(ana, 'incident')[0].ancora, 'sanatate');
  assert.match(notif(ana, 'incident')[0].titlu, /Ana: un mic incident la grădiniță/);
  assert.match(notif(ana, 'incident')[0].text, /V-am sunat la 10:30/);
  assert.ok(!/Ion/.test(notif(ana, 'incident')[0].text + notif(ana, 'incident')[0].titlu), 'familia Anei nu vede numele lui Ion');
  assert.equal(trimise.length, 1, 'un singur email, pe loc');
  assert.equal(trimise[0].to, 'mama.anei@exemplu.ro');
  assert.equal(notif(ana, 'incident')[0].pe_email, 1, 'nu mai intră și în rezumatul de seară');

  // o corectură: textul se schimbă, nu apare o a doua notificare și nu pleacă alt email
  r = await ed('PUT', `${B}/${inc.id}`, { descriere: 'S-a lovit ușor la frunte, la tobogan.' });
  assert.equal(r.status, 200);
  assert.equal(notif(ana, 'incident').length, 1);
  assert.match(notif(ana, 'incident')[0].text, /la tobogan\./);
  assert.equal(trimise.length, 1);
  assert.equal((await ed2('PUT', `/api/gradinita/${org}/grupe/${g2}/incidente/${inc.id}`, { descriere: 'x' })).status, 404, 'nu din altă grupă');

  // familia: doar copilul ei; „Am luat la cunoștință”
  let f = await familie('GET', `/api/gradinita/p/${ana.token}`);
  assert.equal(f.body.sanatate.incidente.length, 1);
  assert.equal(f.body.sanatate.incidente[0].vazut_la, null);
  assert.equal((await familie('GET', `/api/gradinita/p/${dan.token}`)).body.sanatate.incidente.length, 0);
  assert.equal((await familie('POST', `/api/gradinita/p/${dan.token}/incidente/${inc.id}/vazut`)).status, 404, 'nu confirmă incidentul altui copil');
  f = await familie('POST', `/api/gradinita/p/${ana.token}/incidente/${inc.id}/vazut`);
  assert.equal(f.status, 200);
  assert.ok(f.body.incidente[0].vazut_la);
  assert.ok(notif(ana, 'incident')[0].citit_la, 'notificarea devine citită');
  r = await ed('GET', B);
  assert.ok(r.body.incidente[0].copii.find((k) => k.prenume === 'Ana').vazut_la);
  assert.equal(r.body.incidente[0].copii.find((k) => k.prenume === 'Ion').vazut_la, null);

  // nota: doar directorul; familia nu o vede
  assert.equal((await ed('PUT', `/api/gradinita/${org}/incidente/${inc.id}/nota`, { nota: 'x' })).status, 403);
  r = await dir('PUT', `/api/gradinita/${org}/incidente/${inc.id}/nota`, { nota: 'Am pus covorașul la tobogan.' });
  assert.equal(r.body.incident.nota, 'Am pus covorașul la tobogan.');
  f = await familie('GET', `/api/gradinita/p/${ana.token}/sanatate`);
  assert.ok(!JSON.stringify(f.body).includes('covorașul'));

  // un accident mai serios, la altă grupă; registrul: directorul vede tot, educatoarea doar grupa ei
  await ed2('POST', `/api/gradinita/${org}/grupe/${g2}/incidente`, { copii: [dan.id], tipuri: ['cazatura'], descriere: 'A căzut de pe scară; l-am dus la medic.', grav: true });
  r = await dir('GET', `/api/gradinita/${org}/incidente`);
  assert.equal(r.status, 200);
  assert.equal(r.body.incidente.length, 2);
  r = await ed('GET', `/api/gradinita/${org}/incidente?grupa=${g1}`);
  assert.equal(r.body.incidente.length, 1);
  assert.equal((await ed('GET', `/api/gradinita/${org}/incidente?grupa=${g2}`)).status, 403);
  assert.equal((await ed('GET', `/api/gradinita/${org}/incidente`)).body.incidente.length, 1, 'fără grupă: doar grupele ei');
  assert.equal((await sec('GET', `/api/gradinita/${org}/incidente`)).status, 403);
  const grav = one('SELECT id FROM gr_incidente WHERE org_id = ? AND grav = 1', org).id;
  r = await dir('GET', `/api/gradinita/${org}/incidente/${grav}/proces-verbal`);
  assert.equal(r.status, 200);
  assert.equal(r.body.incident.copii[0].prenume, 'Dan');
  assert.equal(r.body.director, 'dir');
  assert.equal((await ed('GET', `/api/gradinita/${org}/incidente/${grav}/proces-verbal`)).status, 403, 'nu procesul-verbal al altei grupe');
  assert.match(notif(dan, 'incident')[0].titlu, /Dan: un accident la grădiniță/);

  // ștergerea: doar directorul; notificările se retrag
  assert.equal((await ed('DELETE', `/api/gradinita/${org}/incidente/${inc.id}`)).status, 403);
  assert.equal((await dir('DELETE', `/api/gradinita/${org}/incidente/${inc.id}`)).status, 200);
  assert.equal(notif(ana, 'incident').length, 0);
  assert.equal(notif(ion, 'incident').length, 0);

  // familia care a oprit notificările de incident nu le primește (aceleași opriri); incidentul apare totuși pe pagină
  await familie('PUT', `/api/gradinita/p/${ion.token}/notificari/preferinte`, { tipuri: { incident: false } });
  await ed('POST', B, { copii: [ion.id], tipuri: ['zgarietura'] });
  assert.equal(notif(ion, 'incident').length, 0);
  assert.equal((await familie('GET', `/api/gradinita/p/${ion.token}/sanatate`)).body.incidente.length, 1);
});

test('medicamentele: cererea familiei (confirmarea, fără diagnostic), de dat azi, bifele, refuzul, oprirea, eticheta filei', async () => {
  const org = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Pastila', 'after_school')").lastInsertRowid);
  const adm = await intra('adm@pastila.ro', org, 'director');
  const rec = await intra('rec@pastila.ro', org, 'secretariat');
  const an = await intra('an@pastila.ro', org, 'profesor');
  const g1 = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel) VALUES (?, 'Grupa CP–I', 'combinata')", org).lastInsertRowid);
  run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', g1, an.id);
  const eva = copil(org, g1, 'Eva');
  const tom = copil(org, g1, 'Tom');
  const P = `/api/after-school/p/${eva.token}`;
  const B = `/api/after-school/${org}/grupe/${g1}/medicamente`;
  const azi = G.azi();

  const bun = { nume: 'Sirop de tuse', doza: '5 ml', ore: ['12:30'], de: azi, pana: G.ziPlus(azi, 2), nota: 'După masă', confirm: true };
  assert.equal((await familie('POST', `${P}/medicamente`, { ...bun, confirm: false })).status, 400, 'fără confirmare, nu');
  assert.equal((await familie('POST', `${P}/medicamente`, { ...bun, ore: [] })).status, 400);
  assert.equal((await familie('POST', `${P}/medicamente`, { ...bun, ore: ['23:00'] })).status, 400, 'în afara programului');
  assert.equal((await familie('POST', `${P}/medicamente`, { ...bun, ore: ['08:00', '09:00', '10:00', '11:00', '12:00'] })).status, 400, 'cel mult 4 ore');
  assert.equal((await familie('POST', `${P}/medicamente`, { ...bun, de: G.ziPlus(azi, -1) })).status, 400, 'nu din urmă');
  assert.equal((await familie('POST', `${P}/medicamente`, { ...bun, pana: G.ziPlus(azi, 100) })).status, 400, 'cel mult 92 de zile');
  assert.equal((await familie('POST', `${P}/medicamente`, { ...bun, pana: G.ziPlus(azi, -1) })).status, 400);
  let r = await familie('POST', `${P}/medicamente`, { ...bun, diagnostic: 'bronșită' });
  assert.equal(r.status, 201);
  const med = r.body.medicament;
  assert.deepEqual(med.ore, ['12:30']);
  assert.equal(med.sterge_dupa, SAN.luniPlus(G.ziPlus(azi, 2), 6), 'se șterge la 6 luni după ultima zi');
  assert.ok(!JSON.stringify(one('SELECT * FROM gr_medicamente WHERE id = ?', med.id)).includes('bronșită'), 'diagnosticul nu se păstrează');
  assert.ok(!('diagnostic' in med));

  // cine vede; eticheta filei (doze de azi nebifate), doar pentru cine o poate vedea
  assert.equal((await rec('GET', B)).status, 403, 'recepția nu');
  let info = await an('GET', `/api/after-school/${org}`);
  assert.equal(info.body.grupe[0].medicamente_noi, 1);
  assert.equal((await rec('GET', `/api/after-school/${org}`)).body.grupe[0].medicamente_noi, 0);
  r = await an('GET', B);
  assert.equal(r.body.de_dat.length, 1);
  assert.equal(r.body.de_dat[0].copil.prenume, 'Eva');
  assert.equal(r.body.de_dat[0].bifa, null);

  // bifele
  assert.equal((await an('POST', `${B}/${med.id}/doza`, { ora: '09:00', dat: true, la: '09:00' })).status, 400, 'doar orele cerute');
  assert.equal((await an('POST', `${B}/${med.id}/doza`, { ora: '12:30', dat: false })).status, 400, 'fără motiv');
  r = await an('POST', `${B}/${med.id}/doza`, { ora: '12:30', dat: true, la: '12:35' });
  assert.equal(r.status, 200);
  assert.deepEqual(r.body.de_dat[0].bifa, { dat: true, la: '12:35', motiv: '', de: 'an' });
  assert.equal(notif(eva, 'medicament').length, 1);
  assert.match(notif(eva, 'medicament')[0].titlu, /Eva a primit Sirop de tuse la 12:35/);
  // a doua bifă la aceeași oră o înlocuiește (și notificarea se schimbă, nu se dublează)
  r = await an('POST', `${B}/${med.id}/doza`, { ora: '12:30', dat: false, motiv: 'A dormit' });
  assert.equal(r.body.de_dat[0].bifa.dat, false);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_medicament_doze WHERE medicament_id = ?', med.id).n, 1);
  assert.equal(notif(eva, 'medicament').length, 1);
  assert.match(notif(eva, 'medicament')[0].text, /A dormit/);
  info = await an('GET', `/api/after-school/${org}`);
  assert.equal(info.body.grupe[0].medicamente_noi, 0);
  // familia vede ce s-a dat
  let f = await familie('GET', `${P}/sanatate`);
  assert.equal(f.body.medicamente[0].doze[0].motiv, 'A dormit');
  // anularea bifei (apăsată din greșeală)
  r = await an('DELETE', `${B}/${med.id}/doza/12:30`);
  assert.equal(r.body.de_dat[0].bifa, null);
  assert.equal(notif(eva, 'medicament').length, 0);
  await an('POST', `${B}/${med.id}/doza`, { ora: '12:30', dat: true, la: '12:40' });

  // o cerere de la altă familie: refuzată de personal, cu motivul
  r = await familie('POST', `/api/after-school/p/${tom.token}/medicamente`, { ...bun, nume: 'Vitamina C' });
  const m2 = r.body.medicament.id;
  assert.equal((await familie('POST', `${P}/medicamente/${m2}/opreste`)).status, 404, 'Eva nu oprește cererea lui Tom');
  assert.equal((await an('POST', `${B}/${m2}/refuza`, { motiv: '' })).status, 400);
  r = await an('POST', `${B}/${m2}/refuza`, { motiv: 'Nu a fost adusă cutia.' });
  assert.equal(r.status, 200);
  assert.ok(r.body.altele.some((m) => m.id === m2 && m.stare === 'refuzat'));
  assert.equal(r.body.de_dat.length, 1, 'cea refuzată nu mai e de dat');
  assert.match(notif(tom, 'medicament')[0].titlu, /nu poate fi îndeplinită/);
  assert.equal((await an('POST', `${B}/${m2}/doza`, { ora: '12:30', dat: true })).status, 400);

  // familia oprește cererea; cererile viitoare se opresc de la prima lor zi
  f = await familie('POST', `${P}/medicamente/${med.id}/opreste`);
  assert.equal(f.body.medicamente[0].stare, 'oprit');
  assert.equal(f.body.medicamente[0].pana, azi);
  assert.equal(f.body.medicamente[0].doze.length, 1, 'ce s-a dat rămâne scris');
  assert.equal((await an('GET', B)).body.de_dat.length, 0);
  // cel mult 5 cereri în curs
  for (let i = 0; i < 5; i++) assert.equal((await familie('POST', `${P}/medicamente`, { ...bun, nume: `Medicament ${i}` })).status, 201);
  assert.equal((await familie('POST', `${P}/medicamente`, { ...bun, nume: 'Al șaselea' })).status, 400);
});

test('păstrarea: medicamentele după 6 luni; incidentele copilului plecat (grădinița: în arhivă; after-school: în registru, până la 1 septembrie)', async () => {
  const gr = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Arhiva', 'gradinita')").lastInsertRowid);
  const dir = await intra('dir@arh.ro', gr, 'director');
  const g1 = Number(run("INSERT INTO gr_grupe (org_id, nume) VALUES (?, 'Ursuleții')", gr).lastInsertRowid);
  run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', g1, dir.id);
  const mara = copil(gr, g1, 'Mara');
  await dir('POST', `/api/gradinita/${gr}/grupe/${g1}/incidente`, { copii: [mara.id], tipuri: ['zgarietura'], descriere: 'Zgârietură la genunchi, în curte.', prim_ajutor: 'Am spălat cu apă.' });
  await familie('POST', `/api/gradinita/p/${mara.token}/medicamente`, { nume: 'Sirop', doza: '5 ml', ore: ['12:00'], de: G.azi(), pana: G.azi(), confirm: true });
  // 💊 ștergerea la 6 luni după ultima zi
  const m = one('SELECT * FROM gr_medicamente WHERE copil_id = ?', mara.id);
  SAN.curata(G.ziPlus(m.sterge_dupa, -1));
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_medicamente WHERE id = ?', m.id).n, 1, 'cu o zi înainte, rămâne');
  assert.ok(SAN.curata(m.sterge_dupa).medicamente >= 1);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_medicamente WHERE id = ?', m.id).n, 0);

  // 🩹 grădinița: copilul cu un incident trece la „📦 Copiii plecați”; incidentul intră în arhiva familiei (fără nota directorului)
  const inc = one("SELECT i.id FROM gr_incidente i JOIN gr_incident_copii k ON k.incident_id = i.id WHERE k.copil_id = ?", mara.id).id;
  await dir('PUT', `/api/gradinita/${gr}/incidente/${inc}/nota`, { nota: 'Nota internă a directorului.' });
  await familie('POST', `/api/gradinita/p/${mara.token}/medicamente`, { nume: 'Sirop 2', doza: '5 ml', ore: ['12:00'], de: G.azi(), pana: G.azi(), confirm: true });
  let r = await dir('DELETE', `/api/gradinita/${gr}/grupe/${g1}/copii/${mara.id}`);
  assert.equal(r.status, 200);
  assert.equal(r.body.sters, false, 'un incident ține copilul la „Copiii plecați”');
  assert.match(r.body.mesaj, /incidentele/);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_medicamente WHERE copil_id = ?', mara.id).n, 0, 'medicamentele se șterg la plecare');
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_incident_copii WHERE copil_id = ?', mara.id).n, 1);
  const fam = PS.continut(mara.id, { familie: true });
  assert.equal(fam.incidente.length, 1);
  assert.equal(fam.incidente[0].descriere, 'Zgârietură la genunchi, în curte.');
  assert.ok(!('nota_directorului' in fam.incidente[0]));
  assert.equal(PS.continut(mara.id).incidente[0].nota_directorului, 'Nota internă a directorului.');
  assert.equal(PS.pentruFamilie(PS.copilPlecatDupaToken(mara.token)).incidente, 1);
  assert.match(PS.arhiva(mara.id, { familie: true }).date.toString('latin1'), /date\.json/);
  // la termen (sau „Șterge acum”): incidentele pleacă odată cu copilul
  PS.stergeTot(mara.id);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_incidente WHERE id = ?', inc).n, 0);

  // 🎒 after-school: copilul plecat iese din toate, dar rândul lui rămâne în registru, cu numele, până la 1 septembrie de după anul următor
  const as = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Arhiva', 'after_school')").lastInsertRowid);
  const adm = await intra('adm@arh.ro', as, 'director');
  const ga = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel) VALUES (?, 'Grupa II', 'combinata')", as).lastInsertRowid);
  run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', ga, adm.id);
  const vlad = copil(as, ga, 'Vlad');
  const sara = copil(as, ga, 'Sara');
  await adm('POST', `/api/after-school/${as}/grupe/${ga}/incidente`, { copii: [vlad.id, sara.id], tipuri: ['cazatura'], descriere: 'Au căzut amândoi la fotbal.' });
  r = await adm('DELETE', `/api/after-school/${as}/grupe/${ga}/copii/${vlad.id}`);
  assert.equal(r.body.sters, true);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_copii WHERE id = ?', vlad.id).n, 0);
  const k = one("SELECT * FROM gr_incident_copii WHERE prenume = 'Vlad' AND copil_id IS NULL");
  assert.ok(k, 'rândul rămâne, fără legătura cu copilul');
  assert.equal(k.sterge_dupa, PS.stergeDupa(G.azi()));
  r = await adm('GET', `/api/after-school/${as}/incidente`);
  assert.deepEqual(r.body.incidente[0].copii.map((x) => [x.prenume, x.plecat]), [['Sara', false], ['Vlad', true]]);
  SAN.curata(G.ziPlus(k.sterge_dupa, -1));
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_incident_copii WHERE id = ?', k.id).n, 1, 'cu o zi înainte, rămâne');
  SAN.curata(k.sterge_dupa);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_incident_copii WHERE id = ?', k.id).n, 0);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_incidente WHERE org_id = ?', as).n, 1, 'incidentul rămâne pentru Sara');
  // și Sara pleacă: la termen, incidentul rămas fără copii se șterge
  await adm('DELETE', `/api/after-school/${as}/grupe/${ga}/copii/${sara.id}`);
  const k2 = one("SELECT * FROM gr_incident_copii WHERE prenume = 'Sara'");
  SAN.curata(k2.sterge_dupa);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_incidente WHERE org_id = ?', as).n, 0);
});

test('demo: câteva incidente și un medicament în curs', () => {
  const org = Number(run("INSERT INTO organizations (name, type, demo) VALUES ('Grădinița Demo Sănătate', 'gradinita', 1)").lastInsertRowid);
  const u = Number(run("INSERT INTO users (email, name, password_hash) VALUES ('ed@demo-san.ro', 'Educatoare', 'x')").lastInsertRowid);
  const g = Number(run("INSERT INTO gr_grupe (org_id, nume) VALUES (?, 'Grupa demo')", org).lastInsertRowid);
  run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', g, u);
  for (const p of ['Ana', 'Bogdan', 'Carla', 'Dinu']) copil(org, g, p);
  SAN.demo({ id: org });
  SAN.demo({ id: org }); // refăcut: nu se dublează
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_incidente WHERE org_id = ?', org).n, 3);
  const meds = all("SELECT * FROM gr_medicamente WHERE org_id = ? AND stare = 'activ' AND de <= ? AND pana >= ?", org, G.azi(), G.azi());
  assert.ok(meds.length >= 1);
  assert.equal(SAN.deDatAzi(g) >= 1, true);
  assert.ok(!all('SELECT descriere FROM gr_incidente WHERE org_id = ?', org).some((i) => /Ana|Bogdan|Carla|Dinu/.test(i.descriere)), 'fără numele altor copii în text');
});
