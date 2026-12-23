// Opțional „Viitorii olimpioni”, clasa a IV-a: Jocurile Olimpice moderne – Pierre de Coubertin, „părintele”
// olimpismului modern; congresul din 1894 și prima ediție (Atena, 1896); Jocurile de vară și de iarnă (din 1924);
// continente, țări și orașe gazdă; scrierea edițiilor cu cifre romane; termenii olimpism, olimpiadă, discipline
// olimpice, Jocuri Olimpice. Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-olimpioni-jocurile-moderne', titlu: 'Jocurile Olimpice moderne: vară și iarnă', icon: '🏅', clasa: 4, materie: 'viitorii-olimpioni', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-viitorii-olimpioni-jocurile-moderne'] };
export const CAPITOLE = ['Pornim', 'Pierre de Coubertin', 'Vară, iarnă și orașe', 'Cuvinte olimpice', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const COUBERTIN = [
  ob('prof', '🎩', 'Pierre de Coubertin', 150, 140, 100),
  et('c1', '1894, Paris: se înființează C.I.O.', 420, 100, '#bfdbfe', 20),
  et('c2', '1896, Atena: primele Jocuri moderne', 420, 180, '#bbf7d0', 20),
  et('c3', 'sportul educă și apropie popoarele', 312, 300, '#fde68a', 21),
];
const VARA_IARNA = [
  et('v', '☀️ VARĂ: din 1896', 160, 70, '#fde68a', 24), et('i', '❄️ IARNĂ: din 1924', 464, 70, '#bfdbfe', 24),
  ob('v1', '🏊', 'înot', 90, 180, 60), ob('v2', '🤸', 'gimnastică', 230, 180, 60), ob('v3', '🚣', 'canotaj', 90, 290, 60), ob('v4', '🏃', 'atletism', 230, 290, 60),
  ob('i1', '⛷️', 'schi', 394, 180, 60), ob('i2', '⛸️', 'patinaj', 534, 180, 60), ob('i3', '🏒', 'hochei', 394, 290, 60), ob('i4', '🛷', 'sanie, bob', 534, 290, 60),
];
const ORASE = [
  et('o1', '🇬🇷 Atena 1896 · 2004', 165, 60, '#ffffff', 19), et('o2', '🇫🇷 Paris 1900 · 1924 · 2024', 460, 60, '#ffffff', 19),
  et('o3', '🇬🇧 Londra 1908 · 1948 · 2012', 165, 130, '#ffffff', 19), et('o4', '🇯🇵 Tokyo 1964 · 2020', 460, 130, '#ffffff', 19),
  et('o5', '🇦🇺 Sydney 2000 (Oceania)', 165, 200, '#ffffff', 19), et('o6', '🇧🇷 Rio de Janeiro 2016', 460, 200, '#ffffff', 19),
  et('o7', '🇨🇳 Beijing: vară 2008, iarnă 2022', 312, 270, '#fde68a', 19), et('o8', '🇺🇸 urmează: Los Angeles 2028', 312, 340, '#bbf7d0', 19),
];
const ROMANE = [
  et('r1', 'Atena 1896 → I', 165, 80, '#bfdbfe', 22), et('r2', 'Paris 2024 → XXXIII', 460, 80, '#bfdbfe', 22),
  et('r3', 'Los Angeles 2028 → XXXIV', 312, 170, '#bbf7d0', 22),
  et('r4', 'iarnă: Milano–Cortina 2026 → XXV', 312, 260, '#e0f2fe', 22),
  et('r5', 'vara: se numără olimpiadele, chiar și cele fără Jocuri', 312, 340, '#fde68a', 18),
];
const TERMENI = [
  et('t1', 'OLIMPISM: sport + educație + cultură', 312, 70, '#fde68a', 21),
  et('t2', 'OLIMPIADĂ: cei 4 ani dintre două Jocuri', 312, 145, '#bfdbfe', 21),
  et('t3', 'JOCURI OLIMPICE: marea competiție', 312, 220, '#bbf7d0', 21),
  et('t4', 'DISCIPLINE OLIMPICE: sporturile din program', 312, 295, '#fecaca', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Jocurile de la Olympia s-au oprit acum mai bine de 1600 de ani. Azi aflăm cine le-a readus la viață și cum arată Jocurile Olimpice moderne.', s: { obiecte: [ob('ruine', '🏛️', 'Jocurile antice', 200, 160, 100), ob('stadion', '🏟️', 'Jocurile moderne', 430, 160, 100)] } },

  // Pierre de Coubertin
  { cap: 1, c: 'B', poza: 'arata', t: 'Pierre de Coubertin era un baron francez, un om pasionat de educație. El credea că sportul îi face pe copii mai sănătoși, mai curajoși și mai cinstiți, și că întrecerile prietenoase pot aduce pacea între popoare.', s: { obiecte: cu(COUBERTIN, ['prof', 'c3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În 1894, la Paris, el a adunat oameni din mai multe țări. Atunci s-a înființat Comitetul Internațional Olimpic. Iar în 1896 au avut loc primele Jocuri Olimpice moderne, la Atena, în cinstea Greciei, țara unde s-au născut Jocurile.', s: { obiecte: cu(COUBERTIN, ['c1', 'c2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'De aceea i se spune „părintele” olimpismului modern?' },
  { c: 'B', poza: 'arata', t: 'Exact! A condus mulți ani Comitetul Internațional Olimpic și a iubit atât de mult Olympia, încât inima lui a fost așezată, după dorința lui, într-un monument de acolo.', s: { obiecte: COUBERTIN } },
  { c: 'B', q: { text: 'Unde au avut loc primele Jocuri Olimpice moderne, în 1896?', var: ['la Atena', 'la Paris', 'la Londra'], corect: 'la Atena', bine: 'Corect! Atena, în Grecia, țara în care s-au născut Jocurile.', rau: 'Comitetul s-a înființat la Paris, dar primele Jocuri moderne au fost la Atena, în 1896.' } },

  // Vară, iarnă și orașe
  { cap: 2, c: 'B', poza: 'arata', t: 'Azi avem Jocuri Olimpice de vară și Jocuri Olimpice de iarnă. Cele de vară au început în 1896, cu sporturi ca atletismul, înotul, gimnastica sau canotajul. Cele de iarnă au început în 1924, în Franța, cu sporturi pe zăpadă și pe gheață.', s: { obiecte: VARA_IARNA } },
  { c: 'B', poza: 'arata', t: 'Ambele se țin o dată la patru ani. Din 1994, ele nu mai au loc în același an, ci alternează: la doi ani după Jocurile de vară vin cele de iarnă.', s: { obiecte: [et('a1', '☀️ 2024', 120, 160, '#fde68a', 24), et('a2', '❄️ 2026', 250, 160, '#bfdbfe', 24), et('a3', '☀️ 2028', 380, 160, '#fde68a', 24), et('a4', '❄️ 2030', 510, 160, '#bfdbfe', 24), et('alt', 'din 2 în 2 ani, pe rând', 312, 280, '#ffffff', 22)] } },
  { c: 'B', q: { text: 'Care sport face parte din Jocurile Olimpice de iarnă?', var: ['patinajul', 'înotul', 'canotajul'], corect: 'patinajul', bine: 'Bravo! Patinajul se face pe gheață, iarna.', rau: 'Înotul și canotajul sunt sporturi de vară. Patinajul este un sport de iarnă.' }, s: { obiecte: VARA_IARNA } },

  { c: 'B', poza: 'arata', t: 'Jocurile au loc de fiecare dată în alt oraș gazdă, ales de Comitetul Internațional Olimpic. Au fost în Europa, America, Asia și Oceania. Unele orașe au fost gazde de mai multe ori: Paris și Londra, de câte trei ori. Beijing a găzduit și Jocurile de vară, și pe cele de iarnă.', s: { obiecte: ORASE } },
  { c: 'B', q: { text: 'Pe ce continent se află Sydney, oraș gazdă în anul 2000?', var: ['Oceania', 'Africa', 'Europa'], corect: 'Oceania', bine: 'Corect! Sydney e în Australia, adică în Oceania.', rau: 'Sydney se află în Australia, care face parte din Oceania.' }, s: { obiecte: cu(ORASE, 'o5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Edițiile se scriu cu cifre romane. Jocurile de la Atena, din 1896, sunt Jocurile Olimpiadei I. Cele de la Paris, din 2024, sunt a treizeci și treia: XXXIII. La Jocurile de vară se numără olimpiadele, chiar și cele în care Jocurile nu s-au putut ține, din cauza războaielor.', s: { obiecte: ROMANE } },
  { c: 'B', poza: 'arata', t: 'La Jocurile de iarnă se numără doar edițiile care au avut loc. Cele din 2026, de la Milano și Cortina, în Italia, au fost a douăzeci și cincea ediție: XXV.', s: { obiecte: cu(ROMANE, 'r4', { lumina: true }) } },
  { c: 'B', q: { text: 'Paris 2024 a fost ediția XXXIII. Ce ediție este Los Angeles 2028?', rostit: 'Paris 2024 a fost ediția treizeci și trei. Ce ediție este Los Angeles 2028?', var: ['XXXIV', 'XXXII', 'XXXV'], corect: 'XXXIV', bine: 'Bravo! După XXXIII urmează XXXIV, adică treizeci și patru.', rau: 'Fiecare nouă ediție de vară adaugă unu. După XXXIII vine XXXIV.' }, s: { obiecte: cu(ROMANE, 'r3', { lumina: true }) } },

  // Cuvinte olimpice
  { cap: 3, c: 'B', poza: 'arata', t: 'Patru cuvinte de reținut. Olimpismul este felul de a gândi al mișcării olimpice: sportul împreună cu educația și cultura, pentru oameni echilibrați și o lume mai bună. Olimpiada este perioada de patru ani dintre două ediții.', s: { obiecte: cu(TERMENI, ['t1', 't2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Jocurile Olimpice sunt marea competiție, cu sportivi din toată lumea. Iar disciplinele olimpice sunt sporturile din programul Jocurilor, de exemplu înotul sau gimnastica. Fiecare disciplină are mai multe probe.', s: { obiecte: cu(TERMENI, ['t3', 't4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar la școală, olimpiada nu e un concurs de matematică?' },
  { c: 'B', poza: 'arata', t: 'Ai dreptate, la școală cuvântul are și acest înțeles: un concurs pentru elevi. În limbajul olimpic însă, olimpiada înseamnă cei patru ani dintre Jocuri. De aceea spunem corect „Jocurile Olimpice”, nu „olimpiada de la Paris”.', s: { obiecte: cu(TERMENI, 't2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă olimpism?', var: ['sportul împreună cu educația și cultura', 'un singur concurs de alergare', 'un oraș din Grecia'], corect: 'sportul împreună cu educația și cultura', bine: 'Corect! Olimpismul unește sportul, educația și cultura.', rau: 'Olimpismul nu e un concurs și nici un oraș. Este felul de a gândi care unește sportul, educația și cultura.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre Jocurile Olimpice moderne.', s: { obiecte: [], card: { titlu: '⭐ Jocurile Olimpice moderne', randuri: ['Pierre de Coubertin: părintele olimpismului modern', 'În 1894 s-a înființat Comitetul Internațional Olimpic', 'Primele Jocuri moderne: Atena, 1896', 'Jocuri de vară și de iarnă, o dată la 4 ani', 'Edițiile se scriu cu cifre romane'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit = null) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pierre de Coubertin a readus la viață Jocurile. Primele Jocuri moderne: Atena, 1896. Jocurile de iarnă: din 1924. Edițiile se scriu cu cifre romane.' });
  return [
    e('Pierre de Coubertin era din...', 'Franța', ['Grecia', 'Italia']),
    e('Primele Jocuri Olimpice de iarnă au avut loc în anul...', '1924', ['1896', '2000']),
    e('Ediția I a Jocurilor moderne a fost la...', 'Atena', ['Roma', 'Tokyo'], 'Prima ediție a Jocurilor moderne a fost la...'),
    e('Schiul este un sport olimpic de...', 'iarnă', ['vară', 'apă']),
    e('O olimpiadă, în limbajul olimpic, durează...', '4 ani', ['o săptămână', '10 ani'], 'O olimpiadă, în limbajul olimpic, durează cât?'),
    e('Disciplinele olimpice sunt...', 'sporturile din programul Jocurilor', ['orașele gazdă', 'medaliile']),
  ];
}
