// Limba și literatura română, clasa a III-a (varianta Completă): povestim în scris – etapele scrierii (planul de idei,
// ciorna, recitim și corectăm, scriem curat); compunerea narativă în trei părți, fiecare cu alineat (introducerea:
// când, unde, cine; cuprinsul cu momentul neașteptat; încheierea: cum s-a terminat, ce am simțit sau am învățat);
// dialogul în povestire (rând nou, linia de dialog); povestirea la persoana întâi (eu, noi) sau a treia (el, ea);
// cuvinte de legătură variate (a doua zi, după un timp, între timp, atunci); capcane: repetarea aceluiași cuvânt,
// detaliile fără legătură, lipsa încheierii, dialogul lipit de text; aplicăm: corectăm o ciornă cu lista.
// Varianta De bază: cl3-povestirea-scrisa. Texte originale: „Pisoiul din cutia de pantofi”, „Găina fugară”, de Bipo.
// Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-povestirea-scrisa-complet', baza: 'cl3-povestirea-scrisa', titlu: 'Povestim în scris: mai întâi, apoi, în cele din urmă', icon: '📝', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-povestirea-scrisa'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca';
const fr = (k, w, y, alt = {}) => ({ k, w, box: true, m: 24, x: 312, y, ...alt });
const ETAPE = coloanaCuv([['e1', '1. Planul de idei'], ['e2', '2. Ciorna'], ['e3', '3. Recitim și corectăm'], ['e4', '4. Scriem curat']], 70, { m: 26, bg: '#e0f2fe' }, 85);
const PARTI = [
  { k: 'p1', w: 'Introducerea: când, unde, cine', box: true, bg: GALBEN, m: 22, x: 312, y: 80 },
  { k: 'p2', w: 'Cuprinsul: ce s-a întâmplat, în ordine', box: true, bg: ALB, m: 22, x: 312, y: 195 },
  { k: 'p3', w: 'Încheierea: cum s-a terminat, ce am simțit', box: true, bg: VERDE, m: 22, x: 312, y: 310 },
];
const parte = (k) => cu(PARTI, k, { lumina: true });
const PISOI = [
  { k: 'titlu', w: 'Pisoiul din cutia de pantofi', m: 22, x: 312, y: 28, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Vinerea trecută, eu și fratele meu ne întorceam acasă prin parc.'],
    ['r1', 'Deodată, am auzit un mieunat subțire dintr-o tufă.'],
    ['r2', 'Acolo, într-o cutie de pantofi, tremura un pisoi cenușiu.'],
    ['r3', '– Îl luăm acasă? m-a întrebat fratele meu.'],
    ['r4', 'Mai întâi, l-am învelit în fularul meu. Apoi l-am dus acasă.'],
    ['r5', 'Mama a sunat la un adăpost, iar a doua zi pisoiul avea o familie.'],
    ['r6', 'Am învățat că un gest mic poate salva o viață.'],
  ], 72, { m: 15 }, 48),
];
const pisoi = (chei, bg = GALBEN) => cu(PISOI, chei, { lumina: true, bg });
const PERSOANA = [
  { k: 'ps1', w: 'persoana întâi', l: 'eu, noi: am auzit, am învelit', box: true, bg: GALBEN, m: 26, x: 312, y: 110 },
  { k: 'ps2', w: 'persoana a treia', l: 'el, ea, ei: a auzit, au învelit', box: true, bg: ALB, m: 26, x: 312, y: 260 },
];
const LEGATURI = [
  ...coloanaCuv([['w1', 'mai întâi'], ['w2', 'apoi'], ['w3', 'deodată'], ['w4', 'în cele din urmă']], 70, { m: 24, bg: GALBEN }, 80, 170),
  ...coloanaCuv([['w5', 'a doua zi'], ['w6', 'după un timp'], ['w7', 'între timp'], ['w8', 'atunci']], 70, { m: 24, bg: VERDE }, 80, 454),
];
const PLAN = [
  { k: 'pt', w: 'Planul de idei', m: 22, x: 312, y: 30, c: '#fde68a' },
  ...coloanaCuv([
    ['i1', 'Sâmbătă, la bunici, hrănim găinile.'],
    ['i2', 'Găina moțată fuge prin gard.'],
    ['i3', 'O căutăm prin toată curtea.'],
    ['i4', 'O găsim la vecin, printre verze.'],
    ['i5', 'O aducem înapoi și râdem.'],
  ], 85, { m: 21, bg: '#e0f2fe' }, 65),
];
const CIORNA_GAINA = coloanaCuv([
  ['h1', 'Sâmbătă, la bunici, am hrănit găinile.'],
  ['h2', 'Deodată, găina moțată s-a strecurat prin gard.'],
  ['h3', 'Am căutat-o prin toată curtea.'],
  ['h4', 'În cele din urmă, am găsit-o la vecin, printre verze.'],
], 80, { m: 18, bg: VERDE }, 75);
const CIORNA = [
  { k: 'ct', w: 'Ciorna', m: 22, x: 312, y: 30, c: '#fde68a' },
  ...coloanaCuv([
    ['l1', 'Ieri am mers la lac cu tata.'],
    ['l2', 'Și apoi tata a aruncat undița.'],
    ['l3', 'Și apoi un pește mare trage de fir!'],
    ['l4', 'Și apoi l-am prins.'],
  ], 95, { m: 24 }, 75),
];
const CURAT = [
  { k: 'ct', w: 'Peștele norocos', m: 22, x: 312, y: 30, c: '#fde68a' },
  ...coloanaCuv([
    ['l1', 'Ieri am mers la lac cu tata.'],
    ['l2', 'Mai întâi, tata a aruncat undița.'],
    ['l3', 'După un timp, un pește mare a tras de fir!'],
    ['l4', 'Atunci l-am prins amândoi, cu greu.'],
    ['l5', 'În cele din urmă, l-am lăsat în lac, iar tata a zâmbit.'],
  ], 85, { m: 18, bg: VERDE }, 65),
];
const LISTA = coloanaCuv([
  ['c1', 'Am cele trei părți, cu alineat?'],
  ['c2', 'Am cuvinte de legătură diferite?'],
  ['c3', 'Am rămas la trecut și la aceeași persoană?'],
  ['c4', 'Am pus semnele și diacriticele?'],
], 80, { m: 21, bg: GALBEN }, 80);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja cuvintele ordinii și cele trei părți ale povestirii. Azi scriem o povestire adevărată, de la plan până la textul curat, ca scriitorii.' },
  { c: 'C', poza: 'gandeste', t: 'Și scriitorii fac plan? Credeam că scriu direct!' },
  { c: 'B', poza: 'arata', t: 'Aproape niciunul nu scrie direct. Scriitorii trec prin patru etape: fac un plan de idei, scriu pe ciornă, recitesc și corectează, apoi scriu curat. Le facem și noi azi.', s: { obiecte: ETAPE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O povestire scrisă despre o întâmplare se numește compunere narativă. Are trei părți, și fiecare începe cu alineat, adică puțin mai la dreapta.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Introducerea e scurtă: două sau trei propoziții. Ne spune când și unde s-a întâmplat și cine a participat. E ca începutul unui film: aflăm unde ne aflăm.', s: { obiecte: parte('p1') } },
  { c: 'B', poza: 'arata', t: 'Cuprinsul e partea cea mai lungă. Aici se petrece totul, în ordine. Are un moment important, adesea neașteptat, anunțat de cuvinte ca deodată sau dintr-odată.', s: { obiecte: parte('p2') } },
  { c: 'B', poza: 'arata', t: 'Încheierea spune cum s-a terminat întâmplarea și ce am simțit sau ce am învățat. Fără ea, cititorul rămâne cu povestea neterminată.', s: { obiecte: parte('p3') } },
  { c: 'B', q: { text: 'În ce parte spunem ce am învățat din întâmplare?', rostit: null, var: ['în încheiere', 'în introducere', 'în cuprins'], corect: 'în încheiere', bine: 'Bravo! Încheierea spune cum s-a terminat și ce am simțit sau am învățat.', rau: 'Introducerea spune când, unde, cine, iar cuprinsul ce s-a întâmplat. Ce am învățat spunem în încheiere.' }, s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Ascultă o povestire scrisă de mine: Pisoiul din cutia de pantofi. Introducerea: Vinerea trecută, eu și fratele meu ne întorceam acasă prin parc.', s: { obiecte: pisoi('r0') } },
  { c: 'B', poza: 'arata', t: 'Deodată, am auzit un mieunat subțire dintr-o tufă. Acolo, într-o cutie de pantofi, tremura un pisoi cenușiu. Îl luăm acasă? m-a întrebat fratele meu.', s: { obiecte: pisoi(['r1', 'r2', 'r3'], ALB) } },
  { c: 'B', poza: 'arata', t: 'Mai întâi, l-am învelit în fularul meu. Apoi l-am dus acasă. Mama a sunat la un adăpost, iar a doua zi pisoiul avea o familie. Am învățat că un gest mic poate salva o viață.', s: { obiecte: pisoi(['r4', 'r5', 'r6'], VERDE) } },
  { c: 'B', q: { text: 'Ce cuvânt anunță momentul neașteptat?', rostit: null, var: ['Deodată', 'Apoi', 'A doua zi'], corect: 'Deodată', bine: 'Corect! Deodată ne pregătește pentru surpriză: mieunatul din tufă.', rau: 'Apoi și a doua zi arată ordinea. Surpriza o anunță cuvântul deodată.' }, s: { obiecte: pisoi('r1', ALB) } },
  { c: 'B', poza: 'arata', t: 'Ai auzit vorbele fratelui? Într-o povestire, personajele pot vorbi. Vorbele lor le scriem pe rând nou, cu linia de dialog. Așa povestirea devine vie.', s: { obiecte: pisoi('r3', ALB) } },
  { c: 'B', poza: 'arata', t: 'Mai observă ceva: spun eu și noi, pentru că am trăit întâmplarea. Este o povestire la persoana întâi. Dacă povestesc ce a pățit altcineva, spun el, ea, ei: este persoana a treia.', s: { obiecte: PERSOANA } },
  { c: 'B', q: { text: '„Am alergat spre tufă și am deschis cutia.” La ce persoană e povestirea?', rostit: 'Am alergat spre tufă și am deschis cutia. La ce persoană este povestirea?', var: ['persoana întâi', 'persoana a treia'], corect: 'persoana întâi', bine: 'Bravo! Am alergat înseamnă eu am alergat: povestește chiar cel care a trăit întâmplarea.', rau: 'Am alergat și am deschis înseamnă eu am alergat, eu am deschis. Este persoana întâi.' }, s: { obiecte: PERSOANA } },
  { c: 'B', poza: 'arata', t: 'Cuvintele ordinii sunt mai multe decât știi. Pe lângă mai întâi, apoi și deodată, avem: a doua zi, după un timp, între timp, atunci. Când le schimbăm, textul nu mai sună ca o listă.', s: { obiecte: LEGATURI } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum scriem împreună. Prima etapă: planul de idei, ca o hartă a povestirii. Uite planul pentru o întâmplare la bunici, cu o găină fugită.', s: { obiecte: PLAN } },
  { c: 'C', poza: 'gandeste', t: 'Sâmbătă, la bunici, am hrănit găinile. Și apoi o găină a fugit. Și apoi am căutat-o. Și apoi am găsit-o.' },
  { c: 'B', poza: 'arata', t: 'Introducerea e bună: când, unde, cine. Dar în cuprins am auzit de trei ori și apoi. Hai să schimbăm: Deodată, găina moțată s-a strecurat prin gard. Am căutat-o prin toată curtea. În cele din urmă, am găsit-o la vecin, printre verze.', s: { obiecte: CIORNA_GAINA } },
  { c: 'B', q: { text: 'Ce am pus în locul primului „și apoi”?', rostit: 'Ce cuvânt am pus în locul primului și apoi?', var: ['Deodată', 'Mai întâi', 'Între timp'], corect: 'Deodată', bine: 'Bravo! Fuga găinii e momentul neașteptat, așa că îl anunțăm cu deodată.', rau: 'Fuga găinii e o surpriză. Am scris: Deodată, găina moțată s-a strecurat prin gard.' }, s: { obiecte: cu(CIORNA_GAINA, 'h2', { lumina: true, bg: GALBEN }) } },
  { c: 'C', poza: 'bucuros', t: 'Și încheierea: Am adus-o înapoi în brațe, iar bunica a râs cu lacrimi. De atunci, gardul are o scândură nouă!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Iar titlul îl alegem acum, la sfârșit, când știm toată povestea. Ce zici de Găina fugară? E scurt și te face curios.', s: { obiecte: [{ k: 'gn', e: '🐔', m: 110, x: 312, y: 130 }, fr('tt', 'Găina fugară', 290, { bg: GALBEN, m: 32 })] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: repetăm același cuvânt. Găina a fugit. Găina a intrat la vecin. Găina mânca varză. Îl înlocuim pe rând: ea, moțata, năzdrăvana.', s: { obiecte: [fr('k1', 'Găina a fugit. Găina a intrat la vecin. Găina mânca varză.', 110, { bg: ROSU, tai: true, m: 17 }), fr('k2', 'Găina a fugit. Ea a intrat la vecin.', 230, { bg: VERDE, m: 22 }), fr('k3', 'Năzdrăvana mânca varză!', 310, { bg: VERDE, m: 22 })] } },
  { c: 'B', q: { text: 'Cu ce putem înlocui al doilea „găina”?', rostit: 'Cu ce cuvânt putem înlocui cuvântul găina, a doua oară?', var: ['ea', 'el', 'noi'], corect: 'ea', bine: 'Corect! Găina este ea. Așa nu mai repetăm același cuvânt.', rau: 'Găina este ea, nu el sau noi: Găina a fugit. Ea a intrat la vecin.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: detaliile fără legătură. Dacă scriem despre găina fugară, nu povestim și ce film am văzut seara. Fiecare propoziție ajută întâmplarea să meargă înainte.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'Care propoziție nu se potrivește în povestirea cu găina?', rostit: null, var: ['Seara am văzut un film.', 'Găina s-a ascuns în varză.', 'Bunica a strigat-o.'], corect: 'Seara am văzut un film.', bine: 'Bravo! Filmul nu are legătură cu găina fugară. O lăsăm deoparte.', rau: 'Găina ascunsă și bunica care o strigă țin de întâmplare. Filmul de seară nu are legătură.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: povestea fără încheiere. Am căutat găina. Și gata! Cititorul rămâne cu întrebarea: oare au găsit-o? Spunem mereu cum s-a terminat.', s: { obiecte: [{ k: 'qq', e: '❓', m: 130, x: 312, y: 180 }] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: dialogul lipit de text. Vorbele unui personaj nu le înghesuim în mijlocul rândului. Le scriem pe rând nou, cu linia de dialog.', s: { obiecte: [fr('k1', 'Bunica a strigat – Unde ești, moțato?', 120, { bg: ROSU, tai: true, m: 22 }), fr('k2', 'Bunica a strigat:', 230, { bg: VERDE, m: 22 }), fr('k3', '– Unde ești, moțato?', 300, { bg: VERDE, m: 22 })] } },
  { c: 'B', q: { text: 'Unde scriem vorbele unui personaj?', rostit: null, var: ['pe rând nou', 'în titlu', 'la sfârșitul textului'], corect: 'pe rând nou', bine: 'Bravo! Fiecare replică începe pe rând nou, cu linia de dialog.', rau: 'Vorbele personajului încep pe rând nou, cu linia de dialog.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ultimele etape: recitim ciorna și o corectăm. Ne ajută o listă. Am cele trei părți, cu alineat? Am cuvinte de legătură diferite? Am rămas la trecut și la aceeași persoană? Am pus semnele și diacriticele?', s: { obiecte: LISTA } },
  { c: 'B', poza: 'arata', t: 'Uite ciorna unui copil, despre o zi la pescuit. Citește-o cu lista în minte.', s: { obiecte: CIORNA } },
  { c: 'B', q: { text: 'Ce greșeală de timp e în al treilea rând?', rostit: null, var: ['trage, nu a tras', 'un pește mare', 'nicio greșeală'], corect: 'trage, nu a tras', bine: 'Corect! Întâmplarea a trecut, deci scriem: un pește mare a tras de fir.', rau: 'Toată povestirea e la trecut: am mers, a aruncat. Deci scriem a tras, nu trage.' }, s: { obiecte: cu(CIORNA, 'l3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Și se repetă și apoi! Iar încheierea lipsește. Pot scrie: În cele din urmă, l-am lăsat înapoi în lac, iar tata a zâmbit larg.' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Uite ciorna îndreptată, cu titlul ales la sfârșit: Peștele norocos. Acum o putem scrie curat, cu alineat la fiecare parte.', s: { obiecte: CURAT } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum scriem o povestire.', s: { obiecte: [], card: { titlu: '⭐ Povestim în scris', randuri: ['Etapele: planul de idei, ciorna, recitim și corectăm, scriem curat.', 'Introducerea: când, unde, cine. Cuprinsul: întâmplarea, în ordine.', 'Încheierea: cum s-a terminat și ce am simțit sau am învățat.', 'Cuvinte de legătură variate; fiecare parte începe cu alineat.', 'Rămânem la trecut și la aceeași persoană; dialogul pe rând nou.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O povestire are introducere, cuprins și încheiere, scrise în ordine, la trecut.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce scriem în introducere?', null, 'când, unde, cine', ['cum s-a terminat', 'ce am învățat']),
    b('Ce cuvânt anunță o surpriză?', null, 'deodată', ['apoi', 'la sfârșit'], 'Deodată anunță ceva neașteptat.'),
    b('Cu ce începe fiecare parte a compunerii?', null, 'cu alineat', ['cu titlul', 'cu linia de dialog'], 'Alineatul înseamnă că începem puțin mai la dreapta.'),
    // mediu
    e('Care este prima etapă a scrierii?', null, 'planul de idei', ['textul curat', 'titlul'], 'Întâi plănuim, apoi scriem pe ciornă.'),
    e('Eu și Ana am plantat flori. La ce persoană e povestirea?', null, 'persoana întâi', ['persoana a treia'], 'Eu și noi arată persoana întâi.'),
    e('Unde scriem vorbele unui personaj?', null, 'pe rând nou', ['în titlu', 'la sfârșit'], 'Fiecare replică începe pe rând nou, cu linia de dialog.'),
    // de gândire
    e('Am urcat pe munte. Și apoi am mâncat. Și apoi am văzut o capră. Ce trebuie îmbunătățit?', null, 'repetarea lui și apoi', ['timpul verbelor', 'titlul'], 'Folosește cuvinte de legătură diferite: după un timp, deodată.'),
    e('Ieri am mers la grădina zoologică. Un leu ne privește. Ce nu e bine?', null, 'timpul verbului', ['ordinea', 'locul'], 'Am mers este la trecut. Rămânem la trecut: un leu ne-a privit.'),
  ];
}
