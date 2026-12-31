'use strict';
// 🎈 Joacă liberă: oprită implicit, pusă doar de părinte (cu PIN), deschisă după lecțiile de azi,
// minutele numărate pe server și plafonate pe zi, oprită la ora de culcare, de la capăt a doua zi.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run } = require('../server/db');
const JL = require('../server/joaca-libera');

function client(root) {
  let cookie = '';
  return async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
}
// o lecție reușită azi (aceeași sursă ca steluțele lecțiilor: stele_copil)
const lectieAzi = (id, ref) => run("INSERT INTO stele_copil (student_id, n, sursa, ref, zi) VALUES (?, 3, 'lectie', ?, ?)", id, ref, process.env.ZI_AZI);

test('joaca liberă: implicit oprită, doar părintele o schimbă, se deschide după lecții, minutele numărate și plafonate, ora de culcare, ziua următoare', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const p = client(root);
  process.env.ZI_AZI = '2026-12-28';
  process.env.ORA_ACUM = '16:00';
  try {
    await p('POST', '/inscriere', { email: 'joaca@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;

    // implicit oprită: nimic nu se ascunde, nimic nu se numără
    let s = await p('GET', `/copii/${c.id}/setari`);
    assert.equal(s.status, 200);
    assert.equal(s.body.joaca_libera.activ, false, 'oprită implicit');
    assert.equal(s.body.joaca_libera.minute, 20);
    assert.equal(s.body.joaca_libera.regula, 'lectii');
    assert.equal(s.body.joaca_libera.prag, 2);
    assert.deepEqual(s.body.joaca_libera.jocuri, JL.IDS, 'implicit: toate jocurile de joacă');
    assert.ok(s.body.joaca_libera.optiuni.jocuri.some((j) => j.id === 'lume'));
    let st = (await p('GET', `/copii/${c.id}/joaca-libera`)).body;
    assert.equal(st.activ, false);
    assert.equal(st.deschis, false);
    assert.equal((await p('GET', `/copii/${c.id}/cufar`)).body.joaca_libera.activ, false, 'cufărul spune și el că e oprită');
    assert.equal((await p('POST', `/copii/${c.id}/joaca-libera/start`, { joc: 'lume' })).status, 403);
    assert.equal((await p('POST', `/copii/${c.id}/joaca-libera/timp`, { joc: 'lume', sec: 20 })).body.joaca_libera.folosit_sec, 0, 'oprită: nu se numără');

    // validarea: doar valorile din listă
    for (const b of [{ jl_min: 25 }, { jl_regula: 'mereu' }, { jl_prag: 9 }, { jl_jocuri: ['lume', 'nu-exista'] }, { jl_jocuri: 'lume' }, { jl_de: '13:13' }, { jl_pana: '23:00' }]) {
      const r = await p('PUT', `/copii/${c.id}/setari`, b);
      assert.equal(r.status, 400, JSON.stringify(b));
    }
    // o valoare greșită nu salvează nimic pe jumătate
    assert.equal((await p('PUT', `/copii/${c.id}/setari`, { dislexie: 1, jl_min: 7 })).status, 400);
    assert.equal((await p('GET', `/copii/${c.id}/setari`)).body.alese.dislexie, 0);

    // doar părintele (zona părintelui, cu PIN) o poate schimba
    assert.equal((await p('PUT', '/pin', { pin: '2468' })).status, 200);
    await p('POST', '/pin/inchide', {});
    assert.equal((await p('PUT', `/copii/${c.id}/setari`, { jl: 1 })).status, 403, 'copilul (fără PIN) nu o poate porni');
    assert.equal((await p('GET', `/copii/${c.id}/setari`)).status, 403);
    assert.equal((await p('POST', '/pin/verifica', { pin: '2468' })).status, 200);
    // alt părinte nu ajunge la copilul ăsta
    const alt = client(root);
    await alt('POST', '/inscriere', { email: 'alt@ex.ro', password: 'parola123', acord: true });
    assert.equal((await alt('PUT', `/copii/${c.id}/setari`, { jl: 1 })).status, 404);
    assert.equal((await alt('GET', `/copii/${c.id}/joaca-libera`)).status, 404);

    let r = await p('PUT', `/copii/${c.id}/setari`, { jl: 1, jl_min: 10, jl_jocuri: ['lume', 'culori', 'piese'] });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.joaca_libera.activ, true);
    assert.equal(r.body.joaca_libera.minute, 10);
    assert.deepEqual(r.body.joaca_libera.jocuri, ['lume', 'culori', 'piese']);

    // închisă până la lecțiile de azi (2 implicit)
    st = (await p('GET', `/copii/${c.id}/joaca-libera`)).body;
    assert.equal(st.activ, true);
    assert.equal(st.deschis, false);
    assert.equal(st.motiv, 'blocat');
    assert.deepEqual(st.progres, { fel: 'lectii', facut: 0, trebuie: 2 });
    assert.deepEqual(st.jocuri.map((j) => j.id), ['lume', 'culori', 'piese']);
    assert.deepEqual(st.toate, JL.IDS);
    assert.equal((await p('POST', `/copii/${c.id}/joaca-libera/start`, { joc: 'lume' })).status, 403);
    assert.equal((await p('POST', `/copii/${c.id}/joaca-libera/timp`, { joc: 'lume', sec: 20 })).body.joaca_libera.folosit_sec, 0, 'închisă: nu se numără');
    assert.equal((await p('GET', `/copii/${c.id}/lume`)).status, 403, 'închisă: Lumea Cuburilor nu se deschide nici pe adresa ei');
    lectieAzi(c.id, 'l1');
    lectieAzi(c.id, 'l1'); // aceeași lecție de două ori: o singură lecție
    st = (await p('GET', `/copii/${c.id}/joaca-libera`)).body;
    assert.equal(st.progres.facut, 1);
    assert.equal(st.deschis, false, 'mai are o lecție');
    lectieAzi(c.id, 'l2');
    st = (await p('GET', `/copii/${c.id}/joaca-libera`)).body;
    assert.equal(st.deblocat, true);
    assert.equal(st.deschis, true);
    assert.equal(st.ramas_sec, 600);

    // doar jocurile alese
    assert.equal((await p('POST', `/copii/${c.id}/joaca-libera/start`, { joc: 'oras' })).status, 403, 'orașul nu e bifat');
    // poarta pe server, la intrarea în jocuri: cele nebifate nu se deschid nici scriind adresa
    assert.equal((await p('GET', `/copii/${c.id}/oras`)).status, 403, 'orașul nu e bifat: nici pe adresa lui');
    assert.equal((await p('GET', `/copii/${c.id}/trasee-mele`)).status, 403, 'Traseul meu nu e bifat');
    assert.equal((await p('GET', `/copii/${c.id}/culori`)).status, 200, 'Bătălia Culorilor e bifată și tabla e deschisă');
    const pornit = await p('POST', `/copii/${c.id}/joaca-libera/start`, { joc: 'lume' });
    assert.equal(pornit.status, 200);
    assert.equal(pornit.body.joc, 'lume');
    assert.equal((await p('POST', `/copii/${c.id}/joaca-libera/timp`, { joc: 'nu-exista', sec: 20 })).status, 400);

    // minutele se numără pe server, cel mult 30 de secunde pe puls și nu mai des decât trece timpul
    r = await p('POST', `/copii/${c.id}/joaca-libera/timp`, { joc: 'lume', sec: 500 });
    assert.ok(r.body.joaca_libera.folosit_sec > 0 && r.body.joaca_libera.folosit_sec <= 30, `primul puls: ${r.body.joaca_libera.folosit_sec}`);
    const dupaPrimul = r.body.joaca_libera.folosit_sec;
    r = await p('POST', `/copii/${c.id}/joaca-libera/timp`, { joc: 'lume', sec: 30 });
    assert.ok(r.body.joaca_libera.folosit_sec - dupaPrimul <= 3, 'pulsurile prea dese nu adună timp');
    // plafonul pe zi: din funcția serverului (fără așteptare)
    const s0 = { id: c.id };
    for (let i = 0; i < 40; i++) JL.adauga(s0, 'culori', 30, false);
    st = (await p('GET', `/copii/${c.id}/joaca-libera`)).body;
    assert.equal(st.folosit_sec, 600, 'cel mult 10 minute azi');
    assert.equal(st.ramas_sec, 0);
    assert.equal(st.motiv, 'gata');
    assert.equal(st.deschis, false);
    const start = await p('POST', `/copii/${c.id}/joaca-libera/start`, { joc: 'lume' });
    assert.equal(start.status, 429);
    assert.equal((await p('GET', `/copii/${c.id}/lume`)).status, 429, 'minutele s-au terminat: nici adresa jocului nu-l mai deschide');
    assert.match(start.body.error, /Gata joaca pe azi/);
    // o reîncărcare nu ia minutele de la capăt
    assert.equal((await p('GET', `/copii/${c.id}/joaca-libera`)).body.folosit_sec, 600);

    // raportul părintelui: azi și în săptămână, cu jocurile
    const rap = (await p('GET', `/copii/${c.id}/raport?de=2026-12-28`)).body;
    assert.equal(rap.joaca_libera.azi_min, 10);
    assert.equal(rap.joaca_libera.minute, 10);
    assert.equal(rap.joaca_libera.zile, 1);
    assert.equal(rap.joaca_libera.jocuri[0].id, 'culori');
    const eu = (await p('GET', '/eu')).body;
    assert.deepEqual(eu.copii[0].joaca_libera, { activ: true, minute: 10, folosit_min: 10, deblocat: true });

    // ziua următoare: închisă din nou până la lecții, minutele de la capăt; ieri rămâne în raport
    process.env.ZI_AZI = '2026-12-29';
    st = (await p('GET', `/copii/${c.id}/joaca-libera`)).body;
    assert.equal(st.folosit_sec, 0);
    assert.equal(st.motiv, 'blocat');
    assert.equal(st.progres.facut, 0);
    assert.equal((await p('GET', `/copii/${c.id}/raport?de=2026-12-28`)).body.joaca_libera.minute, 10, 'ieri se vede în săptămână');

    // „oricând”: deschisă fără lecții; fereastra de ore
    r = await p('PUT', `/copii/${c.id}/setari`, { jl_regula: 'oricand', jl_de: '17:00', jl_pana: '19:00' });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    st = (await p('GET', `/copii/${c.id}/joaca-libera`)).body;
    assert.equal(st.motiv, 'devreme', 'la 16:00, înainte de 17:00');
    process.env.ORA_ACUM = '18:00';
    assert.equal((await p('GET', `/copii/${c.id}/joaca-libera`)).body.deschis, true);
    process.env.ORA_ACUM = '19:00';
    assert.equal((await p('GET', `/copii/${c.id}/joaca-libera`)).body.motiv, 'tarziu');

    // ora de culcare câștigă mereu (și fără fereastră)
    r = await p('PUT', `/copii/${c.id}/setari`, { jl_de: null, jl_pana: null, culcare: '20:30' });
    assert.equal(r.status, 200);
    process.env.ORA_ACUM = '21:00';
    st = (await p('GET', `/copii/${c.id}/joaca-libera`)).body;
    assert.equal(st.motiv, 'noapte');
    assert.equal(st.deschis, false);
    assert.equal((await p('POST', `/copii/${c.id}/joaca-libera/start`, { joc: 'lume' })).status, 403);
    assert.equal((await p('POST', `/copii/${c.id}/joaca-libera/timp`, { joc: 'lume', sec: 20 })).body.joaca_libera.folosit_sec, 0, 'noaptea nu se numără');
    process.env.ORA_ACUM = '20:00';
    assert.equal((await p('GET', `/copii/${c.id}/joaca-libera`)).body.deschis, true, 'înainte de culcare, da');

    // regula „minute de învățat”: timpul zilei fără joaca liberă
    process.env.ZI_AZI = '2026-12-30';
    r = await p('PUT', `/copii/${c.id}/setari`, { jl_regula: 'minute', jl_prag: 10 });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    st = (await p('GET', `/copii/${c.id}/joaca-libera`)).body;
    assert.deepEqual(st.progres, { fel: 'minute', facut: 0, trebuie: 10 });
    require('../server/familie').adaugaTimp(c.id, 11 * 60);
    st = (await p('GET', `/copii/${c.id}/joaca-libera`)).body;
    assert.equal(st.deschis, true);
    // jocul liber intră în timpul zilei, dar nu închide la loc joaca deschisă
    JL.adauga(s0, 'lume', 30, true);
    assert.equal((await p('GET', `/copii/${c.id}/joaca-libera`)).body.progres.facut, 11, 'minutele de joacă nu se socotesc ca învățat');

    // oprită din nou de părinte: nimic nu mai e ascuns
    r = await p('PUT', `/copii/${c.id}/setari`, { jl: 0 });
    assert.equal(r.body.joaca_libera.activ, false);
    assert.equal((await p('GET', `/copii/${c.id}/joaca-libera`)).body.deschis, false);
    assert.equal((await p('GET', `/copii/${c.id}/oras`)).status, 200, 'oprită: jocurile se deschid ca de obicei');
  } finally {
    delete process.env.ORA_ACUM;
    delete process.env.ZI_AZI;
    server.close();
  }
});

test('joaca liberă: aceleași id-uri de jocuri în server și în aplicația de acasă', () => {
  const fam = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'familie.js'), 'utf8');
  const m = fam.match(/const JL_JOCURI = (\[[^\]]+\])/);
  assert.ok(m, 'lista JL_JOCURI în familie.js');
  assert.deepEqual(JSON.parse(m[1].replace(/'/g, '"')), JL.IDS);
  // fiecare joc are poarta lui: deschis doar de pe tabla „🎈 Joacă liberă” cât e pornită
  for (const f of ['lumeEcran', 'orasEcran', 'culoriFamilie', 'pieseFamilie', 'cartileFamilie', 'scoalaJocuriFamilie', 'sahFamilie', 'gradinaFamilie', 'traseeMeleEcran']) {
    const corp = fam.slice(fam.indexOf(`async function ${f}(`)).slice(0, 400);
    assert.match(corp, /if \(jlPoarta\(c, '[a-z-]+'\)\) return;/, `${f} fără poartă`);
  }
});
