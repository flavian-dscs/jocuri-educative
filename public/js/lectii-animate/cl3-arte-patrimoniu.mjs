// Arte vizuale și abilități practice, clasa a III-a: patrimoniul local. Construcții tradiționale (case, porți
// maramureșene, biserici de lemn), portul popular (ie, altiță, opinci) și obiceiuri (colind, mărțișor). Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-patrimoniu', titlu: 'Patrimoniul local: case, port și obiceiuri', icon: '🏡', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-patrimoniu-local'] };
export const CAPITOLE = ['Pornim', 'Construcții', 'Portul popular', 'Obiceiuri', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi pornim într-o călătorie printre comorile locului în care trăim: case, porți, haine și obiceiuri vechi.' },
  { c: 'C', poza: 'gandeste', t: 'Comori? Adică aur și pietre prețioase?' },
  { c: 'B', poza: 'bucuros', t: 'Nu chiar! Patrimoniul înseamnă tot ce am primit de la bunici și străbunici și merită păstrat: clădiri, obiecte, cântece, obiceiuri. Noi le îngrijim și le dăm mai departe.', s: { obiecte: coloanaCuv([['p0', 'Patrimoniul: moștenirea de la înaintași'], ['p1', 'Construcții'], ['p2', 'Portul popular'], ['p3', 'Obiceiuri']], 90, {}, 70) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Casele tradiționale erau făcute din materiale aflate aproape: lemn, piatră, lut. La munte, casele erau din bârne de lemn. În Deltă, aveau acoperiș de stuf.', s: { obiecte: rand([['casa', '🏡', 'casa'], ['lemn', '🪵', 'lemn'], ['piatra', '🪨', 'piatră']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'În Maramureș, oamenii au ridicat porți înalte de lemn, sculptate cu funia răsucită, cu soarele și cu pomul vieții. Poarta era mândria gospodăriei.', s: { obiecte: coloanaCuv([['m1', 'Funia răsucită'], ['m2', 'Soarele, ca o rozetă'], ['m3', 'Pomul vieții']], 110, { bg: '#fde68a' }, 80) } },
  { c: 'B', poza: 'arata', t: 'Tot acolo sunt biserici de lemn cu turle înalte și subțiri. Opt dintre ele sunt în patrimoniul UNESCO, adică sunt prețuite de oamenii din toată lumea.', s: { obiecte: [{ k: 'biserica', e: '⛪', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Din ce sunt făcute porțile maramureșene?', var: ['din lemn', 'din sticlă', 'din plastic'], corect: 'din lemn', bine: 'Corect! Meșterii le-au sculptat în lemn de stejar, cu multă răbdare.', rau: 'Porțile maramureșene sunt din lemn sculptat.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Portul popular este îmbrăcămintea tradițională. Femeile purtau ie și catrință, iar bărbații cămașă lungă, pantaloni albi de lână, brâu și opinci de piele.', s: { obiecte: rand([['ie', '👚', 'ie'], ['brau', '🎀', 'brâu'], ['opinci', '👞', 'opinci'], ['palarie', '👒', 'pălărie']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare zonă are portul ei. După culori și modele, poți ghici din ce parte a țării vine cineva. Iarna se purta cojocul, din piele de oaie, cusut cu flori.' },
  { c: 'B', poza: 'arata', t: 'Cusăturile de pe ie sunt motive stilizate: romburi, stele, spice și flori. Broderia de pe umărul iei se numește altiță. Arta cămășii cu altiță este și ea în patrimoniul UNESCO.', s: { obiecte: [{ k: 'ie', e: '👚', x: 312, y: 130, m: 120 }, { k: 'alt', w: 'altița: broderia de pe umăr', box: true, m: 24, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Cum se numește broderia de pe umărul iei?', var: ['altiță', 'opincă', 'catrință'], corect: 'altiță', bine: 'Bravo! Altița este podoaba iei, cusută cu multă migală.', rau: 'Broderia de pe umărul iei se numește altiță.' } },
  { c: 'C', poza: 'bucuros', t: 'Bunica mea are o ie cu altiță roșie și neagră! O port la serbare.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Obiceiurile sunt lucruri pe care oamenii le fac în fiecare an, la aceleași sărbători. Iarna mergem cu colindul, cu Plugușorul și cu Sorcova.', s: { obiecte: rand([['steaua', '⭐', 'colindul'], ['clopotel', '🔔', 'Plugușorul'], ['sorcova', '💐', 'Sorcova']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Primăvara dăruim mărțișoare și încondeiem ouă de Paște. La sărbătorile satului se joacă hora și dansuri vechi, cum este Călușul.', s: { obiecte: rand([['martisor', '🎀', 'mărțișor'], ['ou', '🥚', 'ouă încondeiate'], ['hora', '💃', 'hora']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Când mergem cu Plugușorul?', var: ['la Anul Nou', 'vara', 'la începutul școlii'], corect: 'la Anul Nou', bine: 'Corect! Plugușorul se urează în ajunul Anului Nou, pentru un an îmbelșugat.', rau: 'Plugușorul se urează în ajunul Anului Nou.' } },
  { c: 'B', poza: 'arata', t: 'Și locul tău are comori! Întreabă-i pe bunici, vizitează un muzeu al satului și desenează o casă veche, o poartă sau un costum popular.', s: { obiecte: coloanaCuv([['a1', 'Întreb bunicii'], ['a2', 'Vizitez un muzeu al satului'], ['a3', 'Desenez ce am văzut']], 110, {}, 80) } },
  { c: 'C', poza: 'gandeste', t: 'Pot face un album cu desenele mele?' },
  { c: 'B', poza: 'bucuros', t: 'Desigur! Un album al patrimoniului local, cu desene și cu ce ți-au povestit bunicii. Așa ajuți și tu ca aceste comori să nu fie uitate.' },
  { c: 'B', q: { text: 'Cum păstrăm patrimoniul?', var: ['îl cunoaștem și îngrijim', 'îl aruncăm', 'îl uităm'], corect: 'îl cunoaștem și îngrijim', bine: 'Bravo! Ce cunoaștem și iubim, păstrăm.', rau: 'Patrimoniul se păstrează dacă îl cunoaștem, îl îngrijim și îl dăm mai departe.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: patrimoniul este comoara pe care o primim de la bunici și o dăm mai departe.', s: { obiecte: [], card: { titlu: '⭐ Patrimoniul local', randuri: ['Patrimoniul: moștenirea de la înaintași', 'Construcții: case, porți, biserici de lemn', 'Portul popular: ie cu altiță, catrință, opinci', 'Obiceiuri: colindul, mărțișorul, ouăle încondeiate'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Patrimoniul cuprinde construcții vechi, portul popular și obiceiurile, primite de la bunici și străbunici.' });
  return [
    e('Moștenirea primită de la înaintași se numește...', null, 'patrimoniu', ['reclamă', 'modă']),
    e('Porțile maramureșene sunt sculptate în...', null, 'lemn', ['sticlă', 'fier']),
    e('👚 Cămașa populară cusută se numește...', 'Cum se numește cămașa populară cusută?', 'ie', ['geacă', 'pijama']),
    e('Încălțămintea tradițională din piele se numește...', null, 'opinci', ['adidași', 'papuci de casă']),
    e('Primăvara dăruim...', null, 'mărțișoare', ['colinde', 'sorcove']),
    e('Unde vedem case și porți vechi, adunate laolaltă?', null, 'la muzeul satului', ['la cinema', 'la piscină']),
  ];
}
