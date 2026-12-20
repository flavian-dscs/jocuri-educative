'use strict';
// ♟️ Școala de șah: regulile (numărătorile de mutări cunoscute), lecțiile (fiecare sarcină are rezolvare și
// verificarea o acceptă) și serverul (lecții, centuri, Războiul pionilor, colecția).
process.env.DB_FILE = ':memory:';
process.env.CUFAR_TREPTAT = '1'; // ca la lansare: lecțiile se deschid pe rând
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert');

const R = require('../public/js/sah-reguli.mjs');
const S = require('../public/js/sah-scoala.mjs');

const perft = (p, d) => (d === 0 ? 1 : R.legale(p).reduce((n, m) => n + perft(R.muta(p, m), d - 1), 0));

test('regulile: numărătorile de mutări cunoscute (start, „Kiwipete”, poziția 3)', () => {
  assert.deepStrictEqual([1, 2, 3].map((d) => perft(R.din(R.START_8, { rocada: 'KQkq' }), d)), [20, 400, 8902]);
  assert.deepStrictEqual([1, 2].map((d) => perft(R.din('r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R', { rocada: 'KQkq' }), d)), [48, 2039]);
  assert.deepStrictEqual([1, 2, 3].map((d) => perft(R.din('8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8'), d)), [14, 191, 2812]);
  assert.strictEqual(R.fen(R.din(R.START_8)), R.START_8);
  assert.strictEqual(R.stare(R.din('k7/2Q5/1K6/8/8/8/8/8', { tura: 'b' })), 'pat');
  assert.strictEqual(R.stare(R.din('3R2k1/5ppp/8/8/8/8/8/6K1', { tura: 'b' })), 'mat');
});

test('Războiul pionilor: se termină, iar Kooli nu ratează câștigul', () => {
  let p = R.razboiStart();
  let n = 0;
  while (!R.razboiGata(p) && n++ < 100) p = R.muta(p, R.razboiKooli(p, { greseala: 0.5 }));
  assert.ok(R.razboiGata(p));
  const aproape = R.din('6/1P4/6/6/6/4p1', { tura: 'w', faraEp: true, faraPromo: true });
  assert.strictEqual(R.razboiGata(R.muta(aproape, R.razboiKooli(aproape, { greseala: 1 }))), 'w');
});

// caută o rezolvare pentru o sarcină (ca să știm că fiecare se poate face)
function rezolva(pp) {
  const poz = S.pozitie(pp);
  const muta1 = () => R.legale(poz).map((m) => ({ de: R.nume(poz, m.de), la: R.nume(poz, m.la), promo: m.promo || null }));
  switch (pp.tip) {
    case 'casuta':
      return pp.tinta;
    case 'alege':
      return pp.corect;
    case 'kooli':
      return pp.corect ?? !!R.gaseste(poz, pp.mutare[0], pp.mutare[1]);
    case 'atinge':
      return R.legale(poz, R.idx(poz, pp.piesa), { pastreaza: true }).map((m) => R.nume(poz, m.la));
    case 'du':
    case 'ia': {
      const cauta = (p, drum) => {
        const r = drum.map((m) => ({ de: m[0], la: m[1] }));
        if (drum.length && S.verifica(pp, r)) return r;
        if (drum.length >= pp.max) return null;
        for (const m of R.legale(p, null, { pastreaza: true })) {
          const x = cauta(R.muta(p, m, { pastreaza: true }), [...drum, [R.nume(p, m.de), R.nume(p, m.la)]]);
          if (x) return x;
        }
        return null;
      };
      return cauta(poz, []);
    }
    default:
      return muta1().find((m) => S.verifica(pp, m)) || null;
  }
}

test('lecțiile: fiecare sarcină se poate rezolva, iar un răspuns greșit nu trece', () => {
  assert.ok(S.LECTII.length >= 17);
  const ids = new Set();
  for (const l of S.LECTII) {
    assert.ok(!ids.has(l.id), `lecție dublă: ${l.id}`);
    ids.add(l.id);
    const pasi = S.pasiCuPozitie(l);
    assert.ok(pasi.filter(S.eSarcina).length >= 3, `${l.id}: prea puține sarcini`);
    pasi.forEach((pp, i) => {
      const poz = S.pozitie(pp);
      const unde = `${l.id}, pasul ${i + 1}`;
      for (const s of [...(pp.lumineaza || []), ...(pp.tinta ? [pp.tinta] : []), ...(pp.stea ? [pp.stea] : [])]) assert.ok(R.idx(poz, s) >= 0, `${unde}: căsuța ${s} nu e pe tablă`);
      for (const s of [pp.mutariDin, pp.piesa].filter(Boolean)) assert.ok(poz.b[R.idx(poz, s)], `${unde}: nu e nicio piesă pe ${s}`);
      if (pp.arataMutare) assert.ok(R.gaseste(poz, ...pp.arataMutare), `${unde}: mutarea arătată nu e voie`);
      if (!S.eSarcina(pp)) return;
      assert.ok(pp.t, `${unde}: fără text`);
      if (pp.tip === 'kooli') assert.ok(pp.dece, `${unde}: Kooli fără explicație`);
      if (pp.tip === 'kooli' && pp.mutare) assert.ok(poz.b[R.idx(poz, pp.mutare[0])], `${unde}: Kooli mută o piesă care nu există`);
      const r = rezolva(pp);
      assert.ok(r !== null && r !== undefined, `${unde}: nu are rezolvare`);
      assert.ok(S.verifica(pp, r), `${unde}: rezolvarea nu e acceptată`);
      // un răspuns greșit
      const gresit = { casuta: 'zz', alege: -1, kooli: !r, atinge: [], du: [{ de: 'a1', la: 'a1' }], ia: [] }[pp.tip] ?? { de: 'a1', la: 'a1' };
      assert.ok(!S.verifica(pp, gresit), `${unde}: un răspuns greșit e acceptat`);
    });
  }
});

test('lecțiile: capcanele (pat în loc de mat, scăparea cerută, transformarea în cal)', () => {
  const pas = (lectie, tip, n = 0) => S.pasiCuPozitie(S.LECTIE[lectie]).filter((p) => p.tip === tip)[n];
  assert.ok(!S.verifica(pas('remiza', 'mat'), { de: 'c1', la: 'c7' }), 'patul nu e mat');
  assert.ok(S.verifica(pas('remiza', 'mat'), { de: 'c1', la: 'c8' }));
  assert.ok(!S.verifica(pas('scapa', 'scapa', 1), { de: 'g1', la: 'f1' }), 'trebuia să ia piesa');
  assert.ok(S.verifica(pas('scapa', 'scapa', 1), { de: 'a8', la: 'g8' }));
  assert.ok(!S.verifica(pas('transformarea', 'transforma', 1), { de: 'e7', la: 'e8', promo: 'Q' }));
  assert.ok(S.verifica(pas('transformarea', 'transforma', 1), { de: 'e7', la: 'e8', promo: 'N' }));
  assert.ok(!S.verifica(pas('valoarea', 'sigur'), { de: 'd1', la: 'd5' }), 'regina ar fi luată');
  assert.ok(S.verifica(pas('valoarea', 'sigur'), { de: 'd1', la: 'a4' }));
  assert.deepStrictEqual([0, 1, 2, 3, 4, 9].map(S.stele), [3, 3, 2, 2, 1, 1]);
});

test('serverul: lecțiile pe rând, steluțele, bănuții, centura, Războiul pionilor, colecția, abțibildurile', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const { run } = require('../server/db');
  const Sah = require('../server/sah');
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
  const raspunsuri = (id) => S.pasiCuPozitie(S.LECTIE[id]).filter(S.eSarcina).map(rezolva);
  try {
    await p('POST', '/inscriere', { email: 'sah@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Dan', grade: 2, gender: 'M' })).body.copil;
    const u = `/copii/${c.id}/sah`;
    let st = (await p('GET', u)).body;
    assert.strictEqual(st.trepte.length, 4);
    assert.deepStrictEqual(st.trepte[0].lectii.map((l) => l.deschisa), [true, false, false, false, false]);
    assert.strictEqual(st.centura, null);
    assert.strictEqual(st.razboi.deschis, false);
    assert.strictEqual(st.coins, 0);

    // lecția închisă, lecția necunoscută, răspunsuri lipsă sau greșite
    assert.strictEqual((await p('POST', `${u}/lectie`, { lectie: 'turnul', raspunsuri: raspunsuri('turnul') })).status, 403);
    assert.strictEqual((await p('POST', `${u}/lectie`, { lectie: 'zborul', raspunsuri: [] })).status, 404);
    assert.strictEqual((await p('POST', `${u}/lectie`, { lectie: 'tabla', raspunsuri: [] })).status, 400);
    const rau = raspunsuri('tabla');
    rau[0] = 'a1';
    assert.strictEqual((await p('POST', `${u}/lectie`, { lectie: 'tabla', raspunsuri: rau, greseli: 0 })).status, 400);

    // prima lecție: 3 steluțe, bănuți, abțibildul „Primul pion”
    let r = (await p('POST', `${u}/lectie`, { lectie: 'tabla', raspunsuri: raspunsuri('tabla'), greseli: 1 })).body;
    assert.strictEqual(r.rezultat.stele, 3);
    assert.strictEqual(r.rezultat.bani, Sah.BANI_LECTIE + 3 * Sah.BANI_STEA);
    assert.strictEqual(r.rezultat.urmatoarea.id, 'turnul');
    assert.ok(r.abtibilduri_noi.some((a) => a.cheie === 'sah-prima'));
    assert.strictEqual(r.trepte[0].lectii[1].deschisa, true);
    // a doua oară: fără bănuți (nu e mai bine)
    r = (await p('POST', `${u}/lectie`, { lectie: 'tabla', raspunsuri: raspunsuri('tabla'), greseli: 5 })).body;
    assert.strictEqual(r.rezultat.bani, 0);
    assert.strictEqual(r.trepte[0].lectii[0].stele, 3, 'rămâne cea mai bună');

    // toată treapta întâi → centura albă
    for (const id of ['turnul', 'nebunul', 'regina']) r = (await p('POST', `${u}/lectie`, { lectie: id, raspunsuri: raspunsuri(id), greseli: 3 })).body;
    assert.strictEqual(r.rezultat.centura, null);
    r = (await p('POST', `${u}/lectie`, { lectie: 'regele', raspunsuri: raspunsuri('regele'), greseli: 0 })).body;
    assert.strictEqual(r.rezultat.centura.id, 'alba');
    assert.strictEqual(r.rezultat.bani, Sah.BANI_LECTIE + 3 * Sah.BANI_STEA + Sah.BANI_CENTURA);
    assert.strictEqual(r.centura, 'alba');
    assert.ok(r.trepte[0].are && r.trepte[0].la);

    // Războiul pionilor: închis până la lecția lui
    const partida = (castig) => {
      let poz = R.razboiStart();
      const m = [];
      let rnd = 1;
      const aleator = () => ((rnd = (rnd * 16807) % 2147483647) / 2147483647);
      while (!R.razboiGata(poz) && m.length < 150) {
        const x = poz.tura === 'w' ? (castig ? R.razboiKooli(poz, { greseala: 0, rnd: aleator }) : R.legale(poz)[0]) : (castig ? R.legale(poz)[0] : R.razboiKooli(poz, { greseala: 0, rnd: aleator }));
        m.push({ de: R.nume(poz, x.de), la: R.nume(poz, x.la) });
        poz = R.muta(poz, x);
      }
      return { m, gata: R.razboiGata(poz) };
    };
    const buna = partida(true);
    assert.strictEqual(buna.gata, 'w');
    assert.strictEqual((await p('POST', `${u}/razboi`, { mutari: buna.m })).status, 403);
    for (const id of ['calul', 'pionul', 'razboiul']) r = (await p('POST', `${u}/lectie`, { lectie: id, raspunsuri: raspunsuri(id), greseli: 0 })).body;
    assert.strictEqual(r.rezultat.razboi_nou, true);
    assert.strictEqual(r.razboi.deschis, true);
    assert.strictEqual((await p('POST', `${u}/razboi`, { mutari: [{ de: 'a2', la: 'a5' }] })).status, 400, 'mutare care nu e voie');
    assert.strictEqual((await p('POST', `${u}/razboi`, { mutari: buna.m.slice(0, 3) })).status, 400, 'partida neterminată');
    const inainte = r.coins;
    r = (await p('POST', `${u}/razboi`, { mutari: buna.m })).body;
    assert.strictEqual(r.rezultat.castigat, true);
    assert.strictEqual(r.rezultat.bani, Sah.BANI_RAZBOI);
    assert.strictEqual(r.coins, inainte + Sah.BANI_RAZBOI);
    assert.ok(r.abtibilduri_noi.some((a) => a.cheie === 'sah-razboi'));
    const pierduta = partida(false);
    assert.strictEqual(pierduta.gata, 'b');
    r = (await p('POST', `${u}/razboi`, { mutari: pierduta.m })).body;
    assert.strictEqual(r.rezultat.castigat, false);
    assert.strictEqual(r.rezultat.bani, 0);
    for (let i = 1; i < Sah.RAZBOI_PE_ZI + 2; i++) r = (await p('POST', `${u}/razboi`, { mutari: buna.m })).body;
    assert.strictEqual(r.rezultat.bani, 0, 'plafonul pe zi');
    assert.strictEqual(r.razboi.platite_azi, Sah.RAZBOI_PE_ZI);
    assert.strictEqual(r.razboi.castigate, Sah.RAZBOI_PE_ZI + 2);

    // colecția: necunoscut, prea scump, cumpărat, ales din nou gratis
    assert.strictEqual((await p('POST', `${u}/colectie`, { tabla: 'lava-albastra' })).status, 404);
    run('UPDATE students SET coins = 3 WHERE id = ?', c.id);
    assert.strictEqual((await p('POST', `${u}/colectie`, { tabla: 'lemn' })).status, 402);
    run('UPDATE students SET coins = 40 WHERE id = ?', c.id);
    r = (await p('POST', `${u}/colectie`, { tabla: 'lemn' })).body;
    assert.strictEqual(r.cumparat, true);
    assert.strictEqual(r.coins, 25);
    assert.strictEqual(r.colectie.tabla, 'lemn');
    assert.ok(r.abtibilduri_noi.some((a) => a.cheie === 'sah-colectie'));
    r = (await p('POST', `${u}/colectie`, { tabla: 'clasica' })).body;
    r = (await p('POST', `${u}/colectie`, { tabla: 'lemn' })).body;
    assert.strictEqual(r.cumparat, false);
    assert.strictEqual(r.coins, 25);
    r = (await p('POST', `${u}/colectie`, { piese: 'aur' })).body;
    assert.strictEqual(r.colectie.piese, 'aur');
    assert.strictEqual(r.coins, 0);
    st = (await p('GET', u)).body;
    assert.strictEqual(st.colectie.tabla, 'lemn');
    assert.ok(st.colectie.seturi.find((x) => x.id === 'aur').are);
  } finally {
    server.close();
  }
});
