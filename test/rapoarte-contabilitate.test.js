'use strict';
// 📊 Rapoarte pentru contabilitate: sumele pe luni și pe proiect, drepturile (ca pe paginile de unde vin datele) și CSV-ul.
// Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all, run } = require('../server/db');
const { hashPassword } = require('../server/auth');

test('Rapoarte: pe luni, pe proiect, drepturi, CSV', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const client = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const ct = res.headers.get('content-type') || '';
      return { status: res.status, type: ct, body: ct.includes('json') ? await res.json() : new TextDecoder('utf-8', { ignoreBOM: true }).decode(await res.arrayBuffer()) };
    };
  };
  const intra = async (email) => {
    const c = client();
    assert.equal((await c('POST', '/auth/login', { email, password: 'demo1234' })).status, 200, email);
    return c;
  };
  try {
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cont = await intra('contabil@scoala-demo.ro');
    const dir = await intra('director@scoala-demo.ro');
    const sec = await intra('secretariat@scoala-demo.ro');
    const prof = await intra('profesor@scoala-demo.ro');
    const inv = await intra('invatatoare@scoala-demo.ro');
    const luna = (k) => {
      const d = new Date();
      d.setUTCDate(1);
      d.setUTCMonth(d.getUTCMonth() - k);
      return d.toISOString().slice(0, 7);
    };
    const [L0, L2] = [luna(0), luna(2)];
    const per = `de_la=${L2}&pana_la=${L0}`;

    // ---------- pe luni ----------
    let r = await cont('GET', `/orgs/${org}/rapoarte`);
    assert.equal(r.status, 200);
    assert.equal(r.body.luni, true);
    assert.match(r.body.nota, /nu înlocuiește raportările oficiale \(Forexebug, EduSAL\)/);
    r = await cont('GET', `/orgs/${org}/rapoarte/luni?${per}`);
    assert.equal(r.status, 200);
    assert.deepEqual(r.body.luni, [L2, luna(1), L0]);
    const L = r.body;
    // plățile din perioadă = dosarele plătite din demo (toate plătite în ultimele 45 de zile), cu suma lichidată
    const platite = all("SELECT COALESCE(lichidat, suma) AS s FROM alop_dosare WHERE org_id = ? AND stare = 'platit'", org);
    assert.equal(L.alop.total.plata.n, platite.length);
    assert.equal(L.alop.total.plata.suma, platite.reduce((t, x) => t + x.s, 0));
    assert.equal(L.alop.total.plata.suma, 384050 + 92000 + 235000 + 312000);
    assert.equal(L.alop.total.propunere.n, 10, 'cele 10 dosare demo au propunerea în perioadă');
    // suma pe luni = totalul
    for (const f of L.faze) assert.equal(L.alop.pe_luni.reduce((t, l) => t + l[f.cheie].suma, 0), L.alop.total[f.cheie].suma, f.cheie);
    // pe articole: plătitul pe articole = plătitul pe faze; indicatorul din CAB apare
    assert.equal(L.pe_articole.reduce((t, a) => t + a.platit, 0), L.alop.total.plata.suma);
    const primiiArt = L.pe_articole.find((a) => a.sursa === 'fonduri_externe');
    assert.equal(primiiArt.platit, 235000 + 312000);
    assert.deepEqual(primiiArt.indicatori, ['DEMO-PRIMII']);
    assert.ok(L.pe_articole.some((a) => a.fara_cod === 1), 'abonamentul de internet n-are cod CAB');
    // OPME: lotul demo plătit; PCO: orele aprobate = cele din pco_ore cu luna aprobată
    assert.equal(L.loturi.length, 1);
    assert.equal(L.loturi[0].total, 312000);
    const pcoAprobat = one(
      `SELECT COALESCE(SUM(o.ore), 0) AS n FROM pco_ore o JOIN pco_luni l ON l.org_id = o.org_id AND l.persoana = o.persoana AND l.luna = substr(o.zi, 1, 7)
        WHERE o.org_id = ? AND l.stare = 'aprobata' AND substr(o.zi, 1, 7) BETWEEN ? AND ?`, org, L2, L0).n;
    assert.ok(pcoAprobat > 0);
    assert.equal(L.pco_total.aprobate, pcoAprobat);
    assert.equal(L.pontaj_total, one('SELECT SUM(ore) AS n FROM pontaj WHERE org_id = ? AND substr(zi, 1, 7) BETWEEN ? AND ?', org, L2, L0).n);
    // EduSAL: luna trecută are 3 variabile (CO 3 zile, CM 5 zile, un spor) și statul primit
    const sal1 = L.salarii.find((s) => s.luna === luna(1));
    assert.equal(sal1.stare, 'trimisa');
    assert.equal(sal1.variabile, 3);
    assert.equal(sal1.zile_co, 3);
    assert.equal(sal1.zile_cm, 5);
    assert.equal(sal1.alte, 1);
    assert.equal(sal1.stat.brut, one('SELECT SUM(brut) AS n FROM sal_stat WHERE org_id = ? AND luna = ?', org, luna(1)).n);
    assert.equal(L.salarii.find((s) => s.luna === L0).stat, null, 'luna aceasta nu are stat');

    // o cheltuială nouă pe PRIMII, dusă până la plată: intră în luna aceasta și în proiect
    const inainte = (await cont('GET', `/orgs/${org}/rapoarte/proiect?${per}`)).body.cheltuieli;
    r = await cont('POST', `/orgs/${org}/alop`, { obiect: 'Jocuri de logică PRIMII', beneficiar: 'Firma Test SRL', sursa: 'fonduri_externe', articol: '20.01.09 Materiale și prestări de servicii cu caracter funcțional', suma: '1.000,50', proiect: 'primii' });
    assert.equal(r.status, 201);
    const nou = r.body.dosar;
    assert.equal(nou.proiect, 'primii');
    assert.equal(nou.proiect_text, 'PRIMII');
    const pas = (c, body) => c('POST', `/orgs/${org}/alop/${nou.id}/pas`, body);
    assert.equal((await pas(cont, { actiune: 'viza' })).status, 200);
    assert.equal((await pas(dir, { actiune: 'aproba' })).status, 200);
    assert.equal((await pas(cont, { actiune: 'lichideaza', document: 'Factura nr. 1', suma: '900' })).status, 200);
    assert.equal((await pas(cont, { actiune: 'ordonanteaza' })).status, 200);
    assert.equal((await pas(cont, { actiune: 'viza' })).status, 200);
    assert.equal((await pas(dir, { actiune: 'aproba' })).status, 200);
    assert.equal((await pas(cont, { actiune: 'plateste', op: 'OP nr. 1' })).status, 200);
    r = await cont('GET', `/orgs/${org}/rapoarte/luni?luna=${L0}`);
    assert.deepEqual(r.body.luni, [L0]);
    assert.equal(r.body.alop.total.plata.suma, L.alop.pe_luni.find((l) => l.luna === L0).plata.suma + 90000);
    assert.equal(r.body.alop.total.aprobare_angajament.suma, L.alop.pe_luni.find((l) => l.luna === L0).aprobare_angajament.suma + 100050);

    // ---------- pe proiect ----------
    r = await cont('GET', `/orgs/${org}/rapoarte/proiect?${per}`);
    assert.equal(r.status, 200);
    const P = r.body;
    assert.equal(P.proiect_text, 'PRIMII');
    assert.equal(P.cheltuieli.total.platit, inainte.total.platit + 90000);
    assert.equal(P.cheltuieli.total.angajat, inainte.total.angajat + 100050);
    assert.equal(P.cheltuieli.total.platit, 235000 + 312000 + 90000);
    assert.equal(P.cheltuieli.total.in_curs, 540000, 'materialele didactice așteaptă aprobarea');
    assert.equal(P.cheltuieli.dosare.length, 4);
    assert.ok(P.cheltuieli.dosare.every((d) => !/curățenie|Energie/.test(d.obiect)), 'doar dosarele proiectului');
    assert.equal(P.cheltuieli.pe_luni.reduce((t, l) => t + l.platit, 0), P.cheltuieli.total.platit);
    // pontajul echipei: directorul (coordonator), contabilul (financiar), secretara (administrativ)
    assert.deepEqual(P.pontaj.persoane.map((p) => p.nume).sort(), ['Elena Vasilescu', 'Florin Matei', 'Gabriela Ionescu']);
    const idCont = one("SELECT id FROM users WHERE email = 'contabil@scoala-demo.ro'").id;
    assert.equal(P.pontaj.persoane.find((p) => p.id === idCont).ore, one('SELECT SUM(ore) AS n FROM pontaj WHERE org_id = ? AND user_id = ? AND substr(zi, 1, 7) BETWEEN ? AND ?', org, idCont, L2, L0).n);
    assert.equal(P.pontaj.total, P.pontaj.persoane.reduce((t, p) => t + p.ore, 0));
    // documentele, pe categorii
    assert.equal(P.documente.total, 3);
    assert.deepEqual(P.documente.categorii.map((c) => c.categorie).sort(), ['buget', 'decizii', 'rapoarte']);

    // un dosar existent se leagă de proiect (și se dezleagă); profesorul nu poate
    const internet = all('SELECT id FROM alop_dosare WHERE org_id = ? AND obiect LIKE ?', org, 'Abonament internet%')[0].id;
    assert.equal((await prof('PUT', `/orgs/${org}/alop/${internet}/proiect`, { proiect: 'primii' })).status, 403);
    assert.equal((await cont('PUT', `/orgs/${org}/alop/${internet}/proiect`, { proiect: 'altul' })).status, 400);
    assert.equal((await sec('PUT', `/orgs/${org}/alop/${internet}/proiect`, { proiect: 'primii' })).body.dosar.proiect, 'primii');
    assert.equal((await cont('GET', `/orgs/${org}/rapoarte/proiect?${per}`)).body.cheltuieli.dosare.length, 5);
    assert.equal((await cont('PUT', `/orgs/${org}/alop/${internet}/proiect`, { proiect: '' })).body.dosar.proiect, '');
    assert.ok((await cont('GET', `/orgs/${org}/alop/${internet}`)).body.pasi.some((p) => p.pas === 'proiect'));

    // ---------- CSV ----------
    r = await cont('GET', `/orgs/${org}/rapoarte/luni.csv?${per}`);
    assert.equal(r.status, 200);
    assert.match(r.type, /text\/csv/);
    assert.ok(r.body.startsWith('\ufeff'), 'BOM pentru Excel');
    assert.match(r.body, /"Raport intern de lucru; nu înlocuiește raportările oficiale \(Forexebug, EduSAL\)\."/);
    assert.match(r.body, /"Luna";"Propuneri de angajare \(nr\.\)"/);
    assert.match(r.body, /"Total";"11";/, '10 propuneri demo + cea nouă');
    assert.match(r.body, /"Loturi de plăți \(OPME\)"/);
    assert.match(r.body, /"3\.120,00"/);
    r = await cont('GET', `/orgs/${org}/rapoarte/proiect.csv?${per}`);
    assert.equal(r.status, 200);
    assert.match(r.body, /Raport pe proiect: PRIMII/);
    assert.match(r.body, /"Jocuri de logică PRIMII";"Firma Test SRL"/);
    assert.match(r.body, /"Pontajul personalului de proiect \(ore\)"/);
    assert.match(r.body, /"Bugetul proiectului";"Bugetul proiectului PRIMII \(exemplu\)"/);
    assert.match(r.body, new RegExp(`"";"5\\.400,00";"[^"]+";"[^"]+";"6\\.370,00"`), 'totalul plătit');

    // ---------- drepturile ----------
    assert.equal((await sec('GET', `/orgs/${org}/rapoarte/luni?${per}`)).status, 200);
    assert.equal((await dir('GET', `/orgs/${org}/rapoarte/proiect.csv`)).status, 200);
    for (const u of ['/rapoarte', `/rapoarte/luni?${per}`, `/rapoarte/proiect?${per}`, '/rapoarte/luni.csv', '/rapoarte/proiect.csv'])
      assert.equal((await prof('GET', `/orgs/${org}${u}`)).status, 403, `profesorul: ${u}`);
    assert.equal((await client()('GET', `/orgs/${org}/rapoarte/luni`)).status, 401, 'fără cont');
    // familia (cont de părinte) nu are acces
    const fam = client();
    assert.equal((await fam('POST', '/familie/inscriere', { email: 'parinte-rapoarte@exemplu.ro', name: 'Părinte', password: 'parola-lunga-1', acord: true })).status, 201);
    assert.ok([401, 403].includes((await fam('GET', `/orgs/${org}/rapoarte/luni`)).status));
    assert.ok([401, 403].includes((await fam('GET', `/orgs/${org}/rapoarte/proiect.csv`)).status));
    // coordonatorul PRIMII (o învățătoare): doar raportul proiectului, fără cheltuieli (ca în ALOP), cu pontajul și documentele
    assert.equal((await inv('GET', `/orgs/${org}/rapoarte/proiect`)).status, 403, 'înainte să fie în echipă');
    const idInv = one("SELECT id FROM users WHERE email = 'invatatoare@scoala-demo.ro'").id;
    assert.equal((await dir('PUT', `/orgs/${org}/primii/echipa/${idInv}`, { roluri: ['coordonator'] })).status, 200);
    r = await inv('GET', `/orgs/${org}/rapoarte`);
    assert.equal(r.body.luni, false);
    assert.equal(r.body.proiect, true);
    assert.equal((await inv('GET', `/orgs/${org}/rapoarte/luni`)).status, 403);
    r = await inv('GET', `/orgs/${org}/rapoarte/proiect?${per}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.cheltuieli, null);
    assert.ok(r.body.pontaj.persoane.length >= 4);
    assert.equal(r.body.documente.total, 3);
    assert.doesNotMatch((await inv('GET', `/orgs/${org}/rapoarte/proiect.csv?${per}`)).body, /Cheltuielile proiectului/);
    // contabilitatea altei școli nu vede raportul școlii demo, iar la ea raportul e gol
    const alta = Number(run("INSERT INTO organizations (name, type, city, county, email) VALUES ('Școala Alta', 'scoala', 'Cluj', 'Cluj', 'alta@exemplu.ro')").lastInsertRowid);
    const uid = Number(run("INSERT INTO users (email, name, password_hash, must_change_password) VALUES ('contabil@alta.ro', 'Contabil Alta', ?, 0)", hashPassword('demo1234')).lastInsertRowid);
    run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'contabilitate')", alta, uid);
    const cont2 = await intra('contabil@alta.ro');
    assert.equal((await cont2('GET', `/orgs/${org}/rapoarte/luni`)).status, 403);
    assert.equal((await cont2('GET', `/orgs/${org}/rapoarte/proiect.csv`)).status, 403);
    r = await cont2('GET', `/orgs/${alta}/rapoarte/luni?${per}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.alop.total.plata.n, 0);
    assert.equal(r.body.pontaj.length, 0);
    assert.equal((await cont2('GET', `/orgs/${alta}/rapoarte/proiect?${per}`)).body.cheltuieli.dosare.length, 0);

    // perioada: ordinea lunilor și cel mult 24 de luni
    assert.equal((await cont('GET', `/orgs/${org}/rapoarte/luni?de_la=${L0}&pana_la=${L2}`)).status, 400);
    assert.equal((await cont('GET', `/orgs/${org}/rapoarte/luni?de_la=2020-01&pana_la=2026-12`)).status, 400);
    // un interval uriaș e refuzat pe loc (limita se verifică înainte de a face lista lunilor)
    const t0 = Date.now();
    assert.equal((await cont('GET', `/orgs/${org}/rapoarte/luni.csv?de_la=1000-01&pana_la=9999-12`)).status, 400);
    assert.ok(Date.now() - t0 < 100, `refuzul vine repede (${Date.now() - t0} ms)`);
    assert.deepEqual(require('../server/routes/rapoarte').listaLuni('2025-11', '2026-02'), ['2025-11', '2025-12', '2026-01', '2026-02']);
  } finally {
    server.close();
  }
});
