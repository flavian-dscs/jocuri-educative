'use strict';
// 🗄️ Documentele biroului (pe categorii și luni, doar pentru director, secretariat și contabilitate) și ✍️ semnătura
// pontajului de către director (blocarea lunii, „modificat după semnare”, retragerea în jurnal). Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
process.env.ADMIN_EMAIL = 'admin@test.ro';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');

const PDF = Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(200, 0x20)]);

test('biroul școlii: documentele pe categorii și semnarea pontajului', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body, raw, { fara_antet = false } = {}) => {
      const headers = { cookie, 'Content-Type': raw ? 'application/octet-stream' : 'application/json', ...(raw && !fara_antet ? { 'X-Incarcare': '1' } : {}) };
      const res = await fetch(root + '/api' + url, { method, headers, body: raw || (body && JSON.stringify(body)) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const ct = res.headers.get('content-type') || '';
      return { status: res.status, body: ct.includes('json') ? await res.json() : ct.includes('csv') ? await res.text() : Buffer.from(await res.arrayBuffer()) };
    };
  };
  const intra = async (email, temp) => {
    const c = sesiune();
    assert.equal((await c('POST', '/auth/login', { email, password: temp })).status, 200);
    assert.equal((await c('POST', '/auth/password', { current: temp, password: 'parola-noua-1' })).status, 200);
    return c;
  };
  try {
    const admin = sesiune();
    assert.equal((await admin('POST', '/auth/login', { email: 'admin@test.ro', password: 'parola-admin' })).status, 200);
    const scoala = async (name, email) => {
      const o = await admin('POST', '/platform/orgs', {
        name,
        license: { plan: 'standard', max_students: 50, max_teachers: 5, starts_on: '2020-01-01', ends_on: '2099-12-31' },
        director: { name: `Director ${name}`, email },
      });
      assert.equal(o.status, 201);
      return { org: o.body.org.id, dir: await intra(email, o.body.director.tempPassword) };
    };
    const { org, dir } = await scoala('Școala Biroului', 'dir@b.ro');
    const membru = async (name, email, role) => {
      const r = await dir('POST', `/orgs/${org}/members`, { name, email, ...(role ? { role } : {}) });
      assert.equal(r.status, 201);
      return intra(email, r.body.tempPassword);
    };
    const sec = await membru('Ana Secretara', 'sec@b.ro', 'secretariat');
    const cont = await membru('Ion Contabil', 'cont@b.ro', 'contabilitate');
    const exp = await membru('Eva Expert', 'exp@b.ro', 'proiect');
    const prof = await membru('Prof Unu', 'prof@b.ro');
    const idSec = one("SELECT id FROM users WHERE email = 'sec@b.ro'").id;
    const idProf = one("SELECT id FROM users WHERE email = 'prof@b.ro'").id;
    const azi = new Date().toISOString().slice(0, 10);
    const luna = azi.slice(0, 7);

    // ---------- 🗄️ documentele biroului ----------
    const urca = (c, q, buf = PDF, opt) => c('POST', `/orgs/${org}/birou/documente?${new URLSearchParams(q)}`, null, buf, opt);
    let r = await urca(sec, { nume: 'Stat de plată noiembrie.pdf', categorie: 'state', luna: '2026-11', titlu: 'Statul pe noiembrie' });
    assert.equal(r.status, 201);
    const idStat = r.body.document.id;
    assert.equal(r.body.document.luna, '2026-11');
    assert.equal((await urca(sec, { nume: 'fals.pdf', categorie: 'state' }, Buffer.from('<html>nu</html>'))).status, 400, 'doar documente adevărate');
    assert.equal((await urca(sec, { nume: 'program.exe', categorie: 'state' }, Buffer.from('MZ'))).status, 400, 'tip nepermis');
    assert.equal((await urca(sec, { nume: 'x.pdf', categorie: 'necunoscuta' })).status, 400, 'categoria trebuie să existe');
    assert.equal((await urca(sec, { nume: 'x.pdf', categorie: 'state' }, PDF, { fara_antet: true })).status, 415, 'fără antetul de încărcare nu trece');
    r = await urca(cont, { nume: 'contract.docx', categorie: 'contracte' }, Buffer.concat([Buffer.from([0x50, 0x4b, 0x03, 0x04]), Buffer.alloc(80)]));
    assert.equal(r.status, 201);
    const idContract = r.body.document.id;
    assert.equal(r.body.document.luna, luna, 'implicit, luna aceasta');

    // le văd toți cei din birou; profesorii, personalul de proiect și altă școală nu
    r = await cont('GET', `/orgs/${org}/birou/documente`);
    assert.equal(r.status, 200);
    assert.equal(r.body.documente.length, 2);
    assert.deepEqual(r.body.categorii.slice(0, 5).map((c) => c.nume), ['State de plată', 'Contracte', 'Decizii', 'Adrese și corespondență', 'Altele']);
    assert.equal(r.body.documente.find((x) => x.id === idStat).de_la, 'Ana Secretara');
    assert.equal(r.body.documente.find((x) => x.id === idStat).poate_sterge, false, 'contabilul nu șterge documentul secretarei');
    assert.equal(r.body.poate_categorii, false);
    assert.deepEqual(r.body.luni.sort(), ['2026-11', luna].sort());
    r = await cont('GET', `/orgs/${org}/birou/documente?categorie=state&luna=2026-11`);
    assert.deepEqual(r.body.documente.map((x) => x.id), [idStat]);
    r = await cont('GET', `/orgs/${org}/birou/documente?categorie=contracte&luna=2026-11`);
    assert.equal(r.body.documente.length, 0);
    r = await cont('GET', `/orgs/${org}/birou/documente/${idStat}`);
    assert.equal(r.status, 200);
    assert.ok(r.body.equals(PDF), 'se descarcă exact fișierul');
    for (const c of [prof, exp]) {
      assert.equal((await c('GET', `/orgs/${org}/birou/documente`)).status, 403);
      assert.equal((await c('GET', `/orgs/${org}/birou/documente/${idStat}`)).status, 403);
      assert.equal((await urca(c, { nume: 'x.pdf', categorie: 'state' })).status, 403);
    }
    const alta = await scoala('Altă Școală', 'dir2@b.ro');
    assert.equal((await alta.dir('GET', `/orgs/${org}/birou/documente`)).status, 403);
    assert.equal((await alta.dir('GET', `/orgs/${alta.org}/birou/documente/${idStat}`)).status, 404, 'documentul altei școli nu se vede');

    // categoriile proprii: directorul și secretariatul
    assert.equal((await cont('POST', `/orgs/${org}/birou/categorii`, { nume: 'Achiziții' })).status, 403);
    r = await sec('POST', `/orgs/${org}/birou/categorii`, { nume: 'Achiziții' });
    assert.equal(r.status, 201);
    const cat = r.body.categorie;
    assert.equal((await dir('POST', `/orgs/${org}/birou/categorii`, { nume: 'achizitii' })).status, 409, 'aceeași categorie, fără diacritice');
    assert.equal((await dir('POST', `/orgs/${org}/birou/categorii`, { nume: 'contracte' })).status, 409);
    r = await urca(cont, { nume: 'referat.pdf', categorie: cat.cheie, luna });
    assert.equal(r.status, 201);
    const idReferat = r.body.document.id;
    assert.equal((await sec('DELETE', `/orgs/${org}/birou/categorii/${cat.id}`)).status, 409, 'categoria cu documente rămâne');

    // ștergerea: fiecare pe ale lui, directorul pe toate
    assert.equal((await cont('DELETE', `/orgs/${org}/birou/documente/${idStat}`)).status, 403);
    assert.equal((await cont('DELETE', `/orgs/${org}/birou/documente/${idReferat}`)).status, 200);
    assert.equal((await dir('DELETE', `/orgs/${org}/birou/documente/${idContract}`)).status, 200, 'directorul șterge orice');
    assert.equal((await cont('GET', `/orgs/${org}/birou/documente/${idContract}`)).status, 404);
    assert.equal((await sec('DELETE', `/orgs/${org}/birou/categorii/${cat.id}`)).status, 200);
    r = await sec('GET', `/orgs/${org}/birou/documente`);
    assert.deepEqual(r.body.documente.map((x) => x.id), [idStat]);
    assert.equal(r.body.poate_categorii, true);
    assert.ok(one("SELECT 1 AS x FROM activity_log WHERE org_id = ? AND action = 'document birou șters'", org));

    // ---------- ✍️ semnătura pontajului ----------
    assert.equal((await sec('POST', `/orgs/${org}/pontaj`, { zi: azi, ore: 2, activitate: 'Dosarele elevilor' })).status, 201);
    const rand = await sec('POST', `/orgs/${org}/pontaj`, { zi: azi, ore: 1, activitate: 'Corespondență' });
    assert.equal(rand.status, 201);
    let pj = await sec('GET', `/orgs/${org}/pontaj`);
    assert.equal(pj.body.poate_semna, false);
    assert.equal(pj.body.semnatura_mea.stare, 'nesemnat');
    for (const c of [sec, cont, prof]) assert.equal((await c('POST', `/orgs/${org}/pontaj/semnaturi`, { luna, user_id: idSec })).status, 403, 'semnează doar directorul');
    assert.equal((await dir('POST', `/orgs/${org}/pontaj/semnaturi`, { luna: '2099-01', user_id: idSec })).status, 400, 'nu o lună viitoare');
    assert.equal((await dir('POST', `/orgs/${org}/pontaj/semnaturi`, { luna, user_id: idProf })).status, 400, 'fără ore, nimic de semnat');
    r = await dir('POST', `/orgs/${org}/pontaj/semnaturi`, { luna, user_id: idSec });
    assert.equal(r.status, 201);
    assert.equal(r.body.semnate, 1);
    assert.equal((await dir('POST', `/orgs/${org}/pontaj/semnaturi`, { luna, user_id: idSec })).status, 409, 'deja semnat');

    pj = await sec('GET', `/orgs/${org}/pontaj`);
    assert.equal(pj.body.semnatura_mea.stare, 'semnat');
    assert.equal(pj.body.semnatura_mea.semnat_de, 'Director Școala Biroului');
    // luna semnată e blocată
    assert.equal((await sec('POST', `/orgs/${org}/pontaj`, { zi: azi, ore: 1, activitate: 'Încă o oră' })).status, 409);
    assert.equal((await sec('DELETE', `/orgs/${org}/pontaj/${rand.body.intrare.id}`)).status, 409);
    pj = await dir('GET', `/orgs/${org}/pontaj`);
    assert.equal(pj.body.poate_semna, true);
    const semn = pj.body.persoane.find((p) => p.id === idSec).semnatura;
    assert.equal(semn.stare, 'semnat');
    assert.equal(semn.ore_semnate, 3);
    let csv = await cont('GET', `/orgs/${org}/pontaj.csv?luna=${luna}`);
    assert.equal(csv.status, 200);
    assert.match(csv.body, /Semnătura directorului/);
    assert.match(csv.body, /Semnat \(semnat de Director Școala Biroului la /);

    // o schimbare făcută pe lângă platformă se vede: „modificat după semnare”, și în 📊 Rapoarte
    run('UPDATE pontaj SET ore = 5 WHERE id = ?', rand.body.intrare.id);
    pj = await dir('GET', `/orgs/${org}/pontaj`);
    assert.equal(pj.body.persoane.find((p) => p.id === idSec).semnatura.stare, 'modificat');
    r = await cont('GET', `/orgs/${org}/rapoarte/luni?luna=${luna}`);
    assert.equal(r.status, 200);
    const randRaport = r.body.pontaj.find((x) => x.user_id === idSec);
    assert.equal(randRaport.semnatura, 'modificat');
    assert.match(randRaport.semnatura_text, /^Modificat după semnare/);
    csv = await cont('GET', `/orgs/${org}/rapoarte/luni.csv?luna=${luna}`);
    assert.match(csv.body, /Modificat după semnare/);
    // semnat din nou: semnătura veche rămâne în istoric, retrasă
    assert.equal((await dir('POST', `/orgs/${org}/pontaj/semnaturi`, { luna, user_id: idSec })).status, 201);
    assert.equal(one('SELECT COUNT(*) AS n FROM pontaj_semnaturi WHERE org_id = ? AND user_id = ? AND retras_la IS NOT NULL', org, idSec).n, 1);
    pj = await dir('GET', `/orgs/${org}/pontaj`);
    const s2 = pj.body.persoane.find((p) => p.id === idSec).semnatura;
    assert.equal(s2.stare, 'semnat');
    assert.equal(s2.ore_semnate, 7);

    // retragerea: doar directorul, trecută în jurnal; luna se deschide
    assert.equal((await sec('POST', `/orgs/${org}/pontaj/semnaturi/${s2.id}/retrage`, {})).status, 403);
    assert.equal((await dir('POST', `/orgs/${org}/pontaj/semnaturi/${s2.id}/retrage`, { motiv: 'Corectarea orelor' })).status, 200);
    assert.equal((await dir('POST', `/orgs/${org}/pontaj/semnaturi/${s2.id}/retrage`, {})).status, 404, 'retrasă deja');
    const jurnal = one("SELECT details FROM activity_log WHERE org_id = ? AND action = 'semnătura pontajului retrasă' ORDER BY id DESC LIMIT 1", org);
    assert.match(jurnal.details, /Corectarea orelor/);
    assert.equal((await sec('GET', `/orgs/${org}/pontaj`)).body.semnatura_mea.stare, 'nesemnat');
    assert.equal((await sec('DELETE', `/orgs/${org}/pontaj/${rand.body.intrare.id}`)).status, 200);

    // toată școala deodată: cei cu ore și nesemnați
    assert.equal((await prof('POST', `/orgs/${org}/pontaj`, { zi: azi, ore: 3, activitate: 'Activitate remedială' })).status, 201);
    r = await dir('POST', `/orgs/${org}/pontaj/semnaturi`, { luna });
    assert.equal(r.status, 201);
    assert.equal(r.body.semnate, 2);
    r = await dir('POST', `/orgs/${org}/pontaj/semnaturi`, { luna });
    assert.equal(r.status, 200);
    assert.equal(r.body.semnate, 0, 'nimic nou de semnat');
    assert.equal((await prof('GET', `/orgs/${org}/pontaj`)).body.semnatura_mea.stare, 'semnat');
    assert.equal((await alta.dir('POST', `/orgs/${org}/pontaj/semnaturi`, { luna })).status, 403, 'directorul altei școli nu semnează');
  } finally {
    server.close();
  }
});
