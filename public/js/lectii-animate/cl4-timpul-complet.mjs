// Limba și literatura română, clasa a IV-a (varianta Completă): timpul acțiunii, pe larg – termenii (timpul arată
// când se petrece acțiunea față de clipa în care vorbim; indiciile de timp); axa timpului; mai multe forme ale
// trecutului (am construit / construia / era odată) și ale viitorului (voi construi / o să construiesc / am să construiesc);
// prezentul pentru ce facem de obicei și pentru ce e mereu adevărat; capcane: prezentul cu sens de viitor
// (mâine plec), am plecat și am să plec, timpurile amestecate fără motiv (ieri mergem); aplicăm: notițele unei
// excursii trecute la trecut, timpul potrivit fiecărui fel de text. Varianta De bază: cl4-timpul.
// Texte originale: biletul Irinei, „Scrisoare din tabără” și notițele lui Matei, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-timpul-complet', baza: 'cl4-timpul', titlu: 'Când se petrece acțiunea? Trecut, prezent, viitor', icon: '⏳', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-timpul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const C_TR = '#e0f2fe', C_PR = '#bbf7d0', C_VI = '#fde68a';
const lumina = (lista, chei) => cu(lista, chei, { lumina: true });
const BILET = [
  { k: 'pis', e: '🐱', x: 312, y: 60, m: 70 },
  ...coloanaCuv([
    ['b1', 'Ieri am găsit un pui de pisică.'],
    ['b2', 'Acum doarme în coșul meu.'],
    ['b3', 'Mâine îl vom duce la veterinar.'],
  ], 160, { m: 22 }, 70),
];
const BILET_C = cu(cu(cu(BILET, 'b1', { bg: C_TR }), 'b2', { bg: C_PR }), 'b3', { bg: C_VI });
const TERMENI = coloanaCuv([
  ['m1', 'timpul: când se petrece acțiunea, față de acum'],
  ['m2', 'clipa în care vorbim: acum'],
  ['m3', 'indiciile de timp: cuvintele care spun când'],
], 100, { m: 20, bg: '#e0f2fe' }, 90);
const AXA = [
  { k: 'ax', w: '──────────────────────────────', m: 26, c: '#94a3b8', x: 312, y: 100 },
  { k: 't1', w: 'TRECUT', l: 'înainte', box: true, bg: C_TR, m: 22, x: 110, y: 50 },
  { k: 't2', w: 'PREZENT', box: true, bg: C_PR, m: 22, x: 312, y: 50 },
  { k: 't3', w: 'VIITOR', l: 'după', box: true, bg: C_VI, m: 22, x: 514, y: 50 },
  { k: 'acum', e: '📍', l: 'clipa în care vorbim', x: 312, y: 112, m: 34 },
];
const INDICII = [
  ...AXA.slice(0, 4),
  ...coloanaCuv([['i1', 'ieri'], ['i2', 'odinioară'], ['i3', 'anul trecut'], ['i4', 'pe vremuri']], 150, { m: 18, bg: C_TR }, 52, 110),
  ...coloanaCuv([['i5', 'acum'], ['i6', 'azi'], ['i7', 'în prezent']], 150, { m: 18, bg: C_PR }, 52, 312),
  ...coloanaCuv([['i8', 'mâine'], ['i9', 'curând'], ['i10', 'peste o lună'], ['i11', 'la anul']], 150, { m: 18, bg: C_VI }, 52, 514),
];
const TRECUT = [
  { k: 'h', w: 'TRECUTUL are mai multe forme', box: true, bg: C_TR, m: 22, x: 312, y: 45 },
  { k: 'f1', w: 'am construit', l: 'acțiune încheiată', box: true, m: 24, x: 160, y: 125 },
  { k: 'f2', w: 'construia', l: 'acțiune care dura sau se repeta', box: true, m: 24, x: 464, y: 125 },
  { k: 'f3', w: 'În fiecare vară, bunicul construia zmeie.', box: true, bg: '#fef9c3', m: 19, x: 312, y: 240 },
  { k: 'f4', w: 'Era odată…', box: true, bg: '#fef9c3', m: 22, x: 312, y: 315 },
];
const VIITOR = [
  { k: 'h', w: 'VIITORUL are mai multe forme', box: true, bg: C_VI, m: 22, x: 312, y: 45 },
  ...coloanaCuv([['f1', 'voi construi'], ['f2', 'o să construiesc'], ['f3', 'am să construiesc']], 130, { m: 26 }, 80, 200),
  { k: 'g1', w: 'din cărți', m: 18, c: '#fde68a', x: 470, y: 130 },
  { k: 'g2', w: 'de zi cu zi', m: 18, c: '#fde68a', x: 470, y: 210 },
  { k: 'g3', w: 'tot de zi cu zi', m: 18, c: '#fde68a', x: 470, y: 290 },
];
const PREZENT = [
  { k: 'h', w: 'PREZENTUL arată și:', box: true, bg: C_PR, m: 22, x: 312, y: 45 },
  { k: 'p1', e: '🪥', x: 160, y: 125, m: 70 },
  { k: 'p2', e: '🌍', x: 464, y: 125, m: 70 },
  { k: 'p3', w: 'ce facem de obicei', box: true, bg: C_PR, m: 20, x: 160, y: 215 },
  { k: 'p4', w: 'ce e mereu adevărat', box: true, bg: C_PR, m: 20, x: 464, y: 215 },
  { k: 'p5', w: 'În fiecare dimineață', m: 17, c: '#ffffff', x: 160, y: 285 },
  { k: 'p6', w: 'mă spăl pe dinți.', m: 17, c: '#ffffff', x: 160, y: 315 },
  { k: 'p7', w: 'Pământul se învârte', m: 17, c: '#ffffff', x: 464, y: 285 },
  { k: 'p8', w: 'în jurul Soarelui.', m: 17, c: '#ffffff', x: 464, y: 315 },
];
const titluS = { k: 'ts', w: 'Scrisoare din tabără', x: 312, y: 35, m: 24, c: '#fde68a' };
const SCRISOARE = [titluS, ...coloanaCuv([
  ['s0', 'Dragă bunico,'],
  ['s1', 'De trei zile sunt la munte, în tabără.'],
  ['s2', 'Ieri am urcat până la o cascadă.'],
  ['s3', 'Acum stau lângă foc și îți scriu.'],
  ['s4', 'Mâine o să coborâm la lac.'],
  ['s5', 'Te îmbrățișez, Sorin'],
], 85, { m: 18 }, 54)];
const scris = (chei) => cu(SCRISOARE, chei, { lumina: true, bg: '#fde68a' });
const DOUA = (w1, l1, w2, l2, bg1 = C_TR, bg2 = C_VI) => [
  { k: 'd1', w: w1, l: l1, box: true, bg: bg1, m: 26, x: 312, y: 110 },
  { k: 'd2', w: w2, l: l2, box: true, bg: bg2, m: 26, x: 312, y: 250 },
];
const titluM = { k: 'tm', w: 'Excursia lui Matei', x: 312, y: 35, m: 24, c: '#fde68a' };
const NOTITE = [titluM,
  { k: 'n0', w: 'Notițele, scrise pe loc:', m: 18, c: '#bbf7d0', x: 160, y: 80 },
  ...coloanaCuv([['n1', 'Urcăm în autobuz.'], ['n2', 'Vizităm muzeul.'], ['n3', 'Vedem un schelet de dinozaur.']], 130, { m: 18, bg: C_PR }, 60, 160),
  { k: 'din', e: '🦖', x: 480, y: 200, m: 100 },
];
const POVESTE = [titluM,
  { k: 'n0', w: 'Notițele, scrise pe loc:', m: 18, c: '#bbf7d0', x: 160, y: 80 },
  ...coloanaCuv([['n1', 'Urcăm în autobuz.'], ['n2', 'Vizităm muzeul.'], ['n3', 'Vedem un schelet de dinozaur.']], 130, { m: 17, bg: C_PR }, 60, 160),
  { k: 'o0', w: 'Povestea, a doua zi:', m: 18, c: '#e0f2fe', x: 464, y: 80 },
  ...coloanaCuv([['o1', 'Ieri am urcat în autobuz.'], ['o2', 'Am vizitat muzeul.'], ['o3', '…']], 130, { m: 17, bg: C_TR }, 60, 464),
];
const POVESTE2 = [
  ...cu(POVESTE, 'o3', { w: 'Am văzut un schelet de dinozaur.', m: 15 }),
  { k: 'o4', w: 'Data viitoare vom merge la planetariu.', box: true, bg: C_VI, m: 18, x: 312, y: 340, lumina: true },
];
const TEXTE = [
  { k: 'x1', e: '📖', l: 'povestea, jurnalul', x: 110, y: 100, m: 70 },
  { k: 'x2', e: '🧁', l: 'rețeta, instrucțiunile', x: 312, y: 100, m: 70 },
  { k: 'x3', e: '💌', l: 'invitația, planul', x: 514, y: 100, m: 70 },
  { k: 'y1', w: 'mai ales TRECUT', box: true, bg: C_TR, m: 20, x: 110, y: 230 },
  { k: 'y2', w: 'mai ales PREZENT', box: true, bg: C_PR, m: 20, x: 312, y: 230 },
  { k: 'y3', w: 'mai ales VIITOR', box: true, bg: C_VI, m: 20, x: 514, y: 230 },
  { k: 'z1', w: 'A fost odată…', m: 17, c: '#e0f2fe', x: 110, y: 300 },
  { k: 'z2', w: 'Se amestecă făina.', m: 17, c: '#bbf7d0', x: 312, y: 300 },
  { k: 'z3', w: 'Te vom aștepta!', m: 17, c: '#fde68a', x: 514, y: 300 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cercetăm pe larg timpul acțiunii. Când povestești ceva, verbele îi spun celui care ascultă dacă a fost, este sau va fi.' },
  { c: 'B', poza: 'arata', t: 'Ascultă biletul Irinei. Ieri am găsit un pui de pisică. Acum doarme în coșul meu. Mâine îl vom duce la veterinar. Trei propoziții, trei momente diferite.', s: { obiecte: BILET } },
  { c: 'C', poza: 'gandeste', t: 'Prima e la trecut, a doua la prezent, a treia la viitor. Dar după ce îmi dau seama, de fapt?', s: { obiecte: BILET_C } },
  { c: 'B', poza: 'arata', t: 'După forma verbului și după indiciile de timp. Iată termenii lecției. Timpul arată când se petrece acțiunea față de clipa în care vorbim. Indiciile de timp sunt cuvintele care spun când.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Față de ce stabilim timpul unei acțiuni?', rostit: null, var: ['clipa în care vorbim', 'lungimea propoziției', 'numărul de cuvinte'], corect: 'clipa în care vorbim', bine: 'Corect! Ce s-a petrecut înainte de clipa vorbirii e trecut, ce se petrece în ea e prezent, ce urmează e viitor.', rau: 'Ne raportăm mereu la clipa în care vorbim: înainte e trecutul, acum e prezentul, după e viitorul.' }, s: { obiecte: lumina(TERMENI, 'm2') } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Așezăm clipa în care vorbim în mijlocul axei timpului. Tot ce s-a petrecut înainte stă în stânga: este trecutul. Tot ce va urma stă în dreapta: este viitorul.', s: { obiecte: AXA } },
  { c: 'B', poza: 'arata', t: 'Indiciile de timp se așază și ele pe axă. Pentru trecut: ieri, odinioară, anul trecut, pe vremuri. Pentru prezent: acum, azi, în prezent. Pentru viitor: mâine, curând, peste o lună, la anul.', s: { obiecte: INDICII } },
  { c: 'B', poza: 'arata', t: 'Trecutul are mai multe forme. Am construit arată o acțiune încheiată. Construia arată o acțiune care dura sau se repeta: în fiecare vară, bunicul construia zmeie. Iar cu era odată încep multe povești.', s: { obiecte: TRECUT } },
  { c: 'B', poza: 'arata', t: 'Și viitorul are mai multe forme. Voi construi este forma îngrijită, din cărți. O să construiesc și am să construiesc sunt formele din vorbirea de zi cu zi. Toate trei arată același viitor.', s: { obiecte: VIITOR } },
  { c: 'B', q: { text: 'Care formă NU este la viitor?', rostit: 'Care formă nu este la viitor?', var: ['am construit', 'o să construiesc', 'voi construi'], corect: 'am construit', bine: 'Bravo! Am construit arată ceva încheiat, deci e la trecut. Celelalte două spun ce va urma.', rau: 'O să construiesc și voi construi spun ce va urma. Am construit arată ceva încheiat: este la trecut.' }, s: { obiecte: lumina(VIITOR, ['f1', 'f2']) } },
  { c: 'B', poza: 'arata', t: 'Prezentul nu înseamnă doar clipa aceasta. Îl folosim și pentru ce facem de obicei: în fiecare dimineață mă spăl pe dinți. Și pentru ce este mereu adevărat: Pământul se învârte în jurul Soarelui.', s: { obiecte: PREZENT } },
  { c: 'B', q: { text: 'Albinele fac miere. Ce arată prezentul aici?', rostit: null, var: ['ceva mereu adevărat', 'ceva încheiat', 'un plan'], corect: 'ceva mereu adevărat', bine: 'Corect! Albinele fac miere și ieri, și azi, și mâine. Prezentul spune aici un adevăr care nu trece.', rau: 'Albinele fac miere mereu, nu doar în clipa aceasta. Prezentul arată aici ceva mereu adevărat.' }, s: { obiecte: [{ k: 'alb', e: '🐝', x: 312, y: 120, m: 100 }, { k: 'pa', w: 'Albinele fac miere.', box: true, bg: C_PR, m: 28, x: 312, y: 270 }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum citim împreună o scrisoare din tabără. Dragă bunico, de trei zile sunt la munte, în tabără. Ieri am urcat până la o cascadă.', s: { obiecte: scris(['s1', 's2']) } },
  { c: 'B', poza: 'arata', t: 'Acum stau lângă foc și îți scriu. Mâine o să coborâm la lac. Spune-mi tu: în ce timp sunt verbele din aceste două propoziții?', s: { obiecte: scris(['s3', 's4']) } },
  { c: 'C', poza: 'gandeste', t: 'Stau și scriu sunt la prezent, pentru că se petrec acum. Dar o să coborâm nu seamănă cu vom coborî. Mai e viitor?' },
  { c: 'B', poza: 'bucuros', t: 'Este viitor! O să coborâm înseamnă același lucru ca vom coborî, doar că e forma de zi cu zi. Și indiciul mâine ne confirmă asta.', s: { obiecte: scris('s4') } },
  { c: 'B', q: { text: 'Ieri am urcat până la o cascadă. Care este verbul și ce timp are?', rostit: null, var: ['am urcat, trecut', 'urcat, prezent', 'cascadă, trecut'], corect: 'am urcat, trecut', bine: 'Perfect! Verbul are două cuvinte, am urcat, și arată o acțiune încheiată. Indiciul ieri o confirmă.', rau: 'Verbul este am urcat, luat întreg, iar cascadă este un substantiv. Acțiunea s-a încheiat ieri: este trecut.' }, s: { obiecte: scris('s2') } },
  { c: 'B', poza: 'arata', t: 'Ai observat primul rând? De trei zile sunt la munte. Verbul sunt este la prezent: Sorin e acolo și acum. Indiciul de trei zile spune doar de când durează.', s: { obiecte: scris('s1') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: prezentul cu sens de viitor. Mâine plec la bunici. Verbul plec are forma de prezent, dar indiciul mâine arată că acțiunea va avea loc abia după clipa în care vorbim.', s: { obiecte: DOUA('Mâine plec la bunici.', 'forma: prezent', 'Când? după acum: în viitor', '', C_PR, C_VI) } },
  { c: 'B', q: { text: 'Peste o săptămână începe vacanța. Când se petrece acțiunea?', rostit: null, var: ['în viitor', 'acum', 'în trecut'], corect: 'în viitor', bine: 'Bravo! Verbul începe are forma de prezent, dar indiciul peste o săptămână mută acțiunea în viitor.', rau: 'Uită-te la indiciu: peste o săptămână. Vacanța nu a început încă, deci acțiunea se petrece în viitor.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: am din am plecat și am din am să plec. Am plecat este trecut. Am să plec este viitor, la fel ca o să plec. Citim tot verbul, nu doar primul cuvânt.', s: { obiecte: DOUA('am plecat', 'trecut', 'am să plec', 'viitor') } },
  { c: 'B', q: { text: 'Am să citesc cartea. În ce timp este verbul?', rostit: null, var: ['viitor', 'trecut', 'prezent'], corect: 'viitor', bine: 'Corect! Am să citesc înseamnă voi citi. Cuvântul să ne arată că acțiunea abia va urma.', rau: 'Atenție la am! Am să citesc înseamnă voi citi: acțiunea abia va urma. Este viitor.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: amestecăm timpurile fără motiv. Ieri mergem la bunici sună greșit, pentru că indiciul ieri cere trecutul. Corect este: ieri am mers la bunici.', s: { obiecte: [{ k: 'd1', w: 'Ieri mergem la bunici.', l: 'greșit', box: true, bg: '#fecdd3', tai: true, m: 26, x: 312, y: 110 }, { k: 'd2', w: 'Ieri am mers la bunici.', l: 'corect', box: true, bg: C_TR, m: 26, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', rostit: null, var: ['Mâine vom picta.', 'Mâine am pictat.', 'Ieri vom picta.'], corect: 'Mâine vom picta.', bine: 'Bravo! Indiciul mâine și verbul vom picta arată amândouă spre viitor. Se potrivesc.', rau: 'Indiciul și verbul trebuie să arate același timp. Mâine cere viitorul: mâine vom picta.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Matei și-a notat în excursie, pe loc, ce face. Urcăm în autobuz. Vizităm muzeul. Vedem un schelet de dinozaur. În ce timp scrie?', s: { obiecte: NOTITE } },
  { c: 'C', poza: 'gandeste', t: 'La prezent, pentru că scria chiar atunci, în timp ce se întâmplau lucrurile.' },
  { c: 'B', poza: 'arata', t: 'Exact. A doua zi, Matei povestește excursia clasei. Acum totul s-a petrecut deja, deci trece notițele la trecut: ieri am urcat în autobuz. Am vizitat muzeul.', s: { obiecte: lumina(POVESTE, ['o1', 'o2']) } },
  { c: 'B', q: { text: 'Matei trece la trecut: „Vedem un schelet de dinozaur.” Cum scrie?', rostit: 'Matei trece la trecut propoziția: Vedem un schelet de dinozaur. Cum scrie?', var: ['Am văzut un schelet.', 'Vom vedea un schelet.', 'Vedem un schelet.'], corect: 'Am văzut un schelet.', bine: 'Perfect! Am văzut arată că lucrul s-a petrecut deja. Restul propoziției rămâne la fel.', rau: 'La trecut spunem ce s-a petrecut deja: am văzut. Vom vedea este viitor, iar vedem este prezent.' }, s: { obiecte: lumina(POVESTE, ['n3', 'o3']) } },
  { c: 'B', poza: 'arata', t: 'Matei încheie cu o propoziție despre ce urmează: data viitoare vom merge la planetariu. În același text, timpul se poate schimba, dar numai cu un motiv: fiecare propoziție spune alt moment.', s: { obiecte: POVESTE2 } },
  { c: 'B', poza: 'arata', t: 'Fiecare fel de text își alege timpul potrivit. Povestea și jurnalul spun ce a fost, deci folosesc mai ales trecutul. Rețeta și instrucțiunile folosesc prezentul. Invitația și planul privesc spre viitor.', s: { obiecte: TEXTE } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre timpul acțiunii.', s: { obiecte: [], card: { titlu: '⭐ Timpul acțiunii', randuri: ['Timpul arată când se petrece acțiunea, față de acum.', 'Trecutul: am construit, construia, era odată.', 'Viitorul: voi construi, o să construiesc.', 'Prezentul: acum, de obicei, mereu adevărat.', 'Indiciul de timp și verbul se potrivesc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne uităm la tot verbul și la indiciile de timp.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Mâine vom planta flori. În ce timp este verbul?', null, 'viitor', ['trecut', 'prezent'], 'Indiciul mâine și verbul vom planta arată ce va urma.'),
    b('Care cuvânt este un indiciu de trecut?', null, 'odinioară', ['poimâine', 'acum'], 'Odinioară înseamnă demult.'),
    b('Cum spui la trecut: Eu citesc?', null, 'Eu am citit.', ['Eu voi citi.', 'Eu o să citesc.'], 'La trecut spunem ce s-a încheiat deja.'),
    // mediu
    e('O să înflorească teii. În ce timp este verbul?', null, 'viitor', ['prezent', 'trecut'], 'O să înflorească înseamnă la fel ca vor înflori.'),
    e('Care formă este tot la trecut, ca am mers?', null, 'mergeam', ['o să merg', 'voi merge'], 'Mergeam arată o acțiune din trecut care dura.'),
    e('Care propoziție are o greșeală de timp?', null, 'Ieri vom juca șah.', ['Ieri am jucat șah.', 'Mâine vom juca șah.'], 'Indiciul ieri cere trecutul.'),
    // de gândire
    e('Poimâine plecăm în excursie. Când se petrece acțiunea?', null, 'în viitor', ['acum', 'în trecut'], 'Verbul are forma de prezent, dar indiciul poimâine arată viitorul.'),
    e('Ce arată prezentul în propoziția: Stelele strălucesc noaptea?', null, 'ceva mereu adevărat', ['ceva încheiat', 'un plan'], 'Stelele strălucesc în fiecare noapte, nu doar acum.'),
  ];
}
