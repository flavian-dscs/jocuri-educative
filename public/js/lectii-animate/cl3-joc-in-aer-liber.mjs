// Joc și mișcare, clasa a III-a: jocuri în aer liber, în timpul liber și în excursii: mișcare zilnică, jocuri
// tradiționale de afară, siguranța (stradă, vreme, adult de față), reguli de grup în excursie, grija pentru natură. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-in-aer-liber', titlu: 'Jocuri în aer liber și în excursii', icon: '🌳', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-joc-in-aer-liber'] };
export const CAPITOLE = ['Pornim', 'Jocuri de afară', 'În excursie', 'Grijă pentru natură', 'Regula'];

const ZI = rand([['scoala', '🚶', 'pe jos la școală'], ['pauza', '🤸', 'joacă în pauză'], ['bici', '🚲', 'bicicletă, cu cască']], 150, { m: 90 });
const JOCURI = rand([['sotron', '🔢', 'șotronul'], ['leapsa', '🏃', 'leapșa'], ['ascuns', '🙈', 'de-a v-ați ascunselea'], ['rate', '🦆', 'rațele și vânătorii']], 150, { m: 80 });
const VREME = [
  { k: 'vara', w: 'VARA', box: true, bg: '#fde68a', m: 24, x: 170, y: 70 },
  ...rand([['palarie', '👒'], ['apa', '💧'], ['umbra', '🌳']], 170, { m: 60 }).map((o) => ({ ...o, x: Math.round(o.x / 2) + 15 })),
  { k: 'iarna', w: 'IARNA', box: true, bg: '#bfdbfe', m: 24, x: 454, y: 70 },
  ...rand([['manusi', '🧤'], ['caciula', '🧢'], ['fular', '🧣']], 170, { m: 60 }).map((o) => ({ ...o, x: Math.round(o.x / 2) + 297 })),
];
const GRUP = coloanaCuv([['g1', 'Am un coleg de drum'], ['g2', 'Ne numărăm la fiecare oprire'], ['g3', 'Nu plec fără să spun']], 110, { m: 24 }, 80);
const NATURA = rand([['gunoi', '🗑️', 'luăm gunoiul cu noi'], ['floare', '🌼', 'nu rupem flori'], ['foc', '🔥', 'nu facem focul']], 160, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Cele mai frumoase jocuri se joacă afară, la aer curat. Azi vorbim despre jocurile din timpul liber, din parc și din excursii.', s: { obiecte: [{ k: 'p', e: '🌳', m: 130, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Mișcarea în aer liber întărește inima, plămânii și oasele, iar lumina zilei ne dă voie bună. Medicii spun că un copil ar trebui să se miște cel puțin o oră pe zi.', s: { obiecte: [{ k: 'p', e: '☀️', m: 110, x: 312, y: 150 }], creta: ['Cel puțin o oră de mișcare pe zi'], cretaY: 290 } },
  { c: 'C', poza: 'gandeste', t: 'O oră pe zi? Pot s-o adun din mai multe bucăți?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Drumul pe jos spre școală, joaca din pauză, o tură de bicicletă cu casca pe cap, toate se adună. O oră de mișcare face mai mult decât o oră în fața ecranului.', s: { obiecte: ZI } },
  { c: 'B', q: { text: 'Cât ar trebui să ne mișcăm în fiecare zi?', var: ['cel puțin o oră', 'cinci minute', 'o dată pe lună'], corect: 'cel puțin o oră', bine: 'Corect! Și poate fi adunată din mai multe jocuri.', rau: 'Medicii spun: cel puțin o oră de mișcare pe zi.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sunt jocuri vechi, pe care le știau și bunicii: șotronul, leapșa, de-a v-ați ascunselea, rațele și vânătorii. Ne trebuie doar o cretă, o minge și prieteni.', s: { creta: [], obiecte: JOCURI } },
  { c: 'B', poza: 'arata', t: 'Înainte de joc, alegem locul: un parc, un teren de joacă sau curtea, departe de stradă și de mașini. Un adult știe mereu unde suntem și cu cine.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mingea fuge în stradă?' },
  { c: 'B', poza: 'arata', t: 'Nu alergăm după ea! Ne oprim pe trotuar și chemăm un adult să o aducă. Nicio minge nu e mai importantă decât noi.', s: { obiecte: [{ k: 'minge', e: '⚽', m: 70, x: 450, y: 220 }, { k: 'masina', e: '🚗', m: 90, x: 560, y: 220 }, { k: 'stop', e: '✋', m: 90, x: 180, y: 200, l: 'stop, chem un adult' }] } },
  { c: 'B', q: { text: 'Mingea a fugit în stradă. Ce faci?', var: ['chem un adult', 'fug după ea', 'o las și plec'], corect: 'chem un adult', bine: 'Bravo! Rămâi pe trotuar și un adult aduce mingea.', rau: 'Nu alergăm în stradă. Rămânem pe trotuar și chemăm un adult.' } },
  { c: 'B', poza: 'arata', t: 'Ne îmbrăcăm după vreme. Vara purtăm pălărie, avem apă la noi și nu ne jucăm în soare la prânz. Iarna ne îmbrăcăm în straturi, cu mănuși și căciulă, iar la săniuș alegem o pantă care nu dă în drum.', s: { obiecte: VREME } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În excursie, jocul și mișcarea continuă: drumeție, jocuri în poiană, vânătoarea de comori. Dar regulile de grup sunt și mai importante.', s: { obiecte: [{ k: 'p', e: '🏕️', m: 120, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Fiecare are un coleg de drum. Stăm aproape unul de altul și ne numărăm la fiecare oprire. Nu ne îndepărtăm de grup fără să-i spunem profesorului.', s: { obiecte: GRUP } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă totuși mă rătăcesc?' },
  { c: 'B', poza: 'arata', t: 'Te oprești pe loc și nu mai umbli după grup. Strigi sau fluieri, dacă ai un fluier, și aștepți. E mai ușor să te găsească cineva când stai într-un singur loc.' },
  { c: 'B', q: { text: 'Te-ai rătăcit în excursie. Ce faci?', var: ['rămân pe loc', 'merg mai departe', 'mă ascund'], corect: 'rămân pe loc', bine: 'Corect! Rămâi pe loc, strigi și aștepți.', rau: 'Rămânem pe loc, strigăm și așteptăm să fim găsiți.' } },
  { c: 'B', poza: 'arata', t: 'Un joc bun de excursie e vânătoarea de comori. Profesorul ascunde indicii, iar echipele, fiecare cu un adult, le caută după săgeți desenate sau după semne: trei pietre puse una peste alta înseamnă pe aici.', s: { obiecte: [{ k: 'har', e: '🗺️', m: 90, x: 200, y: 170 }, { k: 'pietre', e: '🪨', m: 70, x: 420, y: 170, l: 'pe aici' }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Natura e terenul nostru de joacă, deci o păstrăm curată. Luăm gunoaiele înapoi cu noi, nu rupem crengi și flori, nu speriem animalele și nu facem focul.', s: { obiecte: NATURA } },
  { c: 'B', q: { text: 'Ce facem cu gunoaiele după un joc în parc?', var: ['le luăm cu noi', 'le lăsăm în iarbă', 'le ascundem'], corect: 'le luăm cu noi', bine: 'Bravo! Sau le punem în coșul de gunoi.', rau: 'Gunoaiele le luăm cu noi sau le punem în coș.' }, s: { obiecte: cu(NATURA, 'gunoi', { lumina: true }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ne mișcăm afară în fiecare zi, ne jucăm departe de stradă, în excursie stăm cu grupul, iar natura o lăsăm curată.', s: { obiecte: [], card: { titlu: '⭐ Joacă în aer liber', randuri: ['Cel puțin o oră de mișcare pe zi', 'Departe de stradă, un adult știe unde sunt', 'În excursie: coleg de drum. Dacă mă pierd, stau pe loc', 'Lăsăm natura curată'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ne mișcăm afară cel puțin o oră pe zi, departe de stradă, iar un adult știe unde suntem. Ne îmbrăcăm după vreme. În excursie avem un coleg de drum, iar dacă ne rătăcim, rămânem pe loc. Gunoaiele le luăm cu noi.' });
  return [
    e('Un copil ar trebui să se miște în fiecare zi cel puțin...', null, 'o oră', ['un minut', 'o săptămână']),
    e('Ne jucăm cu mingea departe de...', null, 'stradă', ['copaci', 'iarbă']),
    e('Mingea a fugit în stradă. Chem...', null, 'un adult', ['un câine', 'pe nimeni']),
    e('☀️ Vara, la soare, purtăm...', 'Vara, la soare, ce purtăm pe cap?', 'pălărie', ['fular', 'mănuși']),
    e('🧭 M-am rătăcit în excursie. Eu...', 'M-am rătăcit în excursie. Ce fac?', 'stau pe loc', ['alerg prin pădure', 'mă ascund']),
    e('Gunoaiele din excursie...', null, 'le luăm cu noi', ['le îngropăm', 'le aruncăm în râu']),
  ];
}
