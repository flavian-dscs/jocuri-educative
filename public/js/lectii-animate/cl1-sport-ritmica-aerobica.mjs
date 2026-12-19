// Educație fizică, clasa I: Gimnastică ritmică (obiectele) și aerobică pe muzică: pașii de bază și timpii numărați până la opt. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-ritmica-aerobica', titlu: 'Gimnastică ritmică și aerobică', icon: '🎀', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/elasticul/', programa: ['1-educatie-fizica-ritmica-aerobica'] };
export const CAPITOLE = ['Pornim', 'Ritmica', 'Aerobica', 'Timpii', 'Regula'];

const OBIECTE = rand([['pang', '🎀', 'panglica'], ['cerc', '⭕', 'cercul'], ['minge', '🏐', 'mingea'], ['coarda', '🪢', 'coarda']], 150, { m: 80 });
const PASI_AEROBIC = coloanaCuv([['p1', '1. Mers pe loc'], ['p2', '2. Pas lateral'], ['p3', '3. Genunchiul sus'], ['p4', '4. Brațele sus']], 80, {}, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi ne mișcăm pe muzică, ca sportivii de la gimnastica ritmică și de la aerobică.', s: { obiecte: [{ k: 'd', e: '🎶', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Gimnastica ritmică se face pe muzică, cu obiecte: panglica, cercul, mingea, coarda și măciucile.', s: { obiecte: OBIECTE } },
  { c: 'B', poza: 'arata', t: 'Panglica desenează în aer spirale și șerpișori. Cercul se rostogolește și se învârte. Totul, în ritmul muzicii.', s: { obiecte: cu(OBIECTE, 'pang', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Pot să fac șerpișori prin aer cu o eșarfă?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Acasă o eșarfă ușoară e o panglică foarte bună. Alege un loc liber, departe de lucruri care pot cădea.' },
  { c: 'B', q: { text: 'Ce obiect nu se folosește la gimnastica ritmică?', var: ['racheta', 'panglica', 'cercul'], corect: 'racheta', bine: 'Corect! Racheta e pentru tenis.', rau: 'La ritmică folosim panglica, cercul, mingea, coarda și măciucile. Racheta e pentru tenis.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Aerobica: pași simpli pe o muzică veselă, făcuți de toți deodată. Inima bate mai repede, iar corpul se încălzește.', s: { obiecte: PASI_AEROBIC } },
  { c: 'B', poza: 'arata', t: 'Pasul lateral: facem un pas într-o parte, apoi apropiem celălalt picior. Apoi la fel, în partea cealaltă.', s: { obiecte: cu(PASI_AEROBIC, 'p2', { lumina: true }) } },
  { c: 'B', q: { text: 'La pasul lateral, ce facem după pas?', var: ['apropiem celălalt picior', 'sărim în sus', 'ne așezăm'], corect: 'apropiem celălalt picior', bine: 'Bravo! Pas și apropiere.', rau: 'După pasul într-o parte, apropiem celălalt picior.' } },
  { c: 'B', poza: 'arata', t: 'Ridicarea genunchiului: pe loc, ridicăm pe rând câte un genunchi, cât mai aproape de piept, cu spatele drept.', s: { obiecte: cu(PASI_AEROBIC, 'p3', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Muzica are timpi, ca bătăile inimii. La aerobică numărăm câte opt timpi: unu, doi, trei, patru, cinci, șase, șapte, opt.', s: { obiecte: [{ k: 'd', e: '🥁', x: 312, y: 110, m: 100 }], creta: ['1 2 3 4 5 6 7 8'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Pe fiecare timp facem un pas. După opt timpi schimbăm mișcarea, toți odată.' },
  { c: 'C', poza: 'bucuros', t: 'Opt pași pe loc, apoi opt pași laterali!' },
  { c: 'B', q: { text: 'Câți timpi numărăm la aerobică?', var: ['opt', 'trei', 'douăzeci'], corect: 'opt', bine: 'Corect! Numărăm câte opt timpi.', rau: 'La aerobică numărăm câte opt timpi.' } },
  { c: 'B', poza: 'arata', t: 'La început ne încălzim cu mișcări ușoare. La final ne liniștim: muzică lentă, respirăm adânc și ne întindem.', s: { creta: [] } },
  { c: 'B', q: { text: 'Ce facem la finalul aerobicii?', var: ['ne liniștim', 'alergăm tare', 'sărim mult'], corect: 'ne liniștim', bine: 'Bravo! Respirăm adânc și ne întindem.', rau: 'La final ne liniștim, pe muzică lentă.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la ritmică mișcăm obiectele pe muzică, iar la aerobică facem pașii pe timpi, numărând până la opt.', s: { obiecte: [], card: { titlu: '⭐ Pe muzică', randuri: ['Ritmică: panglică, cerc, minge', 'Aerobică: pași pe ritm', 'Număr timpii până la 8'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La gimnastica ritmică folosim panglica, cercul, mingea, coarda și măciucile. La aerobică facem pași pe muzică și numărăm câte opt timpi.' });
  return [
    e('🎀 Panglica se folosește la...', 'Unde se folosește panglica?', 'gimnastica ritmică', ['fotbal', 'înot']),
    e('La aerobică numărăm câte ... timpi.', 'La aerobică, câți timpi numărăm?', 'opt', ['doi', 'zece']),
    e('Pas într-o parte, apoi apropiem piciorul. Este pasul...', null, 'lateral', ['pe loc', 'înapoi']),
    e('La începutul aerobicii ne...', null, 'încălzim', ['culcăm', 'oprim']),
    e('Acasă, în loc de panglică, folosim...', null, 'o eșarfă ușoară', ['o sfoară lungă', 'un cablu']),
    e('La gimnastica pe muzică ne mișcăm...', null, 'în ritmul muzicii', ['fiecare cum vrea', 'fără muzică']),
  ];
}
