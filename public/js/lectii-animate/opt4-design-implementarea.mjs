// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a IV-a: Implementăm proiectul împreună cu comunitatea.
// Implementarea proiectului în comunitate; colaborarea cu membrii comunității (colegi, părinți, cadre didactice,
// autorități: conducerea școlii, primăria); cum cerem ajutorul politicos (cererea scrisă), siguranța în timpul
// lucrului, adaptarea planului când apar obstacole, mulțumirea partenerilor. Profesor: Bufi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-design-implementarea', titlu: 'Implementăm proiectul împreună cu comunitatea', icon: '🤝', clasa: 4, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-design-thinking-implementarea-in-comunitate'] };
export const CAPITOLE = ['Pornim', 'Partenerii noștri', 'Cerem ajutorul', 'La treabă, în siguranță', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PARTENERI = [
  { k: 'noi', e: '🧒👧', l: 'noi, elevii', x: 312, y: 170, m: 70 },
  { k: 'col', e: '🧑‍🤝‍🧑', l: 'colegii', x: 120, y: 80, m: 70 },
  { k: 'par', e: '👨‍👩‍👧', l: 'părinții', x: 504, y: 80, m: 70 },
  { k: 'prof', e: '🧑‍🏫', l: 'cadrele didactice', x: 120, y: 270, m: 70 },
  { k: 'aut', e: '🏛️', l: 'directorul, primăria', x: 504, y: 270, m: 70 },
];
const CERERE = coloanaCuv([['c1', '1. Ne prezentăm'], ['c2', '2. Spunem problema'], ['c3', '3. Propunem soluția'], ['c4', '4. Spunem cum ne poate ajuta'], ['c5', '5. Mulțumim']], 50, { m: 24, bg: '#ffffff' }, 64);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi. Avem planul, avem sarcinile. Azi îl punem în practică! Asta se numește implementare.', s: { obiecte: [{ k: 'rach', e: '🚀', x: 312, y: 140, m: 130 }, et('impl', 'implementare = punem planul în practică', 312, 290, '#bfdbfe', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar noi suntem doar copii. Nu putem cumpăra coșuri și nici nu putem monta nimic.' },
  { c: 'B', poza: 'bucuros', t: 'Corect, și nici nu trebuie să faceți totul singuri! Un proiect în comunitate se face împreună cu comunitatea. Voi aveți ideea și energia, adulții vă ajută cu ce nu puteți face voi.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cine ne poate ajuta? Colegii din alte clase, părinții, doamna învățătoare și ceilalți profesori, conducerea școlii și autoritățile, adică primăria.', s: { obiecte: PARTENERI } },
  { c: 'B', poza: 'arata', t: 'Fiecare partener ajută cu ce știe și cu ce poate. Un părinte aduce vopsea și ne arată cum o folosim în siguranță. Directorul aprobă locul pentru coșuri. Primăria poate oferi coșuri noi.', s: { obiecte: cu(PARTENERI, ['par', 'aut'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Iar colegii din celelalte clase sunt cei mai importanți parteneri. Dacă ei înțeleg de ce folosim coșurile, curtea rămâne curată și după ce proiectul se termină.', s: { obiecte: cu(PARTENERI, 'col', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine poate fi partener într-un proiect al clasei?', var: ['doar elevii din clasa noastră', 'colegii, părinții, profesorii și primăria', 'nimeni, lucrăm doar singuri'], corect: 'colegii, părinții, profesorii și primăria', bine: 'Corect! Toți membrii comunității pot ajuta.', rau: 'Un proiect în comunitate se face împreună cu mulți oameni: colegi, părinți, profesori și autorități.' }, s: { obiecte: PARTENERI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când cerem ajutorul unui adult sau unei autorități, scriem politicos. O cerere bună are cinci părți. Ne prezentăm. Spunem problema. Propunem soluția. Spunem cum ne poate ajuta. Și mulțumim.', s: { obiecte: CERERE } },
  { c: 'B', poza: 'arata', t: 'De exemplu: Stimată conducere a școlii, suntem elevii clasei a patra. În colțul curții se adună gunoaie, pentru că nu este niciun coș aproape. Vă rugăm să ne permiteți să așezăm acolo două coșuri pictate de noi. Vă mulțumim!', s: { obiecte: [{ k: 'scris', e: '✉️', x: 312, y: 150, m: 140 }] } },
  { c: 'B', q: { text: 'Ce nu trebuie să lipsească dintr-o cerere politicoasă?', var: ['mulțumirea de la final', 'cuvintele urâte', 'desene pe toată foaia'], corect: 'mulțumirea de la final', bine: 'Bravo! Politețea deschide multe uși.', rau: 'O cerere bună e politicoasă și se încheie cu un mulțumesc.' }, s: { obiecte: cu(CERERE, 'c5', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă directorul spune nu?' },
  { c: 'B', poza: 'arata', t: 'Atunci întrebăm politicos de ce și ascultăm. Poate ne propune alt loc sau altă soluție. Nu ne supărăm: adaptăm planul și mergem mai departe.', s: { obiecte: [et('nu', '❌ nu se poate aici', 170, 150, '#fecdd3', 26), { k: 'sag', e: '➡️', x: 312, y: 150, m: 60 }, et('alt', '✅ alt loc, altă idee', 454, 150, '#bbf7d0', 26)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ziua cea mare! Lucrăm doar când sunt adulți lângă noi. Purtăm mănuși când strângem gunoaie, iar vopseaua și uneltele le folosim doar cum ne arată adulții.', s: { obiecte: rand([['s1', '🧑‍🏫', 'cu un adult'], ['s2', '🧤', 'mănuși'], ['s3', '🎨', 'vopsea doar cu ajutor']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Strângeți gunoaiele din colțul curții. Cum lucrați în siguranță?', var: ['cu mâinile goale, repede', 'singuri, după ore', 'cu mănuși și cu un adult lângă noi'], corect: 'cu mănuși și cu un adult lângă noi', bine: 'Perfect! Siguranța e mereu pe primul loc.', rau: 'Nu atingem gunoaiele cu mâinile goale și nu lucrăm singuri. Purtăm mănuși și lucrăm cu un adult.' } },
  { c: 'B', poza: 'arata', t: 'Pe drum apar obstacole. Ploaia ne strică ziua de pictat? Mutăm activitatea. Vopseaua nu ajunge? Cerem ajutor. Planul e un ghid, nu o regulă de fier.', s: { obiecte: [et('o1', '🌧️ plouă → mutăm ziua', 312, 110, '#bfdbfe', 26), et('o2', '🎨 nu ajunge vopseaua → cerem ajutor', 312, 210, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'Copiii au pictat coșurile, au lipit afișele și au pornit patrula eco. Primăria a trimis încă două coșuri. Colțul curții s-a schimbat de nerecunoscut!', s: { obiecte: [{ k: 'cos', e: '🗑️', x: 150, y: 150, m: 100 }, { k: 'afis', e: '📢', x: 312, y: 150, m: 100 }, { k: 'flori', e: '🌼', x: 474, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'La final, nu uităm să le mulțumim tuturor partenerilor: printr-o scrisoare, o felicitare desenată sau o mică serbare. Oamenii care se simt apreciați vor ajuta și data viitoare.', s: { obiecte: [{ k: 'mult', e: '💌', x: 312, y: 150, m: 140 }] } },
  { c: 'B', q: { text: 'Ploaia vă încurcă ziua în care trebuia să pictați. Ce faceți?', var: ['renunțăm la proiect', 'mutăm activitatea în altă zi', 'pictăm în ploaie'], corect: 'mutăm activitatea în altă zi', bine: 'Corect! Adaptăm planul când apare un obstacol.', rau: 'Nu renunțăm la prima piedică. Adaptăm planul și mutăm activitatea.' } },
  { c: 'B', poza: 'arata', t: 'Activitate practică: scrie o scrisoare de mulțumire unui adult care te-a ajutat, la școală sau acasă. Folosește formula politicoasă și spune exact pentru ce îi mulțumești.', s: { obiecte: [{ k: 'scrisoare', e: '✍️', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Îi scriu doamnei îngrijitoare. Ne-a ajutat să găsim mănuși și ne-a arătat unde ducem sacii!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: schimbarea se face împreună cu comunitatea!', s: { obiecte: [], card: { titlu: '⭐ Implementăm împreună', randuri: ['Partenerii: colegi, părinți, profesori, autorități', 'Cerem politicos și mulțumim mereu', 'Lucrăm în siguranță, cu adulți, și adaptăm planul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Implementăm planul împreună cu comunitatea, politicos și în siguranță.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Implementare înseamnă...', 'punem planul în practică', ['ne gândim la idei', 'facem o listă de probleme']),
    e('Cine se ocupă de coșurile din parcurile localității?', 'primăria', ['un copil singur', 'nimeni'], 'Autoritățile locale, ca primăria, se ocupă de locurile publice.'),
    e('O cerere politicoasă se încheie cu...', 'mulțumiri', ['un ordin', 'o glumă']),
    e('Cum lucrăm când strângem gunoaie?', 'cu mănuși și cu un adult', ['cu mâinile goale', 'singuri']),
    e('Dacă un adult refuză ideea noastră...', 'întrebăm politicos de ce și căutăm altă soluție', ['ne supărăm', 'renunțăm pentru totdeauna']),
    e('Planul de acțiune este...', 'un ghid pe care îl putem adapta', ['o regulă care nu se schimbă', 'un joc']),
    e('De ce le mulțumim partenerilor?', 'ca să se simtă apreciați', ['pentru că așa scrie în manual', 'nu le mulțumim']),
    e('Care sunt cei mai importanți parteneri pentru o curte curată?', 'colegii din școală', ['turiștii', 'vecinii din alt oraș'], 'Dacă toți colegii folosesc coșurile, curtea rămâne curată.'),
    e('Vopseaua și uneltele le folosim...', 'doar cum ne arată adulții', ['cum vrem noi', 'fără nicio grijă']),
  ];
}
