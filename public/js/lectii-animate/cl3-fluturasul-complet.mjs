// Limba și literatura română, clasa a III-a: Fluturașul, pe larg – textul funcțional prin care comunicăm rezultatele
// unui proiect; ce este un proiect (scopul, activitățile, participanții, durata, rezultatele); părțile fluturașului cu
// subtitluri: titlul care spune rezultatul, ce am făcut, rezultatele măsurabile (cifre, tabel), mulțumirile, îndemnul,
// cine l-a realizat; fluturașul față de afiș; exersăm: transformăm un text lung în fluturaș; capcane: rezultatele vagi,
// rezultatele exagerate, textul prea lung, informațiile fără legătură și datele personale; aplicăm: planul și fluturașul
// pentru grădina clasei, verificarea și împărțirea lui. Continuă cl3-fluturasul. Proiectele sunt inventate. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-fluturasul-complet', baza: 'cl3-fluturasul', titlu: 'Fluturașul: povestim rezultatele unui proiect', icon: '📄', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-fluturasul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const parte = (k, eticheta, w, y, bg) => [
  { k: `${k}e`, w: eticheta, box: true, bg, m: 16, x: 105, y },
  { k, w, box: true, m: 17, x: 395, y },
];
const PROIECT = [
  { k: 'pt', w: 'PROIECTUL CARTEA CĂLĂTOARE', box: true, bg: '#fde68a', m: 24, x: 312, y: 40 },
  ...parte('sc', 'Scopul', 'cărți pentru o școală de la țară', 105, '#e0f2fe'),
  ...parte('ac', 'Activități', 'strângem cărți, le punem etichete', 165, '#e0f2fe'),
  ...parte('pa', 'Cine', '4 clase și părinții', 225, '#e0f2fe'),
  ...parte('du', 'Durata', '3 săptămâni', 285, '#e0f2fe'),
  ...parte('re', 'Rezultate', '80 de cărți dăruite', 345, '#fde68a'),
];
const FLUT = [
  { k: 'tit', w: '80 DE CĂRȚI AU PORNIT LA DRUM', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 40 },
  { k: 'des', e: '📚🚌', x: 312, y: 95, m: 44 },
  ...parte('ce', 'Ce am făcut', 'Trei săptămâni am strâns cărți citite.', 155, '#e0f2fe'),
  ...parte('rez', 'Rezultate', '80 de cărți, de la 4 clase', 205, '#fde68a'),
  ...parte('mul', 'Mulțumim', 'părinților și doamnei bibliotecare', 255, '#e9d5ff'),
  ...parte('fa', 'Fă și tu!', 'Dăruiește o carte citită!', 305, '#fecdd3'),
  ...parte('aut', 'Realizat de', 'elevii clasei a III-a A', 355, '#f1f5f9'),
];
const lum = (chei) => cu(FLUT, chei, { lumina: true });
const SUBTITLURI = ['cee', 'reze', 'mule', 'fae', 'aute'];
const TABEL = [
  { k: 'th', w: 'Cărți strânse', box: true, bg: '#fde68a', m: 22, x: 312, y: 50 },
  ...[['s1', 'săptămâna 1', 18], ['s2', 'săptămâna 2', 25], ['s3', 'săptămâna 3', 37]].flatMap(([k, w, v], i) => [
    { k: `${k}a`, w, box: true, bg: '#e0f2fe', m: 20, x: 220, y: 120 + i * 70 },
    { k: `${k}b`, w: `${v} cărți`, box: true, m: 20, x: 420, y: 120 + i * 70 },
  ]),
  { k: 'tot', w: 'Total: 18 + 25 + 37 = 80 de cărți', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 340 },
];
const DOUA = [
  { k: 'a1', e: '📢', x: 160, y: 100, m: 90 },
  { k: 'a2', w: 'Afișul: ce va fi', box: true, bg: '#fde68a', m: 22, x: 160, y: 220 },
  { k: 'a3', w: 'stă lipit pe perete', box: true, m: 18, x: 160, y: 290 },
  { k: 'f1', e: '📄', x: 464, y: 100, m: 90 },
  { k: 'f2', w: 'Fluturașul: ce a fost', box: true, bg: '#bbf7d0', m: 22, x: 464, y: 220 },
  { k: 'f3', w: 'îl iei acasă și îl citești', box: true, m: 18, x: 464, y: 290 },
];
const PARAGRAF = [
  { k: 'pe', e: '🐦🏠', x: 312, y: 50, m: 50 },
  ...coloanaCuv([
    ['p1', 'În noiembrie, cu ajutorul părinților, am construit'],
    ['p2', 'căsuțe pentru păsări. Am făcut 12 căsuțe și le-am'],
    ['p3', 'agățat în copacii din curtea școlii. Toată iarna am'],
    ['p4', 'pus semințe în ele. Am văzut pițigoi, vrăbii și'],
    ['p5', 'chiar o ciocănitoare. Mulțumim părinților!'],
  ], 120, { m: 17, bg: '#f8fafc' }, 52),
];
const PASARI = [
  { k: 'tit', w: '12 CĂSUȚE PENTRU PĂSĂRI', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 40 },
  { k: 'des', e: '🐦🏠', x: 312, y: 95, m: 44 },
  ...parte('ce', 'Ce am făcut', 'Am construit căsuțe pentru păsări.', 155, '#e0f2fe'),
  ...parte('rez', 'Rezultate', '12 căsuțe, 3 feluri de păsări', 205, '#fde68a'),
  ...parte('mul', 'Mulțumim', 'părinților care ne-au ajutat', 255, '#e9d5ff'),
  ...parte('fa', 'Fă și tu!', '…', 305, '#fecdd3'),
  ...parte('aut', 'Realizat de', 'elevii clasei a III-a B', 355, '#f1f5f9'),
];
const VAG = [
  { k: 'v1', w: 'Am strâns foarte multe cărți.', box: true, bg: '#fecaca', m: 22, x: 312, y: 110, tai: true },
  { k: 'v2', w: 'Am strâns 80 de cărți.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 200 },
  { k: 'v3', w: 'Am strâns 100 de cărți.', box: true, bg: '#fecaca', m: 22, x: 312, y: 300, tai: true },
];
const PLAN = coloanaCuv([
  ['o1', 'Titlul: ce am reușit?'],
  ['o2', 'Ce am făcut?'],
  ['o3', 'Rezultate: ce putem număra?'],
  ['o4', 'Mulțumim: cine ne-a ajutat?'],
  ['o5', 'Fă și tu: ce poate face cititorul?'],
  ['o6', 'Realizat de: care clasă?'],
], 45, { m: 20, bg: '#e0f2fe' }, 62);
const GRADINA = [
  { k: 'tit', w: 'ROȘII DIN CURTEA ȘCOLII', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 40 },
  { k: 'des', e: '🍅🌱', x: 312, y: 95, m: 44 },
  ...parte('ce', 'Ce am făcut', 'Am plantat și am udat răsaduri.', 155, '#e0f2fe'),
  ...parte('rez', 'Rezultate', '30 de răsaduri, 8 kg de roșii', 205, '#fde68a'),
  ...parte('mul', 'Mulțumim', 'domnului îngrijitor al școlii', 255, '#e9d5ff'),
  ...parte('fa', 'Fă și tu!', 'Plantează un răsad pe balcon!', 305, '#fecdd3'),
  ...parte('aut', 'Realizat de', 'elevii clasei a III-a A', 355, '#f1f5f9'),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să facem un fluturaș. Este un text funcțional prin care le spunem altora ce rezultate a avut un proiect.', s: { obiecte: [{ k: 'des', e: '📄', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce se numește fluturaș?' },
  { c: 'B', poza: 'arata', t: 'Numele vine de la fluture. Fluturașul este o foaie mică și ușoară, care zboară din mână în mână. Îl primești, îl citești și îl poți lua acasă.', s: { obiecte: [{ k: 'des', e: '📄🦋', x: 312, y: 170, m: 130 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce este un proiect? Este o activitate făcută împreună, timp de mai multe zile, cu un scop. Un proiect are scop, activități, participanți, o durată și rezultate.', s: { obiecte: PROIECT } },
  { c: 'B', poza: 'arata', t: 'Proiectul nostru se numește Cartea călătoare. Patru clase au strâns, timp de trei săptămâni, cărți citite, pentru o școală de la țară. La final, optzeci de cărți au fost dăruite.', s: { obiecte: cu(PROIECT, ['sc', 're'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este scopul proiectului Cartea călătoare?', rostit: null, var: ['cărți pentru o școală', 'o excursie la țară', 'un concurs de lectură'], corect: 'cărți pentru o școală', bine: 'Bravo! Scopul spune de ce facem proiectul: ca o școală de la țară să primească cărți.', rau: 'Scopul este motivul proiectului: cărți pentru o școală de la țară.' } },
  { c: 'B', poza: 'arata', t: 'Iată fluturașul proiectului. Titlul spune chiar rezultatul: Optzeci de cărți au pornit la drum. Un titlu cu un număr atrage atenția și se ține minte ușor.', s: { obiecte: lum(['tit', 'des']) } },
  { c: 'B', poza: 'arata', t: 'Textul este împărțit în părți, fiecare cu un subtitlu: Ce am făcut, Rezultate, Mulțumim, Fă și tu, Realizat de. Subtitlurile te ajută să găsești repede ce cauți.', s: { obiecte: lum(SUBTITLURI) } },
  { c: 'B', q: { text: 'La ce ne ajută subtitlurile?', rostit: null, var: ['găsim repede o parte', 'umplem foaia', 'înlocuim titlul'], corect: 'găsim repede o parte', bine: 'Corect! Cine vrea doar rezultatele se uită direct la subtitlul Rezultate.', rau: 'Subtitlurile ne arată unde începe fiecare parte, ca să găsim repede ce ne interesează.' }, s: { obiecte: FLUT } },
  { c: 'B', poza: 'arata', t: 'Partea cea mai importantă sunt rezultatele. Le scriem cu cifre, ca să fie măsurabile, adică să le putem număra și verifica: optzeci de cărți, de la patru clase.', s: { obiecte: lum(['reze', 'rez']) } },
  { c: 'B', poza: 'arata', t: 'Rezultatele se pot arăta și într-un tabel. Prima săptămână, optsprezece cărți. A doua, douăzeci și cinci. A treia, treizeci și șapte. Împreună fac optzeci.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'În ce săptămână s-au strâns cele mai multe cărți?', rostit: null, var: ['în a treia', 'în prima', 'în a doua'], corect: 'în a treia', bine: 'Bravo! Treizeci și șapte este cel mai mare număr din tabel. Vestea despre proiect s-a dus din om în om.', rau: 'Comparăm numerele din tabel: optsprezece, douăzeci și cinci, treizeci și șapte. Cel mai mare e în a treia săptămână.' } },
  { c: 'B', poza: 'arata', t: 'Apoi le mulțumim celor care ne-au ajutat: părinților și doamnei bibliotecare. Urmează îndemnul pentru cititor: Dăruiește o carte citită! La sfârșit, cine a realizat fluturașul.', s: { obiecte: lum(['mule', 'mul', 'fae', 'fa', 'aute', 'aut']) } },
  { c: 'B', poza: 'arata', t: 'Și o diferență față de afiș. Afișul stă pe perete și anunță ce va fi. Fluturașul îl iei cu tine. Poate anunța și el ceva, dar noi îl folosim ca să spunem ce a fost: rezultatele.', s: { obiecte: DOUA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Clasa a treia B a scris despre proiectul ei un text lung. Hai să-l transformăm împreună într-un fluturaș. Citește-l cu atenție.', s: { obiecte: PARAGRAF } },
  { c: 'B', poza: 'gandeste', t: 'Ce titlu ai pune, ca să spună chiar rezultatul proiectului?' },
  { c: 'C', poza: 'gandeste', t: 'Douăsprezece căsuțe pentru păsări!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine: titlul are rezultatul în el. Acum împărțim textul pe subtitluri. Ce am făcut: am construit căsuțe. Rezultate: douăsprezece căsuțe și trei feluri de păsări. Mulțumim: părinților.', s: { obiecte: PASARI } },
  { c: 'B', q: { text: 'Ce rând merge la Rezultate?', rostit: null, var: ['au venit trei feluri de păsări', 'am lucrat cu părinții', 'ne-a plăcut mult'], corect: 'au venit trei feluri de păsări', bine: 'Corect! Pițigoii, vrăbiile și ciocănitoarea se pot număra: trei feluri de păsări.', rau: 'Un rezultat se poate număra sau verifica. Trei feluri de păsări este un rezultat.' }, s: { obiecte: cu(PASARI, ['reze', 'rez'], { lumina: true }) } },
  { c: 'B', q: { text: 'Lipsește îndemnul. Care se potrivește?', rostit: null, var: ['Pune și tu semințe iarna!', 'Păsările au pene.', 'Am lucrat mult.'], corect: 'Pune și tu semințe iarna!', bine: 'Bravo! Îndemnul îi spune cititorului ce poate face și el, chiar de mâine.', rau: 'Îndemnul îi spune cititorului ce să facă: Pune și tu semințe iarna!' }, s: { obiecte: cu(PASARI, ['fae', 'fa'], { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: rezultatele vagi. Am strâns foarte multe cărți nu spune nimic precis: cât înseamnă multe? Scriem exact: optzeci de cărți.', s: { obiecte: VAG.slice(0, 2) } },
  { c: 'B', q: { text: 'Care rezultat este scris clar?', rostit: null, var: ['Am plantat cincisprezece copaci.', 'Am plantat mulți copaci.', 'Am plantat niște copaci.'], corect: 'Am plantat cincisprezece copaci.', bine: 'Corect! Numărul exact arată clar ce am reușit și poate fi verificat.', rau: 'Mulți și niște nu spun cât. Rezultatul clar are un număr: cincisprezece copaci.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: rezultatele exagerate. Dacă am strâns optzeci de cărți, nu scriem o sută, ca să sune mai bine. Rezultatele trebuie să fie adevărate, ca oamenii să aibă încredere în noi.', s: { obiecte: VAG } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: prea mult text, scris mărunt. Fluturașul se citește în câteva minute. Folosim rânduri scurte, subtitluri și, unde se potrivește, un tabel.', s: { obiecte: PARAGRAF } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: informații fără legătură sau date personale. Scriem doar ce ține de proiect. La Realizat de scriem clasa, nu telefonul sau adresa unui copil.' },
  { c: 'B', q: { text: 'Care propoziție NU are loc pe fluturașul despre căsuțele pentru păsări?', rostit: 'Care propoziție nu are loc pe fluturașul despre căsuțele pentru păsări?', var: ['Fratele meu are o bicicletă.', 'Au venit și pițigoi.', 'Pune semințe iarna!'], corect: 'Fratele meu are o bicicletă.', bine: 'Bravo! Bicicleta fratelui nu are nicio legătură cu proiectul.', rau: 'Pițigoii și semințele țin de proiect. Bicicleta fratelui nu are legătură cu el.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum faci tu un fluturaș. Clasa a treia A a avut o grădină în curtea școlii. Înainte să scrii, faci planul pe ciornă, răspunzând la aceste întrebări.', s: { obiecte: PLAN } },
  { c: 'C', poza: 'bucuros', t: 'Titlul: Roșii din curtea școlii! Am plantat treizeci de răsaduri, iar în septembrie am cules opt kilograme de roșii.' },
  { c: 'B', poza: 'bucuros', t: 'Minunat, rezultatele sunt clare! Adăugăm mulțumirea pentru domnul îngrijitor, care a udat grădina în vacanță. Și un îndemn: Plantează un răsad pe balcon!', s: { obiecte: GRADINA } },
  { c: 'B', q: { text: 'Ce faci după ce ai scris fluturașul?', rostit: null, var: ['îl verifici', 'îl arunci', 'mai adaugi glume'], corect: 'îl verifici', bine: 'Corect! Verifici scrierea, cifrele și dacă ai toate părțile.', rau: 'Înainte să-l împarți, îl verifici: scrierea corectă, cifrele și toate părțile.' } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, tipărim atâtea fluturași câte familii sunt, nu mai mulți. Îi împărțim părinților și colegilor. Iar un fluturaș citit nu se aruncă pe jos: se pune la hârtie, în containerul albastru.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum facem un fluturaș.', s: { obiecte: [], card: { titlu: '⭐ Fluturașul', randuri: ['Este o foaie mică, dată din mână în mână, care spune rezultatele unui proiect.', 'Titlul atrage atenția, uneori chiar cu rezultatul.', 'Subtitluri: Ce am făcut, Rezultate, Mulțumim, Fă și tu, Realizat de.', 'Rezultatele sunt exacte și adevărate, cu cifre sau într-un tabel.', 'Rânduri scurte, doar despre proiect, fără date personale.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fluturașul are titlu, ce am făcut, rezultate, mulțumiri, un îndemn și cine l-a realizat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce le spune oamenilor fluturașul nostru?', null, 'rezultatele proiectului', ['prețul cărților', 'orarul clasei']),
    b('Cum scriem rezultatele?', null, 'cu cifre exacte', ['cu cuvântul multe', 'în versuri'], 'Rezultatele exacte se pot număra și verifica.'),
    b('Ce parte îi spune cititorului ce poate face și el?', null, 'îndemnul', ['titlul', 'mulțumirile']),
    // mediu
    e('Care este un rezultat măsurabil?', null, 'Am strâns zece saci.', ['A fost frumos.', 'Ne-am distrat.'], 'Un rezultat măsurabil se poate număra.'),
    e('La ce ne ajută subtitlurile?', null, 'găsim repede o parte', ['umplem foaia', 'înlocuim titlul'], 'Fiecare subtitlu arată unde începe o parte a fluturașului.'),
    e('Săptămâna 1: 15 cărți. Săptămâna 2: 20 de cărți. Săptămâna 3: 25 de cărți. Câte cărți în total?', 'În prima săptămână, cincisprezece cărți. În a doua, douăzeci. În a treia, douăzeci și cinci. Câte cărți s-au strâns în total?', 60, [50, 55], 'Cincisprezece și douăzeci fac treizeci și cinci. Cu încă douăzeci și cinci fac șaizeci.'),
    // de gândire
    e('Am strâns 80 de cărți. Ce scriem pe fluturaș?', 'Am strâns optzeci de cărți. Ce scriem pe fluturaș?', 'optzeci de cărți', ['o sută de cărți', 'sute de cărți'], 'Rezultatele trebuie să fie adevărate. Nu le exagerăm.'),
    e('Ce propoziție NU are loc pe fluturașul despre grădina clasei?', 'Ce propoziție nu are loc pe fluturașul despre grădina clasei?', 'Am o pisică acasă.', ['Am cules roșii.', 'Plantează și tu!'], 'Pe fluturaș punem doar ce are legătură cu proiectul.'),
  ];
}
