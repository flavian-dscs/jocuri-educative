// Limba și literatura română, clasa a IV-a (varianta Integrală): găsim și corectăm greșelile de ortografie – toată
// lecția, spusă concis. Ce știm deja (ortografia, ortograma, cratima; ortogramele învățate: sau / s-au, la / l-a,
// ia / i-a, sa / s-a, nea / ne-a, na / n-a, va / v-a; cele două probe: desfacerea și pluralul cu -au); ortogramele noi
// cu cratimă (cea / ce-a, cel / ce-l, cei / ce-i, iar / i-ar, sar / s-ar); ortogramele cu spațiu (odată / o dată,
// numai / nu mai); literele (î și â, i / ii / iii la plural cu și fără articol, litera mare: nume proprii, dar lunile
// și zilele cu literă mică); autoevaluarea (recitim pe rând, subliniem, facem proba, dicționarul ortografic) și
// interevaluarea; capcane; aplicăm: corectăm o scrisoare cu cinci greșeli. Scrierea după DOOM3.
// Programa: CS 4.1. Texte originale. Variantele De bază și Completă: cl4-ortografia(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ortografia-integral', baza: 'cl4-ortografia', titlu: 'Găsim și corectăm greșelile de ortografie', icon: '✏️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-ortografia'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ortograme noi cu cratimă', 'Ortograme cu spațiu', 'Literele care ne încurcă', 'Ne corectăm singuri', 'Corectăm textul colegului', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', CER = '#e0f2fe';
const doua = (a, b, la = 'fără cratimă', lb = 'cu cratimă') => [
  { k: 'a', w: a, l: la, box: true, bg: ALB, m: 40, x: 180, y: 70 },
  { k: 'b', w: b, l: lb, box: true, bg: GALBEN, m: 40, x: 444, y: 70 },
];
const prop = (k, w, y, alt = {}) => ({ k, w, box: true, m: 22, x: 312, y, ...alt });
const em = (e, y = 90, m = 80, x = 312) => ({ k: 'em', e, x, y, m });
const TERMENI = coloanaCuv([
  ['t1', 'ortografia: scrierea corectă, după reguli'],
  ['t2', 'ortograma: se aude la fel, se scrie diferit'],
  ['t3', 'cratima: leagă cuvinte rostite împreună'],
], 80, { m: 21, bg: CER }, 90);
const VECHI = [
  { k: 'h1', w: 'fără cratimă', m: 21, c: GALBEN, x: 180, y: 30 },
  { k: 'h2', w: 'cu cratimă', m: 21, c: GALBEN, x: 444, y: 30 },
  ...[['sau (ori)', 's-au jucat'], ['la școală', 'l-a chemat'], ['ia cartea!', 'i-a dat'], ['cartea sa', 's-a dus'], ['nea Ion', 'ne-a citit'], ['Na, ține!', 'n-a venit'], ['va ploua', 'v-a lăudat']].flatMap(([a, b], i) => [
    { k: `va${i}`, w: a, box: true, bg: ALB, m: 21, x: 180, y: 72 + i * 42 },
    { k: `vb${i}`, w: b, box: true, bg: GALBEN, m: 21, x: 444, y: 72 + i * 42 },
  ]),
];
const PROBE = [
  prop('p1', 'Proba 1: desfacem cratima', 60, { bg: GALBEN, m: 24 }),
  prop('p2', 'n-a venit  →  nu a venit', 120, { bg: VERDE }),
  prop('p3', 'Proba 2: trecem la plural', 210, { bg: GALBEN, m: 24 }),
  prop('p4', 'l-a chemat  →  l-au chemat', 270, { bg: VERDE }),
];
const NOI = [
  { k: 'h1', w: 'cu cratimă', m: 22, c: GALBEN, x: 180, y: 40 },
  { k: 'h2', w: 'desfăcut', m: 22, c: GALBEN, x: 444, y: 40 },
  ...[['ce-a', 'ce a'], ['ce-l', 'ce îl'], ['ce-i', 'ce îi'], ['i-ar', 'îi ar'], ['s-ar', 'se ar']].flatMap(([a, b], i) => [
    { k: `da${i}`, w: a, box: true, bg: GALBEN, m: 24, x: 180, y: 95 + i * 55 },
    { k: `db${i}`, w: b, box: true, bg: VERDE, m: 24, x: 444, y: 95 + i * 55 },
  ]),
];
const ODATA = [
  ...doua('odată', 'o dată', 'cândva', 'o singură dată'),
  prop('e1', 'A fost odată un împărat.', 200, { bg: ALB }),
  prop('e2', 'Merg la înot o dată pe săptămână.', 290, { bg: GALBEN }),
];
const NUMAI = [
  ...doua('numai', 'nu mai', 'doar', 'nu + mai'),
  prop('e1', 'Am numai un creion.  ·  Am doar un creion.', 200, { bg: ALB, m: 20 }),
  prop('e2', 'Nu mai plouă.', 290, { bg: GALBEN }),
];
const II = [
  { k: 'h1', w: 'unul', m: 21, c: GALBEN, x: 104, y: 40 },
  { k: 'h2', w: 'mai mulți', m: 21, c: GALBEN, x: 312, y: 40 },
  { k: 'h3', w: 'anume care', m: 21, c: GALBEN, x: 520, y: 40 },
  ...[['copil', 'doi copii', 'copiii clasei'], ['fiu', 'doi fii', 'fiii împăratului'], ['membru', 'trei membri', 'membrii echipei']].flatMap(([a, b, c], i) => [
    { k: `ia${i}`, w: a, box: true, bg: ALB, m: 22, x: 104, y: 100 + i * 70 },
    { k: `ib${i}`, w: b, box: true, bg: ALB, m: 22, x: 312, y: 100 + i * 70 },
    { k: `ic${i}`, w: c, box: true, bg: VERDE, m: 20, x: 520, y: 100 + i * 70 },
  ]),
  { k: 'pr', w: 'proba: trei elevi  /  elevii clasei', m: 21, c: GALBEN, x: 312, y: 330 },
];
const IA = [
  ...doua('î', 'â', 'la început și la sfârșit', 'în interiorul cuvântului'),
  prop('e1', 'înalt · început · a coborî · a hotărî', 190, { bg: ALB }),
  prop('e2', 'câine · pâine · România · cântec', 250, { bg: GALBEN }),
  prop('e3', 'ne + înțeles  →  neînțeles', 320, { bg: VERDE }),
];
const MARE = coloanaCuv([
  ['m1', 'la începutul propoziției'],
  ['m2', 'nume de persoane și de animale: Ana, Grivei'],
  ['m3', 'nume de locuri, ape, munți: Iași, Olt, Carpați'],
  ['m4', 'dar: luni, marți · ianuarie, mai (literă mică)'],
], 70, { m: 21, bg: ALB }, 75);
const PASII = [
  em('🔍', 60, 60),
  ...coloanaCuv([
    ['r1', '1. Recitesc încet, cu creionul sub rând.'],
    ['r2', '2. Caut pe rând: litere mari, cratime, î și â.'],
    ['r3', '3. Subliniez cuvântul nesigur și fac proba.'],
    ['r4', '4. Scriu deasupra forma corectă.'],
  ], 130, { m: 19, bg: ALB }, 60),
];
const titlu = { k: 'tt', w: 'Scrisoarea Ilincăi', x: 312, y: 26, m: 22, c: GALBEN };
const RANDURI = [
  'Dragă bunicule,',
  'Ieri, copii clasei au plantat brazi în parc.',
  'A fost ce-a mai frumoasă zi din octombrie.',
  'Matei na venit, dar i-ar fi plăcut mult.',
  'Sâmbătă mergem la râul olt, să facem poze.',
  'Te rog, vino și tu încă odată cu noi!',
];
const BUNE = [
  'Dragă bunicule,',
  'Ieri, copiii clasei au plantat brazi în parc.',
  'A fost cea mai frumoasă zi din octombrie.',
  'Matei n-a venit, dar i-ar fi plăcut mult.',
  'Sâmbătă mergem la râul Olt, să facem poze.',
  'Te rog, vino și tu încă o dată cu noi!',
];
const SCRISOARE = [titlu, ...coloanaCuv(RANDURI.map((w, i) => [`r${i}`, w]), 74, { m: 19 }, 54)];
const SCRISOARE_BUNA = [titlu, ...coloanaCuv(BUNE.map((w, i) => [`r${i}`, w]), 74, { m: 19, bg: VERDE }, 54)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre greșelile de ortografie: unde se ascund, ce probe avem pentru fiecare și cum ne corectăm textul nostru și pe al colegilor.', s: { obiecte: [em('✏️', 170, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Când recitesc, văd ce am vrut să scriu, nu ce am scris de fapt. Așa îmi scapă greșelile.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Ortografia este scrierea corectă, după reguli. Ortogramele sunt cuvinte care se aud la fel, dar se scriu diferit. Cratima leagă două cuvinte rostite împreună, dintr-o suflare.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Ai învățat deja multe ortograme. Sau înseamnă ori, iar s-au se leagă de o acțiune. La arată locul, iar l-a înseamnă îl a. Ia vine de la a lua, iar i-a înseamnă îi a. La fel: sa și s-a, nea și ne-a, na și n-a, va și v-a.', s: { obiecte: VECHI } },
  { c: 'B', poza: 'arata', t: 'Pentru ele avem două probe. Prima: desfacem cratima și spunem cuvintele întregi. N-a venit devine nu a venit. A doua: trecem la plural. L-a chemat devine l-au chemat. Dacă proba merge, punem cratimă.', s: { obiecte: PROBE } },
  { c: 'B', q: { text: 'Copiii … jucat în zăpadă.', rostit: 'Copiii, ceva, jucat în zăpadă. Scriem sau, fără cratimă, sau s-au, cu cratimă?', var: ['s-au', 'sau'], corect: 's-au', bine: 'Bravo! Copilul s-a jucat, copiii s-au jucat. E o acțiune, deci s-au, cu cratimă.', rau: 'Sau înseamnă ori: copiii ori jucat nu are sens. Copilul s-a jucat, copiii s-au jucat. Deci s-au.' }, s: { obiecte: [em('⛄', 130, 90), prop('e1', 'Copiii … jucat în zăpadă.', 280, { m: 26 })] } },
  { c: 'B', q: { text: 'Bunica … dat Anei o carte.', rostit: 'Bunica, ceva, dat Anei o carte. Scriem ia, fără cratimă, sau i-a, cu cratimă?', var: ['i-a', 'ia'], corect: 'i-a', bine: 'Corect! Bunica îi a dat, iar la plural bunicii i-au dat. Deci i-a, cu cratimă.', rau: 'Proba cu pluralul: bunicii i-au dat Anei o carte. Merge, deci i-a, cu cratimă.' }, s: { obiecte: [em('📕', 130, 90), prop('e1', 'Bunica … dat Anei o carte.', 280, { m: 26 })] } },
  { c: 'B', q: { text: 'Care propoziție e scrisă corect?', var: ['Mergem la mare sau la munte?', 'Mergem l-a mare s-au la munte?'], corect: 'Mergem la mare sau la munte?', bine: 'Bravo! La arată locul, iar sau înseamnă ori. Niciunul nu are cratimă aici.', rau: 'Desfacem: îl a mare? se au la munte? Nu au sens. Aici la arată locul, iar sau înseamnă ori.' } },

  // Ortograme noi cu cratimă
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ortogramele noi din clasa a patra. Toate au aceeași probă: desfacerea. Uite-le pe tablă, cu cratimă și desfăcute.', s: { obiecte: NOI } },
  { c: 'B', poza: 'arata', t: 'Cea și ce-a. Ce-a spus Ioana? devine Ce a spus Ioana? Are sens, deci cratimă. Cea arată spre cineva: fata cea harnică. La băiat devine cel: băiatul cel harnic.', s: { obiecte: [...doua('cea', 'ce-a'), prop('e1', 'fata cea harnică  ·  băiatul cel harnic', 200, { bg: ALB, m: 21 }), prop('e2', 'Ce-a spus Ioana?  ·  Ce a spus Ioana?', 290, { bg: GALBEN, m: 21 })] } },
  { c: 'B', poza: 'arata', t: 'Cel și ce-l: cel mai înalt brad, dar Ce-l face să râdă? adică ce îl face. Cei și ce-i: cei doi frați, dar Ce-i spui bunicii? adică ce îi spui.', s: { obiecte: [...doua('cel · cei', 'ce-l · ce-i'), prop('e1', 'cel mai înalt brad  ·  cei doi frați', 200, { bg: ALB, m: 21 }), prop('e2', 'Ce-l face să râdă?  ·  Ce-i spui bunicii?', 290, { bg: GALBEN, m: 21 })] } },
  { c: 'B', q: { text: 'Nu înțeleg … face pe Andrei să plângă.', rostit: 'Nu înțeleg, ceva, face pe Andrei să plângă. Scriem cel, fără cratimă, sau ce-l, cu cratimă?', var: ['ce-l', 'cel'], corect: 'ce-l', bine: 'Corect! Nu înțeleg ce îl face pe Andrei să plângă. Desfacerea are sens, deci ce-l.', rau: 'Desfacem: nu înțeleg ce îl face pe Andrei să plângă. Are sens, deci ce-l, cu cratimă.' }, s: { obiecte: [...doua('cel', 'ce-l'), prop('e1', 'Nu înțeleg … face pe Andrei să plângă.', 240, { m: 21 })] } },
  { c: 'B', poza: 'arata', t: 'Iar și i-ar. I-ar înseamnă îi ar: I-ar plăcea o bicicletă. Iar, fără cratimă, înseamnă din nou sau leagă două idei: Iar plouă! Eu desenez, iar Ana citește.', s: { obiecte: [...doua('iar', 'i-ar'), prop('e1', 'Iar plouă!  ·  Eu desenez, iar Ana citește.', 200, { bg: ALB, m: 21 }), prop('e2', 'I-ar plăcea o bicicletă.', 290, { bg: GALBEN })] } },
  { c: 'B', poza: 'arata', t: 'Sar și s-ar. Sar vine de la a sări: eu sar coarda. S-ar e urmat de o acțiune: mama s-ar bucura. Proba cea mai ușoară: dacă putem spune se va, scriem s-ar. Mama se va bucura.', s: { obiecte: [...doua('sar', 's-ar'), prop('e1', 'Eu sar coarda.  ·  Iezii sar pe pajiște.', 200, { bg: ALB, m: 21 }), prop('e2', 'Mama s-ar bucura.  ·  Mama se va bucura.', 290, { bg: GALBEN, m: 21 })] } },
  { c: 'B', q: { text: 'Ia umbrela: … putea să plouă.', rostit: 'Ia umbrela, ceva, putea să plouă. Scriem sar, fără cratimă, sau s-ar, cu cratimă?', var: ['s-ar', 'sar'], corect: 's-ar', bine: 'Bravo! Putem spune: se va putea să plouă. Deci s-ar, cu cratimă.', rau: 'Aici nu sare nimeni. Putem spune: se va putea să plouă. Deci s-ar, cu cratimă.' }, s: { obiecte: [...doua('sar', 's-ar'), em('☔', 200, 70), prop('e1', 'Ia umbrela: … putea să plouă.', 300)] } },
  { c: 'B', q: { text: '… a început să ningă!', rostit: 'Ceva, a început să ningă! Scriem iar, fără cratimă, sau i-ar, cu cratimă?', var: ['Iar', 'I-ar'], corect: 'Iar', bine: 'Corect! Iar înseamnă din nou. Îi ar a început nu are sens, deci fără cratimă.', rau: 'Desfacem: îi ar a început să ningă nu are sens. Aici iar înseamnă din nou, deci fără cratimă.' }, s: { obiecte: [...doua('iar', 'i-ar'), em('❄️', 200, 70), prop('e1', '… a început să ningă!', 300)] } },

  // Ortograme cu spațiu
  { cap: 3, c: 'B', poza: 'arata', t: 'Unele ortograme nu au cratimă, ci un spațiu. Odată, într-un cuvânt, înseamnă cândva: A fost odată un împărat. O dată, în două cuvinte, înseamnă o singură dată. Proba: dacă putem spune de două ori, scriem o dată.', s: { obiecte: ODATA } },
  { c: 'B', q: { text: 'Udăm florile … pe zi.', rostit: 'Udăm florile, ceva, pe zi. Scriem odată, într-un cuvânt, sau o dată, în două cuvinte?', var: ['o dată', 'odată'], corect: 'o dată', bine: 'Bravo! Putem spune de două ori pe zi, deci o dată, în două cuvinte.', rau: 'Facem proba: udăm florile de două ori pe zi. Merge, deci o dată, în două cuvinte.' }, s: { obiecte: [em('🪴', 150, 90), prop('e1', 'Udăm florile … pe zi.', 290, { m: 26 })] } },
  { c: 'B', poza: 'arata', t: 'A doua pereche: numai și nu mai. Numai, legat, înseamnă doar: Am numai un creion. Nu mai, despărțit, este nu urmat de mai: Nu mai plouă. Proba: dacă putem spune doar, scriem numai.', s: { obiecte: NUMAI } },
  { c: 'B', q: { text: 'Am obosit și … pot să alerg.', rostit: 'Am obosit și, ceva, pot să alerg. Scriem numai, legat, sau nu mai, despărțit?', var: ['nu mai', 'numai'], corect: 'nu mai', bine: 'Corect! Am obosit, deci nu mai pot. Doar pot să alerg nu are sens aici.', rau: 'Proba cu doar: am obosit și doar pot să alerg nu are sens. Aici e nu urmat de mai: nu mai pot.' }, s: { obiecte: [em('🏃', 150, 90), prop('e1', 'Am obosit și … pot să alerg.', 290, { m: 26 })] } },

  // Literele care ne încurcă
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum literele de la sfârșitul cuvântului. Doi copii, trei membri, doi fii: pluralul fără articol. Când arătăm anume care, adăugăm încă un i: copiii clasei, membrii echipei, fiii împăratului.', s: { obiecte: II } },
  { c: 'B', poza: 'arata', t: 'Proba: înlocuim cu elevi. Unde se potrivește elevi, scriem fără articol: trei elevi, trei membri. Unde se potrivește elevii, scriem cu articol: elevii echipei, membrii echipei. După un număr nu punem niciodată articolul.', s: { obiecte: cu(II, ['ib2', 'ic2', 'pr'], { lumina: true }) } },
  { c: 'B', q: { text: '… echipei au primit medalii.', rostit: 'Ceva, echipei au primit medalii. Scriem membri, cu un i, sau membrii, cu doi i?', var: ['Membrii', 'Membri'], corect: 'Membrii', bine: 'Bravo! Elevii echipei au primit medalii. Cu articol, deci membrii.', rau: 'Proba: elevii echipei. Se potrivește forma cu articol, deci membrii, cu doi i.' }, s: { obiecte: [em('🏅', 150, 90), prop('e1', '… echipei au primit medalii.', 290, { m: 26 })] } },
  { c: 'B', poza: 'arata', t: 'Î și â sună la fel. Î stă la începutul și la sfârșitul cuvântului: înalt, a coborî. Â stă în interior: câine, pâine, România. Când lipim un cuvânt care începe cu î, păstrăm î: neînțeles, reîncălzit.', s: { obiecte: IA } },
  { c: 'B', q: { text: 'Care cuvânt e scris corect?', var: ['neîntrerupt', 'neântrerupt', 'nîntrerupt'], corect: 'neîntrerupt', bine: 'Corect! Neîntrerupt vine de la întrerupt, care începe cu î. Păstrăm î.', rau: 'Neîntrerupt vine de la ne și întrerupt. Întrerupt începe cu î, iar î rămâne și în cuvântul nou.' }, s: { obiecte: cu(IA, 'e3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și litera mare. O scriem la începutul propoziției și la numele proprii: oameni, animale, localități, ape, munți. Atenție: zilele săptămânii și lunile anului se scriu cu literă mică, luni, ianuarie.', s: { obiecte: MARE } },
  { c: 'B', q: { text: 'Care propoziție e scrisă corect?', var: ['Marți, în mai, vom vizita Brașovul.', 'Marți, în Mai, vom vizita brașovul.', 'marți, în mai, vom vizita Brașovul.'], corect: 'Marți, în mai, vom vizita Brașovul.', bine: 'Bravo! Marți are literă mare doar pentru că începe propoziția. Mai, luna, se scrie cu literă mică, iar Brașovul, cu mare.', rau: 'Propoziția începe cu literă mare. Lunile se scriu cu literă mică: mai. Numele orașului, cu mare: Brașovul.' }, s: { obiecte: cu(MARE, 'm4', { lumina: true }) } },

  // Ne corectăm singuri
  { cap: 5, c: 'B', poza: 'arata', t: 'Când ne verificăm singuri textul, facem autoevaluare. Recitim încet, cu creionul sub rând, așa cum am scris, nu cum am vrut să scriem. Căutăm pe rând câte un fel de greșeală. Subliniem cuvântul nesigur, facem proba și scriem deasupra forma corectă.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Dacă nicio probă nu te ajută, ai un prieten: dicționarul ortografic. Prescurtat, DOOM. El arată cum se scrie corect fiecare cuvânt. Îl găsești la bibliotecă sau pe internet, cu ajutorul unui adult.', s: { obiecte: [em('📘', 130, 100), prop('d1', 'DOOM: dicționarul ortografic al limbii române', 290, { bg: CER, m: 20 })] } },
  { c: 'B', q: { text: 'De ce recitim textul încet, cu creionul sub rând?', var: ['ca să vedem ce am scris de fapt', 'ca să terminăm repede', 'ca să-l copiem'], corect: 'ca să vedem ce am scris de fapt', bine: 'Corect! Încet, cuvânt cu cuvânt, ochii nu mai sar peste literele de la sfârșit și peste cratime.', rau: 'Când citim repede, vedem ce am vrut să scriem. Încet, cu creionul, vedem ce am scris de fapt.' }, s: { obiecte: cu(PASII, 'r1', { lumina: true }) } },

  // Corectăm textul colegului
  { cap: 6, c: 'B', poza: 'arata', t: 'Când citești textul unui coleg ca să-l ajuți, faci interevaluare. Îi spui întâi ce ți-a plăcut. Apoi îi arăți cuvântul greșit și proba. El își corectează singur textul și învață regula.', s: { obiecte: [em('🧒📝👧', 130, 100), prop('e1', 'Întâi ce e bine, apoi greșeala și proba.', 290, { bg: VERDE })] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă îi corectez eu direct, mai repede?' },
  { c: 'B', poza: 'arata', t: 'Atunci el nu învață nimic, iar data viitoare greșește la fel. Îi arăți proba, cu blândețe, și îl lași să găsească singur forma bună. Și nu râdem de greșeli: toți le facem.' },
  { c: 'B', q: { text: 'Colegul a scris sar în loc de s-ar. Ce îi spui?', var: ['Fă proba cu se va.', 'Ai scris urât!', 'Nu-i spun nimic.'], corect: 'Fă proba cu se va.', bine: 'Bravo! Îi arăți proba, iar el își găsește singur forma corectă.', rau: 'Un coleg bun ajută cu blândețe: îi arată proba cu se va. Așa își corectează singur greșeala.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: ne luăm după cuvântul de alături. Mulți cred că înainte de mai scriem mereu cea. Dar mai poate veni și după ce-a. Ce-a mai spus bunica? Ce a mai spus are sens. Doar proba ne spune.', s: { obiecte: [prop('e1', 'Ea e cea mai bună.', 150, { bg: ALB, m: 28 }), prop('e2', 'Ce-a mai spus bunica?', 260, { bg: GALBEN, m: 28 })] } },
  { c: 'B', q: { text: 'Care propoziție e scrisă corect?', var: ['Ce-a mai făcut Dan?', 'Cea mai făcut Dan?'], corect: 'Ce-a mai făcut Dan?', bine: 'Bravo! Ce a mai făcut Dan? Desfacerea are sens, deci ce-a, chiar dacă urmează mai.', rau: 'Desfacem: ce a mai făcut Dan? Are sens, deci ce-a, cu cratimă. Cuvântul mai nu decide.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: corectăm ce era bine. Un coleg a citit Mâine va ploua și a pus cratimă: v-a ploua. Din grija de a nu greși, a stricat un cuvânt corect. Nu schimbăm nimic fără probă.', s: { obiecte: [prop('e1', 'Mâine va ploua.', 150, { bg: VERDE, m: 28 }), prop('e2', 'Mâine v-a ploua.', 260, { bg: ROSU, m: 28, tai: true })] } },
  { c: 'B', q: { text: 'Un coleg a corectat așa: Mâine v-a ploua. A făcut bine?', var: ['nu, era bine va', 'da, e mai corect'], corect: 'nu, era bine va', bine: 'Corect! Vă a ploua nu are sens. Va arată viitorul, deci forma de la început era bună.', rau: 'Desfacem: vă a ploua nu are sens. Va arată viitorul, deci prima formă era corectă.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: litera mare pusă din obișnuință. Scriem Luni sau Ianuarie în mijlocul propoziției, ca la nume. Dar zilele și lunile se scriu cu literă mică. A patra: scriem â în cuvintele lipite, ca în neânțeles. Corect este neînțeles.', s: { obiecte: [prop('e1', 'Ne vedem Luni, în Ianuarie.', 150, { bg: ROSU, m: 26, tai: true }), prop('e2', 'Ne vedem luni, în ianuarie.', 260, { bg: VERDE, m: 26 })] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum faci interevaluare pe o scrisoare. Ilinca i-a scris bunicului. În scrisoare sunt cinci greșeli. Citește rând cu rând, cu probele în minte.', s: { obiecte: SCRISOARE } },
  { c: 'B', q: { text: 'Ce cuvânt e greșit în primul rând după salut?', var: ['copii', 'brazi', 'clasei'], corect: 'copii', bine: 'Bravo! Elevii clasei, deci copiii clasei, cu trei i.', rau: 'Proba: elevii clasei. Se potrivește forma cu articol, deci copiii, cu trei i.' }, s: { obiecte: cu(SCRISOARE, 'r1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce trebuie corectat în rândul despre Matei?', var: ['na devine n-a', 'i-ar devine iar', 'nimic'], corect: 'na devine n-a', bine: 'Corect! Matei nu a venit: are sens, deci n-a. Cuvântul i-ar e bine scris: îi ar fi plăcut.', rau: 'Desfacem: Matei nu a venit. Are sens, deci n-a, cu cratimă. I-ar e corect: îi ar fi plăcut.' }, s: { obiecte: cu(SCRISOARE, 'r3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Le-am găsit și pe celelalte! Ce a mai frumoasă nu are sens, deci cea. Olt e numele unui râu, deci literă mare. Și încă o dată, în două cuvinte, pentru că pot spune de două ori.', s: { obiecte: cu(SCRISOARE, ['r2', 'r4', 'r5'], { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Toate cinci! Octombrie a rămas cu literă mică, iar sâmbătă are literă mare doar pentru că începe propoziția. Uite scrisoarea îndreptată.', s: { obiecte: SCRISOARE_BUNA } },
  { c: 'B', q: { text: 'Ce îi spui întâi Ilincăi, când îi dai scrisoarea?', var: ['ce e frumos în text', 'câte greșeli are', 'că e greșit tot'], corect: 'ce e frumos în text', bine: 'Bravo! Când auzi întâi ce ai făcut bine, primești mai ușor și corecturile.', rau: 'Începem cu ce e frumos: ideea cu brazii. Apoi arătăm greșelile, cu blândețe, și proba pentru fiecare.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Ortograma: se aude la fel, se scrie diferit.', 'Probele: desfacem cratima sau trecem la plural.', 'Ce-a, ce a. Ce-l, ce îl. I-ar, îi ar. S-ar, se va.', 'Odată: cândva. O dată: o singură dată. Numai: doar.', 'Doi copii, dar copiii clasei. După număr, fără articol.', 'Î la început și la sfârșit, â în interior.', 'Lunile și zilele, cu literă mică.', 'Recitim încet; la coleg, întâi ce e bine.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Ortograma: cuvinte care se aud la fel și se scriu diferit.', 'Autoevaluarea: îmi verific singur textul.', 'Interevaluarea: verific textul unui coleg.', 'DOOM: dicționarul ortografic al limbii române.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Ortogramele se aud la fel, dar se scriu diferit: cea / ce-a, cel / ce-l, iar / i-ar, sar / s-ar, sau / s-au.',
    'Proba 1: desfacem cratima (n-a = nu a, ce-l = ce îl, i-ar = îi ar). Proba 2: trecem la plural (l-a → l-au). S-ar: putem spune „se va”.',
    '„Odată” = cândva; „o dată” = o singură dată (proba: „de două ori”). „Numai” = doar; „nu mai” = nu + mai.',
    'Doi copii, trei membri (fără articol); copiii clasei, membrii echipei (cu articol). După un număr nu punem articolul.',
    'Î se scrie la începutul și la sfârșitul cuvântului, â în interior; în cuvintele lipite păstrăm î: neînțeles.',
    'Litera mare: la începutul propoziției și la numele proprii. Zilele și lunile se scriu cu literă mică.',
    'Autoevaluarea: recitim încet, căutăm pe rând câte un fel de greșeală, facem proba, scriem forma corectă.',
    'Interevaluarea: spunem întâi ce e bine, apoi arătăm greșeala și proba, cu blândețe.',
  ],
  cuvinte: [
    { cuvant: 'ortografie', sens: 'scrierea corectă a cuvintelor, după reguli' },
    { cuvant: 'ortogramă', sens: 'cuvinte care se aud la fel, dar se scriu diferit' },
    { cuvant: 'cratimă', sens: 'liniuța care leagă cuvinte rostite împreună' },
    { cuvant: 'autoevaluare', sens: 'îmi verific și îmi corectez singur textul' },
    { cuvant: 'interevaluare', sens: 'verific textul unui coleg și îl ajut să-l corecteze' },
    { cuvant: 'DOOM', sens: 'dicționarul ortografic al limbii române' },
  ],
  intrebari: [
    { q: 'Completează: „Mama … bucura dacă ai veni.” (sar / s-ar)', r: 's-ar (mama se va bucura)' },
    { q: 'Scrie corect: „Trei membrii ai echipei au venit.”', r: 'Trei membri ai echipei au venit. (după număr, fără articol)' },
    { q: 'Corectează: „Ne vedem Joi, în Martie, la Iași.”', r: 'Ne vedem joi, în martie, la Iași.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Desfacem cratima sau trecem la plural. Dacă proba merge, punem cratimă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce este o ortogramă?', null, 'se aude la fel, se scrie diferit', ['un semn de punctuație', 'un cuvânt fără înțeles'], 'Ia și i-a sunt o ortogramă.'),
    e('… mai mare frate al meu e Radu.', 'Ceva, mai mare frate al meu e Radu. Scriem cel, fără cratimă, sau ce-l, cu cratimă?', 'Cel', ['Ce-l'], 'Ce îl mai mare nu are sens, deci cel.'),
    e('Dan … venit la antrenament.', 'Dan, ceva, venit la antrenament. Scriem na, fără cratimă, sau n-a, cu cratimă?', 'n-a', ['na'], 'Dan nu a venit: are sens, deci n-a.'),
    e('În curte se joacă trei …', 'În curte se joacă trei, ceva. Scriem copii, cu doi i, sau copiii, cu trei i?', 'copii', ['copiii'], 'După un număr nu punem articolul: trei copii, ca trei elevi.'),
    // mediu
    e('Lui Mihai … plăcea să cânte la pian.', 'Lui Mihai, ceva, plăcea să cânte la pian. Scriem iar, fără cratimă, sau i-ar, cu cratimă?', 'i-ar', ['iar'], 'Lui Mihai îi ar plăcea: are sens, deci i-ar.'),
    e('Antrenorul … felicitat pe toți.', 'Antrenorul, ceva, felicitat pe toți. Scriem va, fără cratimă, sau v-a, cu cratimă?', 'v-a', ['va'], 'Proba la plural: antrenorii v-au felicitat.'),
    e('Am … o zi de vacanță.', 'Am, ceva, o zi de vacanță. Scriem numai, legat, sau nu mai, despărțit?', 'numai', ['nu mai'], 'Putem spune: am doar o zi. Deci numai.'),
    e('Care cuvânt e scris corect?', null, 'pâine', ['pîine', 'pâinâ'], 'În interiorul cuvântului scriem â.'),
    e('Care cuvânt e scris corect?', null, 'a coborî', ['a coborâ', 'a coboră'], 'La sfârșitul cuvântului scriem î.'),
    // de gândire
    e('Mergem la bazin … pe săptămână.', 'Mergem la bazin, ceva, pe săptămână. Scriem odată, într-un cuvânt, sau o dată, în două cuvinte?', 'o dată', ['odată'], 'Putem spune de două ori pe săptămână, deci o dată.'),
    e('Care propoziție e scrisă corect?', null, 'Plecăm vineri, în iulie.', ['Plecăm Vineri, în Iulie.', 'Plecăm vineri, în Iulie.'], 'Zilele și lunile se scriu cu literă mică.'),
    e('Care propoziție e scrisă corect?', null, 'Ce-a mai spus doamna?', ['Cea mai spus doamna?'], 'Desfacem: ce a mai spus doamna? Are sens.'),
    e('Câte greșeli are? „Cea mai bună prietenă a mea na venit, iar mama sar fi supărat.”', 'Citește propoziția de pe ecran. Câte greșeli are?', 2, [1, 3], 'Fă proba la fiecare: ce a mai bună? nu a venit? Sar vine doar de la a sări.'),
    e('Colegul are o greșeală în text. Ce faci întâi?', null, 'îi spun ce e bine', ['râd de el', 'îi rescriu tot textul'], 'La interevaluare, întâi ce e bine, apoi greșeala și proba.'),
  ];
}
