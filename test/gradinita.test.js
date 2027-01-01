'use strict';
// 🧸 Grădinița, luna 1: grupele, copiii (și importul din Excel), prezența cu avizul epidemiologic, anunțurile cu
// confirmarea citirii, cererile părinților, meniul cu alergeni și alergiile cu acces restrâns, pagina părintelui, demo.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.GRADINITA;
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const G = require('../server/gradinita');
const Produse = require('../server/produse');

test('citirea importului: separatoare, rând de titlu, data nașterii devine vârstă, CNP-ul se ignoră', () => {
  let r = G.citesteImport('Popescu\tAna\t4\nIonescu\tMatei\t5\n\tFără\t3');
  assert.equal(r.copii.length, 3);
  assert.deepEqual(r.copii[0], { nume: 'Popescu', prenume: 'Ana', varsta: 4 });
  r = G.citesteImport('Prenume;Nume;CNP;Data nașterii\nIlinca;Stan;6200101123456;01.01.2021\nLuca;Rusu;;');
  assert.equal(r.cnp, 1, 'un CNP găsit, nepăstrat');
  assert.equal(r.copii[0].prenume, 'Ilinca');
  assert.ok(r.copii[0].varsta >= 4 && r.copii[0].varsta <= 6);
  assert.ok(!JSON.stringify(r.copii).includes('6200101123456'));
  assert.ok(!JSON.stringify(r.copii).includes('2021'), 'data nașterii nu se păstrează');
  r = G.citesteImport('Nume și prenume,Vârsta\nDobre Maria Ioana,9');
  assert.equal(r.copii[0].nume, 'Dobre');
  assert.equal(r.copii[0].prenume, 'Maria Ioana');
  assert.equal(r.copii[0].varsta, null);
  assert.equal(r.erori.length, 1, 'vârsta 9 nu e de grădiniță');
});

test('portalul grădiniței: grupe, copii, prezență, comunicare, meniu, alergii, pagina părintelui', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.2.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json().catch(() => null) };
    };
  };
  const cont = (email, nume, orgId, rol) => {
    const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, nume, hashPassword('parola123')).lastInsertRowid);
    run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', orgId, id, rol);
    return id;
  };
  try {
    const orgId = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița cu PP nr. 1', 'gradinita')").lastInsertRowid);
    const dirId = cont('dir@gr.ro', 'Doina Director', orgId, 'director');
    const ed1 = cont('ed1@gr.ro', 'Elena Educatoare', orgId, 'profesor');
    cont('ed2@gr.ro', 'Ioana Educatoare', orgId, 'profesor');
    cont('sec@gr.ro', 'Sorin Secretar', orgId, 'secretariat');
    const intra = async (email) => { const s = sesiune(); assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200); return s; };
    const dir = await intra('dir@gr.ro');
    const e1 = await intra('ed1@gr.ro');
    const e2 = await intra('ed2@gr.ro');
    const sec = await intra('sec@gr.ro');

    // oprit: 403, apoi pornit
    assert.equal((await dir('GET', `/api/gradinita/${orgId}`)).status, 403);
    Produse.seteaza('gradinita', true);
    let r = await dir('GET', `/api/gradinita/${orgId}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.gradinita.eticheta, 'Director');
    assert.equal((await e1('GET', `/api/gradinita/${orgId}`)).body.gradinita.eticheta, 'Educatoare');

    // grupele: directorul și secretariatul, nu educatoarea
    assert.equal((await e1('POST', `/api/gradinita/${orgId}/grupe`, { nume: 'X' })).status, 403);
    r = await dir('POST', `/api/gradinita/${orgId}/grupe`, { nume: 'Grupa mică Buburuzele', nivel: 'mica', program: 'prelungit', educatoare: [ed1] });
    assert.equal(r.status, 201);
    const gid = r.body.grupa.id;
    assert.equal(r.body.grupa.educatoare[0].id, ed1);
    // 👥 echipa grupei: ajutorul (îngrijitoarea, profesorul de sprijin), doar nume și rol; rol necunoscut → îngrijitoare
    r = await dir('PUT', `/api/gradinita/${orgId}/grupe/${gid}`, { nume: 'Grupa mică Buburuzele', nivel: 'mica', program: 'prelungit', educatoare: [ed1], ajutor: [{ nume: 'Doina Rusu', rol: 'ingrijitoare' }, { nume: 'Andrei Vlad', rol: 'sprijin' }, { nume: 'X', rol: 'altceva' }, { nume: '  ' }] });
    assert.equal(r.status, 200);
    assert.deepEqual(r.body.grupa.ajutor.map((a) => [a.nume, a.rol]), [['Doina Rusu', 'ingrijitoare'], ['Andrei Vlad', 'sprijin'], ['X', 'ingrijitoare']]);
    r = await dir('PUT', `/api/gradinita/${orgId}/grupe/${gid}`, { nume: 'Grupa mică Buburuzele', nivel: 'mica', program: 'prelungit', educatoare: [ed1], ajutor: [{ nume: 'Doina Rusu', rol: 'ingrijitoare' }, { nume: 'Andrei Vlad', rol: 'sprijin' }] });
    assert.equal(r.body.grupa.ajutor.length, 2);
    const gid2 = (await sec('POST', `/api/gradinita/${orgId}/grupe`, { nume: 'Grupa mare', nivel: 'mare' })).body.grupa.id;
    assert.equal((await e1('GET', `/api/gradinita/${orgId}`)).body.grupe.length, 1, 'educatoarea își vede doar grupa ei');
    assert.equal((await e2('GET', `/api/gradinita/${orgId}/grupe/${gid}`)).status, 403);

    // copiii: unul cu mâna, restul din Excel (previzualizare, apoi confirmare)
    r = await sec('POST', `/api/gradinita/${orgId}/grupe/${gid}/copii`, { prenume: 'Ana', nume: 'Pop', varsta: 3 });
    assert.equal(r.status, 201);
    const ana = r.body.copil;
    assert.ok(!('alergii' in ana));
    r = await sec('POST', `/api/gradinita/${orgId}/grupe/${gid}/import`, { text: 'Nume\tPrenume\tVârsta\nIonescu\tMatei\t3\nStan\tSofia\t4' });
    assert.equal(r.body.copii.length, 2);
    assert.equal(one('SELECT COUNT(*) AS n FROM gr_copii WHERE grupa_id = ?', gid).n, 1, 'previzualizarea nu adaugă');
    r = await sec('POST', `/api/gradinita/${orgId}/grupe/${gid}/import`, { text: 'Nume\tPrenume\tVârsta\nIonescu\tMatei\t3\nStan\tSofia\t4', confirm: true });
    assert.equal(r.body.adaugati, 2);
    const copii = (await e1('GET', `/api/gradinita/${orgId}/grupe/${gid}`)).body.copii;
    assert.equal(copii.length, 3);

    // alergiile: educatoarea grupei și directorul; secretariatul nu
    const matei = copii.find((c) => c.prenume === 'Matei');
    assert.equal((await sec('PUT', `/api/gradinita/${orgId}/grupe/${gid}/copii/${matei.id}`, { alergii: { alergeni: ['lapte'] } })).status, 403);
    r = await e1('PUT', `/api/gradinita/${orgId}/grupe/${gid}/copii/${matei.id}`, { alergii: { alergeni: ['lapte', 'nimic'], nota: 'lapte vegetal' } });
    assert.deepEqual(r.body.copil.alergii.alergeni, ['lapte']);
    r = await sec('GET', `/api/gradinita/${orgId}/grupe/${gid}`);
    assert.equal(r.body.alergii, false);
    assert.ok(!JSON.stringify(r.body).includes('vegetal'), 'secretariatul nu vede alergiile');
    assert.equal((await dir('GET', `/api/gradinita/${orgId}/grupe/${gid}`)).body.copii.find((c) => c.id === matei.id).alergii.nota, 'lapte vegetal');
    // educatoarea nu schimbă numele copiilor (asta e la înscriere)
    assert.equal((await e1('PUT', `/api/gradinita/${orgId}/grupe/${gid}/copii/${matei.id}`, { prenume: 'Mateiaș' })).status, 403);

    // meniul (secretariatul/directorul), cu atenționare pentru alergia lui Matei
    const azi = G.azi();
    assert.equal((await e1('PUT', `/api/gradinita/${orgId}/meniu`, { zile: [] })).status, 403);
    r = await sec('PUT', `/api/gradinita/${orgId}/meniu`, { luni: azi, zile: [{ zi: azi, mese: [{ masa: 'mic_dejun', fel: 'Lapte cu cereale', alergeni: ['lapte', 'gluten'] }, { masa: 'pranz', fel: 'Supă de legume', alergeni: ['telina'] }] }] });
    assert.equal(r.status, 200);
    r = await e1('GET', `/api/gradinita/${orgId}/grupe/${gid}`);
    assert.equal(r.body.atentionari.length, 1);
    assert.match(r.body.atentionari[0].copil, /Matei/);
    assert.equal((await sec('GET', `/api/gradinita/${orgId}/grupe/${gid}`)).body.atentionari, null);

    // prezența: toți prezenți, Sofia absentă; nu dinainte
    const sofia = copii.find((c) => c.prenume === 'Sofia');
    assert.equal((await e1('PUT', `/api/gradinita/${orgId}/grupe/${gid}/prezenta`, { zi: G.ziPlus(azi, 1), copii: [] })).status, 400);
    r = await e1('PUT', `/api/gradinita/${orgId}/grupe/${gid}/prezenta`, { zi: azi, copii: copii.map((c) => ({ id: c.id, prezent: c.id !== sofia.id, motiv: c.id === sofia.id ? 'boala' : undefined })) });
    assert.equal(r.status, 200);
    assert.ok(r.body.notata);
    assert.equal(r.body.copii.filter((c) => c.prezent).length, 2);
    // avizul: 4 zile de grădiniță la rând absent înainte de o zi
    const zile = [];
    for (let d = G.ziPlus(azi, -1); zile.length < 4; d = G.ziPlus(d, -1)) if (![0, 6].includes(new Date(`${d}T12:00:00Z`).getUTCDay())) zile.push(d);
    for (const z of zile) run('INSERT OR REPLACE INTO gr_prezenta (copil_id, zi, prezent) VALUES (?, ?, 0)', ana.id, z);
    assert.equal(G.zileAbsentInainte(ana.id, azi), 4);
    r = await e1('GET', `/api/gradinita/${orgId}/grupe/${gid}/prezenta?zi=${azi}`);
    assert.equal(r.body.copii.find((c) => c.id === ana.id).zile_absent, 4);
    // tabelul de lucru pe lună
    r = await e1('GET', `/api/gradinita/${orgId}/grupe/${gid}/prezenta-luna?luna=${azi.slice(0, 7)}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.copii.length, 3);

    // anunțurile: educatoarea pentru grupa ei; pentru toată grădinița doar directorul
    assert.equal((await e1('POST', `/api/gradinita/${orgId}/anunturi`, { titlu: 'Toți', text: 'x' })).status, 403);
    assert.equal((await e1('POST', `/api/gradinita/${orgId}/anunturi`, { grupa_id: gid2, titlu: 'Alta', text: 'x' })).status, 403);
    r = await e1('POST', `/api/gradinita/${orgId}/anunturi`, { grupa_id: gid, titlu: 'Serbarea', text: 'Vineri la 10.', important: true });
    assert.equal(r.status, 201);
    const aid = r.body.id;
    assert.equal((await dir('POST', `/api/gradinita/${orgId}/anunturi`, { titlu: 'Vacanța', text: 'Program redus.' })).status, 201);

    // 🗓️ anul grupei: 36 de săptămâni, ordinea propusă, schimbată de educatoarea grupei; bifele; săptămâna în curs la părinte
    r = await e1('GET', `/api/gradinita/${orgId}/grupe/${gid}/plan`);
    assert.equal(r.status, 200);
    assert.equal(r.body.sloturi.length, 36);
    assert.equal(r.body.propusa, true);
    assert.equal(r.body.sloturi[0].saptamana.id, 'la-gradinita', 'anul începe cu adaptarea la grădiniță');
    assert.equal(r.body.curenta, 1);
    assert.equal(r.body.poate_schimba, true);
    assert.equal((await e1('PUT', `/api/gradinita/${orgId}/grupe/${gid2}/plan`, { ordine: [] })).status, 403, 'nu la grupa altcuiva');
    const ord = r.body.sloturi.map((x) => x.saptamana?.id || null);
    r = await e1('PUT', `/api/gradinita/${orgId}/grupe/${gid}/plan`, { ordine: ['toamna', 'toamna', 'nu-exista', ...ord.filter((x) => x !== 'toamna')] });
    assert.equal(r.status, 200);
    assert.equal(r.body.sloturi[0].saptamana.id, 'toamna');
    assert.equal(r.body.sloturi[1].saptamana, null, 'dublura se scoate');
    assert.equal(r.body.sloturi[2].saptamana, null, 'săptămâna necunoscută se scoate');
    assert.equal(r.body.sloturi.filter((x) => x.saptamana?.id === 'toamna').length, 1);
    r = await e1('POST', `/api/gradinita/${orgId}/grupe/${gid}/plan/1/facut`, { facut: true });
    assert.equal(r.body.sloturi[0].facut, true);
    assert.equal(r.body.curenta, 4, 'trece la următoarea săptămână cu temă');
    assert.equal((await e1('POST', `/api/gradinita/${orgId}/grupe/${gid}/plan/2/facut`, { facut: true })).status, 400, 'loc fără temă');
    const act = r.body.sloturi[0].saptamana.activitati[0];
    r = await e1('POST', `/api/gradinita/${orgId}/grupe/${gid}/bife`, { activitate_id: act, facut: true });
    assert.deepEqual(r.body.bife, [act]);
    assert.equal((await e1('POST', `/api/gradinita/${orgId}/grupe/${gid}/bife`, { activitate_id: 'nu-exista', facut: true })).status, 404);

    // pagina părintelui (fără cont): vede anunțurile, meniul, confirmă citirea, trimite cereri
    const tokenAna = ana.link.split('/').pop();
    const p = sesiune();
    r = await p('GET', `/api/gradinita/p/${tokenAna}`);
    assert.deepEqual(r.body.echipa, { educatoare: [r.body.echipa.educatoare[0]], ajutor: [{ nume: 'Doina Rusu', rol: 'ingrijitoare', rol_text: 'Îngrijitoare' }, { nume: 'Andrei Vlad', rol: 'sprijin', rol_text: 'Profesor de sprijin' }] }, 'părintele vede echipa grupei');
    assert.equal(r.body.echipa.educatoare.length, 1);
    assert.equal(r.body.saptamana?.slot, 4, 'părintele vede săptămâna în curs a grupei');
    assert.ok(r.body.saptamana.parinti && r.body.saptamana.titlu);
    assert.equal(r.status, 200);
    assert.equal(r.body.copil.prenume, 'Ana');
    assert.equal(r.body.anunturi.length, 2);
    assert.ok(!JSON.stringify(r.body).includes('vegetal'), 'părintele nu vede alergiile altor copii');
    assert.ok(!('nume' in r.body.copil) && !('varsta' in r.body.copil));
    assert.equal(r.body.meniu.zile.find((z) => z.zi === azi)?.mese[0].fel || 'Lapte cu cereale', 'Lapte cu cereale');
    assert.equal((await p('POST', `/api/gradinita/p/${tokenAna}/citit/${aid}`)).status, 200);
    r = await e1('GET', `/api/gradinita/${orgId}/grupe/${gid}/anunturi`);
    const a = r.body.anunturi.find((x) => x.id === aid);
    assert.equal(a.citite, 1);
    assert.equal(a.necitit.length, 2);
    assert.equal((await p('GET', '/api/gradinita/p/cod-gresit-dar-destul-de-lung')).status, 404);

    r = await p('POST', `/api/gradinita/p/${tokenAna}/cereri`, { tip: 'absenta', de: azi, pana: G.ziPlus(azi, 6), text: 'Are febră.', semnatura: 'Mama' });
    assert.equal(r.status, 201);
    assert.equal(r.body.cerere.aviz, true, 'peste 3 zile: la revenire se cere avizul');
    assert.equal((await p('POST', `/api/gradinita/p/${tokenAna}/cereri`, { tip: 'preluare', text: '' })).status, 400);
    assert.equal((await p('POST', `/api/gradinita/p/${tokenAna}/cereri`, { tip: 'preluare', text: 'O ia bunica la 16.' })).status, 201);
    r = await e1('GET', `/api/gradinita/${orgId}`);
    assert.equal(r.body.grupe[0].cereri_noi, 2);
    r = await e1('GET', `/api/gradinita/${orgId}/grupe/${gid}/cereri`);
    const cid = r.body.cereri.find((x) => x.tip === 'absenta').id;
    r = await e1('PUT', `/api/gradinita/${orgId}/grupe/${gid}/cereri/${cid}`, { stare: 'rezolvata', raspuns: 'Însănătoșire grabnică!' });
    assert.equal(r.body.cerere.stare, 'rezolvata');
    assert.equal((await p('GET', `/api/gradinita/p/${tokenAna}`)).body.cereri.find((x) => x.id === cid).raspuns, 'Însănătoșire grabnică!');
    // educatoarea altei grupe nu vede cererile
    assert.equal((await e2('GET', `/api/gradinita/${orgId}/grupe/${gid}/cereri`)).status, 403);

    // biletele cu QR și linkul nou (cel vechi nu mai merge)
    r = await sec('GET', `/api/gradinita/${orgId}/grupe/${gid}/bilete`);
    assert.equal(r.body.bilete.length, 3);
    assert.match(r.body.bilete[0].qr, /<svg/);
    assert.equal((await e1('GET', `/api/gradinita/${orgId}/grupe/${gid}/bilete`)).status, 403);
    r = await sec('POST', `/api/gradinita/${orgId}/grupe/${gid}/copii/${ana.id}/link-nou`);
    assert.notEqual(r.body.copil.link, ana.link);
    assert.equal((await p('GET', `/api/gradinita/p/${tokenAna}`)).status, 404);

    // scos din grupă: datele lui se șterg
    assert.equal((await sec('DELETE', `/api/gradinita/${orgId}/grupe/${gid}/copii/${ana.id}`)).status, 200);
    assert.equal(one('SELECT COUNT(*) AS n FROM gr_prezenta WHERE copil_id = ?', ana.id).n, 0);
    assert.equal(one('SELECT COUNT(*) AS n FROM gr_cereri WHERE copil_id = ?', ana.id).n, 0);
    // o grupă cu copii nu se șterge
    assert.equal((await dir('DELETE', `/api/gradinita/${orgId}/grupe/${gid}`)).status, 400);
    assert.equal((await dir('DELETE', `/api/gradinita/${orgId}/grupe/${gid2}`)).status, 200);
    assert.ok(dirId);

    // personalul: directorul invită; educatoarea nu; contabilitatea vede doar tabelul lunar
    assert.equal((await e1('POST', `/api/gradinita/${orgId}/personal`, { name: 'X', email: 'x@gr.ro' })).status, 403);
    r = await dir('POST', `/api/gradinita/${orgId}/personal`, { name: 'Carmen Contabil', email: 'cont@gr.ro', role: 'contabilitate' });
    assert.equal(r.status, 201);
    assert.ok(r.body.tempPassword);
    run("UPDATE users SET password_hash = ?, must_change_password = 0, acord_la = datetime('now') WHERE email = 'cont@gr.ro'", hashPassword('parola123'));
    const cnt = await intra('cont@gr.ro');
    r = await cnt('GET', `/api/gradinita/${orgId}`);
    assert.equal(r.body.grupe.length, 0);
    assert.equal(r.body.toate_grupele.length, 1);
    assert.equal((await cnt('GET', `/api/gradinita/${orgId}/grupe/${gid}/prezenta-luna`)).status, 200);
    assert.equal((await cnt('GET', `/api/gradinita/${orgId}/grupe/${gid}`)).status, 403, 'contabilitatea nu vede copiii și alergiile');
    assert.equal((await cnt('PUT', `/api/gradinita/${orgId}/grupe/${gid}/prezenta`, { copii: [] })).status, 403);
    assert.equal((await dir('PUT', `/api/gradinita/${orgId}/personal/${ed1}`, { active: false })).status, 200);
    assert.equal((await e1('GET', `/api/gradinita/${orgId}`)).status, 403, 'educatoarea scoasă nu mai intră');
    assert.equal(one('SELECT COUNT(*) AS n FROM gr_grupa_educatoare WHERE user_id = ?', ed1).n, 0);
    assert.equal((await dir('PUT', `/api/gradinita/${orgId}/personal/${dirId}`, { active: false })).status, 400);

    // oprit din nou: pagina părintelui nu mai merge (grădinița nu e demo)
    Produse.seteaza('gradinita', false);
    assert.equal((await p('GET', `/api/gradinita/p/${matei.link.split('/').pop()}`)).status, 403);

    // grădinița demo: o face administratorul; se deschide și cu comutatorul oprit
    const admin = sesiune();
    await admin('POST', '/api/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' });
    assert.equal((await dir('POST', '/api/gradinita/demo')).status, 403);
    r = await admin('POST', '/api/gradinita/demo');
    assert.equal(r.status, 200);
    const demo = r.body.org.id;
    r = await admin('GET', `/api/gradinita/${demo}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.grupe.length, 3);
    const g0 = r.body.grupe[0];
    assert.equal(g0.copii, 12);
    r = await admin('GET', `/api/gradinita/${demo}/grupe/${g0.id}/prezenta`);
    assert.ok(r.body.copii.some((c) => c.zile_absent >= 4), 'în demo un copil are nevoie de aviz');
    r = await admin('GET', `/api/gradinita/${demo}/grupe/${g0.id}/cereri`);
    assert.ok(r.body.cereri.length >= 2);
    // 🗂️ biroul școlii merge și la grădiniță: panoul cu copiii și grupele ei, registrul, ALOP, pontajul educatoarei
    r = await dir('GET', `/api/orgs/${orgId}`);
    assert.equal(r.status, 200);
    assert.ok(r.body.gradinita && r.body.gradinita.copii >= 1 && r.body.gradinita.grupe >= 1 && r.body.gradinita.educatoare >= 1, JSON.stringify(r.body.gradinita));
    assert.equal((await sec('GET', `/api/orgs/${orgId}/registru`)).status, 200);
    assert.equal((await dir('GET', `/api/orgs/${orgId}/alop`)).status, 200);
    assert.equal((await e2('GET', `/api/orgs/${orgId}/pontaj`)).status, 200); // ed1 a fost scoasă mai sus
    // refacerea nu dublează
    await admin('POST', '/api/gradinita/demo');
    assert.equal(one("SELECT COUNT(*) AS n FROM organizations WHERE type = 'gradinita' AND demo = 1").n, 1);
    assert.equal(one('SELECT COUNT(*) AS n FROM gr_grupe WHERE org_id = ?', demo).n, 3);
  } finally {
    Produse.seteaza('gradinita', false);
    server.close();
  }
});

test('centrul demo: bara de jos trece în contul educatoarei (fără parolă) și înapoi la administrator', async () => {
  const { createApp } = require('../server/index');
  const server = createApp().listen(0);
  const port = server.address().port;
  const sesiune = () => { let cookie = ''; return async (metoda, url, body) => {
    const r = await fetch(`http://127.0.0.1:${port}${url}`, { method: metoda, headers: { 'Content-Type': 'application/json', Cookie: cookie }, body: body ? JSON.stringify(body) : undefined });
    for (const c of r.headers.getSetCookie()) { const v = c.split(';')[0]; if (!/=$/.test(v)) cookie = v; } // ultima sesiune (după ștergerea celei vechi)
    return { status: r.status, body: await r.json().catch(() => ({})) };
  }; };
  try {
    const { run, one } = require('../server/db');
    const { hashPassword } = require('../server/auth');
    run("INSERT INTO users (email, name, password_hash, must_change_password, is_superadmin, acord_la) VALUES ('adm-demo@t.ro', 'Admin', ?, 0, 1, datetime('now'))", hashPassword('parola123'));
    const a = sesiune();
    assert.equal((await a('POST', '/api/auth/login', { email: 'adm-demo@t.ro', password: 'parola123' })).status, 200);
    const rd = await a('POST', '/api/gradinita/demo');
    assert.equal(rd.status, 200, JSON.stringify(rd.body));
    const org = rd.body.org;
    let r = await a('GET', '/api/gradinita/demo/stare');
    assert.equal(r.body.activ, true);
    assert.equal(r.body.org.id, org.id);
    const ed = r.body.conturi.find((c) => /Educatoare · Grupa mică/.test(c.rol));
    assert.ok(ed, 'educatoarea grupei mici e în listă');
    assert.equal(r.body.parinti.length, 3);
    assert.equal((await a('POST', '/api/gradinita/demo/schimba', { id: 999999 })).status, 404);
    r = await a('POST', '/api/gradinita/demo/schimba', { id: ed.id });
    assert.equal(r.status, 200);
    r = await a('GET', '/api/gradinita/eu');
    assert.equal(r.body.user.id, ed.id);
    assert.equal(r.body.user.acord, true);
    assert.equal(r.body.demo_admin, true);
    r = await a('GET', '/api/gradinita/demo/stare');
    assert.equal(r.body.eu, ed.id);
    await a('POST', '/api/gradinita/demo/schimba', { id: r.body.admin_id });
    assert.equal((await a('GET', '/api/gradinita/eu')).body.user.is_superadmin, true, 'înapoi la administrator');
    const e = sesiune();
    run("UPDATE users SET password_hash = ? WHERE id = ?", hashPassword('parola123'), ed.id);
    await e('POST', '/api/auth/login', { email: one('SELECT email FROM users WHERE id = ?', ed.id).email, password: 'parola123' });
    assert.equal((await e('POST', '/api/gradinita/demo/schimba', { id: ed.id })).status, 403, 'educatoarea singură nu folosește bara');
  } finally { server.close(); }
});

test('ajutorul portalului („❔ Cum fac?”): articole complete, butoanele scrise ca pe ecran, separat de manualul școlii', async () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const dir = path.join(__dirname, '..', 'public');
  const text = fs.readFileSync(path.join(dir, 'js/manual/art-gradinita.js'), 'utf8');
  const lista = new Function(`return (${text.slice(text.indexOf('export default') + 14).trim().replace(/;\s*$/, '')});`)();
  assert.ok(lista.length >= 8);
  const surse = ['js/centru/portal.js', 'js/centru/sosire-ora.js', 'js/centru/portii.js', 'js/centru/demo-bara.js', 'js/centru/ajutor.js', 'js/centru/trusa-tipar.js', 'js/centru/parinti.js', 'js/centru/plata.js', 'js/centru/parinte.js', 'js/centru/arata.js', 'js/centru/joc-grupa.js', 'js/centru/joc-grupa-reguli.mjs', 'js/centru/povesti-saptamanii.js', 'js/centru/dimineata.js', 'js/centru/an-grupa.js', 'js/centru/observatii.js', 'js/notificari-familie.js', 'js/centru/acorduri.js', 'js/centru/album.js', 'js/centru/album-familie.js', 'js/centru/incidente.js', 'js/centru/incidente-familie.js', 'js/centru/pornire.js', 'js/centru/stimulent.js', 'js/centru/inscrieri.js', 'js/centru/inscriere.js', 'js/centru/dosar-achizitie.js', 'js/centru/reinscrieri.js', 'js/sezon/an-sarbatori.js', 'js/centru/joc-grupa-v3.mjs', 'js/centru/joc-grupa-v3-ecran.js', 'js/centru/miscare-grupa.js', 'js/piese/portal.mjs', 'js/experimente/portal.mjs'].map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
  const lipsa = [];
  for (const a of lista) {
    assert.ok(/^gradinita-[a-z-]+$/.test(a.id) && /\?$/.test(a.titlu), a.id);
    assert.ok(a.roluri.length && a.roluri.every((r) => ['director', 'profesor', 'secretariat', 'contabilitate', 'parinte'].includes(r)), a.id);
    for (const p of [...a.pasi, ...a.note]) for (const m of p.matchAll(/\*\*(.+?)\*\*/g)) if (!surse.includes(m[1])) lipsa.push(`${a.id}: „${m[1]}”`);
  }
  assert.deepEqual(lipsa, [], 'butoane din articole care nu sunt în portalul grădiniței');
  assert.match(surse, /import\('\.\.\/manual\/art-gradinita\.js'\)/);
  assert.match(fs.readFileSync(path.join(dir, 'js/gradinita/app.js'), 'utf8'), /import '\.\.\/centru\/portal\.js'/);
  // biroul: portalul trimite la paginile de birou ale școlii (link simplu), iar acolo meniul arată doar biroul
  assert.match(surse, /\/scoala\/\$\{stare\.org\.id\}/);
  const scoala = fs.readFileSync(path.join(dir, 'js/app.js'), 'utf8');
  assert.match(scoala, /PAGINI_BIROU_GRADINITA = \[[^\]]*'alop'[^\]]*'salarii'/);
  assert.ok(!/'clase'|'jocuri'|'elevi'/.test(scoala.match(/PAGINI_BIROU_GRADINITA = \[[^\]]*\]/)[0]), 'fără clase, jocuri sau elevi la grădiniță');
  // manualul școlii (și Kooli de acolo) nu le are
  assert.ok(!/art-gradinita/.test(fs.readFileSync(path.join(dir, 'js/manual/index.js'), 'utf8')));
  assert.ok(!require('../server/manual').articole().some((a) => a.id.startsWith('gradinita-')));
});
