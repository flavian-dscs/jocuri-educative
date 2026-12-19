// Științe ale naturii, clasa a III-a: Ce au în comun viețuitoarele – nevoile de bază (aer, apă, hrană, adăpost, căldură; lumina pentru plante), creșterea (cu sau fără transformări) și înmulțirea (ouă, pui vii, semințe, tuberculi, bulbi, butași). Profesor: Labo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-vietuitoarele', titlu: 'Viețuitoarele: nevoi, creștere, înmulțire', icon: '🦋', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-caracteristici-vietuitoare'] };
export const CAPITOLE = ['Pornim', 'Nevoile de bază', 'Creșterea', 'Înmulțirea', 'Regula'];

const NEVOI = [
  ...coloanaCuv([['n1', '💨 aer'], ['n2', '💧 apă'], ['n3', '🍎 hrană']], 90, { m: 26, bg: '#bbf7d0' }, 80, 180),
  ...coloanaCuv([['n4', '🏠 adăpost, spațiu'], ['n5', '🌡️ căldură potrivită'], ['n6', '☀️ lumină (plantele)']], 90, { m: 24, bg: '#fde68a' }, 80, 444),
];
const ADAPOST = rand([['a1', '🦊', 'vulpea: vizuina'], ['a2', '🐦', 'rândunica: cuibul'], ['a3', '🐝', 'albina: stupul']], 160, { m: 84 });
const FLUTURE = [
  { k: 'c1', e: '🥚', l: 'oul', x: 312, y: 70, m: 60 },
  { k: 'c2', e: '🐛', l: 'omida', x: 480, y: 190, m: 64 },
  { k: 'c3', w: 'crisalida', box: true, bg: '#d9f99d', m: 22, x: 312, y: 320 },
  { k: 'c4', e: '🦋', l: 'fluturele', x: 144, y: 190, m: 64 },
  { k: 'cs', w: '🔄', x: 312, y: 190, m: 50 },
];
const PUI = [
  ...coloanaCuv([['o0', 'fac ouă']], 60, { m: 26, bg: '#fde68a' }, 60, 170),
  ...rand([['o1', '🐔', 'găina'], ['o2', '🐸', 'broasca'], ['o3', '🐟', 'peștele']], 170, { m: 60 }).map((o, i) => ({ ...o, x: 80 + i * 90 })),
  ...coloanaCuv([['v0', 'nasc pui vii']], 60, { m: 26, bg: '#bbf7d0' }, 60, 454),
  ...rand([['v1', '🐄', 'vaca'], ['v2', '🐈', 'pisica'], ['v3', '🐇', 'iepurele']], 170, { m: 60 }).map((o, i) => ({ ...o, x: 364 + i * 90 })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Știi deja că viețuitoarele se nasc, cresc și se înmulțesc. Azi cercetăm mai de aproape: de ce au nevoie, cum cresc și cum au urmași.' },
  { c: 'C', poza: 'gandeste', t: 'Eu știu că au nevoie de aer, de apă și de hrană. Mai e și altceva?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai sunt câteva nevoi de bază. Fiecare viețuitoare are nevoie de un adăpost și de spațiu în care să trăiască. Are nevoie și de o temperatură potrivită, nici prea cald, nici prea frig.', s: { obiecte: NEVOI } },
  { c: 'B', poza: 'arata', t: 'Plantele au nevoie în plus de lumină. Cu lumina soarelui, frunzele își fac singure hrana. Animalele nu pot face asta, așa că își caută hrana: mănâncă plante sau alte animale.', s: { obiecte: [{ k: 'pl', e: '🌻', l: 'își face hrana', x: 200, y: 150, m: 110 }, { k: 'an', e: '🐇', l: 'își caută hrana', x: 424, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'De ce are nevoie o plantă ca să-și facă singură hrana?', var: ['de lumină', 'de vizuină', 'de blană'], corect: 'de lumină', bine: 'Bravo! Frunzele folosesc lumina soarelui ca să facă hrana plantei.', rau: 'Planta își face hrana în frunze, cu ajutorul luminii.' } },
  { c: 'B', poza: 'arata', t: 'Adăpostul le apără de frig, de ploaie și de dușmani. Vulpea are vizuină, rândunica își face cuib, iar albinele trăiesc în stup.', s: { obiecte: ADAPOST } },
  { c: 'B', q: { text: 'Unde își crește vulpea puii?', var: ['în vizuină', 'în stup', 'în cuib'], corect: 'în vizuină', bine: 'Corect! Vizuina este adăpostul vulpii, săpat în pământ.', rau: 'Stupul e al albinelor, cuibul e al păsărilor. Vulpea are vizuină.' }, s: { obiecte: [{ k: 'vu', e: '🦊', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Toate viețuitoarele cresc. Unele seamănă cu părinții chiar de când se nasc. Cățelul arată ca un câine, doar că e mic. Iedul arată ca o capră mică.', s: { obiecte: rand([['p1', '🐶', 'cățelul'], ['p2', '🐕', 'câinele']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Altele se schimbă de tot în timp ce cresc. Fluturele depune ouă. Din ou iese o omidă, care mănâncă frunze și crește. Omida se închide într-o crisalidă, iar din crisalidă iese un fluture.', s: { obiecte: FLUTURE } },
  { c: 'C', poza: 'gandeste', t: 'Deci omida și fluturele sunt același animal? Nici nu seamănă!' },
  { c: 'B', poza: 'bucuros', t: 'Da, sunt etape din viața aceluiași animal. Și plantele cresc pe etape: sămânța încolțește, apare rădăcina, apoi tulpina și frunzele, mai târziu florile și fructele.', s: { obiecte: rand([['s1', '🫘', 'sămânța'], ['s2', '🌱', 'încolțește'], ['s3', '🌿', 'crește'], ['s4', '🌼', 'înflorește']], 150, { m: 72 }) } },
  { c: 'B', q: { text: 'Ce iese din oul fluturelui?', var: ['o omidă', 'un fluture', 'o crisalidă'], corect: 'o omidă', bine: 'Bravo! Din ou iese omida. Abia după crisalidă apare fluturele.', rau: 'Ordinea este: ou, omidă, crisalidă, fluture. Din ou iese omida.' }, s: { obiecte: FLUTURE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'A se înmulți înseamnă a avea urmași. Unele animale fac ouă: găina, broasca, peștele. Altele nasc pui vii și îi hrănesc cu lapte: vaca, pisica, iepurele.', s: { obiecte: PUI } },
  { c: 'B', q: { text: 'Care animal naște pui vii?', var: ['vaca', 'găina', 'crapul'], corect: 'vaca', bine: 'Corect! Vaca naște un vițel și îl hrănește cu lapte.', rau: 'Găina și crapul fac ouă. Vaca naște pui vii, viței.' } },
  { c: 'B', poza: 'arata', t: 'Plantele se înmulțesc mai ales prin semințe, ca fasolea sau floarea-soarelui. Unele se înmulțesc și altfel. Cartoful crește dintr-un cartof pus în pământ, numit tubercul. Laleaua crește dintr-un bulb.', s: { obiecte: rand([['i1', '🌻', 'semințe'], ['i2', '🥔', 'tubercul'], ['i3', '🌷', 'bulb']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Bunica a pus o crenguță de mușcată într-un ghiveci și a crescut o mușcată nouă!' },
  { c: 'B', poza: 'arata', t: 'Exact! O bucată de tulpină pusă în pământ, din care crește o plantă nouă, se numește butaș. Așa se înmulțesc mușcata, trandafirul și salcia.', s: { obiecte: [{ k: 'bu', e: '🪴', l: 'butașul de mușcată', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Din ce crește de obicei un cartof nou?', var: ['dintr-un tubercul', 'dintr-un ou', 'dintr-o crisalidă'], corect: 'dintr-un tubercul', bine: 'Bravo! Punem un cartof în pământ și din el cresc plante noi, cu mulți cartofi.', rau: 'Cartoful se înmulțește prin tuberculi: cartofi puși în pământ.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: toate viețuitoarele au nevoi de bază, cresc și se înmulțesc, fiecare în felul ei.', s: { obiecte: [], card: { titlu: '⭐ Viețuitoarele', randuri: ['Au nevoie de aer, apă, hrană, adăpost și căldură. Plantele, și de lumină.', 'Cresc: unele seamănă cu părinții, altele se transformă.', 'Se înmulțesc prin ouă, pui vii, semințe, tuberculi, bulbi sau butași.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Viețuitoarele au nevoi de bază, cresc și se înmulțesc: prin ouă, pui vii, semințe, tuberculi, bulbi sau butași.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care nevoie o au doar plantele, ca să-și facă hrana?', 'lumina', ['vizuina', 'laptele']),
    e('Ce urmează după omidă, în viața fluturelui?', 'crisalida', ['oul', 'mormolocul']),
    e('Care animal face ouă?', 'broasca', ['pisica', 'vaca'], 'Găina, broasca și peștele fac ouă. Pisica și vaca nasc pui vii.'),
    e('Laleaua crește dintr-un...', 'bulb', ['tubercul', 'ou'], 'Laleaua crește dintr-un bulb, iar cartoful dintr-un tubercul.'),
    e('O bucată de tulpină pusă în pământ se numește...', 'butaș', ['bulb', 'crisalidă'], 'Butașul este o bucată de tulpină din care crește o plantă nouă.'),
    e('Cu ce își hrănește pisica puii mici?', 'cu lapte', ['cu semințe', 'cu frunze'], 'Animalele care nasc pui vii îi hrănesc la început cu lapte.'),
  ];
}
