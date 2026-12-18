// Matematică, clasa a III-a: Punctul și liniile (dreaptă, curbă, frântă deschisă/închisă); dreapta, semidreapta, segmentul și lungimea lui. Profesor: Cifo.
import { FINAL } from './comun.mjs';
import { desen, pe, linieCurba, linieFranta } from './grafice.mjs';

export const LECTIE = { id: 'cl3-linii', titlu: 'Punctul, dreapta, semidreapta și segmentul', icon: '✏️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-punct-linii-segment'] };
export const CAPITOLE = ['Pornim', 'Punctul și liniile', 'Trei linii drepte', 'Încearcă tu', 'Regula'];

// desenele cu creta au 300 × 120; așezate cu m = 300 în (x, y), un punct (px, py) din desen ajunge pe tablă în (x - 150 + px, y - 60 + py)
const D = (k, trasee, x = 312, y = 150, m = 300) => pe(k, desen(trasee), x, y, m);
const lit = (k, w, x, y, c = '#fde68a') => ({ k, w, m: 30, c, x, y });
const nume = (k, w, y, x = 520, bg = '#bfdbfe') => ({ k, w, box: true, bg, m: 22, x, y });
const DREAPTA = [{ d: 'M14 60 H286' }];
const SEMIDREAPTA = [{ p: [50, 60] }, { d: 'M50 60 H286' }, { p: [190, 60] }];
const SEGMENT = [{ p: [60, 60] }, { d: 'M60 60 H240' }, { p: [240, 60] }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi desenăm ca adevărații geometri: punctul și liniile, chiar și pe cele care nu se termină niciodată.' },
  { c: 'C', poza: 'gandeste', t: 'Linii care nu se termină? Cum le desenezi, dacă n-au capăt?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Răspunsul vine imediat. Începem cu cel mai mic desen: punctul. Îl facem cu vârful creionului și îi dăm un nume, o literă mare de tipar. Acesta este punctul A.', s: { obiecte: [D('p', [{ p: [150, 60] }]), lit('lA', 'A', 340, 125)] } },
  { c: 'B', poza: 'arata', t: 'Liniile pot fi drepte, curbe sau frânte. Linia frântă este făcută din mai multe bucăți drepte, lipite una de alta, ca un fulger.', s: { obiecte: [D('l1', DREAPTA, 230, 80, 260), D('l2', linieCurba(), 230, 200, 260), D('l3', linieFranta(), 230, 320, 260), nume('n1', 'linie dreaptă', 80), nume('n2', 'linie curbă', 200), nume('n3', 'linie frântă', 320)] } },
  { c: 'B', q: { text: 'Ce fel de linie este aceasta?', var: ['frântă', 'curbă', 'dreaptă'], corect: 'frântă', bine: 'Bravo! E făcută din bucăți drepte, ca o scară: o linie frântă.', rau: 'Linia are mai multe bucăți drepte, lipite una de alta. Este o linie frântă.' }, s: { obiecte: [D('sc', [{ d: 'M20 110 H80 V80 H140 V50 H200 V20 H280' }], 312, 160, 360)] } },
  { c: 'B', poza: 'arata', t: 'O linie frântă poate fi deschisă, ca scara, sau închisă, când capătul ei se întâlnește cu începutul. Linia frântă închisă înconjoară o figură.', s: { obiecte: [D('sc', [{ d: 'M20 110 H80 V80 H140 V50 H200 V20 H280' }], 170, 160, 260), D('inch', [{ d: 'M80 110 L50 55 L140 12 L240 40 L250 110 Z' }], 460, 160, 260), nume('n1', 'deschisă', 300, 170, '#fde68a'), nume('n2', 'închisă', 300, 460, '#bbf7d0')] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, trei linii drepte speciale. Dreapta merge mai departe la nesfârșit, în ambele părți. Pe caiet desenăm doar o bucată din ea și o numim cu literă mică: dreapta d.', s: { obiecte: [D('l1', DREAPTA, 280, 80), lit('ld', 'd', 420, 50), nume('n1', 'dreapta d', 80, 520)] } },
  { c: 'B', poza: 'arata', t: 'Semidreapta are un singur capăt, numit origine, și pleacă la nesfârșit într-o singură parte, ca raza unei lanterne. O numim după origine și încă un punct: semidreapta O A.', s: { obiecte: [D('l1', DREAPTA, 280, 80), lit('ld', 'd', 420, 50), nume('n1', 'dreapta d', 80, 520), D('l2', SEMIDREAPTA, 280, 200), lit('lO', 'O', 180, 170), lit('lA', 'A', 320, 170), nume('n2', 'semidreapta OA', 200, 520), { k: 'lant', e: '🔦', m: 40, x: 112, y: 200 }] } },
  { c: 'B', poza: 'arata', t: 'Segmentul are două capete. Începe într-un punct și se oprește în altul. Segmentul A B pornește din punctul A și se oprește în punctul B.', s: { obiecte: [D('l1', DREAPTA, 280, 80), lit('ld', 'd', 420, 50), nume('n1', 'dreapta d', 80, 520), D('l2', SEMIDREAPTA, 280, 200), lit('lO', 'O', 180, 170), lit('lA', 'A', 320, 170), nume('n2', 'semidreapta OA', 200, 520), D('l3', SEGMENT, 280, 320), lit('lA2', 'A', 190, 290), lit('lB2', 'B', 370, 290), nume('n3', 'segmentul AB', 320, 520)] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci doar segmentul îl pot măsura cu rigla, pentru că are două capete!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine gândit! Dreapta și semidreapta nu se termină, deci nu le putem măsura. Segmentul are o lungime: acesta măsoară șase centimetri.', s: { obiecte: [D('l3', SEGMENT, 312, 150), lit('lA2', 'A', 222, 120), lit('lB2', 'B', 402, 120), { k: 'rig', e: '📏', m: 70, x: 312, y: 230 }], creta: ['AB = 6 cm'], cretaY: 300 } },
  { c: 'B', q: { text: 'Câte capete are un segment?', var: [2, 1, 0], corect: 2, bine: 'Corect! Segmentul are două capete, de aceea îl putem măsura.', rau: 'Segmentul începe într-un punct și se oprește în altul: are două capete.' }, s: { obiecte: [D('l3', SEGMENT, 312, 160), lit('lA2', 'A', 222, 130), lit('lB2', 'B', 402, 130)], creta: [] } },
  { c: 'B', q: { text: 'Care linie are un singur capăt?', var: ['semidreapta', 'segmentul', 'dreapta'], corect: 'semidreapta', bine: 'Bravo! Semidreapta pleacă din origine și nu se mai oprește.', rau: 'Dreapta nu are capete, segmentul are două. Semidreapta are unul singur: originea.' }, s: { obiecte: [D('l1', DREAPTA, 312, 90), D('l2', SEMIDREAPTA, 312, 200), D('l3', SEGMENT, 312, 310)] } },
  { cap: 3, c: 'B', q: { text: 'Unim punctele A, B și C, două câte două. Câte segmente desenăm?', rostit: 'Unim punctele A, B și C, două câte două, cu rigla. Câte segmente desenăm?', var: [3, 2, 6], corect: 3, bine: 'Perfect! A B, B C și C A: trei segmente. Împreună formează un triunghi.', rau: 'Unim A cu B, B cu C și C cu A. Sunt trei segmente.' }, s: { obiecte: [D('tri', [{ p: [60, 105] }, { p: [150, 15] }, { p: [240, 105] }], 312, 160, 330), lit('tA', 'A', 190, 235), lit('tB', 'B', 312, 80), lit('tC', 'C', 435, 235)] } },
  { c: 'B', q: { text: 'Un segment are 3 cm, altul are 7 cm. Cu cât este mai lung al doilea?', rostit: 'Un segment are trei centimetri, altul are șapte centimetri. Cu cât este mai lung al doilea?', var: ['4 cm', '10 cm', '3 cm'], corect: '4 cm', bine: 'Bravo! Șapte minus trei fac patru centimetri.', rau: 'Ca să aflăm cu cât e mai lung, scădem: șapte minus trei fac patru centimetri.' }, s: { obiecte: [D('s1', [{ p: [30, 60] }, { d: 'M30 60 H120' }, { p: [120, 60] }], 312, 110, 300), D('s2', [{ p: [30, 60] }, { d: 'M30 60 H240' }, { p: [240, 60] }], 312, 220, 300), nume('n1', '3 cm', 110, 520, '#fde68a'), nume('n2', '7 cm', 220, 520, '#fde68a')], creta: ['7 - 3 = ?'], cretaY: 300 } },
  { c: 'C', poza: 'bucuros', t: 'Punctul e cel mai mic, segmentul are două capete, iar dreapta nu se oprește niciodată!', s: { creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte numele punctelor și ale liniilor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Punctul și liniile', randuri: ['Punctul se notează cu o literă mare: A.', 'Dreapta nu are capete. Semidreapta are un capăt.', 'Segmentul are două capete și se măsoară cu rigla.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Dreapta nu are capete, semidreapta are unul (originea), segmentul are două.' });
  return [
    e('Punctul se notează cu…', null, 'o literă mare', ['o cifră', 'o literă mică']),
    e('Linia făcută din bucăți drepte, lipite, se numește…', null, 'linie frântă', ['linie curbă', 'dreaptă']),
    e('Care linie se poate măsura cu rigla?', null, 'segmentul', ['dreapta', 'semidreapta']),
    e('Câte capete are o dreaptă?', null, 0, [1, 2]),
    e('Segmentul AB are 4 cm, segmentul CD are 6 cm. Câți centimetri au împreună?', 'Segmentul A B are patru centimetri, iar segmentul C D are șase centimetri. Câți centimetri au împreună?', '10 cm', ['2 cm', '24 cm']),
    e('Capătul semidreptei se numește…', null, 'origine', ['vârf', 'mijloc']),
  ];
}
