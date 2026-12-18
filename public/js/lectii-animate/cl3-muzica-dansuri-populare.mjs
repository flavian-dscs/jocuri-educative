// Muzică și mișcare, clasa a III-a: Dansuri populare: hora lentă (rară, solemnă, cerc mare, brațe îndoite la umeri),
// Ciuleandra (începe rar și se grăbește tot mai mult), Brașoveanca (vioaie, numită după Brașov; la școală, în perechi,
// cu bătăi din palme și învârtiri); costumul popular; reguli de siguranță la dans. Profesor: Noti.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-dansuri-populare', titlu: 'Dansuri populare: hora lentă, Ciuleandra, Brașoveanca', icon: '💃', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['3-muzica-dansuri-populare'] };
export const CAPITOLE = ['Pornim', 'Hora lentă', 'Ciuleandra', 'Brașoveanca', 'Regula'];

const DANSURI = [['d1', 'hora lentă', '#bfdbfe'], ['d2', 'Ciuleandra', '#fecaca'], ['d3', 'Brașoveanca', '#fde68a']];
const dansuri = (lum) => coloanaCuv(DANSURI.map(([k, w]) => [k, w]), 100, { m: 30 }, 90).map((o, i) => ({ ...o, bg: DANSURI[i][2], ...(lum === o.k ? { lumina: true } : {}) }));
// Viteza Ciuleandrei: pași tot mai deși, de la rar la foarte repede.
const VITEZA = [['v1', '🐢', 'rar'], ['v2', '🚶', 'mai repede'], ['v3', '🏃', 'tot mai repede'], ['v4', '⚡', 'foarte iute']];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja să intri în horă. Azi cunoaștem trei dansuri populare diferite: hora lentă, Ciuleandra și Brașoveanca.', s: { obiecte: dansuri() } },
  { c: 'C', poza: 'gandeste', t: 'De ce sunt diferite, dacă toate sunt populare?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru că au alt tempo, alți pași și altă așezare. Hora lentă e rară și solemnă. Se joacă la nunți și la sărbători mari, într-un cerc larg, în care intră toată lumea.', s: { obiecte: [{ k: 'cerc', e: '⭕', m: 200, x: 312, y: 170 }, { k: 'oameni', e: '🧑‍🤝‍🧑', m: 70, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Ne prindem de mâini cu brațele îndoite, ridicate cam până la umeri. Pășim rar spre dreapta, pe timpii muzicii, cu spatele drept și cu pași mici și egali, toți deodată.' },
  { c: 'B', q: { text: 'Cum este hora lentă?', var: ['rară și solemnă', 'foarte rapidă', 'fără muzică'], corect: 'rară și solemnă', bine: 'Corect! Hora lentă e rară și solemnă, într-un cerc mare.', rau: 'Hora lentă se joacă rar și solemn, cu pași mici și egali.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ciuleandra are o surpriză. Începe rar, aproape ca o horă lentă, apoi muzica se grăbește tot mai mult, iar dansatorii trebuie să țină pasul cu ea.', s: { obiecte: rand(VITEZA, 170, { m: 70 }) } },
  { c: 'C', poza: 'gandeste', t: 'E ca o piesă care accelerează! Și la sfârșit dansăm foarte repede?' },
  { c: 'B', poza: 'bucuros', t: 'Da! La sfârșit, Ciuleandra e foarte iute, cu pași mărunți și strigături voioase. Cine ascultă atent muzica simte când crește viteza și o urmează.', s: { obiecte: rand(VITEZA, 170, { m: 70 }).map((o) => (o.k === 'v4' ? { ...o, lumina: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Când dansăm Ciuleandra în clasă, facem pași mici, nu alergăm și nu tragem de mâinile vecinilor. Dacă obosim, ieșim liniștiți din joc și ne odihnim.' },
  { c: 'B', q: { text: 'Ce se întâmplă cu muzica Ciuleandrei?', var: ['se grăbește treptat', 'încetinește', 'rămâne la fel'], corect: 'se grăbește treptat', bine: 'Corect! Începe rar și se grăbește tot mai mult.', rau: 'Ciuleandra pornește rar, apoi muzica se grăbește tot mai mult, până la final.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Brașoveanca își trage numele de la orașul Brașov, din Transilvania. Este un dans vioi și vesel, pe care la școală îl jucăm de obicei în perechi.', s: { obiecte: [{ k: 'munti', e: '🏔️', m: 100, x: 312, y: 120 }, { k: 'bv', w: 'Brașov', box: true, bg: '#fde68a', m: 28, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'În varianta noastră pentru clasă, partenerii stau față în față. Pășesc în ritm, bat din palme, apoi se prind de mână și se învârt ușor. Perechile merg una după alta, pe un cerc mare.', s: { obiecte: rand([['p1', '🧍', 'partener'], ['p2', '👏', 'bat din palme'], ['p3', '🧍', 'partener']], 170, { m: 80 }) } },
  { c: 'C', poza: 'bucuros', t: 'Bat din palme cu perechea mea, apoi ne învârtim!' },
  { c: 'B', q: { text: 'Brașoveanca, în varianta noastră pentru clasă, se joacă...', var: ['în perechi', 'pe loc, nemișcat', 'pe scaune'], corect: 'în perechi', bine: 'Corect! În perechi, față în față, cu bătăi din palme.', rau: 'La noi în clasă, Brașoveanca se joacă în perechi, față în față.' } },
  { c: 'B', poza: 'arata', t: 'La sărbători, dansatorii poartă costum popular: ie, brâu colorat, opinci sau cizme. Fiecare zonă a țării are cusături și culori proprii.', s: { obiecte: rand([['ie', '👚', 'ie'], ['brau', '🎀', 'brâu'], ['incal', '👞', 'opinci']], 170, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Reguli pentru dans: ne încălzim puțin înainte, facem loc liber, fără bănci și ghiozdane în cale, și ne ținem de mână ușor, fără să strângem tare.', s: { obiecte: rand([['r1', '🤸', 'încălzire'], ['r2', '↔️', 'loc liber'], ['r3', '🤝', 'mâna ușor']], 170, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce facem înainte să pornim dansul în clasă?', var: ['facem loc liber', 'ne așezăm în bănci', 'oprim muzica'], corect: 'facem loc liber', bine: 'Corect! Mutăm ghiozdanele, facem loc și ne încălzim puțin.', rau: 'Înainte de dans facem loc liber și ne încălzim, ca să nu ne lovim.' } },
  { c: 'B', q: { text: 'Care dans începe rar și se termină foarte repede?', var: ['Ciuleandra', 'hora lentă', 'Brașoveanca'], corect: 'Ciuleandra', bine: 'Bravo! Ciuleandra se grăbește tot mai mult.', rau: 'Ciuleandra pornește rar și se termină foarte iute.' }, s: { obiecte: dansuri() } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei dansuri și regulile pentru un dans în siguranță.', s: { obiecte: [], card: { titlu: '⭐ Dansuri populare', randuri: ['Hora lentă: rară, solemnă, în cerc mare', 'Ciuleandra: începe rar și se grăbește tot mai mult', 'Brașoveanca: vioaie, cu bătăi din palme, în perechi', 'Dansăm cu loc liber și ne ținem ușor de mână'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Hora lentă e rară și solemnă. Ciuleandra se grăbește tot mai mult. Brașoveanca e vioaie și o jucăm în perechi.' });
  return [
    e('Ciuleandra începe...', null, 'rar', ['foarte repede', 'cu o pauză lungă']),
    e('Brașoveanca își trage numele de la...', null, 'orașul Brașov', ['un râu', 'un instrument']),
    e('Hora lentă se joacă...', null, 'în cerc mare', ['în perechi', 'pe scaune']),
    e('Când muzica Ciuleandrei se grăbește, dansatorii...', null, 'țin pasul cu ea', ['se opresc', 'pleacă acasă']),
    e('Bluza populară, cusută frumos, se numește...', null, 'ie', ['brâu', 'opincă']),
    e('Dacă obosim în timpul dansului...', null, 'ieșim și ne odihnim', ['tragem de vecini', 'alergăm mai tare']),
  ];
}
