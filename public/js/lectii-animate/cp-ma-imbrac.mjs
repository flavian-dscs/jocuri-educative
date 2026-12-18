// Dezvoltare personală, clasa pregătitoare: Mă îmbrac singur – nasturi, fermoar, șireturi, hainele în ordine. Profesor: Inimi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-ma-imbrac', titlu: 'Mă îmbrac singur: nasturi, fermoar, șireturi', icon: '👕', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-ma-imbrac-singur'] };
export const CAPITOLE = ['Pornim', 'În ce ordine', 'Nasturi și șireturi', 'Hainele la locul lor'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Un școlar se poate îmbrăca {singur}. Hai să vedem cum!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hainele le punem în ordine: întâi lenjeria și ciorapii, apoi pantalonii și bluza, la urmă geaca și pantofii.', s: { obiecte: coloanaCuv([['p1', '1. ciorapii 🧦'], ['p2', '2. pantalonii și bluza 👕'], ['p3', '3. geaca și pantofii 🧥']], 120, {}, 80) } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă îmi pun pantofii întâi?' },
  { c: 'B', poza: 'bucuros', t: 'Atunci nu mai intră pantalonii! De aceea pantofii vin la urmă.' },
  { c: 'B', q: { text: 'Ce încălțăm la urmă?', var: ['pantofii', 'ciorapii', 'bluza'], corect: 'pantofii', bine: 'Bravo! Pantofii vin la urmă, după ciorapi.', rau: 'Întâi ciorapii, iar pantofii la urmă.' }, s: { obiecte: [{ k: 'd', e: '👟', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Nasturii îi închidem de jos în sus, unul câte unul, ca să nu sară vreunul. Fermoarul îl prindem jos și îl tragem în sus.', s: { obiecte: rand([['nasture', '🔘', 'nasturi'], ['fermoar', '🧥', 'fermoar']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Șiretul îl legăm așa: facem o cruce, apoi două urechiușe de iepuraș și le strângem.', s: { obiecte: [{ k: 'd', e: '👟', x: 220, y: 150, m: 110 }, { k: 'i', e: '🐰', x: 420, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Ce facem cu fermoarul gecii?', var: ['îl tragem în sus', 'îl rupem', 'îl legăm'], corect: 'îl tragem în sus', bine: 'Corect! Îl prindem jos și îl tragem în sus.', rau: 'Fermoarul îl tragem în sus.' }, s: { obiecte: [{ k: 'd', e: '🧥', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când ne dezbrăcăm, împăturim hainele și le punem la locul lor, nu le aruncăm pe jos.', s: { obiecte: [{ k: 'd', e: '👕', x: 220, y: 150, m: 110 }, { k: 'dul', e: '🗄️', x: 420, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Unde punem hainele de seară?', var: ['împăturite pe scaun', 'aruncate pe jos', 'în cada de baie'], corect: 'împăturite pe scaun', bine: 'Bravo! Așa a doua zi le găsim ușor.', rau: 'Hainele le împăturim și le punem frumos la locul lor.' } },
  { c: 'B', poza: 'arata', t: 'Ține minte: cu puțin exercițiu, te îmbraci singur și ești gata de școală!', s: { obiecte: [], card: { titlu: '⭐ Mă îmbrac singur', randuri: ['Hainele în ordine', 'Nasturii de jos în sus', 'Hainele la locul lor'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ciorapii înainte de pantofi, nasturii de jos în sus, hainele împăturite la locul lor.' });
  return [
    e('🧦 Ce punem înainte de pantofi?', 'Ce punem înainte de pantofi?', 'ciorapii', ['geaca', 'căciula']),
    e('🔘 Nasturii îi închidem...', 'Cum închidem nasturii?', 'unul câte unul', ['toți odată', 'cu foarfeca']),
    e('Afară e frig. La urmă îmi pun...', null, 'geaca', ['pijamaua', 'ciorapii']),
    e('👟 Șiretul desfăcut îl...', 'Ce facem cu șiretul desfăcut?', 'legăm', ['tăiem', 'lăsăm așa']),
    e('Hainele scoase seara le...', null, 'împăturesc', ['arunc pe jos', 'ascund sub pat']),
  ];
}
