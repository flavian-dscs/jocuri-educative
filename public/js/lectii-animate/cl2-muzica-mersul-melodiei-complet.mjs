// Muzică și mișcare, clasa a II-a (varianta Completă): mersul melodiei – sunetul înalt (subțire) și jos (gros); drumul
// sunetelor pe tablă, citit de la stânga la dreapta; treaptă cu treaptă (pași mici) sau salt, în sus ori în jos;
// formele drumului: deal și vale; mersul melodiei pe instrumente (metalofonul: plăcuțele lungi sună jos, cele scurte
// sună înalt; pianul: spre dreapta sunetele urcă) și cu mâna, pe trei înălțimi; capcane (înalt nu înseamnă tare,
// lung nu înseamnă jos, citim drumul de la stânga); aplicăm: melodia desenează cuvintele (versuri originale),
// finalul care sună a întrebare sau încheiat. Fără notație muzicală. Varianta De bază: cl2-muzica-mersul-melodiei.
// Profesor: Noti.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-mersul-melodiei-complet', baza: 'cl2-muzica-mersul-melodiei', titlu: 'Mersul melodiei: trepte, salturi, dealuri și văi', icon: '📈', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-inalt-jos-mersul-melodiei'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecdd3';

// Cinci sunete, ca puncte pe tablă: cu cât punctul e mai sus, cu atât sunetul e mai înalt.
const drum = (ys, alt = {}, x0 = 104, dx = 104, pref = 'n', m = 44) => ys.map((y, i) => ({ k: `${pref}${i}`, e: '🔵', m, x: x0 + i * dx, y, ...alt }));
const eticheta = (k, w, bg = GALBEN, x = 312, y = 370) => ({ k, w, box: true, bg, m: 24, x, y });
// Două drumuri mici, câte cinci puncte, unul lângă altul.
const doua = (st, dr, pst = 'a', pdr = 'b') => [...drum(st, {}, 50, 56, pst, 34), ...drum(dr, {}, 350, 56, pdr, 34)];

const URCA = [300, 250, 200, 150, 100];
const TREPTE = [300, 260, 220, 180, 140];
const SALTURI = [290, 100, 100, 290, 290];
const DEAL = [290, 210, 130, 210, 290];
const VALE = [110, 190, 270, 190, 110];

// Metalofonul: plăcuțele lungi sună jos, cele scurte sună înalt.
const PLACUTE = ['▬▬▬▬▬▬', '▬▬▬▬▬', '▬▬▬▬', '▬▬▬', '▬▬'].map((w, i) => ({ k: `p${i}`, w, box: true, m: 26, bg: ['#fecaca', '#fed7aa', '#fde68a', '#bbf7d0', '#bfdbfe'][i], x: 80 + i * 116, y: 170, l: i === 0 ? 'sună jos' : i === 4 ? 'sună înalt' : '' }));
const MANA = coloanaCuv([['m1', '🙌 deasupra capului: sus'], ['m2', '✋ la piept: la mijloc'], ['m3', '👇 la genunchi: jos']], 90, { m: 26 }, 100);
const VERS = coloanaCuv([['v1', 'Urc pe scară, sus, la pod. ↗'], ['v2', 'Cade frunza jos, ușor. ↘'], ['v3', 'Mingea sare hop, în sus! ⤴']], 90, { m: 26, bg: GALBEN }, 100);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja că melodia urcă, coboară sau stă pe loc. Azi o urmărim ca niște exploratori: pe tablă, pe instrumente și cu mâna.', s: { obiecte: drum(DEAL), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Cum poate un sunet să stea sus, dacă n-are picioare?' },
  { c: 'B', poza: 'bucuros', t: 'Bună întrebare! Sus și jos sunt doar o imagine. Un sunet înalt e subțire, ca ciripitul unei păsărele. Un sunet jos e gros, ca mormăitul unui urs.', s: { obiecte: [{ k: 'pasare', e: '🐦', m: 80, x: 200, y: 80, l: 'sunet înalt, subțire' }, { k: 'urs', e: '🐻', m: 80, x: 424, y: 290, l: 'sunet jos, gros' }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe tablă, fiecare sunet e un punct. Cu cât sunetul e mai înalt, cu atât punctul stă mai sus. Citim drumul de la stânga la dreapta, ca pe un rând din carte.', s: { obiecte: [...drum(URCA), eticheta('et', 'citim așa ➡️')] } },
  { c: 'B', poza: 'arata', t: 'Când melodia trece la sunetul vecin, face un pas mic. Spunem că merge treaptă cu treaptă, ca pe o scară.', s: { obiecte: [...drum(TREPTE, { lumina: true }), { k: 'scara', e: '🪜', m: 70, x: 560, y: 80 }, eticheta('et', 'treaptă cu treaptă', VERDE)] } },
  { c: 'B', poza: 'arata', t: 'Când sare peste mai multe trepte deodată, melodia face un salt. Saltul poate fi în sus, ca mingea aruncată, sau în jos, ca mingea care cade.', s: { obiecte: [...drum(SALTURI), { k: 'minge', e: '⚽', m: 50, x: 156, y: 190 }, eticheta('et', 'salt în sus, salt în jos', ROZ)] } },
  { c: 'B', q: { text: 'Melodia trece de la un sunet la sunetul vecin. Ce face?', var: ['un pas mic', 'un salt', 'o pauză'], corect: 'un pas mic', bine: 'Corect! Între sunete vecine melodia merge treaptă cu treaptă, cu pași mici.', rau: 'Sunetele vecine sunt ca treptele alăturate ale unei scări: melodia face un pas mic. Saltul sare peste mai multe trepte.' }, s: { obiecte: drum(TREPTE) } },
  { c: 'B', poza: 'arata', t: 'Drumul melodiei are și forme. Dealul urcă, apoi coboară. Valea coboară, apoi urcă la loc.', s: { obiecte: [...doua(DEAL.map((y) => y - 40), VALE.map((y) => y - 30)), eticheta('e1', 'deal ⛰️', VERDE, 162, 330), eticheta('e2', 'vale', ALBASTRU, 462, 330)] } },
  { c: 'B', q: { text: 'Punctele coboară, apoi urcă la loc. Ce formă are drumul?', var: ['o vale', 'un deal', 'o linie dreaptă'], corect: 'o vale', bine: 'Bravo! Coboară până jos, apoi urcă: e o vale între două dealuri.', rau: 'Un drum care coboară și apoi urcă la loc seamănă cu o vale. Dealul face invers: urcă, apoi coboară.' }, s: { obiecte: drum(VALE) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Mersul melodiei se vede și pe instrumente. La metalofon, plăcuțele lungi sună jos, iar plăcuțele scurte sună înalt.', s: { obiecte: [...PLACUTE, { k: 'bat', e: '🥢', m: 60, x: 312, y: 290 }] } },
  { c: 'C', poza: 'gandeste', t: 'Deci dacă lovesc plăcuțele de la cea lungă spre cea scurtă, melodia urcă?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Iar de la cea scurtă spre cea lungă, melodia coboară. Dacă lovești plăcuțe vecine, faci pași mici. Dacă sari peste câteva, faci un salt.', s: { obiecte: cu([...PLACUTE, { k: 'bat', e: '🥢', m: 60, x: 312, y: 290 }], ['p0', 'p1', 'p2', 'p3', 'p4'], { lumina: true }) } },
  { c: 'B', q: { text: 'La metalofon, lovești plăcuțele de la cea mai scurtă spre cea mai lungă. Ce face melodia?', var: ['coboară', 'urcă', 'stă pe loc'], corect: 'coboară', bine: 'Corect! Plăcuțele tot mai lungi sună tot mai jos, deci melodia coboară.', rau: 'Plăcuțele scurte sună înalt, cele lungi sună jos. De la scurtă spre lungă, melodia coboară.' } },
  { c: 'B', poza: 'arata', t: 'La pian e la fel de simplu. Clapele din dreapta sună înalt, iar cele din stânga sună jos. Când cânți spre dreapta, melodia urcă.', s: { obiecte: [{ k: 'pian', e: '🎹', m: 130, x: 312, y: 160 }, eticheta('e1', '⬅️ jos', ALBASTRU, 150, 320), eticheta('e2', 'sus ➡️', ROZ, 474, 320)] } },
  { c: 'B', poza: 'arata', t: 'Acum cu mâna, pe trei înălțimi. Mâna la genunchi arată un sunet jos, la piept unul de mijloc, deasupra capului unul înalt. Cântă și mută mâna odată cu vocea.', s: { obiecte: MANA } },
  { c: 'C', poza: 'bucuros', t: 'Am cântat un deal: genunchi, piept, cap, piept, genunchi!' },
  { c: 'B', q: { text: 'Mâna ta stă la piept, la piept, la piept. Ce face melodia?', var: ['stă pe loc', 'urcă', 'coboară'], corect: 'stă pe loc', bine: 'Bravo! Mâna stă la aceeași înălțime, deci melodia cântă același sunet.', rau: 'Mâna nu se mișcă: melodia cântă același sunet, adică stă pe loc.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: înalt nu înseamnă tare. O păsărică poate ciripi sus și foarte încet. Ursul mormăie jos, dar poate mormăi tare.', s: { obiecte: [{ k: 'pasare', e: '🐦', m: 80, x: 160, y: 120, l: 'înalt, dar încet' }, { k: 'urs', e: '🐻', m: 80, x: 464, y: 120, l: 'jos, dar tare' }, eticheta('et', 'înălțimea nu e puterea sunetului', GALBEN, 312, 300)] } },
  { c: 'B', q: { text: 'Un sunet foarte înalt, cântat încet. Se poate?', var: ['da', 'nu'], corect: 'da', bine: 'Corect! Înalt sau jos e una, tare sau încet e alta. Le putem amesteca oricum.', rau: 'Se poate! Înălțimea spune dacă sunetul e subțire sau gros. Cât de tare cântăm e alt lucru.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: citim drumul de la stânga la dreapta. Dacă îl citești invers, un drum care urcă pare că ar coborî!', s: { obiecte: [...drum(URCA), { k: 'start', e: '🏁', m: 44, x: 104, y: 360 }, eticheta('et', 'începutul e în stânga', GALBEN, 380, 360)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că un sunet lung e și mai jos, ca un căscat lung.' },
  { c: 'B', poza: 'arata', t: 'E o încurcătură des întâlnită. Lung sau scurt spune cât ține sunetul. Înalt sau jos spune unde stă. Un sunet lung poate fi foarte înalt, ca fluierul unui tren.', s: { obiecte: [{ k: 'tren', e: '🚂', m: 80, x: 312, y: 90 }, ...coloanaCuv([['k1', 'lung sau scurt: cât ține'], ['k2', 'înalt sau jos: unde stă']], 220, { m: 26, bg: ALBASTRU }, 80)] } },
  { c: 'B', q: { text: 'Melodia cântă un sunet lung, care ține mult. Ce face drumul ei cât ține sunetul?', var: ['stă pe loc', 'coboară', 'urcă'], corect: 'stă pe loc', bine: 'Corect! Un sunet lung rămâne la aceeași înălțime cât ține.', rau: 'Cât ține sunetul, înălțimea lui nu se schimbă: drumul stă pe loc. Lung nu înseamnă jos.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Uneori melodia desenează chiar ce spun cuvintele. Am inventat trei versuri. Primul: Urc pe scară, sus, la pod. Aici melodia urcă treaptă cu treaptă.', s: { obiecte: cu(VERS, 'v1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea: Cade frunza jos, ușor. Melodia coboară lin. Al treilea: Mingea sare hop, în sus! Aici melodia face un salt.', s: { obiecte: cu(VERS, ['v2', 'v3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Versul spune: mingea sare hop, în sus! Ce drum se potrivește?', var: ['un salt în sus', 'pași mici în jos', 'stă pe loc'], corect: 'un salt în sus', bine: 'Bravo! Mingea sare, deci și melodia sare în sus.', rau: 'Mingea sare sus dintr-odată, deci melodia face un salt în sus, peste mai multe trepte.' } },
  { c: 'B', poza: 'arata', t: 'Încă un secret. O melodie care se oprește sus sună adesea ca o întrebare, neterminată. Una care coboară la sunetul de acasă sună încheiată, liniștită.', s: { obiecte: [...doua([270, 230, 190, 150, 110], [110, 150, 190, 230, 270]), { k: 'intreb', w: '?', box: true, bg: ROZ, m: 34, x: 274, y: 60 }, { k: 'casa', e: '🏠', m: 50, x: 584, y: 330 }, eticheta('e1', 'se oprește sus', ROZ, 162, 350), eticheta('e2', 'coboară acasă', VERDE, 430, 350)] } },
  { c: 'B', q: { text: 'Vrei ca melodia ta să sune încheiată. Unde o oprești?', var: ['jos, la sunetul de acasă', 'sus, ca o întrebare'], corect: 'jos, la sunetul de acasă', bine: 'Corect! Multe cântece se termină coborând spre sunetul de acasă.', rau: 'O melodie care se oprește sus pare că întreabă ceva. Ca să sune încheiată, o coborâm la sunetul de acasă.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum citești drumul melodiei.', s: { obiecte: [], card: { titlu: '⭐ Mersul melodiei', randuri: ['Urcă, coboară sau stă pe loc', 'Treaptă cu treaptă: pași mici', 'Salt: peste mai multe trepte', 'Deal: urcă și coboară. Vale: invers', 'Înalt nu înseamnă tare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Melodia urcă spre sunete înalte, coboară spre sunete joase sau stă pe loc. Merge treaptă cu treaptă sau face salturi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Punctele de pe tablă merg tot mai jos. Melodia...', null, 'coboară', ['urcă', 'stă pe loc'], 'Punctele mai jos înseamnă sunete mai joase.'),
    b('Melodia trece la sunetul vecin. Face...', null, 'un pas mic', ['un salt', 'o pauză'], 'Sunetele vecine sunt ca treptele alăturate ale unei scări.'),
    b('Același sunet, cântat de mai multe ori: melodia...', null, 'stă pe loc', ['urcă', 'coboară'], 'Același sunet stă la aceeași înălțime.'),
    // mediu
    e('Drumul coboară, apoi urcă la loc. Seamănă cu...', null, 'o vale', ['un deal', 'o linie dreaptă'], 'Dealul urcă și coboară. Valea coboară și urcă.'),
    e('La metalofon, plăcuțele scurte sună...', null, 'înalt', ['jos', 'mai tare'], 'Plăcuțele lungi sună jos, cele scurte sună înalt.'),
    e('🎹 La pian, cânți tot mai spre dreapta. Melodia...', 'La pian, cânți tot mai spre dreapta. Ce face melodia?', 'urcă', ['coboară', 'stă pe loc'], 'Clapele din dreapta sună înalt, cele din stânga sună jos.'),
    // de gândire
    e('Un sunet înalt poate fi cântat încet?', null, 'da', ['nu'], 'Înalt sau jos e una, tare sau încet e alta.'),
    e('🍂 Cade frunza jos, ușor. Ce drum se potrivește?', 'Cade frunza jos, ușor. Ce drum al melodiei se potrivește?', 'coboară lin', ['urcă', 'sare în sus'], 'Frunza coboară încetișor, deci și melodia coboară cu pași mici.'),
  ];
}
