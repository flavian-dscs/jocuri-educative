// Matematică, clasa a III-a (varianta Completă): de ce apare zeroul (zece unități = o zece, zece zeci = o sută, zece sute = o mie),
// înmulțirea cu 10, cu 100 și cu 1000 în tabelul ordinelor, înmulțirea cu zeci și sute întregi (și când ambii factori au zerouri),
// drumul invers (ce număr ori zece dă…), capcanele (zerourile din produsul cifrelor, zeroul din mijloc, numărul de zerouri),
// aplicații: metri și centimetri, lei și bani, kilograme. Profesor: Cifo.
import { FINAL, nota } from './comun.mjs';

export const LECTIE = { id: 'cl3-inmultire-10-100-complet', baza: 'cl3-inmultire-10-100', titlu: 'Înmulțirea cu 10 și cu 100', icon: '💯', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-inmultire-10-100'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// tabelul ordinelor: mii, sute, zeci, unități
const COL = { M: 162, S: 262, Z: 362, U: 462 };
const ANTET = [['M', 'mii'], ['S', 'sute'], ['Z', 'zeci'], ['U', 'unități']].map(([c, l]) => ({ k: `h${c}`, w: c, l, box: true, bg: '#bfdbfe', m: 30, x: COL[c], y: 60 }));
// cifrele, fiecare cu cheia ei (se mută animat dintr-o coloană în alta); zerourile noi sunt galbene
const tabel = (cifre) => [...ANTET, ...cifre.map(([k, w, c]) => ({ k, w, box: true, m: 44, x: COL[c], y: 160, bg: k.startsWith('zero') ? '#fde68a' : undefined, lumina: k.startsWith('zero') }))];
const T46 = tabel([['d4', '4', 'Z'], ['d6', '6', 'U']]);
const T460 = tabel([['d4', '4', 'S'], ['d6', '6', 'Z'], ['zero1', '0', 'U']]);
const T4600 = tabel([['d4', '4', 'M'], ['d6', '6', 'S'], ['zero1', '0', 'Z'], ['zero2', '0', 'U']]);
const T7 = tabel([['d7', '7', 'U']]);
const T7000 = tabel([['d7', '7', 'M'], ['zero1', '0', 'S'], ['zero2', '0', 'Z'], ['zero3', '0', 'U']]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm să înmulțim foarte repede cu zece, cu o sută și chiar cu o mie. Apoi folosim trucul la zeci întregi, la bani și la măsurători.' },
  { c: 'C', poza: 'gandeste', t: 'Șapte ori zece fac șaptezeci, asta o știu. Dar de unde apare zeroul?' },
  { c: 'B', poza: 'arata', t: 'Hai să vedem. Zece unități fac o zece, zece zeci fac o sută, iar zece sute fac o mie. Fiecare ordin este de zece ori mai mare decât cel din dreapta lui.', s: { obiecte: ANTET, creta: ['10 unități = 1 zece', '10 zeci = 1 sută', '10 sute = 1 mie'], cretaY: 150 } },
  { c: 'B', q: { text: 'Câte zeci are o sută?', rostit: null, var: [10, 100, 1], corect: 10, bine: 'Corect! Zece zeci fac o sută. De aceea o sută este de zece ori mai mare decât zece.', rau: 'O sută înseamnă zece zeci: zece, douăzeci, treizeci, și tot așa până la o sută.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai patruzeci și șase de bancnote de zece lei. Fiecare bancnotă este o zece, deci ai patruzeci și șase de zeci. Asta înseamnă patru sute șaizeci de lei.', s: { obiecte: [nota('n10', 10, 260, 110, 40), { k: 'ori', w: '× 46', m: 40, x: 430, y: 110 }], creta: ['46 de zeci = 460'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Acum în tabelul ordinelor. Patruzeci și șase are patru zeci și șase unități.', s: { obiecte: T46, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ori zece, fiecare cifră urcă un ordin, adică se mută un loc spre stânga. Unitățile devin zeci, iar zecile devin sute. La unități rămâne un loc gol și scriem acolo zero.', s: { obiecte: T460, creta: ['46 × 10 = 460'], cretaY: 270 } },
  { c: 'B', q: { text: '390 × 10 = ?', rostit: 'Trei sute nouăzeci ori zece. Cât fac?', var: [3900, 390, 39000], corect: 3900, bine: 'Bravo! Numărul avea deja un zero, iar noi mai adăugăm unul: trei mii nouă sute.', rau: 'Zeroul care exista rămâne, iar ori zece mai adăugăm unul: trei mii nouă sute.' }, s: { obiecte: [], creta: ['390 × 10 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Ori o sută înseamnă ori zece și încă o dată ori zece. Cifrele urcă două ordine, iar la zeci și la unități scriem câte un zero. Patruzeci și șase ori o sută egal patru mii șase sute.', s: { obiecte: T4600, creta: ['46 × 100 = 4600'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Și ori o mie? Cifrele urcă trei ordine, deci adăugăm trei zerouri. Șapte ori o mie egal șapte mii. Cu numerele până la zece mii, înmulțim cu o mie numere de o cifră.', s: { obiecte: T7, creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Privește cum urcă șapte, de la unități până la mii. În urma lui au rămas trei locuri goale, cu trei zerouri.', s: { obiecte: T7000, creta: ['7 × 1000 = 7000'], cretaY: 270 } },
  { c: 'B', q: { text: '85 × 100 = ?', rostit: 'Optzeci și cinci ori o sută. Cât fac?', var: [8500, 850, 85000], corect: 8500, bine: 'Corect! Ori o sută, adăugăm două zerouri: opt mii cinci sute.', rau: 'Ori o sută, cifrele urcă două ordine și adăugăm două zerouri: opt mii cinci sute.' }, s: { obiecte: [], creta: ['85 × 100 = ?'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum înmulțim cu zeci întregi. Patruzeci înseamnă patru ori zece. Deci șase ori patruzeci: întâi șase ori patru, douăzeci și patru, apoi ori zece, două sute patruzeci.', s: { creta: ['6 × 40 = 6 × 4 × 10', '= 24 × 10', '!= 240'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Merge și când ambii factori se termină cu zero. Treizeci ori patruzeci: trei ori patru fac doisprezece. Apoi adăugăm două zerouri, câte unul de la fiecare factor. O mie două sute!', s: { creta: ['30 × 40 = 3 × 4 × 10 × 10', '= 12 × 100', '!= 1200'], cretaY: 110 } },
  { c: 'C', poza: 'gandeste', t: 'Încerc eu: opt ori trei sute. Opt ori trei fac douăzeci și patru. Adaug cele două zerouri: două mii patru sute.', s: { creta: ['8 × 300 = 8 × 3 × 100', '= 24 × 100', '!= 2400'], cretaY: 110 } },
  { c: 'B', q: { text: '70 × 60 = ?', rostit: 'Șaptezeci ori șaizeci. Cât fac?', var: [4200, 420, 42000], corect: 4200, bine: 'Bravo! Șapte ori șase fac patruzeci și doi, plus două zerouri: patru mii două sute.', rau: 'Șapte ori șase fac patruzeci și doi. Fiecare factor are câte un zero, deci adăugăm două: patru mii două sute.' }, s: { creta: ['70 × 60 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Putem merge și înapoi. Ce număr înmulțit cu zece dă cinci sute treizeci? Ștergem zeroul de la sfârșit: cincizeci și trei. Asta este împărțirea la zece.', s: { creta: ['? × 10 = 530', '53 × 10 = 530', '!530 : 10 = 53'], cretaY: 110 } },
  { c: 'B', q: { text: '? × 100 = 6700', rostit: 'Ce număr înmulțit cu o sută dă șase mii șapte sute?', var: [67, 670, 6700], corect: 67, bine: 'Corect! Ștergem cele două zerouri de la sfârșit: șaizeci și șapte. Verificăm: șaizeci și șapte ori o sută egal șase mii șapte sute.', rau: 'Ori o sută adaugă două zerouri. Înapoi, le ștergem pe amândouă: șaizeci și șapte.' }, s: { creta: ['? × 100 = 6700'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și douăzeci ori cincizeci? Doi ori cinci fac zece, adaug două zerouri... o sută?', s: { creta: ['20 × 50 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Aproape! Aceasta este prima capcană. Doi ori cinci fac zece, iar zece are deja zeroul lui. Îl păstrăm și adăugăm încă două: o mie.', s: { creta: ['20 × 50 = 2 × 5 × 100', '= 10 × 100', '!= 1000'], cretaY: 110 } },
  { c: 'B', q: { text: '40 × 50 = ?', rostit: 'Patruzeci ori cincizeci. Cât fac?', var: [2000, 200, 20000], corect: 2000, bine: 'Excelent! Patru ori cinci fac douăzeci, cu zeroul lui. Adăugăm încă două zerouri: două mii.', rau: 'Patru ori cinci fac douăzeci. Păstrăm zeroul din douăzeci și adăugăm încă două: două mii.' }, s: { creta: ['40 × 50 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zeroul din mijlocul numărului. La două sute cinci ori zece, nu mutăm zeroul la sfârșit. Toate cifrele urcă un ordin, apoi scriem un zero la unități.', s: { creta: ['205 × 10 = 2050 ✔', '205 × 10 = 2500 ✘'], cretaY: 130 } },
  { c: 'B', q: { text: '106 × 10 = ?', rostit: 'O sută șase ori zece. Cât fac?', var: [1060, 1600, 116], corect: 1060, bine: 'Corect! Cifrele unu, zero și șase urcă un ordin, iar la unități scriem zero: o mie șaizeci.', rau: 'Zeroul din mijloc rămâne la locul lui între cifre. Adăugăm un zero la sfârșit: o mie șaizeci.' }, s: { creta: ['106 × 10 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: numărul de zerouri. Ori zece adăugăm un zero, ori o sută două, ori o mie trei. Numără zerourile din factor înainte să scrii rezultatul.', s: { creta: ['× 10: un zero', '× 100: două zerouri', '× 1000: trei zerouri'], cretaY: 110 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Trucul ne ajută la măsurători. Un metru are o sută de centimetri. Șase metri au de șase ori mai mult: șase sute de centimetri.', s: { obiecte: [{ k: 'rigla', e: '📏', m: 80, x: 312, y: 80 }], creta: ['1 m = 100 cm', '6 m = 6 × 100 cm = 600 cm'], cretaY: 180 } },
  { c: 'B', q: { text: 'O panglică are 4 m. Câți cm are?', rostit: 'O panglică are patru metri. Câți centimetri are?', var: ['400 cm', '40 cm', '4000 cm'], corect: '400 cm', bine: 'Bravo! Patru ori o sută egal patru sute de centimetri.', rau: 'Un metru are o sută de centimetri. Patru metri au patru ori o sută: patru sute de centimetri.' } },
  { c: 'B', poza: 'arata', t: 'Și la bani. Un leu are o sută de bani, deci cinci lei au cinci sute de bani. Iar zece bancnote de o sută de lei fac o mie de lei.', s: { obiecte: [{ ...nota('n100', 100, 312, 80, 36), bg: '#bae6fd' }], creta: ['1 leu = 100 de bani', '5 × 100 = 500 de bani', '10 × 100 lei = 1000 lei'], cretaY: 170 } },
  { c: 'B', q: { text: '🍎 O ladă are 30 kg de mere. Câte kg sunt în 8 lăzi?', rostit: 'O ladă are treizeci de kilograme de mere. Câte kilograme sunt în opt lăzi?', var: [240, 38, 2400], corect: 240, bine: 'Corect! Opt ori trei fac douăzeci și patru, plus un zero: două sute patruzeci de kilograme.', rau: 'Opt ori treizeci: opt ori trei fac douăzeci și patru, apoi adăugăm un zero. Două sute patruzeci de kilograme.' }, s: { obiecte: [{ k: 'lada', e: '🍎', m: 90, x: 312, y: 90 }], creta: ['8 × 30 = ?'], cretaY: 220 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Înmulțesc cifrele fără zerouri, apoi adaug la sfârșit toate zerourile, din ambii factori.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte trucul zerourilor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțirea cu 10, 100 și 1000', randuri: ['Ori 10, cifrele urcă un ordin: 46 × 10 = 460.', 'Ori 100 adăugăm două zerouri, ori 1000 trei zerouri.', 'Zeci întregi: 6 × 40 = 6 × 4 × 10 = 240.', 'Păstrăm toate zerourile: 20 × 50 = 10 × 100 = 1000.', 'Înapoi, ștergem zerourile: 530 : 10 = 53.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Înmulțește cifrele fără zerouri, apoi adaugă la sfârșit toate zerourile din ambii factori.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('72 × 10 = ?', 'Șaptezeci și doi ori zece. Cât fac?', 720, [7200, 82], 'Ori zece, adaugă un zero.'),
    b('9 × 100 = ?', 'Nouă ori o sută. Cât fac?', 900, [90, 9000], 'Ori o sută, adaugă două zerouri.'),
    b('5 × 70 = ?', 'Cinci ori șaptezeci. Cât fac?', 350, [3500, 75], 'Cinci ori șapte, apoi adaugă un zero.'),
    // mediu
    e('308 × 10 = ?', 'Trei sute opt ori zece. Cât fac?', 3080, [3800, 318], 'Zeroul din mijloc rămâne la locul lui.'),
    e('60 × 50 = ?', 'Șaizeci ori cincizeci. Cât fac?', 3000, [300, 30000], 'Șase ori cinci fac treizeci, care are deja un zero.'),
    e('? × 10 = 940', 'Ce număr înmulțit cu zece dă nouă sute patruzeci?', 94, [940, 9400], 'Mergi înapoi: șterge zeroul de la sfârșit.'),
    // de gândire
    e('📏 Câți cm au 3 m și încă 25 cm?', 'Câți centimetri au trei metri și încă douăzeci și cinci de centimetri?', '325 cm', ['55 cm', '3025 cm'], 'Un metru are o sută de centimetri. Află întâi câți centimetri au trei metri.'),
    e('🎫 Un bilet costă 40 de lei. Câți lei costă 20 de bilete?', 'Un bilet la spectacol costă patruzeci de lei. Câți lei costă douăzeci de bilete?', 800, [80, 8000], 'Patru ori doi, apoi adaugă zerourile din ambii factori.'),
  ];
}
