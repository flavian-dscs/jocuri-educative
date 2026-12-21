// Joc și mișcare, clasa a IV-a: comunicarea asertivă în jocurile de mișcare: pasiv, agresiv, asertiv; mesajul asertiv
// (calm, clar, cu respect); ascultarea opiniilor celorlalți; aprobarea și dezaprobarea exprimate deschis, inclusiv
// față de rezultatul întrecerii; comunicarea verbală și nonverbală în echipă: încurajarea, sprijinirea, stimularea,
// semnalarea. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-comunicare-asertiva', titlu: 'Comunicare asertivă în joc: ascult, încurajez, semnalez', icon: '🗣️', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-joc-miscare-comunicare-asertiva'] };
export const CAPITOLE = ['Pornim', 'Trei feluri de a vorbi', 'Ascult și spun ce cred', 'Încurajez și semnalez', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['as', '👂', 'ascult'], ['sp', '🗣️', 'spun calm'], ['inc', '👏', 'încurajez']], 170, { m: 90 });
const TREI = [
  et('pa', '🤐 PASIV: tac, deși nu sunt de acord', 312, 90, '#e5e7eb', 21),
  et('ag', '😡 AGRESIV: strig, jignesc', 312, 175, '#fecaca', 21),
  et('as', '🙂 ASERTIV: spun calm și clar, ascult', 312, 260, '#bbf7d0', 21),
];
const MESAJ = [et('m', 'Eu cred că mingea a fost în teren.', 312, 120, '#bbf7d0', 22), et('m2', 'Hai să-l întrebăm pe arbitru!', 312, 190, '#bbf7d0', 22)];
const ASCULT = coloanaCuv([['a1', '👀 îl privesc'], ['a2', '🤫 nu îl întrerup'], ['a3', '💬 apoi răspund']], 110, { m: 26, bg: '#bfdbfe' }, 76);
const COMUN = coloanaCuv([['c1', 'Încurajez: Hai, poți!'], ['c2', 'Sprijin: Nu-i nimic, data viitoare!'], ['c3', 'Stimulez: Mai avem puțin!'], ['c4', 'Semnalez: Sunt liber! Atenție!']], 80, { m: 23, bg: '#fde68a' }, 66);
const GESTURI = rand([['g1', '🙋', 'sunt liber'], ['g2', '👍', 'pasă bună'], ['g3', '🙌', 'batem palma']], 170, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Într-un joc pe echipe nu lucrează doar picioarele, ci și cuvintele! Azi învățăm să comunicăm asertiv: să spunem calm și clar ce gândim, să-i ascultăm pe ceilalți și să ne încurajăm colegii.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Imaginează-ți: la Mingea la căpitan, un coleg spune că mingea a ieșit din teren, iar tu crezi că nu. Poți să taci, poți să strigi sau poți să spui calm ce crezi.' },
  { c: 'C', poza: 'gandeste', t: 'Eu aș striga, ca să mă audă toți!' },

  // Trei feluri de a vorbi
  { cap: 1, c: 'B', poza: 'arata', t: 'Dacă tac, deși nu sunt de acord, sunt pasiv. Dacă strig sau jignesc, sunt agresiv. Dacă spun calm și clar ce cred și îl ascult și pe celălalt, sunt asertiv.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Un mesaj asertiv sună așa: Eu cred că mingea a fost în teren. Hai să-l întrebăm pe arbitru! Nu jignim și nu strigăm, dar nici nu tăcem.', s: { obiecte: MESAJ } },
  { c: 'B', q: { text: 'Care mesaj este asertiv?', var: ['Cred că a fost în teren. Hai să-l întrebăm pe arbitru!', 'Ești orb? A fost în teren!', 'Tac, deși nu sunt de acord.'], corect: 'Cred că a fost în teren. Hai să-l întrebăm pe arbitru!', bine: 'Corect! Spui calm ce crezi și propui o soluție.', rau: 'Jignirea e agresivă, iar tăcerea e pasivă. Asertiv înseamnă să spui calm ce crezi și să cauți o soluție.' } },

  // Ascult și spun ce cred
  { cap: 2, c: 'B', poza: 'arata', t: 'Asertiv înseamnă și să ascult. Când vorbește un coleg, îl privesc, nu îl întrerup și abia apoi răspund. Uneori descopăr că el are dreptate!', s: { obiecte: ASCULT } },
  { c: 'B', q: { text: 'Un coleg îți explică o idee pentru echipă. Ce faci?', var: ['îl ascult până termină', 'îl întrerup', 'mă uit în altă parte'], corect: 'îl ascult până termină', bine: 'Corect! Abia după ce l-ai ascultat, poți spune ce crezi tu.', rau: 'Dacă îl întrerupem, nu aflăm ideea lui. Îl privim și îl ascultăm până termină.' } },
  { c: 'B', poza: 'arata', t: 'După joc spunem deschis ce ne-a plăcut și ce nu. De exemplu: Mi-a plăcut că am pasat mult. Nu mi-a plăcut că am strigat unii la alții. Data viitoare putem să ne vorbim mai calm.', s: { obiecte: [et('pl', '👍 Mi-a plăcut că…', 312, 120, '#bbf7d0', 24), et('np', '👎 Nu mi-a plăcut că…', 312, 200, '#fecaca', 24), et('dv', '💡 Data viitoare putem…', 312, 280, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'La fel primim și rezultatul. Dacă am pierdut, putem spune: Nu mă bucură rezultatul, dar ați jucat bine. Felicitări! Dacă am câștigat, ne bucurăm fără să râdem de ceilalți.' },
  { c: 'B', q: { text: 'Echipa ta a pierdut. Ce e asertiv?', var: ['Felicitări! Data viitoare ne pregătim mai bine.', 'Ați trișat!', 'Nu mai joc niciodată.'], corect: 'Felicitări! Data viitoare ne pregătim mai bine.', bine: 'Bravo! Recunoști rezultatul și te gândești cum să faci mai bine.', rau: 'Acuzația și supărarea nu ajută pe nimeni. Felicităm adversarii și ne pregătim pentru data viitoare.' } },

  // Încurajez și semnalez
  { cap: 3, c: 'B', poza: 'arata', t: 'În echipă ne vorbim tot timpul. Încurajăm: Hai, poți! Sprijinim: Nu-i nimic, data viitoare! Stimulăm: Mai avem puțin, nu ne oprim! Și semnalăm: Sunt liber! Atenție, în spate!', s: { obiecte: COMUN } },
  { c: 'B', poza: 'arata', t: 'Comunicăm și fără cuvinte: ridicăm mâna când suntem liberi, arătăm degetul mare pentru o pasă bună, batem palma la final. Un zâmbet spune și el multe.', s: { obiecte: GESTURI } },
  { c: 'C', poza: 'bucuros', t: 'Un coleg a scăpat mingea și s-a supărat. Eu îi spun: Nu-i nimic, la următoarea!' },
  { c: 'B', q: { text: 'Ești liber și vrei mingea. Ce faci?', var: ['ridic mâna și spun: Sunt liber!', 'smulg mingea', 'stau ascuns'], corect: 'ridic mâna și spun: Sunt liber!', bine: 'Corect! Colegul te vede și te aude.', rau: 'Mingea nu se smulge. Semnalăm: ridicăm mâna și spunem că suntem liberi.' } },
  { c: 'B', q: { text: 'Care este o vorbă de sprijin?', var: ['Nu-i nimic, data viitoare!', 'Din cauza ta am pierdut!', 'Mai bine stai deoparte.'], corect: 'Nu-i nimic, data viitoare!', bine: 'Bravo! Colegul prinde curaj și joacă mai bine.', rau: 'Vorbele care dau vina sau dau la o parte rănesc. Sprijinul sună așa: Nu-i nimic, data viitoare!' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum vorbim într-un joc pe echipe.', s: { obiecte: [], card: { titlu: '⭐ Comunicarea asertivă în joc', randuri: ['Spun calm și clar ce cred, fără să jignesc', 'Ascult până la capăt, apoi răspund', 'Spun deschis ce mi-a plăcut și ce nu', 'Încurajez, sprijin, stimulez, semnalez', 'Felicit adversarii, câștig sau pierd'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Asertiv înseamnă să spui calm și clar ce crezi, fără să jignești, și să-i asculți pe ceilalți. În echipă încurajăm, sprijinim, stimulăm și semnalăm, prin cuvinte și prin gesturi.' });
  return [
    e('Strig și jignesc. Sunt...', null, 'agresiv', ['asertiv', 'pasiv']),
    e('Tac, deși nu sunt de acord. Sunt...', null, 'pasiv', ['asertiv', 'agresiv']),
    e('Spun calm ce cred și ascult. Sunt...', null, 'asertiv', ['agresiv', 'pasiv']),
    e('Când vorbește un coleg, eu...', null, 'îl ascult până termină', ['îl întrerup', 'vorbesc peste el']),
    e('👍 Degetul mare ridicat spune...', 'Ce spune degetul mare ridicat?', 'bravo, pasă bună', ['pleacă de aici', 'nu mai joc']),
    e('„Mai avem puțin, nu ne oprim!” este o vorbă de...', 'Mai avem puțin, nu ne oprim! Ce fel de vorbă este?', 'stimulare', ['jignire', 'semnalare a unui pericol']),
  ];
}
