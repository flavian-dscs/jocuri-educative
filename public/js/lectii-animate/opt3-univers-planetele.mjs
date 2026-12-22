// Opțional „Start în aventura cunoașterii Universului”, clasa a III-a: Planetele Sistemului Solar – ordinea lor,
// planete stâncoase și gigant, viteza pe orbită, Mercur (cea mai apropiată de Soare), Marte (Planeta Roșie), gigantul Jupiter. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-univers-planetele', titlu: 'Planetele Sistemului Solar: le comparăm', icon: '🪐', clasa: 3, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-aventura-universului-planetele'] };
export const CAPITOLE = ['Pornim', 'Ordinea planetelor', 'Stâncoase și gigant', 'Viteza pe orbită', 'Vedetele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, m, x, y, bg, ...(c ? { c } : {}) });
const SOARE = { k: 'soare', e: '☀️', x: 20, y: 170, m: 120 };
const PLANETE = [
  SOARE,
  { k: 'mercur', e: '🌑', l: 'Mercur', x: 100, y: 170, m: 30 },
  { k: 'venus', e: '🟡', l: 'Venus', x: 155, y: 170, m: 38 },
  { k: 'pamant', e: '🌍', l: 'Pământ', x: 212, y: 170, m: 40 },
  { k: 'marte', e: '🔴', l: 'Marte', x: 268, y: 170, m: 32 },
  { k: 'jupiter', e: '🟠', l: 'Jupiter', x: 345, y: 170, m: 76 },
  { k: 'saturn', e: '🪐', l: 'Saturn', x: 435, y: 170, m: 70 },
  { k: 'uranus', e: '🔵', l: 'Uranus', x: 515, y: 170, m: 48 },
  { k: 'neptun', e: '🔵', l: 'Neptun', x: 585, y: 170, m: 46 },
];
const STANCOASE = ['mercur', 'venus', 'pamant', 'marte'];
const GIGANTI = ['jupiter', 'saturn', 'uranus', 'neptun'];
const ORBITE = [
  { k: 'o3', w: '◯', x: 312, y: 180, m: 330, c: '#e2e8f0' },
  { k: 'o1', w: '◯', x: 312, y: 180, m: 140, c: '#fde68a' },
  { k: 'soare', e: '☀️', x: 312, y: 180, m: 60 },
  { k: 'mercur', e: '🌑', l: 'repede', x: 374, y: 180, m: 30 },
  { k: 'neptun', e: '🔵', l: 'încet', x: 452, y: 180, m: 40 },
];
const MARTE = [{ k: 'marte', e: '🔴', l: 'Marte', x: 200, y: 150, m: 130 }, { k: 'vulcan', e: '🌋', l: 'vulcani uriași', x: 450, y: 150, m: 100 }];
const JUPITER = [{ k: 'jupiter', e: '🟠', l: 'Jupiter', x: 230, y: 160, m: 220 }, { k: 'pamant', e: '🌍', l: 'Pământul', x: 500, y: 160, m: 22 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi facem o călătorie prin Sistemul Solar și comparăm planetele între ele.' },
  { c: 'C', poza: 'gandeste', t: 'Câte planete sunt, de fapt? Și care e cea mai interesantă?' },
  { c: 'B', poza: 'arata', t: 'În jurul Soarelui se învârt opt planete. Fiecare are drumul ei, numit orbită. Le luăm pe rând, de la cea mai apropiată de Soare.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 312, y: 160, m: 160 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ordinea lor este: Mercur, Venus, Pământul, Marte, Jupiter, Saturn, Uranus și Neptun.', s: { obiecte: PLANETE } },
  { c: 'B', poza: 'arata', t: 'Ca să ții minte ordinea, învață propoziția: Maria Vede Primul Măr Jos, Sub Un Nuc. Fiecare cuvânt începe cu aceeași literă ca o planetă, în ordine.', s: { creta: ['Maria Vede Primul Măr Jos, Sub Un Nuc', 'M  V  P  M  J  S  U  N'], cretaY: 16 } },
  { c: 'B', q: { text: 'Care planetă este cea mai apropiată de Soare?', var: ['Mercur', 'Marte', 'Neptun'], corect: 'Mercur', bine: 'Corect! Mercur este prima planetă de la Soare.', rau: 'Neptun este cea mai îndepărtată. Cea mai apropiată de Soare este Mercur.' }, s: { obiecte: cu(PLANETE, 'mercur', { lumina: true }), creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Primele patru planete sunt mici și stâncoase. Au o suprafață tare, pe care ai putea sta. Ele sunt Mercur, Venus, Pământul și Marte.', s: { obiecte: cu(PLANETE, STANCOASE, { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ultimele patru sunt planete gigant. Jupiter și Saturn sunt făcute mai ales din gaze. Uranus și Neptun au în plus multă gheață. Ele nu au o suprafață tare pe care să aterizezi.', s: { obiecte: cu(PLANETE, GIGANTI, { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Știai că Venus este cea mai fierbinte planetă, deși Mercur e mai aproape de Soare? Norii ei groși țin căldura prizonieră, ca o pătură.', s: { obiecte: [{ k: 'venus', e: '🟡', l: 'Venus', x: 200, y: 150, m: 130 }, { k: 'foc', e: '🌡️', l: 'foarte fierbinte', x: 440, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Ce fel de planetă este Jupiter?', var: ['o planetă gigant, din gaze', 'o planetă mică, stâncoasă', 'o stea'], corect: 'o planetă gigant, din gaze', bine: 'Bravo! Jupiter este un gigant făcut mai ales din gaze.', rau: 'Planetele mici și stâncoase sunt primele patru. Jupiter este o planetă gigant, din gaze.' }, s: { obiecte: PLANETE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Planetele nu merg toate la fel de repede pe orbită. Cu cât o planetă este mai aproape de Soare, cu atât se mișcă mai repede, iar drumul ei este mai scurt.', s: { obiecte: ORBITE } },
  { c: 'B', poza: 'arata', t: 'Mercur, cea mai rapidă, înconjoară Soarele în mai puțin de trei luni. Pământul are nevoie de un an. Neptun, cea mai îndepărtată, are nevoie de mai mult de o sută de ani!', s: { obiecte: [{ k: 'mercur', e: '🌑', l: 'Mercur', x: 150, y: 270, m: 50 }, { k: 'pamant', e: '🌍', l: 'Pământul', x: 312, y: 270, m: 60 }, { k: 'neptun', e: '🔵', l: 'Neptun', x: 474, y: 270, m: 60 }], creta: ['Mercur: mai puțin de 3 luni', 'Pământul: 1 an', 'Neptun: peste 100 de ani'], cretaY: 12 } },
  { c: 'C', poza: 'gandeste', t: 'Deci, dacă aș trăi pe Neptun, n-aș împlini nici măcar un an de Neptun toată viața!' },
  { c: 'B', poza: 'bucuros', t: 'Așa este! Hai să încercăm în curte. Un coleg este Soarele și stă în mijloc. Alți colegi sunt planetele și merg în cercuri în jurul lui. Cei de aproape merg mai repede, cei de departe mai încet. Cine termină primul turul?', s: { obiecte: [{ k: 'copii', e: '🧒', x: 160, y: 160, m: 90 }, { k: 'soare', e: '☀️', x: 312, y: 160, m: 90 }, { k: 'copii2', e: '👧', x: 470, y: 160, m: 90 }], creta: [] } },
  { c: 'B', q: { text: 'Care planetă se mișcă cel mai repede pe orbită?', var: ['Mercur', 'Jupiter', 'Neptun'], corect: 'Mercur', bine: 'Corect! Mercur, cea mai apropiată de Soare, este și cea mai rapidă.', rau: 'Planetele îndepărtate merg mai încet. Cea mai rapidă este Mercur, cea mai apropiată de Soare.' }, s: { obiecte: ORBITE } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, vedetele! Marte este numită Planeta Roșie. Praful și rocile ei conțin mult fier ruginit, care îi dă culoarea roșiatică.', s: { obiecte: MARTE } },
  { c: 'B', poza: 'arata', t: 'Pe Marte se află unii dintre cei mai înalți vulcani din tot Sistemul Solar. Roboții trimiși acolo au găsit urme că, demult, pe Marte a curs apă.' },
  { c: 'B', q: { text: 'De ce se numește Marte Planeta Roșie?', var: ['praful ei are fier ruginit', 'este cea mai fierbinte', 'este acoperită cu lavă'], corect: 'praful ei are fier ruginit', bine: 'Bravo! Fierul ruginit din praf și din roci îi dă culoarea roșiatică.', rau: 'Cea mai fierbinte este Venus. Marte e roșiatică datorită fierului ruginit din praf.' }, s: { obiecte: MARTE } },
  { c: 'B', poza: 'arata', t: 'Gigantul Jupiter este cea mai mare planetă. Toate celelalte planete, puse laolaltă, ar încăpea în el! Are o pată mare și roșie, care este o furtună mai mare decât Pământul.', s: { obiecte: JUPITER } },
  { c: 'B', poza: 'arata', t: 'Saturn are cele mai mari și mai frumoase inele, făcute din bucăți de gheață și de rocă. Și ceilalți giganți au inele, dar sunt subțiri și greu de văzut.', s: { obiecte: [{ k: 'saturn', e: '🪐', l: 'Saturn', x: 312, y: 160, m: 180 }] } },
  { c: 'C', poza: 'bucuros', t: 'Acasă fac planetele din plastilină! Pământul cât un bob de mazăre, iar Jupiter cât o portocală.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Așază-le în ordine pe o foaie lungă și compară-le mărimile. Vei vedea cât de mic este Pământul lângă gigantul Jupiter.', s: { obiecte: [{ k: 'mazare', e: '🟢', l: 'Pământul', x: 200, y: 160, m: 24 }, { k: 'portocala', e: '🍊', l: 'Jupiter', x: 420, y: 160, m: 160 }] } },
  { c: 'B', q: { text: 'Care este cea mai mare planetă?', var: ['Jupiter', 'Pământul', 'Mercur'], corect: 'Jupiter', bine: 'Perfect! Jupiter este gigantul Sistemului Solar.', rau: 'Mercur este cea mai mică planetă. Cea mai mare este Jupiter.' }, s: { obiecte: JUPITER } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte planetele și vedetele lor!', s: { obiecte: [], card: { titlu: '⭐ Planetele', randuri: ['8 planete: Mercur, Venus, Pământ, Marte, Jupiter, Saturn, Uranus, Neptun.', 'Primele patru sunt stâncoase, ultimele patru sunt gigant.', 'Mercur, cea mai apropiată de Soare, e cea mai rapidă.', 'Marte este Planeta Roșie, iar Jupiter este cea mai mare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Ordinea: Mercur, Venus, Pământul, Marte, Jupiter, Saturn, Uranus, Neptun. Maria Vede Primul Măr Jos, Sub Un Nuc.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câte planete are Sistemul Solar?', 'opt', ['cinci', 'douăsprezece']),
    e('Ce planetă urmează după Pământ, de la Soare?', 'Marte', ['Venus', 'Saturn']),
    e('Care planetă are cele mai mari inele?', 'Saturn', ['Marte', 'Mercur'], 'Saturn are cele mai mari inele, din gheață și rocă.'),
    e('Ce culoare are Marte?', 'roșiatică', ['verde', 'albastră'], 'Fierul ruginit din praf îi dă lui Marte culoarea roșiatică.'),
    e('Care este cea mai fierbinte planetă?', 'Venus', ['Neptun', 'Pământul'], 'Norii groși ai lui Venus țin căldura prizonieră.'),
    e('Cum sunt primele patru planete?', 'mici și stâncoase', ['gigant, din gaze', 'făcute din apă'], 'Mercur, Venus, Pământul și Marte au o suprafață tare.'),
    e('Cu cât o planetă e mai departe de Soare, cu atât merge pe orbită...', 'mai încet', ['mai repede', 'la fel'], 'Planetele apropiate de Soare sunt mai rapide, cele îndepărtate sunt mai lente.'),
    e('Care este cea mai îndepărtată planetă de Soare?', 'Neptun', ['Mercur', 'Jupiter']),
    e('Pata roșie de pe Jupiter este...', 'o furtună uriașă', ['un lac', 'un munte'], 'Pata roșie este o furtună mai mare decât Pământul.'),
    e('Ce planetă are nevoie de cel mai puțin timp ca să înconjoare Soarele?', 'Mercur', ['Pământul', 'Neptun'], 'Mercur înconjoară Soarele în mai puțin de trei luni.'),
  ];
}
