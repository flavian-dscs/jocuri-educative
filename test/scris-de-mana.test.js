'use strict';
// Literele de mână în lecțiile despre litere (cerut de Flavian): la CP și la clasa I, copiii învață întâi
// literele de mână (d mic de mână, D mare de mână), nu doar pe cele de tipar. Fiecare lecție despre litere
// arată fiecare literă a ei, mare și mică, scrisă de mână (pe tablă sau pe cartonașul „Ține minte”).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const RAD = path.join(__dirname, '..');
// lecția → literele pe care le predă (mari; se verifică și cele mici)
const LECTII = {
  'cp-litere-vocale': 'AEIOUĂÎÂ',
  'cp-litere-consoane-1': 'MNRCLSTPȘȚ',
  'cp-litere-consoane-2': 'DVZBFGHJXKQWY',
  'cp-desenam-litere': 'LTHEAMOC',
  'cl1-literele-m-a': 'MA',
  'cl1-literele-e-i': 'EI',
  'cl1-literele-n-u': 'NU',
  'cl1-literele-r-c': 'RC',
  'cl1-literele-o-a': 'OĂ',
  'cl1-literele-l-s': 'LS',
  'cl1-literele-t-p': 'TP',
  'cl1-literele-b-f': 'BF',
  'cl1-literele-s-i-a': 'ȘÎÂ',
  'cl1-literele-t-d': 'ȚD',
  'cl1-literele-v-z': 'VZ',
  'cl1-literele-g-h': 'GH',
  'cl1-literele-j-x': 'JX',
  'cl1-literele-k-q-w-y': 'KQWY',
};
const ALFABET = 'AĂÂBCDEFGHIÎJKLMNOPQRSȘTȚUVWXYZ';

test('fiecare lecție despre litere arată literele ei de mână, mari și mici', async () => {
  const { textDeMana } = await import('../public/js/lectii-animate/scris-de-mana.mjs');
  const { replici } = await import('../public/js/lectii-animate/comun.mjs');
  const cp = new Set(), cl1 = new Set();
  for (const [id, litere] of Object.entries(LECTII)) {
    const M = await import(`../public/js/lectii-animate/${id}.mjs`);
    const t = textDeMana(M);
    for (const L of litere) {
      assert.ok(t.includes(L), `${id}: lipsește ${L} mare de mână`);
      assert.ok(t.includes(L.toLowerCase()), `${id}: lipsește ${L.toLowerCase()} mic de mână`);
      (id.startsWith('cp-') ? cp : cl1).add(L);
    }
    // ș și ț cu virgulă dedesubt, nu cu sedilă (ş, ţ)
    assert.doesNotMatch(t, /[ŞşŢţ]/, `${id}: ș/ț cu sedilă`);
    // rândul de mână de pe cartonaș nu se citește cu voce (vocile sunt înregistrate pe celelalte rânduri)
    const voci = replici(M).map((r) => r.text).join('\n');
    for (const p of M.PASI) if (p.s?.card?.mana) assert.ok(!voci.includes(p.s.card.mana), `${id}: rândul de mână a intrat în voci`);
  }
  // toate cele 31 de litere apar de mână și la CP, și la clasa I
  assert.equal(ALFABET.length, 31);
  for (const L of ALFABET) {
    assert.ok(cp.has(L), `CP: lipsește litera ${L} de mână`);
    assert.ok(cl1.has(L), `clasa I: lipsește litera ${L} de mână`);
  }
});

test('alfabetul și transcrierea au literele de mână', async () => {
  const { textDeMana } = await import('../public/js/lectii-animate/scris-de-mana.mjs');
  const alf = await import('../public/js/lectii-animate/cl1-alfabetul.mjs');
  const cartonase = alf.PASI.flatMap((p) => p.s?.obiecte || []).filter((o) => o.mana === 'si').map((o) => o.w);
  for (const L of ALFABET) assert.ok(cartonase.includes(L), `alfabetul: ${L} fără forma de mână`);
  const tr = await import('../public/js/lectii-animate/cl1-copiem-transcriem.mjs');
  assert.match(textDeMana(tr), /Ana are mere\./, 'transcrierea: textul „de mână” e scris de mână');
});

test('fontul de mână e în aplicație (Playwrite România, licența OFL) și tabla îl folosește', () => {
  const font = fs.readFileSync(path.join(RAD, 'public/css/fonturi/playwrite-ro-400.woff2'));
  assert.equal(font.subarray(0, 4).toString('latin1'), 'wOF2');
  assert.ok(font.length > 20000 && font.length < 200000, 'mărimea fontului');
  assert.match(fs.readFileSync(path.join(RAD, 'public/css/fonturi/PlaywriteRO-OFL.txt'), 'utf8'), /SIL Open Font License/);
  const html = fs.readFileSync(path.join(RAD, 'public/lectie-animata.html'), 'utf8');
  assert.match(html, /@font-face \{ font-family: 'Scris de mana';[^}]*playwrite-ro-400\.woff2/);
  assert.match(html, /\.ob \.w\.de-mana/);
  const js = fs.readFileSync(path.join(RAD, 'public/js/lectie-animata.js'), 'utf8');
  assert.match(js, /de-mana/);
  assert.match(js, /s\.card\.mana/);
});
