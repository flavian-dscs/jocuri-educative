'use strict';
// 📦 Copiii plecați din grădiniță: observațiile, fișele și ciornele se păstrează până după anul școlar următor plecării și se
// șterg doar după ce familia și grădinița au fost anunțate (cu 45 de zile înainte, ștergerea la cel puțin 30 de zile după
// anunț). Arhiva .zip pentru familie (doar ce e despre copilul ei) și pentru director; restul datelor pleacă la plecare.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
process.env.ALBUM_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'pastrare-test-'));
delete process.env.GRADINITA;
delete process.env.AFTER_SCHOOL;
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');
const { one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const G = require('../server/gradinita');
const PS = require('../server/gradinita-pastrare');
const E = require('../server/email');
const { citesteZip } = require('../server/office');
const Produse = require('../server/produse');

let server;
let root;
const sesiune = () => {
  let cookie = '';
  return async (method, url, body) => {
    const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.8.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const buf = Buffer.from(await res.arrayBuffer());
    let json = null;
    try { json = JSON.parse(buf.toString('utf8')); } catch {}
    return { status: res.status, body: json, buf, headers: res.headers };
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
  const token = `tokenPastr${String(++nr).padStart(3, '0')}xxxxxxxxxxxxxx`;
  return { id: Number(run('INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, token) VALUES (?, ?, ?, ?, ?)', org, gid, prenume, 'Popa', token).lastInsertRowid), token };
};
const zip = async (buf) => { const z = citesteZip(buf); return async (n) => (await z.date(n))?.toString('utf8') ?? null; };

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
  E.setTransport(null);
  server.close();
  fs.rmSync(process.env.ALBUM_DIR, { recursive: true, force: true });
});

test('data ștergerii: 1 septembrie de după anul școlar următor plecării; anunțul o poate muta', () => {
  assert.equal(PS.stergeDupa('2027-06-15'), '2028-09-01', 'plecat în iunie: anul următor se termină pe 31.08.2028');
  assert.equal(PS.stergeDupa('2027-08-31'), '2028-09-01');
  assert.equal(PS.stergeDupa('2027-09-01'), '2029-09-01', 'din septembrie e alt an școlar');
  assert.equal(PS.stergeDupa('2027-12-20'), '2029-09-01');
  assert.equal(PS.dataStergerii({ sterge_dupa: '2028-09-01', aviz_la: null }), '2028-09-01');
  assert.equal(PS.dataStergerii({ sterge_dupa: '2028-09-01', aviz_la: '2028-07-18' }), '2028-09-01');
  assert.equal(PS.dataStergerii({ sterge_dupa: '2028-09-01', aviz_la: '2028-08-25' }), '2028-09-24', 'anunțul târziu mută data: cel puțin 30 de zile');
});

test('plecarea: arhiva păstrată, restul șters, linkul arată doar arhiva, anunțul și ștergerea doar după 30 de zile', async () => {
  const org = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Arhiva', 'gradinita')").lastInsertRowid);
  const dir = await intra('dir@arhiva.ro', org, 'director');
  const sec = await intra('sec@arhiva.ro', org, 'secretariat');
  const ed = await intra('ed@arhiva.ro', org, 'profesor');
  const gr = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel) VALUES (?, 'Grupa mare', 'mare')", org).lastInsertRowid);
  run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', gr, ed.id);
  const ana = copil(org, gr, 'Ana');
  const ion = copil(org, gr, 'Ion');
  const fara = copil(org, gr, 'Rada');
  const U = `/api/gradinita/${org}`;

  // observații (una doar despre Ana, una despre Ana și Ion), fișa și ciorna Anei; prezența și o cerere
  let r = await ed('POST', `${U}/grupe/${gr}/observatii`, { text: 'Ana a numărat singură până la 20.', domenii: ['E'], copii: [ana.id] });
  assert.equal(r.status, 201, JSON.stringify(r.body));
  const oSinga = r.body.observatie.id;
  const oDoi = (await ed('POST', `${U}/grupe/${gr}/observatii`, { text: 'Ana și Ion au construit podul împreună.', domenii: ['B'], copii: [ana.id, ion.id] })).body.observatie.id;
  r = await ed('PUT', `${U}/grupe/${gr}/copii/${ana.id}/fisa/initiala`, { niveluri: { A1: 'A', D1: 'D' }, concluzii: 'Se adaptează ușor.' });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  run("INSERT INTO gr_raport_ciorna (copil_id, an, sectiuni) VALUES (?, '2026-2027', ?)", ana.id, JSON.stringify([{ cheie: 'final', titlu: 'Observații, aprecieri și recomandări', text: 'Ana este pregătită pentru școală.' }]));
  run("INSERT INTO gr_prezenta (copil_id, zi, prezent) VALUES (?, '2026-12-01', 1)", ana.id);
  run("INSERT INTO gr_alergii (copil_id, alergeni) VALUES (?, 'lapte')", ana.id);
  run("INSERT INTO nf_email (familie, email, link, confirmat_la) VALUES (?, 'mama.ana@exemplu.ro', 'x', datetime('now'))", `c:${ana.id}`);

  // un copil fără observații, fișe sau ciorne se șterge de tot, ca înainte
  r = await sec('DELETE', `${U}/grupe/${gr}/copii/${fara.id}`);
  assert.equal(r.status, 200);
  assert.equal(r.body.sters, true);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_copii WHERE id = ?', fara.id).n, 0);

  // Ana pleacă: se păstrează doar observațiile, fișa, ciorna; restul pleacă pe loc
  r = await sec('DELETE', `${U}/grupe/${gr}/copii/${ana.id}`);
  assert.equal(r.status, 200);
  assert.equal(r.body.sters, false);
  const dupa = PS.stergeDupa(G.azi());
  assert.equal(r.body.sterge_la, dupa);
  assert.match(r.body.mesaj, /📦 Copiii plecați/);
  assert.equal(one('SELECT activ FROM gr_copii WHERE id = ?', ana.id).activ, 0);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_prezenta WHERE copil_id = ?', ana.id).n, 0, 'prezența se șterge');
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_alergii WHERE copil_id = ?', ana.id).n, 0, 'alergiile se șterg');
  assert.equal(one('SELECT COUNT(*) AS n FROM nf_email WHERE familie = ?', `c:${ana.id}`).n, 0, 'notificările familiei se opresc');
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_fisa WHERE copil_id = ?', ana.id).n, 1, 'fișa rămâne');
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_observatie_copii WHERE copil_id = ?', ana.id).n, 2);
  assert.equal(one('SELECT email FROM gr_plecati WHERE copil_id = ?', ana.id).email, 'mama.ana@exemplu.ro', 'adresa pentru anunț');
  // în portal, Ana nu mai e în grupă
  r = await ed('GET', `${U}/grupe/${gr}`);
  assert.ok(!r.body.copii.some((c) => c.id === ana.id));
  r = await ed('GET', `${U}/grupe/${gr}/observatii`);
  assert.ok(!r.body.copii.some((c) => c.id === ana.id));

  // linkul familiei: doar pagina arhivei, cu data ștergerii
  r = await familie('GET', `/api/gradinita/p/${ana.token}`);
  assert.equal(r.status, 200);
  assert.equal(r.body.plecat.prenume, 'Ana');
  assert.equal(r.body.plecat.sterge_la, dupa);
  assert.equal(r.body.plecat.observatii, 1, 'familia: doar observația scrisă numai despre Ana');
  assert.equal(r.body.plecat.fise, 1);
  assert.equal(r.body.copil, undefined, 'nimic din pagina obișnuită');
  assert.equal((await familie('POST', `/api/gradinita/p/${ana.token}/cereri`, { tip: 'alta', text: 'O întrebare' })).status, 404, 'fără cereri după plecare');
  assert.equal((await familie('GET', `/api/gradinita/p/${ana.token}/album`)).status, 404);
  r = await familie('GET', `/api/gradinita/p/${ana.token}/arhiva`);
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('content-type'), 'application/zip');
  assert.match(r.headers.get('content-disposition'), /arhiva-ana-popa\.zip/);
  let z = await zip(r.buf);
  const html = await z('arhiva.html');
  assert.match(html, /Arhiva lui Ana Popa/);
  assert.match(html, /a numărat singură până la 20/);
  assert.ok(!html.includes('podul împreună'), 'observația cu alt copil nu intră în arhiva familiei');
  assert.match(html, /Se adaptează ușor/);
  assert.match(html, /pregătită pentru școală/);
  const date = JSON.parse(await z('date.json'));
  assert.equal(date.fise[0].indicatori.length, 2);
  assert.equal((await familie('GET', `/api/gradinita/p/${ion.token}/arhiva`)).status, 404, 'Ion e încă în grupă: nu are arhivă');

  // directorul: lista și arhiva (cu toate observațiile); secretariatul și educatoarea nu
  assert.equal((await sec('GET', `${U}/plecati`)).status, 403);
  assert.equal((await ed('GET', `${U}/plecati`)).status, 403);
  assert.equal((await dir('GET', U)).body.plecati, 1, 'meniul directorului: Copiii plecați (1)');
  assert.equal((await sec('GET', U)).body.plecati, undefined);
  r = await dir('GET', `${U}/plecati`);
  assert.equal(r.body.copii.length, 1);
  assert.deepEqual({ ...r.body.copii[0], plecat_la: undefined }, { id: ana.id, prenume: 'Ana', nume: 'Popa', grupa: 'Grupa mare', plecat_la: undefined, sterge_la: dupa, anuntat_la: null, email_familie: true, email_trimis: false, observatii: 2, fise: 1, ciorne: 1, incidente: 0 });
  z = await zip((await dir('GET', `${U}/plecati/${ana.id}/arhiva`)).buf);
  assert.match(await z('arhiva.html'), /podul împreună/, 'grădinița are toate observațiile');
  r = await dir('GET', `${U}/plecati/arhiva`);
  assert.equal(r.status, 200);
  z = await zip(r.buf);
  assert.ok(await z(`ana-popa-${ana.id}/arhiva.html`));

  // anunțul: nu mai devreme de 45 de zile înainte; emailul la familie și la director
  const trimise = [];
  E.setTransport(async (m) => { trimise.push(m); return true; });
  assert.equal(await PS.avizeaza({ zi: G.ziPlus(dupa, -46) }), 0);
  assert.equal(PS.stergeExpirate({ zi: G.ziPlus(dupa, 400) }), 0, 'fără anunț, nimic nu se șterge, oricât ar trece');
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_copii WHERE id = ?', ana.id).n, 1);
  const ziAviz = G.ziPlus(dupa, -10); // anunțul a plecat târziu (de exemplu, serverul a stat oprit)
  assert.equal(await PS.avizeaza({ zi: ziAviz }), 1);
  assert.equal(await PS.avizeaza({ zi: ziAviz }), 0, 'o singură dată');
  assert.deepEqual(trimise.map((m) => m.to).sort(), ['dir@arhiva.ro', 'mama.ana@exemplu.ro']);
  const laFamilie = trimise.find((m) => m.to === 'mama.ana@exemplu.ro');
  assert.match(laFamilie.html, new RegExp(`/gradinita/p/${ana.token}`));
  assert.ok(!laFamilie.html.includes('numărat'), 'emailul nu conține observațiile');
  const laDir = trimise.find((m) => m.to === 'dir@arhiva.ro');
  assert.match(laDir.html, /Ana Popa/);
  r = await dir('GET', `${U}/plecati`);
  assert.equal(r.body.copii[0].anuntat_la, ziAviz);
  assert.equal(r.body.copii[0].email_trimis, true);
  assert.equal(r.body.copii[0].sterge_la, G.ziPlus(ziAviz, 30), 'data s-a mutat la 30 de zile după anunț');
  assert.equal((await familie('GET', `/api/gradinita/p/${ana.token}`)).body.plecat.sterge_la, G.ziPlus(ziAviz, 30));

  // ștergerea: nu la data calculată (anunțul are doar 10 zile), ci la 30 de zile după anunț
  assert.equal(PS.stergeExpirate({ zi: dupa }), 0);
  assert.equal(PS.stergeExpirate({ zi: G.ziPlus(ziAviz, 29) }), 0);
  assert.equal(PS.stergeExpirate({ zi: G.ziPlus(ziAviz, 30) }), 1);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_copii WHERE id = ?', ana.id).n, 0);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_fisa WHERE copil_id = ?', ana.id).n, 0);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_observatii WHERE id = ?', oSinga).n, 0, 'observația doar despre Ana pleacă și ea');
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_observatii WHERE id = ?', oDoi).n, 1, 'observația cu Ion rămâne (e și a lui)');
  assert.equal((await familie('GET', `/api/gradinita/p/${ana.token}`)).status, 404);
  assert.equal((await dir('GET', U)).body.plecati, 0);

  // „🗑️ Șterge acum” (directorul, de exemplu la cererea familiei)
  await ed('POST', `${U}/grupe/${gr}/observatii`, { text: 'Ion a desenat familia.', domenii: ['C'], copii: [ion.id] });
  assert.equal((await sec('DELETE', `${U}/grupe/${gr}/copii/${ion.id}`)).body.sters, false);
  assert.equal((await sec('DELETE', `${U}/plecati/${ion.id}`)).status, 403);
  assert.equal((await dir('DELETE', `${U}/plecati/${ion.id}`)).status, 200);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_copii WHERE id = ?', ion.id).n, 0);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_observatii WHERE grupa_id = ?', gr).n, 0, 'nicio observație rămasă fără copil');
  assert.equal((await dir('GET', `${U}/plecati/arhiva`)).status, 404);
});

test('after-school: copilul plecat se șterge de tot (nu are observații); pagina copiilor plecați nu există', async () => {
  const org = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Arhiva', 'after_school')").lastInsertRowid);
  const adm = await intra('adm@as-arhiva.ro', org, 'director');
  const gr = Number(run("INSERT INTO gr_grupe (org_id, nume) VALUES (?, 'Grupa I')", org).lastInsertRowid);
  const c = copil(org, gr, 'Matei');
  const r = await adm('DELETE', `/api/after-school/${org}/grupe/${gr}/copii/${c.id}`);
  assert.equal(r.status, 200);
  assert.equal(r.body.sters, true);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_copii WHERE id = ?', c.id).n, 0);
  assert.equal((await adm('GET', `/api/after-school/${org}/plecati`)).status, 404);
  assert.equal((await adm('GET', `/api/after-school/${org}`)).body.plecati, undefined);
});

test('demo: un copil plecat, cu arhiva lui', async () => {
  const { ensureSuperadmin } = require('../server/index');
  ensureSuperadmin();
  const admin = sesiune();
  assert.equal((await admin('POST', '/api/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' })).status, 200);
  const r = await admin('POST', '/api/gradinita/demo');
  assert.equal(r.status, 200);
  const d = await admin('GET', `/api/gradinita/${r.body.org.id}/plecati`);
  assert.equal(d.status, 200);
  assert.equal(d.body.copii.length, 1);
  assert.equal(d.body.copii[0].prenume, 'Horia');
  assert.ok(d.body.copii[0].observatii >= 2 && d.body.copii[0].fise === 1);
});
