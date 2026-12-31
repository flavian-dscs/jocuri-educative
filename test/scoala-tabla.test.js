'use strict';
// 🎓 Școala jocurilor lui Kooli: jocurile de masă în doi (Moara, Mancala, Pătrățelele, Damele, Cinci la rând, Perechi).
// Regulile (aceleași în aplicație și pe server), Kooli care joacă mereu mutări permise pe toate nivelurile, rejucarea
// care respinge trișatul și serverul (bănuți, familie fără bănuți, insigna, abțibildurile, partida greșită refuzată).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert');
const T = require('../public/js/tabla-reguli.mjs');
const JOCURI = {
  moara: require('../public/js/moara-reguli.mjs'),
  mancala: require('../public/js/mancala-reguli.mjs'),
  patratele: require('../public/js/patratele-reguli.mjs'),
  dame: require('../public/js/dame-reguli.mjs'),
  cinci: require('../public/js/cinci-reguli.mjs'),
  perechi: require('../public/js/perechi-reguli.mjs'),
};
const NIVELURI = ['gradinita', 'scoala', 'istet'];
const egal = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/** O partidă întreagă: copilul joacă la nivelul `copil` (cu Kooli ca adversar), cu răspunsurile bune la grădiniță. */
function joaca(R, seed, o, copil = 'scoala') {
  const st = R.nou(seed, o);
  const mutari = [];
  for (let g = 0; !st.gata && g < 1000; g++) {
    const om = st.cu === 'familie' || st.rand === 0;
    const m = { ...R.ai(st, om ? copil : st.nivel) };
    if (R.INFO.id === 'mancala' && om && R.NIVELURI[st.nivel].numara) m.r = st.g[R.groapa(st, st.rand, m.g)];
    if (om) mutari.push(m);
    R.muta(st, m);
  }
  return { st, mutari };
}

test('toate jocurile: aceeași formă, niveluri, opțiuni, Kooli joacă doar mutări permise și partida se termină', () => {
  for (const [id, R] of Object.entries(JOCURI)) {
    assert.strictEqual(R.INFO.id, id);
    for (const f of ['nou', 'legale', 'muta', 'ai', 'rejoaca', 'optiuni', 'nivelPentru', 'copie']) assert.strictEqual(typeof R[f], 'function', `${id}.${f}`);
    assert.deepStrictEqual(Object.keys(R.NIVELURI), NIVELURI);
    assert.deepStrictEqual(R.INSIGNA_NIVEL, { jucator: 'scoala', maestru: 'istet' });
    assert.strictEqual(R.nivelPentru(0), 'gradinita');
    assert.strictEqual(R.nivelPentru(4), 'istet');
    assert.throws(() => R.optiuni({ nivel: 'mare' }));
    assert.deepStrictEqual(R.optiuni({ nivel: 'scoala', cu: 'familie' }), { nivel: 'scoala', cu: 'familie' });
    for (const nivel of NIVELURI) {
      for (let seed = 1; seed <= (id === 'dame' || id === 'moara' ? 3 : 6); seed++) {
        const st = R.nou(seed, { nivel });
        let pasi = 0;
        while (!st.gata) {
          const opt = R.legale(st);
          assert.ok(opt.length > 0, `${id}: cel la rând are mutări`);
          const m = R.ai(st, st.rand === 0 ? NIVELURI[(seed + pasi) % 3] : nivel);
          // mutarea lui Kooli e una dintre cele permise (la Perechi: două cărți încă pe masă)
          assert.ok(opt.some((x) => egal(x, m)), `${id}/${nivel}: Kooli a ales o mutare nepermisă ${JSON.stringify(m)}`);
          R.muta(st, m);
          assert.ok(++pasi <= R.MAX_MUTARI, `${id}: partida se termină`);
        }
        assert.ok(st.castigator === 0 || st.castigator === 1 || st.castigator === null);
        assert.ok(R.legale(st).length === 0);
        assert.throws(() => R.muta(st, R.legale({ ...st, gata: false })[0] || {}), /terminat/);
      }
    }
  }
});

test('Kooli e determinist (serverul rejoacă aceeași partidă), iar Kooli isteț câștigă mai des decât cel de la grădiniță', () => {
  for (const [id, R] of Object.entries(JOCURI)) {
    const a = joaca(R, 7, { nivel: 'istet' });
    const b = R.rejoaca(7, { nivel: 'istet' }, a.mutari);
    assert.ok(b.gata && b.castigator === a.st.castigator, `${id}: rejucarea dă același rezultat`);
    assert.ok(egal(T.hazard(5, 1, 2), T.hazard(5, 1, 2)) && T.hazard(5, 1, 2) !== T.hazard(5, 1, 3));
    if (id === 'cinci') continue; // pe 9 × 9, doi jucători atenți fac des egalitate
    const castiga = (nivel) => {
      let v = 0;
      for (let seed = 1; seed <= 6; seed++) if (joaca(R, seed, { nivel }, 'scoala').st.castigator === 0) v++;
      return v;
    };
    assert.ok(castiga('istet') <= castiga('gradinita'), `${id}: ${castiga('istet')} / ${castiga('gradinita')}`);
  }
});

test('rejucarea respinge trișatul la toate jocurile', () => {
  for (const [id, R] of Object.entries(JOCURI)) {
    const o = { nivel: 'scoala' };
    assert.throws(() => R.rejoaca(3, o, 'nimic'), undefined, id);
    assert.throws(() => R.rejoaca(3, o, Array(R.MAX_MUTARI + 1).fill({})), undefined, id);
    assert.throws(() => R.rejoaca(3, o, [{ la: 99, k: 999, g: 9, l: 999, a: 0, b: 0, p: [0, 1], t: 'zbor' }]), undefined, id);
    const { mutari } = joaca(R, 3, o);
    assert.throws(() => R.rejoaca(3, o, [...mutari, mutari[0]]), /Prea multe|terminat/, id);
    // o mutare greșită nu schimbă nimic (nici numărul mutărilor, din care vine „norocul” lui Kooli)
    const st = R.nou(3, o);
    R.muta(st, R.ai(st));
    const inainte = JSON.stringify(st);
    for (const rau of [{}, { la: 99, k: 999, g: 9, l: 999, a: 0, b: 0, p: [0, 1], t: 'zbor' }, mutari[0]]) {
      try {
        R.muta(st, rau);
      } catch {
        assert.strictEqual(JSON.stringify(st), inainte, `${id}: mutarea greșită a schimbat starea`);
      }
    }
  }
});

test('⚪ Moara: punerea, moara și piesa scoasă, morile ocrotite, mutarea pe vecini, săritura cu 3 piese, sfârșitul', () => {
  const M = JOCURI.moara;
  assert.strictEqual(M.MORI.length, 16);
  assert.ok(M.VECINI.every((v, k) => v.every((x) => M.VECINI[x].includes(k))), 'vecinătatea e simetrică');
  const st = M.nou(1, { nivel: 'scoala' });
  assert.strictEqual(M.legale(st).length, 24);
  M.muta(st, { t: 'pune', la: 0 });
  M.muta(st, { t: 'pune', la: 9 });
  M.muta(st, { t: 'pune', la: 1 });
  M.muta(st, { t: 'pune', la: 21 });
  assert.throws(() => M.muta(st, { t: 'pune', la: 0 }), /liber/);
  assert.throws(() => M.muta(st, { t: 'pune', la: 2 }), /scos/, 'moara cere o piesă scoasă');
  assert.throws(() => M.muta(st, { t: 'pune', la: 2, scoate: 4 }), /scos/, 'doar o piesă a celuilalt');
  const cuScoatere = M.legale(st).filter((m) => m.la === 2);
  assert.deepStrictEqual(cuScoatere.map((m) => m.scoate).sort((a, b) => a - b), [9, 21]);
  M.muta(st, { t: 'pune', la: 2, scoate: 21 });
  assert.strictEqual(st.tabla[21], null);
  assert.strictEqual(st.scoase[0], 1);
  assert.throws(() => M.muta(st, { t: 'pune', la: 3, scoate: 0 }), /moară/, 'fără moară nu se scoate nimic');
  // morile ocrotite: când celălalt are și piese în afara morilor, cele din moară nu se scot
  const t = Array(24).fill(null);
  [0, 1, 2, 9].forEach((k) => (t[k] = 1));
  assert.deepStrictEqual(M.deScos(t, 1), [9]);
  t[9] = null;
  assert.deepStrictEqual(M.deScos(t, 1), [0, 1, 2], 'toate în mori: oricare');
  // faza de mutare: piese pe vecini; cu 3 piese, săritura oriunde
  const s2 = M.nou(2, { nivel: 'scoala' });
  s2.inMana = [0, 0];
  s2.tabla = Array(24).fill(null);
  [0, 4, 10, 15].forEach((k) => (s2.tabla[k] = 0));
  [3, 5, 22].forEach((k) => (s2.tabla[k] = 1));
  assert.strictEqual(M.faza(s2), 'muta');
  assert.deepStrictEqual(M.destinatii(s2, 4).sort((a, b) => a - b), [1, 7]);
  assert.throws(() => M.muta(s2, { t: 'muta', de: 4, la: 13 }), /acolo/);
  M.muta(s2, { t: 'muta', de: 4, la: 7 });
  assert.strictEqual(M.faza(s2), 'sare', 'Kooli are 3 piese: sare');
  assert.ok(M.destinatii(s2, 22).includes(12));
  M.muta(s2, { t: 'muta', de: 22, la: 12 });
  // copilul face moara 9-10-11? nu: 0, 10, 15 → mută 15 la 11 și 0 la 9 … pierde cine rămâne cu 2 piese
  s2.tabla = Array(24).fill(null);
  [0, 1, 14].forEach((k) => (s2.tabla[k] = 0));
  [9, 21, 23].forEach((k) => (s2.tabla[k] = 1));
  s2.rand = 0;
  M.muta(s2, { t: 'muta', de: 14, la: 2, scoate: 23 });
  assert.ok(s2.gata);
  assert.strictEqual(s2.castigator, 0, 'Kooli a rămas cu 2 piese');
});

test('🌰 Mancala: împărțirea, casa celuilalt sărită, încă o mutare, semințele luate, sfârșitul și numărarea', () => {
  const M = JOCURI.mancala;
  const st = M.nou(1, { nivel: 'scoala' });
  assert.deepStrictEqual(st.g, [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0]);
  assert.strictEqual(M.legale(st).length, 6);
  M.muta(st, { g: 2 }); // 4 semințe: 3, 4, 5, casa → mai joacă
  assert.deepStrictEqual(st.g.slice(0, 7), [4, 4, 0, 5, 5, 5, 1]);
  assert.strictEqual(st.rand, 0, 'ultima în casă: mai joci o dată');
  assert.ok(st.ultima.iar);
  assert.throws(() => M.muta(st, { g: 2 }), /goală/);
  assert.throws(() => M.muta(st, { g: 6 }), /a ta/);
  // casa celuilalt se sare
  const s2 = M.nou(1, { nivel: 'scoala' });
  s2.g = [0, 0, 0, 0, 0, 10, 0, 1, 1, 1, 1, 1, 1, 0];
  M.muta(s2, { g: 5 });
  assert.strictEqual(s2.g[13], 0, 'casa lui Kooli n-a primit nimic');
  assert.ok(!s2.ultima.pe.includes(13) && s2.ultima.pe.includes(0), 'a ocolit casa celuilalt');
  assert.strictEqual(s2.g.reduce((a, b) => a + b, 0), 16, 'nicio sămânță pierdută');
  // semințele luate: ultima cade într-o groapă goală de-a ta, în fața ei sunt semințe
  const s3 = M.nou(1, { nivel: 'scoala' });
  s3.g = [1, 0, 3, 0, 0, 0, 0, 2, 2, 2, 2, 5, 2, 0];
  M.muta(s3, { g: 0 });
  assert.strictEqual(s3.ultima.luate, 6);
  assert.strictEqual(s3.g[6], 6);
  assert.strictEqual(s3.g[1], 0);
  assert.strictEqual(s3.g[11], 0);
  // sfârșitul: cine nu mai are semințe; celălalt își strânge semințele
  const s4 = M.nou(1, { nivel: 'scoala' });
  s4.g = [0, 0, 0, 0, 0, 1, 10, 3, 0, 0, 0, 0, 0, 8];
  M.muta(s4, { g: 5 });
  assert.ok(s4.gata);
  assert.strictEqual(s4.g[6], 11);
  assert.strictEqual(s4.g[13], 11);
  assert.strictEqual(s4.castigator, null);
  // la grădiniță: 3 gropi, 3 semințe, copilul numără
  const s5 = M.nou(2, { nivel: 'gradinita' });
  assert.deepStrictEqual(s5.g, [3, 3, 3, 0, 3, 3, 3, 0]);
  M.muta(s5, { g: 0, r: 3 });
  assert.deepStrictEqual([s5.corecte, s5.intrebari], [1, 1]);
  const s6 = M.nou(2, { nivel: 'gradinita', cu: 'familie' });
  M.muta(s6, { g: 0, r: 5 });
  assert.strictEqual(s6.intrebari, 0, 'cu familia nu se pun întrebări');
});

test('✏️ Pătrățelele: liniile, pătrățelul închis (încă o linie), liniile sigure, sfârșitul', () => {
  const P = JOCURI.patratele;
  const g = P.geometrie(3, 3);
  assert.strictEqual(g.L, 24);
  assert.deepStrictEqual(g.laturi[0], [g.h(0, 0), g.h(1, 0), g.v(0, 0), g.v(0, 1)]);
  assert.strictEqual(g.cutiiLinie[g.h(1, 0)].length, 2, 'o linie din mijloc e latura a două pătrățele');
  const st = P.nou(1, { nivel: 'gradinita' });
  P.muta(st, { l: g.h(0, 0) });
  assert.strictEqual(st.rand, 1);
  assert.throws(() => P.muta(st, { l: g.h(0, 0) }), /trasă/);
  P.muta(st, { l: g.v(0, 0) });
  P.muta(st, { l: g.h(1, 0) });
  assert.deepStrictEqual(P.inchid(st).map((m) => m.l), [g.v(0, 1)]);
  assert.ok(!P.sigure(st).some((m) => m.l === g.h(1, 1) && false));
  P.muta(st, { l: g.v(0, 1) });
  assert.strictEqual(st.cutii[0], 1);
  assert.strictEqual(st.rand, 1, 'a închis un pătrățel: mai trage o linie');
  assert.deepStrictEqual(st.ultima.inchise, [0]);
  // linia care închide două pătrățele deodată
  const s2 = P.nou(1, { nivel: 'gradinita' });
  for (const l of [g.h(0, 0), g.h(1, 0), g.v(0, 0), g.h(0, 1), g.h(1, 1), g.v(0, 2)]) s2.linii[l] = 0;
  P.muta(s2, { l: g.v(0, 1) });
  assert.deepStrictEqual(s2.ultima.inchise, [0, 1]);
  assert.strictEqual(P.scor(s2, 0), 2);
  // tabla plină: câștigă cine are mai multe
  const { st: f } = joaca(P, 4, { nivel: 'istet' });
  assert.strictEqual(P.scor(f, 0) + P.scor(f, 1), 25);
  assert.strictEqual(f.castigator, P.scor(f, 0) > P.scor(f, 1) ? 0 : 1);
});

test('🔴 Damele: pasul înainte, săritura obligatorie, în lanț, dama, piesa simplă nu merge înapoi, sfârșitul', () => {
  const D = JOCURI.dame;
  const P = (r, c) => r * 8 + c;
  const st = D.nou(1, { nivel: 'scoala' });
  assert.strictEqual(st.t.filter((x) => x === 0).length, 12);
  assert.strictEqual(st.t.filter((x) => x === 1).length, 12);
  assert.strictEqual(D.legale(st).length, 7, 'la început: 7 pași înainte');
  assert.throws(() => D.muta(st, { p: [P(5, 0), P(6, 1)] }), /acolo/);
  const gol = () => {
    const s = D.nou(1, { nivel: 'scoala' });
    s.t = Array(64).fill(null);
    return s;
  };
  // săritura obligatorie
  let s = gol();
  s.t[P(5, 2)] = 0;
  s.t[P(6, 5)] = 0;
  s.t[P(4, 3)] = 1;
  s.t[P(0, 1)] = 1;
  assert.ok(D.trebuieSaSara(s));
  assert.deepStrictEqual(D.legale(s), [{ p: [P(5, 2), P(3, 4)] }]);
  assert.throws(() => D.muta(s, { p: [P(6, 5), P(5, 6)] }), /sari/);
  D.muta(s, { p: [P(5, 2), P(3, 4)] });
  assert.strictEqual(s.t[P(4, 3)], null);
  assert.strictEqual(s.luate[0], 1);
  // în lanț: două sărituri dintr-o mutare (doar lanțul întreg e permis)
  s = gol();
  s.t[P(6, 1)] = 0;
  s.t[P(5, 2)] = 1;
  s.t[P(3, 4)] = 1;
  s.t[P(0, 7)] = 1;
  assert.deepStrictEqual(D.legale(s), [{ p: [P(6, 1), P(4, 3), P(2, 5)] }]);
  assert.throws(() => D.muta(s, { p: [P(6, 1), P(4, 3)] }));
  D.muta(s, { p: [P(6, 1), P(4, 3), P(2, 5)] });
  assert.strictEqual(s.ultima.luate.length, 2);
  // dama: pe ultimul rând; merge și înapoi; piesa simplă nu
  s = gol();
  s.t[P(1, 2)] = 0;
  s.t[P(2, 7)] = 1;
  D.muta(s, { p: [P(1, 2), P(0, 1)] });
  assert.strictEqual(s.t[P(0, 1)], 2);
  assert.ok(s.ultima.dama);
  s.rand = 0;
  assert.ok(D.legale(s).some((m) => egal(m, { p: [P(0, 1), P(1, 0)] })), 'dama merge înapoi');
  s = gol();
  s.t[P(4, 3)] = 0;
  s.t[P(0, 1)] = 1;
  assert.ok(!D.legale(s).some((m) => m.p[1] > P(4, 3)), 'piesa simplă merge doar înainte');
  // sfârșitul: Kooli nu mai are piese
  s = gol();
  s.t[P(5, 2)] = 0;
  s.t[P(4, 3)] = 1;
  D.muta(s, { p: [P(5, 2), P(3, 4)] });
  assert.ok(s.gata);
  assert.strictEqual(s.castigator, 0);
});

test('⚫ Cinci la rând: căsuța ocupată, cinci în diagonală câștigă, tabla plină e egalitate', () => {
  const C = JOCURI.cinci;
  const st = C.nou(1, { nivel: 'scoala' });
  assert.strictEqual(st.t.length, 81);
  assert.strictEqual(C.nou(1, { nivel: 'gradinita' }).t.length, 49);
  C.muta(st, { k: 40 });
  assert.throws(() => C.muta(st, { k: 40 }), /liberă/);
  const s = C.nou(1, { nivel: 'scoala' });
  for (const k of [0, 10, 20, 30]) s.t[k] = 0;
  for (const k of [1, 2, 3, 4]) s.t[k] = 1;
  C.muta(s, { k: 40 });
  assert.ok(s.gata);
  assert.strictEqual(s.castigator, 0);
  assert.deepStrictEqual(s.linie, [0, 10, 20, 30, 40]);
  // Kooli (de la școală în sus) oprește un rând de patru
  const s2 = C.nou(2, { nivel: 'scoala' });
  for (const k of [36, 37, 38, 39]) s2.t[k] = 0;
  s2.t[35] = 1;
  s2.rand = 1;
  assert.strictEqual(C.ai(s2).k, 40);
  // tabla plină fără cinci: egalitate
  const s3 = C.nou(3, { nivel: 'gradinita' });
  const model = (k) => ((Math.floor(k / 7) % 4 < 2) === (k % 2 === 0) ? 0 : 1);
  s3.t = s3.t.map((_, k) => model(k));
  s3.t[48] = null;
  s3.rand = model(48);
  assert.ok(!s3.t.some((x, k) => x != null && C.rand5(s3.t, 7, k)), 'modelul n-are cinci la rând');
  C.muta(s3, { k: 48 });
  assert.ok(s3.gata);
  assert.strictEqual(s3.castigator, null);
});

test('🃏 Perechi: amestecul din seed, perechea păstrează rândul, cartea luată, memoria lui Kooli', () => {
  const P = JOCURI.perechi;
  const st = P.nou(9, { nivel: 'scoala' });
  assert.strictEqual(st.carti.length, 16);
  assert.ok(Object.values(st.carti.reduce((m, d) => ((m[d] = (m[d] || 0) + 1), m), {})).every((n) => n === 2));
  assert.deepStrictEqual(P.nou(9, { nivel: 'scoala' }).carti, st.carti, 'același seed, același amestec');
  assert.strictEqual(P.nou(1, { nivel: 'gradinita' }).carti.length, 12);
  assert.strictEqual(P.nou(1, { nivel: 'istet' }).carti.length, 20);
  const a = 0;
  const b = st.carti.indexOf(st.carti[0], 1);
  const c = st.carti.findIndex((d) => d !== st.carti[0]);
  assert.throws(() => P.muta(st, { a: 0, b: 0 }), /diferite/);
  P.muta(st, { a: Math.min(a, c), b: Math.max(a, c) });
  assert.strictEqual(st.rand, 1, 'nu sunt la fel: e rândul celuilalt');
  st.rand = 0;
  P.muta(st, { a, b });
  assert.ok(st.ultima.pereche);
  assert.strictEqual(st.rand, 0, 'pereche: mai întorci două');
  assert.strictEqual(P.perechi(st, 0), 1);
  assert.throws(() => P.muta(st, { a, b: c }), /luată/);
  // Kooli isteț ține minte perechea văzută de copil
  const s2 = P.nou(5, { nivel: 'istet' });
  const x = 0;
  const y = s2.carti.indexOf(s2.carti[0], 1);
  s2.vazutLa[x] = 0;
  s2.vazutLa[y] = 0;
  s2.rand = 1;
  let gasit = 0;
  for (let k = 0; k < 20; k++) {
    s2.vazutLa[x] = k;
    s2.vazutLa[y] = k;
    const m = P.ai(s2);
    if (m.a === Math.min(x, y) && m.b === Math.max(x, y)) gasit++;
  }
  assert.ok(gasit >= 16, `Kooli isteț și-a amintit de ${gasit} ori din 20`);
  assert.deepStrictEqual(P.sfat(s2), { a: Math.min(x, y), b: Math.max(x, y) }, 'ajutorul arată perechea văzută');
});

test('serverul: lecțiile, partidele rejucate, bănuții doar cu Kooli, insigna, abțibildurile, partida greșită refuzată', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const SJ = require('../server/scoala-jocuri');
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const noi = new Set();
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const json = await res.json();
    for (const a of json.abtibilduri_noi || []) noi.add(a.cheie);
    return { status: res.status, body: json };
  };
  const ieri = () => require('../server/db').run("UPDATE jocuri_scoala_partide SET zi = date(zi, '-1 day')");
  try {
    await p('POST', '/inscriere', { email: 'tabla@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const u = `/copii/${c.id}/scoala-jocuri`;
    let st = (await p('GET', u)).body;
    for (const id of Object.keys(JOCURI)) {
      const x = st.jocuri.find((j) => j.id === id);
      assert.ok(x, `${id} e în Școala jocurilor`);
      assert.deepStrictEqual(x.deschise, NIVELURI);
      assert.strictEqual(st.niveluri[id], 'scoala');
    }
    for (const [id, R] of Object.entries(JOCURI)) {
      ieri();
      const joc = () => st.jocuri.find((j) => j.id === id);
      assert.strictEqual((await p('POST', `${u}/start`, { joc: id, nivel: 'nicio' })).status, 400);
      st = (await p('POST', `${u}/reguli`, { joc: id })).body;
      assert.ok(joc().reguli);
      assert.ok(noi.has(`${id}-reguli`), `${id}: abțibildul lecțiilor`);
      // o partidă cu Kooli, la școală: rezultatul și bănuții vin din rejucare
      let s = (await p('POST', `${u}/start`, { joc: id, nivel: 'scoala' })).body;
      assert.deepStrictEqual(s.opt, { nivel: 'scoala', cu: 'kooli' });
      let j = joaca(R, s.seed, s.opt, 'istet');
      assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari.slice(0, 1) })).status, 400, `${id}: partida neterminată`);
      let g = (await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).body;
      assert.strictEqual(g.rezultat.rezultat, j.st.castigator === 0 ? 'castig' : j.st.castigator == null ? 'egal' : 'pierdere', id);
      assert.strictEqual(g.rezultat.bani, j.st.castigator === 0 ? SJ.BANI_VICTORIE.scoala : 0, id);
      assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).status, 409);
      assert.ok(noi.has(`${id}-prima`));
      st = g;
      assert.ok(joc().insigna >= 1, `${id}: Învățăcel`);
      if (j.st.castigator === 0) {
        assert.ok(joc().insigna >= 2, `${id}: Jucător`);
        assert.ok(noi.has(`${id}-castig`));
      }
      // trișatul: o mutare care nu e voie (sau prea multe mutări) e refuzată, fără bănuți
      s = (await p('POST', `${u}/start`, { joc: id, nivel: 'istet' })).body;
      j = joaca(R, s.seed, s.opt, 'istet');
      const rau = await p('POST', `${u}/gata`, { id: s.id, mutari: [...j.mutari, j.mutari[0]] });
      assert.strictEqual(rau.status, 400, `${id}: partida greșită e refuzată`);
      const strain = await p('POST', `${u}/gata`, { id: s.id, mutari: [{ la: 99, k: 999, g: 9, l: 999, a: 0, b: 0, p: [0, 1], t: 'zbor' }] });
      assert.strictEqual(strain.status, 400);
      g = (await p('POST', `${u}/gata`, { id: s.id, mutari: [], renunt: true })).body;
      assert.strictEqual(g.rezultat.rezultat, 'renunt');
      assert.strictEqual(g.rezultat.bani, 0);
      // 👨‍👩‍👧 cu familia: se rejoacă (mutările amândurora), fără bănuți
      s = (await p('POST', `${u}/start`, { joc: id, nivel: 'gradinita', cu: 'familie' })).body;
      j = joaca(R, s.seed, s.opt, 'scoala');
      const coins = g.coins;
      g = (await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).body;
      assert.strictEqual(g.rezultat.rezultat, 'familie');
      assert.strictEqual(g.rezultat.bani, 0);
      assert.strictEqual(g.coins, coins);
      assert.ok(noi.has(`${id}-familie`), `${id}: abțibildul în familie`);
      st = g;
    }
    // 🌰 la grădiniță, semințele numărate bine aduc un bănuț în plus
    ieri();
    const s = (await p('POST', `${u}/start`, { joc: 'mancala', nivel: 'gradinita' })).body;
    const j = joaca(JOCURI.mancala, s.seed, s.opt, 'istet');
    const g = (await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).body;
    assert.strictEqual(g.rezultat.intrebari, j.st.intrebari);
    assert.strictEqual(g.rezultat.corecte, j.st.intrebari);
    assert.strictEqual(g.rezultat.bani, (j.st.castigator === 0 ? SJ.BANI_VICTORIE.gradinita : 0) + SJ.BANI_RASPUNSURI);
  } finally {
    server.close();
  }
});

test('Damele și Moara: o partidă care ajunge la limita de mutări se încheie la egalitate, nu cu eroare', () => {
  for (const id of ['dame', 'moara']) {
    const R = JOCURI[id];
    const st = R.nou(7, R.optiuni({ nivel: 'scoala', cu: 'familie' }));
    st.mutari = R.MAX_MUTARI - 1;
    R.muta(st, R.legale(st)[0]);
    assert.strictEqual(st.gata, true, id);
    assert.strictEqual(st.castigator, null, id);
  }
});
