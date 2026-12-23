// Minihandbal (opțional), clasa a III-a: postul de portar – poziția fundamentală (la aruncarea de la distanță și la
// aruncarea de la semicerc), deplasarea în spațiul porții, prinderea mingilor înalte, medii și joase, respingerea
// cu brațul/brațele, cu piciorul, cu brațul și piciorul, recuperarea și degajarea mingii. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-handbal-portarul', titlu: 'Portarul: poziția, prinderea, respingerea', icon: '🧤', clasa: 3, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minihandbal-portarul'] };
export const CAPITOLE = ['Pornim', 'Poziția și deplasarea', 'Prinderea mingii', 'Respingerea și degajarea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['poz', '🧤', 'poziția'], ['prind', '🤲', 'prinderea'], ['resping', '🦵', 'respingerea'], ['degaj', '🚀', 'degajarea']], 170, { m: 80 });
const POZITIA = [
  { k: 'port', e: '🙆', m: 120, x: 170, y: 180 },
  et('d1', 'de la distanță: un pas în fața porții', 430, 100, '#bfdbfe', 18),
  et('d2', 'brațele sus, lateral; genunchii puțin îndoiți', 430, 170, '#eff6ff', 18),
  et('s1', 'de la semicerc: ies spre aruncător', 430, 250, '#fde68a', 18),
  et('s2', 'acopăr mai mult din poartă', 430, 320, '#fde68a', 18),
];
const DEPLASARE = [
  { k: 'poarta', e: '🥅', m: 80, x: 312, y: 340 },
  { k: 'arc', w: '◡', c: '#38bdf8', m: 180, x: 312, y: 230 },
  { k: 'port', e: '🧤', m: 60, x: 312, y: 270 },
  { k: 'm', e: '🏐', m: 40, x: 470, y: 90 },
  et('reg', 'mă mut lateral, cu pași adăugați, după minge', 312, 40, '#bfdbfe', 18),
];
const PRINDERE = coloanaCuv([['p1', 'înaltă: cu ambele mâini sus, palmele ca o pâlnie'], ['p2', 'medie: la piept, coatele amortizează'], ['p3', 'joasă: aplecat, picioarele apropiate, palmele ca o lopățică']], 110, { m: 19, bg: '#bbf7d0' }, 85);
const RESPINGERE = rand([['brat', '💪', 'cu brațul / brațele'], ['picior', '🦵', 'cu piciorul'], ['amandoua', '🤸', 'cu brațul și piciorul']], 170, { m: 90 });
const DEGAJARE = coloanaCuv([['g1', 'recuperez mingea rămasă în semicerc'], ['g2', 'privesc: cine e liber?'], ['g3', 'pasez repede: pornește contraatacul']], 110, { m: 21, bg: '#fde68a' }, 85);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Portarul este ultimul apărător al echipei și primul atacant: el oprește mingea și tot el pornește atacul. Azi învățăm meseria de portar.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Portarul joacă în semicercul din fața porții. Acolo, el are voie să atingă mingea cu orice parte a corpului, chiar și cu picioarele. Jucătorii de câmp nu au voie să intre în semicerc.' },
  { c: 'B', q: { text: 'Cu ce are voie portarul să apere mingea în semicerc?', var: ['cu orice parte a corpului, și cu picioarele', 'doar cu o mână', 'doar cu capul'], corect: 'cu orice parte a corpului, și cu picioarele', bine: 'Corect! În semicerc portarul poate folosi și picioarele.', rau: 'În semicerc, portarul apără cu orice parte a corpului, inclusiv cu picioarele.' } },

  // Poziția și deplasarea
  { cap: 1, c: 'B', poza: 'arata', t: 'La aruncările de la distanță, portarul stă cam un pas în fața porții. Picioarele sunt depărtate, genunchii puțin îndoiți, iar brațele sunt ridicate lateral, sus, cu palmele spre minge.', s: { obiecte: cu(POZITIA, ['d1', 'd2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când adversarul aruncă de aproape, de la semicerc, portarul iese spre el. Așa îi acoperă mai mult din poartă, iar aruncătorul vede mai puțin loc liber.', s: { obiecte: cu(POZITIA, ['s1', 's2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Adversarul aruncă de aproape, de la semicerc. Ce face portarul?', var: ['iese spre aruncător', 'se ascunde în fundul porții', 'se întoarce cu spatele'], corect: 'iese spre aruncător', bine: 'Bravo! Ieșind spre el, acoperă mai mult din poartă.', rau: 'Portarul iese spre aruncător, ca să-i acopere cât mai mult din poartă.' } },
  { c: 'B', poza: 'arata', t: 'Portarul se deplasează în spațiul porții pe un arc, ca o semilună, cu pași adăugați laterali. Urmărește mereu mingea și se așază între minge și mijlocul porții.', s: { obiecte: DEPLASARE } },
  { c: 'B', q: { text: 'Cum se deplasează portarul în fața porții?', var: ['lateral, cu pași adăugați, după minge', 'înainte, până la centrul terenului', 'sărind pe loc, fără să privească mingea'], corect: 'lateral, cu pași adăugați, după minge', bine: 'Corect! Așa rămâne mereu între minge și poartă.', rau: 'Portarul se mută lateral, cu pași adăugați, pe un arc în fața porții, urmărind mingea.' } },

  // Prinderea mingii
  { cap: 2, c: 'B', poza: 'arata', t: 'Mingile care vin spre portar pot fi înalte, medii sau joase. Mingea înaltă o prinde cu ambele mâini sus, cu palmele ca o pâlnie. Mingea medie o prinde la piept, iar coatele amortizează.', s: { obiecte: cu(PRINDERE, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mingea joasă o prinde aplecat, cu picioarele apropiate, ca mingea să nu treacă printre ele, și cu palmele lipite ca o lopățică.', s: { obiecte: cu(PRINDERE, 'p3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum prinde portarul o minge joasă?', var: ['aplecat, cu picioarele apropiate', 'sărind cât mai sus', 'cu brațele la spate'], corect: 'aplecat, cu picioarele apropiate', bine: 'Bravo! Picioarele apropiate nu lasă mingea să treacă.', rau: 'Mingea joasă se prinde aplecat, cu picioarele apropiate și palmele ca o lopățică.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mingea vine prea repede ca s-o prind?' },
  { c: 'B', poza: 'bucuros', t: 'Atunci o respingi! Important e ca mingea să nu intre în poartă. Uneori n-o prinzi, dar o trimiți departe.' },

  // Respingerea și degajarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Portarul respinge mingea cu brațul sau cu brațele, mai ales pe cele înalte. Mingile joase spre colț le respinge cu piciorul, întinzându-l lateral. La mingile la jumătatea înălțimii folosește brațul și piciorul din aceeași parte, deodată.', s: { obiecte: RESPINGERE } },
  { c: 'B', q: { text: 'O minge joasă vine spre colțul porții. Cu ce o poate respinge portarul?', var: ['cu piciorul întins lateral', 'cu capul', 'cu spatele'], corect: 'cu piciorul întins lateral', bine: 'Corect! Piciorul ajunge repede jos, în colț.', rau: 'Mingile joase spre colț le respinge cu piciorul întins lateral.' }, s: { obiecte: cu(RESPINGERE, 'picior', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După apărare, portarul recuperează mingea rămasă în semicerc, privește repede cine e liber și degajează: o pasă rapidă și precisă spre un coleg. Așa pornește contraatacul. Portarul nu iese din semicerc cu mingea în mână.', s: { obiecte: DEGAJARE } },
  { c: 'B', q: { text: 'Ce face portarul după ce a prins mingea?', var: ['o pasează repede unui coleg liber', 'iese cu ea din semicerc', 'o ține cât mai mult în brațe'], corect: 'o pasează repede unui coleg liber', bine: 'Bravo! Așa pornește contraatacul.', rau: 'Portarul degajează repede: pasează mingea unui coleg liber.' }, s: { obiecte: cu(DEGAJARE, 'g3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Siguranța portarului: la început exersăm cu mingi moi și aruncări ușoare. Colegii nu aruncă niciodată spre capul portarului. Dacă te lovește mingea și te doare, spui imediat profesorului.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte meseria de portar.', s: { obiecte: [], card: { titlu: '⭐ Portarul', randuri: ['În semicerc apără cu orice parte a corpului', 'Brațele sus, lateral; genunchii puțin îndoiți', 'Se mută lateral, între minge și poartă', 'Prinde mingile înalte, medii, joase sau le respinge', 'Degajează repede spre un coleg liber'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Portarul stă cu brațele sus, lateral, și genunchii puțin îndoiți. Se mută lateral, cu pași adăugați, între minge și poartă. Prinde mingile înalte sus, pe cele medii la piept, pe cele joase aplecat. Le poate respinge cu brațul, cu piciorul sau cu amândouă, apoi degajează spre un coleg liber.' });
  return [
    e('🧤 În semicerc, portarul poate apăra și cu...', 'În semicerc, cu ce poate apăra portarul?', 'picioarele', ['o rachetă', 'o mănușă de baseball']),
    e('La aruncarea de la distanță, brațele portarului sunt...', null, 'sus, lateral', ['la spate', 'în buzunare']),
    e('Mingea medie, portarul o prinde...', null, 'la piept', ['cu genunchiul', 'cu spatele']),
    e('Mingea joasă spre colț poate fi respinsă cu...', null, 'piciorul', ['capul', 'umărul, culcat']),
    e('Degajarea înseamnă...', null, 'pasa rapidă spre un coleg', ['ieșirea cu mingea din semicerc', 'oprirea jocului']),
    e('Portarul se așază între minge și...', null, 'mijlocul porții', ['banca de rezerve', 'centrul terenului']),
  ];
}
