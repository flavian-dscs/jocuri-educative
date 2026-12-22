// Opțional „Start în aventura cunoașterii Universului”, clasa a III-a: Mișcările Pământului – rotația (zi și noapte)
// și revoluția (anul, anotimpurile, axa înclinată), cu o machetă din lampă și portocală. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-univers-miscarile-pamantului', titlu: 'Mișcările Pământului: rotația și revoluția', icon: '🌍', clasa: 3, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-aventura-universului-miscarile-pamantului'] };
export const CAPITOLE = ['Pornim', 'Rotația', 'Revoluția', 'Anotimpurile', 'Macheta', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, m, x, y, bg, ...(c ? { c } : {}) });
const SOARE = { k: 'soare', e: '☀️', l: 'Soarele', x: 90, y: 170, m: 100 };
const GLOB = { k: 'glob', e: '🌍', x: 400, y: 170, m: 150 };
const AXA = { k: 'axa', w: '│', x: 400, y: 170, m: 230, c: '#e2e8f0' };
const ROT = { k: 'rot', w: '↻', x: 400, y: 170, m: 210, c: '#fef9c3' };
const POLI = [et('pn', 'Polul Nord', 400, 28, '#bfdbfe', 18), et('ps', 'Polul Sud', 400, 330, '#bfdbfe', 18)];
const ZI_NOAPTE = [SOARE, { k: 'raze', w: '〰〰', x: 210, y: 170, m: 40, c: '#fef08a' }, GLOB, et('zi', 'ZI', 320, 310, '#fde047'), et('no', 'NOAPTE', 490, 310, '#1e3a8a', 22, '#ffffff')];
const CER = [
  et('est', 'EST', 80, 300, '#fed7aa'), { k: 's1', e: '🌅', l: 'răsărit', x: 130, y: 200, m: 70 },
  { k: 's2', e: '☀️', l: 'prânz', x: 312, y: 70, m: 80 },
  { k: 's3', e: '🌇', l: 'apus', x: 494, y: 200, m: 70 }, et('vest', 'VEST', 544, 300, '#fed7aa'),
];
const ORBITA = [{ k: 'orb', w: '◯', x: 312, y: 180, m: 290, c: '#fde68a' }, { k: 'soare', e: '☀️', x: 312, y: 180, m: 90 }, { k: 'glob', e: '🌍', x: 455, y: 180, m: 60 }];
const ANOTIMPURI = [
  { k: 'soare', e: '☀️', l: 'Soarele', x: 312, y: 160, m: 100 },
  { k: 'tv', e: '🌍', x: 110, y: 160, m: 90 }, { k: 'av', w: '╱', x: 110, y: 160, m: 150, c: '#e2e8f0' }, et('vara', 'vară la noi', 110, 300, '#fde047'),
  { k: 'ti', e: '🌍', x: 514, y: 160, m: 90 }, { k: 'ai', w: '╱', x: 514, y: 160, m: 150, c: '#e2e8f0' }, et('iarna', 'iarnă la noi', 514, 300, '#bfdbfe'),
];
const MACHETA = [{ k: 'lampa', e: '💡', l: 'Soarele', x: 150, y: 170, m: 100 }, { k: 'port', e: '🍊', l: 'Pământul', x: 440, y: 170, m: 110 }, { k: 'bat', w: '│', x: 440, y: 170, m: 170, c: '#92400e' }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm cum se mișcă Pământul nostru și ce legătură au mișcările lui cu zilele, nopțile și anotimpurile.' },
  { c: 'C', poza: 'gandeste', t: 'Dar eu nu simt nicio mișcare! Pământul stă pe loc, nu?' },
  { c: 'B', poza: 'arata', t: 'Pământul se mișcă tot timpul, dar noi ne mișcăm odată cu el, de aceea nu simțim nimic. E ca într-un tren care merge lin: privești pe geam și ți se pare că se mișcă copacii.', s: { obiecte: [{ k: 'tren', e: '🚆', x: 220, y: 160, m: 120 }, { k: 'copac', e: '🌳', x: 440, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Pământul face două mișcări în același timp. Se rotește în jurul axei sale și se învârte în jurul Soarelui.', s: { obiecte: [et('m1', '↻ rotația: în jurul axei', 312, 120, '#bbf7d0', 26), et('m2', '☀️ revoluția: în jurul Soarelui', 312, 230, '#fde68a', 26)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima mișcare este rotația. Pământul se învârte în jurul unei linii închipuite, numită axă. Axa trece prin Polul Nord și prin Polul Sud.', s: { obiecte: [GLOB, AXA, ...POLI] } },
  { c: 'B', poza: 'arata', t: 'O rotație completă durează cam douăzeci și patru de ore, adică o zi și o noapte.', s: { obiecte: [GLOB, AXA, ROT], creta: ['1 rotație ≈ 24 de ore', '= o zi și o noapte'], cretaY: 20 } },
  { c: 'B', poza: 'arata', t: 'Soarele luminează mereu doar jumătate din Pământ. Pe jumătatea luminată este zi. Pe cealaltă jumătate, aflată în umbră, este noapte.', s: { obiecte: ZI_NOAPTE, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci unde se duce Soarele noaptea?' },
  { c: 'B', poza: 'arata', t: 'Nicăieri! Soarele nu pleacă și nu se stinge. El luminează cealaltă parte a Pământului. Când la noi e noapte, copiii de pe partea cealaltă a planetei au zi.', s: { obiecte: [...ZI_NOAPTE, ROT] } },
  { c: 'B', poza: 'arata', t: 'Pământul se rotește de la vest spre est. De aceea vedem Soarele răsărind la est și apunând la vest.', s: { obiecte: CER } },
  { c: 'B', q: { text: 'De ce avem zi și noapte?', var: ['Pământul se rotește', 'Soarele se stinge noaptea', 'Soarele se ascunde după nori'], corect: 'Pământul se rotește', bine: 'Bravo! Prin rotație, fiecare loc ajunge pe rând în lumină, apoi în umbră.', rau: 'Soarele nu se stinge niciodată. Pământul se rotește, iar locul nostru trece din lumină în umbră.' }, s: { obiecte: ZI_NOAPTE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua mișcare este revoluția. Pământul se învârte în jurul Soarelui, pe un drum numit orbită.', s: { obiecte: ORBITA } },
  { c: 'B', poza: 'arata', t: 'Un drum întreg în jurul Soarelui durează un an, adică trei sute șaizeci și cinci de zile și încă aproape un sfert de zi.', s: { creta: ['1 revoluție ≈ 365 de zile și 1/4', '= un an'], cretaY: 14 } },
  { c: 'B', poza: 'arata', t: 'Sferturile acestea se adună. La fiecare patru ani, ele fac o zi întreagă, pe care o adăugăm lunii februarie. Acel an are trei sute șaizeci și șase de zile și se numește an bisect.', s: { obiecte: [et('b1', '4 sferturi de zi = o zi', 312, 130, '#bbf7d0', 28), et('b2', '29 februarie → an bisect', 312, 240, '#fde68a', 28)], creta: [] } },
  { c: 'B', q: { text: 'Cât durează o revoluție a Pământului în jurul Soarelui?', var: ['un an', 'o zi', 'o lună'], corect: 'un an', bine: 'Corect! Un drum întreg în jurul Soarelui durează un an.', rau: 'O zi durează rotația. Drumul în jurul Soarelui, revoluția, durează un an.' }, s: { obiecte: ORBITA } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și anotimpurile? Vara e cald pentru că suntem mai aproape de Soare?' },
  { c: 'B', poza: 'arata', t: 'Mulți cred asta, dar nu este așa. Anotimpurile apar pentru că axa Pământului este înclinată, ca un titirez aplecat. Și rămâne mereu aplecată în aceeași direcție.', s: { obiecte: ANOTIMPURI } },
  { c: 'B', poza: 'arata', t: 'Când partea noastră de Pământ este aplecată spre Soare, razele cad mai drept și încălzesc mai tare, iar zilele sunt lungi. Atunci la noi este vară.', s: { obiecte: cu(ANOTIMPURI, ['tv', 'vara'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când partea noastră e aplecată în partea opusă Soarelui, razele cad pieziș și încălzesc mai puțin. Zilele sunt scurte, iar nopțile lungi. Atunci la noi este iarnă.', s: { obiecte: cu(ANOTIMPURI, ['ti', 'iarna'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Primăvara și toamna sunt anotimpurile de trecere dintre ele. Iar în partea de sud a Pământului, anotimpurile sunt pe dos: când noi avem iarnă, acolo e vară!', s: { obiecte: ANOTIMPURI } },
  { c: 'B', q: { text: 'De ce avem anotimpuri?', var: ['axa Pământului e înclinată', 'vara, Pământul se lipește de Soare', 'iarna, Soarele se micșorează'], corect: 'axa Pământului e înclinată', bine: 'Bravo! Datorită axei înclinate, razele Soarelui cad când mai drept, când mai pieziș.', rau: 'Nu distanța ne aduce vara. Axa înclinată face ca razele să cadă când mai drept, când mai pieziș.' } },
  { c: 'B', q: { text: 'În decembrie, la noi e iarnă. Ce anotimp este atunci în sudul Pământului?', var: ['vară', 'tot iarnă', 'toamnă'], corect: 'vară', bine: 'Corect! În sudul Pământului, anotimpurile sunt pe dos, așa că acolo e vară.', rau: 'Când partea noastră e aplecată în partea opusă Soarelui, partea de sud e aplecată spre el. Acolo e vară.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum construim o machetă! Ai nevoie de o lampă, care este Soarele, și de o portocală, care este Pământul. Un adult te ajută să treci un bețișor prin portocală: el este axa.', s: { obiecte: MACHETA } },
  { c: 'B', poza: 'arata', t: 'Pentru rotație, învârte încet portocala pe bețișor, în fața lămpii. Vezi cum fiecare parte trece din lumină în umbră și apoi din nou în lumină?', s: { obiecte: [...MACHETA, { k: 'rotm', w: '↻', x: 440, y: 170, m: 170, c: '#fef9c3' }] } },
  { c: 'B', poza: 'arata', t: 'Pentru revoluție, ține bețișorul ușor aplecat și plimbă portocala în cerc, în jurul lămpii, fără să schimbi direcția în care e aplecat. Observă când jumătatea de sus primește lumina mai drept.', s: { obiecte: MACHETA } },
  { c: 'C', poza: 'bucuros', t: 'Diseară le arăt și alor mei cum se fac zilele, nopțile și anotimpurile!' },
  { c: 'B', q: { text: 'În machetă, ce reprezintă bețișorul din portocală?', var: ['axa Pământului', 'orbita', 'Soarele'], corect: 'axa Pământului', bine: 'Perfect! Bețișorul este axa în jurul căreia se rotește Pământul.', rau: 'Lampa este Soarele, iar drumul în cerc este orbita. Bețișorul este axa.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cele două mișcări ale Pământului!', s: { obiecte: [], card: { titlu: '⭐ Mișcările Pământului', randuri: ['Rotația: în jurul axei, cam 24 de ore → zi și noapte.', 'Revoluția: în jurul Soarelui, un an → anotimpurile.', 'Anotimpurile apar pentru că axa este înclinată.', 'Noaptea, Soarele luminează cealaltă parte a Pământului.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Rotația, în jurul axei, ne dă ziua și noaptea. Revoluția, în jurul Soarelui, durează un an.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Mișcarea Pământului în jurul axei sale se numește...', 'rotație', ['revoluție', 'eclipsă']),
    e('Mișcarea Pământului în jurul Soarelui se numește...', 'revoluție', ['rotație', 'furtună']),
    e('O rotație completă a Pământului durează cam...', 'o zi și o noapte', ['un an', 'o săptămână']),
    e('O revoluție completă a Pământului durează...', 'un an', ['o zi', 'o oră']),
    e('Unde este Soarele când la noi e noapte?', 'luminează cealaltă parte a Pământului', ['doarme', 'se stinge']),
    e('Anotimpurile apar pentru că axa Pământului este...', 'înclinată', ['ruptă', 'foarte scurtă'], 'Axa înclinată face ca razele să cadă vara mai drept, iar iarna mai pieziș.'),
    e('Câte zile are un an bisect?', '366', ['365', '300'], 'La fiecare patru ani, februarie primește o zi în plus: anul are trei sute șaizeci și șase de zile.'),
    e('Pământul se rotește de la...', 'vest spre est', ['est spre vest', 'nord spre sud'], 'De aceea Soarele răsare la est și apune la vest.'),
    e('Vara, la noi, razele Soarelui cad...', 'mai drept', ['mai pieziș', 'deloc'], 'Când partea noastră e aplecată spre Soare, razele cad mai drept și încălzesc mai tare.'),
    e('Când la noi e vară, în sudul Pământului e...', 'iarnă', ['tot vară', 'primăvară'], 'În partea de sud a Pământului, anotimpurile sunt pe dos.'),
  ];
}
