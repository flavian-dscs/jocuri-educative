// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Ce au în comun viețuitoarele – viețuitoare și
// corpuri nevii; cele șase trăsături (se nasc, cresc, se hrănesc, respiră, se înmulțesc, îmbătrânesc și mor), fiecare cu
// un exemplu; cât trăiesc (fluturele, stejarul); nevoile: aer, hrană, apă, iar plantele și lumină; exersăm: experimentul cu
// trei plantuțe de fasole (fără apă se ofilește, la întuneric crește gălbuie), sortăm viu și neviu; capcanele (ce se mișcă
// nu e mereu viu, ce stă pe loc poate fi viu, sămânța uscată e vie, masa de lemn e neviu); aplicăm: puii animalelor,
// clocitul oului de găină (21 de zile = 3 săptămâni), grija pentru o plantă și un animal de companie.
// Varianta De bază: cl2-vietuitoarele. Profesor: Labo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-vietuitoarele-complet', baza: 'cl2-vietuitoarele', titlu: 'Ce au în comun viețuitoarele', icon: '🐣', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-ce-au-in-comun-vietuitoarele'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#bbf7d0', m = 22) => ({ k, w, box: true, m, x, y, bg });
const ob = (k, e, l, x, y, m = 70, alt = {}) => ({ k, e, l, x, y, m, ...alt });

// două grupe: viețuitoare (stânga) și corpuri nevii (dreapta)
const GRUPE = [
  et('gv', 'viețuitoare', 170, 60), et('gn', 'corpuri nevii', 454, 60, '#e5e7eb'),
  ob('v1', '🧒', 'omul', 90, 170), ob('v2', '🐈', 'pisica', 170, 170), ob('v3', '🌲', 'bradul', 250, 170),
  ob('n1', '🪨', 'piatra', 374, 170), ob('n2', '⚽', 'mingea', 454, 170), ob('n3', '🚗', 'mașina', 534, 170),
];
// cresc: trei perechi „mic → mare”
const CRESC = coloanaCuv([['c1', '👶 ➜ 🧒'], ['c2', '🐶 ➜ 🐕'], ['c3', '🌱 ➜ 🌳']], 80, { m: 46, box: false }, 110, 220);
const CRESC_ET = coloanaCuv([['ce1', 'bebelușul devine școlar'], ['ce2', 'cățelul devine câine'], ['ce3', 'răsadul devine copac']], 80, { m: 20, bg: '#bbf7d0' }, 110, 470);
// experimentul cu trei plantuțe de fasole
const GHIVECE = [
  et('ga', 'prima: lumină și apă', 110, 290, '#fde68a', 20), et('gb', 'a doua: fără apă', 312, 290, '#fde68a', 20), et('gc', 'a treia: fără lumină', 514, 290, '#fde68a', 20),
  ob('pa', '🪴', '', 110, 160, 100), ob('pb', '🪴', '', 312, 160, 100), ob('pc', '🪴', '', 514, 160, 100),
];
const DUPA = [
  et('ga', 'prima: verde, puternică', 110, 290, '#bbf7d0', 20), et('gb', 'a doua: ofilită', 312, 290, '#fecaca', 20), et('gc', 'a treia: gălbuie', 514, 290, '#fde68a', 20),
  ob('pa', '🌿', '', 110, 160, 100, { lumina: true }), ob('pb', '🥀', '', 312, 160, 100), ob('pc', '🌱', '', 514, 160, 70),
];
// sortarea copilului
const SORT1 = [
  et('gv', 'viețuitoare', 312, 60),
  ob('s1', '🐌', 'melcul', 150, 170), ob('s2', '🌹', 'trandafirul', 260, 170), ob('s3', '🐜', 'furnica', 370, 170), ob('s4', '☁️', 'norul', 480, 170, 70, { lumina: true }),
];
const SORT2 = [
  et('gv', 'viețuitoare', 200, 60), et('gn', 'corpuri nevii', 500, 60, '#e5e7eb'),
  ob('s1', '🐌', 'melcul', 100, 170), ob('s2', '🌹', 'trandafirul', 200, 170), ob('s3', '🐜', 'furnica', 300, 170), ob('s4', '☁️', 'norul', 500, 170, 80),
];
const PUII = [
  ...coloanaCuv([['p1', '🐄 vaca – vițelul'], ['p2', '🐎 calul – mânzul'], ['p3', '🐐 capra – iedul'], ['p4', '🦆 rața – bobocul']], 70, { m: 26, bg: '#bbf7d0' }, 80),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cercetăm pe larg viețuitoarele: ce fac toate, de ce au nevoie și cum le deosebim de lucrurile nevii.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că animalele sunt vii. Dar plantele? Ele nu merg nicăieri.' },
  { c: 'B', poza: 'arata', t: 'Și plantele sunt vii! Oamenii, animalele și plantele se numesc viețuitoare, adică ființe vii. Piatra, mingea sau mașina nu trăiesc: ele sunt corpuri nevii.', s: { obiecte: GRUPE } },
  { c: 'B', q: { text: 'Care grupă are numai viețuitoare?', var: ['om, pisică, brad', 'piatră, pisică, brad', 'minge, om, nor'], corect: 'om, pisică, brad', bine: 'Bravo! Omul, pisica și bradul sunt toate ființe vii.', rau: 'Piatra, mingea și norul sunt corpuri nevii. Omul, pisica și bradul sunt viețuitoare.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Toate viețuitoarele fac aceleași șase lucruri. Primul: se nasc. Pisoiul se naște din pisică, puiul de găină iese din ou, iar o plantă nouă răsare dintr-o sămânță.', s: { obiecte: rand([['n1', '🐈', 'pisoiul'], ['n2', '🐣', 'puiul'], ['n3', '🌱', 'planta nouă']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea: cresc. Tu ai fost bebeluș, iar acum ești școlar. Cățelul devine câine, iar răsadul mic devine copac.', s: { obiecte: [...CRESC, ...CRESC_ET] } },
  { c: 'B', poza: 'arata', t: 'Al treilea: se hrănesc. Animalele mănâncă plante sau alte animale. Vaca paște iarbă, iar bufnița vânează șoareci. Plantele își fac singure hrana, în frunze.', s: { obiecte: rand([['h1', '🐄', 'vaca: iarbă'], ['h2', '🦉', 'bufnița: șoareci'], ['h3', '🌿', 'planta: hrană în frunze']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Al patrulea: respiră. Noi respirăm aerul cu plămânii. Peștele ia aerul din apă cu branhiile. Și plantele respiră, mai ales prin frunze, chiar dacă nu vedem asta.', s: { obiecte: rand([['r1', '🧒', 'cu plămânii'], ['r2', '🐟', 'cu branhiile'], ['r3', '🌿', 'prin frunze']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Al cincilea: se înmulțesc, adică au urmași. Oaia are miel, vaca are vițel. Din semințele florii-soarelui cresc plante noi.', s: { obiecte: rand([['u1', '🐑', 'oaia și mielul'], ['u2', '🐄', 'vaca și vițelul'], ['u3', '🌻', 'semințe, plante noi']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Al șaselea: îmbătrânesc și, la sfârșit, mor. Unele trăiesc puțin: un fluture trăiește de obicei doar câteva săptămâni. Altele trăiesc mult: un stejar poate trăi sute de ani.', s: { obiecte: [ob('f1', '🦋', 'câteva săptămâni', 190, 160, 100), ob('f2', '🌳', 'sute de ani', 434, 160, 120)] } },
  { c: 'B', q: { text: 'Ce înseamnă că viețuitoarele se înmulțesc?', var: ['au urmași', 'se mută', 'se joacă'], corect: 'au urmași', bine: 'Corect! A se înmulți înseamnă a avea urmași: pui sau plante noi.', rau: 'A se înmulți înseamnă a avea urmași. Oaia are miel, iar din sămânță crește o plantă nouă.' } },
  { c: 'B', poza: 'arata', t: 'Ca să trăiască, toate viețuitoarele au nevoie de aer, de hrană și de apă. Plantele au nevoie, în plus, de lumină, ca să-și facă hrana în frunze.', s: { obiecte: rand([['z1', '💨', 'aer'], ['z2', '🍎', 'hrană'], ['z3', '💧', 'apă'], ['z4', '☀️', 'lumină: plantele']], 160, { m: 80 }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Facem un experiment cu trei plantuțe de fasole, la fel de mari. Prima stă la lumină și primește apă. A doua stă la lumină, dar nu primește apă. A treia primește apă, dar stă într-un dulap întunecat.', s: { obiecte: GHIVECE } },
  { c: 'C', poza: 'gandeste', t: 'Cred că doar prima plantuță o să crească frumos.' },
  { c: 'B', poza: 'arata', t: 'Bine gândit! După două săptămâni, a doua plantuță s-a ofilit și s-a uscat. A treia a crescut subțire și gălbuie. Doar prima e verde și puternică.', s: { obiecte: DUPA } },
  { c: 'B', q: { text: 'De ce s-a ofilit a doua plantuță?', var: ['n-a primit apă', 'a avut prea multă lumină', 'era prea mică'], corect: 'n-a primit apă', bine: 'Bravo! Fără apă, planta se ofilește. Apa este o nevoie a oricărei viețuitoare.', rau: 'A doua plantuță a stat la lumină, dar n-a primit apă. Fără apă, planta se ofilește.' } },
  { c: 'B', q: { text: 'Ce i-a lipsit plantuței din dulap?', var: ['lumina', 'apa', 'pământul'], corect: 'lumina', bine: 'Corect! A primit apă, dar fără lumină frunzele nu-și pot face hrana. De aceea a crescut gălbuie și slabă.', rau: 'Plantuța din dulap a primit apă, dar a stat la întuneric. Fără lumină, frunzele nu-și pot face hrana.' } },
  { c: 'C', poza: 'bucuros', t: 'Pot să încerc și eu să sortez? Pun la viețuitoare: melcul, trandafirul, furnica și norul.', s: { obiecte: SORT1 } },
  { c: 'B', poza: 'arata', t: 'Aproape! Melcul, trandafirul și furnica sunt vii. Norul se mișcă și se face mai mare, dar nu se hrănește, nu respiră și nu are urmași. Norul este un corp neviu.', s: { obiecte: SORT2 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu tot ce se mișcă este viu. Mașina merge, vântul bate, apa râului curge. Dar niciuna nu se naște, nu crește singură și nu are urmași.', s: { obiecte: rand([['m1', '🚗', 'mașina'], ['m2', '🌬️', 'vântul'], ['m3', '🌊', 'apa râului']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu tot ce stă pe loc este neviu. Copacul nu pleacă nicăieri, dar crește, respiră și face semințe. O sămânță uscată pare moartă, dar, pusă în pământ umed, încolțește. Este vie!', s: { obiecte: [ob('k1', '🌳', 'copacul: viu', 160, 160, 110), ob('k2', '🫘', 'sămânța', 370, 160, 70), { k: 'k3', w: '➜', x: 450, y: 160, m: 40 }, ob('k4', '🌱', 'încolțește', 530, 160, 80)] } },
  { c: 'B', q: { text: 'Care dintre acestea este viu, deși stă pe loc?', var: ['copacul', 'mașina', 'vântul'], corect: 'copacul', bine: 'Bravo! Copacul nu se plimbă, dar crește, respiră și face semințe.', rau: 'Mașina și vântul se mișcă, dar sunt nevii. Copacul stă pe loc, dar este viu: crește și face semințe.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: lucrurile făcute din viețuitoare. Masa de lemn a fost cândva parte dintr-un copac, dar acum nu mai crește. Frunza uscată, căzută toamna, nu mai trăiește. Acum sunt corpuri nevii.', s: { obiecte: [ob('l1', '🪑', 'masa de lemn', 200, 160, 110), ob('l2', '🍂', 'frunza uscată', 424, 160, 110)] } },
  { c: 'B', q: { text: 'Masa de lemn din clasă este…', rostit: 'Ce este masa de lemn din clasă?', var: ['un corp neviu', 'o viețuitoare', 'un copac'], corect: 'un corp neviu', bine: 'Corect! Lemnul a fost viu cândva, în copac. Masa însă nu crește, nu respiră și nu se hrănește.', rau: 'Lemnul a fost viu în copac, dar masa nu crește, nu respiră și nu se hrănește. Ea este un corp neviu.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Mulți pui seamănă cu părinții, dar au alt nume. Vaca are vițel, calul are mânz, capra are ied, iar rața are boboci.', s: { obiecte: PUII } },
  { c: 'B', q: { text: 'Cum se numește puiul calului?', var: ['mânzul', 'vițelul', 'iedul'], corect: 'mânzul', bine: 'Bravo! Calul are mânz. Vițelul e puiul vacii, iar iedul e puiul caprei.', rau: 'Puiul calului este mânzul. Vițelul e puiul vacii, iar iedul e puiul caprei.' } },
  { c: 'B', poza: 'arata', t: 'Găina clocește ouăle, adică stă pe ele și le ține de cald. Puiul iese din ou după douăzeci și una de zile. O săptămână are șapte zile.', s: { obiecte: [ob('o1', '🐔', 'găina clocește', 200, 130, 100), ob('o2', '🥚', 'oul', 330, 150, 60), { k: 'o3', w: '➜', x: 410, y: 150, m: 40 }, ob('o4', '🐣', 'puiul', 490, 140, 90)], creta: ['21 de zile : 7 zile = ? săptămâni'], cretaY: 310 } },
  { c: 'B', q: { text: '21 de zile. Câte săptămâni sunt?', rostit: 'Douăzeci și una de zile. Câte săptămâni sunt?', var: [3, 4, 5], corect: 3, bine: 'Corect! Douăzeci și unu împărțit la șapte egal trei. Puiul iese din ou după trei săptămâni.', rau: 'O săptămână are șapte zile. Șapte, paisprezece, douăzeci și unu: sunt trei săptămâni.' } },
  { c: 'B', poza: 'arata', t: 'Când avem grijă de o viețuitoare, îi dăm ce îi trebuie. Florii de pe pervaz îi dăm apă și o ținem la lumină. Pisicii îi dăm hrană, apă proaspătă și un loc cald.', s: { obiecte: [ob('g1', '🪴', 'apă și lumină', 190, 150, 100), ob('g2', '🐈', 'hrană, apă, un loc cald', 434, 150, 100)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Acasă am un peștișor! Îi dau puțină mâncare în fiecare zi și îi schimb apa.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce au în comun toate viețuitoarele.', s: { obiecte: [], card: { titlu: '⭐ Viețuitoarele', randuri: ['Oamenii, animalele și plantele sunt viețuitoare.', 'Se nasc, cresc, se hrănesc și respiră.', 'Se înmulțesc, adică au urmași, apoi îmbătrânesc și mor.', 'Au nevoie de aer, hrană și apă. Plantele, și de lumină.', 'Nu tot ce se mișcă e viu; nu tot ce stă pe loc e neviu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Viețuitoarele se nasc, cresc, se hrănesc, respiră, se înmulțesc și mor. Au nevoie de aer, hrană și apă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care este o viețuitoare?', null, 'melcul', ['piatra', 'mingea']),
    b('De ce au nevoie toate viețuitoarele?', null, 'de aer, hrană și apă', ['doar de lumină', 'de jucării']),
    b('Cum se numește puiul oii?', null, 'mielul', ['iedul', 'vițelul'], 'Oaia are miel, capra are ied, vaca are vițel.'),
    // mediu
    e('Ce face o plantă care nu primește apă?', null, 'se ofilește', ['crește mai repede', 'înflorește'], 'Fără apă, planta se ofilește și se usucă.'),
    e('Cu ce respiră peștele?', null, 'cu branhiile', ['cu înotătoarele', 'cu solzii'], 'Peștele ia aerul din apă cu branhiile.'),
    e('Ce se mișcă, dar nu este viu?', null, 'vântul', ['iepurele', 'furnica'], 'Vântul bate, dar nu se naște, nu se hrănește și nu are urmași.'),
    // de gândire
    e('Oul de găină e clocit 21 de zile. Câte săptămâni sunt?', 'Oul de găină e clocit douăzeci și una de zile. Câte săptămâni sunt?', 3, [4, 5], 'O săptămână are șapte zile. Împarte douăzeci și unu la șapte.'),
    e('Masa de lemn a fost cândva copac. Ce este ea acum?', null, 'un corp neviu', ['o viețuitoare', 'o sămânță'], 'Masa nu crește, nu respiră și nu se hrănește.'),
  ];
}
