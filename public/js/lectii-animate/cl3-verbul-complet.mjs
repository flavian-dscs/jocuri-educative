// Limba și literatura română, clasa a III-a (varianta Completă): verbul – definiția (partea de vorbire care arată
// acțiunea sau starea); îl găsim cu întrebările ce face? / ce fac?; numărul verbului (singular, plural) și
// potrivirea cu cine face acțiunea (elevii scriu); timpul verbului: prezent, trecut, viitor, cu cuvintele care
// ne ajută (acum, ieri, mâine); verbul din mai multe cuvinte (am alergat, voi desena, se joacă); capcane:
// substantiv sau verb (înotul – înoată), este și are sunt tot verbe, verbele cu „se”; aplicăm: planul
// unui weekend la viitor și trecerea la trecut. Text original: „Ziua sportului”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-verbul-complet', baza: 'cl3-verbul', titlu: 'Verbul: cuvântul care face ceva', icon: '🏃', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, programa: ['3-romana-verbul'], joc: '/games/academia-cuvintelor/' };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const FARA = [
  { k: 'pi', e: '🐈', m: 90, x: 312, y: 90 },
  { k: 'p1', w: 'Pisica ▢ pe pervaz.', box: true, bg: '#fecaca', m: 30, x: 312, y: 220 },
];
const CU = [
  { k: 'pi', e: '😴', m: 90, x: 312, y: 90 },
  { k: 'p1', w: 'Pisica doarme pe pervaz.', box: true, bg: '#bbf7d0', m: 30, x: 312, y: 220 },
];
const DEF = [
  { k: 'def', w: 'Verbul arată:', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 45 },
  { k: 'ha', w: 'acțiunea: ce face cineva', box: true, bg: '#fde68a', m: 20, x: 170, y: 120 },
  { k: 'hs', w: 'starea: cum este, unde stă', box: true, bg: '#e0f2fe', m: 20, x: 454, y: 120 },
];
const ACTIUNI = coloanaCuv([['a1', '✍️ scrie'], ['a2', '🏃 aleargă'], ['a3', '🔨 construiește'], ['a4', '🎤 cântă']], 190, { m: 20 }, 54, 170);
const STARI = coloanaCuv([['s1', '😴 doarme'], ['s2', '📚 stă pe raft'], ['s3', '🤫 tace'], ['s4', '🌳 există']], 190, { m: 20 }, 54, 454);
const INTREBARI = [
  { k: 'i1', w: 'Copilul citește.', box: true, m: 26, x: 170, y: 80 },
  { k: 'i2', w: 'Copiii citesc.', box: true, m: 26, x: 454, y: 80 },
  { k: 'i3', w: 'Ce face? citește', box: true, bg: '#bbf7d0', m: 22, x: 170, y: 170 },
  { k: 'i4', w: 'Ce fac? citesc', box: true, bg: '#bbf7d0', m: 22, x: 454, y: 170 },
  { k: 'i5', w: 'singular: face unul', m: 20, c: '#bfdbfe', x: 170, y: 250 },
  { k: 'i6', w: 'plural: fac mai mulți', m: 20, c: '#fbcfe8', x: 454, y: 250 },
];
const TIMP = [
  { k: 'ax', w: '────────────────────────────', m: 26, c: '#94a3b8', x: 312, y: 100 },
  { k: 't1', w: 'TRECUT', box: true, bg: '#e0f2fe', m: 22, x: 110, y: 60 },
  { k: 't2', w: 'PREZENT', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 60 },
  { k: 't3', w: 'VIITOR', box: true, bg: '#fde68a', m: 22, x: 514, y: 60 },
  { k: 'w1', w: 'ieri, săptămâna trecută', m: 16, c: '#e0f2fe', x: 110, y: 140 },
  { k: 'w2', w: 'acum, azi', m: 16, c: '#bbf7d0', x: 312, y: 140 },
  { k: 'w3', w: 'mâine, la anul', m: 16, c: '#fde68a', x: 514, y: 140 },
  { k: 'e1', w: 'Ieri am desenat.', box: true, m: 18, x: 110, y: 220 },
  { k: 'e2', w: 'Acum desenez.', box: true, m: 18, x: 312, y: 220 },
  { k: 'e3', w: 'Mâine voi desena.', box: true, m: 18, x: 514, y: 220 },
];
const timp = (chei) => cu(TIMP, chei, { lumina: true });
const MULTE = [
  { k: 'm0', w: 'Un verb poate avea mai multe cuvinte:', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 50 },
  ...coloanaCuv([['m1', 'am alergat'], ['m2', 'voi desena'], ['m3', 'va ploua'], ['m4', 'se joacă']], 130, { m: 26, bg: '#fde68a' }, 66),
];
const TEXT = [
  { k: 'titlu', w: 'Ziua sportului', x: 312, y: 40, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Ieri, clasa noastră a organizat o zi de sport.'],
    ['r1', 'Unii colegi au alergat, alții au sărit coarda.'],
    ['r2', 'Acum, Dana stă pe bancă și bea apă.'],
    ['r3', 'Mâine, toți vom primi câte o diplomă.'],
  ], 110, { m: 19 }, 66),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const DUBLU = (w1, l1, w2, l2) => [
  { k: 'd1', w: w1, box: true, bg: '#e0f2fe', m: 24, x: 312, y: 110 },
  { k: 'd1l', w: l1, m: 18, c: '#e0f2fe', x: 312, y: 160 },
  { k: 'd2', w: w2, box: true, bg: '#bbf7d0', m: 24, x: 312, y: 250 },
  { k: 'd2l', w: l2, m: 18, c: '#bbf7d0', x: 312, y: 300 },
];
const PLAN = [
  { k: 'cal', e: '🗓️', m: 70, x: 312, y: 50 },
  ...coloanaCuv([['v1', 'Sâmbătă voi merge la bunici.'], ['v2', 'Vom culege mere.'], ['v3', 'Vom face o plăcintă.']], 150, { m: 24, bg: '#fef9c3' }, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg despre verb. Verbul este inima propoziției: fără el, nu se întâmplă nimic.' },
  { c: 'B', poza: 'arata', t: 'Ascultă o propoziție fără verb: Pisica, pe pervaz. Ce face pisica? Nu știm! Doarme, se spală sau pândește o vrabie?', s: { obiecte: FARA } },
  { c: 'C', poza: 'bucuros', t: 'Acum am aflat: pisica doarme pe pervaz! Cuvântul doarme a lămurit totul.', s: { obiecte: CU } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată definiția. Verbul este partea de vorbire care arată acțiunea sau starea unei ființe sau a unui lucru.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Acțiunea este ceva ce facem: scrie, aleargă, construiește, cântă. Vedem mișcarea, lucrul făcut.', s: { obiecte: [...DEF, ...ACTIUNI] } },
  { c: 'B', poza: 'arata', t: 'Starea nu este o mișcare. Ne spune cum este cineva sau unde se află: bebelușul doarme, cartea stă pe raft, copilul tace, copacul există.', s: { obiecte: [...DEF, ...ACTIUNI, ...STARI] } },
  { c: 'B', q: { text: 'Ce arată verbul doarme?', rostit: null, var: ['o stare', 'o acțiune', 'un lucru'], corect: 'o stare', bine: 'Bravo! Cine doarme nu face o mișcare: se află într-o stare, starea de somn.', rau: 'Cine doarme nu face nimic, nu se mișcă. Doarme arată o stare.' } },
  { c: 'B', poza: 'arata', t: 'Cum găsim verbul? Întrebăm ce face? când e vorba de unul singur. Întrebăm ce fac? când sunt mai mulți. Copilul citește. Copiii citesc.', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Aceasta este numărul verbului. Citește este la singular: face unul. Citesc este la plural: fac mai mulți. Verbul se potrivește mereu cu cine face acțiunea.', s: { obiecte: cu(INTREBARI, ['i5', 'i6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care formă este corectă?', rostit: null, var: ['elevii scriu', 'elevii scrie'], corect: 'elevii scriu', bine: 'Corect! Elevii sunt mai mulți, deci verbul este la plural: scriu.', rau: 'Elevii sunt mai mulți. Întrebăm: ce fac elevii? Scriu. Verbul la plural se potrivește.' } },
  { c: 'B', poza: 'arata', t: 'Verbul ne spune și când are loc acțiunea. Acesta este timpul verbului. Are trei timpuri: prezent, trecut și viitor.', s: { obiecte: TIMP } },
  { c: 'B', poza: 'arata', t: 'Prezentul arată ce se întâmplă acum, chiar în clipa aceasta: Acum desenez. Ne ajută cuvintele acum și azi.', s: { obiecte: timp(['t2', 'w2', 'e2']) } },
  { c: 'B', poza: 'arata', t: 'Trecutul arată ce s-a întâmplat deja: Ieri am desenat. Ne ajută cuvintele ieri, alaltăieri, săptămâna trecută.', s: { obiecte: timp(['t1', 'w1', 'e1']) } },
  { c: 'B', poza: 'arata', t: 'Viitorul arată ce se va întâmpla mai târziu: Mâine voi desena. Ne ajută cuvintele mâine, poimâine, la anul.', s: { obiecte: timp(['t3', 'w3', 'e3']) } },
  { c: 'B', q: { text: 'Mâine vom merge la teatru. În ce timp este verbul?', rostit: null, var: ['viitor', 'trecut', 'prezent'], corect: 'viitor', bine: 'Bravo! Mâine ne arată că acțiunea se va întâmpla mai târziu. Vom merge este la viitor.', rau: 'Cuvântul mâine ne spune că acțiunea încă nu s-a întâmplat. Vom merge este la viitor.' }, s: { obiecte: timp(['t3', 'w3']) } },
  { c: 'B', poza: 'arata', t: 'Atenție! Un verb poate avea mai multe cuvinte: am alergat, voi desena, va ploua, se joacă. Toate cuvintele acestea formează împreună un singur verb.', s: { obiecte: MULTE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum căutăm verbele într-un text, Ziua sportului. Ieri, clasa noastră a organizat o zi de sport. Unii colegi au alergat, alții au sărit coarda.', s: { obiecte: lumina(['r0', 'r1']) } },
  { c: 'B', poza: 'arata', t: 'Acum, Dana stă pe bancă și bea apă. Mâine, toți vom primi câte o diplomă. Spune-mi tu: care sunt verbele din al doilea rând și în ce timp sunt?', s: { obiecte: lumina(['r2', 'r3']) } },
  { c: 'C', poza: 'gandeste', t: 'Alergat și sărit. Sunt la trecut!' },
  { c: 'B', poza: 'arata', t: 'Timpul e corect: s-au întâmplat ieri. Dar verbul trebuie luat întreg, cu tot cu au: au alergat și au sărit. Fără au, propoziția nu mai are sens.', s: { obiecte: lumina('r1') } },
  { c: 'B', q: { text: 'Care sunt verbele din rândul al treilea?', rostit: null, var: ['stă, bea', 'Dana, apă', 'bancă, bea'], corect: 'stă, bea', bine: 'Corect! Ce face Dana? Stă pe bancă și bea apă. Sunt la prezent, pentru că se întâmplă acum.', rau: 'Întrebăm: ce face Dana? Stă și bea. Dana, bancă și apă sunt substantive.' }, s: { obiecte: lumina('r2') } },
  { c: 'B', q: { text: 'Mâine, toți vom primi câte o diplomă. Care este verbul?', rostit: null, var: ['vom primi', 'primi', 'diplomă'], corect: 'vom primi', bine: 'Perfect! Verbul la viitor are două cuvinte: vom primi. Le luăm împreună.', rau: 'Ce vom face mâine? Vom primi. Verbul la viitor are două cuvinte, iar diplomă este substantiv.' }, s: { obiecte: lumina('r3') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cuvintele din aceeași familie. Înotul este sănătos: înotul este substantiv, îi putem spune un înot. Peștele înoată: înoată arată ce face, deci este verb.', s: { obiecte: DUBLU('Înotul este sănătos.', 'substantiv: un înot', 'Peștele înoată.', 'verb: ce face?') } },
  { c: 'B', q: { text: 'Care cuvânt este verb?', rostit: null, var: ['înoată', 'înotul', 'înotătorul'], corect: 'înoată', bine: 'Bravo! Ce face peștele? Înoată. Înotul și înotătorul sunt substantive.', rau: 'Întrebăm: ce face? Înoată. Putem spune un înot, un înotător: acelea sunt substantive.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: este și are nu par acțiuni, dar sunt tot verbe. Mingea este rotundă. Ana are o pisică. Le recunoaștem schimbând timpul: este, a fost, va fi.', s: { obiecte: [{ k: 'd1', w: 'Mingea este rotundă.', box: true, bg: '#e0f2fe', m: 26, x: 312, y: 80 }, { k: 'd2', w: 'Ana are o pisică.', box: true, bg: '#e0f2fe', m: 26, x: 312, y: 170 }, { k: 'd3', w: 'este → a fost → va fi', m: 24, c: '#bbf7d0', x: 312, y: 260 }, { k: 'd4', w: 'are → a avut → va avea', m: 24, c: '#bbf7d0', x: 312, y: 320 }] } },
  { c: 'B', q: { text: 'Câte verbe sunt? Ana este acasă și are o pisică.', rostit: 'Câte verbe sunt în propoziția: Ana este acasă și are o pisică?', var: [2, 1, 3], corect: 2, bine: 'Corect! Este și are sunt două verbe. Îi putem schimba timpul: a fost, a avut.', rau: 'Este și are sunt tot verbe, chiar dacă nu arată o mișcare. Sunt două verbe.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: unele verbe au alături cuvântul se. Pisica se joacă. Copiii s-au jucat. Cuvântul se face parte din verb, așa că îl luăm împreună cu el: se joacă, s-au jucat.', s: { obiecte: [{ k: 'd1', w: 'Pisica se joacă.', box: true, m: 26, x: 312, y: 90 }, { k: 'd1l', w: 'verbul: se joacă', m: 20, c: '#bbf7d0', x: 312, y: 145 }, { k: 'd2', w: 'Copiii s-au jucat.', box: true, m: 26, x: 312, y: 240 }, { k: 'd2l', w: 'verbul: s-au jucat', m: 20, c: '#bbf7d0', x: 312, y: 295 }] } },
  { c: 'B', q: { text: 'Care este verbul? Pisica se joacă cu ghemul.', rostit: 'Care este verbul din propoziția: Pisica se joacă cu ghemul?', var: ['se joacă', 'joacă', 'ghemul'], corect: 'se joacă', bine: 'Bravo! Ce face pisica? Se joacă. Cuvântul se face parte din verb.', rau: 'Întrebăm: ce face pisica? Se joacă. Luăm verbul întreg, cu tot cu se. Ghemul este substantiv.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Verbele ne ajută să povestim ce a fost și să facem planuri. Spune-mi ce planuri ai pentru weekend. Folosește verbe la viitor.', s: { obiecte: [{ k: 'cal', e: '🗓️', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'bucuros', t: 'Sâmbătă voi merge la bunici. Vom culege mere și vom face o plăcintă!', s: { obiecte: PLAN } },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Toate verbele tale sunt la viitor: voi merge, vom culege, vom face. Duminică seara, vei povesti totul la trecut.', s: { obiecte: cu(PLAN, ['v1', 'v2', 'v3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum spui la trecut: Vom culege mere?', rostit: null, var: ['am cules mere', 'culegem mere', 'vom culege mere'], corect: 'am cules mere', bine: 'Perfect! Am cules arată că lucrul s-a întâmplat deja. Culegem este la prezent.', rau: 'La trecut spunem ce s-a întâmplat deja: am cules mere. Culegem este prezent, iar vom culege este viitor.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce este verbul.', s: { obiecte: [], card: { titlu: '⭐ Verbul', randuri: ['Arată acțiunea sau starea: aleargă, doarme.', 'Îl găsim cu întrebările ce face? sau ce fac?', 'Numărul: singular sau plural, după cine face.', 'Timpul: prezent, trecut sau viitor.', 'Am alergat, voi desena: fiecare e un singur verb.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Verbul arată acțiunea sau starea. Răspunde la întrebarea: ce face?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Care cuvânt este verb?', null, 'construiește', ['constructor', 'înalt']),
    b('Ce arată verbul aleargă?', null, 'o acțiune', ['o stare', 'un lucru']),
    b('Câte verbe sunt? „Ionuț desenează și cântă.”', 'Câte verbe sunt în propoziția: Ionuț desenează și cântă?', 2, [1, 3], 'Ce face Ionuț? Desenează și cântă.'),
    // mediu
    e('Ieri am vizitat muzeul. În ce timp este verbul?', null, 'trecut', ['prezent', 'viitor'], 'Cuvântul ieri arată că acțiunea s-a întâmplat deja.'),
    e('Care formă este corectă?', null, 'florile cresc', ['florile crește'], 'Florile sunt mai multe, deci verbul este la plural.'),
    e('Care este verbul? „Mâine va ninge.”', 'Care este verbul din propoziția: Mâine va ninge?', 'va ninge', ['ninge', 'mâine'], 'Verbul la viitor are două cuvinte. Le luăm împreună.'),
    // de gândire
    e('Care cuvânt NU este verb?', 'Care cuvânt nu este verb?', 'cititorul', ['citește', 'a citit'], 'Putem spune un cititor: este substantiv.'),
    e('Cum spui la viitor: Eu desenez?', null, 'Eu voi desena.', ['Eu am desenat.', 'Eu desenam.'], 'Viitorul arată ce se va întâmpla: voi desena.'),
  ];
}
