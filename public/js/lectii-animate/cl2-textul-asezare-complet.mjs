// Comunicare în limba română, clasa a II-a (varianta Completă): textul în pagină, pe larg – titlul (sus, la mijloc,
// cu literă mare, fără punct; feluri de titluri: personaj, obiect, loc, întâmplare; un titlu bun e scurt și potrivit);
// autorul (sub titlu sau la sfârșit; textele populare, fără autor cunoscut); alineatul (rând nou, mai la dreapta,
// o parte nouă a întâmplării; replica începe și ea pe rând nou; pauza mai lungă la citire); poezia: versuri și strofe,
// cu spațiu între strofe; capcane: rândurile nu sunt alineate, autorul nu e personaj, titlul fără punct.
// Varianta De bază: cl2-textul-asezare. Texte originale: „Cizmele roșii”, de Mara Ionescu (autoare inventată),
// și poezia „Ploaia de vară”, de Bipo. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-textul-asezare-complet', baza: 'cl2-textul-asezare', titlu: 'Textul: titlu, autor, alineate și așezarea în pagină', icon: '⛵', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-textul-titlu-autor-alineate'] };
export const CAPITOLE = ['Pornim', 'Titlul și autorul', 'Alineatele', 'Versuri și strofe', 'Capcane', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROZ = '#fecdd3', ALBASTRU = '#bfdbfe';
// textul: cinci alineate (două au câte două rânduri); între alineate, un spațiu ceva mai mare
const ALINEATE = [
  ['Luni dimineață, Irina și-a pus cizmele roșii.', 'Erau noi și străluceau ca două cireșe.'],
  ['Pe drum, a dat de o băltoacă mare și adâncă.', 'S-a gândit puțin, apoi a sărit peste ea.'],
  ['Matei, colegul ei, a văzut-o și a strigat:'],
  ['– Ai sărit ca o căprioară!'],
  ['Irina a râs, iar cizmele au rămas curate.'],
];
const TEXT = [{ k: 'titlu', w: 'Cizmele roșii', x: 312, y: 34, m: 28, c: GALBEN }];
{
  let y = 78;
  ALINEATE.forEach((randuri, i) => {
    randuri.forEach((w, j) => { TEXT.push({ k: `a${i}${j ? 'b' : ''}`, w, box: true, m: 16, x: 312, y }); y += 36; });
    y += 10;
  });
  TEXT.push({ k: 'autor', w: 'Mara Ionescu', x: 500, y: 382, m: 20, c: '#e2e8f0' });
}
const AL = (...i) => i.flatMap((n) => (ALINEATE[n].length > 1 ? [`a${n}`, `a${n}b`] : [`a${n}`]));
const PRIMELE = [0, 1, 2, 3, 4].map((n) => `a${n}`); // primul rând al fiecărui alineat
const lumina = (chei, bg = GALBEN) => cu(TEXT, chei, { lumina: true, bg });

const TITLURI = [
  { k: 't1', w: 'Ariciul Țepușel', l: 'un personaj', box: true, bg: ALBASTRU, m: 24, x: 170, y: 120 },
  { k: 't2', w: 'Cizmele roșii', l: 'un obiect', box: true, bg: GALBEN, m: 24, x: 454, y: 120 },
  { k: 't3', w: 'La bunici', l: 'un loc', box: true, bg: VERDE, m: 24, x: 170, y: 270 },
  { k: 't4', w: 'Prima zăpadă', l: 'o întâmplare', box: true, bg: ROZ, m: 24, x: 454, y: 270 },
];
const POPULAR = [
  { k: 'g1', w: 'Ghicitoare', x: 170, y: 120, m: 26, c: GALBEN },
  { k: 'g2', w: 'populară', x: 170, y: 165, m: 18, c: '#e2e8f0' },
  { k: 'g3', w: 'Cântec de leagăn', x: 454, y: 120, m: 26, c: GALBEN },
  { k: 'g4', w: 'popular', x: 454, y: 165, m: 18, c: '#e2e8f0' },
  { k: 'g5', e: '👵🗣️👧', x: 312, y: 290, m: 70 },
];
// o pagină desenată cu linii: trei alineate, primul rând al fiecăruia începe mai la dreapta
const PAGINA = [0, 1, 2].flatMap((i) => [
  { k: `p${i}a`, w: '▬'.repeat(13), x: 334, y: 80 + i * 105, m: 18, c: '#e2e8f0' },
  { k: `p${i}b`, w: '▬'.repeat(15), x: 312, y: 112 + i * 105, m: 18, c: '#e2e8f0' },
  { k: `p${i}c`, w: '▬'.repeat(9), x: 258, y: 144 + i * 105, m: 18, c: '#e2e8f0' },
]);
const PAGINA_LUMINA = cu(PAGINA, ['p0a', 'p1a', 'p2a'], { lumina: true, c: GALBEN });
// poezia: titlul, autorul sub titlu, două strofe de câte patru versuri, cu spațiu între ele
const VERSURI = [
  'Bate ploaia la fereastră,', 'Spală floarea cea albastră.', 'Iar pe drum, cu pași grăbiți,', 'Fug copiii, fericiți.',
  'După ploaie, ce frumos!', 'Curcubeul e voios.', 'Iar în curte, prin băltoace,', 'Sar copiii, cum le place.',
];
const POEZIE = [
  { k: 'ptit', w: 'Ploaia de vară', x: 330, y: 30, m: 26, c: GALBEN },
  { k: 'paut', w: 'de Bipo', x: 330, y: 62, m: 17, c: '#e2e8f0' },
  ...VERSURI.map((w, i) => ({ k: `v${i}`, w, x: 345, y: 100 + i * 34 + (i > 3 ? 26 : 0), m: 19 })),
];
const S1 = ['v0', 'v1', 'v2', 'v3'], S2 = ['v4', 'v5', 'v6', 'v7'];
const eticheta = (k, w, y) => ({ k, w, box: true, bg: VERDE, m: 16, x: 70, y });
const TITLU_SCRIS = [
  { k: 'c1', w: 'Cizmele roșii', box: true, bg: VERDE, m: 30, x: 312, y: 90 },
  { k: 'c2', w: 'Cizmele roșii.', box: true, bg: ROZ, tai: true, m: 30, x: 312, y: 200 },
  { k: 'c3', w: 'cizmele roșii', box: true, bg: ROZ, tai: true, m: 30, x: 312, y: 310 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cercetăm pe larg cum stă un text pe pagină: titlul, autorul, alineatele, versurile și strofele.' },
  { c: 'C', poza: 'gandeste', t: 'Eu citesc doar cuvintele. Contează cum sunt așezate?' },
  { c: 'B', poza: 'arata', t: 'Contează mult! Așezarea în pagină e ca o hartă. Ne arată unde începe textul, cine l-a scris și unde începe o parte nouă. Ascultă textul Cizmele roșii.', s: { obiecte: TEXT } },
  { c: 'B', poza: 'arata', t: 'Luni dimineață, Irina și-a pus cizmele roșii. Erau noi și străluceau ca două cireșe. Pe drum, a dat de o băltoacă mare și adâncă. S-a gândit puțin, apoi a sărit peste ea.', s: { obiecte: lumina(AL(0, 1)) } },
  { c: 'B', poza: 'arata', t: 'Matei, colegul ei, a văzut-o și a strigat: Ai sărit ca o căprioară! Irina a râs, iar cizmele au rămas curate.', s: { obiecte: lumina(AL(2, 3, 4)) } },
  { c: 'B', q: { text: 'Peste ce a sărit Irina?', rostit: null, var: ['o băltoacă', 'un gard', 'o bancă'], corect: 'o băltoacă', bine: 'Bravo! A sărit peste o băltoacă mare, de aceea cizmele au rămas curate.', rau: 'Al doilea alineat spune: a dat de o băltoacă mare și a sărit peste ea.' }, s: { obiecte: lumina(AL(1)) } },

  // Titlul și autorul
  { cap: 1, c: 'B', poza: 'arata', t: 'Titlul stă sus, la mijloc, și e scris mai mare. Începe cu literă mare și nu are punct la sfârșit. El ne spune, pe scurt, despre ce este textul.', s: { obiecte: lumina('titlu') } },
  { c: 'B', poza: 'arata', t: 'Titlurile sunt de mai multe feluri. Unele poartă numele unui personaj, ca Ariciul Țepușel. Altele numesc un obiect, un loc sau o întâmplare: Cizmele roșii, La bunici, Prima zăpadă.', s: { obiecte: TITLURI } },
  { c: 'B', q: { text: 'Ce numește titlul Cizmele roșii?', rostit: null, var: ['un obiect', 'un personaj', 'un loc'], corect: 'un obiect', bine: 'Corect! Cizmele sunt un obiect, iar tot textul se învârte în jurul lor.', rau: 'Cizmele nu sunt un personaj și nici un loc. Sunt un obiect, pe care Irina îl poartă.' }, s: { obiecte: cu(TITLURI, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un titlu bun este scurt, se potrivește cu textul și ne face curioși. Hai să-i găsim textului nostru și alt titlu!', s: { obiecte: lumina('titlu') } },
  { c: 'C', poza: 'gandeste', t: 'Eu i-aș pune titlul: Irina pleacă dimineața de acasă și merge pe drum la școală.' },
  { c: 'B', poza: 'arata', t: 'E adevărat, dar e prea lung. Și nu spune ce e important: săritura peste băltoacă. Un titlu scurt și potrivit ar fi Săritura Irinei.', s: { obiecte: [{ k: 'c1', w: 'Săritura Irinei', box: true, bg: VERDE, m: 32, x: 312, y: 150 }, { k: 'em', e: '👢💦', x: 312, y: 280, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Autorul este cel care a scris textul. Numele lui stă sub titlu sau jos, în dreapta, la sfârșitul textului. Aici, autoarea este Mara Ionescu.', s: { obiecte: lumina(['titlu', 'autor']) } },
  { c: 'B', poza: 'arata', t: 'Unele texte nu au un autor cunoscut. Au fost spuse din om în om, de foarte demult. Atunci, sub titlu scrie: popular. Așa sunt multe ghicitori, cântece și povești.', s: { obiecte: POPULAR } },

  // Alineatele
  { cap: 2, c: 'B', poza: 'arata', t: 'Alineatul este o parte a textului care începe pe rând nou, puțin mai la dreapta. Uite: primul rând al fiecărui alineat are un mic spațiu la început.', s: { obiecte: PAGINA_LUMINA } },
  { c: 'B', poza: 'arata', t: 'Fiecare alineat aduce o parte nouă a întâmplării. În primul, Irina își pune cizmele. În al doilea, ea dă de băltoacă și sare.', s: { obiecte: lumina(AL(0, 1)) } },
  { c: 'B', q: { text: 'Ce aflăm din ultimul alineat?', rostit: null, var: ['cum se termină', 'cine este Irina', 'unde merge Irina'], corect: 'cum se termină', bine: 'Bravo! Irina râde, iar cizmele au rămas curate. Așa se termină întâmplarea.', rau: 'Ultimul alineat spune: Irina a râs, iar cizmele au rămas curate. Aflăm cum se termină.' }, s: { obiecte: TEXT } },
  { c: 'B', poza: 'arata', t: 'Când vorbește un personaj, replica lui începe pe rând nou, cu linia de dialog. Și ea este un alineat. Așa vedem imediat că acum vorbește Matei.', s: { obiecte: lumina('a3', ROZ) } },
  { c: 'C', poza: 'bucuros', t: 'Iar când citesc cu voce tare, la sfârșitul alineatului fac o pauză mai lungă!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Pauza îi arată celui care ascultă că urmează ceva nou. Iar când scrii tu în caiet, începi fiecare alineat cu un mic spațiu.' },

  // Versuri și strofe
  { cap: 3, c: 'B', poza: 'arata', t: 'Poezia se așază altfel. Ascultă o poezie scrisă de mine, Ploaia de vară. Bate ploaia la fereastră, spală floarea cea albastră. Iar pe drum, cu pași grăbiți, fug copiii, fericiți.', s: { obiecte: cu(POEZIE, S1, { lumina: true, c: GALBEN }) } },
  { c: 'B', poza: 'arata', t: 'După ploaie, ce frumos! Curcubeul e voios. Iar în curte, prin băltoace, sar copiii, cum le place.', s: { obiecte: cu(POEZIE, S2, { lumina: true, c: GALBEN }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare rând al poeziei este un vers. Versurile sunt scurte și încep, de obicei, cu literă mare. Mai multe versuri puse împreună formează o strofă.', s: { obiecte: [...cu(POEZIE, S1, { lumina: true, c: GALBEN }), eticheta('e1', 'strofa 1', 151)] } },
  { c: 'B', poza: 'arata', t: 'Între strofe se lasă un spațiu liber, ca să le deosebim ușor. Iar numele autorului stă, de data asta, chiar sub titlu.', s: { obiecte: [...cu(POEZIE, 'paut', { lumina: true, c: GALBEN }), eticheta('e1', 'strofa 1', 151), eticheta('e2', 'strofa 2', 313)] } },
  { c: 'B', q: { text: 'Câte strofe are poezia Ploaia de vară?', rostit: null, var: ['două', 'opt', 'patru'], corect: 'două', bine: 'Corect! Două strofe, despărțite de un spațiu liber. Fiecare are patru versuri.', rau: 'Opt sunt versurile. Ele sunt grupate în două strofe, despărțite de un spațiu liber.' } },

  // Capcane
  { cap: 4, c: 'B', poza: 'arata', t: 'Prima capcană: un alineat poate avea mai multe rânduri. Deci nu numărăm rândurile, ci doar începuturile de rând nou.', s: { obiecte: lumina(PRIMELE) } },
  { c: 'B', q: { text: 'Câte alineate are textul Cizmele roșii?', rostit: null, var: ['cinci', 'șapte', 'trei'], corect: 'cinci', bine: 'Bravo! Textul are șapte rânduri, dar doar cinci alineate. Două alineate au câte două rânduri.', rau: 'Șapte sunt rândurile. Dar două alineate au câte două rânduri, așa că sunt cinci alineate.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: autorul nu este personajul. Irina și Matei trăiesc în poveste. Mara Ionescu a scris povestea, dar nu apare în ea.', s: { obiecte: lumina(['autor', 'a0', 'a2']) } },
  { c: 'B', q: { text: 'Ce este Matei în textul Cizmele roșii?', rostit: null, var: ['un personaj', 'autorul', 'titlul'], corect: 'un personaj', bine: 'Corect! Matei face ceva în poveste: o vede pe Irina și strigă. Este un personaj.', rau: 'Matei apare în poveste și vorbește, deci este un personaj. Autorul este Mara Ionescu.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: titlul se scrie cu literă mare și fără punct la sfârșit. Primul titlu de pe tablă e corect. Celelalte două au câte o greșeală.', s: { obiecte: TITLU_SCRIS } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum este așezat un text în pagină.', s: { obiecte: [], card: { titlu: '⭐ Textul în pagină', randuri: ['Titlul: sus, la mijloc, cu literă mare, fără punct.', 'Autorul: sub titlu sau la sfârșit. Fără autor cunoscut: popular.', 'Alineatul: rând nou, mai la dreapta, o parte nouă.', 'Replica unui personaj începe și ea pe rând nou.', 'Poezia: versuri grupate în strofe, cu spațiu între ele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te la titlu, autor, alineat, vers și strofă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Unde stă, de obicei, titlul unui text?', null, 'sus, la mijloc', ['jos, în dreapta', 'în mijlocul textului'], 'Titlul este primul lucru pe care îl vedem.'),
    b('Cum se numește cel care a scris un text?', null, 'autorul', ['personajul', 'titlul']),
    b('Cum se numește un rând al unei poezii?', null, 'vers', ['alineat', 'titlu'], 'Poezia are versuri, grupate în strofe.'),
    // mediu
    e('Cum începe un alineat nou?', null, 'pe rând nou, mai la dreapta', ['la mijlocul rândului', 'cu un desen'], 'Primul rând al alineatului are un mic spațiu la început.'),
    e('Ce scrie sub titlul unui cântec fără autor cunoscut?', null, 'popular', ['personaj', 'alineat'], 'Textele spuse din om în om, de demult, sunt populare.'),
    e('Un cățel se pierde în parc și își găsește stăpânul. Ce titlu se potrivește?', null, 'Cățelul rătăcit', ['Iarna la munte', 'Mărul roșu'], 'Un titlu bun e scurt și se potrivește cu întâmplarea.'),
    // de gândire
    e('Un text are două alineate de câte două rânduri și două alineate de câte un rând. Câte alineate are?', null, 'patru', ['șase', 'două'], 'Numărăm începuturile de rând nou, nu toate rândurile.'),
    e('O poezie are trei strofe, fiecare cu câte patru versuri. Câte versuri are în total?', null, 12, [3, 7], 'Câte patru versuri, de trei ori.'),
  ];
}
