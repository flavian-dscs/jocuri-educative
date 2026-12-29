'use strict';
// 🎓 Școala jocurilor lui Kooli: 🁫 Domino. Regulile (aceleași în aplicație și pe server) și serverul, care rejoacă
// partida din mutările copilului și dă bănuții doar pentru ce a făcut cu adevărat.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert');
const D = require('../public/js/domino-reguli.mjs');

/** Joacă o partidă întreagă; copilul mută ca un personaj (și răspunde corect, dacă `bine`). */
function joaca(seed, o, { bine = true } = {}) {
  const st = D.dominoNou(seed, o);
  const mutari = [];
  for (let g = 0; !st.gata && g < 400; g++) {
    const om = st.cu === 'familie' || st.rand === 0;
    const m = D.ai(st);
    if (om && m.t === 'pune' && D.NIVELURI[st.nivel].numara) m.r = bine ? D.capatul(st, m.la) : 99;
    if (om) mutari.push(m);
    D.muta(st, m);
  }
  return { st, mutari };
}

test('setul: 28 de piese până la dubla de 6 (15 până la dubla de 4), fiecare o singură dată, 7 duble', () => {
  const s = D.set(6);
  assert.strictEqual(s.length, 28);
  assert.strictEqual(new Set(s).size, 28);
  assert.strictEqual(s.filter(D.eDubla).length, 7);
  assert.strictEqual(D.set(6).reduce((a, p) => a + D.buline(p), 0), 168);
  assert.strictEqual(D.set(4).length, 15);
  assert.strictEqual(D.set(3).length, 10);
  assert.ok(s.every((p) => /^[0-6]-[0-6]$/.test(p) && D.valori(p)[0] <= D.valori(p)[1]));
  // împărțirea: toate piesele sunt în mâini sau în grămadă; începe cine are dubla cea mai mare
  for (let seed = 1; seed < 40; seed++) {
    for (const [nivel, n] of [['gradinita', 2], ['scoala', 2], ['scoala', 3], ['istet', 4]]) {
      const st = D.dominoNou(seed, { nivel, jucatori: n });
      const toate = [...st.maini.flat(), ...st.gramada];
      assert.strictEqual(new Set(toate).size, D.set(st.max).length);
      assert.ok(st.maini.every((m) => m.length === D.inMana(nivel, n)));
      assert.ok(st.maini[st.rand].includes(st.prima));
      const duble = st.maini.flat().filter(D.eDubla).map((p) => D.valori(p)[0]);
      if (duble.length) assert.strictEqual(D.valori(st.prima)[0], Math.max(...duble));
    }
  }
  assert.strictEqual(D.nivelPentru(0), 'gradinita');
  assert.strictEqual(D.nivelPentru(2), 'scoala');
  assert.strictEqual(D.nivelPentru(4), 'istet');
  assert.throws(() => D.optiuni({ nivel: 'gradinita', jucatori: 3 }));
  assert.throws(() => D.optiuni({ nivel: 'scoala', jucatori: 5 }));
  assert.throws(() => D.optiuni({ nivel: 'mare' }));
  assert.deepStrictEqual(D.optiuni({ nivel: 'istet', jucatori: 4, cu: 'familie' }), { nivel: 'istet', jucatori: 2, cu: 'familie' });
});

test('mutările: prima e dubla cea mai mare, capetele se potrivesc, grămada, trecutul, întrebarea de la grădiniță', () => {
  const st = D.dominoNou(5, { nivel: 'gradinita', jucatori: 2 });
  st.maini = [['3-3', '1-3', '2-4', '0-1'], ['4-4', '0-2', '1-1']];
  st.gramada = ['0-0'];
  st.rand = 0;
  st.prima = '3-3';
  assert.deepStrictEqual(D.legale(st), [{ p: '3-3', la: 'dr' }]);
  assert.throws(() => D.muta(st, { t: 'pune', p: '1-3', la: 'dr' }), /nu se potrivește/);
  D.muta(st, { t: 'pune', p: '3-3', la: 'dr' });
  assert.deepStrictEqual(st.capete, [3, 3]);
  assert.strictEqual(st.intrebari, 0, 'la prima piesă nu e capăt de numărat');
  // Kooli n-are 3: ia din grămadă (0-0 nu se potrivește), apoi trece (grămada e goală)
  assert.ok(!D.poatePune(st));
  assert.throws(() => D.muta(st, { t: 'trec' }), /nu se trece/);
  D.muta(st, D.ai(st));
  assert.strictEqual(st.ultima.t, 'trage');
  assert.strictEqual(st.rand, 1, 'după ce ia din grămadă, rămâne la rând');
  assert.throws(() => D.muta(st, { t: 'trage' }), /nu se ia/);
  D.muta(st, { t: 'trec' });
  assert.strictEqual(st.rand, 0);
  // copilul pune 1-3 la stânga și numără bine bulinele jumătății care se lipește (3)
  assert.deepStrictEqual(D.unde(st, '1-3'), ['st'], 'capetele la fel: o singură alegere');
  D.muta(st, { t: 'pune', p: '1-3', la: 'st', r: 3 });
  assert.deepStrictEqual(st.capete, [1, 3]);
  assert.deepStrictEqual(st.linie.map((x) => [x.a, x.b]), [[1, 3], [3, 3]]);
  assert.strictEqual(st.corecte, 1);
  assert.strictEqual(st.intrebari, 1);
  // Kooli pune 1-1 la stânga
  D.muta(st, { t: 'pune', p: '1-1', la: 'st' });
  assert.deepStrictEqual(st.capete, [1, 3]);
  assert.strictEqual(st.intrebari, 1, 'personajele nu sunt întrebate');
  // copilul: 0-1 la stânga, numărat greșit
  D.muta(st, { t: 'pune', p: '0-1', la: 'st', r: 2 });
  assert.deepStrictEqual(st.capete, [0, 3]);
  assert.strictEqual(st.corecte, 1);
  assert.strictEqual(st.intrebari, 2);
  assert.throws(() => D.muta(st, { t: 'pune', p: '9-9', la: 'st' }));
  assert.throws(() => D.muta(st, { t: 'zbor' }));
});

test('câștigul: primul fără piese primește bulinele celorlalți; jocul blocat: cele mai puține buline', () => {
  const st = D.dominoNou(9, { nivel: 'scoala', jucatori: 3 });
  st.maini = [['2-6'], ['1-5', '0-4'], ['3-3', '6-6']];
  st.linie = [{ a: 6, b: 4, i: 1 }];
  st.capete = [6, 4];
  st.rand = 0;
  D.muta(st, { t: 'pune', p: '2-6', la: 'st' });
  assert.ok(st.gata && !st.blocat);
  assert.strictEqual(st.castigator, 0);
  assert.strictEqual(st.puncte, 1 + 5 + 0 + 4 + 3 + 3 + 6 + 6);
  // blocat: nimeni n-are 5, grămada e goală
  const b = D.dominoNou(3, { nivel: 'istet', jucatori: 2 });
  b.maini = [['0-1', '2-2'], ['6-6', '3-4']];
  b.gramada = [];
  b.linie = [{ a: 5, b: 5, i: 0 }];
  b.capete = [5, 5];
  b.rand = 0;
  D.muta(b, D.ai(b));
  assert.strictEqual(b.ultima.t, 'trec');
  D.muta(b, D.ai(b));
  assert.ok(b.gata && b.blocat);
  assert.strictEqual(b.castigator, 0, 'copilul are 5 buline, Kooli 19');
  assert.strictEqual(b.puncte, 19);
  // blocat la egalitate: nimeni nu câștigă
  const e = D.dominoNou(3, { nivel: 'istet', jucatori: 2 });
  e.maini = [['0-4'], ['1-3']];
  e.gramada = [];
  e.linie = [{ a: 6, b: 6, i: 0 }];
  e.capete = [6, 6];
  e.rand = 0;
  D.muta(e, { t: 'trec' });
  D.muta(e, { t: 'trec' });
  assert.ok(e.gata && e.blocat);
  assert.strictEqual(e.castigator, null);
  assert.strictEqual(e.puncte, 0);
});

test('partidele întregi: se termină mereu, rejucarea dă același rezultat, Kooli isteț e mai greu de bătut', () => {
  for (const [nivel, n] of [['gradinita', 2], ['scoala', 2], ['scoala', 4], ['istet', 3]]) {
    for (let seed = 1; seed < 120; seed++) {
      const { st, mutari } = joaca(seed, { nivel, jucatori: n });
      assert.ok(st.gata, `${nivel} ${seed}`);
      const r = D.rejoaca(seed, { nivel, jucatori: n }, mutari);
      assert.strictEqual(r.castigator, st.castigator);
      assert.strictEqual(r.puncte, st.puncte);
      assert.strictEqual(r.corecte, r.intrebari);
      const ramase = st.maini.flat().length + st.gramada.length + st.linie.length;
      assert.strictEqual(ramase, D.set(st.max).length, 'nicio piesă nu se pierde');
    }
  }
  // cu familia: mutările tuturor vin de la oameni
  const { st, mutari } = joaca(77, { nivel: 'scoala', cu: 'familie' });
  assert.strictEqual(D.rejoaca(77, { nivel: 'scoala', cu: 'familie' }, mutari).castigator, st.castigator);
  assert.strictEqual(st.intrebari, 0);
  // un copil care joacă „ușor” câștigă mai rar cu Kooli isteț decât cu Kooli de la școală
  const victorii = (nivel) => {
    let v = 0;
    for (let seed = 1; seed < 400; seed++) {
      const s = D.dominoNou(seed, { nivel, jucatori: 2 });
      while (!s.gata) D.muta(s, s.rand === 0 ? D.ai({ ...s, nivel: 'scoala' }) : D.ai(s));
      if (s.castigator === 0) v++;
    }
    return v;
  };
  assert.ok(victorii('istet') < victorii('scoala'), `${victorii('istet')} / ${victorii('scoala')}`);
});

test('rejucarea respinge trișatul: piese pe care nu le ai, piese care nu se potrivesc, grămada când poți pune', () => {
  const st = D.dominoNou(11, { nivel: 'scoala', jucatori: 2 });
  const strain = D.set(6).find((p) => !st.maini[0].includes(p));
  assert.throws(() => D.rejoaca(11, { nivel: 'scoala', jucatori: 2 }, [{ t: 'pune', p: strain, la: 'dr' }]));
  if (st.rand === 0) {
    assert.throws(() => D.rejoaca(11, { nivel: 'scoala', jucatori: 2 }, [{ t: 'trage' }]));
    const alta = st.maini[0].find((p) => p !== st.prima);
    assert.throws(() => D.rejoaca(11, { nivel: 'scoala', jucatori: 2 }, [{ t: 'pune', p: alta, la: 'dr' }]));
  }
  const { mutari } = joaca(11, { nivel: 'scoala', jucatori: 2 });
  assert.throws(() => D.rejoaca(11, { nivel: 'scoala', jucatori: 2 }, [...mutari, { t: 'trec' }]), /Prea multe|terminat/);
  assert.throws(() => D.rejoaca(11, { nivel: 'scoala', jucatori: 2 }, 'nimic'));
  assert.throws(() => D.rejoaca(11, { nivel: 'scoala', jucatori: 2 }, Array(D.MAX_MUTARI + 1).fill({ t: 'trec' })));
});

test('serverul: lecțiile, partida rejucată, răspunsurile, bănuții cu plafon, insigna, abțibildurile', async () => {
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
    await p('POST', '/inscriere', { email: 'domino@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ana', grade: 1, gender: 'F' })).body.copil;
    const u = `/copii/${c.id}/scoala-jocuri`;
    let st = (await p('GET', u)).body;
    assert.strictEqual(st.nivel, 'scoala');
    const dom = () => st.jocuri.find((j) => j.id === 'domino');
    assert.ok(!dom().reguli && !dom().jucate && dom().insigna === 0);
    const bani0 = st.coins;

    // opțiuni greșite
    assert.strictEqual((await p('POST', `${u}/start`, { joc: 'sah' })).status, 400);
    assert.strictEqual((await p('POST', `${u}/start`, { joc: 'domino', nivel: 'gradinita', jucatori: 4 })).status, 400);
    assert.strictEqual((await p('POST', `${u}/start`, { joc: 'domino', nivel: 'nicio' })).status, 400);
    assert.strictEqual((await p('POST', `${u}/reguli`, { joc: 'poker' })).status, 400);

    // 📜 lecțiile
    st = (await p('POST', `${u}/reguli`, { joc: 'domino' })).body;
    assert.ok(dom().reguli);
    assert.ok(noi.has('domino-reguli'));

    // 🧸 grădiniță: bulinele numărate bine aduc un bănuț, victoria încă unul
    let s = (await p('POST', `${u}/start`, { joc: 'domino', nivel: 'gradinita', jucatori: 2 })).body;
    let j = joaca(s.seed, s.opt);
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari.slice(0, 1) })).status, 400, 'partida neterminată');
    let g = (await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).body;
    assert.strictEqual(g.rezultat.corecte, j.st.intrebari);
    assert.strictEqual(g.rezultat.bani, (j.st.castigator === 0 ? SJ.BANI_VICTORIE.gradinita : 0) + (j.st.intrebari ? SJ.BANI_RASPUNSURI : 0));
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).status, 409, 'o singură dată');
    assert.ok(noi.has('domino-prima'));
    assert.strictEqual(g.jocuri.find((x) => x.id === 'domino').insigna, 1, 'Învățăcel: lecțiile și o partidă');

    // 🎒 școală: punctele adunate bine (sau greșit) la final
    let castigScoala = false;
    for (let k = 0; k < 8 && !castigScoala; k++) {
      s = (await p('POST', `${u}/start`, { joc: 'domino', nivel: 'scoala', jucatori: 2 })).body;
      j = joaca(s.seed, s.opt);
      const bun = k % 2 === 0;
      g = (await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari, puncte: bun ? j.st.puncte : j.st.puncte + 1 })).body;
      assert.strictEqual(g.rezultat.puncte, j.st.puncte);
      assert.strictEqual(g.rezultat.rezultat, j.st.castigator === 0 ? 'castig' : j.st.castigator == null ? 'egal' : 'pierdere');
      const intrebare = j.st.castigator != null ? 1 : 0;
      assert.strictEqual(g.rezultat.intrebari, intrebare);
      assert.strictEqual(g.rezultat.corecte, bun ? intrebare : 0);
      if (g.platite_azi < SJ.PLATITE_PE_ZI || g.rezultat.bani) {
        assert.strictEqual(g.rezultat.bani, (j.st.castigator === 0 ? SJ.BANI_VICTORIE.scoala : 0) + (bun && intrebare ? SJ.BANI_RASPUNSURI : 0));
      }
      castigScoala = j.st.castigator === 0;
      ieri();
    }
    if (castigScoala) {
      assert.ok(g.jocuri.find((x) => x.id === 'domino').insigna >= 2);
      assert.ok(noi.has('domino-castig'));
    }

    // trișatul: o piesă pe care n-o are
    s = (await p('POST', `${u}/start`, { joc: 'domino', nivel: 'istet', jucatori: 3 })).body;
    const st0 = D.dominoNou(s.seed, s.opt);
    const strain = D.set(6).find((x) => !st0.maini[0].includes(x));
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: [{ t: 'pune', p: strain, la: 'dr' }] })).status, 400);
    // ieșirea din partidă: fără bănuți
    g = (await p('POST', `${u}/gata`, { id: s.id, mutari: [], renunt: true })).body;
    assert.strictEqual(g.rezultat.rezultat, 'renunt');
    assert.strictEqual(g.rezultat.bani, 0);

    // 👨‍👩‍👧 cu familia: se rejoacă, dar nu aduce bănuți
    s = (await p('POST', `${u}/start`, { joc: 'domino', nivel: 'scoala', cu: 'familie', jucatori: 4 })).body;
    assert.deepStrictEqual(s.opt, { nivel: 'scoala', jucatori: 2, cu: 'familie' });
    j = joaca(s.seed, s.opt);
    const coins = g.coins;
    g = (await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari, puncte: j.st.puncte })).body;
    assert.strictEqual(g.rezultat.rezultat, 'familie');
    assert.strictEqual(g.rezultat.bani, 0);
    assert.strictEqual(g.coins, coins);
    assert.strictEqual(g.jocuri.find((x) => x.id === 'domino').familie, 1);
    assert.ok(noi.has('domino-familie'));
    assert.ok(g.coins > bani0);

    // plafonul pe zi: după PLATITE_PE_ZI partide plătite, nu mai vin bănuți
    ieri();
    for (let k = 0; k < SJ.PLATITE_PE_ZI + 2; k++) {
      s = (await p('POST', `${u}/start`, { joc: 'domino', nivel: 'gradinita', jucatori: 2 })).body;
      j = joaca(s.seed, s.opt);
      g = (await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).body;
    }
    assert.ok(g.platite_azi <= SJ.PLATITE_PE_ZI);
    if (g.platite_azi === SJ.PLATITE_PE_ZI) {
      s = (await p('POST', `${u}/start`, { joc: 'domino', nivel: 'gradinita', jucatori: 2 })).body;
      j = joaca(s.seed, s.opt);
      g = (await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).body;
      assert.strictEqual(g.rezultat.bani, 0);
    }
  } finally {
    server.close();
  }
});
