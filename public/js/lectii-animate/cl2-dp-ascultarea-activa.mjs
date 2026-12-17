// Dezvoltare personală, clasa a II-a: Ascultarea activă – contactul vizual, postura, nu întrerupem,
// arătăm că am înțeles (întrebăm, spunem cu vorbele noastre) și vocea potrivită când vorbim. Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-dp-ascultarea-activa', titlu: 'Ascultarea activă', icon: '👂', clasa: 2, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-dezvoltare-ascultarea-activa'] };
export const CAPITOLE = ['Pornim', 'Ochii și corpul', 'Nu întrerupem', 'Vocea', 'Regula'];

const CORP = rand([['ochi', '👀', 'privesc vorbitorul'], ['corp', '🧍', 'mă întorc spre el'], ['cap', '🙂', 'dau din cap']], 160, { m: 90 });
const VOLUM = rand([['v1', '🔈', 'prea încet'], ['v2', '🔉', 'potrivit'], ['v3', '🔊', 'prea tare']], 160, { m: 90 });
const replici = (lista, y) => coloanaCuv(lista, y, { m: 20 }, 80).map((o, i) => ({ ...o, bg: i % 2 ? '#fde68a' : '#bbf7d0' }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi exersăm ceva ce mulți adulți încă învață: ascultarea activă.', s: { obiecte: [{ k: 'ureche', e: '👂', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar eu ascult cu urechile. Ce e greu în asta?' },
  { c: 'B', poza: 'arata', t: 'Să auzi e ușor. Să asculți înseamnă să fii cu mintea la cel care vorbește și să-i arăți că îl înțelegi. Ascultăm cu urechile, cu ochii și cu tot corpul.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, contactul vizual: ne uităm la fața celui care vorbește. Nu pe geam, nu la telefon, nu în caiet.', s: { obiecte: cu(CORP, 'ochi', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi postura, adică felul în care stăm. Ne întoarcem spre vorbitor, stăm liniștiți, cu mâinile libere, și din când în când dăm din cap.', s: { obiecte: cu(CORP, ['corp', 'cap'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face un copil care ascultă activ?', var: ['privește vorbitorul', 'se uită pe geam', 'se joacă cu pixul'], corect: 'privește vorbitorul', bine: 'Corect! Privirea îi arată vorbitorului că îl asculți.', rau: 'Cine ascultă activ privește vorbitorul și stă întors spre el.' } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Uneori știu deja ce vrea să spună colegul și vorbesc peste el.' },
  { c: 'B', poza: 'arata', t: 'Se întâmplă! Dar așteptăm să termine. Cine e întrerupt simte că nu e ascultat. Dacă vrei să spui ceva, aștepți o pauză sau ridici mâna.', s: { obiecte: [{ k: 'mana', e: '✋', l: 'aștept rândul', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'La final arătăm că am înțeles. Punem o întrebare sau spunem cu vorbele noastre ce am auzit. Ascultă un exemplu.', s: { obiecte: replici([['r1', '— Mi s-a rupt zmeul și am plâns.'], ['r2', '— Deci te-ai întristat. Era zmeul preferat?']], 150) } },
  { c: 'B', q: { text: 'Mara îți povestește despre câinele ei. Ce întrebare arată că ai ascultat?', var: ['Cum îl cheamă?', 'Ce mâncăm azi?', 'Unde e mingea mea?'], corect: 'Cum îl cheamă?', bine: 'Bravo! Întrebarea e chiar despre ce a povestit Mara.', rau: 'O întrebare potrivită e despre ce a spus Mara: Cum îl cheamă pe câine?' }, s: { obiecte: [{ k: 'caine', e: '🐶', x: 312, y: 160, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Mă uit la el, aștept să termine și apoi întreb.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și când vorbim noi, contează vocea. Vorbim clar, nici prea tare, nici prea încet, ca să ne audă toți fără să strigăm.', s: { obiecte: cu(VOLUM, 'v2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Tonul vocii arată ce simțim. O voce calmă și prietenoasă îi face pe ceilalți să ne asculte și ei pe noi.' },
  { c: 'B', q: { text: 'Cum vorbim când spunem ceva în fața clasei?', var: ['clar, cu voce potrivită', 'în șoaptă', 'strigând'], corect: 'clar, cu voce potrivită', bine: 'Corect! Așa te aude toată clasa.', rau: 'În fața clasei vorbim clar, cu o voce potrivită: nici șoaptă, nici strigăt.' } },
  { c: 'B', q: { text: 'Un coleg îți spune că e trist. Ce faci întâi?', var: ['îl ascult', 'îi povestesc despre mine', 'schimb vorba'], corect: 'îl ascult', bine: 'Foarte frumos! Uneori cel mai mare ajutor e să asculți.', rau: 'Întâi îl ascultăm până la capăt. Apoi îl putem întreba cum îl putem ajuta.' }, s: { obiecte: [{ k: 'trist', e: '😢', x: 312, y: 160, m: 130 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ascultăm cu urechile, cu ochii și cu tot corpul.', s: { obiecte: [], card: { titlu: '⭐ Ascultarea activă', randuri: ['Privesc spre cel care vorbește.', 'Mă întorc spre el și dau din cap.', 'Aștept să termine, apoi întreb.', 'Vorbesc clar, cu voce potrivită.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ascultăm activ: privim vorbitorul, ne întoarcem spre el, așteptăm să termine și punem întrebări.' });
  return [
    e('Contactul vizual înseamnă...', null, 'privesc vorbitorul', ['închid ochii', 'mă uit pe geam']),
    e('Colegul vorbește. Eu...', null, 'aștept să termine', ['îl întrerup', 'vorbesc peste el']),
    e('Cum arăt cu corpul că ascult?', null, 'mă întorc spre vorbitor', ['îi întorc spatele', 'mă joc cu pixul']),
    e('🔊 Cum vorbim în clasă?', 'Cum vorbim în clasă?', 'clar, nu prea tare', ['țipând', 'mormăind']),
    e('Ce arată că am înțeles ce mi s-a spus?', null, 'o întrebare potrivită', ['un căscat', 'o glumă urâtă']),
    e('Ascultarea activă se face cu...', null, 'urechile, ochii, corpul', ['doar urechile', 'telefonul']),
  ];
}
