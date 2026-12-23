'use strict';
// Literele din lecții se rostesc românește, ca la abecedar (Flavian, 23 dec.: „la P zice pi în engleză”, „Z nu se zice
// ze, se zice zâ”). Textul din balon rămâne același; doar vocea primește litera scrisă cum se spune.
const test = require('node:test');
const assert = require('node:assert/strict');

test('consoanele singure se spun cu „â”, iar cuvintele și numerele rămân neatinse', async () => {
  const { pronunta, pronuntaVeche, replici } = await import('../public/js/lectii-animate/comun.mjs');
  assert.equal(pronunta('Iată litera B: b mare și b mic.'), 'Iată litera bâ: bâ mare și bâ mic.');
  assert.equal(pronunta('Litera P, p mare și p mic.'), 'Litera pâ, pâ mare și pâ mic.');
  assert.equal(pronunta('Litera Z se citește cu sunetul z.'), 'Litera zâ se citește cu sunetul zâ.');
  assert.equal(pronunta('Atenție să nu îl încurci pe b cu d!'), 'Atenție să nu îl încurci pe bâ cu dâ!');
  assert.equal(pronunta('Ș vine după S, iar Ț vine după T.'), 'Șâ vine după sâ, iar țâ vine după tâ.');
  assert.equal(pronunta('Literele rare: K, Q, W, Y, X.'), 'Literele rare: kâ, chiu, dublu ve, i grec, ics.');
  assert.equal(pronunta('Litera A mare și a mic.'), 'Litera a mare și a mic.');
  // cuvintele de o literă, numeralele romane, unitățile și cratima nu se schimbă
  assert.equal(pronunta('A fost o zi frumoasă și e soare, a venit și o pisică.'), 'A fost o zi frumoasă și e soare, a venit și o pisică.');
  assert.equal(pronunta('Elevii din clasa I citesc. În secolul X erau castele.'), 'Elevii din clasa I citesc. În secolul X erau castele.');
  assert.doesNotMatch(pronunta('Bara are 5 m și sticla 2 l.'), /mâ|lâ/);
  assert.equal(pronunta('S-a dus și l-am văzut.'), 'S-a dus și l-am văzut.');
  assert.equal(pronunta('Bipo'), 'Bipo');
  assert.equal(pronunta('[30 − (12 - 2)] × 3.'), '[30 minus (12 minus 2)] ori 3.');
  assert.equal(pronunta('(50 - 14) : 4.'), '(50 minus 14) împărțit la 4.');
  assert.equal(pronunta('Ora 10 : 30.'), 'Ora 10 : 30.');
  assert.equal(pronunta('Meciul s-a terminat 2 - 1.'), 'Meciul s-a terminat 2 la 1.');
  assert.equal(pronunta('Literele B b și F f.'), 'Literele bâ mare, bâ mic și fâ mare, fâ mic.');
  assert.equal(pronunta('B b: balon, zebră.'), 'Bâ mare, bâ mic: balon, zebră.');
  assert.equal(pronunta('Literele Ș ș, Î î și Â â.'), 'Literele șâ mare, șâ mic, î mare, î mic și â mare, â mic.');
  assert.equal(pronunta('E e: sunetul e, ca în elefant.'), 'E mare, e mic: sunetul e, ca în elefant.');
  assert.equal(pronunta('B mic are burtica în dreapta. P.'), 'Bâ mic are burtica în dreapta. Pâ.');
  assert.equal(pronunta('T. rex e în vitrină. Clasa I B pleacă. P.S. La revedere!'), 'T. rex e în vitrină. Clasa I B pleacă. P.S. La revedere!');
  assert.equal(pronunta('p. pentru pădure'), 'Pâ. pentru pădure');
  // vocea veche (fără literele rostite) rămâne de rezervă
  assert.equal(pronuntaVeche('Litera B.'), 'Litera B.');

  // lecțiile de limbi străine își spun literele în limba lor
  const strain = { LECTIE: { id: 'x', limba: 'en' }, PASI: [{ t: 'The letter B.' }] };
  assert.ok(replici(strain).some((r) => r.text === 'The letter B.'));
  const ro = { LECTIE: { id: 'y' }, PASI: [{ t: 'Litera B.' }] };
  assert.ok(replici(ro).some((r) => r.text === 'Litera bâ.' && r.vechi.includes('Litera B.')));
  assert.equal(pronunta('Litera B.'), 'Litera bâ.', 'după o lecție străină, literele se rostesc din nou ca înainte');
});

test('nicio lecție în română nu mai trimite vocii o consoană singură', async () => {
  const fs = require('node:fs');
  const { replici } = await import('../public/js/lectii-animate/comun.mjs');
  const dir = `${__dirname}/../public/js/lectii-animate/`;
  const singura = /(?<![\p{L}\p{N}’'\-])[bcdfghjklmnpqrsștțvwxyzBCDFGHJKLMNPQRSȘTȚVWXYZ](?![\p{L}\p{N}’'\-])/u;
  const greseli = [];
  for (const f of fs.readdirSync(dir).filter((x) => /^(cp|cl\d)-.*\.mjs$/.test(x))) {
    const M = await import(`../public/js/lectii-animate/${f}`);
    if (!M.PASI || M.LECTIE?.limba) continue;
    for (const r of replici(M)) {
      const t = r.text.replace(/[\d½]\s*[a-z]{1,2}\b/g, '').replace(/clas(?:a|ei)\s+(?:a\s+)?[IVX]+(?:-a)?\s+[A-Z](?!\p{L})/gu, '').replace(/(?:\p{L}\.){2,}/gu, '').replace(/(?:clasa|clasei|secolul|secolului|capitolul|capitolului|volumul|lecția|unitatea|partea|carol|ferdinand|mihai|ștefan|regele|papa|ludovic|henric|petru|ecaterina|alexandru|cuza)\s*[IVXLCDM]\b/giu, '');
      if (singura.test(t)) greseli.push(`${f}: ${r.text}`);
    }
  }
  assert.deepEqual(greseli.slice(0, 20), [], `${greseli.length} replici cu o consoană singură`);
});
