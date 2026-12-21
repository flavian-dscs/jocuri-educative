// Istorie, clasa a IV-a: România la cumpăna dintre milenii. „Cumpăna” = trecerea de la mileniul al II-lea la al III-lea
// (anul 2001); înainte de 1989: regimul comunist, un singur partid, fără libertatea de a spune ce gândești și de a călători,
// cozi la alimente; decembrie 1989: oamenii ies în stradă, întâi la Timișoara, și cer libertate, iar regimul comunist cade;
// democrația: alegeri libere (1990), mai multe partide, presa liberă, Constituția (1991); România în NATO (2004) și în
// Uniunea Europeană (1 ianuarie 2007); steagul european, Sibiu – capitală culturală europeană. Fără descrierea violențelor
// și fără nume de oameni politici în viață. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-cumpana-mileniilor', titlu: 'România la cumpăna dintre milenii', icon: '🇪🇺', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-cumpana-mileniilor'] };
export const CAPITOLE = ['Pornim', 'Înainte de 1989', 'Libertatea', 'NATO și Uniunea Europeană', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '⏳', 'mileniul al II-lea', 170, 140, 90), { k: 's2', w: '➜', x: 312, y: 140, m: 40, c: '#86efac' }, ob('s3', '🚀', 'mileniul al III-lea', 460, 140, 90), et('s4', 'cumpăna dintre milenii: anii 2000', 312, 290, '#fde68a', 21)];
const COMUNISM = [ob('c1', '🤐', 'nu puteai spune liber ce gândești', 112, 130, 80), ob('c2', '🚫', 'nu puteai călători liber', 312, 130, 80), ob('c3', '🛒', 'cozi la alimente', 512, 130, 80), et('c4', 'regimul comunist: un singur partid conducea totul', 312, 290, '#fecaca', 18)];
const BUNICI = [ob('b1', '📺', 'televizor: doar câteva ore pe zi', 170, 130, 90), ob('b2', '🕯️', 'curentul oprit seara', 460, 130, 90), et('b3', 'din amintirile bunicilor și părinților', 312, 290, '#fffbea', 20)];
const DEC89 = [ob('d1', '🏙️', 'Timișoara, apoi București', 170, 130, 90), ob('d2', '🗣️', 'oamenii cer libertate', 460, 130, 90), et('d3', 'decembrie 1989: cade regimul comunist', 312, 290, '#fde68a', 20)];
const DEMOCRATIE = [ob('l1', '🗳️', 'alegeri libere', 112, 130, 80), ob('l2', '📰', 'presă liberă', 312, 130, 80), ob('l3', '✈️', 'libertatea de a călători', 512, 130, 80), et('l4', 'DEMOCRAȚIE: oamenii își aleg conducătorii', 312, 290, '#bbf7d0', 19)];
const NATO = [ob('n1', '🛡️', 'NATO', 170, 130, 100), ob('n2', '🤝', 'țările se apără una pe alta', 460, 130, 90), et('n3', '2004: România intră în NATO', 312, 290, '#bfdbfe', 21)];
const UE = [ob('u1', '🇪🇺', 'Uniunea Europeană', 170, 130, 100), ob('u2', '🎒', 'călătorim, învățăm, lucrăm împreună', 460, 130, 90), et('u3', '1 ianuarie 2007: România intră în UE', 312, 290, '#bfdbfe', 20)];
const NOU = [ob('t1', '📱', 'telefoane mobile', 112, 130, 80), ob('t2', '💻', 'calculatoare', 312, 130, 80), ob('t3', '🌐', 'internet', 512, 130, 80), et('t4', 'lucruri noi la cumpăna mileniilor', 312, 290, '#fffbea', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi ajungem foarte aproape de zilele noastre: la cumpăna dintre milenii. Vom vedea cum s-a schimbat România în anii în care s-au născut părinții tăi.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă cumpăna dintre milenii?' },
  { c: 'B', poza: 'arata', t: 'O cumpănă este un hotar, o trecere de la ceva la altceva. Mileniul al doilea s-a încheiat cu anul două mii, iar al treilea a început în două mii unu. Anii din jurul acestei treceri sunt cumpăna dintre milenii.', s: { obiecte: START } },
  { c: 'B', q: { text: 'În ce mileniu trăim acum?', var: ['al treilea', 'al doilea', 'al patrulea'], corect: 'al treilea', bine: 'Corect! Mileniul al treilea a început în anul două mii unu.', rau: 'Mileniul al doilea s-a încheiat cu anul două mii. Noi trăim în mileniul al treilea.' }, s: { obiecte: START } },

  // Înainte de 1989
  { cap: 1, c: 'B', poza: 'arata', t: 'Înainte de o mie nouă sute optzeci și nouă, România avea un regim comunist. Un singur partid conducea totul. Oamenii nu puteau spune liber ce gândesc și nu puteau călători liber în alte țări.', s: { obiecte: COMUNISM } },
  { c: 'B', poza: 'arata', t: 'Bunicii își amintesc că stăteau la cozi lungi ca să cumpere alimente, că televizorul avea program doar câteva ore pe zi și că seara se oprea adesea curentul.', s: { obiecte: BUNICI } },
  { c: 'C', poza: 'gandeste', t: 'Doar câteva ore de televizor? Și nu puteai pleca în vacanță în altă țară?' },
  { c: 'B', q: { text: 'Ce nu puteau face oamenii în regimul comunist?', var: ['să spună liber ce gândesc', 'să meargă la școală', 'să mănânce pâine'], corect: 'să spună liber ce gândesc', bine: 'Corect! Oamenii nu aveau libertatea de a spune ce gândesc și de a călători.', rau: 'Copiii mergeau la școală și atunci. Ce lipsea era libertatea: oamenii nu puteau spune liber ce gândesc.' }, s: { obiecte: COMUNISM } },

  // Libertatea
  { cap: 2, c: 'B', poza: 'arata', t: 'În decembrie o mie nouă sute optzeci și nouă, oamenii au ieșit în stradă, întâi la Timișoara, apoi la București și în multe alte orașe. Au cerut libertate, cu mult curaj. Regimul comunist a căzut.', s: { obiecte: DEC89 } },
  { c: 'B', poza: 'arata', t: 'A început o vreme nouă, a democrației. În o mie nouă sute nouăzeci au avut loc primele alegeri libere, cu mai multe partide. Oamenii au putut spune ce gândesc, ziarele au devenit libere, iar oricine putea călători în lume.', s: { obiecte: DEMOCRATIE } },
  { c: 'B', q: { text: 'În ce oraș au ieșit oamenii primii în stradă, în decembrie 1989?', rostit: 'În ce oraș au ieșit oamenii primii în stradă, în decembrie o mie nouă sute optzeci și nouă?', var: ['Timișoara', 'Constanța', 'Suceava'], corect: 'Timișoara', bine: 'Bravo! Totul a început la Timișoara, apoi s-a extins în toată țara.', rau: 'Primii au ieșit în stradă oamenii din Timișoara, apoi cei din București și din alte orașe.' }, s: { obiecte: DEC89 } },
  { c: 'B', q: { text: 'Ce înseamnă democrație?', var: ['oamenii își aleg liber conducătorii', 'conduce un singur partid', 'nu există legi'], corect: 'oamenii își aleg liber conducătorii', bine: 'Corect! În democrație, oamenii votează liber și își spun părerea.', rau: 'Un singur partid conducea în comunism. În democrație, oamenii își aleg liber conducătorii.' }, s: { obiecte: DEMOCRATIE } },

  // NATO și Uniunea Europeană
  { cap: 3, c: 'B', poza: 'arata', t: 'În anii de după o mie nouă sute nouăzeci au apărut în casele oamenilor și lucruri noi: calculatoarele, telefoanele mobile, internetul. Viața s-a schimbat repede.', s: { obiecte: NOU } },
  { c: 'B', poza: 'arata', t: 'În două mii patru, România a intrat în NATO. NATO este o alianță, adică o înțelegere între mai multe țări, care promit să se apere una pe alta.', s: { obiecte: NATO } },
  { c: 'B', poza: 'arata', t: 'Pe întâi ianuarie două mii șapte, România a intrat în Uniunea Europeană, o mare familie de țări din Europa care lucrează împreună. De atunci, românii pot călători, învăța și lucra mai ușor în celelalte țări ale Uniunii.', s: { obiecte: UE } },
  { c: 'C', poza: 'bucuros', t: 'Steagul Uniunii Europene e albastru, cu stele galbene! L-am văzut la școală, lângă tricolor.' },
  { c: 'B', q: { text: 'În ce an a intrat România în Uniunea Europeană?', var: [2007, 2004, 1989], corect: 2007, bine: 'Bravo! Pe întâi ianuarie două mii șapte.', rau: 'În două mii patru, România a intrat în NATO. În Uniunea Europeană a intrat în două mii șapte.' }, s: { obiecte: UE } },
  { c: 'B', q: { text: 'Ce este NATO?', var: ['o alianță în care țările se apără una pe alta', 'un oraș din Europa', 'un fel de monedă'], corect: 'o alianță în care țările se apără una pe alta', bine: 'Corect! Țările din NATO au promis să se apere una pe alta.', rau: 'NATO nu e un oraș. Este o alianță în care țările au promis să se apere una pe alta.' }, s: { obiecte: NATO } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre România la cumpăna dintre milenii.', s: { obiecte: [], card: { titlu: '⭐ România la cumpăna dintre milenii', randuri: ['Înainte de 1989: regimul comunist, fără libertate.', 'Decembrie 1989: oamenii cer libertate; începe democrația.', '2004: România intră în NATO.', '1 ianuarie 2007: România intră în Uniunea Europeană.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Decembrie o mie nouă sute optzeci și nouă: libertatea. Două mii patru: NATO. Două mii șapte: Uniunea Europeană.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('În ce an a căzut regimul comunist în România?', null, 1989, [2007, 1918], 'În decembrie o mie nouă sute optzeci și nouă.'),
    e('În ce an a intrat România în NATO?', null, 2004, [2007, 1990], 'România a intrat în NATO în două mii patru.'),
    e('Ce culoare are steagul Uniunii Europene?', null, 'albastru, cu stele galbene', ['roșu, cu o cruce', 'verde, cu un copac'], 'Steagul european e albastru, cu un cerc de stele galbene.'),
    e('Cum se numesc alegerile în care oricine votează pe cine vrea?', null, 'alegeri libere', ['alegeri interzise', 'alegeri cu un singur partid'], 'În democrație, alegerile sunt libere.'),
    e('Ce înseamnă „cumpănă” în „cumpăna dintre milenii”?', null, 'hotar, trecere', ['un dans popular', 'o mâncare'], 'Cumpăna este trecerea de la un mileniu la altul.'),
    e('Cu ce an a început mileniul al III-lea?', 'Cu ce an a început mileniul al treilea?', 2001, [2000, 1989], 'Mileniul al treilea a început în două mii unu.'),
  ];
}
