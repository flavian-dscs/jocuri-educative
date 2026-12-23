'use strict';
// „De-a meseriile”: 25 de meserii × 50 de niveluri; sarcinile sunt bune la toate clasele și nivelurile (în programa
// clasei), tura dă stele, bănuți (cu plafon) și uniforma (doar la prima tură perfectă); uniforma nu se poate cumpăra;
// progresul vechi (nivelurile 1–10) rămâne valabil.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one } = require('../server/db');
const Me = require('../server/meserii');
const { rng } = require('../server/concurs');

test('sarcinile meseriilor: corecte la fiecare clasă și la fiecare nivel', () => {
  for (const m of Me.MESERII)
    for (let g = 0; g <= 4; g++)
      for (let seed = 1; seed <= 40; seed++) {
        const r = rng(seed * 7919 + g);
        const nivel = 1 + (seed % Me.NR_NIVELE);
        for (const f of Me.SARCINI[m.id]) {
          const x = Me.cuNivel(nivel, () => f(r, g));
          const unde = `${m.id} clasa ${g}: ${x.text}`;
          assert.ok(x.text && !/undefined|NaN|null/.test(x.text + x.choices.join('|')), unde);
          assert.ok(x.choices.length >= 2 && x.choices.length <= 4, unde);
          assert.equal(new Set(x.choices).size, x.choices.length, unde);
          assert.ok(x.corect >= 0 && x.corect < x.choices.length, unde);
          for (const v of x.choices) assert.ok(!/(^|\D)-\d/.test(v), `fără numere negative: ${unde} → ${v}`);
        }
      }
});

test('numerele cresc cu nivelul, dar rămân în programa clasei', () => {
  assert.equal(Me.NR_NIVELE, 50);
  for (const rand of Me.PLAFON) {
    assert.equal(rand.length, 50);
    for (let k = 1; k < rand.length; k++) assert.ok(rand[k] >= rand[k - 1]);
  }
  Me.PLAFON.forEach((rand, g) => assert.ok(rand.every((x) => x <= Me.PROGRAMA[g]), `clasa ${g}: în programă`));
  assert.ok(Me.PLAFON[0].every((x) => x <= 10), 'pregătitoare: până la 10');
  assert.ok(Me.PLAFON[1].every((x) => x <= 100), 'clasa I: până la 100');
  assert.ok(Me.PLAFON[2].every((x) => x <= 1000), 'clasa a II-a: până la 1000');
  assert.ok(Me.NIVELE.every((n, k) => k === 0 || n.mare || Me.NIVELE[k - 1].mare || n.sarcini >= Me.NIVELE[k - 1].sarcini));
  assert.ok(Me.NIVELE.every((n) => n.sarcini >= 5 && n.sarcini <= 12));
});

test('50 de niveluri: primele 10 au rămas la fel; trepte, titluri, cronometru blând', () => {
  // nivelurile 1–10, exact ca înainte (progresul vechi înseamnă aceleași niveluri)
  assert.deepEqual(Me.NIVELE.slice(0, 10).map((n) => [n.sarcini, n.sec]), [[5, 0], [5, 0], [6, 0], [6, 45], [7, 40], [7, 35], [8, 30], [8, 30], [9, 25], [10, 25]]);
  assert.deepEqual(Me.TITLURI.slice(0, 10), ['Ucenic', 'Ajutor', 'Începător', 'Harnic', 'Priceput', 'Iscusit', 'Expert', 'Maestru', 'Campion', 'Legendă']);
  assert.deepEqual(Me.PLAFON.map((rand) => rand.slice(0, 10)), [
    [5, 6, 7, 8, 9, 10, 10, 10, 10, 10], [10, 15, 20, 20, 30, 40, 50, 60, 80, 100], [20, 30, 50, 80, 100, 200, 300, 500, 800, 1000],
    [50, 100, 200, 300, 500, 600, 700, 800, 900, 1000], [100, 200, 500, 1000, 1000, 2000, 3000, 5000, 8000, 10000]]);
  assert.equal(Me.TITLURI.length, 50);
  assert.equal(new Set(Me.TITLURI).size, 50, 'fiecare nivel are titlul lui');
  assert.equal(Me.TITLURI[10], 'Ucenic de bronz');
  assert.equal(Me.TITLURI[49], 'Legendă de diamant');
  assert.equal(Me.TREPTE.length, 5);
  for (let n = 1; n <= 50; n++) {
    const x = Me.NIVELE[n - 1];
    assert.equal(x.treapta, Math.ceil(n / 10));
    assert.equal(x.mare, n % 10 === 0);
    if (n >= 4) assert.ok(x.sec >= 20 && x.sec <= 45, `nivelul ${n}: între 20 și 45 de secunde`);
    if (n > 10) assert.ok(x.sarcini >= 10);
  }
  assert.ok(Me.NIVELE.slice(10).every((n) => n.sec >= 20));
  assert.equal(Me.ABILITATI.length, 4, 'o abilitate nouă la fiecare treaptă de la a doua');
});

// numerele din enunț și din răspunsul corect, fără 112 (numărul de urgență)
const numere = (x) => ((x.text + ' ' + x.choices[x.corect]).match(/\d+/g) || []).map(Number);
const verifica = (x, unde, g) => {
  assert.ok(x.text && /[a-zăâîșț]/i.test(x.text) && !/undefined|NaN|null|\[object/.test(x.text + x.choices.join('|')), unde);
  assert.ok(x.choices.length >= 2 && x.choices.length <= 4, unde);
  assert.equal(new Set(x.choices).size, x.choices.length, `fără variante repetate: ${unde}`);
  assert.ok(x.corect >= 0 && x.corect < x.choices.length, unde);
  for (const v of x.choices) assert.ok(!/(^|\D)-\d/.test(v), `fără numere negative: ${unde} → ${v}`);
  for (const v of numere(x)) if (v !== 112) assert.ok(v <= Me.PROGRAMA[g], `în programa clasei ${g}: ${unde} (${v})`);
};

test('25 de meserii, fiecare cu 5 tipuri de sarcini, uniformă, lucruri și ce știe un expert', () => {
  assert.equal(Me.MESERII.length, 25);
  const G = require('../server/garderoba');
  for (const id of ['dentist', 'bibliotecar', 'padurar', 'marinar', 'actor']) assert.ok(Me.MESERII.find((m) => m.id === id), id);
  for (const m of Me.MESERII) {
    assert.equal(Me.SARCINI[m.id].length, 5, m.id);
    assert.ok(Me.LEXIC[m.id]?.length >= 2 && Me.EXPERT[m.id]?.length >= 4, m.id);
    assert.equal(G.OBIECTE.find((o) => o.id === m.uniforma)?.meserie, m.id, `uniforma ${m.uniforma} e în garderobă`);
  }
  assert.equal(new Set(Me.MESERII.map((m) => m.uniforma)).size, 25);
  assert.equal(new Set(Me.MESERII.map((m) => m.insigna)).size, 25);
});

test('turele: 25 de meserii × 5 clase × nivelurile 1–50 dau sarcini bune, în programa clasei', () => {
  const nivele = [1, 4, 10, 11, 15, 19, 20, 21, 25, 30, 31, 36, 40, 41, 45, 49, 50];
  for (const m of Me.MESERII)
    for (let g = 0; g <= 4; g++)
      for (const nivel of nivele)
        for (let seed = 1; seed <= 3; seed++) {
          const t = Me.genereaza(m, g, nivel, rng(seed * 104729 + nivel * 31 + g));
          assert.equal(t.length, Me.NIVELE[nivel - 1].sarcini, `${m.id} clasa ${g} nivelul ${nivel}`);
          for (const x of t) verifica(x, `${m.id} clasa ${g} nivelul ${nivel}: ${x.text}`, g);
        }
});

test('abilitățile treptelor: corecte pentru fiecare meserie, la fiecare clasă', () => {
  for (const m of Me.MESERII)
    for (let g = 0; g <= 4; g++)
      Me.ABILITATI.forEach((lista, k) => {
        for (let seed = 1; seed <= 25; seed++) {
          const nivel = 10 * (k + 1) + 1 + (seed % 10);
          for (const f of lista) {
            const x = Me.cuNivel(nivel, () => f(m, rng(seed * 7919 + g * 13 + k), g));
            verifica(x, `${m.id} clasa ${g} treapta ${k + 2}: ${x.text}`, g);
            assert.ok(Number.isFinite(x.corect));
          }
        }
      });
});

test('treptele aduc ceva nou: jumătate din tură e abilitatea treptei, tura mare amestecă tot', () => {
  const m = Me.MESERII.find((x) => x.id === 'dentist');
  // nivelul 1–10: doar sarcinile meseriei; nivelul 11: cel puțin jumătate „socoteli în doi pași”
  const doiPasi = (x) => /îți mai trebuie|, apoi /.test(x.text);
  for (let seed = 1; seed <= 10; seed++) {
    assert.equal(Me.genereaza(m, 2, 5, rng(seed)).filter(doiPasi).length, 0);
    const t = Me.genereaza(m, 2, 11, rng(seed));
    assert.ok(t.filter(doiPasi).length >= Math.ceil(t.length / 2), 'nivelul 11: abilitatea nouă');
    const sefa = Me.genereaza(m, 3, 50, rng(seed));
    assert.equal(sefa.length, 12);
    assert.ok(sefa.some(doiPasi) && sefa.some((x) => /Are dreptate|La ce oră|Câte zile/.test(x.text)), 'tura mare: din toate treptele');
  }
});

test('tura de lucru: stele, bănuți, uniforma', async () => {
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
    await p('POST', '/inscriere', { email: 'm@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Matei', grade: 0, gender: 'M' })).body.copil;
    let d = (await p('GET', `/copii/${c.id}/meserii`)).body;
    assert.equal(d.meserii.length, 25);
    assert.ok(d.meserii.every((m) => m.stele === 0 && m.deschis === 1 && m.terminate === 0 && m.niveluri.length === 50));
    assert.equal(d.nivele.length, 50);
    assert.equal(d.trepte.length, 5);
    assert.deepEqual(d.insigne_la, [5, 10, 20, 30, 40, 50]);

    // uniforma nu se cumpără și nu se poartă înainte de a fi câștigată
    assert.equal((await p('POST', `/copii/${c.id}/garderoba/cumpara`, { obiect: 'casca-pompier' })).status, 403);
    assert.equal((await p('PUT', `/copii/${c.id}/garderoba/tinuta`, { tinuta: { cap: 'casca-pompier' } })).status, 403);
    const g0 = (await p('GET', `/copii/${c.id}/garderoba`)).body;
    assert.equal(g0.obiecte.find((o) => o.id === 'casca-pompier').are, false);

    // o tură cu toate greșite: fără stele și fără bănuți
    const joaca = async (meserie, gresite) => {
      const t = (await p('POST', `/copii/${c.id}/meserii/start`, { meserie })).body;
      assert.equal(t.sarcini.length, Me.PE_TURA);
      assert.equal(t.nivel, 1);
      assert.equal(t.sarcini[0].corect, undefined, 'răspunsul corect nu pleacă pe telefon');
      let r;
      for (let i = 0; i < t.sarcini.length; i++) {
        r = (await p('POST', `/copii/${c.id}/meserii/raspuns`, { tura: t.tura, i, ales: i < gresite ? 99 : Me.__corect(t.tura, i) })).body;
        assert.equal(typeof r.raspuns, 'number');
      }
      return r;
    };
    let r = await joaca('pompier', 5);
    assert.equal(r.gata, true);
    assert.equal(r.rezultat.stele, 0);
    assert.equal(r.rezultat.bani, 0);

    // tura perfectă (răspunsurile corecte le luăm din modul, ca un copil care știe tot)
    const perfecta = async (meserie, nivel) => {
      const t = Me.start({ ...one('SELECT * FROM students WHERE id = ?', c.id) }, meserie, nivel);
      let x;
      for (let i = 0; i < t.sarcini.length; i++) {
        x = (await p('POST', `/copii/${c.id}/meserii/raspuns`, { tura: t.tura, i, ales: Me.__corect(t.tura, i) })).body;
        assert.equal(x.corect, true);
      }
      return x;
    };
    // nivelul 2 e închis până trece nivelul 1
    assert.equal((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pompier', nivel: 2 })).status, 403);
    assert.equal((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pompier', nivel: 51 })).status, 400);
    assert.equal((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pompier', nivel: 11 })).status, 403);
    r = await perfecta('pompier');
    assert.equal(r.rezultat.stele, 3);
    assert.equal(r.rezultat.bani, Me.BANUTI.pe_tura);
    assert.equal(r.rezultat.bani_nivel, Me.BANI_NIVEL);
    assert.equal(r.rezultat.deblocat, 2);
    assert.equal(r.rezultat.titlu, 'Ucenic');
    assert.equal(r.rezultat.uniforma.id, 'casca-pompier');
    assert.ok(one("SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = 'meserie-pompier'", c.id));
    assert.equal((await p('PUT', `/copii/${c.id}/garderoba/tinuta`, { tinuta: { cap: 'casca-pompier' } })).status, 200);
    // a doua tură perfectă la nivelul 1: fără uniformă și fără bonusul nivelului din nou
    r = await perfecta('pompier', 1);
    assert.equal(r.rezultat.uniforma, null);
    assert.equal(r.rezultat.bani_nivel, 0);
    assert.equal(r.rezultat.deblocat, null);
    // nivelurile 2–10: mai multe sarcini, cronometru, insigne la 5 și la 10
    for (let n = 2; n <= 10; n++) {
      r = await perfecta('pompier', n);
      assert.equal(r.rezultat.din, Me.NIVELE[n - 1].sarcini);
      assert.equal(r.rezultat.nivel, n);
      if (n === 5) assert.deepEqual(r.rezultat.insigne, ['⭐ Pompier: nivelul 5 – Priceput']);
      assert.equal(r.rezultat.deblocat, n + 1);
    }
    assert.equal(r.rezultat.ultimul, false);
    assert.equal(r.rezultat.titlu, 'Legendă');
    assert.equal(r.rezultat.bani_nivel, Me.BANI_NIVEL + Me.BANI_NIVEL_10);
    assert.equal(r.rezultat.deblocat, 11, 'după nivelul 10 se deschide treapta de bronz');
    assert.deepEqual(r.rezultat.insigne, ['🏆 Pompier: nivelul 10 – Legendă']);
    assert.equal(r.rezultat.treapta_noua.nr, 2);
    assert.ok(one("SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = 'meserie-pompier-n10'", c.id));
    // nivelul 11: abilitatea nouă; nivelurile 11–50, insigne la 20, 30, 40, 50, bonus mare la sfârșitul treptelor
    const t11 = (await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pompier' })).body;
    assert.equal(t11.nivel, 11);
    assert.equal(t11.abilitate_noua, 'Socoteli în doi pași');
    assert.equal(t11.titlu, 'Ucenic de bronz');
    for (let n = 11; n <= 50; n++) {
      r = await perfecta('pompier', n);
      assert.equal(r.rezultat.din, Me.NIVELE[n - 1].sarcini);
      assert.equal(r.rezultat.bani_nivel, Me.BANI_NIVEL + (n % 10 === 0 ? Me.BANI_TREAPTA : 0));
      if (n % 10 === 0) assert.deepEqual(r.rezultat.insigne, [`${Me.INSIGNE_NIVEL.get(n)} Pompier: nivelul ${n} – ${Me.TITLURI[n - 1]}`]);
      else assert.deepEqual(r.rezultat.insigne, []);
      assert.equal(r.rezultat.deblocat, n < 50 ? n + 1 : null);
    }
    assert.equal(r.rezultat.ultimul, true);
    assert.equal(r.rezultat.titlu, 'Legendă de diamant');
    assert.equal(r.rezultat.treapta_noua, null);
    assert.equal(r.rezultat.treapta_gata.nr, 5);
    for (const n of [20, 30, 40, 50]) assert.ok(one('SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = ?', c.id, `meserie-pompier-n${n}`));
    // fără cronometru (A3): la pregătitoare, implicit nicio limită pe sarcină
    assert.equal((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pompier', nivel: 10 })).body.sec, 0);
    assert.equal((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pompier', nivel: 50 })).body.sec, 0);
    d = (await p('GET', `/copii/${c.id}/meserii`)).body;
    assert.equal(d.fara_timp, true);
    assert.ok(d.nivele.every((n) => n.sec === 0));
    // părintele pornește cronometrul: de la nivelul 4 există timp pe sarcină
    require('../server/setari-copil').salveaza(c.id, { fara_timp: 0 });
    assert.ok((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pompier', nivel: 10 })).body.sec > 0);
    assert.ok((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pompier', nivel: 50 })).body.sec >= 20);
    assert.equal((await p('GET', `/copii/${c.id}/meserii`)).body.fara_timp, false);
    require('../server/setari-copil').salveaza(c.id, { fara_timp: 'auto' });
    // plafonul de bănuți pe zi
    for (let k = 0; k < Me.BANUTI.ture_pe_zi; k++) r = await perfecta('doctor');
    assert.equal(r.rezultat.bani, 0);
    d = (await p('GET', `/copii/${c.id}/meserii`)).body;
    assert.equal(d.banuti.ramase_azi, 0);
    const pomp = d.meserii.find((m) => m.id === 'pompier');
    assert.equal(pomp.stele, 3);
    assert.equal(pomp.terminate, 50);
    assert.equal(pomp.deschis, 50);
    assert.equal(pomp.titlu, 'Legendă de diamant');

    // progresul de dinainte de cele 50 de niveluri: cine terminase nivelul 10 are acum deschis nivelul 11
    const { run } = require('../server/db');
    for (let n = 1; n <= 10; n++) run('INSERT INTO meserii_nivele (student_id, meserie, nivel, stele) VALUES (?, ?, ?, ?)', c.id, 'muzician', n, n === 3 ? 3 : 2);
    run('INSERT INTO meserii_nivele (student_id, meserie, nivel, stele) VALUES (?, ?, 1, 2)', c.id, 'actor');
    d = (await p('GET', `/copii/${c.id}/meserii`)).body;
    const muz = d.meserii.find((m) => m.id === 'muzician');
    assert.equal(muz.terminate, 10);
    assert.equal(muz.deschis, 11);
    assert.equal(muz.titlu, 'Legendă');
    assert.deepEqual(muz.niveluri.slice(0, 11), [2, 2, 3, 2, 2, 2, 2, 2, 2, 2, 0]);
    assert.equal(d.meserii.find((m) => m.id === 'actor').deschis, 2);
    assert.equal((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'muzician', nivel: 12 })).status, 403);
    assert.equal((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'muzician', nivel: 11 })).body.nivel, 11);
    // uniforma unei meserii noi: în garderobă, câștigată la prima tură perfectă
    r = await perfecta('actor', 1);
    assert.equal(r.rezultat.uniforma?.id, 'palarie-actor');

    // tura altui copil / sarcină sărită
    const t = (await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pilot' })).body;
    assert.equal((await p('POST', `/copii/${c.id}/meserii/raspuns`, { tura: t.tura, i: 2, ales: 0 })).status, 409);
    assert.equal((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'vrajitor' })).status, 404);
  } finally {
    server.close();
  }
});
