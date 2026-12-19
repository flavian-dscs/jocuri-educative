// Limba și literatura română, clasa a IV-a (varianta Completă): afișul care promovează un eveniment, pe larg –
// termenii (a promova, publicul țintă, mesajul principal, apelul la acțiune); afișul oprește, informează și convinge;
// cele trei niveluri de mărime; sloganul cu rimă; beneficiul (motivul de a veni); același eveniment, două publicuri
// (părinți și preșcolari); alegem sloganul; capcane: prea multe mesaje, promisiunea exagerată, lipsa apelului,
// publicul greșit și datele personale; aplicăm: planul pe ciornă pentru o expoziție, grila de verificare și
// evaluarea colegului, unde și când lipim afișul. Varianta De bază: cl4-afisul. Afișele și sloganurile sunt
// originale. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-afisul-complet', baza: 'cl4-afisul', titlu: 'Afișul care promovează un eveniment', icon: '📣', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-afisul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TREI = [
  { k: 'a1', e: '👀', x: 110, y: 110, m: 80 }, { k: 'a2', e: 'ℹ️', x: 312, y: 110, m: 80 }, { k: 'a3', e: '💡', x: 514, y: 110, m: 80 },
  { k: 'b1', w: 'oprește', l: 'privirea trecătorului', box: true, bg: '#fde68a', m: 24, x: 110, y: 240 },
  { k: 'b2', w: 'informează', l: 'ce, când, unde', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 240 },
  { k: 'b3', w: 'convinge', l: 'de ce merită să vii', box: true, bg: '#bbf7d0', m: 24, x: 514, y: 240 },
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
const lum = (lista, chei) => cu(lista, chei, { lumina: true });
const NIVELE = [
  ...AFIS,
  { k: 'n1', w: '1', box: true, bg: '#ef4444', c: '#ffffff', m: 14, x: 565, y: 38 },
  { k: 'n2', w: '2', box: true, bg: '#f59e0b', c: '#ffffff', m: 14, x: 605, y: 132 },
  { k: 'n3', w: '3', box: true, bg: '#64748b', c: '#ffffff', m: 14, x: 108, y: 302 },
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
const SLOGANURI = [
  { k: 'tea', e: '🎭', x: 312, y: 70, m: 80 },
  ...coloanaCuv([
    ['s1', 'Râzi, aplaudă, visează!'],
    ['s2', 'Teatrul este o artă veche.'],
    ['s3', 'Sala are o sută de scaune.'],
  ], 170, { m: 22, bg: '#f1f5f9' }, 70),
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
const GRILA = [
  { k: 'gt', w: 'Grila de verificare', box: true, bg: '#fde68a', m: 22, x: 312, y: 40 },
  ...coloanaCuv([
    ['g1', 'Se vede titlul de la trei pași?'],
    ['g2', 'Am scris ce, când și unde?'],
    ['g3', 'Spun de ce merită să vii?'],
    ['g4', 'Am un apel la acțiune?'],
    ['g5', 'Tot ce scrie este adevărat?'],
  ], 105, { m: 19, bg: '#e0f2fe' }, 60),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg cum facem un afiș care promovează un eveniment din școală. Un afiș bun e ca un vânzător tăcut: vorbește singur cu fiecare trecător.', s: { obiecte: [{ k: 'meg', e: '📣', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și cum vorbește un afiș, dacă nu are voce?' },
  { c: 'B', poza: 'arata', t: 'Prin cuvinte, culori și desen. Trecătorul îi dă doar câteva clipe. În acest timp, afișul trebuie să-i oprească privirea, să-l informeze și să-l convingă.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Iată termenii lecției. A promova înseamnă a face cunoscut și dorit. Publicul țintă sunt cei cărora le scriem. Mesajul principal este ideea care se ține minte. Apelul la acțiune spune ce să facă cititorul.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Ce este publicul țintă?', rostit: null, var: ['cei cărora le scriem afișul', 'cei care desenează afișul', 'toți oamenii din oraș'], corect: 'cei cărora le scriem afișul', bine: 'Corect! Afișul nu e pentru toată lumea deodată, ci pentru cei pe care vrem să-i aducem la eveniment.', rau: 'Publicul țintă sunt cei cărora le scriem: cei pe care vrem să-i aducem la eveniment.' }, s: { obiecte: lum(TERMENI, 'm2') } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată afișul pentru Târgul de toamnă al școlii. Elevii vând legume din grădina școlii, dulcețuri și jucării făcute de ei. Cu banii strânși cumpără căsuțe pentru păsări, pentru curtea școlii.', s: { obiecte: AFIS } },
  { c: 'B', poza: 'arata', t: 'Afișul are trei niveluri de mărime. Cel mai mare: titlul și desenul, care se văd de departe. Mijlociu: sloganul și informațiile. Cel mai mic: organizatorul. Așa, ochiul știe ce să citească întâi.', s: { obiecte: lum(NIVELE, ['n1', 'n2', 'n3']) } },
  { c: 'B', q: { text: 'Ce scriem cu literele cele mai mici?', rostit: null, var: ['organizatorul', 'titlul', 'sloganul'], corect: 'organizatorul', bine: 'Bravo! Organizatorul e util, dar nu e primul lucru pe care îl caută trecătorul. De aceea stă pe nivelul trei.', rau: 'Titlul e cel mai mare, iar sloganul e mijlociu. Organizatorul stă jos, cu literele cele mai mici.' }, s: { obiecte: lum(AFIS, 'org') } },
  { c: 'B', poza: 'arata', t: 'Mesajul principal este o singură idee: cumpără ceva bun și ajută păsările. Tot afișul lucrează pentru ea. Titlul, desenul și sloganul spun, fiecare în felul lui, același lucru.', s: { obiecte: lum(AFIS, ['tit', 'des', 'slo']) } },
  { c: 'B', poza: 'arata', t: 'Sloganul se ține minte ușor, pentru că are rimă: Ia un dovleac, ajuți o pasăre din copac! Dovleac și copac sună la fel la sfârșit. Alte sloganuri pun o întrebare sau repetă un cuvânt.', s: { obiecte: lum(AFIS, 'slo') } },
  { c: 'B', q: { text: 'Ce face sloganul târgului ușor de ținut minte?', rostit: null, var: ['rima dintre dovleac și copac', 'lungimea lui', 'literele lui mici'], corect: 'rima dintre dovleac și copac', bine: 'Corect! Rima face sloganul să sune ca o poezie scurtă, iar ce sună frumos se ține minte.', rau: 'Ascultă sfârșitul cuvintelor: dovleac, copac. Rima face sloganul ușor de ținut minte.' } },
  { c: 'B', poza: 'arata', t: 'Informațiile esențiale stau pe rânduri scurte: data, ora, locul, ce găsești și cât costă. Rândul despre căsuțele pentru păsări este beneficiul: motivul pentru care merită să vii.', s: { obiecte: lum(AFIS, ['cand', 'unde', 'ce', 'pret', 'ben']) } },
  { c: 'B', poza: 'arata', t: 'Jos stă apelul la acțiune: Vino cu familia și adu o sacoșă! Verbele vino și adu îi spun cititorului exact ce să facă. Un apel bun este scurt și începe adesea cu un verb.', s: { obiecte: lum(AFIS, 'apel') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Același târg, alt public. Afișul de până acum e pentru părinți și bunici. Acum facem unul pentru copiii de la grădinița de lângă școală. Ce schimbăm?' },
  { c: 'C', poza: 'gandeste', t: 'Punem desene mari, cu păsări și dovleci, și foarte puține cuvinte. Și poate o întrebare: Vrei să ajuți păsările?' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Cei mici abia învață să citească, deci desenul spune aproape tot. Data rămâne jos, mai mică, pentru adulții care îi aduc.', s: { obiecte: DOUA_PUBLICURI } },
  { c: 'B', q: { text: 'De ce afișul pentru preșcolari are mai multe desene decât cuvinte?', rostit: null, var: ['abia învață să citească', 'desenele sunt mai ieftine', 'așa e moda'], corect: 'abia învață să citească', bine: 'Bravo! Ai ținut seama de publicul țintă. Afișul se potrivește cu cei care îl citesc.', rau: 'Gândește-te la publicul țintă: preșcolarii abia învață să citească, așa că desenul le vorbește mai bine.' }, s: { obiecte: lum(DOUA_PUBLICURI, ['pg', 'ph']) } },
  { c: 'B', poza: 'arata', t: 'Acum alegi tu sloganul pentru o seară de teatru a clasei. Iată trei propoziții. Doar una este slogan, celelalte doar informează.', s: { obiecte: SLOGANURI } },
  { c: 'B', q: { text: 'Care slogan e potrivit pentru seara de teatru?', rostit: null, var: ['Râzi, aplaudă, visează!', 'Teatrul este o artă veche.', 'Sala are o sută de scaune.'], corect: 'Râzi, aplaudă, visează!', bine: 'Corect! Trei verbe scurte, care îndeamnă și promit o seară frumoasă. Celelalte sunt informații, nu sloganuri.', rau: 'Sloganul e scurt și îndeamnă: Râzi, aplaudă, visează! Celelalte două doar dau informații.' }, s: { obiecte: lum(SLOGANURI, 's1') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: prea multe mesaje pe același afiș. Dacă anunți și târgul, și concursul, și ședința cu părinții, cititorul nu mai ține minte nimic. Regula: un afiș, un eveniment.', s: { obiecte: INCARCAT } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: promisiunea exagerată. Cel mai mare târg din lume sau totul e gratis sună bine, dar nu e adevărat. Cine a fost păcălit o dată nu mai crede afișele noastre.', s: { obiecte: AFIS } },
  { c: 'B', q: { text: 'Care rând promovează cinstit târgul?', rostit: null, var: ['Dulcețuri făcute de elevi', 'Cel mai mare târg din lume', 'Toate produsele sunt gratis'], corect: 'Dulcețuri făcute de elevi', bine: 'Bravo! Spune un fapt adevărat și atrăgător. Celelalte două sunt promisiuni exagerate.', rau: 'Târgul nu e cel mai mare din lume, iar produsele nu sunt gratis. Cinstit este: Dulcețuri făcute de elevi.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: lipsește apelul la acțiune. Cititorul e convins, dar nu știe ce să facă: să se înscrie, să vină, să aducă ceva? Îi spunem clar, cu un verb.', s: { obiecte: SAH } },
  { c: 'B', q: { text: 'Afișul spune doar: Concurs de șah, sala 5, ora 12:00. Ce îi lipsește ca să convingă?', rostit: 'Afișul spune doar: Concurs de șah, sala cinci, ora douăsprezece. Ce îi lipsește ca să convingă?', var: ['motivul și apelul la acțiune', 'titlul', 'locul'], corect: 'motivul și apelul la acțiune', bine: 'Corect! Are titlu, loc și oră. Lipsește de ce să vii, de exemplu diplome, și ce să faci: Înscrie-te până joi!', rau: 'Concurs de șah este titlul, iar sala cinci este locul. Lipsesc motivul și apelul la acțiune.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: publicul greșit. Un afiș pentru cei mici, plin de rânduri scrise mărunt, nu-l citește nimeni. Și, ca întotdeauna, nu scriem date personale: nici telefonul, nici adresa unui copil.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum faci tu un afiș. Clasa ta organizează o expoziție de machete din materiale reciclate. Întâi facem planul pe ciornă, răspunzând pe scurt la șase întrebări.', s: { obiecte: PLAN } },
  { c: 'C', poza: 'gandeste', t: 'Pentru colegii din școală și pentru părinți. Titlul: Orașul din cutii! Iar sloganul: Ce arunci azi, construiești mâine!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Titlul trezește curiozitatea, iar sloganul are un mesaj: lucrurile vechi pot deveni ceva nou. Mai adăugăm data, locul, motivul și apelul: Vino să votezi macheta preferată!', s: { obiecte: lum(PLAN, ['q1', 'q6']) } },
  { c: 'B', poza: 'arata', t: 'Înainte să-l lipești, verifici afișul cu o grilă și îl arăți unui coleg. Colegul răspunde cinstit, cu da sau nu, la fiecare întrebare. Unde a spus nu, mai lucrezi.', s: { obiecte: GRILA } },
  { c: 'B', q: { text: 'Colegul a răspuns nu la întrebarea despre apelul la acțiune. Ce adaugi?', rostit: null, var: ['Vino să votezi!', 'Sala de sport', 'Clasa a IV-a'], corect: 'Vino să votezi!', bine: 'Bravo! Ai adăugat un îndemn cu un verb. Acum cititorul știe exact ce să facă.', rau: 'Apelul la acțiune începe cu un verb și spune ce să facă cititorul: Vino să votezi!' }, s: { obiecte: lum(GRILA, 'g4') } },
  { c: 'B', poza: 'arata', t: 'La final, lipim afișul, cu voie, acolo unde trece publicul lui: la intrare sau la avizier. Îl punem cu o săptămână înainte și îl dăm jos după eveniment.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum faci un afiș care promovează.', s: { obiecte: [], card: { titlu: '⭐ Afișul care promovează', randuri: ['Aleg publicul țintă: pentru cine scriu?', 'Un singur mesaj principal, ușor de ținut minte.', 'Titlu mare, slogan scurt, informații esențiale.', 'Motivul de a veni și un apel la acțiune.', 'Spun adevărul, fără date personale.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Afișul care promovează are publicul lui, un mesaj principal, motivul de a veni și un apel la acțiune.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce înseamnă a promova un eveniment?', null, 'a-l face cunoscut și dorit', ['a-l amâna', 'a-l ține secret']),
    b('Ce scriem cel mai mare pe afiș?', null, 'titlul', ['organizatorul', 'ora'], 'Titlul se vede primul, chiar și de departe.'),
    b('Care este un apel la acțiune?', null, 'Înscrie-te până vineri!', ['Sala festivă', 'Clasa a IV-a A'], 'Apelul la acțiune începe de obicei cu un verb.'),
    // mediu
    e('Ce este publicul țintă?', null, 'cei cărora le scriem', ['cei care tipăresc afișul', 'prețul biletului']),
    e('Care slogan are rimă?', null, 'Vino la carte, ajungi departe!', ['Vino la bibliotecă!', 'Cărțile sunt utile.'], 'Rima: cuvinte care sună la fel la sfârșit, ca în carte și departe.'),
    e('Care rând este o promisiune exagerată?', null, 'Cel mai bun concert din univers!', ['Concert de colinde', 'Intrarea este liberă'], 'Afișul spune adevărul și promite doar ce oferă.'),
    // de gândire
    e('Pe un afiș sunt anunțate un târg, un concurs și o ședință. Ce capcană este?', null, 'prea multe mesaje', ['lipsa titlului', 'culori prea vii'], 'Regula: un afiș, un eveniment.'),
    e('Pe un afiș scrie doar: Teatru, sala festivă, ora 17:00. Ce adaugi ca să convingi?', 'Pe un afiș scrie doar: Teatru, sala festivă, ora șaptesprezece. Ce adaugi ca să convingi?', 'motivul și un apel', ['numele tuturor actorilor', 'numărul de scaune'], 'Afișul care convinge spune de ce merită să vii și ce să faci.'),
  ];
}
