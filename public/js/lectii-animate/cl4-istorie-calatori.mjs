// Istorie, clasa a IV-a: Cunoașterea lumii prin călători. De ce plecau oamenii la drum (negoț, curiozitate) și cum
// aflau ceilalți (povești, cărți, hărți); Marco Polo (Veneția → China, secolul al XIII-lea, bani de hârtie, cartea
// „Milionul”); Cristofor Columb (1492, spre vest, peste Atlantic, America, crezând că e India); Magellan (1519, strâmtoarea
// care îi poartă numele, Oceanul Pacific, corabia Victoria, primul ocol al Pământului, 1522); călători români: Nicolae
// Milescu Spătarul (China, secolul al XVII-lea), Badea Cârțan (pe jos la Roma, la Columna lui Traian), Emil Racoviță
// (Antarctica, nava Belgica). Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-calatori', titlu: 'Cunoașterea lumii prin călători', icon: '🧭', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-calatori'] };
export const CAPITOLE = ['Pornim', 'Marco Polo', 'Columb și Magellan', 'Călători români', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const SAGEATA = (k, x, y) => ({ k, w: '➜', x, y, m: 40, c: '#86efac' });

const START = [ob('s1', '🧭', 'busola', 200, 150, 110), ob('s2', '🗺️', 'harta lumii', 430, 150, 110)];
const DRUM = [ob('d1', '🚶', 'pe jos', 112, 130, 80), ob('d2', '🐪', 'cu caravana', 312, 130, 80), ob('d3', '⛵', 'cu corabia', 512, 130, 80), et('d4', 'la întoarcere: povești, cărți, hărți noi', 312, 290, '#fde68a', 19)];
const POLO = [ob('p1', '🏙️', 'Veneția', 100, 130, 80), SAGEATA('p2', 220, 130), ob('p3', '🏜️', 'deșerturi și munți', 330, 130, 80), SAGEATA('p4', 440, 130), ob('p5', '🏯', 'China', 540, 130, 80), et('p6', 'Marco Polo, secolul al XIII-lea', 312, 290, '#fde68a', 20)];
const MINUNI = [ob('m1', '💴', 'bani de hârtie', 112, 130, 80), ob('m2', '🐎', 'poștă cu cai de schimb', 312, 130, 80), ob('m3', '🏙️', 'orașe uriașe', 512, 130, 80), et('m4', 'cartea lui: „Milionul”', 312, 290, '#fffbea', 20)];
const COLUMB = [ob('c1', '🇪🇸', 'Spania', 90, 130, 80), SAGEATA('c2', 200, 130), ob('c3', '🌊', 'Oceanul Atlantic', 312, 130, 80), SAGEATA('c4', 424, 130), ob('c5', '🏝️', 'America', 534, 130, 80), et('c6', '1492: spre vest, cu trei corăbii', 312, 290, '#fde68a', 20)];
const MAGELLAN = [ob('g1', '⛵', 'corabia Victoria', 150, 130, 90), ob('g2', '🌍', 'în jurul Pământului', 470, 130, 100), et('g3', '1519 – 1522: primul ocol al Pământului', 312, 290, '#bbf7d0', 19)];
const MILESCU = [ob('n1', '📜', 'Nicolae Milescu Spătarul', 170, 130, 90), ob('n2', '🏯', 'China', 460, 130, 90), et('n3', 'secolul al XVII-lea: trimis până în China', 312, 290, '#fde68a', 19)];
const CARTAN = [ob('b1', '🐑', 'Badea Cârțan, cioban', 170, 130, 90), ob('b2', '🏛️', 'Columna lui Traian, Roma', 460, 130, 90), et('b3', 'pe jos, din Țara Făgărașului până la Roma', 312, 290, '#fde68a', 18)];
const RACOVITA = [ob('r1', '🔬', 'Emil Racoviță, savant', 170, 130, 90), ob('r2', '🐧', 'Antarctica', 460, 130, 90), et('r3', 'nava Belgica: primul român în Antarctica', 312, 290, '#bfdbfe', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi pornim la drum alături de călători curajoși, care au plecat spre locuri necunoscute și ne-au ajutat să cunoaștem lumea.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Pe vremuri nu existau avioane și nici hărți ale întregii lumi. Cum aflau oamenii ce se află departe?' },
  { c: 'B', poza: 'arata', t: 'Aflau de la călători. Ei plecau pe jos, cu caravane de cămile sau cu corăbii. Când se întorceau, povesteau și scriau ce au văzut, iar hărțile se făceau tot mai mari și mai bogate.', s: { obiecte: DRUM } },
  { c: 'B', q: { text: 'Cum aflau oamenii de demult despre ținuturile îndepărtate?', var: ['din poveștile călătorilor', 'de pe internet', 'de la televizor'], corect: 'din poveștile călătorilor', bine: 'Corect! Călătorii povesteau și scriau ce au văzut, iar ceilalți aflau de la ei.', rau: 'Pe atunci nu existau internet și televizor. Oamenii aflau din poveștile și cărțile călătorilor.' }, s: { obiecte: cu(DRUM, 'd4', { lumina: true }) } },

  // Marco Polo
  { cap: 1, c: 'B', poza: 'arata', t: 'Marco Polo era un tânăr din orașul Veneția, din Italia, dintr-o familie de negustori. În secolul al treisprezecelea, a plecat împreună cu tatăl și cu unchiul său până în China, pe drumuri lungi, prin deșerturi și munți.', s: { obiecte: POLO } },
  { c: 'B', poza: 'arata', t: 'A trăit mulți ani la curtea marelui han, conducătorul Chinei de atunci. A văzut lucruri nemaiîntâlnite în Europa: bani de hârtie, o poștă cu cai de schimb și orașe uriașe.', s: { obiecte: MINUNI } },
  { c: 'B', poza: 'arata', t: 'S-a întors acasă după aproape un sfert de secol. Poveștile lui au fost scrise într-o carte, numită Milionul. Mulți europeni nu le-au crezut, pentru că li se păreau prea minunate!', s: { obiecte: cu(MINUNI, 'm4', { lumina: true }) } },
  { c: 'B', q: { text: 'Până unde a ajuns Marco Polo?', var: ['în China', 'în America', 'în Antarctica'], corect: 'în China', bine: 'Bravo! Marco Polo a plecat din Veneția și a ajuns tocmai în China.', rau: 'Marco Polo a mers spre răsărit, din Veneția până în China. America și Antarctica au fost atinse de alți călători.' }, s: { obiecte: cu(POLO, 'p5', { lumina: true }) } },

  // Columb și Magellan
  { cap: 2, c: 'B', poza: 'arata', t: 'Cristofor Columb era un marinar născut în Italia. El credea că, navigând mereu spre vest, va ajunge în India. Regii Spaniei i-au dat trei corăbii, iar în anul o mie patru sute nouăzeci și doi a pornit peste Oceanul Atlantic.', s: { obiecte: COLUMB } },
  { c: 'B', poza: 'arata', t: 'După multe săptămâni pe ocean, marinarii au văzut uscat. Dar nu era India! Columb ajunsese la insulele unui continent necunoscut europenilor: America. Toată viața a crezut că ajunsese în Asia.', s: { obiecte: cu(COLUMB, 'c5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce continent au cunoscut europenii datorită lui Columb?', var: ['America', 'Africa', 'Asia'], corect: 'America', bine: 'Corect! Columb voia să ajungă în India, dar a ajuns în America.', rau: 'Columb credea că a ajuns în India, adică în Asia. De fapt, ajunsese în America.' } },
  { c: 'B', poza: 'arata', t: 'Ferdinand Magellan, un navigator portughez în slujba Spaniei, a pornit în o mie cinci sute nouăsprezece cu cinci corăbii. A găsit o trecere pe la sudul Americii, care azi îi poartă numele, și a ajuns într-un ocean uriaș. L-a numit Pacific, adică liniștit.', s: { obiecte: MAGELLAN } },
  { c: 'B', poza: 'arata', t: 'Drumul a fost atât de lung și de greu, încât doar o corabie, Victoria, s-a întors în Spania, în o mie cinci sute douăzeci și doi. Marinarii ei făcuseră primul ocol al Pământului! S-a dovedit astfel că, mergând mereu înainte, poți înconjura Pământul.', s: { obiecte: cu(MAGELLAN, 'g2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce a dovedit călătoria începută de Magellan?', var: ['că Pământul poate fi înconjurat', 'că Pământul este plat', 'că India este în vest'], corect: 'că Pământul poate fi înconjurat', bine: 'Bravo! Corabia Victoria a plecat spre vest și s-a întors din est: a înconjurat Pământul.', rau: 'Corabia Victoria a plecat spre vest și s-a întors acasă din partea cealaltă. Așa s-a dovedit că Pământul poate fi înconjurat.' } },

  // Călători români
  { cap: 3, c: 'B', poza: 'arata', t: 'Au fost și călători români curajoși. Nicolae Milescu, numit Spătarul, a ajuns în secolul al șaptesprezecelea până în China, ca trimis al țarului Rusiei. A scris despre drumul lung și despre ținuturile văzute.', s: { obiecte: MILESCU } },
  { c: 'B', poza: 'arata', t: 'Badea Cârțan era un cioban din Țara Făgărașului. A mers pe jos până la Roma, ca să vadă Columna lui Traian, pe care sunt sculptați strămoșii noștri, dacii și romanii.', s: { obiecte: CARTAN } },
  { c: 'C', poza: 'gandeste', t: 'Pe jos până la Roma? Trebuie să fi mers multe săptămâni!' },
  { c: 'B', poza: 'arata', t: 'Așa este. Iar Emil Racoviță a fost un savant care a plecat cu nava Belgica spre Antarctica, ținutul de gheață din jurul Polului Sud. A fost primul român ajuns acolo și a cercetat viețuitoarele din acele locuri.', s: { obiecte: RACOVITA } },
  { c: 'B', q: { text: 'Cine a mers pe jos până la Roma, ca să vadă Columna lui Traian?', var: ['Badea Cârțan', 'Marco Polo', 'Emil Racoviță'], corect: 'Badea Cârțan', bine: 'Corect! Badea Cârțan, ciobanul din Țara Făgărașului, a mers pe jos până la Roma.', rau: 'Marco Polo a mers în China, iar Emil Racoviță în Antarctica. La Roma, pe jos, a mers Badea Cârțan.' }, s: { obiecte: CARTAN } },
  { c: 'B', q: { text: 'Ce ținut îndepărtat a cercetat Emil Racoviță?', var: ['Antarctica', 'China', 'America'], corect: 'Antarctica', bine: 'Bravo! Racoviță a ajuns în Antarctica, cu nava Belgica.', rau: 'China a fost atinsă de Milescu, iar America, de Columb. Emil Racoviță a cercetat Antarctica.' }, s: { obiecte: RACOVITA } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre marii călători.', s: { obiecte: [], card: { titlu: '⭐ Călători care au făcut lumea cunoscută', randuri: ['Marco Polo: din Veneția până în China.', 'Columb, 1492: spre vest, a ajuns în America.', 'Magellan, 1519 – 1522: primul ocol al Pământului.', 'Milescu în China, Badea Cârțan la Roma, Racoviță în Antarctica.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Călătorii au plecat spre locuri necunoscute și au povestit ce au văzut.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Din ce oraș pornise Marco Polo?', null, 'Veneția', ['Roma', 'Madrid'], 'Marco Polo era din Veneția, un oraș de negustori din Italia.'),
    e('În ce an a pornit Columb peste Oceanul Atlantic?', null, 1492, [1519, 1600], 'Columb a pornit în o mie patru sute nouăzeci și doi.'),
    e('Unde voia să ajungă Columb?', null, 'în India', ['în America', 'la Polul Sud'], 'Columb credea că, mergând spre vest, va ajunge în India.'),
    e('Cum a numit Magellan oceanul cel mare?', null, 'Pacific', ['Atlantic', 'Indian'], 'Pacific înseamnă liniștit.'),
    e('Cum se numea corabia care a încheiat primul ocol al Pământului?', null, 'Victoria', ['Belgica', 'Santa Maria'], 'Doar corabia Victoria s-a întors în Spania.'),
    e('Ce călător român a ajuns în China, în secolul al XVII-lea?', 'Ce călător român a ajuns în China, în secolul al șaptesprezecelea?', 'Nicolae Milescu', ['Badea Cârțan', 'Emil Racoviță'], 'Nicolae Milescu Spătarul a fost trimis până în China.'),
  ];
}
