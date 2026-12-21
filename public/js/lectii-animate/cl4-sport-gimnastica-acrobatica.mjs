// Educație fizică, clasa a IV-a: gimnastică acrobatică, elemente statice. Regula de aur (doar la ora de sport, pe saltea,
// cu profesorul care asigură). Cumpăna pe un picior, ținută pe ambele picioare; sfoara (din semisfoară, ambele picioare
// întinse); podul de jos cu brațele întinse și podul de sus (din stând, cu profesorul, pe scara fixă la început);
// stând pe omoplați cu intrare și ieșire prin rulare. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-gimnastica-acrobatica', titlu: 'Gimnastică acrobatică: cumpăna, sfoara, podul de jos și podul de sus, stând pe omoplați', icon: '🤸', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-educatie-fizica-gimnastica-acrobatica'] };
export const CAPITOLE = ['Pornim', 'Cumpăna și sfoara', 'Podul de jos și podul de sus', 'Stând pe omoplați', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const ELEM = rand([['e1', '✈️', 'cumpăna'], ['e2', '🧘', 'sfoara'], ['e3', '🌉', 'podul'], ['e4', '🕯️', 'pe omoplați']], 130, { m: 80 });
const SIGUR = [
  { k: 'saltea', e: '🟦', l: 'pe saltea', x: 140, y: 120, m: 90 },
  { k: 'prof', e: '🧑‍🏫', l: 'profesorul asigură', cls: 'ingust', x: 312, y: 120, m: 90 },
  { k: 'acasa', e: '🛏️', l: 'nu acasă, nu pe pat', cls: 'ingust', tai: true, x: 484, y: 120, m: 90 },
  et('regula', 'doar la ora de sport, după încălzire', 312, 300, '#fecdd3', 22),
];
const FAZE = [...rand([['f1', '➡️', 'intrarea'], ['f2', '⏸️', 'menținerea'], ['f3', '⬅️', 'ieșirea']], 130, { m: 70 }), et('f4', 'element static: îl țin nemișcat', 312, 290, '#bfdbfe', 22)];
const CUMP = coloanaCuv([['k1', 'piciorul de sprijin: întins'], ['k2', 'trunchiul coboară, piciorul liber urcă'], ['k3', 'trunchi și picior: aceeași linie'], ['k4', 'brațele lateral, privirea pe un punct'], ['k5', 'pe un picior, apoi pe celălalt']], 60, { m: 21, bg: '#fde68a' }, 64);
const SFOARA = coloanaCuv([['s1', 'pornesc din semisfoară'], ['s2', 'ambele picioare întinse'], ['s3', 'bazinul drept, cu fața înainte'], ['s4', 'palmele pe saltea, de o parte și de alta'], ['s5', 'cobor încet, până simt întinderea']], 60, { m: 21, bg: '#fef9c3' }, 64);
const PODURI = [
  { k: 'pj', e: '🌉', l: 'podul de jos', m: 90, x: 160, y: 110 },
  { k: 'ps', e: '🌉', l: 'podul de sus', m: 90, x: 464, y: 110 },
  et('pj1', 'pornesc din culcat', 160, 230, '#bbf7d0', 20),
  et('ps1', 'pornesc din stând', 464, 230, '#fde68a', 20),
  et('ps2', 'doar cu profesorul care mă ține', 464, 300, '#fecdd3', 19),
];
const OMO = coloanaCuv([['o1', 'intru prin rulare înapoi, din așezat'], ['o2', 'picioarele și bazinul spre tavan'], ['o3', 'palmele la spate, coatele pe saltea'], ['o4', 'capul drept, privirea la picioare'], ['o5', 'ies prin rulare înainte, în ghemuit']], 60, { m: 21, bg: '#e0f2fe' }, 64);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ai învățat cumpăna pe un picior, semisfoara, podul de jos și stând pe omoplați. Azi le facem mai frumos și învățăm două elemente noi: sfoara și podul de sus.', s: { obiecte: ELEM } },
  { c: 'B', poza: 'arata', t: 'Regula de aur: elementele acrobatice se fac doar la ora de sport, pe saltea, după încălzire, cu profesorul lângă noi, care ne asigură. Acasă nu le facem singuri, nici pe pat, nici pe covor.', s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'Toate sunt elemente statice. Au trei faze: intrarea în poziție, menținerea ei nemișcată câteva secunde și ieșirea ușoară. Începem și încheiem cu salutul gimnastului.', s: { obiecte: FAZE } },
  { c: 'B', q: { text: 'Unde exersăm podul și sfoara?', var: ['la sală, pe saltea, cu profesorul', 'acasă, pe pat', 'în curte, pe asfalt'], corect: 'la sală, pe saltea, cu profesorul', bine: 'Corect! Profesorul ne asigură, adică ne sprijină cu mâinile.', rau: 'Elementele acrobatice se fac doar la ora de sport, pe saltea, cu profesorul lângă noi.' }, s: { obiecte: SIGUR } },

  { cap: 1, c: 'B', poza: 'arata', t: 'Cumpăna pe un picior: piciorul de sprijin e întins. Intrăm ca un balansoar: trunchiul coboară înainte cât urcă piciorul liber înapoi, până ajung pe aceeași linie. Brațele stau lateral.', s: { obiecte: lum(CUMP, ['k1', 'k2', 'k3']) } },
  { c: 'B', poza: 'arata', t: 'Privirea stă pe un punct fix, iar mușchii abdomenului sunt strânși. La clasa a patra o ținem nemișcat câteva secunde, pe un picior și apoi pe celălalt.', s: { obiecte: lum(CUMP, ['k4', 'k5']) } },
  { c: 'B', q: { text: 'La cumpăna pe un picior, trunchiul și piciorul liber sunt...', var: ['pe aceeași linie', 'lipite unul de altul', 'în sus, spre tavan'], corect: 'pe aceeași linie', bine: 'Bravo! Ca un avion, cu brațele aripi.', rau: 'Trunchiul coboară și piciorul liber urcă până ajung pe aceeași linie, ca un avion.' }, s: { obiecte: CUMP } },
  { c: 'B', poza: 'arata', t: 'Sfoara pornește din semisfoară. De data aceasta se întinde și piciorul din spate, așa că ambele picioare sunt întinse: unul înainte, celălalt înapoi. Bazinul coboară încet spre saltea, cu fața înainte, iar palmele ne sprijină pe saltea, de o parte și de alta.', s: { obiecte: SFOARA } },
  { c: 'C', poza: 'gandeste', t: 'Eu nu ajung jos de tot. Înseamnă că nu pot face sfoara?' },
  { c: 'B', poza: 'arata', t: 'Poți, cu răbdare. Sfoara se învață în săptămâni și luni de exercițiu. Cobori doar până simți cum se întind mușchii, nu până doare. Fără arcuiri și fără colegi care apasă. Și o lucrezi pe ambele picioare.', s: { obiecte: lum(SFOARA, 's5') } },
  { c: 'B', q: { text: 'Cum coborâm în sfoară?', var: ['încet, până simt întinderea', 'repede, cu arcuiri', 'cu un coleg care apasă'], corect: 'încet, până simt întinderea', bine: 'Corect! Încet, fără durere, de la o oră la alta tot mai jos.', rau: 'Coborâm încet, doar până simțim întinderea. Arcuirile și apăsarea pot răni mușchii.' }, s: { obiecte: SFOARA } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Podul de jos îl știi: din culcat pe spate, cu tălpile aproape de bazin și palmele lângă urechi, împingem deodată în palme și în tălpi. La clasa a patra întindem cât mai mult brațele, iar umerii vin deasupra palmelor.', s: { obiecte: lum(PODURI, ['pj', 'pj1']) } },
  { c: 'B', poza: 'arata', t: 'Podul de sus e nou: pornim din stând, nu din culcat. Din stând depărtat, cu brațele sus, arcuim spatele înapoi și coborâm încet, până când palmele ajung pe saltea. Capul merge pe spate, iar privirea caută salteaua.', s: { obiecte: lum(PODURI, ['ps', 'ps1']) } },
  { c: 'B', poza: 'arata', t: 'Podul de sus îl facem doar cu profesorul, care ne ține cu o mână sub spate și ne coboară încet. La început, stăm cu spatele la scara fixă și coborâm cu mâinile pe ea, șipcă cu șipcă.', s: { obiecte: lum(PODURI, 'ps2') } },
  { c: 'B', q: { text: 'Din ce poziție pornește podul de sus?', var: ['din stând', 'din culcat pe spate', 'din ghemuit'], corect: 'din stând', bine: 'Bravo! Din stând coborâm înapoi, cu profesorul care ne ține.', rau: 'Podul de jos pornește din culcat. Podul de sus pornește din stând și coborâm înapoi, cu ajutorul profesorului.' }, s: { obiecte: PODURI } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Stând pe omoplați, adică lumânarea: la clasa a patra intrăm prin rulare înapoi, din așezat. Ridicăm picioarele și bazinul spre tavan, palmele sprijină spatele, iar coatele stau pe saltea.', s: { obiecte: lum(OMO, ['o1', 'o2', 'o3']) } },
  { c: 'B', poza: 'arata', t: 'Corpul e drept, de la umeri până la vârfurile picioarelor. Capul stă drept, iar privirea merge spre picioare. Ieșim rulând încet înainte, cu genunchii la piept, până în ghemuit.', s: { obiecte: lum(OMO, ['o4', 'o5']) } },
  { c: 'B', q: { text: 'Pe ce stă greutatea la stând pe omoplați?', var: ['pe omoplați și pe brațe', 'pe cap și pe gât', 'pe palme și pe tălpi'], corect: 'pe omoplați și pe brațe', bine: 'Corect! Gâtul nu duce greutatea, iar capul rămâne drept.', rau: 'Greutatea stă pe omoplați, iar coatele și palmele sprijină spatele. Capul și gâtul nu duc greutatea.' }, s: { obiecte: OMO } },
  { c: 'B', poza: 'arata', t: 'La orice element, dacă simți durere sau amețeală, ieși ușor din poziție și îi spui profesorului. Un element nu se ține cu orice preț.' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum facem elementele acrobatice statice.', s: { obiecte: [], card: { titlu: '⭐ Gimnastica acrobatică', randuri: ['Doar la ora de sport, pe saltea, cu profesorul', 'Element static: intru, țin nemișcat, ies ușor', 'Cumpăna: trunchi și picior în linie, pe ambele picioare', 'Sfoara: ambele picioare întinse, încet, fără durere', 'Podul de sus: din stând, doar ținut de profesor', 'Pe omoplați: corpul drept, capul drept'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Elementele acrobatice se fac doar la ora de sport, pe saltea, cu profesorul. Intrăm în poziție, o ținem nemișcată și ieșim ușor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Fazele unui element static sunt intrarea, menținerea și...', null, 'ieșirea', ['alergarea', 'săritura'], 'Intrăm, ținem nemișcat, ieșim ușor.'),
    e('La cumpăna pe un picior, brațele stau...', null, 'lateral', ['la spate', 'pe cap'], 'Brațele lateral, ca aripile unui avion.'),
    e('La sfoară, picioarele sunt...', null, 'amândouă întinse', ['amândouă îndoite', 'lipite unul de altul'], 'Unul întins înainte, celălalt întins înapoi.'),
    e('Sfoara o exersăm...', null, 'pe ambele picioare', ['doar pe partea ușoară', 'cu un coleg care apasă'], 'Întâi cu un picior înainte, apoi cu celălalt.'),
    e('Podul de jos pornește din...', null, 'culcat pe spate', ['stând', 'ghemuit'], 'Din culcat pe spate împingem în palme și în tălpi.'),
    e('Podul de sus îl facem...', null, 'doar cu profesorul care ne ține', ['singuri, acasă', 'pe pat'], 'Profesorul ne ține cu o mână sub spate și ne coboară încet.'),
    e('La stând pe omoplați, capul stă...', null, 'drept', ['întors într-o parte', 'pe o pernă'], 'Capul drept ferește gâtul.'),
  ];
}
