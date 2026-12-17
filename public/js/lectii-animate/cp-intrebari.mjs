// Comunicare în limba română, clasa pregătitoare: Ascultăm o poveste (Cine? Ce face? Unde?). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-intrebari', titlu: 'Ascultăm povestea: Cine? Ce face? Unde?', icon: '👂', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-cine-ce-unde-cum'] };
export const CAPITOLE = ['Pornim', 'Povestea', 'Întrebările', 'Regula'];

const PADURE = [
  { k: 'b1', e: '🌲', x: 70, y: 150, m: 110 }, { k: 'b2', e: '🌳', x: 554, y: 150, m: 120 },
  { k: 'iep', e: '🐰', x: 240, y: 200, m: 100 }, { k: 'mor', e: '🥕', x: 380, y: 230, m: 70 },
];
const intrebare = (w) => ({ k: 'iq', w, box: true, m: 30, x: 312, y: 360 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ascultăm o poveste scurtă și apoi răspundem la întrebări.' },
  { c: 'C', poza: 'gandeste', t: 'Trebuie să fiu atent la tot?' },
  { c: 'B', poza: 'arata', t: 'Da! Când asculți o poveste, ține minte trei lucruri: cine apare în poveste, ce face și unde se întâmplă.', s: { obiecte: [{ k: 'c1', w: 'Cine?', box: true, m: 34, x: 140, y: 200 }, { k: 'c2', w: 'Ce face?', box: true, m: 34, x: 312, y: 200 }, { k: 'c3', w: 'Unde?', box: true, m: 34, x: 484, y: 200 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă! Într-o dimineață, iepurașul Țup se plimba prin pădure.', s: { obiecte: PADURE.filter((o) => o.k !== 'mor') } },
  { c: 'B', poza: 'arata', t: 'Deodată, a găsit un morcov mare și portocaliu. Țup a sărit de bucurie și l-a dus acasă, la mama lui.', s: { obiecte: PADURE.map((o) => (o.k === 'mor' ? { ...o, lumina: true } : o)) } },
  { cap: 2, c: 'B', q: { text: 'Cine apare în poveste?', rostit: 'Prima întrebare: cine apare în poveste?', var: ['🐰', '🐻', '🦊'], corect: '🐰', bine: 'Bravo! Iepurașul Țup.', rau: 'Povestea era despre iepurașul Țup.' }, s: { obiecte: [...PADURE, intrebare('Cine?')] } },
  { c: 'B', q: { text: 'Ce a găsit iepurașul?', rostit: 'Ce a găsit iepurașul?', var: ['🍎', '🥕', '🍄'], corect: '🥕', bine: 'Corect! Un morcov mare și portocaliu.', rau: 'Țup a găsit un morcov.' }, s: { obiecte: [...PADURE.filter((o) => o.k !== 'mor'), intrebare('Ce face?')] } },
  { c: 'B', q: { text: 'Unde se plimba iepurașul?', rostit: 'Unde se plimba iepurașul?', var: ['la mare', 'în pădure', 'la oraș'], corect: 'în pădure', bine: 'Perfect! Se plimba prin pădure.', rau: 'Iepurașul se plimba prin pădure, printre copaci.' }, s: { obiecte: [{ k: 'iep', e: '🐰', x: 312, y: 170, m: 110 }, intrebare('Unde?')] } },
  { c: 'C', poza: 'bucuros', t: 'Am răspuns la toate! Și știu și cum se termină: a dus morcovul acasă, la mama lui!' },
  { c: 'B', q: { text: 'Cui i-a dus Țup morcovul?', rostit: 'Ultima întrebare: cui i-a dus Țup morcovul?', var: ['mamei', 'ursului', 'vulpii'], corect: 'mamei', bine: 'Bravo! I l-a dus mamei lui.', rau: 'Țup a dus morcovul acasă, la mama lui.' }, s: { obiecte: [{ k: 'iep', e: '🐰', x: 240, y: 170, m: 110 }, { k: 'mor', e: '🥕', x: 380, y: 200, m: 70 }, intrebare('Cui?')] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când asculți o poveste, întreabă-te mereu: cine, ce face și unde.', s: { obiecte: [], card: { titlu: '⭐ Ascultăm cu atenție', randuri: ['Cine? Personajele poveștii.', 'Ce face? Ce se întâmplă.', 'Unde? Locul poveștii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ascultă din nou și gândește-te: cine, ce face, unde.' });
  return [
    e('🐱 Pisica doarme pe canapea. Cine doarme?', 'Pisica doarme pe canapea. Cine doarme?', '🐱', ['🐶', '🐭']),
    e('🐱 Pisica doarme pe canapea. Unde doarme?', 'Pisica doarme pe canapea. Unde doarme?', 'pe canapea', ['în grădină', 'în pom']),
    e('🐦 Pasărea cântă în copac. Ce face pasărea?', 'Pasărea cântă în copac. Ce face pasărea?', 'cântă', ['înoată', 'doarme']),
    e('🐟 Peștișorul înoată în lac. Unde înoată?', 'Peștișorul înoată în lac. Unde înoată?', 'în lac', ['în pădure', 'pe deal']),
    e('👧 Ana mănâncă un măr. Cine mănâncă?', 'Ana mănâncă un măr. Cine mănâncă?', 'Ana', ['mama', 'Bipo']),
    e('👧 Ana mănâncă un măr. Ce mănâncă?', 'Ana mănâncă un măr. Ce mănâncă?', '🍎', ['🍌', '🍪']),
  ];
}
