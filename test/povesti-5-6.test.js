'use strict';
// 📖 Poveștile pentru 5 și 6 ani (propunerea 7 din docs/analiza-piata/analiza-v139.md, 31.12.2026): câte una pe săptămână
// și vârstă, pe tot anul (36 + 36), în patru fișiere pe vârstă (săptămânile 1–8, 9–13, 14–25, 26–36).
// - forma: aceeași cu poveștile de 3 și 4 ani (idee, text în paragrafe, 1–2 întrebări, cartonașe), plus o problemă de
//   rezolvat și o întrebare „Ce ai fi făcut tu?”; mai lungi (5 ani: 520–720 de cuvinte, 6 ani: 600–850);
// - cartonașe: 5 la 5 ani, 6 la 6 ani, fiecare cu o imagine care are desen (scenele „ca o carte” din „📚 Împreună”);
// - fără cuvinte interzise, fără sărbători religioase, fără oameni reali sau personaje de firmă, ghilimele românești;
// - legăturile: „📚 Împreună” (5 și 6 ani), grupa mare (5, 6, apoi 4 ani), programul educatoarei, colecția pentru voce (Geo).
process.env.DB_FILE = ':memory:';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const RAD = path.join(__dirname, '..');
const DIR = path.join(RAD, 'public', 'js', 'mici', 'continut');
const imp = (f) => import(path.join(DIR, f));
const cuvinte = (s) => String(s).trim().split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
const fara = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const SEDILA = /[şţŞŢ]/;
const EMOJI = /^\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}\p{Emoji_Modifier}]*$/u;
const INTERZIS = /\b(sange\w*|moarte|mort|moarta|murit|mor|moare|ucide|ucis\w*|omoara|arma|pistol|monstr\w*|vrajitoare|bani|banut\w*|premium|cumpar\w*|prada|vaneaza|sacrific\w*|sangera\w*|ranit\w*|raneste|accident\w*|pastil\w*|medicament\w*|injectie|foc|focul|flacar\w*|incendiu|chibrit\w*|bricheta|l-a mancat|i-a mancat|lovit\w*|pedeaps\w*|urat\w*|prost\w*)\b/;
const RELIGIOS = /craciun|paste(le|lui)?\b|biseric|rugaciun|\bdumnezeu|\bingeri?\b|\bsfant|mos craciun|\bpreot/;
// personaje de firmă și oameni reali: nu apar în povești
// (pe textul cu diacritice: „bărbie” nu e „barbie”, „creangă” nu e „Ion Creangă”)
const FIRME = /\b(mickey|minnie|elsa|peppa|paw patrol|spider-?man|batman|barbie|pokemon|pikachu|shrek|disney|lego|minecraft|super mario|sonic|eminescu|enescu|einstein)\b|ion creang|br[aâ]ncu[sș]i/;
const PILOT = ['corpul-meu', 'familia', 'toamna', 'apa', 'ferma', 'padurea', 'iarna', 'meserii'];
const S2 = ['primavara', 'plantele', 'gazele', 'transport', 'cerul'];
const S3 = ['la-gradinita', 'emotiile', 'bunatatea', 'casa', 'hrana', 'hainele', 'cresc', 'vremea', 'petrecerea', 'povestile', 'muzica', 'culorile'];
const S4 = ['timpul', 'constructii', 'teatrul', 'exploratori', 'strada', 'oameni-munca', 'natura', 'animale-departe', 'sportul', 'ce-vreau-sa-fiu', 'scoala'];
const FISIERE = [['', PILOT], ['-2', S2], ['-3', S3], ['-4', S4]];
const LIMITE = { 5: [520, 720, 5], 6: [600, 850, 6] }; // cuvinte min–max, cartonașe

const radacini = (t) => fara(t).split(/[^a-z]+/).filter((w) => w.length >= 4).map((w) => w.slice(0, 4));

async function toateCele56() {
  const l = [];
  for (const v of [5, 6]) for (const [x] of FISIERE) l.push(...(await imp(`povesti-${v}-ani${x}.mjs`)).POVESTI);
  return l;
}

test('📖 5 și 6 ani: câte o poveste pe săptămână și vârstă (36 + 36), în ordinea anului, cu forma întreagă', async () => {
  const { saptamani } = await imp('ideea-zilei-toate.mjs');
  const S = await saptamani();
  assert.deepEqual(S.map((s) => s.id), FISIERE.flatMap(([, l]) => l), 'aceleași 36 de săptămâni ca „Ideea zilei”');
  for (const v of [5, 6]) {
    const [min, max, carti] = LIMITE[v];
    for (const [x, sapt] of FISIERE) {
      const f = `povesti-${v}-ani${x}.mjs`;
      const { POVESTI } = await imp(f);
      assert.deepEqual(POVESTI.map((p) => p.saptamana), sapt, `${f}: câte una pe săptămână, în ordinea anului`);
      for (const p of POVESTI) {
        assert.equal(p.varsta, v, p.id);
        assert.match(p.id, new RegExp(`^p${v}-[a-z0-9-]+$`), `${p.id}: id-ul`);
        assert.ok(p.titlu && EMOJI.test(p.emoji) && p.idee && p.problema, `${p.id}: antetul (titlu, imagine, idee, problemă)`);
        assert.ok(Array.isArray(p.text) && p.text.length >= 10 && p.text.every((t) => typeof t === 'string' && t.trim()), `${p.id}: textul, în paragrafe`);
        const n = cuvinte(p.text.join(' '));
        assert.ok(n >= min && n <= max, `${p.id}: ${n} cuvinte (${min}–${max})`);
        assert.ok(p.intrebari.length >= 1 && p.intrebari.length <= 2, `${p.id}: 1–2 întrebări`);
        for (const [i, q] of p.intrebari.entries()) {
          assert.ok(q.intrebare && q.variante.length === 3, `${p.id}#${i}: 3 variante`);
          assert.ok(Number.isInteger(q.corect) && q.corect >= 0 && q.corect < 3, `${p.id}#${i}: răspunsul bun în listă`);
          assert.ok(q.variante.every((x) => x.emoji && x.nume), `${p.id}#${i}: imagine și nume`);
          assert.equal(new Set(q.variante.map((x) => x.nume)).size, 3, `${p.id}#${i}: variante diferite`);
        }
        // „Ce ai fi făcut tu…?”, „Ce ai fi ales tu…?”: o întrebare despre copilul care ascultă
        assert.ok(/^Ce\b.* ai fi \S+.*\btu\b.*\?$/.test(p.ceAiFiFacut), `${p.id}: întrebarea „Ce ai fi făcut tu…?”`);
        // 🧩 cartonașele: în ordinea întâmplărilor, imagini diferite, propoziții scurte din poveste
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
        assert.ok(!p.text.join(' ').includes('"'), `${p.id}: ghilimele românești „…”`);
        for (const t of p.text) assert.equal((t.match(/„/g) || []).length, (t.match(/”/g) || []).length, `${p.id}: ghilimele pereche în „${t.slice(0, 40)}…”`);
      }
      const tot = fara(JSON.stringify(POVESTI));
      assert.ok(!SEDILA.test(JSON.stringify(POVESTI)), `${f}: ș/ț cu virgulă`);
      assert.ok(!INTERZIS.test(tot), `${f}: cuvânt interzis: ${tot.match(INTERZIS)?.[0]}`);
      assert.ok(!RELIGIOS.test(tot), `${f}: fără sărbători religioase: ${tot.match(RELIGIOS)?.[0]}`);
      const cuDiacritice = JSON.stringify(POVESTI).toLowerCase();
      assert.ok(!FIRME.test(cuDiacritice), `${f}: fără personaje de firmă sau oameni reali: ${cuDiacritice.match(FIRME)?.[0]}`);
      assert.ok(!/\b(cnp|adresa ta|data nasterii)\b/.test(tot), `${f}: fără date personale`);
    }
  }
  const T = await toateCele56();
  assert.equal(T.length, 72);
  const corecte = T.flatMap((p) => p.intrebari.map((q) => q.corect));
  assert.ok(corecte.filter((c) => c === 0).length < corecte.length * 0.6, 'răspunsul bun nu stă mereu primul (acasă variantele nu se amestecă)');
  // id-uri și titluri unice în toate poveștile celor mici (3, 4, 5 și 6 ani)
  const fisiere = fs.readdirSync(DIR).filter((f) => /^povesti-[3-6]-ani.*\.mjs$/.test(f));
  assert.equal(fisiere.length, 18, 'cinci serii la 3 și la 4 ani, patru fișiere la 5 și la 6 ani');
  const T0 = (await Promise.all(fisiere.map((f) => imp(f)))).flatMap((m) => m.POVESTI);
  const dubla = (l) => l.filter((x, i) => l.indexOf(x) !== i);
  assert.deepEqual(dubla(T0.map((p) => p.id)), [], 'id-uri unice');
  assert.deepEqual(dubla(T0.map((p) => fara(p.titlu))), [], 'titluri unice');
});

test('🎨 5 și 6 ani: fiecare poveste are scenele desenate ale cartonașelor, ca o carte (aceleași ca în „📚 Împreună”)', async () => {
  const P = await import(path.join(RAD, 'public', 'js', 'ilustratii', 'pictograma.mjs'));
  const IL = await import(path.join(RAD, 'public', 'js', 'ilustratii', 'index.mjs'));
  const personaj = (e) => IL.REG.piese[e]?.tip === 'personaj';
  const emo = (t) => String(t || '').match(P.EMOJI) || [];
  for (const p of await toateCele56()) {
    assert.ok(P.areDesen(p.emoji), `${p.id}: imaginea poveștii (${p.emoji}) are desen`);
    for (const c of p.cartonase) assert.ok(IL.REG.piese[emo(c)[0]], `${p.id}: „${c}”: imaginea are piesă în desen`);
    for (const q of p.intrebari) for (const v of q.variante) assert.ok(P.areDesen(v.emoji), `${p.id}: varianta ${v.emoji} are desen`);
    // ca în impreuna.js (scenePoveste): eroul poveștii intră în scenele fără personaj
    const distributie = [...new Set([...p.cartonase.flatMap(emo), ...p.intrebari.flatMap((q) => q.variante.map((v) => v.emoji)), p.emoji].filter(personaj))].slice(0, 2);
    assert.ok(distributie.length >= 1, `${p.id}: un personaj desenat`);
    const pagini = p.cartonase.map((t) => {
      let em = emo(t);
      if (!em.some(personaj)) em = [...distributie, ...em];
      return { scena: em.join(' '), text: P.faraEmoji(t) };
    });
    const desen = IL.ilustratiiCarte({ id: `mici-${p.id}`, icon: p.emoji, pagini }, { timp: 'zi' });
    for (let k = 0; k < pagini.length; k++) assert.match(desen(k), /^<svg[\s\S]+<\/svg>\s*$/, `${p.id}: scena ${k + 1}`);
  }
});

test('📚 5 și 6 ani: indexul, grupa mare și „Împreună”', async () => {
  const { toate, aleSaptamanii, pentruGrupa, aZilei, zileleLui, seriile56, varstaGrupei, varsteDeCitit } = await imp('povesti-toate.mjs');
  assert.equal((await toate(5)).length, 36);
  assert.equal((await toate(6)).length, 36);
  assert.deepEqual([...new Set((await toate([5, 6, 4])).map((p) => p.varsta))], [5, 6, 4], 'o listă de vârste, în ordinea dată');
  assert.deepEqual([seriile56('corpul-meu'), seriile56('cerul'), seriile56('la-gradinita'), seriile56('scoala')], [[''], ['-2'], ['-3'], ['-4']]);
  assert.equal(varstaGrupei('mare'), 5);
  assert.deepEqual([varsteDeCitit(3), varsteDeCitit(4), varsteDeCitit(5), varsteDeCitit(6)], [[3], [4], [5, 6, 4], [6, 5, 4]]);
  for (const s of [...PILOT, ...S2, ...S3, ...S4]) {
    const l = await aleSaptamanii(s);
    assert.deepEqual([...new Set(l.map((p) => p.varsta))], [3, 4, 5, 6], `${s}: povești la toate vârstele, în ordine`);
    // grupa mare: luni povestea de 5 ani, marți cea de 6 ani, apoi cele de 4 ani; mica și mijlocia, ca înainte
    const mare = [1, 2, 3, 4, 5].map((zi) => pentruGrupa(l, 'mare', zi));
    assert.equal(mare[0].varsta, 5, `${s}: luni, 5 ani`);
    assert.equal(mare[1].varsta, 6, `${s}: marți, 6 ani`);
    assert.ok(mare.slice(2).every((p) => p.varsta === 4 || (p.varsta >= 5 && l.filter((x) => x.varsta === 4).length < 3)), `${s}: apoi cele de 4 ani`);
    assert.ok([1, 2, 3, 4, 5].every((zi) => pentruGrupa(l, 'mica', zi).varsta === 3 && pentruGrupa(l, 'mijlocie', zi).varsta === 4), `${s}: mica și mijlocia nu se schimbă`);
    for (const p of l.filter((x) => x.varsta >= 5)) assert.ok(zileleLui(l, p).every((zi) => pentruGrupa(l, 'mare', zi) === p) && zileleLui(l, p).length >= 1, `${s}/${p.id}: ziua lui la grupa mare`);
    // acasă la 5 ani, aceeași poveste a zilei ca la grupa mare; la 6 ani, întâi cea de 6 ani
    assert.ok([1, 2, 3, 4, 5].every((zi) => aZilei(l, 5, zi) === pentruGrupa(l, 'mare', zi)), `${s}: 5 ani acasă = grupa mare`);
    assert.equal(aZilei(l, 6, 1).varsta, 6, `${s}: 6 ani acasă, luni povestea de 6 ani`);
  }
  // 🎲 Jocul grupei: poveștile de 5–6 ani intră în runda „Povestea săptămânii”; cartonașele se ordonează la orice grupă
  const { jocul } = await imp('jocuri-grupa-toate.mjs');
  assert.equal((await jocul('scoala')).povesti.length, 12, 'școala: 5 + 5 povești la 3 și 4 ani, 1 + 1 la 5 și 6 ani');
  const { pregatesteNou } = await import(path.join(RAD, 'public', 'js', 'centru', 'joc-grupa-reguli.mjs'));
  const p6 = (await aleSaptamanii('cresc')).find((p) => p.varsta === 6);
  for (const [nivel, n] of [['mica', 3], ['mijlocie', 6], ['mare', 6]]) assert.equal(pregatesteNou('ordoneaza', { intrebare: p6.titlu, pasi: p6.cartonase }, nivel).pasi.length, n, nivel);
  // legăturile din pagini
  const citeste = (...f) => fs.readFileSync(path.join(RAD, 'public', 'js', ...f), 'utf8');
  const imp56 = citeste('mici', 'impreuna.js');
  assert.ok(imp56.includes('varsteDeCitit') && imp56.includes('ceAiFiFacut') && imp56.includes('problema'), 'Împreună: 5 și 6 ani, problema și „Ce ai fi făcut tu?”');
  assert.ok(!imp56.includes('Poveștile de aici sunt scrise pentru 4 ani'), 'Împreună: nu mai spune că la 5–6 ani sunt doar cele de 4 ani');
  assert.ok(citeste('centru', 'povesti-saptamanii.js').includes('Grupa mare (5–6 ani)'), 'programul educatoarei: poveștile grupei mari');
  assert.ok(citeste('centru', 'joc-grupa.js').includes('grupa mare (5–6 ani)'), 'Jocul grupei: eticheta grupei mari');
  assert.ok(citeste('centru', 'parinte.js').includes('grupa mare'), 'părintele de la grădiniță: numărul pe grupe');
  // 🎙️ colecția pentru voce: Geo le citește, când vin creditele (scripts/voci-texte.mjs colecteaza povesti-5-6)
  const voci = fs.readFileSync(path.join(RAD, 'scripts', 'voci-texte.mjs'), 'utf8');
  assert.ok(voci.includes("sectiune === 'povesti-5-6'") && /function colecteazaPovesti56/.test(voci), 'colecția „povesti-5-6” în voci-texte');
});
