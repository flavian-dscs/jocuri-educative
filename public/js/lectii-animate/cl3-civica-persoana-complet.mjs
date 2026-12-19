// Educație civică, clasa a III-a (varianta Completă): Ce înseamnă să fim persoane? – lucruri, viețuitoare și persoane;
// persoana este ființa umană; însușirile persoanei: gândire, sentimente, voință și conștiință; identitatea: nume,
// prenume, certificatul de naștere, codul numeric personal, dreptul la nume (Convenția cu privire la drepturile
// copilului); te schimbi crescând, dar rămâi aceeași persoană; demnitatea: aceeași valoare pentru toți; capcane: ce
// vorbește nu e neapărat persoană (asistentul vocal), vârsta sau o dizabilitate nu fac pe nimeni „mai puțin persoană”,
// a trata un om ca pe un lucru, „m-a pus altcineva”; aplicăm: datele personale nu se dau necunoscuților.
// Întâmplare originală: „Iris, Mihnea și boxa care vorbește”, de Bali. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-persoana-complet', baza: 'cl3-civica-persoana', titlu: 'Ce înseamnă să fim persoane?', icon: '🧑', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-ce-inseamna-persoana'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ACASA = rand([['iris', '👧', 'Iris'], ['mihnea', '👶', 'Mihnea'], ['boxa', '🔊', 'boxa care vorbește']], 150, { m: 100 });
const ACASA2 = [...ACASA, { k: 'replica', w: 'Boxa e mai deșteaptă decât Mihnea!', box: true, bg: '#fee2e2', m: 22, x: 312, y: 320 }];
const XG = [110, 312, 514];
const GRUPE = [
  ...[['g1', 'lucruri', '#e5e7eb'], ['g2', 'viețuitoare', '#bbf7d0'], ['g3', 'persoane', '#bae6fd']].map(([k, w, bg], i) => ({ k, w, box: true, bg, m: 22, x: XG[i], y: 55 })),
  { k: 'eg1', e: '🔊🪑', x: XG[0], y: 160, m: 60 },
  { k: 'eg2', e: '🌳🐈', x: XG[1], y: 160, m: 60 },
  { k: 'eg3', e: '👶👧👴', x: XG[2], y: 160, m: 50 },
  { k: 'd1', w: 'nu sunt vii', m: 16, x: XG[0], y: 250 },
  { k: 'd2', w: 'sunt vii', m: 16, x: XG[1], y: 250 },
  { k: 'd3', w: 'gândesc, simt, aleg', m: 16, x: XG[2], y: 250 },
  { k: 'def', w: 'Persoana este ființa umană, omul.', box: true, bg: '#fde68a', m: 24, x: 312, y: 340 },
];
const INSUSIRI = rand([['gand', '🧠', 'gândire'], ['simt', '❤️', 'sentimente'], ['vointa', '🧭', 'voință'], ['constiinta', '⚖️', 'conștiință']], 120, { m: 80 });
const INSUSIRI_1 = cu(INSUSIRI, ['gand', 'simt'], { lumina: true });
const INSUSIRI_2 = [...cu(INSUSIRI, ['vointa', 'constiinta'], { lumina: true }), { k: 'toate', w: 'Numai omul le are pe toate patru.', box: true, bg: '#bae6fd', m: 22, x: 312, y: 300 }];
const CERTIFICAT = [
  { k: 'c0', w: 'CERTIFICAT DE NAȘTERE', box: true, bg: '#fde68a', m: 24, x: 312, y: 45 },
  ...coloanaCuv([['c1', 'Nume: Ionescu'], ['c2', 'Prenume: Mihnea'], ['c3', 'Data nașterii: 14 iunie 2025'], ['c4', 'Locul nașterii: Brașov'], ['c5', 'Părinți: Ana și Radu Ionescu'], ['c6', 'CNP: un cod de 13 cifre']], 105, { m: 20 }, 48),
];
const CRESC = [
  { k: 'bebe', e: '👶', l: 'eu, bebeluș', x: 170, y: 130, m: 100 },
  { k: 's1', w: '→', m: 50, x: 312, y: 130 },
  { k: 'acum', e: '🧒', l: 'eu, acum', x: 454, y: 130, m: 100 },
  { k: 'aceeasi', w: 'Mă schimb, dar rămân aceeași persoană.', box: true, bg: '#bae6fd', m: 22, x: 312, y: 300 },
];
const SASE = rand([['pom', '🌳', 'pomul'], ['mih', '👶', 'Mihnea'], ['urs', '🧸', 'ursulețul'], ['bunica', '👵', 'bunica'], ['pisica', '🐈', 'pisica'], ['robot', '🤖', 'robotul']], 170, { m: 66 });
const HEAD3 = [['h1', 'lucruri', '#e5e7eb'], ['h2', 'viețuitoare', '#bbf7d0'], ['h3', 'persoane', '#bae6fd']].map(([k, w, bg], i) => ({ k, w, box: true, bg, m: 22, x: XG[i], y: 55 }));
const SORTAT = [
  ...HEAD3,
  ...[['urs', 0, 0], ['robot', 0, 1], ['pom', 1, 0], ['pisica', 1, 1], ['mih', 2, 0], ['bunica', 2, 1]].map(([k, col, r]) => ({ ...SASE.find((o) => o.k === k), x: XG[col], y: 160 + r * 120 })),
];
const DEMNITATE = [
  ...rand([['bebe2', '👶', 'bebeluș'], ['bunic', '👴', 'bunic'], ['vecina', '👩‍🦽', 'vecina'], ['nou', '🧒', 'coleg nou']], 130, { m: 80 }),
  { k: 'dem', w: 'Demnitate: fiecare om merită respect.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 300 },
];
const VORBESTE = [
  ...rand([['boxa', '🔊', 'asistent vocal'], ['joc', '🎮', 'personaj din joc'], ['robot2', '🤖', 'robot']], 130, { m: 90 }),
  { k: 'cap1', w: 'Vorbește, dar nu simte și nu alege.', box: true, bg: '#fde68a', m: 22, x: 312, y: 300 },
];
const CA_LUCRU = [
  { k: 'cl0', w: 'Nu ne purtăm cu un om ca și cum ar fi un lucru:', m: 19, x: 312, y: 50 },
  ...coloanaCuv([['cl1', 'îl împing din drum'], ['cl2', 'îi strig o poreclă în loc de nume'], ['cl3', 'vorbesc cu el doar când vreau ceva']], 130, { m: 22, bg: '#fecaca', tai: true }, 80),
];
const ALEG = [
  { k: 'al1', w: 'Tu alegi, deci tu răspunzi.', box: true, bg: '#fde68a', m: 28, x: 312, y: 120 },
  { k: 'al2', w: 'Poți spune nu.', box: true, bg: '#bbf7d0', m: 26, x: 170, y: 260 },
  { k: 'al3', w: 'Ceri ajutor unui adult.', box: true, bg: '#bbf7d0', m: 20, x: 460, y: 260 },
];
const DATE = [
  { k: 'dp0', w: 'Date personale', box: true, bg: '#fde68a', m: 26, x: 312, y: 45 },
  ...coloanaCuv([['dp1', 'numele complet'], ['dp2', 'adresa'], ['dp3', 'școala']], 115, { m: 22, bg: '#fee2e2' }, 65, 170),
  ...coloanaCuv([['dp4', 'CNP-ul'], ['dp5', 'parolele'], ['dp6', 'pozele']], 115, { m: 22, bg: '#fee2e2' }, 65, 454),
  { k: 'dp7', w: 'Nu le dau necunoscuților, nici pe internet.', box: true, bg: '#bbf7d0', m: 21, x: 312, y: 340 },
];
const CHAT = [
  { k: 'tel', e: '📱', x: 140, y: 220, m: 100 },
  { k: 'msg', w: 'Câți ani ai? La ce școală mergi? Unde stai?', box: true, bg: '#e5e7eb', m: 19, x: 312, y: 70 },
  { k: 'iris', e: '👧', x: 330, y: 220, m: 80 },
  { k: 'mama', e: '👩', l: 'Iris îi arată mamei', x: 480, y: 220, m: 80 },
];
const POVESTE = [
  { k: 'iris', e: '👧', l: 'Iris', x: 170, y: 160, m: 100 },
  { k: 'carte', e: '📖', x: 312, y: 170, m: 80 },
  { k: 'mihnea', e: '👶', l: 'Mihnea râde', x: 454, y: 160, m: 100 },
  { k: 'boxa', e: '🔊', l: 'boxa tace', x: 312, y: 320, m: 50 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi răspundem pe larg la o întrebare care pare ușoară: ce înseamnă să fim persoane? Vom vedea ce are orice persoană și ce o face unică.', s: { obiecte: [{ k: 'oameni', e: '🧑‍🤝‍🧑', x: 312, y: 170, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Iris are nouă ani și un frățior, Mihnea, de un an și jumătate. Acasă au și o boxă cu asistent vocal: o întrebi ceva, iar ea îți răspunde politicos.', s: { obiecte: ACASA } },
  { c: 'B', poza: 'arata', t: 'Într-o seară, Iris a râs: Boxa știe toate capitalele lumii, iar Mihnea spune doar mama și apă. Boxa e mai deșteaptă decât el! Mama a zâmbit și a întrebat-o: Și care dintre ei e o persoană?', s: { obiecte: ACASA2 } },
  { c: 'C', poza: 'gandeste', t: 'Mihnea, cred. Dar atunci de ce boxa vorbește mai bine decât el?' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să răspundem, împărțim ce e în jur în trei grupe. Lucrurile nu sunt vii, ca boxa sau scaunul. Viețuitoarele sunt vii, ca pomul sau pisica. Iar persoanele sunt oamenii: persoana este ființa umană.', s: { obiecte: GRUPE } },
  { c: 'B', q: { text: 'În ce grupă intră boxa cu asistent vocal?', var: ['lucruri', 'viețuitoare', 'persoane'], corect: 'lucruri', bine: 'Corect! Boxa vorbește, dar nu e vie. A fost făcută de oameni și spune ce a fost programată să spună.', rau: 'Boxa nu se naște, nu crește și nu simte. Vorbește, dar e un lucru făcut de oameni.' } },
  { c: 'B', poza: 'arata', t: 'Ce are orice persoană? Întâi, gândire: își pune întrebări, învață, înțelege. Apoi, sentimente: se bucură, se întristează, îi pasă de alții și poate spune în cuvinte ce simte.', s: { obiecte: INSUSIRI_1 } },
  { c: 'B', poza: 'arata', t: 'Persoana mai are voință: alege ce face și se poate ține de o promisiune. Și are conștiință, ca o voce interioară care o întreabă dacă o faptă e bună sau rea. Animalele simt și ele, dar numai omul le are pe toate patru.', s: { obiecte: INSUSIRI_2 } },
  { c: 'B', q: { text: 'Ce este conștiința?', var: ['vocea care judecă binele', 'puterea de a alerga', 'o amintire frumoasă'], corect: 'vocea care judecă binele', bine: 'Bravo! Conștiința te întreabă: e bine ce fac? După o faptă urâtă, ea te îndeamnă s-o repari.', rau: 'Conștiința nu ține de mușchi sau de amintiri. E vocea din noi care judecă dacă o faptă e bună sau rea.' } },
  { c: 'B', poza: 'arata', t: 'Fiecare persoană are o identitate, adică tot ce arată cine este. La naștere, numele, prenumele, data și locul nașterii se scriu în certificatul de naștere. Tot acolo e un cod numai al ei: codul numeric personal, pe scurt CNP.', s: { obiecte: CERTIFICAT } },
  { c: 'C', poza: 'bucuros', t: 'Deci și Mihnea are certificat, chiar dacă nu știe încă să citească!' },
  { c: 'B', poza: 'arata', t: 'Desigur. Fiecare copil are dreptul la un nume, iar acest drept e scris într-un document al tuturor țărilor: Convenția cu privire la drepturile copilului. Nimeni nu e prea mic ca să fie o persoană.' },
  { c: 'B', q: { text: 'Ce lipsește din certificatul de naștere?', var: ['culoarea preferată', 'prenumele', 'locul nașterii'], corect: 'culoarea preferată', bine: 'Corect! Culoarea preferată te descrie și ea, dar nu e trecută în acte. Ea ține de felul tău de a fi.', rau: 'Prenumele și locul nașterii sunt trecute în certificat. Culoarea preferată nu apare acolo.' } },
  { c: 'B', poza: 'arata', t: 'Identitatea nu înseamnă doar acte. Te mai descriu ce îți place, ce știi să faci, cum te porți și ce visezi. Pe măsură ce crești, te schimbi, dar rămâi aceeași persoană: bebelușul din pozele vechi ești tot tu.', s: { obiecte: CRESC } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt șase: un pom, Mihnea, un ursuleț, bunica, o pisică și un robot de jucărie. Sortează-i în lucruri, viețuitoare și persoane.', s: { obiecte: SASE } },
  { c: 'C', poza: 'gandeste', t: 'Ursulețul și robotul sunt lucruri. Pomul și pisica sunt viețuitoare. Mihnea și bunica sunt persoane.' },
  { c: 'B', poza: 'bucuros', t: 'Toate la locul lor! Observă: bunica are optzeci de ani, iar Mihnea abia un an și jumătate. Amândoi sunt persoane la fel de întregi. Vârsta nu face pe nimeni mai mult sau mai puțin persoană.', s: { obiecte: SORTAT } },
  { c: 'B', q: { text: 'Robotul de jucărie spune: Te iubesc! Este o persoană?', var: ['nu, e un lucru', 'da, pentru că vorbește'], corect: 'nu, e un lucru', bine: 'Exact! Robotul repetă cuvinte înregistrate. Nu simte ce spune și nu alege să le spună.', rau: 'Robotul doar repetă cuvinte puse în el de oameni. Nu simte și nu alege, deci e un lucru.' } },
  { c: 'B', poza: 'arata', t: 'Toate persoanele au aceeași valoare. Acest lucru se numește demnitate: fiecare om merită respect doar pentru că este om. Nu pentru că e bogat, celebru sau pentru că ne place de el.', s: { obiecte: DEMNITATE } },
  { c: 'B', q: { text: 'Cine are demnitate?', var: ['fiecare om', 'doar oamenii celebri', 'doar adulții'], corect: 'fiecare om', bine: 'Corect! Demnitatea nu se câștigă și nu se pierde. O are fiecare om, de la naștere.', rau: 'Demnitatea nu ține de vârstă sau de faimă. O are fiecare om, doar pentru că este om.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană e întrebarea lui Iris: ce vorbește frumos nu e neapărat persoană. Asistentul vocal, un personaj din joc sau un robot pot vorbi, dar nu simt, nu aleg și nu răspund pentru ce fac.', s: { obiecte: VORBESTE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că cei mici, cei bătrâni sau cei care au nevoie de ajutor sunt mai puțin persoane. Un bebeluș, un bunic cu baston sau o vecină în scaun cu rotile au aceeași demnitate ca oricine.', s: { obiecte: cu(DEMNITATE, ['dem'], { w: 'Aceeași demnitate pentru toți.' }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să te porți cu un om ca și cum ar fi un lucru. De exemplu, când îl împingi din drum, când îi strigi o poreclă în loc de nume sau când vorbești cu el doar când vrei ceva de la el.', s: { obiecte: CA_LUCRU } },
  { c: 'B', q: { text: 'Bogdan vorbește cu Radu doar când vrea să-i împrumute tableta. Ce greșește?', var: ['îl folosește ca pe un lucru', 'nimic', 'vorbește prea mult'], corect: 'îl folosește ca pe un lucru', bine: 'Bravo! Radu nu e o tabletă de împrumut, ci o persoană cu gânduri și sentimente. Merită un prieten adevărat.', rau: 'Bogdan îl caută pe Radu doar ca să obțină ceva. Asta înseamnă să folosești un om ca pe un lucru.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă altcineva m-a pus să fac o prostie? Atunci e vina lui, nu?' },
  { c: 'B', poza: 'arata', t: 'Asta e a patra capcană. Chiar dacă cineva te îndeamnă, tu alegi dacă faci sau nu, așa că răspunzi pentru fapta ta. Poți spune nu, iar dacă e ceva grav, ceri ajutorul unui adult.', s: { obiecte: ALEG } },
  { c: 'B', q: { text: 'Un coleg te provoacă să rupi un afiș din școală. Dacă îl rupi, cine răspunde?', var: ['eu, pentru că am ales', 'doar colegul', 'nimeni'], corect: 'eu, pentru că am ales', bine: 'Corect! Colegul a greșit că te-a provocat, dar mâna ta a rupt afișul. Fiecare răspunde pentru alegerea lui.', rau: 'Colegul a greșit, dar tu ai ales să rupi afișul. O persoană răspunde pentru propriile alegeri.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Identitatea ta e prețioasă, așa că o păzim. Numele complet, adresa, școala, CNP-ul, parolele și pozele sunt date personale. Nu le dăm unor necunoscuți, nici pe stradă, nici pe internet.', s: { obiecte: DATE } },
  { c: 'B', poza: 'arata', t: 'Într-un joc online, cineva pe care Iris nu-l cunoștea i-a scris: Câți ani ai? La ce școală mergi? Unde stai? Iris n-a răspuns și i-a arătat imediat mesajul mamei, care l-a blocat și l-a raportat.', s: { obiecte: CHAT } },
  { c: 'B', q: { text: 'Un necunoscut îți cere adresa într-un joc online. Ce faci?', var: ['nu răspund, spun părinților', 'îi scriu adresa', 'îi spun doar școala'], corect: 'nu răspund, spun părinților', bine: 'Bravo! Datele personale rămân la tine. Iar un părinte știe cum să blocheze și să raporteze mesajul.', rau: 'Nici adresa, nici școala nu le spunem unui necunoscut. Nu răspundem și le arătăm mesajul părinților.' } },
  { c: 'B', poza: 'arata', t: 'Iar povestea lui Iris s-a terminat așa. A doua zi, i-a citit lui Mihnea o carte cu animale. El arăta cu degetul și râdea. Boxa știa mai multe, dar numai Mihnea s-a bucurat de poveste împreună cu sora lui.', s: { obiecte: POVESTE } },
  { c: 'C', poza: 'bucuros', t: 'Atunci persoana nu e cea care știe cele mai multe, ci cea care gândește, simte și alege!' },
  { c: 'B', poza: 'bucuros', t: 'Exact. Fiecare dintre noi e o persoană unică, cu un nume și o poveste numai a ei. Merităm toți respect și răspundem fiecare pentru faptele noastre.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă să fim persoane.', s: { obiecte: [], card: { titlu: '⭐ Ce înseamnă să fim persoane', randuri: ['Persoana este omul: are gândire, sentimente, voință și conștiință.', 'Lucrurile nu sunt vii, viețuitoarele sunt vii, iar persoanele sunt oamenii.', 'Identitatea: nume, prenume, certificat de naștere și tot ce arată cine ești.', 'Toate persoanele au aceeași demnitate și merită respect.', 'Răspund pentru faptele mele și îmi păzesc datele personale.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Persoana este omul: gândește, simte, alege și are conștiință. Toate persoanele au aceeași demnitate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care dintre ei este o persoană?', null, 'bunica', ['pisica bunicii', 'ceasul bunicii']),
    b('În ce document sunt trecute numele și locul nașterii?', null, 'certificatul de naștere', ['caietul de teme', 'biletul de tren']),
    b('Ce merită toate persoanele?', null, 'respect', ['porecle', 'să fie ignorate']),
    // mediu
    e('Cum se numește vocea din noi care judecă binele și răul?', null, 'conștiința', ['memoria', 'auzul'], 'Conștiința ne întreabă dacă o faptă e bună sau rea.'),
    e('Ce înseamnă demnitatea?', null, 'fiecare om merită respect', ['doar cei bogați contează', 'cine strigă are dreptate'], 'Demnitatea o are fiecare om, doar pentru că este om.'),
    e('Care dintre acestea este o dată personală?', null, 'adresa', ['culoarea cerului', 'numele unui oraș'], 'Datele personale arată cine ești și unde te găsești. Nu le dăm necunoscuților.'),
    // de gândire
    e('Un asistent vocal îți răspunde politicos. Este o persoană?', null, 'nu, e un lucru', ['da, pentru că vorbește'], 'Ce vorbește nu e neapărat persoană: asistentul vocal nu simte și nu alege.'),
    e('Un coleg te îndeamnă să strici ceva și tu faci asta. Cine răspunde?', null, 'și eu, pentru că am ales', ['doar colegul', 'nimeni'], 'Chiar dacă cineva te îndeamnă, tu alegi. De aceea răspunzi pentru fapta ta.'),
  ];
}
