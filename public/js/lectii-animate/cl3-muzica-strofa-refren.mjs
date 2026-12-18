// Muzică și mișcare, clasa a III-a: Strofa și refrenul, un pas mai departe: harta cântecului (S, R, S, R),
// introducerea instrumentală, ce spun strofele și ce spune refrenul; scriem o strofă nouă cu tot atâtea silabe,
// ca să încapă pe melodie. Cântec original: „Toamna în livadă”, de Noti. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-strofa-refren', titlu: 'Harta cântecului: strofe, refren și o strofă nouă', icon: '🗺️', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['3-muzica-strofa-refren'] };
export const CAPITOLE = ['Pornim', 'Harta cântecului', 'Ce spune refrenul', 'Scriem o strofă', 'Regula'];

const STROFA = '#fde68a';
const REFREN = '#bfdbfe';
const INTRO = '#bbf7d0';
const vers = (k, w, y, bg, m = 24) => ({ k, w, box: true, bg, m, x: 312, y });
// Harta: un șir de căsuțe colorate (S = strofa, R = refrenul, I = introducerea).
const harta = (sir, y = 300, lum = []) => sir.map((t, i) => ({ k: `h${i}`, w: t === 'I' ? 'Intro' : t, box: true, m: 26, bg: t === 'S' ? STROFA : t === 'R' ? REFREN : INTRO, x: Math.round((624 * (i + 1)) / (sir.length + 1)), y, ...(lum.includes(i) ? { lumina: true } : {}) }));

const S1 = [vers('s1a', 'Toamna vine în livadă,', 60, STROFA), vers('s1b', 'Mere roșii stau pe ram.', 115, STROFA)];
const R = [vers('ra', 'Hai, copii, la cules,', 185, REFREN), vers('rb', 'Toamna dă belșug ales!', 240, REFREN)];
const S2 = [vers('s2a', 'Strângem merele în coșuri,', 60, STROFA), vers('s2b', 'Pentru iarnă le păstrăm.', 115, STROFA)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi ce sunt versul, strofa și refrenul. Azi desenăm harta unui cântec întreg și scriem chiar noi o strofă nouă!', s: { obiecte: [{ k: 'mar', e: '🍎', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Harta unui cântec? Ca o hartă cu drumuri?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cam așa! Am compus cântecul Toamna în livadă. Prima strofă: Toamna vine în livadă, mere roșii stau pe ram. Apoi refrenul: Hai, copii, la cules, toamna dă belșug ales!', s: { obiecte: [...S1, ...R, ...harta(['S', 'R'], 330)] } },
  { c: 'B', poza: 'arata', t: 'A doua strofă: Strângem merele în coșuri, pentru iarnă le păstrăm. Și iar refrenul. Pe hartă, strofa o notăm cu litera S, iar refrenul cu litera R.', s: { obiecte: [...S2, ...R, ...harta(['S', 'R', 'S', 'R'], 330, [2, 3])] } },
  { c: 'B', q: { text: 'Un cântec are trei strofe, iar după fiecare vine refrenul. Câte căsuțe are harta lui?', var: ['șase', 'trei', 'patru'], corect: 'șase', bine: 'Corect! Strofă și refren, de trei ori: șase căsuțe.', rau: 'Fiecare strofă are după ea un refren: S, R, S, R, S, R. Sunt șase căsuțe.' }, s: { obiecte: harta(['S', 'R', 'S', 'R', 'S', 'R'], 200) } },
  { c: 'B', poza: 'arata', t: 'Unele cântece au la început o introducere: instrumentele cântă puțin singure, ca să ne pregătească vocile. Pe hartă o punem în fața primei strofe.', s: { obiecte: [...harta(['I', 'S', 'R', 'S', 'R'], 200, [0]), { k: 'pian', e: '🎹', m: 70, x: 104, y: 90 }] } },
  { c: 'B', q: { text: 'Cine cântă introducerea unui cântec?', var: ['instrumentele', 'publicul', 'nimeni'], corect: 'instrumentele', bine: 'Bravo! În introducere, instrumentele cântă singure.', rau: 'Introducerea o cântă instrumentele, înainte să intre vocile.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Strofele povestesc: în fiecare se întâmplă ceva nou. Întâi vine toamna, apoi strângem merele. Refrenul spune ideea cea mai importantă a cântecului.', s: { obiecte: [{ k: 'p1', w: 'Strofele: povestea, pas cu pas', box: true, bg: STROFA, m: 26, x: 312, y: 130 }, { k: 'p2', w: 'Refrenul: ideea principală', box: true, bg: REFREN, m: 26, x: 312, y: 230 }] } },
  { c: 'C', poza: 'gandeste', t: 'De asta țin minte refrenul cel mai repede? Pentru că se repetă și spune lucrul principal?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! De multe ori, refrenul are și o melodie a lui, diferită de a strofei, ușor de ținut minte. Când învățăm un cântec nou, începem adesea cu refrenul.' },
  { c: 'B', q: { text: 'În ce parte a cântecului se întâmplă lucruri noi?', var: ['în strofe', 'în refren', 'în introducere'], corect: 'în strofe', bine: 'Corect! Fiecare strofă aduce ceva nou, refrenul rămâne la fel.', rau: 'Refrenul se repetă la fel. Lucrurile noi le aflăm din strofe.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Vrem o strofă nouă. Ca să încapă pe aceeași melodie, numărăm silabele. Toam-na vi-ne în li-va-dă are opt silabe. Me-re ro-șii stau pe ram are șapte.', s: { obiecte: [vers('n1', 'Toam-na vi-ne în li-va-dă', 110, STROFA), { k: 'c1', w: '8 silabe', m: 26, c: STROFA, x: 312, y: 165 }, vers('n2', 'Me-re ro-șii stau pe ram', 240, STROFA), { k: 'c2', w: '7 silabe', m: 26, c: STROFA, x: 312, y: 295 }] } },
  { c: 'C', poza: 'gandeste', t: 'Deci și versurile mele trebuie să aibă tot opt și șapte silabe?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Altfel nu încap pe note: ori rămân note fără cuvinte, ori cuvinte fără note. Eu am încercat așa: Bunica face plăcintă, cu ea toți ne ospătăm.', s: { obiecte: [vers('n1', 'Bu-ni-ca fa-ce plă-cin-tă', 110, INTRO), { k: 'c1', w: '? silabe', m: 26, c: INTRO, x: 312, y: 165 }, vers('n2', 'Cu ea toți ne os-pă-tăm', 240, INTRO), { k: 'c2', w: '7 silabe', m: 26, c: INTRO, x: 312, y: 295 }] } },
  { c: 'B', q: { text: 'Bu-ni-ca fa-ce plă-cin-tă. Câte silabe are versul?', var: ['opt', 'șapte', 'șase'], corect: 'opt', bine: 'Corect! Opt silabe, la fel ca primul vers al strofei. Încape pe melodie.', rau: 'Numărăm: bu, ni, ca, fa, ce, plă, cin, tă. Sunt opt silabe.' } },
  { c: 'B', q: { text: 'Primul vers al strofei trebuie să aibă opt silabe. Care vers se potrivește?', var: ['Frunze galbene coboară', 'Cad frunzele', 'Toamna'], corect: 'Frunze galbene coboară', bine: 'Bravo! Frun-ze gal-be-ne co-boa-ră: opt silabe.', rau: 'Frun-ze gal-be-ne co-boa-ră are opt silabe. Celelalte sunt prea scurte.' }, s: { obiecte: [{ k: 'frunza', e: '🍂', m: 110, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău: scrie două versuri despre toamnă, unul de opt silabe și unul de șapte. Cântă-le pe melodia strofei, iar toată clasa îți răspunde cu refrenul.', s: { obiecte: harta(['S', 'R', 'S', 'R', 'S', 'R'], 200, [4]) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: harta arată ordinea strofelor și a refrenului, iar o strofă nouă are tot atâtea silabe ca celelalte.', s: { obiecte: [], card: { titlu: '⭐ Harta cântecului', randuri: ['Strofa: S. Refrenul: R. Harta: S, R, S, R', 'Strofele povestesc, refrenul spune ideea principală', 'O strofă nouă are tot atâtea silabe ca celelalte', 'Introducerea: instrumentele cântă singure, la început'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pe hartă, strofa e S, refrenul e R. Strofele povestesc, refrenul se repetă la fel. Versurile noi au tot atâtea silabe.' });
  return [
    e('Pe harta cântecului, refrenul îl notăm cu litera...', null, 'R', ['S', 'T']),
    e('Un cântec cu două strofe și refren are harta...', null, 'S, R, S, R', ['S, S, R', 'R, R, S']),
    e('Ideea principală a cântecului o găsim de obicei în...', null, 'refren', ['introducere', 'ultima silabă']),
    e('Versurile unei strofe noi trebuie să aibă...', null, 'tot atâtea silabe', ['oricâte silabe', 'o singură silabă']),
    e('Partea de la început, în care cântă doar instrumentele, este...', null, 'introducerea', ['refrenul', 'strofa']),
    e('Câte silabe are versul Me-re ro-șii stau pe ram?', null, 'șapte', ['opt', 'cinci']),
  ];
}
