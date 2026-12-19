// Limba și literatura română, clasa a IV-a (varianta Completă): găsim și corectăm greșelile de ortografie, pe larg –
// termenii (ortografia, ortograma, cratima, DOOM, autoevaluarea, interevaluarea); proba desfacerii cratimei pentru
// ortogramele cea / ce-a, cel / ce-l, na / n-a, iar / i-ar, va / v-a, sar / s-ar (și proba cu cea – cel, cu v-au,
// cu se va); pluralul fără și cu articol: copii / copiii, membri / membrii (după un număr nu punem articolul);
// odată / o dată (proba cu „de două ori”); capcane: „mai” vine și după cea, și după ce-a; corectarea a ce era bine;
// citim ce am vrut să scriem; aplicăm: interevaluarea unei scrisori cu patru greșeli. Scrierea după DOOM3.
// Varianta De bază: cl4-ortografia. Texte originale. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ortografia-complet', baza: 'cl4-ortografia', titlu: 'Găsim și corectăm greșelile de ortografie', icon: '✏️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-ortografia'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca';
const doua = (a, b) => [
  { k: 'a', w: a, l: 'fără cratimă', box: true, bg: ALB, m: 44, x: 180, y: 70 },
  { k: 'b', w: b, l: 'cu cratimă', box: true, bg: GALBEN, m: 44, x: 444, y: 70 },
];
const prop = (k, w, y, alt = {}) => ({ k, w, box: true, m: 23, x: 312, y, ...alt });
const TERMENI = coloanaCuv([
  ['t1', 'ortografia: scrierea corectă, după reguli'],
  ['t2', 'ortograma: se aude la fel, se scrie diferit'],
  ['t3', 'cratima: leagă cuvinte rostite împreună'],
  ['t4', 'DOOM: dicționarul care arată scrierea corectă'],
], 70, { m: 20, bg: '#e0f2fe' }, 80);
// tabelul desfacerii: forma cu cratimă și cuvintele întregi
const DESFACERE = [
  { k: 'h1', w: 'cu cratimă', m: 22, c: GALBEN, x: 180, y: 40 },
  { k: 'h2', w: 'desfăcut', m: 22, c: GALBEN, x: 444, y: 40 },
  ...[['ce-a', 'ce a'], ['ce-l', 'ce îl'], ['n-a', 'nu a'], ['i-ar', 'îi ar'], ['v-a', 'vă a'], ['s-ar', 'se ar']].flatMap(([a, b], i) => [
    { k: `da${i}`, w: a, box: true, bg: GALBEN, m: 24, x: 180, y: 90 + i * 52 },
    { k: `db${i}`, w: b, box: true, bg: VERDE, m: 24, x: 444, y: 90 + i * 52 },
  ]),
];
const ODATA = [
  { k: 'o1', w: 'odată', l: 'cândva', box: true, bg: ALB, m: 40, x: 180, y: 70 },
  { k: 'o2', w: 'o dată', l: 'o singură dată', box: true, bg: GALBEN, m: 40, x: 444, y: 70 },
  prop('e1', 'A fost odată un împărat.', 200, { bg: ALB }),
  prop('e2', 'Merg la înot o dată pe săptămână.', 290, { bg: GALBEN }),
];
const PLURAL = [
  { k: 'h1', w: 'fără articol', m: 22, c: GALBEN, x: 180, y: 40 },
  { k: 'h2', w: 'cu articol', m: 22, c: GALBEN, x: 444, y: 40 },
  ...coloanaCuv([['a1', 'doi copii'], ['a2', 'trei membri'], ['a3', 'doi fii']], 110, { m: 28 }, 80, 180),
  ...coloanaCuv([['b1', 'copiii clasei'], ['b2', 'membrii echipei'], ['b3', 'fiii împăratului']], 110, { m: 28, bg: VERDE }, 80, 444),
  { k: 'pr', w: 'proba: elevi / elevii', m: 22, c: GALBEN, x: 312, y: 350 },
];
const titlu = { k: 'tt', w: 'Scrisoarea Ilincăi', x: 312, y: 26, m: 22, c: GALBEN };
const SCRISOARE = [titlu, ...coloanaCuv([
  ['r0', 'Dragă bunicule,'],
  ['r1', 'Ieri, copii clasei noastre au plantat brazi.'],
  ['r2', 'A fost ce-a mai frumoasă zi din toamnă.'],
  ['r3', 'Matei na venit, iar asta l-a întristat.'],
  ['r4', 'I-ar plăcea să meargă cu noi încă odată.'],
  ['r5', 'Doamna spune că va organiza o nouă plantare.'],
], 74, { m: 19 }, 62)];
const SCRISOARE_BUNA = [titlu, ...coloanaCuv([
  ['r0', 'Dragă bunicule,'],
  ['r1', 'Ieri, copiii clasei noastre au plantat brazi.'],
  ['r2', 'A fost cea mai frumoasă zi din toamnă.'],
  ['r3', 'Matei n-a venit, iar asta l-a întristat.'],
  ['r4', 'I-ar plăcea să meargă cu noi încă o dată.'],
  ['r5', 'Doamna spune că va organiza o nouă plantare.'],
], 74, { m: 19, bg: VERDE }, 62)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg cum ne corectăm textele. Aflăm reguli noi de scriere și o metodă cu care găsim greșelile, în textul nostru și în al colegilor.' },
  { c: 'C', poza: 'gandeste', t: 'Când recitesc, văd ce am vrut să scriu, nu ce am scris de fapt. Așa îmi scapă greșelile.' },
  { c: 'B', poza: 'arata', t: 'Mai întâi, termenii lecției. Ortografia este scrierea corectă, după reguli. Ortogramele sunt cuvinte care se aud la fel, dar se scriu diferit, de exemplu ia și i-a. Regulile se găsesc în dicționarul ortografic al limbii române. Pe tablă îl vezi scris prescurtat.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Care pereche este o ortogramă?', rostit: null, var: ['cea și ce-a', 'mare și mic', 'casă și case'], corect: 'cea și ce-a', bine: 'Bravo! Cea și ce-a se aud la fel, dar se scriu diferit: una fără cratimă, cealaltă cu cratimă.', rau: 'Ortograma se aude la fel, dar se scrie diferit. Așa sunt cea și ce-a.' }, s: { obiecte: cu(TERMENI, 't2', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cratima leagă două cuvinte rostite împreună, dintr-o suflare. Adesea, un sunet cade: nu a devine n-a. De aceea, aproape toate ortogramele au aceeași probă: desfacem cratima și spunem cuvintele întregi. Dacă propoziția are sens, cratima e la locul ei.', s: { obiecte: DESFACERE } },
  { c: 'B', poza: 'arata', t: 'Prima pereche: cea și ce-a. Ce-a spus Ioana? devine Ce a spus Ioana? Are sens, deci cratimă. Cea arată spre cineva: fata cea harnică. Ea are și o probă proprie: la băiat devine cel. Băiatul cel harnic.', s: { obiecte: [...doua('cea', 'ce-a'), prop('e1', 'fata cea harnică  ·  băiatul cel harnic', 200, { bg: ALB, m: 21 }), prop('e2', 'Ce-a spus Ioana?  ·  Ce a spus Ioana?', 290, { bg: GALBEN, m: 21 })] } },
  { c: 'B', poza: 'arata', t: 'Perechea lui: cel și ce-l. Cel mai înalt brad, fără cratimă. Ce-l înseamnă ce îl: Ce-l face pe Tudor să râdă? Ce îl face? Are sens, deci cratimă.', s: { obiecte: [...doua('cel', 'ce-l'), prop('e1', 'Cel mai înalt brad e lângă izvor.', 200, { bg: ALB }), prop('e2', 'Ce-l face pe Tudor să râdă?', 290, { bg: GALBEN })] } },
  { c: 'B', q: { text: 'Nu înțeleg … face pe Andrei să plângă.', rostit: 'Nu înțeleg, ceva, face pe Andrei să plângă. Scriem cel, fără cratimă, sau ce-l, cu cratimă?', var: ['ce-l', 'cel'], corect: 'ce-l', bine: 'Corect! Nu înțeleg ce îl face pe Andrei să plângă. Desfacerea are sens, deci ce-l.', rau: 'Desfacem: nu înțeleg ce îl face pe Andrei să plângă. Are sens, deci scriem ce-l, cu cratimă.' }, s: { obiecte: [...doua('cel', 'ce-l'), prop('e1', 'Nu înțeleg … face pe Andrei să plângă.', 240, { m: 21 })] } },
  { c: 'B', poza: 'arata', t: 'Acum na și n-a. N-a înseamnă nu a: Dan n-a venit azi, adică nu a venit. Na, fără cratimă, este cuvântul pe care îl spunem când întindem ceva cuiva: Na, ține mingea!', s: { obiecte: [...doua('na', 'n-a'), prop('e1', 'Na, ține mingea!', 200, { bg: ALB }), prop('e2', 'Dan n-a venit azi.  ·  Dan nu a venit azi.', 290, { bg: GALBEN, m: 21 })] } },
  { c: 'B', poza: 'arata', t: 'Urmează iar și i-ar. I-ar înseamnă îi ar: I-ar plăcea o bicicletă, adică îi ar plăcea. Iar, fără cratimă, înseamnă din nou, sau leagă două idei: Iar plouă! Eu desenez, iar Ana citește.', s: { obiecte: [...doua('iar', 'i-ar'), prop('e1', 'Iar plouă!  ·  Eu desenez, iar Ana citește.', 200, { bg: ALB, m: 21 }), prop('e2', 'I-ar plăcea o bicicletă.', 290, { bg: GALBEN })] } },
  { c: 'B', q: { text: '… a început să ningă!', rostit: 'Ceva, a început să ningă! Scriem iar, fără cratimă, sau i-ar, cu cratimă?', var: ['Iar', 'I-ar'], corect: 'Iar', bine: 'Bravo! Iar înseamnă din nou. Îi ar a început nu are sens, deci fără cratimă.', rau: 'Desfacem: îi ar a început să ningă nu are sens. Aici iar înseamnă din nou, deci fără cratimă.' }, s: { obiecte: [...doua('iar', 'i-ar'), { k: 'em', e: '❄️', m: 70, x: 312, y: 200 }, prop('e1', '… a început să ningă!', 300)] } },
  { c: 'B', poza: 'arata', t: 'Apoi va și v-a. Va, fără cratimă, arată viitorul: Mâine va ninge. V-a înseamnă vă a, adică vouă sau pe voi: Doamna v-a lăudat. Și o probă în plus: la plural, doamnele v-au lăudat.', s: { obiecte: [...doua('va', 'v-a'), prop('e1', 'Mâine va ninge.', 200, { bg: ALB }), prop('e2', 'Doamna v-a lăudat.  ·  Doamnele v-au lăudat.', 290, { bg: GALBEN, m: 21 })] } },
  { c: 'B', poza: 'arata', t: 'Ultima pereche cu cratimă: sar și s-ar. Sar vine de la a sări: eu sar coarda. S-ar înseamnă se ar și e urmat de o acțiune. Proba cea mai ușoară: dacă putem spune se va, scriem s-ar. Mama s-ar bucura, mama se va bucura.', s: { obiecte: [...doua('sar', 's-ar'), prop('e1', 'Eu sar coarda.  ·  Iezii sar pe pajiște.', 200, { bg: ALB, m: 21 }), prop('e2', 'Mama s-ar bucura.  ·  Mama se va bucura.', 290, { bg: GALBEN, m: 21 })] } },
  { c: 'B', q: { text: 'Mâine Ioana … veni la noi.', rostit: 'Mâine Ioana, ceva, veni la noi. Scriem va, fără cratimă, sau v-a, cu cratimă?', var: ['va', 'v-a'], corect: 'va', bine: 'Corect! Va arată viitorul: Ioana va veni. Vă a veni nu are sens.', rau: 'Desfacem: Ioana vă a veni nu are sens. Va arată viitorul, deci scriem fără cratimă.' }, s: { obiecte: [...doua('va', 'v-a'), prop('e1', 'Mâine Ioana … veni la noi.', 240)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum literele de la sfârșit. Doi copii, trei membri, doi fii: pluralul fără articol. Când arătăm anume care, adăugăm articolul, încă un i: copiii clasei, membrii echipei, fiii împăratului.', s: { obiecte: PLURAL } },
  { c: 'B', poza: 'arata', t: 'Proba: înlocuim cu elevi. Unde se potrivește elevi, scriem fără articol. Unde se potrivește elevii, scriem cu articol: membrii echipei, ca elevii echipei.', s: { obiecte: cu(PLURAL, ['b2', 'pr'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Încerc și eu. Trei membri ai echipei au venit la antrenament. Scriu membri, cu un i, pentru că pot spune trei elevi, nu trei elevii.', s: { obiecte: [prop('e1', 'Trei membri ai echipei au venit.', 200, { bg: VERDE, m: 26 })] } },
  { c: 'B', poza: 'bucuros', t: 'Exact! După un număr nu punem articolul: trei membri, doi copii, cinci fii. Ai făcut proba {singur}, ca un corector adevărat.' },
  { c: 'B', poza: 'arata', t: 'O pereche fără cratimă, dar cu spațiu: odată și o dată. Odată, într-un cuvânt, înseamnă cândva: A fost odată un împărat. O dată, în două cuvinte, înseamnă o singură dată. Proba: dacă putem spune de două ori, scriem o dată.', s: { obiecte: ODATA } },
  { c: 'B', q: { text: 'Udăm florile … pe zi.', rostit: 'Udăm florile, ceva, pe zi. Scriem odată, într-un cuvânt, sau o dată, în două cuvinte?', var: ['o dată', 'odată'], corect: 'o dată', bine: 'Bravo! Putem spune de două ori pe zi, deci o dată, în două cuvinte.', rau: 'Facem proba: udăm florile de două ori pe zi. Merge, deci scriem o dată, în două cuvinte.' }, s: { obiecte: [{ k: 'em', e: '🪴', m: 90, x: 312, y: 150 }, prop('e1', 'Udăm florile … pe zi.', 290)] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci, pe biletul pentru tata, scriu: Te rog, citește-mi odată povestea!', s: { obiecte: [prop('e1', 'Te rog, citește-mi odată povestea!', 200, { bg: GALBEN })] } },
  { c: 'B', poza: 'arata', t: 'Aproape! Dacă vrei să-ți citească povestea încă o dată, a doua oară, putem spune de două ori. Deci încă o dată, în două cuvinte. Odată, legat, ar fi dacă te-ai grăbi: hai, citește-o odată!', s: { obiecte: [prop('e1', 'Citește-mi odată povestea!', 160, { bg: ROSU, tai: true }), prop('e2', 'Citește-mi încă o dată povestea!', 260, { bg: VERDE })] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ne luăm după cuvântul de alături. Mulți cred că înainte de mai scriem mereu cea. Dar mai poate veni și după ce-a. Cea mai bună: ce a mai bună nu are sens. Ce-a mai spus? Ce a mai spus are sens. Doar proba ne spune.', s: { obiecte: [prop('e1', 'Ea e cea mai bună.', 150, { bg: ALB, m: 28 }), prop('e2', 'Ce-a mai spus bunica?', 260, { bg: GALBEN, m: 28 })] } },
  { c: 'B', q: { text: 'Care propoziție e scrisă corect?', rostit: null, var: ['Ce-a mai făcut Dan?', 'Cea mai făcut Dan?'], corect: 'Ce-a mai făcut Dan?', bine: 'Bravo! Ce a mai făcut Dan? Desfacerea are sens, deci ce-a, cu cratimă, chiar dacă urmează mai.', rau: 'Desfacem: ce a mai făcut Dan? Are sens, deci ce-a, cu cratimă. Cuvântul mai nu decide.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: corectăm ce era bine. Un coleg a citit Mâine va ploua și a pus cratimă: v-a ploua. Din grija de a nu greși, a stricat un cuvânt corect. Nu schimbăm nimic fără probă.', s: { obiecte: [prop('e1', 'Mâine va ploua.', 150, { bg: VERDE, m: 28 }), prop('e2', 'Mâine v-a ploua.', 260, { bg: ROSU, m: 28, tai: true })] } },
  { c: 'B', q: { text: 'Un coleg a corectat așa: Mâine v-a ploua. A făcut bine?', rostit: null, var: ['nu, era bine va', 'da, e mai corect'], corect: 'nu, era bine va', bine: 'Corect! Vă a ploua nu are sens. Va arată viitorul, deci forma de la început era bună.', rau: 'Desfacem: vă a ploua nu are sens. Va arată viitorul, deci prima formă era cea corectă.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: citim ce am vrut să scriem. Ochii sar peste literele de la sfârșit și peste cratime. De aceea recitim încet, cu creionul sub rând, și căutăm pe rând câte un fel de greșeală: întâi cratimele, apoi sfârșitul cuvintelor, apoi diacriticele.', s: { obiecte: coloanaCuv([['v1', 'întâi cratimele'], ['v2', 'apoi sfârșitul cuvintelor'], ['v3', 'apoi diacriticele și literele mari']], 110, { m: 24, bg: GALBEN }, 90) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum faci interevaluare, adică verifici textul unui coleg. Ilinca i-a scris bunicului o scrisoare. Are patru greșeli. Citește rând cu rând, cu probele în minte.', s: { obiecte: SCRISOARE } },
  { c: 'B', q: { text: 'Ce cuvânt e greșit în primul rând după salut?', rostit: null, var: ['copii', 'brazi', 'clasei'], corect: 'copii', bine: 'Bravo! Copiii clasei, ca elevii clasei. Cu articol, deci trei i.', rau: 'Proba: elevii clasei. Se potrivește forma cu articol, deci copiii, cu trei i.' }, s: { obiecte: cu(SCRISOARE, 'r1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În rândul următor, ce a mai frumoasă zi nu are sens. Deci cea, fără cratimă. Iar în rândul despre Matei, nu a venit are sens, deci n-a. Cuvintele iar și l-a din același rând sunt bine scrise.', s: { obiecte: cu(SCRISOARE, ['r2', 'r3'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit-o pe a patra! Încă odată se scrie încă o dată, pentru că pot spune de două ori. Iar I-ar de la început e corect: îi ar plăcea.', s: { obiecte: cu(SCRISOARE, 'r4', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Toate patru! Ultimul rând era corect: doamna va organiza, la viitor. Uite scrisoarea îndreptată.', s: { obiecte: SCRISOARE_BUNA } },
  { c: 'B', poza: 'arata', t: 'Acum vorbim cu Ilinca. Începem cu ce e frumos: ideea cu brazii e minunată. Apoi îi arătăm greșelile cu creionul, pe margine, și proba pentru fiecare. Ea își corectează singură textul și învață regula.', s: { obiecte: [{ k: 'em', e: '👧✏️📄', m: 90, x: 312, y: 130 }, prop('e1', 'Întâi ce e bine, apoi greșeala și proba.', 290, { bg: VERDE, m: 22 })] } },
  { c: 'B', q: { text: 'Ce îi spui întâi Ilincăi?', rostit: null, var: ['ce e frumos în text', 'câte greșeli are', 'că e greșit tot'], corect: 'ce e frumos în text', bine: 'Bravo! Când auzi întâi ce ai făcut bine, primești mai ușor și corecturile.', rau: 'Începem cu ce e frumos în text. Apoi arătăm greșelile, cu blândețe, și proba pentru fiecare.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum găsim și cum corectăm greșelile de ortografie.', s: { obiecte: [], card: { titlu: '⭐ Găsim și corectăm greșelile', randuri: ['Ortograma: se aude la fel, se scrie diferit.', 'Desfacem: ce-a, ce a. N-a, nu a. I-ar, îi ar. V-a, vă a.', 'Doi copii, trei membri. Copiii clasei, membrii echipei.', 'Odată înseamnă cândva. O dată, o singură dată.', 'Recitim încet; la coleg, întâi ce e bine.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Desfacem cratima și spunem cuvintele întregi. Dacă are sens, punem cratimă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('… mai mare frate al meu e Radu.', 'Ceva, mai mare frate al meu e Radu. Scriem cel, fără cratimă, sau ce-l, cu cratimă?', 'Cel', ['Ce-l'], 'Ce îl mai mare nu are sens, deci cel.'),
    b('Dan … venit la antrenament.', 'Dan, ceva, venit la antrenament. Scriem na, fără cratimă, sau n-a, cu cratimă?', 'n-a', ['na'], 'Dan nu a venit: are sens, deci n-a.'),
    b('În curte se joacă trei …', 'În curte se joacă trei, ceva. Scriem copii, cu doi i, sau copiii, cu trei i?', 'copii', ['copiii'], 'După un număr nu punem articolul: trei copii, ca trei elevi.'),
    // mediu
    e('Lui Mihai … plăcea să cânte la pian.', 'Lui Mihai, ceva, plăcea să cânte la pian. Scriem iar, fără cratimă, sau i-ar, cu cratimă?', 'i-ar', ['iar'], 'Lui Mihai îi ar plăcea: are sens, deci i-ar.'),
    e('Antrenorul … felicitat pe toți.', 'Antrenorul, ceva, felicitat pe toți. Scriem va, fără cratimă, sau v-a, cu cratimă?', 'v-a', ['va'], 'Antrenorul vă a felicitat. Proba la plural: antrenorii v-au felicitat.'),
    e('… echipei au primit medalii.', 'Ceva, echipei au primit medalii. Scriem membri, cu un i, sau membrii, cu doi i?', 'Membrii', ['Membri'], 'Proba: elevii echipei. Cu articol, deci membrii.'),
    // de gândire
    e('Mergem la bazin … pe săptămână.', 'Mergem la bazin, ceva, pe săptămână. Scriem odată, într-un cuvânt, sau o dată, în două cuvinte?', 'o dată', ['odată'], 'Putem spune de două ori pe săptămână, deci o dată.'),
    e('Câte greșeli are? „Ce-a mai bună prietenă a mea na venit.”', 'Citește propoziția de pe ecran. Câte greșeli are?', 2, [1, 3], 'Fă proba la fiecare cuvânt cu sau fără cratimă: ce a mai bună? nu a venit?'),
  ];
}
