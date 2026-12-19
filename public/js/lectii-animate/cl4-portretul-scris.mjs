// Limba și literatura română, clasa a IV-a: scriem un portret după un plan simplu – planul cu patru întrebări
// (Cine este? Cum arată? Cum este? Ce simt eu?), legat de introducere, cuprins și încheiere; ciorna cu
// cuvinte-cheie; cum arată: de la întreg la detaliul care o face deosebită; cum este: trăsătura și fapta care o
// dovedește; fiecare răspuns devine un alineat; titlul; recitim cu lista de verificare; scriem cu respect despre
// oameni reali. Merge mai departe de cl4-portretul (acolo citeam un portret; aici îl scriem noi) și de
// cl3-descrierea-scrisa. Text model original: „Doamna cu fularul verde”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-portretul-scris', titlu: 'Scriem un portret după un plan simplu', icon: '✍️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-portretul-scris'] };
export const CAPITOLE = ['Pornim', 'Planul', 'Adunăm ideile', 'Scriem și verificăm', 'Regula'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROZ = '#fbcfe8', LIME = '#d9f99d';
const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: GALBEN });

const HARTA = [
  { k: 'hm', e: '🗺️', x: 312, y: 110, m: 100 },
  { k: 'hw', w: 'Planul este harta textului.', box: true, bg: GALBEN, m: 28, x: 312, y: 280 },
];
const PLAN = [
  ['p1', 'Cine este?', 'introducerea', ALB],
  ['p2', 'Cum arată?', 'cuprinsul', VERDE],
  ['p3', 'Cum este?', 'cuprinsul', LIME],
  ['p4', 'Ce simt eu?', 'încheierea', ROZ],
].flatMap(([k, w, l, bg], i) => [
  { k, w, box: true, bg, m: 26, x: 200, y: 70 + i * 88 },
  { k: `${k}l`, w: l, m: 20, x: 440, y: 70 + i * 88, c: '#fde68a' },
]);
const CIORNA = [
  { k: 'ct', w: 'Ciorna: doamna Lia', m: 24, x: 312, y: 32, c: '#fde68a' },
  ...[
    ['Cine este?', 'bibliotecara școlii', ALB],
    ['Cum arată?', 'mică, iute, ochelari rotunzi, fular verde', VERDE],
    ['Cum este?', 'răbdătoare, glumeață', LIME],
    ['Ce simt eu?', 'mă simt ca acasă', ROZ],
  ].flatMap(([q, r, bg], i) => [
    { k: `cq${i}`, w: q, box: true, bg, m: 20, x: 95, y: 100 + i * 80 },
    { k: `cr${i}`, w: r, box: true, m: 18, x: 395, y: 100 + i * 80 },
  ]),
];
const CAMERA = [
  { k: 'o1', w: 'persoana întreagă', box: true, bg: VERDE, m: 18, x: 105, y: 130 },
  { k: 's1', e: '➡️', x: 222, y: 130, m: 30 },
  { k: 'o2', w: 'chipul', box: true, bg: VERDE, m: 22, x: 312, y: 130 },
  { k: 's2', e: '➡️', x: 402, y: 130, m: 30 },
  { k: 'o3', w: 'detaliul deosebit', box: true, bg: VERDE, m: 18, x: 520, y: 130 },
  { k: 'ocam', e: '🎥', x: 312, y: 290, m: 80 },
];
const DOVADA = [
  { k: 'd1', w: 'răbdătoare', box: true, bg: LIME, m: 24, x: 120, y: 130 },
  { k: 'dj', e: '➡️', x: 245, y: 130, m: 30 },
  { k: 'd2', w: 'ne ajută să găsim cartea potrivită', box: true, bg: ALB, m: 16, x: 445, y: 130 },
  { k: 'd3', w: 'trăsătura', m: 20, x: 120, y: 210, c: '#fde68a' },
  { k: 'd4', w: 'fapta care o dovedește', m: 20, x: 445, y: 210, c: '#fde68a' },
];
const TEXT = [
  { k: 'tt', w: 'Doamna cu fularul verde', m: 24, x: 312, y: 30, c: '#fde68a' },
  ...[
    ['r1', 'Doamna Lia este bibliotecara școlii noastre.', ALB],
    ['r2', 'E mică și iute, cu părul cărunt tuns scurt.', VERDE],
    ['r3', 'Prin ochelarii rotunzi, ochii ei par mereu zâmbitori.', VERDE],
    ['r4', 'Tot anul poartă un fular verde ca frunza de tei.', VERDE],
    ['r5', 'Este răbdătoare: ne ajută să găsim cartea potrivită.', LIME],
    ['r6', 'E și glumeață: la fiecare raft ne spune o ghicitoare.', LIME],
    ['r7', 'Când intru în bibliotecă, mă simt ca acasă.', ROZ],
  ].map(([k, w, bg], i) => ({ k, w, bg, box: true, m: 17, x: 312, y: 75 + i * 46 })),
];
const LISTA = coloanaCuv([
  ['v1', '✅ Am urmat planul, în ordine?'],
  ['v2', '✅ Fiecare parte are alineatul ei?'],
  ['v3', '✅ Fiecare trăsătură are o faptă?'],
  ['v4', '✅ Am ales un titlu potrivit?'],
], 80, { m: 24, bg: GALBEN }, 80);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Ai citit deja portrete scrise de alții. Azi scrii tu un portret, pas cu pas, după un plan simplu.' },
  { c: 'C', poza: 'gandeste', t: 'Dar de unde încep? Mă gândesc la o persoană și nu știu ce să scriu mai întâi.' },
  { c: 'B', poza: 'arata', t: 'De aceea avem nevoie de un plan. Planul e ca o hartă: îți arată cu ce începi, ce scrii la mijloc și cu ce închei. Cu el nu uiți nimic și nu sari de la una la alta.', s: { obiecte: HARTA } },

  // Planul
  { cap: 1, c: 'B', poza: 'arata', t: 'Planul nostru are patru întrebări. Cine este? Cum arată? Cum este? Ce simt eu pentru această persoană? Prima întrebare face introducerea, ultima face încheierea, iar cele două din mijloc formează cuprinsul.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Fiecare răspuns devine un alineat. Alineatul este un grup de propoziții despre aceeași idee. Începe pe un rând nou, puțin mai la dreapta, ca cititorul să vadă unde începe o idee nouă.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'La ce întrebare din plan răspunde: „Are ochii verzi și părul prins în coc.”', rostit: 'La ce întrebare din plan răspunde propoziția: are ochii verzi și părul prins în coc?', var: ['Cum arată?', 'Cum este?', 'Cine este?'], corect: 'Cum arată?', bine: 'Corect! Ochii și părul se văd cu ochii. Sunt trăsături fizice, deci răspund la întrebarea cum arată.', rau: 'Ochii verzi și părul prins în coc se văd. Ele spun cum arată persoana.' }, s: { obiecte: lumina(PLAN, 'p2') } },
  { c: 'B', q: { text: 'În ce parte a portretului scriem: „Mă bucur de fiecare dată când o văd.”', rostit: 'În ce parte a portretului scriem: mă bucur de fiecare dată când o văd?', var: ['în încheiere', 'în introducere', 'în titlu'], corect: 'în încheiere', bine: 'Bravo! Aici spunem ce simțim pentru persoana descrisă. Așa se încheie frumos un portret.', rau: 'Propoziția spune ce simte cel care scrie. Ce simt eu este ultima întrebare din plan: încheierea.' }, s: { obiecte: lumina(PLAN, 'p4') } },

  // Adunăm ideile
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul exemplu lucrat: scriem împreună portretul doamnei Lia, bibliotecara școlii. Întâi adunăm ideile pe ciornă, în dreptul fiecărei întrebări. Notăm doar cuvinte-cheie, nu propoziții întregi.', s: { obiecte: CIORNA } },
  { c: 'B', poza: 'arata', t: 'La cum arată, mergem ca o cameră de filmat. Întâi persoana întreagă, apoi chipul, apoi un detaliu care o face deosebită. La doamna Lia, detaliul acesta este fularul verde, pe care îl poartă tot anul.', s: { obiecte: CAMERA } },
  { c: 'B', q: { text: 'În ce ordine descriem cum arată o persoană?', rostit: null, var: ['întregul, apoi detaliile', 'detaliile, apoi întregul', 'la întâmplare'], corect: 'întregul, apoi detaliile', bine: 'Corect! Ca o cameră care se apropie: întâi o vedem toată, apoi chipul, apoi detaliul deosebit.', rau: 'Cititorul trebuie s-o vadă întâi toată, ca de departe. Apoi ne apropiem de chip și de detalii.' }, s: { obiecte: CAMERA } },
  { c: 'B', poza: 'arata', t: 'La cum este, nu ajunge să scriem un cuvânt. Fiecare trăsătură are nevoie de o dovadă, adică de o faptă. Doamna Lia este răbdătoare: ne ajută să găsim cartea potrivită, chiar dacă o căutăm mult timp.', s: { obiecte: DOVADA } },
  { c: 'B', q: { text: 'Care faptă dovedește că doamna Lia este glumeață?', rostit: null, var: ['spune ghicitori la raft', 'poartă un fular verde', 'are ochelari rotunzi'], corect: 'spune ghicitori la raft', bine: 'Bravo! Fularul și ochelarii spun cum arată ea. Ghicitorile spuse copiilor arată cum este: glumeață.', rau: 'Fularul și ochelarii se văd, deci arată cum arată ea. Ghicitorile sunt o faptă care dovedește că e glumeață.' }, s: { obiecte: lumina(CIORNA, ['cq2', 'cr2']) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles: la cum arată scriu ce se vede, iar la cum este scriu ce face persoana.' },

  // Scriem și verificăm
  { cap: 3, c: 'B', poza: 'arata', t: 'Al doilea exemplu lucrat: din ciornă facem textul. Fiecare cuvânt-cheie devine o propoziție întreagă. Ascultă începutul. Doamna Lia este bibliotecara școlii noastre. E mică și iute, cu părul cărunt tuns scurt.', s: { obiecte: lumina(TEXT, ['r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Prin ochelarii rotunzi, ochii ei par mereu zâmbitori. Tot anul poartă un fular verde ca frunza de tei. Comparația cu ca ne ajută să vedem culoarea fularului.', s: { obiecte: lumina(TEXT, ['r3', 'r4']) } },
  { c: 'B', poza: 'arata', t: 'Urmează cum este și ce simt. Este răbdătoare: ne ajută să găsim cartea potrivită. E și glumeață: la fiecare raft ne spune o ghicitoare. Când intru în bibliotecă, mă simt ca acasă.', s: { obiecte: lumina(TEXT, ['r5', 'r6', 'r7']) } },
  { c: 'B', poza: 'arata', t: 'Am terminat? Nu încă! Un scriitor bun își recitește textul cu o listă de verificare. Am urmat planul? Are fiecare parte alineatul ei? Are fiecare trăsătură o faptă? Am ales un titlu potrivit?', s: { obiecte: LISTA } },
  { c: 'B', q: { text: 'Care titlu se potrivește cel mai bine portretului?', rostit: null, var: ['Doamna cu fularul verde', 'O zi de școală', 'Cartea mea preferată'], corect: 'Doamna cu fularul verde', bine: 'Corect! Titlul e scurt și ne arată persoana chiar prin detaliul ei deosebit, fularul verde.', rau: 'Celelalte titluri vorbesc despre o zi sau despre o carte. Portretul este despre doamna Lia, deci alegem: Doamna cu fularul verde.' }, s: { obiecte: TEXT } },
  { c: 'B', poza: 'arata', t: 'Încă un lucru important. Când scriem despre oameni adevărați, alegem cuvinte adevărate și frumoase. Nu râdem de felul în care arată cineva. Iar dacă textul va fi citit de alții, îi cerem voie persoanei descrise.' },
  { c: 'C', poza: 'bucuros', t: 'Acum pot să scriu și eu portretul cuiva drag: întâi planul, apoi ciorna, apoi textul pe alineate!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum scriem un portret.', s: { obiecte: [], card: { titlu: '⭐ Scriem un portret', randuri: ['Planul: Cine este? Cum arată? Cum este? Ce simt eu?', 'Pe ciornă notăm cuvinte-cheie la fiecare întrebare.', 'Cum arată: de la întreg la detaliu. Cum este: trăsătura și fapta.', 'Fiecare răspuns devine un alineat.', 'Recitim cu lista de verificare și alegem un titlu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Planul: Cine este? Cum arată? Cum este? Ce simt eu?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce întrebare din plan deschide portretul?', null, 'Cine este?', ['Ce simt eu?', 'Cum este?'], 'Introducerea spune pe cine descriem.'),
    e('„Ne ajută mereu la teme.” La ce întrebare din plan răspunde?', 'Ne ajută mereu la teme. La ce întrebare din plan răspunde?', 'Cum este?', ['Cum arată?', 'Cine este?'], 'Din fapte aflăm cum este o persoană.'),
    e('Ce notăm pe ciornă?', null, 'cuvinte-cheie', ['textul final', 'doar titlul'], 'Pe ciornă notăm repede ideile, în cuvinte-cheie.'),
    e('Ce adăugăm lângă o trăsătură, ca s-o dovedim?', null, 'o faptă', ['o culoare', 'un titlu'], 'Trăsătura și fapta care o dovedește merg împreună.'),
    e('Unde începe un alineat nou?', null, 'pe un rând nou', ['după o virgulă', 'în mijlocul rândului'], 'Alineatul începe pe rând nou, puțin mai la dreapta.'),
    e('Ce facem după ce terminăm de scris portretul?', null, 'recitim și verificăm', ['rupem foaia', 'trecem la altceva'], 'Recitim cu lista de verificare.'),
  ];
}
