// Geografie, clasa a IV-a: Organizarea administrativă – județele. România are 41 de județe și municipiul București; reședința
// de județ (exemple: Cluj – Cluj-Napoca, Dolj – Craiova, Prahova – Ploiești, Timiș – Timișoara, Iași – Iași); prescurtarea
// județului de pe plăcuțele mașinilor; localitățile urbane (municipii, orașe) și rurale (comune formate din sate); primăria și
// primarul; caracterizarea unui județ (exemplu: Prahova), apoi a județului și a localității copilului. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-judete-judetul-meu', titlu: 'Județele. Județul și localitatea mea', icon: '🏛️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-judete-judetul-meu'] };
export const CAPITOLE = ['Pornim', 'Județele', 'Localitățile', 'Un județ, pe larg', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const PLACUTE = [et('pb', 'B', 110, 110, '#ffffff', 34), et('pc', 'CJ', 250, 110, '#ffffff', 34), et('pi', 'IS', 390, 110, '#ffffff', 34), et('pp', 'PH', 530, 110, '#ffffff', 34), et('pq', 'Ce înseamnă literele?', 312, 240, '#fde68a', 24)];
const TARA = [et('t1', '🇷🇴 ROMÂNIA', 312, 60, '#bfdbfe', 26), et('t2', '41 de județe', 200, 160, '#fde68a', 24), et('t3', '+ municipiul București', 440, 160, '#fecaca', 24), et('t4', 'organizarea administrativă', 312, 260, '#e5e7eb', 20)];
const RESEDINTE = [
  et('j1', 'Cluj → Cluj-Napoca', 312, 50, '#fef3c7', 20), et('j2', 'Iași → Iași', 312, 105, '#fef3c7', 20), et('j3', 'Dolj → Craiova', 312, 160, '#fef3c7', 20),
  et('j4', 'Prahova → Ploiești', 312, 215, '#fef3c7', 20), et('j5', 'Timiș → Timișoara', 312, 270, '#fef3c7', 20), et('j0', 'județul → reședința de județ', 312, 330, '#fde68a', 17),
];
const LOCALITATI = [
  et('u0', 'URBANE', 160, 50, '#bfdbfe', 24), ob('u1', '🏙️', 'municipii: orașe mari', 100, 160, 64), ob('u2', '🏘️', 'orașe', 230, 160, 64),
  et('r0', 'RURALE', 464, 50, '#bbf7d0', 24), ob('r1', '🏡', 'comune, cu sate', 464, 160, 64),
  et('pr', '🏛️ primăria, condusă de primar', 312, 280, '#fef3c7', 20),
];
const PRAHOVA = [
  et('x1', '📍 sudul țării, la sud de Carpați', 312, 45, '#fde68a', 18), et('x2', '⛰️ munți: Bucegi · Subcarpați · câmpie', 312, 95, '#fed7aa', 18),
  et('x3', '💧 râul Prahova', 312, 145, '#bfdbfe', 18), et('x4', '🛢️ petrol, livezi, vii', 312, 195, '#fef3c7', 18),
  et('x5', '🏙️ reședința: Ploiești', 312, 245, '#e5e7eb', 18), et('x6', '🏰 Sinaia, Castelul Peleș', 312, 295, '#e9d5ff', 18),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi aflăm cum este împărțită țara noastră ca să fie condusă mai ușor, și găsim locul județului tău.', s: { obiecte: [ob('s1', '🗺️', '', 312, 160, 140)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe plăcuțele mașinilor scrie la început B, CJ, IS sau PH. Ce înseamnă literele acestea?', s: { obiecte: PLACUTE } },
  { c: 'B', poza: 'arata', t: 'Ele arată județul în care este înmatriculată mașina. B înseamnă București, CJ, Cluj, IS, Iași, iar PH, Prahova. Dar ce este un județ? Hai să aflăm!' },

  // Județele
  { cap: 1, c: 'B', poza: 'arata', t: 'O țară mare se conduce mai ușor dacă e împărțită în părți mai mici. România este împărțită în patruzeci și unu de județe și municipiul București, capitala. Această împărțire se numește organizarea administrativă.', s: { obiecte: TARA } },
  { c: 'B', q: { text: 'Câte județe are România, fără municipiul București?', rostit: 'Câte județe are România, fără municipiul București?', var: [41, 40, 50], corect: 41, bine: 'Corect! Patruzeci și unu de județe, iar pe lângă ele, municipiul București.', rau: 'România are patruzeci și unu de județe. Municipiul București se socotește separat.' } },
  { c: 'B', poza: 'arata', t: 'Fiecare județ are un oraș principal, numit reședința de județ. Acolo sunt instituțiile care conduc județul. Uneori reședința are numele județului, ca la Iași. Alteori are alt nume: reședința județului Dolj este Craiova.', s: { obiecte: RESEDINTE } },
  { c: 'B', q: { text: 'Care este reședința județului Prahova?', var: ['Ploiești', 'Craiova', 'Brașov'], corect: 'Ploiești', bine: 'Bravo! Ploieștiul este reședința județului Prahova.', rau: 'Craiova e reședința județului Dolj, iar Brașovul, a județului Brașov. Reședința județului Prahova este Ploiești.' }, s: { obiecte: cu(RESEDINTE, 'j4', { lumina: true }) } },

  { c: 'C', poza: 'gandeste', t: 'Deci literele PH de pe mașină înseamnă județul Prahova, iar reședința lui e Ploiești. Numele lor nu seamănă deloc!' },

  // Localitățile
  { cap: 2, c: 'B', poza: 'arata', t: 'Un județ cuprinde multe localități. Localitățile urbane sunt orașele. Cele mai mari și mai importante se numesc municipii. Localitățile rurale sunt satele, grupate în comune.', s: { obiecte: LOCALITATI } },
  { c: 'B', poza: 'arata', t: 'Fiecare oraș și fiecare comună are o primărie, condusă de un primar, ales de locuitori. Primăria se ocupă de străzi, de școli, de parcuri și de curățenie.', s: { obiecte: cu(LOCALITATI, 'pr', { lumina: true }) } },
  { c: 'B', q: { text: 'Satele sunt localități:', var: ['rurale', 'urbane', 'municipii'], corect: 'rurale', bine: 'Corect! Satele sunt localități rurale și sunt grupate în comune.', rau: 'Orașele și municipiile sunt localități urbane. Satele sunt localități rurale.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu locuiesc la oraș, iar bunicii, într-un sat. Deci am și o localitate urbană, și una rurală!' },

  // Un județ, pe larg
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum descriem un județ, ca exemplu: Prahova. Se află în sudul țării, la sud de Carpați. Are munți, ca Bucegii, are dealuri, adică Subcarpații, și are câmpie. Îl străbate râul Prahova.', s: { obiecte: cu(PRAHOVA, ['x1', 'x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aici se scoate petrol de foarte mult timp, iar pe dealuri sunt livezi și vii. Reședința județului este Ploiești. La Sinaia, turiștii vizitează Castelul Peleș.', s: { obiecte: cu(PRAHOVA, ['x4', 'x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce resursă se scoate de mult timp din județul Prahova?', var: ['petrol', 'aur', 'pește de mare'], corect: 'petrol', bine: 'Bravo! Prahova este cunoscută pentru petrolul ei.', rau: 'Prahova nu are mare, iar aurul se scoate din Munții Apuseni. Prahova este cunoscută pentru petrol.' } },
  { c: 'C', poza: 'bucuros', t: 'Am fost la Sinaia și am văzut Castelul Peleș! Nu știam că e în județul Prahova.' },
  { c: 'B', poza: 'arata', t: 'Județul tău poate fi altul. Află cum se numește, care e reședința lui, ce relief și ce râuri are. Apoi gândește-te la localitatea ta: e oraș sau comună? Cum se numește primarul?', s: { obiecte: [et('m1', 'Județul meu: ……', 312, 80, '#fde68a', 22), et('m2', 'Reședința: ……', 312, 150, '#fef3c7', 22), et('m3', 'Localitatea mea: oraș sau comună?', 312, 220, '#bbf7d0', 22)] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre județe.', s: { obiecte: [], card: { titlu: '⭐ Județele', randuri: ['România: 41 de județe + municipiul București.', 'Fiecare județ are o reședință de județ.', 'Localități urbane: municipii și orașe. Rurale: comune, cu sate.', 'Orașul și comuna au primărie și primar.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'România: patruzeci și unu de județe și municipiul București. Fiecare județ are o reședință.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câte județe are România?', null, 41, [21, 61]),
    e('Ce literă are pe plăcuța mașinii municipiul București?', null, 'B', ['BU', 'MB'], 'Bucureștiul are o singură literă: B.'),
    e('Reședința județului Dolj este:', null, 'Craiova', ['Pitești', 'Iași'], 'Doljul are reședința la Craiova.'),
    e('O comună este formată din:', null, 'unul sau mai multe sate', ['mai multe orașe', 'mai multe județe'], 'Satele sunt grupate în comune.'),
    e('Cine conduce primăria?', null, 'primarul', ['directorul școlii', 'pilotul'], 'Primarul este ales de locuitori.'),
    e('Orașele mari și importante se numesc:', null, 'municipii', ['comune', 'sate'], 'Municipiile sunt localități urbane mari.'),
  ];
}
