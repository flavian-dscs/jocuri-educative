'use strict';
// 🔔 Notificările familiilor de pe pagina părinților (grădinița, after-school-ul, școala): evenimentele ajung doar la
// familia copilului, o singură dată („a sosit” o dată pe zi), după preferințe, cu „marchează citite”, cu ștergerea după
// 90 de zile; pe telefon doar cu cheile VAPID în variabilele serverului (fără ele, opțiunea nu apare).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.VAPID_PUBLIC_KEY;
delete process.env.VAPID_PRIVATE_KEY;
delete process.env.VAPID_SUBJECT;
const crypto = require('node:crypto');
const test = require('node:test');
const assert = require('node:assert/strict');
const webpush = require('web-push');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, all, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const { seedDemo } = require('../server/seed-demo');
const Produse = require('../server/produse');
const G = require('../server/gradinita');
const NF = require('../server/notificari-familii');
const P = require('../server/push');

/** Decriptarea unui mesaj Web Push (RFC 8291, aes128gcm), ca la telefon: verifică ce pleacă spre serviciul de notificări. */
function decripteaza(corp, { privata, publica, auth }) {
  const salt = corp.subarray(0, 16);
  const idlen = corp[20];
  const cheieServer = corp.subarray(21, 21 + idlen);
  const cifrat = corp.subarray(21 + idlen);
  const ecdh = crypto.createECDH('prime256v1');
  ecdh.setPrivateKey(privata);
  const secret = ecdh.computeSecret(cheieServer);
  const info = Buffer.concat([Buffer.from('WebPush: info\0'), publica, cheieServer]);
  const ikm = Buffer.from(crypto.hkdfSync('sha256', secret, auth, info, 32));
  const cek = Buffer.from(crypto.hkdfSync('sha256', ikm, salt, Buffer.from('Content-Encoding: aes128gcm\0'), 16));
  const nonce = Buffer.from(crypto.hkdfSync('sha256', ikm, salt, Buffer.from('Content-Encoding: nonce\0'), 12));
  const d = crypto.createDecipheriv('aes-128-gcm', cek, nonce);
  d.setAuthTag(cifrat.subarray(cifrat.length - 16));
  const text = Buffer.concat([d.update(cifrat.subarray(0, cifrat.length - 16)), d.final()]);
  return text.subarray(0, text.lastIndexOf(2)).toString('utf8'); // după text: 0x02 și umplutura
}

test('Web Push: cheile VAPID și mesajul criptat (aes128gcm) se pot citi de telefon; fără chei, opțiunea lipsește', () => {
  assert.equal(NF.pushDisponibil(), false, 'fără variabile: fără telefon');
  const k = webpush.generateVAPIDKeys();
  // telefonul: o pereche de chei P-256 și secretul de autentificare
  const tel = crypto.createECDH('prime256v1');
  tel.generateKeys();
  const auth = crypto.randomBytes(16);
  const sub = { endpoint: 'https://push.exemplu.ro/abc123456789', keys: { p256dh: tel.getPublicKey().toString('base64url'), auth: auth.toString('base64url') } };
  const mesaj = NF.mesajTelefon({ familie: 'c:7', tip: 'sosire', titlu: '🚪 Ana a ajuns la grădiniță', text: 'A sosit la ora 08:05.', ancora: 'azi' }, '/gradinita/p/COD');
  assert.deepEqual(mesaj, { title: '🚪 Ana a ajuns la grădiniță', body: 'A sosit la ora 08:05.', url: '/gradinita/p/COD#azi', tag: 'nf-c:7-sosire' });
  const det = webpush.generateRequestDetails(sub, JSON.stringify(mesaj), { vapidDetails: { subject: 'mailto:test@exemplu.ro', publicKey: k.publicKey, privateKey: k.privateKey }, TTL: 60 });
  assert.equal(det.headers['Content-Encoding'], 'aes128gcm');
  assert.match(det.headers.Authorization, new RegExp(`^vapid t=[\\w-]+\\.[\\w-]+\\.[\\w-]+, k=${k.publicKey}$`));
  // semnătura VAPID (ES256) se verifică cu cheia publică
  const [h64, p64, s64] = det.headers.Authorization.slice(8).split(',')[0].split('.');
  const jwt = JSON.parse(Buffer.from(p64, 'base64url'));
  assert.equal(jwt.aud, 'https://push.exemplu.ro');
  assert.equal(jwt.sub, 'mailto:test@exemplu.ro');
  const pub = crypto.createPublicKey({ key: { kty: 'EC', crv: 'P-256', x: Buffer.from(k.publicKey, 'base64url').subarray(1, 33).toString('base64url'), y: Buffer.from(k.publicKey, 'base64url').subarray(33).toString('base64url') }, format: 'jwk' });
  assert.ok(crypto.verify('sha256', Buffer.from(`${h64}.${p64}`), { key: pub, dsaEncoding: 'ieee-p1363' }, Buffer.from(s64, 'base64url')));
  // telefonul decriptează exact ce am trimis
  const citit = decripteaza(det.body, { privata: tel.getPrivateKey(), publica: tel.getPublicKey(), auth });
  assert.deepEqual(JSON.parse(citit), mesaj);
});

test('notificările familiilor: grădinița, after-school-ul și școala', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.7.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch {}
      return { status: res.status, body: json };
    };
  };
  const cont = (email, nume, orgId, rol) => {
    const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, nume, hashPassword('parola123')).lastInsertRowid);
    run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', orgId, id, rol);
    return id;
  };
  const intra = async (email) => { const s = sesiune(); assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200); return s; };
  const trimise = [];
  let raspunsTelefon = null; // 410: telefonul a oprit notificările
  P.setSender(async (sub, payload) => {
    if (raspunsTelefon) throw Object.assign(new Error('gone'), { statusCode: raspunsTelefon });
    trimise.push({ endpoint: sub.endpoint, ...JSON.parse(payload) });
  });
  try {
    Produse.seteaza('gradinita', true);
    Produse.seteaza('after_school', true);
    const orgId = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Albinuța', 'gradinita')").lastInsertRowid);
    const edId = cont('ed@albinuta.ro', 'Elena Educatoare', orgId, 'profesor');
    cont('dir@albinuta.ro', 'Dana Director', orgId, 'director');
    const dir = await intra('dir@albinuta.ro');
    const ed = await intra('ed@albinuta.ro');
    const B = `/api/gradinita/${orgId}`;
    let r = await dir('POST', `${B}/grupe`, { nume: 'Grupa Fluturașilor', nivel: 'mica', program: 'normal', educatoare: [edId] });
    const gid = r.body.grupa.id;
    const ana = (await dir('POST', `${B}/grupe/${gid}/copii`, { prenume: 'Ana', nume: 'Popa', varsta: 4 })).body.copil;
    const bogdan = (await dir('POST', `${B}/grupe/${gid}/copii`, { prenume: 'Bogdan', nume: 'Ene', varsta: 5 })).body.copil;
    const tokA = ana.link.split('/').pop();
    const tokB = bogdan.link.split('/').pop();
    const fa = sesiune();
    const fb = sesiune();
    const pa = `/api/gradinita/p/${tokA}`;
    const pb = `/api/gradinita/p/${tokB}`;

    // pagina familiei: lista goală, fără telefon (fără cheile VAPID în variabile)
    r = await fa('GET', pa);
    assert.equal(r.status, 200);
    assert.deepEqual([r.body.notificari.lista, r.body.notificari.necitite, r.body.notificari.telefon], [[], 0, { disponibil: false }]);
    assert.deepEqual(r.body.notificari.preferinte.map((t) => t.id), ['sosire', 'plecare', 'raport', 'anunt', 'cerere', 'plata', 'reinscriere', 'incident', 'medicament'], 'la grădiniță: fără „mesaj de la învățător”');
    assert.equal((await fa('POST', `${pa}/notificari/telefon`, { abonament: { endpoint: 'https://push.ex/1234567890', keys: { p256dh: 'B'.repeat(87), auth: 'a'.repeat(22) } } })).status, 404, 'fără chei: nu se abonează');
    assert.equal((await fa('GET', '/api/gradinita/p/linkgresitlinkgresit1234/notificari')).status, 404);

    // 🚪 prezența de azi: „e azi la grădiniță”, o singură dată; apoi sosirea cu ora o actualizează (tot una)
    await ed('PUT', `${B}/grupe/${gid}/prezenta`, { copii: [{ id: ana.id, prezent: true }, { id: bogdan.id, prezent: false }] });
    await ed('PUT', `${B}/grupe/${gid}/prezenta`, { copii: [{ id: ana.id, prezent: true }] });
    let la = (await fa('GET', `${pa}/notificari`)).body.notificari;
    assert.equal(la.lista.length, 1);
    assert.equal(la.lista[0].tip, 'sosire');
    assert.match(la.lista[0].titlu, /Ana a ajuns la grădiniță/);
    assert.equal((await fb('GET', `${pb}/notificari`)).body.notificari.lista.length, 0, 'absentul nu primește „a sosit”');
    r = await ed('PUT', `${B}/grupe/${gid}/preluare/${ana.id}`, { ce: 'sosire', la: '08:05' });
    assert.equal(r.status, 200);
    la = (await fa('GET', `${pa}/notificari`)).body.notificari;
    assert.equal(la.lista.length, 1, 'o singură „a sosit” pe zi');
    assert.equal(la.lista[0].text, 'A sosit la ora 08:05.');
    // 👋 plecarea, cu cine
    await ed('POST', `${B}/grupe/${gid}/copii/${ana.id}/persoane`, { nume: 'Maria Popa', relatie: 'bunica' });
    r = await ed('PUT', `${B}/grupe/${gid}/preluare/${ana.id}`, { ce: 'plecare', la: '16:30', luat_de: 'Maria Popa' });
    assert.equal(r.status, 200);
    la = (await fa('GET', `${pa}/notificari`)).body.notificari;
    assert.equal(la.lista[0].tip, 'plecare');
    assert.equal(la.lista[0].text, 'La ora 16:30, cu Maria Popa.');
    // plecarea anulată (greșeală): notificarea se retrage
    await ed('PUT', `${B}/grupe/${gid}/preluare/${ana.id}`, { ce: 'anuleaza_plecarea' });
    assert.ok(!(await fa('GET', `${pa}/notificari`)).body.notificari.lista.some((n) => n.tip === 'plecare'));
    await ed('PUT', `${B}/grupe/${gid}/preluare/${ana.id}`, { ce: 'plecare', la: '16:40', luat_de: 'Maria Popa' });

    // 📣 anunțul grupei: la amândouă familiile; șters: dispare
    r = await ed('POST', `${B}/anunturi`, { grupa_id: gid, titlu: 'Serbarea de iarnă', text: 'Vineri, la ora 10, în sala mare.' });
    assert.equal(r.status, 201);
    const aid = r.body.id;
    assert.ok((await fa('GET', `${pa}/notificari`)).body.notificari.lista.some((n) => n.tip === 'anunt' && n.titlu === '📣 Serbarea de iarnă'));
    assert.ok((await fb('GET', `${pb}/notificari`)).body.notificari.lista.some((n) => n.tip === 'anunt'));
    const alt = (await ed('POST', `${B}/anunturi`, { grupa_id: gid, titlu: 'Greșit', text: 'Anunț trimis din greșeală.' })).body.id;
    await ed('DELETE', `${B}/anunturi/${alt}`);
    assert.ok(!(await fa('GET', `${pa}/notificari`)).body.notificari.lista.some((n) => n.titlu.includes('Greșit')), 'anunțul șters se retrage');
    assert.ok(aid);

    // ✉️ cererea familiei: răspunsul ajunge doar la familia care a scris
    const cerere = (await fa('POST', `${pa}/cereri`, { tip: 'alta', text: 'Ana are nevoie de o bluză de schimb?' })).body.cerere;
    r = await ed('PUT', `${B}/grupe/${gid}/cereri/${cerere.id}`, { stare: 'rezolvata', raspuns: 'Da, vă rog, una subțire.' });
    assert.equal(r.status, 200);
    la = (await fa('GET', `${pa}/notificari`)).body.notificari;
    assert.ok(la.lista.some((n) => n.tip === 'cerere' && n.text === 'Da, vă rog, una subțire.' && /rezolvată/.test(n.titlu)));
    assert.ok(!(await fb('GET', `${pb}/notificari`)).body.notificari.lista.some((n) => n.tip === 'cerere'), 'nimic despre alt copil');

    // 🌙 raportul de seară trimis
    r = await ed('PUT', `${B}/grupe/${gid}/seara/copii/${ana.id}`, { text: 'Ana a construit un turn din cuburi.', trimite: true });
    assert.equal(r.status, 200);
    la = (await fa('GET', `${pa}/notificari`)).body.notificari;
    assert.ok(la.lista.some((n) => n.tip === 'raport' && n.titlu === '🌙 Ziua la grădiniță: Ana' && n.ancora === 'seara'));
    assert.ok(!JSON.stringify((await fb('GET', `${pb}/notificari`)).body).includes('turn din cuburi'), 'raportul Anei nu ajunge la altă familie');

    // 💰 luna închisă: suma de plată; plata primită
    assert.equal((await dir('PUT', `${B}/hrana/setari`, { tarif_normal: '10' })).status, 200);
    const luna = G.azi().slice(0, 7);
    r = await dir('POST', `${B}/hrana/luna/${luna}/inchide`, {});
    assert.equal(r.status, 200);
    la = (await fa('GET', `${pa}/notificari`)).body.notificari;
    const plata = la.lista.find((n) => n.tip === 'plata');
    assert.match(plata.titlu, /^💰 De plată pentru \S+ \d{4}: [\d.,]+ lei$/);
    assert.equal(plata.ancora, 'plata');
    await dir('PUT', `${B}/hrana/luna/${luna}/platit/${ana.id}`, { platit: true });
    assert.ok((await fa('GET', `${pa}/notificari`)).body.notificari.lista.some((n) => n.titlu.startsWith('✓ Am primit plata')));
    await dir('PUT', `${B}/hrana/luna/${luna}/platit/${ana.id}`, { platit: false });
    assert.ok(!(await fa('GET', `${pa}/notificari`)).body.notificari.lista.some((n) => n.titlu.startsWith('✓ Am primit plata')), 'plata scoasă: se retrage');
    await dir('POST', `${B}/hrana/luna/${luna}/redeschide`, {});
    assert.ok(!(await fa('GET', `${pa}/notificari`)).body.notificari.lista.some((n) => n.tip === 'plata'), 'luna redeschisă: suma veche dispare');

    // necitite și „marchează citite” (doar ale familiei)
    la = (await fa('GET', pa)).body.notificari;
    assert.ok(la.necitite >= 4);
    const necititeB = (await fb('GET', `${pb}/notificari`)).body.notificari.necitite;
    r = await fa('POST', `${pa}/notificari/citite`, {});
    assert.equal(r.body.notificari.necitite, 0);
    assert.ok(r.body.notificari.lista.every((n) => n.citita));
    assert.equal((await fb('GET', `${pb}/notificari`)).body.notificari.necitite, necititeB, 'cealaltă familie nu e atinsă');
    // marcarea cu id-uri: id-ul altei familii nu se marchează
    const idB = (await fb('GET', `${pb}/notificari`)).body.notificari.lista[0].id;
    await fa('POST', `${pa}/notificari/citite`, { ids: [idB] });
    assert.equal((await fb('GET', `${pb}/notificari`)).body.notificari.necitite, necititeB);

    // ⚙️ preferințele: Bogdan nu mai vrea „a sosit”; anunțurile vin în continuare
    r = await fb('PUT', `${pb}/notificari/preferinte`, { tipuri: { sosire: false, mesaj: false, inventat: false } });
    assert.equal(r.status, 200);
    assert.deepEqual(r.body.notificari.preferinte.filter((t) => !t.pornit).map((t) => t.id), ['sosire']);
    await ed('PUT', `${B}/grupe/${gid}/prezenta`, { copii: [{ id: bogdan.id, prezent: true }] });
    assert.ok(!(await fb('GET', `${pb}/notificari`)).body.notificari.lista.some((n) => n.tip === 'sosire'), 'oprit: nu apare');
    await ed('POST', `${B}/anunturi`, { grupa_id: gid, titlu: 'Excursie', text: 'Marți mergem la muzeu.' });
    assert.ok((await fb('GET', `${pb}/notificari`)).body.notificari.lista.some((n) => n.titlu === '📣 Excursie'));

    // 🎒 after-school: aceleași evenimente, cu cuvintele lui
    const asId = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Ghiocel', 'after_school')").lastInsertRowid);
    const anId = cont('an@ghiocel.ro', 'Radu Animator', asId, 'profesor');
    cont('adm@ghiocel.ro', 'Ana Administrator', asId, 'director');
    const adm = await intra('adm@ghiocel.ro');
    const an = await intra('an@ghiocel.ro');
    const AB = `/api/after-school/${asId}`;
    const ag = (await adm('POST', `${AB}/grupe`, { nume: 'Grupa CP–II', educatoare: [anId] })).body.grupa.id;
    const luca = (await adm('POST', `${AB}/grupe/${ag}/copii`, { prenume: 'Luca', nume: 'Rusu', clasa: '1' })).body.copil;
    const pl = `/api/after-school/p/${luca.link.split('/').pop()}`;
    await an('PUT', `${AB}/grupe/${ag}/preluare/${luca.id}`, { ce: 'sosire', la: '12:30' });
    const fl = sesiune();
    la = (await fl('GET', `${pl}/notificari`)).body.notificari;
    assert.equal(la.lista[0].titlu, '🚪 Luca a ajuns la after-school');
    assert.equal(la.preferinte.find((t) => t.id === 'raport').nume, 'Raportul zilei e gata');
    const cl = (await fl('POST', `${pl}/cereri`, { tip: 'alta', text: 'Poate rămâne până la 18?' })).body.cerere;
    await an('PUT', `${AB}/grupe/${ag}/cereri/${cl.id}`, { stare: 'vazuta' });
    la = (await fl('GET', `${pl}/notificari`)).body.notificari;
    const t = la.lista.find((n) => n.tip === 'cerere').titlu;
    assert.ok(!/educatoar/i.test(t) && /animator/i.test(t), t);
    assert.equal((await fl('GET', `/api/gradinita/p/${luca.link.split('/').pop()}/notificari`)).status, 404, 'linkul after-school-ului nu merge pe grădiniță');

    // 🏫 școala: pagina părinților primește raportul zilei, anunțurile, mesajele și răspunsurile (doar elevii cu link)
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const c2 = one('SELECT * FROM classes WHERE org_id = ? AND grade = 2', org);
    const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY id', c2.id);
    const tok = 'n'.repeat(10) + 'NotificariTest1';
    run('UPDATE students SET parent_token = ? WHERE id = ?', tok, elevi[0].id);
    run('UPDATE students SET parent_token = NULL WHERE id = ?', elevi[1].id);
    const { anuntaFamilia } = require('../server/routes/legatura');
    anuntaFamilia(elevi.slice(0, 2).map((e) => e.id), { title: '📣 Ședința cu părinții', text: 'Joi, la ora 17.', tag: 'lp-anunt-1', tip: 'anunt', cheie: 'anunt:s:999' });
    anuntaFamilia(elevi.slice(0, 2).map((e) => e.id), { title: '📣 Ședința cu părinții', text: 'Joi, la ora 17.', tag: 'lp-anunt-1', tip: 'anunt', cheie: 'anunt:s:999' });
    const fs1 = sesiune();
    la = (await fs1('GET', `/api/parinte/${tok}/notificari`)).body.notificari;
    assert.equal(la.lista.length, 1, 'același anunț o singură dată');
    assert.equal(la.lista[0].ancora, 'scoala');
    assert.ok(la.preferinte.some((x) => x.id === 'mesaj') && !la.preferinte.some((x) => x.id === 'sosire'), 'la școală: fără sosire și plecare');
    assert.equal(one("SELECT COUNT(*) AS n FROM nf_notificari WHERE familie = ?", NF.pentruElev(elevi[1].id)).n, 0, 'fără link: nimic');
    // mesajul învățătoarei, prin ruta reală
    const inv = sesiune();
    assert.equal((await inv('POST', '/api/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    r = await inv('POST', `/api/classes/${c2.id}/legatura/elevi/${elevi[0].id}/mesaje`, { text: 'Mâine aduceți acuarelele.' });
    assert.equal(r.status, 201);
    la = (await fs1('GET', `/api/parinte/${tok}/notificari`)).body.notificari;
    assert.ok(la.lista.some((n) => n.tip === 'mesaj' && n.text === 'Mâine aduceți acuarelele.'));
    r = await fs1('POST', `/api/parinte/${tok}/notificari/citite`, {});
    assert.equal(r.body.notificari.necitite, 0);
    assert.equal((await fs1('GET', '/api/parinte/xxxxxxxxxxxxxxxxxxxxxxxx/notificari')).status, 404);

    // 🗑️ ștergerea după 90 de zile
    const fam = NF.pentruCopil(ana.id);
    run("INSERT INTO nf_notificari (familie, tip, cheie, titlu, created_at) VALUES (?, 'anunt', 'vechi-91', 'Vechi', datetime('now', '-91 days'))", fam);
    run("INSERT INTO nf_notificari (familie, tip, cheie, titlu, created_at) VALUES (?, 'anunt', 'vechi-89', 'Mai nou', datetime('now', '-89 days'))", fam);
    assert.equal(NF.curata(), 1);
    assert.ok(one("SELECT 1 AS x FROM nf_notificari WHERE cheie = 'vechi-89'"));
    assert.ok(!one("SELECT 1 AS x FROM nf_notificari WHERE cheie = 'vechi-91'"));

    // 📱 cu cheile VAPID în variabile: butonul apare, telefonul se abonează, notificările noi pleacă doar la familia lui
    const k = webpush.generateVAPIDKeys();
    process.env.VAPID_PUBLIC_KEY = k.publicKey;
    process.env.VAPID_PRIVATE_KEY = k.privateKey;
    r = await fa('GET', `${pa}/notificari`);
    assert.deepEqual(r.body.notificari.telefon, { disponibil: true, cheie: k.publicKey, telefoane: 0 });
    const tel = (n) => ({ endpoint: `https://push.exemplu.ro/telefon-${n}-abcdef`, keys: { p256dh: crypto.createECDH('prime256v1').generateKeys().toString('base64url'), auth: crypto.randomBytes(16).toString('base64url') } });
    const t1 = tel(1);
    assert.equal((await fa('POST', `${pa}/notificari/telefon`, { abonament: { endpoint: 'http://rau.ro/x' } })).status, 400);
    r = await fa('POST', `${pa}/notificari/telefon`, { abonament: t1 });
    assert.equal(r.status, 201);
    assert.equal(r.body.notificari.telefon.telefoane, 1);
    assert.equal(trimise.pop().title, '🔔 Gata: notificările vin pe acest telefon', 'mesajul de probă');
    assert.equal((await fa('POST', `${pa}/notificari/telefon`, { abonament: t1 })).body.notificari.telefon.telefoane, 1, 'același telefon nu se dublează');
    trimise.length = 0;
    const t2 = tel(2);
    await fa('POST', `${pa}/notificari/telefon`, { abonament: t2 });
    trimise.length = 0;
    assert.equal((await fa('POST', `${pa}/notificari/telefon/stare`, { endpoint: t2.endpoint })).body.abonat, true);
    assert.equal((await fb('POST', `${pb}/notificari/telefon/stare`, { endpoint: t2.endpoint })).body.abonat, false, 'alt link: alt abonament');
    await ed('POST', `${B}/anunturi`, { grupa_id: gid, titlu: 'Ziua portocalie', text: 'Mâine venim îmbrăcați în portocaliu.' });
    await new Promise((x) => setTimeout(x, 50));
    assert.deepEqual(trimise.map((x) => x.endpoint).sort(), [t1.endpoint, t2.endpoint], 'pe ambele telefoane ale familiei Anei, nimic la Bogdan');
    assert.equal(trimise[0].title, '📣 Ziua portocalie');
    assert.equal(trimise[0].url, `/gradinita/p/${tokA}#anunturi`);
    // aceeași notificare actualizată nu mai sună
    trimise.length = 0;
    await ed('PUT', `${B}/grupe/${gid}/seara/copii/${ana.id}`, { text: 'Ana a construit un turn din cuburi și un pod.', trimite: true });
    await new Promise((x) => setTimeout(x, 50));
    assert.equal(trimise.length, 0, 'raportul retrimis doar se actualizează');
    // telefonul care a oprit notificările (410) iese din listă
    raspunsTelefon = 410;
    await ed('POST', `${B}/anunturi`, { grupa_id: gid, titlu: 'Program scurt', text: 'Vineri închidem la 13.' });
    await new Promise((x) => setTimeout(x, 50));
    raspunsTelefon = null;
    assert.equal(NF.telefoane(fam), 0);
    // un link nou (dat de grădiniță): telefoanele abonate cu linkul vechi nu mai primesc nimic
    await fa('POST', `${pa}/notificari/telefon`, { abonament: t1 });
    trimise.length = 0;
    const nou = (await dir('POST', `${B}/grupe/${gid}/copii/${ana.id}/link-nou`)).body.copil;
    assert.notEqual(nou.link, ana.link);
    await ed('POST', `${B}/anunturi`, { grupa_id: gid, titlu: 'După linkul nou', text: 'Text.' });
    await new Promise((x) => setTimeout(x, 50));
    assert.equal(trimise.length, 0, 'linkul vechi nu mai primește');
    assert.equal(one('SELECT COUNT(*) AS n FROM nf_push WHERE familie = ?', fam).n, 0);
    // „🔕 Opriți pe acest telefon”
    const pn = `/api/gradinita/p/${nou.link.split('/').pop()}`;
    await fa('POST', `${pn}/notificari/telefon`, { abonament: t2 });
    r = await fa('POST', `${pn}/notificari/telefon/opreste`, { endpoint: t2.endpoint });
    assert.equal(r.body.notificari.telefon.telefoane, 0);
    // cel mult 20 pe telefon într-o zi; restul rămân pe pagină
    await fa('POST', `${pn}/notificari/telefon`, { abonament: t2 });
    trimise.length = 0;
    for (let i = 0; i < NF.MAX_PE_TELEFON_ZI + 3; i++) NF.adauga(fam, 'anunt', { cheie: `rafala-${i}`, titlu: `Anunț ${i}`, text: 'x' });
    await new Promise((x) => setTimeout(x, 100));
    const peTelefonAzi = one("SELECT COUNT(*) AS n FROM nf_notificari WHERE familie = ? AND pe_telefon = 1 AND created_at > datetime('now', '-1 day')", fam).n;
    assert.equal(peTelefonAzi, NF.MAX_PE_TELEFON_ZI);
    assert.ok(trimise.length <= NF.MAX_PE_TELEFON_ZI);
    // pagina școlii are și ea butonul (aceleași chei)
    assert.equal((await fs1('GET', `/api/parinte/${tok}/notificari`)).body.notificari.telefon.disponibil, true);
    delete process.env.VAPID_PUBLIC_KEY;
    delete process.env.VAPID_PRIVATE_KEY;
    assert.equal((await fa('GET', `${pn}/notificari`)).body.notificari.telefon.disponibil, false, 'cheile scoase: butonul dispare');
  } finally {
    server.close();
  }
});

test('pagina părinților: cardul 🔔 vine dintr-un singur modul, folosit de grădiniță, after-school și școală', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const citeste = (f) => fs.readFileSync(path.join(__dirname, '..', 'public', f), 'utf8');
  assert.match(citeste('js/centru/parinte.js'), /from '\.\.\/notificari-familie\.js'/);
  assert.match(citeste('parinte.html'), /from '\/js\/notificari-familie\.js'/);
  const m = citeste('js/notificari-familie.js');
  for (const t of ['🔔 Primiți notificări pe telefon', '✓ Marchează citite', '⚙️ Ce notificări primiți', '🔕 Opriți pe acest telefon', '💾 Salvează alegerile']) assert.ok(m.includes(t), t);
  assert.ok(!/import /.test(m.replace(/^\/\/.*$/gm, '')), 'modulul nu cere nimic (primește h)');
  // service worker-ul deschide pagina din notificare (nu doar aplicația pentru familii)
  assert.match(citeste('sw.js'), /pathname === tinta/);
});
