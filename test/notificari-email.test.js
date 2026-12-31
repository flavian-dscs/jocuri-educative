'use strict';
// ✉️ Notificările familiilor pe email (pentru cei fără telefon abonat) și ⏰ „copilul nu a ajuns încă” (doar personalul).
// Email: adresa se confirmă din linkul semnat (GET doar arată, POST confirmă), un singur rezumat pe zi, seara, cu ce e necitit;
// implicit doar fără telefon abonat; „Nu mai primesc emailuri” din fiecare email; codurile de predare nu pleacă niciodată;
// paginile demo nu trimit nimic. „Nu a ajuns încă”: ora obișnuită (personalul sau familia), 15 minute, zile de lucru.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.VAPID_PUBLIC_KEY;
delete process.env.VAPID_PRIVATE_KEY;
delete process.env.ZI_AZI;
delete process.env.ZI_ORA;
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const Produse = require('../server/produse');
const G = require('../server/gradinita');
const A = require('../server/after-school');
const NF = require('../server/notificari-familii');
const E = require('../server/email');

test('✉️ emailul familiei și ⏰ nu a ajuns încă', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, redirect: 'manual', headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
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
  const posta = [];
  E.setTransport(async (m) => { posta.push(m); return true; });
  try {
    Produse.seteaza('gradinita', true);
    Produse.seteaza('after_school', true);
    const orgId = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Ghiocel', 'gradinita')").lastInsertRowid);
    const edId = cont('ed@ghiocel.ro', 'Elena Educatoare', orgId, 'profesor');
    cont('dir@ghiocel.ro', 'Dana Director', orgId, 'director');
    const dir = await intra('dir@ghiocel.ro');
    const ed = await intra('ed@ghiocel.ro');
    const B = `/api/gradinita/${orgId}`;
    const gid = (await dir('POST', `${B}/grupe`, { nume: 'Grupa Mică', nivel: 'mica', program: 'normal', educatoare: [edId] })).body.grupa.id;
    const ana = (await dir('POST', `${B}/grupe/${gid}/copii`, { prenume: 'Ana', nume: 'Popa', varsta: 4 })).body.copil;
    const pa = `/api/gradinita/p/${ana.link.split('/').pop()}`;
    const fa = sesiune();
    const fam = NF.pentruCopil(ana.id);

    // fără adresă: pagina arată doar că se poate (serverul trimite emailuri: transportul de test)
    let r = await fa('GET', `${pa}/notificari`);
    assert.deepEqual([r.body.notificari.email.trimise, r.body.notificari.email.adresa, r.body.notificari.email.demo], [true, null, false]);
    assert.equal((await fa('POST', `${pa}/notificari/email`, { email: 'nu-e-adresa' })).status, 400);
    assert.equal((await fa('PUT', `${pa}/notificari/email`, { mod: 'mereu' })).status, 400, 'fără adresă nu se alege modul');

    // adresa: pleacă emailul de confirmare (fără date despre copil în afară de prenume), adresa apare pe jumătate ascunsă
    r = await fa('POST', `${pa}/notificari/email`, { email: 'Mama.Anei@Exemplu.ro' });
    assert.equal(r.status, 201);
    assert.deepEqual([r.body.notificari.email.adresa, r.body.notificari.email.confirmat, r.body.notificari.email.primeste], ['m•••@exemplu.ro', false, false]);
    assert.equal(posta.length, 1);
    assert.equal(posta[0].to, 'mama.anei@exemplu.ro');
    assert.match(posta[0].subject, /Confirmați adresa/);
    assert.ok(!posta[0].html.includes('Popa'), 'fără numele de familie al copilului');
    const link = posta[0].text.match(/https?:\/\/\S+\/email-familie\/(\S+)/);
    assert.ok(link, 'linkul de confirmare');
    const jeton = link[1];
    // GET doar arată (antivirusul care deschide linkul nu confirmă nimic); POST confirmă
    r = await fa('GET', `/email-familie/${jeton}`);
    assert.equal(r.status, 200);
    assert.match(r.text, /✓ Confirm adresa/);
    assert.equal(one('SELECT confirmat_la FROM nf_email WHERE familie = ?', fam).confirmat_la, null);
    assert.match((await fa('GET', `/email-familie/${jeton.slice(0, -2)}xx`)).text, /Linkul nu e valabil/, 'semnătura greșită');
    r = await fa('POST', `/email-familie/${jeton}`);
    assert.match(r.text, /adresa e confirmată/);
    assert.ok(one('SELECT confirmat_la FROM nf_email WHERE familie = ?', fam).confirmat_la);
    r = await fa('GET', `${pa}/notificari`);
    assert.deepEqual([r.body.notificari.email.confirmat, r.body.notificari.email.mod, r.body.notificari.email.primeste], [true, 'auto', true]);

    // rezumatul zilei: doar după ora 19 (sau forțat), cu ce e necitit; codul de predare nu intră
    posta.length = 0;
    await ed('POST', `${B}/anunturi`, { grupa_id: gid, titlu: 'Serbarea de iarnă', text: 'Vineri, la ora 10, în sala mare.' });
    NF.adauga(fam, 'raport', { cheie: 'test-raport-citit', titlu: '🌙 Raport citit deja', text: 'x' });
    const citit = one("SELECT id FROM nf_notificari WHERE cheie = 'test-raport-citit'").id;
    NF.marcheazaCitite(fam, [citit]);
    run("INSERT INTO nf_notificari (familie, tip, cheie, titlu, text) VALUES (?, 'predare', 'test-cod', '🔐 Cod de o zi: 4821', 'secret')", fam);
    process.env.ZI_ORA = '12';
    assert.equal(await NF.rezumatEmail(), 0, 'la prânz nu pleacă');
    process.env.ZI_ORA = '19';
    assert.equal(await NF.rezumatEmail(), 1);
    assert.equal(posta.length, 1);
    const m = posta[0];
    assert.equal(m.to, 'mama.anei@exemplu.ro');
    assert.match(m.subject, /^Veștile zilei despre Ana, de la grădiniță$/);
    assert.match(m.html, /Serbarea de iarnă/);
    assert.ok(!m.html.includes('Raport citit deja'), 'ce a citit pe pagină nu mai vine pe email');
    assert.ok(!m.html.includes('4821') && !m.text.includes('4821'), 'codurile de predare nu pleacă pe email');
    assert.match(m.html, /Nu mai primesc emailuri/);
    assert.match(m.headers['List-Unsubscribe'], /\/email-familie\//);
    assert.equal(await NF.rezumatEmail(), 0, 'o dată pe zi');
    // a doua zi: doar ce e nou
    process.env.ZI_AZI = G.ziPlus(G.azi(), 1);
    posta.length = 0;
    assert.equal(await NF.rezumatEmail(), 0, 'nimic nou: niciun email');
    NF.adauga(fam, 'anunt', { cheie: 'test-anunt-2', titlu: '📣 Excursie', text: 'Joi mergem la muzeu.' });
    process.env.ZI_AZI = G.ziPlus(G.azi(), 2);
    assert.equal(await NF.rezumatEmail(), 1);
    assert.match(posta[0].html, /Excursie/);
    assert.ok(!posta[0].html.includes('Serbarea'), 'ce a plecat deja nu mai pleacă');

    // ⚙️ un fel de notificare oprit nu intră nici în email (nici în listă)
    await fa('PUT', `${pa}/notificari/preferinte`, { tipuri: { anunt: false } });
    NF.adauga(fam, 'anunt', { cheie: 'test-anunt-3', titlu: '📣 Oprit', text: 'nu' });
    process.env.ZI_AZI = G.ziPlus(G.azi(), 3);
    posta.length = 0;
    assert.equal(await NF.rezumatEmail(), 0);
    await fa('PUT', `${pa}/notificari/preferinte`, { tipuri: { anunt: true } });

    // 📱 cu un telefon abonat: „auto” nu mai trimite; „mereu” trimite
    run('INSERT INTO nf_push (familie, link, endpoint, p256dh, auth) VALUES (?, ?, ?, ?, ?)', fam, require('node:crypto').createHash('sha256').update(ana.link.split('/').pop()).digest('base64url').slice(0, 32), 'https://push.ex/abc1234567', 'B'.repeat(87), 'a'.repeat(22));
    assert.equal((await fa('GET', `${pa}/notificari`)).body.notificari.email.primeste, false, 'are telefon: auto = fără email');
    NF.adauga(fam, 'cerere', { cheie: 'test-cerere', titlu: '✉️ Răspuns', text: 'Da.' });
    process.env.ZI_AZI = G.ziPlus(G.azi(), 4);
    assert.equal(await NF.rezumatEmail(), 0);
    assert.equal((await fa('PUT', `${pa}/notificari/email`, { mod: 'mereu' })).status, 200);
    process.env.ZI_AZI = G.ziPlus(G.azi(), 5);
    assert.equal(await NF.rezumatEmail(), 1, 'mereu: și cu telefon');
    // 🔕 „Nu mai primesc emailuri” din email (semnat): GET arată, POST oprește
    const opr = posta.at(-1).text.match(/Nu mai primesc emailuri: \S+\/email-familie\/(\S+)/)[1];
    assert.match((await fa('GET', `/email-familie/${opr}`)).text, /🔕 Nu mai primesc emailuri/);
    assert.equal(one('SELECT mod FROM nf_email WHERE familie = ?', fam).mod, 'mereu');
    assert.match((await fa('POST', `/email-familie/${opr}`)).text, /nu mai primiți emailuri/);
    assert.equal(one('SELECT mod FROM nf_email WHERE familie = ?', fam).mod, 'nu');
    NF.adauga(fam, 'cerere', { cheie: 'test-cerere-2', titlu: '✉️ Alt răspuns', text: 'Nu.' });
    process.env.ZI_AZI = G.ziPlus(G.azi(), 6);
    posta.length = 0;
    assert.equal(await NF.rezumatEmail(), 0, 'oprit: nimic');

    // limita confirmărilor: 3 pe zi
    run('DELETE FROM nf_email WHERE familie = ?', fam);
    for (let i = 0; i < 3; i++) assert.equal((await fa('POST', `${pa}/notificari/email`, { email: `alt${i}@exemplu.ro` })).status, 201);
    assert.equal((await fa('POST', `${pa}/notificari/email`, { email: 'al4lea@exemplu.ro' })).status, 400);
    // un link nou al familiei: adresa trebuie confirmată din nou (cine avea linkul vechi nu mai primește nimic)
    await dir('POST', `${B}/grupe/${gid}/copii/${ana.id}/link-nou`, {});
    assert.equal(NF.emailStare(fam).adresa, null);
    assert.equal((await fa('DELETE', `${pa}/notificari/email`)).status, 404, 'linkul vechi nu mai merge');

    // 🧪 centrul demo: emailurile nu pleacă
    run('UPDATE organizations SET demo = 1 WHERE id = ?', orgId);
    const nou = one('SELECT token FROM gr_copii WHERE id = ?', ana.id).token;
    r = await fa('POST', `/api/gradinita/p/${nou}/notificari/email`, { email: 'demo@exemplu.ro' });
    assert.equal(r.status, 400);
    assert.match(r.body.error, /demo/);
    run('UPDATE organizations SET demo = 0 WHERE id = ?', orgId);
    delete process.env.ZI_AZI;
    delete process.env.ZI_ORA;

    // ⏰ ora obișnuită de sosire: o pune familia sau personalul; „nu a ajuns încă” doar pentru personal
    const pn = `/api/gradinita/p/${nou}`;
    assert.equal((await fa('PUT', `${pn}/ora-sosire`, { ora: '8:00' })).status, 400);
    r = await fa('PUT', `${pn}/ora-sosire`, { ora: '08:00' });
    assert.deepEqual([r.status, r.body.ora_sosire], [200, '08:00']);
    assert.equal((await fa('GET', pn)).body.preluare.ora_sosire, '08:00');
    const bogdan = (await dir('POST', `${B}/grupe/${gid}/copii`, { prenume: 'Bogdan', nume: 'Ene', varsta: 5 })).body.copil;
    r = await ed('PUT', `${B}/grupe/${gid}/copii/${bogdan.id}`, { ora_sosire: '08:30' });
    assert.deepEqual([r.status, r.body.copil.ora_sosire], [200, '08:30']);
    const zi = G.azi();
    const lucru = ![0, 6].includes(new Date(`${zi}T12:00:00Z`).getUTCDay());
    const copii = () => G.copiiGrupei(gid);
    let lipsa = A.nuAuAjuns(copii(), zi, '08:20');
    assert.deepEqual([...lipsa.keys()], lucru ? [ana.id] : [], 'Ana (8:00) da, Bogdan (8:30) încă nu');
    if (lucru) assert.deepEqual(lipsa.get(ana.id), { ora: '08:00', minute: 20 });
    assert.equal(A.nuAuAjuns(copii(), zi, '08:14').size, 0, 'sub 15 minute: nimic');
    assert.equal(A.nuAuAjuns(copii(), G.ziPlus(zi, -1), '10:00').size, 0, 'doar azi');
    // absența anunțată de familie: nu apare
    await fa('POST', `${pn}/cereri`, { tip: 'absenta', de: zi, pana: zi, text: 'E răcită.' });
    assert.ok(!A.nuAuAjuns(copii(), zi, '10:00').has(ana.id), 'absența anunțată');
    run("DELETE FROM gr_cereri WHERE copil_id = ? AND tip = 'absenta'", ana.id);
    // notat (sosit sau absent): nu mai apare
    if (lucru) {
      assert.deepEqual([...A.nuAuAjuns(copii(), zi, '10:00').keys()].sort(), [ana.id, bogdan.id].sort());
      await ed('PUT', `${B}/grupe/${gid}/prezenta`, { copii: [{ id: bogdan.id, prezent: false }] });
      assert.deepEqual([...A.nuAuAjuns(copii(), zi, '10:00').keys()], [ana.id], 'Bogdan e trecut absent');
      // zi liberă a grădiniței: nimic
      run("INSERT INTO gr_zile_libere (org_id, zi, motiv) VALUES (?, ?, 'test')", orgId, zi);
      assert.equal(A.nuAuAjuns(copii(), zi, '10:00').size, 0, 'zi liberă');
      run('DELETE FROM gr_zile_libere WHERE org_id = ? AND zi = ?', orgId, zi);
      // după 3 ore de la ora obișnuită, alerta se stinge (rămâne „📋 Prezența de azi nu e notată”)
      assert.ok(A.nuAuAjuns(copii(), zi, '11:00').has(ana.id), '3 ore: încă da');
      assert.ok(!A.nuAuAjuns(copii(), zi, '11:01').has(ana.id), 'peste 3 ore: nu');
      // prin portal (ora de acum): Ana, cu ora de acum 20 de minute, apare la personal, în grupă și pe prima pagină; familia nu primește nimic
      const acum = A.ora();
      const m = Number(acum.slice(0, 2)) * 60 + Number(acum.slice(3, 5)) - 20;
      const oraAna = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
      if (m >= 0) {
        await ed('PUT', `${B}/grupe/${gid}/copii/${ana.id}`, { ora_sosire: oraAna });
        r = await ed('GET', `${B}/grupe/${gid}/preluare`);
        const x = r.body.copii.find((c) => c.id === ana.id);
        assert.equal(x.ora_sosire, oraAna);
        assert.equal(x.nu_a_ajuns.ora, oraAna);
        r = await ed('GET', `${B}/nu-au-ajuns`);
        assert.deepEqual(r.body.grupe.map((g) => [g.grupa_id, g.copii.map((c) => c.prenume)]), [[gid, ['Ana']]]);
        assert.equal((await ed('GET', B)).body.grupe.find((g) => g.id === gid).nu_au_ajuns, 1);
        assert.ok(!(await fa('GET', `${pn}/notificari`)).body.notificari.lista.some((n) => /nu a ajuns/i.test(n.titlu)), 'familia nu primește nimic automat');
        // a sosit: dispare
        await ed('PUT', `${B}/grupe/${gid}/preluare/${ana.id}`, { ce: 'sosire' });
        assert.equal((await ed('GET', `${B}/nu-au-ajuns`)).body.grupe.length, 0);
      }
    }
    // fără oră: nimic; contabilitatea nu schimbă ora
    assert.equal((await ed('PUT', `${B}/grupe/${gid}/copii/${ana.id}`, { ora_sosire: '' })).body.copil.ora_sosire, null);
  } finally {
    E.setTransport(null);
    server.close();
  }
});
