'use strict';
// 🏫 Gratuitatea pentru școli: lista școlilor (județ → localitate → școală), „Încercați gratuit” (oprit în teste),
// 45 de zile, lanțul de invitații până la 6 învățători pe școală (cod SIIIR), alertele pentru echipă, mementourile.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const zlib = require('node:zlib');

// o listă mică, doar pentru test (școli inventate)
const LISTA = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'scoli-')), 'scoli.json.gz');
fs.writeFileSync(LISTA, zlib.gzipSync(JSON.stringify({ actualizata: '2026-09-15', scoli: [
  { c: '1000000001', n: 'Școala Gimnazială de Test nr. 1', j: 'Vâlcea', l: 'Râmnicu Vâlcea', s: 'PJ' },
  { c: '1000000002', n: 'Școala Primară de Test Valea', j: 'Vâlcea', l: 'Valea Mare', s: 'AR', p: '1000000001', pn: 'Școala Gimnazială de Test nr. 1' },
  { c: '1000000003', n: 'Școala Gimnazială de Test Ilfov', j: 'Ilfov', l: 'Voluntari', s: 'PJ' },
] })));
process.env.SCOLI_FISIER = LISTA;
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, all, run } = require('../server/db');
const E = require('../server/email');
const S = require('../server/scoli');

test('gratuitatea pentru școli: înscriere, invitația colegului, limite și mementouri', async () => {
  ensureSuperadmin();
  const trimise = [];
  E.setTransport(async (m) => (trimise.push(m), true));
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api' + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.0.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json().catch(() => null) };
    };
  };
  try {
    const a = sesiune();
    // lista școlilor
    const cfg = (await a('GET', '/scoli/config')).body;
    assert.equal(cfg.judete.length, 42);
    assert.equal(cfg.lista, true);
    assert.deepEqual([cfg.zile, cfg.invatatori, cfg.elevi, cfg.elevi_pe_invatator], [45, 6, 60, 30]);
    assert.deepEqual((await a('GET', '/scoli/localitati?judet=Vâlcea')).body.localitati.map((l) => l.nume), ['Râmnicu Vâlcea', 'Valea Mare']);
    const sv = (await a('GET', '/scoli?judet=Vâlcea')).body.scoli;
    assert.deepEqual(sv.map((s) => s.statut), ['PJ', 'AR'], 'întâi PJ, apoi arondatele');
    assert.equal(sv[1].pj, 'Școala Gimnazială de Test nr. 1');
    assert.equal((await a('GET', '/scoli?judet=Vâlcea&q=valea')).body.scoli.length, 1, 'caută fără diacritice');

    // perioada de test: înscrierea e oprită
    const date = { judet: 'Vâlcea', cod: '1000000002', nume: 'Ana Pop', functie: 'invatator', email: 'ana@scoala.ro', telefon: '0722 123 456', parola: 'parola123', acord: true };
    delete process.env.SCOLI_GRATUIT;
    assert.equal(cfg.pornit, false);
    assert.equal((await a('POST', '/inscriere-scoala', date)).status, 403);

    // după lansare
    process.env.SCOLI_GRATUIT = 'da';
    assert.equal((await a('POST', '/inscriere-scoala', { ...date, telefon: '123' })).status, 400, 'telefon greșit');
    assert.equal((await a('POST', '/inscriere-scoala', { ...date, judet: 'Ilfov' })).status, 400, 'școala nu e în județul ales');
    const r = await a('POST', '/inscriere-scoala', date);
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const org = one('SELECT * FROM organizations WHERE id = ?', r.body.orgId);
    assert.equal(org.name, 'Școala Primară de Test Valea');
    assert.deepEqual([org.siiir, org.siiir_pj, org.county, org.city, org.phone], ['1000000002', '1000000001', 'Vâlcea', 'Valea Mare', '0722123456']);
    const lic = one('SELECT * FROM licenses WHERE org_id = ?', org.id);
    assert.deepEqual([lic.plan, lic.max_teachers, lic.max_students], ['demo', 6, 60]);
    assert.equal(Math.round((Date.parse(lic.ends_on) - Date.parse(lic.starts_on)) / 864e5) + 1, 45, '45 de zile, azi inclusiv');
    const eu = (await a('GET', '/auth/me')).body;
    assert.equal(eu.user.email, 'ana@scoala.ro');
    assert.equal(eu.orgs[0].role, 'director', 'cel care face contul e administratorul școlii');
    assert.ok(trimise.some((m) => m.to === 'ana@scoala.ro' && /confirma-email\?cod=/.test(m.text)), 'emailul de bun venit cu confirmarea');
    assert.ok(trimise.some((m) => m.to !== 'ana@scoala.ro' && /Școală nouă/.test(m.subject) && /0722123456/.test(m.text)), 'echipa află de școala nouă');
    assert.equal((await a('POST', '/inscriere-scoala', date)).status, 409, 'același email nu se înscrie de două ori');

    // confirmarea emailului
    const cod = trimise.find((m) => m.to === 'ana@scoala.ro').text.match(/cod=([\w-]+)/)[1];
    assert.equal((await sesiune()('POST', '/confirma-email', { cod })).status, 200);
    assert.ok(one('SELECT email_confirmat_la FROM users WHERE email = ?', 'ana@scoala.ro').email_confirmat_la);

    // a doua gratuitate la aceeași școală (alt învățător, cont separat)
    const b = sesiune();
    const r2 = await b('POST', '/inscriere-scoala', { ...date, nume: 'Ion Ene', email: 'ion@scoala.ro' });
    assert.equal(r2.status, 201);
    assert.notEqual(r2.body.orgId, r.body.orgId);

    // școala care nu e în listă: scrisă de mână, „de verificat”
    const c = sesiune();
    const manual = { ...date, cod: undefined, scoala: 'Școala Nouă', localitate: 'Satul Nou', email: 'mara@scoala.ro', nume: 'Mara Dinu' };
    const faraCif = await c('POST', '/inscriere-scoala', manual);
    assert.equal(faraCif.status, 400, 'școala scrisă de mână cere CIF-ul');
    assert.match(faraCif.body.error, /CIF/);
    trimise.length = 0;
    const r3 = await c('POST', '/inscriere-scoala', { ...manual, cif: 'RO 4905584', privata: true });
    assert.equal(r3.status, 201);
    assert.deepEqual({ ...one('SELECT de_verificat, cif, privata FROM organizations WHERE id = ?', r3.body.orgId) }, { de_verificat: 1, cif: '4905584', privata: 1 });
    await new Promise((r) => setTimeout(r, 50));
    const deAdaugat = trimise.find((m) => /De adăugat în listă/.test(m.subject));
    assert.ok(deAdaugat, 'echipa află că trebuie adăugată în listă');
    assert.match(deAdaugat.html, /CIF: 4905584/);

    // cardul perioadei gratuite: 6 învățători pe școală (cod SIIIR), iar Ion are deja un cont gratuit la aceeași școală
    let g = (await a('GET', `/orgs/${org.id}/gratuit`)).body;
    assert.deepEqual([g.gratuit, g.zile, g.invatatori.folosite, g.invatatori.libere, g.invatatori.max_scoala, g.elevi.max, g.admin], [true, 45, 1, 4, 6, 60, true]);

    // lanțul de invitații: Ana îl cheamă pe Dan, Dan pe Eva, Eva pe Gigi, Gigi pe Hana
    const intra = async (cine, deLa, nume, email) => {
      const inv = await deLa('POST', `/orgs/${org.id}/invitatie-coleg`, {});
      assert.equal(inv.status, 201, `${nume}: ${JSON.stringify(inv.body)}`);
      const token = inv.body.link.split('/alatura-te/')[1];
      const info = (await cine('GET', `/alatura-te/${token}`)).body;
      assert.equal(info.scoala, 'Școala Primară de Test Valea');
      const rc = await cine('POST', `/alatura-te/${token}`, { nume, functie: 'invatator', email, telefon: '0744 000 111', parola: 'parola123', acord: true });
      assert.equal(rc.status, 201, JSON.stringify(rc.body));
      assert.equal((await cine('POST', `/alatura-te/${token}`, {})).status, 410, 'linkul merge o singură dată');
      return info;
    };
    const coleg = sesiune();
    assert.equal((await intra(coleg, a, 'Dan Matei', 'dan@scoala.ro')).de_la, 'Ana Pop');
    assert.equal((await coleg('GET', '/auth/me')).body.orgs[0].role, 'profesor');
    // cu înscrierea gratuită oprită, linkurile de invitație nu mai merg (nici cele făcute înainte)
    {
      const inv = await a('POST', `/orgs/${org.id}/invitatie-coleg`, {});
      const token = inv.body.link.split('/alatura-te/')[1];
      process.env.SCOLI_GRATUIT = 'nu';
      assert.equal((await sesiune()('GET', `/alatura-te/${token}`)).status, 403);
      assert.equal((await a('POST', `/orgs/${org.id}/invitatie-coleg`, {})).status, 403);
      assert.equal((await a('GET', `/orgs/${org.id}/gratuit`)).body.invitatii_pornite, false);
      process.env.SCOLI_GRATUIT = 'da';
    }

    // Dan își face singur clasa și adaugă elevi; cu 2 învățători, limita e de 60
    const cl = await coleg('POST', `/orgs/${org.id}/classes`, { grade: 2, letter: 'B' });
    assert.equal(cl.status, 201, JSON.stringify(cl.body));
    assert.equal(cl.body.class.homeroom_user_id, one('SELECT id FROM users WHERE email = ?', 'dan@scoala.ro').id);
    const elevi = Array.from({ length: 60 }, (_, i) => ({ first_name: `Elev${String.fromCharCode(65 + (i % 26))}${String.fromCharCode(65 + Math.floor(i / 26))}`, last_name: 'Test', gender: i % 2 ? 'F' : 'M' }));
    assert.equal((await coleg('POST', `/classes/${cl.body.class.id}/students`, { students: elevi })).status, 201);
    const unElev = { first_name: 'Încă', last_name: 'Unul', gender: 'F' };
    assert.equal((await coleg('POST', `/classes/${cl.body.class.id}/students`, unElev)).status, 409, 'cel mult 60 de elevi cu 2 învățători');

    trimise.length = 0;
    const eva = sesiune();
    await intra(eva, coleg, 'Eva Radu', 'eva@scoala.ro'); // un învățător invitat poate invita, la rândul lui
    assert.ok(trimise.some((m) => /de sunat/.test(m.subject) && /3 din 6/.test(m.text)), 'echipa află că școala crește');
    const gigi = sesiune();
    await intra(gigi, eva, 'Gigi Stan', 'gigi@scoala.ro');
    const hana = sesiune();
    await intra(hana, gigi, 'Hana Ilie', 'hana@scoala.ro');
    g = (await a('GET', `/orgs/${org.id}/gratuit`)).body;
    assert.deepEqual([g.invatatori.folosite, g.invatatori.libere, g.elevi.folosite, g.elevi.max], [5, 0, 60, 150], '5 aici + Ion = 6 la școală; 30 de elevi pe învățător');
    assert.equal((await coleg('POST', `/classes/${cl.body.class.id}/students`, unElev)).status, 201, 'locurile pentru elevi au crescut');
    assert.equal((await hana('POST', `/orgs/${org.id}/invitatie-coleg`, {})).status, 409, 'școala are 6 învățători');
    assert.equal((await b('POST', `/orgs/${r2.body.orgId}/invitatie-coleg`, {})).status, 409, 'nici din celălalt cont gratuit al școlii');
    trimise.length = 0;
    assert.equal((await sesiune()('POST', '/inscriere-scoala', { ...date, nume: 'Zoe Vasile', email: 'zoe@scoala.ro' })).status, 409, 'nici o înscriere nouă la aceeași școală');
    assert.ok(trimise.some((m) => /Școală plină/.test(m.subject) && /zoe@scoala\.ro/.test(m.text)), 'echipa află: e un client bun');

    // lista pentru noi
    const adm = sesiune();
    assert.equal((await adm('POST', '/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' })).status, 200);
    const lista = (await adm('GET', '/platform/scoli-gratuite')).body;
    assert.equal(lista.scoli.length, 3);
    const s1 = lista.scoli.find((s) => s.id === org.id);
    assert.deepEqual(s1.persoane.slice(0, 2).map((p) => [p.name, p.phone, p.confirmat]), [['Ana Pop', '0722123456', true], ['Dan Matei', '0744000111', false]]);
    assert.equal(s1.persoane.length, 5);
    assert.equal(s1.de_sunat, true);
    assert.equal((await adm('POST', `/platform/scoli-gratuite/${org.id}/contact`, { nota: 'Le place, vor ofertă.' })).status, 200);
    const s1b = (await adm('GET', '/platform/scoli-gratuite')).body.scoli.find((s) => s.id === org.id);
    assert.deepEqual([s1b.de_sunat, s1b.nota_contact], [false, 'Le place, vor ofertă.']);
    // comutatorul din platformă (fără SCOLI_GRATUIT pe server)
    delete process.env.SCOLI_GRATUIT;
    assert.equal((await adm('POST', '/platform/scoli-gratuite/pornit', { pornit: true })).body.pornit, true);
    assert.equal((await a('GET', '/scoli/config')).body.pornit, true);
    assert.equal((await adm('POST', '/platform/scoli-gratuite/pornit', { pornit: false })).body.pornit, false);
    assert.equal((await a('POST', '/platform/scoli-gratuite/pornit', { pornit: true })).status, 403);
    run("DELETE FROM setari WHERE cheie = 'scoli_gratuit'");
    process.env.SCOLI_GRATUIT = 'da';
    assert.equal((await a('GET', '/platform/scoli-gratuite')).status, 403);
    // „Adaugă în listă”: școala scrisă de mână intră în listă și o găsesc și colegii
    const sMara = (await adm('GET', '/platform/scoli-gratuite')).body.scoli.find((s) => s.id === r3.body.orgId);
    assert.deepEqual([sMara.de_verificat, sMara.cif, sMara.privata], [true, '4905584', true]);
    assert.equal((await adm('POST', `/platform/scoli-gratuite/${r3.body.orgId}/in-lista`, { cod: '12ab' })).status, 400);
    const adaugata = await adm('POST', `/platform/scoli-gratuite/${r3.body.orgId}/in-lista`, { cod: '9999999999', nume: 'Școala Particulară Nouă', localitate: 'Satul Nou', cif: '4905584', privata: true });
    assert.equal(adaugata.status, 200);
    const gasita = (await a('GET', `/scoli?judet=${encodeURIComponent(date.judet)}&q=particulara noua`)).body.scoli;
    assert.deepEqual(gasita.map((s) => [s.cod, s.privata]), [['9999999999', true]]);
    assert.deepEqual({ ...one('SELECT siiir, de_verificat FROM organizations WHERE id = ?', r3.body.orgId) }, { siiir: '9999999999', de_verificat: 0 });
    const csv = await (await fetch(root + '/api/platform/scoli-gratuite.csv', { headers: { cookie: '' } })).status;
    assert.equal(csv, 401);

    // mementourile: cu 3, 2 și 1 zile înainte, câte unul, la amândoi învățătorii
    const pana = Date.parse(lic.ends_on);
    trimise.length = 0;
    assert.equal(await S.mementouri(pana - 5 * 864e5), 0);
    // 7 = cei cinci învățători de aici + câte unul la celelalte două școli înscrise azi
    assert.equal(await S.mementouri(pana - 2 * 864e5 + 3600e3), 7, 'mai sunt 3 zile (ultima inclusă)');
    assert.equal(await S.mementouri(pana - 2 * 864e5 + 7200e3), 0, 'o singură dată');
    assert.equal(await S.mementouri(pana - 864e5 + 3600e3), 7);
    assert.equal(await S.mementouri(pana + 3600e3), 7);
    for (const cine of ['ana@scoala.ro', 'dan@scoala.ro', 'hana@scoala.ro', 'ion@scoala.ro', 'mara@scoala.ro']) assert.equal(trimise.filter((m) => m.to === cine).length, 3, cine);
    assert.deepEqual([...new Set(trimise.map((m) => m.subject))], ['Mai aveți 3 zile gratuit pe sKOOLplay', 'Mai aveți 2 zile gratuit pe sKOOLplay', 'Mai aveți o zi gratuit pe sKOOLplay']);
    // mementourile vechi ale licențelor (30 și 7 zile) nu se trimit pentru perioada gratuită
    trimise.length = 0;
    await require('../server/licente').mementouri();
    assert.equal(trimise.filter((m) => /Test Valea/.test(m.subject)).length, 0);
  } finally {
    E.setTransport(null);
    delete process.env.SCOLI_GRATUIT;
    server.close();
  }
});

test('importul listei: coloane recunoscute după nume, PJ și arondate, doar școlile cu primar', async () => {
  const { citesteCsv, transforma } = await import('../scripts/scoli-import.mjs');
  const csv = '\uFEFFJudet;Localitate superioara;Localitate;Cod SIIIR;Denumire;Statut;Cod SIIIR PJ;Niveluri\n' +
    'VALCEA;Mun. Rm. Valcea;Râmnicu Vâlcea;1000000001;"Școala Gimnazială ""Test"" nr. 1";PJ;;Primar, Gimnazial\n' +
    'VALCEA;Com. Valea;Valea Mare;1000000002;Școala Primară Valea;AR;1000000001;Primar\n' +
    'VALCEA;Com. Valea;Valea Mare;1000000004;Grădinița Valea;AR;1000000001;Preșcolar\n' +
    'Municipiul București;Sector 1;Sector 1;1000000005;Școala Gimnazială nr. 5;PJ;;Primar\n';
  const { scoli } = transforma(citesteCsv(csv));
  assert.deepEqual(scoli.map((s) => [s.c, s.j, s.l, s.s]), [['1000000001', 'Vâlcea', 'Râmnicu Vâlcea', 'PJ'], ['1000000002', 'Vâlcea', 'Valea Mare', 'AR'], ['1000000005', 'București', 'Sector 1', 'PJ']]);
  assert.equal(scoli[0].n, 'Școala Gimnazială "Test" nr. 1');
  assert.equal(scoli[1].pn, 'Școala Gimnazială "Test" nr. 1');
});
