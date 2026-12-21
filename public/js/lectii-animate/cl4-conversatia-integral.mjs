// Limba și literatura română, clasa a IV-a (varianta Integrală): pornim și menținem o conversație; ne spunem părerea –
// toată lecția, spusă concis. Ce știm deja (dialogul, replica, regulile vorbitului pe rând, formulele de politețe);
// inițierea (momentul potrivit, salutul și formula de adresare, tu sau dumneavoastră, întrebarea deschisă și cea
// închisă, întrebarea legată de partener); menținerea (ascultarea activă, limbajul trupului și tonul vocii, întrebarea
// de continuare și cea de clarificare, reformularea, adaug ceva al meu, rândul la vorbire); încheierea (formulele de
// încheiere); opinia, argumentul și exemplul; acordul, acordul parțial și dezacordul politicos; ne putem schimba
// părerea; minidezbaterea (tema, rolurile, regulile, etapele, concluzia); capcane; aplicăm o conversație întreagă.
// Programa: CS 2.4 / 2.5. Situațiile sunt originale. Variantele De bază și Completă: cl4-conversatia(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-conversatia-integral', baza: 'cl4-conversatia', titlu: 'Pornim și menținem o conversație; ne spunem părerea', icon: '💬', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-conversatia'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Cum pornim o conversație', 'Cum o ținem vie', 'Cum o încheiem', 'Ne spunem părerea', 'Minidezbaterea', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecdd3', CER = '#e0f2fe';
const et = (k, w, y, bg = ALB, m = 22, x = 312) => ({ k, w, box: true, bg, m, x, y });
const em = (e, y = 90, m = 80, x = 312) => ({ k: 'em', e, x, y, m });
const ob = (k, e, l, x, y = 150, m = 66) => ({ k, e, l, x, y, m, ...(l.length > 12 ? { cls: 'ingust' } : {}) });
const replica = (k, cine, w, y, bg = ALB, m = 19) => et(k, `${cine}: ${w}`, y, bg, m);

const ETAPE = [
  ob('i1', '👋', 'pornim', 110, 120), ob('i2', '🔄', 'ținem vie', 312, 120), ob('i3', '🤝', 'încheiem', 514, 120),
  et('i4', 'inițierea  →  menținerea  →  încheierea', 290, GALBEN, 22),
];
const STIM = coloanaCuv([
  ['s1', 'dialogul: doi sau mai mulți vorbesc pe rând'],
  ['s2', 'replica: ce spune fiecare, când îi vine rândul'],
  ['s3', 'vorbim pe rând, nu toți deodată'],
  ['s4', 'te rog · mulțumesc · scuze'],
], 70, { m: 20, bg: CER }, 75);
const ADRESARE = [
  et('a0', 'Salutul și formula de adresare', 40, GALBEN, 22),
  ob('a1', '🧒', 'unui copil: tu', 160, 140, 70), ob('a2', '🧑‍🏫', 'unui adult: dumneavoastră', 464, 140, 70),
  et('a3', 'Salut, Radu! Ce faci?', 280, VERDE, 22, 160), et('a4', 'Bună ziua, doamna Popa!', 280, ALB, 20, 464),
];
const INTREBARI = [
  et('h1', 'întrebarea închisă: da sau nu', 50, GALBEN, 22),
  et('q1', 'Ți-a plăcut excursia?  →  Da.', 110, ROSU, 22),
  et('h2', 'întrebarea deschisă: cere o poveste', 200, GALBEN, 22),
  et('q2', 'Ce ți-a plăcut cel mai mult la excursie?', 260, VERDE, 21),
];
const UNELTE = [
  ob('u1', '👂', 'ascult activ', 90, 120, 60), ob('u2', '❓', 'întreb mai departe', 236, 120, 60),
  ob('u3', '🔁', 'reformulez', 388, 120, 60), ob('u4', '➕', 'adaug ceva al meu', 534, 120, 60),
  et('u5', 'Și apoi?  ·  Chiar așa?  ·  Aha!', 300, GALBEN, 22),
];
const CORP = [
  ob('c1', '👀', 'privesc partenerul', 110, 130, 70), ob('c2', '🙂', 'dau din cap, zâmbesc', 312, 130, 70), ob('c3', '🔉', 'vorbesc pe un ton calm', 514, 130, 70),
  et('c4', 'Trupul și vocea vorbesc și ele.', 300, VERDE, 22),
];
const TIPURI = [
  et('h1', 'de continuare: cere amănunte', 50, GALBEN, 21),
  ...coloanaCuv([['q1', 'Și ce s-a întâmplat apoi?'], ['q2', 'Cum te-ai simțit?']], 105, { m: 21, bg: VERDE }, 55),
  et('h2', 'de clarificare: cere lămuriri', 230, GALBEN, 21),
  et('q3', 'Ce ai vrut să spui prin asta?', 285, ALB, 21),
];
const DIALOG = [
  replica('d1', 'Eliza', 'Sâmbătă am fost la un concurs de șah.', 110),
  replica('d2', 'Tudor', 'Eu am o bicicletă nouă.', 200, ROSU),
];
const DIALOG_BUN = [
  replica('d1', 'Eliza', 'Sâmbătă am fost la un concurs de șah.', 80),
  replica('d2', 'Tudor', 'Și cum ți-a mers la concurs?', 165, VERDE),
  replica('d3', 'sau', 'Deci ai jucat cu copii din alte școli?', 250, VERDE),
  replica('d4', 'sau', 'Și eu învăț șah cu bunicul!', 335, VERDE),
];
const INCHEIERE = [
  em('👋', 80, 70),
  ...coloanaCuv([['f1', 'Mi-a făcut plăcere să vorbim!'], ['f2', 'Trebuie să plec, ne vedem mâine.'], ['f3', 'La revedere! O zi bună!']], 170, { m: 22, bg: VERDE }, 65),
];
const OPINIE = [
  et('o1', 'Eu cred că …  ·  Mi se pare că …', 70, GALBEN, 21), { k: 'o1l', w: 'opinia', m: 18, c: GALBEN, x: 312, y: 112 },
  et('o2', 'pentru că …', 175, VERDE, 24), { k: 'o2l', w: 'argumentul (motivul)', m: 18, c: GALBEN, x: 312, y: 217 },
  et('o3', 'de exemplu …', 280, ALB, 24), { k: 'o3l', w: 'exemplul', m: 18, c: GALBEN, x: 312, y: 322 },
];
const ACORD = coloanaCuv([
  ['a1', 'acord: Sunt de acord, pentru că …'],
  ['a2', 'acord parțial: Ai dreptate aici, dar …'],
  ['a3', 'dezacord: Înțeleg, totuși eu cred altfel.'],
], 90, { m: 20 }, 100);
const ACORD_C = [{ ...ACORD[0], bg: VERDE }, { ...ACORD[1], bg: GALBEN }, { ...ACORD[2], bg: ALB }];
const tema = et('tema', 'Ar trebui să avem un animal în clasă?', 40, GALBEN, 22);
const ROLURI = [
  tema,
  ob('ep', '👍', 'echipa pentru', 90, 170, 60), ob('mod', '🎤', 'moderatorul', 236, 170, 60),
  ob('ei', '👎', 'echipa împotrivă', 388, 170, 60), ob('pub', '👥', 'publicul', 534, 170, 60),
  et('rr', 'tema: o întrebare cu da sau nu', 320, ALB, 20),
];
const REGULI = [tema, ...coloanaCuv([
  ['r1', 'Vorbește doar cine primește cuvântul.'],
  ['r2', 'Fiecare are același timp.'],
  ['r3', 'Răspundem la ce a spus celălalt.'],
  ['r4', 'Criticăm ideea, nu persoana.'],
], 110, { m: 21, bg: ALB }, 62)];
const ETAPE_D = [tema, ...coloanaCuv([
  ['e1', '1. Fiecare echipă își spune argumentele.'],
  ['e2', '2. Fiecare răspunde argumentelor celeilalte.'],
  ['e3', '3. Moderatorul face concluzia.'],
], 130, { m: 21, bg: ALB }, 80)];
const ARG = [
  tema,
  et('ap', 'Pentru: un hamster ne-ar învăța să fim responsabili.', 140, VERDE, 18),
  et('ai', 'Împotrivă: unii colegi au alergie la blana animalelor.', 230, ROSU, 18),
];
const ARG2 = [...ARG, et('ar', 'Pentru: Atunci am putea avea pești, ei nu au blană.', 320, VERDE, 18)];
const capcana = (e, w, bg = ROSU, tai = false) => [em(e, 110, 90), { ...et('cpw', w, 260, bg, 21), tai }];
const MARA = [
  em('🏺', 70, 70),
  replica('m1', 'Mara', 'Ieri am fost la un atelier de olărit.', 170),
  replica('m2', 'Mara', 'Primul meu vas a ieșit strâmb.', 230),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre conversație: cum o pornim, cum o ținem vie, cum o încheiem frumos, cum ne spunem părerea și cum participăm la o minidezbatere.', s: { obiecte: [em('💬', 170, 120)] } },
  { c: 'B', poza: 'arata', t: 'O conversație are trei momente, ca o călătorie. Inițierea este pornirea. Menținerea este drumul, în care o ținem vie. Încheierea este sosirea.', s: { obiecte: ETAPE } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Conversația este un schimb de replici între două sau mai multe persoane. Replica este ce spune fiecare, când îi vine rândul. Vorbim pe rând și folosim formulele de politețe.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Ce este o replică?', var: ['ce spune fiecare, pe rând', 'titlul discuției', 'un fel de salut'], corect: 'ce spune fiecare, pe rând', bine: 'Corect! O conversație e un șir de replici, spuse pe rând de fiecare partener.', rau: 'Replica este ce spune fiecare, când îi vine rândul. O conversație e făcută din replici.' }, s: { obiecte: cu(STIM, 's2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce facem când vrem să vorbim și altcineva încă vorbește?', var: ['așteptăm să termine', 'vorbim mai tare', 'plecăm'], corect: 'așteptăm să termine', bine: 'Bravo! Așteptăm o pauză. Fiecare are dreptul să-și termine ideea.', rau: 'Vorbim pe rând. Așteptăm ca partenerul să termine, apoi spunem ce vrem.' }, s: { obiecte: cu(STIM, 's3', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Mie îmi place să vorbesc, dar uneori discuția se oprește după două vorbe. Sau colegii nu mă mai ascultă. De ce?' },

  // Cum pornim o conversație
  { cap: 2, c: 'B', poza: 'arata', t: 'Azi afli de ce. Începem cu inițierea. Întâi alegi momentul potrivit: partenerul nu e grăbit și nu vorbește cu altcineva. Nu întrerupi pe nimeni ca să începi tu.', s: { obiecte: [em('⏰', 150, 110), et('m1', 'momentul potrivit: celălalt are timp', 300, VERDE, 22)] } },
  { c: 'B', poza: 'arata', t: 'Apoi saluți și te adresezi potrivit. Unui copil îi spui tu: Salut, Radu! Unui adult pe care nu-l cunoști bine îi spui dumneavoastră: Bună ziua, doamna Popa! Vă pot întreba ceva?', s: { obiecte: ADRESARE } },
  { c: 'B', q: { text: 'Vrei să o întrebi ceva pe bibliotecara școlii. Cum începi?', var: ['Bună ziua! Vă pot întreba ceva?', 'Hei, tu! Zi-mi ceva!', 'Salut! Ce faci, tu?'], corect: 'Bună ziua! Vă pot întreba ceva?', bine: 'Corect! Unui adult îi spunem bună ziua și folosim dumneavoastră: vă pot întreba.', rau: 'Bibliotecara este un adult. O salutăm cu bună ziua și îi vorbim cu dumneavoastră: vă pot întreba ceva?' }, s: { obiecte: cu(ADRESARE, ['a2', 'a4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Urmează prima întrebare. Întrebarea închisă primește doar da sau nu, și discuția se oprește. Întrebarea deschisă începe cu ce, cum sau de ce și îl invită pe celălalt să povestească.', s: { obiecte: INTREBARI } },
  { c: 'B', q: { text: 'Care este o întrebare deschisă?', var: ['Cum ai petrecut vacanța?', 'Ai fost în vacanță?', 'Ți-e foame?'], corect: 'Cum ai petrecut vacanța?', bine: 'Bravo! La ea nu poți răspunde doar cu da. Partenerul începe să povestească.', rau: 'La celelalte se răspunde cu da sau nu. Întrebarea deschisă începe cu cum, ce sau de ce: Cum ai petrecut vacanța?' }, s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Cea mai bună întrebare de început se leagă de ce îi place partenerului. Am văzut că ai o carte cu dinozauri. Care dinozaur îți place cel mai mult? Partenerul simte că l-ai observat.', s: { obiecte: [em('📗🦕', 130, 100), et('fr', 'Am văzut că ai o carte cu dinozauri. Care îți place?', 290, VERDE, 19)] } },

  // Cum o ținem vie
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum menținerea. Ai patru unelte. Asculți activ. Întrebi mai departe. Reformulezi, adică spui cu vorbele tale ce ai înțeles. Și adaugi ceva al tău, legat de subiect.', s: { obiecte: UNELTE } },
  { c: 'B', poza: 'arata', t: 'Ascultarea activă înseamnă să arăți că asculți. Nu te gândești doar la ce vei spune tu. Din când în când spui scurt: Aha. Chiar așa? Și apoi?', s: { obiecte: cu(UNELTE, ['u1', 'u5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Vorbim nu doar cu vorbe. Privirea, gesturile, mimica și tonul vocii spun și ele ceva. Privești partenerul, dai din cap, lași telefonul deoparte și vorbești pe un ton calm.', s: { obiecte: CORP } },
  { c: 'B', q: { text: 'Care este un semn al ascultării active?', var: ['privesc partenerul', 'mă uit pe telefon', 'îl întrerup'], corect: 'privesc partenerul', bine: 'Bravo! Privirea îi arată partenerului că te interesează ce spune.', rau: 'Când te uiți pe telefon sau întrerupi, partenerul simte că nu-l asculți. Privește-l în timp ce vorbește.' }, s: { obiecte: cu(CORP, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Întrebarea de continuare cere amănunte despre ce ai auzit. Dacă n-ai înțeles ceva, pui o întrebare de clarificare: Ce ai vrut să spui prin asta?', s: { obiecte: TIPURI } },
  { c: 'B', poza: 'arata', t: 'Ascultă un început de conversație. Eliza spune: Sâmbătă am fost la un concurs de șah. Tudor răspunde: Eu am o bicicletă nouă.', s: { obiecte: DIALOG } },
  { c: 'B', q: { text: 'Ce a greșit Tudor?', var: ['a schimbat subiectul', 'a pus o întrebare', 'a ascultat atent'], corect: 'a schimbat subiectul', bine: 'Exact! Replica lui nu are legătură cu ce a spus Eliza, iar discuția despre șah s-a oprit.', rau: 'Tudor n-a legat replica de ce a spus Eliza. A schimbat subiectul, iar discuția despre șah s-a oprit.' }, s: { obiecte: cu(DIALOG, 'd2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O replică bună se leagă de cea dinainte. Tudor putea pune o întrebare de continuare. Putea reformula: Deci ai jucat cu copii din alte școli? Sau putea adăuga ceva al lui, tot despre șah.', s: { obiecte: DIALOG_BUN } },
  { c: 'B', q: { text: 'Eliza spune: Am pierdut prima partidă, dar le-am câștigat pe celelalte. Ce replică ține conversația vie?', var: ['Cum ai reușit apoi?', 'Bine.', 'Hai la fotbal!'], corect: 'Cum ai reușit apoi?', bine: 'Bravo! Întrebarea ta se leagă de ce a spus Eliza și o invită să povestească mai departe.', rau: 'Bine încheie discuția, iar Hai la fotbal schimbă subiectul. Întrebarea Cum ai reușit apoi? o ține vie.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă vorbesc doar eu, tot timpul? Povestesc lucruri interesante!' },
  { c: 'B', poza: 'arata', t: 'Conversația e ca un joc cu mingea: o primești și o dai mai departe. Dacă o ții doar tu, celălalt se plictisește. După ce povestești, întreabă-l și pe el: Dar tu?', s: { obiecte: [em('⚽', 130, 100), et('mi', 'Am spus ce aveam de spus. Dar tu?', 290, VERDE, 22)] } },

  // Cum o încheiem
  { cap: 4, c: 'B', poza: 'arata', t: 'Și încheierea contează. Nu plecăm brusc, în mijlocul unei fraze. Folosim o formulă de încheiere: Mi-a făcut plăcere să vorbim! Trebuie să plec, ne vedem mâine. La revedere!', s: { obiecte: INCHEIERE } },
  { c: 'B', q: { text: 'Care este o formulă de încheiere a conversației?', var: ['Mi-a făcut plăcere să vorbim!', 'Ce faci?', 'Am văzut că ai o carte nouă.'], corect: 'Mi-a făcut plăcere să vorbim!', bine: 'Corect! Așa încheiem politicos, iar partenerul pleacă cu un gând bun.', rau: 'Ce faci? și Am văzut că ai o carte nouă pornesc o discuție. Încheiem cu: Mi-a făcut plăcere să vorbim!' }, s: { obiecte: cu(INCHEIERE, 'f1', { lumina: true }) } },
  { c: 'B', q: { text: 'Vorbești cu directoarea școlii și trebuie să pleci. Ce spui?', var: ['Vă mulțumesc! La revedere!', 'Gata, pa!', 'Plec, salut!'], corect: 'Vă mulțumesc! La revedere!', bine: 'Bravo! Unui adult îi mulțumim și îi spunem la revedere, cu dumneavoastră.', rau: 'Pa și salut sunt pentru prieteni. Unui adult îi spunem: Vă mulțumesc! La revedere!' } },

  // Ne spunem părerea
  { cap: 5, c: 'B', poza: 'arata', t: 'În conversație ne spunem și părerea, adică opinia. O începem cu o formulă: Eu cred că, Mi se pare că, Din punctul meu de vedere. Apoi dăm argumentul, adică motivul, cu pentru că. Un exemplu face argumentul mai puternic.', s: { obiecte: OPINIE } },
  { c: 'C', poza: 'bucuros', t: 'Eu cred că șahul e un sport, pentru că și la șah te antrenezi. De exemplu, la concursuri se dau medalii, ca la atletism.' },
  { c: 'B', q: { text: 'Ce lipsește din părerea „Eu cred că iarna e cel mai frumos anotimp.”?', rostit: 'Ce lipsește din părerea: eu cred că iarna e cel mai frumos anotimp?', var: ['argumentul', 'formula de opinie', 'nimic'], corect: 'argumentul', bine: 'Corect! Formula Eu cred că este, dar lipsește motivul, spus cu pentru că.', rau: 'Formula de opinie există: Eu cred că. Lipsește argumentul: pentru că pot face oameni de zăpadă.' }, s: { obiecte: cu(OPINIE, 'o2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când răspunzi la părerea altuia, ai trei feluri de replici. Acordul: Sunt de acord, pentru că. Acordul parțial, când ești de acord doar cu o parte: Ai dreptate aici, dar. Și dezacordul politicos: Înțeleg ce spui, totuși eu cred altfel.', s: { obiecte: ACORD_C } },
  { c: 'B', q: { text: 'Colegul spune: Cred că vara e cel mai frumos anotimp. Tu preferi iarna. Ce răspunzi?', var: ['Înțeleg, dar eu prefer iarna.', 'Nu ai dreptate deloc!', 'Ce prostie!'], corect: 'Înțeleg, dar eu prefer iarna.', bine: 'Bravo! Ai respectat părerea lui și ai spus-o pe a ta. Acum adaugă și motivul, cu pentru că.', rau: 'Celelalte răspunsuri îl jignesc pe coleg. Spunem politicos: Înțeleg, dar eu prefer iarna, pentru că.' }, s: { obiecte: cu(ACORD_C, 'a3', { lumina: true }) } },
  { c: 'B', q: { text: 'Care formulă arată un acord parțial?', var: ['Ai dreptate aici, dar', 'Sunt total de acord.', 'Nu, deloc.'], corect: 'Ai dreptate aici, dar', bine: 'Corect! Ești de acord doar cu o parte a ideii. Cuvântul dar arată unde începe deosebirea.', rau: 'Acordul parțial înseamnă de acord doar cu o parte: Ai dreptate aici, dar. Cuvântul dar arată deosebirea.' }, s: { obiecte: cu(ACORD_C, 'a2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Părerile pot fi diferite, și e bine așa. Fiecare are dreptul la părerea lui, dacă o spune politicos și o susține cu un motiv. Iar dacă auzi un argument mai bun, îți poți schimba părerea: Nu m-am gândit la asta, ai dreptate.' },

  // Minidezbaterea
  { cap: 6, c: 'B', poza: 'arata', t: 'O minidezbatere este o discuție scurtă și ordonată despre o temă. Tema este o întrebare la care răspundem cu da sau nu: Ar trebui să avem un animal în clasă? Fiecare participant are un rol.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Echipa pentru susține că da. Echipa împotrivă susține că nu. Moderatorul dă cuvântul și măsoară timpul. Publicul ascultă și, la final, spune care argumente l-au convins.', s: { obiecte: cu(ROLURI, ['mod'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Regulile sunt simple. Vorbește doar cine primește cuvântul. Fiecare are același timp. Răspundem la ce a spus celălalt. Și criticăm ideea, nu persoana.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'Cine dă cuvântul într-o minidezbatere?', var: ['moderatorul', 'cine strigă mai tare', 'publicul'], corect: 'moderatorul', bine: 'Corect! Moderatorul are grijă ca fiecare să vorbească pe rând și la fel de mult.', rau: 'Moderatorul dă cuvântul. Așa vorbește fiecare pe rând, iar dezbaterea nu devine ceartă.' }, s: { obiecte: cu(ROLURI, 'mod', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dezbaterea are trei etape. Întâi, fiecare echipă își spune argumentele. Apoi, fiecare răspunde argumentelor celeilalte. La final, moderatorul face concluzia: spune pe scurt ce a susținut fiecare echipă.', s: { obiecte: ETAPE_D } },
  { c: 'B', poza: 'arata', t: 'Echipa pentru: Credem că un hamster ne-ar învăța să fim responsabili, pentru că l-am hrăni pe rând. Echipa împotrivă: Înțelegem, dar unii colegi au alergie la blana animalelor.', s: { obiecte: ARG } },
  { c: 'B', q: { text: 'Ce poate răspunde acum echipa pentru, ca să respecte regulile?', var: ['Am putea avea pești.', 'Alergiile nu contează.', 'Voi nu vreți nimic!'], corect: 'Am putea avea pești.', bine: 'Bravo! Ai ascultat argumentul despre alergie și ai găsit o soluție: peștii nu au blană.', rau: 'Răspundem chiar la argumentul celorlalți, fără să-l ignorăm: peștii nu au blană, deci am putea avea pești.' }, s: { obiecte: ARG2 } },
  { c: 'B', q: { text: 'Ce face moderatorul la sfârșitul dezbaterii?', var: ['face concluzia', 'ține cu o echipă', 'ceartă echipele'], corect: 'face concluzia', bine: 'Corect! Spune pe scurt ce a susținut fiecare echipă și ce am aflat împreună, fără să țină cu cineva.', rau: 'Moderatorul nu ține cu nimeni. La final face concluzia: ce a susținut fiecare echipă.' }, s: { obiecte: cu(ETAPE_D, 'e3', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: întreruperea. Când îi tai vorba cuiva, el simte că nu contează ce spune. Dacă ai întrerupt din greșeală, spune: Scuze, te rog, continuă.', s: { obiecte: capcana('✋', 'Scuze, te rog, continuă.', VERDE) } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: atacul la persoană. Dacă spui: Iar ai o idee ciudată, ca tine, nu răspunzi la idee, ci jignești omul. Discutăm ideea: Planul tău cere prea mult timp.', s: { obiecte: [em('🙅', 80, 70), { ...et('cpw', 'Iar ai o idee ciudată, ca tine!', 190, ROSU, 21), tai: true }, et('cpb', 'Planul tău cere prea mult timp.', 290, VERDE, 21)] } },
  { c: 'B', q: { text: 'Care replică discută ideea, nu persoana?', var: ['Planul cere prea mult timp.', 'Tu mereu zici prostii.', 'Ești prea mic să știi.'], corect: 'Planul cere prea mult timp.', bine: 'Bravo! Ai arătat o problemă a planului, fără să-l jignești pe coleg.', rau: 'Celelalte replici îl jignesc pe coleg. Discutăm ideea: planul cere prea mult timp.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: părerea fără motiv. Un răspuns ca: Așa e, pentru că așa zic eu, nu convinge pe nimeni. A patra: să ții morțiș la părerea ta, chiar dacă ai auzit un argument mai bun.', s: { obiecte: capcana('🤷', 'Așa e, pentru că așa zic eu!', ROSU, true) } },
  { c: 'B', q: { text: 'În dezbatere, cealaltă echipă aduce un argument foarte bun. Ce e cel mai înțelept?', var: ['recunosc că e bun', 'mă fac că nu aud', 'vorbesc peste ei'], corect: 'recunosc că e bun', bine: 'Corect! Să-ți schimbi părerea după un motiv bun înseamnă că gândești, nu că pierzi.', rau: 'Un argument bun merită recunoscut: Nu m-am gândit la asta, ai dreptate. Așa arăți că gândești.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum o conversație întreagă. Colega ta, Mara, spune: Ieri am fost la un atelier de olărit. Primul meu vas a ieșit strâmb. Ce replică îi dai?', s: { obiecte: MARA } },
  { c: 'C', poza: 'bucuros', t: 'Și eu am făcut un vas strâmb la grădiniță! Toată lumea a râs de el.' },
  { c: 'B', poza: 'arata', t: 'Ai adăugat ceva al tău, și e bine. Dar ai mutat repede discuția la tine, iar Mara n-a apucat să povestească. Întâi arată-i că ai ascultat, apoi pune o întrebare de continuare.' },
  { c: 'C', poza: 'gandeste', t: 'Deci, dacă am înțeles bine, primul vas n-a ieșit cum voiai. Ai mai încercat? Cum a ieșit al doilea?', s: { obiecte: [...MARA, replica('m3', 'Eu', 'Deci, dacă am înțeles bine… Cum a ieșit al doilea?', 320, VERDE, 18)] } },
  { c: 'B', q: { text: 'Mara spune: Cred că olăritul e mai greu decât pictura. Tu crezi altfel. Ce răspunzi?', var: ['Înțeleg, totuși eu cred altfel, pentru că…', 'Greșești complet!', 'Nu contează.'], corect: 'Înțeleg, totuși eu cred altfel, pentru că…', bine: 'Bravo! E un dezacord politicos, cu argument. Așa discuția continuă frumos.', rau: 'Spunem dezacordul politicos și dăm motivul: Înțeleg, totuși eu cred altfel, pentru că la pictură amesteci culorile exact.' } },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai reformulat, ai pus o întrebare și ți-ai spus părerea cu un motiv. Iar când sună clopoțelul, încheiem: Mi-a plăcut să vorbim! Îmi arăți mâine vasul?' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Conversația: un schimb de replici, pe rând.', 'Pornim: moment potrivit, salut, întrebare deschisă.', 'Ținem vie: ascult activ, întreb, reformulez, adaug ceva al meu.', 'Încheiem cu o formulă: Mi-a făcut plăcere să vorbim!', 'Opinia: Eu cred că, pentru că, de exemplu.', 'Acord, acord parțial, dezacord politicos; discut ideea.', 'Minidezbaterea: temă, echipe, moderator, concluzie.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Inițierea: pornirea conversației.', 'Menținerea: felul în care o ținem vie.', 'Argumentul: motivul care susține o părere.', 'Moderatorul: cel care dă cuvântul în dezbatere.', 'Reformularea: spun cu vorbele mele ce am înțeles.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Conversația este un schimb de replici între două sau mai multe persoane, care vorbesc pe rând.',
    'Pornim conversația la momentul potrivit, cu un salut, o formulă de adresare (tu sau dumneavoastră) și o întrebare deschisă.',
    'O ținem vie: ascultăm activ, punem întrebări de continuare sau de clarificare, reformulăm și adăugăm ceva al nostru, legat de subiect.',
    'O încheiem cu o formulă: „Mi-a făcut plăcere să vorbim!”, „La revedere!”.',
    'Opinia se spune cu o formulă („Eu cred că…”), un argument („pentru că…”) și, dacă se poate, un exemplu.',
    'Răspundem prin acord, acord parțial sau dezacord politicos. Discutăm ideea, nu persoana.',
    'Minidezbaterea: tema (o întrebare cu da sau nu), echipa pentru, echipa împotrivă, moderatorul, publicul; la final, concluzia.',
  ],
  cuvinte: [
    { cuvant: 'replică', sens: 'ce spune fiecare într-o conversație, când îi vine rândul' },
    { cuvant: 'inițiere', sens: 'pornirea unei conversații' },
    { cuvant: 'întrebare deschisă', sens: 'întrebare la care nu se răspunde doar cu da sau nu' },
    { cuvant: 'argument', sens: 'motivul care susține o părere' },
    { cuvant: 'moderator', sens: 'cel care dă cuvântul și face concluzia într-o dezbatere' },
    { cuvant: 'a reformula', sens: 'a spune cu vorbele tale ce ai înțeles' },
  ],
  intrebari: [
    { q: 'Transformă întrebarea închisă „Ți-a plăcut filmul?” într-o întrebare deschisă.', r: 'De exemplu: „Ce ți-a plăcut cel mai mult la film?”' },
    { q: 'Spune-ți părerea despre temele pentru vacanță, cu formulă și argument.', r: 'De exemplu: „Eu cred că… pentru că…”' },
    { q: 'Ce face moderatorul într-o minidezbatere?', r: 'Dă cuvântul, măsoară timpul și face concluzia.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ascultăm activ, ne legăm replica de ce am auzit și ne susținem părerea cu un argument.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce este o conversație?', null, 'un schimb de replici', ['un text scris', 'o poezie'], 'Două sau mai multe persoane vorbesc pe rând.'),
    e('Cum saluți un adult pe care nu-l cunoști?', null, 'Bună ziua!', ['Salut!', 'Hei!'], 'Unui adult îi vorbim politicos, cu dumneavoastră.'),
    e('Ce arată ascultarea activă?', null, 'că asculți', ['că te grăbești', 'că știi tot'], 'Privești partenerul, dai din cap, spui: Și apoi?'),
    e('Cu ce formulă începi o părere?', null, 'Eu cred că', ['A fost odată', 'Pe curând']),
    // mediu
    e('Care este o întrebare deschisă?', null, 'Ce ai făcut în excursie?', ['Ai fost în excursie?', 'E frig afară?'], 'Întrebarea deschisă cere o poveste, nu doar da sau nu.'),
    e('Colegul spune: Am un cățel nou. Ce replică ține conversația vie?', null, 'Ce nume i-ai pus?', ['Bine.', 'Eu am mâncat pizza.'], 'O replică bună se leagă de ce a spus partenerul.'),
    e('Care este o întrebare de clarificare?', null, 'Ce ai vrut să spui?', ['Mergem afară?', 'Ai mâncat?'], 'Întrebarea de clarificare cere lămuriri.'),
    e('Care este o formulă de încheiere?', null, 'Ne vedem mâine!', ['Ce mai faci?', 'Ce carte citești?'], 'Încheiem politicos, nu plecăm brusc.'),
    e('Ce adaugi după părere?', null, 'argumentul', ['o glumă', 'nimic'], 'Părerea se sprijină pe un motiv: pentru că.'),
    // de gândire
    e('Care formulă arată un acord parțial?', null, 'Ai dreptate, dar', ['Sunt de acord.', 'Deloc!'], 'Ești de acord doar cu o parte; dar arată deosebirea.'),
    e('Care replică atacă persoana, nu ideea?', null, 'Tu nu te pricepi la nimic.', ['Planul costă prea mult.', 'Aș alege alt drum.'], 'Discutăm ideea, nu persoana.'),
    e('Ce este reformularea?', null, 'spun cu vorbele mele ce am înțeles', ['schimb subiectul', 'repet tot exact'], 'Deci, dacă am înțeles bine…'),
    e('Cine dă cuvântul într-o minidezbatere?', null, 'moderatorul', ['publicul', 'echipa pentru'], 'Moderatorul are grijă ca fiecare să vorbească pe rând.'),
    e('În dezbatere, celălalt are un argument foarte bun. Ce e cel mai înțelept?', null, 'recunosc că e bun', ['mă fac că nu aud', 'vorbesc peste el'], 'Ne putem schimba părerea când auzim un argument mai bun.'),
  ];
}
