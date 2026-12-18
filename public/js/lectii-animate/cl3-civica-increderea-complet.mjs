// Educație civică, clasa a III-a (varianta Completă): Încrederea în sine și în ceilalți, opuse neîncrederii în sine și
// în ceilalți – ce înseamnă fiecare; tabelul „știu deja / învăț încă”; gândul care descurajează și gândul care
// încurajează; pe ce se sprijină încrederea în ceilalți (fapte), cum se pierde și cum se repară; exersăm pe cazuri
// (cititul în fața clasei, prietenul care uită promisiunea); capcanele: încrederea prea mare și riscul, necunoscuții
// prietenoși și parola familiei, internetul, surprizele față de secretele care apasă; aplicăm: palma cu cinci adulți
// de încredere și amenințarea „dacă spui cuiva”. Situații originale. Profesor: Bali.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-increderea-complet', baza: 'cl3-civica-increderea', titlu: 'Încrederea în sine și în ceilalți', icon: '💪', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-increderea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const SARA = [
  { k: 'sara', e: '👧', l: 'Sara', x: 130, y: 160, m: 120 },
  et('g1', 'Știu răspunsul...', 410, 90, '#bbf7d0', 22),
  et('g2', '...dar dacă greșesc și râd toți?', 410, 180, '#fecaca', 20),
  et('g3', 'Mâna rămâne jos.', 410, 280, '#f8fafc', 22),
];
const FETE = [
  et('f1', 'încrederea în sine', 165, 60, '#bbf7d0', 22),
  et('f2', 'încrederea în ceilalți', 459, 60, '#bfdbfe', 22),
  { k: 'f1e', e: '💪', x: 165, y: 170, m: 90 },
  { k: 'f2e', e: '🤝', x: 459, y: 170, m: 90 },
  et('o1', 'opus: neîncrederea în sine', 165, 290, '#fecaca', 16),
  et('o2', 'opus: neîncrederea în ceilalți', 459, 290, '#fecaca', 16),
];
const SINE = [
  et('ds', 'Încrederea în sine înseamnă:', 312, 50, '#bbf7d0', 24),
  ...coloanaCuv([['s1', '💪 știu ce pot face'], ['s2', '🌱 cred că pot învăța ce încă nu știu'], ['s3', '🚀 încerc, chiar dacă nu iese din prima']], 140, { m: 20, bg: '#f0fdf4' }, 75),
];
const NEINCREDERE = [
  et('dn', 'Neîncrederea în sine sună așa:', 312, 60, '#fecaca', 24),
  ...coloanaCuv([['n1', 'Nu pot.'], ['n2', 'Sigur greșesc.'], ['n3', 'Nu mai încerc.']], 135, { m: 22, bg: '#fee2e2' }, 60),
  et('nr', 'și renunți înainte să începi', 312, 330, '#f8fafc', 20),
];
const TABEL = [
  et('tk1', 'Sara știe deja', 165, 50, '#bbf7d0', 22),
  et('tk2', 'Sara învață încă', 459, 50, '#fde68a', 22),
  ...coloanaCuv([['a1', 'să calculeze repede'], ['a2', 'să deseneze hărți'], ['a3', 'să-și ajute colegii']], 130, { m: 18, bg: '#f0fdf4' }, 75, 165),
  ...coloanaCuv([['b1', 'să vorbească în fața clasei'], ['b2', 'să înoate'], ['b3', 'să piardă fără să plângă']], 130, { m: 18, bg: '#fefce8' }, 75, 459),
];
const GANDURI = [
  et('gd', 'Gândul care descurajează', 165, 50, '#fecaca', 19),
  et('gi', 'Gândul care încurajează', 459, 50, '#bbf7d0', 19),
  ...coloanaCuv([['d1', 'O să râdă toți de mine.'], ['d2', 'Nu-mi iese niciodată.'], ['d3', 'Alții se descurcă mai bine.']], 130, { m: 17, bg: '#fee2e2', tai: true }, 75, 165),
  ...coloanaCuv([['i1', 'Pot să încerc.'], ['i2', 'Încă nu-mi iese, dar exersez.'], ['i3', 'Fiecare învață în ritmul lui.']], 130, { m: 17, bg: '#dcfce7' }, 75, 459),
];
const SEMNE = [
  et('sc', 'Am încredere în cineva care:', 312, 45, '#bfdbfe', 24),
  ...coloanaCuv([['c1', '🤞 se ține de cuvânt'], ['c2', '💬 spune adevărul'], ['c3', '🙂 nu râde când greșesc'], ['c4', '🙌 mă ajută când îi cer']], 115, { m: 21, bg: '#eff6ff' }, 66),
];
const NEINCREDERE_ALTII = [
  { k: 'ni', e: '🙅', x: 312, y: 120, m: 110 },
  et('nt', 'Nimeni nu e bun. Nu primesc ajutor de la nimeni.', 312, 260, '#fecaca', 19),
  et('nx', 'neîncrederea în ceilalți', 312, 330, '#f8fafc', 20),
];
const ZID = [
  { k: 'zid', e: '🧱', l: 'se clădește încet', x: 130, y: 150, m: 100 },
  et('z0', 'Când încrederea s-a stricat:', 410, 60, '#fde68a', 20),
  ...coloanaCuv([['z1', '1. recunosc ce am greșit'], ['z2', '2. îmi cer iertare'], ['z3', '3. mă țin de cuvânt de acum']], 140, { m: 19, bg: '#fefce8' }, 75, 410),
];
const CITIT = [
  { k: 'carte', e: '📖', x: 312, y: 130, m: 120 },
  et('ct', 'Mâine: citesc cu voce tare în fața clasei.', 312, 290, '#fde68a', 20),
];
const PLAN = [
  et('pt', 'Planul meu', 312, 45, '#bbf7d0', 24),
  ...coloanaCuv([['p1', '📖 exersez acasă, cu voce tare'], ['p2', '👵 citesc întâi bunicii'], ['p3', '🌬️ respir adânc înainte'], ['p4', '🔁 greșesc un cuvânt? îl repet și continui']], 115, { m: 19, bg: '#f0fdf4' }, 66),
];
const LUCA = [
  { k: 'luca', e: '👦', l: 'Luca', x: 130, y: 150, m: 110 },
  { k: 'cartea', e: '📕', x: 130, y: 300, m: 60 },
  et('l1', 'Luni: Ți-o aduc mâine!', 410, 100, '#bfdbfe', 20),
  et('l2', 'A uitat.', 410, 165, '#fecaca', 20),
  et('l3', 'Miercuri: Sigur ți-o aduc!', 410, 235, '#bfdbfe', 20),
  et('l4', 'A uitat din nou.', 410, 300, '#fecaca', 20),
];
const RISC = [
  { k: 'skate', e: '🛹', x: 312, y: 110, m: 110 },
  et('r1', 'Pot orice! Uitați-vă la mine!', 312, 235, '#fecaca', 22),
  et('r2', 'Încrederea nu înseamnă să risc.', 312, 320, '#bbf7d0', 22),
];
const NECUNOSCUT = [
  { k: 'nec', e: '🧍', l: 'un adult necunoscut', x: 120, y: 150, m: 110 },
  et('x1', 'Mă ajuți să-mi caut cățelul?', 410, 90, '#fecaca', 19),
  et('x2', 'Mama ta m-a trimis să te iau.', 410, 160, '#fecaca', 19),
  et('x3', 'Nu plec. Mă îndepărtez.', 410, 250, '#bbf7d0', 20),
  et('x4', 'Spun unui adult de încredere.', 410, 315, '#bbf7d0', 20),
];
const PAROLA = [
  { k: 'cheie', e: '🔑', x: 312, y: 120, m: 110 },
  et('pf', 'Parola familiei: o știm doar noi.', 312, 250, '#fde68a', 22),
  et('pf2', 'Nu știe parola? Nu plec cu el.', 312, 320, '#bbf7d0', 20),
];
const NET = [
  { k: 'laptop', e: '💻', x: 312, y: 95, m: 100 },
  ...randCuv([['d1n', 'numele întreg'], ['d2n', 'adresa'], ['d3n', 'școala'], ['d4n', 'pozele']], 215, { m: 18, bg: '#fee2e2' }),
  et('dn5', 'rămân la mine', 312, 310, '#bbf7d0', 24),
];
const SECRETE = [
  et('su', '🎁 SURPRIZA', 165, 50, '#bbf7d0', 22),
  et('sa', '😟 SECRETUL CARE APASĂ', 459, 50, '#fecaca', 20),
  ...coloanaCuv([['u1', 'e veselă'], ['u2', 'se află curând'], ['u3', 'o păstrez']], 130, { m: 19, bg: '#f0fdf4' }, 70, 165),
  ...coloanaCuv([['v1', 'îmi face frică sau rău'], ['v2', 'cineva îmi cere să tac'], ['v3', 'îl spun unui adult']], 130, { m: 19, bg: '#fee2e2' }, 70, 459),
];
const MANA_GOALA = [{ k: 'mana', e: '✋', x: 312, y: 190, m: 190 }];
const MANA = [
  { k: 'mana', e: '✋', x: 312, y: 230, m: 150 },
  et('d_1', 'mama', 110, 190, '#bfdbfe', 18),
  et('d_2', 'bunicul', 180, 80, '#bfdbfe', 18),
  et('d_3', 'doamna învățătoare', 312, 40, '#bfdbfe', 18),
  et('d_4', 'antrenorul', 444, 80, '#bfdbfe', 18),
  et('d_5', 'mătușa', 514, 190, '#bfdbfe', 18),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre încredere. Încep cu o întâmplare de la ora de matematică.', s: { obiecte: [{ k: 'incr', e: '🤝', x: 312, y: 170, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Doamna învățătoare a întrebat cât fac șapte ori opt. Sara știa răspunsul, dar nu a ridicat mâna. S-a gândit: Dacă greșesc și râd toți de mine?', s: { obiecte: SARA } },
  { c: 'C', poza: 'gandeste', t: 'Și mie mi s-a întâmplat. Știam răspunsul, dar n-am îndrăznit să-l spun.' },
  { c: 'B', poza: 'arata', t: 'Sarei i-a lipsit puțină încredere în sine. Încrederea are două fețe: încrederea în sine și încrederea în ceilalți. Opusul lor se numește neîncredere.', s: { obiecte: FETE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Încrederea în sine înseamnă trei lucruri. Știi ce poți face. Crezi că poți învăța ce încă nu știi. Și încerci, chiar dacă nu-ți iese din prima.', s: { obiecte: SINE } },
  { c: 'B', poza: 'arata', t: 'Neîncrederea în sine sună altfel: Nu pot. Sigur greșesc. Nu mai încerc. Cine gândește așa renunță înainte să înceapă, ca Sara cu mâna ei.', s: { obiecte: NEINCREDERE } },
  { c: 'B', poza: 'arata', t: 'Te ajută un tabel cu două coloane. În stânga scrii ce știi deja, în dreapta ce înveți încă. Lucrurile din dreapta nu sunt rușini. Sunt doar drumuri pe care ești acum.', s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'În mintea noastră vorbesc parcă două voci. Una descurajează: O să râdă toți. Cealaltă încurajează: Pot să încerc. Vocea pe care o asculți mai des devine tot mai puternică.', s: { obiecte: GANDURI } },
  { c: 'B', q: { text: 'Care gând te încurajează înainte de un lucru greu?', var: ['pot să încerc', 'nu-mi iese niciodată', 'sigur greșesc'], corect: 'pot să încerc', bine: 'Bravo! Gândul acesta lasă ușa deschisă. Chiar dacă greșești, afli ceva nou.', rau: 'Niciodată și sigur greșesc sunt vorbele neîncrederii. Gândul care încurajează este: Pot să încerc.' }, s: { obiecte: cu(GANDURI, ['i1', 'i2', 'i3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum, a doua față: încrederea în ceilalți. Ai încredere într-o persoană când te poți baza pe ea. Afli asta din faptele ei, nu din vorbe frumoase.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Opusul este neîncrederea în ceilalți: să crezi că nimeni nu e bun și să nu primești ajutor de la nimeni. Așa rămâi {singur}, chiar lângă oameni care te-ar ajuta.', s: { obiecte: NEINCREDERE_ALTII } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un prieten mă minte o dată? Mai pot avea încredere în el?' },
  { c: 'B', poza: 'arata', t: 'Încrederea se clădește încet, ca un zid din cărămizi, și se strică repede. Dar se poate repara. Cine a greșit recunoaște, își cere iertare și apoi se ține de cuvânt, zi de zi.', s: { obiecte: ZID } },
  { c: 'B', q: { text: 'Ai spus o minciună unui prieten. Ce repară încrederea?', var: ['recunosc și îmi cer iertare', 'mă prefac că nimic', 'dau vina pe altul'], corect: 'recunosc și îmi cer iertare', bine: 'Corect! Apoi îți ții cuvântul, iar zidul încrederii se ridică din nou, cărămidă cu cărămidă.', rau: 'Prefăcătoria și vina aruncată pe altul strică și mai tare. Recunoști, îți ceri iertare și te ții de cuvânt.' }, s: { obiecte: cu(ZID, ['z1', 'z2', 'z3'], { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum exersăm împreună. Mâine citești cu voce tare un text în fața clasei, iar vocea îți tremură doar când te gândești. Ce ai putea face?', s: { obiecte: CITIT } },
  { c: 'C', poza: 'gandeste', t: 'Poate îi spun mamei că mă doare burta și rămân acasă.' },
  { c: 'B', poza: 'arata', t: 'Mulți copii se gândesc la asta. Doar că frica rămâne, iar data viitoare e și mai mare. Mai bine faci un plan: exersezi acasă, citești întâi bunicii, respiri adânc înainte.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'Ai greșit un cuvânt când citeai în fața clasei. Ce faci?', var: ['îl repet și continui', 'mă opresc și plec', 'nu mai citesc niciodată'], corect: 'îl repet și continui', bine: 'Exact! O greșeală mică nu strică tot textul. Colegii o uită repede, iar tu ții minte că ai reușit.', rau: 'Dacă te oprești sau renunți, frica crește. Repeți liniștit cuvântul și continui.' }, s: { obiecte: cu(PLAN, 'p4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Altă situație. Luca ți-a promis că îți aduce înapoi cartea împrumutată. A uitat. Ți-a promis din nou și a uitat iar.', s: { obiecte: LUCA } },
  { c: 'C', poza: 'gandeste', t: 'Atunci nu mai vorbesc cu el niciodată!' },
  { c: 'B', poza: 'arata', t: 'E firesc să te supere. Dar două uitări nu șterg o prietenie. Spune-i liniștit ce simți și roagă-l să-și noteze. Dacă de acum se ține de cuvânt, încrederea crește la loc.' },
  { c: 'B', q: { text: 'Ce îl ajută pe Luca să-ți câștige din nou încrederea?', var: ['să-și țină promisiunea', 'să promită și mai mult', 'să se supere pe tine'], corect: 'să-și țină promisiunea', bine: 'Corect! Încrederea se câștigă prin fapte, nu prin promisiuni noi.', rau: 'Promisiunile noi nu ajută dacă nu sunt ținute. Luca trebuie să-și țină promisiunea.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum câteva capcane. Prima: încrederea în sine nu înseamnă să crezi că poți orice. Cine coboară scările pe skateboard ca să se laude nu are încredere, ci se pune în pericol.', s: { obiecte: RISC } },
  { c: 'B', q: { text: 'Care este încredere în sine adevărată?', var: ['încerc și cer sfaturi', 'cred că știu tot', 'risc ca să mă laud'], corect: 'încerc și cer sfaturi', bine: 'Bravo! Cine are încredere în el învață și de la alții și nu se pune în pericol.', rau: 'Cine crede că știe tot nu mai învață, iar riscul nu arată curaj. Încerci și ceri sfaturi.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: necunoscuții prietenoși. Un adult pe care nu-l cunoști îți spune în parc: Mă ajuți să-mi caut cățelul? Sau: Mama ta m-a trimis să te iau. Oricât de drăguț ar părea, nu pleci cu el.', s: { obiecte: NECUNOSCUT } },
  { c: 'B', poza: 'arata', t: 'Te îndepărtezi și spui imediat unui adult de încredere. Un adult care are nevoie de ajutor cere de la alți adulți, nu de la copii. Multe familii au și o parolă secretă: cine nu o știe nu te ia de nicăieri.', s: { obiecte: PAROLA } },
  { c: 'B', poza: 'arata', t: 'La fel pe internet. Acolo nu știi cine scrie de fapt, chiar dacă spune că e un copil. Numele întreg, adresa, școala și pozele tale rămân la tine.', s: { obiecte: NET } },
  { c: 'B', q: { text: 'Un necunoscut te cheamă la mașina lui să vezi niște pisoi. Ce faci?', var: ['refuz și spun unui adult', 'merg doar puțin', 'îl întreb cum îl cheamă'], corect: 'refuz și spun unui adult', bine: 'Corect! Nu pleci cu necunoscuți, oricât de frumos ar suna. Spui imediat unui adult de încredere.', rau: 'Nici măcar puțin. Refuzi, te îndepărtezi și spui imediat unui adult de încredere.' }, s: { obiecte: cu(NECUNOSCUT, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: secretele. O surpriză e veselă și se află curând, ca un cadou pentru ziua mamei. Un secret care te apasă, îți face frică sau te face să te simți rău nu se păstrează.', s: { obiecte: SECRETE } },
  { c: 'B', poza: 'arata', t: 'Un astfel de secret îl spui unui adult de încredere, chiar dacă cineva ți-a cerut să taci. Asta nu înseamnă să pârăști. Înseamnă să ceri ajutor.', s: { obiecte: cu(SECRETE, 'v3', { lumina: true }) } },
  { c: 'B', q: { text: 'Care secret trebuie spus unui adult de încredere?', var: ['unul care mă apasă', 'surpriza pentru mama', 'cadoul pentru bunica'], corect: 'unul care mă apasă', bine: 'Exact! Surprizele vesele le păstrăm. Secretele care apasă le spunem unui adult de încredere.', rau: 'Surprizele vesele se află oricum curând. Secretul care te apasă se spune unui adult de încredere.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. Gândește-te la palma ta. Pe fiecare deget pune un adult de încredere. Dacă unul nu are timp să te asculte, mergi la următorul. Pe cine pui?', s: { obiecte: MANA_GOALA } },
  { c: 'C', poza: 'bucuros', t: 'Pun pe degete: mama, bunicul, doamna învățătoare, antrenorul de înot și mătușa mea.', s: { obiecte: MANA } },
  { c: 'B', q: { text: 'Un elev mai mare îi ia gustarea lui Andrei și îi spune: Dacă spui cuiva, o pățești. Ce face Andrei?', var: ['spune unui adult de încredere', 'tace și îi dă gustarea', 'îl lovește'], corect: 'spune unui adult de încredere', bine: 'Corect! Amenințarea arată că trebuie să afle un adult. Andrei nu e vinovat și nu trebuie să rezolve singur totul.', rau: 'Când cineva te amenință ca să taci, e cu atât mai important să spui. Andrei merge la un adult de încredere.' }, s: { obiecte: MANA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cele două fețe ale încrederii.', s: { obiecte: [], card: { titlu: '⭐ Încrederea', randuri: ['Știu ce pot și învăț ce încă nu știu.', 'Gândul care încurajează mă ajută să încerc.', 'Încrederea altora se câștigă și se repară prin fapte.', 'Nu plec cu necunoscuți și nu le dau datele mele.', 'Secretele care mă apasă le spun unui adult de încredere.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Încrederea în sine vine din ce știm și din curajul de a învăța. Încrederea altora se câștigă prin fapte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește opusul încrederii în sine?', null, 'neîncrederea în sine', ['modestia', 'curajul'], 'Opusul încrederii este neîncrederea: Nu pot, sigur greșesc.'),
    b('Ce gând te încurajează înainte de un concurs?', null, 'pot să încerc', ['sigur pierd', 'nu are rost']),
    b('Ai încredere într-un prieten care...', null, 'se ține de cuvânt', ['uită mereu promisiunile', 'râde când greșești']),
    // mediu
    e('Ce poți păstra secret?', null, 'o surpriză pentru mama', ['o amenințare', 'un secret care mă apasă'], 'Surprizele vesele se păstrează. Secretele care te apasă se spun unui adult de încredere.'),
    e('Cineva dintr-un joc online îți cere poze și adresa. Ce faci?', null, 'refuz și spun părinților', ['îi trimit poze', 'îi dau doar adresa'], 'Pe internet nu știi cine scrie de fapt. Datele și pozele tale rămân la tine.'),
    e('Ai mințit un prieten. Ce reface încrederea?', null, 'recunosc și îmi țin cuvântul', ['tac și aștept', 'mai spun o minciună'], 'Încrederea se repară prin fapte: recunoști, îți ceri iertare și te ții de cuvânt.'),
    // de gândire
    e('Un adult necunoscut spune că l-a trimis mama ta, dar nu știe parola familiei. Ce faci?', null, 'nu plec și cer ajutor', ['plec cu el', 'îi spun eu parola'], 'Fără parolă nu pleci. Mergi la un adult de încredere sau suni acasă.'),
    e('Bianca crede că toți vor s-o păcălească și refuză orice ajutor. Ce îi lipsește?', null, 'încrederea în ceilalți', ['încrederea în sine', 'răbdarea'], 'Cine crede că nimeni nu e bun are neîncredere în ceilalți și rămâne fără ajutor.'),
  ];
}
