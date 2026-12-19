// Comunicare în limba română, clasa a II-a (varianta Completă): răspundem în scris la întrebări, pe larg – cuvintele
// întrebării și ce cere fiecare (Cine? Ce? Unde? Când? Cum? Câți/Câte? De ce?); cei trei pași: găsim cuvântul
// întrebării, căutăm răspunsul în text, scriem o propoziție întreagă cu cuvintele întrebării, literă mare și punct;
// răspunsul la De ce? cu „pentru că”; exersăm pe un text nou; capcane: întrebarea pusă ție (răspundem cu „eu”),
// întrebările cu da sau nu, răspunsul inventat; întrebările despre părerea noastră.
// Varianta De bază: cl2-raspundem-in-scris. Text original: „Cățelul din ploaie”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-raspundem-in-scris-complet', baza: 'cl2-raspundem-in-scris', titlu: 'Răspundem în scris la întrebări', icon: '❓', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-raspundem-in-scris'] };
export const CAPITOLE = ['Pornim', 'Cuvintele întrebării', 'Răspunsul întreg', 'Exersăm împreună', 'Capcane', 'Regula'];

const ALBASTRU = '#e0f2fe', VERDE = '#bbf7d0', ROSU = '#fecaca';
// textul de pe tablă: titlul și rândurile; rândurile din `lumina` pulsează
const TEXT = [
  ['tt', 'Cățelul din ploaie'],
  ['r0', 'Luni după-amiază, Tudor se întorcea de la școală.'],
  ['r1', 'Lângă poarta parcului a văzut un cățel ud tot.'],
  ['r2', 'Cățelul tremura de frig și scâncea încet.'],
  ['r3', 'Tudor l-a învelit cu fularul lui verde.'],
  ['r4', 'Apoi l-a dus acasă, la bunica Maria.'],
  ['r5', 'Bunica i-a pregătit cățelului un culcuș cald.'],
  ['r6', 'Tudor l-a numit Ploiță.'],
];
const text = (lumina = []) => coloanaCuv(TEXT, 34, { m: 17, bg: '#fef9c3' }, 48).map((o) => ({ ...o, lumina: [].concat(lumina).includes(o.k), ...(o.k === 'tt' ? { bg: '#fde68a', m: 24 } : {}) }));
// cuvintele întrebării, pe două rânduri, fiecare cu ce cere
const CUVINTE = [['Cine?', 'cineva'], ['Ce?', 'ceva, ce face'], ['Unde?', 'locul'], ['Când?', 'timpul'], ['Cum?', 'felul'], ['Câți? Câte?', 'numărul'], ['De ce?', 'motivul']];
const cuvinte = (lumina = []) => CUVINTE.map(([w, l], i) => {
  const r = i < 4 ? 0 : 1, n = r ? 3 : 4, j = r ? i - 4 : i;
  return { k: `c${i}`, w, l, box: true, bg: ALBASTRU, m: 26, x: Math.round((624 * (j + 1)) / (n + 1)), y: r ? 270 : 110, lumina: lumina.includes(i) };
});
// întrebarea, răspunsul scurt (tăiat) și răspunsul întreg
const raspuns = (intrebare, scurt, intreg, taie = false) => [
  { k: 'ri', w: intrebare, box: true, bg: ALBASTRU, m: 22, x: 312, y: 70 },
  { k: 'rs', w: scurt, box: true, bg: ROSU, m: 22, x: 312, y: 175, tai: taie },
  ...(intreg ? [{ k: 'rf', w: intreg, box: true, bg: VERDE, m: 20, x: 312, y: 285, lumina: true }] : []),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să răspundem în scris la întrebări despre un text. Mai întâi, citește cu mine povestea Cățelul din ploaie.', s: { obiecte: text() } },
  { c: 'B', poza: 'arata', t: 'Luni după-amiază, Tudor se întorcea de la școală. Lângă poarta parcului a văzut un cățel ud tot. Cățelul tremura de frig și scâncea încet.', s: { obiecte: text(['r0', 'r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Tudor l-a învelit cu fularul lui verde. Apoi l-a dus acasă, la bunica Maria. Bunica i-a pregătit cățelului un culcuș cald. Tudor l-a numit Ploiță.', s: { obiecte: text(['r3', 'r4', 'r5', 'r6']) } },
  { c: 'C', poza: 'gandeste', t: 'Am înțeles povestea. Dar cum răspund în scris? La fel ca atunci când vorbesc?' },
  { c: 'B', poza: 'arata', t: 'Aproape. Când vorbim, spunem scurt: la școală. În scris, răspundem cu o propoziție întreagă. Așa o înțelege oricine, chiar dacă n-a auzit întrebarea.', s: { obiecte: text() } },

  // Cuvintele întrebării
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul pas: citim întrebarea și găsim cuvântul întrebării. El ne arată ce trebuie să căutăm în text.', s: { obiecte: cuvinte() } },
  { c: 'B', poza: 'arata', t: 'Cine întreabă despre o persoană sau un animal. Ce întreabă despre un lucru sau despre ce face cineva. Unde cere locul, iar când cere timpul.', s: { obiecte: cuvinte([0, 1, 2, 3]) } },
  { c: 'B', poza: 'arata', t: 'Cum cere felul în care s-a întâmplat ceva: încet, repede, cu grijă. Câți sau câte cer un număr. De ce cere motivul, iar răspunsul are de obicei cuvintele pentru că.', s: { obiecte: cuvinte([4, 5, 6]) } },
  { c: 'B', q: { text: 'Întrebarea Cum? ne cere…', rostit: 'Întrebarea cum ne cere ce?', var: ['felul', 'locul', 'numărul'], corect: 'felul', bine: 'Bravo! Cum ne cere felul: Cățelul scâncea încet.', rau: 'Cum ne cere felul în care se întâmplă ceva. Locul îl cere unde, iar numărul îl cer câți și câte.' } },
  { c: 'B', q: { text: 'Ce cuvânt al întrebării cere un număr?', rostit: null, var: ['Câte?', 'Cum?', 'Unde?'], corect: 'Câte?', bine: 'Corect! Câte mere? Trei mere. Câte și câți cer un număr.', rau: 'Numărul îl aflăm cu câți sau câte. De exemplu: Câte mere? Trei mere.' } },

  // Răspunsul întreg
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea pas: căutăm răspunsul în text. Întrebarea este: Unde a văzut Tudor cățelul? Căutăm locul și îl găsim în al doilea rând: lângă poarta parcului.', s: { obiecte: text(['r1']) } },
  { c: 'B', poza: 'arata', t: 'Al treilea pas: scriem răspunsul. Luăm cuvintele din întrebare și adăugăm ce am găsit: Tudor a văzut cățelul lângă poarta parcului.', s: { obiecte: raspuns('Unde a văzut Tudor cățelul?', 'Lângă poarta parcului.', 'Tudor a văzut cățelul lângă poarta parcului.', true) } },
  { c: 'B', poza: 'arata', t: 'Apoi verificăm. Începe cu literă mare? Se termină cu punct? Cuvintele sunt scrise corect, ca în text? Dacă da, răspunsul este gata.' },
  { c: 'B', q: { text: 'Cine a învelit cățelul? Care răspuns e scris bine?', rostit: 'Cine a învelit cățelul? Care răspuns este scris bine?', var: ['Tudor a învelit cățelul.', 'Tudor.', 'tudor a învelit cățelul'], corect: 'Tudor a învelit cățelul.', bine: 'Corect! E o propoziție întreagă, cu literă mare și punct.', rau: 'Răspunsul bine scris este: Tudor a învelit cățelul. Numele Tudor se scrie mereu cu literă mare, iar la sfârșit punem punct.' }, s: { obiecte: text(['r3']) } },
  { c: 'B', poza: 'arata', t: 'La întrebarea de ce, legăm răspunsul cu pentru că. De ce tremura cățelul? Nu scriem doar pentru că era frig. Scriem: Cățelul tremura pentru că îi era frig.', s: { obiecte: raspuns('De ce tremura cățelul?', 'Pentru că era frig.', 'Cățelul tremura pentru că îi era frig.', true) } },
  { c: 'B', q: { text: 'Câte personaje sunt în poveste?', rostit: null, var: ['trei', 'două', 'patru'], corect: 'trei', bine: 'Bravo! Tudor, cățelul și bunica Maria. Scriem: În poveste sunt trei personaje.', rau: 'Numărăm: Tudor, cățelul și bunica Maria. Sunt trei personaje.' }, s: { obiecte: text(['r0', 'r1', 'r4']) } },

  // Exersăm împreună
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încerci tu. Întrebarea este: Cu ce l-a învelit Tudor pe cățel? Caută în text.', s: { obiecte: text(['r3']) } },
  { c: 'C', poza: 'bucuros', t: 'Cu fularul lui verde!' },
  { c: 'B', poza: 'arata', t: 'Ai găsit răspunsul! Dar l-ai spus scurt, ca la vorbire. Hai să-l scriem întreg, cu cuvintele întrebării: Tudor l-a învelit pe cățel cu fularul lui verde.', s: { obiecte: [{ k: 'ri', w: 'Cu ce l-a învelit Tudor pe cățel?', box: true, bg: ALBASTRU, m: 22, x: 312, y: 60 }], creta: ['Tudor l-a învelit pe cățel', 'cu fularul lui verde.'], cretaY: 170 } },
  { c: 'B', q: { text: 'Cum l-a numit Tudor pe cățel? Alege răspunsul întreg.', rostit: null, var: ['Tudor l-a numit Ploiță.', 'Ploiță.', 'Tudor l-a numit Fularul.'], corect: 'Tudor l-a numit Ploiță.', bine: 'Bravo! Ai găsit numele în ultimul rând și ai scris o propoziție întreagă.', rau: 'Ultimul rând spune: Tudor l-a numit Ploiță. Asta e propoziția întreagă.' }, s: { obiecte: text(['r6']), creta: [] } },
  { c: 'B', q: { text: 'Când se întorcea Tudor de la școală?', rostit: null, var: ['Tudor se întorcea luni după-amiază.', 'Tudor se întorcea duminică.', 'Luni.'], corect: 'Tudor se întorcea luni după-amiază.', bine: 'Corect! Timpul e scris chiar în primul rând: luni după-amiază.', rau: 'Primul rând spune: luni după-amiază. Răspunsul întreg este: Tudor se întorcea luni după-amiază.' }, s: { obiecte: text(['r0']) } },

  // Capcane
  { cap: 4, c: 'B', poza: 'arata', t: 'Prima capcană: întrebarea pusă chiar ție. Ce carte citești? Nu scrii tu citești. Răspunzi despre tine: Eu citesc o carte cu zâne.', s: { obiecte: raspuns('Ce carte citești?', 'Tu citești o carte cu zâne.', 'Eu citesc o carte cu zâne.', true) } },
  { c: 'B', q: { text: 'Ce ai mâncat la micul dejun? Care răspuns e bun?', rostit: null, var: ['Am mâncat un ou fiert.', 'Ai mâncat un ou fiert.', 'Ou.'], corect: 'Am mâncat un ou fiert.', bine: 'Bravo! Întrebarea e pusă ție, deci răspunzi despre tine: am mâncat.', rau: 'Întrebarea spune ai mâncat, adică tu. Răspunzi despre tine: Am mâncat un ou fiert.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: întrebările cu da sau nu. Era cățelul ud? Nu scriem doar da. Scriem: Da, cățelul era ud. După da sau nu punem virgulă.', s: { obiecte: raspuns('Era cățelul ud?', 'Da.', 'Da, cățelul era ud.', true) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: răspunsul inventat. La întrebările despre text scriem doar ce spune textul. Dacă textul nu spune ceva, nu ghicim.', s: { obiecte: text() } },
  { c: 'B', q: { text: 'Ce culoare avea Ploiță? Ce faci?', rostit: null, var: ['Textul nu spune.', 'Ploiță era maro.', 'Ploiță era alb.'], corect: 'Textul nu spune.', bine: 'Corect! Textul spune că fularul era verde, dar nu spune ce culoare avea cățelul. Nu inventăm.', rau: 'Caută în text: nu scrie nicăieri ce culoare avea cățelul. Verde era fularul. Nu inventăm.' } },
  { c: 'B', poza: 'bucuros', t: 'Uneori, întrebarea cere chiar părerea ta: Ți-a plăcut ce a făcut Tudor? Atunci răspunsul vine de la tine, dar tot întreg: Mi-a plăcut, pentru că Tudor a ajutat un cățel.', s: { obiecte: [{ k: 'ri', w: 'Ți-a plăcut ce a făcut Tudor?', box: true, bg: ALBASTRU, m: 22, x: 312, y: 70 }, { k: 'rf', w: 'Mi-a plăcut, pentru că Tudor a ajutat un cățel.', box: true, bg: VERDE, m: 20, x: 312, y: 200, lumina: true }, { k: 'inima', e: '💛', x: 312, y: 320, m: 70 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte pașii unui răspuns scris.', s: { obiecte: [], card: { titlu: '⭐ Răspundem în scris', randuri: ['Găsim cuvântul întrebării: cine, ce, unde, când, cum, câte, de ce.', 'Căutăm răspunsul în text și nu inventăm.', 'Scriem o propoziție întreagă, cu literă mare și punct.', 'La de ce, răspundem cu pentru că. După da sau nu, punem virgulă.', 'La întrebările puse ție, răspunzi cu eu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Repetă cuvintele întrebării și adaugă răspunsul din text, cu literă mare și punct.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce cuvânt al întrebării cere timpul?', null, 'Când?', ['Unde?', 'Cine?'], 'Timpul: ieri, luni, dimineața.'),
    b('Cum începe un răspuns scris?', null, 'cu literă mare', ['cu literă mică', 'cu virgulă'], 'Orice propoziție începe cu literă mare.'),
    b('Ce cuvânt al întrebării cere un număr?', null, 'Câte?', ['Cum?', 'Unde?'], 'Câte mere? Trei mere.'),
    // mediu
    e('Cine a găsit cățelul? Care răspuns e întreg?', null, 'Tudor a găsit cățelul.', ['Tudor.', 'a găsit cățelul']),
    e('Unde te joci în pauză? Care răspuns e bun?', null, 'Mă joc în curtea școlii.', ['Te joci în curte.', 'Curtea.'], 'Întrebarea e pentru tine, deci răspunzi despre tine.'),
    e('Este mărul copt? Care răspuns e întreg?', null, 'Da, mărul este copt.', ['Da.', 'Este.'], 'După da punem virgulă și scriem toată propoziția.'),
    // de gândire
    e('De ce a luat Ana umbrela? Alege răspunsul întreg.', null, 'Ana a luat umbrela pentru că ploua.', ['Pentru că.', 'Ploua.'], 'La de ce, legăm răspunsul cu pentru că.'),
    e('Textul nu spune câți ani are Tudor. Ce faci?', null, 'nu inventez', ['ghicesc un număr', 'scriu zece ani'], 'Scriem doar ce spune textul.'),
  ];
}
