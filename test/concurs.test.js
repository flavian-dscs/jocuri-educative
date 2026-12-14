'use strict';
// Concursul național: înscriere, calificare (1 sau 2 încercări pe zi), primii 10% în semifinală, primii 50 în finală,
// întrebările corectate pe server, anti-copiat, premii și exportul pentru administrator.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, all, run } = require('../server/db');
const K = require('../server/concurs');
const F = require('../server/familie');

test('concursul național, de la înscriere la premii', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = (prefix = '/api/familie') => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + prefix + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const text = await res.text();
      let b;
      try {
        b = JSON.parse(text);
      } catch {
        b = text;
      }
      return { status: res.status, body: b, headers: res.headers };
    };
  };
  const timp = (zi, ora = '09:00:00') => {
    process.env.ZI_AZI = zi;
    process.env.ACUM = `${zi}T${ora}Z`;
  };
  timp('2027-02-20');
  const a = sesiune('/api');
  const mama = sesiune();
  try {
    await a('POST', '/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' });
    // administratorul creează ediția
    const gresit = await a('POST', '/platform/concursuri', { nume: 'X', calif_start: '2027-03-01', calif_end: '2027-03-14', semi_at: '2027-03-10T08:00:00Z', finala_at: '2027-03-27T08:00:00Z' });
    assert.equal(gresit.status, 400, 'semifinala înainte de sfârșitul calificării');
    const ed = await a('POST', '/platform/concursuri', { nume: 'Concursul național – primăvara 2027', calif_start: '2027-03-01', calif_end: '2027-03-14', semi_at: '2027-03-20T08:00:00Z', finala_at: '2027-03-27T08:00:00Z' });
    assert.equal(ed.status, 201, JSON.stringify(ed.body));
    const cid = ed.body.id;
    await a('POST', `/platform/concursuri/${cid}/parteneri`, { nume: 'Tabăra Verde', premiu: 'O săptămână de tabără vara', link: 'https://exemplu.ro' });
    assert.equal((await a('POST', `/platform/concursuri/${cid}/parteneri`, { nume: 'X', link: 'javascript:alert(1)' })).status, 400);

    // părintele înscrie copilul
    await mama('POST', '/inscriere', { email: 'mama@ex.ro', password: 'parola123', acord: true });
    const ana = (await mama('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    let d = (await mama('GET', `/copii/${ana.id}/concurs`)).body;
    assert.equal(d.concurs.faza, 'anuntat');
    assert.equal(d.inscris, false);
    assert.equal(d.concurs.parteneri[0].premiu, 'O săptămână de tabără vara');
    assert.equal((await mama('POST', '/concurs/inscriere', { copil: ana.id, oras: 'Cluj' })).status, 400, 'fără acord');
    assert.equal((await mama('POST', '/concurs/inscriere', { copil: ana.id, oras: 'Cluj', acord: true })).status, 201);
    assert.equal((await mama('POST', `/copii/${ana.id}/concurs/start`, {})).status, 409, 'calificarea n-a început');

    // alți 29 de copii din clasa a II-a, înscriși direct
    const parinte = one("SELECT id FROM parents WHERE email = 'mama@ex.ro'").id;
    const altii = [];
    for (let i = 0; i < 29; i++) {
      const s = F.copilNou(parinte, { first_name: `Copil${i}`, grade: 2, gender: i % 2 ? 'M' : 'F' });
      run('INSERT INTO concurs_inscrieri (concurs_id, student_id, parent_id, grade, oras) VALUES (?, ?, ?, 2, ?)', cid, s.id, parinte, 'Iași');
      altii.push(s);
    }

    // calificarea: întrebările vin fără răspunsurile corecte
    timp('2027-03-02');
    let st = await mama('POST', `/copii/${ana.id}/concurs/start`, {});
    assert.equal(st.status, 201);
    const inc = st.body.incercare;
    assert.equal(inc.intrebari.length, 10);
    assert.equal(inc.intrebari[0].corect, undefined);
    assert.ok(inc.intrebari.every((x) => Object.keys(x).sort().join() === 'choices,prompt,visual'), 'fără răspunsul corect');
    // reluarea dă aceeași încercare
    assert.equal((await mama('POST', `/copii/${ana.id}/concurs/start`, {})).body.incercare.id, inc.id);
    const q = JSON.parse(one('SELECT intrebari FROM concurs_incercari WHERE id = ?', inc.id).intrebari);
    for (let i = 0; i < 10; i++) {
      process.env.ACUM = `2027-03-02T09:00:${String(10 + i * 4).padStart(2, '0')}Z`;
      assert.equal((await mama('POST', `/copii/${ana.id}/concurs/raspuns`, { incercare: inc.id, i, ales: i < 8 ? q[i].corect : (q[i].corect + 1) % q[i].choices.length })).status, 200);
    }
    assert.equal((await mama('POST', `/copii/${ana.id}/concurs/raspuns`, { incercare: inc.id, i: 0, ales: 0 })).status, 409, 'nu se schimbă răspunsul');
    let g = (await mama('POST', `/copii/${ana.id}/concurs/gata`, { incercare: inc.id })).body;
    assert.equal(g.corecte, 8);
    assert.equal(g.recap.length, 10);
    // gratuit: o încercare pe zi
    process.env.ACUM = '2027-03-02T10:00:00Z';
    assert.equal((await mama('POST', `/copii/${ana.id}/concurs/start`, {})).status, 429);
    assert.equal((await mama('POST', `/copii/${ana.id}/concurs/start`, { antrenament: true })).status, 402, 'antrenamentul e în Premium');
    // Premium: a doua încercare și antrenament
    run("UPDATE parents SET premium_until = '2099-01-01'");
    assert.equal((await mama('POST', `/copii/${ana.id}/concurs/start`, {})).status, 201);
    const ant = (await mama('POST', `/copii/${ana.id}/concurs/start`, { antrenament: true })).body.incercare;
    const qa = JSON.parse(one('SELECT intrebari FROM concurs_incercari WHERE id = ?', ant.id).intrebari);
    const ra = (await mama('POST', `/copii/${ana.id}/concurs/raspuns`, { incercare: ant.id, i: 0, ales: qa[0].corect })).body;
    assert.equal(ra.corect, true, 'la antrenament afli imediat');
    process.env.ACUM = '2027-03-02T10:20:00Z';
    assert.equal((await mama('POST', `/copii/${ana.id}/concurs/start`, {})).status, 429, 'cel mult 2 pe zi cu Premium');

    // ceilalți: scoruri de la 0 la 9, câte o zi (direct în baza de date)
    altii.forEach((s, i) => {
      const sc = i % 10;
      run("INSERT INTO concurs_incercari (concurs_id, student_id, faza, zi, intrebari, corecte, timp_ms, started_at, ends_at, gata_at) VALUES (?, ?, 'calificare', '2027-03-03', '[]', ?, 60000, '2027-03-03T09:00:00Z', '2027-03-03T09:05:00Z', '2027-03-03T09:01:00Z')", cid, s.id, sc);
    });
    // Ana mai joacă 5 zile cu 9 corecte → cea mai bună
    for (const z of ['04', '05', '06', '07', '08'])
      run("INSERT INTO concurs_incercari (concurs_id, student_id, faza, zi, intrebari, corecte, timp_ms, started_at, ends_at, gata_at) VALUES (?, ?, 'calificare', ?, '[]', 9, 50000, '2027-03-01T09:00:00Z', '2027-03-01T09:05:00Z', '2027-03-01T09:01:00Z')", cid, ana.id, `2027-03-${z}`);
    timp('2027-03-10');
    d = (await mama('GET', `/copii/${ana.id}/concurs`)).body;
    assert.equal(d.calificare.zile, 6);
    assert.equal(d.calificare.scor, 45, 'cele mai bune 5 zile');
    assert.equal(d.calificare.loc, 1);
    assert.equal(d.calificare.calificat, null, 'încă nu s-a terminat');

    // după calificare: primii 10% (din cei cu punctaj) trec
    timp('2027-03-18');
    d = (await mama('GET', `/copii/${ana.id}/concurs`)).body;
    assert.equal(d.concurs.faza, 'dupa_calificare');
    assert.equal(d.calificare.calificat, true);
    const semiSet = K.calificati(K.curent(), 'semifinala', 2);
    assert.equal(semiSet.size, 3, '27 de copii cu punctaj → 3 locuri');
    assert.equal((await mama('POST', '/concurs/inscriere', { copil: ana.id, oras: 'Cluj', acord: true })).status, 409, 'înscrierile s-au închis');

    // semifinala: aceleași întrebări pentru toată clasa, în altă ordine
    timp('2027-03-20', '07:59:00');
    assert.equal((await mama('POST', `/copii/${ana.id}/concurs/start`, {})).status, 409);
    timp('2027-03-20', '08:05:00');
    st = (await mama('POST', `/copii/${ana.id}/concurs/start`, {})).body.incercare;
    assert.equal(st.intrebari.length, 20);
    const s2 = [...semiSet].find((id) => id !== ana.id);
    const alta = K.start({ id: s2 }, K.curent(), {}).incercare;
    const p1 = st.intrebari.map((x) => x.prompt + x.visual).sort();
    const p2 = alta.intrebari.map((x) => x.prompt + x.visual).sort();
    assert.deepEqual(p1, p2, 'aceleași întrebări');
    assert.notDeepEqual(st.intrebari.map((x) => x.prompt), alta.intrebari.map((x) => x.prompt), 'în altă ordine');
    const necalificat = altii.find((s) => !semiSet.has(s.id));
    assert.equal(K.start(necalificat, K.curent(), {}).cod, 403);
    // anti-copiat: toate corect în 20 de secunde → suspect
    const qs = JSON.parse(one('SELECT intrebari FROM concurs_incercari WHERE id = ?', st.id).intrebari);
    for (let i = 0; i < 20; i++) await mama('POST', `/copii/${ana.id}/concurs/raspuns`, { incercare: st.id, i, ales: qs[i].corect });
    process.env.ACUM = '2027-03-20T08:05:20Z';
    g = (await mama('POST', `/copii/${ana.id}/concurs/gata`, { incercare: st.id })).body;
    assert.equal(g.corecte, 20);
    assert.equal(g.recap, undefined, 'la semifinală nu arătăm răspunsurile');
    assert.equal(one('SELECT suspect FROM concurs_incercari WHERE id = ?', st.id).suspect, 1);
    assert.equal((await mama('POST', `/copii/${ana.id}/concurs/start`, {})).status, 409, 'o singură dată');
    // celălalt semifinalist termină și el
    const qo = JSON.parse(one('SELECT intrebari FROM concurs_incercari WHERE id = ?', alta.id).intrebari);
    for (let i = 0; i < 12; i++) K.raspunde({ id: s2 }, alta.id, i, qo[i].corect);
    process.env.ACUM = '2027-03-20T08:20:00Z';
    K.gata({ id: s2 }, alta.id);

    // administratorul vede suspectul, verifică și îl lasă în concurs
    const cl = (await a('GET', `/platform/concursuri/${cid}/clasament?faza=semifinala&grade=2`)).body.clasament;
    assert.equal(cl[0].student_id, ana.id);
    assert.equal(cl[0].suspect, true);
    assert.equal((await a('GET', '/platform/concursuri')).body.concursuri[0].suspecte, 1);
    await a('POST', `/platform/concursuri/${cid}/descalifica`, { student_id: s2, descalificat: true });
    assert.equal(K.clasamentFaza(K.curent(), 'semifinala', 2).some((r) => r.student_id === s2), false);
    await a('POST', `/platform/concursuri/${cid}/descalifica`, { student_id: s2, descalificat: false });

    // finala
    timp('2027-03-27', '08:01:00');
    d = (await mama('GET', `/copii/${ana.id}/concurs`)).body;
    assert.equal(d.concurs.faza, 'finala');
    assert.equal(d.finala.calificat, true);
    st = (await mama('POST', `/copii/${ana.id}/concurs/start`, {})).body.incercare;
    const qf = JSON.parse(one('SELECT intrebari FROM concurs_incercari WHERE id = ?', st.id).intrebari);
    for (let i = 0; i < 20; i++) {
      process.env.ACUM = `2027-03-27T08:${String(2 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}Z`;
      await mama('POST', `/copii/${ana.id}/concurs/raspuns`, { incercare: st.id, i, ales: i < 17 ? qf[i].corect : (qf[i].corect + 1) % qf[i].choices.length });
    }
    await mama('POST', `/copii/${ana.id}/concurs/gata`, { incercare: st.id });
    d = (await mama('GET', `/copii/${ana.id}/concurs`)).body;
    assert.equal(d.clasament.faza, 'finala');
    assert.equal(d.clasament.top[0].nume, 'Ana');
    assert.equal(d.clasament.top[0].oras, 'Cluj');
    assert.equal(d.clasament.top[0].student_id, undefined, 'clasamentul public nu are id-uri');

    // după finală: insigne și premiul de confirmat
    timp('2027-03-28');
    d = (await mama('GET', `/copii/${ana.id}/concurs`)).body;
    assert.equal(d.concurs.faza, 'incheiat');
    assert.ok(all("SELECT titlu FROM insigne WHERE student_id = ? AND cod LIKE 'concurs-%'", ana.id).some((r) => /Locul 1/.test(r.titlu)));
    assert.ok(all("SELECT titlu FROM insigne WHERE student_id = ? AND cod LIKE 'concurs-%'", altii[9].id).length === 1, 'participanții primesc insignă');
    let pp = (await mama('GET', '/concurs')).body.copii.find((x) => x.id === ana.id);
    assert.equal(pp.premiu.loc, 1);
    assert.equal(pp.premiu.confirmat, false);
    assert.equal((await mama('POST', '/concurs/contact', { copil: ana.id, nume_complet: 'Ana Popescu', telefon: '0722000000', adresa: 'Str. Exemplu 1, Cluj' })).status, 200);
    pp = (await mama('GET', '/concurs')).body.copii.find((x) => x.id === ana.id);
    assert.equal(pp.premiu.confirmat, true);
    assert.equal((await mama('POST', '/concurs/contact', { copil: altii[0].id, nume_complet: 'X', telefon: '1', adresa: 'Y' })).status, 404);
    const csv = await a('GET', `/platform/concursuri/${cid}/export`);
    assert.match(csv.headers.get('content-type'), /text\/csv/);
    assert.match(csv.body, /Ana Popescu/);
  } finally {
    delete process.env.ZI_AZI;
    delete process.env.ACUM;
    server.close();
  }
});
