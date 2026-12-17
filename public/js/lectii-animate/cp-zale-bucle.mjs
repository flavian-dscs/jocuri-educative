// Comunicare în limba română, clasa pregătitoare: Elemente grafice – zale (bucle mici, legate, ca în e de
// mână) și bucle (sus, ca în l, și jos, ca în j), care se scriu pe tablă dintr-o singură mișcare. Profesor: Bipo.
import { FINAL } from './comun.mjs';
import * as G from './grafice.mjs';

export const LECTIE = { id: 'cp-zale-bucle', titlu: 'Elemente grafice: zale și bucle', icon: '➰', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-zale-bucle'] };
export const CAPITOLE = ['Pornim', 'Zalele', 'Buclele', 'Încearcă tu', 'Regula'];

const scris = (k, trasee, eticheta, y = 170, alt = {}) => [G.pe(k, G.desen(trasee, { liniatura: true, durata: 3.2, ...alt }), 312, y, 420, eticheta)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi desenăm semne rotunjite care se țin de mână: zalele și buclele.' },
  { c: 'C', poza: 'gandeste', t: 'Zale? Ca la lanț?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact ca la lanț! Zalele sunt bucle mici, legate una de alta. Pornim de jos, urcăm, facem un ochi mic și coborâm.', s: { obiecte: scris('z', G.zale(), 'zale') } },
  { c: 'B', poza: 'arata', t: 'Nu ridicăm creionul de pe foaie până la capătul rândului. Zalele le găsim în litera e de mână.', s: { obiecte: scris('z', G.zale(), 'zale') } },
  { c: 'C', poza: 'bucuros', t: 'Seamănă cu niște codițe de purceluș!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Buclele sunt mai înalte. Bucla de sus urcă până la linia de sus a caietului, se întoarce și coboară. O găsim în litera l de mână.', s: { obiecte: scris('bs', G.bucleSus(), 'bucle sus') } },
  { c: 'B', poza: 'arata', t: 'Bucla de jos coboară sub rând, se întoarce și urcă. O găsim în litera j de mână.', s: { obiecte: scris('bj', G.bucleJos(), 'bucle jos', 170) } },
  { c: 'B', poza: 'arata', t: 'Zala e mică și stă pe rând. Bucla e mare: urcă sus sau coboară jos.', s: { obiecte: [G.pe('a', G.desen(G.zale(), { liniatura: true, anim: false }), 312, 110, 330, 'zală: mică'), G.pe('b', G.desen(G.bucleSus(), { liniatura: true, anim: false }), 312, 270, 330, 'buclă: mare')] } },
  { cap: 3, c: 'B', q: { text: 'Ce semne vezi pe tablă?', rostit: 'Ce semne vezi pe tablă?', var: ['zale', 'bastonașe', 'puncte'], corect: 'zale', bine: 'Bravo! Sunt zale, mici și legate.', rau: 'Sunt zale: bucle mici, legate ca la un lanț.' }, s: { obiecte: scris('z', G.zale(), null) } },
  { c: 'B', q: { text: 'Bucla de jos coboară…', rostit: 'Bucla de jos coboară… unde?', var: ['sub rând', 'peste rândul de sus', 'nicăieri'], corect: 'sub rând', bine: 'Corect! Bucla de jos coboară sub rând.', rau: 'Bucla de jos coboară sub rând, ca la litera j.' }, s: { obiecte: scris('bj', G.bucleJos(), null) } },
  { c: 'B', q: { text: 'Când ridicăm creionul la zale?', rostit: 'Când ridicăm creionul de pe foaie, când scriem zale?', var: ['la capătul rândului', 'după fiecare zală', 'de două ori'], corect: 'la capătul rândului', bine: 'Perfect! Zalele se scriu dintr-o singură mișcare.', rau: 'Ridicăm creionul doar la capătul rândului: zalele se țin de mână.' }, s: { obiecte: scris('z', G.zale(), null) } },
  { c: 'B', poza: 'arata', t: 'Acum ia o foaie și desenează: un rând de zale, apoi un rând de bucle. Rar și rotund!', s: { obiecte: [G.pe('t1', G.desen(G.zale(), { liniatura: true, durata: 3 }), 312, 110, 330), G.pe('t2', G.desen(G.bucleSus(), { liniatura: true, durata: 3 }), 312, 270, 330)] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: zalele sunt bucle mici, legate. Buclele sunt mari și urcă sus sau coboară jos. Le scriem fără să ridicăm creionul.', s: { obiecte: [], card: { titlu: '⭐ Zale și bucle', randuri: ['Zale: mici, legate, ca la lanț (e)', 'Bucle sus (l) și bucle jos (j)', 'Nu ridic creionul pe rând'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Zala e mică; bucla e mare, sus sau jos.' });
  return [
    e('Zalele seamănă cu…', 'Zalele seamănă cu…', 'un lanț', ['o scară', 'un punct']),
    e('Care e mai mare?', 'Care este mai mare, zala sau bucla?', 'bucla', ['zala', 'sunt la fel']),
    e('Bucla de sus o găsim în litera…', 'Bucla de sus o găsim în litera de mână…', 'l', ['o', 'i']),
    e('Bucla de jos o găsim în litera…', 'Bucla de jos o găsim în litera de mână…', 'j', ['l', 'e']),
    e('Zala o găsim în litera…', 'Zala o găsim în litera de mână…', 'e', ['t', 'i']),
    e('Zalele se scriu…', 'Zalele se scriu…', 'legate, dintr-o mișcare', ['separate, cu pauze', 'de jos în sus, drepte']),
  ];
}
