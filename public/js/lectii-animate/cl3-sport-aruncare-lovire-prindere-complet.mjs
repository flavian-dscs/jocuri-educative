// Educație fizică, clasa a III-a (varianta Completă): deprinderile de manipulare: propulsia (aruncarea azvârlită,
// lansată și prin împingere, cu una și cu două mâini, la distanță și la țintă; lovirea cu mâna și cu piciorul) și
// absorbția (prinderea cu două mâini și cu o mână, din autoaruncări, de la partener, din deplasare); transportul
// obiectelor ușoare (saltele, mingi); capcane și siguranță; un parcurs aplicativ; exerciții sigure acasă. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-aruncare-lovire-prindere-complet', baza: 'cl3-sport-aruncare-lovire-prindere', titlu: 'Aruncăm, pasăm, prindem, oprim', icon: '🏀', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-aruncare-prindere'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const DOUA = [
  { k: 'prop', w: 'PROPULSIE: trimit mingea', box: true, m: 22, bg: '#fde68a', x: 312, y: 90 },
  { k: 'abs', w: 'ABSORBȚIE: primesc mingea', box: true, m: 22, bg: '#bbf7d0', x: 312, y: 250 },
  { k: 'm1', e: '🏐', m: 54, x: 312, y: 170 },
];
const INCALZIRE = coloanaCuv([['n1', 'rotiri de încheieturi și degete'], ['n2', 'rotiri de umeri și brațe'], ['n3', 'rotiri de glezne'], ['n4', 'apoi pase ușoare, de aproape']], 90, { m: 22, bg: '#fef9c3' }, 70);
const ARUNCARI = coloanaCuv([['a1', 'azvârlită: pe deasupra umărului'], ['a2', 'lansată: de jos, prin balansare'], ['a3', 'prin împingere: de la piept sau umăr']], 100, { m: 22, bg: '#bfdbfe' }, 90);
const LOVIRI = [
  { k: 'mana', e: '✋', m: 80, x: 160, y: 120 },
  { k: 'lm', w: 'palma întinsă, fermă', box: true, m: 19, bg: '#e0f2fe', x: 160, y: 230 },
  { k: 'picior', e: '🦶', m: 80, x: 460, y: 120 },
  { k: 'lp1', w: 'interiorul: pasă precisă', box: true, m: 19, bg: '#bbf7d0', x: 460, y: 230 },
  { k: 'lp2', w: 'șiretul: lovitură puternică', box: true, m: 19, bg: '#fde68a', x: 460, y: 300 },
];
const PRINDERE = coloanaCuv([['r1', 'mingea sus: degetele mari aproape'], ['r2', 'mingea jos: degetele mici aproape'], ['r3', 'degetele răsfirate, ca o cupă'], ['r4', 'brațele cedează spre piept']], 90, { m: 21, bg: '#bbf7d0' }, 70);
const ARUNC_TU = coloanaCuv([['t1', 'corpul ușor întors lateral'], ['t2', 'piciorul opus mâinii, în față'], ['t3', 'brațul întins înapoi'], ['t4', 'mingea pleacă înainte și în sus']], 100, { m: 21, bg: '#fde68a' }, 68);
const GRESELI = coloanaCuv([['x1', '❌ degetele întinse spre minge'], ['x2', '❌ închid ochii la prindere'], ['x3', '❌ arunc fără să anunț colegul'], ['x4', '❌ lovesc cu vârful piciorului']], 80, { m: 21, bg: '#fee2e2' }, 72);
const PARCURS = [
  { k: 'st1', e: '🧺', m: 70, l: '1. transport', x: 110, y: 150 },
  { k: 'st2', e: '🎳', m: 70, l: '2. popice', x: 312, y: 150 },
  { k: 'st3', e: '🥅', m: 70, l: '3. poarta mică', x: 514, y: 150 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Mingea zboară, se rostogolește și sare. Azi învățăm toate felurile în care o trimitem și o primim: aruncăm, lovim, prindem și transportăm obiecte ușoare.', s: { obiecte: [{ k: 'd', e: '🏀', x: 312, y: 160, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar eu știu deja să arunc și să prind. Ce mai e de învățat?' },
  { c: 'B', poza: 'arata', t: 'Le știi pe cele simple. Acum învățăm numele mișcărilor și când o alegem pe fiecare. Mișcările prin care trimitem mingea se numesc de propulsie, iar cele prin care o primim se numesc de absorbție.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Înainte de orice aruncare ne încălzim încheieturile, degetele, umerii și gleznele. Apoi începem cu pase ușoare, de aproape. Acasă folosim doar o minge moale sau un ghem de șosete.', s: { obiecte: INCALZIRE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Există trei feluri de aruncare. Aruncarea azvârlită, aruncarea lansată și aruncarea prin împingere. Le putem face cu o mână sau cu două mâini.', s: { obiecte: ARUNCARI } },
  { c: 'B', poza: 'arata', t: 'La aruncarea azvârlită, brațul trece îndoit pe deasupra umărului și se întinde ca un bici. Așa aruncăm mingea de oină sau mingea de tenis departe. Piciorul opus mâinii care aruncă stă în față.', s: { obiecte: cu(ARUNCARI, 'a1', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'La aruncarea lansată, brațul se balansează pe lângă corp, de jos înainte. Mingea pleacă din dreptul șoldului, ca la popice. Așa trimitem mingea pe jos sau pe o boltă joasă.', s: { obiecte: cu(ARUNCARI, 'a2', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'La aruncarea prin împingere, mingea pleacă de la piept sau de la umăr, iar brațele se întind înainte. Pasa de la piept este o aruncare prin împingere. Tot așa aruncăm o minge medicinală ușoară, cu două mâini.', s: { obiecte: cu(ARUNCARI, 'a3', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'Brațul trece pe deasupra umărului și se întinde ca un bici. Ce aruncare este?', var: ['azvârlită', 'lansată', 'prin împingere'], corect: 'azvârlită', bine: 'Corect! Aruncarea azvârlită trimite mingea mică cel mai departe, pentru că lucrează tot brațul.', rau: 'Aceasta este aruncarea azvârlită. La cea lansată brațul vine de jos, iar la împingere mingea pleacă de la piept.' } },
  { c: 'B', poza: 'arata', t: 'Mai contează unde aruncăm. La aruncarea la distanță folosim tot corpul și trimitem mingea înainte și în sus. La aruncarea la țintă privim ținta tot timpul și aruncăm cu mai puțină forță, dar mai precis.', s: { obiecte: [{ k: 'dist', e: '📏', m: 80, l: 'la distanță', x: 180, y: 150 }, { k: 'tinta', e: '🎯', m: 80, l: 'la țintă', x: 440, y: 150 }], creta: ['distanța: tot corpul  ·  ținta: precizia'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Mingea o putem și lovi. Cu mâna, lovim cu palma întinsă și fermă, ca la volei. Cu piciorul, pentru o pasă precisă folosim partea dinăuntru a labei, iar pentru o lovitură puternică, partea de sus, numită șiret.', s: { obiecte: LOVIRI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când lovim cu piciorul, piciorul de sprijin stă lângă minge, iar privirea rămâne pe minge până o lovim. Exersăm cu piciorul drept și cu cel stâng, pe rând.', s: { obiecte: cu(LOVIRI, 'lp1', { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să-i dai colegului o pasă scurtă și precisă cu piciorul. Cu ce parte lovești?', var: ['partea dinăuntru', 'vârful piciorului', 'călcâiul'], corect: 'partea dinăuntru', bine: 'Bravo! Partea dinăuntru a labei are o suprafață mare și dreaptă, așa că mingea pleacă exact unde vrei.', rau: 'Pentru o pasă precisă folosim partea dinăuntru a labei piciorului. Vârful trimite mingea la întâmplare.' } },
  { c: 'B', poza: 'arata', t: 'Acum, absorbția. Dacă mingea vine sus, deasupra pieptului, degetele mari stau aproape unul de altul. Dacă vine jos, sub talie, se apropie degetele mici. Degetele sunt răsfirate, ca o cupă.', s: { obiecte: cu(PRINDERE, ['r1', 'r2', 'r3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când mingea atinge palmele, brațele cedează și o trag spre piept. Așa o amortizăm și nu ne sare din mâini. Cu o mână prindem mingi mici: mâna merge spre minge, apoi se retrage odată cu ea.', s: { obiecte: cu(PRINDERE, 'r4', { lumina: true }) } },
  { c: 'B', q: { text: 'Mingea vine spre tine, deasupra pieptului. Cum așezi degetele mari?', var: ['aproape unul de altul', 'cât mai departe', 'strânse în pumn'], corect: 'aproape unul de altul', bine: 'Corect! Degetele mari apropiate fac o cupă în care mingea intră ușor.', rau: 'Pentru mingea venită sus, degetele mari stau aproape unul de altul. Pentru cea venită jos, degetele mici.' } },
  { c: 'B', poza: 'arata', t: 'Prinderea o exersăm în mai multe feluri. Din autoaruncări, când aruncăm singuri mingea în sus și o prindem. De la partener, pe loc. Și din deplasare, când alergăm spre minge.', s: { obiecte: [{ k: 'p1', e: '🙆', m: 80, l: 'din autoaruncări', x: 120, y: 150 }, { k: 'p2', e: '🤾', m: 80, l: 'de la partener', x: 312, y: 150 }, { k: 'p3', e: '🏃', m: 80, l: 'din deplasare', x: 504, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Și transportul obiectelor face parte din lecție. O saltea o cară doi sau patru copii, de mânere, fără s-o târască. Ne ghemuim cu genunchii îndoiți și spatele drept, apoi ridicăm toți deodată, la numărătoare.', s: { obiecte: [{ k: 'salt', w: 'saltea', box: true, m: 26, bg: '#bfdbfe', x: 312, y: 150 }, { k: 'c1', e: '🧍', m: 60, x: 180, y: 150 }, { k: 'c2', e: '🧍', m: 60, x: 444, y: 150 }], creta: ['genunchii îndoiți, spatele drept, ridicăm împreună'], cretaY: 290 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Ai o minge de tenis și vrei s-o arunci cât mai departe, în curtea școlii. Spune-mi cum arunci.', s: { obiecte: [{ k: 'om', e: '🧍', m: 100, x: 160, y: 170 }, { k: 'ten', e: '🎾', m: 50, x: 300, y: 120 }], creta: ['minge de tenis, aruncare la distanță'], cretaY: 30 } },
  { c: 'C', poza: 'gandeste', t: 'Stau cu fața spre teren și cu piciorul drept în față. Arunc doar din braț, drept înainte, cât pot de tare.' },
  { c: 'B', poza: 'arata', t: 'Am trei lucruri de corectat. Dacă arunci cu dreapta, piciorul stâng stă în față, iar corpul e ușor întors lateral. Aruncarea pornește din picioare și din trunchi, nu doar din braț. Iar mingea pleacă înainte și în sus, nu drept.', s: { obiecte: ARUNC_TU, creta: [] } },
  { c: 'B', q: { text: 'Arunci cu mâna stângă. Ce picior pui în față?', var: ['piciorul drept', 'piciorul stâng', 'ambele'], corect: 'piciorul drept', bine: 'Bravo! Piciorul opus mâinii care aruncă stă în față. Așa corpul se poate răsuci și aruncă mai departe.', rau: 'Piciorul din față este opus mâinii care aruncă. Cu mâna stângă, piciorul drept stă în față.' }, s: { obiecte: cu(ARUNC_TU, 't2', { lumina: true }) } },
  { c: 'B', q: { text: 'Începi să exersezi prinderea din autoaruncări. Cât de sus arunci mingea?', var: ['puțin peste cap', 'cât pot de sus', 'până în tavan'], corect: 'puțin peste cap', bine: 'Corect! Începem cu aruncări mici și urcăm treptat, abia după ce prindem sigur de multe ori la rând.', rau: 'La început aruncăm puțin peste cap. Mingea aruncată foarte sus cade tare și e greu de prins.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată capcanele aruncării și ale prinderii. Unele ne pot lovi degetele, altele îi pot lovi pe colegi.', s: { obiecte: GRESELI } },
  { c: 'B', poza: 'arata', t: 'Dacă întindem degetele drept spre minge, mingea le lovește în vârf și doare. Degetele stau răsfirate, ca o cupă. Și ochii rămân pe minge până ajunge în palme.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Lovitura cu vârful piciorului trimite mingea la întâmplare și poate lovi pe cineva. Folosim partea dinăuntru sau șiretul.', s: { obiecte: cu(GRESELI, 'x4', { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să pasezi, dar colegul nu se uită spre tine. Ce faci întâi?', var: ['îl strig pe nume', 'arunc tare', 'arunc oricum'], corect: 'îl strig pe nume', bine: 'Bravo! Pasăm doar când colegul ne vede și are mâinile pregătite.', rau: 'Întâi îl strigăm pe nume și așteptăm să se uite. O minge neașteptată îl poate lovi.' }, s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă mingea te lovește la un deget și te doare, te oprești și îi spui profesorului. Nu continuăm jocul cu durere. În pauze bem apă, în înghițituri mici.', s: { obiecte: [{ k: 'apa', e: '💧', m: 90, x: 200, y: 170 }, { k: 'stop', e: '✋', m: 90, l: 'mă opresc și spun', x: 430, y: 170 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La ora de sport facem un parcurs cu trei stații. Întâi ducem coșul cu mingi până la un con. Apoi dărâmăm popicele cu o minge rostogolită. La final, lovim mingea cu piciorul într-o poartă mică.', s: { obiecte: PARCURS } },
  { c: 'B', q: { text: 'La popice, mingea trebuie să meargă pe jos. Ce aruncare folosești?', var: ['lansată', 'azvârlită', 'prin împingere'], corect: 'lansată', bine: 'Corect! La aruncarea lansată brațul vine de jos, iar mingea se rostogolește spre popice.', rau: 'Mingea care merge pe jos se aruncă lansat, cu brațul balansat de jos înainte, ca la popice.' }, s: { obiecte: cu(PARCURS, 'st2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ultima stație: poarta mică e aproape și îngustă. Cu ce parte a piciorului lovești?', var: ['partea dinăuntru', 'șiretul, foarte tare', 'vârful'], corect: 'partea dinăuntru', bine: 'Bravo! Poarta e aproape, deci ai nevoie de precizie, nu de forță.', rau: 'Pentru o țintă apropiată și îngustă contează precizia, deci lovim cu partea dinăuntru a labei.' }, s: { obiecte: cu(PARCURS, 'st3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acasă exersezi cu o minge moale sau cu un ghem de șosete, departe de geamuri, lămpi și obiecte care se sparg. Faci autoaruncări mici și prinderi, cu două mâini, apoi cu o mână, pe rând cu fiecare. Loviturile cu piciorul le faci doar afară, cu un adult.', s: { obiecte: [{ k: 'casa', e: '🧦', m: 90, l: 'ghem de șosete', x: 200, y: 170 }, { k: 'afara', e: '🏞️', m: 90, l: 'lovituri doar afară', x: 430, y: 170 }] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să număr câte prinderi fac la rând fără s-o scap și să-mi bat propriul record!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Te compari doar cu tine, cel de ieri. Notează recordul și încearcă să-l depășești în fiecare săptămână.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum trimitem și cum primim mingea.', s: { obiecte: [], card: { titlu: '⭐ Aruncăm, lovim, prindem', randuri: ['Aruncarea: azvârlită, lansată sau prin împingere', 'La distanță tot corpul, la țintă precizia', 'Piciorul: dinăuntru pentru pasă, șiretul pentru forță', 'Prinderea: degetele ca o cupă, brațele cedează', 'Anunț colegul înainte să-i pasez'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Aruncăm azvârlit pe deasupra umărului, lansat de jos sau prin împingere de la piept. Prindem cu degetele ca o cupă și tragem mingea spre piept. Pentru pasa cu piciorul folosim partea dinăuntru a labei.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Mișcările prin care trimitem mingea se numesc de...', null, 'propulsie', ['absorbție', 'echilibru'], 'Când trimitem mingea facem propulsie, iar când o primim facem absorbție.'),
    b('Pasa de la piept este o aruncare...', null, 'prin împingere', ['lansată', 'azvârlită'], 'La pasa de la piept brațele împing mingea înainte, deci este o aruncare prin împingere.'),
    b('Când mingea ajunge în palme, brațele...', null, 'cedează spre piept', ['împing înainte', 'stau țepene'], 'Brațele cedează și trag mingea spre piept. Așa o amortizăm.'),
    // mediu
    e('Mingea vine jos, sub talie. Ce degete se apropie?', null, 'degetele mici', ['degetele mari', 'arătătoarele'], 'Pentru mingea venită jos se apropie degetele mici, iar pentru cea venită sus, degetele mari.'),
    e('Cu ce parte a piciorului dai o lovitură puternică?', null, 'cu șiretul', ['cu vârful', 'cu călcâiul'], 'Lovitura puternică se dă cu partea de sus a labei, numită șiret.'),
    e('O saltea grea se transportă...', null, 'de doi sau patru copii', ['târâtă de unul', 'aruncată'], 'Salteaua o duc mai mulți copii, de mânere, ridicând-o toți deodată.'),
    // de gândire
    e('Vrei să arunci mingea de tenis cât mai departe. Ce aruncare alegi?', null, 'azvârlită', ['lansată', 'prin împingere'], 'Mingea mică zboară cel mai departe la aruncarea azvârlită, pe deasupra umărului, cu tot corpul.'),
    e('🎯 Ținta e aproape și mică. La ce te gândești cel mai mult?', 'Ținta e aproape și mică. La ce te gândești cel mai mult?', 'la precizie', ['la forță', 'la viteză'], 'La țintă contează precizia: privim ținta și aruncăm cu mai puțină forță.'),
  ];
}
