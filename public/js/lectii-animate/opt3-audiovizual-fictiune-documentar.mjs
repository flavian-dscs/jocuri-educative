// Opțional „Educație audiovizuală”, clasa a III-a: Ficțiune și non-ficțiune: documentarul și raportul lui cu
// realitatea, stilizarea; diferențe de construcție, mesaj, ritm, personaje/persoane; emoțiile trezite. Profesor: Scutu.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-audiovizual-fictiune-documentar', titlu: 'Film inventat sau film despre realitate: ficțiune și documentar', icon: '🎥', clasa: 3, materie: 'educatie-audiovizuala', mascota: 'scutu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-audiovizuala-fictiune-documentar'] };
export const CAPITOLE = ['Pornim', 'Ficțiunea', 'Documentarul', 'Realitate și stilizare', 'Diferențe', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const DOUA = [{ k: 'fic', e: '🐉', l: 'ficțiune: inventat', x: 190, y: 150, m: 110 }, { k: 'doc', e: '🐻', l: 'documentar: real', x: 434, y: 150, m: 110 }];
const TABEL = [
  et('h1', '🐉 FICȚIUNE', 180, 50, '#fde68a', 24), et('h2', '🐻 DOCUMENTAR', 444, 50, '#bfdbfe', 24),
  et('a1', 'personaje', 180, 120, '#ffffff', 22), et('b1', 'persoane reale', 444, 120, '#ffffff', 22),
  et('a2', 'imaginație', 180, 185, '#ffffff', 22), et('b2', 'realitate', 444, 185, '#ffffff', 22),
  et('a3', 'actori, decor', 180, 250, '#ffffff', 22), et('b3', 'interviuri, viața reală', 444, 250, '#ffffff', 22),
  et('a4', 'suspans, aventură', 180, 315, '#ffffff', 22), et('b4', 'ritm calm, informație', 444, 315, '#ffffff', 22),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Scutu. Unele filme spun povești inventate, altele ne arată lumea reală. Azi învățăm să le deosebim.', s: { obiecte: DOUA } },
  { c: 'C', poza: 'gandeste', t: 'Desenul animat cu dragonul e inventat, sigur! Dar filmul despre urși de la televizor?' },
  { c: 'B', poza: 'arata', t: 'Acela este un documentar. Hai să vedem prin ce se deosebesc.', s: { obiecte: cu(DOUA, 'doc', { lumina: true }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Filmul de ficțiune spune o poveste inventată. Are personaje jucate de actori sau desenate, are un scenariu și un decor construit.', s: { obiecte: rand([['dr', '🐉', 'personaje'], ['ma', '🎭', 'actori'], ['sc', '📝', 'scenariu']], 150, { m: 96 }) } },
  { c: 'B', poza: 'arata', t: 'Chiar dacă povestea pare adevărată, într-un film de ficțiune întâmplările au fost imaginate de cineva. Personajele nu există în realitate.' },
  { c: 'B', q: { text: 'Un film cu un pisoi care vorbește și zboară este...', var: ['ficțiune', 'documentar', 'o știre'], corect: 'ficțiune', bine: 'Corect! Pisicile nu vorbesc și nu zboară. Povestea este inventată.', rau: 'Un pisoi care vorbește și zboară nu există în realitate. Filmul este ficțiune.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Documentarul este un film non-ficțional, adică despre realitate. Arată persoane reale, locuri reale, animale reale și întâmplări care au avut loc cu adevărat.', s: { obiecte: rand([['ur', '🐻', 'animale reale'], ['pl', '🌍', 'locuri reale'], ['om', '🧑‍🔬', 'persoane reale']], 150, { m: 96 }) } },
  { c: 'B', poza: 'arata', t: 'În documentar nu apar personaje inventate, ci persoane. De exemplu, o cercetătoare care studiază urșii ne povestește ce a descoperit.' },
  { c: 'B', poza: 'arata', t: 'Documentarul se construiește altfel. Echipa filmează viața așa cum este, pune întrebări în interviuri și folosește uneori fotografii sau filme vechi, din arhivă.', s: { obiecte: rand([['fil', '🎥', 'viața reală'], ['int', '🎤', 'interviuri'], ['arh', '🗄️', 'arhivă']], 150, { m: 96 }) } },
  { c: 'B', q: { text: 'Ce arată un documentar?', var: ['realitatea: persoane și locuri reale', 'o poveste inventată cu dragoni', 'doar reclame'], corect: 'realitatea: persoane și locuri reale', bine: 'Bravo! Documentarul ne arată lumea reală.', rau: 'Dragonii sunt din ficțiune. Documentarul arată persoane, locuri și întâmplări reale.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Dar și documentarul alege ce ne arată. Realizatorul decide ce filmează, ce păstrează la montaj, ce muzică pune și ce spune vocea care povestește.', s: { obiecte: rand([['cam', '🎥', 'ce filmez'], ['mon', '✂️', 'ce păstrez'], ['muz', '🎵', 'ce muzică pun']], 150, { m: 96 }) } },
  { c: 'B', poza: 'arata', t: 'Asta se numește stilizare: realitatea este aranjată ca să fie clară și frumoasă. Este tot realitate, dar privită prin ochii celui care a făcut filmul.', s: { obiecte: [et('st', '🌍 realitate + 👁️ privirea realizatorului', 312, 150, '#bbf7d0', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci un documentar nu arată chiar totul?' },
  { c: 'B', poza: 'arata', t: 'Nu poate arăta totul. De aceea e bine să ne întrebăm: Cine a făcut filmul? Ce a vrut să ne arate?', s: { obiecte: [et('i1', '👤 Cine a făcut filmul?', 312, 110, '#fde68a', 28), et('i2', '🎯 Ce a vrut să ne arate?', 312, 220, '#fde68a', 28)] } },
  { c: 'B', q: { text: 'Ce înseamnă stilizarea într-un documentar?', var: ['realitatea aranjată de realizator', 'o poveste inventată', 'un film fără imagini'], corect: 'realitatea aranjată de realizator', bine: 'Perfect! Realizatorul alege și aranjează ce ne arată din realitate.', rau: 'Documentarul arată realitatea, dar aleasă și aranjată de realizator. Aceasta este stilizarea.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Hai să comparăm. Ficțiunea are personaje, documentarul are persoane. Ficțiunea pornește de la imaginație, documentarul pornește de la realitate.', s: { obiecte: cu(TABEL, ['a1', 'b1', 'a2', 'b2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Construcția e diferită: ficțiunea are actori și decor, documentarul are interviuri și viață reală. Ritmul diferă adesea și el: ficțiunea are suspans și întorsături, multe documentare au un ritm mai calm, ca să avem timp să înțelegem.', s: { obiecte: cu(TABEL, ['a3', 'b3', 'a4', 'b4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și emoțiile sunt diferite. Ficțiunea ne face să râdem, să ne temem puțin sau să trăim o aventură. Documentarul ne trezește curiozitatea și admirația pentru lumea reală.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Cum numim oamenii reali care apar într-un documentar?', var: ['persoane', 'personaje inventate', 'desene'], corect: 'persoane', bine: 'Corect! În documentar apar persoane, nu personaje inventate.', rau: 'Personajele sunt inventate, în ficțiune. Oamenii reali din documentar sunt persoane.' }, s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Un film care arată cum lucrează un apicultor adevărat cu albinele lui este...', var: ['documentar', 'ficțiune', 'desen animat'], corect: 'documentar', bine: 'Bravo! Persoana, albinele și munca sunt reale. Este un documentar.', rau: 'Apicultorul și albinele sunt reale, deci filmul este un documentar.' } },
  { c: 'B', poza: 'arata', t: 'Temă: împreună cu un adult, privește un documentar scurt despre natură și un desen animat, potrivite vârstei tale. Notează două diferențe: cine apare și ce ai simțit.', s: { obiecte: DOUA } },
  { c: 'C', poza: 'bucuros', t: 'Aș vrea să fac un documentar despre grădina bunicii! Cu albine adevărate.' },
  { c: 'B', poza: 'arata', t: 'Ce idee bună! Ai fi realizatorul. Doar filmează albinele de la distanță și cere-i voie bunicii înainte să o filmezi.' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte diferența dintre ficțiune și documentar.', s: { obiecte: [], card: { titlu: '⭐ Ficțiune și documentar', randuri: ['🐉 Ficțiune: poveste inventată, cu personaje', '🐻 Documentar: realitate, cu persoane reale', '✂️ Realizatorul alege ce arată: aceasta e stilizarea', '❓ Întreb: cine a făcut filmul și de ce?'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Ficțiunea inventează povestea. Documentarul arată realitatea, aleasă de realizator.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Un film cu o poveste inventată este...', 'ficțiune', ['documentar', 'știre']),
    e('Un film despre animale reale, filmate în natură, este...', 'documentar', ['ficțiune', 'basm']),
    e('Într-un documentar apar...', 'persoane reale', ['personaje inventate', 'dragoni']),
    e('În filmul de ficțiune, rolurile sunt...', 'jucate de actori sau desenate', ['filmate pe ascuns', 'lipsă']),
    e('Stilizarea înseamnă că realizatorul...', 'alege și aranjează ce arată', ['inventează tot', 'nu filmează nimic']),
    e('Fotografiile vechi folosite într-un documentar vin din...', 'arhivă', ['viitor', 'imaginație'], 'Arhivele păstrează fotografii și filme vechi.'),
    e('Ce emoție trezește adesea un documentar?', 'curiozitatea', ['nicio emoție', 'doar teama']),
    e('O întrebare bună despre orice film este...', 'cine l-a făcut și de ce', ['ce culoare are afișul', 'cât costă popcornul']),
    e('Un interviu înseamnă...', 'întrebări puse unei persoane reale', ['un desen', 'o melodie']),
  ];
}
