// Limba și literatura română, clasa a IV-a (varianta Completă): diagrama Venn, pe larg – termenii (asemănarea,
// deosebirea, criteriul de comparație, zona comună); cei cinci pași ai construcției; comparăm două texte despre
// aceeași temă (o poezie și un text informativ: textul literar și textul nonliterar); comparăm personajele unei
// fabule; capcane: aceeași idee în ambele părți, deosebiri fără pereche (criterii diferite), ideea de la mijloc
// adevărată doar pentru unul (verificarea cu „și…, și…”); aplicăm: textul de comparație (la fel ca, amândoi;
// pe când, spre deosebire de) și alegerea între diagrama Venn și tabel. Varianta De bază: cl4-diagrama-venn.
// Texte originale: poezia „Ghiocelul” și textul informativ despre ghiocel, de Bipo; fabula „Greierele și furnica”
// (din folclorul fabulelor, povestită de Bipo). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-diagrama-venn-complet', baza: 'cl4-diagrama-venn', titlu: 'Diagrama Venn: asemănări și deosebiri', icon: '⭕', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-diagrama-venn'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true });
const XV = [110, 312, 514];
const BG = ['#fecdd3', '#e9d5ff', '#bfdbfe'];
// o diagramă Venn: capetele celor trei zone, câte un emoji și ideile din fiecare zonă (câte un rând pe criteriu)
const venn = (capete, emoji, zone, m = 16) => [
  ...capete.map((w, i) => ({ k: `vc${i}`, w, box: true, bg: BG[i], m: 17, x: XV[i], y: 45 })),
  ...emoji.map((e, i) => ({ k: `ve${i}`, e, x: XV[i], y: 115, m: 54 })),
  ...zone.flatMap((lista, i) => lista.map(([k, w, rand]) => ({ k, w, box: true, bg: BG[i], m, x: XV[i], y: 190 + rand * 56 }))),
];
// doar capetele și ideile numite
const doar = (lista, chei) => lista.filter((o) => /^v[ce]\d$/.test(o.k) || chei.includes(o.k));

const TERMENI = coloanaCuv([
  ['t1', 'asemănarea: ce au la fel amândouă'],
  ['t2', 'deosebirea: ce are doar unul dintre ele'],
  ['t3', 'criteriul: aspectul după care comparăm'],
  ['t4', 'zona comună: mijlocul, unde cercurile se suprapun'],
], 80, { m: 19, bg: '#e0f2fe' }, 78);
const PASI5 = [
  { k: 'ph', w: 'Construim o diagramă Venn', m: 24, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['s1', 'Aleg cele două lucruri pe care le compar.'],
    ['s2', 'Stabilesc criteriile de comparație.'],
    ['s3', 'La fiecare criteriu: la fel sau diferit?'],
    ['s4', 'La fel: la mijloc. Diferit: în părți, în pereche.'],
    ['s5', 'Verific fiecare idee de la mijloc.'],
  ], 100, { m: 18, bg: '#bbf7d0' }, 62),
];

const POEZIE = [
  { k: 'pt', w: 'Ghiocelul', x: 312, y: 45, m: 28, c: '#fde68a' },
  ...coloanaCuv([
    ['v1', 'Sub zăpada subțirică'],
    ['v2', 'A ieșit un ghiocel.'],
    ['v3', 'Nu-i e frig, nu-i e frică:'],
    ['v4', 'Primăvara-i lângă el!'],
  ], 110, { m: 22, bg: '#fef3c7' }, 58),
  { k: 'pe', e: '❄️', x: 312, y: 360, m: 50 },
];
const INFO = [
  { k: 'it', w: 'Ghiocelul', x: 312, y: 45, m: 28, c: '#fde68a' },
  ...coloanaCuv([
    ['i1', 'Ghiocelul este o plantă mică, cu flori albe.'],
    ['i2', 'Înflorește la sfârșitul iernii, uneori chiar prin zăpadă.'],
    ['i3', 'Sub pământ are un bulb, în care își păstrează hrana.'],
  ], 120, { m: 17, bg: '#e0f2fe' }, 70),
  { k: 'pe', e: '🌱', x: 312, y: 350, m: 50 },
];
const TEXTE = venn(['doar POEZIA', 'AMÂNDOUĂ', 'doar TEXTUL INFORMATIV'], ['📜', '🤍', '📘'], [
  [['p1', 'versuri și rimă', 1], ['p2', 'exprimă emoții', 2], ['p3', 'floarea pare o ființă', 3]],
  [['c1', 'despre ghiocel', 0], ['c2', 'pomenesc zăpada', 1]],
  [['n1', 'scris în proză', 1], ['n2', 'dă informații exacte', 2], ['n3', 'o plantă cu bulb', 3]],
], 15);
const LITERAR = [
  { k: 'li', e: '📜', x: 160, y: 120, m: 80 },
  { k: 'ni', e: '📘', x: 464, y: 120, m: 80 },
  { k: 'lw', w: 'text literar', box: true, bg: '#fecdd3', m: 24, x: 160, y: 230 },
  { k: 'nw', w: 'text nonliterar', box: true, bg: '#bfdbfe', m: 24, x: 464, y: 230 },
  { k: 'll', w: 'emoții, imagini', m: 18, c: '#fecdd3', x: 160, y: 300 },
  { k: 'nl', w: 'informații adevărate', m: 18, c: '#bfdbfe', x: 464, y: 300 },
];

const FABULA = [
  { k: 'ft', w: 'Greierele și furnica', x: 312, y: 45, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['f0', 'Toată vara, furnica a cărat grăunțe în mușuroi.'],
    ['f1', 'Greierele cânta la umbră și râdea de ea.'],
    ['f2', 'Când a venit iarna, furnica avea hrană destulă,'],
    ['f3', 'iar greierele, flămând, a bătut la ușa ei.'],
  ], 110, { m: 18 }, 62),
  { k: 'fe', e: '🐜 🦗', x: 312, y: 360, m: 50 },
];
const INSECTE = venn(['doar FURNICA', 'AMÂNDOI', 'doar GREIERELE'], ['🐜', '🌾', '🦗'], [
  [['a1', 'muncește vara', 1], ['a2', 'iarna are hrană', 2], ['a3', 'prevăzătoare', 3]],
  [['m1', 'sunt insecte', 0], ['m2', 'trăiesc pe câmp', 1]],
  [['g1', 'cântă vara', 1], ['g2', 'iarna flămânzește', 2], ['g3', 'nepăsător', 3]],
]);
const DUBLU = [
  ...doar(INSECTE, ['m1']),
  { k: 'a1', w: 'trăiesc pe câmp', box: true, tai: true, bg: '#fecdd3', m: 16, x: XV[0], y: 246 },
  { k: 'g1', w: 'trăiesc pe câmp', box: true, tai: true, bg: '#bfdbfe', m: 16, x: XV[2], y: 246 },
  { k: 'm2', w: 'trăiesc pe câmp', box: true, bg: '#e9d5ff', m: 16, x: XV[1], y: 246, lumina: true },
];
const FARA_PERECHE = [
  ...doar(INSECTE, ['m1', 'm2']),
  { k: 'a1', w: 'muncește vara', box: true, bg: '#fecdd3', m: 16, x: XV[0], y: 246, lumina: true },
  { k: 'g2', w: 'iarna flămânzește', box: true, tai: true, bg: '#bfdbfe', m: 16, x: XV[2], y: 246 },
  { k: 'g1', w: 'cântă vara', box: true, bg: '#bbf7d0', m: 16, x: XV[2], y: 310, lumina: true },
];
const MIJLOC_GRESIT = [
  ...doar(INSECTE, ['m1', 'm2', 'a1', 'g1']),
  { k: 'a2', w: 'au hrană iarna', box: true, bg: '#fecdd3', m: 16, x: XV[1], y: 302, lumina: true },
];

const COMPARATIE = [
  { k: 'ct', w: 'Greierele și furnica', x: 312, y: 40, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['x1', 'Și greierele, și furnica sunt insecte care trăiesc pe câmp.'],
    ['x2', 'Vara, furnica muncește, pe când greierele cântă.'],
    ['x3', 'Spre deosebire de furnică, greierele nu are hrană iarna.'],
    ['x4', 'Furnica este prevăzătoare, iar greierele, nepăsător.'],
  ], 105, { m: 16, bg: '#e0f2fe' }, 68),
];
const ALEGERE = [
  { k: 'al1', e: '⭕', x: 160, y: 120, m: 90 },
  { k: 'al2', e: '📋', x: 464, y: 120, m: 90 },
  { k: 'aw1', w: 'diagrama Venn', box: true, bg: '#e9d5ff', m: 22, x: 160, y: 240 },
  { k: 'aw2', w: 'tabelul', box: true, bg: '#fde68a', m: 22, x: 464, y: 240 },
  { k: 'al3', w: 'pentru două lucruri', m: 18, c: '#e9d5ff', x: 160, y: 300 },
  { k: 'al4', w: 'pentru mai multe lucruri', m: 18, c: '#fde68a', x: 464, y: 300 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg diagrama Venn. Comparăm în fiecare zi: două ghiozdane în magazin, două echipe, două cărți.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja: asemănările la mijloc, deosebirile în părți. Ce mai e de învățat?' },
  { c: 'B', poza: 'arata', t: 'Destule lucruri! Întâi, termenii exacți. Asemănarea este ce au la fel amândouă, iar deosebirea, ce are doar unul. Criteriul este aspectul după care comparăm. Zona comună este mijlocul, unde cercurile se suprapun.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Ce este un criteriu de comparație?', rostit: null, var: ['aspectul după care compar', 'ce au la fel', 'titlul textului'], corect: 'aspectul după care compar', bine: 'Corect! Culoarea, mărimea sau felul de a fi sunt criterii. La fiecare criteriu ne întrebăm: e la fel sau e diferit?', rau: 'Ce au la fel se numește asemănare. Criteriul este aspectul după care comparăm, de exemplu culoarea sau gustul.' }, s: { obiecte: lumina(TERMENI, 't3') } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O diagramă Venn se construiește în cinci pași. Ultimul pas, verificarea, îl învățăm la capcane.', s: { obiecte: PASI5 } },
  { c: 'B', poza: 'arata', t: 'Azi comparăm chiar două texte despre aceeași floare. Primul este o poezie scrisă de mine. Sub zăpada subțirică a ieșit un ghiocel. Nu-i e frig, nu-i e frică: primăvara-i lângă el!', s: { obiecte: POEZIE } },
  { c: 'B', poza: 'arata', t: 'Al doilea este un text informativ. Ghiocelul este o plantă mică, cu flori albe. Înflorește la sfârșitul iernii, uneori chiar prin zăpadă. Sub pământ are un bulb, în care își păstrează hrana.', s: { obiecte: INFO } },
  { c: 'B', poza: 'arata', t: 'Alegem criteriile: despre ce vorbesc, cum sunt scrise, ce vor să ne transmită și cum ne arată floarea. La primul criteriu, răspunsul e același: amândouă vorbesc despre ghiocel.', s: { obiecte: lumina(doar(TEXTE, ['c1']), 'c1') } },
  { c: 'B', q: { text: 'Amândouă textele pomenesc zăpada. Unde scriem?', rostit: null, var: ['la mijloc', 'doar la poezie', 'doar la textul informativ'], corect: 'la mijloc', bine: 'Bravo! Zăpada apare în ambele texte: sub zăpada subțirică și uneori chiar prin zăpadă. E o asemănare.', rau: 'Zăpada apare și în poezie, și în textul informativ. Ce e la fel stă în zona comună.' }, s: { obiecte: doar(TEXTE, ['c1']) } },
  { c: 'B', q: { text: 'Poezia are versuri și rimă. Ce scriem la textul informativ, pe același criteriu?', rostit: null, var: ['scris în proză', 'are un titlu', 'despre ghiocel'], corect: 'scris în proză', bine: 'Corect! Criteriul este cum sunt scrise. Poezia are versuri, iar textul informativ e scris în proză, în propoziții care curg pe rând.', rau: 'Căutăm același criteriu, cum sunt scrise. Opusul versurilor este proza. Despre ghiocel ar fi o asemănare.' }, s: { obiecte: lumina(doar(TEXTE, ['c1', 'c2', 'p1']), 'p1') } },
  { c: 'B', poza: 'arata', t: 'Ultimele criterii. Poezia exprimă emoții, iar ghiocelul pare o ființă căreia nu-i e frică. Textul informativ dă informații exacte și ne arată ghiocelul ca pe o plantă cu bulb.', s: { obiecte: TEXTE } },
  { c: 'B', poza: 'arata', t: 'Diagrama ne-a arătat ceva important. Poezia este un text literar, care ne transmite emoții și imagini. Textul informativ este un text nonliterar, care ne dă informații adevărate, pe care le putem verifica.', s: { obiecte: LITERAR } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum comparăm personajele unei fabule vechi, povestită în multe feluri: Greierele și furnica. Toată vara, furnica a cărat grăunțe în mușuroi. Greierele cânta la umbră și râdea de ea.', s: { obiecte: lumina(FABULA, ['f0', 'f1']) } },
  { c: 'B', poza: 'arata', t: 'Când a venit iarna, furnica avea hrană destulă. Greierele, flămând, a bătut la ușa ei.', s: { obiecte: lumina(FABULA, ['f2', 'f3']) } },
  { c: 'B', poza: 'arata', t: 'Criteriile noastre: ce sunt, unde trăiesc, ce fac vara, ce au iarna și cum sunt ca fire. Începe tu cu primele două!', s: { obiecte: doar(INSECTE, []) } },
  { c: 'C', poza: 'bucuros', t: 'Amândoi sunt insecte și trăiesc pe câmp, deci le scriu în zona comună.', s: { obiecte: lumina(doar(INSECTE, ['m1', 'm2']), ['m1', 'm2']) } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Urmează criteriul ce fac vara: furnica muncește, iar greierele cântă. Am scris perechea în părți, una în dreptul celeilalte.', s: { obiecte: lumina(doar(INSECTE, ['m1', 'm2', 'a1', 'g1']), ['a1', 'g1']) } },
  { c: 'B', q: { text: 'Ce scriem în partea greierelui, la criteriul ce au iarna?', rostit: null, var: ['iarna flămânzește', 'iarna are hrană', 'sunt insecte'], corect: 'iarna flămânzește', bine: 'Bravo! Furnica are hrană iarna, iar greierele flămânzește. Sunt o pereche de deosebiri, pe același criteriu.', rau: 'Iarna are hrană este furnica. Textul spune că greierele era flămând, deci scriem: iarna flămânzește.' }, s: { obiecte: lumina(doar(INSECTE, ['m1', 'm2', 'a1', 'g1', 'a2']), 'a2') } },
  { c: 'B', poza: 'arata', t: 'Ultimul criteriu este felul lor de a fi. Furnica se gândește din timp la iarnă, deci este prevăzătoare. Greierele nu-și face griji pentru ziua de mâine, deci este nepăsător.', s: { obiecte: lumina(INSECTE, ['a3', 'g3']) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: aceeași idee, scrisă în ambele părți. Dacă scrii trăiesc pe câmp și la furnică, și la greiere, ai găsit de fapt o asemănare. Locul ei este în zona comună, o singură dată.', s: { obiecte: DUBLU } },
  { c: 'B', q: { text: 'Un coleg a scris are șase picioare în ambele părți. Ce trebuie să facă?', rostit: null, var: ['s-o mute la mijloc', 's-o lase așa', 's-o șteargă de tot'], corect: 's-o mute la mijloc', bine: 'Corect! Dacă ideea e adevărată pentru amândoi, este o asemănare. O scriem o singură dată, în zona comună.', rau: 'Ideea nu e greșită, doar e pusă în locul greșit. E adevărată pentru amândoi, deci o mutăm la mijloc.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: deosebiri fără pereche. În dreptul lui muncește vara cineva a scris iarna flămânzește. Sunt criterii diferite, vara și iarna, așa că nu le putem compara. În dreptul lui muncește vara punem cântă vara.', s: { obiecte: FARA_PERECHE } },
  { c: 'B', q: { text: 'Care idee face pereche cu: furnica este prevăzătoare?', rostit: null, var: ['greierele e nepăsător', 'greierele cântă', 'sunt insecte'], corect: 'greierele e nepăsător', bine: 'Bravo! Amândouă vorbesc despre același criteriu, felul de a fi. Prevăzătoare și nepăsător sunt o pereche.', rau: 'Prevăzătoare spune cum e furnica ca fire. Perechea ei trebuie să spună cum e greierele ca fire: nepăsător.' }, s: { obiecte: doar(INSECTE, ['m1', 'm2', 'a3']) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: în zona comună ajunge ceva adevărat doar pentru unul. Ne ajută verificarea. Citim fiecare idee de la mijloc începând cu și furnica, și greierele. Dacă propoziția e adevărată, ideea e la locul ei.', s: { obiecte: MIJLOC_GRESIT } },
  { c: 'B', q: { text: 'Verificăm: și furnica, și greierele au hrană iarna. E adevărat?', rostit: null, var: ['nu, o mutăm la furnică', 'da, rămâne la mijloc'], corect: 'nu, o mutăm la furnică', bine: 'Corect! Doar furnica are hrană iarna. Verificarea a prins greșeala, iar ideea trece în partea furnicii.', rau: 'Greierele era flămând, deci propoziția nu e adevărată. Ideea e doar a furnicii și trece în partea ei.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum scriem din diagramă un text de comparație. Începem cu asemănările, apoi trecem la deosebiri, pereche după pereche. Pentru deosebiri avem cuvinte noi: pe când și spre deosebire de.', s: { obiecte: lumina(COMPARATIE, ['x2', 'x3']) } },
  { c: 'C', poza: 'bucuros', t: 'Spre deosebire de greiere, furnica s-a gândit din timp la iarnă.' },
  { c: 'B', q: { text: 'Ce cuvinte arată o deosebire?', rostit: null, var: ['spre deosebire de', 'la fel ca', 'amândoi'], corect: 'spre deosebire de', bine: 'Bravo! Spre deosebire de, pe când, iar și în schimb leagă deosebiri. La fel ca și amândoi arată asemănări.', rau: 'La fel ca și amândoi arată ce e la fel. Pentru ce e diferit spunem spre deosebire de, pe când sau în schimb.' }, s: { obiecte: COMPARATIE } },
  { c: 'B', poza: 'arata', t: 'Încă un lucru pe care îl știe un cititor bun: când alege diagrama Venn și când tabelul. Diagrama Venn e potrivită când comparăm două lucruri. Când comparăm mai multe, după aceleași criterii, tabelul e mai ușor de citit.', s: { obiecte: ALEGERE } },
  { c: 'B', q: { text: 'Vrei să compari cinci animale după hrană și casă. Ce folosești?', rostit: null, var: ['tabelul', 'diagrama Venn', 'lanțul'], corect: 'tabelul', bine: 'Corect! Cinci animale nu încap frumos în două cercuri. Tabelul are câte un rând pentru fiecare animal și câte o coloană pentru fiecare criteriu.', rau: 'Diagrama Venn e bună pentru două lucruri. Pentru cinci animale, tabelul are loc pentru toate: un rând pentru fiecare.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum construim și folosim diagrama Venn.', s: { obiecte: [], card: { titlu: '⭐ Diagrama Venn', randuri: ['Criteriul: aspectul după care compar.', 'Asemănările în zona comună, deosebirile în părți, în perechi.', 'Comparăm lucruri, personaje și chiar texte.', 'Verific mijlocul: e adevărat pentru amândouă?', 'În text: amândoi, la fel ca; pe când, spre deosebire de.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Asemănările stau în zona comună, deosebirile în părți, în perechi, pe același criteriu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Unde scriem asemănările într-o diagramă Venn?', null, 'în zona comună', ['în stânga', 'în dreapta'], 'Zona comună este mijlocul, unde cercurile se suprapun.'),
    b('Ce este o deosebire?', null, 'ce are doar unul', ['ce au amândoi', 'titlul textului']),
    b('Și furnica, și greierele sunt insecte. Unde scriem?', null, 'la mijloc', ['doar la furnică', 'doar la greiere']),
    // mediu
    e('Poezia are versuri. Textul informativ este scris…', 'Poezia are versuri. Cum este scris textul informativ?', 'în proză', ['în versuri', 'cu rimă'], 'Pe același criteriu, cum sunt scrise, versurilor le răspunde proza.'),
    e('Lămâia e acră. Ce scriem la portocală, pe același criteriu?', null, 'e dulce', ['e rotundă', 'are coajă'], 'Criteriul este gustul, deci perechea spune tot un gust.'),
    e('Cum verificăm o idee din zona comună?', null, 'e adevărată pentru amândouă?', ['e scrisă frumos?', 'e cea mai lungă?'], 'Citim ideea începând cu și unul, și celălalt.'),
    // de gândire
    e('Vrei să compari șase orașe după râu și munți. Ce folosești?', null, 'tabelul', ['diagrama Venn', 'ciorchinele'], 'Pentru mai mult de două lucruri, tabelul e mai potrivit.'),
    e('Un coleg a scris „au aripi” și la albină, și la fluture. Ce trebuie să facă?', 'Un coleg a scris au aripi și la albină, și la fluture. Ce trebuie să facă?', 's-o mute la mijloc', ['s-o lase așa', 's-o șteargă'], 'Ce e adevărat pentru amândouă este o asemănare.'),
  ];
}
