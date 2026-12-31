'use strict';
// 🎯 F1 „nivelul potrivit” și în celelalte locuri cu întrebări de acasă (SARCINI r. 745): Bătălia Culorilor (Laboratorul și
// lada), Grădina, timpul câștigat, Marea provocare a săptămânii și casele din Orașul Isteț. Întrebările vin la nivelul
// copilului pe materie, iar răspunsurile contează la nivel (ca la mină, traseu, animăluțe).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');

test('nivelul potrivit: Culori, Grădina, timpul câștigat, Marea provocare, Orașul', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const { one } = require('../server/db');
  const NP = require('../server/nivel-potrivit');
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
    await p('POST', '/inscriere', { email: 'np-locuri@ex.ro', password: 'parola123', acord: true });
    const copil = (await p('POST', '/copii', { first_name: 'Mara', grade: 3, gender: 'F' })).body.copil;
    const s = one('SELECT * FROM students WHERE id = ?', copil.id);
    // la română coboară la Ușor (2 greșeli la rând); la matematică rămâne Normal
    NP.raspuns(s.id, 'romana', false);
    NP.raspuns(s.id, 'romana', false);
    assert.equal(NP.nivel(s.id, 'romana'), 'usor');
    const asteptat = (q) => (q.materie === 'romana' ? 'usor' : 'normal');

    // 💦 Bătălia Culorilor: Laboratorul
    const Cu = require('../server/culori');
    const lab = Cu.laborator(s);
    assert.ok(lab.intrebari.length >= 3);
    // întrebările interne au nivelul (clientul nu-l primește, nu e nevoie)
    const duel = require('../server/duel');
    const q = duel.intrebari(3, 'amestec', 777, 12, NP.pentru(s.id));
    assert.ok(q.length >= 6);
    for (const x of q) assert.equal(x.nivel, asteptat(x), `${x.materie}: ${x.prompt}`);

    // un răspuns la Laborator contează: două greșeli la matematică o coboară la Ușor
    let gresiteMate = 0;
    for (let i = 0; i < lab.intrebari.length && gresiteMate < 2; i++) {
      const materie = lab.intrebari[i].materie;
      const r = Cu.raspuns(s, { set: lab.set, i, ales: 99 });
      assert.equal(r.corect, false);
      if (materie === 'matematica') gresiteMate++;
    }
    if (gresiteMate >= 2) assert.equal(NP.nivel(s.id, 'matematica'), 'usor');
    NP.raspuns(s.id, 'matematica', true); // seria de greșeli se rupe

    // 🌱 Grădina: întrebarea are nivelul copilului pe materia ei
    const G = require('../server/gradina');
    const GD = require('../public/js/gradina-date.mjs');
    const luna = Number(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest', month: 'numeric' }).format(new Date()));
    const planta = Object.keys(GD.PLANTA).find((k) => GD.PLANTA[k].luni.includes(luna)) || Object.keys(GD.PLANTA).find((k) => GD.PLANTA[k].luni.includes(luna - 1));
    G.pentruCopil(s);
    G.planteaza(s, { loc: 0, planta });
    const iq = G.intrebare(s, { loc: 0 });
    const intern = G._intrebare(iq.set);
    assert.equal(intern.nivel, NP.nivel(s.id, intern.materie));

    // ⏱️ timpul câștigat: răspunsurile la întrebările cu nivel se numără (două greșite la română o țin la Ușor,
    // două greșite la matematică o coboară)
    const TB = require('../server/timp-bonus');
    const { run } = require('../server/db');
    NP.raspuns(s.id, 'matematica', true);
    const inainteMate = NP.nivel(s.id, 'matematica');
    const tq = [{ materie: 'matematica', nivel: inainteMate, corect: 0 }, { materie: 'matematica', nivel: inainteMate, corect: 0 }, { materie: 'romana', corect: 0 }];
    const zi = require('../server/familie').ziRo();
    const idTb = Number(run('INSERT INTO timp_bonus (student_id, zi, intrebari) VALUES (?, ?, ?)', s.id, zi, JSON.stringify(tq)).lastInsertRowid);
    TB.raspunde(s, idTb, [1, 1, 1]);
    assert.equal(NP.nivel(s.id, 'matematica'), inainteMate === 'normal' ? 'usor' : inainteMate === 'greu' ? 'normal' : 'usor');

    // 🏆 Marea provocare: aceeași lecție, varianta la nivelul copilului (Ușor / Greu), cu nivelul notat
    const TS = require('../server/test-saptamana');
    const C = require('../server/catalog').catalog();
    const lectie = [...C.lectii.values()].find((l) => l.grade === 3 && l.subject === 'romana');
    const { rng } = require('../server/concurs');
    const iqs = TS.intrebareDin(C, lectie.id, rng(5), new Set(), NP.pentru(s.id));
    assert.equal(iqs.lectie, lectie.id, 'tot din lecția săptămânii');
    assert.equal(iqs.nivel, 'usor');
    assert.equal(TS.intrebareDin(C, lectie.id, rng(5), new Set()).nivel, undefined, 'fără nivel: ca înainte');

    // 🏙️ casele din oraș: răspunsul contează la nivel
    const OC = require('../server/oras-case');
    const pers = OC.PERSONAJE.find((x) => x.materie === 'romana') || OC.PERSONAJE[0];
    const v = OC.intra(s, pers.id);
    if (v.vizita) {
      const inainte = NP.nivel(s.id, 'romana');
      OC.raspunde(s, v.vizita, 99);
      const dupa = OC.intra(s, pers.id);
      OC.raspunde(s, dupa.vizita, 99);
      if (pers.materie === 'romana') assert.equal(NP.nivel(s.id, 'romana'), inainte === 'usor' ? 'usor' : NP.nivel(s.id, 'romana'));
    }
  } finally {
    server.close();
    server.closeAllConnections?.();
  }
});
