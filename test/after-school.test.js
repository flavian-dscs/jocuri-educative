'use strict';
// 🎒 After-school-ul: produs separat (tipul after_school, comutatorul AFTER_SCHOOL, pagina /after-school), pe același
// nucleu ca grădinița, cu cuvintele lui (administrator, animator, recepție), clasa și școala copilului, fără hrana pe
// lună și fără biroul școlii. Un after-school nu se deschide prin rutele grădiniței și nici invers. Manualul lui e separat.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.AFTER_SCHOOL;
delete process.env.GRADINITA;
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const G = require('../server/gradinita');
const Produse = require('../server/produse');
const AI = require('../server/ai-centre');

const PUBLIC = path.join(__dirname, '..', 'public');
const citeste = (f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8');

test('clasa din Excel: CP, pregătitoare, cifre romane și arabe; la after-school vârsta nu contează', () => {
  assert.deepEqual(['CP', 'pregătitoare', 'clasa I', 'a II-a', 'III', '4', 'a V-a', ''].map(G.clasaDinText), [0, 0, 1, 2, 3, 4, null, null]);
  const r = G.citesteImport('Nume\tPrenume\tClasa\tȘcoala\tVârsta\nPopa\tAna\ta II-a\tȘcoala nr. 5\t8\nRusu\tLuca\tCP\t\t6', 'after_school');
  assert.deepEqual(r.erori, [], 'vârsta 8 nu e o eroare la after-school');
  assert.deepEqual(r.copii.map((c) => [c.prenume, c.clasa, c.scoala, c.varsta]), [['Ana', 2, 'Școala nr. 5', null], ['Luca', 0, '', null]]);
  assert.equal(G.textAS('Doar directorul și secretariatul. Educatoarea grupei.'), 'Doar administratorul și recepția. Animatorul grupei.');
});

test('manualul after-school-ului: separat, articole complete, butoanele scrise ca pe ecranul after-school-ului', async () => {
  const manual = require('../server/manual');
  const as = manual.articole('after_school');
  assert.ok(as.length >= 6 && as.every((a) => a.id.startsWith('after-school-')));
  for (const p of ['scoala', 'familie', 'gradinita']) assert.ok(!manual.articole(p).some((a) => a.id.startsWith('after-school-')), p);
  assert.ok(!/art-after-school/.test(citeste('js/manual/index.js')), 'manualul școlii nu îl încarcă');
  const tx = G.textAS; // aceeași listă ca în browser (public/js/centru/cuvinte.js)
  const surse = tx(['js/centru/portal.js', 'js/centru/parinte.js'].map(citeste).join('\n'));
  const lipsa = [];
  for (const a of as) {
    assert.ok(/^after-school-[a-z-]+$/.test(a.id) && /\?$/.test(a.titlu), a.id);
    assert.ok(a.roluri.length && a.roluri.every((r) => ['director', 'profesor', 'secretariat', 'contabilitate', 'parinte'].includes(r)), a.id);
    assert.ok(!/educatoar|grădiniț/i.test(JSON.stringify(a)), `${a.id}: cuvinte de grădiniță`);
    for (const p of [...a.pasi, ...a.note]) for (const m of p.matchAll(/\*\*(.+?)\*\*/g)) if (!surse.includes(m[1])) lipsa.push(`${a.id}: „${m[1]}”`);
  }
  assert.deepEqual(lipsa, [], 'butoane din articole care nu sunt în portalul after-school-ului');
  assert.match(citeste('js/centru/portal.js'), /import\('\.\.\/manual\/art-after-school\.js'\)/);
  // pagina after-school-ului nu cere nimic din js/gradinita/ (nici din școală: testul din produse-gradinita.test.js)
  assert.ok(!/js\/gradinita\//.test(citeste('after-school.html')));
  assert.match(citeste('js/after-school/app.js'), /import '\.\.\/centru\/portal\.js'/);
});

test('portalul after-school-ului: comutatorul, rolurile, copiii cu clasa și școala, separarea de grădiniță, părintele', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.3.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch {}
      return { status: res.status, body: json, text };
    };
  };
  const cont = (email, nume, orgId, rol) => {
    const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, nume, hashPassword('parola123')).lastInsertRowid);
    run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', orgId, id, rol);
    return id;
  };
  const intra = async (email) => { const s = sesiune(); assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200); return s; };
  try {
    assert.equal(Produse.pornit('after_school'), false, 'oprit implicit');
    const orgId = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Ghiocel', 'after_school')").lastInsertRowid);
    const grId = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița nr. 2', 'gradinita')").lastInsertRowid);
    cont('adm@as.ro', 'Ana Administrator', orgId, 'director');
    const anId = cont('an@as.ro', 'Radu Animator', orgId, 'profesor');
    const adm = await intra('adm@as.ro');
    const an = await intra('an@as.ro');

    // oprit: portalul nu se deschide; pornit: da
    assert.equal((await adm('GET', `/api/after-school/${orgId}`)).status, 403);
    let r = await adm('GET', '/api/after-school/eu');
    assert.equal(r.body.pornit, false);
    assert.deepEqual(r.body.gradinite.map((o) => [o.id, o.eticheta, o.deschisa]), [[orgId, 'Administrator', false]]);
    Produse.seteaza('after_school', true);
    r = await adm('GET', `/api/after-school/${orgId}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.gradinita.eticheta, 'Administrator');
    assert.equal(r.body.gradinita.tip, 'after_school');
    assert.deepEqual(Object.keys(r.body.mese), ['pranz', 'gustare_dupa'], 'prânzul și gustarea');
    assert.equal(r.body.clase.length, 5);
    assert.ok(!/educatoar/i.test(JSON.stringify(r.body.tipuri)), 'cererile vorbesc despre animator');
    assert.equal((await an('GET', `/api/after-school/${orgId}`)).body.gradinita.eticheta, 'Animator');
    // separarea: un after-school nu se deschide prin rutele grădiniței și invers
    assert.equal((await adm('GET', `/api/gradinita/${orgId}`)).status, 404);
    assert.equal((await adm('GET', `/api/after-school/${grId}`)).status, 404);
    assert.deepEqual((await adm('GET', '/api/gradinita/eu')).body.gradinite, []);
    // mesajele de eroare cu cuvintele after-school-ului
    r = await an('POST', `/api/after-school/${orgId}/grupe`, { nume: 'X' });
    assert.equal(r.status, 403);
    assert.equal(r.body.error, 'Doar administratorul și recepția pot face asta.');

    // grupa (fără nivel de grădiniță) și copiii cu clasa și școala
    r = await adm('POST', `/api/after-school/${orgId}/grupe`, { nume: 'Grupa CP–II', nivel: 'mica', program: 'prelungit', educatoare: [anId] });
    assert.equal(r.status, 201);
    const gid = r.body.grupa.id;
    assert.equal(r.body.grupa.nivel_text, 'Grupa after-school');
    assert.equal(one('SELECT nivel FROM gr_grupe WHERE id = ?', gid).nivel, 'combinata');
    r = await adm('POST', `/api/after-school/${orgId}/grupe/${gid}/copii`, { prenume: 'Ana', nume: 'Popa', clasa: '2', scoala: 'Școala nr. 5', varsta: 8 });
    assert.equal(r.status, 201);
    const copil = r.body.copil;
    assert.deepEqual([copil.clasa, copil.clasa_text, copil.scoala, copil.varsta], [2, 'clasa a II-a', 'Școala nr. 5', null]);
    assert.match(copil.link, /^\/after-school\/p\//);
    assert.equal((await adm('POST', `/api/after-school/${orgId}/grupe/${gid}/copii`, { prenume: 'Bob', clasa: 7 })).status, 400);
    r = await adm('POST', `/api/after-school/${orgId}/grupe/${gid}/import`, { text: 'Prenume;Nume;Clasa;Școala\nLuca;Rusu;CP;Școala nr. 5\nEva;Ene;III;', confirm: true });
    assert.equal(r.status, 201, r.text);
    r = await an('GET', `/api/after-school/${orgId}/grupe/${gid}`);
    assert.equal(r.status, 200);
    assert.deepEqual(r.body.copii.map((c) => [c.prenume, c.clasa_text]).sort(), [['Ana', 'clasa a II-a'], ['Eva', 'clasa a III-a'], ['Luca', 'clasa pregătitoare']]);
    r = await adm('PUT', `/api/after-school/${orgId}/grupe/${gid}/copii/${copil.id}`, { clasa: 3, scoala: 'Școala nr. 7' });
    assert.equal(r.status, 200);
    assert.deepEqual([r.body.copil.clasa, r.body.copil.scoala], [3, 'Școala nr. 7']);
    // biletele duc la pagina after-school-ului
    r = await adm('GET', `/api/after-school/${orgId}/grupe/${gid}/bilete`);
    assert.ok(r.body.bilete.every((b) => b.link.includes('/after-school/p/')));
    // hrana pe lună și porțiile sunt doar la grădiniță
    assert.equal((await adm('GET', `/api/after-school/${orgId}/hrana/portii`)).status, 404);

    // pagina părintelui: fără cont, fără „cât aveți de plată”, meniul cu prânzul și gustarea
    const token = one('SELECT token FROM gr_copii WHERE id = ?', copil.id).token;
    const p = sesiune();
    r = await p('GET', `/api/after-school/p/${token}`);
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.plata, null);
    assert.deepEqual(r.body.meniu.zile[0].mese.map((m) => m.masa), ['pranz', 'gustare_dupa']);
    assert.ok(!/educatoar/i.test(JSON.stringify(r.body.tipuri)));
    assert.equal((await p('GET', `/api/gradinita/p/${token}`)).status, 404, 'codul nu merge pe pagina grădiniței');
    r = await p('POST', `/api/after-school/p/${token}/cereri`, { tip: 'preluare', text: 'Azi o ia bunica la 17.', semnatura: 'Mama' });
    assert.equal(r.status, 201);

    // 🚪 sosirea, plecarea și cine poate veni după copil
    cont('ct@as.ro', 'Ina Contabil', orgId, 'contabilitate');
    const ct = await intra('ct@as.ro');
    const P = `/api/after-school/${orgId}/grupe/${gid}/preluare`;
    r = await an('GET', P);
    assert.equal(r.status, 200, r.text);
    let c0 = r.body.copii.find((c) => c.id === copil.id);
    assert.equal(c0.sosit_la, null);
    assert.deepEqual(c0.anuntat, ['Azi o ia bunica la 17.'], 'cererea „Cine îl ia azi” de azi');
    assert.equal((await an('PUT', `${P}/${copil.id}`, { ce: 'plecare', luat_de: 'Maria Popa' })).status, 400, 'întâi sosirea');
    assert.equal((await ct('PUT', `${P}/${copil.id}`, { ce: 'sosire' })).status, 403, 'contabilitatea doar vede');
    r = await an('PUT', `${P}/${copil.id}`, { ce: 'sosire', la: '12:30' });
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.copii.find((c) => c.id === copil.id).sosit_la, '12:30');
    assert.equal(one('SELECT prezent FROM gr_prezenta WHERE copil_id = ? AND zi = ?', copil.id, G.azi()).prezent, 1, 'sosirea îl trece prezent');
    const L = `/api/after-school/${orgId}/grupe/${gid}/copii/${copil.id}/persoane`;
    r = await an('POST', L, { nume: 'Maria Popa', relatie: 'mama', telefon: '0722 111 222' });
    assert.equal(r.status, 201, r.text);
    assert.deepEqual(r.body.persoane.map((x) => [x.nume, x.relatie, x.telefon]), [['Maria Popa', 'mama', '0722 111 222']]);
    assert.equal((await an('POST', L, { nume: 'X' })).status, 400);
    assert.equal((await ct('POST', L, { nume: 'Ion Pop' })).status, 403);
    r = await an('PUT', `${P}/${copil.id}`, { ce: 'plecare', luat_de: 'popa maria', la: '17:05' });
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.autorizat, true, 'pe listă (fără diacritice, altă ordine)');
    assert.equal((await an('PUT', `${P}/${copil.id}`, { ce: 'anuleaza_sosirea' })).status, 400, 'întâi se anulează plecarea');
    assert.equal((await an('PUT', `${P}/${copil.id}`, { ce: 'anuleaza_plecarea' })).status, 200);
    assert.equal((await an('PUT', `${P}/${copil.id}`, { ce: 'plecare', luat_de: 'Ion Necunoscut', la: '11:00' })).status, 400, 'plecarea înaintea sosirii');
    r = await an('PUT', `${P}/${copil.id}`, { ce: 'plecare', luat_de: 'Ion Necunoscut', la: '17:10' });
    assert.equal(r.body.autorizat, false, 'nu e pe listă și nici anunțat azi: atenționare, nu blocare');
    c0 = r.body.copii.find((c) => c.id === copil.id);
    assert.deepEqual([c0.plecat_la, c0.luat_de, c0.autorizat], ['17:10', 'Ion Necunoscut', false]);
    assert.equal((await an('PUT', `${P}/${copil.id}`, { ce: 'sosire', zi: G.ziPlus(G.azi(), 1) })).status, 400, 'nu dinainte');
    assert.equal((await an('PUT', `${P}/${copil.id}`, { ce: 'sosire', zi: G.ziPlus(G.azi(), -9) })).status, 400, 'cel mult 7 zile în urmă');
    r = await p('GET', `/api/after-school/p/${token}`);
    assert.deepEqual(r.body.preluare.azi, { sosit_la: '12:30', plecat_la: '17:10', luat_de: 'Ion Necunoscut' });
    assert.deepEqual(r.body.preluare.persoane, [{ id: r.body.preluare.persoane[0].id, nume: 'Maria Popa', relatie: 'mama' }]);
    assert.ok(!r.text.includes('0722'), 'telefoanele nu apar pe pagina deschisă prin link');
    const pid = r.body.preluare.persoane[0].id;
    assert.deepEqual((await an('DELETE', `${L}/${pid}`)).body.persoane, []);

    // 📚 temele pe copil: materiile după clasă, gata / parțial / pentru acasă, ajutorul, „nu are teme”, părintele
    const T = `/api/after-school/${orgId}/grupe/${gid}/teme`;
    r = await an('GET', T);
    assert.equal(r.status, 200, r.text);
    const ct3 = r.body.copii.find((c) => c.id === copil.id); // clasa a III-a
    assert.deepEqual(ct3.materii.slice(0, 3).map((m) => m.nume), ['Limba și literatura română', 'Matematică', 'Științe ale naturii']);
    const luca = r.body.copii.find((c) => c.prenume === 'Luca'); // CP
    assert.equal(luca.materii[1].nume, 'Matematică și explorarea mediului');
    assert.ok(!luca.materii.some((m) => m.id === 'istorie'));
    assert.equal((await an('PUT', `${T}/${copil.id}`, { materie: 'desen', stare: 'gata' })).status, 400);
    assert.equal((await an('PUT', `${T}/${copil.id}`, { materie: 'matematica', stare: 'nu' })).status, 400);
    assert.equal((await ct('PUT', `${T}/${copil.id}`, { materie: 'matematica', stare: 'gata' })).status, 403);
    r = await an('PUT', `${T}/${copil.id}`, { materie: 'matematica', stare: 'gata', ajutor: 'putin' });
    assert.equal(r.status, 200, r.text);
    r = await an('PUT', `${T}/${copil.id}`, { materie: 'romana', stare: 'acasa', nota: 'Mai are de citit textul.' });
    assert.deepEqual(r.body.teme.map((x) => [x.materie_text, x.stare, x.ajutor]), [['Matematică', 'gata', 'putin'], ['Limba și literatura română', 'acasa', '']]);
    r = await an('PUT', `${T}/${copil.id}`, { materie: 'matematica', stare: 'partial', ajutor: 'mult' });
    assert.equal(r.body.teme.find((x) => x.materie === 'matematica').stare, 'partial', 'se schimbă, nu se dublează');
    r = await p('GET', `/api/after-school/p/${token}`);
    assert.deepEqual(r.body.preluare.teme.map((x) => [x.materie_text, x.stare_text, x.nota]), [['Matematică', '½ Parțial', ''], ['Limba și literatura română', '🏠 Rămâne pentru acasă', 'Mai are de citit textul.']]);
    r = await an('PUT', `${T}/${luca.id}`, { materie: 'toate', stare: 'fara' });
    assert.deepEqual(r.body.teme.map((x) => x.materie_text), ['Toate temele']);
    r = await an('PUT', `${T}/${luca.id}`, { materie: 'romana', stare: 'gata' });
    assert.deepEqual(r.body.teme.map((x) => x.materie), ['romana'], 'o temă scoate „nu are teme”');
    r = await an('PUT', `${T}/${luca.id}`, { materie: 'romana', stare: 'sterge' });
    assert.deepEqual(r.body.teme, []);

    // 🌙 raportul de seară: bifele after-school-ului, temele intră singure, „Seara, 10 minute acasă”, fără nume la AI
    const S = `/api/after-school/${orgId}/grupe/${gid}/seara`;
    r = await an('GET', S);
    assert.equal(r.status, 200, r.text);
    assert.ok(r.body.optiuni.bife.concentrat && !r.body.optiuni.bife.dor, 'bifele after-school-ului, nu ale grădiniței');
    assert.equal(r.body.copii.find((c) => c.id === copil.id).teme.length, 2, 'temele de azi, lângă raport');
    assert.equal((await an('PUT', `${S}/zi`, { tema: 'Atelier de șah', activitati: 'Am jucat în perechi.' })).status, 200);
    assert.equal((await an('PUT', `${S}/copii/${copil.id}`, { bife: ['dor'], text: 'x' })).body.raport.bife.length, 0, 'bifa grădiniței nu trece');
    AI.setClient(null);
    const cheie = process.env.ANTHROPIC_API_KEY;
    delete process.env.ANTHROPIC_API_KEY;
    r = await an('POST', `${S}/copii/${copil.id}/propune`, { bife: ['concentrat', 'graba'] });
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.sursa, 'sablon');
    assert.match(r.body.text, /Matematică/);
    assert.match(r.body.text, /rămas de lucru pentru acasă/);
    assert.match(r.body.text, /a lucrat concentrat/);
    assert.match(r.body.text, /Atelier de șah/);
    assert.match(r.body.intrebari[0], /rămas de făcut/);
    assert.ok(r.body.joc.length > 40);
    if (cheie) process.env.ANTHROPIC_API_KEY = cheie;
    let cerere = null;
    AI.setClient({ messages: { create: async (q) => {
      cerere = q;
      return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ text: '«COPILUL» a lucrat bine la matematică.', intrebari: ['Ce problemă a fost grea?', 'Ce ai jucat la șah?'], joc: 'Zece minute de citit cu «COPILUL».' }) }] };
    } } });
    r = await an('POST', `${S}/copii/${copil.id}/propune`, { bife: ['concentrat'], nota: 'Ana Popa l-a ajutat pe Luca.' });
    assert.equal(r.body.sursa, 'ai');
    assert.equal(cerere.model, 'claude-haiku-5-5');
    const trimis = JSON.stringify(cerere);
    assert.ok(!/Ana|Popa|Luca/.test(trimis), 'niciun nume la AI');
    assert.match(trimis, /animator de after-school/);
    assert.match(trimis, /Temele de azi: Matematică/);
    assert.match(trimis, /clasa a III-a/);
    assert.equal(r.body.text, 'Ana a lucrat bine la matematică.');
    AI.setClient(null);
    r = await an('PUT', `${S}/copii/${copil.id}`, { bife: ['concentrat', 'graba'], text: 'Ana a lucrat bine.', intrebari: ['Ce a fost greu?', 'Ce ai jucat?'], joc: 'Citiți împreună 10 minute.', trimite: true });
    assert.equal(r.body.stare_raport, 'trimis');
    r = await p('GET', `/api/after-school/p/${token}`);
    assert.equal(r.body.seara.length, 1);
    assert.deepEqual(r.body.seara[0].bife.map((b) => b.nume), ['a lucrat concentrat la teme'], 'doar bifele bune, cu numele after-school-ului');
    assert.equal(r.body.seara[0].tema, 'Atelier de șah');
    assert.notEqual((await ct('GET', S)).body?.poate_scrie, true, 'contabilitatea nu scrie rapoarte');

    // paginile
    for (const url of ['/after-school', '/after-school/grupa/3', `/after-school/p/${token}`]) {
      const pg = await p('GET', url);
      assert.equal(pg.status, 200, url);
      assert.ok(pg.text.includes('js/after-school/app.js'), url);
    }

    // demo: îl face administratorul platformei; se deschide și cu produsul oprit
    Produse.seteaza('after_school', false);
    const admin = sesiune();
    assert.equal((await admin('POST', '/api/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' })).status, 200);
    assert.equal((await adm('POST', '/api/after-school/demo')).status, 403);
    r = await admin('POST', '/api/after-school/demo');
    assert.equal(r.status, 200, r.text);
    const demo = r.body.org.id;
    assert.equal(one('SELECT type FROM organizations WHERE id = ?', demo).type, 'after_school');
    r = await admin('GET', `/api/after-school/${demo}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.grupe.length, 2);
    assert.ok(r.body.grupe.every((g) => g.copii === 12));
    assert.ok(one('SELECT COUNT(*) AS n FROM as_persoane p JOIN gr_copii c ON c.id = p.copil_id WHERE c.org_id = ?', demo).n >= 48, 'lista persoanelor la fiecare copil');
    assert.ok(one('SELECT COUNT(*) AS n FROM as_preluare p JOIN gr_copii c ON c.id = p.copil_id WHERE c.org_id = ? AND p.plecat_la IS NOT NULL', demo).n > 100, 'orele din zilele trecute');
    assert.ok(one('SELECT COUNT(*) AS n FROM as_teme t JOIN gr_copii c ON c.id = t.copil_id WHERE c.org_id = ?', demo).n > 50, 'temele din ultimele zile');
    assert.equal(one('SELECT COUNT(*) AS n FROM gr_seara WHERE org_id = ? AND trimis_la IS NOT NULL', demo).n, 6, 'raportul de seară de ieri');
    assert.equal((await admin('POST', '/api/after-school/demo')).status, 200, 'se reface');
    assert.equal(one("SELECT COUNT(*) AS n FROM organizations WHERE type = 'after_school' AND demo = 1").n, 1);
  } finally {
    server.close();
  }
});
