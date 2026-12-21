// Joc și mișcare, clasa a IV-a: ștafete cu mers și alergare, cu schimbări de direcție: încălzirea, cum ne întoarcem
// (încetinim, îndoim genunchii, privim, pornim cu pași mici), zigzag, ocolirea jalonului, trecerea peste obstacole joase;
// Naveta spațială (transport, punere și culegere de obiecte), Figurile geometrice și Calculatoarele (jocuri care
// consolidează matematica), în variante simple, pentru clasă. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-mers-alergare-directie', titlu: 'Ștafete cu mers și alergare, cu schimbări de direcție', icon: '🔀', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-joc-miscare-mers-alergare-directie'] };
export const CAPITOLE = ['Pornim', 'Schimbăm direcția', 'Naveta spațială', 'Figuri și calcule', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['nv', '🚀', 'Naveta spațială'], ['fg', '🔺', 'Figurile geometrice'], ['cl', '🧮', 'Calculatoarele']], 170, { m: 90 });
const INCALZIRE = coloanaCuv([['i1', 'Mers pe vârfuri și pe călcâie'], ['i2', 'Alergare ușoară'], ['i3', 'Rotiri de glezne și genunchi']], 110, { m: 24, bg: '#dcfce7' }, 72);
const DIRECTIE = coloanaCuv([['d1', '1. Încetinesc puțin'], ['d2', '2. Îndoi genunchii'], ['d3', '3. Privesc noua direcție'], ['d4', '4. Pornesc cu pași mici']], 80, { m: 24 }, 66);
const ZIGZAG = [
  et('z', 'alergare în zigzag', 312, 36, '#bbf7d0', 22),
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `j${i}`, e: '🔺', m: 40, x: 130 + i * 95, y: i % 2 ? 250 : 120 })),
  ob('alerg', '🏃', '', 50, 300, 60),
];
const NAVETA = [
  ob('baza', '🌍', 'baza de lansare', 70, 200, 80),
  ...[0, 1, 2].map((i) => ({ k: `c${i}`, e: '⭕', m: 60, x: 250 + i * 130, y: 200 })),
  ob('cub', '📦', 'cuburile', 70, 320, 44),
  ob('om', '🧑‍🚀', '', 170, 110, 60),
];
const FIGURI = [
  et('card', 'PĂTRAT', 312, 40, '#bfdbfe', 28),
  ob('a', '🧒', '', 220, 140, 50), ob('b', '👧', '', 404, 140, 50), ob('c', '🧒', '', 404, 300, 50), ob('d', '👧', '', 220, 300, 50),
  et('v', '4 vârfuri = 4 copii', 312, 220, '#fde68a', 20),
];
const CALC = [
  ob('ech', '🧒', 'echipa', 60, 200, 60),
  ...[0, 1, 2].map((i) => ({ k: `j${i}`, e: '🔺', m: 36, x: 180 + i * 110, y: i % 2 ? 260 : 150 })),
  ob('tabla', '📋', 'tabla cu exerciții', 540, 200, 80),
  et('ex', '7 × 8 = ?', 540, 90, '#fffbea', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi alergăm în ștafete, dar nu doar în linie dreaptă: schimbăm direcția, ocolim jaloane, trecem peste obstacole și chiar facem calcule din mers!', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Înainte de orice ștafetă ne încălzim: mers pe vârfuri și pe călcâie, apoi alergare ușoară, rotiri de glezne și de genunchi. Mușchii încălziți se lovesc mai greu.', s: { obiecte: INCALZIRE } },
  { c: 'C', poza: 'gandeste', t: 'Eu la ștafetă fug cât pot de repede și nu mă uit în jur.' },
  { c: 'B', poza: 'arata', t: 'Viteza e bună, dar numai cu ochii deschiși! Alergăm cu privirea înainte, păstrăm distanța față de colegi, iar după linia de sosire încetinim treptat.' },
  { c: 'B', q: { text: 'La ștafetă, după linia de sosire...', var: ['încetinesc treptat', 'mă opresc brusc', 'mă arunc pe jos'], corect: 'încetinesc treptat', bine: 'Corect! Încetinim treptat, ca un tren care intră în gară.', rau: 'Oprirea bruscă ne poate răsuci glezna. După sosire încetinim treptat.' } },

  // Schimbăm direcția
  { cap: 1, c: 'B', poza: 'arata', t: 'Când schimbăm direcția în alergare, facem patru lucruri: încetinim puțin, îndoim genunchii, privim încotro vrem să mergem și pornim cu pași mici și repezi.', s: { obiecte: DIRECTIE } },
  { c: 'B', poza: 'arata', t: 'În zigzag alergăm printre jaloane așezate pe două rânduri. La fiecare jalon schimbăm direcția, fără să-l atingem.', s: { obiecte: ZIGZAG } },
  { c: 'B', poza: 'arata', t: 'La jalonul de la capăt facem ocolirea: alergăm în jurul lui și ne întoarcem. Regula clasei: toți ocolim jalonul prin aceeași parte. Așa fiecare știe pe unde vine colegul.', s: { obiecte: cu(ZIGZAG, 'j4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Peste obstacolele joase, ca un baston pus pe două cuburi, trecem cu un pas lung, ca peste o băltoacă. Nu călcăm pe obstacol și nu sărim pe el.', s: { obiecte: [ob('ob', '🚧', 'obstacol jos', 312, 180, 90)] } },
  { c: 'B', q: { text: 'Ce faci înainte să schimbi direcția?', var: ['încetinesc și îndoi genunchii', 'închid ochii', 'alerg mai tare'], corect: 'încetinesc și îndoi genunchii', bine: 'Bravo! Genunchii îndoiți ne țin în echilibru la întoarcere.', rau: 'La întoarcere încetinim puțin și îndoim genunchii. Așa nu alunecăm și nu cădem.' }, s: { obiecte: cu(DIRECTIE, ['d1', 'd2'], { lumina: true }) } },

  // Naveta spațială
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul joc: Naveta spațială, în varianta clasei. Fiecare echipă stă în coloană la baza de lansare. Pe drum sunt trei cercuri, ca trei stații spațiale.', s: { obiecte: NAVETA } },
  { c: 'B', poza: 'arata', t: 'Primul astronaut ia trei cuburi și pune câte unul în fiecare cerc. Se întoarce și bate palma cu următorul. Acesta culege cuburile, unul câte unul, și le aduce înapoi la bază.', s: { obiecte: cu(NAVETA, ['c0', 'c1', 'c2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci unul pune, următorul culege, și tot așa, până ajunge rândul tuturor!' },
  { c: 'B', poza: 'arata', t: 'Exact! Cubul se pune în cerc, nu se aruncă. Dacă un cub iese din cerc, astronautul se întoarce și îl așază la loc. Câștigă echipa care termină prima, cu toate cuburile la locul lor.' },
  { c: 'B', q: { text: 'La Naveta spațială, un cub a ieșit din cerc. Ce faci?', var: ['îl așez la loc', 'îl las acolo', 'îl arunc spre cerc'], corect: 'îl așez la loc', bine: 'Corect! Ne întoarcem și îl punem în cerc. Așa e cinstit.', rau: 'Cubul trebuie să stea în cerc. Ne întoarcem și îl așezăm la loc, cu mâna.' } },

  // Figuri și calcule
  { cap: 3, c: 'B', poza: 'arata', t: 'La Figurile geometrice alergăm liber prin sală. Când profesorul fluieră și ridică un cartonaș, ne grupăm repede și formăm figura pe jos. Fiecare copil este un vârf al ei.', s: { obiecte: FIGURI } },
  { c: 'B', q: { text: 'Profesorul arată cartonașul PĂTRAT. Câți copii are fiecare grup?', var: ['patru', 'trei', 'cinci'], corect: 'patru', bine: 'Corect! Pătratul are patru vârfuri, deci patru copii.', rau: 'Pătratul are patru vârfuri. Fiecare copil e un vârf, deci grupul are patru copii.' } },
  { c: 'B', poza: 'arata', t: 'La Calculatoarele alergăm în zigzag până la o tablă cu exerciții. Fiecare rezolvă un exercițiu, scrie rezultatul și se întoarce în fugă. Echipa primește un punct pentru fiecare rezultat corect.', s: { obiecte: CALC } },
  { c: 'B', q: { text: 'Exercițiul tău la Calculatoarele: 7 × 8. Ce scrii?', rostit: 'Exercițiul tău la Calculatoarele: șapte ori opt. Ce scrii?', var: [56, 54, 48], corect: 56, bine: 'Bravo! Șapte ori opt fac cincizeci și șase.', rau: 'Șapte ori opt fac cincizeci și șase. Merită să gândești o clipă: un rezultat greșit nu aduce punct.' } },
  { c: 'B', poza: 'bucuros', t: 'Colegii nu strigă răspunsul de la coadă. Fiecare gândește singur, iar echipa îl încurajează: Hai, poți! Așa e cinstit și învățăm toți.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum alergăm în siguranță la ștafete cu schimbări de direcție.', s: { obiecte: [], card: { titlu: '⭐ Ștafete cu schimbări de direcție', randuri: ['Ne încălzim înainte de ștafetă', 'La întoarcere: încetinesc, îndoi genunchii, privesc', 'Ocolim jalonul toți prin aceeași parte', 'Obiectele le punem, nu le aruncăm', 'La calcule gândește fiecare singur'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La întoarcere încetinim, îndoim genunchii, privim noua direcție și pornim cu pași mici. În zigzag nu atingem jaloanele, iar jalonul de la capăt îl ocolim toți prin aceeași parte. Obiectele le punem în cerc, nu le aruncăm.' });
  return [
    e('În zigzag, alergăm printre jaloane...', null, 'fără să le atingem', ['dărâmându-le', 'sărind peste ele']),
    e('Înainte de o întoarcere în alergare...', null, 'îndoi genunchii', ['țin picioarele țepene', 'închid ochii']),
    e('La Naveta spațială, cuburile le...', null, 'punem în cercuri', ['aruncăm în cercuri', 'ascundem']),
    e('La Figurile geometrice, pentru TRIUNGHI grupul are...', null, 'trei copii', ['patru copii', 'doi copii']),
    e('🧮 La Calculatoarele: 9 × 6 = ?', 'La Calculatoarele: nouă ori șase fac?', 54, [56, 45]),
    e('Jalonul de la capăt îl ocolim...', null, 'toți prin aceeași parte', ['fiecare cum vrea', 'sărind peste el']),
  ];
}
