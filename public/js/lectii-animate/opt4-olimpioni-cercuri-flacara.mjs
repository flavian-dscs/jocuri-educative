// Opțional „Viitorii olimpioni”, clasa a IV-a: simbolurile olimpice – cele cinci cercuri (culorile, înțelesul: unirea
// continentelor), steagul olimpic (din 1920; predarea steagului la închidere), flacăra olimpică (aprinsă la Olympia cu
// razele soarelui, ștafeta torței, cupa de la deschidere) – năzuința spre perfecțiune, lupta pentru victorie, pacea și
// prietenia. Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-olimpioni-cercuri-flacara', titlu: 'Cercurile, steagul, flacăra și torța olimpică', icon: '🔥', clasa: 4, materie: 'viitorii-olimpioni', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-viitorii-olimpioni-cercurile-steagul-flacara'] };
export const CAPITOLE = ['Pornim', 'Cele cinci cercuri', 'Steagul olimpic', 'Flacăra și torța', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const cerc = (k, c, x, y) => ({ k, w: '◯', c, m: 96, x, y });

const CERCURI = [
  cerc('albastru', '#0081c8', 200, 120), cerc('negru', '#000000', 312, 120), cerc('rosu', '#ee334e', 424, 120),
  cerc('galben', '#fcb131', 256, 180), cerc('verde', '#00a651', 368, 180),
];
const CU_TEXT = [...CERCURI, et('cul', 'albastru · galben · negru · verde · roșu', 312, 290, '#ffffff', 20), et('fond', 'pe fond alb', 312, 350, '#ffffff', 20)];
const STEAG = [
  { k: 'steag', w: ' ', box: true, bg: '#ffffff', m: 120, x: 312, y: 150 },
  ...CERCURI.map((o) => ({ ...o, m: 60, x: 312 + (o.x - 312) * 0.62, y: 120 + (o.y - 120) * 0.62 + 10 })),
  et('an', '1920: primul steag olimpic la Jocuri', 312, 300, '#bfdbfe', 21),
];
const FLACARA = [
  ob('soare', '☀️', 'razele soarelui', 100, 110, 70),
  ob('oglinda', '🥣', 'oglinda curbată', 250, 110, 70),
  ob('torta', '🔥', 'torța aprinsă', 400, 110, 70),
  ob('hera', '🏛️', 'la Templul Herei, Olympia', 540, 110, 60),
  et('sens', 'perfecțiune · victorie · pace · prietenie', 312, 300, '#fde68a', 21),
];
const STAFETA = [
  ob('a', '🏃', 'purtătorul 1', 110, 170, 70), et('s1', '➡️', 210, 170, '#ffffff', 26), ob('b', '🏃‍♀️', 'purtătorul 2', 310, 170, 70), et('s2', '➡️', 410, 170, '#ffffff', 26), ob('cupa', '🏟️', 'cupa de pe stadion', 520, 170, 80),
  et('st', 'ștafeta torței: din mână în mână', 312, 310, '#bbf7d0', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Jocurile Olimpice au simboluri pe care le recunoaște toată lumea. Azi vorbim despre patru dintre ele: cercurile, steagul, flacăra și torța olimpică.', s: { obiecte: [...CERCURI.map((o) => ({ ...o, y: o.y - 20 })), ob('fl', '🔥', '', 312, 300, 80)] } },

  // Cele cinci cercuri
  { cap: 1, c: 'B', poza: 'arata', t: 'Cele cinci cercuri olimpice sunt împletite unele cu altele. Sus sunt albastru, negru și roșu, iar jos galben și verde. Le-a desenat Pierre de Coubertin, în 1913.', s: { obiecte: CU_TEXT } },
  { c: 'B', poza: 'arata', t: 'Cercurile înseamnă unirea celor cinci continente și întâlnirea sportivilor din toată lumea la Jocuri. Nu există un cerc anume pentru un continent anume: toate cinci, împreună, înseamnă lumea întreagă.', s: { obiecte: cu(CU_TEXT, CERCURI.map((o) => o.k), { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă cele cinci cercuri împletite?', var: ['unirea continentelor și a sportivilor din toată lumea', 'cinci sporturi de vară', 'cinci orașe din Grecia'], corect: 'unirea continentelor și a sportivilor din toată lumea', bine: 'Corect! Cercurile împletite arată lumea unită prin sport.', rau: 'Cercurile nu sunt sporturi sau orașe. Ele arată unirea continentelor și a sportivilor din toată lumea.' } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce tocmai culorile acestea?' },
  { c: 'B', poza: 'arata', t: 'Coubertin a observat că, adunând cele cinci culori și albul fondului, se găsește măcar o culoare din steagul fiecărei țări din lume. Așa, fiecare țară se poate regăsi în steagul olimpic.', s: { obiecte: CU_TEXT } },
  { c: 'B', q: { text: 'Care culoare NU este a unui cerc olimpic?', var: ['mov', 'verde', 'galben'], corect: 'mov', bine: 'Bravo! Cercurile sunt albastru, galben, negru, verde și roșu.', rau: 'Verdele și galbenul sunt cercuri olimpice. Cercurile sunt albastru, galben, negru, verde și roșu, fără mov.' }, s: { obiecte: CERCURI } },

  // Steagul olimpic
  { cap: 2, c: 'B', poza: 'arata', t: 'Steagul olimpic este alb, cu cele cinci cercuri în mijloc. A fost ridicat pentru prima dată la Jocurile Olimpice în 1920, la Anvers, în Belgia.', s: { obiecte: STEAG } },
  { c: 'B', poza: 'arata', t: 'La ceremonia de deschidere, steagul olimpic este ridicat pe stadion. La ceremonia de închidere, primarul orașului gazdă îl dă președintelui Comitetului Internațional Olimpic, care îl predă primarului orașului ce va găzdui Jocurile următoare. Așa trece steagul de la o ediție la alta.', s: { obiecte: [et('o1', '🏙️ orașul de azi', 160, 160, '#bfdbfe', 22), et('s', '🏳️ ➡️', 312, 160, '#ffffff', 28), et('o2', '🏙️ orașul următor', 464, 160, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Ce se întâmplă cu steagul olimpic la ceremonia de închidere?', var: ['este predat orașului următor', 'este ars', 'rămâne pentru totdeauna în același oraș'], corect: 'este predat orașului următor', bine: 'Corect! Steagul trece la orașul care va găzdui Jocurile următoare.', rau: 'Steagul nu rămâne pe loc. La închidere, el este predat orașului gazdă următor.' } },

  // Flacăra și torța
  { cap: 3, c: 'B', poza: 'arata', t: 'Flacăra olimpică se aprinde la Olympia, în fața Templului Herei, cu câteva luni înainte de Jocuri. Nu se folosesc chibrituri: razele soarelui sunt adunate de o oglindă curbată și aprind torța. Ca în vechime, focul vine de la soare.', s: { obiecte: cu(FLACARA, ['soare', 'oglinda', 'torta', 'hera'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se aprinde flacăra olimpică la Olympia?', var: ['cu razele soarelui și o oglindă curbată', 'cu o brichetă', 'cu un fulger'], corect: 'cu razele soarelui și o oglindă curbată', bine: 'Bravo! Soarele și oglinda aprind torța.', rau: 'La Olympia nu se folosesc brichete. Razele soarelui sunt adunate de o oglindă curbată.' } },
  { c: 'B', poza: 'arata', t: 'Apoi începe ștafeta torței. Mii de purtători duc flacăra din mână în mână, prin orașe și țări, până în orașul gazdă. La ceremonia de deschidere, ultimul purtător aprinde cupa olimpică, iar flacăra arde acolo până la ceremonia de închidere.', s: { obiecte: STAFETA } },
  { c: 'C', poza: 'bucuros', t: 'Ca la ștafetele noastre de la sport, doar că se trece flacăra, nu bastonul!' },
  { c: 'B', poza: 'arata', t: 'Flacăra are un înțeles frumos: năzuința spre perfecțiune, lupta cinstită pentru victorie, pacea și prietenia între popoare. Fiecare ediție are torța ei, cu o formă nouă, desenată special.', s: { obiecte: cu(FLACARA, 'sens', { lumina: true }) } },
  { c: 'B', q: { text: 'Cât timp arde flacăra în cupa olimpică?', var: ['de la deschiderea până la închiderea Jocurilor', 'doar o oră', 'doar în prima zi'], corect: 'de la deschiderea până la închiderea Jocurilor', bine: 'Corect! Flacăra arde pe toată durata Jocurilor.', rau: 'Flacăra nu se stinge după o zi. Ea arde de la ceremonia de deschidere până la cea de închidere.' }, s: { obiecte: STAFETA } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte simbolurile olimpice de azi.', s: { obiecte: [], card: { titlu: '⭐ Cercurile, steagul și flacăra', randuri: ['Cinci cercuri: albastru, galben, negru, verde, roșu', 'Cercurile: unirea continentelor', 'Steagul alb, cu cercurile, din 1920', 'Flacăra: aprinsă la Olympia, cu razele soarelui', 'Ștafeta torței duce flacăra în orașul gazdă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Cinci cercuri împletite: albastru, galben, negru, verde, roșu, pe fond alb. Flacăra se aprinde la Olympia cu razele soarelui și ajunge cu ștafeta torței în orașul gazdă.' });
  return [
    e('Câte cercuri are simbolul olimpic?', 'cinci', ['patru', 'șapte']),
    e('Cercurile olimpice au fost desenate de...', 'Pierre de Coubertin', ['un rege grec', 'un pictor din Olympia']),
    e('Fondul steagului olimpic este...', 'alb', ['roșu', 'albastru']),
    e('Flacăra olimpică este aprinsă la...', 'Olympia, în Grecia', ['Paris, în Franța', 'Roma, în Italia']),
    e('Flacăra ajunge în orașul gazdă prin...', 'ștafeta torței', ['poștă', 'internet']),
    e('Cercurile de sus sunt...', 'albastru, negru și roșu', ['galben și verde', 'mov și roz']),
  ];
}
