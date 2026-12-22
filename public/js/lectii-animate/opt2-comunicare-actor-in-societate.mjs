// Opțional „Comunicare relațională”, clasa a II-a: Eu, actorul în societate – construcția conștientă a identității;
// piramida conștiinței în contextul societății; devin ceea ce fac, sunt, gândesc (triunghiul relațional,
// inteligența relațională). Profesor: Inimi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-comunicare-actor-in-societate', titlu: 'Eu, actorul în societate: devin ceea ce fac, sunt, gândesc', icon: '🎭', clasa: 2, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-comunicare-relationala-eu-actorul-in-societate'] };
export const CAPITOLE = ['Pornim', 'Societatea', 'Piramida', 'Triunghiul', 'Fapte bune', 'Regula'];

const SOCIETATE = rand([['fam', '🏠', 'familia'], ['clasa', '🏫', 'clasa'], ['cartier', '🏘️', 'cartierul'], ['oras', '🏙️', 'orașul'], ['tara', '🗺️', 'țara']], 150, { m: 72 });
const treapta = (k, w, bg, y) => ({ k, w, box: true, bg, m: 26, x: 312, y });
const PIRAMIDA = [
  treapta('t3', '🌍 toți: societatea', '#bfdbfe', 90),
  treapta('t2', '👨‍👩‍👧 noi: familia și clasa', '#bbf7d0', 180),
  treapta('t1', '🧒 eu: mă cunosc pe mine', '#fde68a', 270),
];
const TRIUNGHI = [
  { k: 'tri', w: '△', x: 312, y: 165, m: 240, c: '#cbd5e1' },
  { k: 'gand', e: '💭', l: 'ce gândesc', x: 312, y: 60, m: 80 },
  { k: 'fac', e: '🙌', l: 'ce fac', x: 150, y: 250, m: 80 },
  { k: 'sunt', e: '🌟', l: 'cine sunt', x: 474, y: 250, m: 80 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Știai că ești un actor? Nu doar pe scenă, ci în fiecare zi!', s: { obiecte: [{ k: 'masca', e: '🎭', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Un actor? Dar eu nu joc în niciun film!' },
  { c: 'B', poza: 'arata', t: 'Actor înseamnă și cel care acționează, cel care face ceva. Iar tu faci lucruri în fiecare zi, printre alți oameni.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Toți oamenii care trăiesc și lucrează împreună formează societatea: familia, clasa, cartierul, orașul, țara.', s: { obiecte: SOCIETATE } },
  { c: 'B', poza: 'arata', t: 'În societate, fiecare are rolul lui, ca într-o piesă de teatru. Medicul vindecă, brutarul face pâine, învățătoarea predă, iar tu înveți și ajuți.', s: { obiecte: rand([['med', '🧑‍⚕️', 'medicul'], ['brut', '🧑‍🍳', 'brutarul'], ['inv', '👩‍🏫', 'învățătoarea'], ['eu', '🧒', 'eu']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce este societatea?', var: ['oamenii care trăiesc și lucrează împreună', 'o singură persoană', 'o jucărie'], corect: 'oamenii care trăiesc și lucrează împreună', bine: 'Corect! Societatea suntem noi toți, împreună.', rau: 'Societatea o formează toți oamenii care trăiesc și lucrează împreună: familia, clasa, orașul, țara.' }, s: { obiecte: SOCIETATE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să fii un actor bun în societate, urci treptele unei piramide. La bază, te cunoști pe tine: ce îți place, ce poți, ce simți.', s: { obiecte: cu(PIRAMIDA, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe treapta din mijloc îi cunoști pe cei apropiați: familia și colegii. Afli ce le place și ce îi întristează.', s: { obiecte: cu(PIRAMIDA, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În vârf te gândești la toți oamenii din jur. Te întrebi: ce bine pot face eu pentru ceilalți?', s: { obiecte: cu(PIRAMIDA, 't3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este la baza piramidei?', var: ['să mă cunosc pe mine', 'să cunosc toată țara', 'să am multe jucării'], corect: 'să mă cunosc pe mine', bine: 'Bravo! Totul începe cu tine: ce îți place, ce poți, ce simți.', rau: 'La bază este cunoașterea de sine: să știu ce îmi place, ce pot și ce simt.' }, s: { obiecte: PIRAMIDA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, triunghiul relațional. Are trei colțuri: ce gândesc, ce fac și cine sunt. Ele sunt legate între ele.', s: { obiecte: TRIUNGHI } },
  { c: 'B', poza: 'arata', t: 'Ce gândesc des devine ce fac. Iar ce fac în fiecare zi arată cine sunt. Devin ceea ce fac, sunt și gândesc.', s: { obiecte: cu(TRIUNGHI, ['gand', 'fac', 'sunt'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Adică, dacă mă gândesc des cum să-mi ajut colegii și chiar îi ajut, ceilalți vor ști că se pot baza pe mine?' },
  { c: 'B', poza: 'arata', t: 'Exact! Asta se numește inteligență relațională: să te înțelegi bine cu ceilalți. Asculți, respecți, ajuți și spui ce simți cu blândețe.', s: { obiecte: rand([['asc', '👂', 'ascult'], ['resp', '🤝', 'respect'], ['aj', '🫶', 'ajut']], 150, { m: 96 }) } },
  { c: 'B', q: { text: 'Care sunt cele trei colțuri ale triunghiului?', var: ['ce gândesc, ce fac, cine sunt', 'roșu, galben, verde', 'dimineață, prânz, seară'], corect: 'ce gândesc, ce fac, cine sunt', bine: 'Perfect! Gândurile, faptele și cine suntem sunt legate între ele.', rau: 'Colțurile triunghiului relațional sunt: ce gândesc, ce fac și cine sunt.' }, s: { obiecte: TRIUNGHI } },
  { c: 'B', q: { text: 'Cum arăți inteligența relațională?', var: ['ascult și ajut', 'nu vorbesc cu nimeni', 'fac doar ce vreau eu'], corect: 'ascult și ajut', bine: 'Bravo! Ascultând și ajutând, te înțelegi bine cu ceilalți.', rau: 'Inteligența relațională înseamnă să asculți, să respecți și să ajuți.' }, s: { obiecte: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Fiecare faptă mică schimbă puțin lumea din jur. Saluți vecinul, uzi florile clasei, îi ții ușa cuiva.', s: { obiecte: rand([['salut', '👋', 'salut'], ['flori', '🪴', 'ud florile'], ['usa', '🚪', 'țin ușa']], 150, { m: 96 }) } },
  { c: 'B', poza: 'arata', t: 'Provocarea ta: alege o faptă bună și fă-o în fiecare zi, o săptămână întreagă. Desenează câte o stea în calendar pentru fiecare zi.', s: { obiecte: [{ k: 'cal', e: '📅', x: 312, y: 120, m: 110 }], creta: ['⭐ ⭐ ⭐ ⭐ ⭐ ⭐ ⭐'], cretaY: 270 } },
  { c: 'C', poza: 'bucuros', t: 'Eu aleg să salut pe toată lumea în fiecare dimineață, cu un zâmbet!', s: { creta: [] } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: tu ești actorul propriei tale vieți!', s: { obiecte: [], card: { titlu: '⭐ Eu, actorul', randuri: ['🧒 Mă cunosc, îi cunosc pe ceilalți', '💭 Ce gândesc ➜ ce fac ➜ cine sunt', '🫶 Ascult, respect, ajut în fiecare zi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Devin ceea ce gândesc și fac. Inteligența relațională: ascult, respect, ajut.' });
  return [
    e('Actor înseamnă și cel care...', 'acționează, face ceva', ['doarme mereu', 'nu face nimic']),
    e('Societatea este formată din...', 'oamenii care trăiesc împreună', ['doar animale', 'doar mașini']),
    e('La baza piramidei este...', 'să mă cunosc pe mine', ['să am o mașină', 'să câștig la toate jocurile']),
    e('Triunghiul relațional: ce gândesc, ce fac și...', 'cine sunt', ['ce mănânc', 'ce cumpăr']),
    e('Ce gândesc des devine...', 'ce fac', ['ce visez', 'ce uit']),
    e('Inteligența relațională înseamnă să...', 'mă înțeleg bine cu ceilalți', ['știu multe cuvinte grele', 'câștig mereu']),
    e('Care este o faptă bună pentru clasă?', 'ud florile', ['rup caietele', 'strig la ore']),
    e('În societate, fiecare are...', 'un rol', ['aceeași meserie', 'niciun rol']),
    e('Cum arăt că ceilalți se pot baza pe mine?', 'ajutând des', ['certându-mă', 'ignorând colegii']),
  ];
}
