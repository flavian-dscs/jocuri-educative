'use strict';
// 🧾 Chitanța tipărită (grădinița privată și after-school), suma în litere, ordinea grupelor (mică → mijlocie → mare; la
// after-school după clasă), programul și opționalele în fișa copilului și emailurile înscrierilor (centrul și familia).
// Hotărârile lui Flavian din 01.01.2027 (SARCINI.md, „🗳️ Decizii Flavian”, punctele 4, 9 și 10). Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.AFTER_SCHOOL;
delete process.env.GRADINITA;
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');
const { one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const Produse = require('../server/produse');
const E = require('../server/email');
const I = require('../server/inscrieri');
const { sumaInLitere } = require('../server/suma-litere');

let server;
let root;
const sesiune = (ip = `10.31.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`) => {
  let cookie = '';
  return async (method, url, body) => {
    const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': ip }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch {}
    return { status: res.status, body: json, text };
  };
};
const intra = async (email, org, rol, nume = email) => {
  const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, nume, hashPassword('parola123')).lastInsertRowid);
  run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', org, id, rol);
  const s = sesiune();
  assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200);
  return s;
};
const trimise = [];

test.before(async () => {
  E.setTransport(async (m) => { trimise.push(m); return true; });
  server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  root = `http://localhost:${server.address().port}`;
  Produse.seteaza('after_school', true);
  Produse.seteaza('gradinita', true);
});
test.after(() => {
  E.setTransport(null);
  Produse.seteaza('after_school', false);
  Produse.seteaza('gradinita', false);
  server.close();
});

test('suma în litere, în română (lei și bani, „de”, genul)', () => {
  const cazuri = {
    0: 'zero lei', 100: 'un leu', 200: 'doi lei', 1200: 'doisprezece lei', 2100: 'douăzeci și unu de lei', 2000: 'douăzeci de lei',
    10500: 'o sută cinci lei', 11900: 'o sută nouăsprezece lei', 12000: 'o sută douăzeci de lei', 10000: 'o sută de lei', 20000: 'două sute de lei',
    65050: 'șase sute cincizeci de lei și cincizeci de bani', 65001: 'șase sute cincizeci de lei și un ban', 65002: 'șase sute cincizeci de lei și doi bani',
    100000: 'o mie de lei', 100100: 'o mie unu lei', 180000: 'o mie opt sute de lei', 200000: 'două mii de lei', 1200000: 'douăsprezece mii de lei',
    2100000: 'douăzeci și una de mii de lei', 2200000: 'douăzeci și două de mii de lei', 123456: 'o mie două sute treizeci și patru de lei și cincizeci și șase de bani',
    10000000: 'o sută de mii de lei', 100000000: 'un milion de lei',
  };
  for (const [bani, text] of Object.entries(cazuri)) assert.equal(sumaInLitere(Number(bani)), text, `${bani} bani`);
});

test('🧾 chitanța: seria centrului, numerele la rând, suma în litere, retipărirea, anularea la ștergere, rolurile', async () => {
  const org = Number(run("INSERT INTO organizations (name, type) VALUES ('Kooli After School', 'after_school')").lastInsertRowid);
  const stat = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița nr. 3', 'gradinita')").lastInsertRowid);
  const ct = await intra('ct@kas.ro', org, 'contabilitate', 'Corina Contabil');
  const adm = await intra('adm@kas.ro', org, 'director', 'Ana Director');
  const rec = await intra('rec@kas.ro', org, 'secretariat');
  const an = await intra('an@kas.ro', org, 'profesor');
  const dirStat = await intra('dir@g3.ro', stat, 'director');
  const gid = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Grupa CP', 'combinata', 'normal')", org).lastInsertRowid);
  const ana = Number(run("INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, token, clasa) VALUES (?, ?, 'Ana', 'Lazăr', 'tokenChitAnaxxxxxxxxxxxxx', 0)", org, gid).lastInsertRowid);
  const B = `/api/after-school/${org}`;
  const L = '2026-11';
  assert.equal((await ct('PUT', `${B}/hrana/setari`, { taxa_normal: '650,50', tarif_normal: '', taxa_prelungit: '400', taxa_saptamanal: '300', report: 'niciuna' })).status, 200);
  assert.equal((await ct('POST', `${B}/hrana/luna/${L}/inchide`, {})).status, 200);
  let r = await ct('GET', `${B}/hrana/luna/${L}`);
  assert.equal(r.body.chitante.serie, 'KAS', 'seria implicită: inițialele centrului');
  assert.equal(r.body.chitante.urmator, 1);
  r = await ct('POST', `${B}/hrana/luna/${L}/plati/${ana}`, { suma: '650,50', zi: '2026-12-02', metoda: 'numerar' });
  assert.equal(r.status, 201, r.text);
  const p1 = r.body.id;

  // emiterea: numai cine trece plățile; recepția o vede după emitere; animatorul nu
  assert.equal((await rec('POST', `${B}/hrana/plati/${p1}/chitanta`)).status, 403);
  assert.equal((await rec('GET', `${B}/hrana/plati/${p1}/chitanta`)).status, 404, 'încă nu are chitanță');
  r = await ct('POST', `${B}/hrana/plati/${p1}/chitanta`);
  assert.equal(r.status, 201, r.text);
  const c1 = r.body;
  assert.deepEqual([c1.serie, c1.nr, c1.suma, c1.zi, c1.metoda_text], ['KAS', 1, 65050, '2026-12-02', 'Numerar']);
  assert.equal(c1.suma_litere, 'șase sute cincizeci de lei și cincizeci de bani');
  assert.equal(c1.centru, 'Kooli After School');
  assert.equal(c1.de_la, 'familia copilului Ana Lazăr');
  assert.equal(c1.reprezentand, 'plata pentru luna noiembrie 2026, copilul: Ana Lazăr (Grupa CP)');
  assert.equal(c1.primit_de, 'Corina Contabil', 'cine a trecut plata');
  assert.equal(one('SELECT document FROM gr_plati WHERE id = ?', p1).document, 'KAS 1', 'numărul ajunge la plată (îl vede și familia)');
  r = await ct('POST', `${B}/hrana/plati/${p1}/chitanta`);
  assert.equal(r.status, 200, 'a doua oară: aceeași chitanță, fără număr nou');
  assert.equal(r.body.nr, 1);
  r = await rec('GET', `${B}/hrana/plati/${p1}/chitanta`);
  assert.equal(r.status, 200);
  assert.equal(r.body.nr, 1);
  assert.equal((await an('GET', `${B}/hrana/plati/${p1}/chitanta`)).status, 403);
  r = await ct('GET', `${B}/hrana/luna/${L}`);
  assert.deepEqual(r.body.randuri[0].plati[0].chitanta, { serie: 'KAS', nr: 1 });
  r = await sesiune()('GET', '/api/after-school/p/tokenChitAnaxxxxxxxxxxxxx');
  assert.equal(r.body.plata.luni[0].plati[0].document, 'KAS 1', 'familia vede numărul chitanței');

  // setările: seria, datele centrului, primul număr (validate); doar directorul și contabilitatea
  assert.equal((await rec('PUT', `${B}/hrana/chitante/setari`, { serie: 'X' })).status, 403);
  assert.equal((await adm('PUT', `${B}/hrana/chitante/setari`, { serie: 'Ș 1' })).status, 400);
  assert.equal((await adm('PUT', `${B}/hrana/chitante/setari`, { serie: 'AS', cui: 'abc' })).status, 400);
  r = await adm('PUT', `${B}/hrana/chitante/setari`, { serie: 'as', denumire: 'Kooli Educație SRL', cui: 'RO 123456', sediu: 'Iași, str. Florilor nr. 1', start: '100' });
  assert.equal(r.status, 200, r.text);
  assert.deepEqual([r.body.chitante.serie, r.body.chitante.cui, r.body.chitante.urmator], ['AS', 'RO123456', 100]);
  r = await ct('POST', `${B}/hrana/luna/${L}/plati/${ana}`, { suma: '10', zi: '2026-12-03', metoda: 'card', document: 'F-77' });
  const p2 = r.body.id;
  r = await ct('POST', `${B}/hrana/plati/${p2}/chitanta`);
  assert.deepEqual([r.body.serie, r.body.nr, r.body.centru, r.body.cui, r.body.sediu, r.body.suma_litere, r.body.metoda_text], ['AS', 100, 'Kooli Educație SRL', 'RO123456', 'Iași, str. Florilor nr. 1', 'zece lei', 'Card']);
  assert.equal(one('SELECT document FROM gr_plati WHERE id = ?', p2).document, 'F-77', 'un număr scris de om rămâne');
  // prima chitanță păstrează datele de la emitere
  assert.equal((await ct('GET', `${B}/hrana/plati/${p1}/chitanta`)).body.centru, 'Kooli After School');

  // plata ștearsă: chitanța se anulează, numărul rămâne folosit
  assert.equal((await ct('DELETE', `${B}/hrana/plati/${p2}`)).status, 200);
  assert.ok(one("SELECT anulata_la FROM gr_chitante WHERE serie = 'AS' AND nr = 100").anulata_la);
  r = await ct('POST', `${B}/hrana/luna/${L}/plati/${ana}`, { suma: '10', zi: '2026-12-03', metoda: 'numerar' });
  r = await ct('POST', `${B}/hrana/plati/${r.body.id}/chitanta`);
  assert.equal(r.body.nr, 101, 'numărul anulat nu se refolosește');

  // alt centru nu vede; grădinița de stat nu are chitanțe
  const altOrg = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Alt', 'after_school')").lastInsertRowid);
  const admAlt = await intra('adm@alt.ro', altOrg, 'director');
  assert.equal((await admAlt('GET', `/api/after-school/${altOrg}/hrana/plati/${p1}/chitanta`)).status, 404);
  assert.equal((await admAlt('POST', `/api/after-school/${altOrg}/hrana/plati/${p1}/chitanta`)).status, 404);
  assert.equal((await dirStat('PUT', `/api/gradinita/${stat}/hrana/chitante/setari`, { serie: 'G' })).status, 404);
  assert.ok(one("SELECT id FROM activity_log WHERE org_id = ? AND action LIKE '%chitanță emisă%'", org), 'în jurnal');
});

test('grupele: mică → mijlocie → mare; la after-school după clasă; programul și opționalele în fișa copilului', async () => {
  const gr = Number(run("INSERT INTO organizations (name, type, privat) VALUES ('Grădinița Ursuleț', 'gradinita', 1)").lastInsertRowid);
  const dir = await intra('dir@urs.ro', gr, 'director');
  for (const [nume, nivel] of [['Albinuțele', 'mare'], ['Buburuzele', 'mica'], ['Fluturașii', 'mijlocie'], ['Ariciul', 'mica']]) run('INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, ?, ?, ?)', gr, nume, nivel, 'normal');
  let r = await dir('GET', `/api/gradinita/${gr}`);
  assert.deepEqual(r.body.grupe.map((x) => x.nume), ['Ariciul', 'Buburuzele', 'Fluturașii', 'Albinuțele']);
  assert.deepEqual(r.body.toate_grupele.map((x) => x.nume), ['Ariciul', 'Buburuzele', 'Fluturașii', 'Albinuțele']);

  const as = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Clase', 'after_school')").lastInsertRowid);
  const adm = await intra('adm@clase.ro', as, 'director');
  const an = await intra('an@clase.ro', as, 'profesor');
  const g = {};
  for (const [nume, clasa] of [['A Mari', 4], ['B Mici', 0], ['C Mijloc', 2]]) {
    g[nume] = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, ?, 'mijlocie', 'normal')", as, nume).lastInsertRowid);
    run('INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, token, clasa) VALUES (?, ?, ?, ?, ?, ?)', as, g[nume], `Copil${clasa}`, 'Test', `tokenOrdine${clasa}xxxxxxxxxxxxx`, clasa);
  }
  r = await adm('GET', `/api/after-school/${as}`);
  assert.deepEqual(r.body.grupe.map((x) => x.nume), ['B Mici', 'C Mijloc', 'A Mari'], 'CP, a II-a, a IV-a');

  // 📚 fișa copilului: programul și opționalele (doar numele), și pentru animator
  const copil = one("SELECT id FROM gr_copii WHERE token = 'tokenOrdine0xxxxxxxxxxxxx'").id;
  const club = Number(run("INSERT INTO as_cluburi (org_id, nume, pret) VALUES (?, 'Engleză', 15000)", as).lastInsertRowid);
  run('INSERT INTO as_club_copil (club_id, copil_id) VALUES (?, ?)', club, copil);
  run("INSERT INTO gr_hrana_copil (copil_id, program) VALUES (?, 'scurt')", copil);
  run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, (SELECT id FROM users WHERE email = ?))', g['B Mici'], 'an@clase.ro');
  r = await an('GET', `/api/after-school/${as}/grupe/${g['B Mici']}`);
  assert.equal(r.status, 200, r.text);
  const c = r.body.copii.find((x) => x.id === copil);
  assert.deepEqual([c.program_text, c.optionale], ['Program scurt', ['Engleză']]);
  assert.ok(!('pret' in c) && !JSON.stringify(c).includes('15000'), 'fără prețuri');
  // grădinița de stat: nimic din acestea
  const st = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița nr. 4', 'gradinita')").lastInsertRowid);
  const dst = await intra('dir@g4.ro', st, 'director');
  const gst = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Mica', 'mica', 'normal')", st).lastInsertRowid);
  run("INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, token, varsta) VALUES (?, ?, 'Ion', 'Pop', 'tokenStatxxxxxxxxxxxxxxxx', 4)", st, gst);
  r = await dst('GET', `/api/gradinita/${st}/grupe/${gst}`);
  assert.ok(!('optionale' in r.body.copii[0]));
});

test('✉️ înscrierile: email la centru (fără datele familiei) și la familie (confirmarea, starea nouă, mesajul); nimic la demo', async () => {
  const org = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Mail', 'after_school')").lastInsertRowid);
  const adm = await intra('adm@mail.ro', org, 'director');
  await intra('rec@mail.ro', org, 'secretariat');
  await intra('an@mail.ro', org, 'profesor');
  const r0 = await adm('PUT', `/api/after-school/${org}/inscrieri/setari`, { pornit: true });
  const cod = r0.body.setari.cod;
  const luna = I.luniInainte(2)[1];
  trimise.length = 0;
  let r = await sesiune()('POST', `/api/after-school/inscriere/${cod}`, { jeton: I.jeton(Date.now() - 10_000), prenume: 'Maia', nume: 'Stan', clasa: 1, scoala: 'Școala nr. 2', program: 'complet', luna_start: luna, parinte: 'Ilinca Stan', telefon: '0722111222', email: 'ilinca@exemplu.ro', acord: true });
  assert.equal(r.status, 201, r.text);
  const codCerere = r.body.cod;
  await new Promise((x) => setTimeout(x, 30));
  const laCentru = trimise.filter((m) => m.to !== 'ilinca@exemplu.ro');
  assert.deepEqual(laCentru.map((m) => m.to).sort(), ['adm@mail.ro', 'rec@mail.ro'], 'directorul și recepția, nu animatorul');
  assert.match(laCentru[0].html, /Maia/);
  assert.ok(!/0722111222|ilinca@exemplu|Ilinca/.test(laCentru[0].html + laCentru[0].text), 'fără datele de contact ale familiei');
  const conf = trimise.find((m) => m.to === 'ilinca@exemplu.ro');
  assert.ok(conf.html.includes(codCerere) && conf.text.includes(`/after-school/inscriere/stare/${codCerere}`), 'codul și linkul stării');

  trimise.length = 0;
  const id = one('SELECT id FROM gr_inscrieri WHERE cod = ?', codCerere).id;
  assert.equal((await adm('PUT', `/api/after-school/${org}/inscrieri/${id}`, { nota: 'doar o notă internă' })).status, 200);
  await new Promise((x) => setTimeout(x, 30));
  assert.equal(trimise.length, 0, 'o notiță internă nu pleacă la familie');
  assert.equal((await adm('PUT', `/api/after-school/${org}/inscrieri/${id}`, { stare: 'asteptare', mesaj_centru: 'Vă sunăm în martie.' })).status, 200);
  await new Promise((x) => setTimeout(x, 30));
  assert.equal(trimise.length, 1, 'o stare nouă și un mesaj: un singur email');
  assert.equal(trimise[0].to, 'ilinca@exemplu.ro');
  assert.match(trimise[0].html, /lista de așteptare/);
  assert.match(trimise[0].html, /Vă sunăm în martie\./);
  assert.ok(!/doar o notă internă/.test(trimise[0].html), 'notițele interne nu ajung la familie');

  // grădinița privată: „grădinița”, nu „centrul”; demo: niciun email
  const pr = Number(run("INSERT INTO organizations (name, type, privat) VALUES ('Grădinița Mail', 'gradinita', 1)").lastInsertRowid);
  const dpr = await intra('dir@gmail-test.ro', pr, 'director');
  const codPr = (await dpr('PUT', `/api/gradinita/${pr}/inscrieri/setari`, { pornit: true })).body.setari.cod;
  trimise.length = 0;
  r = await sesiune()('POST', `/api/gradinita/inscriere/${codPr}`, { jeton: I.jeton(Date.now() - 10_000), prenume: 'Dan', nume: 'Ene', varsta: 4, luna_start: luna, parinte: 'Ana Ene', email: 'ana.ene@exemplu.ro', acord: true });
  assert.equal(r.status, 201, r.text);
  await new Promise((x) => setTimeout(x, 30));
  const f = trimise.find((m) => m.to === 'ana.ene@exemplu.ro');
  assert.match(f.html, /Grădinița vă contactează/);
  run('UPDATE organizations SET demo = 1 WHERE id = ?', pr);
  trimise.length = 0;
  r = await sesiune()('POST', `/api/gradinita/inscriere/${codPr}`, { jeton: I.jeton(Date.now() - 10_000), prenume: 'Eva', nume: 'Ene', varsta: 4, luna_start: luna, parinte: 'Ana Ene', email: 'ana.ene@exemplu.ro', acord: true });
  assert.equal(r.status, 201);
  await new Promise((x) => setTimeout(x, 30));
  assert.equal(trimise.length, 0, 'demo: niciun email');
});

test('🧾 paginile: chitanța de tipărit, confirmările din „Anul grupei”, formulele fără genitiv, „✉️ Către educatoare” sus', () => {
  const P = path.join(__dirname, '..', 'public');
  const plata = fs.readFileSync(path.join(P, 'js/centru/plata.js'), 'utf8');
  assert.match(plata, /function chitantaTipar/);
  assert.match(plata, /Exemplarul pentru familie/);
  const an = fs.readFileSync(path.join(P, 'js/centru/an-grupa.js'), 'utf8');
  assert.ok((an.match(/confirm\(/g) || []).length >= 2, '„✓ Am terminat” și „✕” cer confirmare');
  const parinte = fs.readFileSync(path.join(P, 'js/centru/parinte.js'), 'utf8');
  assert.ok(!/Pagina lui \$\{/.test(parinte));
  const corp = parinte.slice(parinte.indexOf("h('main', { class: 'g-pagina' }"));
  assert.ok(corp.indexOf("cuId('cereri'") < corp.indexOf('notificariFamilie('), '„✉️ Către educatoare” e primul card');
  const portal = fs.readFileSync(path.join(P, 'js/centru/portal.js'), 'utf8');
  assert.ok(!/Scoateți-l pe|Alergiile lui|Pagina părinților lui/.test(portal));
  assert.match(portal, /g-cereri-noi/);
  for (const s of [plata, an, parinte, portal, fs.readFileSync(path.join(__dirname, '..', 'server', 'suma-litere.js'), 'utf8')]) assert.ok(!/[şţŞŢ]/.test(s), 'fără sedile');
});
