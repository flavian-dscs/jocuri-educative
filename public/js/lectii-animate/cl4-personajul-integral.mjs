// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre personaj – ce știm deja
// (personajul participă la întâmplări: oameni, animale, ființe fantastice, lucruri însuflețite; povestitorul);
// personajul principal și personajele secundare; ce face (faptele și motivul lor); ce simte (sentimentele și semnele
// lor: gesturi, privire, glas, vorbe, ce spune povestitorul; sentimentele se schimbă); cum arată și cum este
// (trăsăturile fizice și trăsăturile morale; starea care trece și trăsătura care rămâne; calități și defecte); cum
// aflăm trăsăturile (direct: spuse de povestitor, de alt personaj sau de personajul însuși; indirect: din fapte,
// vorbe, gesturi); harta personajului; personajul care se schimbă; capcane (starea luată drept trăsătură, judecata
// după o singură faptă, trăsătura fără dovadă); aplicăm: părerea despre personaj cu dovadă („Cred că…, pentru
// că…”) și compararea a două personaje. Programa: „descrierea de personaje de carte; discutarea aspectelor
// relevante descoperite în text referitoare la personaj”. Text original: „Fulg, pisoiul din ploaie”, de Bipo.
// Variantele De bază și Completă: cl4-personajul(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-personajul-integral', baza: 'cl4-personajul', titlu: 'Personajul: ce face, ce simte, cum este', icon: '🎭', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-personajul'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Principal și secundar', 'Ce face și de ce', 'Ce simte', 'Cum arată și cum este', 'Cum aflăm cum este', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const C_A = '#bfdbfe', C_V = '#bbf7d0', C_G = '#fde68a', C_R = '#fecdd3', C_C = '#e0f2fe', C_P = '#fbcfe8';
const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: C_G });
const cutie = (k, w, x, y, bg = C_G, m = 20, l) => ({ k, w, box: true, bg, m, x, y, ...(l ? { l } : {}) });
const emoji = (e, x = 312, y = 100, m = 90, k = 'em') => ({ k, e, x, y, m });
const ob = (k, e, l, x, y = 140, m = 60) => ({ k, e, l, x, y, m, ...(l.length > 12 ? { cls: 'ingust' } : {}) });

const titlu = { k: 'tt', w: 'Fulg, pisoiul din ploaie', x: 312, y: 34, m: 26, c: C_G };
const P1 = [titlu, ...coloanaCuv([
  ['r0', 'Dora, o fetiță mică, cu ochelari rotunzi,'],
  ['r1', 'era cea mai tăcută din bloc și roșea când o întreba cineva ceva.'],
  ['r2', 'Într-o seară ploioasă, a auzit un mieunat sub o mașină.'],
  ['r3', 'Fratele ei, Vlad, a ridicat din umeri:'],
  ['r4', '– Lasă-l acolo! Mama n-o să-l primească în casă.'],
], 92, { m: 16 }, 54)];
const P2 = [titlu, ...coloanaCuv([
  ['r5', 'Dora s-a aplecat în ploaie și a scos un pisoi alb, ud leoarcă.'],
  ['r6', 'L-a învelit în fularul ei și l-a dus acasă.'],
  ['r7', 'Când a venit mama, Dora i-a povestit totul,'],
  ['r8', 'cu glasul tremurat, dar fără să se oprească.'],
  ['r9', 'Mama a zâmbit: – Bine ai făcut. Rămâne la noi până îi găsim o casă.'],
], 92, { m: 16 }, 54)];
const P3 = [titlu, ...coloanaCuv([
  ['r10', 'Vlad i-a făcut pisoiului un culcuș dintr-o cutie și l-a numit Fulg.'],
  ['r11', '– Ești mai curajoasă decât credeam, surioară! a zis el.'],
  ['r12', 'A doua zi, Dora a vorbit în fața clasei despre Fulg,'],
  ['r13', 'iar colegii au ascultat-o cu sufletul la gură.'],
], 100, { m: 16 }, 60), emoji('🐈', 312, 340, 50, 'pis')];

const FELURI = [
  ob('k1', '🧒', 'oameni', 100), ob('k2', '🦊', 'animale', 240), ob('k3', '🐉', 'ființe fantastice', 384), ob('k4', '🪆', 'lucruri însuflețite', 524),
  cutie('k5', 'Personajele participă la întâmplări.', 312, 290, C_G, 20),
];
const ROLURI = [
  cutie('ro1', 'personajul principal', 312, 60, C_G, 24, 'în centrul întâmplărilor'),
  ob('ro2', '👧', 'Dora', 312, 160, 70),
  cutie('ro3', 'personaje secundare', 312, 260, C_C, 22, 'o ajută sau o încurcă'),
  ob('ro4', '👦', 'Vlad', 200, 340, 44), ob('ro5', '👩', 'mama', 312, 340, 44), ob('ro6', '🐈', 'Fulg', 424, 340, 44),
];
const TERMENI = coloanaCuv([
  ['m1', '🏃 faptele: ce face personajul'],
  ['m2', '❓ motivul: de ce face asta'],
  ['m3', '💗 sentimentele: ce simte'],
  ['m4', '🌟 trăsăturile: cum arată și cum este'],
], 80, { m: 21, bg: C_C }, 76);
const SEMNE = [
  cutie('ts', 'Semnele sentimentelor', 312, 44, C_P, 24),
  ob('s1', '🙌', 'gesturile', 104), ob('s2', '👀', 'privirea', 208), ob('s3', '🗣️', 'glasul', 312), ob('s4', '💬', 'vorbele', 416), ob('s5', '📖', 'povestitorul', 520),
  cutie('sc', 'roșea · glasul tremurat · cu sufletul la gură', 312, 300, C_G, 18),
];
const DRUM = [
  cutie('d1', 'la început', 110, 60, C_A, 20), cutie('d2', 'pe drum', 312, 60, C_A, 20), cutie('d3', 'la final', 514, 60, C_A, 20),
  emoji('😳', 110, 160, 60, 'd4'), emoji('😟', 312, 160, 60, 'd5'), emoji('😊', 514, 160, 60, 'd6'),
  cutie('d7', 'timiditate', 110, 260, C_P, 18), cutie('d8', 'emoție, teamă', 312, 260, C_P, 18), cutie('d9', 'curaj, bucurie', 514, 260, C_P, 18),
];
const FIZ_MOR = [
  cutie('fm1', 'trăsături fizice', 160, 60, C_A, 22, 'cum arată: se văd'),
  cutie('fm2', 'trăsături morale', 464, 60, C_V, 22, 'cum este: felul de a fi'),
  cutie('fm3', 'mică', 160, 190, '#fff', 19), cutie('fm4', 'cu ochelari rotunzi', 160, 260, '#fff', 19),
  cutie('fm5', 'miloasă', 464, 190, '#fff', 19), cutie('fm6', 'curajoasă', 464, 260, '#fff', 19),
];
const STARE = [
  cutie('h1', 'o stare', 160, 70, C_P, 24, 'trece'),
  cutie('h2', 'o trăsătură', 464, 70, C_V, 24, 'rămâne'),
  cutie('a1', 'emoții când vorbește cu mama', 160, 200, '#fff', 17),
  cutie('a2', 'o seară', 160, 270, '#fff', 18),
  cutie('b1', 'tăcută, roșește des', 464, 200, '#fff', 18),
  cutie('b2', 'de obicei, nu o dată', 464, 270, '#fff', 18),
];
const CAI = [
  cutie('u0', 'Cum aflu cum este?', 312, 44, C_G, 24),
  cutie('u1', 'direct', 160, 140, C_A, 26, 'mi se spune'),
  cutie('u2', 'indirect', 464, 140, C_V, 26, 'descopăr eu'),
  cutie('u3', 'povestitorul · alt personaj · el însuși', 160, 280, '#fff', 15),
  cutie('u4', 'din fapte, vorbe, gesturi', 464, 280, '#fff', 17),
];
const HARTA = [
  cutie('hc1', 'Ce face', 110, 60, C_A, 22), cutie('hc2', 'Ce simte', 312, 60, C_P, 22), cutie('hc3', 'Cum este', 514, 60, C_V, 22),
  ...coloanaCuv([['x1', 'salvează pisoiul'], ['x2', 'îi spune mamei tot'], ['x3', 'vorbește în clasă']], 150, { m: 16 }, 70, 110),
  ...coloanaCuv([['y1', 'milă'], ['y2', 'emoție'], ['y3', 'bucurie']], 150, { m: 16 }, 70, 312),
  ...coloanaCuv([['z1', 'miloasă'], ['z2', 'sinceră'], ['z3', 'curajoasă']], 150, { m: 16 }, 70, 514),
];
const COMPAR = [
  cutie('c1', 'Dora', 110, 60, C_P, 24), cutie('c2', 'la fel', 312, 60, C_G, 24), cutie('c3', 'Vlad', 514, 60, C_A, 24),
  cutie('c4', 'salvează pisoiul', 110, 170, '#fff', 16), cutie('c5', 'au grijă de Fulg', 312, 170, '#fff', 16), cutie('c6', 'face culcușul', 514, 170, '#fff', 16),
  cutie('c7', 'vrea să-l salveze', 110, 260, '#fff', 16), cutie('c8', 'sunt frați', 312, 260, '#fff', 16), cutie('c9', 'zice: lasă-l acolo!', 514, 260, '#fff', 16),
];
const capcana = (e, w, bg = C_R) => [emoji(e, 312, 110, 90, 'cpe'), cutie('cpw', w, 312, 260, bg, 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre personaj: cine sunt personajele, ce fac, ce simt, cum arată, cum sunt și cum aflăm toate acestea din text.', s: { obiecte: [emoji('🎭', 312, 170, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Adică ne uităm în mintea personajului?' },
  { c: 'B', poza: 'arata', t: 'Aproape! Textul ne lasă indicii, iar noi le citim, ca niște detectivi. Vom cerceta faptele, motivele, sentimentele și trăsăturile personajului.', s: { obiecte: TERMENI } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Personajele sunt cei care participă la întâmplările dintr-o poveste. Pot fi oameni, animale, ființe fantastice, ca zmeii și zânele, sau chiar lucruri însuflețite.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'În Capra cu trei iezi, de Ion Creangă, ce fel de personaje sunt capra și iezii?', var: ['animale care vorbesc și gândesc ca oamenii', 'oameni', 'lucruri'], corect: 'animale care vorbesc și gândesc ca oamenii', bine: 'Corect! În povești, animalele pot vorbi și gândi ca oamenii.', rau: 'Capra și iezii sunt animale. În poveste, ei vorbesc și gândesc ca oamenii.' }, s: { obiecte: cu(FELURI, 'k2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai știi că povestea ne-o spune povestitorul. El ne arată ce fac personajele și, uneori, ne spune direct cum sunt.' },

  // Principal și secundar
  { cap: 2, c: 'B', poza: 'arata', t: 'Ascultă povestea Fulg, pisoiul din ploaie. Dora, o fetiță mică, cu ochelari rotunzi, era cea mai tăcută din bloc și roșea când o întreba cineva ceva. Într-o seară ploioasă, a auzit un mieunat sub o mașină. Fratele ei, Vlad, a ridicat din umeri: Lasă-l acolo! Mama n-o să-l primească în casă.', s: { obiecte: P1 } },
  { c: 'B', poza: 'arata', t: 'Dora s-a aplecat în ploaie și a scos un pisoi alb, ud leoarcă. L-a învelit în fularul ei și l-a dus acasă. Când a venit mama, Dora i-a povestit totul, cu glasul tremurat, dar fără să se oprească. Mama a zâmbit: Bine ai făcut. Rămâne la noi până îi găsim o casă.', s: { obiecte: P2 } },
  { c: 'B', poza: 'arata', t: 'Vlad i-a făcut pisoiului un culcuș dintr-o cutie și l-a numit Fulg. Ești mai curajoasă decât credeam, surioară! a zis el. A doua zi, Dora a vorbit în fața clasei despre Fulg, iar colegii au ascultat-o cu sufletul la gură.', s: { obiecte: P3 } },
  { c: 'C', poza: 'bucuros', t: 'Dora cea tăcută a vorbit în fața clasei! Pisoiul a ajutat-o fără să știe.' },
  { c: 'B', poza: 'arata', t: 'Dora este personajul principal: întâmplările se învârt în jurul ei. Vlad, mama și pisoiul Fulg sunt personaje secundare. Ele apar mai puțin și o ajută sau o încurcă pe Dora.', s: { obiecte: ROLURI } },
  { c: 'B', q: { text: 'Cine este personajul principal?', var: ['Dora', 'Vlad', 'mama'], corect: 'Dora', bine: 'Bravo! Dora salvează pisoiul și se schimbă. Toată povestea se învârte în jurul ei.', rau: 'Vlad și mama apar doar din când în când. În centrul întâmplărilor este Dora.' }, s: { obiecte: ROLURI } },

  // Ce face și de ce
  { cap: 3, c: 'B', poza: 'arata', t: 'Începem cu ce face personajul, adică faptele lui. Dora scoate pisoiul de sub mașină, îl învelește în fular, îl duce acasă și îi povestește mamei tot.', s: { obiecte: lumina(P2, ['r5', 'r6', 'r7']) } },
  { c: 'B', poza: 'arata', t: 'Pentru fiecare faptă căutăm motivul: de ce o face? Dora iese în ploaie pentru că îi e milă de pisoiul ud și singur. Motivul ne ajută să înțelegem personajul.', s: { obiecte: cu(TERMENI, 'm2', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce îl învelește Dora pe pisoi în fularul ei?', var: ['ca să-l încălzească', 'ca să se joace', 'pentru că fularul e vechi'], corect: 'ca să-l încălzească', bine: 'Corect! Pisoiul era ud leoarcă, iar Dora vrea să-i fie cald.', rau: 'Pisoiul era ud și îi era frig. Dora îl învelește ca să-l încălzească.' }, s: { obiecte: lumina(P2, ['r5', 'r6']) } },
  { c: 'B', q: { text: 'Ce faptă face Vlad pentru pisoi?', var: ['îi face un culcuș', 'îl scoate de sub mașină', 'îl duce la școală'], corect: 'îi face un culcuș', bine: 'Bravo! Vlad îi face un culcuș dintr-o cutie și îi dă un nume.', rau: 'Dora îl scoate de sub mașină. Vlad îi face un culcuș dintr-o cutie.' }, s: { obiecte: lumina(P3, 'r10') } },

  // Ce simte
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, ce simte personajul. Textul nu ne spune mereu sentimentul pe nume. Îl aflăm din semne: gesturile, privirea, glasul, vorbele și ce ne spune povestitorul.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Dora îi povestește mamei „cu glasul tremurat”. Ce simte?', rostit: 'Dora îi povestește mamei cu glasul tremurat. Ce simte?', var: ['emoție și puțină teamă', 'plictiseală', 'furie'], corect: 'emoție și puțină teamă', bine: 'Corect! Glasul tremurat arată emoția. Dora nu știa dacă mama o să primească pisoiul.', rau: 'Glasul tremură când avem emoții sau ne temem. Dora nu știa ce o să spună mama.' }, s: { obiecte: lumina(P2, ['r7', 'r8']) } },
  { c: 'B', poza: 'arata', t: 'Colegii au ascultat-o cu sufletul la gură. Aceasta este o expresie. Nu înseamnă că sufletul le-a ajuns la gură, ci că ascultau foarte atenți, cu emoție.', s: { obiecte: lumina(P3, 'r13') } },
  { c: 'B', poza: 'arata', t: 'Sentimentele unui personaj se schimbă pe drum. La început, Dora e timidă. Când vorbește cu mama, are emoții. La final, are curaj și se bucură.', s: { obiecte: DRUM } },
  { c: 'B', q: { text: 'Mama a zâmbit și a spus „Bine ai făcut”. Ce simte mama?', rostit: 'Mama a zâmbit și a spus: Bine ai făcut. Ce simte mama?', var: ['mulțumire și mândrie', 'supărare', 'teamă'], corect: 'mulțumire și mândrie', bine: 'Bravo! Zâmbetul și vorbele ei arată că e mulțumită de Dora.', rau: 'Zâmbetul și cuvintele bine ai făcut nu arată supărare. Mama e mulțumită și mândră de Dora.' }, s: { obiecte: lumina(P2, 'r9') } },

  // Cum arată și cum este
  { cap: 5, c: 'B', poza: 'arata', t: 'Trăsăturile personajului sunt de două feluri. Trăsăturile fizice arată cum arată: Dora e mică și are ochelari rotunzi. Trăsăturile morale arată cum este, adică felul ei de a fi: miloasă, curajoasă.', s: { obiecte: FIZ_MOR } },
  { c: 'B', q: { text: 'Care este o trăsătură morală?', var: ['miloasă', 'cu ochelari rotunzi', 'mică'], corect: 'miloasă', bine: 'Corect! Mila nu se vede cu ochii, ci din fapte. Ține de felul de a fi.', rau: 'Ochelarii și înălțimea se văd: sunt trăsături fizice. Miloasă arată felul de a fi.' }, s: { obiecte: FIZ_MOR } },
  { c: 'B', poza: 'arata', t: 'Ține minte diferența dintre o stare și o trăsătură. O stare trece: Dora a avut emoții doar cât a vorbit cu mama. O trăsătură rămâne: Dora era tăcută de obicei, nu doar o dată.', s: { obiecte: STARE } },
  { c: 'B', q: { text: 'Care dintre acestea este o stare, nu o trăsătură?', var: ['emoționată cât vorbește cu mama', 'miloasă', 'curajoasă'], corect: 'emoționată cât vorbește cu mama', bine: 'Bravo! Emoția a trecut când mama a zâmbit. Este o stare.', rau: 'Miloasă și curajoasă arată felul de a fi. Emoția din timpul discuției cu mama este o stare: a trecut.' }, s: { obiecte: STARE } },
  { c: 'B', poza: 'arata', t: 'Personajele, ca oamenii, au și calități, și defecte. O calitate este o trăsătură bună, cum e curajul. Un defect este o trăsătură care încurcă, cum e lenea sau lăudăroșenia.' },
  { c: 'C', poza: 'gandeste', t: 'Și în basme? Făt-Frumos e numai bun, iar zmeul e numai rău.' },
  { c: 'B', poza: 'arata', t: 'Ai dreptate, în basme deseori e așa. Personajele pozitive, ca Făt-Frumos, fac binele. Personajele negative, ca zmeul, fac răul. În povestirile despre copii, personajele sunt mai amestecate, ca oamenii adevărați.' },

  // Cum aflăm cum este
  { cap: 6, c: 'B', poza: 'arata', t: 'Trăsăturile ajung la noi pe două căi. Direct: cineva ni le spune pe nume. Indirect: le descoperim noi, din fapte, vorbe și gesturi.', s: { obiecte: CAI } },
  { c: 'B', poza: 'arata', t: 'Direct ne spune povestitorul: Dora era cea mai tăcută din bloc. Ne spune și alt personaj, Vlad: ești mai curajoasă decât credeam. Uneori, chiar personajul vorbește despre el: eu sunt cam fricos.', s: { obiecte: lumina(P3, 'r11') } },
  { c: 'B', q: { text: 'Cum aflăm că Dora este miloasă?', var: ['indirect, din fapta ei', 'direct, ne spune povestitorul'], corect: 'indirect, din fapta ei', bine: 'Corect! Cuvântul miloasă nu apare în text. Îl descoperim din fapta ei: salvează pisoiul din ploaie.', rau: 'Caută în text cuvântul miloasă: nu e acolo. Îl descoperim din fapta ei, deci indirect.' }, s: { obiecte: cu(CAI, 'u2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ca să nu pierdem nimic, facem harta personajului, cu trei coloane: ce face, ce simte și cum este. Iat-o pe a Dorei.', s: { obiecte: HARTA } },
  { c: 'B', q: { text: 'Ce faptă arată că Dora este curajoasă?', var: ['vorbește în fața clasei', 'are ochelari', 'roșește des'], corect: 'vorbește în fața clasei', bine: 'Bravo! Pentru o fetiță timidă, să vorbească în fața clasei cere mult curaj.', rau: 'Ochelarii țin de cum arată, iar roșeața arată timiditatea. Curajul se vede când vorbește în fața clasei.' }, s: { obiecte: cu(HARTA, ['x3', 'z3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ai observat? Dora s-a schimbat. La început era tăcută și roșea. La final, vorbește în fața clasei. Un personaj se poate schimba, iar întâmplările din poveste îl ajută.', s: { obiecte: DRUM } },
  { c: 'B', q: { text: 'Ce a ajutat-o pe Dora să se schimbe?', var: ['grija pentru pisoi', 'ochelarii noi', 'ploaia'], corect: 'grija pentru pisoi', bine: 'Corect! Ca să-l apere pe Fulg, Dora a trebuit să vorbească și a descoperit că poate.', rau: 'Ploaia doar a adus pisoiul. Grija pentru pisoi a făcut-o pe Dora să prindă curaj.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: starea luată drept trăsătură. Dacă un personaj e supărat o dată, nu înseamnă că e morocănos. O trăsătură se vede din fapte care se repetă.', s: { obiecte: capcana('😠', 'supărat o dată ≠ morocănos') } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: judecăm după o singură faptă. Vlad a spus la început lasă-l acolo, dar apoi i-a făcut pisoiului un culcuș. Nu e un personaj rău. Privim personajul întreg.', s: { obiecte: capcana('⚖️', 'privim toate faptele, nu doar una', C_V) } },
  { c: 'B', q: { text: 'Ce spunem cel mai corect despre Vlad?', var: ['la început a ezitat, apoi a ajutat', 'e un personaj rău', 'nu i-a păsat deloc'], corect: 'la început a ezitat, apoi a ajutat', bine: 'Bravo! Ai privit toate faptele lui, nu doar prima.', rau: 'Vlad a spus întâi lasă-l acolo, dar apoi a făcut culcușul și a lăudat-o pe Dora. La început a ezitat, apoi a ajutat.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: trăsătura fără dovadă. Dacă spui doar că Dora e curajoasă, părerea ta nu are sprijin. Adaugă mereu pentru că și o faptă din text.', s: { obiecte: capcana('🔎', 'Cred că …, pentru că … (dovada)', C_G) } },
  { c: 'B', q: { text: 'Care părere are o dovadă din text?', var: ['Dora e miloasă, pentru că a salvat pisoiul.', 'Dora e miloasă, așa cred eu.', 'Dora e miloasă, pentru că are ochelari.'], corect: 'Dora e miloasă, pentru că a salvat pisoiul.', bine: 'Corect! Fapta din text sprijină trăsătura.', rau: 'Așa cred eu nu e o dovadă, iar ochelarii nu arată mila. Dovada este fapta: a salvat pisoiul.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum spunem părerea despre un personaj. Folosim formula: Cred că personajul este…, pentru că… în text… Trăsătura și dovada merg mereu împreună.', s: { obiecte: [cutie('f1', 'Cred că … este …,', 312, 110, C_G, 26), cutie('f2', 'pentru că în text …', 312, 210, C_V, 26)] } },
  { c: 'C', poza: 'bucuros', t: 'Cred că Vlad este bun la suflet, pentru că i-a făcut lui Fulg un culcuș și și-a lăudat sora.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai numit trăsătura și ai adus două dovezi. Acum comparăm două personaje: căutăm ce au la fel și prin ce se deosebesc.', s: { obiecte: COMPAR } },
  { c: 'B', q: { text: 'Prin ce se deosebesc Dora și Vlad, la început?', var: ['Dora vrea să salveze pisoiul, Vlad vrea să-l lase', 'amândoi au grijă de Fulg', 'amândoi sunt frați'], corect: 'Dora vrea să salveze pisoiul, Vlad vrea să-l lase', bine: 'Bravo! Grija pentru Fulg și faptul că sunt frați sunt asemănări. La început însă, Vlad zice: lasă-l acolo!', rau: 'Grija pentru Fulg și faptul că sunt frați îi aseamănă. Deosebirea: Dora vrea să salveze pisoiul, Vlad vrea să-l lase acolo.' }, s: { obiecte: cu(COMPAR, ['c7', 'c9'], { lumina: true }) } },
  { c: 'B', q: { text: '„Bunicul a împărțit merele cu toți copiii din sat.” Cum este bunicul?', rostit: 'Bunicul a împărțit merele cu toți copiii din sat. Cum este bunicul?', var: ['darnic', 'zgârcit', 'fricos'], corect: 'darnic', bine: 'Corect! Fapta lui arată că îi place să dăruiască.', rau: 'Cine împarte merele cu toți copiii nu e zgârcit. Fapta arată că bunicul e darnic.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Personajele participă la întâmplări.', 'Personajul principal e în centrul întâmplărilor; cele secundare apar mai puțin.', 'Ce face: faptele și motivul lor.', 'Ce simte: aflăm din gesturi, privire, glas, vorbe.', 'Cum este: trăsături fizice și trăsături morale.', 'O stare trece, o trăsătură rămâne.', 'Trăsăturile le aflăm direct sau indirect, din fapte.', 'Spun cum este personajul, cu dovadă din text.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Motivul: de ce face personajul o faptă.', 'Trăsătura morală: felul de a fi.', 'Starea: ce simte personajul pentru puțin timp.', 'Calitatea și defectul: trăsătura bună și cea care încurcă.', 'Direct și indirect: spus pe nume sau descoperit din fapte.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Personajele sunt cei care participă la întâmplări: oameni, animale, ființe fantastice, lucruri însuflețite.',
    'Personajul principal este în centrul întâmplărilor. Personajele secundare apar mai puțin și îl ajută sau îl încurcă.',
    'Ce face personajul: faptele lui și motivul fiecărei fapte (de ce o face).',
    'Ce simte: aflăm din gesturi, privire, glas, vorbe și din ce spune povestitorul. Sentimentele se pot schimba.',
    'Trăsăturile fizice arată cum arată personajul. Trăsăturile morale arată cum este (felul de a fi).',
    'O stare trece (speriat o seară); o trăsătură rămâne (curajos, milos). Personajele au calități și defecte și se pot schimba.',
    'Trăsăturile le aflăm direct (le spune povestitorul, alt personaj sau personajul însuși) sau indirect (din fapte, vorbe, gesturi).',
    'Părerea despre personaj se spune cu dovadă: „Cred că…, pentru că în text…”.',
  ],
  cuvinte: [
    { cuvant: 'personaj principal', sens: 'personajul din centrul întâmplărilor' },
    { cuvant: 'personaj secundar', sens: 'personaj care apare mai puțin și îl ajută sau îl încurcă pe cel principal' },
    { cuvant: 'motiv', sens: 'de ce face personajul o faptă' },
    { cuvant: 'trăsătură morală', sens: 'felul de a fi al personajului (curajos, harnic, darnic)' },
    { cuvant: 'stare', sens: 'ce simte personajul pentru puțin timp' },
    { cuvant: 'indirect', sens: 'descoperit de cititor din fapte, vorbe și gesturi' },
  ],
  intrebari: [
    { q: 'Prin ce se deosebește personajul principal de personajele secundare?', r: 'Este în centrul întâmplărilor; cele secundare apar mai puțin.' },
    { q: '„Radu și-a împărțit gustarea cu un coleg care o uitase.” Ce trăsătură descoperi?', r: 'Este darnic / generos (aflat indirect, din faptă).' },
    { q: 'Este „obosit după meci” o stare sau o trăsătură?', r: 'o stare – trece' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ce face: faptele și motivul. Ce simte: semnele. Cum este: trăsătura, cu dovadă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se numesc acțiunile unui personaj?', null, 'faptele', ['trăsăturile', 'sentimentele']),
    e('Cine poate fi personaj într-o poveste?', null, 'oameni, animale, ființe fantastice', ['doar oameni', 'doar copii'], 'În povești și animalele sau lucrurile pot vorbi.'),
    e('Mihnea strânge din dinți și trântește ușa. Ce simte?', null, 'e furios', ['e liniștit', 'e fericit'], 'Gesturile ne arată ce simte personajul.'),
    e('Care este o trăsătură fizică?', null, 'are părul creț', ['e harnic', 'e cinstit'], 'Trăsătura fizică se vede cu ochii.'),
    // mediu
    e('Cum se numește personajul din centrul întâmplărilor?', null, 'personajul principal', ['personajul secundar', 'povestitorul']),
    e('Ce este motivul unei fapte?', null, 'de ce o face personajul', ['unde o face', 'când o face']),
    e('Care dintre acestea este o stare care trece?', null, 'îngrijorat', ['cinstit', 'generos', 'curajos'], 'O stare ține puțin; o trăsătură arată felul de a fi.'),
    e('„Ești cel mai harnic elev!” i-a spus învățătoarea lui Dan. Cum aflăm trăsătura lui Dan?', 'Ești cel mai harnic elev! i-a spus învățătoarea lui Dan. Cum aflăm trăsătura lui Dan?', 'direct, de la alt personaj', ['indirect, din fapte', 'din titlu'], 'Trăsătura e spusă pe nume de un alt personaj.'),
    e('Teo tremura ca o frunză înainte să urce pe scenă. Ce simțea?', null, 'emoție mare', ['plictiseală', 'bucurie liniștită'], 'Comparația ne arată cât de tare simte personajul.'),
    // de gândire
    e('Radu a lăsat-o pe sora lui mai mică să câștige, ca să nu fie tristă. Ce arată motivul?', null, 'e grijuliu', ['e leneș', 'e lăudăros'], 'Motivul faptei ne arată trăsătura.'),
    e('Ana a uitat o dată tema. Ce putem spune corect?', null, 'a greșit o dată', ['e leneșă mereu', 'nu învață niciodată'], 'O singură faptă nu ajunge pentru o trăsătură.'),
    e('Care părere este susținută cu dovadă?', null, 'E curajos, pentru că a intrat primul în peșteră.', ['E curajos, așa simt eu.', 'E curajos, pentru că e înalt.'], 'Dovada este o faptă din text legată de trăsătură.'),
    e('În basm, zmeul fură soarele. Ce fel de personaj este?', null, 'negativ', ['pozitiv', 'povestitorul'], 'Personajele negative fac răul.'),
    e('Un personaj era fricos la început, dar la final salvează un prieten. Ce s-a întâmplat?', null, 'personajul s-a schimbat', ['textul e greșit', 'sunt două personaje'], 'Întâmplările pot schimba un personaj.'),
  ];
}
