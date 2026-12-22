// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a IV-a: De ce contează Obiectivele de Dezvoltare Durabilă?
// Nevoile comunității; cele 17 ODD (stabilite de țările lumii la ONU, în 2015, pentru 2030), grupate pe oameni,
// planetă, prosperitate, pace și parteneriate; de ce sunt importante; încadrarea unor probleme observate
// în unul sau mai multe ODD. Profesor: Bufi.
import { coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-design-odd', titlu: 'De ce contează Obiectivele de Dezvoltare Durabilă?', icon: '🌍', clasa: 4, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-design-thinking-obiectivele-dezvoltarii-durabile'] };
export const CAPITOLE = ['Pornim', 'Nevoile comunității', 'Cele 17 obiective', 'De ce contează', 'Problema mea, ce ODD?', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const NEVOI = [
  et('n1', '💧 apă curată', 120, 80, '#bfdbfe', 24), et('n2', '🍞 hrană', 312, 80, '#bfdbfe', 24), et('n3', '🏠 o casă', 504, 80, '#bfdbfe', 24),
  et('n4', '🩺 sănătate', 120, 170, '#bbf7d0', 24), et('n5', '📚 școală', 312, 170, '#bbf7d0', 24), et('n6', '🛡️ siguranță', 504, 170, '#bbf7d0', 24),
  et('n7', '🌳 spații verzi', 170, 260, '#fde68a', 24), et('n8', '🚌 transport', 454, 260, '#fde68a', 24),
];
const GRUPE = coloanaCuv([['g1', '🧑‍🤝‍🧑 oamenii'], ['g2', '🌱 planeta'], ['g3', '🏭 munca și orașele'], ['g4', '🕊️ pacea'], ['g5', '🤝 parteneriatele']], 50, { m: 26, bg: '#fde68a' }, 62);
const EXEMPLE = [
  et('o4', 'ODD 4 Educație de calitate', 312, 60, '#fecdd3', 22),
  et('o6', 'ODD 6 Apă curată și sanitație', 312, 125, '#bfdbfe', 22),
  et('o11', 'ODD 11 Orașe și comunități durabile', 312, 190, '#fde68a', 22),
  et('o12', 'ODD 12 Consum și producție responsabile', 312, 255, '#fde68a', 22),
  et('o15', 'ODD 15 Viața terestră', 312, 320, '#bbf7d0', 22),
];
const odd = (k) => cu(EXEMPLE, k, { lumina: true });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi. Azi pornim de la localitatea noastră și ajungem până la planul întregii planete. Vei vedea că sunt legate!', s: { obiecte: [{ k: 'casa', e: '🏘️', x: 200, y: 150, m: 120 }, { k: 'sag', e: '➡️', x: 312, y: 150, m: 60 }, { k: 'glob', e: '🌍', x: 424, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce legătură are strada mea cu toată planeta?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'O comunitate este un grup de oameni care trăiesc sau lucrează împreună: familia, clasa, școala, satul sau orașul. Ca să trăiască bine, oamenii din comunitate au nevoi.', s: { obiecte: [{ k: 'com', e: '🏡🏫🏥🌳', x: 312, y: 140, m: 70 }, et('cd', 'comunitate = oameni care trăiesc împreună', 312, 280, '#bfdbfe', 22)] } },
  { c: 'B', poza: 'arata', t: 'Nevoile comunității sunt lucrurile fără de care oamenii nu pot trăi bine: apă curată, hrană, o casă, sănătate, școală, siguranță. Dar și spații verzi și un transport care funcționează.', s: { obiecte: NEVOI } },
  { c: 'B', poza: 'arata', t: 'Când o nevoie nu este împlinită, apare o problemă. De exemplu, dacă parcul e plin de gunoaie, copiii nu au un loc curat de joacă.', s: { obiecte: [...cu(NEVOI, 'n7', { lumina: true }), et('pr', '⚠️ parc plin de gunoaie = problemă', 312, 330, '#fecdd3', 22)] } },
  { c: 'B', q: { text: 'Care dintre acestea este o nevoie a comunității?', var: ['apă curată', 'o jucărie nouă pentru fiecare', 'un televizor mai mare'], corect: 'apă curată', bine: 'Corect! Fără apă curată, oamenii nu pot trăi sănătos.', rau: 'Jucăriile și televizoarele sunt dorințe. Apa curată este o nevoie a tuturor.' }, s: { obiecte: NEVOI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Probleme asemănătoare au oameni din toată lumea. De aceea, în anul două mii cincisprezece, țările lumii s-au înțeles, la Organizația Națiunilor Unite, asupra a șaptesprezece obiective comune.', s: { obiecte: [et('nr', '17 obiective', 312, 110, '#fde68a', 40), et('odd', 'ODD = Obiectivele de Dezvoltare Durabilă', 312, 230, '#bfdbfe', 22), et('an', '2015 → 2030', 312, 310, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Le numim Obiectivele de Dezvoltare Durabilă, pe scurt ODD. Țările și-au propus să le atingă până în anul două mii treizeci. Durabil înseamnă să trăim bine azi, fără să stricăm lumea de mâine.' },
  { c: 'B', poza: 'arata', t: 'Ca să le ținem minte ușor, le putem împărți în cinci grupe: obiective despre oameni, despre planetă, despre muncă și orașe, despre pace și despre parteneriate.', s: { obiecte: GRUPE } },
  { c: 'B', poza: 'arata', t: 'Despre oameni: fără sărăcie, foamete zero, sănătate, educație de calitate, egalitate între fete și băieți. Despre planetă: apă curată, climă, viața din ape și viața de pe uscat.', s: { obiecte: cu(GRUPE, ['g1', 'g2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Câte Obiective de Dezvoltare Durabilă există?', var: ['cinci', 'șaptesprezece', 'o sută'], corect: 'șaptesprezece', bine: 'Bravo! Sunt șaptesprezece obiective.', rau: 'Țările lumii au stabilit șaptesprezece obiective.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Dar de ce e nevoie de o listă? Nu poate fiecare să rezolve ce vrea?' },
  { c: 'B', poza: 'arata', t: 'Lista ajută în trei feluri. Întâi, toată lumea vorbește aceeași limbă: când spui obiectivul patru, oricine știe că e vorba de educație. Apoi, putem lucra spre aceleași ținte.', s: { obiecte: coloanaCuv([['d1', '🗣️ vorbim aceeași limbă'], ['d2', '🎯 avem ținte comune'], ['d3', '🤝 lucrăm împreună']], 90, { m: 28, bg: '#bbf7d0' }, 90) } },
  { c: 'B', poza: 'arata', t: 'Și, cel mai important, nimeni nu le poate atinge singur. Când țări, orașe, școli și copii fac pași mici în aceeași direcție, rezultatul e mare. Ultimul obiectiv chiar asta spune: parteneriate.', s: { obiecte: [{ k: 'maini', e: '🤝', x: 312, y: 140, m: 130 }, et('o17', 'ODD 17 Parteneriate', 312, 290, '#fde68a', 28)] } },
  { c: 'B', q: { text: 'De ce sunt importante obiectivele comune?', var: ['ca fiecare să lucreze singur', 'ca oamenii din toată lumea să lucreze spre aceleași ținte', 'ca să avem mai multe teme'], corect: 'ca oamenii din toată lumea să lucreze spre aceleași ținte', bine: 'Corect! Împreună, pașii mici devin o schimbare mare.', rau: 'Obiectivele comune ne ajută să lucrăm împreună, spre aceleași ținte. Singuri nu le putem atinge.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum partea de detectiv! Când observăm o problemă, căutăm în ce obiectiv se încadrează. Iată câteva obiective pe care le vei întâlni des.', s: { obiecte: EXEMPLE } },
  { c: 'B', poza: 'arata', t: 'Un robinet din școală curge mereu și se risipește apă. Problema se încadrează în obiectivul șase: apă curată și sanitație.', s: { obiecte: odd('o6') } },
  { c: 'B', poza: 'arata', t: 'O problemă poate intra în mai multe obiective. Gunoaiele din parc țin de obiectivul unsprezece, comunități durabile, de obiectivul doisprezece, consum responsabil, și de obiectivul cincisprezece, viața pe uscat.', s: { obiecte: cu(EXEMPLE, ['o11', 'o12', 'o15'], { lumina: true }) } },
  { c: 'B', q: { text: 'Biblioteca școlii are foarte puține cărți pentru copii. În ce obiectiv se încadrează problema?', var: ['Viața acvatică', 'Acțiune climatică', 'Educație de calitate'], corect: 'Educație de calitate', bine: 'Bravo! Cărțile și școala țin de educația de calitate.', rau: 'Cărțile ne ajută să învățăm, așa că problema ține de obiectivul Educație de calitate.' }, s: { obiecte: odd('o4') } },
  { c: 'B', poza: 'arata', t: 'Activitate practică: alege o problemă pe care ai observat-o în drum spre școală. Scrie-o pe un bilet și, cu ajutorul afișului cu cele șaptesprezece obiective, găsește-i unul sau mai multe obiective.', s: { obiecte: [{ k: 'bilet', e: '📝', x: 200, y: 150, m: 120 }, et('pb', 'problema mea → ODD ?', 430, 150, '#fde68a', 28)] } },
  { c: 'C', poza: 'bucuros', t: 'Pe strada mea nu e nicio trecere de pietoni lângă parc. Cred că se încadrează la comunități durabile!' },
  { c: 'B', q: { text: 'Poate o problemă să se încadreze în mai multe obiective?', var: ['da, uneori în mai multe', 'nu, niciodată', 'doar dacă e o problemă mică'], corect: 'da, uneori în mai multe', bine: 'Corect! Multe probleme țin de mai multe obiective deodată.', rau: 'Gunoaiele din parc, de exemplu, țin de trei obiective. O problemă poate intra în mai multe.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: problemele din localitatea ta fac parte din planul mare al lumii!', s: { obiecte: [], card: { titlu: '⭐ Obiectivele de Dezvoltare Durabilă', randuri: ['Comunitatea are nevoi; când lipsesc, apar probleme', '17 obiective comune ale lumii, până în 2030', 'Fiecare problemă observată se încadrează în unul sau mai multe ODD'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Căutăm obiectivul de care ține problema. Uneori sunt mai multe.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câte Obiective de Dezvoltare Durabilă au stabilit țările lumii?', 'șaptesprezece', ['zece', 'trei'], 'Sunt șaptesprezece obiective.'),
    e('Până în ce an și-au propus țările să atingă obiectivele?', 'două mii treizeci', ['două mii o sută', 'două mii'], 'Ținta este anul două mii treizeci.'),
    e('Ce înseamnă „durabil”?', 'trăim bine azi, fără să stricăm lumea de mâine', ['folosim tot repede', 'construim cât mai mult'], 'Durabil: ne gândim și la copiii care vin după noi.'),
    e('Care este o nevoie a comunității?', 'siguranța', ['un telefon nou', 'o jucărie scumpă'], 'Nevoile sunt lucruri fără de care nu trăim bine: apă, hrană, sănătate, siguranță.'),
    e('Un robinet curge mereu. Ce obiectiv ne ajută?', 'Apă curată și sanitație', ['Educație de calitate', 'Pace']),
    e('Copiii nu au cărți la bibliotecă. Ce obiectiv ne ajută?', 'Educație de calitate', ['Viața acvatică', 'Acțiune climatică']),
    e('Pădurea de lângă sat e plină de gunoaie. Ce obiectiv ne ajută?', 'Viața terestră', ['Foamete zero', 'Egalitate de gen']),
    e('Râul e murdar, iar peștii au dispărut. Ce obiectiv ne ajută?', 'Viața acvatică', ['Educație de calitate', 'Fără sărăcie']),
    e('Ultimul obiectiv, Parteneriate, ne spune că...', 'lucrăm împreună', ['fiecare lucrează singur', 'doar adulții ajută'], 'Nimeni nu poate atinge singur obiectivele.'),
  ];
}
