// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): forme spontane și dirijate – pata, element
// de limbaj plastic; forma spontană (apare singură) și forma dirijată (o conducem noi); fuzionarea, adică tehnica ud pe
// ud (margini moi) față de pictura pe hârtie uscată (margini clare); culoarea diluată la curgere și la jetul de aer;
// sfoara și foaia îndoită: forma simetrică și axa de simetrie; stropirea prin sită peste un șablon; interpretarea
// petei; capcane (prea multă apă, completarea pe culoarea udă, prea multe culori, care dau maro); siguranța (paiul
// propriu, pauze la suflat, șorț și ziare); aplicăm: tabloul „Pădurea de toamnă”, cu mai multe tehnici. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-forme-spontane-complet', baza: 'cl3-arte-forme-spontane', titlu: 'Forme spontane și forme dirijate', icon: '💦', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-forme-spontane'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const PETE = rand([['nor', '☁️', 'norul'], ['balta', '💧', 'băltoaca'], ['frunza', '🍂', 'frunza pătată']], 150, { m: 90 });
const FELURI = [
  { k: 'sp', w: 'Formă spontană', l: 'apare singură', box: true, bg: '#fde68a', m: 26, x: 170, y: 150 },
  { k: 'dir', w: 'Formă dirijată', l: 'o conducem noi', box: true, bg: '#bfdbfe', m: 26, x: 454, y: 150 },
];
const TRUSA = coloanaCuv([
  ['t1', '📄 hârtie groasă, de acuarelă'],
  ['t2', '🎨 acuarele și culori diluate cu apă'],
  ['t3', '🧽 burete, pensulă moale, pai, sfoară'],
  ['t4', '🦺 șorț, ziare pe masă, apă de spălat'],
], 80, { m: 22 }, 75);
const UD = [
  { k: 'ud', w: 'ud pe ud', l: 'margini moi, topite', box: true, bg: '#bfdbfe', m: 28, x: 170, y: 150 },
  { k: 'uscat', w: 'pe hârtie uscată', l: 'margini clare', box: true, bg: '#fde68a', m: 28, x: 454, y: 150 },
];
const DILUAT = rand([['dil', '💧', 'diluată: curge'], ['gros', '🧴', 'groasă: stă pe loc']], 150, { m: 100 });
const PAI = rand([['pic', '🟤', 'picătura'], ['pai', '🥤', 'paiul, culcat'], ['crengi', '🌳', 'crengi']], 150, { m: 90 });
const SIMETRIE = [
  { k: 'flut', e: '🦋', x: 312, y: 130, m: 140 },
  { k: 'axa', w: 'axa de simetrie: linia îndoiturii', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 290 },
];
const SABLON = rand([['sab', '🍁', 'șablonul'], ['peri', '🪥', 'periuța și sita'], ['alb', '✨', 'rămâne alb']], 150, { m: 90 });
const BALENA = rand([['pata', '🫧', 'pata spontană'], ['ochi', '👁️', 'adaug un ochi'], ['balena', '🐋', 'o balenă!']], 150, { m: 90 });
const CAPCANE = coloanaCuv([
  ['c1', 'prea multă apă: hârtia se încrețește'],
  ['c2', 'linii pe culoarea udă: se lățesc'],
  ['c3', 'toate culorile deodată: maro'],
], 100, { m: 22, bg: '#fee2e2' }, 90);
const PLAN = coloanaCuv([
  ['p1', '1. Cerul: fuzionare, galben și portocaliu'],
  ['p2', '2. Trunchiurile: jet de aer, cu maro'],
  ['p3', '3. Frunzele: stropire, roșu și galben'],
  ['p4', '4. Detaliile: pensula subțire, la uscat'],
], 80, { m: 21 }, 75);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi lucrăm pe larg cu pata de culoare. Aflăm cum apare singură, cum o conducem noi și cum o transformăm într-un tablou întreg.' },
  { c: 'B', poza: 'arata', t: 'Pata este, alături de punct și de linie, un element de limbaj plastic. Pete vezi peste tot: un nor pe cer, o băltoacă, o frunză pătată de toamnă.', s: { obiecte: PETE } },
  { c: 'C', poza: 'gandeste', t: 'Și pata pe care am făcut-o ieri din greșeală pe caiet?' },
  { c: 'B', poza: 'bucuros', t: 'Și aceea! Pata care apare singură, fără să o plănuim, este o formă spontană. Când o conducem noi, cu apa, cu aerul sau cu o sfoară, obținem o formă dirijată.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Pregătim locul de lucru. Acoperim masa cu ziare, punem șorțul și folosim hârtie groasă, care rezistă la apă. Paiul și pensula sunt ale fiecăruia, iar la final ne spălăm pe mâini.', s: { obiecte: TRUSA } },
  { c: 'B', q: { text: 'Înclini foaia ca picătura să curgă spre colț. Ce fel de formă obții?', var: ['dirijată', 'spontană', 'geometrică'], corect: 'dirijată', bine: 'Corect! Tu ai ales drumul picăturii, deci ai condus forma. Este o formă dirijată.', rau: 'Când tu alegi drumul culorii, forma este dirijată. Spontană este forma care apare singură.' }, s: { obiecte: FELURI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Fuzionarea se mai numește tehnica ud pe ud. Udăm hârtia cu buretele bine stors, apoi o atingem cu pensula plină de culoare. Culoarea se lățește ca un nor, cu margini moi.', s: { obiecte: cu(UD, 'ud', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe hârtie uscată, pata se oprește unde am pus-o și are margini clare. Așa putem alege: margini moi pentru cer și ceață, margini clare pentru lucrurile din apropiere.', s: { obiecte: cu(UD, 'uscat', { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei un cer cu ceață, fără margini tari. Pe ce hârtie pui culoarea?', var: ['pe hârtie udă', 'pe hârtie uscată', 'pe carton lucios'], corect: 'pe hârtie udă', bine: 'Bravo! Pe hârtia udă culorile se topesc una în alta, ca ceața.', rau: 'Pe hârtie uscată marginile ies clare. Pentru ceață folosim tehnica ud pe ud, pe hârtie udă.' }, s: { obiecte: UD } },
  { c: 'B', poza: 'arata', t: 'La curgere contează cât de diluată e culoarea. Culoarea cu multă apă curge repede și lasă dâre lungi. Guașa groasă abia se mișcă, oricât am înclina foaia.', s: { obiecte: DILUAT } },
  { c: 'B', poza: 'arata', t: 'La jetul de aer ținem paiul aproape de picătură, aproape culcat pe foaie, și suflăm scurt. Picătura se rupe în crengi subțiri. Când întoarcem paiul, dirijăm crengile în altă parte.', s: { obiecte: PAI } },
  { c: 'B', poza: 'arata', t: 'La sfoara colorată și la pata pusă pe o foaie îndoită, forma iese simetrică. Linia îndoiturii se numește axa de simetrie. De o parte și de alta, cele două jumătăți sunt ca în oglindă.', s: { obiecte: SIMETRIE } },
  { c: 'B', q: { text: 'Deschizi foaia îndoită peste sfoară. Pe unde trece axa de simetrie?', var: ['pe linia îndoiturii', 'pe marginea foii', 'printr-un colț'], corect: 'pe linia îndoiturii', bine: 'Corect! Îndoitura împarte forma în două jumătăți la fel, ca în oglindă.', rau: 'Axa de simetrie trece pe linia unde am îndoit foaia. De o parte și de alta, forma e la fel.' }, s: { obiecte: cu(SIMETRIE, 'axa', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și stropirea poate fi dirijată, cu un șablon. Punem o frunză pe foaie, ținem o sită jos, deasupra ei, și frecăm de sită o periuță veche, înmuiată în culoare. Ridicăm frunza: forma ei a rămas albă, înconjurată de stropi.', s: { obiecte: SABLON } },
  { c: 'B', q: { text: 'După stropire, ridici frunza de pe foaie. Cum arată locul de sub ea?', var: ['alb, curat', 'plin de stropi', 'negru'], corect: 'alb, curat', bine: 'Bravo! Frunza a oprit stropii, așa că forma ei a rămas albă. Frunza a fost un șablon.', rau: 'Frunza a acoperit hârtia, deci stropii n-au ajuns sub ea. Locul a rămas alb, cu forma frunzei.' }, s: { obiecte: cu(SABLON, 'alb', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Am făcut o pată mare albastră, ud pe ud. Mie îmi pare o balenă, dar colegului i se pare un nor.' },
  { c: 'B', poza: 'arata', t: 'Amândoi aveți dreptate! O formă spontană poate fi văzută în mai multe feluri. Tu alegi ce vezi și o completezi: un ochi, o coadă, câteva valuri, și balena apare pentru toți.', s: { obiecte: BALENA } },
  { c: 'C', poza: 'gandeste', t: 'Am suflat prin pai, dar picătura nu s-a mișcat deloc.' },
  { c: 'B', poza: 'arata', t: 'Picătura era prea mică și prea groasă. Pune o picătură mai mare, cu mai multă apă, și ține paiul aproape de ea. Suflă scurt, de mai multe ori, nu o dată lung.', s: { obiecte: cu(PAI, 'pic', { lumina: true }) } },
  { c: 'B', q: { text: 'Picătura nu se mișcă la jetul de aer. Ce schimbi întâi?', var: ['pun mai multă apă', 'suflu din toate puterile', 'pun guașă groasă'], corect: 'pun mai multă apă', bine: 'Corect! Culoarea diluată e ușoară și fuge repede când sufli.', rau: 'Picătura groasă nu se mișcă oricât ai sufla. O diluăm cu mai multă apă și suflăm scurt.' } },
  { c: 'B', poza: 'arata', t: 'Încă o regulă de siguranță: după câteva suflări facem o pauză și respirăm liniștit. Dacă suflăm fără oprire, ne poate ameți capul. Și nu tragem niciodată aerul înapoi prin pai.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană este prea multă apă. Hârtia subțire se încrețește, face bălți și se poate rupe. Folosim hârtie groasă și stoarcem bine buretele.', s: { obiecte: cu(CAPCANE, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană este grabă. Dacă desenăm cu carioca sau cu tușul pe culoarea încă udă, linia se lățește și se pierde. Așteptăm întâi ca pata să se usuce.', s: { obiecte: cu(CAPCANE, 'c2', { lumina: true }) } },
  { c: 'B', q: { text: 'Când desenezi ochii și aripile peste pată?', var: ['după ce s-a uscat', 'cât e încă udă', 'înainte de pată'], corect: 'după ce s-a uscat', bine: 'Bravo! Pe culoarea uscată, linia rămâne subțire și clară.', rau: 'Pe culoarea udă linia se lățește. Completăm pata doar după ce s-a uscat.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: prea multe culori deodată. Dacă picurăm toate culorile pe hârtia udă, ele se amestecă într-un maro ca noroiul. Alegem două sau trei culori care se potrivesc, ca galben, portocaliu și roșu.', s: { obiecte: cu(CAPCANE, 'c3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai picurat pe hârtie udă toate culorile din cutie. Ce obții, probabil?', var: ['o pată maronie', 'un curcubeu curat', 'o foaie albă'], corect: 'o pată maronie', bine: 'Corect! Prea multe culori amestecate dau un maro tulbure. Alegem puține culori, care se potrivesc.', rau: 'Toate culorile topite împreună dau un maro ca noroiul. De aceea alegem doar două sau trei.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem un tablou întreg: Pădurea de toamnă. Folosim mai multe tehnici, una după alta, pe aceeași foaie. Iată planul.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Întâi cerul, ud pe ud, cu galben și portocaliu. Lăsăm foaia să se usuce. Apoi punem jos picături maro și suflăm în sus: cresc trunchiuri și crengi.', s: { obiecte: cu(PLAN, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce tehnică folosești pentru crengile copacilor?', var: ['jetul de aer', 'fuzionarea', 'sfoara'], corect: 'jetul de aer', bine: 'Bravo! Picătura suflată se ramifică exact ca niște crengi.', rau: 'Crengile le facem cu jetul de aer. Picătura suflată prin pai se ramifică, ca un copac.' } },
  { c: 'B', poza: 'arata', t: 'Apoi stropim frunze roșii și galbene peste crengi. Cu o fâșie de hârtie ferim cerul de stropi. Când totul e uscat, adăugăm cu pensula subțire o potecă sau o pasăre.', s: { obiecte: cu(PLAN, ['p3', 'p4'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Tabloul meu are cer de foc, crengi suflate și frunze care cad! Pe spate scriu ce tehnici am folosit.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre formele spontane și dirijate.', s: { obiecte: [], card: { titlu: '⭐ Forme spontane și dirijate', randuri: ['Forma spontană apare singură, forma dirijată o conducem noi.', 'Ud pe ud ies margini moi, pe hârtie uscată margini clare.', 'Curgerea și jetul de aer cer culoare diluată.', 'Foaia îndoită dă forme simetrice, iar șablonul păstrează albul.', 'Completăm pata cu linii doar după ce s-a uscat.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Forma spontană apare singură, cea dirijată o conducem noi, cu apa, aerul, sfoara sau șablonul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Pata, punctul și linia sunt elemente de...', null, 'limbaj plastic', ['matematică', 'gramatică'], 'Pata, punctul și linia sunt elementele cu care desenăm și pictăm.'),
    b('Tehnica fuzionării se mai numește...', null, 'ud pe ud', ['ud pe uscat', 'uscat pe uscat'], 'La fuzionare punem culoarea pe hârtie udă.'),
    b('🥤 Paiul pentru jetul de aer îl folosești...', 'Cu cine folosești paiul pentru jetul de aer?', 'doar tu', ['cu toată clasa', 'cu colegul'], 'Fiecare copil are paiul lui și doar suflă prin el.'),
    // mediu
    e('Pe hârtie uscată, marginile petei ies...', null, 'clare', ['moi', 'topite'], 'Pe hârtie uscată, pata se oprește unde am pus-o.'),
    e('Pentru curgere și jet de aer, culoarea trebuie să fie...', null, 'diluată', ['groasă', 'uscată'], 'Culoarea cu multă apă curge și fuge ușor.'),
    e('La foaia îndoită, linia îndoiturii este...', null, 'axa de simetrie', ['marginea foii', 'o pată'], 'De o parte și de alta a îndoiturii, forma e la fel.'),
    // de gândire
    e('Ai pus o frunză pe foaie și ai stropit prin sită peste ea. Ce ai folosit?', null, 'un șablon', ['fuzionarea', 'curgerea'], 'Frunza a oprit stropii și forma ei a rămas albă.'),
    e('Ai desenat ochii cu carioca pe pata încă udă, iar linia s-a lățit. Ce trebuia să faci?', null, 'să aștept uscarea', ['să pun mai multă apă', 'să suflu prin pai'], 'Completăm pata cu linii doar după ce s-a uscat.'),
  ];
}
