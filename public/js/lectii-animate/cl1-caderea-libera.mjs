// Matematică și explorarea mediului, clasa I: De ce cad lucrurile? Căderea liberă a corpurilor; Pământul atrage obiectele, aerul le frânează. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-caderea-libera', titlu: 'De ce cad lucrurile?', icon: '🍎', clasa: 1, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-matematica-caderea-libera'] };
export const CAPITOLE = ['Pornim', 'Totul cade', 'Aerul frânează', 'Experiment', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, m: 24, x, y, bg });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi facem experimente și aflăm de ce lucrurile cad.' },
  { c: 'C', poza: 'gandeste', t: 'Mi-a căzut creionul de pe bancă. De ce n-a zburat în sus?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru că Pământul trage toate lucrurile spre el. Această tragere se numește gravitație.', s: { obiecte: [{ k: 'cr', e: '✏️', x: 312, y: 70, m: 60 }, { k: 'sag', w: '⬇', x: 312, y: 150, m: 60 }, { k: 'pam', e: '🌍', x: 312, y: 260, m: 120 }], creta: ['Pământul trage lucrurile în jos.'], cretaY: 360 } },
  { c: 'B', poza: 'arata', t: 'Mărul cade din pom în jos. Ploaia cade din nori. Chiar și mingea aruncată în sus se întoarce înapoi, jos.', s: { obiecte: rand([['a1', '🍎', 'mărul cade'], ['a2', '🌧️', 'ploaia cade'], ['a3', '⚽', 'mingea revine']], 150, { m: 90 }), creta: [] } },
  { c: 'B', q: { text: 'Încotro cade un măr din pom?', var: ['în jos', 'în sus', 'într-o parte'], corect: 'în jos', bine: 'Bravo! Pământul trage mărul în jos.', rau: 'Toate lucrurile cad în jos, spre Pământ.' } },
  { c: 'B', poza: 'arata', t: 'Lăsăm să cadă două mingi, una mare și una mică, în același timp. Ajung jos aproape împreună!', s: { obiecte: [{ k: 'm1', e: '🏀', x: 230, y: 90, m: 90 }, { k: 'm2', e: '⚾', x: 400, y: 90, m: 50 }, { k: 'jos', w: '▁▁▁▁▁▁▁▁▁▁', x: 312, y: 330, m: 40, c: '#f5deb3' }] } },
  { c: 'B', poza: 'arata', t: 'Uite-le jos, amândouă odată!', s: { obiecte: [{ k: 'm1', e: '🏀', x: 230, y: 280, m: 90 }, { k: 'm2', e: '⚾', x: 400, y: 295, m: 50 }, { k: 'jos', w: '▁▁▁▁▁▁▁▁▁▁', x: 312, y: 330, m: 40, c: '#f5deb3' }] } },
  { c: 'B', q: { text: 'Ce trage lucrurile spre Pământ?', var: ['gravitația', 'vântul', 'lumina'], corect: 'gravitația', bine: 'Corect! Gravitația trage totul spre Pământ.', rau: 'Pământul trage lucrurile spre el: asta e gravitația.' } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar o pană cade foarte încet, plutind!', s: { obiecte: [{ k: 'pana', e: '🪶', x: 312, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Ai observat bine! Aerul o frânează. Lucrurile ușoare și largi, ca pana sau frunza, sunt împinse de aer și cad mai încet.', s: { obiecte: rand([['pana', '🪶', 'pana'], ['fr', '🍂', 'frunza']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Parașuta este mare și largă. Aerul o frânează, de aceea parașutistul coboară încet și ajunge jos în siguranță.', s: { obiecte: [{ k: 'par', e: '🪂', l: 'parașuta', x: 312, y: 160, m: 150 }] } },
  { c: 'B', q: { text: 'De ce cade pana încet?', var: ['o frânează aerul', 'e foarte grea', 'nu o trage Pământul'], corect: 'o frânează aerul', bine: 'Bravo! Aerul frânează pana ușoară.', rau: 'Pământul trage și pana, dar aerul o frânează.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să încercăm! Luăm două foi de hârtie la fel. Una rămâne întinsă, pe cealaltă o mototolim ca pe o minge.', s: { obiecte: [{ k: 'h1', e: '📄', l: 'foaia întinsă', x: 200, y: 100, m: 90 }, { k: 'h2', e: '⚪', l: 'mingea de hârtie', x: 424, y: 100, m: 70 }, { k: 'jos', w: '▁▁▁▁▁▁▁▁▁▁', x: 312, y: 330, m: 40, c: '#f5deb3' }] } },
  { c: 'B', poza: 'arata', t: 'Le lăsăm să cadă în același timp. Mingea de hârtie ajunge prima! Foaia întinsă e frânată mai mult de aer.', s: { obiecte: [{ k: 'h1', e: '📄', l: 'foaia întinsă', x: 200, y: 190, m: 90 }, { k: 'h2', e: '⚪', l: 'mingea de hârtie', x: 424, y: 290, m: 70 }, { k: 'jos', w: '▁▁▁▁▁▁▁▁▁▁', x: 312, y: 330, m: 40, c: '#f5deb3' }] } },
  { c: 'B', q: { text: 'Care ajunge prima jos?', var: ['mingea de hârtie', 'foaia întinsă'], corect: 'mingea de hârtie', bine: 'Corect! Mingea de hârtie e frânată mai puțin de aer.', rau: 'Foaia întinsă e frânată de aer. Mingea de hârtie ajunge prima.' } },
  { c: 'B', poza: 'arata', t: 'Pe Lună nu este aer. Acolo, un astronaut a lăsat să cadă o pană și un ciocan. Au ajuns jos în același timp!', s: { obiecte: [{ k: 'luna', e: '🌕', x: 312, y: 280, m: 120 }, { k: 'pana', e: '🪶', x: 230, y: 110, m: 70 }, { k: 'cioc', e: '🔨', x: 394, y: 110, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Și o regulă de siguranță: nu aruncăm nimic pe geam sau de pe balcon. Un lucru care cade de sus poate răni pe cineva.', s: { obiecte: [et('reg', '🚫 Nu aruncăm nimic de sus!', 312, 160, '#fecdd3')] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: Pământul trage toate lucrurile în jos. Aerul le frânează pe cele ușoare și largi.', s: { obiecte: [], card: { titlu: '⭐ De ce cad lucrurile', randuri: ['Pământul trage totul în jos: gravitația.', 'Aerul frânează pana și parașuta.', 'Nu aruncăm nimic de sus!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Pământul trage lucrurile în jos. Aerul frânează lucrurile ușoare și largi.' });
  return [
    e('Încotro cad lucrurile?', 'în jos, spre Pământ', ['în sus, spre nori', 'nicăieri']),
    e('Cum se numește tragerea Pământului?', 'gravitația', ['lumina', 'căldura']),
    e('Ce cade mai încet?', 'o pană', ['o piatră', 'o cheie']),
    e('Ce frânează pana când cade?', 'aerul', ['lumina', 'apa']),
    e('Ce folosește parașutistul ca să coboare încet?', 'parașuta', ['o minge', 'o piatră']),
    e('Ce face o minge aruncată în sus?', 'cade înapoi', ['rămâne în aer', 'zboară la Lună']),
  ];
}
