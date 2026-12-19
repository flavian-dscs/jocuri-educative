// Matematică, clasa a IV-a: Înmulțirea și împărțirea cu 10, 100, 1 000 pentru numere până la 1 000 000: cifrele urcă sau coboară
// unul, două, trei ordine în tabelul cu clase; adăugăm sau ștergem zerouri; probleme simple. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-inmultire-impartire-10-100-1000', titlu: 'Înmulțirea și împărțirea cu 10, 100, 1 000', icon: '💯', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-inmultire-impartire-10-100-1000'] };
export const CAPITOLE = ['Pornim', 'Înmulțim', 'Împărțim', 'Încearcă tu', 'Regula'];

// tabelul cu clase: SM ZM UM | S Z U; ordinul 0 = unitățile (dreapta), ordinul 5 = sutele de mii (stânga)
const XO = [522, 452, 382, 242, 172, 102];
const ANTET = [
  { k: 'clM', w: 'clasa miilor', box: true, bg: '#bfdbfe', m: 20, x: 172, y: 50 },
  { k: 'clU', w: 'clasa unităților', box: true, bg: '#bbf7d0', m: 20, x: 452, y: 50 },
  ...['U', 'Z', 'S', 'UM', 'ZM', 'SM'].map((w, o) => ({ k: `h${o}`, w, m: 24, c: '#fde68a', x: XO[o], y: 105 })),
];
// p = prefixul cheilor; cifrele numărului (fiecare cu cheia ei, ca să se mute animat); z = câte zerouri noi stau la sfârșit (galbene)
const tabel = (p, cifre, z = 0) => [
  ...ANTET,
  ...cifre.split('').map((w, i) => ({ k: `${p}${i}`, w, box: true, m: 44, x: XO[cifre.length - 1 - i + z], y: 170 })),
  ...Array.from({ length: z }, (_, j) => ({ k: `${p}z${j}`, w: '0', box: true, m: 44, x: XO[j], y: 170, bg: '#fde68a', lumina: true })),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a treia am înmulțit cu zece și cu o sută numere mici. Azi lucrăm cu numere până la un milion: înmulțim și împărțim cu zece, cu o sută și cu o mie.' },
  { c: 'C', poza: 'gandeste', t: 'Știu trucul cu zerourile! Dar merge și la numere mari? Și cum fac invers, la împărțire?' },
  { c: 'B', poza: 'arata', t: 'Merge peste tot, pentru că fiecare ordin este de zece ori mai mare decât cel din dreapta lui. Zece unități fac o zece, zece zeci fac o sută, iar zece sute fac o mie.', s: { obiecte: ANTET, creta: ['10 unități = 1 zece', '10 zeci = 1 sută', '10 sute = 1 mie'], cretaY: 160 } },

  // Înmulțim
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite numărul trei mii patru sute cincizeci și doi. Are trei unități de mii, patru sute, cinci zeci și două unități.', s: { obiecte: tabel('a', '3452'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ori zece, fiecare cifră urcă un ordin, adică se mută un loc spre stânga. La unități rămâne un loc gol și scriem acolo zero. Obținem treizeci și patru de mii cinci sute douăzeci.', s: { obiecte: tabel('a', '3452', 1), creta: ['3 452 × 10 = 34 520'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Ori o sută, cifrele urcă două ordine și scriem două zerouri. Trei mii patru sute cincizeci și doi ori o sută egal trei sute patruzeci și cinci de mii două sute.', s: { obiecte: tabel('a', '3452', 2), creta: ['3 452 × 100 = 345 200'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Ori o mie, cifrele urcă trei ordine și scriem trei zerouri. Patru sute șapte ori o mie egal patru sute șapte mii.', s: { obiecte: tabel('b', '407', 3), creta: ['407 × 1 000 = 407 000'], cretaY: 270 } },
  { c: 'B', q: { text: '2 708 × 100 = ?', rostit: 'Două mii șapte sute opt ori o sută. Cât fac?', var: ['270 800', '27 080', '2 708 000'], corect: '270 800', bine: 'Bravo! Adăugăm două zerouri la sfârșit: două sute șaptezeci de mii opt sute. Zeroul din mijloc rămâne la locul lui.', rau: 'Ori o sută, cifrele urcă două ordine și scriem două zerouri la sfârșit: două sute șaptezeci de mii opt sute.' }, s: { obiecte: [], creta: ['2 708 × 100 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '96 × 1 000 = ?', rostit: 'Nouăzeci și șase ori o mie. Cât fac?', var: ['96 000', '9 600', '960 000'], corect: '96 000', bine: 'Corect! Ori o mie scriem trei zerouri: nouăzeci și șase de mii.', rau: 'O mie are trei zerouri, deci adăugăm trei zerouri după nouăzeci și șase: nouăzeci și șase de mii.' }, s: { creta: ['96 × 1 000 = ?'], cretaY: 150 } },

  // Împărțim
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum drumul invers. Împărțirea la zece desface înmulțirea cu zece. Pornim de la treizeci și patru de mii cinci sute douăzeci.', s: { obiecte: tabel('a', '3452', 1), creta: ['34 520 : 10 = ?'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Fiecare cifră coboară un ordin, adică se mută un loc spre dreapta, iar zeroul de la unități dispare. Pe scurt, la împărțirea cu zece ștergem un zero de la sfârșit.', s: { obiecte: tabel('a', '3452'), creta: ['34 520 : 10 = 3 452'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Împărțit la o sută, ștergem două zerouri. Împărțit la o mie, ștergem trei zerouri. Uite ce se întâmplă cu opt sute șapte mii.', s: { obiecte: [], creta: ['807 000 : 10 = 80 700', '807 000 : 100 = 8 070', '807 000 : 1 000 = 807'], cretaY: 120 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă numărul nu are destule zerouri la sfârșit?' },
  { c: 'B', poza: 'arata', t: 'Atunci împărțirea are rest, iar asta o învățăm în altă lecție. Azi împărțim numere care au la sfârșit cel puțin atâtea zerouri câte are numărul la care împărțim.', s: { creta: ['56 000 : 100 ✔ (are trei zerouri)', '56 040 : 100 ✘ (are un singur zero)'], cretaY: 130 } },
  { c: 'B', q: { text: '56 000 : 100 = ?', rostit: 'Cincizeci și șase de mii împărțit la o sută. Cât fac?', var: ['560', '5 600', '56'], corect: '560', bine: 'Bravo! Ștergem două zerouri și rămâne cinci sute șaizeci.', rau: 'Împărțit la o sută ștergem exact două zerouri, nu pe toate: rămâne cinci sute șaizeci.' }, s: { creta: ['56 000 : 100 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '400 000 : 1 000 = ?', rostit: 'Patru sute de mii împărțit la o mie. Cât fac?', var: ['400', '4 000', '40'], corect: '400', bine: 'Corect! Ștergem trei zerouri și rămâne patru sute.', rau: 'O mie are trei zerouri, deci ștergem trei zerouri de la sfârșit: rămâne patru sute.' }, s: { creta: ['400 000 : 1 000 = ?'], cretaY: 150 } },

  // Încearcă tu
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Uită-te bine la semn: la înmulțire adăugăm zerouri, iar la împărțire le ștergem.', s: { creta: ['× 10, × 100, × 1 000: adăugăm zerouri', ': 10, : 100, : 1 000: ștergem zerouri'], cretaY: 130 } },
  { c: 'B', q: { text: '🥔 Un sac are 50 kg de cartofi. Câte kilograme au 100 de saci?', rostit: 'Un sac are cincizeci de kilograme de cartofi. Câte kilograme au o sută de saci?', var: ['5 000', '500', '50 000'], corect: '5 000', bine: 'Bravo! Cincizeci ori o sută: adăugăm două zerouri și obținem cinci mii de kilograme.', rau: 'Înmulțim cincizeci cu o sută. Adăugăm două zerouri după cincizeci: cinci mii de kilograme.' }, s: { obiecte: [{ k: 'sac', e: '🥔', m: 90, x: 312, y: 110 }], creta: ['50 × 100 = ?'], cretaY: 230 } },
  { c: 'B', q: { text: '📎 6 400 de agrafe se pun în cutii de câte 100. Câte cutii se umplu?', rostit: 'Șase mii patru sute de agrafe se pun în cutii de câte o sută. Câte cutii se umplu?', var: ['64', '640', '6 400'], corect: '64', bine: 'Corect! Împărțim la o sută și ștergem două zerouri: șaizeci și patru de cutii.', rau: 'Împărțim șase mii patru sute la o sută. Ștergem două zerouri: șaizeci și patru de cutii.' }, s: { obiecte: [{ k: 'agrafe', e: '📎', m: 90, x: 312, y: 110 }], creta: ['6 400 : 100 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Ori zece, o sută sau o mie adaug unul, două sau trei zerouri. Împărțit la ele, șterg tot atâtea zerouri.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte trucul zerourilor, la înmulțire și la împărțire.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Cu 10, 100 și 1 000', randuri: ['Ori 10 adăugăm un zero, ori 100 două, ori 1 000 trei.', 'La înmulțire, cifrele urcă: 3 452 × 10 = 34 520.', 'Împărțit la 10, 100, 1 000 ștergem tot atâtea zerouri.', 'La împărțire, cifrele coboară: 807 000 : 1 000 = 807.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ori zece, o sută sau o mie adaugi unul, două sau trei zerouri. Împărțit la ele, ștergi tot atâtea zerouri de la sfârșit.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('4 615 × 10 = ?', 'Patru mii șase sute cincisprezece ori zece. Cât fac?', '46 150', ['461 500', '4 625']),
    e('72 × 1 000 = ?', 'Șaptezeci și doi ori o mie. Cât fac?', '72 000', ['7 200', '720 000']),
    e('9 300 : 100 = ?', 'Nouă mii trei sute împărțit la o sută. Cât fac?', '93', ['930', '903']),
    e('508 000 : 1 000 = ?', 'Cinci sute opt mii împărțit la o mie. Cât fac?', '508', ['58', '5 080'], 'Ștergi trei zerouri de la sfârșit. Zeroul din mijloc rămâne.'),
    e('? × 100 = 64 000', 'Ce număr înmulțit cu o sută dă șaizeci și patru de mii?', '640', ['6 400', '64'], 'Mergi înapoi: împarte la o sută, adică șterge două zerouri.'),
    e('🚚 10 camioane duc câte 2 450 kg. Câte kilograme în total?', 'Zece camioane duc fiecare câte două mii patru sute cincizeci de kilograme. Câte kilograme duc în total?', '24 500', ['2 460', '245 000'], 'Înmulțește cu zece: adaugă un zero.'),
  ];
}
