'use strict';
// 🚶 Tura de preluare: „nu era la școală” anunță familia (Flavian, 01.01.2027). Vestea pleacă imediat (pe pagină, pe telefon,
// pe email pe loc), o singură dată pe zi; a doua bifă nu mai trimite nimic; anularea aduce o corectură, tot o dată; ce a
// oprit familia („⚙️ Ce notificări primiți”, „✉️ Deloc”) se respectă; doar ziua de azi; demo-ul nu trimite emailuri.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.VAPID_PUBLIC_KEY;
delete process.env.VAPID_PRIVATE_KEY;
delete process.env.ZI_AZI;
delete process.env.ZI_ORA;
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, all, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const Produse = require('../server/produse');
const G = require('../server/gradinita');
const T = require('../server/as-tura');
const NF = require('../server/notificari-familii');
const E = require('../server/email');

const posta = [];
E.setTransport(async (m) => { posta.push(m); return true; });

test('🚶 „nu era la școală”: familia află imediat, o dată; corectura la anulare; preferințele familiei; doar azi', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': `10.8.0.${Math.floor(Math.random() * 250)}` }, body: body && JSON.stringify(body) });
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
    Produse.seteaza('after_school', true);
    const org = Number(run("INSERT INTO organizations (name, type, phone) VALUES ('After-school Albinuța', 'after_school', '0722 000 111')").lastInsertRowid);
    cont('adm@albinuta.ro', 'Ana Administrator', org, 'director');
    const anId = cont('an@albinuta.ro', 'Radu Animator', org, 'profesor');
    const [adm, an] = await Promise.all([intra('adm@albinuta.ro'), intra('an@albinuta.ro')]);
    const API = `/api/after-school/${org}`;
    const gid = (await adm('POST', `${API}/grupe`, { nume: 'Grupa CP–II', educatoare: [anId] })).body.grupa.id;
    const copil = async (prenume) => (await adm('POST', `${API}/grupe/${gid}/copii`, { prenume, nume: 'Popa', clasa: 2, scoala: 'Școala nr. 5' })).body.copil;
    const [ana, luca, eva, mara] = [await copil('Ana'), await copil('Luca'), await copil('Eva'), await copil('Mara')];
    const s5 = (await adm('POST', `${API}/tura/scoli/din-copii`)).body.scoli[0];
    const ore = { 1: '12:00', 2: '12:00', 3: '12:00', 4: '12:00', 5: '12:00' };
    for (const c of [ana, luca, eva, mara]) assert.equal((await adm('PUT', `${API}/tura/orar/${c.id}`, { scoala_id: s5.id, ore })).status, 200);
    const azi = G.azi();
    const token = (c) => one('SELECT token FROM gr_copii WHERE id = ?', c.id).token;
    const familie = (c) => NF.pentruCopil(c.id);
    const tura = (c) => all("SELECT * FROM nf_notificari WHERE familie = ? AND tip = 'tura' ORDER BY id", familie(c));
    const bifa = (c, ce, zi = azi) => an('PUT', `${API}/tura/copii/${c.id}`, { zi, ce, la: '12:04' });
    const copilDinTura = (r, c) => r.body.runde.flatMap((x) => x.copii).find((x) => x.id === c.id);
    // emailul confirmat al familiei (implicit „auto”: fără telefon abonat, veștile vin pe email)
    const confirma = async (c, email) => {
      const n = posta.length;
      assert.equal((await NF.emailCere(familie(c), { email })).ok, true);
      const jeton = posta[n].text.match(/\/email-familie\/(\S+)/)[1];
      assert.equal(NF.emailDinLink(jeton, { aplica: true }).stare, 'confirmat');
    };
    await confirma(ana, 'mama.anei@exemplu.ro');
    await confirma(eva, 'mama.evei@exemplu.ro');
    await confirma(mara, 'mama.marei@exemplu.ro');
    NF.emailMod(familie(eva), 'nu'); // Eva: „✉️ Deloc”
    NF.salveazaPreferinte(familie(luca), { tura: false }); // Luca: a debifat „Nu a fost la școală” la „⚙️ Ce notificări primiți”
    assert.ok(NF.tipuriFamilie(familie(ana)).some((t) => t.id === 'tura'), 'felul nou apare la „Ce notificări primiți” (after-school)');
    posta.length = 0;

    // 1. prima bifă: vestea pe pagină și un email pe loc (nu doar seara), cu numele și telefonul centrului
    let r = await bifa(ana, 'lipsa');
    assert.equal(r.status, 200, r.text);
    let ns = tura(ana);
    assert.equal(ns.length, 1);
    assert.equal(ns[0].titlu, '🚶 Ana nu a fost la școală azi');
    assert.equal(ns[0].text, 'Ana nu a fost la școală azi, la ora preluării (12:04, Școala nr. 5). Dacă știți de ce, vă rugăm să ne spuneți: After-school Albinuța, 0722 000 111.');
    assert.equal(ns[0].ancora, 'tura');
    assert.equal(posta.length, 1, 'un email imediat');
    assert.equal(posta[0].to, 'mama.anei@exemplu.ro');
    assert.equal(posta[0].subject, '🚶 Ana nu a fost la școală azi');
    assert.match(posta[0].headers['List-Unsubscribe'], /\/email-familie\//, 'linkul „Nu mai primesc emailuri”');
    assert.match(posta[0].html, /Nu mai primesc emailuri/);
    assert.ok(!posta[0].html.includes('Popa'), 'fără numele de familie');
    assert.equal(ns[0].pe_email, 1, 'nu mai intră în rezumatul de seară');
    assert.deepEqual(NF.turaStare(ana.id, azi), { anuntata: true, telefon: false, email: true, corectata: false });
    if (T.ziSapt(azi)) assert.deepEqual(copilDinTura(r, ana).familia, { anuntata: true, telefon: false, email: true, corectata: false }, 'ecranul animatorului: „✉️ Familia a fost anunțată”');
    // pe pagina familiei: notificarea și bifa din cardul turei
    const pa = await fetch(`${root}/api/after-school/p/${token(ana)}/notificari`).then((x) => x.json());
    assert.ok(pa.notificari.lista.some((n) => n.tip === 'tura' && n.ic === '🚶'), 'în lista de pe pagină');
    assert.deepEqual((await fetch(`${root}/api/after-school/p/${token(ana)}/as`).then((x) => x.json())).tura.lipsa, { la: '12:04' });

    // 2. a doua bifă (aceeași zi): nimic nou
    r = await bifa(ana, 'lipsa');
    assert.equal(r.status, 200);
    assert.equal(tura(ana).length, 1);
    assert.equal(posta.length, 1, 'nu se trimite de două ori');

    // 3. anulată: corectura, pe pagină și pe email, o singură dată
    r = await bifa(ana, 'anuleaza');
    assert.equal(r.status, 200);
    ns = tura(ana);
    assert.equal(ns.length, 2);
    assert.equal(ns[1].titlu, '✓ Am greșit: Ana a fost la școală');
    assert.match(ns[1].text, /a fost o greșeală/);
    assert.equal(posta.length, 2);
    assert.equal(posta[1].subject, '✓ Am greșit: Ana a fost la școală');
    // pusă din nou și anulată din nou: niciun mesaj nou (o dată pe zi); animatorul vede că familia are și corectura
    r = await bifa(ana, 'lipsa');
    assert.equal(NF.turaStare(ana.id, azi).corectata, true);
    if (T.ziSapt(azi)) assert.equal(copilDinTura(r, ana).familia.corectata, true);
    await bifa(ana, 'anuleaza');
    assert.equal(tura(ana).length, 2);
    assert.equal(posta.length, 2);
    // „nu era” schimbată direct în „✓ L-am luat” aduce și ea corectura (la alt copil)
    await bifa(mara, 'lipsa');
    assert.equal(posta.length, 3);
    await bifa(mara, 'luat');
    assert.equal(tura(mara).length, 2);
    assert.match(tura(mara)[1].text, /ora 12:04/);
    assert.equal(posta.length, 4);

    // 4. familia a oprit aceste notificări: nimic (nici corectura); ecranul spune că nu a primit nimic
    r = await bifa(luca, 'lipsa');
    assert.equal(tura(luca).length, 0);
    assert.deepEqual(NF.turaStare(luca.id, azi), { anuntata: false, oprit: true });
    if (T.ziSapt(azi)) assert.equal(copilDinTura(r, luca).familia.oprit, true);
    await bifa(luca, 'anuleaza');
    assert.equal(tura(luca).length, 0);
    assert.equal(posta.length, 4);

    // 5. „✉️ Deloc”: vestea e pe pagină, dar fără email
    await bifa(eva, 'lipsa');
    assert.equal(tura(eva).length, 1);
    assert.equal(posta.length, 4, 'emailurile oprite rămân oprite');
    assert.equal(NF.turaStare(eva.id, azi).email, false);

    // 6. doar azi: nici bifa, nici notificarea pentru altă zi
    const ieri = G.ziPlus(azi, -1);
    assert.equal((await bifa(eva, 'lipsa', ieri)).status, 400);
    assert.equal(NF.lipsaScoala(eva.id, { zi: ieri, la: '12:00' }), null);
    assert.equal(NF.lipsaCorectata(ana.id, { zi: ieri }), null);

    // 7. rezumatul de seară nu mai trimite ce a plecat deja pe loc
    posta.length = 0;
    await NF.rezumatEmail({ fortat: true });
    assert.ok(!posta.some((m) => /nu a fost la școală|Am greșit/.test(m.html)), 'vestea nu vine a doua oară seara');

    // 8. un centru demo nu trimite emailuri (nici cu adresa confirmată)
    run('UPDATE organizations SET demo = 1 WHERE id = ?', org);
    const sara = await copil('Sara');
    await adm('PUT', `${API}/tura/orar/${sara.id}`, { scoala_id: s5.id, ore });
    run("INSERT INTO nf_email (familie, email, link, confirmat_la) VALUES (?, 'mama.sarei@exemplu.ro', 'x', datetime('now'))", familie(sara));
    posta.length = 0;
    await bifa(sara, 'lipsa');
    assert.equal(tura(sara).length, 1, 'pe pagina demo vestea apare');
    assert.equal(posta.length, 0, 'fără email la demo');
  } finally {
    server.close();
  }
});

test('demo: copilul care „nu era la școală” are vestea pe pagină, fără telefon și fără email', () => {
  ensureSuperadmin();
  const admin = one('SELECT * FROM users WHERE is_superadmin = 1 LIMIT 1');
  posta.length = 0;
  const org = require('../server/demo-after-school').refa(admin);
  assert.equal(posta.length, 0, 'refacerea demo-ului nu trimite emailuri');
  const lipsa = all("SELECT b.copil_id FROM as_tura_bifa b JOIN gr_copii c ON c.id = b.copil_id WHERE c.org_id = ? AND b.zi = ? AND b.stare = 'lipsa'", org.id, G.azi());
  for (const b of lipsa) {
    const n = one("SELECT * FROM nf_notificari WHERE familie = ? AND tip = 'tura'", NF.pentruCopil(b.copil_id));
    assert.ok(n, 'vestea e pe pagina familiei');
    assert.deepEqual([n.pe_telefon, n.pe_email], [0, 0]);
  }
});
