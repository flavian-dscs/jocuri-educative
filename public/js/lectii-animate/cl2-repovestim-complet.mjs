// Comunicare în limba română, clasa a II-a (varianta Completă): repovestim pe larg un text citit – a repovesti înseamnă
// a spune din nou, cu vorbele noastre; cei patru pași (citim atent, găsim momentele principale, le spunem în ordine,
// cu vorbele noastre); momentele principale (planul cu la început, apoi, după aceea, până la urmă); pe scurt și pe
// larg; succesiunea logică: cuvinte de ordine și de cauză (pentru că, de aceea); vorbele personajelor (a întrebat
// dacă, a spus că, „mea” devine „ei”); capcane: schimbăm ordinea, sărim un moment, adăugăm ce nu e în text.
// Varianta De bază: cl2-repovestim. Text original: „Ghinda lui Pufi”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-repovestim-complet', baza: 'cl2-repovestim', titlu: 'Repovestim un text citit, pe scurt și pe larg', icon: '🦔', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-repovestim-textul-citit'] };
export const CAPITOLE = ['Pornim', 'Citim textul', 'Momentele principale', 'Vorbele personajelor', 'Capcane', 'Regula'];

const TEXT = [
  { k: 'tit', w: 'Ghinda lui Pufi', x: 312, y: 34, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['g0', 'Toamna, veverița Pufi a ascuns o ghindă lângă pârâu.'],
    ['g1', 'Iarna, a căutat-o mult, dar zăpada acoperise totul.'],
    ['g2', '– Ai văzut ghinda mea? a întrebat-o Pufi pe cârtiță.'],
    ['g3', '– N-am văzut-o, dar te ajut să o cauți! a spus cârtița.'],
    ['g4', 'Au săpat împreună, dar nu au găsit nimic.'],
    ['g5', 'Primăvara, în locul acela a răsărit un stejar mic.'],
    ['g6', '– Ghinda mea a devenit copac! a râs Pufi.'],
  ], 82, { m: 17 }, 46),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const PASII = coloanaCuv([['k1', '📖 Citesc atent.'], ['k2', '🔍 Găsesc momentele principale.'], ['k3', '🚂 Le spun în ordine.'], ['k4', '🗣️ Spun cu vorbele mele.']], 85, { m: 24, bg: '#e0f2fe' }, 75);
// planul: întrebările de ordine (stânga) și momentele principale (dreapta)
const ETI = coloanaCuv([['e1', 'La început?'], ['e2', 'Apoi?'], ['e3', 'După aceea?'], ['e4', 'Până la urmă?']], 80, { m: 18, bg: '#e0f2fe', x: 100 }, 80);
const MOM = coloanaCuv([['m1', 'Pufi ascunde o ghindă, toamna.'], ['m2', 'Iarna, nu o mai găsește.'], ['m3', 'Cârtița o ajută să caute.'], ['m4', 'Primăvara, răsare un stejar.']], 80, { m: 20, bg: '#bbf7d0', x: 395 }, 80);
const PLAN = [...ETI, ...MOM];
const SCURT = coloanaCuv([['s1', 'Pufi a ascuns o ghindă, dar iarna nu a mai găsit-o,'], ['s2', 'nici cu ajutorul cârtiței.'], ['s3', 'Primăvara, din ghindă a crescut un stejar.']], 110, { m: 19, bg: '#bfdbfe' }, 80);
const LEG = [
  ...coloanaCuv([['l1', 'mai întâi'], ['l2', 'apoi'], ['l5', 'până la urmă']], 90, { m: 24, bg: '#fde68a', x: 170 }, 100),
  ...coloanaCuv([['l3', 'pentru că'], ['l4', 'de aceea']], 140, { m: 24, bg: '#bbf7d0', x: 454 }, 100),
  { k: 'lo', w: 'ordinea', m: 18, x: 170, y: 45 },
  { k: 'lc', w: 'cauza', m: 18, x: 454, y: 45 },
];
// replica din text (sus) și cum o repovestim (jos)
const replica = (a, b) => [
  { k: 'ra', w: a, box: true, m: 20, x: 312, y: 120 },
  { k: 'rs', w: '⬇', m: 36, c: '#fff', x: 312, y: 200 },
  { k: 'rb', w: b, box: true, bg: '#bbf7d0', m: 20, x: 312, y: 280 },
];
// planul cu ordinea greșită a copilului: primăvara vine înaintea iernii
const PLAN_GRESIT = [...ETI, ...cu(cu(cu(MOM, 'm4', { y: 160, bg: '#fecdd3' }), 'm2', { y: 240 }), 'm3', { y: 320 })];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să repovestim un text citit. A repovesti înseamnă a spune din nou, cu vorbele tale, ce ai citit.' },
  { c: 'C', poza: 'gandeste', t: 'Adică îl citesc încă o dată, cu voce tare?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar! Când citim, folosim cuvintele scriitorului. Când repovestim, folosim cuvintele noastre, dar păstrăm întâmplările și ordinea lor.', s: { obiecte: [{ k: 'c1', e: '📖', l: 'citesc', x: 170, y: 180, m: 100 }, { k: 'sag', w: '➜', m: 50, c: '#fff', x: 312, y: 180 }, { k: 'c2', e: '🗣️', l: 'repovestesc', x: 454, y: 180, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Repovestim în patru pași. Citim atent. Găsim momentele principale. Le spunem în ordine, cu vorbele noastre.', s: { obiecte: PASII } },

  // Citim textul
  { cap: 1, c: 'B', poza: 'arata', t: 'Textul se numește Ghinda lui Pufi. Toamna, veverița Pufi a ascuns o ghindă lângă pârâu. Iarna, a căutat-o mult, dar zăpada acoperise totul.', s: { obiecte: lumina(['g0', 'g1']) } },
  { c: 'B', poza: 'arata', t: 'Ai văzut ghinda mea? a întrebat-o Pufi pe cârtiță. N-am văzut-o, dar te ajut să o cauți! a spus cârtița. Au săpat împreună, dar nu au găsit nimic.', s: { obiecte: lumina(['g2', 'g3', 'g4']) } },
  { c: 'B', poza: 'arata', t: 'Primăvara, în locul acela a răsărit un stejar mic. Ghinda mea a devenit copac! a râs Pufi.', s: { obiecte: lumina(['g5', 'g6']) } },
  { c: 'B', q: { text: 'De ce nu și-a găsit Pufi ghinda, iarna?', var: ['zăpada acoperise totul', 'o mâncase cârtița', 'o luase pârâul'], corect: 'zăpada acoperise totul', bine: 'Bravo! Zăpada acoperise totul, de aceea Pufi nu a mai găsit locul.', rau: 'Al doilea rând spune: zăpada acoperise totul. De aceea nu a mai găsit-o.' }, s: { obiecte: lumina('g1') } },
  { c: 'B', q: { text: 'De unde a apărut stejarul cel mic?', var: ['din ghinda ascunsă', 'l-a plantat cârtița', 'l-a adus vântul'], corect: 'din ghinda ascunsă', bine: 'Corect! Din ghindă crește stejarul. Ghinda uitată în pământ a încolțit.', rau: 'Pufi ascunsese ghinda chiar în locul acela. Din ghindă crește un stejar.' }, s: { obiecte: lumina(['g0', 'g5']) } },

  // Momentele principale
  { cap: 2, c: 'B', poza: 'arata', t: 'Momentele principale sunt întâmplările fără de care povestea nu se înțelege. Le găsim cu întrebările: ce s-a întâmplat la început? Dar apoi? Dar după aceea? Cum s-a terminat până la urmă?', s: { obiecte: ETI } },
  { c: 'B', poza: 'arata', t: 'Ghinda lui Pufi are patru momente. Pufi ascunde o ghindă, toamna. Iarna, nu o mai găsește. Cârtița o ajută să caute. Primăvara, răsare un stejar.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'Ce moment vine după: Iarna, nu o mai găsește?', var: ['Cârtița o ajută.', 'Pufi ascunde ghinda.', 'Răsare un stejar.'], corect: 'Cârtița o ajută.', bine: 'Bravo! Pufi cere ajutor, iar cârtița o ajută să caute.', rau: 'Ordinea este: ascunde ghinda, nu o mai găsește, cârtița o ajută, răsare stejarul.' }, s: { obiecte: [...ETI, ...MOM.slice(0, 2)] } },
  { c: 'B', poza: 'arata', t: 'Repovestirea pe scurt spune doar momentele principale, legate între ele. Pufi a ascuns o ghindă, dar iarna nu a mai găsit-o, nici cu ajutorul cârtiței. Primăvara, din ghindă a crescut un stejar.', s: { obiecte: SCURT } },
  { c: 'B', poza: 'arata', t: 'Repovestirea pe larg păstrează și detaliile: unde, cum era, ce au simțit personajele. Ghinda era lângă pârâu. Zăpada acoperise totul. Stejarul era mic. Pufi a râs de bucurie.', s: { obiecte: lumina(['g0', 'g1', 'g5', 'g6']) } },
  { c: 'B', poza: 'arata', t: 'Ca să curgă frumos, legăm momentele cu cuvinte de ordine: mai întâi, apoi, până la urmă. Iar pentru că și de aceea arată de ce s-a întâmplat ceva.', s: { obiecte: LEG } },
  { c: 'B', q: { text: 'Zăpada acoperise totul, de aceea… Ce urmează?', rostit: 'Zăpada acoperise totul, de aceea, ce s-a întâmplat?', var: ['Pufi nu a găsit ghinda.', 'Pufi a ascuns ghinda.', 'A răsărit un stejar.'], corect: 'Pufi nu a găsit ghinda.', bine: 'Corect! De aceea leagă cauza de ce a urmat: din cauza zăpezii, Pufi nu și-a mai găsit ghinda.', rau: 'De aceea arată ce a urmat din cauza zăpezii: Pufi nu a mai găsit ghinda.' }, s: { obiecte: cu(LEG, 'l4', { lumina: true }) } },

  // Vorbele personajelor
  { cap: 3, c: 'B', poza: 'arata', t: 'În text, linia de dialog ne arată că vorbește un personaj. Când repovestim, nu citim replica și nu imităm vocea. Spunem noi ce a zis, cu verbe ca: a întrebat dacă, a spus că.', s: { obiecte: [{ k: 'em', e: '💬', x: 312, y: 90, m: 80 }, ...coloanaCuv([['v1', 'a întrebat dacă…'], ['v2', 'a spus că…'], ['v3', 'a rugat-o să…']], 190, { m: 24, bg: '#bbf7d0' }, 70)] } },
  { c: 'B', poza: 'arata', t: 'Ai văzut ghinda mea? devine: Pufi a întrebat-o pe cârtiță dacă a văzut ghinda ei. Mea s-a schimbat în ei, pentru că acum povestim noi, nu Pufi.', s: { obiecte: replica('– Ai văzut ghinda mea? a întrebat Pufi.', 'Pufi a întrebat-o dacă a văzut ghinda ei.') } },
  { c: 'B', q: { text: 'Cum repovestim: — Te ajut să o cauți! a spus cârtița.', rostit: 'Cum repovestim replica: te ajut să o cauți, a spus cârtița.', var: ['Cârtița a spus că o ajută.', 'Te ajut să o cauți!', 'Eu te ajut.'], corect: 'Cârtița a spus că o ajută.', bine: 'Bravo! Ai spus cu vorbele tale ce a zis cârtița, folosind a spus că.', rau: 'Nu repetăm replica. Spunem noi: cârtița a spus că o ajută să caute.' }, s: { obiecte: replica('– Te ajut să o cauți! a spus cârtița.', '?') } },
  { c: 'C', poza: 'bucuros', t: 'Iar la sfârșit: Pufi a râs și a spus că ghinda ei a devenit copac!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ai folosit a spus că și ai schimbat mea în ei. Acum povestitorul ești tu.', s: { obiecte: replica('– Ghinda mea a devenit copac! a râs Pufi.', 'Pufi a spus că ghinda ei a devenit copac.') } },

  // Capcane
  { cap: 4, c: 'C', poza: 'gandeste', t: 'Pot să repovestesc eu pe larg? Toamna, Pufi a ascuns o ghindă lângă pârâu. Primăvara, a răsărit un stejar. Iarna, Pufi a căutat ghinda cu cârtița…', s: { obiecte: PLAN_GRESIT } },
  { c: 'B', poza: 'arata', t: 'Stai puțin! Prima capcană: am schimbat ordinea. Iarna vine înaintea primăverii. Dacă amestecăm momentele, cine ascultă nu mai înțelege de unde a apărut stejarul.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'În ce ordine apar anotimpurile în text?', var: ['toamna, iarna, primăvara', 'toamna, primăvara, iarna', 'iarna, toamna, primăvara'], corect: 'toamna, iarna, primăvara', bine: 'Corect! Anotimpurile din text ne ajută să păstrăm ordinea: toamna, iarna, primăvara.', rau: 'Pufi ascunde ghinda toamna, o caută iarna, iar stejarul răsare primăvara.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: sărim un moment important. Dacă uităm că Pufi a ascuns ghinda, nimeni nu înțelege de ce a crescut acolo un stejar.', s: { obiecte: cu(PLAN, 'm1', { tai: true, bg: '#fecdd3' }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: adăugăm întâmplări care nu sunt în text. Repovestim doar ce am citit, fără comori, fără dragoni și fără personaje noi.', s: { obiecte: [{ k: 'em', e: '🐉💰', x: 312, y: 130, m: 90 }, { k: 'inv', w: 'Pufi a găsit o comoară.', box: true, tai: true, m: 26, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Ce propoziție NU are loc în repovestirea textului?', rostit: 'Ce propoziție nu are loc în repovestirea textului?', var: ['Ursul a furat ghinda.', 'Cârtița a ajutat-o.', 'A răsărit un stejar.'], corect: 'Ursul a furat ghinda.', bine: 'Bravo! În text nu apare niciun urs. Nu adăugăm personaje noi.', rau: 'Cârtița și stejarul sunt în text. Ursul nu apare: ar fi o invenție.' }, s: { obiecte: PLAN } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte pașii unei repovestiri bune.', s: { obiecte: [], card: { titlu: '⭐ Repovestim un text citit', randuri: ['Repovestesc: spun din nou, cu vorbele mele, ce am citit.', 'Găsesc momentele principale și le păstrez ordinea.', 'Pe scurt: doar momentele principale. Pe larg: și detaliile.', 'Leg momentele: mai întâi, apoi, pentru că, de aceea.', 'Vorbele personajelor: a spus că, a întrebat dacă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Amintește-ți textul Ghinda lui Pufi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce înseamnă a repovesti?', null, 'a spune cu vorbele tale', ['a citi din nou', 'a desena textul'], 'Repovestim cu vorbele noastre, păstrând întâmplările.'),
    b('Ce a ascuns Pufi?', null, 'o ghindă', ['o nucă', 'un măr']),
    b('Cine a ajutat-o pe Pufi să caute?', null, 'cârtița', ['ariciul', 'vulpea']),
    // mediu
    e('Ce păstrăm mereu când repovestim?', null, 'ordinea întâmplărilor', ['cuvintele exacte', 'vocile personajelor'], 'Spunem cu vorbele noastre, dar în aceeași ordine.'),
    e('Cum repovestim: — Mi-e frig! a zis puiul.', 'Cum repovestim replica: mi-e frig, a zis puiul.', 'Puiul a zis că îi e frig.', ['Mi-e frig!', 'Mie mi-e frig.'], 'Spunem noi ce a zis personajul, cu a zis că.'),
    e('Ce cuvinte arată de ce s-a întâmplat ceva?', null, 'pentru că', ['mai întâi', 'la sfârșit'], 'Pentru că și de aceea arată cauza.'),
    // de gândire
    e('Ce moment lipsește? Pufi a ascuns o ghindă. Primăvara, a răsărit un stejar.', null, 'Iarna nu a găsit-o.', ['A venit vara.', 'Ursul a dormit.']),
    e('Dan repovestește: Primăvara a răsărit stejarul, apoi Pufi a ascuns ghinda. Ce a greșit?', null, 'ordinea', ['personajele', 'titlul'], 'Ghinda trebuie ascunsă înainte să răsară stejarul.'),
  ];
}
