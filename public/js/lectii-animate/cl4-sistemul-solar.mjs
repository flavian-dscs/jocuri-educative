// Științe ale naturii, clasa a IV-a: Planetele Sistemului Solar – Soarele (o stea, sursă de lumină și căldură, uriaș și foarte
// departe), cele opt planete în ordine (cu o propoziție-ajutor), planetele stâncoase și cele gazoase, semnele după care le
// recunoaștem (Mercur, Marte, Jupiter, Saturn), Luna – satelitul natural al Pământului, mărimi și distanțe comparate cu lucruri
// cunoscute (mazărea, portocala, terenul de fotbal), Pluto – planetă pitică. Profesor: Labo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-sistemul-solar', titlu: 'Planetele Sistemului Solar', icon: '🪐', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-sistemul-solar'] };
export const CAPITOLE = ['Pornim', 'Soarele', 'Cele opt planete', 'Luna și mărimile', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, bg, m, x, y, ...(c ? { c } : {}) });
const ob = (k, e, l, x, y = 150, m = 84, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });

// Soarele în stânga și cele opt planete, în ordine (mărimile doar sugerate, nu la scară)
const PL = [
  ['mercur', '🌑', 'Mercur', 115, 22, 'M'], ['venus', '🟡', 'Venus', 170, 32, 'V'], ['pamant', '🌍', 'Pământ', 230, 34, 'P'], ['marte', '🔴', 'Marte', 290, 28, 'M'],
  ['jupiter', '🟠', 'Jupiter', 370, 62, 'J'], ['saturn', '🪐', 'Saturn', 460, 56, 'S'], ['uranus', '🔵', 'Uranus', 535, 42, 'U'], ['neptun', '🔵', 'Neptun', 595, 40, 'N'],
];
const STANCOASE = ['mercur', 'venus', 'pamant', 'marte'];
const GAZOASE = ['jupiter', 'saturn', 'uranus', 'neptun'];
const planete = (lum = []) => [
  ob('soare', '☀️', 'Soarele', 45, 150, 100),
  ...PL.map(([k, e, l, x, m]) => ob(k, e, l, x, 150, m, lum.includes(k) ? { lumina: true } : {})),
];
const INITIALE = PL.map(([k, , , x, , i]) => et(`i${k}`, i, x, 250, '#fef9c3', 24));
const GRUPE = [et('gs', 'planete stâncoase: mici, din roci', 200, 260, '#fed7aa', 20), et('gg', 'planete gazoase: uriașe, din gaze', 480, 260, '#bfdbfe', 20)];

const START = [ob('s1', '☀️', 'Soarele', 110, 140, 100), ob('s2', '🌍', 'Pământul', 250, 140, 80), ob('s3', '🌕', 'Luna', 370, 140, 54), ob('s4', '🪐', 'Saturn', 500, 140, 90)];
const FAMILIA = [
  ob('soare', '☀️', 'în mijloc: Soarele', 312, 170, 110),
  { k: 'orb', w: '↻', x: 312, y: 170, m: 300, c: '#fef9c3' },
  et('f1', 'în jurul lui: 8 planete', 130, 50, '#bbf7d0', 20), et('f2', 'drumul fiecăreia: orbita', 494, 50, '#bbf7d0', 20),
  et('f3', 'însoțitorii planetelor: sateliții', 312, 350, '#e9d5ff', 20),
];
const STEA = [ob('soare', '☀️', 'Soarele: o stea', 200, 160, 160), ob('st', '✨', 'alte stele: foarte departe', 480, 160, 70)];
const MARE = [ob('soare', '☀️', '', 190, 150, 220), ob('pm', '🌍', 'Pământul', 520, 190, 30), et('m1', 'în Soare încap peste 1 000 000 de Pământuri', 312, 330, '#fde68a', 20)];
const SEMNE = [
  ...planete(['mercur', 'marte', 'jupiter', 'saturn']),
  et('e1', 'Mercur: cea mai mică', 130, 260, '#f8fafc', 18), et('e2', 'Marte: planeta roșie', 130, 320, '#fecdd3', 18),
  et('e3', 'Jupiter: cea mai mare', 470, 260, '#fed7aa', 18), et('e4', 'Saturn: inele strălucitoare', 470, 320, '#fde68a', 18),
];
const LUNA = [ob('soare', '☀️', 'Soarele', 60, 170, 90), ob('pm', '🌍', 'Pământul', 330, 170, 120), { k: 'orb', w: '↻', x: 330, y: 170, m: 260, c: '#fef9c3' }, ob('luna', '🌕', 'Luna', 520, 120, 50)];
const LUNA_OGLINDA = [...LUNA, et('l1', 'Luna nu are lumină proprie', 312, 320, '#e9d5ff', 20), et('l2', 'o luminează Soarele', 312, 365, '#fde68a', 20)];
const MARIMI = [
  ob('c1', '🌕', '', 70, 130, 14), ob('c2', '🌍', '', 150, 130, 30), ob('c3', '🟠', '', 280, 130, 90), ob('c4', '☀️', '', 500, 130, 190),
  et('r1', 'Luna: cât o gămălie de ac', 312, 250, '#e9d5ff', 18),
  et('r2', 'Pământul: cât o boabă de mazăre', 312, 290, '#bbf7d0', 18),
  et('r3', 'Jupiter: cât o portocală mare', 312, 330, '#fed7aa', 18),
  et('r4', 'Soarele: o minge înaltă de peste un metru', 312, 370, '#fde68a', 18),
];
const DEPARTE = [
  ob('soare', '☀️', 'Soarele', 60, 120, 90), { k: 'dl', w: '⟵ cam 150 de milioane de km ⟶', x: 312, y: 120, m: 22, c: '#fde68a' }, ob('pm', '🌍', 'Pământul', 570, 120, 40),
  et('d1', 'lumina Soarelui ajunge la noi în cam 8 minute', 312, 250, '#fef9c3', 20),
  et('d2', 'în model: puțin mai mult decât un teren de fotbal', 312, 320, '#bbf7d0', 20),
];
const PLUTO = [ob('pl', '🟤', 'Pluto', 200, 150, 40), ob('luna', '🌕', 'Luna noastră', 420, 150, 60), et('p1', 'Pluto e mai mic decât Luna.', 312, 270, '#f8fafc', 22), et('p2', 'din 2006: planetă pitică', 312, 330, '#e9d5ff', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi pornim într-o călătorie prin Sistemul Solar. Cunoaștem Soarele, cele opt planete și Luna noastră.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Știu că trăim pe planeta Pământ. Dar ce înseamnă Sistemul Solar?' },
  { c: 'B', poza: 'arata', t: 'Sistemul Solar este ca o familie, cu Soarele în mijloc. În jurul lui se învârt opt planete, fiecare pe drumul ei, numit orbită. Unele planete au și însoțitori mai mici, numiți sateliți.', s: { obiecte: FAMILIA } },

  // Soarele
  { cap: 1, c: 'B', poza: 'arata', t: 'Soarele este o stea: o sferă uriașă de gaze foarte fierbinți, care produce singură lumină și căldură. Este steaua cea mai apropiată de noi. Celelalte stele sunt atât de departe, încât le vedem doar ca niște puncte strălucitoare.', s: { obiecte: STEA } },
  { c: 'B', poza: 'arata', t: 'Soarele este uriaș: în el ar încăpea peste un milion de Pământuri! Pe cer pare mic, cât o minge, doar pentru că este foarte, foarte departe de noi.', s: { obiecte: MARE } },
  { c: 'B', q: { text: 'De ce pare Soarele mic pe cer, deși este uriaș?', var: ['e foarte departe', 'e mai mic decât Luna', 'e acoperit de nori'], corect: 'e foarte departe', bine: 'Bravo! Un lucru foarte îndepărtat pare mic. Soarele e uriaș, dar se află la o distanță imensă de noi.', rau: 'Soarele este mult mai mare decât Pământul și decât Luna. Pare mic doar pentru că se află foarte departe.' } },

  // Cele opt planete
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum cunoaștem planetele, de la cea mai apropiată de Soare la cea mai îndepărtată: Mercur, Venus, Pământ, Marte, Jupiter, Saturn, Uranus și Neptun. Pământul nostru este a treia planetă de la Soare.', s: { obiecte: planete(['pamant']) } },
  { c: 'C', poza: 'gandeste', t: 'Opt nume, și toate în ordine! Cum le pot ține minte?' },
  { c: 'B', poza: 'arata', t: 'Cu o propoziție în care fiecare cuvânt începe cu aceeași literă ca o planetă: Maria Vede Pe Munte Jocul Stelelor, Uimită Noaptea. Litera M de la Maria te duce la Mercur, litera V la Venus, litera P la Pământ, și tot așa.', s: { obiecte: [...planete(), ...INITIALE, et('fr', 'Maria Vede Pe Munte Jocul Stelelor, Uimită Noaptea.', 312, 330, '#bbf7d0', 20)] } },
  { c: 'B', q: { text: 'Care planetă vine imediat după Pământ, mai departe de Soare?', var: ['Marte', 'Venus', 'Jupiter'], corect: 'Marte', bine: 'Corect! După Pământ urmează Marte, a patra planetă de la Soare.', rau: 'Venus este înaintea Pământului, iar Jupiter vine mai târziu. Imediat după Pământ urmează Marte.' } },
  { c: 'B', poza: 'arata', t: 'Primele patru planete, Mercur, Venus, Pământ și Marte, sunt planete stâncoase. Sunt mai mici și au o suprafață tare, din roci, pe care poate ateriza o navă.', s: { obiecte: [...planete(STANCOASE), GRUPE[0]] } },
  { c: 'B', poza: 'arata', t: 'Ultimele patru, Jupiter, Saturn, Uranus și Neptun, sunt planete gazoase. Sunt uriașe și sunt făcute mai ales din gaze, așa că nu au o suprafață tare pe care să poți sta.', s: { obiecte: [...planete(GAZOASE), ...GRUPE] } },
  { c: 'B', q: { text: 'Marte face parte din planetele:', rostit: 'Din ce grupă de planete face parte Marte?', var: ['stâncoase', 'gazoase'], corect: 'stâncoase', bine: 'Bravo! Marte este a patra planetă și ultima dintre cele stâncoase. Roboții trimiși de oameni chiar s-au plimbat pe suprafața ei.', rau: 'Marte este a patra planetă de la Soare. Primele patru sunt stâncoase, deci și Marte este o planetă stâncoasă.' } },
  { c: 'B', poza: 'arata', t: 'Unele planete se recunosc ușor. Mercur este cea mai mică și cea mai apropiată de Soare. Marte este planeta roșie, din cauza prafului ruginiu. Jupiter este cea mai mare, iar Saturn are cele mai strălucitoare inele.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Care este cea mai mare planetă din Sistemul Solar?', var: ['Jupiter', 'Saturn', 'Pământ'], corect: 'Jupiter', bine: 'Corect! Jupiter este cea mai mare planetă, o planetă gazoasă uriașă.', rau: 'Saturn e mare, dar cea mai mare planetă este Jupiter, a cincea de la Soare.' } },

  // Luna și mărimile
  { cap: 3, c: 'B', poza: 'arata', t: 'Pământul are un însoțitor: Luna. Luna este satelitul natural al Pământului. Ea se învârte în jurul Pământului și face un ocol complet în cam patru săptămâni, adică aproape o lună din calendar.', s: { obiecte: LUNA } },
  { c: 'B', poza: 'arata', t: 'Luna nu are lumină proprie. O vedem strălucind pentru că o luminează Soarele, iar ea trimite o parte din lumină spre noi. Pe Lună nu există aer și nici apă care să curgă, de aceea acolo nu trăiesc viețuitoare.', s: { obiecte: LUNA_OGLINDA } },
  { c: 'B', q: { text: 'De ce vedem Luna strălucind noaptea?', var: ['o luminează Soarele', 'are lumina ei', 'arde ca o stea'], corect: 'o luminează Soarele', bine: 'Bravo! Luna nu produce lumină. Ea doar trimite spre noi o parte din lumina Soarelui.', rau: 'Doar stelele, ca Soarele, au lumina lor. Luna strălucește pentru că o luminează Soarele.' } },
  { c: 'B', poza: 'arata', t: 'Hai să comparăm mărimile cu lucruri cunoscute. Dacă Pământul ar fi cât o boabă de mazăre, Luna ar fi cât o gămălie de ac. Jupiter ar fi cât o portocală mare, iar Soarele, o minge înaltă de peste un metru!', s: { obiecte: MARIMI } },
  { c: 'B', poza: 'arata', t: 'Și distanțele sunt uriașe: de la Pământ la Soare sunt cam o sută cincizeci de milioane de kilometri. Chiar și lumina, cel mai rapid lucru din univers, face cam opt minute pe acest drum. În modelul cu mazărea, Soarele ar fi la puțin peste un teren de fotbal de noi.', s: { obiecte: DEPARTE } },
  { c: 'B', poza: 'arata', t: 'Poate ai auzit de Pluto. Mult timp a fost numit a noua planetă, dar este mai mic chiar și decât Luna noastră. Din anul două mii șase, astronomii îl numesc planetă pitică.', s: { obiecte: PLUTO } },
  { c: 'B', q: { text: 'Câte planete are Sistemul Solar?', var: [8, 9, 7], corect: 8, bine: 'Corect! Opt planete, de la Mercur la Neptun. Pluto este azi o planetă pitică, nu o planetă adevărată.', rau: 'Sistemul Solar are opt planete, de la Mercur la Neptun. Pluto nu mai este numit planetă, ci planetă pitică.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Soarele e steaua din mijloc, în jurul lui se învârt opt planete, iar Luna se învârte în jurul Pământului.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Sistemul Solar.', s: { obiecte: [], card: { titlu: '⭐ Sistemul Solar', randuri: ['Soarele este o stea, cu lumină și căldură proprie.', 'Opt planete: Mercur, Venus, Pământ, Marte, Jupiter, Saturn, Uranus, Neptun.', 'Primele patru sunt stâncoase, ultimele patru sunt gazoase.', 'Luna este satelitul natural al Pământului.', 'Pluto este o planetă pitică.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Soarele e o stea. În ordine: Mercur, Venus, Pământ, Marte, Jupiter, Saturn, Uranus, Neptun. Luna e satelitul Pământului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care planetă este cea mai apropiată de Soare?', null, 'Mercur', ['Venus', 'Neptun'], 'Prima planetă de la Soare este Mercur, care e și cea mai mică.'),
    e('A câta planetă de la Soare este Pământul?', null, 'a treia', ['a doua', 'a patra'], 'Mercur, Venus, apoi Pământul: a treia.'),
    e('Ce fel de planetă este Neptun?', null, 'gazoasă', ['stâncoasă'], 'Ultimele patru planete, de la Jupiter la Neptun, sunt gazoase.'),
    e('Ce este Luna?', null, 'satelitul Pământului', ['o planetă', 'o stea'], 'Luna se învârte în jurul Pământului: este satelitul lui natural.'),
    e('Care planetă este numită planeta roșie?', null, 'Marte', ['Venus', 'Jupiter'], 'Praful ruginiu de pe Marte o face să pară roșie.'),
    e('Ce este azi Pluto?', null, 'o planetă pitică', ['a noua planetă', 'o stea'], 'Din anul două mii șase, Pluto este numit planetă pitică.'),
  ];
}
