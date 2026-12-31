'use strict';
// ✍️ Acordurile părinților (grădinița și after-school-ul), 💶 tabelul pentru stimulentul educațional și „Masă sănătoasă”
// (grădinița de stat) și 🚀 trusa de pornire a directorului: părintele răspunde doar pentru copilul lui, istoricul rămâne,
// textul schimbat cere din nou răspunsul, fără răspuns = „Nu”, rolurile, tabelul din prezență, coloanele CSV, pașii trusei.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.AFTER_SCHOOL;
delete process.env.GRADINITA;
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');
const { all, one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const AC = require('../server/gradinita-acorduri');
const SM = require('../server/gradinita-stimulent');
const Produse = require('../server/produse');

let server;
let root;
const sesiune = () => {
  let cookie = '';
  return async (method, url, body) => {
    const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.7.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch {}
    return { status: res.status, body: json, text };
  };
};
const intra = async (email, org, rol) => {
  const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, email, hashPassword('parola123')).lastInsertRowid);
  run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', org, id, rol);
  const s = sesiune();
  assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200);
  s.id = id;
  return s;
};
const parinte = sesiune(); // fără cont: doar linkul copilului
let nrToken = 0;
const copil = (org, gid, prenume) => {
  const token = `tokenAcord${String(++nrToken).padStart(3, '0')}xxxxxxxxxxxxxx`;
  return { id: Number(run('INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, token) VALUES (?, ?, ?, ?, ?)', org, gid, prenume, 'Test', token).lastInsertRowid), token };
};

test.before(async () => {
  server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  root = `http://localhost:${server.address().port}`;
  Produse.seteaza('after_school', true);
  Produse.seteaza('gradinita', true);
});
test.after(() => {
  Produse.seteaza('after_school', false);
  Produse.seteaza('gradinita', false);
  server.close();
});

test('acordurile: lista directorului, răspunsul părintelui doar pentru copilul lui, istoricul, textul schimbat, fără răspuns = Nu, rolurile', async () => {
  const org = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Acord', 'gradinita')").lastInsertRowid);
  const alt = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Alta', 'gradinita')").lastInsertRowid);
  const dir = await intra('dir@acord.ro', org, 'director');
  const sec = await intra('sec@acord.ro', org, 'secretariat');
  const ed = await intra('ed@acord.ro', org, 'profesor');
  const ct = await intra('ct@acord.ro', org, 'contabilitate');
  const dirAlt = await intra('dir@alta.ro', alt, 'director');
  const g1 = Number(run("INSERT INTO gr_grupe (org_id, nume) VALUES (?, 'Grupa Unu')", org).lastInsertRowid);
  const g2 = Number(run("INSERT INTO gr_grupe (org_id, nume) VALUES (?, 'Grupa Doi')", org).lastInsertRowid);
  const gAlt = Number(run("INSERT INTO gr_grupe (org_id, nume) VALUES (?, 'Grupa Alta')", alt).lastInsertRowid);
  run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', g1, ed.id);
  const ana = copil(org, g1, 'Ana');
  const ion = copil(org, g1, 'Ion');
  const dan = copil(org, g2, 'Dan');
  const strain = copil(alt, gAlt, 'Străin');
  const B = `/api/gradinita/${org}`;

  // lista: modelele propuse, doar directorul adaugă
  let r = await dir('GET', `${B}/acorduri`);
  assert.equal(r.status, 200);
  assert.deepEqual(r.body.modele.map((m) => m.cheie), ['foto_grup', 'foto_public', 'iesiri', 'raport', 'crema'], 'fără drumul de la școală la grădiniță');
  assert.equal((await sec('POST', `${B}/acorduri`, { cheie: 'foto_grup' })).status, 403, 'secretariatul nu face lista');
  assert.equal((await ed('POST', `${B}/acorduri`, { cheie: 'foto_grup' })).status, 403);
  assert.equal((await ct('GET', `${B}/acorduri`)).status, 403, 'contabilitatea nu vede acordurile');
  r = await dir('POST', `${B}/acorduri`, { cheie: 'foto_grup' });
  assert.equal(r.status, 201, r.text);
  const foto = r.body.acord;
  assert.equal(foto.versiune, 1);
  assert.match(foto.text, /albumul grupei/);
  assert.equal((await dir('POST', `${B}/acorduri`, { cheie: 'foto_grup' })).status, 409, 'același model o singură dată');
  assert.equal((await dir('POST', `${B}/acorduri`, { titlu: 'Scurt', text: 'prea scurt' })).status, 400);
  r = await dir('POST', `${B}/acorduri`, { titlu: 'Vizita la pompieri', text: 'Sunt de acord ca copilul meu să meargă cu grupa la vizita de la unitatea de pompieri din cartier.' });
  assert.equal(r.status, 201);
  const vizita = r.body.acord;
  assert.equal((await sec('GET', `${B}/acorduri`)).status, 200, 'secretariatul vede lista');

  // fără răspuns = Nu
  assert.equal(AC.areAcord(ana.id, 'foto_grup'), false);
  r = await parinte('GET', `/api/gradinita/p/${ana.token}`);
  assert.equal(r.status, 200);
  assert.deepEqual(r.body.acorduri.map((a) => [a.titlu, a.stare]), [['Fotografii în albumul grupei', 'nedat'], ['Vizita la pompieri', 'nedat']]);

  // răspunsul: doar Da / Nu, numele fără numere, versiunea citită; doar pentru acordurile centrului copilului
  const P = `/api/gradinita/p/${ana.token}/acorduri`;
  assert.equal((await parinte('POST', `${P}/${foto.id}`, { raspuns: 'poate', semnatura: 'Maria Test', versiune: 1 })).status, 400);
  assert.equal((await parinte('POST', `${P}/${foto.id}`, { raspuns: 'da', semnatura: '', versiune: 1 })).status, 400, 'semnătura e obligatorie');
  assert.equal((await parinte('POST', `${P}/${foto.id}`, { raspuns: 'da', semnatura: 'Maria Test 2901011223344', versiune: 1 })).status, 400, 'fără CNP');
  assert.equal((await parinte('POST', `${P}/${foto.id}`, { raspuns: 'da', semnatura: 'Maria Test', versiune: 7 })).status, 409, 'versiunea citită');
  assert.equal((await parinte('POST', `/api/gradinita/p/tokenNuExistaxxxxxxxxxxxxxxx/acorduri/${foto.id}`, { raspuns: 'da', semnatura: 'Maria Test', versiune: 1 })).status, 404);
  assert.equal((await parinte('POST', `/api/gradinita/p/${strain.token}/acorduri/${foto.id}`, { raspuns: 'da', semnatura: 'Cineva Străin', versiune: 1 })).status, 404, 'copilul altei grădinițe nu răspunde la acordul acesteia');
  assert.equal((await parinte('POST', `/api/after-school/p/${ana.token}/acorduri/${foto.id}`, { raspuns: 'da', semnatura: 'Maria Test', versiune: 1 })).status, 404, 'linkul grădiniței nu merge pe after-school');
  r = await parinte('POST', `${P}/${foto.id}`, { raspuns: 'da', semnatura: '  Maria   Test, mama ', versiune: 1 });
  assert.equal(r.status, 201, r.text);
  assert.equal(r.body.acorduri.find((a) => a.id === foto.id).stare, 'da');
  assert.equal(r.body.acorduri.find((a) => a.id === foto.id).ultim.semnatura, 'Maria Test, mama');
  assert.equal(AC.areAcord(ana.id, 'foto_grup'), true);
  assert.equal(AC.areAcord(ion.id, 'foto_grup'), false, 'răspunsul e doar pentru copilul ei');
  assert.equal(AC.areAcord(strain.id, 'foto_grup'), false);
  const rand = one('SELECT * FROM gr_acord_raspunsuri WHERE copil_id = ?', ana.id);
  assert.match(rand.la, /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/, 'data și ora');
  await parinte('POST', `/api/gradinita/p/${ion.token}/acorduri/${foto.id}`, { raspuns: 'nu', semnatura: 'Tatăl lui Ion', versiune: 1 });

  // schimbarea răspunsului: istoricul rămâne
  r = await parinte('POST', `${P}/${foto.id}`, { raspuns: 'nu', semnatura: 'Maria Test, mama', versiune: 1 });
  assert.equal(r.status, 201);
  assert.equal(AC.areAcord(ana.id, 'foto_grup'), false, 'acordul retras');
  assert.deepEqual(r.body.acorduri.find((a) => a.id === foto.id).istoric.map((x) => x.da), [false, true]);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_acord_raspunsuri WHERE copil_id = ?', ana.id).n, 2);
  await parinte('POST', `${P}/${foto.id}`, { raspuns: 'da', semnatura: 'Maria Test, mama', versiune: 1 });

  // personalul: educatoarea vede grupa ei, nu și cealaltă; starea fiecărui copil
  r = await ed('GET', `${B}/grupe/${g1}/acorduri`);
  assert.equal(r.status, 200);
  const st = Object.fromEntries(r.body.copii.map((c) => [c.prenume, c.acorduri[foto.id].stare]));
  assert.deepEqual(st, { Ana: 'da', Ion: 'nu' });
  assert.equal(r.body.copii.find((c) => c.prenume === 'Ana').acorduri[vizita.id].stare, 'nedat');
  assert.equal((await ed('GET', `${B}/grupe/${g2}/acorduri`)).status, 403, 'nu e grupa ei');
  assert.equal((await sec('GET', `${B}/grupe/${g2}/acorduri`)).status, 200);
  assert.equal((await ct('GET', `${B}/grupe/${g1}/acorduri`)).status, 403);
  r = await ed('GET', `${B}/grupe/${g1}/acorduri/copii/${ana.id}`);
  assert.equal(r.status, 200);
  assert.equal(r.body.acorduri.find((a) => a.id === foto.id).istoric.length, 3);
  assert.equal((await ed('GET', `${B}/grupe/${g1}/acorduri/copii/${dan.id}`)).status, 404, 'copilul nu e în grupă');
  assert.equal((await dirAlt('GET', `/api/gradinita/${alt}/grupe/${gAlt}/acorduri`)).body.acorduri.length, 0, 'lista e a fiecărei grădinițe');

  // doar titlul schimbat: răspunsurile rămân valabile
  r = await dir('PUT', `${B}/acorduri/${foto.id}`, { titlu: 'Fotografii în albumul grupei noastre' });
  assert.equal(r.status, 200);
  assert.equal(r.body.versiune_noua, false);
  assert.equal(AC.areAcord(ana.id, 'foto_grup'), true);
  assert.equal((await sec('PUT', `${B}/acorduri/${foto.id}`, { text: 'x'.repeat(40) })).status, 403);
  assert.equal((await dirAlt('PUT', `/api/gradinita/${alt}/acorduri/${foto.id}`, { titlu: 'Furat' })).status, 404, 'altă grădiniță nu-l schimbă');

  // textul schimbat: versiune nouă, răspunsurile vechi „pentru textul vechi”, părintele e întrebat din nou
  r = await dir('PUT', `${B}/acorduri/${foto.id}`, { text: `${foto.text} Fotografiile se șterg la sfârșitul anului.` });
  assert.equal(r.status, 200);
  assert.equal(r.body.versiune_noua, true);
  assert.equal(r.body.acord.versiune, 2);
  assert.equal(AC.areAcord(ana.id, 'foto_grup'), false, 'Da-ul dat pentru textul vechi nu mai contează');
  r = await parinte('GET', `/api/gradinita/p/${ana.token}`);
  const fa = r.body.acorduri.find((a) => a.id === foto.id);
  assert.equal(fa.stare, 'vechi');
  assert.ok(fa.istoric.every((x) => x.pentru_textul_vechi));
  assert.equal((await parinte('POST', `${P}/${foto.id}`, { raspuns: 'da', semnatura: 'Maria Test, mama', versiune: 1 })).status, 409, 'răspunsul la textul vechi nu se mai primește');
  r = await sec('GET', `${B}/grupe/${g1}/acorduri/copii/${ana.id}`);
  const ist = r.body.acorduri.find((a) => a.id === foto.id).istoric;
  assert.ok(ist.every((x) => x.pentru_textul_vechi && x.text === foto.text), 'istoricul arată textul de atunci');
  assert.equal((await parinte('POST', `${P}/${foto.id}`, { raspuns: 'da', semnatura: 'Maria Test, mama', versiune: 2 })).status, 201);
  assert.equal(AC.areAcord(ana.id, 'foto_grup'), true);
  r = await dir('GET', `${B}/acorduri`);
  assert.deepEqual(r.body.acorduri.find((a) => a.id === foto.id).numar, { da: 1, nu: 0, vechi: 1, nedat: 1 });

  // scos din listă: cu răspunsuri rămâne în istoric (nu se mai arată), fără răspunsuri se șterge
  r = await dir('DELETE', `${B}/acorduri/${foto.id}`);
  assert.deepEqual(r.body, { sters: false });
  assert.equal(AC.areAcord(ana.id, 'foto_grup'), false, 'un acord scos nu mai e acord');
  r = await parinte('GET', `/api/gradinita/p/${ana.token}`);
  assert.deepEqual(r.body.acorduri.map((a) => a.id), [vizita.id]);
  assert.equal((await parinte('POST', `${P}/${foto.id}`, { raspuns: 'da', semnatura: 'Maria Test', versiune: 2 })).status, 404);
  assert.deepEqual((await dir('DELETE', `${B}/acorduri/${vizita.id}`)).body, { sters: true });
  assert.equal((await dir('PUT', `${B}/acorduri/${foto.id}`, { activ: true })).status, 200, 'pus înapoi');
  assert.equal(AC.areAcord(ana.id, 'foto_grup'), true, 'istoricul a rămas');
  assert.ok(all("SELECT action FROM activity_log WHERE org_id = ? AND action LIKE '%acord%'", org).length >= 5, 'în jurnal');

  // un copil scos din grădiniță: răspunsurile lui se șterg odată cu el
  run('DELETE FROM gr_copii WHERE id = ?', ion.id);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_acord_raspunsuri WHERE copil_id = ?', ion.id).n, 0);
});

test('acordurile la after-school: modelele cu cuvintele lui, linkul familiei', async () => {
  const org = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Acord', 'after_school')").lastInsertRowid);
  const adm = await intra('adm@as-acord.ro', org, 'director');
  const gid = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel) VALUES (?, 'Grupa CP', 'combinata')", org).lastInsertRowid);
  const ana = copil(org, gid, 'Ana');
  const B = `/api/after-school/${org}`;
  let r = await adm('GET', `${B}/acorduri`);
  assert.ok(r.body.modele.some((m) => m.cheie === 'preluare_scoala'));
  assert.ok(!/educatoar|grădiniț/i.test(JSON.stringify(r.body.modele)), 'fără cuvinte de grădiniță');
  r = await adm('POST', `${B}/acorduri`, { cheie: 'preluare_scoala' });
  assert.equal(r.status, 201);
  assert.equal((await parinte('POST', `/api/gradinita/p/${ana.token}/acorduri/${r.body.acord.id}`, { raspuns: 'da', semnatura: 'Maria Test', versiune: 1 })).status, 404, 'linkul after-school-ului nu merge pe grădiniță');
  assert.equal((await parinte('POST', `/api/after-school/p/${ana.token}/acorduri/${r.body.acord.id}`, { raspuns: 'da', semnatura: 'Maria Test', versiune: 1 })).status, 201);
  assert.equal(AC.areAcord(ana.id, 'preluare_scoala'), true);
  assert.equal((await adm('GET', `${B}/stimulent`)).status, 404, 'tabelul stimulentului nu e la after-school');
  // 🚀 trusa și la after-school: aceiași pași, cu cuvintele lui; în locul meniului, orele de la școli (tura)
  r = await adm('GET', `${B}/pornire`);
  assert.equal(r.status, 200, r.text);
  assert.deepEqual(r.body.pasi.map((p) => p.cheie), ['date', 'grupe', 'educatoare', 'copii', 'linkuri', 'tura', 'acorduri', 'prima_zi']);
  assert.ok(!/educatoar|grădiniț/i.test(JSON.stringify(r.body.pasi.map((p) => [p.titlu, p.detaliu]))), 'fără cuvinte de grădiniță');
  assert.equal(r.body.pasi.find((p) => p.cheie === 'tura').facut, false);
  run("INSERT INTO as_orar (copil_id, z1) VALUES (?, '12:00')", ana.id);
  run("INSERT INTO as_preluare (copil_id, zi, sosit_la) VALUES (?, '2026-09-15', '12:20')", ana.id);
  r = await adm('GET', `${B}/pornire`);
  assert.deepEqual(['tura', 'prima_zi'].map((k) => r.body.pasi.find((p) => p.cheie === k).facut), [true, true]);
  assert.equal((await adm('GET', B)).body.pornire.total, 8);
});

test('stimulentul și „Masă sănătoasă”: tabelul din prezență, bifele directorului, CSV-ul, doar la grădinița de stat', async () => {
  const org = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Stat', 'gradinita')").lastInsertRowid);
  const priv = Number(run("INSERT INTO organizations (name, type, privat) VALUES ('Grădinița Privată', 'gradinita', 1)").lastInsertRowid);
  const dir = await intra('dir@stat.ro', org, 'director');
  const sec = await intra('sec@stat.ro', org, 'secretariat');
  const ct = await intra('ct@stat.ro', org, 'contabilitate');
  const ed = await intra('ed@stat.ro', org, 'profesor');
  const dirPriv = await intra('dir@priv.ro', priv, 'director');
  const gid = Number(run("INSERT INTO gr_grupe (org_id, nume) VALUES (?, 'Grupa Mare')", org).lastInsertRowid);
  const ana = copil(org, gid, 'Ana');
  const ion = copil(org, gid, 'Ion');
  const B = `/api/gradinita/${org}`;
  const L = '2025-03'; // martie 2025: 21 de zile lucrătoare; 3 martie e zi liberă (de probă) → 20
  run("INSERT INTO gr_zile_libere (org_id, zi, motiv) VALUES (?, '2025-03-03', 'Zi liberă de probă')", org);
  const prez = (c, zi, p, motiv = null) => run('INSERT INTO gr_prezenta (copil_id, zi, prezent, motiv) VALUES (?, ?, ?, ?)', c.id, zi, p ? 1 : 0, motiv);
  for (const zi of ['2025-03-04', '2025-03-05', '2025-03-06', '2025-03-07']) run('INSERT INTO gr_zi_notata (grupa_id, zi) VALUES (?, ?)', gid, zi);
  prez(ana, '2025-03-04', true); prez(ana, '2025-03-05', true); prez(ana, '2025-03-06', false, 'boala'); prez(ana, '2025-03-07', false);
  prez(ion, '2025-03-04', true); prez(ion, '2025-03-05', false, 'familie'); prez(ion, '2025-03-06', true); prez(ion, '2025-03-07', true);
  prez(ana, '2025-03-03', true); // în ziua liberă nu se socotește

  assert.equal((await ed('GET', `${B}/stimulent?luna=${L}`)).status, 403, 'educatoarea nu vede tabelul');
  assert.equal((await dirPriv('GET', `/api/gradinita/${priv}/stimulent`)).status, 404, 'nu la grădinița privată');
  assert.equal((await ct('PUT', `${B}/stimulent/copii/${ana.id}`, { stimulent: true })).status, 403, 'bifele le pune directorul');
  assert.equal((await sec('PUT', `${B}/stimulent/copii/${ana.id}`, { stimulent: true })).status, 403);
  assert.equal((await dir('PUT', `${B}/stimulent/copii/${ana.id}`, { stimulent: true })).status, 200);
  assert.equal((await dir('PUT', `${B}/stimulent/grupe/${gid}/masa`, { masa: true })).status, 200);
  assert.equal((await dir('PUT', `${B}/stimulent/copii/${ion.id}`, { masa: false })).status, 200);
  assert.deepEqual(Object.keys(one('SELECT * FROM gr_stimulent WHERE copil_id = ?', ana.id)).sort(), ['actualizat_de', 'actualizat_la', 'copil_id', 'masa', 'stimulent'], 'doar bifele, nimic despre familie');

  let r = await ct('GET', `${B}/stimulent?luna=${L}&grupa=${gid}`);
  assert.equal(r.status, 200, 'contabilitatea vede tabelul');
  assert.equal(r.body.poate_bifa, false);
  const t = r.body.tabel;
  assert.equal(t.eticheta, 'Tabel de lucru, nu documentul oficial; verificați formatul cerut de primărie/ISJ');
  assert.equal(t.zile.length, 20);
  assert.equal(t.zile_notate, 4);
  const a = t.copii.find((c) => c.prenume === 'Ana');
  const i = t.copii.find((c) => c.prenume === 'Ion');
  assert.deepEqual([a.stimulent, a.masa, a.prezent, a.absent_boala, a.absent_alt_motiv, a.absent_fara_motiv, a.portii_masa], [true, true, 2, 1, 0, 1, 2]);
  assert.deepEqual([i.stimulent, i.masa, i.prezent, i.absent_boala, i.absent_alt_motiv, i.absent_fara_motiv, i.portii_masa], [false, false, 3, 0, 1, 0, 0]);
  assert.equal(t.stimulent, 1);
  assert.equal(t.masa.total, 2);
  assert.deepEqual(t.masa.zile.filter((z) => z.portii).map((z) => [z.zi, z.portii]), [['2025-03-04', 1], ['2025-03-05', 1]]);

  r = await sec('GET', `${B}/stimulent/luna/${L}/tabel.csv`);
  assert.equal(r.status, 200);
  const randuri = r.text.replace(/^\ufeff/, '').split('\r\n').map((x) => x.split(';').map((c) => c.replace(/^"|"$/g, '')));
  assert.deepEqual(randuri[0], SM.COLOANE);
  assert.deepEqual(randuri[0], ['Grupa', 'Nr.', 'Copilul', 'Stimulent educațional', 'Zile de grădiniță în lună', 'Zile notate', 'Prezent', 'Absent: boală', 'Absent: alt motiv notat', 'Absent: fără motiv notat', 'Absențe motivate (de completat)', 'Masă sănătoasă', 'Porții Masă sănătoasă']);
  assert.deepEqual(randuri[1], ['Grupa Mare', '1', 'Ana Test', 'da', '20', '4', '2', '1', '0', '1', '', 'da', '2']);
  assert.deepEqual(randuri[2], ['Grupa Mare', '2', 'Ion Test', '', '20', '4', '3', '0', '1', '0', '', '', '0']);
  assert.match(randuri.at(-1)[0], /^Tabel de lucru, nu documentul oficial/);
  assert.equal((await ed('GET', `${B}/stimulent/luna/${L}/tabel.csv`)).status, 403);
  assert.equal((await dir('GET', `${B}/stimulent?luna=2025-13`)).status, 400);
});

test('trusa de pornire: pașii după datele reale, prima pagină a directorului, ascunderea', async () => {
  const org = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Nouă', 'gradinita')").lastInsertRowid);
  const dir = await intra('dir@noua.ro', org, 'director');
  const ed = await intra('ed@noua.ro', org, 'profesor');
  const sec = await intra('sec@noua.ro', org, 'secretariat');
  const B = `/api/gradinita/${org}`;
  const stari = async () => Object.fromEntries((await dir('GET', `${B}/pornire`)).body.pasi.map((p) => [p.cheie, p.facut]));
  assert.deepEqual(await stari(), { date: false, grupe: false, educatoare: false, copii: false, linkuri: false, meniu: false, acorduri: false, prima_zi: false });
  assert.deepEqual((await dir('GET', B)).body.pornire, { facuti: 0, total: 8, ascunsa: false });
  assert.equal((await ed('GET', B)).body.pornire, undefined, 'doar directorul vede trusa');
  assert.equal((await sec('GET', `${B}/pornire`)).status, 403);

  assert.equal((await dir('PUT', `${B}/date`, { name: 'Grădinița Nouă', city: 'Sibiu', address: 'Strada Mare 1', phone: 'abc' })).status, 400);
  assert.equal((await dir('PUT', `${B}/date`, { name: 'Grădinița Nouă', city: 'Sibiu', county: 'Sibiu', address: 'Strada Mare 1', phone: '0269 000 000' })).status, 200);
  let r = await dir('POST', `${B}/grupe`, { nume: 'Grupa Mică' });
  const gid = r.body.grupa.id;
  let s = await stari();
  assert.deepEqual([s.date, s.grupe, s.educatoare, s.copii], [true, true, false, false]);
  await dir('PUT', `${B}/grupe/${gid}`, { nume: 'Grupa Mică', educatoare: [ed.id] });
  await dir('POST', `${B}/grupe/${gid}/copii`, { prenume: 'Ana', nume: 'Pop' });
  r = await dir('POST', `${B}/grupe/${gid}/copii`, { prenume: 'Ion', nume: 'Pop' });
  const cod = r.body.copil.link.split('/').pop();
  s = await stari();
  assert.deepEqual([s.educatoare, s.copii, s.linkuri], [true, true, false]);
  // linkurile: biletele deschise pentru tipar la toate grupele (sau jumătate din familii au deschis pagina)
  await parinte('GET', `/api/gradinita/p/${cod}`);
  assert.equal((await stari()).linkuri, true, 'o familie din două a deschis pagina');
  run('UPDATE gr_copii SET vazut_la = NULL WHERE org_id = ?', org);
  assert.equal((await stari()).linkuri, false);
  assert.equal((await dir('GET', `${B}/grupe/${gid}/bilete`)).status, 200);
  assert.equal((await stari()).linkuri, true, 'biletele tipărite');
  // meniul, acordurile, prima zi
  const zi = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
  run("INSERT INTO gr_meniu (org_id, zi, masa, fel) VALUES (?, ?, 'pranz', 'Supă')", org, zi);
  await dir('POST', `${B}/acorduri`, { cheie: 'iesiri' });
  run('INSERT INTO gr_zi_notata (grupa_id, zi) VALUES (?, ?)', gid, zi);
  assert.deepEqual(Object.values(await stari()).every(Boolean), true);
  assert.deepEqual((await dir('GET', B)).body.pornire, { facuti: 8, total: 8, ascunsa: false });
  assert.equal((await dir('PUT', `${B}/pornire`, { ascunsa: true })).status, 200);
  assert.equal((await dir('GET', B)).body.pornire.ascunsa, true);
  r = await dir('GET', `${B}/pornire`);
  assert.equal(r.body.date.phone, '0269 000 000');
  // after-school: trusa și pe prima pagină a administratorului (SARCINI r. 237)
  const as = Number(run("INSERT INTO organizations (name, type) VALUES ('AS Nou', 'after_school')").lastInsertRowid);
  const adm = await intra('adm@asnou.ro', as, 'director');
  assert.deepEqual((await adm('GET', `/api/after-school/${as}`)).body.pornire, { facuti: 0, total: 8, ascunsa: false });
});

test('fără ș și ț scrise cu sedilă în fișierele noi; modulele noi se încarcă la nevoie', () => {
  const rad = path.join(__dirname, '..');
  const fisiere = ['server/gradinita-acorduri.js', 'server/gradinita-stimulent.js', 'public/js/centru/acorduri.js', 'public/js/centru/pornire.js', 'public/js/centru/stimulent.js', 'public/js/centru/parinte.js', 'public/js/manual/art-gradinita.js', 'public/js/manual/art-after-school.js', 'test/gradinita-acorduri.test.js'];
  for (const f of fisiere) assert.ok(!/[\u015E\u015F\u0162\u0163]/.test(fs.readFileSync(path.join(rad, f), 'utf8')), `${f} are litere cu sedilă`);
  for (const m of AC.MODELE) assert.ok(!/[\u015E\u015F\u0162\u0163]/.test(m.titlu + m.text + (m.as || '')));
  const portal = fs.readFileSync(path.join(rad, 'public/js/centru/portal.js'), 'utf8');
  for (const m of ['acorduri', 'stimulent', 'pornire']) {
    assert.match(portal, new RegExp(`import\\('\\./${m}\\.js'\\)`), `${m}.js se încarcă la nevoie`);
    assert.ok(!new RegExp(`^import .*${m}\\.js`, 'm').test(portal), `${m}.js nu e la pornire`);
  }
});
