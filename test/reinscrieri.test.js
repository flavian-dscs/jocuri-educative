'use strict';
// 🔁 Reînscrierile pentru anul școlar următor (Flavian, 01.01.2027: „da, o pornește centrul”): doar personalul de conducere
// al centrului (director / secretariat, la after-school administrator / recepție) o pornește; familia răspunde doar pentru
// copilul ei și doar până la termen; amintirea cel mult o dată pe zi; răspunsurile se șterg la 6 luni după termen.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.GRADINITA;
delete process.env.AFTER_SCHOOL;
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createApp } = require('../server/index');
const { one, all, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const G = require('../server/gradinita');
const R = require('../server/reinscrieri');
const NF = require('../server/notificari-familii');
const Produse = require('../server/produse');

let server;
let root;
const sesiune = () => {
  let cookie = '';
  return async (method, url, body) => {
    const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.9.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const buf = Buffer.from(await res.arrayBuffer());
    let json = null;
    try { json = JSON.parse(buf.toString('utf8')); } catch {}
    return { status: res.status, body: json, text: buf.toString('utf8'), headers: res.headers };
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
const familie = sesiune();
let nr = 0;
const copil = (org, gid, prenume) => {
  const token = `tokenReins${String(++nr).padStart(3, '0')}xxxxxxxxxxxxxx`;
  return { id: Number(run('INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, token) VALUES (?, ?, ?, ?, ?)', org, gid, prenume, 'Pop', token).lastInsertRowid), token };
};
// termenul: peste 10 zile, dar nu după 31 august (testul nu depinde de ziua în care rulează)
const termenPeste = (n) => [G.ziPlus(G.azi(), n), R.anUrmator().ultimaZi].sort()[0];

test.before(async () => {
  server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  root = `http://localhost:${server.address().port}`;
  Produse.seteaza('gradinita', true);
  Produse.seteaza('after_school', true);
});
test.after(() => {
  Produse.seteaza('gradinita', false);
  Produse.seteaza('after_school', false);
  server.close();
});

test('anul următor, termenul cel târziu pe 31 august, data ștergerii la 6 luni după termen', () => {
  assert.deepEqual(R.anUrmator('2027-01-01'), { an: '2027-2028', acum: '2026-2027', start: 2027, ultimaZi: '2027-08-31' });
  assert.equal(R.anUrmator('2027-08-31').an, '2027-2028');
  assert.equal(R.anUrmator('2027-09-01').an, '2028-2029', 'din septembrie, anul următor e cel de după');
  assert.equal(R.addLuni('2027-03-15', 6), '2027-09-15');
  assert.equal(R.addLuni('2027-08-31', 6), '2028-02-29', 'ultima zi a lunii, când luna e mai scurtă');
});

test('grădinița de stat: pornirea (doar conducerea), familia răspunde până la termen, amintirea o dată pe zi, eticheta la grupă', async () => {
  const org = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Reînscrieri', 'gradinita')").lastInsertRowid);
  const alta = Number(run("INSERT INTO organizations (name, type) VALUES ('Altă grădiniță', 'gradinita')").lastInsertRowid);
  const dir = await intra('dir@reins.ro', org, 'director');
  const sec = await intra('sec@reins.ro', org, 'secretariat');
  const ed = await intra('ed@reins.ro', org, 'profesor');
  const con = await intra('con@reins.ro', org, 'contabilitate');
  const dirAlta = await intra('dir@alta.ro', alta, 'director');
  const mica = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Grupa mică', 'mica', 'prelungit')", org).lastInsertRowid);
  const mare = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel) VALUES (?, 'Grupa mare', 'mare')", org).lastInsertRowid);
  run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', mica, ed.id);
  const ana = copil(org, mica, 'Ana');
  const ion = copil(org, mica, 'Ion');
  const rada = copil(org, mica, 'Rada');
  const tudor = copil(org, mare, 'Tudor');
  const U = `/api/gradinita/${org}`;
  const termen = termenPeste(10);

  // înainte de pornire: familia nu vede nimic, nu poate răspunde
  assert.equal((await familie('GET', `/api/gradinita/p/${ana.token}`)).body.reinscriere, null);
  assert.equal((await familie('POST', `/api/gradinita/p/${ana.token}/reinscriere`, { raspuns: 'ramane' })).status, 404);
  let r = await dir('GET', U);
  assert.equal(r.body.reinscrieri.stare, 'nepornita');
  assert.equal((await ed('GET', U)).body.reinscrieri, undefined, 'educatoarea nu are meniul');

  // doar directorul și secretariatul pornesc; nu cei din altă grădiniță
  for (const s of [ed, con]) {
    assert.equal((await s('GET', `${U}/reinscrieri`)).status, 403);
    assert.equal((await s('POST', `${U}/reinscrieri`, { termen })).status, 403);
  }
  assert.equal((await dirAlta('POST', `${U}/reinscrieri`, { termen })).status, 403, 'directorul altei grădinițe');
  assert.equal((await dir('POST', `${U}/reinscrieri`, { termen: G.ziPlus(G.azi(), -1) })).status, 400, 'termenul nu poate fi în trecut');
  assert.equal((await dir('POST', `${U}/reinscrieri`, { termen: `${R.anUrmator().start}-09-15` })).status, 400, 'cel târziu pe 31 august');
  assert.equal((await dir('POST', `${U}/reinscrieri`, { termen, grupe: [] })).status, 400, 'cel puțin o grupă');
  assert.equal((await dir('POST', `${U}/reinscrieri`, { termen, grupe: [mica, 999999] })).status, 400, 'grupa altcuiva');
  r = await sec('POST', `${U}/reinscrieri`, { termen, mesaj: 'Spuneți-ne până la termen, vă rugăm.', grupe: [mica] });
  assert.equal(r.status, 201, JSON.stringify(r.body));
  assert.equal(r.body.anuntati, 3, 'doar familiile din grupa mică');
  assert.equal((await dir('POST', `${U}/reinscrieri`, { termen })).status, 409, 'o singură campanie pe an');

  // 🔔 vestea a ajuns pe pagina familiei (felul „reinscriere”), nu și la grupa mare
  const vesti = (k) => all("SELECT * FROM nf_notificari WHERE familie = ? AND tip = 'reinscriere'", NF.pentruCopil(k.id));
  assert.equal(vesti(ana).length, 1);
  assert.match(vesti(ana)[0].titlu, /Reînscrieți pe Ana pentru anul școlar \d{4}–\d{4}\?/);
  assert.equal(vesti(ana)[0].ancora, 'reinscriere');
  assert.equal(vesti(tudor).length, 0);
  assert.ok(NF.preferinte(NF.pentruCopil(ana.id)).some((p) => p.id === 'reinscriere'), 'familia o poate opri la „Ce notificări primiți”');

  // familia: cardul, răspunsul, schimbarea răspunsului; cererea de tipărit doar cu datele pe care le avem
  r = await familie('GET', `/api/gradinita/p/${ana.token}`);
  const ri = r.body.reinscriere;
  assert.equal(ri.deschisa, true);
  assert.equal(ri.termen, termen);
  assert.equal(ri.raspuns, null);
  assert.deepEqual(ri.cerere, { copil: 'Ana Pop', grupa: 'Grupa mică', program: 'Program prelungit', gradinita: 'Grădinița Reînscrieri' }, 'grădinița de stat: cererea de reînscriere, fără CNP și fără adresă');
  assert.equal((await familie('GET', `/api/gradinita/p/${tudor.token}`)).body.reinscriere, null, 'grupa mare nu e în campanie');
  assert.equal((await familie('POST', `/api/gradinita/p/${tudor.token}/reinscriere`, { raspuns: 'ramane' })).status, 404);
  assert.equal((await familie('POST', `/api/gradinita/p/${ana.token}/reinscriere`, { raspuns: 'poate' })).status, 400);
  assert.equal((await familie('POST', `/api/gradinita/p/${ana.token}/reinscriere`, { raspuns: 'ramane', nota: 'CNP 5010203040506' })).status, 400, 'fără CNP în notiță');
  r = await familie('POST', `/api/gradinita/p/${ana.token}/reinscriere`, { raspuns: 'ramane', nota: 'Din septembrie, program normal.' });
  assert.equal(r.status, 201);
  assert.equal(r.body.reinscriere.raspuns, 'ramane');
  r = await familie('POST', `/api/gradinita/p/${ion.token}/reinscriere`, { raspuns: 'ramane' });
  r = await familie('POST', `/api/gradinita/p/${ion.token}/reinscriere`, { raspuns: 'pleaca', nota: 'Ne mutăm.' });
  assert.equal(r.body.reinscriere.raspuns, 'pleaca', 'răspunsul se schimbă până la termen');
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_reinscriere_raspunsuri').n, 2, 'un singur răspuns pe copil');
  // familia răspunde doar pentru copilul ei: linkul ei nu atinge alt copil, oricum ar fi scris corpul cererii
  await familie('POST', `/api/gradinita/p/${ana.token}/reinscriere`, { raspuns: 'ramane', copil_id: rada.id });
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_reinscriere_raspunsuri WHERE copil_id = ?', rada.id).n, 0);

  // centrul: tabelul pe grupe, locurile care se eliberează, CSV-ul
  r = await dir('GET', `${U}/reinscrieri`);
  assert.equal(r.status, 200);
  assert.deepEqual(r.body.total, { copii: 3, ramane: 1, pleaca: 1, fara: 1 });
  assert.equal(r.body.grupe.length, 1);
  assert.equal(r.body.grupe[0].se_elibereaza, 1);
  assert.equal(r.body.inscrieri, null, 'grădinița de stat nu are înscrierile online (SIIIR)');
  assert.equal(r.body.campanie.se_sterge_la, R.addLuni(termen, 6));
  r = await sec('GET', `${U}/reinscrieri/tabel.csv`);
  assert.equal(r.status, 200);
  assert.match(r.text, /"Ion";"Pop";"👋 Pleacă la sfârșitul anului";"Ne mutăm\."/);
  assert.match(r.text, /"Rada";"Pop";"⏳ Fără răspuns"/);
  // 👋 eticheta la „👧 Copiii” grupei (nu se șterge nimic singur)
  r = await ed('GET', `${U}/grupe/${mica}`);
  assert.equal(r.body.copii.find((k) => k.id === ion.id).reinscriere, R.ETICHETA_PLEACA);
  assert.equal(r.body.copii.find((k) => k.id === ana.id).reinscriere, null);
  assert.equal(one('SELECT activ FROM gr_copii WHERE id = ?', ion.id).activ, 1);

  // ✉️ amintirea: doar celor fără răspuns, cel mult o dată pe zi
  assert.equal((await ed('POST', `${U}/reinscrieri/aminteste`)).status, 403);
  r = await dir('POST', `${U}/reinscrieri/aminteste`);
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.familii, 1);
  assert.equal(vesti(rada).length, 2, 'Rada: vestea și amintirea');
  assert.equal(vesti(ana).length, 1, 'Ana a răspuns: fără amintire');
  assert.equal((await sec('POST', `${U}/reinscrieri/aminteste`)).status, 429, 'a doua oară azi: nu');
  assert.equal((await dir('GET', `${U}/reinscrieri`)).body.campanie.poate_aminti, false);

  // centrul notează răspunsul spus la telefon; golul îl scoate
  assert.equal((await ed('PUT', `${U}/reinscrieri/copii/${rada.id}`, { raspuns: 'ramane' })).status, 403);
  assert.equal((await dir('PUT', `${U}/reinscrieri/copii/${tudor.id}`, { raspuns: 'ramane' })).status, 404, 'copilul nu e în grupele campaniei');
  assert.equal((await sec('PUT', `${U}/reinscrieri/copii/${rada.id}`, { raspuns: 'ramane', nota: 'Spus la telefon.' })).status, 200);
  r = await dir('GET', `${U}/reinscrieri`);
  assert.equal(r.body.grupe[0].copii.find((k) => k.id === rada.id).de_centru, true);
  assert.equal((await sec('PUT', `${U}/reinscrieri/copii/${rada.id}`, { raspuns: '' })).status, 200);
  assert.equal((await dir('GET', `${U}/reinscrieri`)).body.total.fara, 1);

  // ⏰ termenul trecut: familia nu mai poate răspunde (nici amintirea nu mai pleacă); termenul prelungit redeschide
  run('UPDATE gr_reinscrieri SET termen = ?, amintire_zi = NULL WHERE org_id = ?', G.ziPlus(G.azi(), -1), org);
  r = await familie('POST', `/api/gradinita/p/${ana.token}/reinscriere`, { raspuns: 'pleaca' });
  assert.equal(r.status, 409);
  assert.match(r.body.error, /Termenul pentru răspuns a trecut/);
  assert.equal((await familie('GET', `/api/gradinita/p/${ana.token}`)).body.reinscriere.deschisa, false);
  assert.equal((await dir('POST', `${U}/reinscrieri/aminteste`)).status, 409);
  assert.equal((await dir('GET', U)).body.reinscrieri.stare, 'inchisa');
  r = await dir('PUT', `${U}/reinscrieri`, { termen: termenPeste(5) });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.anuntati, 1, 'termenul nou: doar celor fără răspuns');
  assert.equal((await familie('POST', `/api/gradinita/p/${ana.token}/reinscriere`, { raspuns: 'ramane' })).status, 201);
  // ✋ închisă mai devreme
  assert.equal((await ed('PUT', `${U}/reinscrieri`, { inchide: true })).status, 403);
  assert.equal((await dir('PUT', `${U}/reinscrieri`, { inchide: true })).status, 200);
  assert.equal((await familie('POST', `/api/gradinita/p/${ana.token}/reinscriere`, { raspuns: 'pleaca' })).status, 409);
  assert.equal((await dir('PUT', `${U}/reinscrieri`, { inchide: true })).status, 409);

  // 🗑️ „A plecat din grădiniță”: răspunsul pleacă odată cu copilul
  assert.equal((await dir('DELETE', `${U}/grupe/${mica}/copii/${ion.id}`)).status, 200);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_reinscriere_raspunsuri WHERE copil_id = ?', ion.id).n, 0);

  // 🧹 la 6 luni după termen se șterg campania și răspunsurile (nu mai devreme)
  const c = R.campanie(org);
  run('UPDATE gr_reinscrieri SET termen = ? WHERE id = ?', '2026-03-10', c.id);
  assert.equal(R.curata('2026-09-10'), 0, 'exact la 6 luni: încă nu');
  assert.equal(R.curata('2026-09-11'), 1);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_reinscriere_raspunsuri r JOIN gr_copii k ON k.id = r.copil_id WHERE k.org_id = ?', org).n, 0);
});

test('after-school și grădinița privată: toate grupele, locurile eliberate duc la lista de așteptare; cuvintele after-school-ului', async () => {
  const as = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Reînscrieri', 'after_school')").lastInsertRowid);
  const adm = await intra('adm@asreins.ro', as, 'director');
  const rec = await intra('rec@asreins.ro', as, 'secretariat');
  const anim = await intra('anim@asreins.ro', as, 'profesor');
  const g1 = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel) VALUES (?, 'Grupa CP–II', 'combinata')", as).lastInsertRowid);
  const g2 = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel) VALUES (?, 'Grupa III–IV', 'combinata')", as).lastInsertRowid);
  const mara = copil(as, g1, 'Mara');
  const luca = copil(as, g2, 'Luca');
  const U = `/api/after-school/${as}`;
  assert.equal((await anim('POST', `${U}/reinscrieri`, { termen: termenPeste(7) })).status, 403);
  // pe linkul grădiniței, copilul after-school-ului nu se găsește
  assert.equal((await familie('POST', `/api/gradinita/p/${mara.token}/reinscriere`, { raspuns: 'ramane' })).status, 404);
  let r = await rec('POST', `${U}/reinscrieri`, { termen: termenPeste(7), grupe: [g1, g2] });
  assert.equal(r.status, 201);
  assert.equal(r.body.anuntati, 2);
  assert.deepEqual(JSON.parse(R.campanie(as).grupe_json), [], 'toate grupele: și cele făcute mai târziu');
  r = await familie('GET', `/api/after-school/p/${mara.token}`);
  assert.equal(r.body.reinscriere.cerere, null, 'cererea de tipărit e doar la grădinița de stat');
  assert.equal((await familie('POST', `/api/after-school/p/${luca.token}/reinscriere`, { raspuns: 'pleaca' })).status, 201);
  r = await adm('GET', `${U}/reinscrieri`);
  assert.deepEqual(r.body.inscrieri, { asteptare: 0, deschise: 0 }, 'after-school-ul are lista de așteptare');
  assert.equal(r.body.grupe.find((x) => x.id === g2).se_elibereaza, 1);
  r = await rec('GET', `${U}/reinscrieri/tabel.csv`);
  assert.doesNotMatch(r.text, /grădiniț/i);
  // campania unui centru nu se vede la altul
  assert.equal((await adm('GET', `/api/after-school/${as}/reinscrieri`)).body.campanie.termen, termenPeste(7));
  const priv = Number(run("INSERT INTO organizations (name, type, privat) VALUES ('Grădinița Privată R', 'gradinita', 1)").lastInsertRowid);
  const dirP = await intra('dir@privr.ro', priv, 'director');
  run("INSERT INTO gr_grupe (org_id, nume, nivel) VALUES (?, 'Grupa mijlocie', 'mijlocie')", priv);
  r = await dirP('GET', `/api/gradinita/${priv}/reinscrieri`);
  assert.equal(r.body.campanie, null, 'alt centru: nepornită');
  assert.ok(r.body.inscrieri, 'grădinița privată are înscrierile online');
});

test('datele demo: o campanie în curs, cu răspunsuri amestecate, la grădinița și la after-school-ul demo', () => {
  for (const [fis, tip] of [['../server/demo-gradinita', 'gradinita'], ['../server/demo-after-school', 'after_school']]) {
    const org = require(fis).refa(null);
    const s = R.situatie({ id: org.id, tip, type: tip, privat: 0 });
    assert.ok(s.campanie?.deschisa, tip);
    assert.ok(s.total.ramane > 0 && s.total.pleaca > 0 && s.total.fara > 0, `${tip}: ${JSON.stringify(s.total)}`);
  }
});

test('ecranele: modul separat, încărcat la nevoie; textele fără „centrul” la grădiniță; confidențialitatea și manualul', () => {
  const P = path.join(__dirname, '..', 'public');
  const portal = fs.readFileSync(path.join(P, 'js/centru/portal.js'), 'utf8');
  const parinte = fs.readFileSync(path.join(P, 'js/centru/parinte.js'), 'utf8');
  assert.match(portal, /import\('\.\/reinscrieri\.js'\)/);
  assert.doesNotMatch(portal, /^import .*reinscrieri/m, 'nu intră în pornirea portalului');
  assert.match(parinte, /import\('\.\/reinscrieri\.js'\)/);
  const conf = fs.readFileSync(path.join(P, 'confidentialitate.html'), 'utf8');
  assert.match(conf, /[Rr]eînscrier/);
  assert.match(conf, /6 luni după termen/);
  const m = require('../server/manual');
  assert.ok(m.articole('gradinita').some((a) => a.id === 'gradinita-reinscrieri'));
  assert.ok(m.articole('gradinita').some((a) => a.id === 'gradinita-reinscriere-familie'));
  assert.ok(m.articole('after_school').some((a) => a.id === 'after-school-reinscrieri'));
  assert.ok(m.articole('after_school').some((a) => a.id === 'after-school-reinscriere-familie'));
});
