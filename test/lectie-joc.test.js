'use strict';
// „Din lecția de azi”: după o lecție animată, jocurile (întrebări rapide, Mina, traseul, magazinul) folosesc
// întrebările lecției, iar răspunsurile bune aduc bănuți (1 la 2 răspunsuri bune, cu un maxim pe zi).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run, one } = require('../server/db');
const S = require('../server/stickers');
const LA = require('../server/lectii-animate');
const LJ = require('../server/lectie-joc');
const Lu = require('../server/lume');
const Tr = require('../server/traseu');
const Mg = require('../server/magazin');

test('fiecare lecție animată are întrebări bune pentru jocuri', async () => {
  await LA.incarca();
  const toate = LA.toate();
  assert.ok(toate.length > 50);
  for (const l of toate) {
    const q = LA.intrebari(l.id);
    assert.ok(q.length >= 3, `${l.id}: prea puține întrebări (${q.length})`);
    for (const x of q) {
      assert.ok(x.prompt && x.choices.length >= 2 && x.choices.length <= 4, `${l.id}: ${x.prompt}`);
      assert.ok(x.corect >= 0 && x.corect < x.choices.length, `${l.id}: răspunsul corect lipsește`);
      assert.equal(new Set(x.choices).size, x.choices.length, `${l.id}: variante la fel`);
    }
  }
});

test('după lecție: întrebările lecției în toate jocurile și bănuți din comoara lecției', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  try {
    await p('POST', '/inscriere', { email: 'lj@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 1, gender: 'F' })).body.copil;
    const lectia = 'cl1-zeci-unitati';
    const prompturi = new Set(LA.intrebari(lectia).map((x) => x.prompt));

    // fără lecție aleasă: domeniile obișnuite
    let d = (await p('GET', `/copii/${ana.id}/joc-acasa?n=3`)).body;
    assert.notEqual(d.domeniu.id, 'lectie');
    assert.equal(d.lectie, null);
    assert.equal((await p('POST', `/copii/${ana.id}/lectie-joc`, { lectie: 'nu-exista' })).status, 404);

    // termină lecția animată → lecția e aleasă singură pentru jocuri
    const g = await p('POST', `/copii/${ana.id}/lectie-animata/${lectia}/gata`, { corecte: 8, total: 9, sec: 200 });
    assert.equal(g.status, 200);
    // prima trecere: abțibildul următor din pagina materiei (matematică → „Inventatori și sportivi”), fără noroc
    assert.equal(g.body.abtibild.page, S.PAGINI_MATERIE.matematica[0]);
    assert.equal(g.body.abtibild.id, S.PAGES.find((x) => x.id === g.body.abtibild.page).stickers[0].id);
    assert.equal(g.body.abtibild.lectie, LA.lectie(lectia).titlu);
    assert.equal(one('SELECT count FROM student_stickers WHERE student_id = ? AND sticker_id = ?', ana.id, g.body.abtibild.id).count, 1);
    const g2 = await p('POST', `/copii/${ana.id}/lectie-animata/${lectia}/gata`, { corecte: 9, total: 9, sec: 200 });
    assert.equal(g2.body.abtibild, null, 'o lecție dă un singur abțibild');
    // lecția de pe drum (F.rasplata la prima trecere): pagina materiei ei, cu titlul lecției
    const F = require('../server/familie');
    const ra = F.rasplata(one('SELECT * FROM students WHERE id = ?', ana.id), 8, true, { id: 'test-istorie', titlu: 'Burebista și dacii', materie: 'istorie' });
    assert.deepEqual([ra.abtibild.page, ra.abtibild.id, ra.abtibild.lectie], ['istorie', S.PAGES[0].stickers[0].id, 'Burebista și dacii']);
    assert.equal(F.rasplata(one('SELECT * FROM students WHERE id = ?', ana.id), 8, false, { id: 'test-istorie2', materie: 'istorie' }).abtibild, null, 'reluarea nu dă abțibild');
    let st = (await p('GET', `/copii/${ana.id}/lectie-joc`)).body;
    assert.equal(st.lectie.id, lectia);
    assert.equal(st.comoara.banuti, 0);

    // „Hai la joacă”: primul domeniu e lecția, iar întrebările sunt din lecție
    d = (await p('GET', `/copii/${ana.id}/joc-acasa?n=10`)).body;
    assert.equal(d.domeniu.id, 'lectie');
    assert.equal(d.domenii[0].id, 'lectie');
    assert.equal(d.intrebari.length, 10);
    for (const q of d.intrebari) assert.ok(prompturi.has(q.prompt), q.prompt);
    assert.ok(d.comoara && d.comoara.la_banut === LJ.LA_BANUT);

    // răsplata: cel mult câte întrebări s-au dat; bănuți (1 la 2 răspunsuri bune), nu cuburi
    const bani0 = one('SELECT coins FROM students WHERE id = ?', ana.id).coins;
    const inv0 = JSON.stringify((await p('GET', `/copii/${ana.id}/lume`)).body.inventar);
    let r = (await p('POST', `/copii/${ana.id}/lectie-joc/rasplata`, { corecte: 50 })).body;
    assert.equal(r.banuti, 10 / LJ.LA_BANUT, 'doar cele 10 întrebări date');
    assert.equal(r.cuburi, undefined);
    r = (await p('POST', `/copii/${ana.id}/lectie-joc/rasplata`, { corecte: 5 })).body;
    assert.equal(r.banuti, 0, 'nu se poate cere de două ori');
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, bani0 + 5);
    assert.equal(r.comoara.banuti, 5);
    assert.equal(JSON.stringify((await p('GET', `/copii/${ana.id}/lume`)).body.inventar), inv0, 'insula nu primește cuburi de aici');

    // Mina: întrebări din lecție (cu eticheta lecției)
    const qm = (await p('GET', `/copii/${ana.id}/lume/intrebare`)).body;
    assert.ok(prompturi.has(qm.prompt));
    assert.equal(qm.lectie.id, lectia);

    // traseul cu obstacole: întrebări din lecție; răspunsurile bune venite câte unul se adună (al 11-lea: niciun bănuț încă)
    const t = (await p('POST', `/copii/${ana.id}/traseu/start`, { nivel: 'usor' })).body;
    const qt = (await p('GET', `/copii/${ana.id}/traseu/${t.tura}/intrebare`)).body;
    assert.ok(prompturi.has(qt.prompt));
    const rt = (await p('POST', `/copii/${ana.id}/traseu/${t.tura}/raspuns`, { ales: Tr._asteapta.get(t.tura).corect })).body;
    assert.equal(rt.corect, true);
    assert.equal(rt.comoara.banuti, 0);
    assert.equal(rt.comoara.comoara.azi, 11);

    // magazinul: clientul curios întreabă din lecție → bacșiș și (la al 12-lea răspuns bun al zilei) un bănuț
    const cl = (await p('POST', `/copii/${ana.id}/magazin/client`, {})).body;
    assert.ok(cl.intrebare && prompturi.has(cl.intrebare.prompt));
    assert.equal(cl.intrebare.corect, undefined, 'răspunsul corect nu pleacă la telefon');
    const bun = Mg._asteapta.get(ana.id).lq.corect;
    const rm = (await p('POST', `/copii/${ana.id}/magazin/lectie`, { ales: bun })).body;
    assert.equal(rm.corect, true);
    assert.equal(rm.bacsis, 3);
    assert.equal(rm.comoara.banuti, 1);
    assert.equal((await p('POST', `/copii/${ana.id}/magazin/lectie`, { ales: bun })).status, 409, 'o singură dată');

    // limita pe zi: cel mult MAX_ZI răspunsuri bune (10 bănuți la gratuit); a doua zi se reia
    run('UPDATE lectie_joc SET corecte_zi = ? WHERE student_id = ?', LJ.MAX_ZI.gratuit - 1, ana.id);
    assert.equal(LJ.rasplata({ id: ana.id }, 5).banuti, 1, 'doar până la maximul zilei');
    assert.equal(LJ.rasplata({ id: ana.id }, 3).banuti, 0);
    assert.equal(LJ.rasplata({ id: ana.id }, 3).comoara.azi, LJ.MAX_ZI.gratuit);
    process.env.ZI_AZI = '2099-01-02';
    assert.equal(LJ.rasplata({ id: ana.id }, 2).banuti, 1, 'a doua zi');
    delete process.env.ZI_AZI;

    // alt domeniu: lecția nu mai e aleasă, jocurile revin la întrebările obișnuite
    st = (await p('DELETE', `/copii/${ana.id}/lectie-joc`)).body;
    assert.equal(st.lectie, null);
    d = (await p('GET', `/copii/${ana.id}/joc-acasa?n=3`)).body;
    assert.notEqual(d.domeniu.id, 'lectie');
    assert.equal((await p('POST', `/copii/${ana.id}/magazin/client`, {})).body.intrebare, undefined);
    assert.ok(Lu.BLOCURI.length > 5);
  } finally {
    server.close();
  }
});
