// Limba și literatura română, clasa a IV-a (varianta Completă): invitația, pe larg – întrebările invitatului și
// termenii (intervalul orar, punctul de întâlnire, termenul de confirmare); invitația la o zi de naștere (adresa
// completă, ce facem și ce aducem), la film (titlul, cinematograful, punctul de întâlnire, adultul însoțitor,
// biletele, termenul cu motiv), la picnic (pluralul, lista a ce aduce fiecare, planul pentru ploaie, grija pentru
// natură); verificăm o invitație cu lista de control și o îndreptăm; capcane: invitația confundată cu afișul,
// amestecul singular – plural, timpul spus vag, datele personale puse pe internet; aplicăm: invitația clasei pentru
// părinți la picnicul de sfârșit de an. Varianta De bază: cl4-invitatia. Invitațiile, numele, locurile și titlurile
// de film sunt inventate. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-invitatia-complet', baza: 'cl4-invitatia', titlu: 'Invitația: la ziua mea, la film, la picnic', icon: '🎟️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-invitatia'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const rd = (k, w, y, x = 312, m = 16, extra = {}) => ({ k, w, box: true, m, x, y, bg: '#f8fafc', ...extra });
const lum = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const EVEN = rand([['e1', '🎂', 'ziua de naștere'], ['e2', '🎬', 'filmul'], ['e3', '🧺', 'picnicul']], 170, { m: 90 });
const INTREBARI = coloanaCuv([
  ['q1', '❓ Ce eveniment? Cine mă invită?'],
  ['q2', '🕒 Când începe și când se termină?'],
  ['q3', '📍 Unde? Unde ne întâlnim?'],
  ['q4', '🎒 Ce aduc? Cum mă îmbrac?'],
  ['q5', '✉️ Până când răspund?'],
], 70, { m: 21, bg: '#e0f2fe' }, 66);
const TERMENI = coloanaCuv([
  ['t1', 'intervalul orar: de la ce oră până la ce oră'],
  ['t2', 'punctul de întâlnire: locul exact unde ne vedem'],
  ['t3', 'termenul de confirmare: ziua până la care răspundem'],
], 110, { m: 20, bg: '#fde68a' }, 90);
const ZI = [
  { k: 'ze', e: '🎂', x: 45, y: 32, m: 40 },
  rd('z1', 'Dragă Ștefan,', 35, 170, 18),
  rd('z2', 'Te invit la petrecerea de ziua mea: împlinesc 10 ani!', 75),
  rd('z3', 'Vineri, 4 aprilie, de la ora 17 la ora 20,', 113),
  rd('z4', 'acasă la mine, pe strada Merilor nr. 3, etajul 2.', 151),
  rd('z5', 'Vom face un concurs de ghicitori și vom picta tricouri.', 189, 312, 15),
  rd('z6', 'Adu un tricou alb, vechi, pe care îl putem picta.', 227),
  rd('z7', 'Spune-mi până marți dacă poți veni.', 265),
  rd('z8', 'Te aștept cu drag,', 315, 470),
  rd('z9', 'Bianca', 355, 470),
];
const FILM = [
  { k: 'fe', e: '🎬', x: 45, y: 32, m: 40 },
  rd('f1', 'Dragă Ema,', 35, 170, 18),
  rd('f2', 'Te invit la filmul de desene animate „Balena care cânta”,', 75, 312, 15),
  rd('f3', 'duminică, 6 aprilie, la ora 12, la cinematograful de lângă parc.', 113, 312, 15),
  rd('f4', 'Ne întâlnim la ora 11:30, în fața casei de bilete.', 151),
  rd('f5', 'Ne însoțește tata. El cumpără biletele.', 189),
  rd('f6', 'Filmul ține o oră și jumătate: pe la ora 14 suntem acasă.', 227, 312, 15),
  rd('f7', 'Spune-mi până miercuri, ca tata să știe câte bilete ia.', 265, 312, 15),
  rd('f8', 'Luca', 330, 470, 18),
];
const PICNIC = [
  { k: 'pe', e: '🧺', x: 45, y: 32, m: 40 },
  rd('p1', 'Dragi prieteni,', 35, 170, 18),
  rd('p2', 'Vă invit la un picnic pe malul lacului din parcul Castanilor,', 72, 312, 15),
  rd('p3', 'sâmbătă, 17 mai, de la ora 10 la ora 14.', 108),
  rd('p4', 'Ne întâlnim la poarta parcului. Vin cu noi mama și tata.', 144, 312, 15),
  rd('p5', 'Fiecare aduce: o gustare, o sticlă cu apă și o șapcă.', 180, 312, 15),
  rd('p6', 'Eu aduc pătura, frisbiul și saci pentru gunoi.', 216),
  rd('p7', 'Dacă plouă, picnicul se mută sâmbăta următoare.', 252),
  rd('p8', 'Anunțați-mă până miercuri dacă veniți.', 290),
  rd('p9', 'Rareș', 340, 470, 18),
];
const IULIA = [
  { k: 'ie', e: '🎬', x: 312, y: 60, m: 60 },
  rd('i1', 'Dragă Dan,', 130, 200, 20),
  rd('i2', 'Te invit la film, sâmbătă.', 190, 312, 20),
  rd('i3', 'Ne vedem acolo!', 250, 312, 20),
  rd('i4', 'Iulia', 320, 450, 20),
];
const LISTA = coloanaCuv([
  ['l1', '✘ Ce film vedem?'],
  ['l2', '✘ În ce dată și la ce oră?'],
  ['l3', '✘ Unde ne întâlnim, exact?'],
  ['l4', '✘ Cine ne însoțește?'],
  ['l5', '✘ Până când răspunde Dan?'],
], 70, { m: 22, bg: '#fecaca' }, 66);
const IULIA2 = [
  { k: 'ie', e: '🎬', x: 45, y: 32, m: 40 },
  rd('i1', 'Dragă Dan,', 40, 170, 18),
  rd('i2', 'Te invit la filmul „Pinguinul curajos”,', 90, 312, 16, { bg: '#bbf7d0' }),
  rd('i5', 'sâmbătă, 12 aprilie, la ora 16, la cinematograful de lângă parc.', 135, 312, 15, { bg: '#bbf7d0' }),
  rd('i3', 'Ne întâlnim la ora 15:30, la intrare. Ne însoțește bunica.', 180, 312, 15, { bg: '#bbf7d0' }),
  rd('i6', 'Spune-mi până joi dacă poți veni.', 225, 312, 16, { bg: '#bbf7d0' }),
  rd('i7', 'Te aștept,', 285, 470, 18),
  rd('i4', 'Iulia', 330, 470, 18),
];
const AFIS = [
  { k: 'ae', e: '📢', x: 160, y: 90, m: 80 },
  { k: 'ai', e: '💌', x: 464, y: 90, m: 80 },
  { k: 'a1', w: 'Afișul: pentru oricine îl citește', box: true, bg: '#fde68a', m: 19, x: 160, y: 210 },
  { k: 'a2', w: 'Invitația: pentru cei aleși de tine', box: true, bg: '#bbf7d0', m: 19, x: 464, y: 210 },
  { k: 'a3', w: 'fără adresare', box: true, bg: '#fde68a', m: 19, x: 160, y: 280 },
  { k: 'a4', w: 'Dragă Ema, Dragi prieteni,', box: true, bg: '#bbf7d0', m: 19, x: 464, y: 280 },
];
const PLURAL = [
  { k: 'pl1', w: 'Dragi prieteni, vă aștept cu drag!', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 130 },
  { k: 'pl2', w: 'Dragi prieteni, te aștept cu drag!', box: true, bg: '#fecaca', m: 26, x: 312, y: 260, tai: true },
];
const VAG = [
  { k: 'v1', w: 'pe la prânz', box: true, bg: '#fecaca', m: 24, x: 170, y: 110, tai: true },
  { k: 'v2', w: 'la ora 12', box: true, bg: '#bbf7d0', m: 24, x: 454, y: 110 },
  { k: 'v3', w: 'sâmbăta viitoare', box: true, bg: '#fecaca', m: 24, x: 170, y: 200, tai: true },
  { k: 'v4', w: 'sâmbătă, 17 mai', box: true, bg: '#bbf7d0', m: 24, x: 454, y: 200 },
  { k: 'v5', w: 'vedem noi dacă plouă', box: true, bg: '#fecaca', m: 20, x: 150, y: 290, tai: true },
  { k: 'v6', w: 'dacă plouă, ne mutăm duminică', box: true, bg: '#bbf7d0', m: 20, x: 465, y: 290 },
];
const SIGUR = [
  { k: 'sl', e: '🔒', x: 312, y: 100, m: 100 },
  { k: 's1', w: 'Adresa, ziua și ora: date personale.', box: true, bg: '#fde68a', m: 22, x: 312, y: 230 },
  { k: 's2', w: 'Nu le dăm oricui și nu le punem pe internet.', box: true, bg: '#fecaca', m: 20, x: 312, y: 300 },
];
const PARINTI = [
  { k: 'xe', e: '🧺', x: 45, y: 32, m: 40 },
  { k: 'x0', w: 'INVITAȚIE', m: 24, c: '#fde68a', x: 312, y: 28 },
  rd('x1', 'Dragi părinți,', 68, 170, 18),
  rd('x2', 'Vă invităm la picnicul de sfârșit de an al clasei noastre,', 106, 312, 15),
  rd('x3', 'vineri, 13 iunie, de la ora 16 la ora 19, în livada școlii.', 142, 312, 15),
  rd('x4', 'Ne întâlnim la poarta școlii. Fiecare familie aduce o gustare.', 178, 312, 15),
  rd('x5', 'Dacă plouă, picnicul are loc în sala de sport.', 214),
  rd('x6', 'Vă rugăm să ne anunțați până luni dacă veniți.', 250),
  rd('x7', 'Vă așteptăm cu drag!', 300, 450, 17),
  rd('x8', 'Elevii clasei a IV-a', 345, 450, 17),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să scriem invitații pentru trei evenimente: o zi de naștere, o ieșire la film și un picnic. Vei vedea că fiecare cere alte informații.', s: { obiecte: EVEN } },
  { c: 'C', poza: 'gandeste', t: 'Odată am primit o invitație și nu am știut la ce oră se termină petrecerea.' },
  { c: 'B', poza: 'arata', t: 'Exact asta vrem să evităm. Invitatul își pune multe întrebări. O invitație bună răspunde la toate, înainte ca el să le pună.', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Iată termenii lecției. Intervalul orar spune de la ce oră până la ce oră ține evenimentul. Punctul de întâlnire este locul exact unde ne vedem. Termenul de confirmare este ziua până la care răspundem.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Ce ne spune intervalul orar?', rostit: null, var: ['când începe și când se termină', 'unde ne întâlnim', 'ce aducem'], corect: 'când începe și când se termină', bine: 'Corect! De exemplu: de la ora cinci la ora opt seara. Așa toată lumea știe cât ține evenimentul.', rau: 'Intervalul orar are două ore: cea de început și cea de sfârșit. Ne spune cât ține evenimentul.' }, s: { obiecte: lum(TERMENI, 't1') } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima invitație: Bianca îl cheamă pe Ștefan la ziua ei. Observă intervalul orar, de la ora șaptesprezece la ora douăzeci. Ora de sfârșit le spune părinților lui Ștefan când să vină după el.', s: { obiecte: lum(ZI, 'z3') } },
  { c: 'B', poza: 'arata', t: 'Petrecerea e acasă la Bianca, deci ea scrie adresa completă, chiar și etajul. Apoi spune ce vor face, ca Ștefan să știe ce să aducă.', s: { obiecte: lum(ZI, ['z4', 'z5', 'z6']) } },
  { c: 'B', q: { text: 'De ce îi cere Bianca lui Ștefan un tricou vechi?', rostit: null, var: ['îl vor picta la petrecere', 'e un cadou pentru ea', 'așa se cere la orice petrecere'], corect: 'îl vor picta la petrecere', bine: 'Bravo! Bianca a legat ce vor face de ce trebuie adus. Un tricou nou ar fi păcat să se păteze.', rau: 'Citește rândul de dinainte: vor picta tricouri. De aceea Ștefan aduce unul vechi, pe care îl poate păta.' } },
  { c: 'B', poza: 'arata', t: 'A doua invitație e la film. Aici invitatul are alte întrebări. Ce film vedem? La ce cinematograf? Cine ne însoțește? Cine se ocupă de bilete?', s: { obiecte: FILM } },
  { c: 'B', poza: 'arata', t: 'Luca scrie titlul filmului între ghilimele și spune că e un film de desene animate. Filmul începe la ora douăsprezece, dar ei se întâlnesc la unsprezece și jumătate, în fața casei de bilete.', s: { obiecte: lum(FILM, ['f2', 'f3', 'f4']) } },
  { c: 'B', q: { text: 'De ce trebuie să răspundă Ema până miercuri?', rostit: null, var: ['ca tata să ia bilete', 'ca filmul să înceapă', 'ca să aleagă alt film'], corect: 'ca tata să ia bilete', bine: 'Corect! Aici termenul de confirmare are un motiv clar: biletele se cumpără dinainte, pentru fiecare copil.', rau: 'Citește ultimul rând: tata cumpără biletele și trebuie să știe câte. De aceea Ema răspunde până miercuri.' }, s: { obiecte: lum(FILM, 'f7') } },
  { c: 'B', poza: 'arata', t: 'Un rând important: Ne însoțește tata. La film, ca și la picnic, copiii merg cu un adult. Părinții Emei află din invitație cu cine pleacă ea și la ce oră se întoarce.', s: { obiecte: lum(FILM, ['f5', 'f6']) } },
  { c: 'B', poza: 'arata', t: 'A treia invitație e la un picnic. Rareș îi invită pe mai mulți prieteni deodată, așa că scrie la plural: Dragi prieteni, Vă invit, Anunțați-mă dacă veniți.', s: { obiecte: lum(PICNIC, ['p1', 'p2', 'p8']) } },
  { c: 'B', poza: 'arata', t: 'La picnic, invitatul întreabă: ce aduc și cum mă îmbrac? Rareș face o listă clară. Și pentru că vor sta afară, adaugă un plan pentru ploaie.', s: { obiecte: lum(PICNIC, ['p5', 'p6', 'p7']) } },
  { c: 'B', q: { text: 'Plouă sâmbătă, pe șaptesprezece mai. Ce se întâmplă cu picnicul?', rostit: null, var: ['se mută sâmbăta următoare', 'are loc oricum', 'nu mai are loc niciodată'], corect: 'se mută sâmbăta următoare', bine: 'Bravo! Rândul despre ploaie îi lămurește pe toți dinainte. Nimeni nu trebuie să sune ca să întrebe.', rau: 'Citește rândul: Dacă plouă, picnicul se mută sâmbăta următoare. Așa toți știu ce să facă.' }, s: { obiecte: lum(PICNIC, 'p7') } },
  { c: 'B', poza: 'arata', t: 'Ai văzut sacii pentru gunoi? O invitație bună arată și grijă. Grijă pentru copii, care vin cu adulți alături, și grijă pentru natură, pe care o lăsăm curată.', s: { obiecte: lum(PICNIC, ['p4', 'p6']) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum verificăm împreună o invitație. Iulia i-a scris lui Dan pentru o ieșire la film. Citește-o și gândește-te ce întrebări ar mai avea Dan.', s: { obiecte: IULIA } },
  { c: 'C', poza: 'gandeste', t: 'Dan nu știe ce film văd, nici ora, nici la ce cinematograf merg.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Hai să trecem invitația prin lista de control. Fiecare întrebare fără răspuns primește un semn roșu. Ne vedem acolo nu spune unde anume.', s: { obiecte: LISTA } },
  { c: 'B', q: { text: 'Ce poate scrie Iulia în loc de Ne vedem acolo?', rostit: null, var: ['Ne întâlnim la intrare, cu o jumătate de oră înainte.', 'Ne vedem!', 'Vino repede!'], corect: 'Ne întâlnim la intrare, cu o jumătate de oră înainte.', bine: 'Corect! Un punct de întâlnire bun are un loc exact și o oră exactă.', rau: 'Ne vedem și Vino repede nu spun nici locul, nici ora. Punctul de întâlnire le are pe amândouă: la intrare, cu o jumătate de oră înainte de film.' }, s: { obiecte: lum(LISTA, 'l3') } },
  { c: 'B', poza: 'bucuros', t: 'Iată invitația îndreptată. Rândurile verzi sunt cele noi. Acum Dan și părinții lui au toate răspunsurile.', s: { obiecte: IULIA2 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: invitația confundată cu afișul. Afișul cheamă pe oricine îl citește și nu are adresare. Invitația se adresează unor persoane anume, pe care le alegi tu.', s: { obiecte: AFIS } },
  { c: 'B', q: { text: '„Sâmbătă, picnic în parcul orașului! Intrarea liberă pentru toți.” Ce fel de text este?', rostit: 'Sâmbătă, picnic în parcul orașului! Intrarea liberă pentru toți. Ce fel de text este?', var: ['un afiș', 'o invitație', 'o carte poștală'], corect: 'un afiș', bine: 'Bravo! Nu are adresare și se adresează tuturor. Este un afiș.', rau: 'Textul nu cheamă pe cineva anume și nu are adresare. Se adresează tuturor, deci este un afiș.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: amestecăm singularul cu pluralul. Dacă am început cu Dragi prieteni, continuăm cu vă invit și vă aștept. Nu trecem dintr-odată la te aștept.', s: { obiecte: PLURAL } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: timpul spus vag. Pe la prânz sau sâmbăta viitoare îi încurcă pe invitați. Scriem ora exactă, data exactă și spunem dinainte ce facem dacă plouă.', s: { obiecte: VAG } },
  { c: 'B', poza: 'arata', t: 'A patra capcană ține de siguranță. Invitația arată adresa, ziua și ora la care ești acolo. Nu o fotografiem pentru internet și nu o trimitem în grupuri cu oameni pe care nu-i cunoaștem.', s: { obiecte: SIGUR } },
  { c: 'B', q: { text: 'Vrei să inviți toată clasa la ziua ta. Ce faci mai întâi?', rostit: null, var: ['vorbesc cu părinții', 'pun invitația pe internet', 'invit și necunoscuți'], corect: 'vorbesc cu părinții', bine: 'Corect! Părinții știu câți invitați încap și te ajută. Apoi dai invitațiile doar celor aleși.', rau: 'Mai întâi vorbești cu părinții. Invitația nu se pune pe internet și nu ajunge la necunoscuți.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm totul. Clasa a patra organizează un picnic de sfârșit de an și îi invită pe părinți. Ce adresare alegem?', s: { obiecte: PARINTI.filter((o) => ['xe', 'x0', 'x1'].includes(o.k)) } },
  { c: 'C', poza: 'bucuros', t: 'Dragi părinți, cu virgulă. Apoi: Vă invităm, pentru că sunt mai mulți și sunt adulți.' },
  { c: 'B', poza: 'arata', t: 'Perfect! Acum scriem evenimentul, intervalul orar, locul, punctul de întâlnire, ce aduce fiecare familie și planul pentru ploaie.', s: { obiecte: lum(PARINTI, ['x2', 'x3', 'x4', 'x5']).filter((o) => !['x6', 'x7', 'x8'].includes(o.k)) } },
  { c: 'B', q: { text: 'Ce rând mai lipsește din invitația clasei?', rostit: null, var: ['termenul de confirmare', 'titlul filmului', 'tema cu pirați'], corect: 'termenul de confirmare', bine: 'Bravo! Fără el, clasa nu știe câți părinți vin. Titlul filmului ține de invitația la film.', rau: 'Titlul filmului ține de invitația la film. Lipsește termenul de confirmare: până când răspund părinții?' } },
  { c: 'B', poza: 'bucuros', t: 'Iată invitația întreagă. Termenul de confirmare, încheierea Vă așteptăm cu drag și semnătura tuturor elevilor. Acum o putem împodobi și o dăm părinților.', s: { obiecte: lum(PARINTI, ['x6', 'x7', 'x8']) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum scriem o invitație potrivită.', s: { obiecte: [], card: { titlu: '⭐ Invitația potrivită', randuri: ['Răspunde la toate întrebările invitatului: Ce? Când? Unde? Până când răspunde?', 'Ziua de naștere: intervalul orar, adresa, ce facem și ce aducem.', 'Filmul: titlul, cinematograful, punctul de întâlnire, adultul însoțitor.', 'Picnicul: ce aduce fiecare, ținuta și planul pentru ploaie.', 'O dăm doar celor invitați, cu știrea părinților.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O invitație bună răspunde dinainte la toate întrebările invitatului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește ziua până la care răspundem la o invitație?', null, 'termenul de confirmare', ['intervalul orar', 'punctul de întâlnire'], 'Confirmăm, adică răspundem, până la acea zi.'),
    b('Ce scriem neapărat într-o invitație la film?', null, 'titlul filmului', ['tema petrecerii', 'planul pentru ploaie'], 'Prima întrebare a invitatului: ce film vedem?'),
    b('Invităm mai mulți prieteni. Cum începem?', null, 'Dragi prieteni,', ['Dragă prietene,', 'Stimate domn,'], 'Pentru mai mulți invitați folosim pluralul.'),
    // mediu
    e('Petrecerea ține de la ora 17 la ora 20. Ce arată aceste ore?', 'Petrecerea ține de la ora șaptesprezece la ora douăzeci. Ce arată aceste ore?', 'intervalul orar', ['termenul de confirmare', 'data'], 'O oră de început și una de sfârșit formează intervalul orar.'),
    e('Care rând se potrivește doar unei invitații la picnic?', null, 'Dacă plouă, ne vedem duminică.', ['Te invit la film.', 'Adu un tricou de pictat.'], 'Picnicul e afară, deci are nevoie de un plan pentru ploaie.'),
    e('Care încheiere e corectă după adresarea Dragi colegi?', null, 'Vă aștept cu drag!', ['Te aștept cu drag!', 'Te pup, Ana!'], 'Dacă am început la plural, continuăm la plural.'),
    // de gândire
    e('Dragă Ana, te invit la film sâmbătă. Ne vedem acolo! Ioana. Ce lipsește?', null, 'filmul, ora și locul', ['adresarea', 'semnătura'], 'Trece invitația prin lista de control: ce film, când, unde?'),
    e('Un coleg vrea să pună pe internet invitația ta, cu adresa. Ce îi spui?', null, 'Nu, e o dată personală.', ['Da, s-o vadă toți.', 'Pune și telefonul.'], 'Adresa este o dată personală și nu se dă oricui.'),
  ];
}
