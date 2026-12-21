// Geografie, clasa a IV-a: Modificări observabile și repere de timp. Schimbări în natură care se repetă (ziua și
// noaptea, anotimpurile, forma Lunii) și schimbări făcute de oameni; ora (60 de minute), ziua (24 de ore – Pământul se
// rotește), săptămâna (7 zile), luna (28–31 de zile), anul (12 luni, 365 sau 366 de zile – Pământul înconjoară
// Soarele), cele patru anotimpuri; calendarul și anul bisect. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-repere-de-timp', titlu: 'Repere de timp: ora, ziua, săptămâna, anul, calendarul', icon: '🗓️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-geografie-repere-de-timp'] };
export const CAPITOLE = ['Pornim', 'Totul se schimbă', 'Ora, ziua, săptămâna', 'Anul și calendarul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const SCHIMBARI = [
  et('r0', 'se repetă', 160, 40, '#bbf7d0', 22), ob('r1', '🌞', 'ziua și noaptea', 90, 140, 56), ob('r2', '🍂', 'anotimpurile', 230, 140, 56), ob('r3', '🌗', 'forma Lunii', 160, 260, 56),
  et('n0', 'nu se repetă', 464, 40, '#fecaca', 22), ob('n1', '🏗️', 'o casă nouă', 394, 140, 56), ob('n2', '🛣️', 'un drum nou', 534, 140, 56), ob('n3', '🌳', 'un copac care crește', 464, 260, 56),
];
const UNITATI = [ob('u1', '⏱️', 'ora', 70, 130, 56), ob('u2', '🌓', 'ziua', 190, 130, 56), ob('u3', '7️⃣', 'săptămâna', 312, 130, 56), ob('u4', '🗓️', 'luna', 434, 130, 56), ob('u5', '🌍', 'anul', 554, 130, 56)];
const ANOTIMPURI = [ob('a1', '🌷', 'primăvara', 90, 140, 64), ob('a2', '☀️', 'vara', 240, 140, 64), ob('a3', '🍁', 'toamna', 390, 140, 64), ob('a4', '❄️', 'iarna', 540, 140, 64)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi și mă învârt mereu, ca planeta Pământ. Azi observăm cum se schimbă lumea din jur și cum măsurăm timpul: cu ora, ziua, săptămâna, anul și calendarul.', s: { obiecte: [ob('g', '🌍', '', 220, 160, 120), ob('c', '🗓️', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu observ că iarna se întunecă devreme, iar vara mă joc afară până seara târziu!' },

  // Totul se schimbă
  { cap: 1, c: 'B', poza: 'arata', t: 'Bine observat! În jurul nostru totul se schimbă. Unele schimbări se repetă mereu: ziua și noaptea, anotimpurile, forma Lunii. Altele nu se repetă: o casă nouă, un drum nou, un copac care crește.', s: { obiecte: SCHIMBARI } },
  { c: 'B', poza: 'arata', t: 'Schimbările care se repetă ne-au ajutat să măsurăm timpul. Ziua și noaptea au dat ziua. Drumul Pământului în jurul Soarelui a dat anul.' },
  { c: 'B', q: { text: 'Care dintre aceste schimbări se repetă mereu?', var: ['ziua și noaptea', 'construirea unui pod', 'deschiderea unui magazin'], corect: 'ziua și noaptea', bine: 'Corect! După fiecare zi vine o noapte, iar apoi din nou ziua.', rau: 'Podul și magazinul se construiesc o singură dată. Ziua și noaptea se repetă mereu.' } },

  // Ora, ziua, săptămâna
  { cap: 2, c: 'B', poza: 'arata', t: 'Cele mai folosite repere de timp sunt ora, ziua, săptămâna, luna și anul. O oră are șaizeci de minute.', s: { obiecte: cu(UNITATI, 'u1', { lumina: true }), creta: ['1 oră = 60 de minute'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Pământul se rotește în jurul axei sale. O rotire întreagă durează douăzeci și patru de ore: o zi și o noapte. Partea întoarsă spre Soare are zi, cealaltă are noapte.', s: { obiecte: cu(UNITATI, 'u2', { lumina: true }), creta: ['1 oră = 60 de minute', '1 zi = 24 de ore'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Șapte zile formează o săptămână: luni, marți, miercuri, joi, vineri, sâmbătă și duminică.', s: { obiecte: cu(UNITATI, 'u3', { lumina: true }), creta: ['1 oră = 60 de minute', '1 zi = 24 de ore', '1 săptămână = 7 zile'], cretaY: 220 } },
  { c: 'B', q: { text: 'Cât durează o rotire întreagă a Pământului în jurul axei sale?', var: ['o zi', 'o săptămână', 'un an'], corect: 'o zi', bine: 'Bravo! O rotire durează o zi, adică douăzeci și patru de ore.', rau: 'O rotire a Pământului în jurul axei sale aduce o zi și o noapte: douăzeci și patru de ore.' } },
  { c: 'B', q: { text: 'Câte zile are o săptămână?', var: [7, 5, 10], corect: 7, bine: 'Corect! De luni până duminică sunt șapte zile.', rau: 'Numără: luni, marți, miercuri, joi, vineri, sâmbătă, duminică. Sunt șapte zile.' } },

  // Anul și calendarul
  { cap: 3, c: 'B', poza: 'arata', t: 'Pământul face și un drum lung în jurul Soarelui. Un ocol întreg durează un an. Anul are douăsprezece luni și trei sute șaizeci și cinci de zile.', s: { obiecte: cu(UNITATI, ['u4', 'u5'], { lumina: true }), creta: ['1 an = 12 luni = 365 de zile'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'În timpul unui an trec patru anotimpuri: primăvara, vara, toamna și iarna. Fiecare durează cam trei luni.', s: { obiecte: ANOTIMPURI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Calendarul ne arată toate zilele anului, așezate pe luni și pe săptămâni. O dată la patru ani, februarie primește o zi în plus. Acel an are trei sute șaizeci și șase de zile și se numește an bisect.', s: { obiecte: [ob('cal', '🗓️', '', 200, 150, 110), et('b1', 'an bisect: 366 de zile', 430, 120, '#fde68a', 20), et('b2', '29 februarie', 430, 190, '#bfdbfe', 20)] } },
  { c: 'B', q: { text: 'Cât durează drumul Pământului în jurul Soarelui?', var: ['un an', 'o zi', 'o lună'], corect: 'un an', bine: 'Corect! Un ocol complet al Soarelui durează un an.', rau: 'Rotirea în jurul axei durează o zi. Ocolul întreg în jurul Soarelui durează un an.' } },
  { c: 'B', q: { text: 'Câte luni are un an?', var: [12, 10, 7], corect: 12, bine: 'Bravo! Din ianuarie până în decembrie sunt douăsprezece luni.', rau: 'Anul începe cu ianuarie și se termină cu decembrie: douăsprezece luni.' } },
  { c: 'C', poza: 'bucuros', t: 'Pe calendarul din bucătărie încercuiesc ziua mea de naștere și ziua în care începe vacanța!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte reperele de timp!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Repere de timp', randuri: ['1 oră = 60 de minute. 1 zi = 24 de ore.', '1 săptămână = 7 zile. 1 an = 12 luni.', 'Ziua: Pământul se rotește. Anul: Pământul ocolește Soarele.', 'An obișnuit: 365 de zile. An bisect: 366.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Oră: 60 de minute. Zi: 24 de ore. Săptămână: 7 zile. An: 12 luni.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câte minute are o oră?', null, 60, [100, 30]),
    e('Câte ore are o zi întreagă, cu tot cu noaptea?', null, 24, [12, 60]),
    e('Ce zi vine după vineri?', null, 'sâmbătă', ['joi', 'duminică'], 'Ordinea: luni, marți, miercuri, joi, vineri, sâmbătă, duminică.'),
    e('Câte anotimpuri are un an?', null, 4, [2, 12], 'Primăvara, vara, toamna, iarna.'),
    e('Câte zile are un an bisect?', null, 366, [365, 360], 'Anul bisect are o zi în plus: 29 februarie.'),
    e('Care schimbare NU se repetă?', null, 'construirea unei școli noi', ['venirea primăverii', 'apusul Soarelui'], 'O școală nouă se construiește o singură dată.'),
  ];
}
