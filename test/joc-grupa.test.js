'use strict';
// 🎲 Jocul grupei (grădinița): 36 de săptămâni × 5 zile × 8 întrebări, pe aceleași subiecte ca „Ideea zilei”, pentru
// videoproiector; educatoarea citește, copiii ating imaginile, arată 👍/👎 sau fac o mișcare.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const DIR = path.join(__dirname, '..', 'public', 'js', 'mici', 'continut');
const imp = (f) => import(path.join(DIR, f));
const fara = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const INTERZIS = /\b(sange|sangele|moarte|mort|moarta|murit|mor|ucide|omoara|arma|pistol|monstr\w*|vrajitoare|bani|banut\w*|premium|cumpar\w*|prada|vaneaza|sacrific\w*)\b/;
const ORDINEA = ['alege', 'alege', 'alege', 'alege', 'adevarat', 'alege', 'numara', 'misca'];
const NIVEL_ALEGE = [1, 1, 2, 2, null, 3];
const grafeme = (s) => [...new Intl.Segmenter('ro', { granularity: 'grapheme' }).segment(s)].map((x) => x.segment);

test('🎲 jocul grupei: 36 de săptămâni, 5 zile × 8 întrebări, în forma cerută', async () => {
  const { TEME, temaDe, jocul } = await imp('jocuri-grupa-toate.mjs');
  const { saptamani } = await imp('ideea-zilei-toate.mjs');
  const S = await saptamani();
  const toate = Object.values(TEME).flat();
  assert.equal(toate.length, 36);
  assert.deepEqual([...toate].sort(), S.map((s) => s.id).sort(), 'aceleași 36 de săptămâni ca „Ideea zilei”');
  let n = 0;
  for (const [tema, sapt] of Object.entries(TEME)) {
    const { JOCURI } = await imp(`jocuri-grupa-${tema}.mjs`);
    assert.deepEqual(Object.keys(JOCURI).sort(), [...sapt].sort(), `${tema}: săptămânile temei`);
    const text = JSON.stringify(JOCURI);
    assert.ok(!/[şţŞŢ]/.test(text), `${tema}: diacritice cu virgulă`);
    assert.ok(!INTERZIS.test(fara(text)), `${tema}: cuvânt interzis: ${fara(text).match(INTERZIS)?.[0]}`);
    for (const s of sapt) {
      assert.equal(temaDe(s), tema);
      assert.equal(JOCURI[s].length, 5, `${s}: 5 zile`);
      const corecte = [];
      JOCURI[s].forEach((zi, z) => {
        assert.deepEqual(zi.map((q) => q.fel), ORDINEA, `${s}/${z + 1}: ordinea întrebărilor`);
        zi.forEach((q, k) => {
          const unde = `${s}/${z + 1}#${k + 1}`;
          n += 1;
          if (q.fel === 'alege') {
            assert.equal(q.nivel, NIVEL_ALEGE[k], `${unde}: nivelul`);
            const max = q.nivel === 1 ? 2 : q.nivel === 2 ? 3 : 4;
            assert.ok(q.intrebare && q.indiciu, `${unde}: întrebarea și indiciul`);
            assert.ok(q.variante.length >= 2 && q.variante.length <= max && (q.nivel !== 2 || q.variante.length === 3), `${unde}: ${q.variante.length} variante`);
            assert.ok(q.variante.every((v) => v.emoji && v.nume), `${unde}: imagine și nume`);
            assert.equal(new Set(q.variante.map((v) => v.nume)).size, q.variante.length, `${unde}: variante diferite`);
            assert.ok(Number.isInteger(q.corect) && q.corect >= 0 && q.corect < q.variante.length, `${unde}: răspunsul bun`);
            corecte.push(q.corect);
          } else if (q.fel === 'adevarat') {
            assert.ok(q.afirmatie && typeof q.corect === 'boolean' && q.indiciu, unde);
          } else if (q.fel === 'numara') {
            assert.ok(q.intrebare && Number.isInteger(q.raspuns) && q.raspuns >= 1 && q.raspuns <= 10, unde);
            const g = grafeme(q.arata.replace(/\s/g, ''));
            assert.equal(g.length, q.raspuns, `${unde}: ${q.arata} are ${g.length}, nu ${q.raspuns}`);
            assert.equal(new Set(g).size, 1, `${unde}: aceeași imagine`);
          } else {
            assert.ok(q.text && q.emoji, `${unde}: mișcarea`);
          }
        });
      });
      assert.ok(new Set(corecte).size >= 2, `${s}: răspunsul bun nu stă mereu pe același loc`);
    }
  }
  assert.equal(n, 36 * 5 * 8);
  const j = await jocul('corpul-meu');
  assert.ok(j.titlu && j.zile.length === 5);
  assert.deepEqual(await jocul('nu-exista'), {});
});

test('🎲 jocul grupei: pe ecran (portal, „Arată copiilor”, manualul)', () => {
  // „🗓️ Anul grupei” e în an-grupa.js (încărcat la nevoie din portal.js)
  const portal = ['portal.js', 'an-grupa.js'].map((f) => fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'centru', f), 'utf8')).join('\n');
  const arata = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'centru', 'arata.js'), 'utf8');
  const joc = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'centru', 'joc-grupa.js'), 'utf8');
  assert.ok((portal.match(/🎲 Jocul grupei/g) || []).length >= 3, 'în „Azi la grupă”, în programul săptămânii și în „Anul grupei”');
  assert.match(arata, /🎲 Jocul zilei/);
  for (const t of ['👫 Toată grupa', '✓ Au răspuns bine', '👁 Arată răspunsul', '🔁 Încă o dată', 'Pauză de mișcare']) assert.ok(joc.includes(t), t);
  const manual = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'manual', 'art-gradinita.js'), 'utf8');
  assert.match(manual, /id: 'gradinita-jocul-grupei'/);
});

// 🎲 Jocul grupei v2: în fiecare zi „Ordonează povestea”, „Sortează”, „Continuă modelul”; pe săptămână „🃏 Memorie”
const EMOJI = /\p{Extended_Pictographic}|\p{Regional_Indicator}|[\u0023-\u0039]\uFE0F?\u20E3/u;
// imagini apărute după Unicode 13 (2020): pe calculatoarele mai vechi de la grupă (Windows 10) apar ca pătrățele
const PREA_NOI = /[\u{1F6DD}-\u{1F6DF}\u{1F7F0}\u{1F979}\u{1FA7B}-\u{1FA7F}\u{1FAA9}-\u{1FAAF}\u{1FAB7}-\u{1FABF}\u{1FAC3}-\u{1FACF}\u{1FAD7}-\u{1FADF}\u{1FAE0}-\u{1FAFF}]/u;
const bucata = (s, unde) => {
  assert.equal(typeof s, 'string', unde);
  const k = s.indexOf(' ');
  const emoji = s.slice(0, k);
  const nume = s.slice(k + 1);
  assert.ok(k > 0 && EMOJI.test(emoji) && !/[a-zăâîșț]/i.test(emoji), `${unde}: „${s}” începe cu o imagine`);
  assert.ok(!PREA_NOI.test(emoji), `${unde}: „${emoji}” e prea nouă pentru calculatoarele vechi`);
  assert.ok(nume.trim().length >= 1 && nume === nume.trim(), `${unde}: „${s}” are nume`);
  return { emoji, nume };
};
const diferite = (lista, unde) => {
  assert.equal(new Set(lista.map((x) => x.emoji)).size, lista.length, `${unde}: imagini diferite (${lista.map((x) => x.emoji).join(' ')})`);
  assert.equal(new Set(lista.map((x) => x.nume)).size, lista.length, `${unde}: nume diferite`);
};

test('🎲 jocul grupei v2: ordonează, sortează și modelul în fiecare zi, memoria pe săptămână', async () => {
  const { TEME } = await imp('jocuri-grupa-toate.mjs');
  const n = { ordoneaza: 0, sorteaza: 0, model: 0, memorie: 0, trei: 0 };
  for (const [tema, sapt] of Object.entries(TEME)) {
    const { NOI } = await imp(`jocuri-grupa-noi-${tema}.mjs`);
    assert.deepEqual(Object.keys(NOI).sort(), [...sapt].sort(), `${tema}: săptămânile temei`);
    const text = JSON.stringify(NOI);
    assert.ok(!/[şţŞŢ]/.test(text), `${tema}: diacritice cu virgulă`);
    assert.ok(!INTERZIS.test(fara(text)), `${tema}: cuvânt interzis: ${fara(text).match(INTERZIS)?.[0]}`);
    for (const s of sapt) {
      const w = NOI[s];
      for (const k of ['ordoneaza', 'sorteaza', 'model']) assert.equal(w[k]?.length, 5, `${s}: ${k} în toate cele 5 zile`);
      w.ordoneaza.forEach((q, z) => {
        const unde = `${s}/${z + 1} ordonează`;
        assert.ok(q.intrebare && /[?!:]$/.test(q.intrebare), `${unde}: întrebarea`);
        assert.equal(q.pasi.length, 4, `${unde}: 4 cartonașe`);
        const p = q.pasi.map((x, i) => bucata(x, `${unde}#${i + 1}`));
        diferite(p, unde);
        assert.ok(p.every((x) => /[.!?”]$/.test(x.nume) && x.nume.length <= 48), `${unde}: propoziții scurte, cu punct`);
        assert.ok(q.mica === undefined || [0, 1, 2, 3].includes(q.mica), `${unde}: pasul lipsă la grupa mică`);
        n.ordoneaza += 1;
      });
      w.sorteaza.forEach((q, z) => {
        const unde = `${s}/${z + 1} sortează`;
        assert.ok(q.intrebare && /[?!:]$/.test(q.intrebare), `${unde}: întrebarea`);
        assert.ok([2, 3].includes(q.cosuri.length), `${unde}: 2 sau 3 coșuri`);
        const cosuri = q.cosuri.map((c, i) => bucata(c[0], `${unde} coșul ${i + 1}`));
        const obiecte = q.cosuri.flatMap((c, i) => c.slice(1).map((o, j) => bucata(o, `${unde} coșul ${i + 1}#${j + 1}`)));
        diferite([...cosuri, ...obiecte], unde);
        q.cosuri.forEach((c, i) => {
          const cate = c.length - 1;
          if (i < 2) assert.ok(cate >= 3 && cate <= 4, `${unde}: coșul ${i + 1} are ${cate} imagini (3–4)`);
          else assert.ok(cate >= 2 && cate <= 3, `${unde}: al treilea coș are ${cate} imagini (2–3)`);
        });
        if (q.cosuri.length === 3) n.trei += 1;
        n.sorteaza += 1;
      });
      assert.ok(w.sorteaza.some((q) => q.cosuri.length === 3), `${s}: o sortare cu trei coșuri pentru grupa mare`);
      w.model.forEach((m, z) => {
        assert.equal(m.length, 3, `${s}/${z + 1} model: A, B, C`);
        diferite(m.map((x, i) => bucata(x, `${s}/${z + 1} model#${i + 1}`)), `${s}/${z + 1} model`);
        n.model += 1;
      });
      assert.equal(w.memorie.length, 6, `${s}: 6 perechi de memorie`);
      diferite(w.memorie.map((x, i) => bucata(x, `${s} memorie#${i + 1}`)), `${s} memorie`);
      n.memorie += 1;
    }
  }
  assert.deepEqual(n, { ordoneaza: 180, sorteaza: 180, model: 180, memorie: 36, trei: n.trei });
  assert.ok(n.trei >= 36, `${n.trei} sortări cu trei coșuri`);
});

test('🎲 jocul grupei v2: pe niveluri (mică mai simplă), scurt și lung, răspunsuri valide', async () => {
  const { jocul } = await imp('jocuri-grupa-toate.mjs');
  const J = await import(path.join(__dirname, '..', 'public', 'js', 'centru', 'joc-grupa-reguli.mjs')); // regulile, fără ecran
  for (const s of ['corpul-meu', 'toamna', 'ferma', 'transport', 'emotiile', 'scoala']) {
    const { zile, noi } = await jocul(s);
    assert.equal(noi.zile.length, 5);
    for (const [z, zi] of zile.entries()) {
      for (const nivel of ['mica', 'mijlocie', 'mare']) {
        const lung = J.pregateste(zi, nivel, noi.zile[z], 'lung', z + 1);
        const scurt = J.pregateste(zi, nivel, noi.zile[z], 'scurt', z + 1);
        assert.equal(scurt.length, 8, `${s}/${z + 1} ${nivel}: scurt = 8`);
        // 8 întrebări + ordonează, sortează, modelul + cele două jocuri v3 ale zilei (test/joc-grupa-v3.test.js)
        assert.equal(lung.length, nivel === 'mica' ? 13 - zi.filter((q) => q.nivel >= 3).length : 13, `${s}/${z + 1} ${nivel}: lung`);
        assert.equal(scurt.filter((q) => q.v3).length, 2, 'două jocuri v3 și la „scurt”');
        for (const fel of ['ordoneaza', 'sorteaza', 'model']) assert.equal(lung.filter((q) => q.fel === fel).length, 1, `${fel} o dată`);
        assert.equal(lung.at(-1).fel, 'misca', 'mișcarea rămâne la sfârșit');
        const o = lung.find((q) => q.fel === 'ordoneaza');
        assert.equal(o.pasi.length, nivel === 'mica' ? 3 : 4);
        assert.deepEqual([...o.ordine].sort(), o.pasi.map((_, k) => k));
        assert.ok(o.ordine.some((x, k) => x !== k), 'cartonașele nu stau deja în ordine');
        const so = lung.find((q) => q.fel === 'sorteaza');
        assert.equal(so.cosuri.length, nivel === 'mare' ? noi.zile[z].sorteaza.cosuri.length : 2);
        assert.ok(so.obiecte.every((x) => x.cos >= 0 && x.cos < so.cosuri.length && x.emoji));
        assert.ok(so.cosuri.every((c, k) => so.obiecte.some((x) => x.cos === k)), 'fiecare coș primește ceva');
        assert.ok(so.obiecte.length <= 9, `${so.obiecte.length} imagini de sortat`);
        if (nivel === 'mica') assert.equal(so.obiecte.length, 4);
        const m = lung.find((q) => q.fel === 'model');
        assert.equal(m.tip, { mica: 'AB', mijlocie: (z + 1) % 2 ? 'AAB' : 'ABB', mare: 'ABC' }[nivel]);
        assert.equal(m.variante.length, nivel === 'mica' ? 2 : 3);
        const unit = m.sir.slice(0, m.tip.length);
        assert.equal(m.variante[m.corect].emoji, unit[m.sir.length % m.tip.length], 'răspunsul continuă șirul');
        assert.ok(m.sir.length >= m.tip.length * 2, 'cel puțin două modele întregi');
      }
    }
    for (const [nivel, carti] of [['mica', 6], ['mijlocie', 8], ['mare', 12]]) {
      const mem = J.pregatesteMemorie(noi.memorie, nivel);
      assert.equal(mem.carti.length, carti, `memorie ${nivel}`);
      assert.ok(mem.perechi.every((_, k) => mem.carti.filter((x) => x === k).length === 2), 'fiecare carte are pereche');
    }
  }
  // cu două coșuri (mică, mijlocie), întrebarea nu mai numește coșul al treilea („Dimineața, la prânz sau seara?” → „Dimineața sau la prânz?”)
  const { TEME } = await imp('jocuri-grupa-toate.mjs');
  for (const s of Object.values(TEME).flat()) {
    const { noi } = await jocul(s);
    for (const zi of noi.zile.filter((x) => x.sorteaza.cosuri.length === 3)) {
      const q = J.pregatesteNou('sorteaza', zi.sorteaza, 'mica');
      assert.doesNotMatch(q.intrebare, /, .+ sau /, `${s}: „${q.intrebare}” cu două coșuri`);
      if (/ sau /.test(zi.sorteaza.intrebare)) assert.match(q.intrebare, /^\S.* sau .+\?$/);
    }
  }
});

test('🃏 memoria „imagine + umbră” și „mamă + pui”; 🧩 „Ordonează cu 5” la grupa mare, toate cu desene (SARCINI r. 299)', async () => {
  const J = await import(path.join(__dirname, '..', 'public', 'js', 'centru', 'joc-grupa-reguli.mjs'));
  const P = await import(path.join(__dirname, '..', 'public', 'js', 'ilustratii', 'pictograma.mjs'));
  const sapt = ['🐄 vaca', '🐖 porcul', '🐑 oaia', '🐔 găina', '🐴 calul', '🐐 capra'];
  for (const fel of Object.keys(J.FELURI_MEMORIE)) {
    for (const [nivel, n] of [['mica', 3], ['mijlocie', 4], ['mare', 6]]) {
      const m = J.pregatesteMemorie(sapt, nivel, fel);
      assert.equal(m.perechi.length, n);
      assert.equal(m.carti.length, 2 * n);
      // fiecare pereche are o carte „0” și una „1” (imaginea și umbra, mama și puiul)
      for (let p = 0; p < n; p++) assert.deepEqual(m.carti.map((x, k) => [x, m.fete[k]]).filter(([x]) => x === p).map(([, f]) => f).sort(), [0, 1]);
      if (fel === 'pui') assert.ok(m.perechi.every((x) => x.pui && x.pui.nume !== x.nume));
      else assert.ok(m.perechi.every((x) => sapt.includes(`${x.emoji} ${x.nume}`)));
    }
  }
  assert.equal(J.pregatesteMemorie(sapt, 'mare').fel, 'la-fel', 'implicit: două cărți la fel');
  assert.ok(J.MAMA_PUI.length >= 6);
  for (const q of J.ORDONEAZA_5) {
    assert.equal(q.pasi.length, 5, q.intrebare);
    assert.ok(/\?$/.test(q.intrebare));
    for (const p of q.pasi) assert.ok(!INTERZIS.test(fara(p)), p);
  }
  for (const x of [...J.MAMA_PUI.flat(), ...J.ORDONEAZA_5.flatMap((q) => q.pasi)]) {
    const e = J.desparte(x).emoji;
    assert.ok(P.areDesen(e), `${x}: fără desen`);
  }
  const r = J.rundaOrdoneaza5(3);
  assert.equal(r.length, 3);
  assert.equal(new Set(r.map((q) => q.intrebare)).size, 3);
  for (const q of r) {
    assert.equal(q.fel, 'ordoneaza');
    assert.equal(q.pasi.length, 5);
    assert.deepEqual([...q.ordine].sort(), [0, 1, 2, 3, 4]);
    assert.ok(q.ordine.some((x, k) => x !== k), 'cartonașele sunt amestecate');
  }
  const ecran = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'centru', 'joc-grupa.js'), 'utf8');
  assert.match(ecran, /st\.nivel === 'mare' \? h\('button'.*Ordonează cu 5/);
});
