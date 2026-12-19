// Educație fizică, clasa a II-a: Atletism, un pas mai departe: împărțirea efortului la rezistență, accelerarea după startul din picioare, aruncarea mingii de oină de pe loc, la distanță, cu tot corpul. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-atletism', titlu: 'Atletism: rezistență, viteză și aruncarea la distanță', icon: '🏃', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['2-educatie-fizica-atletism'] };
export const CAPITOLE = ['Pornim', 'Rezistența', 'Startul și viteza', 'Oina la distanță', 'Regula'];

const PUTERE = coloanaCuv([['z1', 'Început: ușor'], ['z2', 'Mijloc: același ritm'], ['z3', 'Final: puțin mai repede']], 110);
const COMENZI = coloanaCuv([['c1', 'Pe locuri!'], ['c2', 'Atenție!'], ['c3', 'Start!']], 110);
const VITEZA = coloanaCuv([['v1', 'Aplecat, pași scurți și repezi'], ['v2', 'Mă ridic treptat'], ['v3', 'Pași lungi, până după sosire']], 110);
const OINA = coloanaCuv([['o1', '1. Greutatea pe piciorul din spate'], ['o2', '2. O mut în față, răsucesc trunchiul'], ['o3', '3. Brațul trece pe sus, ca un bici']], 110);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut am alergat ușor și în ritm, am învățat comenzile de start și am aruncat mingea de oină. Azi le facem și mai bine.', s: { obiecte: [{ k: 'd', e: '🏃', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Alergarea de rezistență ne face inima și plămânii mai puternici. Cu cât exersăm mai des, cu atât alergăm mai mult fără să obosim.', s: { obiecte: rand([['inima', '❤️', 'inima'], ['plamani', '🫁', 'plămânii']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Secretul e să ne împărțim puterea. Nu pornim în viteză, ca să nu obosim după câțiva pași. Pornim ușor, păstrăm ritmul, iar la final putem grăbi puțin.', s: { obiecte: PUTERE } },
  { c: 'B', q: { text: 'Cum pornim la o alergare de rezistență?', var: ['ușor', 'în viteză maximă', 'sărind'], corect: 'ușor', bine: 'Corect! Așa ne ajunge puterea până la final.', rau: 'Pornim ușor și păstrăm ritmul. Dacă pornim în viteză, obosim repede.' } },
  { c: 'B', poza: 'arata', t: 'După alergare nu ne oprim brusc și nu ne culcăm pe iarbă. Mergem încet cam un minut, până ni se liniștește respirația.', s: { obiecte: cu(PUTERE, 'z3', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu mă pot așeza imediat?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că inima bate încă foarte repede. Mersul ușor o ajută să se liniștească treptat. Asta e odihna activă.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Alergarea de viteză pornește tot din picioare: pe locuri, atenție, start! Azi învățăm ce facem după semnal.', s: { obiecte: cu(COMENZI, 'c3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Primii pași sunt scurți și repezi, cu corpul aplecat înainte. Apoi ne ridicăm treptat și facem pași tot mai lungi. Asta se numește accelerare.', s: { obiecte: cu(VITEZA, 'v1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alergăm drept, pe culoarul nostru, și privim înainte, nu în spate. Linia de sosire o trecem în viteză: nu încetinim înainte de ea!', s: { obiecte: cu(VITEZA, 'v3', { lumina: true }), creta: ['Trec linia de sosire în viteză!'], cretaY: 320 } },
  { c: 'B', q: { text: 'Cum sunt primii pași după start?', var: ['scurți și repezi', 'lungi și rari', 'pe loc'], corect: 'scurți și repezi', bine: 'Bravo! Apoi pașii devin tot mai lungi.', rau: 'După start facem pași scurți și repezi, apoi tot mai lungi.' } },
  { c: 'B', q: { text: 'Cum trecem linia de sosire?', var: ['în viteză', 'încetinind', 'mergând'], corect: 'în viteză', bine: 'Corect! Încetinim abia după linie.', rau: 'Linia de sosire o trecem în viteză și încetinim abia după ea.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Aruncarea mingii de oină de pe loc, la distanță. Dacă aruncăm cu mâna dreaptă, stăm cu umărul stâng spre direcția aruncării, iar piciorul stâng stă în față.', s: { creta: [], obiecte: [{ k: 'oina', e: '⚾', x: 312, y: 150, m: 100, l: 'mingea de oină' }] } },
  { c: 'B', poza: 'arata', t: 'Puterea nu vine doar din braț! Lăsăm greutatea pe piciorul din spate, apoi o mutăm pe piciorul din față și răsucim trunchiul. Brațul trece pe deasupra umărului, ca un bici.', s: { obiecte: OINA } },
  { c: 'C', poza: 'bucuros', t: 'Deci arunc cu tot corpul, nu doar cu mâna!' },
  { c: 'B', poza: 'arata', t: 'Mingea pleacă înainte și în sus, spre vârful unui copac aflat departe. Aruncată prea jos, cade aproape. Aruncată drept în sus, cade lângă noi.', s: { obiecte: cu(OINA, 'o3', { lumina: true }) } },
  { c: 'B', q: { text: 'De unde vine puterea aruncării?', var: ['din tot corpul', 'doar din degete', 'din cap'], corect: 'din tot corpul', bine: 'Bravo! Picioarele, trunchiul și brațul lucrează împreună.', rau: 'Aruncăm cu tot corpul: mutăm greutatea în față, răsucim trunchiul și apoi trece brațul.' } },
  { c: 'B', poza: 'arata', t: 'Aruncăm doar afară, pe rând, la semnalul profesorului. Colegii stau în spatele liniei, iar mingile le adunăm doar după ce au aruncat toți.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la rezistență ne împărțim puterea, la viteză accelerăm și trecem linia în viteză, iar mingea de oină o aruncăm cu tot corpul, înainte și în sus.', s: { obiecte: [], card: { titlu: '⭐ Atletism, mai departe', randuri: ['Rezistență: îmi împart puterea', 'Viteză: accelerez, trec linia în viteză', 'Oina: arunc cu tot corpul, înainte și în sus'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La rezistență pornim ușor și păstrăm ritmul. După start accelerăm și trecem linia în viteză. Mingea de oină o aruncăm cu tot corpul, înainte și în sus.' });
  return [
    e('La rezistență, la început alergăm...', null, 'ușor', ['cât mai tare', 'înapoi']),
    e('După o alergare lungă...', null, 'merg încet', ['mă culc pe iarbă', 'mă opresc brusc']),
    e('Pași tot mai repezi și mai lungi după start. Asta se numește...', null, 'accelerare', ['încălzire', 'pauză']),
    e('🏁 Linia de sosire o trecem...', 'Cum trecem linia de sosire?', 'în viteză', ['încetinind', 'cu spatele']),
    e('⚾ Mingea de oină o aruncăm...', 'Încotro aruncăm mingea de oină?', 'înainte și în sus', ['drept în jos', 'drept în sus']),
    e('Arunc cu mâna dreaptă. În față stă piciorul...', null, 'stâng', ['drept', 'niciunul']),
  ];
}
