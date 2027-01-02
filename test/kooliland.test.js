'use strict';
// 🏝️ Kooliland (Școala jocurilor acasă + pagina clasei la tablă): regulile, fiecare tablă livrată (zone dintr-o bucată,
// o singură soluție, rezolvabilă cu judecată, greutatea), ajutorul lui Kooli (doar pași adevărați), rejucarea pe server,
// bănuții cu plafon acasă, nimic plătit la școală, nivelurile până la clasa copilului, fără 🤖 și fără vocea dispozitivului.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const K = require('../public/js/kooliland/reguli.mjs');

const PUB = path.join(__dirname, '..', 'public');
const DATE = (nivel) => JSON.parse(fs.readFileSync(path.join(PUB, 'js', 'kooliland', 'date', `${nivel}.json`), 'utf8'));
const tableDe = (nivel, g) => DATE(nivel).table.filter((t) => t.g === g);
/** Mutările care rezolvă tabla: Kooli în fiecare loc din soluție (și, dacă `greseli`, întâi un Kooli care încalcă o regulă, scos apoi). */
function rezolva(t, { greseli = 0 } = {}) {
  const T = K.pregateste(t);
  const m = [];
  if (greseli) {
    const a = T.solutie[0];
    const b = T.g.vecini[a][0]; // lângă primul Kooli: încalcă regula „nu se ating”
    m.push({ i: a, v: 2 }, { i: b, v: 2 }, { i: b, v: 0 });
  }
  for (const i of T.solutie) if (!m.some((x) => x.i === i && x.v === 2)) m.push({ i, v: 2 });
  return m;
}

test('regulile: rândul, coloana, zona, „nu se ating”; zonele dintr-o bucată', () => {
  const T = K.pregateste({ z: '0000102310231023', s: '1302' });
  assert.deepStrictEqual(T.solutie, [1, 7, 8, 14]);
  assert.ok(K.zoneBune(T));
  assert.ok(K.solutieBuna(T, T.solutie));
  assert.strictEqual(K.numaraSolutii(T), 1);
  const cel = new Array(16).fill(0);
  cel[1] = 2;
  cel[2] = 2; // același rând și aceeași zonă
  let inc = K.incalcari(T, cel);
  assert.deepStrictEqual(inc.motive.map((m) => m.tip).sort(), ['rand', 'zona']);
  assert.deepStrictEqual(inc.celule.sort(), [1, 2]);
  cel[2] = 0;
  cel[6] = 2; // pe colț cu 1
  assert.deepStrictEqual(K.incalcari(T, cel).motive.map((m) => m.tip), ['atinge']);
  cel[6] = 0;
  cel[13] = 2; // aceeași coloană (și aceeași zonă)
  assert.deepStrictEqual(K.incalcari(T, cel).motive.map((m) => m.tip), ['coloana', 'zona']);
  cel[13] = 0;
  cel[7] = 2;
  assert.strictEqual(K.incalcari(T, cel).motive.length, 0, 'doi Kooli departe, în zone diferite');
  assert.deepStrictEqual(K.incalcariPentru(T, cel, 3).map((m) => m.tip).sort(), ['coloana', 'rand', 'zona'], 'lângă 7 (aceeași coloană), pe rândul și în zona lui 1');
  assert.deepStrictEqual(K.incalcariPentru(T, cel, 12).map((m) => m.tip), [], 'departe de toți');
  // zone proaste: o zonă în două bucăți, o zonă lipsă
  assert.ok(!K.zoneBune(K.pregateste({ z: '0100101110231023' })));
  assert.ok(!K.zoneBune(K.pregateste({ z: '0000000000000122' })), 'o zonă lipsă');
  assert.throws(() => K.pregateste({ z: '0123' }));
  // căsuțele blocate de un Kooli: rândul, coloana, zona și cele 8 din jur
  const b = K.blocheaza(T, Object.assign(new Array(16).fill(0), { 7: 2 }));
  for (const j of [4, 5, 6, 3, 11, 15, 2, 10]) assert.strictEqual(b[j], 1, `căsuța ${j}`);
  assert.strictEqual(b[8], 0);
});

test('nivelurile: potrivite clasei, copilul vede insula lui și pe cele de dinainte, cu etichetele', () => {
  assert.strictEqual(K.nivelPentru(0), 'k4');
  assert.strictEqual(K.nivelPentru(1), 'k5');
  assert.strictEqual(K.nivelPentru(4), 'k8');
  assert.strictEqual(K.nivelPentru(2, { nivel: 'gradinita' }), 'k4');
  assert.deepStrictEqual(K.niveluriCopil(0), ['k4']);
  assert.deepStrictEqual(K.niveluriCopil(3), ['k4', 'k5', 'k6', 'k7']);
  assert.deepStrictEqual(K.niveluriCopil(4), K.ORDINE);
  assert.strictEqual(K.eticheta('k7', 'k7'), '⭐ clasa ta');
  assert.strictEqual(K.eticheta('k5', 'k7'), 'mai ușor');
  assert.strictEqual(K.eticheta('k6', 'k6', 'clasa voastră'), '⭐ clasa voastră');
  assert.deepStrictEqual(K.NIVELURI.k8.n, 8);
  assert.throws(() => K.optiuni({ nivel: 'k9' }));
  assert.deepStrictEqual(K.optiuni({ nivel: 'k6', greutate: 'greu', cu: 'familie' }), { nivel: 'k6', greutate: 'greu', cu: 'kooli' });
  assert.deepStrictEqual(K.optiuni({ nivel: 'k6', greutate: 'imposibil' }).greutate, 'usor');
});

test('fiecare tablă livrată: zone bune, o singură soluție, se rezolvă cu judecată, greutatea potrivită; cel puțin 50 pe mărime', () => {
  const vazute = new Set();
  for (const nivel of K.ORDINE) {
    const d = DATE(nivel);
    assert.strictEqual(d.n, K.NIVELURI[nivel].n);
    assert.ok(d.table.length >= 50, `${nivel}: ${d.table.length} table`);
    for (const g of K.ORDINE_GREUTATI) assert.ok(d.table.filter((t) => t.g === g).length >= 15, `${nivel} ${g}`);
    for (const t of d.table) {
      const T = K.pregateste(t);
      const id = `${nivel} ${t.z}`;
      assert.strictEqual(T.n, d.n, id);
      assert.ok(K.zoneBune(T), `${id}: zonele`);
      assert.ok(K.solutieBuna(T, T.solutie), `${id}: soluția respectă regulile`);
      assert.strictEqual(K.numaraSolutii(T, 2), 1, `${id}: o singură soluție`);
      const r = K.rezolvaLogic(T);
      assert.ok(r.rezolvat, `${id}: se rezolvă fără ghicit`);
      assert.deepStrictEqual(r.kooli.sort((a, b) => a - b), T.solutie.slice().sort((a, b) => a - b), id);
      assert.strictEqual(K.greutateTabla(T), t.g, `${id}: greutatea`);
      assert.ok(!vazute.has(t.z), `${id}: tabla se repetă`);
      vazute.add(t.z);
    }
  }
});

test('ajutorul lui Kooli: fiecare pas e adevărat (Kooli doar în soluție, ✕ doar în afara ei) și duce la rezolvare; greșelile întâi', async () => {
  const X = await import('../public/js/kooliland/texte.mjs');
  for (const nivel of K.ORDINE) {
    for (const g of K.ORDINE_GREUTATI) {
      for (const t of tableDe(nivel, g).slice(0, 6)) {
        const T = K.pregateste(t);
        const sol = new Set(T.solutie);
        const cel = new Array(T.n * T.n).fill(0);
        let pasi = 0;
        for (;;) {
          const p = K.ajutor(T, cel);
          if (p.tip === 'gata') break;
          assert.ok(['pune', 'exclude'].includes(p.tip), `${nivel} ${g}: ${p.tip}`);
          assert.ok(p.celule.length > 0);
          assert.notStrictEqual(p.tehnica, 'arata', 'pasul vine din judecată');
          if (p.tip === 'pune') for (const i of p.celule) assert.ok(sol.has(i), 'Kooli doar în soluție');
          if (p.tip === 'exclude') for (const i of p.celule) assert.ok(!sol.has(i), '✕ doar unde nu stă Kooli');
          const e = X.explica(p, { blocate: 1 });
          assert.ok(e.bula.length > 10 && e.vorbit.length > 10, 'Kooli explică de ce');
          assert.doesNotMatch(e.bula, /undefined|NaN/);
          for (const i of p.celule) cel[i] = p.tip === 'pune' ? 2 : 1;
          assert.ok(++pasi < 200);
        }
        assert.ok(T.solutie.every((i) => cel[i] === 2));
      }
    }
  }
  // greșelile: un Kooli care încalcă o regulă, un Kooli pus unde nu e locul lui, un ✕ peste locul lui Kooli
  const T = K.pregateste(tableDe('k6', 'normal')[0]);
  const cel = new Array(36).fill(0);
  const a = T.solutie[2];
  cel[a] = 2;
  cel[T.g.vecini[a][0]] = 2;
  assert.strictEqual(K.ajutor(T, cel).tip, 'incalca');
  cel.fill(0);
  const strain = cel.findIndex((_, i) => !T.solutie.includes(i));
  cel[strain] = 2;
  assert.deepStrictEqual(K.ajutor(T, cel), { tip: 'gresit', celule: [strain] });
  cel.fill(0);
  cel[T.solutie[3]] = 1;
  assert.deepStrictEqual(K.ajutor(T, cel), { tip: 'xGresit', celule: [T.solutie[3]] });
  // exemplul cerut: „Zona galbenă are loc doar pe rândul 2, deci pe rândul 2…”
  const e = X.explica({ tip: 'exclude', tehnica: 'zonaPeRand', unitati: [{ fel: 'zona', k: 0 }, { fel: 'rand', k: 1 }], celule: [3] });
  assert.strictEqual(e.bula, 'Zona galbenă are loc doar pe rândul 2, deci pe rândul 2 nu mai poate sta altcineva în afara zonei galbene. Pune ✕ pe căsuțele arătate.');
});

test('lecțiile și vorbele: sarcinile au un singur răspuns bun, Kooli spune doar propoziții fixe; fără 🤖, fără vocea dispozitivului', async () => {
  const X = await import('../public/js/kooliland/texte.mjs');
  const T = K.pregateste(X.LECTIE_TABLA);
  assert.ok(K.zoneBune(T));
  assert.strictEqual(K.numaraSolutii(T), 1);
  assert.ok(K.rezolvaLogic(T).rezolvat);
  for (const p of X.LECTII) {
    assert.ok(p.t && p.t.length < 240);
    if (!p.tabla) continue;
    assert.strictEqual(p.tabla.z, X.LECTIE_TABLA.z, 'aceeași insulă în toate lecțiile');
    assert.strictEqual(p.tabla.cel.length, 16);
    const s = p.sarcina;
    if (s?.tip === 'atinge') {
      // locul bun e în soluție și e singurul liber din unitatea luminată
      assert.ok(T.solutie.includes(s.bun));
      const u = p.tabla.lum[0];
      const cel = (u.fel === 'rand' ? T.g.linii[u.k] : u.fel === 'coloana' ? T.g.coloane[u.k] : T.zone[u.k]);
      assert.deepStrictEqual(cel.filter((i) => p.tabla.cel[i] === '.'), [s.bun]);
    }
    if (s?.tip === 'jur') assert.strictEqual(p.tabla.cel[s.kooli], 'k');
  }
  const fixe = X.texteDeInregistrat();
  assert.ok(fixe.length > 30);
  for (const t of fixe) assert.doesNotMatch(t, /\$\{|undefined|🤖/);
  // ce se aude la ajutor e mereu o propoziție fixă
  for (const teh of ['ultimul', 'zonaPeRand', 'randInZona', 'arBloca', 'zonePeRanduri', 'randuriInZone']) {
    for (const u of [[{ fel: 'zona', k: 1 }, { fel: 'rand', k: 2 }], [{ fel: 'rand', k: 0 }, { fel: 'zona', k: 3 }], [{ fel: 'zona', k: 1 }, { fel: 'zona', k: 2 }, { fel: 'coloana', k: 0 }, { fel: 'coloana', k: 4 }]]) {
      const e = X.explica({ tip: 'exclude', tehnica: teh, unitati: u, celule: [1, 2] }, { blocate: 0 });
      assert.ok(fixe.includes(e.vorbit), `${teh}: „${e.vorbit}” nu e o propoziție fixă`);
    }
  }
  for (const tip of ['rand', 'coloana', 'zona', 'atinge']) assert.ok(fixe.includes(X.motivIncalcare({ tip }).vorbit));
  // 8 zone, fiecare cu culoarea și modelul ei (ca să se deosebească și fără culori)
  assert.strictEqual(new Set(X.ZONE.map((z) => z.model)).size, 8);
  const css = fs.readFileSync(path.join(PUB, 'css', 'kooliland.css'), 'utf8');
  for (let k = 0; k < 8; k++) {
    assert.match(css, new RegExp(`\\.kl-z${k} \\{`));
    assert.match(css, new RegExp(`html\\.contrast-mare \\.kl-z${k} \\{`));
  }
  for (const f of ['reguli.mjs', 'texte.mjs', 'tabla.mjs', 'lectii.mjs', 'acasa.mjs', 'clasa.mjs']) {
    const src = fs.readFileSync(path.join(PUB, 'js', 'kooliland', f), 'utf8');
    assert.doesNotMatch(src, /speechSynthesis|SpeechSynthesisUtterance|🤖/, f);
  }
  // numele și desenele nu vin din alt joc: fără pisici, fără pești, fără „vieți”
  const tot = ['reguli.mjs', 'texte.mjs', 'acasa.mjs', 'clasa.mjs'].map((f) => fs.readFileSync(path.join(PUB, 'js', 'kooliland', f), 'utf8')).join('\n');
  assert.doesNotMatch(tot, /pisic|🐱|🐟|meow|vieți rămase/i);
});

test('rejucarea: acceptă rezolvarea, numără Kooli puși împotriva regulilor, respinge mutările ciudate', () => {
  for (const nivel of K.ORDINE) {
    const t = tableDe(nivel, 'normal')[3];
    const op = { nivel, greutate: 'normal' };
    const r = K.rejoaca(t, op, rezolva(t));
    assert.ok(r.gata, nivel);
    assert.strictEqual(r.castigator, 0);
    assert.strictEqual(r.intrebari, K.NIVELURI[nivel].n);
    assert.strictEqual(r.corecte, r.intrebari);
    const r2 = K.rejoaca(t, op, rezolva(t, { greseli: 1 }));
    assert.ok(r2.gata);
    assert.strictEqual(r2.intrebari - r2.corecte, 1, 'un Kooli care atingea alt Kooli');
    // ✕ și golit nu schimbă nimic; nerezolvat: nu e gata
    assert.ok(!K.rejoaca(t, op, rezolva(t).slice(0, -1)).gata);
  }
  const t = tableDe('k5', 'usor')[0];
  const op = { nivel: 'k5', greutate: 'usor' };
  assert.throws(() => K.rejoaca(t, op, [{ i: 25, v: 2 }]));
  assert.throws(() => K.rejoaca(t, op, [{ i: 0, v: 3 }]));
  assert.throws(() => K.rejoaca(t, op, [{ i: 1.5, v: 1 }]));
  assert.throws(() => K.rejoaca(t, op, 'nimic'));
  assert.throws(() => K.rejoaca(t, op, [null]));
  assert.throws(() => K.rejoaca(t, op, [...rezolva(t), { i: 0, v: 1 }]), /rezolvată/);
  assert.throws(() => K.rejoaca(t, { nivel: 'k6', greutate: 'usor' }, rezolva(t)), /insula/);
  assert.throws(() => K.rejoaca(t, op, Array(K.MAX_MUTARI + 1).fill({ i: 0, v: 1 })));
  // toată tabla plină de Kooli nu e o rezolvare
  assert.ok(!K.rejoaca(t, op, Array.from({ length: 25 }, (_, i) => ({ i, v: 2 }))).gata);
});

test('serverul: lecțiile, tabla aleasă de server, rezolvarea verificată, bănuții cu plafon, insulele până la clasa copilului, insigna, abțibildurile', async () => {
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
  const tablaDin = (s) => tableDe(s.opt.nivel, s.opt.greutate)[s.seed];
  try {
    await p('POST', '/inscriere', { email: 'kooliland@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const u = `/copii/${c.id}/scoala-jocuri`;
    let st = (await p('GET', u)).body;
    const kl = () => st.jocuri.find((j) => j.id === 'kooliland');
    assert.ok(kl() && !kl().reguli && kl().insigna === 0);
    assert.strictEqual(st.niveluri.kooliland, 'k6');
    assert.deepStrictEqual(kl().deschise, ['k4', 'k5', 'k6'], 'insula clasei a II-a și cele de dinainte');
    const bani0 = st.coins;

    assert.strictEqual((await p('POST', `${u}/start`, { joc: 'kooliland', nivel: 'k12' })).status, 400);
    assert.strictEqual((await p('POST', `${u}/start`, { joc: 'kooliland', nivel: 'k7', greutate: 'usor' })).status, 403, 'insula clasei a III-a nu e încă deschisă');
    st = (await p('POST', `${u}/reguli`, { joc: 'kooliland' })).body;
    assert.ok(kl().reguli);
    assert.ok(noi.has('kooliland-reguli'));

    // 4 × 4 ușor, fără reguli încălcate: bănuții mărimii + unul pentru „fără greșeli”
    let s = (await p('POST', `${u}/start`, { joc: 'kooliland', nivel: 'k4', greutate: 'usor' })).body;
    assert.deepStrictEqual(s.opt, { nivel: 'k4', greutate: 'usor', cu: 'kooli' });
    assert.ok(Number.isInteger(s.seed) && tablaDin(s), 'serverul alege o tablă care există');
    let m = rezolva(tablaDin(s));
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: m.slice(0, 2) })).status, 400, 'nerezolvat');
    let g = (await p('POST', `${u}/gata`, { id: s.id, mutari: m })).body;
    assert.strictEqual(g.rezultat.rezultat, 'castig');
    assert.strictEqual(g.rezultat.bani, K.BANI_NIVEL.k4 + SJ.BANI_RASPUNSURI);
    assert.strictEqual(g.coins, bani0 + K.BANI_NIVEL.k4 + SJ.BANI_RASPUNSURI);
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: m })).status, 409, 'o singură dată');
    st = g;
    assert.strictEqual(kl().insigna, 1, 'Învățăcel: lecțiile și o insulă');
    assert.deepStrictEqual(kl().rezolvate, [{ nivel: 'k4', greutate: 'usor', tabla: s.seed }]);
    assert.ok(noi.has('kooliland-k4'));
    // data viitoare, serverul alege altă tablă (una nerezolvată)
    const urm = (await p('POST', `${u}/start`, { joc: 'kooliland', nivel: 'k4', greutate: 'usor' })).body;
    assert.notStrictEqual(urm.seed, s.seed);
    assert.strictEqual((await p('POST', `${u}/gata`, { id: urm.id, mutari: rezolva(tablaDin(urm)) })).body.rezultat.rezultat, 'castig');

    // 6 × 6 greu, cu un Kooli pus lângă altul (scos apoi): bănuții mărimii + 1 la greu, fără cel pentru „fără greșeli”
    s = (await p('POST', `${u}/start`, { joc: 'kooliland', nivel: 'k6', greutate: 'greu' })).body;
    g = (await p('POST', `${u}/gata`, { id: s.id, mutari: rezolva(tablaDin(s), { greseli: 1 }) })).body;
    assert.strictEqual(g.rezultat.bani, K.BANI_NIVEL.k6 + 1);
    assert.strictEqual(g.rezultat.intrebari - g.rezultat.corecte, 1);
    assert.ok(noi.has('kooliland-k6') && noi.has('kooliland-greu'));

    // trișatul: „rezolvarea” altei table, mutări care nu există
    s = (await p('POST', `${u}/start`, { joc: 'kooliland', nivel: 'k5', greutate: 'normal' })).body;
    const alta = tableDe('k5', 'normal')[(s.seed + 1) % 30];
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: rezolva(alta) })).status, 400);
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: [{ i: 99, v: 2 }] })).status, 400);
    // renunțul: fără bănuți
    g = (await p('POST', `${u}/gata`, { id: s.id, mutari: [], renunt: true })).body;
    assert.strictEqual(g.rezultat.rezultat, 'renunt');
    assert.strictEqual(g.rezultat.bani, 0);

    // plafonul pe zi, comun cu Școala jocurilor
    ieri();
    for (let k = 0; k < SJ.PLATITE_PE_ZI; k++) {
      s = (await p('POST', `${u}/start`, { joc: 'kooliland', nivel: 'k5', greutate: 'usor' })).body;
      g = (await p('POST', `${u}/gata`, { id: s.id, mutari: rezolva(tablaDin(s)) })).body;
      assert.ok(g.rezultat.bani > 0);
    }
    s = (await p('POST', `${u}/start`, { joc: 'kooliland', nivel: 'k5', greutate: 'usor' })).body;
    g = (await p('POST', `${u}/gata`, { id: s.id, mutari: rezolva(tablaDin(s)) })).body;
    assert.strictEqual(g.rezultat.rezultat, 'castig');
    assert.strictEqual(g.rezultat.bani, 0, 'după plafon, de plăcere');
    st = g;
    assert.strictEqual(kl().insigna, 2, '🥈 Jucător după 10 insule');
    assert.ok(noi.has('kooliland-10') && noi.has('kooliland-k5'));
  } finally {
    server.close();
  }
});

test('la școală: pagina clasei la tablă, fără bănuți și fără nimic trimis la server; modulele se încarcă la nevoie', () => {
  const src = (f) => fs.readFileSync(path.join(PUB, 'js', f), 'utf8');
  const clasa = src('kooliland/clasa.mjs');
  const pagina = src('views/kooliland.js');
  assert.doesNotMatch(clasa, /api\(|fetch\(|scoala-jocuri|coins|bani/i, 'nimic plătit, nimic trimis');
  assert.doesNotMatch(src('kooliland/tabla.mjs'), /scoala-jocuri|api\(/);
  assert.doesNotMatch(pagina, /api\.(post|put|patch|del)/);
  assert.match(clasa, /Ecran întreg/);
  assert.match(clasa, /kooli-192\.webp/, 'Kooli cu poza lui');
  const app = src('app.js');
  assert.match(app, /\['\/clasa\/:id\/kooliland', koolilandPagina\]/);
  assert.match(app, /laCerere\('\.\/views\/kooliland\.js'/, 'pagina se încarcă la nevoie');
  assert.doesNotMatch(app, /from '\.\/kooliland\//);
  // acasă: din Școala jocurilor, cu import() la nevoie; familie.js nu îl încarcă la pornire
  assert.match(src('scoala-jocuri.js'), /import\('\.\/kooliland\/acasa\.mjs'\)/);
  assert.doesNotMatch(src('familie.js'), /kooliland\/acasa/);
  // manualul: articolul clasei și cel al familiei
  assert.match(src('manual/art-clasa.js'), /pagini: \['\/clasa\/:id\/kooliland'\]/);
  assert.match(src('manual/art-familie.js'), /Kooliland/);
});
