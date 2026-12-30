'use strict';
// 📚 Opționalele (after-school și grădinița privată; nu la grădinița de stat) cu descrierea, orarul și cine le ține,
// programul și opționalele fiecărui copil, instantaneul lunii închise, 💵 plățile primite (parțial, rest, în plus, ștergerea
// cu urmă în jurnal), bifa „Plătit” de dinainte, pagina familiei (plățile și opționalele doar ale copilului ei) și rolurile.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.AFTER_SCHOOL;
delete process.env.GRADINITA;
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');
const { all, one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const G = require('../server/gradinita');
const H = require('../server/gradinita-hrana');
const Produse = require('../server/produse');

let server;
let root;
const sesiune = () => {
  let cookie = '';
  return async (method, url, body) => {
    const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.9.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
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
  return s;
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

test('after-school: opționalele cu descriere și orar, înscrierea, grupa opționalului, plățile, pagina familiei, rolurile', async () => {
  const org = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Cireșica', 'after_school')").lastInsertRowid);
  const alt = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Altul', 'after_school')").lastInsertRowid);
  const adm = await intra('adm@ciresica.ro', org, 'director');
  const ct = await intra('ct@ciresica.ro', org, 'contabilitate');
  const rec = await intra('rec@ciresica.ro', org, 'secretariat');
  const an = await intra('an@ciresica.ro', org, 'profesor');
  const admAlt = await intra('adm@altul.ro', alt, 'director');
  const gid = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Grupa CP–II', 'combinata', 'normal')", org).lastInsertRowid);
  const copil = (p, n, t) => Number(run('INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, token, clasa) VALUES (?, ?, ?, ?, ?, 1)', org, gid, p, n, t).lastInsertRowid);
  const ana = copil('Ana', 'Lazăr', 'tokenOptAnaxxxxxxxxxxxxxx');
  const ion = copil('Ion', 'Mureșan', 'tokenOptIonxxxxxxxxxxxxxx');
  const B = `/api/after-school/${org}`;
  const L = '2026-11';
  assert.equal((await ct('PUT', `${B}/hrana/setari`, { taxa_normal: '600', tarif_normal: '', taxa_prelungit: '400', taxa_saptamanal: '300', report: 'niciuna', cont_plata: 'RO00 TEST 0000 · Cireșica SRL' })).status, 200);

  // opționalele: numele, prețul, descrierea (cel mult 300 de caractere), orarul, cine îl ține, pentru cine
  assert.equal((await rec('POST', `${B}/cluburi`, { nume: 'Engleză', pret: '150' })).status, 403, 'recepția nu adaugă');
  assert.equal((await an('GET', `${B}/cluburi`)).status, 403, 'animatorul nu vede prețurile');
  assert.equal((await adm('POST', `${B}/cluburi`, { nume: 'Engleză', pret: '150', descriere: 'x'.repeat(301) })).status, 400);
  let r = await adm('POST', `${B}/cluburi`, { nume: 'Engleză', pret: '150', descriere: 'Engleză prin joc, în grupe mici.', orar: 'Marți și joi, 16:00–16:45', profesor: 'Irina Matei', varsta: 'CP – clasa a II-a' });
  assert.equal(r.status, 201, r.text);
  const eng = r.body.cluburi.find((c) => c.nume === 'Engleză');
  assert.deepEqual([eng.pret, eng.descriere, eng.orar, eng.profesor, eng.varsta, eng.copii], [15000, 'Engleză prin joc, în grupe mici.', 'Marți și joi, 16:00–16:45', 'Irina Matei', 'CP – clasa a II-a', 0]);
  r = await ct('POST', `${B}/cluburi`, { nume: 'Șah', pret: '100', orar: 'Vineri, 15:00' });
  assert.equal(r.status, 201, 'contabilitatea poate și ea');
  const sah = r.body.cluburi.find((c) => c.nume === 'Șah');
  r = await adm('POST', `${B}/cluburi`, { nume: 'Dans', pret: '90' });
  const dans = r.body.cluburi.find((c) => c.nume === 'Dans');
  // schimbarea doar a orarului păstrează restul
  r = await adm('PUT', `${B}/cluburi/${sah.id}`, { orar: 'Vineri, 15:00–16:00', descriere: 'Partide în perechi.' });
  assert.equal(r.status, 200, r.text);
  assert.deepEqual(['nume', 'pret', 'orar', 'descriere'].map((k) => r.body.cluburi.find((c) => c.id === sah.id)[k]), ['Șah', 10000, 'Vineri, 15:00–16:00', 'Partide în perechi.']);
  assert.equal((await admAlt('PUT', `/api/after-school/${alt}/cluburi/${sah.id}`, { nume: 'Furat' })).status, 404, 'alt centru nu-l schimbă');
  assert.equal((await admAlt('DELETE', `/api/after-school/${alt}/cluburi/${sah.id}`)).status, 404, 'alt centru nu-l scoate');
  assert.ok(log(org, 'opțional adăugat').length >= 3, 'în jurnal');

  // înscrierea copiilor (nimic bifat singur) și grupa opționalului
  r = await ct('GET', `${B}/hrana/luna/${L}`);
  assert.ok(r.body.randuri.every((x) => x.cluburi_id.length === 0), 'niciun copil înscris de la sine');
  assert.equal((await adm('PUT', `${B}/hrana/copii/${ana}`, { program: 'complet', cluburi: [eng.id, sah.id] })).status, 200);
  assert.equal((await adm('PUT', `${B}/hrana/copii/${ion}`, { program: 'scurt', cluburi: [eng.id] })).status, 200);
  assert.equal((await rec('PUT', `${B}/hrana/copii/${ion}`, { cluburi: [] })).status, 403, 'recepția nu înscrie');
  r = await rec('GET', `${B}/cluburi/${eng.id}/copii`);
  assert.equal(r.status, 200, 'recepția vede grupa');
  assert.deepEqual(r.body.copii.map((x) => x.copil), ['Ana Lazăr', 'Ion Mureșan']);
  assert.equal(r.body.copii[0].clasa_text, 'clasa I');
  assert.equal(r.body.club.copii, 2);
  assert.equal((await an('GET', `${B}/cluburi/${eng.id}/copii`)).status, 403);
  assert.equal((await admAlt('GET', `/api/after-school/${alt}/cluburi/${eng.id}/copii`)).status, 404);

  // calculul și închiderea: fiecare opțional cu prețul lui, păstrat după schimbări
  r = await ct('GET', `${B}/hrana/luna/${L}`);
  const a0 = r.body.randuri.find((x) => x.copil_id === ana);
  assert.deepEqual(a0.optionale, [{ nume: 'Engleză', pret: 15000 }, { nume: 'Șah', pret: 10000 }]);
  assert.equal(a0.de_plata, 60000 + 25000);
  assert.equal((await ct('POST', `${B}/hrana/luna/${L}/plati/${ana}`, { suma: '100' })).status, 404, 'plăți doar în luna închisă');
  assert.equal((await ct('POST', `${B}/hrana/luna/${L}/inchide`, {})).status, 200);
  assert.equal((await adm('PUT', `${B}/cluburi/${eng.id}`, { pret: '999' })).status, 200);
  assert.equal((await adm('DELETE', `${B}/cluburi/${sah.id}`)).status, 200);
  r = await ct('GET', `${B}/hrana/luna/${L}`);
  let a = r.body.randuri.find((x) => x.copil_id === ana);
  assert.deepEqual(a.optionale, [{ nume: 'Engleză', pret: 15000 }, { nume: 'Șah', pret: 10000 }], 'luna închisă nu se schimbă');
  assert.equal(a.de_plata, 85000);
  assert.deepEqual([a.stare, a.platit_suma, a.rest], ['neplatit', 0, 85000]);

  // 💵 plățile: parțial, apoi restul; validări; rolurile
  assert.equal((await rec('POST', `${B}/hrana/luna/${L}/plati/${ana}`, { suma: '100' })).status, 403, 'recepția nu trece plăți');
  assert.equal((await an('POST', `${B}/hrana/luna/${L}/plati/${ana}`, { suma: '100' })).status, 403);
  assert.equal((await ct('POST', `${B}/hrana/luna/${L}/plati/${ana}`, { suma: '0' })).status, 400);
  assert.equal((await ct('POST', `${B}/hrana/luna/${L}/plati/${ana}`, { suma: '100', zi: '2099-01-01' })).status, 400, 'nu în viitor');
  assert.equal((await ct('POST', `${B}/hrana/luna/${L}/plati/${ana}`, { suma: '100', metoda: 'bitcoin' })).status, 400);
  assert.equal((await ct('POST', `${B}/hrana/luna/${L}/plati/${ana}`, { suma: '100', metoda: 'nespecificat' })).status, 400);
  r = await ct('POST', `${B}/hrana/luna/${L}/plati/${ana}`, { suma: '500', zi: '2026-11-03', metoda: 'numerar', document: '0123', nota: 'a adus banii doamna Florica' });
  assert.equal(r.status, 201, r.text);
  assert.deepEqual([r.body.stare, r.body.platit_suma, r.body.rest], ['partial', 50000, 35000]);
  const p1 = r.body.id;
  // 🛡️ aceeași plată trimisă încă o dată imediat (dublu clic): refuzată, nimic dublat
  assert.equal((await ct('POST', `${B}/hrana/luna/${L}/plati/${ana}`, { suma: '500', zi: '2026-11-03', metoda: 'numerar', document: '0123' })).status, 409);
  r = await adm('POST', `${B}/hrana/luna/${L}/plati/${ana}`, { suma: '400', zi: '2026-11-20', metoda: 'transfer', nota: 'din contul doamnei Florica' });
  assert.deepEqual([r.body.stare, r.body.platit_suma, r.body.rest, r.body.plus], ['platit', 90000, 0, 5000], 'plătit în plus');
  r = await rec('GET', `${B}/hrana/luna/${L}`);
  a = r.body.randuri.find((x) => x.copil_id === ana);
  assert.equal(a.plati.length, 2);
  assert.deepEqual(a.plati.map((p) => [p.zi, p.suma, p.metoda_text, p.document]), [['2026-11-03', 50000, 'Numerar', '0123'], ['2026-11-20', 40000, 'Transfer bancar (OP)', '']]);
  assert.equal(a.platit, true);
  const t = r.body.totaluri;
  const i0 = r.body.randuri.find((x) => x.copil_id === ion);
  assert.deepEqual([t.incasat, t.rest, t.plus, t.platite, t.neplatite], [90000, i0.de_plata, 5000, 1, 1]);

  // ștergerea unei plăți greșite: în jurnal; redeschiderea e blocată cât sunt plăți
  assert.equal((await rec('DELETE', `${B}/hrana/plati/${p1}`)).status, 403);
  assert.equal((await admAlt('DELETE', `/api/after-school/${alt}/hrana/plati/${p1}`)).status, 404);
  assert.equal((await ct('POST', `${B}/hrana/luna/${L}/redeschide`)).status, 409);
  r = await ct('DELETE', `${B}/hrana/plati/${p1}`);
  assert.equal(r.status, 200);
  assert.deepEqual([r.body.stare, r.body.rest], ['partial', 45000]);
  const urma = log(org, 'plată ștearsă');
  assert.equal(urma.length, 1);
  assert.deepEqual(JSON.parse(urma[0].details), { luna: L, copil: ana, suma: 500, zi: '2026-11-03', metoda: 'numerar', document: '0123' });

  // pagina familiei: compoziția, plățile (fără notele interne), restul, opționalele; nimic despre alt copil
  r = await sesiune()('GET', '/api/after-school/p/tokenOptAnaxxxxxxxxxxxxxx');
  assert.equal(r.status, 200);
  const l0 = r.body.plata.luni[0];
  assert.deepEqual([l0.de_plata, l0.stare, l0.platit_suma, l0.rest], [85000, 'partial', 40000, 45000]);
  assert.deepEqual(l0.plati, [{ zi: '2026-11-20', suma: 40000, metoda_text: 'Transfer bancar (OP)', document: '' }]);
  assert.deepEqual(l0.optionale, [{ nume: 'Engleză', pret: 15000 }, { nume: 'Șah', pret: 10000 }]);
  assert.equal(l0.referinta, `${L} Ana Lazăr`);
  assert.deepEqual(r.body.optionale.ale.map((x) => [x.nume, x.pret, x.orar, x.profesor]), [['Engleză', 99900, 'Marți și joi, 16:00–16:45', 'Irina Matei']]);
  assert.deepEqual(r.body.optionale.altele.map((x) => x.nume), ['Dans'], 'celelalte, ca informație');
  const tot = JSON.stringify(r.body);
  assert.ok(!/Ion|Mureșan|Florica|copii"/.test(tot), 'nimic despre alți copii, fără notele interne și fără numărători');
  assert.ok(!('nota' in l0.plati[0]));
  r = await sesiune()('GET', '/api/after-school/p/tokenOptIonxxxxxxxxxxxxxx');
  assert.equal(r.body.plata.luni[0].plati.length, 0);
  assert.equal(r.body.plata.luni[0].stare, 'neplatit');
  assert.ok(!/Ana|Lazăr/.test(JSON.stringify(r.body)));
  void dans;
});

test('grădinița privată are opționale și programul pe copil; cea de stat nu; bifa „Plătit” de dinainte devine o plată', async () => {
  const priv = Number(run("INSERT INTO organizations (name, type, privat) VALUES ('Grădinița Albinuța', 'gradinita', 1)").lastInsertRowid);
  const stat = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița nr. 9', 'gradinita')").lastInsertRowid);
  const dir = await intra('dir@albinuta.ro', priv, 'director');
  const sec = await intra('sec@albinuta.ro', priv, 'secretariat');
  const ed = await intra('ed@albinuta.ro', priv, 'profesor');
  const dirS = await intra('dir@gr9.ro', stat, 'director');
  const gp = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Fluturașii', 'mare', 'prelungit')", priv).lastInsertRowid);
  const gs = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Ursuleții', 'mare', 'prelungit')", stat).lastInsertRowid);
  const mara = Number(run("INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, varsta, token) VALUES (?, ?, 'Mara', 'Ene', 5, 'tokenOptMaraxxxxxxxxxxxxx')", priv, gp).lastInsertRowid);
  const tudor = Number(run("INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, varsta, token) VALUES (?, ?, 'Tudor', 'Ene', 4, 'tokenOptTudorxxxxxxxxxxxx')", priv, gp).lastInsertRowid);
  const vlad = Number(run("INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, varsta, token) VALUES (?, ?, 'Vlad', 'Pop', 5, 'tokenOptVladxxxxxxxxxxxxx')", stat, gs).lastInsertRowid);
  const B = `/api/gradinita/${priv}`;
  const BS = `/api/gradinita/${stat}`;
  const L = '2026-10';
  const zile = H.zileGradinita(priv, L).zile.length;
  assert.equal((await dir('PUT', `${B}/hrana/setari`, { tarif_normal: '15', tarif_prelungit: '20', taxa_normal: '1.200', taxa_prelungit: '1.800' })).status, 200);

  // grădinița de stat: fără opționale (nici rutele, nici în calcul, nici pe pagina familiei)
  assert.equal((await dirS('GET', `${BS}/cluburi`)).status, 404);
  assert.equal((await dirS('POST', `${BS}/cluburi`, { nume: 'Engleză', pret: '100' })).status, 404);
  const strecurat = Number(run("INSERT INTO as_cluburi (org_id, nume, pret) VALUES (?, 'Strecurat', 5000)", stat).lastInsertRowid);
  run('INSERT INTO as_club_copil (club_id, copil_id) VALUES (?, ?)', strecurat, vlad);
  assert.equal((await dirS('PUT', `${BS}/hrana/setari`, { tarif_prelungit: '10' })).status, 200);
  let r = await dirS('GET', `${BS}/hrana/luna/${L}`);
  assert.equal(r.body.cluburi, undefined);
  assert.equal(r.body.randuri[0].cluburi, undefined);
  assert.equal(r.body.randuri[0].de_plata, H.zileGradinita(stat, L).zile.length * 1000, 'doar masa');
  assert.equal((await dirS('PUT', `${BS}/hrana/copii/${vlad}`, { program: 'normal', cluburi: [] })).status, 200, 'la stat se ignoră');
  assert.equal(one('SELECT COUNT(*) AS n FROM as_club_copil WHERE copil_id = ?', vlad).n, 1, 'nimic schimbat la stat');
  assert.equal((await sesiune()('GET', '/api/gradinita/p/tokenOptVladxxxxxxxxxxxxx')).body.optionale, null);

  // privată: opționalul, programul pe copil (gol = al grupei), înscrierea
  assert.equal((await sec('POST', `${B}/cluburi`, { nume: 'Dans', pret: '120' })).status, 403);
  assert.equal((await ed('GET', `${B}/cluburi`)).status, 403);
  r = await dir('POST', `${B}/cluburi`, { nume: 'Dans', pret: '120', descriere: 'Dans și ritm.', orar: 'Miercuri, 11:00', varsta: '4–6 ani' });
  assert.equal(r.status, 201, r.text);
  const dans = r.body.cluburi[0];
  r = await dir('GET', `${B}/hrana/luna/${L}`);
  assert.deepEqual(Object.keys(r.body.programe), ['normal', 'prelungit', 'saptamanal']);
  assert.equal(r.body.randuri.find((x) => x.copil_id === mara).program_grupa, 'prelungit');
  assert.equal((await dir('PUT', `${B}/hrana/copii/${mara}`, { program: 'complet' })).status, 400);
  assert.equal((await dir('PUT', `${B}/hrana/copii/${mara}`, { program: 'normal', cluburi: [dans.id], platitor: 'Ioana Ene' })).status, 200);
  assert.equal((await dir('PUT', `${B}/hrana/copii/${tudor}`, { program: '', cluburi: [] })).status, 200);
  r = await dir('GET', `${B}/hrana/luna/${L}`);
  const m = r.body.randuri.find((x) => x.copil_id === mara);
  const tu = r.body.randuri.find((x) => x.copil_id === tudor);
  assert.deepEqual([m.program, m.program_ales, m.program_text, m.taxa, m.cluburi], ['normal', 'normal', 'Program normal', 120000, 12000]);
  assert.equal(m.de_plata, 120000 + zile * 1500 + 12000);
  assert.deepEqual([tu.program, tu.program_ales, tu.taxa], ['prelungit', '', 180000], 'gol: programul grupei');
  assert.equal(tu.frati, 0, 'reducerea pentru frați e doar la after-school');
  r = await dir('GET', `${B}/hrana/luna/${L}/facturare.csv`);
  assert.ok(r.text.includes('Opțional Dans') && r.text.includes('Ioana Ene'));

  // închiderea; bifa „Plătit” de dinainte (platit_la) se citește ca o plată fără detalii, cu toată suma
  assert.equal((await dir('POST', `${B}/hrana/luna/${L}/inchide`, {})).status, 200);
  run("UPDATE gr_hrana_plata SET platit_la = '2026-10-04 09:00:00' WHERE copil_id = ? AND luna = ?", tudor, L);
  r = await sec('GET', `${B}/hrana/luna/${L}`);
  const t2 = r.body.randuri.find((x) => x.copil_id === tudor);
  assert.deepEqual([t2.stare, t2.platit_suma, t2.rest, t2.plati.length, t2.plati[0].metoda, t2.plati[0].zi], ['platit', tu.de_plata, 0, 1, 'nespecificat', '2026-10-04']);
  r = await sec('GET', `${B}/hrana/luna/${L}`);
  assert.equal(r.body.randuri.find((x) => x.copil_id === tudor).plati.length, 1, 'o singură dată');
  // ruta veche a bifei: da = o plată cu restul; nu = se șterg plățile
  assert.equal((await dir('PUT', `${B}/hrana/luna/${L}/platit/${mara}`, { platit: true })).status, 200);
  r = await dir('GET', `${B}/hrana/luna/${L}`);
  assert.equal(r.body.randuri.find((x) => x.copil_id === mara).stare, 'platit');
  assert.equal((await dir('PUT', `${B}/hrana/luna/${L}/platit/${mara}`, { platit: false })).status, 200);
  r = await dir('GET', `${B}/hrana/luna/${L}`);
  assert.equal(r.body.randuri.find((x) => x.copil_id === mara).stare, 'neplatit');
  assert.ok(one('SELECT platit_la FROM gr_hrana_plata WHERE copil_id = ? AND luna = ?', mara, L).platit_la === null);

  // pagina familiei la privată: programul, taxa, opționalul, plata veche
  r = await sesiune()('GET', '/api/gradinita/p/tokenOptMaraxxxxxxxxxxxxx');
  assert.deepEqual([r.body.plata.luni[0].program_text, r.body.plata.luni[0].optionale[0].nume], ['Program normal', 'Dans']);
  assert.deepEqual(r.body.optionale.ale.map((x) => [x.nume, x.descriere, x.varsta]), [['Dans', 'Dans și ritm.', '4–6 ani']]);
  r = await sesiune()('GET', '/api/gradinita/p/tokenOptTudorxxxxxxxxxxxx');
  assert.equal(r.body.plata.luni[0].stare, 'platit');
  assert.equal(r.body.plata.luni[0].plati[0].metoda_text, 'Fără detalii');
  assert.equal(r.body.optionale.ale.length, 0);
  assert.equal(r.body.optionale.altele[0].nume, 'Dans');
});

const log = (org, ce) => all('SELECT action, details FROM activity_log WHERE org_id = ? AND action LIKE ?', org, `%${ce}%`);
void G;
