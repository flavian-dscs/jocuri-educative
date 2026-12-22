// Opțional „Start în aventura cunoașterii Universului”, clasa I: Ziua și noaptea – de ce e întuneric noaptea,
// răsăritul și apusul Soarelui și al Lunii, viețuitoare de zi și de noapte. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-univers-zi-noapte', titlu: 'Ziua și noaptea: de ce e întuneric noaptea?', icon: '🌗', clasa: 1, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-aventura-universului-ziua-si-noaptea'] };
export const CAPITOLE = ['Pornim', 'Pământul se rotește', 'Soarele și Luna', 'Viața noaptea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', c) => ({ k, w, box: true, m: 22, x, y, bg, ...(c ? { c } : {}) });
const SOARE = { k: 'soare', e: '☀️', l: 'Soarele', x: 90, y: 160, m: 100 };
const RAZE = { k: 'raze', w: '〰〰', x: 205, y: 160, m: 40, c: '#fef08a' };
const GLOB = { k: 'glob', e: '🌍', x: 390, y: 160, m: 150 };
const ROT = { k: 'rot', w: '↻', x: 390, y: 160, m: 200, c: '#fef9c3' };
const ZI_NOAPTE = [SOARE, RAZE, GLOB, et('zi', 'ZI', 310, 300, '#fde047'), et('no', 'NOAPTE', 480, 300, '#1e3a8a', '#ffffff')];
const LANTERNA = [{ k: 'lan', e: '🔦', l: 'Soarele', x: 150, y: 160, m: 100 }, { k: 'min', e: '⚽', l: 'Pământul', x: 450, y: 160, m: 110 }];
const CER = [
  et('est', 'EST', 80, 300, '#fed7aa'), { k: 's1', e: '🌅', l: 'răsărit', x: 130, y: 210, m: 70 },
  { k: 's2', e: '☀️', l: 'prânz', x: 312, y: 70, m: 80 },
  { k: 's3', e: '🌇', l: 'apus', x: 494, y: 210, m: 70 }, et('vest', 'VEST', 544, 300, '#fed7aa'),
];
const NOAPTEA = rand([['bufnita', '🦉', 'bufnița'], ['liliac', '🦇', 'liliacul'], ['arici', '🦔', 'ariciul']], 160, { m: 100 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi pornim într-o aventură prin Univers și aflăm de ce este întuneric noaptea.' },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că seara Soarele se duce la culcare, ca mine!', s: { obiecte: [{ k: 'luna', e: '🌙', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Mulți copii cred asta. Dar Soarele nu doarme niciodată. Hai să vedem ce se întâmplă de fapt!', s: { obiecte: [SOARE, GLOB] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pământul nostru este ca o minge uriașă. El se rotește mereu, ca un titirez.', s: { obiecte: [SOARE, GLOB, ROT] } },
  { c: 'B', poza: 'arata', t: 'Soarele luminează Pământul doar dintr-o parte. Pe partea luminată este zi. Pe partea din umbră este noapte.', s: { obiecte: ZI_NOAPTE } },
  { c: 'B', poza: 'arata', t: 'O rotire întreagă a Pământului durează o zi și o noapte. De aceea, după zi vine noaptea, iar după noapte vine din nou ziua.', s: { obiecte: [...ZI_NOAPTE, ROT], creta: ['1 rotire = o zi și o noapte'], cretaY: 20 } },
  { c: 'B', q: { text: 'De ce este întuneric noaptea?', var: ['partea noastră de Pământ e în umbră', 'Soarele s-a stins', 'Soarele doarme'], corect: 'partea noastră de Pământ e în umbră', bine: 'Bravo! Pământul s-a rotit, iar partea noastră nu mai primește lumina Soarelui.', rau: 'Soarele nu se stinge și nu doarme. Pământul se rotește, iar partea noastră ajunge în umbră.' } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc și eu, acasă?', s: { obiecte: LANTERNA, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Sigur! Într-o cameră întunecată, un adult ține aprinsă o lanternă. Tu ții o minge și o rotești încet. O parte a mingii e luminată, iar cealaltă e în umbră.', s: { obiecte: [...LANTERNA, { k: 'rot', w: '↻', x: 450, y: 160, m: 170, c: '#fef9c3' }] } },
  { c: 'B', q: { text: 'În experiment, ce este lanterna?', var: ['Soarele', 'Pământul', 'Luna'], corect: 'Soarele', bine: 'Corect! Lanterna luminează mingea, ca Soarele Pământul.', rau: 'Lanterna dă lumină, la fel ca Soarele. Mingea este Pământul.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Dimineața, Soarele răsare la est. La prânz, este sus pe cer. Seara, apune la vest.', s: { obiecte: CER } },
  { c: 'B', poza: 'arata', t: 'De fapt, Soarele nu pleacă nicăieri. Nouă ni se pare că se mișcă pe cer, pentru că Pământul se rotește.' },
  { c: 'B', q: { text: 'Unde răsare Soarele?', var: ['la est', 'la vest'], corect: 'la est', bine: 'Corect! Soarele răsare la est și apune la vest.', rau: 'Soarele răsare dimineața la est și apune seara la vest.' } },
  { c: 'C', poza: 'gandeste', t: 'Și Luna? Unde pleacă ea ziua?', s: { obiecte: [{ k: 'luna', e: '🌙', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Nici Luna nu pleacă. Și ea pare că răsare și apune, tot din cauza rotirii Pământului. Uneori o poți vedea chiar și ziua, pe cerul albastru!', s: { obiecte: [{ k: 'soare2', e: '☀️', x: 200, y: 150, m: 100 }, { k: 'luna', e: '🌙', x: 430, y: 150, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Ai grijă: nu te uita niciodată direct la Soare! Lumina lui este prea puternică pentru ochi.', s: { obiecte: [{ k: 'soare2', e: '☀️', x: 200, y: 150, m: 100 }, { k: 'ochi', e: '👀', x: 430, y: 150, m: 100, tai: true }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Unele animale dorm ziua și ies noaptea după hrană. Bufnița, liliacul și ariciul sunt animale de noapte.', s: { obiecte: NOAPTEA } },
  { c: 'B', poza: 'arata', t: 'Bufnița are ochi mari, care văd bine pe întuneric. Liliacul își găsește drumul după ecoul sunetelor pe care le scoate.' },
  { c: 'B', poza: 'arata', t: 'Și plantele simt lumina. Păpădia își deschide florile dimineața și le închide seara.', s: { obiecte: [{ k: 'papadie', e: '🌼', l: 'păpădia', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Care animal iese mai ales noaptea?', var: ['bufnița', 'găina', 'vrabia'], corect: 'bufnița', bine: 'Bravo! Bufnița vânează noaptea și vede bine pe întuneric.', rau: 'Găina și vrabia sunt treze ziua. Bufnița iese noaptea.' }, s: { obiecte: NOAPTEA } },
  { c: 'C', poza: 'bucuros', t: 'Iar eu dorm noaptea, ca să am putere ziua!', s: { obiecte: [{ k: 'somn', e: '😴', x: 312, y: 150, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ziua și noaptea se fac pentru că Pământul se rotește.', s: { obiecte: [], card: { titlu: '⭐ Ziua și noaptea', randuri: ['Pământul se rotește, ca un titirez.', 'Partea luminată de Soare are zi.', 'Partea din umbră are noapte.', 'Bufnița, liliacul și ariciul ies noaptea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Pământul se rotește. Partea luminată de Soare are zi, cea din umbră are noapte.' });
  return [
    e('Când partea noastră de Pământ e în umbră, la noi este...', 'noapte', ['zi', 'prânz']),
    e('Pământul se rotește, ca...', 'un titirez', ['o carte', 'un scaun']),
    e('Seara, Soarele apune la...', 'vest', ['est']),
    e('Care este un animal de noapte?', 'ariciul', ['vaca', 'albina']),
    e('Putem vedea uneori Luna și ziua?', 'da', ['niciodată']),
    e('De ce nu ne uităm direct la Soare?', 'lumina lui e prea puternică', ['e prea mic', 'e prea departe']),
    e('O zi și o noapte durează cât...', 'o rotire a Pământului', ['o oră', 'un an']),
    e('Ce plantă își închide florile seara?', 'păpădia', ['bradul', 'stejarul']),
    e('Bufnița vede bine...', 'pe întuneric', ['doar sub apă', 'doar la prânz']),
  ];
}
