'use strict';
// Lumea Cuburilor: 📜 60 de provocări pe 6 insule (regulile verificate pe server, pe insula salvată), ⭐ „Cu mai puține
// cuburi”, 📜 „Planul meu” (doar pentru prietenii aprobați) și 🗝️ comoara zilei.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run, one } = require('../server/db');
const Lu = require('../server/lume');
const P = require('../server/lume-provocari');
const R = require('../public/js/lume-reguli.mjs');

const din = (straturi) => R.dinStraturi(straturi).map(([x, y, z, v]) => [x, y, z, v]);
const ok = (r, c) => R.verificaRegula(r, c).ok;

test('regulile, una câte una: ce trece și ce nu', () => {
  const turn5 = din([['#'], ['#'], ['#'], ['#'], ['#']]);
  // numar (cu filtrul de cub), inaltime, arie, perimetru, dim
  assert.ok(ok({ tip: 'numar', n: 5 }, turn5) && !ok({ tip: 'numar', n: 4 }, turn5));
  assert.ok(ok({ tip: 'numar', min: 4 }, turn5) && !ok({ tip: 'numar', max: 4 }, turn5));
  assert.ok(ok({ tip: 'numar', n: 6, tol: 1 }, turn5), 'toleranța');
  assert.ok(ok({ tip: 'numar', cub: 12, n: 2 }, din([['RR#']])) && !ok({ tip: 'numar', cub: 12, n: 2 }, din([['R##']])));
  assert.ok(ok({ tip: 'inaltime', n: 5 }, turn5) && !ok({ tip: 'inaltime', n: 4 }, turn5));
  const r34 = din([['####', '####', '####']]);
  assert.ok(ok({ tip: 'arie', n: 12 }, r34) && ok({ tip: 'perimetru', n: 14 }, r34));
  assert.ok(ok({ tip: 'perimetru', n: 12 }, din([['#####']])), 'o linie de 5 are perimetrul 12');
  assert.ok(ok({ tip: 'dim', a: 3, b: 4 }, r34) && ok({ tip: 'dim', a: 4, b: 3 }, r34) && !ok({ tip: 'dim', a: 2, b: 6 }, r34));
  // forme
  assert.ok(ok({ tip: 'forma', f: 'dreptunghi' }, r34) && ok({ tip: 'forma', f: 'dreptunghi-lung' }, r34) && !ok({ tip: 'forma', f: 'patrat' }, r34));
  assert.ok(!ok({ tip: 'forma', f: 'dreptunghi' }, din([['##.', '###']])), 'cu un colț lipsă nu e dreptunghi');
  assert.ok(ok({ tip: 'forma', f: 'contur-patrat' }, din([['###', '#.#', '###']])) && !ok({ tip: 'forma', f: 'contur' }, din([['###', '###', '###']])));
  assert.ok(ok({ tip: 'forma', f: 'linie' }, din([['####']])) && !ok({ tip: 'forma', f: 'linie' }, din([['##', ' #']])));
  assert.ok(ok({ tip: 'forma', f: 'perete' }, din([['###'], ['###']])) && !ok({ tip: 'forma', f: 'perete' }, din([['###'], ['## ']])), 'peretele e plin');
  assert.ok(!ok({ tip: 'forma', f: 'perete' }, din([['###']])), 'un singur rând nu e perete');
  assert.ok(ok({ tip: 'forma', f: 'plin' }, din([['##', '##'], ['##', '##']])) && !ok({ tip: 'forma', f: 'plin' }, din([['##', '##'], ['##', '#.']])));
  assert.ok(ok({ tip: 'forma', f: 'contur-patrat', y: 'sus' }, din([['', ' #'], ['###', '#.#', '###']])), 'filtrul de strat: doar stratul de sus');
  // fracții
  const f = din([['RRG#'], ['RRG#']]);
  assert.ok(ok({ tip: 'fractie', cub: 12, a: 1, b: 2 }, f) && ok({ tip: 'fractie', cub: 13, a: 1, b: 4 }, f));
  assert.ok(!ok({ tip: 'fractie', cub: 12, a: 1, b: 3 }, f) && !ok({ tip: 'fractie', cub: 12, a: 1, b: 2 }, []));
  // simetrie: în oglindă, cu tot cu culori; un turn subțire nu e „în oglindă” doar pentru că e subțire
  assert.ok(ok({ tip: 'simetrie' }, din([['RGR']])) && !ok({ tip: 'simetrie' }, din([['RGG']])));
  assert.ok(ok({ tip: 'simetrie' }, din([['R', 'G', 'R']])), 'și pe cealaltă axă');
  assert.ok(!ok({ tip: 'simetrie' }, din([['#'], ['#']])), 'un turn nu e o oglindă');
  // bucăți
  const trei = din([['#.#.#'], ['#.#.#']]);
  assert.ok(ok({ tip: 'bucati', n: 3, fiecare: [{ tip: 'inaltime', n: 2 }] }, trei) && !ok({ tip: 'bucati', n: 3, fiecare: [{ tip: 'inaltime', n: 3 }] }, trei));
  assert.ok(!ok({ tip: 'bucati', n: 3 }, din([['##.#']])));
  assert.ok(ok({ tip: 'bucati', marimi: [1, 1, 3] }, din([['#.#.###']])) && !ok({ tip: 'bucati', marimi: [1, 2, 2] }, din([['#.#.###']])));
  const camere = din([['##.#', '##.#', '...#', '...#']]);
  assert.ok(ok({ tip: 'bucati', n: 2, la_fel: ['arie'], diferit: ['perimetru'] }, camere));
  assert.ok(!ok({ tip: 'bucati', n: 2, la_fel: ['arie'], diferit: ['perimetru'] }, din([['##.##', '##.##']])), 'aceleași perimetre');
  // vârful, camera, loc pe sub, trepte, culori, închis de jur împrejur, copie, doar, straturi, dungi
  assert.ok(ok({ tip: 'varf', cub: 17 }, din([['#'], ['L']])) && !ok({ tip: 'varf', cub: 17 }, din([['L'], ['#']])));
  assert.ok(ok({ tip: 'camera' }, din([['###', '#.#', '#.#'], ['###', '###', '###']])), 'căsuța cu intrare');
  assert.ok(!ok({ tip: 'camera' }, din([['###', '#.#', '###']])), 'fără acoperiș nu e cameră');
  assert.ok(!ok({ tip: 'camera' }, din([['#     #'], ['#######']])), 'podul nu e cameră');
  assert.ok(!ok({ tip: 'camera', inalt: 2 }, din([['###', '#.#', '#.#'], ['###', '###', '###']])), 'pentru cal: camera e prea joasă');
  assert.ok(ok({ tip: 'camera', min: 2 }, din([['####', '#..#', '####'], ['####', '####', '####']])));
  assert.ok(ok({ tip: 'pe_sub', min: 5 }, din([['#     #'], ['#######']])) && !ok({ tip: 'pe_sub', min: 1 }, din([['###']])));
  assert.ok(ok({ tip: 'trepte', pas: 2, n: 3 }, din([['###'], ['###'], [' ##'], [' ##'], ['  #'], ['  #']])));
  assert.ok(ok({ tip: 'trepte', pas: 1, n: 3 }, din([['###'], ['## '], ['#  ']])), 'și în cealaltă parte');
  assert.ok(!ok({ tip: 'trepte', pas: 1, n: 3 }, din([['###'], [' # '], ['  #']])));
  assert.ok(ok({ tip: 'culori', min: 3 }, din([['RGA']])) && !ok({ tip: 'culori', min: 3 }, din([['RRG']])));
  assert.ok(ok({ tip: 'inconjurat', cub: 10 }, din([[' # ', '#W#', ' # ']])) && !ok({ tip: 'inconjurat', cub: 10 }, din([[' # ', '#W ', ' # ']])));
  const h = din([['#.#'], ['###'], ['#.#']]);
  const hRotit = h.map(([x, y, z]) => [z, y, x, 3]);
  assert.ok(ok({ tip: 'copie', orice: true, celule: h }, hRotit), 'rotit și din alt cub');
  assert.ok(!ok({ tip: 'copie', celule: h }, hRotit), 'fără „orice”, contează și cubul');
  assert.ok(!ok({ tip: 'copie', orice: true, celule: h }, din([['###'], ['###'], ['#.#']])));
  assert.ok(ok({ tip: 'doar', cub: [5, 7] }, din([['TST']])) && !ok({ tip: 'doar', cub: [5, 7] }, din([['TSC']])));
  assert.ok(ok({ tip: 'pe_straturi', n: [3, 1] }, din([['###'], [' # ']])) && !ok({ tip: 'pe_straturi', n: [3, 1] }, din([['###'], ['## ']])));
  assert.ok(ok({ tip: 'dungi', culori: [14, 13, 12] }, din([['AAGGRR'], ['AAGGRR']])) && ok({ tip: 'dungi', culori: [14, 13, 12] }, din([['RGA'], ['RGA']])));
  assert.ok(!ok({ tip: 'dungi', culori: [14, 13, 12] }, din([['AGR'], ['AGA']])));
  // fiecare tip de regulă are text și e folosit de cel puțin o provocare
  const folosite = new Set([...P.DEF.values()].flatMap((p) => p.reguli.map((r) => r.tip)));
  for (const t of R.TIPURI) {
    assert.ok(folosite.has(t), `regula ${t} e folosită`);
    const r = [...P.DEF.values()].flatMap((p) => p.reguli).find((x) => x.tip === t);
    assert.ok(R.eticheta(r).length > 3 && R.eticheta(r) !== t, `textul regulii ${t}`);
  }
  // regulile pentru „Planul meu” vin din construcție
  assert.deepEqual(R.reguliPlan('arie', din([['##', '#']])), [{ tip: 'arie', n: 3 }]);
  assert.equal(R.reguliPlan('oglinda', din([['RG']])), null);
  assert.equal(R.reguliPlan('altceva', din([['RG']])), null);
});

test('60 de provocări pe 6 insule: fiecare are exemplul ei, care trece de reguli', () => {
  assert.equal(P.PROVOCARI.length, 60);
  assert.equal(P.INSULE.length, 6);
  assert.equal(new Set(P.PROVOCARI.map((p) => p.id)).size, 60, 'id-uri unice');
  // provocările vechi au rămas (copiii nu-și pierd ce au făcut)
  for (const id of ['turn', 'patrat', 'scara', 'steag', 'casuta', 'far', 'pod', 'fluture', 'tarc', 'iaz', 'gradina']) assert.ok(P.DEF.get(id), id);
  for (const ins of P.INSULE) {
    const ale = P.PROVOCARI.filter((p) => p.insula === ins.id);
    assert.equal(ale.length, 10, ins.id);
    // de la ușor la greu
    const k = ale.map((p) => P.CLASE.indexOf(p.clasa));
    assert.ok(k.every((x) => x >= 0), `${ins.id}: clasa cunoscută`);
    assert.deepEqual(k, [...k].sort((a, b) => a - b), `${ins.id}: dificultatea crește`);
  }
  for (const p of P.DEF.values()) {
    assert.ok(p.titlu && p.text && p.icon && p.reguli.length, p.id);
    assert.ok(p.reguli.every((r) => R.TIPURI.includes(r.tip)), `${p.id}: reguli cunoscute`);
    assert.ok(R.eGata(p.reguli, p.celule.map(([x, y, z, v]) => [x, y, z, v])), `${p.id}: exemplul trece de reguli`);
    // exemplul încape în locul de construit și sub cer
    const m = R.masuri(p.celule);
    assert.ok(m.w <= p.zona.w && m.d <= p.zona.d && p.zona.w <= 7 && p.zona.d <= 7 && p.zona.h <= 10, `${p.id}: locul`);
    assert.ok(p.premiu.bani >= 1 && p.premiu.bani <= 2, `${p.id}: bănuți ca la provocările de până acum`);
    for (const id of Object.keys(p.premiu.cuburi || {})) assert.ok(Lu.BLOCURI[id], `${p.id}: cub ${id}`);
    // ⭐ a doua stea: o soluție cu mai puține cuburi există, iar exemplul de pe plan nu o dă din prima
    if (p.stea) {
      const s = din(p.stea_ex);
      assert.ok(R.eGata(p.reguli, s) && s.length <= p.stea, `${p.id}: soluția cu ⭐`);
      assert.ok(p.celule.length > p.stea, `${p.id}: exemplul nu e deja cu ⭐`);
    } else assert.equal(p.stea_ex, undefined);
    // 🏛️ legătura cu Muzeul meu: exponatul există
    if (p.muzeu) {
      const d = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'muzeu', `${p.muzeu.sala}.json`), 'utf8'));
      assert.ok((d.specii || d.exponate).some((e) => e.id === p.muzeu.exponat), `${p.id}: exponatul ${p.muzeu.exponat}`);
    }
  }
  assert.ok(P.PROVOCARI.filter((p) => p.stea).length >= 10, 'cel puțin 10 provocări cu ⭐');
  assert.ok(P.PROVOCARI.filter((p) => p.insula === 'animale' && p.muzeu).length >= 8, 'casele animalelor duc la Muzeu');
  // soluțiile pentru a doua stea nu pleacă la telefon
  const tel = P.pentruTelefon();
  assert.ok(tel.every((p) => !('stea_ex' in p) && !('ex' in p) && p.celule.length));
  assert.ok(tel.find((p) => p.id === 'iaz').muzeu.nume, 'numele exponatului pleacă la telefon');
});

// 🧱 Premiile ajung (hotărârea lui Flavian, 29.12.2026: „Da, mărim”): un copil nou care face provocările unei insule
// în ordine are, înainte de fiecare provocare, cuburile anume (pe fel) cerute de exemplul ei, fără să meargă la Mină.
// Ce nu se cere de la premii, ci de pe insulă: cuburile naturale (iarbă, pământ, piatră, nisip, apă), pe care copilul
// le sapă de pe insula lui (are zeci și sute din fiecare), și pătrățelele „#” (orice cub) din plan, pe care le umplem
// cu pământ săpat. Cuburile puse rămân în construcție (nu le luăm înapoi).
test('premiile: fiecare insulă, făcută în ordine, se poate construi doar din cuburile de început și din premii', () => {
  const INSULA = new Set([1, 2, 3, 4, 10]);
  const b = Lu.genereaza(7);
  const pe = {};
  for (let i = Lu.X * Lu.Z; i < b.length; i++) if (b[i]) pe[b[i]] = (pe[b[i]] || 0) + 1;
  for (const t of INSULA) assert.ok(pe[t] >= 60, `pe insulă sunt destule cuburi de ${Lu.BLOCURI[t][1]}: ${pe[t]}`);
  const total = (p) => Object.values(p.premiu.cuburi || {}).reduce((a, n) => a + n, 0);
  for (const ins of P.INSULE) {
    const inv = { ...Lu.START };
    const ale = P.PROVOCARI.filter((p) => p.insula === ins.id);
    for (const p of ale) {
      // exemplul, cu „#” din pământ săpat; trebuie să treacă tot de reguli
      const c = R.dinStraturi(p.ex).map(([x, y, z, v, oricare]) => [x, y, z, oricare ? 2 : v]);
      assert.ok(R.eGata(p.reguli, c), `${p.id}: exemplul cu „#” din pământ trece de reguli`);
      const trebuie = {};
      for (const [, , , v] of c) if (!INSULA.has(v)) trebuie[v] = (trebuie[v] || 0) + 1;
      for (const [t, n] of Object.entries(trebuie)) {
        assert.ok((inv[t] || 0) >= n, `${ins.id} → ${p.id}: are ${inv[t] || 0} × ${Lu.BLOCURI[t][1]}, îi trebuie ${n}`);
        inv[t] -= n;
      }
      for (const [t, n] of Object.entries(p.premiu.cuburi || {})) inv[t] = (inv[t] || 0) + n;
    }
    // provocările de la urmă (mai grele) dau mai multe cuburi decât primele
    const sum = (l) => l.reduce((a, p) => a + total(p), 0);
    assert.ok(sum(ale.slice(5)) > sum(ale.slice(0, 5)), `${ins.id}: premiile cresc spre final`);
    assert.ok(ale.slice(-3).every((p) => total(p) >= 10), `${ins.id}: ultimele 3 dau cel puțin 10 cuburi`);
  }
  // insulele grele (III–IV) dau mai mult decât cea de început
  const pe1 = (id) => P.PROVOCARI.filter((p) => p.insula === id).reduce((a, p) => a + total(p), 0);
  for (const id of ['arii', 'fractii', 'romania', 'animale']) assert.ok(pe1(id) > pe1('numaram'), id);
});

test('fără sedile (ş, ţ) în textele noi', () => {
  const fis = ['server/lume-provocari.js', 'server/lume.js', 'public/js/lume-provocari.js', 'public/js/lume-reguli.mjs', 'public/js/manual/art-familie.js'];
  for (const f of fis) assert.doesNotMatch(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), /[şţŞŢ]/, f);
});

test('comoara zilei: pe un cub natural de la suprafață', () => {
  const b = Lu.genereaza(7);
  const m = { X: Lu.X, Y: Lu.Y, Z: Lu.Z };
  const a1 = P.locComoara(b, m, 7, '2027-02-10');
  assert.deepEqual(a1, P.locComoara(b, m, 7, '2027-02-10'));
  const i = (x, y, z) => x + z * Lu.X + y * Lu.X * Lu.Z;
  assert.ok([1, 2, 4].includes(b[i(a1.x, a1.y, a1.z)]));
  assert.equal(b[i(a1.x, a1.y + 1, a1.z)], 0, 'deasupra comorii e cer liber');
  assert.deepEqual(Lu.BLOCURI.slice(18).map((x) => x[0]), ['trambulina', 'usa', 'flori']);
});

test('prin API: locul de construit, verificarea, ⭐, planurile prietenilor și comoara', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json() };
    };
  };
  const p = sesiune();
  const alt = sesiune();
  process.env.ZI_AZI = '2027-02-10';
  try {
    await p('POST', '/inscriere', { email: 'lp@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 1, gender: 'F' })).body.copil;
    const dan = (await p('POST', '/copii', { first_name: 'Dan', grade: 3, gender: 'M' })).body.copil;
    await alt('POST', '/inscriere', { email: 'alt@ex.ro', password: 'parola123', acord: true });
    const ion = (await alt('POST', '/copii', { first_name: 'Ion', grade: 2, gender: 'M' })).body.copil;
    const toate = Object.fromEntries(Lu.BLOCURI.map((_, k) => [k, 300]).slice(1));
    for (const c of [ana, dan, ion]) {
      await (c === ion ? alt : p)('GET', `/copii/${c.id}/lume`);
      run('UPDATE lumi SET inventar = ? WHERE student_id = ?', JSON.stringify(toate), c.id);
    }
    let d = (await p('GET', `/copii/${ana.id}/lume`)).body;
    assert.equal(d.provocari.lista.length, 60);
    assert.equal(d.provocari.insule.length, 6);
    assert.deepEqual(d.provocari.facute, {});
    assert.equal(d.provocari.zona, null);
    assert.ok(d.comoara && !d.comoara.gasita && d.comoara.cufar.n > 0);
    const i = (x, y, z) => x + z * 24 + y * 24 * 24;
    // construiește cuburile c (relativ la colțul locului, y de la pământ) și salvează insula
    const construieste = async (cer, copil, zona, c, { ox = 1, oz = 1 } = {}) => {
      const lume = (await cer('GET', `/copii/${copil.id}/lume`)).body;
      const b = Buffer.from(lume.blocuri, 'base64');
      // întâi sapă tot ce era construit în loc
      for (let dz = 0; dz < zona.d; dz++) for (let dx = 0; dx < zona.w; dx++) for (let y = zona.baza[dx + dz * zona.w]; y < 16; y++) b[i(zona.x + dx, y, zona.z + dz)] = 0;
      for (const [x, y, z, v] of c) b[i(zona.x + ox + x, zona.baza[ox + x + (oz + z) * zona.w] + y, zona.z + oz + z)] = v;
      const r = await cer('PUT', `/copii/${copil.id}/lume`, { blocuri: b.toString('base64') });
      assert.equal(r.status, 200, JSON.stringify(r.body));
    };
    // fără loc ales: 409
    assert.equal((await p('POST', `/copii/${ana.id}/lume/provocare`, { id: 'turn' })).status, 409);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/zona`, { id: 'nu-exista', x: 8, z: 8 })).status, 400);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/zona`, { id: 'turn', x: 22, z: 8 })).status, 400, 'locul iese din insulă');
    let r = await p('POST', `/copii/${ana.id}/lume/zona`, { id: 'tarc12', x: 8, z: 8 });
    assert.equal(r.status, 200);
    let z = r.body.zona;
    assert.deepEqual([z.tinta, z.w, z.d, z.baza.length], ['p:tarc12', 5, 5, 25]);
    assert.equal((await p('GET', `/copii/${ana.id}/lume`)).body.provocari.zona.tinta, 'p:tarc12', 'locul se ține minte');
    // locul gol: 409; o formă greșită: 409, cu ce lipsește
    r = await p('POST', `/copii/${ana.id}/lume/provocare`, { id: 'tarc12' });
    assert.equal(r.status, 409);
    await construieste(p, ana, z, din([['####']]));
    r = await p('POST', `/copii/${ana.id}/lume/provocare`, { id: 'tarc12' });
    assert.equal(r.status, 409);
    assert.match(r.body.error, /perimetrul 12 \(acum: 10\)/);
    // perimetrul 12 cu 9 cuburi: o stea, premiul o singură dată
    await construieste(p, ana, z, din([['###', '###', '###']]));
    const bani0 = one('SELECT coins FROM students WHERE id = ?', ana.id).coins;
    r = await p('POST', `/copii/${ana.id}/lume/provocare`, { id: 'tarc12' });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.deja, false);
    assert.equal(r.body.n, 9);
    assert.equal(r.body.premiu.bani, 2);
    assert.deepEqual(r.body.stea, { max: 5, acum: false, noua: false, are: false });
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, bani0 + 2);
    assert.equal(r.body.facute.tarc12.zi, '2027-02-10');
    assert.ok((r.body.abtibilduri_noi || []).some((x) => x.cheie === 'lume-provocare'), 'abțibildul „Primul plan”');
    assert.equal((await p('GET', `/copii/${ana.id}/lume`)).body.provocari.zona, null, 'locul se eliberează');
    // ⭐ din nou, cu 5 cuburi pe un rând (perimetrul tot 12): a doua stea, +1 bănuț, fără premiul încă o dată
    r = await p('POST', `/copii/${ana.id}/lume/zona`, { id: 'tarc12', x: 6, z: 14 });
    z = r.body.zona;
    await construieste(p, ana, z, din([['#####']]), { ox: 0 });
    r = await p('POST', `/copii/${ana.id}/lume/provocare`, { id: 'tarc12' });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.deja, true);
    assert.deepEqual(r.body.stea, { max: 5, acum: true, noua: true, are: true });
    assert.equal(r.body.premiu.bani, 1);
    assert.deepEqual(r.body.premiu.cuburi, []);
    assert.equal(r.body.facute.tarc12.stea, 1);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, bani0 + 3);
    // a treia oară: nimic în plus
    r = await p('POST', `/copii/${ana.id}/lume/zona`, { id: 'tarc12', x: 14, z: 6 });
    await construieste(p, ana, r.body.zona, din([['#####']]), { ox: 0 });
    r = await p('POST', `/copii/${ana.id}/lume/provocare`, { id: 'tarc12' });
    assert.equal(r.body.premiu, null);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, bani0 + 3);
    // locul de construit se poate roti; altă provocare, alt loc
    r = await p('POST', `/copii/${ana.id}/lume/zona`, { id: 'gradina', x: 9, z: 9, w: 4, d: 6 });
    assert.deepEqual([r.body.zona.w, r.body.zona.d], [4, 6]);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/provocare`, { id: 'turn' })).status, 409, 'locul e pentru altă provocare');
    assert.equal((await p('POST', `/copii/${ana.id}/lume/zona/renunt`, {})).status, 200);

    // ---------- 📜 Planul meu: doar pentru prieteni ----------
    assert.equal((await p('POST', `/copii/${ana.id}/lume/planuri`, { regula: 'numar', pentru: [dan.id] })).status, 409, 'întâi construiești planul');
    r = await p('POST', `/copii/${ana.id}/lume/zona`, { nou: true, x: 9, z: 3 });
    z = r.body.zona;
    assert.deepEqual([z.tinta, z.w, z.d], ['nou', 6, 6]);
    const planul = din([['RG#'], ['R  ']]);
    await construieste(p, ana, z, planul);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/planuri`, { regula: 'numar', pentru: [dan.id] })).status, 404, 'Dan încă nu e prieten');
    run("INSERT INTO prietenii (din, spre, stare) VALUES (?, ?, 'prieteni')", ana.id, dan.id);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/planuri`, { regula: 'numar', pentru: [ion.id] })).status, 404, 'Ion nu e prieten');
    assert.equal((await p('POST', `/copii/${ana.id}/lume/planuri`, { regula: 'oglinda', pentru: [dan.id] })).status, 400, 'planul nu e în oglindă');
    assert.equal((await p('POST', `/copii/${ana.id}/lume/planuri`, { regula: 'text liber', pentru: [dan.id] })).status, 400, 'doar regulile din listă');
    r = await p('POST', `/copii/${ana.id}/lume/planuri`, { regula: 'copie', icon: '🏰', pentru: [dan.id] });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    assert.equal(r.body.trimise, 1);
    const trimis = r.body.planuri.trimise[0];
    assert.deepEqual([trimis.icon, trimis.pentru.first_name, trimis.construit], ['🏰', 'Dan', false]);
    assert.ok(!('zi' in trimis) && !('rasplata_zi' in trimis), 'fără timpi');
    const pid = trimis.id;
    // Dan îl vede la „De la prieteni”; Ion (și oricine altcineva): 404
    d = (await p('GET', `/copii/${dan.id}/lume`)).body;
    assert.equal(d.provocari.planuri.primite.length, 1);
    assert.equal(d.provocari.planuri.primite[0].de_la.first_name, 'Ana');
    assert.equal((await p('GET', `/copii/${dan.id}/lume/planuri/${pid}`)).status, 200);
    assert.equal((await p('GET', `/copii/${ana.id}/lume/planuri/${pid}`)).status, 200, 'autorul își vede planul');
    assert.equal((await alt('GET', `/copii/${ion.id}/lume/planuri/${pid}`)).status, 404);
    assert.equal((await alt('POST', `/copii/${ion.id}/lume/zona`, { plan: pid, x: 8, z: 8 })).status, 404);
    assert.equal((await alt('POST', `/copii/${ion.id}/lume/provocare`, { plan: pid })).status, 404);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/zona`, { plan: pid, x: 8, z: 8 })).status, 404, 'autorul nu-și construiește singur planul');
    assert.equal((await alt('GET', `/copii/${ana.id}/lume/planuri/${pid}`)).status, 404, 'nici părintele altui copil');
    // Dan îl construiește (rotit): serverul verifică, Dan primește un bănuț, Ana vede „a construit planul tău ✓”
    r = await p('POST', `/copii/${dan.id}/lume/zona`, { plan: pid, x: 8, z: 8 });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    z = r.body.zona;
    await construieste(p, dan, z, din([['G#'], ['#']]));
    assert.equal((await p('POST', `/copii/${dan.id}/lume/provocare`, { plan: pid })).status, 409, 'altă formă');
    r = await p('POST', `/copii/${dan.id}/lume/zona`, { plan: pid, x: 4, z: 14 });
    z = r.body.zona;
    await construieste(p, dan, z, planul.map(([x, y, q, v]) => [q, y, 2 - x, v]));
    const baniDan = one('SELECT coins FROM students WHERE id = ?', dan.id).coins;
    r = await p('POST', `/copii/${dan.id}/lume/provocare`, { plan: pid });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.premiu.bani, 1);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', dan.id).coins, baniDan + 1);
    d = (await p('GET', `/copii/${ana.id}/lume`)).body;
    assert.equal(d.provocari.planuri.trimise[0].construit, true, 'Ana vede ✓');
    // bănuții de la planurile prietenilor: cel mult 2 pe zi
    for (let k = 0; k < 3; k++) {
      r = await p('POST', `/copii/${ana.id}/lume/zona`, { nou: true, x: 9, z: 3 + k });
      await construieste(p, ana, r.body.zona, din([['#'.repeat(k + 2)]]), { ox: 0, oz: 0 });
      r = await p('POST', `/copii/${ana.id}/lume/planuri`, { regula: 'numar', pentru: [dan.id] });
      assert.equal(r.status, 201, JSON.stringify(r.body));
      const id = r.body.planuri.trimise[0].id;
      r = await p('POST', `/copii/${dan.id}/lume/zona`, { plan: id, x: 3 + k * 5, z: 3 });
      await construieste(p, dan, r.body.zona, din([['#'.repeat(k + 2)]]), { ox: 0, oz: 0 });
      r = await p('POST', `/copii/${dan.id}/lume/provocare`, { plan: id });
      assert.equal(r.status, 200, JSON.stringify(r.body));
      assert.equal(r.body.premiu.bani, k === 0 ? 1 : 0, `planul ${k + 2}`);
    }
    // dacă nu mai sunt prieteni, planurile nu se mai văd
    run('DELETE FROM prietenii WHERE din = ? AND spre = ?', ana.id, dan.id);
    assert.equal((await p('GET', `/copii/${dan.id}/lume/planuri/${pid}`)).status, 404);
    assert.equal((await p('GET', `/copii/${dan.id}/lume`)).body.provocari.planuri.primite.length, 0);

    // ---------- 🗝️ comoara zilei: doar la locul ei, o dată pe zi ----------
    d = (await p('GET', `/copii/${ana.id}/lume`)).body;
    const c = d.comoara;
    assert.equal((await p('POST', `/copii/${ana.id}/lume/comoara`, { x: c.x + 1, y: c.y, z: c.z })).status, 400);
    r = await p('POST', `/copii/${ana.id}/lume/comoara`, { x: c.x, y: c.y, z: c.z });
    assert.equal(r.status, 200);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/comoara`, { x: c.x, y: c.y, z: c.z })).status, 409, 'o comoară pe zi');
    process.env.ZI_AZI = '2027-02-11';
    assert.equal((await p('GET', `/copii/${ana.id}/lume`)).body.comoara.gasita, false);
    // insulele vechi (provocările vechi, cu x, y, z) se încarcă la fel
    run('UPDATE lumi SET provocari = ?, comoara = NULL WHERE student_id = ?', JSON.stringify({ turn: { zi: '2026-01-01', x: 1, y: 2, z: 3 } }), ana.id);
    d = (await p('GET', `/copii/${ana.id}/lume`)).body;
    assert.ok(d.provocari.facute.turn);
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});
