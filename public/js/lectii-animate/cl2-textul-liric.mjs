// Comunicare în limba română, clasa a II-a: Textul liric – poezii despre copilărie: versul, strofa, rima,
// sentimentul transmis (poezia ne arată ce simte autorul), cum recităm (pauză la sfârșitul versului și a strofei).
// Poezie originală: „Copilăria”, de Bipo (două strofe a câte patru versuri, rimă împerecheată). Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-textul-liric', titlu: 'Textul liric: poezii despre copilărie', icon: '🎈', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-textul-liric'] };
export const CAPITOLE = ['Pornim', 'Versul și strofa', 'Rima', 'Ce simțim?', 'Regula'];

const VERSURI = [
  'Am un zmeu cu coada lungă,',
  'Până-n nori aș vrea s-ajungă,',
  'Am o minge colorată',
  'Și-o grădină fermecată.',
  'Fug cu vântul pe cărare,',
  'Râd cu fluturii la soare,',
  'Și-n copilăria mea',
  'Fiecare zi e-o stea.',
];
// poezia pe tablă: titlul, autorul, apoi două strofe, cu un rând liber între ele
const POEZIA = [
  { k: 'titlu', w: 'Copilăria', x: 312, y: 28, m: 28, c: '#fde68a' },
  { k: 'autor', w: 'de Bipo', x: 312, y: 62, m: 18, c: '#e2e8f0' },
  ...VERSURI.map((w, i) => ({ k: `v${i}`, w, x: 312, y: 100 + i * 36 + (i > 3 ? 22 : 0), m: 21, c: '#fff' })),
];
const STROFA1 = ['v0', 'v1', 'v2', 'v3'];
const STROFA2 = ['v4', 'v5', 'v6', 'v7'];
// perechile de cuvinte care rimează
const rima = (k, a, b, y, lumina = false) => [
  { k: `${k}a`, w: a, box: true, bg: '#fde68a', m: 28, x: 190, y, lumina },
  { k: `${k}eq`, w: '~', m: 34, c: '#fff', x: 312, y },
  { k: `${k}b`, w: b, box: true, bg: '#fde68a', m: 28, x: 434, y, lumina },
];
const RIME = [...rima('r1', 'lungă', 'ajungă', 70), ...rima('r2', 'colorată', 'fermecată', 155), ...rima('r3', 'cărare', 'soare', 240), ...rima('r4', 'mea', 'stea', 325)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi îți recit o poezie despre copilărie, scrisă de mine. Apoi aflăm cum este făcută o poezie.' },
  { c: 'B', poza: 'arata', t: 'Copilăria, de Bipo. Am un zmeu cu coada lungă, până-n nori aș vrea s-ajungă. Am o minge colorată și-o grădină fermecată. Fug cu vântul pe cărare, râd cu fluturii la soare, și-n copilăria mea fiecare zi e-o stea.', s: { obiecte: POEZIA } },
  { c: 'C', poza: 'bucuros', t: 'Sună ca un cântec!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Poezia este scrisă pe rânduri scurte. Fiecare rând al poeziei se numește vers. În poezia noastră, fiecare vers începe cu literă mare.', s: { obiecte: cu(POEZIA, [...STROFA1, ...STROFA2], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Versurile sunt grupate. Un grup de versuri se numește strofă. Între două strofe lăsăm un rând liber. Iată prima strofă.', s: { obiecte: cu(POEZIA, STROFA1, { lumina: true, c: '#fde68a' }) } },
  { c: 'B', q: { text: 'Câte strofe are poezia?', rostit: null, var: ['două', 'opt', 'patru'], corect: 'două', bine: 'Bravo! Poezia are două strofe, despărțite de un rând liber.', rau: 'Uită-te la rândul liber: el desparte cele două strofe.' }, s: { obiecte: cu(POEZIA, STROFA2, { lumina: true, c: '#fde68a' }) } },
  { c: 'B', q: { text: 'Câte versuri are o strofă?', rostit: null, var: ['patru', 'două', 'opt'], corect: 'patru', bine: 'Corect! Fiecare strofă are patru versuri.', rau: 'Numără rândurile din prima strofă: unu, doi, trei, patru.' }, s: { obiecte: cu(POEZIA, STROFA1, { lumina: true, c: '#fde68a' }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ascultă sfârșitul versurilor: lungă și ajungă, colorată și fermecată. Se termină la fel! Asta se numește rimă.', s: { obiecte: RIME.filter((o) => o.k.startsWith('r1') || o.k.startsWith('r2')) } },
  { c: 'B', q: { text: 'Cu ce cuvânt din poezie rimează „mea”?', rostit: 'Cu ce cuvânt din poezie rimează cuvântul mea?', var: ['stea', 'soare', 'zi'], corect: 'stea', bine: 'Bravo! Mea și stea se termină la fel.', rau: 'Ascultă ultimele două versuri: copilăria mea, zi e-o stea. Mea rimează cu stea.' }, s: { obiecte: cu(POEZIA, ['v6', 'v7'], { lumina: true, c: '#fde68a' }) } },
  { c: 'C', poza: 'gandeste', t: 'Și cărare rimează cu soare!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Rima face poezia muzicală și ușor de ținut minte, ca un cântec.', s: { obiecte: RIME } },
  { cap: 3, c: 'B', poza: 'arata', t: 'O poezie ca aceasta se numește text liric. Ea nu ne povestește o întâmplare, ci ne arată ce simte cel care a scris-o.', s: { obiecte: POEZIA } },
  { c: 'B', q: { text: 'Ce sentiment ne transmite poezia?', rostit: null, var: ['bucurie', 'tristețe', 'frică'], corect: 'bucurie', bine: 'Bravo! Zmeul, mingea, fluturii și soarele ne arată o copilărie veselă.', rau: 'Copilul aleargă, râde, iar fiecare zi e o stea. Poezia ne transmite bucurie.' } },
  { c: 'B', poza: 'arata', t: 'Când recităm o poezie, spunem rar și clar. Facem o mică pauză la sfârșitul fiecărui vers și o pauză mai mare după fiecare strofă.', s: { obiecte: [{ k: 'mic', e: '🎤', x: 312, y: 170, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'O să recit poezia acasă, cu pauze și cu bucurie!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte din ce este făcută o poezie.', s: { obiecte: [], card: { titlu: '⭐ Poezia', randuri: ['Versul: un rând al poeziei.', 'Strofa: un grup de versuri.', 'Rima: versuri care se termină la fel.', 'Poezia ne arată ce simte autorul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Versul e un rând, strofa e un grup de versuri, rima înseamnă că versurile se termină la fel.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum se numește un rând dintr-o poezie?', null, 'vers', ['alineat', 'strofă']),
    e('Cum se numește un grup de versuri?', null, 'strofă', ['vers', 'capitol']),
    e('Ce cuvânt rimează cu „floare”?', 'Ce cuvânt rimează cu floare?', 'soare', ['pom', 'casă']),
    e('Ce cuvânt rimează cu „pisică”?', 'Ce cuvânt rimează cu pisică?', 'mică', ['câine', 'mare']),
    e('O poezie are două strofe a câte patru versuri. Câte versuri are în total?', null, 'opt', ['șase', 'patru']),
    e('Ce ne arată mai ales o poezie?', null, 'ce simte autorul', ['o rețetă', 'un orar']),
  ];
}
