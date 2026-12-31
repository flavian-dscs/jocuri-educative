'use strict';
// 🧸📚 Conținutul pentru cei mici (3–6 ani) și pentru grădiniță (docs/gradinita/continut-plan.md):
// - forma fișierelor: ideea zilei (36 de săptămâni × 5 zile, vinerea recapitulare; câte 6 pe fiecare temă anuală), rutine/emoții/siguranță, povești de 3 și 4 ani,
//   activitățile educatoarei (6 teme × 18), întâlnirea de dimineață și programul pe tot anul (planul educatoarei, zi de zi);
// - lungimile (propoziții scurte la copil, poveștile pe vârstă), răspunsul bun în listă, id-uri unice, ș/ț cu virgulă;
// - fără cuvintele interzise (sânge, moarte, bani, Premium) și fără coduri „oficiale” inventate;
// - ecranul copilului nu citește încă aceste texte (nu au voce înregistrată): doar „Împreună”, în zona părintelui;
// - „💡 Idei de activități” doar la grădiniță, cu filtrele.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.GRADINITA;
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const DIR = path.join(__dirname, '..', 'public', 'js', 'mici', 'continut');
const imp = (f) => import(path.join(DIR, f));
const cuvinte = (s) => String(s).trim().split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
const fara = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const SEDILA = /[şţŞŢ]/;
const INTERZIS_COPIL = /\b(sange|sangele|moarte|mort|moarta|murit|mor|ucide|omoara|arma|pistol|monstr\w*|vrajitoare|bani|banut\w*|premium|cumpar\w*|prada|vaneaza|sacrific\w*|taie gatul)\b/;
const INTERZIS_ADULT = /\b(sange|moarte|ucide|arma|pistol|premium|conform programei)\b/;

function intrebareBuna(q, unde) {
  assert.ok(q && q.intrebare, `${unde}: întrebarea`);
  assert.ok(Array.isArray(q.variante) && q.variante.length >= 2 && q.variante.length <= 3, `${unde}: 2–3 variante`);
  assert.ok(Number.isInteger(q.corect) && q.corect >= 0 && q.corect < q.variante.length, `${unde}: răspunsul bun în listă`);
  for (const v of q.variante) assert.ok(v.emoji && v.nume, `${unde}: fiecare variantă are imagine și nume`);
  assert.equal(new Set(q.variante.map((v) => v.nume)).size, q.variante.length, `${unde}: variante diferite`);
}

// 🧩 cartonașele unei povești: `carti` bucăți, în ordinea întâmplărilor, fiecare cu o imagine și o propoziție scurtă,
// toate diferite, din poveste (măcar un cuvânt comun cu textul)
const EMOJI = /^\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}\p{Emoji_Modifier}]*$/u;
const radacini = (t) => fara(t).split(/[^a-z]+/).filter((w) => w.length >= 4).map((w) => w.slice(0, 4));
function cartonaseBune(p, carti) {
  assert.equal(p.cartonase?.length, carti, `${p.id}: ${carti} cartonașe`);
  const text = new Set(radacini(p.text.join(' ')));
  for (const c of p.cartonase) {
    const k = c.indexOf(' ');
    assert.ok(k > 0 && EMOJI.test(c.slice(0, k)), `${p.id}: „${c}” începe cu o imagine`);
    const t = c.slice(k + 1);
    assert.ok(/^\p{Lu}|^„/u.test(t) && /[.!?”]$/.test(t) && t.length <= 70, `${p.id}: „${c}” e o propoziție scurtă`);
    assert.ok(radacini(t).some((w) => text.has(w)), `${p.id}: „${c}” vine din poveste`);
  }
  assert.equal(new Set(p.cartonase.map((c) => c.split(' ')[0])).size, carti, `${p.id}: imagini diferite pe cartonașe`);
  assert.equal(new Set(p.cartonase).size, carti, `${p.id}: cartonașe diferite`);
}
const seara = (s, unde) => assert.ok(s && s.intreaba && s.sfat, `${unde}: seara, pentru părinte`);

const PILOT = ['corpul-meu', 'familia', 'toamna', 'apa', 'ferma', 'padurea', 'iarna', 'meserii', 'primavara', 'plantele', 'gazele', 'transport', 'cerul'];
const SAPT = [...PILOT, 'la-gradinita', 'emotiile', 'bunatatea', 'casa', 'hrana', 'hainele', 'cresc', 'vremea', 'petrecerea', 'povestile', 'muzica', 'culorile',
  'timpul', 'constructii', 'teatrul', 'exploratori', 'strada', 'oameni-munca', 'natura', 'animale-departe', 'sportul', 'ce-vreau-sa-fiu', 'scoala'];
const ideeaZilei = async () => [1, 2, 3, 4, 5, 6, 7, 8, 9].reduce(async (acc, n) => [...(await acc), ...(await imp(`ideea-zilei-${n}.mjs`)).SAPTAMANI], []);

test('☀️ ideea zilei: 36 de săptămâni (tot anul) pe temele din plan, 5 zile, vinerea recapitulare; propoziții scurte', async () => {
  const S = await ideeaZilei();
  assert.deepEqual(S.map((s) => s.id), SAPT);
  assert.deepEqual(S.map((s) => s.nr), SAPT.map((_, i) => i + 1));
  const ids = new Set();
  const corecte = [];
  for (const s of S) {
    assert.ok(s.titlu && s.emoji && s.tema_anuala && s.pentru_parinte && s.weekend?.cum, `${s.id}: antetul săptămânii`);
    assert.equal(s.zile.length, 5, `${s.id}: 5 zile`);
    for (const z of s.zile) {
      const u = `${s.id}/${z.id}`;
      assert.ok(!ids.has(z.id), `${u}: id unic`);
      ids.add(z.id);
      assert.ok(z.idee && cuvinte(z.idee) <= 14, `${u}: ideea zilei, scurtă (${cuvinte(z.idee)} cuvinte)`);
      seara(z.seara, u);
      if (z.zi === 5) {
        assert.equal(z.recapitulare, true, `${u}: vinerea e recapitulare`);
        assert.equal(z.intrebari.length, 4, `${u}: 4 întrebări`);
        z.intrebari.forEach((q, i) => { intrebareBuna(q, `${u}#${i}`); corecte.push(q.corect); });
        continue;
      }
      const d = z.de_ce;
      assert.ok(d && d.intrebare && d.legatura && d.pauza && d.lumea_reala && d.explicatie?.length >= 3, `${u}: clipul „De ce?” complet`);
      for (const p of d.explicatie) assert.ok(cuvinte(p) <= 16, `${u}: propoziție prea lungă: ${p}`);
      assert.ok(z.mic?.length >= 2, `${u}: varianta de 3 ani`);
      for (const p of z.mic) assert.ok(cuvinte(p) <= 10, `${u}: la 3 ani, propoziții scurte: ${p}`);
      assert.ok(z.miscare, `${u}: mișcarea`);
      intrebareBuna(z.joc, `${u}/joc`);
      intrebareBuna(z.dimineata, `${u}/dimineata`);
      corecte.push(z.joc.corect, z.dimineata.corect);
    }
  }
  assert.equal(ids.size, 180, '36 de săptămâni × 5 zile');
  assert.ok(corecte.filter((c) => c === 0).length < corecte.length * 0.7, 'răspunsul bun nu e mereu primul');
  const text = JSON.stringify(S);
  assert.ok(!SEDILA.test(text), 'ș/ț cu virgulă');
  assert.ok(!INTERZIS_COPIL.test(fara(text)), `cuvânt interzis: ${fara(text).match(INTERZIS_COPIL)?.[0]}`);
});

test('🧼😊🚦 rutine, emoții, siguranță: complete, calme, cu jocul și seara', async () => {
  const { RUTINE, EMOTII, SIGURANTA } = await imp('rutine-emotii-siguranta.mjs');
  assert.ok(RUTINE.length >= 6 && EMOTII.length >= 7 && SIGURANTA.length >= 7);
  const toate = [...RUTINE, ...EMOTII, ...SIGURANTA];
  assert.equal(new Set(toate.map((x) => x.id)).size, toate.length, 'id-uri unice');
  for (const x of toate) {
    assert.ok(x.titlu && x.emoji && x.idee, `${x.id}: titlu, imagine, idee`);
    intrebareBuna(x.joc, x.id);
    seara(x.seara, x.id);
  }
  for (const r of RUTINE) assert.ok(r.pasi.length >= 3 && r.pasi.every((p) => p.emoji && p.text) && r.cantec?.length >= 4, `${r.id}: pașii și cântecul`);
  for (const e of EMOTII) assert.ok(e.recunoastem?.length && e.ce_facem?.every((p) => p.emoji && p.text), `${e.id}: cum o recunoaștem, ce facem`);
  for (const s of SIGURANTA) assert.ok(s.sigur?.length && s.nesigur?.length && s.ce_spun, `${s.id}: sigur / nesigur / ce spune`);
  assert.ok(RUTINE.some((r) => r.id === 'maini'), 'spălatul pe mâini');
  assert.ok(EMOTII.some((e) => Array.isArray(e.respiratie) && e.respiratie.length), 'o respirație de liniștire');
  const text = JSON.stringify(toate);
  assert.ok(!SEDILA.test(text));
  assert.ok(!INTERZIS_COPIL.test(fara(text)), `cuvânt interzis: ${fara(text).match(INTERZIS_COPIL)?.[0]}`);
  const strada = fara(JSON.stringify(SIGURANTA.find((s) => /strad/.test(s.id)) || {}));
  assert.ok(/de mana/.test(strada), 'pe stradă: de mână cu un adult');
});

test('📖 povești noi: 32 la 3 ani (250–450 de cuvinte), 32 la 4 ani (450–700), câte 2+ pe fiecare din cele 13 săptămâni ale pilotului, toate cu cartonașe', async () => {
  for (const [f, varsta, min, max, carti] of [['povesti-3-ani', 3, 250, 450, 3], ['povesti-4-ani', 4, 450, 700, 4]]) {
    const POVESTI = [...(await imp(`${f}.mjs`)).POVESTI, ...(await imp(`${f}-2.mjs`)).POVESTI];
    assert.equal(POVESTI.length, 32, f);
    assert.equal(new Set(POVESTI.map((p) => p.id)).size, 32, `${f}: id-uri unice`);
    for (const p of POVESTI) {
      assert.equal(p.varsta, varsta, p.id);
      assert.ok(p.titlu && p.emoji && p.idee && SAPT.includes(p.saptamana), `${p.id}: antetul`);
      const n = cuvinte(p.text.join(' '));
      assert.ok(n >= min && n <= max, `${p.id}: ${n} cuvinte (${min}–${max})`);
      assert.ok(p.intrebari.length >= 1 && p.intrebari.length <= 2, `${p.id}: 1–2 întrebări`);
      p.intrebari.forEach((q, i) => intrebareBuna(q, `${p.id}#${i}`));
      cartonaseBune(p, carti); // 🧩 adăugate pe 29.12.2026: „📖 Povestea săptămânii” merge tot anul
    }
    for (const s of PILOT) assert.ok(POVESTI.filter((p) => p.saptamana === s).length >= 2, `${f}: săptămâna ${s}`);
    const text = JSON.stringify(POVESTI);
    assert.ok(!SEDILA.test(text), f);
    assert.ok(!INTERZIS_COPIL.test(fara(text)), `${f}: cuvânt interzis: ${fara(text).match(INTERZIS_COPIL)?.[0]}`);
  }
});

// 📖 G1: săptămânile 14–36 au câte 5 povești pe vârstă (Flavian, 29.12.2026: „MAI MULTE, cel puțin 5”): seria 3 (una pe
// vârstă, povestea de luni) și seriile 4 (14–25) și 5 (26–36), câte 4 pe vârstă. Aici sunt toate verificările lor
// (au fost în test/p3a, p3b, p4a, p4b-povesti.test.js).
const S4 = SAPT.slice(13, 25);
const S5 = SAPT.slice(25);
const SERII_G1 = [
  // [fișier, vârsta, cuvinte min–max, cartonașe, săptămânile, povești pe săptămână, prefixul id-ului]
  ['povesti-3-ani-3', 3, 250, 450, 3, [...S4, ...S5], 1, /^[a-z0-9-]+$/],
  ['povesti-4-ani-3', 4, 450, 700, 4, [...S4, ...S5], 1, /^[a-z0-9-]+$/],
  ['povesti-3-ani-4', 3, 250, 330, 3, S4, 4, /^p3s4-[a-z0-9-]+$/],
  ['povesti-3-ani-5', 3, 250, 330, 3, S5, 4, /^p3s5-[a-z0-9-]+$/],
  ['povesti-4-ani-4', 4, 450, 560, 4, S4, 4, /^p4s4-[a-z0-9-]+$/],
  ['povesti-4-ani-5', 4, 450, 560, 4, S5, 4, /^p4s5-[a-z0-9-]+$/],
];
// cuvintele interzise în poveștile seriilor 4 și 5 (în plus față de INTERZIS_COPIL): foc, medicamente, răniri, accidente, „mâncat de lup”
const INTERZIS_POVESTI = /\b(ucis\w*|moare|sangera\w*|ranit\w*|raneste|accident\w*|pastil\w*|medicament\w*|injectie|foc|focul|flacar\w*|incendiu|chibrit\w*|bricheta|mancat de lup|l-a mancat|i-a mancat)\b/;
const RELIGIOS = /craciun|paste(le|lui)?\b|biseric|rugaciun|\bdumnezeu|\bingeri?\b|\bsfant|mos craciun/;
// basmele populare repovestite: fiecare cel mult o dată pe vârstă (căsuța animalelor, napul / ridichea, mănușa, ...)
const BASME = [/casut/, /\bnap|ridiche/, /manus/, /turtit/, /supa din piatra/, /vantul si soarele/];

test('📖 G1: săptămânile 14–36 au câte 5 povești pe vârstă (seria 3 + seriile 4 și 5), toate cu cartonașe', async () => {
  const { saptamani } = await imp('ideea-zilei-toate.mjs');
  const S = await saptamani();
  assert.deepEqual(S.slice(13).map((s) => s.id), [...S4, ...S5], 'săptămânile 14–36 din „Ideea zilei”');
  const idei = new Map(S.map((s) => [s.id, s.zile.map((z) => z.idee)]));
  const toatePovestile = [];
  for (const [f, varsta, min, max, carti, saptamani14, pe, prefix] of SERII_G1) {
    const { POVESTI } = await imp(`${f}.mjs`);
    assert.deepEqual(POVESTI.map((p) => p.saptamana), saptamani14.flatMap((s) => Array(pe).fill(s)), `${f}: câte ${pe} pe săptămână, în ordinea anului`);
    for (const p of POVESTI) {
      assert.equal(p.varsta, varsta, p.id);
      assert.ok(prefix.test(p.id) && p.titlu && EMOJI.test(p.emoji) && p.idee, `${p.id}: antetul`);
      assert.ok(Array.isArray(p.text) && p.text.length >= 8 && p.text.every((t) => typeof t === 'string' && t.trim()), `${p.id}: textul, în paragrafe`);
      const n = cuvinte(p.text.join(' '));
      assert.ok(n >= min && n <= max, `${p.id}: ${n} cuvinte (${min}–${max})`);
      assert.ok(p.intrebari.length >= 1 && p.intrebari.length <= 2, `${p.id}: 1–2 întrebări`);
      p.intrebari.forEach((q, i) => intrebareBuna(q, `${p.id}#${i}`));
      cartonaseBune(p, carti);
      assert.ok(!p.text.join(' ').includes('"'), `${p.id}: ghilimele românești „…”`);
      for (const t of p.text) assert.equal((t.match(/„/g) || []).length, (t.match(/”/g) || []).length, `${p.id}: ghilimele pereche în „${t.slice(0, 40)}…”`);
      if (p.sursa) assert.match(p.sursa, /^(basm popular|fabulă veche) \(repovestit[ă]?\)$/, `${p.id}: de unde e povestea`);
    }
    if (f === 'povesti-3-ani-5') {
      // la 3 ani: o formulă (3 cuvinte la rând) care revine de cel puțin 3 ori
      for (const p of POVESTI) {
        const w = fara(p.text.join(' ')).split(/[^a-z0-9-]+/).filter(Boolean);
        const fraze = new Map();
        for (let i = 0; i + 2 < w.length; i++) { const k = w.slice(i, i + 3).join(' '); fraze.set(k, (fraze.get(k) || 0) + 1); }
        assert.ok([...fraze.values()].some((c) => c >= 3), `${p.id}: o formulă care revine de 3 ori`);
      }
    }
    if (f === 'povesti-4-ani-4') for (const p of POVESTI) assert.ok(idei.get(p.saptamana).includes(p.idee), `${p.id}: ideea e una din ideile zilelor săptămânii`);
    if (pe > 1) {
      // în seriile noi, răspunsul bun nu stă mereu pe primul loc (acasă variantele nu se amestecă)
      const corecte = POVESTI.flatMap((p) => p.intrebari.map((q) => q.corect));
      assert.ok(corecte.filter((c) => c === 0).length < corecte.length * 0.7, `${f}: răspunsul bun e amestecat`);
    }
    const tot = fara(JSON.stringify(POVESTI));
    assert.ok(!SEDILA.test(JSON.stringify(POVESTI)), `${f}: ș/ț cu virgulă`);
    assert.ok(!INTERZIS_COPIL.test(tot), `${f}: cuvânt interzis: ${tot.match(INTERZIS_COPIL)?.[0]}`);
    // seria 3 are o poveste de siguranță acasă („Prizele, aragazul și medicamentele nu se ating”); seriile noi nu
    if (pe > 1) assert.ok(!INTERZIS_POVESTI.test(tot), `${f}: cuvânt interzis: ${tot.match(INTERZIS_POVESTI)?.[0]}`);
    assert.ok(!RELIGIOS.test(tot), `${f}: fără sărbători religioase: ${tot.match(RELIGIOS)?.[0]}`);
    assert.ok(!/\b(cnp|adresa ta|data nasterii|poza de bebelus)\b/.test(tot), `${f}: fără date personale`);
    toatePovestile.push(...POVESTI);
  }
  // pe fiecare săptămână 14–36 și vârstă: 5 povești, cu titluri și imagini diferite, cel mult un basm repovestit
  for (const s of [...S4, ...S5]) for (const v of [3, 4]) {
    const l = toatePovestile.filter((p) => p.saptamana === s && p.varsta === v);
    assert.equal(l.length, 5, `${s}/${v} ani: 5 povești`);
    assert.equal(new Set(l.map((p) => p.emoji)).size, 5, `${s}/${v} ani: imagini diferite`);
    assert.ok(l.filter((p) => p.sursa).length <= 1, `${s}/${v} ani: cel mult un basm repovestit`);
  }
  // fiecare basm popular, cel mult o dată pe vârstă, în tot anul
  for (const v of [3, 4]) {
    const basme = toatePovestile.filter((p) => p.sursa && p.varsta === v).map((p) => fara(p.titlu));
    for (const b of BASME) assert.ok(basme.filter((t) => b.test(t)).length <= 1, `${v} ani: basmul ${b} o singură dată (${basme.join(', ')})`);
  }
  // id-uri și titluri unice în toate fișierele cu povești (toate seriile, 3 și 4 ani)
  const fisiere = fs.readdirSync(DIR).filter((f) => /^povesti-[34]-ani.*\.mjs$/.test(f));
  assert.equal(fisiere.length, 10, 'cinci serii la 3 ani și cinci la 4 ani');
  const T0 = (await Promise.all(fisiere.map((f) => imp(f)))).flatMap((m) => m.POVESTI);
  const dubla = (l) => l.filter((x, i) => l.indexOf(x) !== i);
  assert.deepEqual(dubla(T0.map((p) => p.id)), [], 'id-uri unice în toate seriile');
  assert.deepEqual(dubla(T0.map((p) => fara(p.titlu))), [], 'titluri unice în toate seriile');
  // indexul: toate cele 36 de săptămâni, id-uri unice în toate seriile, povestea potrivită grupei
  const { toate, aleSaptamanii, pentruGrupa, aZilei, zileleLui } = await imp('povesti-toate.mjs');
  const T = (await toate()).filter((p) => p.varsta <= 4); // cele de 5 și 6 ani: test/povesti-5-6.test.js
  assert.equal(T.length, 32 + 32 + 46 + 4 * 46, `${T.length} povești`); // seriile 1–2, seria 3, seriile 4–5 (câte 4 × 23 × 2)
  assert.equal((await toate()).length, T.length + 72, 'și cele 36 + 36 de la 5 și 6 ani');
  assert.deepEqual((await toate(3)).map((p) => p.id), T.filter((p) => p.varsta === 3).map((p) => p.id), 'doar cele de 3 ani (Împreună)');
  assert.equal((await toate(4)).length, T.length / 2, 'doar cele de 4 ani');
  assert.equal(new Set(T.map((p) => p.id)).size, T.length, 'id-uri unice în toate seriile');
  assert.ok(T.every((p) => p.cartonase?.length === (p.varsta === 3 ? 3 : 4)), 'toate poveștile au cartonașe: 3 la 3 ani, 4 la 4 ani');
  // pe fiecare săptămână: 2+ povești (oricâte pe vârstă); povestea zilei e a vârstei grupei și se ia pe rând, după zi
  for (const s of SAPT) {
    const l = await aleSaptamanii(s);
    assert.ok(l.length >= 2 && l.some((p) => p.varsta === 3) && l.some((p) => p.varsta === 4), `săptămâna ${s}: 2+ povești, la 3 și la 4 ani`);
    assert.deepEqual(l.map((p) => p.varsta), [...l.map((p) => p.varsta)].sort(), `săptămâna ${s}: întâi cele de 3 ani`);
    for (const [nivel, v] of [['mica', 3], ['mijlocie', 4]]) { // grupa mare (5, 6, apoi 4 ani): test/povesti-5-6.test.js
      const ale = l.filter((p) => p.varsta === v);
      const pe5 = [1, 2, 3, 4, 5].map((zi) => pentruGrupa(l, nivel, zi));
      assert.ok(pe5.every((p) => p.varsta === v), `${s}/${nivel}: povestea vârstei grupei`);
      assert.equal(new Set(pe5).size, Math.min(5, ale.length), `${s}/${nivel}: zilele iau pe rând poveștile vârstei`);
      assert.equal(pentruGrupa(l, nivel), pe5[0], `${s}/${nivel}: fără zi, luni`);
      for (const p of ale) assert.ok(zileleLui(l, p).every((zi) => pentruGrupa(l, nivel, zi) === p), `${s}/${p.id}: zilele lui`);
      if (ale.length <= 5) assert.ok(ale.every((p) => zileleLui(l, p).length >= 1), `${s}/${nivel}: fiecare poveste are o zi`);
    }
    if (S4.includes(s) || S5.includes(s)) {
      // 14–36: 5 pe vârstă, câte una pe zi; luni, povestea din seria 3; marți–vineri, cele din seria 4 sau 5, în ordine
      assert.equal(l.length, 12, `${s}: 5 + 5 povești, plus câte una la 5 și la 6 ani`);
      for (const [nivel, v] of [['mica', 3], ['mijlocie', 4]]) {
        const pe5 = [1, 2, 3, 4, 5].map((zi) => pentruGrupa(l, nivel, zi).id);
        assert.ok(!/^p[34]s[45]-/.test(pe5[0]), `${s}/${nivel}: luni, povestea din seria 3 (${pe5[0]})`);
        assert.ok(pe5.slice(1).every((id) => id.startsWith(`p${v}s${S4.includes(s) ? 4 : 5}-`)), `${s}/${nivel}: marți–vineri, cele noi`);
      }
    }
  }
  // doar fișierele săptămânii: 1–13 o serie, 14–25 seriile 3 și 4, 26–36 seriile 3 și 5
  const { seriile } = await imp('povesti-toate.mjs');
  assert.deepEqual([seriile('corpul-meu'), seriile('cerul'), seriile('la-gradinita'), seriile('culorile'), seriile('timpul'), seriile('scoala')],
    [[''], ['-2'], ['-3', '-4'], ['-3', '-4'], ['-3', '-5'], ['-3', '-5']]);
  // cu 5 povești pe vârstă (săptămânile 14–36, când vin seriile 4 și 5): fiecare zi are povestea ei; cu 7, se reiau
  const fals = (v, n) => Array.from({ length: n }, (_, k) => ({ id: `p${v}-${k}`, varsta: v, cartonase: ['🅰️ A.', '🅱️ B.', '🆎 C.'] }));
  const cinci = [...fals(3, 5), ...fals(4, 5), { id: 'fara', varsta: 3 }];
  assert.deepEqual([1, 2, 3, 4, 5].map((zi) => pentruGrupa(cinci, 'mica', zi).id), ['p3-0', 'p3-1', 'p3-2', 'p3-3', 'p3-4']);
  assert.deepEqual([1, 2, 3, 4, 5].map((zi) => aZilei(cinci, 4, zi).id), ['p4-0', 'p4-1', 'p4-2', 'p4-3', 'p4-4']);
  assert.deepEqual(zileleLui(cinci, cinci[10]), [], 'fără cartonașe nu intră în rotație');
  assert.deepEqual(zileleLui([...fals(3, 2)], fals(3, 2)[0]), [], 'altă poveste, nu cea din listă');
  const doua = fals(3, 2);
  assert.deepEqual(zileleLui(doua, doua[0]), [1, 3, 5]);
  assert.deepEqual(zileleLui(doua, doua[1]), [2, 4]);
  assert.equal(pentruGrupa(fals(4, 2), 'mica', 2).id, 'p4-1', 'vârsta fără povești: celelalte cu cartonașe');
  assert.equal(pentruGrupa([{ id: 'x', varsta: 3 }], 'mica'), null);
  // 🎲 Jocul grupei: poveștile săptămânii intră în joc (acum și în săptămânile 1–13), iar cartonașele se amestecă (3 la grupa mică)
  const { jocul } = await imp('jocuri-grupa-toate.mjs');
  for (const s of ['scoala', 'corpul-meu', 'toamna', 'cerul']) {
    const j = await jocul(s);
    assert.ok(j.povesti.length >= 2 && j.povesti.length === (await aleSaptamanii(s)).length, `${s}: toate poveștile săptămânii, cu cartonașe`);
  }
  assert.equal((await jocul('scoala')).povesti.length, 12, 'școala: 5 la 3 ani, 5 la 4 ani, câte una la 5 și la 6 ani');
  assert.equal((await jocul('casa')).povesti.length, 12, 'casa: 5 la 3 ani, 5 la 4 ani, câte una la 5 și la 6 ani');
  const { pregatesteNou } = await import(path.join(__dirname, '..', 'public', 'js', 'centru', 'joc-grupa-reguli.mjs'));
  const p4 = (await aleSaptamanii('cresc')).find((p) => p.varsta === 4);
  for (const [nivel, n] of [['mica', 3], ['mijlocie', 4], ['mare', 4]]) {
    const q = pregatesteNou('ordoneaza', { intrebare: p4.titlu, pasi: p4.cartonase }, nivel);
    assert.equal(q.pasi.length, n, nivel);
    assert.deepEqual([...q.ordine].sort(), q.pasi.map((_, k) => k), `${nivel}: toate cartonașele, o dată`);
    assert.ok(q.ordine.some((x, k) => x !== k), `${nivel}: amestecate`);
  }
  // legăturile: Împreună (acasă), programul săptămânii (portal), Jocul grupei, pagina părintelui
  const citeste = (...f) => fs.readFileSync(path.join(__dirname, '..', 'public', 'js', ...f), 'utf8');
  assert.ok(citeste('mici', 'impreuna.js').includes("import('./continut/povesti-toate.mjs')"), 'Împreună încarcă toate poveștile');
  assert.ok(citeste('mici', 'impreuna.js').includes('m.toate(v)'), 'Împreună: doar poveștile vârstei copilului');
  assert.ok(/import\('\.\/povesti-saptamanii\.js'\)/.test(citeste('centru', 'portal.js')), 'programul săptămânii are poveștile (încărcate la nevoie)');
  assert.ok(citeste('centru', 'joc-grupa.js').includes('📖 Povestea săptămânii'), 'Jocul grupei are runda poveștii');
  assert.ok(citeste('centru', 'joc-grupa.js').includes('pentruGrupa(povesti, st.nivel, ziua)'), 'Jocul grupei: povestea zilei, pe rând');
  assert.ok(citeste('mici', 'impreuna.js').includes('c.aZilei(ale, v, zi)'), 'Împreună: aceeași poveste a zilei ca la grupă');
  assert.ok(citeste('centru', 'povesti-saptamanii.js').includes('zileleLui(povesti, p)'), 'programul: ziua fiecărei povești');
  assert.ok(citeste('centru', 'parinte.js').includes('povesti-toate.mjs'), 'părintele vede titlurile poveștilor săptămânii');
});

test('💡 activitățile educatoarei: 6 teme × (15 ADE pe 5 domenii + 8 ALA pe centre + 6 ADP), complete, fără coduri inventate', () => {
  const I = require('../server/idei-gradinita');
  assert.equal(I.BANCA.length, 174);
  assert.equal(I.ACTIVITATI.length, 174 + 360, 'banca + activitățile din programul pe tot anul (36 × 10)');
  assert.equal(new Set(I.ACTIVITATI.map((a) => a.id)).size, I.ACTIVITATI.length, 'id-uri unice');
  for (const tema of Object.keys(I.TEME)) {
    const t = I.BANCA.filter((a) => a.tema === tema);
    assert.equal(t.length, 29, tema);
    for (const d of Object.keys(I.DOMENII)) assert.equal(t.filter((a) => a.categorie === 'ADE' && a.domeniu === d).length, 3, `${tema}/${d}`);
    assert.equal(t.filter((a) => a.categorie === 'ALA').length, 8, `${tema}/ALA`);
    for (const c of ['Joc de rol', 'Bibliotecă', 'Știință', 'Arte', 'Construcții', 'Nisip și apă']) assert.ok(t.some((a) => a.categorie === 'ALA' && a.centru === c), `${tema}: centrul ${c}`);
    assert.equal(t.filter((a) => a.categorie === 'ADP').length, 6, `${tema}/ADP`);
    for (const tip of ['rutină: sosirea și plecarea', 'rutină: igiena', 'rutină: masa și gustarea', 'tranziție', 'dezvoltare personală']) assert.ok(t.some((a) => a.categorie === 'ADP' && a.tip === tip), `${tema}: ADP ${tip}`);
  }
  for (const a of I.ACTIVITATI) {
    assert.ok(I.DOMENII[a.domeniu] && I.CATEGORII[a.categorie], `${a.id}: domeniu și categorie`);
    assert.ok(a.nivel.length && a.nivel.every((n) => I.NIVELURI[n]), `${a.id}: grupele`);
    for (const f of ['titlu', 'durata', 'tip', 'ce_urmarim', 'mai_usor', 'mai_greu', 'observare', 'acasa']) assert.ok(typeof a[f] === 'string' && a[f].trim(), `${a.id}: ${f}`);
    assert.ok(a.materiale.length && a.pasi.length >= 3, `${a.id}: materiale și pași`);
    assert.ok(a.dezvoltare.length >= 1 && a.dezvoltare.length <= 3 && a.dezvoltare.every((k) => I.DEZVOLTARE[k]) && new Set(a.dezvoltare).size === a.dezvoltare.length, `${a.id}: domeniile de dezvoltare ${a.dezvoltare}`);
  }
  // fiecare domeniu de dezvoltare e acoperit pe fiecare temă anuală, iar activitățile noi au eticheta scrisă de autor
  for (const tema of Object.keys(I.TEME)) for (const k of Object.keys(I.DEZVOLTARE)) assert.ok(I.ACTIVITATI.some((a) => a.tema === tema && a.dezvoltare.includes(k)), `${tema}: domeniul ${k}`);
  assert.equal(I.etichetaDezvoltare({ domeniu: 'DPM', titlu: 'Ștafeta', tip: 'joc de mișcare', ce_urmarim: 'Copilul aleargă și numără pașii împreună cu echipa.' }).join(''), 'ABE');
  assert.deepEqual(I.etichetaDezvoltare({ domeniu: 'DS', dezvoltare: ['C', 'E'] }), ['C', 'E'], 'eticheta autorului rămâne');
  assert.equal(I.lista({ dezvoltare: 'B' }).activitati.every((a) => a.dezvoltare.includes('B')), true);
  assert.equal(I.lista({ dezvoltare: 'Z' }).activitati.length, I.ACTIVITATI.length, 'un domeniu necunoscut nu filtrează');
  const text = JSON.stringify(I.ACTIVITATI) + JSON.stringify(I.DIMINEATA);
  assert.ok(!SEDILA.test(text));
  assert.ok(!INTERZIS_ADULT.test(fara(text)), `cuvânt interzis: ${fara(text).match(INTERZIS_ADULT)?.[0]}`);
  assert.ok(!/\b[A-E]\.\d(\.\d)?\b/.test(text), 'fără coduri de tipul „A.3.1”');
  assert.ok(I.DIMINEATA.intalnire.length >= 30 && I.DIMINEATA.tranzitii.length >= 20);
  for (const x of I.DIMINEATA.intalnire) assert.ok(I.TIPURI_DIMINEATA[x.tip] && x.titlu && x.cum, x.id);
  for (const x of I.DIMINEATA.tranzitii) assert.ok(x.titlu && x.text, x.id);
  // filtrele
  assert.equal(I.lista({ tema: 'ce-simtim', domeniu: 'DEC', categorie: 'ADE' }).activitati.length, 3 + 6 * 2, 'banca (3) + 6 săptămâni × 2');
  assert.ok(I.lista({ nivel: 'mica' }).activitati.every((a) => a.nivel.includes('mica')));
  assert.equal(I.lista({ tema: 'nu-exista' }).activitati.length, 534, 'o temă necunoscută nu filtrează');
});

test('📅 programul pe tot anul: aceleași săptămâni ca acasă, câte 6 pe fiecare temă anuală, ordinea anului completă, 5 zile × 2 activități, câte 2 pe fiecare domeniu', async () => {
  const I = require('../server/idei-gradinita');
  assert.deepEqual(I.SAPTAMANI.map((s) => s.id), SAPT, 'aceeași ordine ca „Ideea zilei” de acasă');
  assert.deepEqual([...I.ORDINEA_ANULUI].sort(), [...SAPT].sort(), 'ordinea anului are toate cele 36 de săptămâni, o dată');
  for (const t of Object.keys(I.TEME)) assert.equal(I.SAPTAMANI.filter((s) => I.PLANURI[s.id]?.tema === t).length, 6, `${t}: 6 săptămâni`);
  const acasa = await ideeaZilei();
  for (const s of I.SAPTAMANI) {
    const p = I.PLANURI[s.id];
    assert.ok(p, `${s.id}: planul există`);
    assert.equal(acasa.find((x) => x.id === s.id).titlu, s.titlu, `${s.id}: același titlu ca acasă`);
    assert.ok(I.TEME[p.tema], `${s.id}: tema anuală`);
    assert.ok(p.scop && p.parinti && p.weekend, `${s.id}: scopul, mesajul pentru părinți, weekendul`);
    assert.ok(p.cuvinte.length >= 5 && p.cuvinte.length <= 8, `${s.id}: 5–8 cuvinte noi`);
    assert.equal(p.centre.length, 4, `${s.id}: 4 centre`);
    assert.ok(p.centre.every((c) => c.centru && c.ce_pregatim), `${s.id}: centrele complete`);
    assert.deepEqual(p.zile.map((z) => z.zi), [1, 2, 3, 4, 5], `${s.id}: luni–vineri`);
    const pe = {};
    for (const z of p.zile) {
      assert.ok(z.intalnire && z.miscare && z.final, `${s.id}/${z.zi}: întâlnirea, mișcarea, încheierea`);
      assert.equal(z.activitati.length, 2, `${s.id}/${z.zi}: 2 activități`);
      assert.notEqual(z.activitati[0].domeniu, z.activitati[1].domeniu, `${s.id}/${z.zi}: pe domenii diferite`);
      for (const a of z.activitati) {
        pe[a.domeniu] = (pe[a.domeniu] || 0) + 1;
        assert.equal(a.categorie, 'ADE', a.id);
        assert.ok(a.id.startsWith(`sapt-${s.id}-`), `${a.id}: prefixul săptămânii`);
        assert.ok(I.DOMENII[a.domeniu] && I.TEME[a.tema] && a.nivel.length && a.nivel.every((n) => I.NIVELURI[n]), `${a.id}: domeniu, temă, grupe`);
        for (const f of ['titlu', 'durata', 'tip', 'ce_urmarim', 'mai_usor', 'mai_greu', 'observare', 'acasa']) assert.ok(typeof a[f] === 'string' && a[f].trim(), `${a.id}: ${f}`);
        assert.ok(a.materiale.length && a.pasi.length >= 3, `${a.id}: materiale și pași`);
      }
    }
    for (const d of Object.keys(I.DOMENII)) assert.equal(pe[d], 2, `${s.id}/${d}: 2 activități pe săptămână`);
  }
  const text = JSON.stringify(I.PLANURI);
  assert.ok(!SEDILA.test(text), 'ș/ț cu virgulă');
  assert.ok(!INTERZIS_ADULT.test(fara(text)), `cuvânt interzis: ${fara(text).match(INTERZIS_ADULT)?.[0]}`);
  assert.ok(!/\b[A-E]\.\d(\.\d)?\b/.test(text), 'fără coduri de tipul „A.3.1”');
  const s = I.saptamana('iarna');
  assert.equal(s.inainte.id, 'padurea');
  assert.equal(s.dupa.id, 'meserii');
  assert.equal(I.saptamana('corpul-meu').inainte, null);
  assert.equal(I.saptamana('cerul').dupa.id, 'la-gradinita', 'după pilot vine restul anului');
  assert.equal(I.saptamana('scoala').dupa, null);
  assert.equal(I.saptamana('nu-exista'), null);
});

test('🔇 ecranul copilului nu citește încă textele noi (fără voce): doar „Împreună”, în zona părintelui', () => {
  const mici = path.join(__dirname, '..', 'public', 'js', 'mici');
  for (const f of fs.readdirSync(mici).filter((x) => x.endsWith('.js') || x.endsWith('.mjs'))) {
    const s = fs.readFileSync(path.join(mici, f), 'utf8');
    if (f === 'impreuna.js' || f === 'frigider.js') continue; // 📚 Împreună și 🧲 Fișa de frigider: doar în zona părintelui
    // 🌉 „Azi la grădiniță” (azi-gradinita.mjs) arată pe ecranul copilului ideea zilei de la grupă, ca text pentru părinte,
    // și jocul zilei cu imagini; Kooli nu le citește (spune doar „Uite!”, „Mai încearcă!” și laudele, verificat mai jos)
    if (f === 'azi-gradinita.mjs') continue;
    assert.ok(!/continut\//.test(s), `${f} nu încarcă public/js/mici/continut/`);
  }
  const ecran = fs.readFileSync(path.join(mici, 'app.js'), 'utf8');
  for (const m of ecran.matchAll(/spune\(([^)]*)\)/g)) assert.ok(!/idee|intrebare|weekend|\.nume|titlu/.test(m[1]), `ecranul copilului nu citește textele fără voce: spune(${m[1]})`);
  const app = fs.readFileSync(path.join(mici, 'app.js'), 'utf8');
  const unde = app.indexOf("import('./impreuna.js')");
  assert.ok(unde > 0 && app.lastIndexOf('function deschideImpreuna', unde) > 0, '„Împreună” se deschide din setările părintelui');
  const fr = app.indexOf("import('./frigider.js')");
  assert.ok(fr > 0 && app.lastIndexOf('function deschideFrigider', fr) > 0, 'Fișa de frigider se deschide din setările părintelui');
  assert.ok(app.indexOf('onclick: () => deschideFrigider()') > app.indexOf('async function setariParinte'), 'butonul fișei e în setările părintelui');
});

test('💡 „Idei de activități”: la grădiniță, pentru echipă, cu filtre; after-school-ul are banca lui', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const { run } = require('../server/db');
  const { hashPassword } = require('../server/auth');
  const Produse = require('../server/produse');
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const cere = async (method, url, body) => {
    const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.8.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json().catch(() => null) };
  };
  try {
    Produse.seteaza('gradinita', true);
    Produse.seteaza('after_school', true);
    const org = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Albinuța', 'gradinita')").lastInsertRowid);
    const as = Number(run("INSERT INTO organizations (name, type) VALUES ('Centrul Bufnița', 'after_school')").lastInsertRowid);
    const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES ('ed@a.ro', 'Educatoare', ?, 0, datetime('now'))", hashPassword('parola123')).lastInsertRowid);
    run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'profesor')", org, id);
    run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'profesor')", as, id);
    assert.equal((await cere('POST', '/api/auth/login', { email: 'ed@a.ro', password: 'parola123' })).status, 200);
    let r = await cere('GET', `/api/gradinita/${org}/idei`);
    assert.equal(r.status, 200);
    assert.equal(r.body.total, 534);
    assert.equal(r.body.activitati.length, 534);
    r = await cere('GET', `/api/gradinita/${org}/idei?tema=pe-pamant&categorie=ALA`);
    assert.equal(r.body.activitati.length, 8, 'câte una pe fiecare centru + 2');
    assert.equal(r.body.ales.tema, 'pe-pamant');
    r = await cere('GET', `/api/gradinita/${org}/idei/dimineata`);
    assert.ok(r.body.intalnire.length >= 30 && r.body.tipuri.impartasire);
    r = await cere('GET', `/api/gradinita/${org}/saptamani`);
    assert.equal(r.status, 200);
    assert.equal(r.body.saptamani.length, 36);
    assert.ok(r.body.saptamani.every((s) => s.scop && s.tema_text));
    r = await cere('GET', `/api/gradinita/${org}/saptamani/plantele`);
    assert.equal(r.status, 200);
    assert.equal(r.body.zile.length, 5);
    assert.equal(r.body.dupa.id, 'gazele');
    assert.equal((await cere('GET', `/api/gradinita/${org}/saptamani/nu-exista`)).status, 404);
    const ia = await cere('GET', `/api/after-school/${as}/idei`);
    assert.equal(ia.status, 200, 'after-school-ul are banca lui');
    assert.ok(ia.body.domenii.miscare && !ia.body.teme, 'nu banca grădiniței');
    assert.equal((await cere('GET', `/api/after-school/${as}/saptamani`)).status, 404, 'programul nu e la after-school');
  } finally {
    server.close();
  }
});
