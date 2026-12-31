'use strict';
// Ș1 (v139): formatele noi derivate din banca de întrebări (public/games/shared/formate.js). Rulare: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const RAD = path.join(__dirname, '..');
const SHARED = path.join(RAD, 'public/games/shared');
const INTREBARI = path.join(RAD, 'public/intrebari');
const FISIERE = ['lectii', 'lectii-matematica', 'lectii-romana', 'lectii-stiinte', 'lectii-istorie-geografie', 'lectii-alte-materii', 'lectii-extracurricular', 'lectii-cp', 'plus-matematica', 'plus-romana', 'plus-limbi', 'plus-stiinte', 'plus-arte', 'plus-extra', 'banca', 'banca-romana', 'banca-engleza', 'banca-stiinte', 'banca-societate', 'banca-arte', 'banca-potrivire', 'banca-extracurricular', 'banca-cp', 'materii', 'banca-lectii', 'intrebari', 'formate'];

// toată banca jocurilor, ca în browser; banca mare a lecțiilor se citește de pe disc
const ctx = { localStorage: { getItem: () => null, setItem() {} }, setTimeout: () => 0, clearTimeout() {}, fetch: () => Promise.reject(new Error('fără rețea')) };
ctx.window = ctx;
ctx.JOCURI_BANCA_LECTII_DISC = (id) => {
  try {
    return JSON.parse(fs.readFileSync(path.join(INTREBARI, `${id === 'index' ? 'index' : id}.json`), 'utf8'));
  } catch {
    return null;
  }
};
vm.createContext(ctx);
for (const f of FISIERE) vm.runInContext(fs.readFileSync(path.join(SHARED, `${f}.js`), 'utf8'), ctx, { filename: `${f}.js` });
const F = ctx.JOCURI_FORMATE;
const BL = ctx.JOCURI_BANCA_LECTII;
const INDEX = JSON.parse(fs.readFileSync(path.join(INTREBARI, 'index.json'), 'utf8')).lectii;
const SEDILA = /[\u015E\u015F\u0162\u0163]/; // s și t cu sedilă (litere vechi, greșite)

/** Un generator de numere „la întâmplare” care iese la fel la fiecare rulare. */
function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const lectiiClasa = (g, materie) => Object.keys(INDEX).filter((id) => INDEX[id][0] === g && INDEX[id][1] === materie);
/** Întrebări din banca unei lecții (aceeași lecție), plus funcția „încă una din lecție”. */
function dinLectie(id, r) {
  BL.cereIndex();
  BL.exercitiu(id, 'normal', r); // pe disc, banca lecției se citește pe loc
  const alte = () => BL.dinBanca(id, 'normal', r, INDEX[id][1]);
  return { alte, intrebari: Array.from({ length: 60 }, alte).filter(Boolean) };
}
/** Toate textele unui exercițiu derivat (pentru verificarea sedilei). */
/** Comparație între obiecte din contextul vm și cele de aici (alte „Array”, același conținut). */
const eq = (a, b, m) => assert.equal(JSON.stringify(a), JSON.stringify(b), m);
const texte = (d) => JSON.stringify({ ...d, baza: undefined, perechiDin: undefined });

test('fiecare format se generează pentru lecții din fiecare clasă (CP–IV)', () => {
  for (const g of [0, 1, 2, 3, 4]) {
    const r = rng(100 + g);
    const avute = new Set();
    for (const materie of ['matematica', 'romana']) {
      for (const id of lectiiClasa(g, materie).slice(0, 8)) {
        const { alte, intrebari } = dinLectie(id, r);
        assert.ok(intrebari.length > 10, `lecția ${id} are întrebări`);
        for (const ex of intrebari) {
          const a = F.adevarat(ex, { rng: r });
          if (a) {
            avute.add('adevarat');
            eq(a.choices, ['Adevărat', 'Nu']);
            assert.ok(a.correctIndex === 0 ? a.adevarat.propus === ex.choices[ex.correctIndex] : a.adevarat.propus !== ex.choices[ex.correctIndex], `${id}: adevărat/nu se potrivește cu răspunsul`);
          }
          const s = F.scrie(ex, { rng: r, grade: g });
          if (s) {
            avute.add('scrie');
            assert.ok(F.potrivesteScris(ex.choices[ex.correctIndex], s.scrie.corecte), `${id}: răspunsul bun se potrivește`);
            if (g <= 1) assert.ok(s.scrie.tip === 'numar' || s.scrie.lungime === 1, 'la CP–I se scriu doar numere și o literă');
          }
          const p = F.perechi(ex, { rng: r, alte });
          if (p) {
            avute.add('perechi');
            assert.equal(p.potrivire.perechi.length, 4);
            assert.ok(F.valideazaPerechi(p.perechiDin), `${id}: perechile trec verificarea`);
            assert.ok(p.perechiDin.every((q) => q.banca === id), 'toate patru din aceeași lecție');
          }
          const c = F.cosuriDinBanca(ex, { rng: r, alte });
          if (c) avute.add('cosuri');
        }
      }
    }
    // formatele generate pe clasă
    for (let i = 0; i < 30; i++) {
      const o = F.ordonareNumere({ grade: g, rng: r });
      assert.ok(o && o.format === 'ordonare');
      avute.add('ordonare');
      const p = F.ordonarePropozitie({ grade: g, rng: r });
      assert.ok(p.ordonare.piese.length >= 3);
      const cm = F.cosuriMate({ grade: g, rng: r });
      assert.ok(cm && cm.cosuri.piese.length >= 4, `coșuri la matematică, clasa ${g}`);
      const cr = F.cosuriRomana({ grade: g, rng: r });
      assert.ok(cr && cr.cosuri.piese.length >= 4, `coșuri la română, clasa ${g}`);
      avute.add('cosuri');
      const d = F.dreapta({ grade: g, rng: r });
      if (g === 0) assert.equal(d, null, 'dreapta numerelor: de la clasa I');
      else (assert.ok(d), avute.add('dreapta'));
    }
    const asteptate = g === 0 ? ['adevarat', 'perechi', 'ordonare', 'cosuri', 'scrie'] : F.TOATE;
    for (const f of asteptate) assert.ok(avute.has(f), `clasa ${g}: formatul ${f}`);
  }
});

test('deriva: forma cu variante e mereu bună (merge în orice joc), iar formatele permise sunt respectate', () => {
  const Q = ctx.JOCURI_INTREBARI;
  const M = ctx.JOCURI_MATERII;
  for (const g of [0, 1, 2, 3, 4]) {
    const subj = Q.disponibile(g);
    const gen = M.filtreaza(Q.generatoare, g, subj);
    const it = Q.pentru(g, subj, rng(7 + g));
    const r = rng(70 + g);
    const vazute = new Set();
    for (let i = 0; i < 250; i++) {
      const ex = it.next();
      const gg = gen.find((x) => x.id === ex.gen);
      const alte = gg ? () => gg.generate(M.clasaPentru(gg, g), r) : null;
      const d = F.deriva(ex, { grade: g, rng: r, alte });
      if (!d) continue;
      vazute.add(d.format);
      assert.ok(F.TOATE.includes(d.format));
      assert.ok(Array.isArray(d.choices) && d.choices.length >= 2 && d.correctIndex >= 0 && d.correctIndex < d.choices.length, `${d.format}: variante`);
      assert.equal(new Set(d.choices).size, d.choices.length, `${d.format}: variante repetate`);
      assert.ok(typeof d.prompt === 'string' && d.prompt.length, `${d.format}: enunț`);
      assert.ok(!SEDILA.test(texte(d)), `${d.format}: fără sedilă`);
      const doarVariante = F.deriva(ex, { grade: g, rng: r, alte, permise: F.CU_VARIANTE });
      if (doarVariante) assert.ok(F.CU_VARIANTE.includes(doarVariante.format));
    }
    assert.ok(vazute.size >= 3, `clasa ${g}: doar ${[...vazute]}`);
  }
  // întrebările profesorului „ordonează cuvintele” devin ordonare cu piese
  const prof = ctx.JOCURI_MATERII.exercitiuProfesor({ subject: 'romana', kind: 'propozitie', prompt: 'Ordonează cuvintele.', answer: 'Ana / citește / o / carte.' }, rng(3));
  const d = F.deriva(prof, { grade: 2, rng: rng(4), permise: ['ordonare'] });
  eq(d.ordonare.piese, ['Ana', 'citește', 'o', 'carte.']);
  // A-02 (testarea v139): golul lipit de cuvânt primește spațiu („se numește...” → „se numește portofoliu”)
  for (let k = 0; k < 6; k++) {
    const a = F.adevarat({ subject: 'romana', prompt: '📁 Mapa cu lucrările mele se numește...', choices: ['portofoliu', 'penar'], correctIndex: 0 }, { rng: rng(10 + k) });
    assert.match(a.adevarat.enunt, /se numește (portofoliu|penar)$/, a.adevarat.enunt);
  }
  assert.match(F.adevarat({ subject: 'matematica', prompt: '3 + 4 = …', choices: ['7', '8'], correctIndex: 0 }, { rng: rng(2) }).adevarat.enunt, /^3 \+ 4 = [78]$/);
  // nimic de derivat dintr-o întrebare care are nevoie de variante
  assert.equal(F.adevarat({ subject: 'matematica', prompt: 'Care număr este par?', choices: ['3', '4', '7'], correctIndex: 1 }), null);
  assert.equal(F.adevarat({ subject: 'romana', prompt: '👧 Care nume are trei bătăi?', choices: ['Ana', 'Ma-ri-a'], correctIndex: 1 }), null);
  assert.equal(F.adevarat({ subject: 'engleza', prompt: 'Which word is from the group „Weather”?', choices: ['rain', 'apple', 'chair'], correctIndex: 0 }), null);
});

test('✅ adevărat sau nu: locul gol se completează cu răspunsul propus', () => {
  const ex = { subject: 'matematica', topic: 'Adunare', prompt: '3 + 4 = ?', choices: ['7', '8', '6'], correctIndex: 0 };
  for (let s = 1; s < 40; s++) {
    const a = F.adevarat(ex, { rng: rng(s) });
    assert.ok(a.adevarat.umplut);
    assert.equal(a.adevarat.enunt, `3 + 4 = ${a.adevarat.propus}`);
    assert.equal(a.correctIndex === 0, a.adevarat.propus === '7');
  }
  const ro = F.adevarat({ subject: 'romana', prompt: 'Ei ___ dus la munte.', choices: ['s-au', 'sau'], correctIndex: 0 }, { rng: rng(2) });
  assert.match(ro.adevarat.enunt, /^Ei (s-au|sau) dus la munte\.$/);
  assert.ok(ro.vorbire.includes('Ei ___ dus la munte.'), 'vocea citește doar textul exact din bancă');
});

test('✅ adevărat sau nu (A-07): o purtare urâtă nu se arată niciodată ca răspunsul propus', () => {
  const q = (prompt, corect, gresite) => ({ subject: 'dezvoltare', topic: 't', prompt, choices: [corect, ...gresite], correctIndex: 0 });
  // întrebările de purtare nu devin „Adevărat sau nu?” când au variante urâte
  assert.equal(F.adevarat(q('Un coleg ți-a luat creionul. Te superi. Ce faci?', 'îi spun ce simt', ['îl lovesc', 'îi rup caietul'])), null);
  assert.equal(F.adevarat(q('Ce faci când simți furie?', 'respir adânc', ['lovesc', 'arunc lucruri'])), null);
  assert.equal(F.adevarat(q('Te superi pe un coleg. Îl lovești?', 'nu', ['da'])), null);
  // altfel, variantele urâte se sar; rămâne cea bună sau una greșită fără violență
  for (let s = 1; s < 30; s++) {
    const a = F.adevarat(q('Curajos e cel care...', 'înfruntă frica', ['lovește', 'stă departe de toți']), { rng: rng(s) });
    assert.ok(a && ['înfruntă frica', 'stă departe de toți'].includes(a.adevarat.propus), a && a.adevarat.propus);
  }
  // în toată banca: nicio propunere nu e o purtare urâtă
  const URAT = /(^|[^\p{L}])(lov(esc|ești|ește|im|iți|it)|împing|mușc|scuip|înjur|jign|arunc|rup\b)/iu;
  let vazute = 0;
  for (const id of Object.keys(INDEX)) {
    const b = ctx.JOCURI_BANCA_LECTII_DISC(id);
    if (!b) continue;
    for (const niv of ['usor', 'mediu', 'greu'])
      for (const r of b[niv] || []) {
        if (!Array.isArray(r) || typeof r[0] !== 'string') continue;
        const ex = { subject: b.materie, topic: b.titlu, prompt: r[0], choices: [r[1], ...(r[2] || [])], correctIndex: 0 };
        for (let s = 1; s < 4; s++) {
          const a = F.adevarat(ex, { rng: rng(s) });
          if (!a) continue;
          vazute++;
          if (a.correctIndex === 1) assert.doesNotMatch(a.adevarat.propus, URAT, `${id}: ${r[0]} → ${a.adevarat.propus}`);
        }
      }
  }
  assert.ok(vazute > 1000, `am verificat ${vazute}`);
});

test('🔗 perechi: niciun răspuns nu se potrivește la două întrebări', () => {
  const q = (prompt, corect, gresite) => ({ subject: 'matematica', topic: 't', prompt, choices: [corect, ...gresite], correctIndex: 0 });
  const bune = [q('2 + 2 = ?', '4', ['5', '3']), q('6 + 3 = ?', '9', ['8', '10']), q('10 + 2 = ?', '12', ['11', '13']), q('1 + 0 = ?', '1', ['2', '0'])];
  assert.equal(F.valideazaPerechi(bune), true);
  // același răspuns la două întrebări
  assert.equal(F.valideazaPerechi([...bune.slice(0, 3), q('3 + 1 = ?', '4', ['6', '7'])]), false);
  // răspunsul unei întrebări e printre variantele alteia
  assert.equal(F.valideazaPerechi([...bune.slice(0, 3), q('7 + 7 = ?', '14', ['9', '15'])]), false);
  // aceeași întrebare de două ori
  assert.equal(F.valideazaPerechi([...bune.slice(0, 3), q('2 + 2 = ?', '22', ['23', '24'])]), false);
  // răspunsul scris chiar într-o altă întrebare
  assert.equal(F.valideazaPerechi([...bune.slice(0, 3), q('Câte zile are săptămâna (12 luni)?', '7', ['6', '5'])]), false);
  // dacă lecția nu are 4 întrebări potrivite, formatul se sare (null), nu se forțează
  const mereuLa = () => q('2 + 2 = ?', '4', ['5', '3']);
  assert.equal(F.perechi(bune[0], { rng: rng(1), alte: mereuLa }), null);
});

test('🔢 ordonează: numere pe măsura clasei, ordinea bună, propoziții pe cuvinte', () => {
  const MAX = { 0: 20, 1: 100, 2: 1000, 3: 10000, 4: 1000000 };
  for (const g of [0, 1, 2, 3, 4])
    for (let s = 1; s <= 80; s++) {
      const o = F.ordonareNumere({ grade: g, rng: rng(s * 13 + g) });
      const v = o.ordonare.valori;
      assert.ok(v.length >= 3 && v.every((x) => Number.isInteger(x) && x >= 0 && x <= MAX[g]), `clasa ${g}: ${v}`);
      const sortat = [...v].sort((a, b) => (o.ordonare.cresc ? a - b : b - a));
      eq(v, sortat, 'piesele sunt în ordinea bună');
      assert.equal(new Set(o.ordonare.piese).size, o.ordonare.piese.length);
      if (g === 0) assert.ok(o.ordonare.cresc, 'la CP doar de la mic la mare');
      assert.equal(o.choices[o.correctIndex], o.ordonare.piese.join(' · '), 'varianta bună e ordinea bună');
      assert.ok(F.verificaOrdine([...o.ordonare.piese], o.ordonare.piese));
      assert.ok(!F.verificaOrdine([...o.ordonare.piese].reverse(), o.ordonare.piese));
    }
  for (const g of [0, 1, 2, 3, 4])
    for (const p of F.PROPOZITII[g]) {
      assert.ok(/^\p{Lu}.*[.!?]$/u.test(p) && !SEDILA.test(p), p);
      assert.ok(p.split(' ').length >= 3 && p.split(' ').length <= 12, p);
      assert.ok(F.propozitieClara(p), `doar primul cuvânt are literă mare: ${p}`);
    }
  // propoziția din bancă: locul gol completat
  assert.equal(F.propozitieDinBanca({ subject: 'romana', prompt: 'Copiii ___ jucat în parc.', choices: ['s-au', 'sau'], correctIndex: 0 }, 2), 'Copiii s-au jucat în parc.');
  const o = F.ordonarePropozitie({ grade: 2, rng: rng(5), propozitie: 'Copiii s-au jucat în parc.' });
  eq(o.ordonare.piese, ['Copiii', 's-au', 'jucat', 'în', 'parc.']);
  assert.equal(o.choices[o.correctIndex], 'Copiii s-au jucat în parc.');
  assert.equal(o.ordonare.indiciu, '💡 Începe cu cuvântul cu literă mare. Termină cu cuvântul cu punct.');
  assert.match(F.ordonarePropozitie({ grade: 1, rng: rng(1), propozitie: 'Unde ai pus mingea?' }).ordonare.indiciu, /semnul întrebării/);
  // propoziții mai complexe (Flavian, 29.12): sunt și propoziții lungi, la clasele mari până la 12 cuvinte
  assert.ok(F.PROPOZITII[4].some((p) => p.split(' ').length >= 10) && F.PROPOZITII[2].some((p) => p.split(' ').length >= 8));
  // un nume cu literă mare în mijloc ar încurca indiciul: propoziția din bancă nu se folosește
  assert.equal(F.propozitieDinBanca({ subject: 'romana', prompt: 'Eu ___ cu Ana la școală.', choices: ['merg', 'mreg'], correctIndex: 0 }, 2), null);
  assert.ok(!F.propozitieClara('Ana merge la școală'), 'fără punct');
});

test('🧺 coșuri: fiecare piesă într-un singur coș, cel puțin două în fiecare', () => {
  for (const g of [0, 1, 2, 3, 4])
    for (let s = 1; s < 40; s++) {
      for (const c of [F.cosuriMate({ grade: g, rng: rng(s + g * 100) }), F.cosuriRomana({ grade: g, rng: rng(s + 7) }), F.cosuriVietuitoare({ grade: g, rng: rng(s + 9) })]) {
        const P = c.cosuri.piese;
        assert.equal(new Set(P.map((p) => p[0])).size, P.length);
        assert.ok([0, 1].every((k) => P.filter((p) => p[1] === k).length >= 2));
        assert.equal(c.choices[c.correctIndex], c.cosuri.nume[P[0][1]], 'varianta: coșul primei piese');
        if (c.topic === 'Numere pare și impare') for (const [t, k] of P) assert.equal(Number(t.replace(/\./g, '')) % 2, k, t);
        const prag = c.cosuri.nume[0].match(/Mai mic decât ([\d.]+)/);
        if (prag) for (const [t, k] of P) assert.equal(Number(t.replace(/\./g, '')) > Number(prag[1].replace(/\./g, '')) ? 1 : 0, k, t);
        if (g === 0) assert.ok(c.topic !== 'Numere pare și impare', 'par / impar din clasa I');
      }
    }
  // coșurile scoase din bancă: doar categorii sigure („Ce parte de vorbire este „…”?”)
  const PV = [['masă', 'substantiv'], ['copil', 'substantiv'], ['câine', 'substantiv'], ['creion', 'substantiv'], ['citește', 'verb'], ['scrie', 'verb'], ['cântă', 'verb'], ['doarme', 'verb']];
  const r = rng(9);
  const fa = () => {
    const [w, c] = PV[Math.floor(r() * PV.length)];
    return { subject: 'romana', topic: 'Părți de vorbire', prompt: `Ce parte de vorbire este „${w}”?`, choices: [c, c === 'verb' ? 'substantiv' : 'verb', 'adjectiv'], correctIndex: 0 };
  };
  const c = F.cosuriDinBanca(fa(), { rng: r, alte: fa });
  assert.ok(c, 'coșuri din bancă');
  for (const [w, k] of c.cosuri.piese) assert.equal(PV.find((x) => x[0] === w)[1], c.cosuri.nume[k]);
  // răspunsuri prea multe (antonime): nu se fac coșuri
  const ant = () => ({ subject: 'romana', topic: 'x', prompt: `Care este opusul cuvântului „${['mare', 'sus', 'zi', 'cald', 'plin'][Math.floor(r() * 5)]}”?`, choices: [String(r()), 'a'], correctIndex: 0 });
  assert.equal(F.cosuriDinBanca(ant(), { rng: r, alte: ant }), null);
});

test('📏 dreapta numerelor: toleranța de 5% din lungime e răspuns bun', () => {
  for (const g of [1, 2, 3, 4])
    for (let s = 1; s < 60; s++) {
      const d = F.dreapta({ grade: g, rng: rng(s * 31 + g) }).dreapta;
      assert.ok(d.tinta > d.min && d.tinta < d.max);
      assert.equal(d.toleranta, d.max * 0.05);
      assert.ok(F.inToleranta(d.tinta, d));
      assert.ok(F.inToleranta(d.tinta + d.toleranta, d));
      assert.ok(F.inToleranta(d.tinta - d.toleranta, d));
      assert.ok(!F.inToleranta(d.tinta + d.toleranta + d.max * 0.01, d));
      assert.ok(!F.inToleranta(d.max - d.tinta > d.tinta ? d.max : d.min, d));
    }
  const d = { min: 0, max: 100, tinta: 40, toleranta: 5 };
  assert.ok(F.inToleranta(45, d) && F.inToleranta('36', d) && !F.inToleranta(46, d) && !F.inToleranta('abc', d));
  // forma cu variante: zona numărului
  const z = F.dreapta({ grade: 2, rng: rng(4) });
  const frac = z.dreapta.tinta / z.dreapta.max;
  assert.equal(z.correctIndex, frac < 0.35 ? 0 : frac < 0.65 ? 1 : 2);
});

test('🔤 scrie răspunsul: fără diacritice, fără litere mari, numerele cu sau fără punct', () => {
  const P = F.potrivesteScris;
  assert.ok(P('stefan', ['Ștefan']) && P('ȘTEFAN', ['Ștefan']) && P('\u015Etefan', ['Ștefan']) && P(' Ștefan. ', ['Ștefan']));
  assert.ok(P('tara', ['Țară']) && P('TARA', ['țară']) && P('Țară', ['tara']));
  assert.ok(P('padure', ['pădure']) && P('inghetata', ['înghețată']));
  assert.ok(P('1000', ['1.000']) && P('1.000', ['1000']) && P('1 000', ['1.000']) && P('12', ['12']));
  assert.ok(P('urs', ['ursul']) && P('actor', ['actorul']), 'cuvântul fără articol e bun');
  assert.ok(!P('', ['5']) && !P('13', ['12']) && !P('caine', ['pisică']) && !P('ur', ['ursul']));
  assert.equal(F.normalizeazaRaspuns('„Mărțișor”'), 'martisor');
  // ce se poate scrie și ce nu
  const ex = (prompt, corect, extra = {}) => ({ subject: 'matematica', prompt, choices: [corect, 'x1', 'x2'], correctIndex: 0, ...extra });
  assert.ok(F.scrie(ex('7 + 5 = ?', '12'), { grade: 1 }));
  assert.equal(F.scrie(ex('Ce cuvânt are același sens cu „bucuros”?', 'vesel', { subject: 'romana' }), { grade: 3 }), null);
  assert.equal(F.scrie(ex('Cine joacă roluri pe scenă?', 'actorul', { subject: 'romana' }), { grade: 1 }), null, 'la CP–I nu se scriu cuvinte');
  assert.ok(F.scrie(ex('Cine joacă roluri pe scenă?', 'actorul', { subject: 'romana' }), { grade: 3 }));
  assert.equal(F.scrie(ex('Ce faci când plouă?', 'iau umbrela'), { grade: 3 }), null, 'un singur cuvânt');
  // Țări, orașe: orice cuvânt din categorie e bun
  const t = F.scrie({ subject: 'geografie', prompt: 'Țări cu litera P', choices: ['Polonia', 'Franța', 'Paris'], correctIndex: 0 }, { grade: 3, acceptate: ['Polonia', 'Portugalia', 'Peru'] });
  assert.ok(P('portugalia', t.scrie.corecte) && !P('paris', t.scrie.corecte));
});

test('fără sedilă în formate și în textele generate; textele noi doar cu ș și ț', () => {
  const src = fs.readFileSync(path.join(SHARED, 'formate.js'), 'utf8');
  // excepția: expresia care recunoaște sedila (scrisă cu \\u), nu litere
  assert.ok(!SEDILA.test(src), 'formate.js are litere cu sedilă');
  // în joc.js, sedila apare doar în expresiile care recunosc textul românesc vechi; textele noi de pe ecran nu o au
  const joc = fs.readFileSync(path.join(SHARED, 'joc.js'), 'utf8');
  for (const t of ['Doar clasice', 'Amestecate (recomandat)', '🧩 Formate', 'Răspunsul propus']) assert.ok(joc.includes(t) && !SEDILA.test(t), t);
  for (const linie of joc.split('\n').filter((l) => /formate|Formate|f-propus|f-eticheta/.test(l))) assert.ok(!SEDILA.test(linie), linie);
  for (const g of [0, 1, 2, 3, 4])
    for (let s = 1; s < 30; s++) for (const d of [F.ordonareNumere({ grade: g, rng: rng(s) }), F.ordonarePropozitie({ grade: g, rng: rng(s) }), F.cosuriMate({ grade: g, rng: rng(s) }), F.cosuriRomana({ grade: g, rng: rng(s) }), F.dreapta({ grade: g, rng: rng(s) })].filter(Boolean)) assert.ok(!SEDILA.test(texte(d)), texte(d));
  for (const n of Object.values(F.NUME)) assert.ok(!SEDILA.test(n));
});

test('toate cele 19 jocuri ale clasei folosesc cel puțin două formate noi; modulul se încarcă doar la pornirea jocului', () => {
  const GAMES = path.join(RAD, 'public/games');
  const jocuri = fs.readdirSync(GAMES).filter((d) => d !== 'shared' && fs.existsSync(path.join(GAMES, d, 'index.html')));
  assert.equal(jocuri.length, 19);
  const joc = fs.readFileSync(path.join(SHARED, 'joc.js'), 'utf8');
  assert.match(joc, /adresa\('formate\.js'\)/, 'joc.js aduce formatele la cerere');
  assert.match(joc, /if \(cuFormate\(\)\) incarcaFormate\(\)/);
  assert.match(joc, /'jocuri:formate'/);
  assert.match(joc, /'Doar clasice'/);
  assert.match(joc, /'Amestecate \(recomandat\)'/);
  for (const id of jocuri) {
    const html = fs.readFileSync(path.join(GAMES, id, 'index.html'), 'utf8');
    if (id === 'tara-tara') {
      // pachetul compilat: formatele care se joacă tot cu variante, prin filtreaza din materii.js
      assert.ok(html.includes('../shared/formate.js') && html.includes('pentruTaraTara()'), id);
      assert.ok(F.CU_VARIANTE.length >= 2);
      continue;
    }
    assert.ok(!html.includes('formate.js'), `${id}: formatele nu intră în prima încărcare`);
    assert.ok(html.includes('../shared/joc.js'), id);
    const lista = html.match(/formate: \[([^\]]*)\]/);
    const permise = html.match(/permise: \[([^\]]*)\]/);
    const n = lista ? lista[1].split(',').length : permise ? permise[1].split(',').length : F.TOATE.length;
    assert.ok(n >= 2, `${id}: doar ${n} formate`);
    // întrebarea trece prin motorul comun (ctx.intrebare / ctx.formeaza / întrebarea bonus)
    assert.ok(/ctx\.intrebare\((side|cine|'left'|\))|ctx\.formeaza\(|ctx\.intrebareFormat\(/.test(html), `${id}: întreabă prin motorul comun`);
    assert.ok(!/formate:\s*false/.test(html), `${id}: formatele nu sunt oprite`);
  }
  // Țară, țară: cu „Doar clasice” rămân întrebările vechi
  const sandbox = { localStorage: { getItem: (k) => (k === 'jocuri:formate' ? 'clasice' : null), setItem() {} } };
  sandbox.window = sandbox;
  sandbox.JOCURI_MATERII = { filtreaza: (l) => l, config: () => ({ lectii: [] }) };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(SHARED, 'formate.js'), 'utf8'), sandbox);
  sandbox.JOCURI_FORMATE.pentruTaraTara();
  const gen = [{ id: 'g', grades: [2], generate: () => ({ subject: 'matematica', prompt: '3 + 4 = ?', choices: ['7', '8', '6'], correctIndex: 0 }) }];
  const lista = sandbox.JOCURI_MATERII.filtreaza(gen, 2, ['matematica']);
  for (let i = 0; i < 50; i++) assert.equal(lista[0].generate(2, Math.random).format, undefined);
});
