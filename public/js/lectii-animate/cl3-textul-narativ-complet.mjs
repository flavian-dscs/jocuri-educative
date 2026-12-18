// Limba și literatura română, clasa a III-a: textul narativ – definiția (povestește întâmplări petrecute într-un loc
// și într-un timp, la care participă personaje); elementele lui: acțiunea, personajele (principal, celelalte), locul,
// timpul; părțile: începutul, cuprinsul, încheierea; povestitorul care spune „el, ea” sau personajul care spune „eu”;
// vorbele personajelor (linia de dialog); capcane: descrierea, textul informativ, poezia; aplicăm pe o întâmplare
// trăită (organizatorul Cine? Unde? Când? Ce? Cum s-a terminat?). Planul de idei e în cl3-ordinea-intamplarilor,
// iar trăsăturile personajelor în cl3-personajele.
// Texte originale: „Zmeul fugar” și „Puiul rătăcit”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-textul-narativ-complet', baza: 'cl3-textul-narativ', titlu: 'Textul narativ: ce se întâmplă, unde și când', icon: '🪁', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-textul-narativ'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Zmeul fugar', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Într-o sâmbătă de toamnă, Matei a urcat cu zmeul pe dealul din sat.'],
    ['r1', 'Vântul bătea tare, iar zmeul s-a înălțat sus, peste plopi.'],
    ['r2', 'Deodată, sfoara i-a scăpat din mână!'],
    ['r3', 'Zmeul a zburat până în curtea doamnei Elena, vecina lui.'],
    ['r4', '– Am primit un musafir cu coadă lungă! a râs ea.'],
    ['r5', 'Doamna Elena i-a adus zmeul înapoi, cu o cană de ceai cald.'],
    ['r6', 'De atunci, Matei leagă sfoara de mână, cu un nod dublu.'],
  ], 80, { m: 16 }, 44),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const ELEMENTE = [
  { k: 'def', w: 'Textul narativ povestește întâmplări.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 50 },
  { k: 'el1', w: '🎬 acțiunea: ce se întâmplă', box: true, m: 20, x: 312, y: 125 },
  { k: 'el2', w: '👦 personajele: cine participă', box: true, m: 20, x: 312, y: 185 },
  { k: 'el3', w: '📍 locul: unde se întâmplă', box: true, m: 20, x: 312, y: 245 },
  { k: 'el4', w: '🕒 timpul: când se întâmplă', box: true, m: 20, x: 312, y: 305 },
];
const PARTI = [
  { k: 'p1', w: 'Începutul: cine, unde, când', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 70 },
  { k: 'p1e', w: 'Matei urcă pe deal, într-o sâmbătă de toamnă.', m: 17, x: 312, y: 112 },
  { k: 'p2', w: 'Cuprinsul: ce se întâmplă', box: true, bg: '#fde68a', m: 22, x: 312, y: 175 },
  { k: 'p2e', w: 'Sfoara scapă, zmeul zboară la vecină.', m: 17, x: 312, y: 217 },
  { k: 'p3', w: 'Încheierea: cum se termină', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 280 },
  { k: 'p3e', w: 'Zmeul se întoarce. Matei a învățat ceva.', m: 17, x: 312, y: 322 },
];
const PUIUL = [
  { k: 'titlu', w: 'Puiul rătăcit', x: 312, y: 40, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['q0', 'Într-o dimineață de primăvară, un pui de rață s-a rătăcit în stuf.'],
    ['q1', 'A strigat mult după mama lui, dar nimeni nu l-a auzit.'],
    ['q2', 'Atunci, o broscuță i-a arătat drumul spre lac.'],
    ['q3', 'Seara, puiul dormea liniștit sub aripa mamei rațe.'],
  ], 100, { m: 17 }, 58),
];
const ORGANIZATOR = coloanaCuv([
  ['o1', 'Cine? eu, bunicul, un arici'],
  ['o2', 'Unde? la bunici, în livadă'],
  ['o3', 'Când? duminică dimineață'],
  ['o4', 'Ce s-a întâmplat? am găsit un arici'],
  ['o5', 'Cum s-a terminat? i-am pus apă'],
], 60, { m: 20, bg: '#e0f2fe' }, 64);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm textul narativ. Îl găsești în povești, în cărți și chiar atunci când povestești cum ți-a fost ziua.' },
  { c: 'C', poza: 'gandeste', t: 'Narativ? E un cuvânt nou pentru mine.' },
  { c: 'B', poza: 'arata', t: 'A nara înseamnă a povesti. Deci textul narativ este un text care povestește. Ascultă o întâmplare scrisă de mine. Se numește Zmeul fugar.', s: { obiecte: TEXT } },
  { c: 'B', poza: 'arata', t: 'Într-o sâmbătă de toamnă, Matei a urcat cu zmeul pe dealul din sat. Vântul bătea tare, iar zmeul s-a înălțat sus, peste plopi. Deodată, sfoara i-a scăpat din mână!', s: { obiecte: lumina(['r0', 'r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Zmeul a zburat până în curtea doamnei Elena, vecina lui. Am primit un musafir cu coadă lungă! a râs ea. Doamna Elena i-a adus zmeul înapoi, cu o cană de ceai cald. De atunci, Matei leagă sfoara de mână, cu un nod dublu.', s: { obiecte: lumina(['r3', 'r4', 'r5', 'r6']) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată definiția. Textul narativ povestește întâmplări petrecute într-un loc și într-un timp, la care participă personaje. Are patru elemente: acțiunea, personajele, locul și timpul.', s: { obiecte: ELEMENTE } },
  { c: 'B', poza: 'arata', t: 'Acțiunea este șirul întâmplărilor, adică tot ce se întâmplă. Matei înalță zmeul, sfoara îi scapă, zmeul zboară, vecina i-l aduce înapoi.', s: { obiecte: lumina(['r0', 'r2', 'r3', 'r5']) } },
  { c: 'B', q: { text: 'Ce s-a întâmplat deodată?', rostit: null, var: ['i-a scăpat sfoara', 'a început ploaia', 's-a rupt zmeul'], corect: 'i-a scăpat sfoara', bine: 'Corect! Cuvântul deodată anunță ceva neașteptat. De aici pornește toată aventura.', rau: 'Al treilea rând spune: Deodată, sfoara i-a scăpat din mână. Cuvântul deodată anunță ceva neașteptat.' }, s: { obiecte: lumina('r2') } },
  { c: 'B', poza: 'arata', t: 'Personajele sunt cei care participă la întâmplare: Matei și doamna Elena. Matei este personajul principal, pentru că povestea este despre el.', s: { obiecte: lumina(['r0', 'r3', 'r5']) } },
  { c: 'B', poza: 'arata', t: 'Zmeul nu este personaj aici: e doar un obiect, nu vorbește și nu gândește. Dar în unele povești, animalele sau obiectele vorbesc și se poartă ca oamenii. Atunci și ele sunt personaje.' },
  { c: 'B', q: { text: 'Cine este personajul principal?', rostit: null, var: ['Matei', 'doamna Elena', 'zmeul'], corect: 'Matei', bine: 'Bravo! Întâmplarea este despre Matei și zmeul lui. Doamna Elena este tot un personaj, dar nu cel principal.', rau: 'Toată întâmplarea este despre Matei: el urcă pe deal, el pierde zmeul. Matei este personajul principal.' } },
  { c: 'B', poza: 'arata', t: 'Locul ne spune unde se petrece întâmplarea. Întâi pe dealul din sat, apoi în curtea doamnei Elena. Vezi? Într-un text, locul se poate schimba.', s: { obiecte: lumina(['r0', 'r3']) } },
  { c: 'B', poza: 'arata', t: 'Timpul ne spune când se petrece: într-o sâmbătă de toamnă. Și cuvinte ca deodată, apoi sau de atunci ne arată cum curge timpul în poveste.', s: { obiecte: lumina(['r0', 'r2', 'r6']) } },
  { c: 'B', poza: 'arata', t: 'Orice text narativ are trei părți. Începutul ne spune cine, unde și când. Cuprinsul arată ce se întâmplă. Încheierea ne spune cum se termină.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Cineva ne spune întâmplarea: povestitorul, numit și narator. În Zmeul fugar, povestitorul nu este personaj. El spune: Matei a urcat, ea a râs.', s: { obiecte: [{ k: 'pov', e: '🗣️', x: 312, y: 120, m: 100 }, { k: 'pv', w: 'Matei a urcat cu zmeul.', box: true, m: 24, x: 312, y: 270 }] } },
  { c: 'B', poza: 'arata', t: 'Uneori, chiar personajul povestește. Atunci spune eu: Am urcat cu zmeul pe deal. Deodată, mi-a scăpat sfoara! Atenție, nu e o poezie: e tot un text narativ, pentru că povestește o întâmplare.', s: { obiecte: [{ k: 'pov', e: '👦', x: 312, y: 120, m: 100 }, { k: 'pv', w: 'Am urcat cu zmeul pe deal.', box: true, bg: '#fde68a', m: 24, x: 312, y: 270 }] } },
  { c: 'B', q: { text: '„Am alergat după zmeu până la gard.” Cine povestește?', rostit: 'Am alergat după zmeu până la gard. Cine povestește?', var: ['chiar personajul', 'un povestitor din afară'], corect: 'chiar personajul', bine: 'Bravo! Am alergat înseamnă eu am alergat. Personajul povestește despre el însuși.', rau: 'Am alergat înseamnă eu am alergat. Deci povestește chiar personajul.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună pe o altă întâmplare, Puiul rătăcit. Într-o dimineață de primăvară, un pui de rață s-a rătăcit în stuf. A strigat mult după mama lui, dar nimeni nu l-a auzit.', s: { obiecte: cu(PUIUL, ['q0', 'q1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Atunci, o broscuță i-a arătat drumul spre lac. Seara, puiul dormea liniștit sub aripa mamei rațe. Spune-mi tu: care sunt personajele și când se petrece întâmplarea?', s: { obiecte: cu(PUIUL, ['q2', 'q3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Personajele sunt puiul și broscuța. Iar întâmplarea se petrece seara.' },
  { c: 'B', poza: 'arata', t: 'Bine pentru pui și broscuță! Dar ai uitat de mama rață: și ea apare în poveste. Iar seara este doar încheierea. Întâmplarea începe într-o dimineață de primăvară.', s: { obiecte: cu(PUIUL, ['q0', 'q3'], { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'Unde s-a rătăcit puiul?', rostit: null, var: ['în stuf', 'în pădure', 'pe lac'], corect: 'în stuf', bine: 'Corect! Primul rând ne arată locul: stuful. Apoi locul se schimbă: puiul ajunge la lac.', rau: 'Primul rând spune: un pui de rață s-a rătăcit în stuf. Abia apoi ajunge la lac.' }, s: { obiecte: cu(PUIUL, 'q0', { lumina: true }) } },
  { c: 'B', q: { text: '„Seara, puiul dormea liniștit sub aripa mamei rațe.” Ce parte a textului este?', rostit: 'Seara, puiul dormea liniștit sub aripa mamei rațe. Ce parte a textului este?', var: ['încheierea', 'începutul', 'cuprinsul'], corect: 'încheierea', bine: 'Bravo! Aflăm cum se termină: puiul e din nou la mama lui.', rau: 'Rândul acesta ne spune cum se termină întâmplarea. Este încheierea.' }, s: { obiecte: cu(PUIUL, 'q3', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum câteva capcane. Prima: nu orice text cu personaje este narativ. Dacă nu se întâmplă nimic și doar aflăm cum arată ceva, avem o descriere.', s: { obiecte: [{ k: 'zm', e: '🪁', m: 90, x: 312, y: 100 }, { k: 'ds', w: 'Zmeul lui Matei este roșu, cu o coadă lungă din panglici.', box: true, m: 18, x: 312, y: 240 }] } },
  { c: 'B', q: { text: '„Zmeul este roșu, cu o coadă lungă.” Este o întâmplare?', rostit: 'Zmeul este roșu, cu o coadă lungă. Este o întâmplare?', var: ['nu, e o descriere', 'da, e o întâmplare'], corect: 'nu, e o descriere', bine: 'Corect! Aflăm doar cum arată zmeul. Nu se întâmplă nimic, deci este o descriere.', rau: 'Propoziția ne spune doar cum arată zmeul. Nimeni nu face nimic, deci este o descriere, nu o întâmplare.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: textul informativ. El ne dă fapte adevărate, care sunt valabile mereu. Nu are o întâmplare cu început și sfârșit.', s: { obiecte: [{ k: 'zm', e: '🦆', m: 90, x: 312, y: 100 }, { k: 'ds', w: 'Rațele își fac cuibul în stuf, aproape de apă.', box: true, bg: '#bfdbfe', m: 18, x: 312, y: 240 }] } },
  { c: 'B', q: { text: '„Rațele își fac cuibul în stuf, aproape de apă.” Ce fel de text este?', rostit: 'Rațele își fac cuibul în stuf, aproape de apă. Ce fel de text este?', var: ['text informativ', 'text narativ', 'poezie'], corect: 'text informativ', bine: 'Bravo! Este un fapt adevărat despre rațe, nu o întâmplare cu un pui anume.', rau: 'Aflăm un fapt adevărat despre toate rațele. Nu se povestește o întâmplare, deci este un text informativ.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: într-un text narativ vorbesc și personajele. Linia de dialog ne arată că acum nu mai vorbește povestitorul, ci un personaj.', s: { obiecte: lumina('r4') } },
  { c: 'B', q: { text: 'Cine spune: „Am primit un musafir cu coadă lungă!”?', rostit: 'Cine spune: Am primit un musafir cu coadă lungă?', var: ['doamna Elena', 'povestitorul', 'Matei'], corect: 'doamna Elena', bine: 'Corect! Linia de dialog și cuvintele a râs ea ne arată că vorbește doamna Elena.', rau: 'Rândul începe cu linia de dialog, deci vorbește un personaj. La final scrie: a râs ea, adică doamna Elena.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Și tu creezi texte narative! Când povestești o întâmplare trăită, te ajută aceste întrebări: Cine? Unde? Când? Ce s-a întâmplat? Cum s-a terminat?', s: { obiecte: ORGANIZATOR.map((o) => ({ ...o, w: o.w.split('?')[0] + '?' })) } },
  { c: 'C', poza: 'bucuros', t: 'Duminică dimineață, la bunici, am cules mere cu bunicul. Deodată, sub un copac, am găsit un arici! L-am lăsat în pace și i-am pus un bol cu apă.' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Uite, povestea ta are toate elementele. Iar povestitorul ești chiar tu, pentru că spui eu.', s: { obiecte: ORGANIZATOR } },
  { c: 'B', q: { text: 'Ce cuvânt anunță întâmplarea neașteptată din povestea ta?', rostit: null, var: ['deodată', 'duminică', 'bunicul'], corect: 'deodată', bine: 'Bravo! Deodată ne pregătește pentru ceva neașteptat: ariciul de sub copac.', rau: 'Cuvântul deodată anunță ceva neașteptat. Ascultă: Deodată, sub un copac, am găsit un arici!' } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, alegem un titlu potrivit. Titlul spune pe scurt despre ce e întâmplarea. Pentru povestea ta, ce zici de Ariciul din livadă?', s: { obiecte: [{ k: 'ar', e: '🦔', m: 100, x: 312, y: 120 }, { k: 'tt', w: 'Ariciul din livadă', box: true, bg: '#fde68a', m: 28, x: 312, y: 260 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce este textul narativ.', s: { obiecte: [], card: { titlu: '⭐ Textul narativ', randuri: ['Povestește întâmplări, pas cu pas.', 'Are acțiune, personaje, loc și timp.', 'Are început, cuprins și încheiere.', 'Povestitorul spune el, ea sau chiar eu.', 'Linia de dialog arată vorbele personajelor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Textul narativ povestește o întâmplare, cu personaje, loc și timp.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const TXT = 'Într-o seară de iarnă, Radu a găsit un cățel în fața blocului.';
  return [
    // ușor
    e('Ce ne spune un text narativ?', null, 'o întâmplare', ['o rețetă', 'un orar']),
    e('Cum se numește tot ce se întâmplă într-un text narativ?', null, 'acțiunea', ['strofa', 'titlul']),
    e(`${TXT} Când se petrece?`, null, 'iarna, seara', ['vara, dimineața', 'toamna, la prânz'], 'Timpul ne spune când se petrece întâmplarea.'),
    // mediu
    e(`${TXT} Unde se petrece?`, null, 'în fața blocului', ['în pădure', 'la școală'], 'Locul ne spune unde se petrece întâmplarea.'),
    e('Am deschis ușa și am văzut zăpada. Cine povestește?', null, 'chiar personajul', ['un povestitor din afară'], 'Cuvintele am deschis, am văzut arată că povestește personajul.'),
    e('Albinele trăiesc în stup și fac miere. Ce fel de text este?', null, 'informativ', ['narativ', 'poezie'], 'Ne dă fapte adevărate, fără o întâmplare.'),
    // de gândire
    e('Pisica are blana albă și ochii verzi. Ce avem aici?', null, 'o descriere', ['o întâmplare', 'un dialog'], 'Nu se întâmplă nimic: aflăm doar cum arată pisica.'),
    e('Ana a plecat la școală. Deodată, a început să plouă tare. Ce parte a povestirii lipsește?', null, 'încheierea', ['începutul', 'cuprinsul'], 'Nu aflăm cum se termină întâmplarea.'),
  ];
}
