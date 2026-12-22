'use strict';
// Comunitatea: prieteni aprobați de părinți, reacții, liga săptămânală și provocările între prieteni.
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

test('prieteni, reacții, ligă și provocări', async () => {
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

    // liga: oprită implicit; fără acordul părintelui copilul nu intră în nicio grupă
    assert.equal(d.liga.inscris, false);
    assert.equal(d.liga.pornita, false);
    assert.equal(d.liga.nume, 'Bronz');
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
    assert.equal(d.liga.inscris, false, 'fără liga pornită nu intră în grupă');
    assert.equal(one('SELECT COUNT(*) AS n FROM liga_membri WHERE student_id = ?', ana.id).n, 0);
    assert.equal(d.record.acum.lectii, 1, 'săptămâna se socotește și fără ligă');
    assert.equal(d.record.cea_mai_buna, null);
    assert.deepEqual(d.impreuna, { lectii: 1, tinta: 9, copii: 3 });
    assert.deepEqual(d.saptamana, { zile: 1, tinta: 3, reusite: 0 });
    // părinții pornesc liga din ⚙️ Setări
    SC.salveaza(ana.id, { liga: 1 });
    SC.salveaza(dan.id, { liga: 1 });
    await lectie(mama, ana);
    await lectie(tata, dan);
    d = (await mama('GET', `/copii/${ana.id}/comunitate`)).body;
    assert.equal(d.liga.pornita, true);
    assert.equal(d.liga.fara_coborare, true, 'clasa a II-a: fără retrogradare');
    assert.equal(d.liga.coboara, 0);
    assert.equal(d.impreuna.lectii, 3);
    assert.equal(d.liga.inscris, true);
    assert.equal(d.liga.membri.length, 2, 'Ana și Dan, în aceeași grupă (clasa a II-a, Bronz)');
    assert.equal(d.liga.membri[0].eu, true);
    assert.equal(d.liga.zile_ramase, 6);
    assert.equal(d.prieteni.find((x) => x.id === dan.id).lectii, 1);

    // provocările sunt în Premium
    assert.equal((await mama('POST', `/copii/${ana.id}/provocare`, { spre: dan.id })).status, 402);
    run("UPDATE parents SET premium_until = '2099-01-01' WHERE email = 'mama@ex.ro'");
    assert.equal((await mama('POST', `/copii/${ana.id}/provocare`, { spre: dan.id })).status, 201);
    assert.equal((await mama('POST', `/copii/${ana.id}/provocare`, { spre: dan.id })).status, 400, 'o provocare pe săptămână');
    const pv = (await tata('GET', `/copii/${dan.id}/comunitate`)).body.provocari[0];
    assert.equal(pv.eu_am_provocat, false);
    assert.equal(pv.stare, 'propusa');
    assert.equal((await tata('POST', `/copii/${dan.id}/provocare/${pv.id}`, { accepta: true })).status, 200, 'Dan acceptă și fără Premium');

    // săptămâna se încheie: Ana (mai mult XP) urcă în Argint și câștigă provocarea
    zi('2027-01-11');
    d = (await mama('GET', `/copii/${ana.id}/comunitate`)).body;
    assert.equal(d.liga.trecut.rezultat, 'urca');
    assert.equal(d.liga.trecut.loc, 1);
    assert.equal(d.liga.nume, 'Argint');
    assert.equal(d.liga.inscris, false);
    assert.ok(d.insigne.some((i) => i.cod === 'liga-1'));
    assert.ok(d.insigne.some((i) => i.cod === 'provocare'));
    assert.equal(d.provocari[0].castigat, true);
    assert.equal((await mama('GET', `/copii/${ana.id}/comunitate`)).body.liga.trecut, null, 'rezultatul se arată o singură dată');
    const ddd = (await tata('GET', `/copii/${dan.id}/comunitate`)).body;
    assert.equal(ddd.liga.trecut.rezultat, 'urca', 'și Dan e în primii 5');
    assert.equal(ddd.provocari[0].castigat, false);

    // grupele: cel mult 20, separate pe clasă și ligă
    zi('2027-01-12');
    // Ana are acum un record: săptămâna trecută
    d = (await mama('GET', `/copii/${ana.id}/comunitate`)).body;
    assert.equal(d.record.cea_mai_buna.lectii, 2);
    assert.equal(d.record.cea_mai_buna.saptamana, '2027-01-04');
    const copii = [];
    for (let i = 0; i < 22; i++) copii.push(F.copilNou(one("SELECT id FROM parents WHERE email = 'tata@ex.ro'").id, { first_name: `Copil${i}`, grade: 3, gender: 'M' }));
    copii.forEach((c) => SC.salveaza(c.id, { liga: 1 }));
    copii.forEach((c) => C.adaugaXp(c, 10 + c.id));
    const grupe = new Set(copii.map((c) => one('SELECT grupa FROM liga_membri WHERE student_id = ? AND saptamana = ?', c.id, C.saptamana()).grupa));
    assert.equal(grupe.size, 2);
    // la final: primii 5 urcă, ultimii 3 rămân (Bronz nu are unde coborî)
    zi('2027-01-18');
    C.incheie();
    const mari = one('SELECT grupa FROM liga_membri WHERE student_id = ?', copii[0].id).grupa;
    const urca = one("SELECT COUNT(*) AS n FROM liga_membri WHERE grupa = ? AND rezultat = 'urca'", mari).n;
    assert.equal(urca, 5);

    // în Argint: la clasa a III-a ultimii 3 coboară, la clasa a II-a nu coboară nimeni
    zi('2027-01-19');
    const parinte = one("SELECT id FROM parents WHERE email = 'tata@ex.ro'").id;
    const grupaDe = (grade) => {
      const l = [];
      for (let i = 0; i < 9; i++) l.push(F.copilNou(parinte, { first_name: `G${grade}x${i}`, grade, gender: 'F' }));
      for (const c of l) {
        run('UPDATE students SET liga = 1 WHERE id = ?', c.id);
        SC.salveaza(c.id, { liga: 1 });
        C.adaugaXp(c, 5 + l.indexOf(c));
      }
      return l;
    };
    const mici = grupaDe(2);
    const mari3 = grupaDe(3);
    // un copil fără ligă pornită nu intră deloc
    const faraLiga = F.copilNou(parinte, { first_name: 'Fara', grade: 3, gender: 'F' });
    C.adaugaXp(faraLiga, 500);
    assert.equal(one('SELECT COUNT(*) AS n FROM liga_membri WHERE student_id = ?', faraLiga.id).n, 0);
    // părintele oprește liga în timpul săptămânii: copilul iese din clasamentul grupei
    SC.salveaza(mari3[8].id, { liga: 0 });
    zi('2027-01-25');
    C.incheie();
    const rez = (l) => l.map((c) => one('SELECT rezultat FROM liga_membri WHERE student_id = ? AND saptamana = ?', c.id, '2027-01-18').rezultat);
    assert.equal(rez(mici).filter((x) => x === 'coboara').length, 0, 'clasa a II-a: nu coboară nimeni');
    assert.equal(rez(mici).filter((x) => x === 'urca').length, 5);
    const r3 = rez(mari3);
    assert.equal(r3[8], null, 'cine a oprit liga nu mai e în clasament');
    assert.equal(r3.filter((x) => x === 'coboara').length, 3, 'clasa a III-a: ultimii 3 coboară');
    assert.equal(one('SELECT liga FROM students WHERE id = ?', mari3[8].id).liga, 1, 'nivelul lui rămâne');
    assert.equal(one("SELECT COUNT(*) AS n FROM insigne WHERE student_id = ? AND cod = 'liga-1'", mari3[8].id).n, 0);

    // părintele scoate un prieten
    await mama('POST', '/prieteni/sterge', { copil: ana.id, prieten: dan.id });
    assert.equal(C.suntPrieteni(ana.id, dan.id), false);
    assert.equal((await mama('POST', `/copii/${ana.id}/reactie`, { spre: dan.id, tip: 'bravo' })).status, 400);
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});
