// Matematică, clasa a III-a: Dublul, triplul, jumătatea, sfertul (cu numere mai mari, desfăcute în zeci și unități); „cu … mai mult / mai puțin” față de „de … ori mai mult / mai puțin”, cu segmente. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-dublu-jumatate-sfert', titlu: 'Dublul, triplul, jumătatea și sfertul', icon: '⚖️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-dublu-jumatate-sfert'] };
export const CAPITOLE = ['Pornim', 'Dublul', 'Jumătatea', 'Capcana', 'Regula'];

// un segment desenat din bucăți: [[lățime, etichetă, culoare], …]
const bara = (bucati) => {
  const W = bucati.reduce((s, [w]) => s + w, 0);
  let x = 0, c = '';
  for (const [w, t, f] of bucati) {
    c += `<rect x="${x + 1}" y="2" width="${w - 2}" height="32" rx="4" fill="${f}" stroke="#fff" stroke-width="2"/><text x="${x + w / 2}" y="25" font-size="18" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">${t}</text>`;
    x += w;
  }
  return { img: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 36">${c}</svg>`)}`, m: W, h: 36, W };
};
// un rând de diagramă: numele în stânga, segmentul după el
const rand = (k, nume, bucati, y) => {
  const b = bara(bucati);
  return [{ k: `${k}n`, w: nume, m: 22, x: 95, y, c: '#fde68a' }, { k: `${k}b`, img: b.img, m: b.m, h: b.h, x: 175 + b.W / 2, y }];
};
const G = '#fde68a', A = '#93c5fd', R = '#fca5a5';
const PRET = [...rand('r1', 'prețul', [[110, '12', G]], 60), ...rand('r2', 'dublul', [[110, '12', G], [110, '12', G]], 120), ...rand('r3', 'triplul', [[110, '12', G], [110, '12', G], [110, '12', G]], 180)];
const TIMBRE = [...rand('t1', 'Ana', [[110, '8', G]], 60), ...rand('t2', 'Ion', [[110, '8', G], [42, '3', R]], 125), ...rand('t3', 'Maria', [[110, '8', A], [110, '8', A], [110, '8', A]], 190)];
const CUVINTE = [
  ['k1', 'cu … mai mult → adunăm', '#bbf7d0', 70], ['k2', 'cu … mai puțin → scădem', '#fecaca', 140],
  ['k3', 'de … ori mai mult → înmulțim', '#bfdbfe', 210], ['k4', 'de … ori mai puțin → împărțim', '#fde68a', 280],
].map(([k, w, bg, y]) => ({ k, w, box: true, bg, m: 24, x: 312, y }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi lucrăm cu dublul, triplul, jumătatea și sfertul unui număr. Și descoperim o capcană din probleme.' },
  { c: 'C', poza: 'gandeste', t: 'Dublul și jumătatea le știu din clasa a doua. Dar ce este triplul?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Dublul înseamnă de două ori, iar triplul înseamnă de trei ori. Un caiet costă doisprezece lei. Dublul prețului este douăzeci și patru de lei, iar triplul este treizeci și șase.', s: { obiecte: PRET, creta: ['dublul lui 12 = 2 × 12 = 24', 'triplul lui 12 = 3 × 12 = 36'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Pentru numere mai mari, desfacem în zeci și unități. Dublul lui treizeci și cinci: dublul lui treizeci este șaizeci, dublul lui cinci este zece. Împreună, șaptezeci.', s: { obiecte: [], creta: ['dublul lui 35 = 2 × 35', '= 60 + 10', '!= 70'], cretaY: 100 } },
  { c: 'B', q: { text: 'Triplul lui 23 = ?', rostit: 'Cât este triplul lui douăzeci și trei?', var: [69, 26, 46], corect: 69, bine: 'Bravo! Trei ori douăzeci egal șaizeci, trei ori trei egal nouă: șaizeci și nouă.', rau: 'Triplul înseamnă de trei ori: trei ori douăzeci și trei egal șaizeci și nouă.' }, s: { creta: ['triplul lui 23 = 3 × 23 = ?'], cretaY: 150 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Jumătatea înseamnă împărțit la doi. Jumătatea lui optzeci și patru: jumătatea lui optzeci este patruzeci, iar jumătatea lui patru este doi. Deci patruzeci și doi.', s: { creta: ['jumătatea lui 84 = 84 : 2', '= 40 + 2', '!= 42'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Sfertul înseamnă împărțit la patru, adică jumătatea jumătății. Sfertul lui o sută: jumătatea lui o sută este cincizeci, iar jumătatea lui cincizeci este douăzeci și cinci.', s: { creta: ['sfertul lui 100 = 100 : 4', '100 : 2 = 50', '!50 : 2 = 25'] } },
  { c: 'B', q: { text: 'Sfertul lui 48 = ?', rostit: 'Cât este sfertul lui patruzeci și opt?', var: [12, 24, 44], corect: 12, bine: 'Corect! Jumătatea lui patruzeci și opt este douăzeci și patru, iar jumătatea lui douăzeci și patru este doisprezece.', rau: 'Sfertul este jumătatea jumătății: patruzeci și opt, douăzeci și patru, doisprezece.' }, s: { creta: ['sfertul lui 48 = 48 : 4 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Dacă iau jumătatea unui număr și apoi îi fac dublul, ajung înapoi de unde am plecat?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Dublul și jumătatea se desfac una pe alta. Jumătatea lui șaizeci este treizeci, iar dublul lui treizeci este din nou șaizeci.', s: { creta: ['60 : 2 = 30', '30 × 2 = 60'], cretaY: 120 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcana. Ana are opt timbre. Ion are cu trei mai multe decât Ana. Maria are de trei ori mai multe decât Ana. Privește segmentele: cine are cele mai multe timbre?', s: { obiecte: TIMBRE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cu trei mai multe înseamnă că adunăm: opt plus trei, unsprezece. De trei ori mai multe înseamnă că înmulțim: trei ori opt, douăzeci și patru. Maria are cele mai multe.', s: { creta: ['Ion: 8 + 3 = 11', 'Maria: 3 × 8 = 24'], cretaY: 250 } },
  { c: 'B', q: { text: 'Ai 20 de lei. Fratele are cu 4 lei mai puțin. Câți lei are?', rostit: 'Ai douăzeci de lei. Fratele tău are cu patru lei mai puțin. Câți lei are fratele?', var: [16, 5, 24], corect: 16, bine: 'Corect! Cu patru mai puțin înseamnă că scădem: douăzeci minus patru egal șaisprezece.', rau: 'Cu patru mai puțin înseamnă o scădere: douăzeci minus patru egal șaisprezece.' }, s: { obiecte: [], creta: ['cu 4 mai puțin'], cretaY: 150 } },
  { c: 'B', q: { text: 'Ai 20 de lei. Sora are de 4 ori mai puțini lei. Câți lei are?', rostit: 'Ai douăzeci de lei. Sora ta are de patru ori mai puțini lei. Câți lei are sora?', var: [5, 16, 80], corect: 5, bine: 'Bravo! De patru ori mai puțin înseamnă că împărțim: douăzeci împărțit la patru egal cinci.', rau: 'De patru ori mai puțin înseamnă o împărțire: douăzeci împărțit la patru egal cinci.' }, s: { creta: ['de 4 ori mai puțin'] } },
  { c: 'B', poza: 'arata', t: 'Ascultă bine cuvintele din problemă. Cu mai mult, adunăm. Cu mai puțin, scădem. De câteva ori mai mult, înmulțim. De câteva ori mai puțin, împărțim.', s: { obiecte: CUVINTE, creta: [] } },
  { c: 'B', q: { text: '🍎 Un pom are 15 mere. Alt pom are de 3 ori mai multe. Câte?', rostit: 'Un pom are cincisprezece mere. Al doilea pom are de trei ori mai multe mere. Câte mere are al doilea pom?', var: [45, 18, 5], corect: 45, bine: 'Perfect! De trei ori mai multe: trei ori cincisprezece egal patruzeci și cinci.', rau: 'De trei ori mai multe înseamnă înmulțire: trei ori cincisprezece egal patruzeci și cinci.' }, s: { obiecte: [{ k: 'pom', e: '🌳', m: 110, x: 312, y: 150 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Cu înseamnă plus sau minus, iar de câteva ori înseamnă înmulțire sau împărțire.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă fiecare cuvânt.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Dublul, triplul, jumătatea, sfertul', randuri: ['Dublul: de două ori. Triplul: de trei ori.', 'Jumătatea: împărțim la doi. Sfertul: împărțim la patru.', 'Cu 3 mai mult: adunăm. De 3 ori mai mult: înmulțim.', 'Cu 3 mai puțin: scădem. De 3 ori mai puțin: împărțim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Dublul: ori 2. Triplul: ori 3. Jumătatea: împărțit la 2. Sfertul: împărțit la 4. Cu mai mult sau mai puțin: adunăm sau scădem. De câteva ori: înmulțim sau împărțim.' });
  return [
    e('Dublul lui 45 = ?', 'Cât este dublul lui patruzeci și cinci?', 90, [47, 80]),
    e('Triplul lui 31 = ?', 'Cât este triplul lui treizeci și unu?', 93, [34, 62]),
    e('Jumătatea lui 68 = ?', 'Cât este jumătatea lui șaizeci și opt?', 34, [32, 17]),
    e('Sfertul lui 80 = ?', 'Cât este sfertul lui optzeci?', 20, [40, 76]),
    e('12 cu 5 mai mult = ?', 'Ce număr este cu cinci mai mare decât doisprezece?', 17, [60, 7]),
    e('12 de 3 ori mai mult = ?', 'Ce număr este de trei ori mai mare decât doisprezece?', 36, [15, 4]),
  ];
}
