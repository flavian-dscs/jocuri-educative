// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre descrierea orală a unui
// personaj din carte, din film sau imaginar – ce știm deja (descrierea unei ființe, personajul, cuvintele care arată
// însușiri); descrierea, un tablou din cuvinte; reperele (planul cu cinci întrebări); portretul fizic (de la întreg la
// amănunte, semnul distinctiv, comparația); portretul moral (trăsăturile, de unde le aflăm: spusele autorului, faptele,
// vorbele, gândurile, ce spun alții; dovada cu fapte; trăsături bune și mai puțin bune); personajul din carte (titlul,
// autorul, nu inventăm), din film (glasul, mersul, hainele, vorba preferată), imaginar (credibil); prezentarea orală
// (fișa cu cuvinte-cheie, cuvintele de legătură, privim colegii, emoțiile); capcane (repovestirea, finalul dezvăluit,
// cuvintele prea generale, personajul care se contrazice); aplicăm (un coleg prezintă, ceilalți îi spun părerea).
// Programa: „Descrierea (de personaje imaginare, de film/carte); CS 2.1: descrierea unui personaj urmărind un set de
// repere”. Personaje din cărți: Pinocchio (Carlo Collodi) și Prâslea („Prâslea cel voinic și merele de aur”, cules de
// Petre Ispirescu), ambele în domeniul public; personaje imaginare originale: Ciufulina și bufnița Tictac.
// Variantele De bază și Completă: cl4-descriem-un-personaj(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-descriem-un-personaj-integral', baza: 'cl4-descriem-un-personaj', titlu: 'Descriem un personaj din carte, din film sau imaginar', icon: '🧙', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-descriem-un-personaj'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Descrierea și reperele', 'Portretul fizic', 'Portretul moral', 'Carte, film sau imaginar', 'Prezentăm oral', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const emoji = (e, y = 80, m = 80, x = 312) => ({ k: 'em', e, x, y, m });

const TREI = [
  { k: 'c1', e: '📖', l: 'din carte', x: 130, y: 160, m: 90 },
  { k: 'c2', e: '🎬', l: 'din film', x: 312, y: 160, m: 90 },
  { k: 'c3', e: '💭', l: 'imaginar', x: 494, y: 160, m: 90 },
];
const INSUSIRI = [
  { k: 'ie', e: '🐿️', x: 312, y: 70, m: 80 },
  ...coloanaCuv([
    ['i1', 'Veverița e mică, roșcată, cu coada stufoasă.'],
    ['i2', 'E sprintenă și harnică: strânge alune pentru iarnă.'],
  ], 180, { m: 19, bg: '#f8fafc' }, 70),
  { k: 'iw', w: 'mică, roșcată, sprintenă, harnică = însușiri', box: true, bg: '#fde68a', m: 18, x: 312, y: 330 },
];
const TABLOU = [
  { k: 'tb', e: '🖼️', x: 312, y: 110, m: 100 },
  { k: 'tw', w: 'Descrierea: un tablou făcut din cuvinte', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 250 },
  { k: 'tl', w: 'arată cum este cineva, nu ce s-a întâmplat', box: true, bg: '#f8fafc', m: 18, x: 312, y: 320 },
];
const PLAN = [
  { k: 'pt', w: 'Planul cu cinci repere', x: 312, y: 34, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r1', '1. Cine este? nume · carte sau film · lumea lui'],
    ['r2', '2. Cum arată? portretul fizic'],
    ['r3', '3. Cum este? portretul moral, cu fapte'],
    ['r4', '4. Ce îl face deosebit? o putere, un obicei, o dorință'],
    ['r5', '5. Ce cred eu? părerea + motivul'],
  ], 95, { m: 18, bg: '#e0f2fe' }, 66),
];
const FIZIC = [
  { k: 'ft', w: 'Portretul fizic: de la întreg la amănunte', x: 312, y: 34, m: 22, c: '#fde68a' },
  ...[['f1', '🧍', 'statura'], ['f2', '🙂', 'chipul'], ['f3', '👀', 'ochii, părul'], ['f4', '👕', 'hainele'], ['f5', '⭐', 'semnul distinctiv']]
    .map(([k, e, l], i) => ({ k, e, l, x: 72 + i * 120, y: 150, m: 56, cls: 'ingust' })),
  { k: 'fw', w: 'Semnul distinctiv: un detaliu doar al lui', box: true, bg: '#bbf7d0', m: 19, x: 312, y: 300 },
];
const PINO = [
  { k: 'pe', e: '🤥', x: 80, y: 190, m: 90 },
  ...coloanaCuv([
    ['p1', 'Pinocchio, de Carlo Collodi'],
    ['p2', 'marionetă cioplită de bătrânul Geppetto'],
    ['p3', 'tot din lemn, sprinten ca un copil'],
    ['p4', 'semn distinctiv: nasul crește la minciună'],
    ['p5', 'neascultător, dar cu inimă bună'],
    ['p6', 'vrea să devină un băiat adevărat'],
  ], 50, { m: 18, bg: '#f8fafc' }, 60, 370),
];
const pino = (pana, chei = []) => lumina(PINO.filter((o) => o.k === 'pe' || Number(o.k.slice(1)) <= pana), chei);
const COMPARATII = [
  { k: 'cm1', w: 'Are ochi frumoși.', box: true, bg: '#fecaca', m: 20, x: 312, y: 80, tai: true },
  { k: 'cm2', w: 'Ochii negri, mari, ca două mure coapte.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 160 },
  { k: 'cm3', w: 'Părul ciufulit ca un cuib de vrăbii.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 240 },
  { k: 'cm4', w: 'ca, precum, asemenea = comparație', box: true, bg: '#fde68a', m: 18, x: 312, y: 320 },
];
const SURSE = [
  { k: 'st', w: 'De unde aflăm cum este personajul?', x: 312, y: 34, m: 22, c: '#fde68a' },
  ...coloanaCuv([
    ['s1', '✍️ din ce spune autorul despre el'],
    ['s2', '🏃 din faptele lui'],
    ['s3', '💬 din vorbele lui'],
    ['s4', '💭 din gândurile lui'],
    ['s5', '👥 din ce spun alte personaje'],
  ], 95, { m: 19, bg: '#e0f2fe' }, 60),
];
const PRASLEA = [
  { k: 'pe', e: '🍎', x: 80, y: 190, m: 90 },
  ...coloanaCuv([
    ['q1', 'Prâslea cel voinic și merele de aur'],
    ['q2', 'basm cules de Petre Ispirescu'],
    ['q3', 'mezinul celor trei fii ai împăratului'],
    ['q4', 'frații adorm când păzesc mărul'],
    ['q5', 'el veghează toată noaptea'],
    ['q6', '→ răbdător și hotărât'],
  ], 50, { m: 18, bg: '#f8fafc' }, 60, 370),
];
const FILM = [
  { k: 'fe', e: '🎬', x: 312, y: 90, m: 90 },
  { k: 'f1', e: '🗣️', l: 'glasul', x: 110, y: 230, m: 60 },
  { k: 'f2', e: '🚶', l: 'mersul', x: 250, y: 230, m: 60 },
  { k: 'f3', e: '👗', l: 'hainele', x: 390, y: 230, m: 60 },
  { k: 'f4', e: '💬', l: 'vorba preferată', x: 530, y: 230, m: 60, cls: 'ingust' },
  { k: 'fw', w: 'Spunem și titlul filmului.', box: true, bg: '#fef3c7', m: 18, x: 312, y: 340 },
];
const CIUF = [
  { k: 'ce', e: '🧙‍♀️', x: 80, y: 190, m: 90 },
  ...coloanaCuv([
    ['c1', 'Ciufulina, o vrăjitoare mică'],
    ['c2', 'locuiește într-un ceainic, lângă pădure'],
    ['c3', 'cât un ghiocel; părul ca un cuib'],
    ['c4', 'semn distinctiv: pălăria cu clopoțel'],
    ['c5', 'nu știe să zboare, dar încearcă zilnic'],
    ['c6', 'vrăji mici și bune'],
  ], 50, { m: 18, bg: '#f8fafc' }, 60, 370),
];
const FISA_T = [
  { k: 'ft', w: '📝 Fișa mea: Tictac', box: true, bg: '#fde68a', m: 22, x: 312, y: 40 },
  ...coloanaCuv([
    ['k1', 'bufniță · ceasornicar · turnul orașului'],
    ['k2', 'pene cenușii · ochelari rotunzi, alunecați'],
    ['k3', 'harnică · urcă noaptea în turn'],
    ['k4', 'aude orice ceas care rămâne în urmă'],
    ['k5', 'de încredere · tot orașul se bazează pe ea'],
  ], 105, { m: 19, bg: '#f8fafc' }, 62),
];
const LEGATURA = [
  { k: 'lt', w: 'Cuvinte de legătură', x: 312, y: 40, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['l1', 'Mai întâi, ... / În primul rând, ...'],
    ['l2', 'Pe lângă asta, ... / În plus, ...'],
    ['l3', 'De exemplu, ...'],
    ['l4', 'În încheiere, ...'],
  ], 110, { m: 22, bg: '#e0f2fe' }, 66),
];
const VORBIM = [
  { k: 'v1', e: '👀', l: 'privesc colegii', x: 130, y: 120, m: 70 },
  { k: 'v2', e: '🐢', l: 'rar și clar', x: 312, y: 120, m: 70 },
  { k: 'v3', e: '🔊', l: 'destul de tare', x: 494, y: 120, m: 70 },
  { k: 'v4', e: '🌬️', l: 'respir adânc', x: 130, y: 270, m: 70 },
  { k: 'v5', e: '📝', l: 'privesc fișa', x: 312, y: 270, m: 70 },
  { k: 'v6', e: '⏸️', l: 'pauză, apoi continui', x: 494, y: 270, m: 70, cls: 'ingust' },
];
const capcana = (e, gresit, bine) => [
  { k: 'cpe', e, x: 312, y: 80, m: 80 },
  { k: 'cpr', w: gresit, box: true, bg: '#fecaca', m: 19, x: 312, y: 210, tai: true },
  { k: 'cpb', w: bine, box: true, bg: '#bbf7d0', m: 19, x: 312, y: 310 },
];
const PARERE = [
  { k: 'pa1', w: 'Mi-a plăcut semnul distinctiv: ochelarii!', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 110 },
  { k: 'pa2', w: 'Aș adăuga cum îi sună glasul.', box: true, bg: '#bfdbfe', m: 20, x: 312, y: 200 },
  { k: 'pa3', w: 'A fost plictisitor.', box: true, bg: '#fecaca', m: 20, x: 312, y: 300, tai: true },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre cum descriem cu voce tare un personaj: dintr-o carte, dintr-un film sau inventat chiar de noi. Colegii care ne ascultă trebuie să-l vadă cu ochii minții.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Adică să-l recunoască fără să le arăt nicio poză? Dar de unde încep?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Pornim de la ce știi. Anul trecut ai descris o ființă reală: cum arată și cum este. Uite veverița. Cuvintele mică, roșcată, sprintenă și harnică arată însușirile ei.', s: { obiecte: INSUSIRI } },
  { c: 'B', poza: 'arata', t: 'Personajul este o ființă care apare într-o carte, într-un film sau într-o poveste inventată. Poate fi un om, un animal, o jucărie sau o ființă fantastică. Îl descriem la fel: cum arată și cum este.', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Care cuvânt arată o însușire?', var: ['harnică', 'veveriță', 'strânge'], corect: 'harnică', bine: 'Corect! Harnică arată cum este veverița.', rau: 'Veveriță este un nume, iar strânge arată o acțiune. Harnică arată o însușire: cum este veverița.' }, s: { obiecte: lumina(INSUSIRI, 'iw') } },
  { c: 'B', q: { text: 'Care dintre acestea poate fi un personaj?', var: ['toate trei', 'doar un om', 'doar un animal'], corect: 'toate trei', bine: 'Bravo! Personaj poate fi un om, un animal, o jucărie, chiar și un robot.', rau: 'Personajul poate fi oricine apare într-o poveste: om, animal, jucărie sau ființă fantastică.' } },

  // Descrierea și reperele
  { cap: 2, c: 'B', poza: 'arata', t: 'Descrierea este ca un tablou făcut din cuvinte: arată cum este cineva, nu ce s-a întâmplat. Ca să nu sărim de la una la alta, ne sprijinim pe repere, adică pe întrebările unui plan.', s: { obiecte: TABLOU } },
  { c: 'B', poza: 'arata', t: 'Planul are cinci repere. Cine este: numele, cartea sau filmul, lumea lui. Cum arată: portretul fizic. Cum este: portretul moral, dovedit cu fapte. Ce îl face deosebit. Și ce cred eu despre el, cu un motiv.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'La ce reper spunem dacă personajul e curajos sau fricos?', var: ['Cum este?', 'Cum arată?', 'Cine este?'], corect: 'Cum este?', bine: 'Corect! Curajul și frica țin de felul lui de a fi.', rau: 'Cum arată ne spune înfățișarea, iar Cine este, numele. Curajos sau fricos răspunde la întrebarea Cum este?' }, s: { obiecte: lumina(PLAN, 'r3') } },
  { c: 'B', q: { text: 'Cu ce reper încheiem descrierea?', var: ['Ce cred eu despre el?', 'Cine este?', 'Cum arată?'], corect: 'Ce cred eu despre el?', bine: 'Bravo! La final ne spunem părerea și motivul ei.', rau: 'Începem cu Cine este și încheiem cu părerea noastră: Ce cred eu despre el?' }, s: { obiecte: lumina(PLAN, 'r5') } },

  // Portretul fizic
  { cap: 3, c: 'B', poza: 'arata', t: 'Portretul fizic arată cum arată personajul. Mergem de la întreg la amănunte: statura, chipul, ochii și părul, hainele. Ne oprim la semnul distinctiv, un detaliu doar al lui, după care îl recunoaștem imediat.', s: { obiecte: FIZIC } },
  { c: 'B', poza: 'arata', t: 'Să încercăm pe Pinocchio, din cartea scriitorului italian Carlo Collodi. Cine este? O marionetă cioplită dintr-o bucată de lemn de bătrânul Geppetto.', s: { obiecte: pino(2, ['p1', 'p2']) } },
  { c: 'B', poza: 'arata', t: 'Cum arată? Pinocchio e tot din lemn și se mișcă sprinten, ca un copil adevărat. Semnul lui distinctiv: când spune o minciună, nasul i se lungește.', s: { obiecte: pino(4, ['p3', 'p4']) } },
  { c: 'B', q: { text: 'Care este semnul distinctiv al lui Pinocchio?', var: ['nasul care se lungește', 'ochelarii rotunzi', 'aripile de fluture'], corect: 'nasul care se lungește', bine: 'Bravo! Cum auzi de nasul care crește, știi despre cine e vorba.', rau: 'Pinocchio nu are ochelari sau aripi. Semnul lui distinctiv e nasul care crește la fiecare minciună.' }, s: { obiecte: pino(4, 'p4') } },
  { c: 'B', poza: 'arata', t: 'Ca să vadă și colegii personajul, alegem cuvinte precise, nu frumos sau drăguț. Ne ajută și comparația, cu ca sau precum: ochii negri, ca două mure coapte.', s: { obiecte: COMPARATII } },
  { c: 'B', q: { text: 'Care descriere conține o comparație?', var: ['părul ciufulit ca un cuib', 'părul frumos', 'are păr'], corect: 'părul ciufulit ca un cuib', bine: 'Corect! Cuvântul ca leagă părul de cuib și ne ajută să-l vedem.', rau: 'Comparația pune alături două lucruri, de obicei cu ca: părul ciufulit ca un cuib.' }, s: { obiecte: COMPARATII } },

  // Portretul moral
  { cap: 4, c: 'B', poza: 'arata', t: 'Portretul moral arată cum este personajul: felul lui de a fi, purtarea, ce simte. Trăsăturile morale nu se văd cu ochii. Le aflăm din cinci locuri.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'Din ce spune autorul despre el. Din faptele lui. Din vorbele și din gândurile lui. Și din ce spun despre el celelalte personaje. Cel mai bine le arată faptele.', s: { obiecte: lumina(SURSE, 's2') } },
  { c: 'B', poza: 'arata', t: 'Nu spunem doar un cuvânt, ci aducem o dovadă. În basmul Prâslea cel voinic și merele de aur, cules de Petre Ispirescu, frații mai mari adorm când păzesc mărul cu mere de aur. Prâslea, mezinul, veghează toată noaptea. Deci e răbdător și hotărât.', s: { obiecte: PRASLEA } },
  { c: 'B', q: { text: 'Ce dovadă arată că Prâslea este răbdător?', var: ['veghează toată noaptea', 'e cel mai mic frate', 'trăiește într-un basm'], corect: 'veghează toată noaptea', bine: 'Bravo! Fapta dovedește trăsătura.', rau: 'Că e mezinul și că trăiește într-un basm spun cine este. Răbdarea se vede din faptă: veghează toată noaptea.' }, s: { obiecte: lumina(PRASLEA, 'q5') } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă personajul are și trăsături bune, și trăsături rele?' },
  { c: 'B', poza: 'arata', t: 'Le spunem pe amândouă, cinstit. Pinocchio e neascultător: își vinde abecedarul ca să intre la teatrul de păpuși. Dar are inimă bună: când află că Geppetto a plecat să-l caute, pornește după el.', s: { obiecte: pino(5, 'p5') } },
  { c: 'B', q: { text: 'Ce faptă arată că Pinocchio are inimă bună?', var: ['pornește după Geppetto', 'își vinde abecedarul', 'e făcut din lemn'], corect: 'pornește după Geppetto', bine: 'Corect! Pleacă să-l găsească pe cel care l-a cioplit, pentru că îl iubește.', rau: 'Abecedarul vândut arată neascultarea, iar lemnul ține de cum arată. Inima bună se vede când pornește după Geppetto.' }, s: { obiecte: pino(5, 'p5') } },
  { c: 'B', q: { text: 'Care este o trăsătură morală?', var: ['cinstit', 'înalt', 'cu ochii verzi'], corect: 'cinstit', bine: 'Bravo! Cinstea nu se vede cu ochii: ține de felul de a fi.', rau: 'Înalt și ochii verzi se văd: sunt trăsături fizice. Cinstit arată felul de a fi.' } },

  // Carte, film sau imaginar
  { cap: 5, c: 'B', poza: 'arata', t: 'Pentru un personaj din carte spunem titlul și autorul. Descriem doar ce scrie în carte. Dacă adăugăm ceva de la noi, spunem cinstit: așa mi-l închipui eu.', s: { obiecte: pino(6, 'p1') } },
  { c: 'B', poza: 'arata', t: 'Personajele din film le vedem și le auzim. La ele putem descrie și glasul, mersul, hainele sau o vorbă pe care o spun des. Spunem și titlul filmului, ca și colegii să-l poată găsi.', s: { obiecte: FILM } },
  { c: 'B', q: { text: 'Ce putem descrie în plus la un personaj din film?', var: ['glasul și mersul lui', 'numărul de pagini', 'coperta cărții'], corect: 'glasul și mersul lui', bine: 'Corect! În film personajul se mișcă și vorbește.', rau: 'Paginile și coperta țin de carte. La un film descriem și ce auzim și vedem: glasul și mersul.' }, s: { obiecte: FILM } },
  { c: 'B', poza: 'arata', t: 'La un personaj imaginar, totul vine din mintea noastră. Ea este Ciufulina, o vrăjitoare cât un ghiocel, care locuiește într-un ceainic. Pălăria ei are un clopoțel care sună când îi vine o idee.', s: { obiecte: lumina(CIUF.filter((o) => o.k === 'ce' || Number(o.k.slice(1)) <= 4), ['c3', 'c4']) } },
  { c: 'B', poza: 'arata', t: 'Ciufulina nu știe să zboare pe mătură, dar încearcă din nou în fiecare zi. Faptele ei se potrivesc cu ce spunem despre ea. Așa, personajul imaginar devine credibil: putem crede în el.', s: { obiecte: lumina(CIUF, ['c5', 'c6']) } },
  { c: 'B', q: { text: 'Ciufulina încearcă să zboare în fiecare zi. Ce trăsătură arată asta?', var: ['perseverentă', 'leneșă', 'grăbită'], corect: 'perseverentă', bine: 'Bravo! Perseverent înseamnă că nu renunți când nu-ți iese din prima.', rau: 'Cine încearcă din nou în fiecare zi nu e leneș. Este perseverent, adică nu renunță ușor.' }, s: { obiecte: lumina(CIUF, 'c5') } },

  // Prezentăm oral
  { cap: 6, c: 'B', poza: 'arata', t: 'Pentru prezentare nu scriem un text întreg, ci o fișă cu cuvinte-cheie, câte un rând pentru fiecare reper. Ne uităm pe ea doar ca să ne amintim, apoi privim colegii.', s: { obiecte: FISA_T } },
  { c: 'B', poza: 'arata', t: 'Trecem lin de la un reper la altul cu cuvinte de legătură: mai întâi, pe lângă asta, de exemplu, în încheiere.', s: { obiecte: LEGATURA } },
  { c: 'B', poza: 'arata', t: 'Când vorbim, privim colegii, vorbim rar, clar și destul de tare. Emoțiile sunt normale. Respirăm adânc, ne uităm pe fișă, iar dacă ne încurcăm, facem o pauză scurtă și continuăm.', s: { obiecte: VORBIM } },
  { c: 'B', q: { text: 'Ce scriem pe fișa pentru prezentare?', var: ['cuvinte-cheie, pe repere', 'tot textul, ca să-l citim', 'nimic'], corect: 'cuvinte-cheie, pe repere', bine: 'Corect! Fișa ne amintește reperele, iar restul spunem cu vorbele noastre.', rau: 'Dacă citim tot textul, nu mai privim colegii. Pe fișă scriem doar cuvinte-cheie.' }, s: { obiecte: FISA_T } },
  { c: 'B', q: { text: 'Cu ce cuvinte începi părerea ta, la final?', var: ['În încheiere', 'Mai întâi', 'De exemplu'], corect: 'În încheiere', bine: 'Corect! Colegii înțeleg că ajungi la final.', rau: 'Mai întâi deschide prezentarea, iar De exemplu aduce o dovadă. La final spunem: În încheiere.' }, s: { obiecte: lumina(LEGATURA, 'l4') } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: repovestim toată acțiunea. Aceea e o povestire, nu o descriere. Alegem doar una sau două fapte, care arată cum este personajul.', s: { obiecte: capcana('📜', 'Mai întâi..., apoi..., apoi..., apoi...', 'O faptă care arată cum este personajul') } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: dezvăluim finalul. Poate colegii vor să citească și ei cartea sau să vadă filmul. Nu le stricăm surpriza.', s: { obiecte: capcana('🤫', 'La final, el câștigă cursa și primește cupa.', 'El aleargă cel mai repede din pădure.') } },
  { c: 'B', q: { text: 'Care propoziție strică surpriza celor care n-au citit cartea?', var: ['La final, el câștigă cursa.', 'El aleargă repede.', 'Are o bicicletă roșie.'], corect: 'La final, el câștigă cursa.', bine: 'Bravo! Cine n-a citit cartea află deja sfârșitul.', rau: 'Viteza și bicicleta descriu personajul. Propoziția care dezvăluie sfârșitul este: La final, el câștigă cursa.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: cuvintele prea generale, ca frumos, bun sau drăguț. A patra: personajul care se contrazice. Dacă dragonul nostru e fricos, nu zboară primul prin furtună, fără nicio teamă.', s: { obiecte: capcana('🐉', 'Dragonul e fricos. Zboară primul prin furtună.', 'Dragonul e fricos. Se ascunde când tună.') } },
  { c: 'B', q: { text: 'Un personaj imaginar e zgârcit. Ce faptă se potrivește cu el?', var: ['nu împarte nimic cu nimeni', 'dăruiește tot ce are', 'ajută pe toată lumea'], corect: 'nu împarte nimic cu nimeni', bine: 'Corect! Fapta se potrivește cu trăsătura, iar personajul e credibil.', rau: 'Cine dăruiește tot nu e zgârcit. Faptele trebuie să se potrivească cu trăsăturile.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum aplicăm. La ziua personajelor, fiecare elev își prezintă personajul în fața clasei. Ascultă-l pe colegul tău.', s: { obiecte: FISA_T } },
  { c: 'C', poza: 'gandeste', t: 'Mai întâi, ea este Tictac, o bufniță ceasornicar din turnul orașului. Are pene cenușii și ochelari rotunzi, mereu alunecați pe cioc. E harnică: urcă în fiecare noapte în turn și aude orice ceas care rămâne în urmă.', s: { obiecte: lumina(FISA_T, ['k1', 'k2', 'k3', 'k4']) } },
  { c: 'C', poza: 'bucuros', t: 'În încheiere, cred că e un personaj de încredere, pentru că tot orașul se bazează pe ea.', s: { obiecte: lumina(FISA_T, 'k5') } },
  { c: 'B', q: { text: 'Ce semn distinctiv are Tictac?', var: ['ochelarii alunecați pe cioc', 'penele cenușii', 'turnul orașului'], corect: 'ochelarii alunecați pe cioc', bine: 'Bravo! Multe bufnițe au pene cenușii, dar ochelarii alunecați sunt doar ai ei.', rau: 'Penele cenușii le au multe bufnițe, iar turnul e locul ei. Semnul distinctiv sunt ochelarii alunecați pe cioc.' }, s: { obiecte: lumina(FISA_T, 'k2') } },
  { c: 'B', poza: 'arata', t: 'După prezentare, colegii pot pune întrebări. Iar când îi spunem unui coleg părerea, începem cu ce ne-a plăcut și apoi dăm o idee, cu blândețe.', s: { obiecte: PARERE } },
  { c: 'B', q: { text: 'Cum îi spui colegului ce ar putea adăuga?', var: ['Mi-a plăcut; aș adăuga glasul.', 'A fost plictisitor.', 'Nu știi să descrii.'], corect: 'Mi-a plăcut; aș adăuga glasul.', bine: 'Bravo! Începi cu ce a fost bun și dai o idee folositoare.', rau: 'Vorbele care jignesc nu ajută. Spunem întâi ce ne-a plăcut, apoi ce s-ar putea adăuga.' }, s: { obiecte: PARERE } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Descrierea este un tablou din cuvinte: arată cum este cineva.', 'Repere: cine este, cum arată, cum este, ce îl face deosebit, ce cred eu.', 'Portretul fizic: de la întreg la amănunte, până la semnul distinctiv.', 'Portretul moral: trăsături dovedite cu fapte, vorbe, gânduri.', 'Carte: titlul și autorul. Film: și glasul, mersul. Imaginar: credibil.', 'Prezentăm cu o fișă de cuvinte-cheie, privind colegii.', 'Nu repovestim și nu dezvăluim finalul.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Reperele: întrebările planului.', 'Portretul fizic: cum arată personajul.', 'Portretul moral: cum este personajul.', 'Semnul distinctiv: un detaliu doar al lui.', 'Credibil: în care putem crede.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Descrierea este un tablou făcut din cuvinte: arată cum este cineva, nu ce s-a întâmplat.',
    'Reperele descrierii: Cine este? Cum arată? Cum este? Ce îl face deosebit? Ce cred eu despre el și de ce?',
    'Portretul fizic merge de la întreg la amănunte: statura, chipul, ochii, părul, hainele, semnul distinctiv.',
    'Portretul moral arată trăsăturile (cinstit, curajos, harnic). Le aflăm din ce spune autorul, din faptele, vorbele și gândurile personajului și din ce spun alții.',
    'Fiecare trăsătură se dovedește cu o faptă: Prâslea veghează toată noaptea, deci e răbdător.',
    'La un personaj din carte spunem titlul și autorul; din film, și glasul, mersul, vorba preferată; imaginarul trebuie să fie credibil.',
    'Folosim cuvinte precise și comparații (ca două mure coapte), nu „frumos” sau „drăguț”.',
    'Nu repovestim toată acțiunea și nu dezvăluim finalul. Vorbim cu o fișă de cuvinte-cheie, privind colegii.',
  ],
  cuvinte: [
    { cuvant: 'repere', sens: 'întrebările planului, după care descriem' },
    { cuvant: 'portret fizic', sens: 'descrierea înfățișării: cum arată personajul' },
    { cuvant: 'portret moral', sens: 'descrierea felului de a fi: cum este personajul' },
    { cuvant: 'semn distinctiv', sens: 'un detaliu doar al lui, după care îl recunoaștem' },
    { cuvant: 'comparație', sens: 'punem alături două lucruri asemănătoare, cu ca sau precum' },
    { cuvant: 'credibil', sens: 'în care putem crede, pentru că faptele se potrivesc cu trăsăturile' },
  ],
  intrebari: [
    { q: 'Care sunt cele cinci repere ale descrierii unui personaj?', r: 'cine este, cum arată, cum este, ce îl face deosebit, ce cred eu despre el' },
    { q: 'Care este semnul distinctiv al lui Pinocchio?', r: 'nasul care i se lungește când spune o minciună' },
    { q: 'De ce nu dezvăluim finalul cărții când descriem un personaj?', r: 'ca să nu le stricăm colegilor surpriza, dacă vor să citească și ei cartea' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Descrierea arată cum este personajul, după cele cinci repere.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce arată descrierea unui personaj?', null, 'cum este personajul', ['cum se termină cartea', 'câte pagini are cartea']),
    e('Care este o trăsătură fizică?', null, 'are părul ciufulit', ['e răbdător', 'e cinstit'], 'Trăsăturile fizice se văd cu ochii.'),
    e('Ce spunem la primul reper, pentru un personaj din carte?', null, 'numele, cartea și autorul', ['finalul cărții', 'prețul cărții']),
    e('Cum se numește descrierea felului de a fi al personajului?', null, 'portretul moral', ['portretul fizic', 'semnul distinctiv'], 'Portretul moral arată cum este personajul.'),
    // mediu
    e('Ce este semnul distinctiv?', null, 'un detaliu doar al lui', ['numele autorului', 'o trăsătură a tuturor'], 'Semnul distinctiv ne ajută să recunoaștem imediat personajul.'),
    e('În ce ordine descriem înfățișarea?', null, 'de la întreg la amănunte', ['de la amănunte la întreg', 'la întâmplare'], 'Întâi statura, apoi chipul, ochii, părul, hainele.'),
    e('Ce scriem pe fișa pentru prezentare?', null, 'cuvinte-cheie', ['tot textul', 'nimic'], 'Fișa ne amintește reperele; restul spunem cu vorbele noastre.'),
    e('Care este cea mai precisă descriere?', null, 'o coadă stufoasă, roșcată', ['o coadă frumoasă', 'o coadă drăguță'], 'Cuvintele precise ne ajută să vedem personajul.'),
    e('Ce putem descrie în plus la un personaj din film?', null, 'glasul și mersul', ['coperta', 'numărul de pagini'], 'În film personajul se vede și se aude.'),
    // de gândire
    e('Din ce aflăm cel mai bine cum este un personaj?', null, 'din faptele lui', ['din numele lui', 'din culoarea hainelor'], 'Faptele dovedesc trăsăturile.'),
    e('Un personaj imaginar este zgârcit. Ce faptă se potrivește cu el?', null, 'nu împarte nimic cu nimeni', ['dăruiește tot ce are', 'ajută pe toată lumea'], 'Faptele trebuie să se potrivească cu trăsăturile.'),
    e('Ce nu spunem când descriem un personaj dintr-un film?', null, 'cum se termină filmul', ['cum arată', 'cum vorbește'], 'Păstrăm finalul surpriză pentru cei care nu au văzut filmul.'),
    e('„Pinocchio își vinde abecedarul ca să meargă la teatru.” Ce trăsătură arată fapta?', 'Pinocchio își vinde abecedarul ca să meargă la teatru. Ce trăsătură arată fapta?', 'neascultarea', ['hărnicia', 'răbdarea'], 'Abecedarul era pentru școală, dar el a ales teatrul.'),
    e('Care descriere conține o comparație?', null, 'ochii ca două mure coapte', ['ochii negri', 'ochii mari'], 'Comparația folosește de obicei cuvântul ca.'),
  ];
}
