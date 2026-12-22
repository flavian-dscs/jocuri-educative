// Opțional „De-a arhitectura”, clasa a III-a: Ce este arhitectura? Mediul construit (față de mediul natural),
// meseria de arhitect (clădiri trainice, utile, frumoase; echipa: inginer, constructori) și meseria de urbanist. Profesor: Penso.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-arhitectura-arhitectul', titlu: 'Ce este arhitectura? Mediul construit, arhitectul și urbanistul', icon: '🏛️', clasa: 3, materie: 'de-a-arhitectura', mascota: 'penso', catalog: null, joc: '/games/quiz-arena/', programa: ['3-de-a-arhitectura-arhitectura-si-arhitectul'] };
export const CAPITOLE = ['Pornim', 'Mediul construit', 'Arhitectul', 'Urbanistul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const IN_JUR = rand([['casa', '🏠', 'casa'], ['scoala', '🏫', 'școala'], ['pod', '🌉', 'podul'], ['parc', '🛝', 'locul de joacă']], 160, { m: 90 });
const DOUA_LUMI = [
  et('nat', 'mediul natural', 160, 60, '#bbf7d0', 24),
  { k: 'n1', e: '🌳', x: 100, y: 170, m: 70 }, { k: 'n2', e: '⛰️', x: 220, y: 170, m: 70 }, { k: 'n3', e: '🌊', x: 160, y: 270, m: 70 },
  et('con', 'mediul construit', 464, 60, '#fde68a', 24),
  { k: 'c1', e: '🏠', x: 404, y: 170, m: 70 }, { k: 'c2', e: '🏫', x: 524, y: 170, m: 70 }, { k: 'c3', e: '🛣️', x: 464, y: 270, m: 70 },
];
const TREI = rand([['tr', '🧱', 'trainică'], ['ut', '🛋️', 'utilă'], ['fr', '🌸', 'frumoasă']], 170, { m: 100 });
const ECHIPA = rand([['arh', '📐', 'arhitectul'], ['ing', '🧮', 'inginerul'], ['con', '👷', 'constructorii']], 160, { m: 100 });
const HARTA = [
  { k: 'h1', e: '🏘️', l: 'cartier', x: 120, y: 110, m: 80 }, { k: 'h2', e: '🏫', l: 'școală', x: 312, y: 110, m: 80 }, { k: 'h3', e: '🏪', l: 'magazin', x: 504, y: 110, m: 80 },
  { k: 'h4', e: '🌳', l: 'parc', x: 200, y: 270, m: 80 }, { k: 'h5', e: '🛣️', l: 'stradă', x: 424, y: 270, m: 80 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi pornim într-o aventură nouă: descoperim arhitectura, adică arta de a gândi clădirile și locurile în care trăim.' },
  { c: 'C', poza: 'gandeste', t: 'Arhitectura? Sună a cuvânt greu. Eu știu doar că locuiesc într-o casă și învăț într-o școală.' },
  { c: 'B', poza: 'arata', t: 'Exact de acolo pornim! Casa ta, școala, podul și locul de joacă au fost toate gândite și desenate de cineva, înainte să fie construite.', s: { obiecte: IN_JUR } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Tot ce au construit oamenii în jurul nostru se numește mediul construit: clădirile, străzile, podurile, piețele și locurile de joacă.', s: { obiecte: DOUA_LUMI } },
  { c: 'B', poza: 'arata', t: 'Pădurea, muntele și râul fac parte din mediul natural. Ele există fără ajutorul omului. Mediul construit este făcut de oameni, pentru oameni.' },
  { c: 'B', q: { text: 'Care dintre acestea face parte din mediul construit?', var: ['podul peste râu', 'muntele', 'pădurea'], corect: 'podul peste râu', bine: 'Corect! Podul a fost gândit și construit de oameni.', rau: 'Muntele și pădurea sunt mediul natural. Podul l-au construit oamenii, deci face parte din mediul construit.' }, s: { obiecte: DOUA_LUMI } },
  { c: 'C', poza: 'gandeste', t: 'Atunci și locul de joacă din fața blocului face parte din mediul construit?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Toboganul, băncile și aleile au fost gândite de cineva. Chiar și un parc, cu alei și bănci, este un loc amenajat de oameni.', s: { obiecte: [{ k: 'tob', e: '🛝', l: 'tobogan', x: 200, y: 160, m: 110 }, { k: 'banca', e: '🪑', l: 'bancă', x: 424, y: 160, m: 110 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Omul care gândește și desenează clădirile se numește arhitect. Cuvântul vine din limba greacă veche și înseamnă meșterul-șef, cel care conduce construcția.', s: { obiecte: [{ k: 'arh', e: '📐', x: 312, y: 130, m: 140 }, et('arh-l', 'arhitect = meșterul-șef', 312, 290, '#fde68a', 26)] } },
  { c: 'B', poza: 'arata', t: 'Înainte să deseneze ceva, arhitectul ascultă ce le trebuie oamenilor. Câte camere să aibă casa? Câți copii vor învăța în școală? Apoi face desene și machete.', s: { obiecte: [{ k: 'asc', e: '👂', l: 'ascultă', x: 150, y: 160, m: 90 }, { k: 'des', e: '✏️', l: 'desenează', x: 312, y: 160, m: 90 }, { k: 'mac', e: '🏠', l: 'face machete', x: 474, y: 160, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Un arhitect bun se gândește la trei lucruri. Clădirea să fie trainică, adică să reziste mult timp. Să fie utilă, adică bună de folosit. Și să fie frumoasă.', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'La ce se gândește un arhitect bun?', var: ['clădirea să fie trainică, utilă și frumoasă', 'doar să fie foarte înaltă', 'doar la culoarea ușii'], corect: 'clădirea să fie trainică, utilă și frumoasă', bine: 'Bravo! Trainică, utilă și frumoasă: așa arată o clădire bine gândită.', rau: 'Înălțimea și culoarea contează, dar arhitectul se gândește la toate: clădirea să fie trainică, utilă și frumoasă.' }, s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Arhitectul gândește clădiri bune pentru toți: pentru copii, pentru bunici și pentru oamenii care folosesc un scaun cu rotile. De aceea pune rampe, lifturi și uși largi.', s: { obiecte: [{ k: 'cop', e: '🧒', x: 150, y: 160, m: 90 }, { k: 'bun', e: '👵', x: 312, y: 160, m: 90 }, { k: 'sc', e: '🧑‍🦽', x: 474, y: 160, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Arhitectul nu lucrează singur. Inginerul calculează ca pereții și acoperișul să fie rezistenți. Constructorii ridică clădirea după planurile arhitectului.', s: { obiecte: ECHIPA } },
  { c: 'B', q: { text: 'Cine calculează ca pereții și acoperișul să fie rezistenți?', var: ['inginerul', 'poștașul', 'vânzătorul'], corect: 'inginerul', bine: 'Corect! Inginerul face calculele, ca de clădire să ne putem bucura mulți ani.', rau: 'Poștașul și vânzătorul au alte meserii. Calculele de rezistență le face inginerul.' }, s: { obiecte: ECHIPA } },
  { c: 'C', poza: 'gandeste', t: 'Dar cine hotărăște unde se face o școală nouă sau un parc?' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Aici intră în scenă urbanistul. El nu se ocupă de o singură clădire, ci de toată localitatea: unde sunt străzile, cartierele, parcurile, școlile și magazinele.', s: { obiecte: HARTA } },
  { c: 'B', poza: 'arata', t: 'Urbanistul se gândește ca oamenii să ajungă ușor la școală, la magazin și la parc, să aibă aer curat și locuri de joacă aproape de casă.' },
  { c: 'B', q: { text: 'Cine plănuiește cum arată o localitate întreagă?', var: ['urbanistul', 'pictorul', 'bucătarul'], corect: 'urbanistul', bine: 'Corect! Urbanistul plănuiește străzile, cartierele și parcurile.', rau: 'Pictorul și bucătarul au alte meserii. Localitatea întreagă o plănuiește urbanistul.' }, s: { obiecte: HARTA } },
  { c: 'B', q: { text: 'Cine desenează planul unei case?', var: ['arhitectul', 'urbanistul'], corect: 'arhitectul', bine: 'Bravo! O singură clădire, cum e o casă, o proiectează arhitectul.', rau: 'Urbanistul se ocupă de localitatea întreagă. Planul unei case îl face arhitectul.' }, s: { obiecte: [{ k: 'casa', e: '🏡', x: 312, y: 160, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Acum, o plimbare de arhitect! Pe drumul spre școală, împreună cu un adult, privește clădirile. Care îți place cel mai mult? De ce?', s: { obiecte: [{ k: 'ochi', e: '👀', x: 200, y: 160, m: 100 }, { k: 'cladiri', e: '🏘️', x: 424, y: 160, m: 120 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu aleg clădirea cu ferestre rotunde! O desenez acasă și scriu ce cred că se află înăuntru.' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Așa începe orice arhitect: privește atent, pune întrebări și desenează.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai descoperit azi!', s: { obiecte: [], card: { titlu: '⭐ Arhitectura', randuri: ['Mediul construit: tot ce au construit oamenii.', 'Arhitectul gândește clădiri trainice, utile și frumoase.', 'Urbanistul plănuiește localitatea întreagă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Arhitectul gândește clădirile, urbanistul gândește localitatea întreagă.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este mediul construit?', 'tot ce au construit oamenii', ['doar pădurile', 'doar munții'], 'Mediul construit: case, școli, străzi, poduri, parcuri amenajate.'),
    e('Care face parte din mediul natural?', 'râul', ['strada', 'școala'], 'Mediul natural există fără ajutorul omului: râuri, munți, păduri.'),
    e('Cine gândește și desenează clădirile?', 'arhitectul', ['pompierul', 'medicul']),
    e('Cine plănuiește străzile și parcurile unei localități?', 'urbanistul', ['croitorul', 'brutarul']),
    e('O clădire trainică este o clădire care...', 'rezistă mult timp', ['se strică repede', 'are multe culori'], 'Trainică înseamnă că rezistă mult timp.'),
    e('O clădire utilă este o clădire...', 'bună de folosit', ['foarte înaltă', 'fără uși'], 'Utilă înseamnă bună de folosit pentru oamenii de acolo.'),
    e('Cine ridică clădirea după planurile arhitectului?', 'constructorii', ['urbaniștii', 'pictorii'], 'Constructorii lucrează după planurile arhitectului.'),
    e('Ce pune arhitectul ca să intre ușor și un scaun cu rotile?', 'o rampă', ['trepte înalte', 'o ușă îngustă'], 'Arhitectul gândește clădiri bune pentru toți oamenii.'),
    e('Ce face arhitectul înainte să deseneze?', 'ascultă ce le trebuie oamenilor', ['vopsește pereții', 'mută mobila'], 'Arhitectul întâi ascultă, apoi desenează și face machete.'),
  ];
}
