// Limba și literatura română, clasa a III-a: prezentăm oral, după un plan – o persoană (cine este, ce face,
// un lucru deosebit), o carte (titlu și autor, pe scurt despre ce este, personajul preferat, de ce o recomandăm,
// fără să dezvăluim finalul) și o activitate (ce, când, unde, cine, ce am învățat); cum vorbim în fața clasei.
// Cărțile prezentate sunt din domeniul public (Ion Creangă). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-prezentarea', titlu: 'Prezentăm o persoană, o carte, o activitate', icon: '🎤', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-prezentarea'] };
export const CAPITOLE = ['Pornim', 'O persoană', 'O carte', 'O activitate', 'Regula'];

const plan = (lista, y = 70, bg = '#fde68a', dy = 62) => coloanaCuv(lista, y, { m: 22, bg }, dy);
const PERS = [
  { k: 'em', e: '👴🪚', x: 312, y: 70, m: 70 },
  ...coloanaCuv([
    ['t1', 'Vă prezint pe bunicul meu, Petre.'],
    ['t2', 'Este tâmplar și face jucării din lemn.'],
    ['t3', 'Mi-a construit o căsuță pentru păsări.'],
  ], 180, { m: 22 }, 70),
];
const PLAN_CARTE = plan([['c1', 'Titlul și autorul'], ['c2', 'Despre ce este, pe scurt'], ['c3', 'Personajul preferat'], ['c4', 'De ce o recomand']], 80, '#bfdbfe', 72);
const CARTE = [
  { k: 'em', e: '🐓👛', x: 312, y: 60, m: 60 },
  ...coloanaCuv([
    ['k1', 'Punguța cu doi bani, de Ion Creangă'],
    ['k2', 'Un cocoș găsește o punguță cu doi bani.'],
    ['k3', 'Preferatul meu: cocoșul curajos.'],
    ['k4', 'O recomand: e amuzantă și isteață.'],
  ], 140, { m: 20 }, 66),
];
const ACT = [
  ...['Ce?', 'Când?', 'Unde?', 'Cine?', 'Ce am învățat?'].map((w, i) => ({ k: `q${i}`, w, box: true, bg: '#fde68a', m: 20, x: 90, y: 60 + i * 72 })),
  ...[
    'am plantat zece puieți',
    'săptămâna trecută',
    'în curtea școlii',
    'toată clasa, în echipe',
    'cum se udă un copac tânăr',
  ].map((w, i) => ({ k: `r${i}`, w, box: true, m: 20, x: 380, y: 60 + i * 72 })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi să te prezinți și să prezinți un coleg. Azi învățăm să prezentăm în fața clasei o persoană, o carte și o activitate, după un plan.' },
  { c: 'C', poza: 'gandeste', t: 'Și cum fac să nu uit nimic când toți se uită la mine?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Planul te ajută. Pentru o persoană spui trei lucruri: cine este, ce face și un lucru deosebit despre ea.', s: { obiecte: plan([['p1', 'Cine este?'], ['p2', 'Ce face? Cum este?'], ['p3', 'Un lucru deosebit']], 120, '#fde68a', 90) } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum își prezintă Vlad bunicul. Vă prezint pe bunicul meu, Petre. Este tâmplar și face jucării din lemn. Mi-a construit o căsuță pentru păsări.', s: { obiecte: PERS } },
  { c: 'B', q: { text: 'Prezinți pe doamna Elena, bibliotecara școlii. Ce lucru deosebit spui?', var: ['Știe pe de rost multe poezii.', 'Are o geantă.', 'Merge pe stradă.'], corect: 'Știe pe de rost multe poezii.', bine: 'Bravo! Un lucru deosebit îi face pe colegi curioși.', rau: 'Un lucru deosebit nu e ceva ce fac toți. Știe pe de rost multe poezii e deosebit.' }, s: { obiecte: [{ k: 'em', e: '👩‍🦳📚', x: 312, y: 160, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pentru o carte, planul are patru părți: titlul și autorul, despre ce este pe scurt, personajul preferat și de ce o recomandăm.', s: { obiecte: PLAN_CARTE } },
  { c: 'B', poza: 'arata', t: 'Ascultă. Vă prezint Punguța cu doi bani, de Ion Creangă. Un cocoș găsește pe drum o punguță cu doi bani. Preferatul meu este cocoșul, pentru că e curajos. O recomand, pentru că e amuzantă și isteață.', s: { obiecte: CARTE } },
  { c: 'C', poza: 'gandeste', t: 'Și le spun colegilor și cum se termină povestea?', s: { obiecte: cu(CARTE, 'k2', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Nu! Finalul rămâne secret, ca să aibă și ei bucuria lecturii. Poți încheia cu o întrebare: Ce face cocoșul cu punguța? Citiți și veți afla!', s: { obiecte: [{ k: 'em', e: '🤫📖', x: 312, y: 130, m: 110 }, { k: 'fr', w: 'Citiți și veți afla!', box: true, bg: '#bbf7d0', m: 28, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Cu ce începi prezentarea unei cărți?', var: ['titlul și autorul', 'finalul poveștii', 'prețul cărții'], corect: 'titlul și autorul', bine: 'Corect! Întâi colegii află ce carte este și cine a scris-o.', rau: 'Începem cu titlul și autorul, ca să știe toți despre ce carte vorbim.' }, s: { obiecte: cu(PLAN_CARTE, 'c1', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce nu spunem finalul cărții?', var: ['ca să rămână curioși', 'pentru că e lung', 'pentru că e trist'], corect: 'ca să rămână curioși', bine: 'Bravo! Colegii vor dori să citească și ei cartea.', rau: 'Păstrăm finalul secret ca ceilalți să rămână curioși și să citească.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pentru o activitate răspundem la cinci întrebări: ce am făcut, când, unde, cine a participat și ce am învățat sau ce ne-a plăcut.', s: { obiecte: ACT.filter((o) => o.k.startsWith('q')) } },
  { c: 'B', poza: 'arata', t: 'Ascultă. Săptămâna trecută, toată clasa a plantat zece puieți în curtea școlii. Am lucrat în echipe. Am învățat cum se udă un copac tânăr.', s: { obiecte: ACT } },
  { c: 'B', q: { text: 'La ce întrebare răspunde „în curtea școlii”?', rostit: 'La ce întrebare răspunde: în curtea școlii?', var: ['Unde?', 'Când?', 'Cine?'], corect: 'Unde?', bine: 'Perfect! În curtea școlii arată locul.', rau: 'Locul răspunde la întrebarea: Unde?' }, s: { obiecte: cu(ACT, ['q2', 'r2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cum vorbim în fața clasei? Stăm drept, privim colegii, vorbim clar și nu prea repede. La sfârșit întrebăm: Aveți întrebări?', s: { obiecte: [{ k: 'em', e: '🧍🗣️', x: 312, y: 120, m: 100 }, ...coloanaCuv([['v1', 'drept, cu privirea la colegi'], ['v2', 'clar, nu prea repede']], 250, { m: 22, bg: '#bbf7d0' }, 66)] } },
  { c: 'C', poza: 'bucuros', t: 'Vă prezint Capra cu trei iezi, de Ion Creangă. Preferatul meu este iedul cel mic, pentru că e isteț. Cum scapă el? Citiți și veți afla!', s: { obiecte: [{ k: 'em', e: '🐐🐐🐐', x: 312, y: 160, m: 100 }] } },
  { c: 'B', q: { text: 'Ce faci când prezinți în fața clasei?', var: ['privesc colegii', 'mă uit pe geam', 'vorbesc foarte repede'], corect: 'privesc colegii', bine: 'Bravo! Privirea îi ține pe colegi atenți.', rau: 'Ne uităm la colegi și vorbim rar și clar.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum facem o prezentare.', s: { obiecte: [], card: { titlu: '⭐ Prezentarea', randuri: ['O persoană: cine este, ce face, un lucru deosebit.', 'O carte: titlul, autorul, pe scurt, preferatul, de ce o recomand. Finalul rămâne secret.', 'O activitate: ce, când, unde, cine, ce am învățat.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Prezentăm după un plan, clar, privind colegii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce spui primul când prezinți o persoană?', null, 'cine este', ['ce a mâncat', 'cât cântărește']),
    e('Ce nu spui când prezinți o carte?', null, 'finalul', ['titlul', 'autorul'], 'Finalul rămâne secret, ca ceilalți să citească.'),
    e('Cine a scris „Capra cu trei iezi”?', 'Cine a scris povestea Capra cu trei iezi?', 'Ion Creangă', ['Mihai Eminescu', 'Vasile Alecsandri']),
    e('„Săptămâna trecută” răspunde la…', 'La ce întrebare răspunde: săptămâna trecută?', 'Când?', ['Unde?', 'Cine?']),
    e('Cum încheiem prezentarea unei cărți?', null, 'Citiți și veți afla!', ['Gata, asta e tot.', 'Nu vă place.']),
    e('Cum vorbim în fața clasei?', null, 'clar și rar', ['în șoaptă', 'foarte repede']),
  ];
}
