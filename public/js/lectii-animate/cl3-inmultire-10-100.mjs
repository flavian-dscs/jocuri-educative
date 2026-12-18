// Matematică, clasa a III-a: Înmulțirea cu 10 și cu 100 (cifrele se mută spre stânga în tabelul ordinelor, adăugăm zerouri); ori zeci și sute întregi. Profesor: Cifo.
import { FINAL, nota } from './comun.mjs';

export const LECTIE = { id: 'cl3-inmultire-10-100', titlu: 'Înmulțirea cu 10 și cu 100', icon: '💯', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-inmultire-10-100'] };
export const CAPITOLE = ['Pornim', 'Ori 10', 'Ori 100', 'Zeci întregi', 'Regula'];

// tabelul ordinelor: mii, sute, zeci, unități
const COL = { M: 162, S: 262, Z: 362, U: 462 };
const ANTET = [['M', 'mii'], ['S', 'sute'], ['Z', 'zeci'], ['U', 'unități']].map(([c, l]) => ({ k: `h${c}`, w: c, l, box: true, bg: '#bfdbfe', m: 30, x: COL[c], y: 60 }));
// cifrele, fiecare cu cheia ei (se mută animat dintr-o coloană în alta); zerourile noi sunt galbene
const tabel = (cifre) => [...ANTET, ...cifre.map(([k, w, c]) => ({ k, w, box: true, m: 44, x: COL[c], y: 160, bg: k.startsWith('zero') ? '#fde68a' : undefined, lumina: k.startsWith('zero') }))];
const T23 = tabel([['d2', '2', 'Z'], ['d3', '3', 'U']]);
const T230 = tabel([['d2', '2', 'S'], ['d3', '3', 'Z'], ['zero1', '0', 'U']]);
const T2300 = tabel([['d2', '2', 'M'], ['d3', '3', 'S'], ['zero1', '0', 'Z'], ['zero2', '0', 'U']]);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm unul dintre cele mai rapide trucuri din matematică: cum înmulțim cu zece și cu o sută.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că șapte ori zece fac șaptezeci. Dar douăzeci și trei ori zece?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hai să ne gândim la bani. Ai douăzeci și trei de bancnote de zece lei. Fiecare bancnotă este o zece. Douăzeci și trei de zeci fac două sute treizeci de lei.', s: { obiecte: [nota('n10', 10, 312, 110, 40), { k: 'ori', w: '× 23', m: 40, x: 470, y: 110 }], creta: ['23 de zeci = 230'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Acum privim tabelul ordinelor. Douăzeci și trei are două zeci și trei unități.', s: { obiecte: T23, creta: [] } },
  { c: 'B', poza: 'arata', t: 'La înmulțirea cu zece, fiecare cifră se mută cu un loc spre stânga. Zecile devin sute, unitățile devin zeci. Locul unităților rămâne gol, așa că scriem acolo un zero.', s: { obiecte: T230, creta: ['23 × 10 = 230'], cretaY: 270 } },
  { c: 'B', poza: 'bucuros', t: 'Pe scurt: când înmulțim un număr cu zece, îi adăugăm un zero la sfârșit.', s: { creta: ['23 × 10 = 230', '!adăugăm un zero'], cretaY: 250 } },
  { c: 'B', q: { text: '47 × 10 = ?', rostit: 'Patruzeci și șapte ori zece. Cât fac?', var: [470, 4700, 57], corect: 470, bine: 'Bravo! Adăugăm un zero: patru sute șaptezeci.', rau: 'Ori zece, adăugăm un singur zero la sfârșit: patru sute șaptezeci.' }, s: { obiecte: [], creta: ['47 × 10 = ?'], cretaY: 150 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și ori o sută? O sută înseamnă zece ori zece. Deci cifrele se mută cu două locuri spre stânga, iar în urma lor scriem două zerouri.', s: { obiecte: T23, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Douăzeci și trei ori o sută egal două mii trei sute. Adică douăzeci și trei de sute!', s: { obiecte: T2300, creta: ['23 × 100 = 2300'], cretaY: 270 } },
  { c: 'B', q: { text: '8 × 100 = ?', rostit: 'Opt ori o sută. Cât fac?', var: [800, 80, 8000], corect: 800, bine: 'Corect! Opt sute: am adăugat două zerouri.', rau: 'Ori o sută, adăugăm două zerouri: opt sute.' }, s: { obiecte: [], creta: ['8 × 100 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă numărul se termină deja cu zero? De exemplu, cincizeci ori zece?' },
  { c: 'B', poza: 'arata', t: 'Regula rămâne aceeași: adăugăm încă un zero. Cincizeci ori zece egal cinci sute. O sută douăzeci ori zece egal o mie două sute.', s: { creta: ['50 × 10 = 500', '120 × 10 = 1200'], cretaY: 120 } },
  { c: 'B', q: { text: '60 × 100 = ?', rostit: 'Șaizeci ori o sută. Cât fac?', var: [6000, 600, 60000], corect: 6000, bine: 'Perfect! Lângă șaizeci adăugăm două zerouri: șase mii.', rau: 'Ori o sută, adăugăm două zerouri după șaizeci: șase mii.' }, s: { creta: ['60 × 100 = ?'], cretaY: 150 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cu acest truc înmulțim și cu zeci întregi. Patru ori treizeci: treizeci este trei ori zece. Patru ori trei egal doisprezece, apoi ori zece: o sută douăzeci.', s: { creta: ['4 × 30 = 4 × 3 × 10', '= 12 × 10', '!= 120'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'La fel cu sute întregi. Trei ori două sute: trei ori doi egal șase, apoi adăugăm două zerouri. Șase sute!', s: { creta: ['3 × 200 = 3 × 2 × 100', '!= 600'], cretaY: 130 } },
  { c: 'B', q: { text: '7 × 40 = ?', rostit: 'Șapte ori patruzeci. Cât fac?', var: [280, 2800, 47], corect: 280, bine: 'Bravo! Șapte ori patru egal douăzeci și opt, plus un zero: două sute optzeci.', rau: 'Șapte ori patru egal douăzeci și opt. Adăugăm un zero: două sute optzeci.' }, s: { creta: ['7 × 40 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '🖍️ 36 de cutii a câte 10 creioane. Câte creioane?', rostit: 'O cutie are zece creioane. Câte creioane sunt în treizeci și șase de cutii?', var: [360, 46, 3600], corect: 360, bine: 'Corect! Treizeci și șase ori zece egal trei sute șaizeci de creioane.', rau: 'Treizeci și șase de cutii a câte zece: treizeci și șase ori zece egal trei sute șaizeci.' }, s: { obiecte: [{ k: 'cr', e: '🖍️', m: 90, x: 312, y: 110 }], creta: ['36 × 10 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Ori zece adaug un zero, ori o sută adaug două zerouri.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte trucul zerourilor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțirea cu 10 și cu 100', randuri: ['Ori 10, adăugăm un zero: 23 × 10 = 230.', 'Ori 100, adăugăm două zerouri: 23 × 100 = 2300.', 'Zeci întregi: 4 × 30 = 4 × 3 × 10 = 120.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ori 10, adaugă un zero. Ori 100, adaugă două zerouri. La zeci întregi, înmulțește întâi cifrele.' });
  return [
    e('65 × 10 = ?', 'Șaizeci și cinci ori zece. Cât fac?', 650, [6500, 75]),
    e('9 × 100 = ?', 'Nouă ori o sută. Cât fac?', 900, [90, 109]),
    e('34 × 100 = ?', 'Treizeci și patru ori o sută. Cât fac?', 3400, [340, 134]),
    e('6 × 50 = ?', 'Șase ori cincizeci. Cât fac?', 300, [30, 56]),
    e('? × 10 = 720', 'Ce număr înmulțit cu zece dă șapte sute douăzeci?', 72, [720, 7]),
    e('💵 15 bancnote de 100 de lei. Câți lei?', 'Câți lei fac cincisprezece bancnote de o sută de lei?', 1500, [150, 115]),
  ];
}
