'use strict';
// ♟️ Centurile 6–8 ale Școlii de șah (tactici, mat în 2, finaluri), verificarea problemelor noi și 🐣 Șahul mic
// (Războiul pionilor și șahul pe tabla de 6×6, cu Kooli, cu Poni sau cu familia).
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
const M = require('../public/js/sah-mic.mjs');
const P = require('../public/js/sah-probleme.mjs');

const sir = (poz, m) => R.nume(poz, m.de) + R.nume(poz, m.la);
const bune = (fen, tip, max = 6) => {
  const poz = R.din(fen);
  return T.valideaza({ fen, tip }, { max }).bune.map((m) => sir(poz, m));
};

test('problemele noi: exemple din fiecare temă se rezolvă cum trebuie', () => {
  assert.deepStrictEqual(bune('4k3/8/2n5/8/8/8/8/4KB2', 'tintuire'), ['f1b5'], 'nebunul țintuiește calul de rege');
  assert.deepStrictEqual(bune('3q2k1/8/8/3n4/8/8/7K/1R6', 'tintuire'), ['b1d1'], 'țintuirea de regină (pe b8 turnul ar fi luat)');
  assert.deepStrictEqual(bune('4q3/8/4k3/8/8/8/8/R5K1', 'frigare'), ['a1e1']);
  assert.deepStrictEqual(bune('8/1q6/8/3k4/8/8/8/3B3K', 'frigare'), ['d1f3']);
  assert.deepStrictEqual(bune('r5k1/7n/8/8/8/8/2B5/6K1', 'furculita'), ['c2e4']);
  assert.deepStrictEqual(bune('6k1/8/4p1p1/3n3r/b7/8/8/K2Q4', 'sigur'), ['d1a4'], 'doar nebunul e neapărat');
  // mat în 2: cheia, apărarea negrului, matul
  const poz = R.din('3r2k1/5ppp/8/8/8/8/4RPPP/4R1K1');
  assert.deepStrictEqual(T.chei(poz).map((m) => sir(poz, m)), ['e2e8']);
  const x = S.mat2(poz, [{ de: 'e2', la: 'e8' }]);
  assert.strictEqual(x.stare, 'cheie');
  assert.strictEqual(sir(R.muta(poz, R.gaseste(poz, 'e2', 'e8')), x.aparare), 'd8e8');
  assert.strictEqual(S.mat2(poz, [{ de: 'e2', la: 'e8' }, { de: 'e1', la: 'e8' }]).stare, 'mat');
  assert.strictEqual(S.mat2(poz, [{ de: 'e2', la: 'e8' }, { de: 'g2', la: 'g3' }]).stare, 'nu-mat');
  const gresit = S.mat2(poz, [{ de: 'e2', la: 'e7' }]);
  assert.strictEqual(gresit.stare, 'gresit');
  assert.ok(gresit.respins, 'o primă mutare greșită are o apărare care strică matul');
  // finalurile: regula pătratului și pionul care aleargă
  assert.deepStrictEqual(bune('8/8/8/p7/8/8/5K2/8', 'prinde').sort(), ['f2e1', 'f2e2', 'f2e3']);
  assert.deepStrictEqual(bune('8/8/8/8/7k/8/1P6/8', 'alearga'), ['b2b4'], 'doar săritura de două iese din pătrat');
  assert.ok(T.alearga(R.din('8/8/8/7k/1P6/8/8/8', { tura: 'b' })), 'regele negru nu intră în pătrat');
  assert.ok(!T.alearga(R.din('8/8/8/4k3/1P6/8/8/8', { tura: 'b' })), 'de pe e5, regele intră în pătrat și prinde pionul');
});

test('problemele noi: o poziție greșită sau cu mai multe rezolvări nu trece', () => {
  const motiv = (fen, tip, opt) => T.valideaza({ fen, tip }, opt).motiv;
  assert.match(motiv('3P4/8/8/8/8/8/8/4K2k', 'alearga'), /pion pe primul sau pe ultimul rând/);
  assert.match(motiv('4k3/8/8/8/8/8/8/4R1K1', 'tintuire'), /negrul e în șah/);
  assert.match(motiv('8/8/8/3kK3/8/8/8/7R', 'mat2'), /regii se ating/);
  assert.match(motiv('8/8/8/8/8/8/8/KK5k', 'mat2'), /doi regi/);
  assert.match(motiv('8/8/8/8/8/8/8/8/8', 'mat2'), /8 rânduri/);
  // două atacuri duble (regina pe e4 și pe c6): problema e ambiguă
  assert.match(motiv('r3k3/8/8/8/8/8/8/4K2Q', 'furculita'), /are 2 rezolvări/);
  // trei chei la matul cu două turnuri
  assert.match(motiv('7k/8/8/8/8/8/R7/1R5K', 'mat2'), /are 3 rezolvări/);
  assert.strictEqual(T.valideaza({ fen: '7k/8/8/8/8/8/R7/1R5K', tip: 'mat2' }, { max: 3 }).ok, true, 'toate trei merg');
  // matul dintr-o mutare nu e „mat în 2”
  assert.match(motiv('6k1/5ppp/8/8/8/8/5PPP/3QR1K1', 'mat2', { max: 6 }), /mat dintr-o mutare/);
  assert.match(motiv('k7/8/1K6/8/8/8/8/6Q1', 'mat2', { max: 6 }), /mat dintr-o mutare/);
  // fără rezolvare
  assert.match(motiv('4k3/8/8/8/8/8/8/R5K1', 'tintuire'), /nu are rezolvare/);
});

test('banca de probleme: 1.200 de probleme, iar fiecare problemă nouă trece verificarea', () => {
  assert.strictEqual(P.NIVELURI.length, 8);
  assert.strictEqual(P.PROBLEME.flat().length, 1200);
  assert.deepStrictEqual(P.NIVELURI.slice(5).map((n) => n.treapta), ['mov', 'maro', 'neagra']);
  const tipuri = new Set();
  P.PROBLEME.slice(5).forEach((lista, k) => {
    assert.strictEqual(lista.length, 250);
    assert.strictEqual(new Set(lista.map((x) => x[0])).size, lista.length, 'fără poziții repetate');
    for (const [fen, tip] of lista) {
      tipuri.add(tip);
      const v = T.valideaza({ fen, tip }, { max: k === 2 ? 6 : 1 });
      assert.ok(v.ok, `${fen} ${tip}: ${v.motiv}`);
    }
  });
  assert.deepStrictEqual([...tipuri].sort(), ['alearga', 'frigare', 'furculita', 'mat2', 'prinde', 'sigur', 'tintuire']);
  // fiecare nivel nou are textul fiecărui tip de problemă
  for (const [k, lista] of P.PROBLEME.slice(5).entries()) {
    const t = P.NIVELURI[5 + k].text;
    for (const [, tip] of lista) assert.ok(typeof t === 'string' || t[tip], `nivelul ${6 + k}: fără text pentru ${tip}`);
  }
});

test('lecțiile centurilor 6–8: de citit, în același format, cu rezolvări', () => {
  assert.deepStrictEqual(S.TREPTE.map((t) => t.id), ['alba', 'galbena', 'portocalie', 'verde', 'albastra', 'mov', 'maro', 'neagra']);
  for (const t of S.TREPTE.slice(5)) {
    assert.ok(t.citire && S.deCitit(t.id), `${t.id}: lecții de citit`);
    assert.ok(t.lectii.length >= 3 && t.lectii.length <= 5, `${t.id}: 3–5 lecții`);
  }
  assert.ok(!S.deCitit('alba'));
  // lecțiile vechi au rămas la locul lor (le folosește și clubul de șah)
  assert.deepStrictEqual(S.LECTII.slice(0, 22).map((l) => l.id), ['tabla', 'turnul', 'nebunul', 'regina', 'regele', 'calul', 'pionul', 'razboiul', 'tabla-mare', 'valoarea', 'sahul', 'scapa', 'matul', 'rocada', 'transformarea', 'trecerea', 'remiza', 'centrul', 'dezvoltarea', 'apararea', 'furculita', 'capcane']);
  const tipuri = new Set(S.LECTII.slice(22).flatMap((l) => l.pasi.map((p) => p.tip).filter(Boolean)));
  for (const t of ['tintuire', 'frigare', 'furculita', 'sigur', 'mat2', 'mat', 'prinde', 'alearga']) assert.ok(tipuri.has(t), `lipsește sarcina ${t}`);
  // în finaluri, pionul se transformă (lecțiile de după „Regulile speciale”)
  assert.strictEqual(S.pasiCuPozitie(S.LECTIE.patratul)[0].poz.faraPromo, false);
  assert.strictEqual(S.pasiCuPozitie(S.LECTIE.pionul)[0].poz.faraPromo, true);
});

test('Șahul pe tabla mică (6×6): mutările voie', () => {
  const poz = M.saseStart();
  assert.strictEqual(R.fen(poz), M.SASE_START);
  assert.deepStrictEqual([poz.w, poz.h], [6, 6]);
  // la început: 6 pioni câte o căsuță și câte 2 sărituri pentru fiecare cal
  const ms = M.legaleMic(poz).map((m) => sir(poz, m)).sort();
  assert.deepStrictEqual(ms, ['a2a3', 'b1a3', 'b1c3', 'b2b3', 'c2c3', 'd2d3', 'e1d3', 'e1f3', 'e2e3', 'f2f3']);
  assert.strictEqual(M.gasesteMic('sase', poz, R.idx(poz, 'a2'), R.idx(poz, 'a4')), null, 'fără săritura de două');
  // regina, turnul, regele: ca pe tabla mare; regele nu intră în șah
  const p2 = R.din('3k2/6/6/2Q3/6/R2K2');
  assert.strictEqual(M.legaleMic(p2, R.idx(p2, 'a1')).length, 7);
  assert.ok(!M.gasesteMic('sase', R.din('3k2/6/6/6/6/r2K2', { tura: 'w' }), R.idx(p2, 'd1'), R.idx(p2, 'c1')), 'regele nu merge pe o căsuță atacată');
  // transformarea la capăt și matul
  const p3 = R.din('3k2/P5/3K2/6/6/6');
  assert.strictEqual(M.gasesteMic('sase', p3, R.idx(p3, 'a5'), R.idx(p3, 'a6'), 'Q').promo, 'Q');
  const mat = R.muta(R.din('3k2/6/3K2/6/6/R5'), M.gasesteMic('sase', R.din('3k2/6/3K2/6/6/R5'), 0, 30));
  assert.deepStrictEqual(M.gataMic('sase', mat), { cum: 'mat', castiga: 'w' });
  assert.deepStrictEqual(M.gataMic('sase', R.din('3k2/6/3K2/6/6/6', { tura: 'b' })), { cum: 'material', castiga: null });
  // Kooli și Poni mută doar mutări voie și nu ratează matul la Poni
  let p = M.saseStart();
  let rnd = 3;
  const aleator = () => ((rnd = (rnd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 30 && !M.gataMic('sase', p); i++) {
    const m = M.mutareAdversar('sase', p, i % 2 ? 'kooli' : 'poni', aleator);
    assert.ok(M.legaleMic(p).some((x) => x.de === m.de && x.la === m.la));
    p = R.muta(p, m);
  }
});

test('Războiul pionilor în Șahul mic: regulile și o victorie', () => {
  const p = M.startMic('pioni');
  assert.strictEqual(R.fen(p), R.RAZBOI_START);
  assert.deepStrictEqual(M.gataMic('pioni', R.din('1P4/6/6/6/6/5p', { faraPromo: true })), { cum: 'capat', castiga: 'w' });
  assert.deepStrictEqual(M.gataMic('pioni', R.din('6/6/6/2P3/6/6', { tura: 'b', faraPromo: true })), { cum: 'toti', castiga: 'w' });
  assert.deepStrictEqual(M.gataMic('pioni', R.din('6/6/2p3/2P3/6/6', { faraPromo: true })), { cum: 'blocat', castiga: null });
  assert.strictEqual(M.gataMic('pioni', p), null);
});

test('serverul: centurile 6–8 pe rând, mat în 2 pas cu pas, Șahul mic cu bănuți și plafon', async () => {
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
  // o rezolvare pentru fiecare sarcină a unei lecții
  const raspuns = (pp) => {
    const poz = S.pozitie(pp);
    if (pp.tip === 'alege') return pp.corect;
    if (pp.tip === 'kooli') return pp.corect ?? !!R.gaseste(poz, pp.mutare[0], pp.mutare[1]);
    if (pp.tip === 'mat2') {
      const k = T.scrie(poz, T.chei(poz)[0]);
      const x = S.mat2(poz, [k]);
      return [k, T.scrie(x.dupa, T.maturi(x.dupa)[0])];
    }
    return R.legale(poz).map((m) => T.scrie(poz, m)).find((m) => S.verifica(pp, m));
  };
  const raspunsuri = (id) => S.pasiCuPozitie(S.LECTIE[id]).filter(S.eSarcina).map(raspuns);
  try {
    process.env.ZI_AZI = '2027-04-01';
    await p('POST', '/inscriere', { email: 'sah-centuri@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Matei', grade: 3, gender: 'M' })).body.copil;
    const u = `/copii/${c.id}/sah`;
    let st = (await p('GET', u)).body;
    assert.deepStrictEqual(st.trepte.slice(5).map((t) => t.centura), ['Centura mov', 'Centura maro', 'Centura neagră']);
    assert.ok(st.trepte[5].lectii.every((l) => !l.deschisa), 'centurile noi se deschid după cele vechi');
    assert.strictEqual(st.probleme.niveluri[5].deschis, false);
    assert.strictEqual(st.probleme.niveluri[5].cere, 'Centura mov');

    // primele 5 trepte, terminate
    for (const l of S.LECTII.slice(0, 22)) run('INSERT INTO sah_lectii (student_id, lectie, stele) VALUES (?, ?, 3)', c.id, l.id);
    st = (await p('GET', u)).body;
    assert.deepStrictEqual(st.trepte[5].lectii.map((l) => l.deschisa), [true, false, false, false]);
    assert.strictEqual((await p('POST', `${u}/lectie`, { lectie: 'frigarea', raspunsuri: raspunsuri('frigarea') })).status, 403, 'pe rând');
    let r;
    for (const id of ['tintuirea', 'frigarea', 'atacul-dublu']) {
      r = (await p('POST', `${u}/lectie`, { lectie: id, raspunsuri: raspunsuri(id), greseli: 0 })).body;
      assert.strictEqual(r.rezultat.centura, null);
      assert.strictEqual(r.rezultat.bani, Sah.BANI_LECTIE + 3 * Sah.BANI_STEA);
    }
    r = (await p('POST', `${u}/lectie`, { lectie: 'neaparata', raspunsuri: raspunsuri('neaparata'), greseli: 0 })).body;
    assert.strictEqual(r.rezultat.centura.id, 'mov');
    assert.strictEqual(r.rezultat.bani, Sah.BANI_LECTIE + 3 * Sah.BANI_STEA + Sah.BANI_CENTURA);
    assert.strictEqual(r.rezultat.urmatoarea.id, 'mat-in-doi');
    assert.strictEqual(r.probleme.niveluri[5].deschis, true, 'centura mov deschide „Tactici”');
    assert.strictEqual(r.probleme.niveluri[6].deschis, false);
    // un răspuns greșit la mat în 2 nu trece
    const rele = raspunsuri('mat-in-doi');
    rele[0] = [rele[0][0], { de: 'h1', la: 'g2' }];
    assert.strictEqual((await p('POST', `${u}/lectie`, { lectie: 'mat-in-doi', raspunsuri: rele })).status, 400);
    for (const id of ['mat-in-doi', 'sah-apoi-mat', 'mutarea-linistita']) r = (await p('POST', `${u}/lectie`, { lectie: id, raspunsuri: raspunsuri(id), greseli: 2 })).body;
    assert.strictEqual(r.rezultat.centura.id, 'maro');
    for (const id of ['regina-rege', 'turn-rege', 'patratul']) r = (await p('POST', `${u}/lectie`, { lectie: id, raspunsuri: raspunsuri(id), greseli: 4 })).body;
    assert.strictEqual(r.rezultat.centura.id, 'neagra');
    assert.strictEqual(r.rezultat.urmatoarea, null);
    assert.strictEqual(r.centura, 'neagra');
    assert.ok(r.probleme.niveluri.slice(5).every((n) => n.deschis), 'toate trei nivelurile noi');

    // problema zilei la „Mat în 2”: prima mutare → apărarea negrului; o a doua mutare greșită; apoi matul
    const x = Sah.__problema(process.env.ZI_AZI, 7, 0);
    assert.strictEqual(x.tip, 'mat2');
    const poz = R.din(x.fen);
    const cheie = T.scrie(poz, T.chei(poz)[0]);
    const alta = T.scrie(poz, R.legale(poz).find((m) => !T.eCheie(poz, m)));
    assert.strictEqual((await p('POST', `${u}/indiciu`, { nivel: 7, k: 0 })).body.de, cheie.de);
    r = (await p('POST', `${u}/problema`, { nivel: 7, k: 0, mutari: [alta] })).body;
    assert.strictEqual(r.corect, false);
    r = (await p('POST', `${u}/problema`, { nivel: 7, k: 0, mutari: [cheie] })).body;
    assert.deepStrictEqual([r.corect, r.jumatate], [true, true]);
    const dupa = R.muta(R.muta(poz, R.gaseste(poz, cheie.de, cheie.la)), R.gaseste(R.muta(poz, R.gaseste(poz, cheie.de, cheie.la)), r.raspuns.de, r.raspuns.la, r.raspuns.promo));
    const mat = T.scrie(dupa, T.maturi(dupa)[0]);
    assert.strictEqual((await p('POST', `${u}/indiciu`, { nivel: 7, k: 0, mutari: [cheie] })).body.de, mat.de, 'indiciul pentru a doua mutare');
    const nuMat = T.scrie(dupa, R.legale(dupa).find((m) => R.stare(R.muta(dupa, m)) !== 'mat'));
    r = (await p('POST', `${u}/problema`, { nivel: 7, k: 0, mutari: [cheie, nuMat] })).body;
    assert.deepStrictEqual([r.corect, r.jumatate], [false, true]);
    assert.strictEqual((await p('POST', `${u}/problema`, { nivel: 7, k: 0, mutari: [cheie, { de: 'a1', la: 'h8' }] })).status, 400);
    r = (await p('POST', `${u}/problema`, { nivel: 7, k: 0, mutari: [cheie, mat] })).body;
    assert.deepStrictEqual([r.corect, r.stele, r.bani], [true, 1, Sah.BANI_PROBLEMA]);
    // o problemă de tactică și una de final, cu mutarea obișnuită
    for (const n of [6, 8]) {
      const k = [0, 1, 2].find((i) => Sah.__problema(process.env.ZI_AZI, n, i).tip !== 'mat2');
      const y = Sah.__problema(process.env.ZI_AZI, n, k);
      const pz = R.din(y.fen);
      const m = T.scrie(pz, T.valideaza(y, { max: 6 }).bune[0]);
      r = (await p('POST', `${u}/problema`, { nivel: n, k, mutare: m })).body;
      assert.deepStrictEqual([r.corect, r.stele], [true, 3], `nivelul ${n}`);
    }

    // 🐣 Șahul mic: deschis de la început, Războiul pionilor câștigat cu Kooli
    const c2 = (await p('POST', '/copii', { first_name: 'Ilinca', grade: 0, gender: 'F' })).body.copil;
    const u2 = `/copii/${c2.id}/sah`;
    st = (await p('GET', u2)).body;
    assert.deepStrictEqual(st.mic.jocuri.map((j) => j.id), ['pioni', 'sase']);
    assert.deepStrictEqual(st.mic.adversari.map((j) => j.id), ['kooli', 'poni']);
    const partida = (joc, castig) => {
      let pz = M.startMic(joc);
      const m = [];
      let rnd = 5;
      const aleator = () => ((rnd = (rnd * 16807) % 2147483647) / 2147483647);
      while (!M.gataMic(joc, pz, null, m.length) && m.length < 150) {
        const bun = joc === 'pioni' ? R.razboiKooli(pz, { greseala: 0, rnd: aleator }) : M.mutareMic(pz, { greseala: 0, adanc: 1, rnd: aleator });
        const slab = M.mutariMic(joc, pz).filter((y) => !y.promo || y.promo === 'Q')[0];
        const x = (pz.tura === 'w') === castig ? bun : slab;
        m.push(T.scrie(pz, x));
        pz = R.muta(pz, x);
      }
      return { m, gata: M.gataMic(joc, pz, null, m.length) };
    };
    const buna = partida('pioni', true);
    assert.strictEqual(buna.gata.castiga, 'w');
    assert.strictEqual((await p('POST', `${u2}/mic`, { joc: 'pioni', cu: 'kooli', mutari: [{ de: 'a2', la: 'a5' }] })).status, 400, 'mutare care nu e voie');
    assert.strictEqual((await p('POST', `${u2}/mic`, { joc: 'pioni', cu: 'kooli', mutari: buna.m.slice(0, 2) })).status, 400, 'neterminat');
    assert.strictEqual((await p('POST', `${u2}/mic`, { joc: 'dame', cu: 'kooli', mutari: buna.m })).status, 400);
    r = (await p('POST', `${u2}/mic`, { joc: 'pioni', cu: 'kooli', mutari: buna.m })).body;
    assert.deepStrictEqual([r.rezultat.rezultat, r.rezultat.bani, r.coins], ['castig', Sah.BANI_RAZBOI, Sah.BANI_RAZBOI]);
    assert.strictEqual(r.mic.jocuri[0].castigate, 1);
    // tabla de 6×6: săritura de două a pionului nu e voie; o victorie cu Poni; cu familia, fără bănuți
    assert.strictEqual((await p('POST', `${u2}/mic`, { joc: 'sase', cu: 'poni', mutari: [{ de: 'c2', la: 'c4' }] })).status, 400);
    const sase = partida('sase', true);
    assert.strictEqual(sase.gata.castiga, 'w', JSON.stringify(sase.gata));
    r = (await p('POST', `${u2}/mic`, { joc: 'sase', cu: 'poni', mutari: sase.m })).body;
    assert.deepStrictEqual([r.rezultat.rezultat, r.rezultat.cum, r.rezultat.bani], ['castig', 'mat', Sah.BANI_RAZBOI]);
    const banii = r.coins;
    r = (await p('POST', `${u2}/mic`, { joc: 'sase', cu: 'familie', mutari: sase.m })).body;
    assert.deepStrictEqual([r.rezultat.rezultat, r.rezultat.bani, r.coins], ['alb', 0, banii]);
    const pierduta = partida('pioni', false);
    r = (await p('POST', `${u2}/mic`, { joc: 'pioni', cu: 'kooli', mutari: pierduta.m })).body;
    assert.deepStrictEqual([r.rezultat.rezultat, r.rezultat.bani], ['pierdere', 0]);
    // plafonul pe zi, comun cu Războiul pionilor
    for (let i = 0; i < Sah.RAZBOI_PE_ZI; i++) r = (await p('POST', `${u2}/mic`, { joc: 'pioni', cu: 'poni', mutari: buna.m })).body;
    assert.strictEqual(r.rezultat.bani, 0);
    assert.strictEqual(r.mic.platite_azi, Sah.RAZBOI_PE_ZI);
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});

test('textele noi ale Școlii de șah: fără sedilă, cu ș și ț corecte', () => {
  const dir = path.join(__dirname, '..', 'public', 'js');
  for (const f of ['sah-tactici.mjs', 'sah-mic.mjs', 'sah-scoala.mjs', 'sah-probleme.mjs', 'sah.js']) {
    const t = fs.readFileSync(path.join(dir, f), 'utf8');
    assert.ok(!/[şţŞŢ]/.test(t), `${f}: sedilă`);
  }
  assert.ok(!/[şţŞŢ]/.test(fs.readFileSync(path.join(__dirname, '..', 'scripts', 'sah-probleme.mjs'), 'utf8')));
});
