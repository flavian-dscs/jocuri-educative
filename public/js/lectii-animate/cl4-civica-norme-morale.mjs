// Educație civică, clasa a IV-a: Normele morale – exemple și rolul lor. Norma este o regulă de purtare; normele morale sunt
// reguli nescrise despre bine și rău, respectate din conștiință, nu de frica pedepsei; exemple (spun adevărul, îmi țin
// promisiunea, nu iau ce nu e al meu, ajut pe cel în nevoie, îi respect pe cei în vârstă, „Ce ție nu-ți place, altuia nu-i
// face”); rolul lor: ne arată binele și răul, ne ajută să trăim împreună, să avem încredere unii în alții.
// Întâmplare originală: „Promisiunea Marei”. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-norme-morale', titlu: 'Normele morale: exemple și rolul lor', icon: '🧭', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-norme-morale'] };
export const CAPITOLE = ['Pornim', 'Ce sunt normele morale', 'Exemple de norme', 'La ce folosesc', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const MARA = [ob('mara', '👧', 'Mara', 150, 150, 100), ob('dinu', '🏊', 'Dinu, la înot', 312, 150, 80), ob('ing', '🍦', 'prietenele o cheamă', 474, 150, 80)];
const DEF = [
  et('d1', 'Norma = o regulă de purtare.', 312, 60, '#fde68a', 26),
  et('d2', 'Normele morale: reguli nescrise', 312, 140, '#bbf7d0', 23),
  et('d3', 'despre ce e bine și ce e rău.', 312, 195, '#bbf7d0', 23),
  ob('c', '🧭', 'le respect din conștiință', 312, 290, 60),
];
const NORME = coloanaCuv([['n1', '🗣️ Spun adevărul.'], ['n2', '🤞 Îmi țin promisiunea.'], ['n3', '✋ Nu iau ce nu e al meu.'], ['n4', '🤲 Îl ajut pe cel în nevoie.'], ['n5', '👵 Îi respect pe cei în vârstă.']], 50, { m: 22, bg: '#dcfce7' }, 62);
const ROL = rand([['r1', '⚖️', 'arată binele și răul'], ['r2', '🏘️', 'trăim bine împreună'], ['r3', '🤝', 'avem încredere'], ['r4', '🌱', 'devenim mai buni']], 160, { m: 75 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre normele morale. Sunt reguli pe care nu le-ai văzut scrise nicăieri, dar pe care le cunoști foarte bine.', s: { obiecte: [ob('b', '🧭', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Mara i-a promis fratelui ei mai mic, Dinu, că îl așteaptă după antrenamentul de înot, ca să meargă împreună acasă. Dar prietenele ei au chemat-o la înghețată, chiar atunci.', s: { obiecte: MARA } },
  { c: 'B', poza: 'arata', t: 'Nicio lege nu o obliga să aștepte. Nimeni nu i-ar fi dat o notă proastă. Totuși, Mara le-a spus prietenelor: Altă dată. I-am promis lui Dinu. Și a rămas.', s: { obiecte: cu(MARA, 'mara', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dacă nu era scris nicăieri, de ce a rămas? Cine i-a spus că trebuie?' },

  // Ce sunt normele morale
  { cap: 1, c: 'B', poza: 'arata', t: 'I-a spus o normă morală. O normă este o regulă de purtare. Normele morale sunt reguli nescrise despre ce e bine și ce e rău. Mara știa una dintre ele: îți ții promisiunea.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Normele morale le respectăm din conștiință. Conștiința este vocea dinăuntrul nostru care ne spune ce e bine și ce e rău. Nu le respectăm de frica pedepsei, ci pentru că știm că așa e bine.', s: { obiecte: cu(DEF, 'c', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce respectăm normele morale?', var: ['pentru că știm că așa e bine', 'doar de frica pedepsei', 'doar când ne vede cineva'], corect: 'pentru că știm că așa e bine', bine: 'Corect! Le respectăm din conștiință, chiar și când nu ne vede nimeni.', rau: 'Normele morale nu se respectă de frică sau doar când ne vede cineva. Le respectăm din conștiință, pentru că știm că așa e bine.' } },

  // Exemple de norme
  { cap: 2, c: 'B', poza: 'arata', t: 'Iată câteva norme morale: spun adevărul, îmi țin promisiunea, nu iau ce nu e al meu, îl ajut pe cel aflat în nevoie, îi respect pe cei în vârstă.', s: { obiecte: NORME } },
  { c: 'B', poza: 'arata', t: 'Multe norme sunt păstrate în proverbe. Unul dintre ele le cuprinde aproape pe toate: Ce ție nu-ți place, altuia nu-i face.', s: { obiecte: [et('pr', 'Ce ție nu-ți place, altuia nu-i face.', 312, 150, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'Care dintre acestea este o normă morală?', var: ['Spune adevărul.', 'Pune sare în supă.', 'Joacă fotbal cu mingea rotundă.'], corect: 'Spune adevărul.', bine: 'Corect! Ne arată ce e bine. Celelalte sunt sfaturi de bucătărie sau reguli de joc.', rau: 'Sarea din supă și mingea rotundă nu țin de bine și rău. Norma morală este: spune adevărul.' } },
  { c: 'B', q: { text: 'Ce înseamnă proverbul: Ce ție nu-ți place, altuia nu-i face?', var: ['nu fac altora ce nu vreau să mi se facă', 'fac ce vreau eu', 'fac doar ce îmi place'], corect: 'nu fac altora ce nu vreau să mi se facă', bine: 'Bravo! Dacă nu-ți place să fii jignit, nu-i jignești pe alții.', rau: 'Proverbul spune să te gândești la tine în locul celuilalt: nu-i faci altuia ce nu vrei să ți se facă ție.' } },

  // La ce folosesc
  { cap: 3, c: 'B', poza: 'arata', t: 'La ce folosesc normele morale? Ne arată ce e bine și ce e rău. Ne ajută să trăim bine împreună. Ne permit să avem încredere unii în alții. Și ne fac oameni mai buni.', s: { obiecte: ROL } },
  { c: 'B', poza: 'arata', t: 'Imaginează-ți o zi în care nimeni nu și-ar ține promisiunile și toți ar spune ce le convine. N-ai mai ști pe cine să crezi. Fără normele morale, oamenii n-ar mai avea încredere unii în alții.', s: { obiecte: [ob('x', '🤷', 'pe cine să mai cred?', 312, 160, 120)] } },
  { c: 'B', poza: 'bucuros', t: 'Dinu a ieșit de la înot și a văzut-o pe Mara. S-a bucurat, iar data viitoare va ști că se poate bizui pe sora lui. Asta face o normă morală respectată: aduce încredere.', s: { obiecte: [ob('mara', '👧', 'Mara', 220, 160, 100), ob('dinu', '🧒', 'Dinu', 400, 160, 100), ob('inima', '🤝', 'încredere', 312, 290, 60)] } },
  { c: 'B', q: { text: 'Ce câștigăm când respectăm normele morale?', var: ['încrederea celorlalți', 'bani', 'o diplomă'], corect: 'încrederea celorlalți', bine: 'Corect! Oamenii se pot bizui pe noi, iar noi pe ei.', rau: 'Normele morale nu aduc bani sau diplome. Aduc încredere: ceilalți se pot bizui pe noi.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles: normele morale nu sunt scrise pe hârtie, ci în conștiința noastră.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre normele morale.', s: { obiecte: [], card: { titlu: '⭐ Normele morale', randuri: ['Norma morală: o regulă nescrisă despre bine și rău.', 'O respectăm din conștiință, nu de frica pedepsei.', 'Exemple: spun adevărul, îmi țin promisiunea, nu iau ce nu e al meu.', 'Ce ție nu-ți place, altuia nu-i face.', 'Normele morale ne ajută să trăim împreună și să avem încredere.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Normele morale sunt reguli nescrise despre bine și rău, pe care le respectăm din conștiință.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('O normă este:', null, 'o regulă de purtare', ['un fel de mâncare', 'un joc']),
    e('Normele morale sunt, de obicei:', null, 'nescrise', ['scrise pe ușa clasei', 'tipărite pe bilete'], 'Nu le găsești scrise, dar le cunoaștem toți.'),
    e('Vocea dinăuntrul nostru care ne spune ce e bine se numește:', null, 'conștiință', ['ecou', 'memorie'], 'Conștiința ne spune ce e bine și ce e rău.'),
    e('Care este o normă morală?', null, 'Îmi țin promisiunea.', ['Mă culc la ora zece.', 'Port fes iarna.'], 'Norma morală ține de bine și rău.'),
    e('Continuă proverbul: Ce ție nu-ți place...', null, 'altuia nu-i face', ['fă-i și altuia', 'ține pentru tine'], 'Ce ție nu-ți place, altuia nu-i face.'),
    e('La ce folosesc normele morale?', null, 'să avem încredere unii în alții', ['să câștigăm bani', 'să fim mereu primii'], 'Fără ele, n-am mai ști pe cine să credem.'),
  ];
}
