// Limba și literatura română, clasa a IV-a: prezentăm un proiect în ordine logică și cronologică – ce este un proiect
// (un scop, mai multe etape, un rezultat); ordinea cronologică (etapele în ordinea în care s-au petrecut, cu
// cuvintele de timp mai întâi, apoi, după aceea, la sfârșit); ordinea logică (scopul, ce am făcut, ce am obținut, ce
// am învățat; concluzia legată de rezultate cu așadar, de aceea); planul prezentării (introducere, cuprins,
// încheiere). Proiectul clasei, original: „Hrănitori pentru păsări”. Continuă cl3-prezentarea. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-prezentarea-proiectului', titlu: 'Prezentăm un proiect în ordine logică și cronologică', icon: '📊', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-prezentarea-proiectului'] };
export const CAPITOLE = ['Pornim', 'Ce este un proiect', 'Ordinea cronologică', 'Ordinea logică', 'Regula'];

const lumina = (lista, chei, bg = '#fde68a') => cu(lista, chei, { lumina: true, bg });
const PROIECT = [
  { k: 'p1', w: '🎯 un scop', box: true, bg: '#bfdbfe', m: 24, x: 110, y: 170 },
  { k: 's1', w: '➜', m: 34, c: '#fde68a', x: 213, y: 170 },
  { k: 'p2', w: '🪜 etape', box: true, bg: '#fde68a', m: 24, x: 312, y: 170 },
  { k: 's2', w: '➜', m: 34, c: '#fde68a', x: 411, y: 170 },
  { k: 'p3', w: '🏆 un rezultat', box: true, bg: '#bbf7d0', m: 24, x: 514, y: 170 },
];
const HRAN = [
  { k: 'he', e: '🐦🏠🌨️', x: 312, y: 100, m: 80 },
  { k: 'ht', w: 'Proiectul: Hrănitori pentru păsări', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 230 },
  { k: 'hs', w: 'Scopul: să ajutăm păsările iarna', box: true, bg: '#fde68a', m: 20, x: 312, y: 310 },
];
const AXA = [
  { k: 'ax', w: 'Axa timpului', m: 24, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['e1', 'Mai întâi: am adunat cutii de lapte și sfoară.'],
    ['e2', 'Apoi: am construit hrănitorile, ajutați de un adult.'],
    ['e3', 'După aceea: le-am atârnat și am observat păsările.'],
    ['e4', 'La sfârșit: am făcut un afiș cu rezultatele.'],
  ], 110, { m: 18, bg: '#f8fafc' }, 80),
];
const AMESTEC = coloanaCuv([
  ['a1', 'Am atârnat hrănitorile în copac.'],
  ['a2', 'Am adunat cutii de lapte.'],
  ['a3', 'Am construit hrănitorile.'],
], 110, { m: 22, bg: '#fecdd3' }, 90);
const LANT = coloanaCuv([
  ['l1', '🎯 De ce am început? Scopul'],
  ['l2', '🔨 Ce am făcut? Etapele'],
  ['l3', '📊 Ce am obținut? Rezultatele'],
  ['l4', '💡 Ce am învățat? Concluzia'],
], 70, { m: 22, bg: '#e0f2fe' }, 85);
const REZ = [
  { k: 'rt', w: 'Vizite la hrănitori, în ultima săptămână', m: 21, c: '#fde68a', x: 312, y: 45 },
  ...[['vrăbii', '25'], ['pițigoi', '14'], ['porumbei', '6']].flatMap(([a, n], i) => [
    { k: `ra${i}`, w: a, box: true, bg: '#f8fafc', m: 22, x: 230, y: 120 + i * 70 },
    { k: `rn${i}`, w: n, box: true, bg: '#bbf7d0', m: 22, x: 400, y: 120 + i * 70 },
  ]),
  { k: 'rs', w: 'Pițigoii au ales semințele de floarea-soarelui.', box: true, bg: '#fde68a', m: 18, x: 312, y: 350 },
];
const PLAN = [
  { k: 'q1', w: 'Introducerea: salutul, titlul, echipa, scopul', box: true, bg: '#bfdbfe', m: 19, x: 312, y: 90 },
  { k: 'q2', w: 'Cuprinsul: etapele în ordine și rezultatele', box: true, bg: '#fde68a', m: 19, x: 312, y: 200 },
  { k: 'q3', w: 'Încheierea: concluzia, mulțumirea, întrebările', box: true, bg: '#bbf7d0', m: 19, x: 312, y: 310 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Anul trecut ai prezentat o persoană, o carte și o activitate. Azi prezentăm ceva mai mare: un proiect.', s: { obiecte: [{ k: 'ic', e: '📊', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Clasa noastră a făcut hrănitori pentru păsări. Dar cum povestesc tot ce am făcut, fără să încurc lucrurile?' },
  { c: 'B', poza: 'arata', t: 'Cu ordine. Azi învățăm două feluri de ordine care te ajută: ordinea cronologică și ordinea logică. Cu ele, colegii te urmăresc ușor de la început până la sfârșit.' },

  // Ce este un proiect
  { cap: 1, c: 'B', poza: 'arata', t: 'Un proiect este o activitate făcută cu un scop, în mai multe etape, care se încheie cu un rezultat. Scopul este ce vrem să obținem. Etapele sunt pașii pe care îi facem.', s: { obiecte: PROIECT } },
  { c: 'B', poza: 'arata', t: 'Proiectul clasei a patra se numește Hrănitori pentru păsări. Scopul lui: să ajutăm păsările în timpul iernii și să aflăm ce păsări vin în curtea școlii.', s: { obiecte: HRAN } },
  { c: 'B', q: { text: 'Ce este scopul unui proiect?', rostit: null, var: ['ce vrem să obținem', 'ultima etapă', 'numele echipei'], corect: 'ce vrem să obținem', bine: 'Corect! Scopul arată de ce am început proiectul. De aceea îl spunem chiar de la început.', rau: 'Scopul nu este o etapă și nici un nume. Este ce vrem să obținem, motivul pentru care am început proiectul.' }, s: { obiecte: lumina(HRAN, 'hs') } },

  // Ordinea cronologică
  { cap: 2, c: 'B', poza: 'arata', t: 'Cuvântul cronologic vine de la un cuvânt grecesc care înseamnă timp. În ordinea cronologică, spunem etapele exact în ordinea în care s-au petrecut. Le putem așeza pe o axă a timpului.', s: { obiecte: AXA } },
  { c: 'B', poza: 'arata', t: 'Cuvintele de timp îi ajută pe colegi să urmărească firul: mai întâi, apoi, după aceea, la sfârșit. Fiecare etapă începe cu unul dintre ele.', s: { obiecte: lumina(AXA, ['e1', 'e2', 'e3', 'e4']) } },
  { c: 'C', poza: 'bucuros', t: 'Mai întâi am adunat cutii de lapte și sfoară. Apoi am construit hrănitorile, cu ajutorul doamnei învățătoare. După aceea le-am atârnat în copac și am observat păsările. La sfârșit am făcut un afiș.' },
  { c: 'B', q: { text: 'Ce înseamnă să prezinți în ordine cronologică?', rostit: null, var: ['în ordinea în care s-au petrecut', 'de la ce ne-a plăcut cel mai mult', 'în ordine alfabetică'], corect: 'în ordinea în care s-au petrecut', bine: 'Bravo! Ordinea cronologică urmează timpul: ce a fost întâi, ce a urmat, ce a fost la sfârșit.', rau: 'Cronologic vine de la timp. Spunem etapele în ordinea în care s-au petrecut.' } },
  { c: 'B', q: { text: 'Etapele s-au amestecat. Care a fost prima?', rostit: null, var: ['Am adunat cutii de lapte.', 'Am atârnat hrănitorile în copac.', 'Am construit hrănitorile.'], corect: 'Am adunat cutii de lapte.', bine: 'Corect! Fără materiale nu poți construi nimic, iar ce nu e construit nu poți atârna. Ordinea este: adunăm, construim, atârnăm.', rau: 'Gândește-te ce trebuie să ai ca să construiești: cutiile. Deci întâi le-am adunat, apoi am construit și abia la urmă am atârnat.' }, s: { obiecte: AMESTEC } },

  // Ordinea logică
  { cap: 3, c: 'B', poza: 'arata', t: 'Ordinea logică leagă ideile între ele, ca verigile unui lanț. Spunem de ce am început, ce am făcut, ce am obținut și ce am învățat. Fiecare idee o pregătește pe următoarea.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Rezultatele le arătăm cu cifre. În ultima săptămână, clasa a numărat douăzeci și cinci de vizite ale vrăbiilor, paisprezece ale pițigoilor și șase ale porumbeilor. Pițigoii au ales semințele de floarea-soarelui.', s: { obiecte: REZ } },
  { c: 'B', poza: 'arata', t: 'Concluzia se sprijină pe rezultate. O legăm de ele cu cuvintele așadar sau de aceea. Păsările au venit în fiecare zi. Așadar, hrănitorile chiar le-au ajutat.', s: { obiecte: lumina(LANT, 'l4') } },
  { c: 'B', q: { text: 'Care propoziție este o concluzie?', rostit: null, var: ['Așadar, hrănitorile au ajutat păsările.', 'Mai întâi am adunat cutii.', 'Hrănitorile erau verzi.'], corect: 'Așadar, hrănitorile au ajutat păsările.', bine: 'Bravo! Concluzia spune ce înseamnă rezultatele, iar așadar o leagă de ele.', rau: 'Mai întâi am adunat cutii este o etapă, iar culoarea este un amănunt. Concluzia începe cu așadar: hrănitorile au ajutat păsările.' } },
  { c: 'B', poza: 'arata', t: 'Acum punem totul într-un plan. În introducere spunem salutul, titlul proiectului, echipa și scopul. În cuprins, etapele în ordine cronologică și rezultatele. În încheiere, concluzia, mulțumirea și întrebările.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'În ce parte a prezentării spui scopul proiectului?', rostit: null, var: ['în introducere', 'în încheiere', 'nicăieri'], corect: 'în introducere', bine: 'Corect! Când află scopul de la început, colegii înțeleg de ce ați făcut fiecare etapă.', rau: 'Scopul îl spunem în introducere. Așa, colegii înțeleg de la început de ce ați lucrat.' }, s: { obiecte: lumina(PLAN, 'q1', '#bfdbfe') } },
  { c: 'C', poza: 'bucuros', t: 'Bună ziua! Noi suntem clasa a patra și vă prezentăm proiectul Hrănitori pentru păsări. Am vrut să ajutăm păsările în timpul iernii.' },
  { c: 'B', poza: 'bucuros', t: 'O introducere foarte bună! Ai salutat, ai spus titlul, echipa și scopul. Acum încheie tu prezentarea.' },
  { c: 'C', poza: 'gandeste', t: 'Păsările au venit în fiecare zi. Așadar, hrănitorile noastre le-au ajutat. Am învățat că un lucru mic, făcut cu grijă, poate ajuta. Vă mulțumim pentru atenție! Aveți întrebări?', s: { obiecte: lumina(PLAN, 'q3', '#bbf7d0') } },
  { c: 'B', q: { text: 'Un coleg începe așa: La sfârșit am făcut un afiș. A, nu, mai întâi am adunat cutii. Ce greșește?', rostit: null, var: ['nu respectă ordinea cronologică', 'vorbește prea rar', 'spune scopul'], corect: 'nu respectă ordinea cronologică', bine: 'Bravo! A început cu ultima etapă și s-a încurcat. O axă a timpului pe un cartonaș l-ar fi ajutat.', rau: 'Colegul a început cu ultima etapă. Nu a respectat ordinea cronologică: mai întâi, apoi, după aceea, la sfârșit.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum prezentăm un proiect.', s: { obiecte: [], card: { titlu: '⭐ Prezentăm un proiect', randuri: ['Proiectul: un scop, mai multe etape, un rezultat.', 'Ordinea cronologică: etapele în ordinea în care s-au petrecut.', 'Cuvinte de timp: mai întâi, apoi, după aceea, la sfârșit.', 'Ordinea logică: scopul, ce am făcut, ce am obținut, ce am învățat.', 'Introducere, cuprins, apoi încheierea cu concluzia și întrebările.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Prezentăm scopul, etapele în ordinea timpului, rezultatele și concluzia.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce are orice proiect?', null, 'un scop și etape', ['doar un titlu', 'doar un desen'], 'Un proiect are un scop, mai multe etape și un rezultat.'),
    e('Ce înseamnă ordinea cronologică?', null, 'ordinea timpului', ['ordinea alfabetică', 'ordinea mărimii'], 'Cronologic vine de la un cuvânt grecesc care înseamnă timp.'),
    e('Ce cuvinte arată prima etapă?', null, 'mai întâi', ['la sfârșit', 'după aceea']),
    e('În ce parte spui scopul proiectului?', null, 'în introducere', ['în încheiere', 'nicăieri']),
    e('Ce cuvânt leagă concluzia de rezultate?', null, 'așadar', ['apoi', 'mai întâi'], 'Concluzia se leagă de rezultate prin așadar sau de aceea.'),
    e('Cum încheiem prezentarea?', null, 'Vă mulțumim! Aveți întrebări?', ['Gata, am terminat.', 'Pa!'], 'În încheiere spunem concluzia, mulțumim și întrebăm dacă sunt întrebări.'),
  ];
}
