// Opțional „Educație pentru prevenirea riscului rutier”, clasa I: Indicatoare și marcaje pentru pietoni – zebra,
// indicatorul „Trecere pentru pietoni”, „Copii”, „Accesul interzis pietonilor”; de ce ne țin în siguranță. Profesor: Semi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt1-rutier-indicatoare-marcaje', titlu: 'Indicatoare și marcaje pentru pietoni', icon: '🚸', clasa: 1, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-prevenirea-riscului-rutier-indicatoare-marcaje-pietoni'] };
export const CAPITOLE = ['Pornim', 'Marcajele', 'Indicatoarele', 'Ce ne spun', 'Regula'];

const ZEBRA = { k: 'zebra', box: true, w: '▮ ▮ ▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 312, y: 180, m: 50 };
const TRECERE = { k: 'trecere', box: true, w: '🚶', bg: '#1565c0', c: '#fff', l: 'trecere pentru pietoni', x: 130, y: 150, m: 70 };
const COPII = { k: 'copii', e: '🚸', l: 'copii', x: 312, y: 150, m: 100 };
const INTERZIS = { k: 'interzis', e: '🚷', l: 'pietonii nu au voie', x: 494, y: 150, m: 100 };
const SEMNE = [TRECERE, COPII, INTERZIS];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi învățăm să citim semnele de pe stradă. Și nu ai nevoie de litere!' },
  { c: 'C', poza: 'gandeste', t: 'Semnele de pe stradă vorbesc?' },
  { c: 'B', poza: 'arata', t: 'Într-un fel, da! Indicatoarele și marcajele ne spun ce avem voie să facem și unde trebuie să fim atenți.', s: { obiecte: [{ k: 'ind', e: '🪧', x: 220, y: 160, m: 110 }, { k: 'zebra', box: true, w: '▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 420, y: 170, m: 50 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Marcajele sunt desenate pe drum, cu vopsea albă. Cel mai important marcaj pentru pietoni este zebra: dungile albe de pe carosabil.', s: { obiecte: [ZEBRA] } },
  { c: 'B', poza: 'arata', t: 'Zebra este trecerea de pietoni. Acolo este locul unde traversăm strada.', s: { obiecte: [{ ...ZEBRA, lumina: true }, { k: 'om', e: '🧒', x: 312, y: 290, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Zebra le spune și șoferilor: atenție, aici trec oameni! Ei trebuie să încetinească și să-i lase pe pietoni să treacă.', s: { obiecte: [ZEBRA, { k: 'masina', e: '🚗', x: 110, y: 180, m: 70 }, { k: 'om', e: '🧒', x: 312, y: 290, m: 70 }] } },
  { c: 'B', q: { text: 'Ce ne arată dungile albe de pe carosabil?', var: ['trecerea de pietoni', 'un loc de joacă', 'o parcare'], corect: 'trecerea de pietoni', bine: 'Corect! Dungile albe sunt zebra, adică trecerea de pietoni.', rau: 'Pe zebră nu ne jucăm și nu parcăm. Dungile albe arată trecerea de pietoni.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Indicatoarele sunt semne puse pe stâlpi, lângă drum. Fiecare are o formă și o culoare care ne spune ceva.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Indicatorul albastru, pătrat, cu un pieton pe zebră, ne arată: aici este trecerea de pietoni.', s: { obiecte: cu(SEMNE, 'trecere', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Indicatorul în formă de triunghi, cu margine roșie și doi copii, le spune șoferilor: atenție, prin apropiere sunt copii, poate chiar o școală!', s: { obiecte: cu(SEMNE, 'copii', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Indicatorul rotund, cu margine roșie și un pieton, ne spune: pe aici pietonii nu au voie să meargă!', s: { obiecte: cu(SEMNE, 'interzis', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce ne arată indicatorul albastru cu un pieton?', var: ['aici este trecerea de pietoni', 'aici pietonii nu au voie', 'aici este un magazin'], corect: 'aici este trecerea de pietoni', bine: 'Bravo! Indicatorul albastru ne arată unde este trecerea de pietoni.', rau: 'Indicatorul albastru ne ajută: el arată unde este trecerea de pietoni.' }, s: { obiecte: [{ ...TRECERE, x: 312, l: '' }] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Cum țin minte atâtea semne?', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Uite un secret: semnele rotunde cu margine roșie ne spun ce nu avem voie. Triunghiurile cu margine roșie ne spun: atenție! Iar semnele albastre ne arată unde găsim ceva.', s: { obiecte: [{ k: 'r', w: 'nu ai voie', box: true, bg: '#ffebee', c: '#c62828', x: 130, y: 160, m: 24 }, { k: 't', w: 'atenție!', box: true, bg: '#fff8e1', c: '#c62828', x: 312, y: 160, m: 24 }, { k: 'a', w: 'aici găsești', box: true, bg: '#1565c0', c: '#fff', x: 494, y: 160, m: 24 }] } },
  { c: 'B', q: { text: 'Indicatorul rotund cu margine roșie și un pieton ne spune...', var: ['pietonii nu au voie aici', 'aici este trecerea de pietoni', 'aici este locul de joacă'], corect: 'pietonii nu au voie aici', bine: 'Bravo! Pe acolo pietonii nu au voie să meargă.', rau: 'Cercul cu margine roșie interzice ceva. Cu un pieton desenat, înseamnă că pietonii nu au voie acolo.' }, s: { obiecte: [{ ...INTERZIS, x: 312, l: '' }] } },
  { c: 'B', q: { text: 'Pentru cine este indicatorul cu doi copii?', var: ['pentru șoferi, să fie atenți', 'pentru copii, să se joace', 'pentru câini'], corect: 'pentru șoferi, să fie atenți', bine: 'Corect! El le spune șoferilor să încetinească, pentru că prin apropiere sunt copii.', rau: 'Indicatorul nu arată un loc de joacă. El le spune șoferilor să fie atenți la copii.' }, s: { obiecte: [{ ...COPII, l: '' }] } },
  { c: 'B', poza: 'arata', t: 'Indicatoarele și marcajele ne țin în siguranță. Le respectăm mereu, chiar și când ne grăbim.', s: { obiecte: [...SEMNE, { ...ZEBRA, y: 290, m: 36 }] } },
  { c: 'B', poza: 'arata', t: 'Activitate: pe drumul spre școală, cu un părinte, caută indicatoarele pentru pietoni. Apoi desenează-le pe cartonașe și joacă-te cu colegii: tu arăți semnul, ei spun ce înseamnă.', s: { obiecte: [{ k: 'ochi', e: '👀', x: 160, y: 170, m: 90 }, { k: 'carton', e: '🖍️', x: 330, y: 170, m: 90 }, { k: 'colegi', e: '👫', x: 490, y: 170, m: 90 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu am văzut deja zebra din fața școlii!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte semnele pietonului!', s: { obiecte: [], card: { titlu: '⭐ Semnele pietonului', randuri: ['Zebra – aici traversez', 'Albastru cu pieton – trecere de pietoni', 'Triunghi cu copii – atenție, șoferi!', 'Cerc roșu cu pieton – pietonii nu au voie'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Zebra arată trecerea de pietoni. Cercul roșu interzice, triunghiul spune „atenție”, albastrul arată unde găsești ceva.' });
  return [
    e('Dungile albe de pe carosabil se numesc...', 'zebră', ['girafă', 'scară']),
    e('Pe zebră, noi...', 'traversăm strada', ['ne jucăm', 'stăm de vorbă']),
    e('Indicatorul albastru cu un pieton arată...', 'trecerea de pietoni', ['o parcare', 'un parc']),
    e('Triunghiul cu margine roșie ne spune...', 'atenție!', ['grăbește-te!', 'joacă-te!']),
    e('Cercul cu margine roșie ne spune...', 'ce nu avem voie', ['unde e magazinul', 'unde ne jucăm']),
    e('Indicatorul cu doi copii le spune șoferilor...', 'să fie atenți la copii', ['să meargă mai repede', 'să claxoneze']),
    e('Indicatoarele sunt puse...', 'pe stâlpi, lângă drum', ['în bucătărie', 'pe acoperișuri']),
    e('Marcajele sunt desenate...', 'pe drum', ['pe cer', 'pe copaci']),
    e('Când ne grăbim, semnele de circulație...', 'le respectăm la fel', ['nu mai contează', 'le ocolim']),
  ];
}
