'use strict';
// ♟️ Școala de șah: regulile (numărătorile de mutări cunoscute), lecțiile (fiecare sarcină are rezolvare și
// verificarea o acceptă) și serverul (lecții, centuri, Războiul pionilor, colecția).
process.env.DB_FILE = ':memory:';
process.env.CUFAR_TREPTAT = '1'; // ca la lansare: lecțiile se deschid pe rând
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert');

const fs = require('node:fs');
const path = require('node:path');
const R = require('../public/js/sah-reguli.mjs');
const S = require('../public/js/sah-scoala.mjs');
const T = require('../public/js/sah-tactici.mjs');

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
    case 'mat2': {
      // prima mutare: o cheie; apoi negrul se apără, iar a doua mutare dă mat
      const k = T.chei(poz)[0];
      if (!k) return null;
      const x = S.mat2(poz, [T.scrie(poz, k)]);
      const m = T.maturi(x.dupa)[0];
      return m ? [T.scrie(poz, k), T.scrie(x.dupa, m)] : null;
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
    assert.strictEqual(st.trepte.length, 8);
    assert.deepStrictEqual(st.viitoare, []);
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

test('problemele zilei: o singură rezolvare fiecare, niveluri cu centuri, steluțe, indiciu, bănuți, seria zilelor', async () => {
  const P = require('../public/js/sah-probleme.mjs');
  const pp = ([fen, tip]) => ({ tip, poz: { fen } });
  const bune = (x) => {
    const poz = S.pozitie(x);
    return R.legale(poz).map((m) => ({ de: R.nume(poz, m.de), la: R.nume(poz, m.la), promo: m.promo })).filter((m) => S.verifica(x, m));
  };
  // banca: 8 niveluri (1–5: fiecare problemă cu exact o rezolvare; 6–8 se verifică în sah-tactici.test.js)
  assert.strictEqual(P.NIVELURI.length, 8);
  for (const lista of P.PROBLEME.slice(0, 5)) {
    assert.ok(lista.length >= 30);
    for (const x of lista) assert.strictEqual(new Set(bune(pp(x)).map((m) => m.de + m.la)).size, 1, x[0]);
  }

  const { createApp } = require('../server/index');
  const { run } = require('../server/db');
  const Sah = require('../server/sah');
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
  const zi = (d) => (process.env.ZI_AZI = d);
  try {
    zi('2027-03-01');
    await p('POST', '/inscriere', { email: 'sah-probleme@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ioana', grade: 3, gender: 'F' })).body.copil;
    const u = `/copii/${c.id}/sah`;
    const sol = (n, k) => {
      const x = Sah.__problema(process.env.ZI_AZI, n, k);
      return bune({ tip: x.tip, poz: { fen: x.fen } })[0];
    };
    const gresita = (n, k) => {
      const x = Sah.__problema(process.env.ZI_AZI, n, k);
      const poz = R.din(x.fen);
      const s = sol(n, k);
      const m = R.legale(poz).find((y) => R.nume(poz, y.de) + R.nume(poz, y.la) !== s.de + s.la);
      return { de: R.nume(poz, m.de), la: R.nume(poz, m.la) };
    };
    let st = (await p('GET', u)).body;
    assert.strictEqual(st.probleme.niveluri.length, 8);
    assert.strictEqual(st.probleme.niveluri[0].deschis, false);
    assert.strictEqual(st.probleme.niveluri[0].probleme[0].fen, undefined, 'nivelul închis nu arată pozițiile');
    assert.strictEqual((await p('POST', `${u}/problema`, { nivel: 1, k: 0, mutare: sol(1, 0) })).status, 403);

    // centura albă deschide nivelul 1
    run("INSERT INTO sah_centuri (student_id, centura) VALUES (?, 'alba')", c.id);
    st = (await p('GET', u)).body;
    assert.strictEqual(st.probleme.niveluri[0].deschis, true);
    assert.strictEqual(st.probleme.niveluri[0].probleme.length, 3);
    assert.strictEqual(st.probleme.niveluri[1].deschis, false);
    assert.strictEqual((await p('POST', `${u}/problema`, { nivel: 1, k: 0, mutare: { de: 'a1', la: 'h8' } })).status, 400);

    // o greșeală, apoi bine: 2 steluțe, 2 bănuți, primul abțibild
    let r = (await p('POST', `${u}/problema`, { nivel: 1, k: 0, mutare: gresita(1, 0) })).body;
    assert.strictEqual(r.corect, false);
    r = (await p('POST', `${u}/problema`, { nivel: 1, k: 0, mutare: sol(1, 0) })).body;
    assert.deepStrictEqual([r.corect, r.stele, r.bani, r.serie], [true, 2, 2, 1]);
    assert.ok(r.abtibilduri_noi.some((a) => a.cheie === 'sah-problema'));
    assert.strictEqual((await p('POST', `${u}/problema`, { nivel: 1, k: 0, mutare: sol(1, 0) })).body.deja, true);
    // indiciul arată piesa bună și lasă cel mult 2 steluțe
    assert.strictEqual((await p('POST', `${u}/indiciu`, { nivel: 1, k: 1 })).body.de, sol(1, 1).de);
    assert.strictEqual((await p('POST', `${u}/problema`, { nivel: 1, k: 1, mutare: sol(1, 1) })).body.stele, 2);
    assert.strictEqual((await p('POST', `${u}/problema`, { nivel: 1, k: 2, mutare: sol(1, 2) })).body.stele, 3);

    // bănuți cel mult pentru 6 probleme pe zi
    run("INSERT INTO sah_centuri (student_id, centura) VALUES (?, 'galbena'), (?, 'portocalie')", c.id, c.id);
    const plati = [];
    for (const [n, k] of [[2, 0], [2, 1], [2, 2], [3, 0]]) plati.push((await p('POST', `${u}/problema`, { nivel: n, k, mutare: sol(n, k) })).body.bani);
    assert.deepStrictEqual(plati, [2, 2, 2, 0]);

    // zilele cu șah: 3 zile → +5 bănuți; o zi sărită nu șterge nimic (fără presiune de serie)
    zi('2027-03-02');
    r = (await p('POST', `${u}/problema`, { nivel: 1, k: 0, mutare: sol(1, 0) })).body;
    assert.strictEqual(r.serie, 2);
    zi('2027-03-03');
    r = (await p('POST', `${u}/problema`, { nivel: 1, k: 0, mutare: sol(1, 0) })).body;
    assert.deepStrictEqual([r.serie, r.premii, r.bani], [3, [{ zile: 3, bani: 5 }], 7]);
    zi('2027-03-05');
    st = (await p('GET', u)).body;
    assert.deepStrictEqual([st.probleme.serie, st.probleme.serie_azi], [3, false]);
    assert.ok(!fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'sah.js'), 'utf8').includes('nu pierzi seria'));
    // problemele se schimbă de la o zi la alta
    assert.notStrictEqual(Sah.__problema('2027-03-05', 1, 0).fen, Sah.__problema('2027-03-06', 1, 0).fen);
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});

test('Poni joacă: mutări voie, nu ratează matul, câștigă finalurile ușoare', () => {
  const AI = require('../public/js/sah-pioni.mjs');
  let rnd = 7;
  const aleator = () => ((rnd = (rnd * 16807) % 2147483647) / 2147483647);
  // matul într-o mutare: nivelurile 2 și 3 îl găsesc mereu
  for (const n of [2, 3]) {
    const poz = R.din('6k1/5ppp/8/8/8/8/8/R5K1');
    const m = AI.mutarePioni(poz, n, { rnd: aleator });
    assert.strictEqual(R.stare(R.muta(poz, m)), 'mat');
  }
  // nivelul 3 nu lasă regina neapărată
  const poz = R.din('4k3/8/8/3p4/8/8/8/3QK3');
  const m = AI.mutarePioni(poz, 3, { rnd: aleator });
  assert.ok(!(R.nume(poz, m.la) === 'd5' && poz.b[m.de] === 'Q') || !R.atacata(R.muta(poz, m), m.la, 'b'));
  // turn contra rege: nivelul 3 dă mat
  let p = R.din('8/8/8/4k3/8/8/8/R3K3');
  const vazute = new Map();
  let f = null;
  for (let i = 0; i < 120 && !(f = AI.finalPartida(p, vazute, i)); i++) {
    p = R.muta(p, AI.mutarePioni(p, p.tura === 'w' ? 3 : 1, { rnd: aleator, vazute }));
    vazute.set(AI.cheie(p), (vazute.get(AI.cheie(p)) || 0) + 1);
  }
  assert.deepStrictEqual(f, { cum: 'mat', castiga: 'w' });
  // remizele
  assert.ok(AI.materialInsuficient(R.din('8/8/8/3k4/8/8/4KN2/8')));
  assert.deepStrictEqual(AI.finalPartida(R.din('k7/2Q5/1K6/8/8/8/8/8', { tura: 'b' })), { cum: 'pat', castiga: null });
});

test('partidele: cu Poni (niveluri pe rând, bănuți cu plafon) și cu familia', async () => {
  const { createApp } = require('../server/index');
  const { run } = require('../server/db');
  const Sah = require('../server/sah');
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
  const mut = (s) => s.split(' ').map((x) => ({ de: x.slice(0, 2), la: x.slice(2, 4) }));
  const CIOBAN = mut('e2e4 e7e5 f1c4 b8c6 d1h5 g8f6 h5f7'); // albul dă mat
  const NEBUN = mut('f2f3 e7e5 g2g4 d8h4'); // negrul dă mat
  try {
    await p('POST', '/inscriere', { email: 'sah-partide@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Mara', grade: 2, gender: 'F' })).body.copil;
    const u = `/copii/${c.id}/sah`;
    let st = (await p('GET', u)).body;
    assert.strictEqual(st.partide.deschise, false);
    assert.strictEqual((await p('POST', `${u}/partida`, { cu: 'pioni', nivel: 1, mutari: CIOBAN })).status, 403);
    run("INSERT INTO sah_lectii (student_id, lectie, stele) VALUES (?, 'matul', 3)", c.id);
    st = (await p('GET', u)).body;
    assert.strictEqual(st.partide.deschise, true);
    assert.deepStrictEqual(st.partide.pioni.map((x) => x.deschis), [true, false, false]);
    assert.strictEqual((await p('POST', `${u}/partida`, { cu: 'pioni', nivel: 2, mutari: CIOBAN })).status, 403, 'nivelul 2 e închis');
    assert.strictEqual((await p('POST', `${u}/partida`, { cu: 'pioni', nivel: 1, mutari: mut('e2e5') })).status, 400, 'mutare care nu e voie');
    assert.strictEqual((await p('POST', `${u}/partida`, { cu: 'pioni', nivel: 1, mutari: CIOBAN.slice(0, 4) })).status, 400, 'neterminată');
    assert.strictEqual((await p('POST', `${u}/partida`, { cu: 'pioni', nivel: 1, mutari: [...CIOBAN, { de: 'e8', la: 'e7' }] })).status, 400, 'după mat nu se mai mută');

    // victorie cu albele: bănuți, nivelul 2 se deschide, abțibild
    let r = (await p('POST', `${u}/partida`, { cu: 'pioni', nivel: 1, culoare: 'w', mutari: CIOBAN })).body;
    assert.deepStrictEqual([r.rezultat.rezultat, r.rezultat.cum, r.rezultat.bani], ['castig', 'mat', Sah.BANI_PARTIDA[0]]);
    assert.strictEqual(r.rezultat.nivel_nou.n, 2);
    assert.strictEqual(r.coins, Sah.BANI_PARTIDA[0]);
    assert.ok(r.abtibilduri_noi.some((a) => a.cheie === 'sah-pioni'));
    // cu negrele, la nivelul 2
    r = (await p('POST', `${u}/partida`, { cu: 'pioni', nivel: 2, culoare: 'b', mutari: NEBUN })).body;
    assert.deepStrictEqual([r.rezultat.rezultat, r.rezultat.bani], ['castig', Sah.BANI_PARTIDA[1]]);
    assert.strictEqual(r.rezultat.nivel_nou.n, 3);
    // pierdere și renunțare
    r = (await p('POST', `${u}/partida`, { cu: 'pioni', nivel: 3, culoare: 'b', mutari: CIOBAN })).body;
    assert.deepStrictEqual([r.rezultat.rezultat, r.rezultat.bani], ['pierdere', 0]);
    r = (await p('POST', `${u}/partida`, { cu: 'pioni', nivel: 3, culoare: 'w', mutari: CIOBAN.slice(0, 3), renunt: true })).body;
    assert.deepStrictEqual([r.rezultat.rezultat, r.rezultat.cum], ['pierdere', 'renunt']);
    // repetarea de trei ori: remiză
    const rep = mut('g1f3 g8f6 f3g1 f6g8 g1f3 g8f6 f3g1 f6g8');
    r = (await p('POST', `${u}/partida`, { cu: 'pioni', nivel: 3, mutari: rep })).body;
    assert.deepStrictEqual([r.rezultat.rezultat, r.rezultat.cum], ['remiza', 'repetare']);
    // plafonul pe zi
    const noi = [];
    for (let i = 0; i < Sah.PARTIDE_PLATITE; i++) {
      r = (await p('POST', `${u}/partida`, { cu: 'pioni', nivel: 3, mutari: CIOBAN })).body;
      noi.push(...(r.abtibilduri_noi || []).map((a) => a.cheie));
    }
    assert.strictEqual(r.rezultat.bani, 0, 'plafonul');
    assert.strictEqual(r.partide.platite_azi, Sah.PARTIDE_PLATITE);
    assert.ok(noi.includes('sah-campion'));
    assert.strictEqual(r.partide.pioni[2].castigate, Sah.PARTIDE_PLATITE);

    // cu familia: fără bănuți, cine renunță pierde
    const banii = r.coins;
    r = (await p('POST', `${u}/partida`, { cu: 'familie', mutari: NEBUN })).body;
    assert.deepStrictEqual([r.rezultat.rezultat, r.rezultat.bani, r.coins], ['negru', 0, banii]);
    assert.ok(r.abtibilduri_noi.some((a) => a.cheie === 'sah-familie'));
    r = (await p('POST', `${u}/partida`, { cu: 'familie', mutari: CIOBAN.slice(0, 2), renunt: 'w' })).body;
    assert.strictEqual(r.rezultat.rezultat, 'negru');
    assert.strictEqual(r.partide.familie, 2);
  } finally {
    server.close();
  }
});

test('șah cu prietenii: invitație, mutări verificate, rândul, reacții din listă, final și bănuți', async () => {
  const { createApp } = require('../server/index');
  const { run } = require('../server/db');
  const SP = require('../server/sah-prieteni');
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const client = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json() };
    };
  };
  const pa = client();
  const pb = client();
  try {
    await pa('POST', '/inscriere', { email: 'sah-prieten-a@ex.ro', password: 'parola123', acord: true });
    await pb('POST', '/inscriere', { email: 'sah-prieten-b@ex.ro', password: 'parola123', acord: true });
    const a = (await pa('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const b = (await pb('POST', '/copii', { first_name: 'Dan', grade: 3, gender: 'M' })).body.copil;
    const ua = `/copii/${a.id}/sah/prieteni`;
    const ub = `/copii/${b.id}/sah/prieteni`;
    // închis înainte de lecția despre mat; doar cu prietenii
    assert.strictEqual((await pa('POST', ua, { spre: b.id })).status, 403);
    for (const id of [a.id, b.id]) run("INSERT INTO sah_lectii (student_id, lectie, stele) VALUES (?, 'matul', 3)", id);
    assert.strictEqual((await pa('POST', ua, { spre: b.id })).status, 400, 'nu sunt prieteni');
    run("INSERT INTO prietenii (din, spre, stare) VALUES (?, ?, 'prieteni')", a.id, b.id);
    assert.ok((await pa('GET', ua)).body.prieteni.some((x) => x.id === b.id));

    // invitație pe rând, Ana are albele
    let r = await pa('POST', ua, { spre: b.id, mod: 'rand', culoare: 'w' });
    assert.strictEqual(r.status, 201);
    const pid = r.body.id;
    assert.strictEqual(r.body.eu, 'w');
    assert.strictEqual((await pa('POST', ua, { spre: b.id, mod: 'live' })).status, 409, 'o singură invitație deschisă');
    assert.strictEqual((await pb('GET', `/copii/${b.id}/joc-online`)).body.sah.length, 0, 'invitația pe rând nu apare ca fereastră');
    let lb = (await pb('GET', ub)).body;
    assert.strictEqual(lb.invitatii.length, 1);
    assert.strictEqual((await pa('POST', `${ua}/${pid}/accept`, {})).status, 400, 'gazda nu acceptă singură');
    r = await pb('POST', `${ub}/${pid}/accept`, {});
    assert.strictEqual(r.body.stare, 'joc');
    assert.strictEqual(r.body.eu, 'b');

    // mutările: rândul, legalitatea, numărul așteptat
    assert.strictEqual((await pb('POST', `${ub}/${pid}/muta`, { de: 'e7', la: 'e5' })).status, 409, 'nu e rândul negrului');
    assert.strictEqual((await pa('POST', `${ua}/${pid}/muta`, { de: 'e2', la: 'e5' })).status, 400, 'mutare care nu e voie');
    // cererea lungă a lui Dan se trezește când mută Ana
    const ev = (await pb('GET', `${ub}/${pid}`)).body.ev;
    const asteapta = pb('GET', `${ub}/${pid}?dupa=${ev}`);
    await new Promise((x) => setTimeout(x, 100));
    r = await pa('POST', `${ua}/${pid}/muta`, { de: 'e2', la: 'e4', n: 0 });
    assert.strictEqual(r.body.randul_meu, false);
    const trezit = (await asteapta).body;
    assert.deepStrictEqual(trezit.mutari, [{ de: 'e2', la: 'e4', promo: null }]);
    assert.strictEqual(trezit.randul_meu, true);
    assert.strictEqual((await pb('GET', ub)).body.randul_meu, 1);
    assert.strictEqual((await pb('POST', `${ub}/${pid}/muta`, { de: 'e7', la: 'e5', n: 0 })).status, 409, 'tabla s-a schimbat între timp');

    // reacții: doar din listă, nu prea des
    assert.strictEqual((await pb('POST', `${ub}/${pid}/reactie`, { r: 99 })).status, 400);
    r = await pb('POST', `${ub}/${pid}/reactie`, { r: 1 });
    assert.deepStrictEqual(r.body.reactii.at(-1), { n: 1, cine: 'b', r: 1 });
    assert.strictEqual((await pb('POST', `${ub}/${pid}/reactie`, { r: 2 })).status, 429);

    // matul ciobanului: Ana câștigă, primește bănuți
    const restul = [['e7', 'e5'], ['f1', 'c4'], ['b8', 'c6'], ['d1', 'h5'], ['g8', 'f6'], ['h5', 'f7']];
    for (const [i, [de, la]] of restul.entries()) r = await (i % 2 ? pa : pb)('POST', `${i % 2 ? ua : ub}/${pid}/muta`, { de, la });
    assert.strictEqual(r.body.stare, 'gata');
    assert.deepStrictEqual([r.body.rezultat, r.body.cum, r.body.castigat, r.body.bani], ['alb', 'mat', true, SP.BANI_VICTORIE]);
    assert.ok(r.body.abtibilduri_noi?.some((x) => x.cheie === 'sah-prieten') ?? true);
    lb = (await pb('GET', `${ub}/${pid}`)).body;
    assert.strictEqual(lb.castigat, false);
    assert.strictEqual((await pb('POST', `${ub}/${pid}/muta`, { de: 'a7', la: 'a6' })).status, 409, 'partida s-a terminat');

    // invitație live: apare ca fereastră, se poate refuza; apoi o partidă la care Dan renunță repede (fără bănuți)
    r = await pa('POST', ua, { spre: b.id, mod: 'live', culoare: 'b' });
    assert.strictEqual((await pb('GET', `/copii/${b.id}/joc-online`)).body.sah[0].id, r.body.id);
    await pb('POST', `${ub}/${r.body.id}/refuz`, {});
    assert.strictEqual((await pb('GET', `/copii/${b.id}/joc-online`)).body.sah.length, 0);
    r = await pa('POST', ua, { spre: b.id, mod: 'live', culoare: 'b' });
    const p2 = r.body.id;
    await pb('POST', `${ub}/${p2}/accept`, {});
    r = await pb('POST', `${ub}/${p2}/renunt`, {});
    assert.deepStrictEqual([r.body.rezultat, r.body.cum, r.body.castigat], ['negru', 'renunt', false]);
    assert.strictEqual((await pa('GET', `${ua}/${p2}`)).body.bani, 0, 'renunțarea la început nu dă bănuți');
  } finally {
    server.close();
  }
});
