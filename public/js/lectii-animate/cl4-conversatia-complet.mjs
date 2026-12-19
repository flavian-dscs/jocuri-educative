// Limba și literatura română, clasa a IV-a (varianta Completă): pornim și menținem o conversație; ne spunem părerea,
// pe larg – termenii (conversația, replica, inițierea, menținerea); inițierea legată de interesele partenerului;
// cele trei unelte ale menținerii: ascultarea activă, întrebarea de continuare (și cea de clarificare), reformularea;
// formulele de opinie, argumentul și exemplul; acordul, acordul parțial și dezacordul politicos; capcane: întreruperea,
// atacul la persoană, părerea fără motiv, ținutul morțiș la părere; aplicăm: o minidezbatere cu roluri (moderatorul,
// echipele, publicul), cu trei etape și concluzie. Varianta De bază: cl4-conversatia.
// Situațiile sunt originale. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-conversatia-complet', baza: 'cl4-conversatia', titlu: 'Pornim și menținem o conversație; ne spunem părerea', icon: '💬', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-conversatia'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecdd3';
const TERMENI = coloanaCuv([
  ['t1', 'conversația: un schimb de replici'],
  ['t2', 'replica: ce spune fiecare, când îi vine rândul'],
  ['t3', 'inițierea: începutul conversației'],
  ['t4', 'menținerea: cum o ținem vie'],
], 70, { m: 21, bg: '#e0f2fe' }, 80);
const UNELTE = [
  ...[['u1', '👂', 'ascultarea activă'], ['u2', '❓', 'întrebarea de continuare'], ['u3', '🔁', 'reformularea']].map(([k, e, l], i) => ({ k, e, l, m: 70, x: 110 + i * 202, y: 130 })),
  { k: 'ex', w: 'Deci, dacă am înțeles bine, …', box: true, bg: GALBEN, m: 22, x: 312, y: 300 },
];
const INTREBARI = [
  { k: 'h1', w: 'de continuare', m: 22, c: GALBEN, x: 312, y: 40 },
  ...coloanaCuv([['q1', 'Și apoi ce s-a întâmplat?'], ['q2', 'Cum te-ai simțit?'], ['q3', 'De ce ai ales asta?']], 90, { m: 22, bg: VERDE }, 60),
  { k: 'h2', w: 'de clarificare', m: 22, c: GALBEN, x: 312, y: 290 },
  { k: 'q4', w: 'Ce ai vrut să spui prin asta?', box: true, bg: ALB, m: 22, x: 312, y: 340 },
];
const OPINIE = [
  { k: 'o1', w: 'Eu cred că …  ·  Din punctul meu de vedere …', l: 'opinia', box: true, bg: GALBEN, m: 20, x: 312, y: 70 },
  { k: 'o2', w: 'pentru că …', l: 'argumentul', box: true, bg: VERDE, m: 24, x: 312, y: 180 },
  { k: 'o3', w: 'de exemplu …', l: 'exemplul', box: true, bg: ALB, m: 24, x: 312, y: 290 },
];
const ACORD = coloanaCuv([
  ['a1', 'acord: Sunt de acord, pentru că …'],
  ['a2', 'acord parțial: Ai dreptate aici, dar …'],
  ['a3', 'dezacord: Înțeleg ce spui, totuși eu cred altfel.'],
], 90, { m: 20 }, 100);
const ACORD_C = [{ ...ACORD[0], bg: VERDE }, { ...ACORD[1], bg: GALBEN }, { ...ACORD[2], bg: ALB }];
const replica = (k, cine, w, y, bg = ALB, m = 19) => ({ k, w: `${cine}: ${w}`, box: true, bg, m, x: 312, y });
const MARA = [
  { k: 'em', e: '🏺', m: 80, x: 312, y: 80 },
  replica('m1', 'Mara', 'Weekendul trecut am fost la un atelier de olărit.', 190),
  replica('m2', 'Mara', 'Primul meu vas a ieșit strâmb.', 250),
];
const capcana = (e, w, bg = ROSU) => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg, m: 21, x: 312, y: 260 }];
const tema = { k: 'tema', w: 'Ar trebui să avem un animal în clasă?', box: true, bg: GALBEN, m: 22, x: 312, y: 40 };
const ROLURI = [
  tema,
  { k: 'ep', e: '👍', l: 'echipa pentru', m: 60, x: 90, y: 170 },
  { k: 'mod', e: '🎤', l: 'moderatorul', m: 60, x: 236, y: 170 },
  { k: 'ei', e: '👎', l: 'echipa împotrivă', m: 60, x: 388, y: 170 },
  { k: 'pub', e: '👥', l: 'publicul', m: 60, x: 534, y: 170 },
  { k: 'rr', w: 'dă cuvântul și măsoară timpul', box: true, bg: ALB, m: 20, x: 312, y: 320 },
];
const ETAPE = [tema, ...coloanaCuv([
  ['e1', '1. Fiecare echipă își spune argumentele.'],
  ['e2', '2. Fiecare răspunde argumentelor celeilalte.'],
  ['e3', '3. Moderatorul face concluzia.'],
], 130, { m: 21, bg: ALB }, 80)];
const ARG = [
  tema,
  { k: 'ap', w: 'Pentru: un hamster ne-ar învăța să fim responsabili.', box: true, bg: VERDE, m: 18, x: 312, y: 140 },
  { k: 'ai', w: 'Împotrivă: unii colegi au alergie la blana animalelor.', box: true, bg: ROSU, m: 18, x: 312, y: 230 },
];
const ARG2 = [...ARG, { k: 'ar', w: 'Pentru: Atunci am putea avea pești, ei nu au blană.', box: true, bg: VERDE, m: 18, x: 312, y: 320 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg cum pornim și cum ținem vie o conversație, cum ne spunem părerea și cum participăm la o minidezbatere.' },
  { c: 'C', poza: 'gandeste', t: 'Mie îmi place să vorbesc, dar uneori colegii nu mă mai ascultă. Nu știu de ce.' },
  { c: 'B', poza: 'arata', t: 'Azi afli de ce se întâmplă asta. Întâi, termenii lecției. Conversația este un schimb de replici între două sau mai multe persoane. Replica este ce spune fiecare, când îi vine rândul. Inițierea este începutul conversației, iar menținerea este felul în care o ținem vie.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Ce este o replică?', rostit: null, var: ['ce spune fiecare, pe rând', 'un fel de salut', 'titlul discuției'], corect: 'ce spune fiecare, pe rând', bine: 'Corect! O conversație e făcută din replici, iar replicile vin pe rând, de la fiecare partener.', rau: 'Replica este ce spune fiecare, când îi vine rândul. O conversație e un șir de replici.' }, s: { obiecte: cu(TERMENI, 't2', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Inițierea o știi: alegi momentul, saluți și pui o întrebare deschisă. Acum facem un pas mai departe: legăm întrebarea de ce îi place partenerului. Am văzut că ai o carte cu dinozauri. Care dinozaur îți place cel mai mult?', s: { obiecte: [{ k: 'em', e: '📗🦕', m: 100, x: 312, y: 130 }, { k: 'fr', w: 'Am văzut că ai o carte cu dinozauri. Care îți place?', box: true, bg: VERDE, m: 19, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Pentru menținere ai trei unelte. Ascultarea activă: arăți că asculți. Întrebarea de continuare: ceri amănunte. Reformularea: spui cu vorbele tale ce ai înțeles.', s: { obiecte: UNELTE } },
  { c: 'B', poza: 'arata', t: 'Ascultarea activă se vede și se aude. Privești partenerul, dai din cap și lași telefonul deoparte. Din când în când spui scurt: Aha. Chiar așa? Și apoi?', s: { obiecte: cu(UNELTE, 'u1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Întrebările de continuare cer mai multe amănunte despre ce ai auzit. Iar dacă n-ai înțeles ceva, pui o întrebare de clarificare: Ce ai vrut să spui prin asta?', s: { obiecte: INTREBARI } },
  { c: 'B', q: { text: 'Care este o întrebare de clarificare?', rostit: null, var: ['Ce ai vrut să spui?', 'Mergem afară?', 'Ai mâncat?'], corect: 'Ce ai vrut să spui?', bine: 'Bravo! Întrebarea de clarificare te ajută să înțelegi exact ce a spus partenerul.', rau: 'Celelalte schimbă subiectul. Întrebarea de clarificare cere lămuriri: Ce ai vrut să spui?' }, s: { obiecte: cu(INTREBARI, 'q4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Reformularea sună așa: Deci, dacă am înțeles bine, la început ți-a fost frică, dar apoi ți-a plăcut. Partenerul simte că l-ai ascultat, iar tu verifici dacă ai înțeles corect.', s: { obiecte: cu(UNELTE, ['u3', 'ex'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când îți spui părerea, adică opinia, folosești o formulă: Eu cred că sau Din punctul meu de vedere. Apoi dai argumentul, adică motivul, cu pentru că. Iar un exemplu face argumentul mai puternic.', s: { obiecte: OPINIE } },
  { c: 'B', poza: 'arata', t: 'Când răspunzi la părerea altuia, ai trei feluri de replici. Acordul: Sunt de acord, pentru că. Acordul parțial, când ești de acord doar cu o parte: Ai dreptate aici, dar. Și dezacordul politicos: Înțeleg ce spui, totuși eu cred altfel.', s: { obiecte: ACORD_C } },
  { c: 'B', q: { text: 'Ce formulă arată un acord parțial?', rostit: null, var: ['Ai dreptate aici, dar', 'Sunt total de acord.', 'Nu, deloc.'], corect: 'Ai dreptate aici, dar', bine: 'Corect! Ești de acord cu o parte a ideii, iar cu cealaltă nu. Cuvântul dar arată unde începe deosebirea.', rau: 'Acordul parțial înseamnă de acord doar cu o parte: Ai dreptate aici, dar. Cuvântul dar arată deosebirea.' }, s: { obiecte: cu(ACORD_C, 'a2', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Exersăm. Colega ta, Mara, spune: Weekendul trecut am fost la un atelier de olărit. Primul meu vas a ieșit strâmb. Ce replică îi dai?', s: { obiecte: MARA } },
  { c: 'C', poza: 'bucuros', t: 'Și eu am făcut un vas strâmb la grădiniță! Toată lumea a râs de el.' },
  { c: 'B', poza: 'arata', t: 'Ai adăugat ceva al tău, și e bine. Dar ai mutat repede discuția la tine, iar Mara n-a apucat să povestească. Întâi arată-i că ai ascultat, apoi pune o întrebare de continuare.' },
  { c: 'C', poza: 'gandeste', t: 'Deci, dacă am înțeles bine, primul vas n-a ieșit cum voiai. Ai mai încercat? Cum a ieșit al doilea?', s: { obiecte: [...MARA, replica('m3', 'Eu', 'Deci, dacă am înțeles bine… Cum a ieșit al doilea?', 330, VERDE, 18)] } },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai reformulat și ai pus o întrebare de continuare. Mara vede că o asculți și are chef să povestească mai departe. Abia apoi îi spui și de vasul tău.' },
  { c: 'B', q: { text: 'Mara spune: Cred că olăritul e mai greu decât pictura. Tu crezi că pictura e mai grea. Ce răspunzi?', rostit: null, var: ['Înțeleg, totuși eu cred altfel.', 'Greșești complet!', 'Nu contează.'], corect: 'Înțeleg, totuși eu cred altfel.', bine: 'Bravo! E un dezacord politicos. Acum adaugă argumentul: pentru că la pictură trebuie să amesteci culorile exact.', rau: 'Spunem dezacordul politicos: Înțeleg, totuși eu cred altfel. Apoi dăm argumentul, cu pentru că.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: întreruperea. Când îi tai vorba cuiva, el simte că nu contează ce spune. Așteaptă o pauză sau ridică mâna. Dacă ai întrerupt din greșeală, spune: Scuze, te rog, continuă.', s: { obiecte: capcana('✋', 'Scuze, te rog, continuă.', VERDE) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: atacul la persoană. Dacă spui: Iar ai o idee ciudată, ca tine, nu răspunzi la idee, ci jignești omul. Discutăm ideea: Planul tău are o problemă, cere prea mult timp.', s: { obiecte: [{ k: 'cpe', e: '🙅', x: 312, y: 90, m: 70 }, { k: 'cpw', w: 'Iar ai o idee ciudată, ca tine!', box: true, bg: ROSU, tai: true, m: 21, x: 312, y: 200 }, { k: 'cpb', w: 'Planul tău cere prea mult timp.', box: true, bg: VERDE, m: 21, x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Care replică discută ideea, nu persoana?', rostit: null, var: ['Planul cere prea mult timp.', 'Tu mereu zici prostii.', 'Ești prea mic să știi.'], corect: 'Planul cere prea mult timp.', bine: 'Bravo! Ai arătat o problemă a planului, fără să-l jignești pe coleg.', rau: 'Celelalte replici îl jignesc pe coleg. Discutăm ideea: planul cere prea mult timp.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: părerea fără motiv. Un răspuns ca: Așa e, pentru că așa zic eu, nu convinge pe nimeni. O părere convinge doar dacă are un argument și, dacă se poate, un exemplu.', s: { obiecte: capcana('🤷', 'Așa e, pentru că așa zic eu!') } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: să ții morțiș la părerea ta. Dacă celălalt aduce un argument mai bun, poți spune: Nu m-am gândit la asta, ai dreptate. Așa arăți că gândești, nu că pierzi.', s: { obiecte: capcana('💡', 'Nu m-am gândit la asta, ai dreptate.', VERDE) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o minidezbatere adevărată. Tema este o întrebare la care răspundem cu da sau nu: Ar trebui să avem un animal în clasă? Fiecare participant are un rol.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Echipa pentru susține că da, iar echipa împotrivă, că nu. Moderatorul dă cuvântul și măsoară timpul. Publicul ascultă și, la final, spune care argumente l-au convins.', s: { obiecte: cu(ROLURI, ['mod', 'rr'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dezbaterea are trei etape. Întâi, fiecare echipă își spune argumentele. Apoi, fiecare răspunde argumentelor celeilalte. La final, moderatorul face concluzia.', s: { obiecte: ETAPE } },
  { c: 'B', poza: 'arata', t: 'Echipa pentru: Credem că un hamster ne-ar învăța să fim responsabili, pentru că l-am hrăni pe rând. Echipa împotrivă: Înțelegem, dar unii colegi au alergie la blana animalelor.', s: { obiecte: ARG } },
  { c: 'B', q: { text: 'Ce poate răspunde acum echipa pentru?', rostit: null, var: ['Am putea avea pești.', 'Alergiile nu contează.', 'Voi nu vreți nimic!'], corect: 'Am putea avea pești.', bine: 'Bravo! Ai ascultat argumentul despre alergie și ai găsit o soluție: peștii nu au blană. Așa răspunzi la argument.', rau: 'Răspundem chiar la argumentul celorlalți, fără să-l ignorăm: peștii nu au blană, deci am putea avea pești.' }, s: { obiecte: ARG } },
  { c: 'C', poza: 'bucuros', t: 'Pot să fiu moderator? Mulțumesc ambelor echipe! Echipa pentru a spus că un animal ne face responsabili. Echipa împotrivă s-a gândit la colegii cu alergii. Am aflat că peștii ar putea fi o soluție bună.', s: { obiecte: ARG2 } },
  { c: 'B', q: { text: 'Ce ai făcut tu, ca moderator, la final?', rostit: null, var: ['am făcut concluzia', 'am ales un câștigător', 'am certat echipele'], corect: 'am făcut concluzia', bine: 'Corect! Concluzia spune pe scurt ce a susținut fiecare echipă și ce am aflat împreună.', rau: 'Moderatorul face concluzia: spune pe scurt ce a susținut fiecare echipă, fără să țină cu cineva.' }, s: { obiecte: cu(ETAPE, 'e3', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Într-o minidezbatere nu contează cine câștigă. Contează că am ascultat argumente diferite și am găsit împreună o soluție mai bună.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum pornim și cum menținem o conversație și cum ne spunem părerea.', s: { obiecte: [], card: { titlu: '⭐ Conversația și dezbaterea', randuri: ['Inițiez cu o întrebare legată de partener.', 'Mențin: ascult activ, întreb mai departe, reformulez.', 'Opinia: eu cred că, pentru că, de exemplu.', 'Acord, acord parțial, dezacord politicos; discut ideea.', 'Minidezbaterea: temă, echipe, moderator, concluzie.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ascultăm activ, ne legăm replica de ce am auzit și ne susținem opinia cu un argument.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce este o conversație?', null, 'un schimb de replici', ['un text scris', 'o poezie'], 'Două sau mai multe persoane vorbesc pe rând.'),
    b('Ce arată ascultarea activă?', null, 'că asculți', ['că te grăbești', 'că știi tot'], 'Privești partenerul, dai din cap, spui: Și apoi?'),
    b('Cu ce formulă începi o părere?', null, 'Din punctul meu de vedere', ['A fost odată', 'Pe curând']),
    // mediu
    e('Ce este reformularea?', null, 'spun ce am înțeles', ['schimb subiectul', 'repet tot exact'], 'Deci, dacă am înțeles bine…'),
    e('Mihai spune: Ieri am văzut o vulpe în pădure. Care este o întrebare de continuare?', null, 'Ce făcea vulpea?', ['Ai teme?', 'Unde e pixul meu?'], 'Întrebarea de continuare cere amănunte despre ce ai auzit.'),
    e('Care formulă arată un acord parțial?', null, 'Ai dreptate, dar', ['Sunt de acord.', 'Deloc!'], 'Ești de acord doar cu o parte: dar arată deosebirea.'),
    // de gândire
    e('Care replică atacă persoana, nu ideea?', null, 'Tu nu te pricepi la nimic.', ['Planul costă prea mult.', 'Aș alege alt drum.'], 'Discutăm ideea, nu persoana.'),
    e('În dezbatere, echipa cealaltă aduce un argument foarte bun. Ce e cel mai înțelept?', null, 'recunosc că e bun', ['mă fac că nu aud', 'vorbesc peste ei'], 'Ne putem schimba părerea când auzim un argument mai bun.'),
  ];
}
