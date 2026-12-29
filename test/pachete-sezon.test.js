'use strict';
// 🗓️ Pachetele de sezon (Ș4) și zilele de sărbătoare la grădiniță (G3): ferestrele de timp (și peste Anul Nou),
// întrebările pe clase (3 variante, una corectă, fără dubluri), câte are fiecare clasă, structura pachetelor de
// grădiniță, planșele, legăturile cu jocurile, Provocarea zilei, jocul de acasă și anul grupei.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.GRADINITA;
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const S = require('../public/js/sezon/pachete.js');
const SC = require('../public/js/sezon/scoala.js');

const PUBLIC = path.join(__dirname, '..', 'public');
const DIR = path.join(PUBLIC, 'js/sezon');
const FISIERE = fs.readdirSync(DIR);
const CERUTE = ['martisor', '1-decembrie', '24-ianuarie', '8-martie', 'ziua-pamantului', '1-iunie', 'ziua-recoltei'];

test('pachetele: toate sărbătorile cerute, fără sărbători religioase, cu fereastră validă', () => {
  assert.deepEqual([...S.PACHETE.map((p) => p.id)].sort(), [...CERUTE].sort());
  const zileLuna = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  for (const p of S.PACHETE) {
    for (const d of [p.de, p.pana, ...(p.zi ? [p.zi] : [])]) assert.ok(d[0] >= 1 && d[0] <= 12 && d[1] >= 1 && d[1] <= zileLuna[d[0] - 1], `${p.id}: dată validă`);
    if (p.zi) assert.ok(S.inFereastra(p, `2027-${String(p.zi[0]).padStart(2, '0')}-${String(p.zi[1]).padStart(2, '0')}`), `${p.id}: ziua sărbătorii e în fereastră`);
    assert.ok(p.dupa >= 1 && p.dupa <= 36 && p.zile >= 2 && p.zile <= 3, `${p.id}: locul în anul grădiniței`);
    assert.ok(!/crăciun|paș|paște|înviere|biseric|sfânt|religi/i.test(JSON.stringify(p)), `${p.id}: fără religie`);
  }
  // locurile propuse urmează ordinea anului (septembrie → iunie)
  const dupa = S.PACHETE.map((p) => p.dupa);
  assert.deepEqual(dupa, [...dupa].sort((a, b) => a - b));
});

test('ferestrele: Mărțișorul 20 februarie – 10 martie, două deodată, și peste Anul Nou', () => {
  const m = S.pachet('martisor');
  assert.deepEqual([m.de, m.pana], [[2, 20], [3, 10]]);
  assert.equal(S.inFereastra(m, '2027-02-19'), false);
  assert.equal(S.inFereastra(m, '2027-02-20'), true);
  assert.equal(S.inFereastra(m, '2027-03-01'), true);
  assert.equal(S.inFereastra(m, '2027-03-10'), true);
  assert.equal(S.inFereastra(m, '2027-03-11'), false);
  assert.deepEqual(S.active('2027-03-05').map((p) => p.id), ['martisor', '8-martie']);
  assert.deepEqual(S.active('2026-12-29').map((p) => p.id), []);
  assert.deepEqual(S.active('2026-12-01').map((p) => p.id), ['1-decembrie']);
  // o fereastră care trece peste Anul Nou (de exemplu 20 decembrie – 10 ianuarie)
  const iarna = { de: [12, 20], pana: [1, 10] };
  for (const [zi, da] of [['2026-12-19', false], ['2026-12-20', true], ['2026-12-31', true], ['2027-01-01', true], ['2027-01-10', true], ['2027-01-11', false], ['2027-06-01', false]]) assert.equal(S.inFereastra(iarna, zi), da, zi);
  assert.equal(S.inFereastra(m, new Date(2027, 1, 25)), true, 'și cu obiect Date');
  assert.equal(S.perioada(m), '20 februarie – 10 martie');
  assert.equal(S.ziua(m), '1 martie');
  assert.equal(S.lectie(m, 2), '2-traditii-sezon-martisor');
  assert.deepEqual(S.dinLectie('2-traditii-sezon-martisor'), { pachet: m, grade: 2 });
  assert.equal(S.dinLectie('2-traditii-hora'), null);
  assert.equal(S.dinLectie('5-traditii-sezon-martisor'), null);
});

test('întrebările școlii: 3 variante, una corectă, fără dubluri; Mărțișorul 30–60 pe clasă, celelalte 20–30', () => {
  for (const id of CERUTE) {
    assert.ok(Array.isArray(SC.INTREBARI[id]), id);
    for (const r of SC.INTREBARI[id]) {
      assert.equal(r.length, 6, `${id}: ${r[1]}`);
      assert.match(r[0], /^[0-4]-[0-4]$/, `${id}: clasele ${r[0]}`);
      const [a, b] = r[0].split('-').map(Number);
      assert.ok(a <= b, `${id}: ${r[0]}`);
      assert.ok(r[1].length > 5 && r[1].length <= 200, `${id}: ${r[1]}`);
      assert.ok(r[5], `${id}: explicația la „${r[1]}”`);
    }
    for (let g = 0; g <= 4; g++) {
      const l = SC.pentru(id, g);
      const [min, max] = id === 'martisor' ? [30, 60] : [20, 30];
      assert.ok(l.length >= min && l.length <= max, `${id}, clasa ${g}: ${l.length} întrebări (${min}–${max})`);
      const vazute = new Set();
      for (const q of l) {
        assert.ok(!vazute.has(q.intrebare), `${id}, clasa ${g}: întrebare dublă „${q.intrebare}”`);
        vazute.add(q.intrebare);
        const v = [q.corect, ...q.gresite];
        assert.equal(v.length, 3, `${id}: „${q.intrebare}” are 3 variante`);
        assert.equal(new Set(v.map((x) => x.trim().toLowerCase())).size, 3, `${id}: variante diferite la „${q.intrebare}”`);
        assert.ok(v.every((x) => x.trim()), `${id}: variantă goală la „${q.intrebare}”`);
      }
    }
  }
});

test('întrebările ca ale profesorilor: legate de lecția pachetului, citite de jocuri', () => {
  const l = SC.caProfesor(['3-traditii-sezon-martisor', '3-matematica-x', '2-traditii-sezon-1-iunie'], 3);
  assert.equal(l.length, SC.pentru('martisor', 3).length, 'doar lecțiile de pachet ale clasei');
  for (const q of l) {
    assert.equal(q.subject, 'traditii');
    assert.equal(q.grade, 3);
    assert.equal(q.lesson, '3-traditii-sezon-martisor');
    assert.equal(q.kind, 'alegere');
    assert.equal(q.wrong.length, 2);
    assert.equal(q.topic, '🌸 Mărțișorul');
  }
  assert.equal(new Set(l.map((q) => q.id)).size, l.length, 'id-uri diferite');
  // materia e una a jocurilor (shared/materii.js primește doar materiile pe care le cunoaște)
  const materii = fs.readFileSync(path.join(PUBLIC, 'games/shared/banca-extracurricular.js'), 'utf8') + fs.readFileSync(path.join(PUBLIC, 'games/shared/materii.js'), 'utf8');
  assert.match(materii, /traditii/);
  // lecțiile se încarcă în catalogul platformei, după fișierele jocurilor
  assert.match(fs.readFileSync(path.join(PUBLIC, 'js/lectii.js'), 'utf8'), /'\/js\/sezon\/pachete\.js', '\/js\/sezon\/scoala\.js'/);
  // în catalog: o lecție pe pachet și clasă, în „Tradiții românești → 🗓️ Pachete de sezon”
  const lectii = [];
  const g = { JOCURI_LECTII: { gaseste: () => null, adauga: (subject, grade, unitate, lista) => lectii.push(...lista.map(([slug, titlu, items]) => ({ id: `${grade}-${subject}-${slug}`, unitate, titlu, items }))) } };
  new Function('window', 'globalThis', fs.readFileSync(path.join(DIR, 'pachete.js'), 'utf8') + fs.readFileSync(path.join(DIR, 'scoala.js'), 'utf8'))(g, g);
  assert.equal(lectii.length, CERUTE.length * 5);
  assert.ok(lectii.some((x) => x.id === '0-traditii-sezon-martisor' && x.titlu === '🌸 Mărțișorul' && x.unitate === '🗓️ Pachete de sezon'));
  for (const x of lectii) assert.match(x.id, /^[0-4]-[a-z]+-[a-z0-9-]{1,60}$/, 'forma lecțiilor din answers.js');
});

test('alegerea din „Ce exersăm azi?”: pachetul ales ajunge în joc; „fără profesori” rămâne fără ele', () => {
  const sursa = fs.readFileSync(path.join(DIR, 'alegere.js'), 'utf8');
  assert.match(sursa, /Pachetul de sezon: \$\{p\.nume\}/);
  assert.match(sursa, /'🗓️ Pachete de sezon'/);
  assert.match(fs.readFileSync(path.join(PUBLIC, 'js/views/classroom.js'), 'utf8'), /alegere\.pentruJoc\(profQuestions\)/);
  assert.match(fs.readFileSync(path.join(PUBLIC, 'js/views/lectii-alegere.js'), 'utf8'), /cardSezon\(/);
  // pentruJoc, fără DOM (ui.js înlocuit)
  const g = {};
  new Function('globalThis', 'window', fs.readFileSync(path.join(DIR, 'pachete.js'), 'utf8') + fs.readFileSync(path.join(DIR, 'scoala.js'), 'utf8'))(g, g);
  const cod = sursa.replace(/^import \{ h \} from '\.\.\/ui\.js';$/m, 'const h = () => null;').replace(/^import '\.\/(pachete|scoala)\.js';$/gm, '').replace(/^export /gm, '');
  const { pentruJoc } = new Function('globalThis', `${cod}; return { pentruJoc };`)(g);
  const prof = [{ id: 1, subject: 'matematica', grade: 2, lesson: '2-matematica-a', prompt: 'x' }];
  let r = pentruJoc({ nivel: 'normal', profesor: 'amestecat', lectii: ['2-matematica-a'] }, prof, 2);
  assert.equal(r.items, prof, 'fără pachet: neschimbat');
  r = pentruJoc({ nivel: 'normal', profesor: 'amestecat', lectii: ['2-traditii-sezon-martisor'] }, prof, 2);
  assert.equal(r.items.length, 1 + SC.pentru('martisor', 2).length);
  r = pentruJoc({ nivel: 'normal', profesor: 'fara', lectii: ['2-traditii-sezon-martisor'] }, prof, 2);
  assert.equal(r.valori.profesor, 'amestecat', 'altfel jocul nu găsește lecția');
  assert.ok(r.items.every((q) => q.sezon), 'doar întrebările pachetului, fără ale profesorilor');
});

test('grădinița: zile cu idei, 8 întrebări Jocul grupei, sortare cu coșuri, arte; Mărțișorul cu poveste și 4 cartonașe', async () => {
  const { GRADINITA, pachetGradinita, jocul, pachetAzi, intrebariMici } = await import(path.join(DIR, 'gradinita.mjs'));
  const { pregateste } = await import(path.join(PUBLIC, 'js/centru/joc-grupa-reguli.mjs'));
  assert.deepEqual(Object.keys(GRADINITA).sort(), [...CERUTE].sort());
  for (const id of CERUTE) {
    const x = pachetGradinita(id);
    assert.equal(x.zile.length, S.pachet(id).zile, `${id}: zilele`);
    for (const z of x.zile) assert.ok(z.emoji && z.titlu && z.idee && z.ce_facem, `${id}: ziua ${z.titlu}`);
    assert.equal(x.intrebari.length, 8, `${id}: 8 întrebări`);
    for (const q of x.intrebari) {
      assert.ok(['alege', 'adevarat', 'numara', 'misca'].includes(q.fel), `${id}: ${q.fel}`);
      if (q.fel === 'alege') {
        assert.ok(q.variante.length >= 2 && q.variante.length <= 3 && q.corect >= 0 && q.corect < q.variante.length, `${id}: ${q.intrebare}`);
        assert.equal(new Set(q.variante.map((v) => v.nume)).size, q.variante.length, `${id}: variante diferite la ${q.intrebare}`);
      }
      if (q.fel === 'numara') assert.equal([...new Intl.Segmenter('ro', { granularity: 'grapheme' }).segment(q.arata)].length, q.raspuns, `${id}: ${q.intrebare}`);
      if (q.fel === 'adevarat') assert.equal(typeof q.corect, 'boolean');
    }
    assert.ok(x.sorteaza.cosuri.length >= 2 && x.sorteaza.cosuri.every((c) => c.length >= 5), `${id}: sortarea`);
    assert.ok(x.arte.titlu && x.arte.materiale && x.arte.pasi.length >= 3, `${id}: arte`);
    if (x.ordoneaza) assert.ok(x.ordoneaza.pasi.length >= 3 && x.ordoneaza.pasi.length <= 4, `${id}: cartonașele`);
    // jocul grupei se poate pregăti la toate grupele
    const j = jocul(id);
    assert.equal(j.zile.length, 1);
    for (const nivel of ['mica', 'mijlocie', 'mare']) {
      const lista = pregateste(j.zile[0], nivel, j.noi.zile[0], 'lung');
      assert.ok(lista.length >= 8, `${id}, ${nivel}: ${lista.length}`);
      assert.ok(lista.some((q) => q.fel === 'sorteaza'), `${id}, ${nivel}: sortarea în joc`);
    }
  }
  const m = pachetGradinita('martisor');
  assert.equal(m.poveste.text.length, 4);
  assert.equal(m.poveste.ordoneaza.pasi.length, 4);
  assert.equal(m.sorteaza.cosuri.length, 2, 'sortarea Mărțișorului: 2 coșuri');
  assert.equal(pachetAzi('2027-02-25').id, 'martisor');
  assert.equal(pachetAzi('2027-02-25').k, 0, 'înainte de 1 Martie: prima zi');
  assert.equal(pachetAzi('2027-03-01').k, 2, 'de 1 Martie: ziua darului');
  assert.equal(pachetAzi('2027-03-07').id, '8-martie', 'cel mai aproape');
  assert.equal(pachetAzi('2027-02-25', ['1-iunie']), null, 'scos din anul grupei: nu apare');
  assert.equal(pachetAzi('2026-12-29'), null);
  assert.ok(intrebariMici('2027-02-25').intrebari.every((q) => ['alege', 'numara'].includes(q.fel)));
});

test('planșele de sezon: zone închise valide, câte una pe pachet, id scurt', async () => {
  const { PLANSE, inOrdine, catalog } = await import(path.join(DIR, 'planse.mjs'));
  assert.ok(PLANSE.length >= 6);
  for (const id of CERUTE) assert.ok(PLANSE.some((d) => d.pachet === id), `planșă pentru ${id}`);
  for (const d of PLANSE) {
    assert.ok(d.id.length <= 40 && /^sz-/.test(d.id));
    for (const p of d.piese) {
      assert.equal(p.length, 3);
      assert.match(p[1], /^M[-\d. ]/, `${d.id}: ${p[0]}`);
      assert.ok(!/NaN|undefined/.test(p[1]), `${d.id}: ${p[0]}`);
      assert.match(p[2], /^#[0-9a-f]{6}$/);
    }
    for (const l of d.linii) assert.ok(!/NaN|undefined/.test(l));
  }
  assert.equal(inOrdine('2027-02-25')[0].pachet, 'martisor', 'sărbătoarea care vine e prima');
  assert.equal(catalog().length, PLANSE.length);
  assert.match(fs.readFileSync(path.join(PUBLIC, 'js/atelier-familie.js'), 'utf8'), /'De sezon'/);
});

test('fără sedilă, fără religie, fără voce nouă în fișierele pachetelor', () => {
  for (const f of FISIERE) {
    const s = fs.readFileSync(path.join(DIR, f), 'utf8');
    assert.ok(!/[şţŞŢ]/.test(s), `${f}: diacritice cu virgulă`);
    assert.ok(!/crăciun|paște|înviere|biseric|icoan|rugăciun/i.test(s), `${f}: fără sărbători religioase`);
    assert.ok(!/speechSynthesis|elevenlabs|🤖/i.test(s), `${f}: fără voce sintetică`);
  }
  // în /mici, Kooli spune doar propoziții înregistrate deja
  const mici = fs.readFileSync(path.join(DIR, 'mici.js'), 'utf8');
  const spuse = [...mici.matchAll(/spune\('([^']+)'\)/g)].map((x) => x[1]);
  const inregistrate = fs.readFileSync(path.join(PUBLIC, 'js/mici/azi-gradinita.mjs'), 'utf8');
  for (const t of [...spuse, 'Bravo!', 'Foarte bine!', 'Perfect!', 'Corect!']) assert.ok(inregistrate.includes(`'${t}'`), `înregistrat: ${t}`);
});

test('serverul: Provocarea zilei, jocul de acasă și zilele de sărbătoare în anul grupei', async () => {
  const PS = require('../server/pachete-sezon');
  assert.deepEqual(PS.active('2027-02-25').map((p) => p.id), ['martisor']);
  assert.equal(PS.caProfesor(['1-traditii-sezon-martisor', '1-romana-x'], 1).length, SC.pentru('martisor', 1).length);
  assert.equal(PS.domeniuAcasa(2, '2026-12-29'), null);
  const d = PS.domeniuAcasa(2, '2027-02-25');
  assert.deepEqual([d.id, d.icon, d.pachet], ['sezon', '🌸', 'martisor']);
  const q = PS.intrebariAcasa(2, 10, '2027-02-25');
  assert.equal(q.length, 10);
  for (const x of q) assert.ok(x.choices.length === 3 && x.choices[x.corect] && x.prompt);
  assert.match(fs.readFileSync(path.join(__dirname, '..', 'server/routes/zi.js'), 'utf8'), /pachete-sezon'\)\.caProfesor\(lessons, cls\.grade\)/);
  assert.match(fs.readFileSync(path.join(__dirname, '..', 'server/routes/homework.js'), 'utf8'), /pachete-sezon'\)\.caProfesor\(t\.lessons, h\.grade\)/);
  assert.match(fs.readFileSync(path.join(__dirname, '..', 'server/duel.js'), 'utf8'), /materie === 'sezon'/);

  // anul grupei: fără rând, locul propus; mutat, scos, bifat; doar cine poate schimba planul
  const { run } = require('../server/db');
  require('../server/gradinita');
  const P = require('../server/plan-gradinita');
  const orgId = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Test', 'gradinita')").lastInsertRowid);
  const gid = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel) VALUES (?, 'Fluturașii', 'mare')", orgId).lastInsertRowid);
  const gr = { id: gid, org_id: orgId };
  const dir = { id: 1 };
  const g = { id: orgId, role: 'director' };
  let r = P.plan(gr);
  assert.equal(r.sarbatori.length, CERUTE.length);
  const m = () => r.sarbatori.find((x) => x.id === 'martisor');
  assert.deepEqual([m().dupa, m().propus, m().facut], [21, 21, false]);
  r = P.sarbatoare(dir, g, gr, 'martisor', { dupa: 22 });
  assert.equal(m().dupa, 22);
  r = P.sarbatoare(dir, g, gr, 'martisor', { facut: true });
  assert.deepEqual([m().dupa, m().facut, !!m().facut_la], [22, true, true]);
  r = P.sarbatoare(dir, g, gr, 'martisor', { dupa: 0 });
  assert.deepEqual([m().dupa, m().facut], [0, true], 'scos din an, bifa rămâne');
  assert.throws(() => P.sarbatoare(dir, g, gr, 'craciun', { dupa: 3 }), /nu există/);
  assert.throws(() => P.sarbatoare(dir, g, gr, 'martisor', { dupa: 37 }), /Alegeți săptămâna/);
  assert.throws(() => P.sarbatoare({ id: 999 }, { id: orgId, role: 'profesor' }, gr, 'martisor', { dupa: 3 }), /educatoarele grupei/);
  assert.equal(r.sloturi.length, 36, 'cele 36 de săptămâni rămân pe loc');
});

test('legăturile din portalul grădiniței și din /mici: încărcate la nevoie', () => {
  const an = fs.readFileSync(path.join(PUBLIC, 'js/centru/an-grupa.js'), 'utf8');
  assert.match(an, /from '\.\.\/sezon\/an-sarbatori\.js'/);
  assert.match(an, /steleHarta\(opriri, r\)/);
  assert.match(an, /cardSarbatori\(/);
  const portal = fs.readFileSync(path.join(PUBLIC, 'js/centru/portal.js'), 'utf8');
  assert.ok(!/sezon\//.test(portal), 'nimic nou la pornirea portalului');
  assert.match(fs.readFileSync(path.join(PUBLIC, 'js/centru/joc-grupa.js'), 'utf8'), /continut = null/);
  assert.match(fs.readFileSync(path.join(PUBLIC, 'js/centru/dimineata.js'), 'utf8'), /import\('\/js\/sezon\/gradinita\.mjs'\)/);
  const app = fs.readFileSync(path.join(PUBLIC, 'js/mici/app.js'), 'utf8');
  assert.match(app, /import\('\.\.\/sezon\/mici\.js'\)/);
  assert.ok(!/^import .*sezon/m.test(app), '/mici: modulul de sezon nu e la pornire');
});
