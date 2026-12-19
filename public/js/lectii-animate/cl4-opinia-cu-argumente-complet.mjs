// Limba și literatura română, clasa a IV-a (varianta Completă): îmi susțin opinia despre mesajul textului, pe larg –
// termenii (mesajul, opinia, argumentul, dovada, citatul, concluzia); cum găsim mesajul (ce se schimbă de la început
// la final și de ce); răspunsul argumentat în patru părți (opinia, primul argument, al doilea argument, concluzia);
// argumentul = dovada din text + explicația ei; cuvintele de legătură (în primul rând, în al doilea rând, de exemplu,
// așadar); citatul exact sau dovada spusă cu vorbele mele; un text, mai multe mesaje; capcane: dovada nelegată de
// opinie, citatul schimbat, dovada din viața mea în locul celei din text, alegem doar ce ne convine, respingem opinia
// altuia doar pentru că e diferită; aplicăm pe un text nou. Varianta De bază: cl4-opinia-cu-argumente.
// Texte originale: „Vioara din pod” și „Vecinul de la etajul patru”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-opinia-cu-argumente-complet', baza: 'cl4-opinia-cu-argumente', titlu: 'Îmi susțin părerea cu exemple din text', icon: '📌', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-opinia-cu-argumente'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TERMENI = coloanaCuv([
  ['m1', 'mesajul: ce ne învață textul'],
  ['m2', 'opinia: ce cred eu despre mesaj'],
  ['m3', 'argumentul: motivul pentru care cred asta'],
  ['m4', 'dovada: elementul din text care sprijină argumentul'],
], 80, { m: 20, bg: '#e0f2fe' }, 76);
const VIOARA = [
  { k: 'titlu', w: 'Vioara din pod', x: 312, y: 30, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['v0', 'În podul bunicii, Ruxandra a găsit o vioară veche, prăfuită.'],
    ['v1', 'Bunica i-a spus: „Era a mea. Dacă vrei, te învăț s-o cânți.”'],
    ['v2', 'Primele sunete scârțâiau ca o ușă neunsă, iar fratele ei râdea.'],
    ['v3', 'Ruxandra a exersat în fiecare zi, câte o jumătate de oră.'],
    ['v4', 'De câteva ori a vrut să renunțe, dar a luat iar vioara.'],
    ['v5', 'După o iarnă întreagă, la ziua bunicii, a cântat un cântec vechi.'],
    ['v6', 'Bunica a plâns de bucurie, iar fratele a aplaudat primul.'],
  ], 74, { m: 16 }, 48),
];
const lumina = (chei) => cu(VIOARA, chei, { lumina: true, bg: '#fde68a' });
const parti = (a, b, c, d) => [
  { k: 's1', w: a, l: 'opinia', box: true, bg: '#fde68a', m: 17, x: 312, y: 55 },
  { k: 's2', w: b, l: 'primul argument', box: true, bg: '#bbf7d0', m: 17, x: 312, y: 145 },
  { k: 's3', w: c, l: 'al doilea argument', box: true, bg: '#bbf7d0', m: 17, x: 312, y: 235 },
  { k: 's4', w: d, l: 'concluzia', box: true, bg: '#bfdbfe', m: 17, x: 312, y: 325 },
];
const STRUCT = parti('Cred că textul ne învață că…', 'În primul rând, … Asta arată că…', 'În al doilea rând, … Asta arată că…', 'Așadar, …');
const ARG = [
  { k: 'g1', w: 'În primul rând, Ruxandra a exersat în fiecare zi.', l: 'dovada din text', box: true, bg: '#bbf7d0', m: 19, x: 312, y: 100 },
  { k: 'g2', w: '+', m: 40, x: 312, y: 180, c: '#fde68a' },
  { k: 'g3', w: 'Asta arată că n-a renunțat după primele încercări.', l: 'explicația', box: true, bg: '#fde68a', m: 19, x: 312, y: 260 },
  { k: 'g4', w: '= argumentul', m: 24, x: 312, y: 350, c: '#bbf7d0' },
];
const PLIN = parti('Cred că textul ne învață că răbdarea aduce rezultate.', 'În primul rând, a exersat în fiecare zi.', 'În al doilea rând, n-a renunțat când i-a fost greu.', 'Așadar, munca ei a adus bucuria de la final.');
const LEGATURA = [
  { k: 'cl1', w: 'în primul rând', box: true, bg: '#bbf7d0', m: 22, x: 170, y: 110 },
  { k: 'cl2', w: 'în al doilea rând', box: true, bg: '#bbf7d0', m: 22, x: 454, y: 110 },
  { k: 'cl3', w: 'de exemplu', box: true, bg: '#fde68a', m: 22, x: 170, y: 210 },
  { k: 'cl4', w: 'așadar', box: true, bg: '#bfdbfe', m: 22, x: 454, y: 210 },
  { k: 'cl5', w: 'Cuvintele de legătură țin ideile în ordine.', m: 20, x: 312, y: 320 },
];
const CITAT = [
  { k: 'ci1', w: 'Citatul: cuvintele exacte, între ghilimele', box: true, bg: '#fde68a', m: 22, x: 312, y: 90 },
  { k: 'ci2', w: '„Era a mea. Dacă vrei, te învăț s-o cânți.”', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 200 },
  { k: 'ci3', w: 'sau cu vorbele mele: bunica s-a oferit s-o învețe', m: 18, x: 312, y: 300 },
];
const capcana = (e, w, bg = '#fecdd3', tai = true) => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg, tai, m: 20, x: 312, y: 260 }];
const PAVEL = [
  { k: 'titlu', w: 'Vecinul de la etajul patru', x: 312, y: 32, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['n0', 'Domnul Pavel, vecinul de la etajul patru, urca greu scările.'],
    ['n1', 'Într-o sâmbătă, Elena și mama i-au luat sacoșele și au urcat cu el.'],
    ['n2', 'De atunci, în fiecare sâmbătă, îl ajutau cu cumpărăturile.'],
    ['n3', 'Pe scări, domnul Pavel le povestea despre anii lui de marinar.'],
    ['n4', 'Elena spunea: „Urc patru etaje și mă întorc de pe zece mări!”'],
  ], 90, { m: 16 }, 62),
];
const luminaP = (chei) => cu(PAVEL, chei, { lumina: true, bg: '#fde68a' });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să spunem ce credem despre mesajul unui text și să ne susținem opinia cu argumente luate din text.' },
  { c: 'C', poza: 'gandeste', t: 'Eu am o părere despre fiecare carte, dar nu știu cum să le arăt și celorlalți de ce cred asta.' },
  { c: 'B', poza: 'arata', t: 'Te ajută termenii lecției. Mesajul este ce ne învață textul. Opinia este ce crezi tu despre mesaj. Argumentul este motivul pentru care crezi asta. Dovada este elementul din text care sprijină argumentul.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Care dintre acestea poate fi o dovadă?', rostit: null, var: ['un rând din text', 'ce cred colegii', 'ce simt eu acum'], corect: 'un rând din text', bine: 'Corect! Dovada se află în text, unde oricine o poate găsi și verifica.', rau: 'Părerile colegilor și ce simțim noi nu sunt în text. Dovada este un element din text, de exemplu un rând.' }, s: { obiecte: cu(TERMENI, 'm4', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă un text scris de mine, Vioara din pod. În podul bunicii, Ruxandra a găsit o vioară veche, prăfuită. Bunica i-a spus: Era a mea. Dacă vrei, te învăț s-o cânți. Primele sunete scârțâiau ca o ușă neunsă, iar fratele ei râdea.', s: { obiecte: lumina(['v0', 'v1', 'v2']) } },
  { c: 'B', poza: 'arata', t: 'Ruxandra a exersat în fiecare zi, câte o jumătate de oră. De câteva ori a vrut să renunțe, dar a luat iar vioara. După o iarnă întreagă, la ziua bunicii, a cântat un cântec vechi. Bunica a plâns de bucurie, iar fratele a aplaudat primul.', s: { obiecte: lumina(['v3', 'v4', 'v5', 'v6']) } },
  { c: 'B', poza: 'arata', t: 'Ca să găsim mesajul, ne întrebăm: ce s-a schimbat de la început până la final și de ce? Ruxandra a pornit de la sunete care scârțâiau și a ajuns să cânte la ziua bunicii.', s: { obiecte: lumina(['v2', 'v5']) } },
  { c: 'B', q: { text: 'Ce mesaj are, probabil, textul Vioara din pod?', rostit: null, var: ['răbdarea aduce rezultate', 'viorile vechi sunt prăfuite', 'frații râd mereu'], corect: 'răbdarea aduce rezultate', bine: 'Bravo! Schimbarea de la sunete stridente la cântecul de la final s-a făcut prin muncă răbdătoare.', rau: 'Mesajul vine din schimbarea de la început la final. Ruxandra a reușit pentru că a exersat cu răbdare.' } },
  { c: 'B', poza: 'arata', t: 'Acum construim un răspuns argumentat. El are patru părți: opinia, primul argument, al doilea argument și concluzia. Fiecare argument are dovada lui din text.', s: { obiecte: STRUCT } },
  { c: 'B', poza: 'arata', t: 'Primul argument: în primul rând, Ruxandra a exersat în fiecare zi. Aceasta este dovada. Dar dovada singură nu ajunge. O explicăm: asta arată că n-a renunțat după primele încercări. Dovada și explicația formează împreună argumentul.', s: { obiecte: ARG } },
  { c: 'B', q: { text: 'Ce urmează după dovada din text, ca argumentul să fie complet?', rostit: null, var: ['explicația ei', 'altă poveste', 'titlul textului'], corect: 'explicația ei', bine: 'Corect! Explicația arată legătura dintre dovadă și opinie, cu cuvintele asta arată că.', rau: 'După dovadă vine explicația: asta arată că. Ea leagă dovada de opinia noastră.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea argument: în al doilea rând, de câteva ori a vrut să renunțe, dar a luat iar vioara. Asta arată că răbdarea înseamnă să continui când e greu. Concluzia: așadar, munca ei a adus bucuria de la final.', s: { obiecte: PLIN } },
  { c: 'B', poza: 'arata', t: 'Cuvintele în primul rând, în al doilea rând, de exemplu și așadar leagă părțile răspunsului. Se numesc cuvinte de legătură și îl ajută pe cel care ascultă să urmărească ideile.', s: { obiecte: LEGATURA } },
  { c: 'B', poza: 'arata', t: 'Dovada o poți spune exact, ca în text. Atunci faci un citat, pe care în scris îl pui între ghilimele. Sau o poți spune cu vorbele tale, dacă păstrezi sensul textului.', s: { obiecte: CITAT } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Un text poate avea mai multe mesaje. Altă opinie ar fi: textul ne învață că muzica îi apropie pe bunici de nepoți. Încearcă tu s-o susții.', s: { obiecte: VIOARA } },
  { c: 'C', poza: 'gandeste', t: 'Cred că muzica îi apropie pe bunici de nepoți, pentru că și eu cânt cu bunicul meu la chitară.' },
  { c: 'B', poza: 'arata', t: 'Frumoasă amintire, dar dovada vine din viața ta, nu din text. Legătura cu viața ne ajută să înțelegem textul. Opinia despre mesaj însă o susținem cu elemente din text. Caută rândurile despre bunica.', s: { obiecte: lumina(['v1', 'v6']) } },
  { c: 'C', poza: 'bucuros', t: 'În primul rând, bunica i-a dat vioara ei și s-a oferit s-o învețe. În al doilea rând, la final bunica a plâns de bucurie. Așadar, vioara le-a adus mai aproape.' },
  { c: 'B', poza: 'bucuros', t: 'Acum ai două argumente din text și o concluzie! Ai spus dovezile cu vorbele tale și ai păstrat sensul textului. Pentru un argument și mai bun, adaugă și explicația: asta arată că.' },
  { c: 'B', q: { text: 'Care rând NU sprijină opinia: muzica îi apropie pe bunici de nepoți?', rostit: null, var: ['fratele ei râdea', 'bunica a plâns de bucurie', 'vioara era a bunicii'], corect: 'fratele ei râdea', bine: 'Bravo! Râsul fratelui nu spune nimic despre bunica și nepoată. Celelalte două rânduri sunt dovezi bune.', rau: 'Vioara bunicii și lacrimile ei de bucurie leagă bunica de nepoată. Râsul fratelui nu are legătură cu opinia.' }, s: { obiecte: lumina('v2') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: dovada nelegată de opinie. Ruxandra a găsit vioara în pod este un fapt adevărat, dar nu arată nici răbdarea, nici apropierea de bunica.', s: { obiecte: capcana('🔍', 'Ruxandra a găsit vioara în pod.') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: citatul schimbat. Dacă scrii între ghilimele că Ruxandra a exersat un an întreg, ai schimbat textul. Textul spune o iarnă întreagă. Un citat greșit slăbește tot argumentul.', s: { obiecte: capcana('✏️', '„a exersat un an întreg”') } },
  { c: 'B', q: { text: 'Textul spune: Ruxandra a exersat în fiecare zi. Care citat redă exact textul?', rostit: null, var: ['a exersat în fiecare zi', 'a exersat uneori', 'a exersat toată ziua'], corect: 'a exersat în fiecare zi', bine: 'Corect! Citatul păstrează fiecare cuvânt. Uneori sau toată ziua schimbă sensul.', rau: 'Un citat nu schimbă niciun cuvânt. Textul spune: a exersat în fiecare zi.' }, s: { obiecte: lumina('v3') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: alegem doar ce ne convine. Dacă spui că fratele a fost răutăcios, pentru că râdea, uiți finalul: el a aplaudat primul. Citim tot textul înainte să ne formăm opinia.', s: { obiecte: lumina(['v2', 'v6']) } },
  { c: 'B', q: { text: 'Opinia lui Dan: fratele n-a susținut-o deloc pe Ruxandra. Ce parte din text îl contrazice?', rostit: null, var: ['a aplaudat primul', 'râdea de sunete', 'vioara era veche'], corect: 'a aplaudat primul', bine: 'Bravo! Aplauzele de la final arată că fratele s-a bucurat pentru ea. Dan a uitat finalul.', rau: 'Râsul de la început nu e totul. La final, fratele a aplaudat primul: asta contrazice opinia lui Dan.' }, s: { obiecte: lumina('v6') } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: respingem o opinie doar pentru că e diferită de a noastră. Dacă un coleg își susține opinia cu dovezi din text, îl ascultăm cu respect. Putem spune: Înțeleg argumentul tău, dar eu observ în text altceva.', s: { obiecte: capcana('🤝', 'Înțeleg argumentul tău, dar eu observ în text…', '#bbf7d0', false) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm pe un text nou, Vecinul de la etajul patru. Domnul Pavel, vecinul de la etajul patru, urca greu scările. Într-o sâmbătă, Elena și mama i-au luat sacoșele și au urcat cu el. De atunci, în fiecare sâmbătă, îl ajutau cu cumpărăturile.', s: { obiecte: luminaP(['n0', 'n1', 'n2']) } },
  { c: 'B', poza: 'arata', t: 'Pe scări, domnul Pavel le povestea despre anii lui de marinar. Elena spunea: Urc patru etaje și mă întorc de pe zece mări!', s: { obiecte: luminaP(['n3', 'n4']) } },
  { c: 'C', poza: 'gandeste', t: 'Cred că textul ne învață că binele făcut altora ne bucură și pe noi. În primul rând, Elena și mama l-au ajutat în fiecare sâmbătă. În al doilea rând, domnul Pavel le-a dăruit povești de marinar. Așadar, ajutorul a fost un câștig pentru toți.', s: { obiecte: luminaP(['n2', 'n3']) } },
  { c: 'B', q: { text: 'Ce parte a răspunsului începe cu cuvântul așadar?', rostit: null, var: ['concluzia', 'opinia', 'primul argument'], corect: 'concluzia', bine: 'Corect! Așadar anunță concluzia, adică ideea care strânge argumentele la un loc.', rau: 'Opinia începe cu cred că, argumentele cu în primul rând și în al doilea rând. Așadar anunță concluzia.' } },
  { c: 'B', q: { text: 'Ce dovadă din text arată că și Elena se bucură de aceste urcări?', rostit: null, var: ['vorbele ei despre zece mări', 'domnul Pavel urca greu', 'sacoșele erau grele'], corect: 'vorbele ei despre zece mări', bine: 'Bravo! Vorbele Elenei arată că poveștile vecinului au făcut din urcatul scărilor o călătorie.', rau: 'Că domnul Pavel urca greu arată doar problema. Bucuria Elenei se vede în vorbele ei despre cele zece mări.' }, s: { obiecte: luminaP('n4') } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum îți susții opinia.', s: { obiecte: [], card: { titlu: '⭐ Îmi susțin opinia cu argumente', randuri: ['Opinia: ce cred eu despre mesajul textului.', 'Argumentul: dovada din text și explicația ei.', 'Citatul: cuvintele exacte, între ghilimele.', 'Leg ideile: în primul rând, în al doilea rând, așadar.', 'Citesc tot textul și ascult alte opinii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Argumentul are o dovadă din text și explicația ei.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce este mesajul unui text?', null, 'ce ne învață textul', ['primul cuvânt', 'numele autorului'], 'Mesajul îl aflăm din ce se schimbă până la final.'),
    b('Ce formează împreună un argument?', null, 'dovada și explicația ei', ['doar titlul', 'o părere fără motiv']),
    b('Cum scriem un citat?', null, 'exact, între ghilimele', ['cu vorbele mele', 'cu litere mari'], 'Citatul păstrează fiecare cuvânt din text.'),
    // mediu
    e('Cu ce cuvânt începe, de obicei, concluzia?', null, 'așadar', ['deodată', 'în primul rând'], 'Concluzia strânge argumentele la un loc.'),
    e('Opinia: bunicul din poveste e răbdător. Ce dovadă o susține?', null, 'i-a arătat de zece ori nodul', ['are o barbă albă', 'locuiește la țară'], 'Alegem dovada legată de opinie.'),
    e('Textul spune: Maria a citit două cărți. Care citat este exact?', null, 'a citit două cărți', ['a citit multe cărți', 'a citit trei cărți']),
    // de gândire
    e('Radu spune că lupul e bun, pentru că la început a ajutat un iepure. Dar la final lupul fură mâncarea tuturor. În ce capcană a căzut Radu?', null, 'a ales doar ce-i convine', ['a citat greșit', 'nu are o opinie'], 'Citim tot textul înainte să ne formăm opinia.'),
    e('Colegul are altă opinie, susținută cu dovezi din text. Ce faci?', null, 'îl ascult și compar dovezile', ['râd de el', 'îl întrerup'], 'Pot exista opinii diferite, fiecare cu dovezile ei.'),
  ];
}
