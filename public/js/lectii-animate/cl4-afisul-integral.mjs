// Limba și literatura română, clasa a IV-a (varianta Integrală): afișul care promovează un eveniment – toată lecția,
// spusă concis. Ce știm deja: afișul anunță un eveniment (ce, când, unde, cine organizează); afișul și invitația.
// Afișul care promovează: a promova, publicul țintă, mesajul principal, apelul la acțiune; oprește, informează,
// convinge. Părțile afișului: titlul, imaginea, culorile și contrastul, sloganul, informațiile esențiale, beneficiul,
// apelul la acțiune, organizatorul; cele trei niveluri de mărime. Sloganul (scurt, cu rimă, întrebare sau repetare) și
// apelul (începe cu un verb). Același eveniment, alt public. Capcane: prea multe mesaje, promisiunea exagerată, lipsa
// apelului, scrisul mărunt, datele personale. Aplicăm: etapele (planul pe ciornă, schița, scrierea, verificarea cu
// grila, lipirea cu voie, unde trece publicul). Programa: „Textul: afiș”; CS 4.5. Afișele și sloganurile sunt
// originale. Variantele De bază și Completă: cl4-afisul(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-afisul-integral', baza: 'cl4-afisul', titlu: 'Afișul care promovează un eveniment', icon: '📣', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-afisul'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Afișul care promovează', 'Părțile afișului', 'Sloganul și apelul la acțiune', 'Pentru cine scriem', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const lum = (lista, chei) => cu(lista, chei, { lumina: true });
const TREI = [
  { k: 'a1', e: '👀', x: 110, y: 110, m: 80 }, { k: 'a2', e: 'ℹ️', x: 312, y: 110, m: 80 }, { k: 'a3', e: '💡', x: 514, y: 110, m: 80 },
  { k: 'b1', w: 'oprește', l: 'privirea trecătorului', box: true, bg: '#fde68a', m: 24, x: 110, y: 240 },
  { k: 'b2', w: 'informează', l: 'ce, când, unde', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 240 },
  { k: 'b3', w: 'convinge', l: 'de ce merită să vii', box: true, bg: '#bbf7d0', m: 24, x: 514, y: 240 },
];
const STIM = [
  { k: 'se', e: '📋', x: 312, y: 70, m: 80 },
  ...coloanaCuv([
    ['s1', '❓ Ce se întâmplă?'],
    ['s2', '🕒 Când? (data și ora)'],
    ['s3', '📍 Unde?'],
    ['s4', '👥 Cine organizează?'],
  ], 150, { m: 22, bg: '#e0f2fe' }, 55),
];
const AFIS_INV = [
  { k: 'ae', e: '📢', x: 160, y: 90, m: 80 },
  { k: 'ai', e: '💌', x: 464, y: 90, m: 80 },
  { k: 'v1', w: 'Afișul: pentru oricine trece', box: true, bg: '#fde68a', m: 19, x: 160, y: 210 },
  { k: 'v2', w: 'Invitația: pentru cei aleși', box: true, bg: '#bbf7d0', m: 19, x: 464, y: 210 },
  { k: 'v3', w: 'lipit la vedere, fără adresare', box: true, bg: '#fde68a', m: 17, x: 160, y: 280 },
  { k: 'v4', w: 'dată în mână: „Dragă Ema,”', box: true, bg: '#bbf7d0', m: 17, x: 464, y: 280 },
];
const TERMENI = coloanaCuv([
  ['m1', 'a promova: a face cunoscut și dorit'],
  ['m2', 'publicul țintă: cei cărora le scriem'],
  ['m3', 'mesajul principal: ideea care se ține minte'],
  ['m4', 'apelul la acțiune: ce să facă cititorul'],
], 80, { m: 20, bg: '#e0f2fe' }, 76);
const inf = (k, w, y, bg) => ({ k, w, box: true, m: 16, x: 400, y, ...(bg ? { bg } : {}) });
const AFIS = [
  { k: 'tit', w: 'TÂRGUL DE TOAMNĂ', box: true, bg: '#fdba74', m: 32, x: 312, y: 38 },
  { k: 'slo', w: 'Ia un dovleac, ajuți o pasăre din copac!', m: 19, c: '#fde68a', x: 312, y: 86 },
  { k: 'des', e: '🎃🍯🐦', x: 108, y: 210, m: 52 },
  inf('cand', 'Când: 10 octombrie, de la ora 10:00', 132),
  inf('unde', 'Unde: curtea școlii', 172),
  inf('ce', 'Legume, dulcețuri și jucării făcute de elevi', 212),
  inf('pret', 'Prețuri mici, de la 2 lei', 252),
  inf('ben', 'Banii cumpără căsuțe pentru păsări', 292, '#bbf7d0'),
  { k: 'apel', w: 'Vino cu familia și adu o sacoșă!', box: true, bg: '#fecaca', m: 19, x: 400, y: 340 },
  { k: 'org', w: 'Organizator: clasa a IV-a A', box: true, m: 12, x: 108, y: 330 },
];
const NIVELE = [
  ...AFIS,
  { k: 'n1', w: '1', box: true, bg: '#ef4444', c: '#ffffff', m: 14, x: 565, y: 38 },
  { k: 'n2', w: '2', box: true, bg: '#f59e0b', c: '#ffffff', m: 14, x: 605, y: 132 },
  { k: 'n3', w: '3', box: true, bg: '#64748b', c: '#ffffff', m: 14, x: 108, y: 302 },
];
const CULORI = [
  { k: 'k1', w: 'TÂRG', box: true, bg: '#fdba74', c: '#111827', m: 40, x: 170, y: 110 },
  { k: 'k2', w: 'TÂRG', box: true, bg: '#fef9c3', c: '#fde68a', m: 40, x: 454, y: 110 },
  { k: 'k3', w: 'se vede de departe', box: true, bg: '#bbf7d0', m: 18, x: 170, y: 210 },
  { k: 'k4', w: 'abia se vede', box: true, bg: '#fecaca', m: 18, x: 454, y: 210 },
  { k: 'k5', w: 'Culori puține, care se deosebesc bine', box: true, bg: '#e0f2fe', m: 20, x: 312, y: 310 },
];
const SLOGANE = coloanaCuv([
  ['g1', 'cu rimă: Vino la carte, ajungi departe!'],
  ['g2', 'cu întrebare: Îți plac poveștile cu dragoni?'],
  ['g3', 'cu repetare: Citește, crește, citește!'],
], 110, { m: 20, bg: '#fef9c3' }, 80);
const SLOGANURI = [
  { k: 'tea', e: '🎭', x: 312, y: 70, m: 80 },
  ...coloanaCuv([
    ['s1', 'Râzi, aplaudă, visează!'],
    ['s2', 'Teatrul este o artă veche.'],
    ['s3', 'Sala are o sută de scaune.'],
  ], 170, { m: 22, bg: '#f1f5f9' }, 70),
];
const mic = (k, w, x, y, m = 12, bg) => ({ k, w, box: true, m, x, y, ...(bg ? { bg } : {}) });
const DOUA_PUBLICURI = [
  { k: 'pt1', w: 'TÂRGUL DE TOAMNĂ', box: true, bg: '#fdba74', m: 18, x: 160, y: 50 },
  mic('pa', '10 octombrie, ora 10:00, curtea școlii', 160, 105),
  mic('pb', 'Dulcețuri, legume, jucării', 160, 140),
  mic('pc', 'Banii cumpără căsuțe pentru păsări', 160, 175, 12, '#bbf7d0'),
  mic('pd', 'Vino cu familia!', 160, 210, 14, '#fecaca'),
  { k: 'pe', e: '🎃🍯', x: 160, y: 265, m: 40 },
  { k: 'pf', w: 'pentru părinți', box: true, bg: '#e0f2fe', m: 18, x: 160, y: 350 },
  { k: 'pt2', w: 'TÂRGUL DE TOAMNĂ', box: true, bg: '#fdba74', m: 18, x: 464, y: 50 },
  { k: 'pg', e: '🐦🏠🎃', x: 464, y: 145, m: 64 },
  mic('ph', 'Vrei să ajuți păsările?', 464, 230, 20, '#fde68a'),
  mic('pi', '10 octombrie, ora 10:00', 464, 280, 11),
  { k: 'pj', w: 'pentru cei mici', box: true, bg: '#e0f2fe', m: 18, x: 464, y: 350 },
];
const INCARCAT = [
  { k: 'x1', w: 'TÂRG!', box: true, bg: '#f472b6', m: 26, x: 110, y: 60 },
  { k: 'x2', w: 'CONCURS DE DESEN!!!', box: true, bg: '#facc15', m: 22, x: 400, y: 50 },
  { k: 'x3', w: 'Ședința cu părinții, joi', box: true, bg: '#a5f3fc', m: 20, x: 200, y: 130 },
  { k: 'x4', w: 'Adunăm și maculatură!', box: true, bg: '#86efac', m: 20, x: 460, y: 120 },
  { k: 'x5', w: 'Vineri, sâmbătă sau luni?', box: true, bg: '#fdba74', m: 18, x: 150, y: 200 },
  { k: 'x6', w: 'Sala 4, sala 7, curtea', box: true, bg: '#c4b5fd', m: 18, x: 460, y: 195 },
  { k: 'x7', e: '😵', x: 312, y: 300, m: 80 },
];
const SAH = [
  { k: 'sah', e: '♟️', x: 312, y: 90, m: 90 },
  { k: 'sw', w: 'Concurs de șah', box: true, bg: '#e5e7eb', m: 28, x: 312, y: 210 },
  { k: 'sw2', w: 'Sala 5, ora 12:00', box: true, m: 22, x: 312, y: 280 },
];
const PLAN = [
  { k: 'pl', w: 'Planul afișului, pe ciornă', box: true, bg: '#fde68a', m: 22, x: 312, y: 40 },
  ...coloanaCuv([['q1', 'Pentru cine?'], ['q2', 'Ce eveniment?'], ['q3', 'Când și unde?']], 120, { m: 22, bg: '#f1f5f9' }, 80, 170),
  ...coloanaCuv([['q4', 'De ce să vină?'], ['q5', 'Ce să facă?'], ['q6', 'Ce slogan?']], 120, { m: 22, bg: '#f1f5f9' }, 80, 454),
  { k: 'mac', e: '📦🏙️', x: 312, y: 350, m: 50 },
];
const SCHITA = [
  { k: 'h0', w: 'Schița: unde așez fiecare parte', x: 312, y: 25, m: 20, c: '#fde68a' },
  { k: 'h1', w: 'sus: titlul și sloganul', box: true, bg: '#fdba74', m: 20, x: 312, y: 80 },
  { k: 'h2', w: 'imaginea', box: true, bg: '#bfdbfe', m: 20, x: 150, y: 190 },
  { k: 'h3', w: 'ce, când, unde, de ce', box: true, bg: '#f1f5f9', m: 18, x: 440, y: 190 },
  { k: 'h4', w: 'jos: apelul la acțiune', box: true, bg: '#fecaca', m: 20, x: 312, y: 290 },
  { k: 'h5', w: 'organizatorul, mic', box: true, m: 13, x: 312, y: 345 },
];
const GRILA = [
  { k: 'gt', w: 'Grila de verificare', box: true, bg: '#fde68a', m: 22, x: 312, y: 40 },
  ...coloanaCuv([
    ['g1', 'Se vede titlul de la trei pași?'],
    ['g2', 'Am scris ce, când și unde?'],
    ['g3', 'Spun de ce merită să vii?'],
    ['g4', 'Am un apel la acțiune?'],
    ['g5', 'Tot ce scrie este adevărat și scris corect?'],
  ], 105, { m: 19, bg: '#e0f2fe' }, 60),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre afișul care promovează un eveniment din școală: ce părți are, cum convinge și cum îl facem pas cu pas.', s: { obiecte: [{ k: 'meg', e: '📣', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și cum vorbește un afiș, dacă nu are voce?' },
  { c: 'B', poza: 'arata', t: 'Prin cuvinte, culori și desen. Trecătorul îi dă doar câteva clipe. În acest timp, afișul trebuie să-i oprească privirea, să-l informeze și să-l convingă.', s: { obiecte: TREI } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja că afișul este un text lipit la vedere, care anunță un eveniment. El răspunde la câteva întrebări: ce se întâmplă, când, unde și cine organizează.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Ce informații nu pot lipsi de pe un afiș?', var: ['ce, când și unde', 'numele tuturor elevilor', 'vremea de ieri'], corect: 'ce, când și unde', bine: 'Corect! Fără ele, cititorul nu știe la ce să vină, nici când, nici unde.', rau: 'Afișul spune mereu ce se întâmplă, când și unde. Fără ele, nimeni nu poate veni.' }, s: { obiecte: lum(STIM, ['s1', 's2', 's3']) } },
  { c: 'B', poza: 'arata', t: 'Nu confunda afișul cu invitația. Afișul se adresează oricui trece pe lângă el și nu are adresare. Invitația se dă unor persoane anume și începe cu Dragă sau Dragi.', s: { obiecte: AFIS_INV } },
  { c: 'B', q: { text: 'Care text se adresează oricui îl citește?', var: ['afișul', 'invitația', 'scrisoarea'], corect: 'afișul', bine: 'Bravo! Afișul e lipit la vedere, pentru toți cei care trec.', rau: 'Invitația și scrisoarea au o persoană anume. Afișul se adresează oricui trece pe lângă el.' }, s: { obiecte: lum(AFIS_INV, 'v1') } },

  // Afișul care promovează
  { cap: 2, c: 'B', poza: 'arata', t: 'Azi facem un pas mai departe: afișul care promovează. A promova înseamnă a face cunoscut și dorit. Mai învățăm trei termeni: publicul țintă, mesajul principal și apelul la acțiune.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Ce este publicul țintă?', var: ['cei cărora le scriem afișul', 'cei care desenează afișul', 'toți oamenii din oraș'], corect: 'cei cărora le scriem afișul', bine: 'Corect! Afișul e pentru cei pe care vrem să-i aducem la eveniment.', rau: 'Publicul țintă sunt cei cărora le scriem: cei pe care vrem să-i aducem la eveniment.' }, s: { obiecte: lum(TERMENI, 'm2') } },
  { c: 'B', q: { text: 'Ce înseamnă a promova un eveniment?', var: ['a-l face cunoscut și dorit', 'a-l amâna', 'a-l ține secret'], corect: 'a-l face cunoscut și dorit', bine: 'Bravo! Afișul care promovează nu doar anunță, ci și convinge.', rau: 'A promova înseamnă a face un eveniment cunoscut și a-i face pe oameni să vrea să vină.' }, s: { obiecte: lum(TERMENI, 'm1') } },

  // Părțile afișului
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată afișul pentru Târgul de toamnă al școlii. Elevii vând legume, dulcețuri și jucării făcute de ei. Cu banii strânși cumpără căsuțe pentru păsări.', s: { obiecte: AFIS } },
  { c: 'B', poza: 'arata', t: 'Afișul are trei niveluri de mărime. Cel mai mare: titlul și desenul, care se văd de departe. Mijlociu: sloganul și informațiile. Cel mai mic: organizatorul. Așa, ochiul știe ce să citească întâi.', s: { obiecte: lum(NIVELE, ['n1', 'n2', 'n3']) } },
  { c: 'B', q: { text: 'Ce scriem cu literele cele mai mici?', var: ['organizatorul', 'titlul', 'sloganul'], corect: 'organizatorul', bine: 'Bravo! Organizatorul e util, dar nu e primul lucru căutat de trecător.', rau: 'Titlul e cel mai mare, iar sloganul e mijlociu. Organizatorul stă jos, cu literele cele mai mici.' }, s: { obiecte: lum(AFIS, 'org') } },
  { c: 'B', poza: 'arata', t: 'Imaginea arată dintr-o privire despre ce e vorba: dovleci, dulceață, păsări. Culorile sunt puține și se deosebesc bine. Literele închise pe fond deschis se văd de departe.', s: { obiecte: CULORI } },
  { c: 'B', q: { text: 'De ce alegem culori care se deosebesc bine?', var: ['ca scrisul să se vadă de departe', 'ca afișul să fie mai scump', 'ca să folosim toate culorile'], corect: 'ca scrisul să se vadă de departe', bine: 'Corect! Un titlu galben pe fond galben nu-l vede nimeni.', rau: 'Dacă literele și fondul au culori apropiate, scrisul abia se vede. De aceea alegem culori care se deosebesc bine.' }, s: { obiecte: lum(CULORI, ['k1', 'k2']) } },
  { c: 'B', poza: 'arata', t: 'Mesajul principal este o singură idee: cumpără ceva bun și ajută păsările. Titlul, desenul și sloganul spun, fiecare în felul lui, același lucru.', s: { obiecte: lum(AFIS, ['tit', 'des', 'slo']) } },
  { c: 'B', poza: 'arata', t: 'Informațiile esențiale stau pe rânduri scurte: data, ora, locul, ce găsești și cât costă. Rândul despre căsuțele pentru păsări este beneficiul: motivul pentru care merită să vii.', s: { obiecte: lum(AFIS, ['cand', 'unde', 'ce', 'pret', 'ben']) } },
  { c: 'B', q: { text: 'Care rând spune de ce merită să vii la târg?', var: ['Banii cumpără căsuțe pentru păsări', 'Unde: curtea școlii', 'Organizator: clasa a IV-a A'], corect: 'Banii cumpără căsuțe pentru păsări', bine: 'Bravo! Acesta este beneficiul, motivul de a veni.', rau: 'Locul și organizatorul doar informează. Motivul de a veni este: banii cumpără căsuțe pentru păsări.' }, s: { obiecte: lum(AFIS, 'ben') } },

  // Sloganul și apelul la acțiune
  { cap: 4, c: 'B', poza: 'arata', t: 'Sloganul este o propoziție scurtă, ușor de ținut minte. Al nostru are rimă: Ia un dovleac, ajuți o pasăre din copac! Alte sloganuri pun o întrebare sau repetă un cuvânt.', s: { obiecte: SLOGANE } },
  { c: 'B', q: { text: 'Ce face sloganul târgului ușor de ținut minte?', var: ['rima dintre dovleac și copac', 'lungimea lui', 'literele lui mici'], corect: 'rima dintre dovleac și copac', bine: 'Corect! Ce sună ca o poezie scurtă se ține minte ușor.', rau: 'Ascultă sfârșitul cuvintelor: dovleac, copac. Rima face sloganul ușor de ținut minte.' }, s: { obiecte: lum(AFIS, 'slo') } },
  { c: 'B', poza: 'arata', t: 'Jos stă apelul la acțiune: Vino cu familia și adu o sacoșă! Verbele vino și adu îi spun cititorului exact ce să facă. Un apel bun este scurt și începe adesea cu un verb.', s: { obiecte: lum(AFIS, 'apel') } },
  { c: 'B', q: { text: 'Care este un apel la acțiune?', var: ['Înscrie-te până vineri!', 'Sala festivă', 'Clasa a IV-a A'], corect: 'Înscrie-te până vineri!', bine: 'Bravo! Începe cu un verb și spune exact ce să faci.', rau: 'Apelul la acțiune spune ce să faci și începe de obicei cu un verb: Înscrie-te până vineri!' } },
  { c: 'B', poza: 'arata', t: 'Acum alegi tu sloganul pentru o seară de teatru a clasei. Doar una dintre propoziții este slogan; celelalte doar informează.', s: { obiecte: SLOGANURI } },
  { c: 'B', q: { text: 'Care slogan e potrivit pentru seara de teatru?', var: ['Râzi, aplaudă, visează!', 'Teatrul este o artă veche.', 'Sala are o sută de scaune.'], corect: 'Râzi, aplaudă, visează!', bine: 'Corect! Trei verbe scurte, care îndeamnă și promit o seară frumoasă.', rau: 'Sloganul e scurt și îndeamnă: Râzi, aplaudă, visează! Celelalte doar dau informații.' }, s: { obiecte: lum(SLOGANURI, 's1') } },

  // Pentru cine scriem
  { cap: 5, c: 'B', poza: 'arata', t: 'Același târg, alt public. Afișul de până acum e pentru părinți și bunici. Acum facem unul pentru copiii de la grădinița de lângă școală. Ce schimbăm?' },
  { c: 'C', poza: 'gandeste', t: 'Punem desene mari, cu păsări și dovleci, și foarte puține cuvinte. Și o întrebare: Vrei să ajuți păsările?' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Cei mici abia învață să citească, deci desenul spune aproape tot. Data rămâne jos, mai mică, pentru adulții care îi aduc.', s: { obiecte: DOUA_PUBLICURI } },
  { c: 'B', q: { text: 'De ce afișul pentru preșcolari are mai multe desene decât cuvinte?', var: ['abia învață să citească', 'desenele sunt mai ieftine', 'așa e moda'], corect: 'abia învață să citească', bine: 'Bravo! Afișul se potrivește cu publicul lui țintă.', rau: 'Gândește-te la publicul țintă: preșcolarii abia învață să citească, așa că desenul le vorbește mai bine.' }, s: { obiecte: lum(DOUA_PUBLICURI, ['pg', 'ph']) } },

  // Capcane
  { cap: 6, c: 'B', poza: 'gandeste', t: 'Prima capcană: prea multe mesaje pe același afiș. Dacă anunți și târgul, și concursul, și ședința, cititorul nu mai ține minte nimic. Regula: un afiș, un eveniment.', s: { obiecte: INCARCAT } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: promisiunea exagerată. Cel mai mare târg din lume sună bine, dar nu e adevărat. Cine a fost păcălit o dată nu mai crede afișele noastre.', s: { obiecte: AFIS } },
  { c: 'B', q: { text: 'Care rând promovează cinstit târgul?', var: ['Dulcețuri făcute de elevi', 'Cel mai mare târg din lume', 'Toate produsele sunt gratis'], corect: 'Dulcețuri făcute de elevi', bine: 'Bravo! Spune un fapt adevărat și atrăgător.', rau: 'Târgul nu e cel mai mare din lume, iar produsele nu sunt gratis. Cinstit este: Dulcețuri făcute de elevi.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: lipsește apelul la acțiune sau chiar motivul. Cititorul nu știe de ce să vină și ce să facă: să se înscrie, să vină, să aducă ceva?', s: { obiecte: SAH } },
  { c: 'B', q: { text: 'Afișul spune doar: Concurs de șah, sala 5, ora 12:00. Ce îi lipsește ca să convingă?', rostit: 'Afișul spune doar: Concurs de șah, sala cinci, ora douăsprezece. Ce îi lipsește ca să convingă?', var: ['motivul și apelul la acțiune', 'titlul', 'locul'], corect: 'motivul și apelul la acțiune', bine: 'Corect! Lipsesc de ce să vii, de exemplu diplome, și ce să faci: Înscrie-te până joi!', rau: 'Concurs de șah este titlul, iar sala cinci este locul. Lipsesc motivul și apelul la acțiune.' } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: scrisul mărunt și înghesuit, pe care nu-l citește nimeni din mers. Și, ca întotdeauna, pe afiș nu scriem date personale: nici telefonul, nici adresa unui copil.' },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum faci tu un afiș, pas cu pas. Clasa ta organizează o expoziție de machete din materiale reciclate. Primul pas: planul pe ciornă, cu răspunsuri scurte la șase întrebări.', s: { obiecte: PLAN } },
  { c: 'C', poza: 'gandeste', t: 'Pentru colegii din școală și pentru părinți. Titlul: Orașul din cutii! Sloganul: Ce arunci azi, construiești mâine!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Mai adăugăm data, locul, motivul și apelul: Vino să votezi macheta preferată!', s: { obiecte: lum(PLAN, ['q1', 'q6']) } },
  { c: 'B', poza: 'arata', t: 'Al doilea pas: schița. Hotărăști unde stă fiecare parte. Sus, titlul și sloganul. La mijloc, imaginea și informațiile. Jos, apelul la acțiune și, mic, organizatorul.', s: { obiecte: SCHITA } },
  { c: 'B', q: { text: 'Unde așezi de obicei apelul la acțiune?', var: ['jos, la final', 'sus, înaintea titlului', 'nicăieri'], corect: 'jos, la final', bine: 'Corect! Cititorul află întâi ce și de ce, iar la final ce să facă.', rau: 'Sus stă titlul. Apelul vine la final, jos, după ce cititorul a fost convins.' }, s: { obiecte: lum(SCHITA, 'h4') } },
  { c: 'B', poza: 'arata', t: 'Al treilea pas: scrii și desenezi afișul. Al patrulea: îl verifici cu o grilă și îl arăți unui coleg. Colegul răspunde cinstit, cu da sau nu. Unde a spus nu, mai lucrezi.', s: { obiecte: GRILA } },
  { c: 'B', q: { text: 'Colegul a răspuns nu la întrebarea despre apelul la acțiune. Ce adaugi?', var: ['Vino să votezi!', 'Sala de sport', 'Clasa a IV-a'], corect: 'Vino să votezi!', bine: 'Bravo! Acum cititorul știe exact ce să facă.', rau: 'Apelul la acțiune începe cu un verb și spune ce să facă cititorul: Vino să votezi!' }, s: { obiecte: lum(GRILA, 'g4') } },
  { c: 'B', poza: 'arata', t: 'Ultimul pas: lipim afișul, cu voie, acolo unde trece publicul lui, la intrare sau la avizier. Îl punem cu câteva zile înainte și îl dăm jos după eveniment.' },
  { c: 'B', q: { text: 'Unde lipim afișul pentru expoziția școlii?', var: ['la avizierul școlii, cu voie', 'pe mașinile din parcare', 'în caietul meu'], corect: 'la avizierul școlii, cu voie', bine: 'Corect! Acolo trece publicul lui: elevii și părinții.', rau: 'Afișul stă unde îl vede publicul lui și unde avem voie: la avizierul școlii.' } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Afișul care promovează face un eveniment cunoscut și dorit: oprește, informează, convinge.', 'Aleg publicul țintă și un singur mesaj principal.', 'Titlu mare, imagine potrivită, culori care se văd bine.', 'Slogan scurt: cu rimă, cu întrebare sau cu repetare.', 'Informații esențiale: ce, când, unde, cine organizează.', 'Beneficiul: de ce merită să vii. Apelul: ce să faci, cu un verb.', 'Spun adevărul, fără date personale; lipesc afișul cu voie, unde trece publicul.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['a promova: a face cunoscut și dorit', 'publicul țintă: cei cărora le scriem', 'sloganul: o propoziție scurtă, ușor de ținut minte', 'beneficiul: ce câștigi dacă vii', 'apelul la acțiune: ce să facă cititorul'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Afișul este un text lipit la vedere, pentru oricine îl citește. Spune ce, când, unde și cine organizează.',
    'A promova înseamnă a face cunoscut și dorit. Afișul care promovează oprește privirea, informează și convinge.',
    'Înainte de toate aleg publicul țintă și un singur mesaj principal: un afiș, un eveniment.',
    'Titlul și imaginea sunt cele mai mari; sloganul și informațiile, mijlocii; organizatorul, cel mai mic.',
    'Sloganul e scurt și se ține minte ușor: cu rimă, cu întrebare sau cu repetare.',
    'Beneficiul spune de ce merită să vii; apelul la acțiune spune ce să faci și începe cu un verb.',
    'Afișul spune adevărul, nu are date personale și se lipește cu voie, unde trece publicul lui.',
  ],
  cuvinte: [
    { cuvant: 'a promova', sens: 'a face cunoscut și dorit' },
    { cuvant: 'public țintă', sens: 'cei cărora le scriem afișul' },
    { cuvant: 'mesaj principal', sens: 'ideea care trebuie ținută minte' },
    { cuvant: 'slogan', sens: 'o propoziție scurtă, ușor de ținut minte' },
    { cuvant: 'beneficiu', sens: 'ce câștigi dacă vii; motivul de a veni' },
    { cuvant: 'apel la acțiune', sens: 'îndemnul care spune ce să facă cititorul' },
  ],
  intrebari: [
    { q: 'Ce trei lucruri face un afiș care promovează?', r: 'oprește privirea, informează, convinge' },
    { q: 'Scrie un apel la acțiune pentru un concurs de desen.', r: 'de exemplu: Înscrie-te până vineri!' },
    { q: 'De ce nu punem pe afiș „Cel mai mare concurs din lume”?', r: 'pentru că nu e adevărat; afișul promite doar ce oferă' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Afișul care promovează are publicul lui, un mesaj principal, motivul de a veni și un apel la acțiune.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce înseamnă a promova un eveniment?', null, 'a-l face cunoscut și dorit', ['a-l amâna', 'a-l ține secret']),
    e('Ce scriem cel mai mare pe afiș?', null, 'titlul', ['organizatorul', 'ora'], 'Titlul se vede primul, chiar și de departe.'),
    e('Care este un apel la acțiune?', null, 'Înscrie-te până vineri!', ['Sala festivă', 'Clasa a IV-a A'], 'Apelul la acțiune începe de obicei cu un verb.'),
    e('Cui se adresează un afiș?', null, 'oricui îl citește', ['unei singure persoane', 'doar profesorului'], 'Afișul se lipește la vedere, pentru toți.'),
    // mediu
    e('Ce este publicul țintă?', null, 'cei cărora le scriem', ['cei care tipăresc afișul', 'prețul biletului']),
    e('Care slogan are rimă?', null, 'Vino la carte, ajungi departe!', ['Vino la bibliotecă!', 'Cărțile sunt utile.'], 'Rima: cuvinte care sună la fel la sfârșit, ca în carte și departe.'),
    e('Care rând este o promisiune exagerată?', null, 'Cel mai bun concert din univers!', ['Concert de colinde', 'Intrarea este liberă'], 'Afișul spune adevărul și promite doar ce oferă.'),
    e('Ce este beneficiul pe un afiș?', null, 'motivul pentru care merită să vii', ['numele organizatorului', 'culoarea fondului'], 'Beneficiul spune ce câștigi dacă vii.'),
    e('Ce faci înainte să desenezi afișul?', null, 'planul pe ciornă', ['îl lipești', 'îl dai jos'], 'Planul răspunde la întrebări: pentru cine, ce, când, unde, de ce.'),
    // de gândire
    e('Pe un afiș sunt anunțate un târg, un concurs și o ședință. Ce capcană este?', null, 'prea multe mesaje', ['lipsa titlului', 'culori prea vii'], 'Regula: un afiș, un eveniment.'),
    e('Pe un afiș scrie doar: Teatru, sala festivă, ora 17:00. Ce adaugi ca să convingi?', 'Pe un afiș scrie doar: Teatru, sala festivă, ora șaptesprezece. Ce adaugi ca să convingi?', 'motivul și un apel', ['numele tuturor actorilor', 'numărul de scaune'], 'Afișul care convinge spune de ce merită să vii și ce să faci.'),
    e('Faci un afiș pentru preșcolari. Ce alegi?', null, 'desene mari și puțin text', ['mult text scris mărunt', 'doar cifre'], 'Cei mici abia învață să citească.'),
    e('Titlul e scris cu galben deschis pe fond alb. Ce problemă are?', null, 'nu se vede de departe', ['e prea scurt', 'nu are rimă'], 'Alegem culori care se deosebesc bine.'),
  ];
}
