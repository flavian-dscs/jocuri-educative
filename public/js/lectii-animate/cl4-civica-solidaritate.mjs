// Educație civică, clasa a IV-a: Solidaritatea și lipsa de solidaritate – oamenii unui grup se unesc și se sprijină unii
// pe alții, mai ales când cineva trece prin greutăți („unul pentru toți și toți pentru unul”); lipsa de solidaritate
// (fiecare pentru el, „nu e problema mea”); solidaritatea în clasă, între vecini și în comunitate (ajutorul după o
// inundație). Întâmplare originală: „Piciorul în ghips”. Profesor: Bali.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-solidaritate', titlu: 'Solidaritatea', icon: '🫂', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-solidaritate'] };
export const CAPITOLE = ['Pornim', 'Ce este solidaritatea', 'Lipsa de solidaritate', 'Solidari în comunitate', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const MIHNEA = [ob('m', '🧒', 'Mihnea', 160, 150, 100), ob('g', '🦵', 'piciorul în ghips', 330, 150, 80), ob('c', '🏠', 'trei săptămâni acasă', 490, 150, 80)];
const CLASA = [
  ob('m', '🧒', 'Mihnea', 312, 150, 90),
  ob('t', '📒', 'temele, zilnic', 110, 90, 60), ob('l', '📞', 'lecția, explicată', 514, 90, 60),
  ob('f', '💌', 'o felicitare', 110, 260, 60), ob('r', '🎒', 'ghiozdanul, dus', 514, 260, 60),
];
const DEF = [
  et('d1', 'Solidaritatea: ne unim și ne sprijinim,', 312, 60, '#bbf7d0', 22),
  et('d2', 'mai ales când cineva are greutăți.', 312, 115, '#bbf7d0', 22),
  ...rand([['p1', '🧑', ''], ['p2', '👧', ''], ['p3', '🧒', ''], ['p4', '👦', '']], 220, { m: 70 }),
  { k: 'mot', w: 'Unul pentru toți și toți pentru unul!', m: 20, x: 312, y: 320, c: '#ffffff' },
];
const DOUA = [
  et('ts', 'SOLIDARITATE', 160, 50, '#bbf7d0'), et('tl', 'LIPSĂ DE SOLIDARITATE', 464, 50, '#fecaca', 20),
  ...coloanaCuv([['s1', 'ne unim'], ['s2', 'problema ta e și a mea'], ['s3', 'rămânem alături']], 130, { m: 19, bg: '#dcfce7' }, 64, 160),
  ...coloanaCuv([['l1', 'fiecare pentru el'], ['l2', 'nu e problema mea'], ['l3', 'plec când e greu']], 130, { m: 19, bg: '#fee2e2' }, 64, 464),
];
const SAT = [ob('sat', '🏘️', 'un sat inundat', 140, 150, 100), ob('apa', '💧', 'apă de băut', 300, 110, 60), ob('haine', '🧥', 'haine', 300, 230, 60), ob('vol', '🧹', 'ajutor la curățenie', 470, 150, 90)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre solidaritate. E un cuvânt lung, dar îl vei recunoaște imediat într-o întâmplare.', s: { obiecte: [ob('s', '🫂', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Mihnea și-a fracturat piciorul la schi. Medicul i-a pus piciorul în ghips și i-a spus să stea acasă trei săptămâni. Mihnea era trist: rămânea în urmă cu lecțiile și îi era dor de colegi.', s: { obiecte: MIHNEA } },
  { c: 'B', poza: 'arata', t: 'Clasa lui s-a sfătuit. În fiecare zi, un coleg din apropiere i-a dus temele. Seara, altul îi explica la telefon lecția nouă. Toți au semnat o felicitare. Iar când Mihnea a revenit, Sorina i-a dus ghiozdanul pe scări.', s: { obiecte: CLASA } },
  { c: 'C', poza: 'bucuros', t: 'Ce frumos! Nu l-au lăsat singur nicio zi.' },

  // Ce este solidaritatea
  { cap: 1, c: 'B', poza: 'arata', t: 'Asta este solidaritatea: oamenii unui grup se unesc și se sprijină unii pe alții, mai ales când cineva trece prin greutăți. Problema lui Mihnea a devenit problema întregii clase. O vorbă cunoscută spune: Unul pentru toți și toți pentru unul!', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Solidaritatea e mai mult decât un ajutor dat o singură dată. Este un grup întreg care rămâne alături, zi după zi, până trece greutatea.' },
  { c: 'B', q: { text: 'Ce înseamnă solidaritatea?', var: ['ne unim și ne sprijinim', 'fiecare își vede de treaba lui', 'câștigă cel mai puternic'], corect: 'ne unim și ne sprijinim', bine: 'Corect! Ca clasa lui Mihnea: toți s-au unit ca să-l sprijine.', rau: 'Solidaritatea nu e fiecare pentru el și nici o întrecere. Înseamnă să ne unim și să ne sprijinim, mai ales la greu.' } },

  // Lipsa de solidaritate
  { cap: 2, c: 'B', poza: 'arata', t: 'Opusul este lipsa de solidaritate. Fiecare se gândește doar la el. Spune: Nu e problema mea. Sau pleacă exact când e mai greu.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Un exemplu. La un proiect, echipa lui Ilie a rămas în urmă, pentru că un coleg a fost bolnav. Doi membri au spus: Noi ne-am făcut partea, restul nu ne privește. Proiectul a ieșit pe jumătate.', s: { obiecte: [ob('ech', '🧩', 'proiectul echipei', 200, 150, 100), et('np', 'Restul nu ne privește!', 430, 150, '#fecaca', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar ei chiar își făcuseră partea lor. Nu e corect să muncească mai mult.' },
  { c: 'B', poza: 'arata', t: 'Așa pare la prima vedere. Dar azi e bolnav un coleg, mâine poți fi tu. Într-un grup solidar, fiecare știe că nu va fi lăsat singur când va avea nevoie.' },
  { c: 'B', q: { text: 'Un coleg din echipă a fost bolnav, iar partea lui a rămas nefăcută. Ce e solidar?', var: ['o facem împreună', 'nu ne privește', 'îl dăm afară din echipă'], corect: 'o facem împreună', bine: 'Bravo! Echipa solidară își împarte greutatea. Data viitoare, poate tu vei avea nevoie de ea.', rau: 'Dacă spunem că nu ne privește, toată echipa pierde. Solidar este să facem împreună partea rămasă.' } },

  // Solidari în comunitate
  { cap: 3, c: 'B', poza: 'arata', t: 'Solidaritatea se vede și în comunitate, nu doar în clasă. Când un sat a fost inundat, oameni din multe locuri au trimis apă de băut, haine și alimente. Alții au venit să ajute la curățenie.', s: { obiecte: SAT } },
  { c: 'B', poza: 'arata', t: 'Și între vecini: iarna, cineva dă zăpada și din fața ușii vecinei bătrâne. Sau vecinii îi udă florile unei familii plecate. Sunt fapte mici, dar arată că nimeni nu e lăsat singur.', s: { obiecte: rand([['zap', '❄️', 'zăpada vecinei'], ['flori', '🪴', 'florile vecinilor'], ['cump', '🛒', 'cumpărături pentru un bolnav']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Vecinul de la etaj e bolnav și nu poate ieși din casă. Ce poate face familia ta?', var: ['îi aducem cumpărăturile', 'nu ne privește', 'facem gălăgie la ușa lui'], corect: 'îi aducem cumpărăturile', bine: 'Corect! Între vecini, solidaritatea înseamnă că nimeni nu rămâne singur la greu.', rau: 'Nepăsarea îl lasă singur. Familia ta îl poate ajuta cu cumpărăturile până se face bine.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar eu sunt doar un copil. Ce pot face eu pentru un sat întreg?' },
  { c: 'B', poza: 'arata', t: 'Poți dărui o carte, o jucărie în stare bună sau o haină care ți-a rămas mică. Poți să ajuți la strângerea lucrurilor la școală. Multe fapte mici, puse laolaltă, fac un ajutor mare.', s: { obiecte: [ob('cutie', '📦', 'cutia clasei pentru donații', 312, 150, 120)] } },
  { c: 'B', q: { text: 'Școala strânge haine pentru familiile din satul inundat. Ce aduci?', var: ['o haină curată, în stare bună', 'o haină ruptă și murdară', 'nimic, nu e problema mea'], corect: 'o haină curată, în stare bună', bine: 'Corect! Dăruim lucruri pe care le-am purta și noi. Asta arată respect pentru cei pe care îi ajutăm.', rau: 'O haină ruptă nu ajută, iar nepăsarea înseamnă lipsă de solidaritate. Aduci o haină curată, în stare bună.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre solidaritate.', s: { obiecte: [], card: { titlu: '⭐ Solidaritatea', randuri: ['Solidaritatea: ne unim și ne sprijinim, mai ales la greu.', 'Unul pentru toți și toți pentru unul!', 'Lipsa de solidaritate: fiecare pentru el, nu e problema mea.', 'Suntem solidari în clasă, între vecini și în comunitate.', 'Multe fapte mici, puse laolaltă, fac un ajutor mare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Solidaritatea înseamnă să ne unim și să ne sprijinim, mai ales când cineva are greutăți.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Solidaritatea înseamnă:', null, 'ne sprijinim unii pe alții', ['fiecare pentru el', 'câștigă cel mai tare']),
    e('Care vorbă arată lipsă de solidaritate?', null, 'Nu e problema mea.', ['Hai să te ajutăm!', 'Suntem alături de tine.'], 'Cine spune nu e problema mea își vede doar de el.'),
    e('Un coleg stă acasă cu piciorul în ghips. Cum ești solidar?', null, 'îi duc temele', ['îl uit', 'râd de ghips'], 'Îl ajuți să nu rămână în urmă și să nu se simtă singur.'),
    e('Ce dăruim când se strâng haine pentru cei în nevoie?', null, 'haine curate, în stare bună', ['haine rupte', 'nimic'], 'Dăruim lucruri pe care le-am purta și noi.'),
    e('Continuă vorba: Unul pentru toți și...', null, 'toți pentru unul', ['fiecare pentru el', 'nimeni pentru nimeni'], 'Unul pentru toți și toți pentru unul!'),
    e('Iarna, dai zăpada și din fața ușii vecinei bătrâne. Ce arăți?', null, 'solidaritate', ['nepăsare', 'competiție'], 'Între vecini, solidaritatea înseamnă că nimeni nu e lăsat singur.'),
  ];
}
