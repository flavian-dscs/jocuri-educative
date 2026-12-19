// Limba și literatura română, clasa a IV-a: invitația potrivită evenimentului – la o zi de naștere (intervalul orar,
// tema, ce aduce invitatul), la film (titlul filmului, cinematograful, punctul de întâlnire, adultul însoțitor,
// biletele), la picnic (pluralul: Dragi prieteni, Vă invit; ce aduce fiecare, planul pentru ploaie); invitația cu
// adresa se dă doar celor invitați, nu pe internet. Continuă cl3-invitatia. Invitațiile, numele, locurile și titlurile
// de film sunt inventate. Profesor: Bipo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-invitatia', titlu: 'Invitația: la ziua mea, la film, la picnic', icon: '🎟️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-invitatia'] };
export const CAPITOLE = ['Pornim', 'Ziua de naștere', 'La film', 'La picnic', 'Regula'];

const rd = (k, w, y, x = 312, m = 16, extra = {}) => ({ k, w, box: true, m, x, y, bg: '#f8fafc', ...extra });
const lum = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const EVEN = rand([['e1', '🎂', 'ziua de naștere'], ['e2', '🎬', 'filmul'], ['e3', '🧺', 'picnicul']], 170, { m: 90 });
const ZIUA = [
  { k: 'ze', e: '🎂', x: 45, y: 32, m: 40 },
  { k: 'z0', w: 'INVITAȚIE', m: 24, c: '#fde68a', x: 312, y: 28 },
  rd('z1', 'Dragă Andrei,', 70, 150, 18),
  rd('z2', 'Împlinesc 10 ani și te invit la petrecerea mea!', 110),
  rd('z3', 'Sâmbătă, 15 martie, de la ora 15 la ora 18,', 150),
  rd('z4', 'la clubul de joacă Bufnița, pe strada Castanilor nr. 7.', 190, 312, 15),
  rd('z5', 'Tema petrecerii: pirații. Adu o eșarfă de pirat!', 230),
  rd('z6', 'Te rog să-mi spui până miercuri dacă poți veni.', 270),
  rd('z7', 'Te aștept cu drag,', 320, 470),
  rd('z8', 'Irina', 360, 470),
];
const FILM = [
  { k: 'fe', e: '🎬', x: 45, y: 32, m: 40 },
  { k: 'f0', w: 'INVITAȚIE', m: 24, c: '#fde68a', x: 312, y: 28 },
  rd('f1', 'Dragă Daria,', 70, 150, 18),
  rd('f2', 'Te invit la film, să vedem împreună „Ursulețul astronaut”!', 110, 312, 15),
  rd('f3', 'Duminică, 23 martie, la ora 11, la cinematograful din centru.', 150, 312, 15),
  rd('f4', 'Ne întâlnim la ora 10:30, la intrare.', 190),
  rd('f5', 'Ne însoțește mama mea. Ea cumpără biletele.', 230),
  rd('f6', 'Filmul durează o oră și jumătate.', 270),
  rd('f7', 'Spune-mi până vineri dacă vii.', 315),
  rd('f8', 'Victor', 360, 470),
];
const PICNIC = [
  { k: 'pe', e: '🧺', x: 45, y: 32, m: 40 },
  rd('p1', 'Dragi prieteni,', 35, 170, 18),
  rd('p2', 'Vă invit la un picnic în parcul Teilor,', 75),
  rd('p3', 'sâmbătă, 10 mai, de la ora 11 la ora 15.', 112),
  rd('p4', 'Ne întâlnim la fântâna de lângă intrare. Vin și părinții mei.', 149, 312, 15),
  rd('p5', 'Fiecare aduce o gustare de împărțit și o sticlă cu apă.', 186, 312, 15),
  rd('p6', 'Eu aduc pătura și mingea. Luați-vă și câte o șapcă!', 223, 312, 15),
  rd('p7', 'Dacă plouă, picnicul se mută duminică, la aceeași oră.', 260, 312, 15),
  rd('p8', 'Răspundeți-mi până joi.', 300),
  rd('p9', 'Sara', 345, 470, 18),
];
const SIGUR = [
  { k: 'sl', e: '🔒', x: 312, y: 110, m: 100 },
  { k: 'sw', w: 'Invitația cu adresa: doar pentru cei invitați.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 250 },
  { k: 'sw2', w: 'Nu o punem pe internet.', box: true, bg: '#fecaca', m: 22, x: 312, y: 315 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja să scrii o invitație, cu adresare, dată, oră și loc. Azi învățăm s-o potrivim evenimentului: o zi de naștere, o ieșire la film și un picnic.', s: { obiecte: EVEN } },
  { c: 'C', poza: 'gandeste', t: 'Nu e la fel peste tot? Ce? Când? Unde?' },
  { c: 'B', poza: 'arata', t: 'Acestea rămân în orice invitație. Dar fiecare eveniment ridică și alte întrebări. La film: ce film vedem? La picnic: ce aducem? Invitația bună răspunde dinainte la ele.' },

  // Ziua de naștere
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată invitația Irinei pentru colegul ei, Andrei. Recunoști părțile: adresarea, evenimentul, data, locul, rugămintea de confirmare și semnătura. Dar Irina a mai adăugat ceva.', s: { obiecte: ZIUA } },
  { c: 'B', poza: 'arata', t: 'Irina scrie ora la care începe petrecerea și ora la care se termină: de la ora cincisprezece la ora optsprezece. Cele două ore formează intervalul orar.', s: { obiecte: lum(ZIUA, 'z3') } },
  { c: 'B', q: { text: 'De ce scrie Irina și ora la care se termină petrecerea?', rostit: null, var: ['ca părinții să știe când vin', 'ca petrecerea să fie lungă', 'fără niciun motiv'], corect: 'ca părinții să știe când vin', bine: 'Bravo! Părinții lui Andrei știu la ce oră să vină după el. Așa nimeni nu așteaptă și nimeni nu întârzie.', rau: 'Ora de sfârșit îi ajută pe părinți: știu la ce oră să vină să-l ia pe Andrei acasă.' } },
  { c: 'B', poza: 'arata', t: 'Petrecerea are și o temă: pirații. Tema arată cum va fi petrecerea, iar invitatul se poate pregăti. Andrei știe că trebuie să aducă o eșarfă de pirat.', s: { obiecte: lum(ZIUA, 'z5') } },

  // La film
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum o invitație la film. Victor o invită pe Daria. Prima întrebare a Dariei va fi: ce film vedem? De aceea Victor scrie titlul filmului, între ghilimele.', s: { obiecte: lum(FILM, 'f2') } },
  { c: 'B', poza: 'arata', t: 'Filmul începe la ora unsprezece. Dar Victor îi dă Dariei întâlnire mai devreme, la zece și jumătate, la intrare. Locul și ora în care ne vedem formează punctul de întâlnire.', s: { obiecte: lum(FILM, ['f3', 'f4']) } },
  { c: 'B', q: { text: 'De ce se întâlnesc copiii la zece și jumătate, nu la unsprezece?', rostit: null, var: ['ca să intre înainte de film', 'ca să plece mai repede', 'ca să vadă doar finalul'], corect: 'ca să intre înainte de film', bine: 'Corect! Au timp să ia biletele și să-și găsească locurile înainte să înceapă filmul.', rau: 'Filmul începe la unsprezece. Dacă se întâlnesc mai devreme, au timp de bilete și de locuri.' } },
  { c: 'B', poza: 'arata', t: 'Victor mai scrie cine îi însoțește, mama lui, și cine cumpără biletele. Spune și cât durează filmul. Așa părinții Dariei știu și când se întoarce ea acasă.', s: { obiecte: lum(FILM, ['f5', 'f6']) } },
  { c: 'B', q: { text: 'Ce informație scriem doar într-o invitație la film?', rostit: null, var: ['titlul filmului', 'data', 'semnătura'], corect: 'titlul filmului', bine: 'Bravo! Data și semnătura apar în orice invitație. Titlul filmului ține doar de invitația la film.', rau: 'Data și semnătura apar în orice invitație. Numai la film scriem titlul filmului.' }, s: { obiecte: FILM } },

  // La picnic
  { cap: 3, c: 'B', poza: 'arata', t: 'Ultima invitație e la un picnic. Sara îi invită pe mai mulți prieteni deodată. De aceea scrie Dragi prieteni, iar mai departe: Vă invit și Răspundeți-mi.', s: { obiecte: lum(PICNIC, ['p1', 'p2', 'p8']) } },
  { c: 'B', q: { text: 'De ce scrie Sara Vă invit, nu Te invit?', rostit: null, var: ['invită mai mulți prieteni', 'scrie unui adult', 'e mai scurt'], corect: 'invită mai mulți prieteni', bine: 'Corect! Pentru mai mulți invitați folosim pluralul: Dragi prieteni, Vă invit, Răspundeți-mi.', rau: 'Sara nu scrie unui adult, ci mai multor prieteni. Pentru mai mulți invitați folosim pluralul: Vă invit.' } },
  { c: 'B', poza: 'arata', t: 'La picnic, fiecare contribuie cu ceva. Sara scrie ce aduce fiecare invitat și ce aduce ea. Le amintește și de șepci, pentru soare.', s: { obiecte: lum(PICNIC, ['p5', 'p6']) } },
  { c: 'B', poza: 'arata', t: 'Picnicul are loc afară, iar vremea se poate schimba. De aceea Sara spune dinainte ce se întâmplă dacă plouă. Acesta este planul pentru ploaie.', s: { obiecte: lum(PICNIC, 'p7') } },
  { c: 'B', q: { text: 'Sâmbătă dimineață plouă. Ce fac prietenii Sarei?', rostit: null, var: ['vin duminică, la aceeași oră', 'vin oricum în parc', 'nu mai vin niciodată'], corect: 'vin duminică, la aceeași oră', bine: 'Bravo! Rândul cu ploaia i-a lămurit pe toți dinainte. Nimeni nu trebuie să mai întrebe.', rau: 'Citește rândul despre ploaie: picnicul se mută duminică, la aceeași oră.' } },
  { c: 'B', poza: 'arata', t: 'Observă și rândul: Vin și părinții mei. La picnic și la film, copiii merg mereu cu un adult. Din invitație, părinții invitaților află că totul este în siguranță.', s: { obiecte: lum(PICNIC, 'p4') } },
  { c: 'C', poza: 'gandeste', t: 'Pot să pun invitația pe internet, ca s-o vadă toată lumea?' },
  { c: 'B', poza: 'arata', t: 'Nu. Invitația arată adresa, ziua și ora la care ești acolo. Acestea sunt date personale și nu se dau oricui. Invitația o primesc doar cei invitați, iar părinții știu cui o dai.', s: { obiecte: SIGUR } },
  { c: 'B', q: { text: 'Cui dăm invitația cu adresa și ora?', rostit: null, var: ['doar celor invitați', 'oricui, pe internet', 'unor necunoscuți'], corect: 'doar celor invitați', bine: 'Corect! Adresa și ora sunt date personale. Le află doar cei pe care i-ai invitat.', rau: 'Adresa și ora sunt date personale. Invitația o dăm doar celor invitați, nu o punem pe internet.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum potrivim invitația evenimentului.', s: { obiecte: [], card: { titlu: '⭐ Invitația potrivită', randuri: ['Orice invitație: Ce? Când? Unde? Cine invită?', 'Ziua de naștere: ora de început și de sfârșit, tema.', 'Filmul: titlul filmului și punctul de întâlnire.', 'Picnicul: ce aduce fiecare și ce facem dacă plouă.', 'O dăm doar celor invitați, nu pe internet.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Invitația răspunde dinainte la toate întrebările invitatului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce informație scriem neapărat într-o invitație la film?', null, 'titlul filmului', ['tema petrecerii', 'ce gustare aducem'], 'Prima întrebare a invitatului: ce film vedem?'),
    e('Sara îi invită pe toți prietenii. Cum începe invitația?', null, 'Dragi prieteni,', ['Dragă prietene,', 'Stimată doamnă,'], 'Pentru mai mulți invitați folosim pluralul.'),
    e('De ce scriem și ora la care se termină petrecerea?', null, 'ca părinții să știe când vin', ['ca să pară mai lungă', 'fără niciun motiv'], 'Ora de sfârșit îi ajută pe cei care vin după copii.'),
    e('Ce scriem într-o invitație la picnic, pentru vreme rea?', null, 'ce facem dacă plouă', ['ce culoare are pătura', 'cât costă biletul'], 'Picnicul are loc afară. Spunem dinainte ce facem dacă plouă.'),
    e('Filmul începe la ora 11. Când e bine să ne întâlnim?', 'Filmul începe la ora unsprezece. Când e bine să ne întâlnim?', 'cu o jumătate de oră înainte', ['exact când începe', 'după ce începe'], 'Avem nevoie de timp pentru bilete și locuri.'),
    e('Cui dăm invitația cu adresa noastră?', null, 'doar celor invitați', ['oricui, pe internet', 'tuturor trecătorilor'], 'Adresa este o dată personală și nu se dă oricui.'),
  ];
}
