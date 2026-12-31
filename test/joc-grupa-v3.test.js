'use strict';
// 🎲 Jocul grupei v3 (grădinița, G2): 🔍 Ce lipsește?, 🍎 Câte puneți?, ⚖️ Unde sunt mai multe?, 🌀 Labirintul,
// 🔊 Al cui e sunetul?, 🤔 Ce facem când…? în runda zilei, după grupă; plus 🐸 Mișcă-te ca… și 🗿 Statuile în „Azi la grupă”.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC = path.join(__dirname, '..', 'public');
const CENTRU = path.join(PUBLIC, 'js', 'centru');
const v3 = () => import(path.join(CENTRU, 'joc-grupa-v3.mjs'));
const reguli = () => import(path.join(CENTRU, 'joc-grupa-reguli.mjs'));
const toate = () => import(path.join(PUBLIC, 'js', 'mici', 'continut', 'jocuri-grupa-toate.mjs'));
const NIVELURI = ['mica', 'mijlocie', 'mare'];
// un generator de numere „la întâmplare” care se poate repeta (aceleași rezultate la fiecare rulare)
const rnd = (seed) => () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };

test('🌀 labirintul: mereu se poate ajunge acasă, mărimea după grupă', async () => {
  const V = await v3();
  for (const nivel of NIVELURI) {
    const { col, rand } = V.LABIRINT[nivel];
    for (let k = 0; k < 200; k += 1) {
      const q = V.genLabirint(nivel, rnd(k + 1), 'ferma');
      assert.equal(q.col, col); assert.equal(q.rand, rand);
      assert.equal(q.usi.length, rand); assert.ok(q.usi.every((r) => r.length === col));
      // fiecare ușă e deschisă din ambele părți și nicio ușă nu duce în afara labirintului
      for (let r = 0; r < rand; r += 1) {
        for (let c = 0; c < col; c += 1) {
          const u = q.usi[r][c];
          if (r === 0) assert.ok(!(u & V.N)); if (r === rand - 1) assert.ok(!(u & V.S));
          if (c === 0) assert.ok(!(u & V.V)); if (c === col - 1) assert.ok(!(u & V.E));
          if (u & V.E) assert.ok(q.usi[r][c + 1] & V.V);
          if (u & V.S) assert.ok(q.usi[r + 1][c] & V.N);
        }
      }
      const drum = V.rezolva(q.usi, q.start, q.tinta);
      assert.ok(drum, `${nivel}: se poate rezolva`);
      assert.deepEqual(q.drum, drum);
      assert.deepEqual(drum[0], q.start); assert.deepEqual(drum.at(-1), q.tinta);
      for (let i = 1; i < drum.length; i += 1) assert.ok(V.trece(q.usi, drum[i - 1], drum[i]), 'drumul trece doar prin uși');
      // labirint „perfect”: toate căsuțele se leagă, fără cercuri (uși = căsuțe − 1)
      const usi = q.usi.flat().reduce((n, u) => n + [V.E, V.S].filter((b) => u & b).length, 0);
      assert.equal(usi, col * rand - 1);
      for (let r = 0; r < rand; r += 1) for (let c = 0; c < col; c += 1) assert.ok(V.rezolva(q.usi, q.start, [r, c]), 'toate căsuțele se ating');
      assert.ok(q.animal && q.casa && /Găsiți drumul!$/.test(q.intrebare));
    }
  }
  assert.ok(!V.trece([[0b0010, 0b1000]], [0, 0], [1, 0]), 'nu se trece în afara labirintului');
});

test('🔍 ce lipsește, 🍎 câte puneți, ⚖️ unde sunt mai multe: răspunsuri valide, numere în limite', async () => {
  const V = await v3();
  const { TEME, jocul } = await toate();
  for (const s of Object.values(TEME).flat()) {
    const { noi } = await jocul(s);
    const fond = V.fondSaptamana(noi);
    assert.ok(fond.length >= 11, `${s}: ${fond.length} imagini în săptămână`);
    assert.equal(new Set(fond.map((x) => x.emoji)).size, fond.length, `${s}: imagini diferite`);
    for (const nivel of NIVELURI) {
      for (let k = 0; k < 20; k += 1) {
        const r = rnd(k * 7 + s.length);
        const l = V.genLipseste(fond, nivel, r);
        assert.equal(l.poze.length, V.LIPSESTE[nivel].poze);
        assert.ok(l.poze.length >= 5 && l.poze.length <= 7);
        assert.equal(l.variante.length, V.LIPSESTE[nivel].variante);
        assert.ok(l.lipsa >= 0 && l.lipsa < l.poze.length);
        assert.equal(l.variante[l.corect].emoji, l.poze[l.lipsa].emoji, 'răspunsul bun e imaginea care lipsește');
        const pe = new Set(l.poze.map((x) => x.emoji));
        assert.equal(pe.size, l.poze.length, 'imagini diferite pe ecran');
        assert.equal(new Set(l.variante.map((x) => x.emoji)).size, l.variante.length, 'variante diferite');
        assert.ok(l.variante.every((v, j) => j === l.corect || !pe.has(v.emoji)), 'celelalte variante nu erau pe ecran: un singur răspuns bun');

        const c = V.genCate(fond, nivel, r);
        const lim = V.CATE[nivel];
        assert.ok(Number.isInteger(c.n) && c.n >= lim.min && c.n <= lim.max, `${nivel}: ${c.n}`);
        assert.ok(c.n >= 1 && c.n <= (nivel === 'mare' ? 10 : 5), `${nivel}: ${c.n} în 1–5 (1–10 la mare)`);
        assert.ok(c.total > c.n && c.total <= 13, 'mai multe pe masă decât se cer');
        assert.ok(c.obiect.emoji);

        const m = V.genMulte(fond, nivel, r);
        const lm = V.MULTE[nivel];
        const [a, b] = m.grupuri.map((g) => g.n);
        assert.ok(a !== b && Math.abs(a - b) >= lm.dif, `${a} / ${b}`);
        assert.ok([a, b].every((x) => x >= lm.min && x <= lm.max && x >= 1 && x <= 10));
        const asteptat = m.putine ? (a < b ? 0 : 1) : (a > b ? 0 : 1);
        assert.equal(m.corect, asteptat);
        if (nivel === 'mica') assert.equal(m.putine, false, 'la mică doar „mai multe”');
        assert.match(m.intrebare, m.putine ? /mai puține\?$/ : /mai multe\?$/);
      }
    }
  }
  // „mai puține” apare la mijlocie și mare
  const fond = V.fondSaptamana(null);
  assert.ok(Array.from({ length: 30 }, (_, k) => V.genMulte(fond, 'mare', rnd(k + 3)).putine).includes(true));
  assert.ok(V.genLipseste([], 'mare').poze.length === 7, 'fără date: imaginile de rezervă');
});

test('🔊 al cui e sunetul: doar sunete care există, imagini potrivite, 3 variante', async () => {
  const V = await v3();
  assert.ok(V.SUNETE.length >= 20);
  assert.equal(new Set(V.SUNETE.map((x) => x.id)).size, V.SUNETE.length);
  assert.equal(new Set(V.SUNETE.map((x) => x.emoji)).size, V.SUNETE.length, 'fiecare sunet are imaginea lui');
  assert.equal(new Set(V.SUNETE.map((x) => x.src)).size, V.SUNETE.length, 'fiecare sunet are fișierul lui');
  // aceeași mărime nu înseamnă același sunet (cele 6 din animale/ au toate 36.621 de octeți: 3 s la 96 kb/s): conținutul diferă
  const amprente = V.SUNETE.map((x) => require('node:crypto').createHash('sha1').update(fs.readFileSync(path.join(PUBLIC, x.src))).digest('hex'));
  assert.equal(new Set(amprente).size, V.SUNETE.length, 'niciun fișier nu e copia altuia');
  for (const x of V.SUNETE) {
    assert.match(x.src, /^\/audio\/sunete\/[a-z/-]+\.mp3$/);
    assert.ok(fs.existsSync(path.join(PUBLIC, x.src)), `${x.src} există`);
    assert.ok(fs.statSync(path.join(PUBLIC, x.src)).size > 1000, `${x.src} nu e gol`);
    // numele din fișier se potrivește cu imaginea (de exemplu „vaca.mp3” → 🐮 vaca)
    const fisier = path.basename(x.src, '.mp3').split('-')[0];
    const fara = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    assert.ok(fara(x.nume).startsWith(fisier.slice(0, 4)) || fara(x.id).startsWith(fisier.slice(0, 4)), `${x.src} ↔ ${x.emoji} ${x.nume}`);
  }
  // sunetele folosite și de alte jocuri: aceleași fișiere și aceleași imagini
  const joaca = fs.readFileSync(path.join(PUBLIC, 'js', 'mici', 'date.mjs'), 'utf8');
  for (const id of ['pisica', 'caine', 'vaca', 'rata']) assert.ok(joaca.includes(`/audio/sunete/animale/${id}.mp3`));
  const { TEME } = await toate();
  for (const nivel of NIVELURI) {
    for (const s of Object.values(TEME).flat()) {
      const q = V.genSunet(nivel, rnd(s.length * 3), s);
      assert.equal(q.variante.length, 3);
      assert.equal(new Set(q.variante.map((v) => v.emoji)).size, 3);
      assert.equal(q.variante[q.corect].id, q.sunet.id);
      if (nivel === 'mica') assert.ok(q.variante.every((v, j) => j === q.corect || v.grup !== q.sunet.grup), 'la mică, celelalte sunt din alte grupe');
    }
  }
  // într-o rundă, sunetul nu se repetă
  const runda = V.rundaV3('sunet', 'mare', { saptamana: 'muzica' }, rnd(5));
  assert.equal(new Set(runda.map((q) => q.sunet.id)).size, runda.length);
});

test('🤔 ce facem când…: 3 variante cu discuție, cel puțin una blândă, fără „greșit”', async () => {
  const V = await v3();
  assert.ok(V.SITUATII.length >= 12);
  assert.equal(new Set(V.SITUATII.map((s) => s.id)).size, V.SITUATII.length);
  for (const s of V.SITUATII) {
    assert.ok(s.text && /[.!?]$/.test(s.text) && s.emoji && s.nota, s.id);
    assert.equal(s.variante.length, 3, s.id);
    assert.ok(s.variante.some((v) => v.bland), `${s.id}: o variantă blândă`);
    assert.ok(s.variante.some((v) => !v.bland), `${s.id}: și una de discutat`);
    for (const v of s.variante) assert.ok(v.emoji && v.nume && v.discutie && /[.!?”]$/.test(v.discutie), `${s.id}: ${v.nume}`);
    assert.equal(new Set(s.variante.map((v) => v.emoji)).size, 3, `${s.id}: imagini diferite`);
  }
  const ecran = fs.readFileSync(path.join(CENTRU, 'joc-grupa-v3-ecran.js'), 'utf8');
  const cf = ecran.slice(ecran.indexOf('function ceFacem'), ecran.indexOf('const ECRANE'));
  assert.ok(!/scutura|Mai încercăm/.test(cf), 'nicio variantă nu e marcată „greșit”');
  const r = V.rundaV3('cefacem', 'mijlocie', { saptamana: 'emotiile' }, rnd(2));
  assert.equal(new Set(r.map((q) => q.id)).size, r.length, 'fără repetări în rundă');
});

test('🎲 v3 în runda zilei: două jocuri pe zi, toate șase pe săptămână, la fiecare grupă', async () => {
  const V = await v3();
  const J = await reguli();
  const { jocul } = await toate();
  for (const nivel of NIVELURI) {
    const saptamana = V.PROGRAM_V3[nivel].flat();
    assert.deepEqual([...new Set(saptamana)].sort(), [...V.FELURI_V3].sort(), `${nivel}: toate șase în săptămână`);
    assert.ok(V.PROGRAM_V3[nivel].every(([a, b]) => a !== b));
  }
  for (const s of ['corpul-meu', 'ferma', 'muzica', 'transport', 'emotiile', 'scoala']) {
    const { zile, noi } = await jocul(s);
    const fond = V.fondSaptamana(noi);
    for (const nivel of NIVELURI) {
      const vazute = new Set();
      for (const [z, zi] of zile.entries()) {
        for (const lungime of ['scurt', 'lung']) {
          const l = J.pregateste(zi, nivel, noi.zile[z], lungime, z + 1, { fond, saptamana: s });
          const noiV3 = l.filter((q) => q.v3);
          assert.deepEqual(noiV3.map((q) => q.fel), V.jocuriV3Azi(nivel, z + 1), `${s}/${z + 1} ${nivel} ${lungime}`);
          noiV3.forEach((q) => vazute.add(q.fel));
          assert.equal(l.at(-1).fel, 'misca');
          if (lungime === 'scurt') assert.equal(l.length, 8);
          for (const q of noiV3) {
            assert.ok(q.eticheta && q.intrebare, q.fel);
            if (q.fel === 'labirint') assert.deepEqual([q.col, q.rand], [V.LABIRINT[nivel].col, V.LABIRINT[nivel].rand]);
          }
        }
      }
      assert.equal(vazute.size, 6, `${s} ${nivel}: toate cele 6 jocuri v3 în săptămână`);
    }
  }
  // runda dintr-un singur fel, aleasă de educatoare
  for (const fel of V.FELURI_V3) {
    const r = V.rundaV3(fel, 'mare', { fond: [], saptamana: 'ferma', zi: 2 });
    assert.equal(r.length, fel === 'labirint' || fel === 'cefacem' ? 3 : 4);
    assert.ok(r.every((q) => q.fel === fel && q.v3));
  }
});

test('🐸 Mișcă-te ca… și 🗿 Statuile: la orice grupă („Azi la grupă” sau „🤸 Pauză de mișcare”) și la after-school, date fără importuri din conținutul pentru copii', async () => {
  const V = await v3();
  for (const nivel of NIVELURI) {
    const r = V.rundaMiscariGrupa(nivel, rnd(9));
    assert.equal(r.length, 6);
    assert.equal(new Set(r.map((m) => m.id)).size, 6);
    if (nivel === 'mica') assert.ok(r.every((m) => m.nivel === 'mica'));
    const st = V.setariStatuiGrupa(nivel);
    assert.ok(st.opriri >= 4 && st.dans[0] < st.dans[1] && st.statuie >= 3);
  }
  for (const m of V.MISCARI_GRUPA) {
    assert.ok(m.text && m.emoji && m.anim && m.ritm > 0, m.id);
    if (m.sunet) assert.ok(fs.existsSync(path.join(PUBLIC, m.sunet)), m.sunet);
  }
  const portal = fs.readFileSync(path.join(CENTRU, 'portal.js'), 'utf8');
  assert.match(portal, /'🐸 Mișcă-te ca…'/); assert.match(portal, /'🗿 Statuile'/);
  assert.match(portal, /import\('\.\/miscare-grupa\.js'\)/, 'se încarcă la nevoie');
  // la orice grupă (Flavian, 29.12.2026): „🤸 Pauză de mișcare” e pusă înainte de plan (și rămâne dacă planul nu vine);
  // la after-school, în „🎲 După teme”, pentru școlari (fără nivelurile grădiniței)
  assert.match(portal, /pune\(aziLaGrupa, h\('span', \{\}, h\('b', \{\}, '🤸 Pauză de mișcare'\)\), \.\.\.misca\(\)\);\n  const dimineata/);
  assert.match(portal, /butoaneMiscare\('', true\)/);
  assert.match(fs.readFileSync(path.join(CENTRU, 'miscare-grupa.js'), 'utf8'), /scolari \? 'mare'/);
  for (const f of ['miscare-grupa.js', 'joc-grupa-v3.mjs', 'joc-grupa-v3-ecran.js']) {
    const s = fs.readFileSync(path.join(CENTRU, f), 'utf8');
    assert.ok(!/continut\//.test(s.replace(/^\s*\/\/.*$/gm, '')), `${f} nu încarcă public/js/mici/continut/`);
    assert.ok(!/speechSynthesis|SpeechSynthesisUtterance/.test(s), `${f}: fără voce generată`);
    assert.ok(!/[şţŞŢ]/.test(s), `${f}: diacritice cu virgulă`);
    if (f === 'joc-grupa-v3-ecran.js') assert.ok(!/setTimeout|setInterval/.test(s), 'jocurile noi n-au cronometru: copiii au cât timp le trebuie');
  }
  // jocul se încarcă tot la nevoie: portalul nu importă static modulele noi
  assert.ok(!/^import .*(joc-grupa|miscare-grupa)/m.test(portal));
});

test('🎲 v3: textele fără sedilă și fără cuvinte interzise', async () => {
  const V = await v3();
  const text = JSON.stringify([V.SITUATII, V.SUNETE, V.DRUMURI, V.MISCARI_GRUPA, V.ETICHETE_V3]);
  assert.ok(!/[şţŞŢ]/.test(text));
  const fara = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  assert.ok(!/\b(sange|moarte|mort|ucide|omoara|arma|lovim|bataie|bani|premium|cumpar\w*|clasament|cel mai rapid)\b/.test(fara), fara.match(/\b(sange|moarte|mort|ucide|omoara|arma|lovim|bataie|bani|premium|cumpar\w*|clasament|cel mai rapid)\b/)?.[0]);
});
