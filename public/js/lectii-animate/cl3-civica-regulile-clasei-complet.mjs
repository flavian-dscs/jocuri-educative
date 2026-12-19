// Educație civică, clasa a III-a (varianta Completă): Regulile grupului: drepturi și îndatoriri. Regulamentul clasei –
// grupul și membrii lui; regula (o înțelegere la fel pentru toți); reguli scrise și nescrise; dreptul și îndatorirea,
// în perechi; dreptul meu se oprește unde începe dreptul altuia; reguli hotărâte prin vot și reguli de siguranță, care
// nu se votează; exersăm: scriem regulile mingii clasei (patru semne ale unei reguli bune), votul, majoritatea, regula
// adoptată, ideile celor care pierd la vot; capcanele: regula doar pentru alții, consecința care umilește în loc să
// repare, „nu mă vede nimeni”; aplicăm: consiliul familiei. Întâmplare originală: „Mingea clasei”, de Bali. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-regulile-clasei-complet', baza: 'cl3-civica-regulile-clasei', titlu: 'Regulile grupului: drepturi și îndatoriri', icon: '📜', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-reguli-drepturi-indatoriri'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const MINGE = [
  { k: 'minge', e: '⚽', l: 'mingea clasei', x: 120, y: 170, m: 110 },
  et('z1', 'Luni: o țin mereu aceiași copii.', 410, 80, '#fecaca', 19),
  et('z2', 'Marți: ceilalți se ceartă pe ea.', 410, 160, '#fecaca', 19),
  et('z3', 'Vineri: rămâne în curte, în ploaie.', 410, 240, '#fecaca', 19),
  et('z4', 'Nicio regulă.', 410, 320, '#f8fafc', 20),
];
const GRUP = [
  et('gd', 'Grupul: oameni care fac ceva împreună', 312, 45, '#bfdbfe', 22),
  ...rand([['fam', '🏠', 'familia'], ['clasa', '🏫', 'clasa'], ['echipa', '🏀', 'echipa'], ['joaca', '🧒', 'grupul de joacă']], 170, { m: 80 }),
  et('mb', 'Fiecare om din grup este un membru.', 312, 320, '#f8fafc', 20),
];
const REGULA = [
  { k: 'sul', e: '📜', x: 312, y: 115, m: 120 },
  et('rd1', 'Regula: o înțelegere despre cum ne purtăm,', 312, 255, '#fde68a', 20),
  et('rd2', 'la fel pentru toți membrii grupului.', 312, 320, '#fde68a', 20),
];
const SCRISE = [
  et('ts', 'Reguli scrise', 165, 50, '#bfdbfe', 22),
  et('tn', 'Reguli nescrise', 459, 50, '#bbf7d0', 22),
  ...coloanaCuv([['s1', '📘 regulamentul școlii'], ['s2', '🎲 regulile jocului'], ['s3', '🚦 regulile de circulație']], 135, { m: 17, bg: '#eff6ff' }, 80, 165),
  ...coloanaCuv([['n1', '👋 salutăm'], ['n2', '🚪 ținem ușa'], ['n3', '🍽️ nu vorbim cu gura plină']], 135, { m: 17, bg: '#f0fdf4' }, 80, 459),
];
const DI = [
  et('dt', 'DREPTUL', 165, 55, '#bfdbfe', 26),
  et('it', 'ÎNDATORIREA', 459, 55, '#fde68a', 26),
  et('dx', 'ce mi se cuvine', 165, 140, '#eff6ff', 19),
  et('dx2', 'ce pot cere', 165, 200, '#eff6ff', 19),
  et('ix', 'ce trebuie să fac eu,', 459, 140, '#fefce8', 19),
  et('ix2', 'pentru mine și pentru alții', 459, 200, '#fefce8', 17),
  { k: 'leg', w: '⇄', m: 50, x: 312, y: 170 },
];
const PERECHE = [
  { k: 'minge', e: '⚽', x: 312, y: 80, m: 90 },
  et('pd', 'Dreptul: mă joc cu mingea clasei.', 312, 190, '#bfdbfe', 21),
  { k: 'leg', w: '⇅', m: 40, x: 312, y: 245 },
  et('pi', 'Îndatorirea: o dau mai departe și o aduc înapoi.', 312, 300, '#fde68a', 19),
];
const LIMITA = [
  { k: 'casti', e: '🎧', l: 'dreptul meu: ascult muzică', x: 160, y: 120, m: 100 },
  { k: 'carte', e: '📚', l: 'dreptul ei: liniște la învățat', x: 464, y: 120, m: 100 },
  et('lim', 'Dreptul meu se oprește unde începe dreptul altuia.', 312, 285, '#fde68a', 18),
  et('sol', 'Soluția: îmi pun căștile.', 312, 345, '#bbf7d0', 20),
];
const CINE = [
  et('cv', '🗳️ Le votăm noi', 165, 50, '#bbf7d0', 22),
  et('cs', '🛡️ Reguli de siguranță', 459, 50, '#fecaca', 21),
  ...coloanaCuv([['v1', 'ce joc alegem în pauză'], ['v2', 'cine udă florile'], ['v3', 'cum folosim mingea']], 135, { m: 17, bg: '#f0fdf4' }, 80, 165),
  ...coloanaCuv([['y1', 'nu alergăm pe scări'], ['y2', 'nu ne aplecăm pe geam'], ['y3', 'traversăm pe trecere']], 135, { m: 17, bg: '#fee2e2' }, 80, 459),
];
const FOAIE = [
  et('rm', 'REGULILE MINGII', 312, 45, '#fde68a', 26),
  { k: 'minge', e: '⚽', x: 312, y: 180, m: 100 },
];
const SEMNE = [
  et('st', 'O regulă bună:', 312, 45, '#bbf7d0', 24),
  ...coloanaCuv([['b1', '👥 e pentru toți'], ['b2', '🔎 e clară, o înțelege oricine'], ['b3', '✅ spune ce facem'], ['b4', '💪 se poate respecta']], 115, { m: 21, bg: '#f0fdf4' }, 68),
];
const REGULI_MINGE = [
  et('rm', 'REGULILE MINGII', 312, 45, '#fde68a', 26),
  ...coloanaCuv([['r1', 'Fiecare rând de bănci are mingea într-o zi.'], ['r2', 'Cine are mingea o aduce în clasă după pauză.'], ['r3', 'Facem echipele așa încât să joace toți.']], 130, { m: 19, bg: '#fefce8' }, 80),
];
const VOT = [
  { k: 'urna', e: '🗳️', x: 312, y: 90, m: 100 },
  et('vp', 'pentru: 19', 165, 210, '#bbf7d0', 26),
  et('vi', 'împotrivă: 6', 459, 210, '#fecaca', 26),
  et('vt', 'total: 25 de elevi', 312, 290, '#f8fafc', 22),
  et('va', 'Regulile sunt adoptate.', 312, 350, '#fde68a', 22),
];
const PAUZA = rand([['minge', '⚽', 'mingea'], ['coarda', '🪢', 'coarda'], ['toti', '🧒', 'loc pentru toți']], 170, { m: 100 });
const NORA = [
  { k: 'nora', e: '👧', l: 'Nora', x: 130, y: 160, m: 110 },
  et('n1', 'Luni a propus: Vorbim pe rând.', 410, 90, '#bbf7d0', 19),
  et('n2', 'Marți: vorbea peste toți.', 410, 170, '#fecaca', 19),
  et('n3', 'Regula e și pentru ea.', 410, 260, '#fde68a', 21),
];
const CONSECINTE = [
  et('ct', 'Dragoș a uitat mingea în ploaie.', 312, 45, '#bfdbfe', 22),
  et('c1', 'Să nu se mai joace o lună!', 312, 125, '#fee2e2', 20),
  et('c2', 'Să râdem de el!', 312, 190, '#fee2e2', 20),
];
const CONSECINTA_BUNA = [
  ...cu(CONSECINTE, ['c1', 'c2'], { tai: true }),
  et('c3', 'Șterge mingea, o pune la uscat', 312, 270, '#bbf7d0', 20),
  et('c4', 'și o aduce el în clasă o săptămână.', 312, 330, '#bbf7d0', 20),
];
const NIMENI = [
  { k: 'raft', e: '📚', l: 'colțul de lectură', x: 312, y: 110, m: 110 },
  et('nm', 'Nu mă vede nimeni, deci nu contează?', 312, 255, '#fecaca', 20),
  et('nm2', 'Regula e pentru cei cu care trăim.', 312, 320, '#bbf7d0', 20),
];
const FAMILIE = [
  { k: 'tableta', e: '📱', l: 'Emil și Rebeca se ceartă', x: 312, y: 110, m: 110 },
  et('cf', 'Consiliul familiei:', 312, 250, '#bfdbfe', 22),
  et('cf2', 'toți la masă, fiecare spune ce îl supără.', 312, 315, '#eff6ff', 19),
];
const FRIGIDER = [
  et('ft', 'Regulile noastre', 312, 45, '#fde68a', 24),
  ...coloanaCuv([['f1', '📱 Tableta: o zi Emil, o zi Rebeca.'], ['f2', '📝 Întâi temele, apoi ecranele.'], ['f3', '🍳 Cine gătește nu spală vasele.']], 130, { m: 20, bg: '#fefce8' }, 80),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre regulile unui grup, despre drepturi și îndatoriri și despre cum se scrie un regulament. Încep cu o minge.', s: { obiecte: [{ k: 'minge', e: '⚽', x: 312, y: 170, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Clasa a treia B a primit de la școală o minge nouă, pentru pauze. Luni au ținut-o mereu aceiași copii. Marți, ceilalți s-au certat pe ea. Vineri, a rămas uitată în curte, în ploaie.', s: { obiecte: MINGE } },
  { c: 'C', poza: 'gandeste', t: 'Nu e corect! Mingea e a întregii clase. Ar trebui să vină rândul fiecăruia.' },
  { c: 'B', poza: 'bucuros', t: 'Tocmai ai spus o regulă! Azi aflăm ce este o regulă, ce sunt drepturile și îndatoririle și cum își scrie o clasă regulamentul, ca mingea să fie a tuturor.', s: { obiecte: cu(MINGE, 'z4', { w: 'Rândul fiecăruia?', bg: '#bbf7d0', lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, două cuvinte. Un grup înseamnă mai mulți oameni care fac ceva împreună: familia, clasa, echipa, grupul de joacă. Fiecare om din grup este un membru al grupului.', s: { obiecte: GRUP } },
  { c: 'B', poza: 'arata', t: 'O regulă este o înțelegere despre cum ne purtăm, care e la fel pentru toți membrii grupului. Fără reguli, ca la mingea clasei, câștigă cel mai rapid sau cel mai gălăgios.', s: { obiecte: REGULA } },
  { c: 'B', poza: 'arata', t: 'Unele reguli sunt scrise: regulamentul școlii, regulile unui joc, regulile de circulație. Altele sunt nescrise. Nu le găsești pe hârtie, dar le știm toți: salutăm, ținem ușa, nu vorbim cu gura plină.', s: { obiecte: SCRISE } },
  { c: 'B', q: { text: 'Care este o regulă nescrisă?', var: ['salutăm când intrăm', 'regulile de pe cutie', 'regulamentul școlii'], corect: 'salutăm când intrăm', bine: 'Corect! Nimeni nu a scris-o pe o hârtie, dar o respectăm cu toții.', rau: 'Regulile de pe cutie și regulamentul școlii sunt scrise. Salutul e o regulă nescrisă: o știm, deși nu e pe hârtie.' }, s: { obiecte: cu(SCRISE, 'n1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare membru al grupului are drepturi și îndatoriri. Dreptul este ceea ce ți se cuvine, ce poți cere. Îndatorirea este ceea ce trebuie să faci tu, pentru tine și pentru ceilalți.', s: { obiecte: DI } },
  { c: 'B', poza: 'arata', t: 'Gândește-te la mingea clasei. Fiecare copil are dreptul să se joace cu ea. De aici vine și o îndatorire: s-o dai mai departe la timp și s-o aduci înapoi. Dreptul și îndatorirea merg mereu împreună.', s: { obiecte: PERECHE } },
  { c: 'B', q: { text: 'Ai dreptul să folosești cărțile din colțul de lectură. Care e îndatorirea pereche?', var: ['le pun la loc', 'le iau acasă', 'le citesc primul'], corect: 'le pun la loc', bine: 'Bravo! Dacă le pui la loc, și următorul cititor se poate bucura de ele.', rau: 'Fiecare drept vine cu o îndatorire. Cărțile sunt ale tuturor, deci le pui la loc pentru următorul cititor.' } },
  { c: 'B', poza: 'arata', t: 'Mai e ceva important: dreptul meu se oprește acolo unde începe dreptul altuia. Ai dreptul să asculți muzică. Dar dacă sora ta învață pentru un test, ea are dreptul la liniște. Atunci îți pui căștile.', s: { obiecte: LIMITA } },
  { c: 'B', poza: 'arata', t: 'Cine face regulile? Și copiii, și adulții. Multe reguli ale clasei le hotărâm împreună, prin vot. Regulile de siguranță le stabilesc adulții și nu se votează, pentru că ne apără de accidente.', s: { obiecte: CINE } },
  { c: 'B', q: { text: 'Care regulă nu se pune la vot?', var: ['nu alergăm pe scări', 'ce joc alegem', 'cine udă florile'], corect: 'nu alergăm pe scări', bine: 'Corect! E o regulă de siguranță. Ne apără de accidente, așa că o respectăm fără vot.', rau: 'Jocul din pauză și cine udă florile le putem hotărî prin vot. Regula cu scările ne apără de accidente, deci nu se votează.' }, s: { obiecte: cu(CINE, 'y1', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum scriem împreună regulile mingii, pentru clasa a treia B. Propune tu prima regulă.', s: { obiecte: FOAIE } },
  { c: 'C', poza: 'gandeste', t: 'Cei care au ținut mingea luni să nu mai aibă voie la ea!' },
  { c: 'B', poza: 'arata', t: 'Înțeleg de ce te-ai gândit la asta. Dar o regulă e pentru toți membrii grupului, nu împotriva câtorva. Și nici n-ar fi corect ca ei să nu se mai joace deloc.' },
  { c: 'B', poza: 'arata', t: 'O regulă bună are patru semne. E pentru toți. E clară, ca s-o înțeleagă oricine. Spune ce facem, nu doar ce e interzis. Și se poate respecta.', s: { obiecte: SEMNE } },
  { c: 'C', poza: 'gandeste', t: 'Atunci așa: fiecare rând de bănci are mingea într-o zi a săptămânii.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! E pentru toți, e clară și se poate respecta. Mai adăugăm două: cine are mingea o aduce în clasă după pauză, iar echipele se fac așa încât să joace toți cei care vor.', s: { obiecte: REGULI_MINGE } },
  { c: 'B', q: { text: 'Care regulă este bine scrisă?', var: ['închidem ușa încet', 'nu mai trântiți!', 'Ovidiu nu trântește ușa'], corect: 'închidem ușa încet', bine: 'Bravo! E pentru toți, e clară și spune ce facem.', rau: 'Nu mai trântiți spune doar ce e interzis, iar o regulă cu numele lui Ovidiu nu e pentru toți. Bine scrisă este: Închidem ușa încet.' }, s: { obiecte: cu(SEMNE, ['b1', 'b3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi clasa a votat. Pentru regulile mingii au ridicat mâna nouăsprezece copii, împotrivă au fost șase. A hotărât majoritatea, adică cei mai mulți. Regulile au fost adoptate, adică au intrat în regulament.', s: { obiecte: VOT } },
  { c: 'B', q: { text: 'La alt vot, zece copii sunt pentru și cincisprezece împotrivă. Ce se întâmplă cu regula?', var: ['nu este adoptată', 'este adoptată', 'hotărăște cine strigă'], corect: 'nu este adoptată', bine: 'Corect! Cei mai mulți au fost împotrivă, deci majoritatea a respins regula.', rau: 'Cincisprezece e mai mult decât zece. Majoritatea a fost împotrivă, așa că regula nu este adoptată.' } },
  { c: 'B', poza: 'arata', t: 'Cei care pierd la vot respectă și ei regula. Dar ideile lor contează. Iris a spus că ea nu joacă fotbal. Clasa a cerut atunci școlii și o coardă, ca pauza să fie a tuturor.', s: { obiecte: PAUZA } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: regula e doar pentru alții. Nora a propus regula Vorbim pe rând. A doua zi, la discuția despre excursie, a vorbit peste toți. O regulă e și pentru cine a propus-o, și pentru prietenii noștri.', s: { obiecte: NORA } },
  { c: 'B', q: { text: 'Prietenul tău cel mai bun nu-și așteaptă rândul la tobogan. Ce e corect?', var: ['și el respectă regula', 'el are voie', 'nu zic nimic'], corect: 'și el respectă regula', bine: 'Exact! Îi spui prietenos să aștepte. O regulă nu face excepții pentru prieteni.', rau: 'O regulă e pentru toți membrii grupului, și pentru prietenii noștri. Îi spui prietenos să-și aștepte rândul.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că o consecință înseamnă să-l faci pe cineva să sufere. Dragoș a uitat mingea în ploaie. Câțiva colegi au strigat: Să nu se mai joace o lună! Să râdem de el!', s: { obiecte: CONSECINTE } },
  { c: 'B', poza: 'arata', t: 'O consecință bună e legată de greșeală și o repară. Dragoș a șters mingea, a pus-o la uscat și s-a oferit s-o aducă el în clasă o săptămână. A învățat ceva și nu a fost umilit.', s: { obiecte: CONSECINTA_BUNA } },
  { c: 'B', q: { text: 'Cineva a rupt din greșeală o pagină din cartea clasei. Ce consecință e potrivită?', var: ['lipește pagina', 'stă la colț', 'nu mai citește'], corect: 'lipește pagina', bine: 'Corect! Consecința repară exact ce s-a stricat.', rau: 'Statul la colț sau interdicția nu repară cartea. Potrivit este să lipească pagina, cu grijă.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: dacă nu mă vede nimeni, regula nu contează. Dar regulile nu sunt pentru cel care ne supraveghează, ci pentru cei cu care trăim. Cartea pusă la loc îl ajută pe următorul cititor, chiar dacă nu te-a văzut nimeni.', s: { obiecte: NIMENI } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm acasă. Emil și sora lui, Rebeca, se certau în fiecare seară pe tabletă. Duminică, familia a ținut un consiliu al familiei: toți la masă, fiecare spune ce îl supără, apoi caută împreună reguli.', s: { obiecte: FAMILIE } },
  { c: 'B', poza: 'arata', t: 'Iată regulile lor, lipite pe frigider. Ultima a propus-o Emil: cine gătește nu spală vasele, ca munca să fie împărțită corect. Și acasă, fiecare drept vine cu o îndatorire.', s: { obiecte: FRIGIDER } },
  { c: 'B', q: { text: 'Ce a fost bine la consiliul familiei lui Emil?', var: ['toți au fost ascultați', 'a hotărât doar Emil', 'n-au scris nimic'], corect: 'toți au fost ascultați', bine: 'Corect! Când fiecare e ascultat, regulile par corecte tuturor și sunt respectate mai ușor.', rau: 'La consiliul familiei, fiecare a spus ce îl supără, iar regulile au fost căutate împreună. Toți au fost ascultați.' } },
  { c: 'C', poza: 'bucuros', t: 'Mâine propun la clasă regulile mingii. Și acasă vreau și eu un consiliu al familiei!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată pe scurt ce am aflat despre regulile grupului.', s: { obiecte: [], card: { titlu: '⭐ Regulile grupului', randuri: ['Regula este o înțelegere la fel pentru toți membrii grupului.', 'Fiecare drept vine cu o îndatorire.', 'Dreptul meu se oprește unde începe dreptul altuia.', 'O regulă bună e clară, e pentru toți și spune ce facem.', 'Regulamentul se votează, iar cine greșește repară.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Regula e la fel pentru toți. Fiecare drept vine cu o îndatorire, iar regulamentul îl facem împreună, prin vot.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce este o regulă?', null, 'o înțelegere pentru toți', ['o pedeapsă', 'o dorință a mea'], 'O regulă este o înțelegere despre cum ne purtăm, la fel pentru toți membrii grupului.'),
    b('Ai dreptul să te joci cu mingea clasei. Ce îndatorire ai?', null, 'o aduc înapoi', ['o iau acasă', 'o țin doar eu']),
    b('Care este o regulă nescrisă?', null, 'mulțumim când primim', ['regulile de circulație', 'regulamentul școlii'], 'Regulile nescrise nu sunt pe hârtie, dar le știm toți: salutăm, mulțumim, ținem ușa.'),
    // mediu
    e('La vot, optsprezece copii sunt pentru și șapte împotrivă. Regula...', null, 'este adoptată', ['nu este adoptată', 'se votează iar'], 'Hotărăște majoritatea, adică cei mai mulți. Optsprezece e mai mult decât șapte.'),
    e('Care regulă este bine scrisă?', null, 'ne spălăm pe mâini', ['nu fiți murdari!', 'Ilie să se spele'], 'O regulă bună e pentru toți, e clară și spune ce facem.'),
    e('Fratele tău doarme, iar tu vrei să te uiți la desene. Ce faci?', null, 'dau sonorul încet', ['dau sonorul tare', 'îl trezesc'], 'Dreptul meu se oprește unde începe dreptul altuia. Fratele are dreptul să se odihnească.'),
    // de gândire
    e('Un coleg spune: Nu m-a văzut nimeni, deci n-am încălcat regula. Ce îi răspunzi?', null, 'regula contează oricând', ['are dreptate', 'să se ascundă'], 'Regulile nu sunt pentru cel care ne supraveghează, ci pentru cei cu care trăim.'),
    e('Ai vărsat apă pe jocul de societate al clasei. Ce consecință e potrivită?', null, 'îl șterg și-l usuc', ['nu mai joc niciodată', 'dau vina pe altul'], 'O consecință bună e legată de greșeală și repară ce s-a stricat.'),
  ];
}
