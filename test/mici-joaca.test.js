'use strict';
// 🎪 Joacă (Acasă 3–6 ani): cele 7 jocuri noi (public/js/mici/joaca.js, datele în joaca-date.mjs).
// - Kooli spune doar propoziții deja înregistrate; pozele și sunetele există;
// - greutatea după vârstă (piese, umbre, cărți, bătăi, misiuni);
// - fără sunet de greșeală, fără bănuți, fără oferte pentru copil; diacritice cu virgulă (ș, ț);
// - căsuța e în meniul celor mici, iar manualul de acasă o descrie.
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');

const PUBLIC = path.join(__dirname, '..', 'public');
const citeste = (f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8');
const J = () => import('../public/js/mici/joaca-date.mjs');

test('Kooli spune doar propoziții înregistrate; pozele și sunetele jocurilor există', async () => {
  const D = await J();
  const { cale } = await import('../public/js/voce-inregistrata.mjs');
  const lipsa = [];
  for (const t of new Set(D.texteJoaca())) if (!fs.existsSync(path.join(PUBLIC, await cale('ro', t)))) lipsa.push(t);
  assert.deepEqual(lipsa, [], 'propoziții fără voce înregistrată');
  const fisiere = [
    ...D.PUZZLE_POZE.flatMap((p) => [p.img, p.mic, p.sunet]), ...D.PERECHI_ANIMALE.flatMap((a) => [a.img, a.sunet]),
    ...D.INSTRUMENTE.map((x) => x.sunet), ...D.MISCARI.map((m) => m.sunet),
  ].filter(Boolean);
  for (const f of fisiere) assert.ok(fs.existsSync(path.join(PUBLIC, f)), f);
  // joaca.js nu cheamă Kooli cu un text scris direct: spune(…) doar cu textele din joaca-date.mjs / date.mjs
  const cod = citeste('js/mici/joaca.js');
  assert.deepEqual([...cod.matchAll(/spune\(\s*'([^']+)'/g)].map((m) => m[1]), []);
  for (const m of cod.matchAll(/SJ\.(\w+)/g)) assert.ok(D.SPUNE_JOACA[m[1]], `SPUNE_JOACA.${m[1]} lipsește`);
  // fiecare puzzle din emoji are scena lui; fiecare poză are sunet (puzzle-ul „care sună”)
  for (const p of D.PUZZLE_POZE) {
    assert.ok(p.sunet, p.id);
    assert.ok(p.img || (p.emoji && D.SCENE[p.scena]), p.id);
  }
});

test('greutatea după vârstă: piese, umbre, perechi, ritmul, mișcările, misiunile', async () => {
  const D = await J();
  const { pentruVarsta } = await import('../public/js/mici/date.mjs');
  assert.deepEqual([3, 4, 5, 6].map((v) => D.piesePuzzle(v).n), [4, 6, 9, 9]);
  assert.ok(D.piesePuzzle(3).fantoma > D.piesePuzzle(4).fantoma && D.piesePuzzle(5).fantoma === 0, 'poza dedesubt doar la cei mici');
  assert.deepEqual(D.piesePuzzle(99), D.piesePuzzle(5), 'o vârstă necunoscută: ca la 5 ani');
  for (const n of [4, 6, 9]) {
    for (let k = 0; k < 30; k++) {
      const o = D.amestecaPiese(n);
      assert.deepEqual([...o].sort((a, b) => a - b), Array.from({ length: n }, (_, i) => i), 'o permutare');
      assert.ok(o.some((x, i) => x !== i), 'niciodată deja rezolvat');
    }
  }
  assert.deepEqual(D.amestecaPiese(4, () => 0.999).length, 4);

  for (const v of [3, 4, 5, 6]) {
    const s = D.setariUmbra(v);
    for (let k = 0; k < 40; k++) {
      const q = D.intrebareUmbra(v);
      assert.equal(q.variante.length, pentruVarsta(v).variante, `umbra la ${v} ani`);
      assert.equal(q.variante.filter((x) => x === q.tinta).length, 1);
      assert.equal(new Set(q.variante.map((x) => x.emoji)).size, q.variante.length, 'variante diferite');
      const grupa = D.GRUPE_UMBRA.find((g) => g.includes(q.tinta));
      if (s.aceeasiGrupa) assert.ok(q.variante.every((x) => grupa.includes(x)), 'la 5–6 ani: aceeași grupă');
      else assert.ok(q.variante.every((x) => x === q.tinta || !grupa.includes(x)), 'la 3–4 ani: grupe diferite');
      if (v < 6) assert.equal(q.intoarsa, false);
    }
  }

  assert.deepEqual([3, 4, 5, 6].map((v) => D.cartiPerechi(v).n), [4, 6, 8, 12]);
  assert.deepEqual([3, 4, 5, 6].map((v) => D.cartiPerechi(v).cuFata), [true, false, false, false]);
  assert.ok(D.PERECHI_ANIMALE.length >= 6 && D.PERECHI_ANIMALE.every((a) => a.sunet && a.nume));
  for (const v of [3, 4, 5, 6]) {
    for (const cuSunet of [false, true]) {
      const c = D.impartePerechi(v, cuSunet);
      assert.equal(c.length, D.cartiPerechi(v).n);
      const pe = new Map();
      for (const x of c) pe.set(x.a.id, [...(pe.get(x.a.id) || []), x.fel]);
      assert.ok([...pe.values()].every((l) => l.length === 2), 'câte două din fiecare');
      if (cuSunet) assert.ok([...pe.values()].every((l) => l.sort().join() === 'poza,sunet'));
    }
  }

  assert.deepEqual([3, 4, 5, 6].map((v) => D.setariEcou(v).batai), [2, 2, 3, 4]);
  for (const v of [3, 4, 5, 6]) {
    const s = D.setariEcou(v);
    const pe = D.INSTRUMENTE.slice(0, s.instrumente);
    for (let k = 0; k < 30; k++) {
      const r = D.ritm(v, Math.random, pe);
      assert.equal(r.length, s.batai);
      assert.ok(r.every((id) => pe.some((x) => x.id === id)), 'doar instrumentele de pe ecran');
      assert.ok(new Set(r).size <= s.diferite);
    }
  }
  assert.ok(D.INSTRUMENTE.every((x) => x.sunet || x.generat));

  for (const v of [3, 4, 5, 6]) {
    const r = D.rundaMiscari(v);
    assert.equal(r.length, 6);
    assert.ok(r.every((m) => m.varsta <= v && m.parinte && m.emoji));
    const s = D.setariStatui(v);
    assert.ok(s.opriri > 0 && s.dans[0] >= 4 && s.dans[1] > s.dans[0] && s.statuie >= 3);
    const m = D.misiuniAzi(v);
    assert.equal(m.length, 3);
    assert.equal(new Set(m.map((x) => x.id)).size, 3);
    assert.ok(m.every((x) => x.varsta <= v));
  }
  for (const m of D.MISIUNI) {
    assert.ok(m.spune.length && m.parinte && /\.$/.test(m.parinte), m.id);
    if (m.fel === 'numar' || m.fel === 'miscare') assert.ok(m.n >= 2 && m.n <= 5, `${m.id}: Kooli numără până la ${m.n}`);
    if (m.fel === 'culoare') assert.match(m.culoare, /^#[0-9a-f]{6}$/);
  }
  assert.ok(D.MISIUNI.filter((m) => m.varsta === 3).length >= 6, 'destule misiuni pentru 3 ani');
});

test('fără sunet de greșeală, fără bănuți și fără oferte; diacritice cu virgulă', () => {
  const cod = citeste('js/mici/joaca.js');
  const date = citeste('js/mici/joaca-date.mjs');
  assert.ok(!/ton\('hmm'\)/.test(cod), 'fără tonul de greșeală');
  for (const s of [cod, date]) {
    assert.ok(!/premium|abonament|bănuți|banuti|coins|\/bani|clasament|serie de zile/i.test(s.replace(/^\s*\/\/.*$/gm, '')), 'nimic de vânzare sau de strâns');
    assert.ok(!/[şţŞŢ]/.test(s), 'ș și ț cu virgulă, nu cu sedilă');
  }
  for (const f of ['js/manual/art-familie.js', 'css/mici.css', 'js/mici/app.js']) assert.ok(!/[şţŞŢ]/.test(citeste(f)), f);
  // nu cere nimic din aplicația școlii
  for (const m of cod.matchAll(/from '([^']+)'/g)) assert.ok(/^\.\.?\/(ui\.js|mici\/|[\w-]+\.m?js)$|^\.\/[\w-]+\.m?js$/.test(m[1]) && !/app\.js|familie|games\//.test(m[1]), m[1]);
});

test('căsuța 🎪 Joacă e în meniul celor mici, iar manualul de acasă descrie fiecare joc', async () => {
  const D = await J();
  const app = citeste('js/mici/app.js');
  assert.match(app, /\['joaca', '🎪', 'Joacă'\]/);
  assert.match(app, /import\('\.\/joaca\.js'\)/);
  assert.match(app, /pauzaMinute: \(da\) => \(inActivitate = !da\)/, 'misiunile opresc minutele');
  const cod = citeste('js/mici/joaca.js');
  for (const j of D.JOCURI_JOACA) assert.match(cod, new RegExp(`\\b${j.id}\\b`), j.id);
  assert.equal(D.JOCURI_JOACA.length, 7);
  const manual = require('../server/manual').articole('familie');
  const a = manual.find((x) => x.id === 'familie-mici-joaca');
  assert.ok(a && /\?$/.test(a.titlu));
  const tot = [...a.pasi, ...a.note].join('\n');
  for (const j of D.JOCURI_JOACA) assert.ok(tot.includes(j.eticheta), `manualul: ${j.eticheta}`);
  for (const m of tot.matchAll(/\*\*(.+?)\*\*/g)) if (!m[1].includes('…')) assert.ok(app.includes(m[1]) || cod.includes(m[1]) || D.JOCURI_JOACA.some((j) => j.eticheta === m[1]), m[1]);
  assert.match(fs.readFileSync(path.join(__dirname, '..', 'docs', 'manual-aplicatie.md'), 'utf8'), /familie-mici-joaca/);
});
