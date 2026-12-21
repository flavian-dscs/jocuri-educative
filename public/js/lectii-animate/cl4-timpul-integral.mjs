// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre timpul acțiunii – ce știm deja
// (verbul arată acțiunea, persoana și numărul); ce este timpul (față de clipa în care vorbim; axa timpului; indiciile de
// timp); prezentul (acum, ce facem de obicei, ce e mereu adevărat); trecutul (am construit, construia, era odată);
// viitorul (voi construi, o să construiesc, am să construiesc); verbul a fi la cele trei timpuri; schimbăm timpul unei
// propoziții (verbul și indiciul se schimbă împreună); capcane (prezentul cu sens de viitor, am plecat / am să plec,
// timpurile amestecate fără motiv); aplicăm: o scrisoare, notițele trecute la trecut, timpul potrivit fiecărui text.
// Programa: „intuirea timpului”. Texte originale: biletul Irinei, „Scrisoare din tabără”, notițele lui Matei, de Bipo.
// Variantele De bază și Completă: cl4-timpul(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-timpul-integral', baza: 'cl4-timpul', titlu: 'Când se petrece acțiunea? Trecut, prezent, viitor', icon: '⏳', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-timpul'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este timpul', 'Prezentul', 'Trecutul', 'Viitorul', 'Schimbăm timpul', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const C_TR = '#e0f2fe', C_PR = '#bbf7d0', C_VI = '#fde68a', GALBEN = '#fde68a';
const lumina = (lista, chei) => cu(lista, chei, { lumina: true });
const prop = (k, w, y = 250, alt = {}) => ({ k, w, box: true, m: 26, x: 312, y, ...alt });
const emoji = (e, y = 100, m = 90) => ({ k: 'em', e, x: 312, y, m });
const BILET = [
  emoji('🐱', 60, 70),
  ...coloanaCuv([
    ['b1', 'Ieri am găsit un pui de pisică.'],
    ['b2', 'Acum doarme în coșul meu.'],
    ['b3', 'Mâine îl vom duce la veterinar.'],
  ], 160, { m: 22 }, 70),
];
const BILET_C = cu(cu(cu(BILET, 'b1', { bg: C_TR }), 'b2', { bg: C_PR }), 'b3', { bg: C_VI });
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
const PREZENT = [
  { k: 'h', w: 'PREZENTUL arată:', box: true, bg: C_PR, m: 22, x: 312, y: 40 },
  { k: 'p1', e: '✍️', x: 110, y: 115, m: 60 },
  { k: 'p2', e: '🪥', x: 312, y: 115, m: 60 },
  { k: 'p3', e: '🌍', x: 514, y: 115, m: 60 },
  { k: 'p4', w: 'ce se petrece acum', box: true, bg: C_PR, m: 16, x: 110, y: 200 },
  { k: 'p5', w: 'ce facem de obicei', box: true, bg: C_PR, m: 16, x: 312, y: 200 },
  { k: 'p6', w: 'ce e mereu adevărat', box: true, bg: C_PR, m: 16, x: 514, y: 200 },
  { k: 'p7', w: 'Acum scriu.', m: 16, c: '#ffffff', x: 110, y: 270 },
  { k: 'p8', w: 'Seara citesc.', m: 16, c: '#ffffff', x: 312, y: 270 },
  { k: 'p9', w: 'Apa curge la vale.', m: 16, c: '#ffffff', x: 514, y: 270 },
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
  { k: 'g1', w: 'forma îngrijită', m: 18, c: GALBEN, x: 470, y: 130 },
  { k: 'g2', w: 'de zi cu zi', m: 18, c: GALBEN, x: 470, y: 210 },
  { k: 'g3', w: 'tot de zi cu zi', m: 18, c: GALBEN, x: 470, y: 290 },
];
const FI = [
  { k: 'h1', w: 'trecut', m: 22, c: '#93c5fd', x: 110, y: 50 },
  { k: 'h2', w: 'prezent', m: 22, c: '#86efac', x: 312, y: 50 },
  { k: 'h3', w: 'viitor', m: 22, c: GALBEN, x: 514, y: 50 },
  ...coloanaCuv([['a1', 'eu am fost'], ['a2', 'el a fost'], ['a3', 'ei au fost']], 130, { m: 22, bg: C_TR }, 80, 110),
  ...coloanaCuv([['b1', 'eu sunt'], ['b2', 'el este'], ['b3', 'ei sunt']], 130, { m: 22, bg: C_PR }, 80, 312),
  ...coloanaCuv([['c1', 'eu voi fi'], ['c2', 'el va fi'], ['c3', 'ei vor fi']], 130, { m: 22, bg: C_VI }, 80, 514),
];
const MUTAM = (pas) => [
  prop('m1', 'Azi plantăm flori.', 80, { bg: C_PR }),
  ...(pas >= 1 ? [prop('m2', 'Ieri am plantat flori.', 170, { bg: C_TR })] : []),
  ...(pas >= 2 ? [prop('m3', 'Mâine vom planta flori.', 260, { bg: C_VI })] : []),
  ...(pas >= 2 ? [{ k: 'ml', w: 'se schimbă verbul și indiciul', m: 20, c: GALBEN, x: 312, y: 340 }] : []),
];
const DOUA = (w1, l1, w2, l2, bg1 = C_TR, bg2 = C_VI) => [
  { k: 'd1', w: w1, l: l1, box: true, bg: bg1, m: 26, x: 312, y: 110 },
  { k: 'd2', w: w2, l: l2, box: true, bg: bg2, m: 26, x: 312, y: 250 },
];
const titluS = { k: 'ts', w: 'Scrisoare din tabără', x: 312, y: 35, m: 24, c: GALBEN };
const SCRISOARE = [titluS, ...coloanaCuv([
  ['s0', 'Dragă bunico,'],
  ['s1', 'De trei zile sunt la munte, în tabără.'],
  ['s2', 'Ieri am urcat până la o cascadă.'],
  ['s3', 'Acum stau lângă foc și îți scriu.'],
  ['s4', 'Mâine o să coborâm la lac.'],
  ['s5', 'Te îmbrățișez, Sorin'],
], 85, { m: 18 }, 54)];
const scris = (chei) => cu(SCRISOARE, chei, { lumina: true, bg: GALBEN });
const titluM = { k: 'tm', w: 'Excursia lui Matei', x: 312, y: 35, m: 24, c: GALBEN };
const POVESTE = [titluM,
  { k: 'n0', w: 'Notițele, scrise pe loc:', m: 18, c: '#bbf7d0', x: 160, y: 80 },
  ...coloanaCuv([['n1', 'Urcăm în autobuz.'], ['n2', 'Vizităm muzeul.'], ['n3', 'Vedem un dinozaur.']], 130, { m: 17, bg: C_PR }, 60, 160),
  { k: 'o0', w: 'Povestea, a doua zi:', m: 18, c: '#e0f2fe', x: 464, y: 80 },
  ...coloanaCuv([['o1', 'Ieri am urcat în autobuz.'], ['o2', 'Am vizitat muzeul.'], ['o3', '…']], 130, { m: 17, bg: C_TR }, 60, 464),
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
  { k: 'z3', w: 'Te vom aștepta!', m: 17, c: GALBEN, x: 514, y: 300 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre timpul acțiunii: cum aflăm dacă ceva a fost, este sau va fi, și cum mutăm o propoziție dintr-un timp în altul.', s: { obiecte: [emoji('⏳', 170, 120)] } },
  { c: 'B', poza: 'arata', t: 'Ascultă biletul Irinei. Ieri am găsit un pui de pisică. Acum doarme în coșul meu. Mâine îl vom duce la veterinar.', s: { obiecte: BILET } },
  { c: 'C', poza: 'gandeste', t: 'Trei propoziții, trei momente diferite! Dar după ce îmi dau seama?', s: { obiecte: BILET_C } },
  { c: 'B', poza: 'bucuros', t: 'După două lucruri: forma verbului și cuvintele care spun când. Azi le învățăm pe amândouă.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Verbul este partea de vorbire care arată ce face cineva: citește, aleargă. Uneori arată o stare: doarme, este.', s: { obiecte: [prop('v1', 'Copilul citește.', 110, { bg: C_PR }), prop('v2', 'Bebelușul doarme.', 220, { bg: C_PR })] } },
  { c: 'B', poza: 'arata', t: 'Mai știi că verbul arată persoana și numărul: eu citesc, noi citim. Azi aflăm că verbul mai arată ceva: timpul în care se petrece acțiunea.' },
  { c: 'B', q: { text: 'Care cuvânt este verb?', var: ['aleargă', 'alergare', 'repede'], corect: 'aleargă', bine: 'Bravo! Aleargă arată ce face cineva.', rau: 'Alergarea este numele unei acțiuni, un substantiv. Verbul arată ce face cineva: aleargă.' } },

  // Ce este timpul
  { cap: 2, c: 'B', poza: 'arata', t: 'Timpul arată când se petrece acțiunea, față de clipa în care vorbim. Așezăm această clipă în mijlocul axei timpului. Ce s-a petrecut înainte este trecutul. Ce se petrece acum este prezentul. Ce va urma este viitorul.', s: { obiecte: AXA } },
  { c: 'B', poza: 'arata', t: 'Ne ajută și indiciile de timp, cuvintele care spun când. Pentru trecut: ieri, odinioară, anul trecut. Pentru prezent: acum, azi. Pentru viitor: mâine, curând, la anul.', s: { obiecte: INDICII } },
  { c: 'B', q: { text: 'Față de ce stabilim timpul unei acțiuni?', var: ['clipa în care vorbim', 'lungimea propoziției', 'numărul de cuvinte'], corect: 'clipa în care vorbim', bine: 'Corect! Înainte de ea e trecutul, în ea e prezentul, după ea e viitorul.', rau: 'Ne raportăm mereu la clipa în care vorbim: înainte e trecutul, acum e prezentul, după e viitorul.' }, s: { obiecte: AXA } },
  { c: 'B', q: { text: 'Care cuvânt este un indiciu de viitor?', var: ['curând', 'odinioară', 'ieri'], corect: 'curând', bine: 'Bravo! Curând înseamnă peste puțin timp, deci în viitor.', rau: 'Ieri și odinioară arată trecutul. Curând arată ce va urma: viitorul.' }, s: { obiecte: INDICII } },

  // Prezentul
  { cap: 3, c: 'B', poza: 'arata', t: 'Prezentul arată ce se petrece acum: acum scriu. Dar îl folosim și pentru ce facem de obicei: seara citesc. Și pentru ce este mereu adevărat: apa curge la vale.', s: { obiecte: PREZENT } },
  { c: 'B', poza: 'arata', t: 'La prezent, verbul are de obicei un singur cuvânt: cânt, cânți, cântă, cântăm, cântați, cântă.', s: { obiecte: [], creta: ['eu cânt · tu cânți · el cântă', 'noi cântăm · voi cântați · ei cântă'], cretaY: 140 } },
  { c: 'B', q: { text: '„Albinele fac miere.” Ce arată prezentul aici?', rostit: 'Albinele fac miere. Ce arată prezentul aici?', var: ['ceva mereu adevărat', 'ceva încheiat', 'un plan'], corect: 'ceva mereu adevărat', bine: 'Corect! Albinele fac miere și ieri, și azi, și mâine.', rau: 'Albinele fac miere mereu, nu doar în clipa aceasta. Prezentul arată aici ceva mereu adevărat.' }, s: { obiecte: [emoji('🐝'), prop('pa', 'Albinele fac miere.', 250, { bg: C_PR })], creta: [] } },
  { c: 'B', q: { text: 'În ce timp este verbul din „Acum plouă.”?', rostit: 'Acum plouă. În ce timp este verbul?', var: ['prezent', 'trecut', 'viitor'], corect: 'prezent', bine: 'Bravo! Plouă chiar în clipa în care vorbim.', rau: 'Indiciul acum ne spune că ploaia cade chiar în clipa în care vorbim: prezent.' }, s: { obiecte: [emoji('🌧️'), prop('pa', 'Acum plouă.', 250, { bg: C_PR })] } },

  // Trecutul
  { cap: 4, c: 'B', poza: 'arata', t: 'Trecutul arată ce s-a petrecut înainte de clipa în care vorbim. Are mai multe forme. Am construit arată o acțiune încheiată. Construia arată o acțiune care dura sau se repeta.', s: { obiecte: TRECUT } },
  { c: 'B', poza: 'arata', t: 'Forma cea mai folosită are două cuvinte: am cântat, ai cântat, a cântat, am cântat, ați cântat, au cântat. Luăm verbul întreg, cu ambele cuvinte.', s: { obiecte: [], creta: ['eu am cântat · tu ai cântat · el a cântat', 'noi am cântat · voi ați cântat · ei au cântat'], cretaY: 140 } },
  { c: 'B', q: { text: '„Ieri am urcat pe deal.” Care este verbul?', rostit: 'Ieri am urcat pe deal. Care este verbul?', var: ['am urcat', 'urcat', 'ieri'], corect: 'am urcat', bine: 'Perfect! Verbul are două cuvinte, am urcat, și arată o acțiune încheiată.', rau: 'Verbul se ia întreg: am urcat. Ieri este doar un indiciu de timp.' }, s: { obiecte: [emoji('⛰️'), prop('pa', 'Ieri am urcat pe deal.', 250, { bg: C_TR })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Și era odată, de la începutul poveștilor? Ce timp este?' },
  { c: 'B', poza: 'arata', t: 'Tot trecut. Era arată ceva ce dura demult. De aceea multe povești încep cu era odată sau cu a fost odată.', s: { obiecte: lumina(TRECUT, 'f4'), creta: [] } },
  { c: 'B', q: { text: 'Care formă este tot la trecut, ca am mers?', var: ['mergeam', 'o să merg', 'voi merge'], corect: 'mergeam', bine: 'Corect! Mergeam arată o acțiune din trecut care dura sau se repeta.', rau: 'O să merg și voi merge privesc spre viitor. Mergeam arată o acțiune din trecut.' }, s: { obiecte: TRECUT } },

  // Viitorul
  { cap: 5, c: 'B', poza: 'arata', t: 'Viitorul arată ce se va petrece după clipa în care vorbim. Și el are mai multe forme. Voi construi este forma îngrijită. O să construiesc și am să construiesc sunt forme de zi cu zi.', s: { obiecte: VIITOR } },
  { c: 'B', poza: 'arata', t: 'Forma îngrijită se schimbă după persoană: voi cânta, vei cânta, va cânta, vom cânta, veți cânta, vor cânta.', s: { obiecte: [], creta: ['eu voi cânta · tu vei cânta · el va cânta', 'noi vom cânta · voi veți cânta · ei vor cânta'], cretaY: 140 } },
  { c: 'B', q: { text: 'Care formă NU este la viitor?', rostit: 'Care formă nu este la viitor?', var: ['am construit', 'o să construiesc', 'voi construi'], corect: 'am construit', bine: 'Bravo! Am construit arată ceva încheiat, deci e la trecut.', rau: 'O să construiesc și voi construi spun ce va urma. Am construit arată ceva încheiat: este la trecut.' }, s: { obiecte: VIITOR, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un verb foarte des folosit este a fi. La trecut: am fost, a fost, au fost. La prezent: sunt, este, sunt. La viitor: voi fi, va fi, vor fi.', s: { obiecte: FI } },
  { c: 'B', q: { text: 'Mâine … soare. Ce formă se potrivește?', rostit: 'Mâine, ceva, soare. Ce formă se potrivește?', var: ['va fi', 'a fost', 'este'], corect: 'va fi', bine: 'Corect! Indiciul mâine cere viitorul: va fi.', rau: 'Mâine arată viitorul. Spunem: mâine va fi soare.' }, s: { obiecte: lumina(FI, 'c2') } },

  // Schimbăm timpul
  { cap: 6, c: 'B', poza: 'arata', t: 'Putem muta o propoziție dintr-un timp în altul. Azi plantăm flori. Ieri am plantat flori. Mâine vom planta flori. Se schimbă împreună verbul și indiciul de timp.', s: { obiecte: MUTAM(2) } },
  { c: 'C', poza: 'gandeste', t: 'Restul propoziției rămâne la fel? Florile tot flori rămân?' },
  { c: 'B', poza: 'bucuros', t: 'Da. Doar verbul și indiciul arată timpul. Restul propoziției rămâne cum era.', s: { obiecte: lumina(MUTAM(2), ['m2', 'm3']) } },
  { c: 'B', q: { text: 'Treci la trecut: „Bunica tricotează un fular.”', rostit: 'Treci la trecut propoziția: Bunica tricotează un fular.', var: ['Bunica a tricotat un fular.', 'Bunica va tricota un fular.', 'Bunica tricotează un fular.'], corect: 'Bunica a tricotat un fular.', bine: 'Bravo! A tricotat arată că fularul e gata.', rau: 'La trecut spunem ce s-a încheiat: bunica a tricotat. Va tricota este viitor.' }, s: { obiecte: [emoji('🧣'), prop('pa', 'Bunica tricotează un fular.', 250, { bg: C_PR })] } },
  { c: 'B', q: { text: 'Treci la viitor: „Copiii au cântat la serbare.”', rostit: 'Treci la viitor propoziția: Copiii au cântat la serbare.', var: ['Copiii vor cânta la serbare.', 'Copiii va cânta la serbare.', 'Copiii cântă la serbare.'], corect: 'Copiii vor cânta la serbare.', bine: 'Corect! Copiii sunt mai mulți, deci la viitor spunem vor cânta.', rau: 'La viitor, pentru mai mulți spunem vor: copiii vor cânta. Va cânta se potrivește cu unul singur.' }, s: { obiecte: [emoji('🎤'), prop('pa', 'Copiii au cântat la serbare.', 250, { bg: C_TR })] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: prezentul cu sens de viitor. Mâine plec la bunici. Verbul plec are forma de prezent, dar indiciul mâine arată că acțiunea va avea loc abia după clipa în care vorbim.', s: { obiecte: DOUA('Mâine plec la bunici.', 'forma: prezent', 'Când? după acum: în viitor', '', C_PR, C_VI) } },
  { c: 'B', q: { text: '„Peste o săptămână începe vacanța.” Când se petrece acțiunea?', rostit: 'Peste o săptămână începe vacanța. Când se petrece acțiunea?', var: ['în viitor', 'acum', 'în trecut'], corect: 'în viitor', bine: 'Bravo! Indiciul peste o săptămână mută acțiunea în viitor.', rau: 'Uită-te la indiciu: peste o săptămână. Vacanța nu a început încă, deci acțiunea se petrece în viitor.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: am din am plecat și am din am să plec. Am plecat este trecut. Am să plec este viitor, la fel ca o să plec. Citim tot verbul, nu doar primul cuvânt.', s: { obiecte: DOUA('am plecat', 'trecut', 'am să plec', 'viitor') } },
  { c: 'B', q: { text: '„Am să citesc cartea.” În ce timp este verbul?', rostit: 'Am să citesc cartea. În ce timp este verbul?', var: ['viitor', 'trecut', 'prezent'], corect: 'viitor', bine: 'Corect! Am să citesc înseamnă voi citi.', rau: 'Atenție la am! Am să citesc înseamnă voi citi: acțiunea abia va urma.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: amestecăm timpurile fără motiv. Ieri mergem la bunici sună greșit, pentru că indiciul ieri cere trecutul. Corect este: ieri am mers la bunici.', s: { obiecte: [{ k: 'd1', w: 'Ieri mergem la bunici.', l: 'greșit', box: true, bg: '#fecdd3', tai: true, m: 26, x: 312, y: 110 }, { k: 'd2', w: 'Ieri am mers la bunici.', l: 'corect', box: true, bg: C_TR, m: 26, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', var: ['Mâine vom picta.', 'Mâine am pictat.', 'Ieri vom picta.'], corect: 'Mâine vom picta.', bine: 'Bravo! Indiciul mâine și verbul vom picta arată amândouă spre viitor.', rau: 'Indiciul și verbul trebuie să arate același timp. Mâine cere viitorul: mâine vom picta.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Citim o scrisoare din tabără. Dragă bunico, de trei zile sunt la munte. Ieri am urcat până la o cascadă. Acum stau lângă foc și îți scriu. Mâine o să coborâm la lac.', s: { obiecte: SCRISOARE } },
  { c: 'B', q: { text: '„Mâine o să coborâm la lac.” În ce timp este verbul?', rostit: 'Mâine o să coborâm la lac. În ce timp este verbul?', var: ['viitor', 'prezent', 'trecut'], corect: 'viitor', bine: 'Corect! O să coborâm înseamnă vom coborî, iar indiciul mâine confirmă.', rau: 'O să coborâm este forma de zi cu zi a viitorului: vom coborî.' }, s: { obiecte: scris('s4') } },
  { c: 'B', poza: 'arata', t: 'Matei și-a notat în excursie, pe loc: urcăm în autobuz, vizităm muzeul. A doua zi povestește excursia, deci trece totul la trecut: ieri am urcat în autobuz, am vizitat muzeul.', s: { obiecte: lumina(POVESTE, ['o1', 'o2']) } },
  { c: 'B', q: { text: 'Matei trece la trecut: „Vedem un dinozaur.” Cum scrie?', rostit: 'Matei trece la trecut propoziția: Vedem un dinozaur. Cum scrie?', var: ['Am văzut un dinozaur.', 'Vom vedea un dinozaur.', 'Vedem un dinozaur.'], corect: 'Am văzut un dinozaur.', bine: 'Perfect! Am văzut arată că lucrul s-a petrecut deja.', rau: 'La trecut spunem ce s-a petrecut deja: am văzut. Vom vedea este viitor.' }, s: { obiecte: lumina(POVESTE, ['n3', 'o3']) } },
  { c: 'B', poza: 'arata', t: 'Fiecare fel de text își alege timpul. Povestea și jurnalul spun ce a fost, deci folosesc mai ales trecutul. Rețeta folosește prezentul. Invitația și planul privesc spre viitor.', s: { obiecte: TEXTE } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! În același text timpul se poate schimba, dar numai cu un motiv: fiecare propoziție spune alt moment.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Timpul arată când se petrece acțiunea, față de clipa în care vorbim.', 'Prezentul: acum, de obicei sau mereu adevărat: cânt.', 'Trecutul: am cântat, cântam, era odată.', 'Viitorul: voi cânta, o să cânt, am să cânt.', 'Indiciile de timp: ieri, acum, mâine.', 'Indiciul și verbul arată același timp.', 'Când schimbăm timpul, schimbăm verbul și indiciul.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Timpul verbului: arată când se petrece acțiunea.', 'Axa timpului: trecut, prezent, viitor, puse în ordine.', 'Indiciu de timp: cuvânt care spune când.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Timpul verbului arată când se petrece acțiunea, față de clipa în care vorbim.',
    'Prezentul arată ce se petrece acum, ce facem de obicei sau ce e mereu adevărat: cânt, citesc.',
    'Trecutul arată ce s-a petrecut înainte: am cântat (încheiat), cântam (dura sau se repeta).',
    'Viitorul arată ce va urma: voi cânta (forma îngrijită), o să cânt, am să cânt.',
    'Indiciile de timp: ieri, odinioară (trecut); acum, azi (prezent); mâine, curând, la anul (viitor).',
    'Indiciul de timp și verbul trebuie să arate același timp: ieri am mers, nu ieri mergem.',
    'Atenție: am plecat = trecut, dar am să plec = viitor. Citim tot verbul.',
  ],
  cuvinte: [
    { cuvant: 'timpul verbului', sens: 'arată când se petrece acțiunea' },
    { cuvant: 'indiciu de timp', sens: 'cuvânt care spune când: ieri, acum, mâine' },
    { cuvant: 'axa timpului', sens: 'o linie pe care așezăm trecutul, prezentul și viitorul' },
  ],
  intrebari: [
    { q: 'În ce timp este verbul din „Odinioară, aici era o pădure.”?', r: 'trecut (era)' },
    { q: 'Treci la viitor: „Ana citește o carte.”', r: 'Ana va citi o carte. (sau: Ana o să citească o carte.)' },
    { q: 'Corectează: „Ieri mergem la teatru.”', r: 'Ieri am mers la teatru.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne uităm la tot verbul și la indiciile de timp.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Mâine vom planta flori. În ce timp este verbul?', null, 'viitor', ['trecut', 'prezent'], 'Indiciul mâine și verbul vom planta arată ce va urma.'),
    e('Ieri am citit o poveste. În ce timp este verbul?', null, 'trecut', ['prezent', 'viitor'], 'Am citit arată o acțiune încheiată.'),
    e('Care cuvânt este un indiciu de trecut?', null, 'odinioară', ['poimâine', 'acum'], 'Odinioară înseamnă demult.'),
    e('Cum spui la trecut: Eu desenez?', null, 'Eu am desenat.', ['Eu voi desena.', 'Eu o să desenez.'], 'La trecut spunem ce s-a încheiat deja.'),
    // mediu
    e('O să înflorească teii. În ce timp este verbul?', null, 'viitor', ['prezent', 'trecut'], 'O să înflorească înseamnă la fel ca vor înflori.'),
    e('Care formă este la viitor?', null, 'vom merge', ['am mers', 'mergeam'], 'Vom merge arată ce va urma.'),
    e('Care propoziție are o greșeală de timp?', null, 'Ieri vom juca șah.', ['Ieri am jucat șah.', 'Mâine vom juca șah.'], 'Indiciul ieri cere trecutul.'),
    e('Anul trecut … în tabără. Ce formă se potrivește?', 'Anul trecut, ceva, în tabără. Ce formă se potrivește?', 'am fost', ['voi fi', 'sunt'], 'Anul trecut este un indiciu de trecut.'),
    e('Treci la viitor: Bunicul repară gardul.', null, 'Bunicul va repara gardul.', ['Bunicul a reparat gardul.', 'Bunicul vor repara gardul.'], 'Bunicul este unul singur: va repara.'),
    // de gândire
    e('Poimâine plecăm în excursie. Când se petrece acțiunea?', null, 'în viitor', ['acum', 'în trecut'], 'Verbul are forma de prezent, dar indiciul poimâine arată viitorul.'),
    e('Am să-ți scriu o scrisoare. În ce timp este verbul?', 'Am să-ți scriu o scrisoare. În ce timp este verbul?', 'viitor', ['trecut', 'prezent'], 'Am să scriu înseamnă voi scrie.'),
    e('Ce arată prezentul în propoziția: Stelele strălucesc noaptea?', null, 'ceva mereu adevărat', ['ceva încheiat', 'un plan'], 'Stelele strălucesc în fiecare noapte, nu doar acum.'),
    e('Ce timp folosim mai ales într-o rețetă?', null, 'prezentul', ['trecutul', 'viitorul'], 'Rețeta spune ce facem: se amestecă, se coace.'),
  ];
}
