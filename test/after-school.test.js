'use strict';
// 🎒 After-school-ul: produs separat (tipul after_school, comutatorul AFTER_SCHOOL, pagina /after-school), pe același
// nucleu ca grădinița, cu cuvintele lui (administrator, animator, recepție), clasa și școala copilului, fără porțiile
// și fără biroul școlii (plata lunii e „💳 Încasările”). Un after-school nu se deschide prin rutele grădiniței și nici invers. Manualul lui e separat.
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
  const surse = tx(['js/centru/portal.js', 'js/centru/sosire-ora.js', 'js/centru/demo-bara.js', 'js/centru/ajutor.js', 'js/centru/teme-scoala.js', 'js/centru/pornire.js', 'js/centru/trusa-tipar.js', 'js/centru/scaneaza-qr.js', 'js/centru/plata.js', 'js/centru/parinte.js', 'js/centru/as-tura.js', 'js/centru/parinte-as.js', 'js/notificari-familie.js', 'js/centru/acorduri.js', 'js/centru/album.js', 'js/centru/album-familie.js', 'js/centru/incidente.js', 'js/centru/incidente-familie.js', 'js/expeditie/expeditie.js', 'js/centru/inscrieri.js', 'js/centru/inscriere.js', 'js/centru/reinscrieri.js', 'js/centru/cluburi.js', 'js/centru/cluburi-ecran.js', 'js/centru/tabara.js', 'js/piese/portal.mjs', 'js/experimente/portal.mjs'].map(citeste).join('\n'));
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
    assert.deepEqual(r.body.preluare.persoane, [{ id: r.body.preluare.persoane[0].id, nume: 'Maria Popa', relatie: 'mama', cod: r.body.preluare.persoane[0].cod }]);
    assert.match(r.body.preluare.persoane[0].cod, /^\d{4}$/, '🔐 codul de predare, doar pe pagina familiei');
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

// 💳 Încasările after-school-ului (P1-4) și 🔐 codul de predare (P1-3)
test('încasările: abonamentul pe program, masa din prezență, opționalele, reducerea pentru frați, CSV-ul pentru facturare', async () => {
  const H = require('../server/gradinita-hrana');
  const { all } = require('../server/db');
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.4.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch {}
      return { status: res.status, body: json, text, tip: res.headers.get('content-type') };
    };
  };
  const intra = async (email, org, rol) => {
    const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, email, hashPassword('parola123')).lastInsertRowid);
    run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', org, id, rol);
    const s = sesiune();
    assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200);
    return s;
  };
  try {
    Produse.seteaza('after_school', true);
    const org = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Bufnița', 'after_school')").lastInsertRowid);
    const adm = await intra('adm@bufnita.ro', org, 'director');
    const ct = await intra('ct@bufnita.ro', org, 'contabilitate');
    const rec = await intra('rec@bufnita.ro', org, 'secretariat');
    const an = await intra('an@bufnita.ro', org, 'profesor');
    const gid = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Grupa III–IV', 'combinata', 'normal')", org).lastInsertRowid);
    const copil = (p, n, t) => Number(run('INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, token, clasa) VALUES (?, ?, ?, ?, ?, 3)', org, gid, p, n, t).lastInsertRowid);
    const ana = copil('Ana', 'Pop', 'tokenIncasariAnaxxxxxxxxx');
    const ion = copil('Ion', 'Pop', 'tokenIncasariIonxxxxxxxxx');
    const eva = copil('Eva', 'Rusu', 'tokenIncasariEvaxxxxxxxxx');
    const B = `/api/after-school/${org}`;
    const L = '2026-11';
    const zile = H.zileGradinita(org, L).zile.length;

    // cine vede și cine schimbă
    assert.equal((await an('GET', `${B}/hrana/luna/${L}`)).status, 403, 'animatorul nu vede încasările');
    assert.equal((await rec('GET', `${B}/hrana/luna/${L}`)).status, 200, 'recepția vede');
    assert.equal((await rec('PUT', `${B}/hrana/setari`, { taxa_normal: '600' })).status, 403, 'recepția nu schimbă prețurile');
    assert.match((await rec('PUT', `${B}/hrana/setari`, { taxa_normal: '600' })).body.error, /administratorul/);

    // prețurile: complet 650 lei + masa 20 lei/zi, scurt 450 lei + gustarea 8 lei/zi, doar teme 300 lei; frați 10%
    let r = await ct('PUT', `${B}/hrana/setari`, { taxa_normal: '650', tarif_normal: '20', taxa_prelungit: '450', tarif_prelungit: '8', taxa_saptamanal: '300', tarif_saptamanal: '', report: 'toate', reducere_frati: '10', cont_plata: 'RO49 AAAA 1B31 0075 9384 0000 · Bufnița SRL' });
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.setari.reducere_frati, 10);
    assert.equal((await ct('PUT', `${B}/hrana/setari`, { reducere_frati: '150' })).status, 400);

    // opționalele
    assert.equal((await rec('POST', `${B}/cluburi`, { nume: 'Engleză', pret: '150' })).status, 403);
    assert.equal((await adm('POST', `${B}/cluburi`, { nume: 'E', pret: '150' })).status, 400);
    r = await adm('POST', `${B}/cluburi`, { nume: 'Engleză', pret: '150' });
    assert.equal(r.status, 201, r.text);
    r = await adm('POST', `${B}/cluburi`, { nume: 'Șah', pret: '120,50' });
    const [eng, sah] = ['Engleză', 'Șah'].map((n) => r.body.cluburi.find((c) => c.nume === n));
    assert.equal(sah.pret, 12050);

    // copiii: Ana complet + engleză și șah; Ion (fratele ei) scurt, cu reducere; Eva doar teme, plătitorul pe factură
    assert.equal((await adm('PUT', `${B}/hrana/copii/${ana}`, { program: 'complet', cluburi: [eng.id, sah.id], platitor: 'Maria Pop' })).status, 200);
    assert.equal((await adm('PUT', `${B}/hrana/copii/${ion}`, { program: 'scurt', frate: true })).status, 200);
    assert.equal((await adm('PUT', `${B}/hrana/copii/${eva}`, { program: 'teme', scutire: 20 })).status, 200);
    assert.equal((await adm('PUT', `${B}/hrana/copii/${eva}`, { program: 'nu' })).status, 400);
    assert.equal((await adm('PUT', `${B}/hrana/copii/${eva}`, { cluburi: [99999] })).status, 400);

    // masa din prezență: Ana a lipsit 2 zile în octombrie (se reportează toate)
    for (const zi of H.zileGradinita(org, '2026-10').zile.slice(0, 2)) run('INSERT INTO gr_prezenta (copil_id, zi, prezent) VALUES (?, ?, 0)', ana, zi);
    r = await ct('GET', `${B}/hrana/luna/${L}`);
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.as, true);
    assert.deepEqual(Object.keys(r.body.programe), ['complet', 'scurt', 'teme']);
    const rand = (id) => r.body.randuri.find((x) => x.copil_id === id);
    const a = rand(ana);
    assert.deepEqual([a.program, a.taxa, a.brut, a.report_zile, a.report_bani, a.cluburi, a.cluburi_text, a.frati], ['complet', 65000, zile * 2000, 2, 4000, 27050, 'Engleză, Șah', 0]);
    assert.equal(a.de_plata, 65000 + zile * 2000 - 4000 + 27050, 'abonament + masă − report + opționale');
    const i = rand(ion);
    assert.deepEqual([i.program_text, i.taxa, i.frati, i.frate], ['Program scurt', 45000, 4500, true], 'reducerea pentru frați: 10% din abonament');
    assert.equal(i.de_plata, 45000 - 4500 + zile * 800);
    const e = rand(eva);
    assert.equal(e.de_plata, Math.round(30000 * 0.8), 'doar teme, fără masă, cu reducere 20%');
    assert.equal(r.body.totaluri.de_plata, a.de_plata + i.de_plata + e.de_plata);

    // CSV pentru facturare: un rând pe poziție; rândurile fiecărui copil dau exact „De plată”
    r = await ct('GET', `${B}/hrana/luna/${L}/facturare.csv`);
    assert.equal(r.status, 200);
    assert.match(r.tip, /text\/csv/);
    const linii = r.text.replace(/^\ufeff/, '').split('\r\n').map((l) => l.split(';').map((x) => x.replace(/^"|"$/g, '')));
    assert.deepEqual(linii[0], H.COLOANE_FACTURARE);
    assert.deepEqual(H.COLOANE_FACTURARE, ['Luna', 'Client', 'Copilul', 'Grupa', 'Produs', 'Cantitate', 'UM', 'Pret unitar', 'Valoare', 'Moneda', 'Referinta']);
    const aleAnei = linii.filter((l) => l[2] === 'Ana Pop');
    assert.ok(aleAnei.every((l) => l[1] === 'Maria Pop' && l[9] === 'RON'), 'plătitorul pe factură');
    assert.deepEqual(aleAnei.map((l) => l[4].split(',')[0]), ['Abonament after-school', 'Masa', 'Report masă', 'Opțional Engleză', 'Opțional Șah']);
    for (const [nume, x] of [['Ana Pop', a], ['Ion Pop', i], ['Eva Rusu', e]]) {
      const suma = linii.filter((l) => l[2] === nume).reduce((t, l) => t + Math.round(Number(l[8]) * 100), 0);
      assert.equal(suma, x.de_plata, nume);
    }
    assert.ok(linii.some((l) => l[2] === 'Ion Pop' && /Reducere pentru frați/.test(l[4]) && Number(l[8]) === -45));
    assert.ok(linii.some((l) => l[2] === 'Eva Rusu' && l[1] === 'Familia Eva Rusu' && l[4] === 'Reducere 20%'));
    assert.equal((await an('GET', `${B}/hrana/luna/${L}/facturare.csv`)).status, 403);

    // închiderea: părintele vede „Cât aveți de plată”, cu programul, opționalele și contul; luna închisă păstrează sumele
    assert.equal((await sesiune()('GET', '/api/after-school/p/tokenIncasariAnaxxxxxxxxx')).body.plata, null, 'nimic înainte de închidere');
    assert.equal((await ct('POST', `${B}/hrana/luna/${L}/inchide`, {})).status, 200);
    assert.equal((await adm('POST', `${B}/cluburi`, { nume: 'Robotică', pret: '200' })).status, 201);
    assert.equal((await adm('DELETE', `${B}/cluburi/${eng.id}`)).status, 200);
    r = await ct('GET', `${B}/hrana/luna/${L}`);
    assert.equal(rand(ana).cluburi, 27050, 'luna închisă nu se schimbă');
    assert.equal(rand(ana).cluburi_text, 'Engleză, Șah');
    assert.deepEqual(rand(ana).optionale, [{ nume: 'Engleză', pret: 15000 }, { nume: 'Șah', pret: 12050 }]);
    r = await ct('GET', `${B}/hrana/luna/${L}/facturare.csv`);
    assert.ok(r.text.includes('Opțional Engleză') && r.text.includes('Opțional Șah'), 'luna închisă păstrează fiecare opțional cu prețul lui');
    r = await sesiune()('GET', '/api/after-school/p/tokenIncasariAnaxxxxxxxxx');
    const pl = r.body.plata;
    assert.equal(pl.luni[0].de_plata, a.de_plata);
    assert.deepEqual([pl.luni[0].program_text, pl.luni[0].cluburi_text, pl.luni[0].cluburi], ['Program complet', 'Engleză, Șah', 27050]);
    assert.match(pl.cont, /RO49/);
    assert.equal(pl.referinta, `${L} Ana Pop`);
    assert.equal((await sesiune()('GET', '/api/after-school/p/tokenIncasariIonxxxxxxxxx')).body.plata.luni[0].frati, 4500);
    // după închidere, opționalele de acum: șah și robotică (engleza a fost scoasă)
    r = await ct('GET', `${B}/hrana/luna/2026-12`);
    assert.equal(rand(ana).cluburi_text, 'Șah');
    assert.equal(all('SELECT * FROM as_club_copil WHERE club_id = ?', eng.id).length, 0);
  } finally {
    Produse.seteaza('after_school', false);
    server.close();
  }
});

test('codul de predare: fiecare persoană are cod (doar familia îl vede), codul de o zi, potrivirea la plecare, limita', async () => {
  const A = require('../server/after-school');
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.5.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch {}
      return { status: res.status, body: json, text };
    };
  };
  try {
    Produse.seteaza('after_school', true);
    const org = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Coduri', 'after_school')").lastInsertRowid);
    const uid = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES ('an@coduri.ro', 'Ana Animator', ?, 0, datetime('now'))", hashPassword('parola123')).lastInsertRowid);
    run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'profesor')", org, uid);
    const gid = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Grupa CP', 'combinata', 'normal')", org).lastInsertRowid);
    run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', gid, uid);
    const cid = Number(run("INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, token, clasa) VALUES (?, ?, 'Luca', 'Stan', 'tokenCoduriLucaxxxxxxxxxx', 0)", org, gid).lastInsertRowid);
    const an = sesiune();
    assert.equal((await an('POST', '/api/auth/login', { email: 'an@coduri.ro', password: 'parola123' })).status, 200);
    const P = `/api/after-school/${org}/grupe/${gid}/preluare`;
    const L = `/api/after-school/${org}/grupe/${gid}/copii/${cid}/persoane`;
    let r = await an('POST', L, { nume: 'Maria Stan', relatie: 'mama' });
    assert.equal(r.status, 201, r.text);
    await an('POST', L, { nume: 'Ion Stan', relatie: 'bunicul' });
    // personalul nu vede codurile, nicăieri
    assert.ok(r.body.persoane.every((p) => p.are_cod && !('cod' in p)));
    const coduri = one('SELECT GROUP_CONCAT(cod) AS c FROM as_persoane WHERE copil_id = ?', cid).c.split(',');
    assert.equal(coduri.length, 2);
    assert.ok(coduri.every((c) => /^\d{4}$/.test(c)) && coduri[0] !== coduri[1]);
    r = await an('GET', P);
    for (const c of coduri) assert.ok(!r.text.includes(`"${c}"`), 'codul nu apare la personal');

    // familia vede codurile pe pagina ei și le poate schimba
    const p = sesiune();
    const PP = '/api/after-school/p/tokenCoduriLucaxxxxxxxxxx';
    r = await p('GET', PP);
    const maria = r.body.preluare.persoane.find((x) => x.nume === 'Maria Stan');
    assert.equal(maria.cod, coduri[0]);
    r = await p('POST', `${PP}/predare/${maria.id}/cod-nou`);
    assert.equal(r.status, 200, r.text);
    const codMaria = r.body.preluare.persoane.find((x) => x.id === maria.id).cod;
    assert.notEqual(codMaria, coduri[0], 'cod nou');
    assert.equal((await p('POST', `${PP}/predare/99999/cod-nou`)).status, 404);
    // codul de o zi, pentru cineva care vine o singură dată
    assert.equal((await p('POST', `${PP}/predare/zi`, { nume: 'Dan' })).status, 400, 'numele și prenumele');
    r = await p('POST', `${PP}/predare/zi`, { nume: 'Dan Vecinul', relatie: 'altcineva' });
    assert.equal(r.status, 201, r.text);
    const zi1 = r.body.preluare.coduri_zi[0];
    assert.ok(/^\d{4}$/.test(zi1.cod) && zi1.cod !== codMaria);
    r = await an('GET', P);
    assert.deepEqual(r.body.copii[0].coduri_zi.map((x) => [x.nume, x.cod]), [['Dan Vecinul', undefined]], 'personalul vede numele, nu codul');

    // la plecare: codul bun arată numele; cel greșit atenționează și se notează; plecarea nu e oprită
    assert.equal((await an('PUT', `${P}/${cid}`, { ce: 'sosire', la: '12:00' })).status, 200);
    r = await an('POST', `${P}/${cid}/cod`, { cod: codMaria });
    assert.deepEqual(r.body, { potrivit: true, nume: 'Maria Stan', relatie: 'mama', de_o_zi: false });
    r = await an('POST', `${P}/${cid}/cod`, { cod: zi1.cod });
    assert.deepEqual([r.body.potrivit, r.body.nume, r.body.de_o_zi], [true, 'Dan Vecinul', true]);
    assert.equal((await an('POST', `${P}/${cid}/cod`, { cod: coduri[0] })).body.potrivit, false, 'codul vechi nu mai merge');
    const gresit = ['0000', '1111', '2222', '3333', '4444', '5555', '6666', '7777', '8888', '9999'].find((c) => ![codMaria, zi1.cod, coduri[1]].includes(c));
    r = await an('PUT', `${P}/${cid}`, { ce: 'plecare', cod: gresit, luat_de: 'Cineva Necunoscut', la: '17:00' });
    assert.equal(r.status, 200, r.text);
    assert.deepEqual([r.body.cod.potrivit, r.body.autorizat, r.body.copii[0].cod, r.body.copii[0].luat_de], [false, false, 'gresit', 'Cineva Necunoscut'], 'atenționare, nu blocare');
    assert.ok(one("SELECT COUNT(*) AS n FROM activity_log WHERE org_id = ? AND action LIKE 'cod de predare greșit%'", org).n >= 2, 'se notează în jurnal');
    assert.equal((await an('PUT', `${P}/${cid}`, { ce: 'anuleaza_plecarea' })).status, 200);
    r = await an('PUT', `${P}/${cid}`, { ce: 'plecare', cod: codMaria, luat_de: '', la: '17:05' });
    assert.deepEqual([r.body.autorizat, r.body.copii[0].cod, r.body.copii[0].luat_de], [true, 'ok', 'Maria Stan'], 'codul bun pune numele');
    // limita: după 5 coduri greșite azi, verificarea se oprește (plecarea tot se poate nota, cu numele)
    for (let k = 0; k < 5; k++) await an('POST', `${P}/${cid}/cod`, { cod: gresit });
    r = await an('POST', `${P}/${cid}/cod`, { cod: codMaria });
    assert.equal(r.status, 429);
    assert.match(r.body.error, /sunați părintele/);
    assert.equal((await an('PUT', `${P}/${cid}`, { ce: 'anuleaza_plecarea' })).status, 200);
    r = await an('PUT', `${P}/${cid}`, { ce: 'plecare', cod: codMaria, luat_de: 'Maria Stan', la: '17:10' });
    assert.equal(r.status, 200, 'limita nu oprește plecarea');
    assert.equal(r.body.cod.oprit, true);

    // codul de o zi merge doar azi; a doua zi nu mai e în listă și nu se mai potrivește
    run("UPDATE as_cod_zi SET zi = '2020-01-01' WHERE copil_id = ?", cid);
    run('DELETE FROM as_cod_gresit WHERE copil_id = ?', cid);
    assert.equal(A.verificaCod({ id: uid }, { id: cid, org_id: org, prenume: 'Luca' }, require('../server/gradinita').azi(), zi1.cod).potrivit, false, 'codul de ieri nu mai merge');
    r = await p('GET', PP);
    assert.deepEqual(r.body.preluare.coduri_zi, []);
    // familia își șterge codul de o zi
    r = await p('POST', `${PP}/predare/zi`, { nume: 'Dan Vecinul' });
    r = await p('DELETE', `${PP}/predare/zi/${r.body.preluare.coduri_zi[0].id}`);
    assert.deepEqual(r.body.preluare.coduri_zi, []);
    // persoanele vechi (fără cod) primesc cod când familia își deschide pagina
    run('UPDATE as_persoane SET cod = NULL WHERE copil_id = ?', cid);
    r = await p('GET', PP);
    assert.ok(r.body.preluare.persoane.every((x) => /^\d{4}$/.test(x.cod)));
  } finally {
    Produse.seteaza('after_school', false);
    server.close();
  }
});
