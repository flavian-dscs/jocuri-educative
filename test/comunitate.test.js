'use strict';
// Comunitatea: prieteni aprobați de părinți, reacții, recordul personal, „👋 Prietenii care au jucat săptămâna asta”
// și provocările între prieteni. Fără ligă și fără clasament (Liga săptămânii a fost scoasă pe 29.12.2026).
process.env.DB_FILE = ':memory:';
process.env.LIMITA_ZILNICA = 'da'; // testele verifică și limita de timp (oprită în perioada de test)
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const C = require('../server/comunitate');
const F = require('../server/familie');
const SC = require('../server/setari-copil');

test('prieteni, reacții, recordul, cine a jucat și provocări', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json() };
    };
  };
  const zi = (z) => (process.env.ZI_AZI = z);
  zi('2027-01-05'); // marți
  const mama = sesiune();
  const tata = sesiune();
  try {
    await mama.call(null, 'POST', '/inscriere', { email: 'mama@ex.ro', password: 'parola123', acord: true });
    const ana = (await mama('POST', '/copii', { first_name: 'Ana-Maria', grade: 2, gender: 'F' })).body.copil;
    const ionut = (await mama('POST', '/copii', { first_name: 'Ionuț', grade: 2, gender: 'M' })).body.copil;
    await tata('POST', '/inscriere', { email: 'tata@ex.ro', password: 'parola123', acord: true });
    const dan = (await tata('POST', '/copii', { first_name: 'Dan', grade: 2, gender: 'M' })).body.copil;

    // codurile de prieten
    let pm = (await mama('GET', '/prieteni')).body.copii;
    const codAna = pm.find((c) => c.id === ana.id).cod;
    assert.match(codAna, /^ANAMARIA-\d{6}$/);
    assert.match((await tata('GET', '/prieteni')).body.copii[0].cod, /^DAN-\d{6}$/);
    const codDan = (await tata('GET', '/prieteni')).body.copii[0].cod;

    // frații devin prieteni direct
    const codIonut = pm.find((c) => c.id === ionut.id).cod;
    assert.equal((await mama('POST', '/prieteni/cerere', { copil: ana.id, cod: codIonut })).body.prieteni, true);

    // cerere greșită / către propriul copil
    assert.equal((await mama('POST', '/prieteni/cerere', { copil: ana.id, cod: 'NIMENI-0000' })).status, 400);
    assert.equal((await mama('POST', '/prieteni/cerere', { copil: ana.id, cod: codAna })).status, 400);
    assert.equal((await mama('POST', '/prieteni/cerere', { copil: dan.id, cod: codDan })).status, 404, 'nu poate trimite pentru copilul altcuiva');

    // mama trimite cerere pentru Ana către Dan (codul scris cu litere mici și fără liniuță)
    const r = await mama('POST', '/prieteni/cerere', { copil: ana.id, cod: codDan.toLowerCase().replace('-', '') });
    assert.equal(r.status, 201);
    assert.equal(r.body.trimisa, true);
    assert.equal(C.suntPrieteni(ana.id, dan.id), false, 'nu sunt prieteni până nu aprobă tata');
    assert.equal((await tata('GET', '/eu')).body.cereri_prieteni, 1);
    const pt = (await tata('GET', '/prieteni')).body.copii[0];
    assert.equal(pt.primite.length, 1);
    assert.equal(pt.primite[0].nume, 'Ana-Maria');
    assert.equal(pt.primite[0].cod, undefined, 'codul altui copil nu se arată');
    // mama nu poate aproba cererea în locul tatălui
    assert.equal((await mama('POST', `/prieteni/cerere/${pt.primite[0].cerere}`, { accepta: true })).status, 404);
    const acc = await tata("POST", `/prieteni/cerere/${pt.primite[0].cerere}`, { accepta: true });
    assert.equal(acc.body.cereri_prieteni, 0, JSON.stringify(acc));
    assert.equal(C.suntPrieteni(ana.id, dan.id), true);

    // reacții: doar între prieteni, una pe zi
    let d = (await mama('GET', `/copii/${ana.id}/comunitate`)).body;
    assert.equal(d.prieteni.length, 2);
    assert.equal((await mama('POST', `/copii/${ana.id}/reactie`, { spre: dan.id, tip: 'injurie' })).status, 400);
    assert.equal((await mama('POST', `/copii/${ana.id}/reactie`, { spre: dan.id, tip: 'bravo' })).status, 200);
    assert.equal((await mama('POST', `/copii/${ana.id}/reactie`, { spre: dan.id, tip: 'stea' })).status, 400, 'o reacție pe zi');
    assert.equal((await tata('GET', '/eu')).body.copii[0].comunitate_noi, 1);
    const dd = (await tata('GET', `/copii/${dan.id}/comunitate`)).body;
    assert.equal(dd.reactii_noi, 1);
    assert.equal(dd.primite[0].text, '👏 Bravo!');
    assert.equal(dd.primite[0].de_la.nume, 'Ana-Maria');
    assert.equal((await tata('GET', `/copii/${dan.id}/comunitate`)).body.reactii_noi, 0, 'se marchează ca văzute');

    // fără ligă: niciun clasament, nicio grupă
    assert.equal(d.liga, undefined);
    assert.deepEqual(d.au_jucat, [], 'nimeni n-a jucat încă săptămâna asta');
    assert.equal(d.prieteni[0].serie, undefined, 'prietenii nu văd seria/zilele celuilalt');
    assert.deepEqual(d.saptamana, { zile: 0, tinta: 3, reusite: 0 });
    const lectie = async (sesiune, copil, ok = 9) => {
      const dr = (await sesiune('GET', `/copii/${copil.id}/drum`)).body;
      const l = dr.materii[0].unitati.flatMap((u) => u.lectii).find((x) => !x.blocata && !x.parcursa) || dr.materii[0].unitati[0].lectii[0];
      const rasp = Array.from({ length: 10 }, (_, k) => ({ subject: 'matematica', topic: 't', lesson: l.id, prompt: `${l.id} ${k}`, answer: 'x', correct: k < ok }));
      return (await sesiune('POST', `/copii/${copil.id}/lectie/${l.id}/gata`, { answers: rasp, sec: 30 })).body;
    };
    await lectie(mama, ana);
    d = (await mama('GET', `/copii/${ana.id}/comunitate`)).body;
    assert.equal(one('SELECT COUNT(*) AS n FROM liga_membri WHERE student_id = ?', ana.id).n, 0, 'nu se mai scrie nimic în tabela veche a ligii');
    assert.equal(d.record.acum.lectii, 1);
    assert.equal(d.record.cea_mai_buna, null);
    assert.deepEqual(d.impreuna, { lectii: 1, tinta: 9, copii: 3 });
    assert.deepEqual(d.saptamana, { zile: 1, tinta: 3, reusite: 0 });
    // o setare veche „liga: 1” (trimisă de o aplicație veche) nu mai pornește nimic
    SC.salveaza(ana.id, { liga: 1 });
    SC.salveaza(dan.id, { liga: 1 });
    assert.equal(SC.alese(ana.id).liga, undefined);
    await lectie(mama, ana);
    await lectie(tata, dan);
    d = (await mama('GET', `/copii/${ana.id}/comunitate`)).body;
    assert.equal(d.impreuna.lectii, 3);
    assert.equal(d.zile_ramase, 6);
    assert.equal(one('SELECT COUNT(*) AS n FROM liga_membri').n, 0);
    // 👋 prietenii care au jucat: doar Dan (Ionuț n-a jucat), doar cu numele, fără cifre
    assert.deepEqual(d.au_jucat.map((x) => x.nume), ['Dan']);
    const faraCifre = (o) => Object.entries(o).every(([k, v]) => k === 'id' || typeof v !== 'number');
    assert.ok(d.au_jucat.every(faraCifre), JSON.stringify(d.au_jucat));
    assert.ok(d.au_jucat.every((x) => !('level' in x) && !('xp' in x) && !('lectii' in x) && !('loc' in x)));
    // niciun câmp de ligă sau de clasament, oriunde în răspuns
    const chei = (o, out = new Set()) => {
      if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) { out.add(k); chei(v, out); }
      return out;
    };
    const interzise = [...chei(d)].filter((k) => /^(liga|ligi|membri|loc|clasament|top|urca|coboara|fara_coborare|inscris|trecut|xp_sapt)$/.test(k));
    assert.deepEqual(interzise, []);
    // prietenii din listă nu mai arată lecțiile și XP-ul săptămânii
    const dn = d.prieteni.find((x) => x.id === dan.id);
    assert.equal(dn.lectii, undefined);
    assert.equal(dn.xp_sapt, undefined);

    // provocările sunt în Premium
    assert.equal((await mama('POST', `/copii/${ana.id}/provocare`, { spre: dan.id })).status, 402);
    run("UPDATE parents SET premium_until = '2099-01-01' WHERE email = 'mama@ex.ro'");
    assert.equal((await mama('POST', `/copii/${ana.id}/provocare`, { spre: dan.id })).status, 201);
    assert.equal((await mama('POST', `/copii/${ana.id}/provocare`, { spre: dan.id })).status, 400, 'o provocare pe săptămână');
    const pv = (await tata('GET', `/copii/${dan.id}/comunitate`)).body.provocari[0];
    assert.equal(pv.eu_am_provocat, false);
    assert.equal(pv.stare, 'propusa');
    assert.equal((await tata('POST', `/copii/${dan.id}/provocare/${pv.id}`, { accepta: true })).status, 200, 'Dan acceptă și fără Premium');

    // țelul comun (Flavian, 29.12): se vede doar suma celor doi, fără cifrele fiecăruia și fără câștigător
    const pa = (await mama('GET', `/copii/${ana.id}/comunitate`)).body.provocari[0];
    assert.equal(pa.stare, 'acceptata');
    assert.equal(pa.tinta, C.TINTA_PROVOCARE);
    assert.ok(typeof pa.impreuna === 'number' && pa.impreuna <= pa.tinta);
    for (const k of ['eu', 'el', 'castigat']) assert.equal(pa[k], undefined, `fără ${k}`);
    // țelul atins împreună: lecțiile se adună (oricine le-a făcut)
    run('INSERT INTO sapt_copil (student_id, saptamana, xp, lectii) VALUES (?, ?, 0, ?) ON CONFLICT (student_id, saptamana) DO UPDATE SET lectii = lectii + excluded.lectii', dan.id, C.saptamana(), C.TINTA_PROVOCARE);
    assert.equal((await mama('GET', `/copii/${ana.id}/comunitate`)).body.provocari[0].atins, true);

    // săptămâna se încheie: amândoi primesc insigna țelului comun; fără ligă, fără insigne de loc
    zi('2027-01-11');
    d = (await mama('GET', `/copii/${ana.id}/comunitate`)).body;
    assert.equal(d.liga, undefined);
    assert.ok(!d.insigne.some((i) => i.cod === 'liga-1'));
    assert.ok(d.insigne.some((i) => i.cod === 'tel-comun' && /împreună cu Dan/.test(i.titlu)), JSON.stringify(d.insigne));
    assert.ok(!d.insigne.some((i) => i.cod === 'provocare'), 'nicio insignă „a câștigat”');
    assert.equal(d.provocari[0].atins, true);
    assert.deepEqual(d.au_jucat, [], 'săptămână nouă: lista se golește');
    const ddd = (await tata('GET', `/copii/${dan.id}/comunitate`)).body;
    assert.equal(ddd.provocari[0].atins, true);
    assert.ok(ddd.insigne.some((i) => i.cod === 'tel-comun'), 'și Dan primește insigna');
    // o insignă veche „Locul 1 în Liga …” (de dinainte) nu se mai arată
    run("INSERT INTO insigne (student_id, cod, titlu) VALUES (?, 'liga-1', '🏆 Locul 1 în Liga Bronz')", ana.id);
    assert.ok(!(await mama('GET', `/copii/${ana.id}/comunitate`)).body.insigne.some((i) => i.cod === 'liga-1'));

    zi('2027-01-12');
    // Ana are acum un record: săptămâna trecută
    d = (await mama('GET', `/copii/${ana.id}/comunitate`)).body;
    assert.equal(d.record.cea_mai_buna.lectii, 2);
    assert.equal(d.record.cea_mai_buna.saptamana, '2027-01-04');
    // copiii (oricâți, de orice clasă) nu mai intră în nicio grupă de ligă
    const copii = [];
    for (let i = 0; i < 22; i++) copii.push(F.copilNou(one("SELECT id FROM parents WHERE email = 'tata@ex.ro'").id, { first_name: `Copil${i}`, grade: 3, gender: 'M' }));
    copii.forEach((c) => C.adaugaXp(c, 10 + c.id));
    zi('2027-01-18');
    assert.equal(C.incheie(), 0, 'nu e nimic de încheiat: doar provocările se încheie');
    assert.equal(one('SELECT COUNT(*) AS n FROM liga_membri').n + one('SELECT COUNT(*) AS n FROM liga_grupe').n, 0);

    // părintele scoate un prieten
    await mama('POST', '/prieteni/sterge', { copil: ana.id, prieten: dan.id });
    assert.equal(C.suntPrieteni(ana.id, dan.id), false);
    assert.equal((await mama('POST', `/copii/${ana.id}/reactie`, { spre: dan.id, tip: 'bravo' })).status, 400);
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});

test('Liga săptămânii nu mai există: nicio rută, niciun câmp, niciun buton', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const citeste = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  // serverul: nimic exportat pentru ligă, nicio setare, nicio rută
  for (const k of ['LIGI', 'URCA', 'COBOARA', 'FARA_COBORARE', 'GRUPA']) assert.equal(C[k], undefined, k);
  assert.equal(SC.ligaPornita, undefined);
  const st = SC.pentru(1, 3);
  assert.ok(!Object.keys(st).some((k) => k.startsWith('liga')), Object.keys(st).join(','));
  const rute = fs.readdirSync(path.join(__dirname, '..', 'server', 'routes')).map((f) => citeste(`server/routes/${f}`)).join('\n');
  assert.doesNotMatch(rute, /['"`/]lig[aă]/i, 'nicio rută /liga');
  // nu se mai scrie în tabelele ligii (rămân doar mutarea rândurilor vechi când se unesc două conturi)
  assert.doesNotMatch(citeste('server/comunitate.js'), /INSERT INTO liga_|UPDATE liga_membri SET (xp|loc)|UPDATE students SET liga/);
  assert.doesNotMatch(citeste('server/demo-familie-parinte.js'), /INSERT[^']*liga_|liga = 1/, 'demo-ul nu mai pornește liga');
  // 💬 fără fraza gata scrisă „Am urcat în ligă!”
  assert.ok(!require('../server/chat').FRAZE.some((f) => /lig[aă]/i.test(f)));
  // telefonul: niciun comutator, niciun clasament, nicio zonă de urcare / coborâre
  const fam = citeste('public/js/familie.js');
  for (const t of ["comutator('liga'", 'Liga săptămân', 'Zona de urcare', 'Zona de coborâre', 'L.membri', 'f-ligi', 'Intră în liga'])
    assert.ok(!fam.includes(t), t);
  assert.doesNotMatch(citeste('public/js/manual/art-familie.js'), /\*\*🏆 Liga/, 'manualul nu mai numește liga ca buton');
});
