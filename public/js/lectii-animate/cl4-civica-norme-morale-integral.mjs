// Educație civică, clasa a IV-a (varianta Integrală): Normele morale — exemple și rolul lor; toată lecția de la școală,
// spusă concis. Regulile sunt peste tot. Ce știm deja: valorile morale; norma arată cum trăim o valoare. Ce sunt normele
// morale: norma = regulă de purtare; normele morale = reguli despre bine și rău, de obicei nescrise, transmise din
// generație în generație, respectate din conștiință; ce urmează când le încalci (părere de rău, dezaprobare, pierderea
// încrederii). Feluri de reguli: ale jocului, regulamentul școlii, legile, normele de politețe, normele morale; unele
// norme morale sunt și legi. Exemple de norme și valorile pe care se sprijină; proverbele. Rolul normelor. Exersăm:
// sortăm reguli; capcane: „ca să nu fiu certat”, „o promisiune mică”, „nu scrie nicăieri”, „doar pentru copii”;
// aplicăm: de unde învățăm normele, afișul clasei. Întâmplare originală: „Promisiunea Marei”.
// Varianta De bază: cl4-civica-norme-morale. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-norme-morale-integral', baza: 'cl4-civica-norme-morale', titlu: 'Normele morale: exemple și rolul lor', icon: '🧭', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-norme-morale'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce sunt normele morale', 'Feluri de reguli', 'Exemple de norme morale', 'Rolul normelor morale', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri

// Pornim
const PESTE_TOT = [ob('p1', '⚽', 'în joc', 90, 150, 76), ob('p2', '🚦', 'pe stradă', 240, 150, 76), ob('p3', '🏫', 'la școală', 390, 150, 76), ob('p4', '🏠', 'în familie', 540, 150, 76), et('p5', 'Regulile sunt peste tot.', 312, 290, '#fde68a', 24)];
const MARA = [ob('mara', '👧', 'Mara', 130, 150, 100), ob('dinu', '🏊', 'Dinu, la înot', 312, 150, 80), ob('ing', '🍦', 'prietenele o cheamă', 494, 150, 80)];

// Ce știm deja
const VALORI = [
  et('v0', 'VALORI MORALE: ce prețuim', 312, 40, '#fffbea', 22),
  et('v1', 'binele', 160, 110, '#dcfce7', 22), et('v2', 'cinstea', 464, 110, '#dcfce7', 22),
  et('v3', 'respectul', 160, 175, '#dcfce7', 22), et('v4', 'responsabilitatea', 464, 175, '#dcfce7', 22),
  et('v5', 'solidaritatea', 312, 240, '#dcfce7', 22),
  et('v6', 'valoarea: cinstea ➜ norma: spun adevărul', 312, 315, '#fde68a', 19),
];

// Ce sunt normele morale
const DEF = [
  et('d1', 'NORMA = o regulă de purtare', 312, 50, '#fde68a', 24),
  et('d2', 'NORMELE MORALE: reguli despre', 312, 125, '#bbf7d0', 22),
  et('d3', 'ce e bine și ce e rău', 312, 175, '#bbf7d0', 22),
  ob('d4', '🧭', 'le respect din conștiință', 312, 275, 70),
];
const GENERATII = [ob('g1', '👴', 'bunicii', 130, 140, 90), ob('g2', '👨‍👩‍👧', 'părinții', 312, 140, 90), ob('g3', '🧒', 'copiii', 494, 140, 90), et('g4', 'nescrise, dar știute de toți', 312, 280, '#fffbea', 21), { k: 'g5', w: '➜', m: 30, x: 221, y: 140, c: '#fde68a' }, { k: 'g6', w: '➜', m: 30, x: 403, y: 140, c: '#fde68a' }];
const URMARI = [ob('u1', '😔', 'părere de rău', 130, 140, 85), ob('u2', '🙁', 'dezaprobarea altora', 312, 140, 85), ob('u3', '💔', 'pierd încrederea', 494, 140, 85), et('u4', 'Încrederea pierdută se recâștigă greu.', 312, 290, '#fde68a', 20)];

// Feluri de reguli
const FELURI = [
  et('f1', '⚽ Regulile jocului: le stabilesc jucătorii.', 312, 50, '#e5e7eb', 19),
  et('f2', '🏫 Regulamentul școlii: scris de școală.', 312, 110, '#fffbea', 19),
  et('f3', '⚖️ Legile: scrise de stat, pentru toți.', 312, 170, '#bfdbfe', 19),
  et('f4', '👋 Normele de politețe: salut, te rog, mulțumesc.', 312, 230, '#fde68a', 18),
  et('f5', '🧭 Normele morale: binele și răul, în conștiință.', 312, 290, '#bbf7d0', 18),
];
const POLITETE = [ob('o1', '👋', 'Bună ziua!', 110, 140, 76), ob('o2', '🙏', 'Te rog!', 260, 140, 76), ob('o3', '💐', 'Mulțumesc!', 390, 140, 76), ob('o4', '😔', 'Scuze!', 524, 140, 76), et('o5', 'Politețea arată respect față de ceilalți.', 312, 290, '#fde68a', 20)];
const LEGE = [et('m', '🧭 normă morală', 170, 120, '#bbf7d0', 22), et('l', '⚖️ lege', 454, 120, '#bfdbfe', 22), et('am', 'Nu lua ce nu e al tău.', 312, 230, '#fde68a', 24), et('fu', 'Furtul e greșit și e oprit prin lege.', 312, 300, '#fffbea', 19)];

// Exemple de norme morale
const NORME = [
  et('n1', '🗣️ Spun adevărul.', 312, 45, '#dcfce7', 21), et('n2', '🤞 Îmi țin promisiunea.', 312, 105, '#dcfce7', 21),
  et('n3', '✋ Nu iau ce nu e al meu.', 312, 165, '#dcfce7', 21), et('n4', '🤲 Îl ajut pe cel aflat în nevoie.', 312, 225, '#dcfce7', 21),
  et('n5', '👵 Îi respect pe cei în vârstă.', 312, 285, '#dcfce7', 21),
];
const NORME2 = [
  et('m1', '🚫 Nu jignesc și nu râd de necazul altuia.', 312, 60, '#dcfce7', 20), et('m2', '🙏 Îmi cer iertare când greșesc.', 312, 130, '#dcfce7', 20),
  et('m3', '💐 Mulțumesc pentru ajutor.', 312, 200, '#dcfce7', 20), et('m4', '📚 Am grijă de lucrurile altora.', 312, 270, '#dcfce7', 20),
];
const VAL_NORME = [
  et('w1', 'cinste ➜ spun adevărul', 312, 60, '#dcfce7', 21), et('w2', 'respect ➜ nu jignesc', 312, 130, '#dcfce7', 21),
  et('w3', 'responsabilitate ➜ îmi țin promisiunea', 312, 200, '#dcfce7', 20), et('w4', 'solidaritate ➜ ajut pe cel în nevoie', 312, 270, '#dcfce7', 20),
];
const PROVERBE = [et('p1', 'Ce ție nu-ți place, altuia nu-i face.', 312, 110, '#fde68a', 23), et('p2', 'Vorba dulce mult aduce.', 312, 210, '#fde68a', 23)];

// Rolul normelor morale
const ROL = [
  et('r1', '⚖️ ne arată binele și răul', 312, 45, '#bbf7d0', 21), et('r2', '🏘️ trăim bine împreună', 312, 105, '#bbf7d0', 21),
  et('r3', '🤝 avem încredere unii în alții', 312, 165, '#bbf7d0', 21), et('r4', '🛡️ îi apără pe cei mai slabi', 312, 225, '#bbf7d0', 21),
  et('r5', '🌱 devenim oameni mai buni', 312, 285, '#bbf7d0', 21),
];
const FINALUL = [ob('mara', '👧', 'Mara', 220, 150, 100), ob('dinu', '🧒', 'Dinu', 400, 150, 100), ob('inima', '🤝', 'încredere', 312, 290, 60)];

// Exersăm și Capcane
const SORTARE = [
  et('s1', 'La semafor roșu, pietonii așteaptă.', 312, 70, '#fffbea', 20),
  et('s2', 'Nu râd de cineva care a greșit.', 312, 145, '#fffbea', 20),
  et('s3', 'La șah, calul sare în formă de L.', 312, 220, '#fffbea', 20),
  et('s4', 'Îi mulțumesc celui care m-a ajutat.', 312, 295, '#fffbea', 20),
];
const SORT_REZ = SORTARE.map((o) => ({ ...o, bg: { s1: '#bfdbfe', s2: '#bbf7d0', s3: '#e5e7eb', s4: '#bbf7d0' }[o.k] }));
const CAPCANA = (k, rau, e, bine) => [et(k, rau, 312, 100, '#fee2e2', 26), ob(k + 'b', e, bine, 312, 240, 70)];

// Aplicăm
const SURSE = [ob('s1', '👨‍👩‍👧', 'familia', 90, 150, 76), ob('s2', '🏫', 'școala', 240, 150, 76), ob('s3', '📚', 'cărțile, poveștile', 390, 150, 76), ob('s4', '💬', 'proverbele', 540, 150, 76), et('s5', 'și exemplul oamenilor pe care îi admirăm', 312, 290, '#fffbea', 19)];
const AFIS = [et('a0', '📜 Normele clasei noastre', 312, 50, '#fde68a', 24), et('a1', 'Spunem adevărul.', 312, 130, '#fffbea', 21), et('a2', 'Nu râdem de greșeli.', 312, 195, '#fffbea', 21), et('a3', 'Ne ținem promisiunile.', 312, 260, '#fffbea', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi parcurgem toată lecția despre normele morale: ce sunt, cum se deosebesc de alte reguli, ce exemple știm și de ce avem nevoie de ele.', s: { obiecte: [ob('b', '🧭', 'normele morale', 312, 160, 140)] } },
  { c: 'B', poza: 'arata', t: 'Regulile sunt peste tot: în joc, pe stradă, la școală, în familie. Fără ele, un joc s-ar transforma în ceartă, iar strada ar fi periculoasă.', s: { obiecte: PESTE_TOT } },
  { c: 'B', poza: 'arata', t: 'Mara i-a promis fratelui ei mai mic, Dinu, că îl așteaptă după antrenamentul de înot, ca să meargă împreună acasă. Dar chiar atunci, prietenele ei au chemat-o la înghețată.', s: { obiecte: MARA } },
  { c: 'B', poza: 'arata', t: 'Nicio lege nu o obliga să aștepte. Nimeni nu i-ar fi dat o notă proastă. Totuși, Mara le-a spus prietenelor: Altă dată. I-am promis lui Dinu. Și a rămas.', s: { obiecte: cu(MARA, 'mara', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dacă nu scrie nicăieri, de ce a rămas? Cine i-a spus că trebuie?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Aflăm imediat. Întâi, ce știi deja. Ai învățat despre valorile morale: binele, cinstea, respectul, responsabilitatea, solidaritatea. Ele ne arată ce e bun și important în viață.', s: { obiecte: VALORI.slice(0, 6) } },
  { c: 'B', q: { text: 'Care dintre acestea este o valoare morală?', var: ['cinstea', 'viteza', 'bogăția'], corect: 'cinstea', bine: 'Corect! Cinstea este o valoare morală, ca respectul și responsabilitatea.', rau: 'Viteza și bogăția nu țin de bine și rău. Cinstea este o valoare morală.' }, s: { obiecte: cu(VALORI.slice(0, 6), 'v2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cum se vede o valoare în viața de zi cu zi? Prin reguli de purtare. Dacă prețuiesc cinstea, regula mea este: spun adevărul. Aceste reguli se numesc norme morale.', s: { obiecte: cu(VALORI, 'v6', { lumina: true }) } },

  // Ce sunt normele morale
  { cap: 2, c: 'B', poza: 'arata', t: 'O normă este o regulă de purtare: ne spune cum să ne comportăm. Normele morale sunt reguli despre ce e bine și ce e rău. Mara a respectat una dintre ele: îți ții promisiunea.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'De obicei, normele morale nu sunt scrise nicăieri. Le-am învățat de la părinți și bunici, iar ei, de la părinții lor. Așa trec de la o generație la alta și le cunoaștem cu toții.', s: { obiecte: GENERATII } },
  { c: 'B', poza: 'arata', t: 'Normele morale le respectăm din conștiință. Conștiința este vocea dinăuntrul nostru care ne spune ce e bine și ce e rău. Mara n-a rămas de frică, ci pentru că știa că așa e bine.', s: { obiecte: cu(DEF, 'd4', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce respectăm normele morale?', var: ['pentru că știm că așa e bine', 'doar de frica pedepsei', 'doar când ne vede cineva'], corect: 'pentru că știm că așa e bine', bine: 'Corect! Le respectăm din conștiință, chiar și când nu ne vede nimeni.', rau: 'Normele morale nu se respectă de frică sau doar când ne vede cineva. Le respectăm din conștiință, pentru că știm că așa e bine.' } },
  { c: 'B', q: { text: 'Ce este conștiința?', var: ['vocea dinăuntru care ne spune ce e bine și ce e rău', 'o regulă scrisă de școală', 'un fel de joc'], corect: 'vocea dinăuntru care ne spune ce e bine și ce e rău', bine: 'Bravo! Conștiința e cu noi mereu, oriunde am fi.', rau: 'Conștiința nu e scrisă pe hârtie. Este vocea dinăuntrul nostru care ne spune ce e bine și ce e rău.' }, s: { obiecte: cu(DEF, 'd4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ce se întâmplă când încalci o normă morală? Nu vine poliția. Dar simți părere de rău, ceilalți nu sunt de acord cu fapta ta și, mai ales, îți pierd încrederea.', s: { obiecte: URMARI } },
  { c: 'B', q: { text: 'Cineva nu-și ține niciodată promisiunile. Ce se întâmplă, cel mai probabil?', var: ['ceilalți nu mai au încredere în el', 'primește amendă de la poliție', 'nu se întâmplă nimic'], corect: 'ceilalți nu mai au încredere în el', bine: 'Corect! Pentru normele morale nu primești amendă, dar pierzi ceva prețios: încrederea.', rau: 'Poliția nu se ocupă de promisiuni, dar tot se întâmplă ceva: ceilalți nu mai au încredere în el.' }, s: { obiecte: cu(URMARI, 'u3', { lumina: true }) } },

  // Feluri de reguli
  { cap: 3, c: 'B', poza: 'arata', t: 'Există mai multe feluri de reguli. Regulile jocului le stabilesc jucătorii. Regulamentul școlii îl scrie școala. Legile le scrie statul, pentru toți oamenii din țară. Iar normele morale nu le scrie nimeni: le purtăm în conștiință.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Mai sunt și normele de politețe: salutăm, spunem te rog și mulțumesc, cerem scuze când deranjăm. Ele arată respectul nostru față de ceilalți.', s: { obiecte: POLITETE } },
  { c: 'B', poza: 'arata', t: 'Unele norme morale sunt atât de importante, încât au devenit și legi. Nu lua ce nu e al tău este o normă morală. Dar furtul este oprit și prin lege.', s: { obiecte: LEGE } },
  { c: 'B', q: { text: 'Ce deosebește normele morale de legi?', var: ['de obicei, nu sunt scrise', 'sunt doar pentru adulți', 'se schimbă în fiecare zi'], corect: 'de obicei, nu sunt scrise', bine: 'Corect! Legile sunt scrise de stat. Normele morale le purtăm în conștiință.', rau: 'Normele morale sunt pentru toți și nu se schimbă de azi pe mâine. Deosebirea este că, de obicei, nu sunt scrise.' }, s: { obiecte: cu(FELURI, ['f3', 'f5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care regulă este atât normă morală, cât și lege?', var: ['Nu lua ce nu e al tău.', 'Ridică mâna înainte să vorbești.', 'Mingea nu se ține în mână la fotbal.'], corect: 'Nu lua ce nu e al tău.', bine: 'Corect! Furtul e greșit după conștiință și e oprit și prin lege.', rau: 'Ridicatul mâinii e o regulă a clasei, iar mingea ține de joc. Nu lua ce nu e al tău este și normă morală, și lege.' }, s: { obiecte: LEGE } },

  // Exemple de norme morale
  { cap: 4, c: 'B', poza: 'arata', t: 'Iată câteva norme morale: spun adevărul, îmi țin promisiunea, nu iau ce nu e al meu, îl ajut pe cel aflat în nevoie, îi respect pe cei în vârstă.', s: { obiecte: NORME } },
  { c: 'B', poza: 'arata', t: 'Și altele: nu jignesc și nu râd de necazul altuia, îmi cer iertare când greșesc, mulțumesc pentru ajutor, am grijă de lucrurile altora ca de ale mele.', s: { obiecte: NORME2 } },
  { c: 'B', poza: 'arata', t: 'Fiecare normă se sprijină pe o valoare. Din cinste vine: spun adevărul. Din respect: nu jignesc. Din responsabilitate: îmi țin promisiunea. Din solidaritate: îl ajut pe cel aflat în nevoie.', s: { obiecte: VAL_NORME } },
  { c: 'B', poza: 'arata', t: 'Multe norme sunt păstrate în proverbe. Unul le cuprinde aproape pe toate: Ce ție nu-ți place, altuia nu-i face. Altul ne învață să vorbim frumos: Vorba dulce mult aduce.', s: { obiecte: PROVERBE } },
  { c: 'B', q: { text: 'Care dintre acestea este o normă morală?', var: ['Spune adevărul.', 'Pune sare în supă.', 'Joacă fotbal cu mingea rotundă.'], corect: 'Spune adevărul.', bine: 'Corect! Ne arată ce e bine. Celelalte sunt sfaturi de bucătărie sau reguli de joc.', rau: 'Sarea din supă și mingea rotundă nu țin de bine și rău. Norma morală este: spune adevărul.' } },
  { c: 'B', q: { text: 'Ce înseamnă proverbul: Ce ție nu-ți place, altuia nu-i face?', var: ['nu fac altora ce nu vreau să mi se facă', 'fac ce vreau eu', 'fac doar ce îmi place'], corect: 'nu fac altora ce nu vreau să mi se facă', bine: 'Bravo! Dacă nu-ți place să fii jignit, nu-i jignești nici tu pe alții.', rau: 'Proverbul te pune în locul celuilalt: nu-i faci altuia ce nu vrei să ți se facă ție.' }, s: { obiecte: cu(PROVERBE, 'p1', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce valoare se sprijină norma: Îmi țin promisiunea?', var: ['responsabilitatea', 'viteza', 'norocul'], corect: 'responsabilitatea', bine: 'Corect! Cine își ține promisiunea este un om responsabil, ca Mara.', rau: 'Viteza și norocul nu sunt valori morale. Promisiunea ținută vine din responsabilitate.' }, s: { obiecte: cu(VAL_NORME, 'w3', { lumina: true }) } },

  // Rolul normelor morale
  { cap: 5, c: 'B', poza: 'arata', t: 'La ce folosesc normele morale? Ne arată ce e bine și ce e rău. Ne ajută să trăim bine împreună. Ne permit să avem încredere unii în alții. Îi apără pe cei mai slabi. Și ne fac oameni mai buni.', s: { obiecte: ROL } },
  { c: 'B', poza: 'arata', t: 'Imaginează-ți o zi în care nimeni nu și-ar ține promisiunile și fiecare ar spune doar ce îi convine. N-ai mai ști pe cine să crezi.', s: { obiecte: [ob('x', '🤷', 'pe cine să mai cred?', 312, 160, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Ar fi ca un joc în care fiecare își face regulile lui. Nimeni n-ar mai vrea să joace.' },
  { c: 'B', poza: 'bucuros', t: 'Exact. Iar Dinu? A ieșit de la înot și a văzut-o pe Mara așteptându-l. Data viitoare va ști că se poate bizui pe sora lui. Asta aduce o normă morală respectată: încredere.', s: { obiecte: FINALUL } },
  { c: 'B', q: { text: 'Ce câștigăm când respectăm normele morale?', var: ['încrederea celorlalți', 'bani', 'o diplomă'], corect: 'încrederea celorlalți', bine: 'Corect! Oamenii se pot bizui pe noi, iar noi pe ei.', rau: 'Normele morale nu aduc bani sau diplome. Aduc încredere: ceilalți se pot bizui pe noi.' }, s: { obiecte: FINALUL } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru reguli. Care sunt norme morale și care sunt alt fel de reguli?', s: { obiecte: SORTARE } },
  { c: 'C', poza: 'gandeste', t: 'A doua și a patra sunt norme morale. Prima e o regulă de circulație, din lege. A treia e o regulă a jocului de șah.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! La semafor oprim pentru că așa cere legea și pentru siguranța noastră. Iar calul de la șah nu ține de bine și rău: e doar o regulă a jocului.', s: { obiecte: SORT_REZ } },
  { c: 'B', q: { text: 'I-ai promis unui coleg că îi aduci azi cartea împrumutată, dar ai uitat-o acasă. Ce faci?', var: ['îi spun și o aduc mâine sigur', 'mă prefac că n-am promis', 'îi spun că a pierdut-o el'], corect: 'îi spun și o aduc mâine sigur', bine: 'Corect! Recunoști, te scuzi și îți ții promisiunea cât de repede poți.', rau: 'Prefăcătoria și vina pusă pe altul strică încrederea. Îi spui adevărul și aduci cartea mâine, sigur.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: Respect normele ca să nu fiu certat. Vlad spune mulțumesc doar când e mama de față. Dacă respecți o normă doar de frică, o încalci imediat ce frica dispare. Conștiința însă e cu tine mereu.', s: { obiecte: CAPCANA('c1', 'Doar ca să nu fiu certat?', '🧭', 'conștiința e mereu cu mine') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: O promisiune mică nu contează. Îți aduc mâine creionul, spui în grabă, apoi uiți. Pentru colegul care a așteptat, promisiunea nu a fost mică. Promisiunile mici se țin la fel ca cele mari.', s: { obiecte: CAPCANA('c2', 'E doar o promisiune mică!', '✏️', 'colegul așteaptă creionul') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Nu scrie nicăieri. La brutărie nu e niciun anunț despre rând. Dar să treci în fața unei bunici care așteaptă de mult e tot nedrept. Normele morale nu au nevoie de anunț.', s: { obiecte: CAPCANA('c3', 'Nu scrie nicăieri!', '🥖', 'aștept la rând') } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: Normele sunt doar pentru copii. Ele sunt pentru toți, de orice vârstă. Și dacă un adult încalcă o normă morală, fapta lui tot greșită rămâne.', s: { obiecte: [ob('toti', '👨‍👩‍👧‍👦', 'pentru toți, de orice vârstă', 312, 160, 130)] } },
  { c: 'B', q: { text: 'Un adult aruncă un ambalaj pe stradă. Fapta lui este:', var: ['greșită, ca la oricine', 'bună, pentru că e adult', 'fără importanță'], corect: 'greșită, ca la oricine', bine: 'Corect! Normele morale sunt pentru toți, de orice vârstă.', rau: 'Vârsta nu schimbă binele și răul. Fapta e greșită, ca la oricine.' } },
  { c: 'B', q: { text: 'Vlad spune mulțumesc doar când e mama de față. Ce greșește?', var: ['respectă norma doar de frică', 'spune mulțumesc prea des', 'nu greșește nimic'], corect: 'respectă norma doar de frică', bine: 'Bravo! Normele morale le respectăm din conștiință, nu doar ca să nu fim certați.', rau: 'Vlad uită norma când mama pleacă. O respectă doar de frică, nu din conștiință.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'De unde învățăm normele morale? Din familie, de la școală, din cărți și povești, din proverbe. Și din exemplul oamenilor pe care îi admirăm.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'O idee pentru clasa ta: un afiș cu normele voastre. Alegeți cinci norme morale și scrieți-le cu vorbele voastre. La sfârșitul săptămânii, povestiți unde le-ați întâlnit.', s: { obiecte: AFIS } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș mai adăuga: Ce ție nu-ți place, altuia nu-i face. Pe asta o știe și fratele meu mic!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre normele morale.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Norma este o regulă de purtare.', 'Normele morale: reguli despre bine și rău, de obicei nescrise.', 'Le respectăm din conștiință, nu de frica pedepsei.', 'Cine le încalcă simte părere de rău și pierde încrederea altora.', 'Alte reguli: ale jocului, regulamentul școlii, legile, politețea.', 'Exemple: spun adevărul, îmi țin promisiunea, nu iau ce nu e al meu.', 'Rolul lor: binele și răul, viața împreună, încrederea.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['normă: regulă de purtare', 'normă morală: regulă despre bine și rău', 'conștiință: vocea dinăuntru care ne spune ce e bine', 'lege: regulă scrisă de stat, pentru toți', 'politețe: purtare frumoasă, plină de respect'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Norma este o regulă de purtare: ne spune cum să ne comportăm.',
    'Normele morale sunt reguli despre ce e bine și ce e rău; de obicei nu sunt scrise și trec de la o generație la alta.',
    'Normele morale le respectăm din conștiință, nu de frica pedepsei, chiar și când nu ne vede nimeni.',
    'Cine încalcă o normă morală simte părere de rău, primește dezaprobarea celorlalți și le pierde încrederea.',
    'Alte feluri de reguli: regulile jocului, regulamentul școlii, legile (scrise de stat), normele de politețe. Unele norme morale sunt și legi.',
    'Exemple: spun adevărul, îmi țin promisiunea, nu iau ce nu e al meu, îl ajut pe cel aflat în nevoie, îi respect pe cei în vârstă.',
    '„Ce ție nu-ți place, altuia nu-i face.” Normele se sprijină pe valori: cinste, respect, responsabilitate, solidaritate.',
    'Rolul normelor morale: ne arată binele și răul, ne ajută să trăim împreună, să avem încredere și să devenim mai buni.',
  ],
  cuvinte: [
    { cuvant: 'normă', sens: 'regulă de purtare' },
    { cuvant: 'normă morală', sens: 'regulă despre ce e bine și ce e rău' },
    { cuvant: 'conștiință', sens: 'vocea dinăuntrul nostru care ne spune ce e bine și ce e rău' },
    { cuvant: 'lege', sens: 'regulă scrisă de stat, pe care o respectă toți' },
    { cuvant: 'politețe', sens: 'purtare frumoasă, plină de respect față de ceilalți' },
    { cuvant: 'dezaprobare', sens: 'când ceilalți nu sunt de acord cu fapta ta' },
  ],
  intrebari: [
    { q: 'Ce sunt normele morale?', r: 'Reguli de purtare despre ce e bine și ce e rău, pe care le respectăm din conștiință.' },
    { q: 'Prin ce se deosebesc normele morale de legi?', r: 'Legile sunt scrise de stat; normele morale, de obicei, nu sunt scrise.' },
    { q: 'La ce folosesc normele morale?', r: 'Ne arată binele și răul, ne ajută să trăim bine împreună și să avem încredere unii în alții.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Normele morale sunt reguli despre bine și rău, pe care le respectăm din conștiință.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('O normă este:', null, 'o regulă de purtare', ['un fel de mâncare', 'un joc']),
    e('Care este o normă morală?', null, 'Îmi țin promisiunea.', ['Port fes iarna.', 'Mă culc la ora nouă.'], 'Norma morală ține de bine și rău.'),
    e('Continuă proverbul: Ce ție nu-ți place...', null, 'altuia nu-i face', ['fă-i și altuia', 'ține pentru tine'], 'Ce ție nu-ți place, altuia nu-i face.'),
    e('Normele morale sunt, de obicei:', null, 'nescrise', ['scrise pe ușa clasei', 'tipărite pe bilete'], 'Nu le găsești scrise, dar le cunoaștem toți.'),
    // mediu
    e('Vocea dinăuntrul nostru care ne spune ce e bine se numește:', null, 'conștiință', ['ecou', 'memorie'], 'Conștiința ne spune ce e bine și ce e rău.'),
    e('Cine scrie legile?', null, 'statul', ['fiecare copil', 'jucătorii'], 'Legile sunt scrise de stat și sunt pentru toți oamenii din țară.'),
    e('Cine stabilește regulile unui joc?', null, 'jucătorii', ['statul', 'nimeni'], 'Regulile jocului le stabilesc cei care joacă.'),
    e('Ce pierzi când încalci o normă morală?', null, 'încrederea celorlalți', ['ghiozdanul', 'o lege'], 'Încrederea pierdută se recâștigă greu.'),
    e('„Te rog”, „mulțumesc” și „scuze” țin de normele:', null, 'de politețe', ['jocului de șah', 'de circulație'], 'Normele de politețe arată respectul față de ceilalți.'),
    e('Norma „Îl ajut pe cel aflat în nevoie” se sprijină pe:', null, 'solidaritate', ['viteză', 'noroc'], 'Normele morale se sprijină pe valorile morale.'),
    // de gândire
    e('Care regulă este și normă morală, și lege?', null, 'Nu lua ce nu e al tău.', ['Calul sare în formă de L.', 'Ridică mâna la oră.'], 'Furtul e greșit după conștiință și e oprit și prin lege.'),
    e('Vlad spune mulțumesc doar când e mama de față. Ce greșește?', null, 'respectă norma doar de frică', ['nimic', 'spune mulțumesc prea des'], 'Normele morale le respectăm din conștiință, nu doar ca să nu fim certați.'),
    e('O promisiune mică, de exemplu să-i aduci cuiva un creion:', null, 'se ține la fel ca una mare', ['nu contează', 'se poate uita'], 'Pentru cel care așteaptă, nicio promisiune nu e mică.'),
    e('De unde învățăm normele morale?', null, 'din familie, școală, cărți și proverbe', ['doar din legi', 'de nicăieri, le știm de la naștere'], 'Normele morale trec de la o generație la alta.'),
  ];
}
