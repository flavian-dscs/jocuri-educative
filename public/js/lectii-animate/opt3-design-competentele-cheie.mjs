// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a III-a: Ce sunt competențele-cheie?
// Ce este o competență (ce știu, ce pot face, cum mă port); cele opt competențe-cheie stabilite
// la nivel european; cum le folosim împreună când schimbăm ceva în bine. Profesor: Bufi.
import { coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-design-competentele-cheie', titlu: 'Ce sunt competențele-cheie?', icon: '🔑', clasa: 3, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-design-thinking-competentele-cheie'] };
export const CAPITOLE = ['Pornim', 'Ce e o competență', 'Cele opt chei', 'Le folosim', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const TREI = [
  et('stiu', '🧠 ce știu', 312, 70, '#bfdbfe', 26),
  et('pot', '🛠️ ce pot face', 312, 150, '#bbf7d0', 26),
  et('port', '💗 cum mă port', 312, 230, '#fecdd3', 26),
  et('egal', '= o competență', 312, 310, '#fde68a', 28),
];
const PRIMELE = coloanaCuv([['c1', '1 📖 citesc, scriu, înțeleg'], ['c2', '2 🗣️ vorbesc în mai multe limbi'], ['c3', '3 🔢 matematică, științe, tehnologie'], ['c4', '4 💻 digitală: calculator, internet']], 70, { m: 22, bg: '#bfdbfe' }, 72);
const ULTIMELE = coloanaCuv([['c5', '5 🤝 mă cunosc, colaborez, învăț'], ['c6', '6 🏛️ civică: particip în comunitate'], ['c7', '7 🚀 antreprenorială: idei → fapte'], ['c8', '8 🎨 culturală: artă, muzică, tradiții']], 70, { m: 22, bg: '#bbf7d0' }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi, bufnița care știe multe. Anul acesta, la opționalul Eu fac schimbarea, învățăm cum putem face lucruri bune pentru clasă, pentru familie și pentru cei din jur.', s: { obiecte: [{ k: 'bec', e: '💡', x: 312, y: 140, m: 130 }, et('nume', 'Eu fac schimbarea!', 312, 300, '#fde68a', 30)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu să fac schimbarea? Dar eu sunt doar un copil.' },
  { c: 'B', poza: 'arata', t: 'Și copiii pot schimba lucruri! O idee mică, pusă în practică cu grijă, poate ajuta o clasă întreagă. Ca să reușești, ai nevoie de câteva puteri speciale. Le spunem competențe.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'O competență are trei părți. Ce știi, adică ce ai învățat. Ce poți face cu ce știi. Și cum te porți când faci acel lucru.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Competență... Sună ca un cuvânt pentru oameni mari.' },
  { c: 'B', poza: 'arata', t: 'Este un cuvânt mare pentru ceva simplu. Gândește-te la mersul cu bicicleta. Știi regulile, știi să pedalezi și ești atent la ceilalți. Deci ai o competență!', s: { obiecte: [{ k: 'bici', e: '🚲', x: 312, y: 110, m: 120 }, et('b1', '🧠 regulile', 130, 270, '#bfdbfe'), et('b2', '🛠️ pedalez', 312, 270, '#bbf7d0'), et('b3', '💗 sunt atent', 494, 270, '#fecdd3')] } },
  { c: 'B', q: { text: 'Ce cuprinde o competență?', var: ['ce știu, ce pot face și cum mă port', 'doar ce știu pe de rost', 'doar notele bune'], corect: 'ce știu, ce pot face și cum mă port', bine: 'Corect! O competență adună ce știm, ce putem face și cum ne purtăm.', rau: 'O competență nu înseamnă doar ce știm pe de rost. Ea adună ce știm, ce putem face și cum ne purtăm.' }, s: { obiecte: TREI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Țările din Uniunea Europeană s-au gândit împreună ce îi ajută pe oameni toată viața, de la copii până la bunici. Au ales opt competențe și le-au numit competențe-cheie.', s: { obiecte: [{ k: 'cheie', e: '🔑', x: 312, y: 120, m: 130 }, et('opt', '8 competențe-cheie', 312, 280, '#fde68a', 32)] } },
  { c: 'C', poza: 'gandeste', t: 'De ce se numesc chiar așa, competențe-cheie?' },
  { c: 'B', poza: 'arata', t: 'Pentru că sunt ca niște chei: îți deschid multe uși. Te ajută la școală, la joacă, acasă, iar mai târziu și la meserie.' },
  { c: 'B', poza: 'arata', t: 'Prima este să citim, să scriem și să înțelegem ce citim. A doua este să comunicăm în mai multe limbi. A treia adună matematica, științele și tehnologia. A patra este competența digitală: folosim calculatorul și internetul cu grijă.', s: { obiecte: PRIMELE } },
  { c: 'B', poza: 'arata', t: 'A cincea: ne cunoaștem pe noi, ne înțelegem cu ceilalți și învățăm cum să învățăm. A șasea este competența civică: participăm la viața comunității. A șaptea, antreprenorială: transformăm ideile în fapte utile. A opta: cultura, adică arta, muzica și tradițiile.', s: { obiecte: ULTIMELE } },
  { c: 'B', q: { text: 'Câte competențe-cheie au stabilit țările europene?', var: ['opt', 'trei', 'douăzeci'], corect: 'opt', bine: 'Bravo! Sunt opt competențe-cheie, ca opt chei.', rau: 'Țările europene au ales opt competențe-cheie.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Folosești calculatorul cu grijă și cauți informații sigure. Ce competență exersezi?', var: ['digitală', 'culturală', 'de a vorbi limbi străine'], corect: 'digitală', bine: 'Corect! Calculatorul și internetul, folosite cu grijă, țin de competența digitală.', rau: 'Calculatorul și internetul țin de competența digitală.' }, s: { obiecte: PRIMELE } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și pe care dintre ele le folosim la Eu fac schimbarea?' },
  { c: 'B', poza: 'arata', t: 'Pe toate, câte puțin! Dar mai ales pe a cincea, a șasea și a șaptea. Vom observa ce nu merge bine în jurul nostru, vom găsi idei și le vom pune în practică, împreună.', s: { obiecte: cu(ULTIMELE, ['c5', 'c6', 'c7'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uite un exemplu. O clasă vede că plantele din clasă se usucă. Copiii citesc cum se îngrijesc plantele, numără câte sunt, fac un program de udat și lucrează în echipă. Au folosit mai multe competențe deodată!', s: { obiecte: [{ k: 'planta', e: '🪴', x: 312, y: 90, m: 100 }, et('p1', '📖 citesc', 130, 230, '#bfdbfe'), et('p2', '🔢 numără', 312, 230, '#bfdbfe'), et('p3', '🤝 echipă', 494, 230, '#bbf7d0'), et('p4', '🚀 idee → faptă', 312, 310, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Ana desenează afișe frumoase pentru serbarea școlii. Ce competență folosește mai ales?', var: ['culturală', 'matematică', 'digitală'], corect: 'culturală', bine: 'Bravo! Desenul și arta țin de competența culturală.', rau: 'Desenul și afișele țin de artă, adică de competența culturală.' }, s: { obiecte: ULTIMELE } },
  { c: 'B', q: { text: 'Ai o idee bună și o pui în practică, ca să-i ajuți pe alții. Ce competență folosești?', var: ['antreprenorială', 'de a citi', 'digitală'], corect: 'antreprenorială', bine: 'Perfect! Când transformi o idee în fapte utile, folosești competența antreprenorială.', rau: 'Să transformi o idee în fapte utile pentru alții înseamnă competența antreprenorială.' }, s: { obiecte: ULTIMELE } },
  { c: 'B', poza: 'arata', t: 'Competențele nu le înveți doar la o singură materie. Le exersezi la școală, acasă, la joacă, toată viața. Cu cât le folosești mai des, cu atât devin mai puternice.' },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă: desenează o cheie mare pe o foaie. Pe ea scrie trei lucruri pe care știi să le faci bine. Lângă fiecare, scrie ce competență folosești.', s: { obiecte: [{ k: 'foaie', e: '📝', x: 160, y: 150, m: 110 }, { k: 'cheie2', e: '🗝️', x: 450, y: 150, m: 110 }, et('a1', '3 lucruri pe care le fac bine', 312, 300, '#fde68a', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu știu să număr restul la magazin și îmi ajut sora la teme! Asta înseamnă matematică și lucru cu ceilalți.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ai deja două chei. Iar anul acesta vei găsi și altele.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: competențele-cheie sunt ca niște chei care ne deschid uși toată viața.', s: { obiecte: [], card: { titlu: '⭐ Competențele-cheie', randuri: ['Competența = ce știu + ce pot face + cum mă port', 'Țările europene au ales 8 competențe-cheie', 'Le exersez la școală, acasă și la joacă', 'Ca să schimb ceva în bine, le folosesc împreună'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'O competență adună ce știu, ce pot face și cum mă port. Țările europene au ales opt competențe-cheie.' });
  return [
    e('O competență adună ce știu, ce pot face și...', 'cum mă port', ['cât de înalt sunt', 'ce culoare îmi place']),
    e('Câte competențe-cheie au stabilit țările europene?', 'opt', ['două', 'cincizeci']),
    e('De ce se numesc competențe-cheie?', 'ne deschid multe uși în viață', ['se folosesc doar la încuietori', 'sunt grele']),
    e('Citești o poveste și o înțelegi. Ce competență folosești?', 'să citesc și să înțeleg', ['digitală', 'matematică']),
    e('Vorbești cu un turist în limba engleză. Ce competență folosești?', 'comunicarea în mai multe limbi', ['culturală', 'matematică']),
    e('Măsori cât de mare e banca. Ce competență folosești?', 'matematică', ['culturală', 'civică']),
    e('Participi la curățenia din parcul cartierului. Ce competență folosești?', 'civică', ['digitală', 'limbi străine']),
    e('Cânți la serbare un cântec popular. Ce competență exersezi?', 'culturală', ['matematică', 'digitală']),
    e('Când exersăm competențele?', 'toată viața, peste tot', ['doar în clasa a treia', 'doar la teste']),
  ];
}
