'use strict';
// ✏️ Profilul copilului la 3–6 ani (prenumele se poate corecta și la cei mici), 🎂 ziua de naștere opțională FĂRĂ an
// și 🌱 întrebarea anuală „a crescut?” de la 1 septembrie, în zona părintelui (Flavian, 30.12.2026). Niciodată schimbat singur.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ACASA_MICI;
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');
const { one, run } = require('../server/db');
const Produse = require('../server/produse');
const Cr = require('../server/crestere-copil');

test('ziua de naștere: doar ziua și luna, validată; 29 februarie e pe 28 în anii nebisecți', () => {
  assert.equal(Cr.ziNastere('3-14'), '03-14');
  assert.equal(Cr.ziNastere({ luna: 12, zi: 1 }), '12-01');
  assert.equal(Cr.ziNastere(''), null);
  assert.equal(Cr.ziNastere(null), null);
  assert.equal(Cr.ziNastere('02-29'), '02-29');
  for (const rau of ['02-30', '04-31', '13-01', '00-10', '2019-03-14', 'mâine']) assert.throws(() => Cr.ziNastere(rau), /zi/i, rau);
  assert.equal(Cr.ziText('03-14'), '14 martie');
  assert.equal(Cr.ziuaAzi({ zi_nastere: '03-14' }, '2027-03-14'), true);
  assert.equal(Cr.ziuaAzi({ zi_nastere: '03-14' }, '2027-03-15'), false);
  assert.equal(Cr.ziuaAzi({ zi_nastere: '02-29' }, '2027-02-28'), true);
  assert.equal(Cr.ziuaAzi({ zi_nastere: '02-29' }, '2028-02-28'), false);
  assert.equal(Cr.ziuaAzi({ zi_nastere: null }, '2027-03-14'), false);
});

test('profilul celor mici, ziua de naștere și „a crescut?” prin API', async () => {
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.3.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  const ZI = process.env.ZI_AZI;
  try {
    Produse.seteaza('acasa_mici', true);
    assert.equal((await p('POST', '/inscriere', { name: 'Ioana', email: 'ioana.crestere@ex.ro', password: 'parola123', acord: true })).status, 201);
    const mic = (await p('POST', '/copii', { first_name: 'Tudro', gender: 'M', varsta: 4 })).body.copil;
    const mare = (await p('POST', '/copii', { first_name: 'Ana', gender: 'F', grade: 2 })).body.copil;
    assert.equal(mic.din_familie, true);
    assert.equal(mic.zi_nastere, null);

    // ✏️ la cei mici: prenumele, fată/băiat și vârsta se corectează (bugul raportat de Flavian)
    let r = await p('PUT', `/copii/${mic.id}`, { first_name: 'Tudor', gender: 'M', varsta: 5, zi_nastere: '03-14' });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.copil.first_name, 'Tudor');
    assert.equal(r.body.copil.varsta, 5);
    assert.equal(r.body.copil.nivel, 'gradinita', 'rămâne la cei mici');
    assert.equal(r.body.copil.zi_nastere, '03-14');
    assert.equal(one('SELECT zi_nastere FROM students WHERE id = ?', mic.id).zi_nastere, '03-14', 'fără an');
    assert.equal((await p('PUT', `/copii/${mic.id}`, { varsta: 9 })).status, 400);
    assert.equal((await p('PUT', `/copii/${mic.id}`, { zi_nastere: '02-31' })).status, 400);
    // un alt câmp nu șterge ziua; un câmp gol o șterge
    assert.equal((await p('PUT', `/copii/${mic.id}`, { first_name: 'Tudor' })).body.copil.zi_nastere, '03-14');
    assert.equal((await p('PUT', `/copii/${mare.id}`, { zi_nastere: '9-1' })).body.copil.zi_nastere, '09-01');
    assert.equal((await p('PUT', `/copii/${mare.id}`, { zi_nastere: '' })).body.copil.zi_nastere, null);

    // 🎂 ziua de azi
    process.env.ZI_AZI = '2027-03-14';
    let eu = (await p('GET', '/eu')).body;
    assert.equal(eu.copii.find((c) => c.id === mic.id).ziua_azi, true);
    assert.equal(eu.copii.find((c) => c.id === mare.id).ziua_azi, false);

    // 🌱 de ziua lui NU se întreabă nimic (Flavian: doar de la 1 septembrie, când începe școala)
    run("UPDATE students SET profil_la = '2026-10-01' WHERE id = ?", mic.id);
    run("UPDATE students SET profil_la = '2026-10-01', grade = 2 WHERE id = ?", mare.id);
    eu = (await p('GET', '/eu')).body;
    assert.equal(eu.copii.find((c) => c.id === mic.id).crestere, null, 'de ziua lui: nimic');
    assert.equal(eu.copii.find((c) => c.id === mare.id).crestere, null, 'martie: nimic');
    process.env.ZI_AZI = '2027-08-31';
    assert.equal((await p('GET', '/eu')).body.copii.find((c) => c.id === mare.id).crestere, null, 'încă vacanță');

    // de la 1 septembrie: ambii copii, până răspunde părintele (și în octombrie, și în martie)
    process.env.ZI_AZI = '2027-09-01';
    eu = (await p('GET', '/eu')).body;
    let q = eu.copii.find((c) => c.id === mare.id).crestere;
    assert.deepEqual({ fel: q.fel, acum: q.acum, nou: q.nou }, { fel: 'clasa', acum: 2, nou: 3 });
    q = eu.copii.find((c) => c.id === mic.id).crestere;
    assert.deepEqual({ fel: q.fel, acum: q.acum, nou: q.nou }, { fel: 'varsta', acum: 5, nou: 6 });
    assert.equal(one('SELECT grade FROM students WHERE id = ?', mare.id).grade, 2, 'nimic schimbat automat');
    process.env.ZI_AZI = '2028-03-20';
    assert.ok((await p('GET', '/eu')).body.copii.find((c) => c.id === mare.id).crestere, 'rămâne până răspunde');

    // „Nu acum”: nu mai întreabă anul acesta; anul următor, da
    r = await p('POST', `/copii/${mare.id}/crestere`, { raspuns: 'nu' });
    assert.equal(r.status, 200);
    assert.equal(r.body.copil.crestere, null);
    assert.equal(r.body.copil.grade, 2);
    process.env.ZI_AZI = '2028-08-31';
    assert.equal((await p('GET', '/eu')).body.copii.find((c) => c.id === mare.id).crestere, null);
    process.env.ZI_AZI = '2028-09-01';
    assert.equal((await p('GET', '/eu')).body.copii.find((c) => c.id === mare.id).crestere?.nou, 3);
    // „Da”: clasa crește cu unu, o singură dată
    r = await p('POST', `/copii/${mare.id}/crestere`, { raspuns: 'da' });
    assert.equal(r.body.copil.grade, 3);
    assert.equal(r.body.copil.crestere, null);
    assert.equal((await p('POST', `/copii/${mare.id}/crestere`, { raspuns: 'da' })).status, 409, 'o singură dată');
    assert.equal((await p('POST', `/copii/${mic.id}/crestere`, { raspuns: 'poate' })).status, 400);
    r = await p('POST', `/copii/${mic.id}/crestere`, { raspuns: 'da' });
    assert.equal(r.body.copil.varsta, 6);
    process.env.ZI_AZI = '2029-09-02';
    assert.equal((await p('GET', '/eu')).body.copii.find((c) => c.id === mic.id).crestere, null, 'la 6 ani: nu mai crește la cei mici');

    // părintele schimbă singur clasa din ✏️ Modifică: nu mai întrebăm
    assert.ok((await p('GET', '/eu')).body.copii.find((c) => c.id === mare.id).crestere);
    r = await p('PUT', `/copii/${mare.id}`, { grade: 4 });
    assert.equal(r.body.copil.crestere, null);
    // clasa a IV-a nu are „următoarea” aici
    process.env.ZI_AZI = '2030-09-02';
    assert.equal((await p('GET', '/eu')).body.copii.find((c) => c.id === mare.id).crestere, null);
    // un copil adăugat după 1 septembrie nu e întrebat în același an; în anul următor, da
    const nou = (await p('POST', '/copii', { first_name: 'Ilie', gender: 'M', grade: 1 })).body.copil;
    run("UPDATE students SET created_at = '2030-09-10 08:00:00', profil_la = NULL WHERE id = ?", nou.id);
    process.env.ZI_AZI = '2030-09-20';
    assert.equal((await p('GET', '/eu')).body.copii.find((c) => c.id === nou.id).crestere, null);
    process.env.ZI_AZI = '2031-09-03';
    r = await p('POST', `/copii/${nou.id}/crestere`, { raspuns: 'da' });
    assert.equal(r.body.copil.grade, 2);

    // 🏫 copilul legat de școală: profilul îl schimbă învățătorul și nu e întrebat
    const { intrebare } = Cr;
    const ana = { ...one('SELECT * FROM students WHERE id = ?', nou.id), profil_la: '2027-01-01', crestere_gata: null };
    assert.equal(intrebare({ ...ana, org_id: -1 }, '2028-09-05'), null);
    assert.equal(intrebare(ana, '2028-09-05')?.fel, 'clasa');
  } finally {
    if (ZI == null) delete process.env.ZI_AZI; else process.env.ZI_AZI = ZI;
    server.close();
  }
});

test('interfața: ✏️ Modifică la fiecare copil (și la cei mici), ziua fără an, „La mulți ani!” doar înregistrat', () => {
  const PUB = path.join(__dirname, '..', 'public', 'js');
  const fam = fs.readFileSync(path.join(PUB, 'familie.js'), 'utf8');
  const mici = fs.readFileSync(path.join(PUB, 'mici', 'app.js'), 'utf8');
  const copilMic = fam.slice(fam.indexOf('function copilMicInZona'), fam.indexOf('async function setariCopil'));
  assert.match(copilMic, /✏️ Modifică/, 'zona părintelui: și copilul de 3–6 ani are ✏️ Modifică');
  assert.match(fam, /✏️ Modifică/);
  assert.match(mici, /✏️/, '/mici: setările părintelui au profilul');
  for (const cod of [fam, mici]) {
    assert.match(cod, /fără an/);
    assert.match(cod, /\/crestere/);
    assert.ok(!/speechSynthesis/.test(cod), 'fără vocea dispozitivului');
  }
  assert.match(mici, /SPUNE\.laMultiAni/);
  assert.match(fam, /spuneText\('La mulți ani!'\)/);
});
