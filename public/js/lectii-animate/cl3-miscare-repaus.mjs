// Științe ale naturii, clasa a III-a: Mișcare și repaus față de un reper; distanța (m, km), durata (ore, minute, secunde) și rapiditatea (cine parcurge același drum în mai puțin timp). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-miscare-repaus', titlu: 'Mișcare și repaus: distanță, durată, rapiditate', icon: '🚆', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-miscare-repaus'] };
export const CAPITOLE = ['Pornim', 'Mișcare sau repaus', 'Distanța și durata', 'Cine e mai rapid', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
const TREN = [{ k: 'tr', e: '🚆', x: 250, y: 150, m: 140 }, { k: 'c1', e: '🧒', x: 200, y: 260, m: 54 }, { k: 'c2', e: '👧', x: 290, y: 260, m: 54 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi pornim într-o călătorie cu trenul și aflăm când un corp se mișcă și când stă pe loc.' },
  { c: 'C', poza: 'gandeste', t: 'Asta e ușor: un lucru se mișcă dacă nu stă pe loc!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hai să vedem! Stai pe un scaun în tren. Colegul tău de drum stă pe scaunul din față. Față de tine, colegul nu se mișcă: el este în repaus.', s: { obiecte: [...TREN, et('r', 'față de tine: repaus', 470, 150, '#bfdbfe', 22)] } },
  { c: 'B', poza: 'arata', t: 'Dar privește pe geam: copacii rămân în urmă. Față de copaci, și tu, și colegul vă mișcați odată cu trenul. Corpul față de care comparăm se numește reper.', s: { obiecte: [...TREN, { k: 'cp1', e: '🌳', x: 470, y: 120, m: 70 }, { k: 'cp2', e: '🌳', x: 560, y: 120, m: 70 }, et('r', 'față de copaci: mișcare', 470, 230, '#bbf7d0', 22), et('rp', 'reperul = corpul față de care comparăm', 312, 340, '#fde68a', 22)] } },
  { c: 'B', poza: 'arata', t: 'Așadar, un corp este în mișcare dacă își schimbă locul față de reper și în repaus dacă nu și-l schimbă. Același corp poate fi în repaus față de un reper și în mișcare față de altul.' },
  { c: 'B', q: { text: 'Stai în autobuz. Față de șofer ești:', var: ['în repaus', 'în mișcare'], corect: 'în repaus', bine: 'Bravo! Tu și șoferul vă deplasați împreună, deci locul tău față de el nu se schimbă.', rau: 'Tu și șoferul mergeți împreună. Față de el, locul tău nu se schimbă: ești în repaus.' } },
  { c: 'B', q: { text: 'Stai în autobuz. Față de o casă de pe stradă ești:', var: ['în mișcare', 'în repaus'], corect: 'în mișcare', bine: 'Corect! Casa rămâne pe loc, iar tu te îndepărtezi de ea odată cu autobuzul.', rau: 'Față de casă, locul tău se schimbă tot timpul, deci ești în mișcare.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să descriem o mișcare, măsurăm două lucruri. Primul este distanța, adică lungimea drumului parcurs. O măsurăm în metri sau în kilometri. Un kilometru are o mie de metri.', s: { obiecte: [{ k: 'ic', e: '📏', x: 312, y: 100, m: 90 }, et('d1', 'distanța: metri (m), kilometri (km)', 312, 220, '#bfdbfe', 24), et('d2', '1 km = 1000 m', 312, 300, '#bbf7d0', 28)] } },
  { c: 'B', poza: 'arata', t: 'Al doilea este durata, adică timpul cât a ținut mișcarea. O măsurăm cu ceasul sau cu cronometrul, în ore, minute și secunde. Un minut are șaizeci de secunde.', s: { obiecte: [{ k: 'ic', e: '⏱️', x: 312, y: 100, m: 90 }, et('d1', 'durata: ore, minute, secunde', 312, 220, '#bfdbfe', 24), et('d2', '1 min = 60 s', 312, 300, '#bbf7d0', 28)] } },
  { c: 'B', q: { text: 'Cu ce măsurăm durata unei curse?', var: ['cu cronometrul', 'cu rigla', 'cu balanța'], corect: 'cu cronometrul', bine: 'Bravo! Cronometrul măsoară timpul, chiar și secundele.', rau: 'Durata este un timp, deci o măsurăm cu ceasul sau cu cronometrul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La ora de sport, Ana și Radu aleargă câte cincizeci de metri. Ana ajunge în zece secunde, Radu în doisprezece secunde. Aceeași distanță, dar Ana a avut nevoie de mai puțin timp: ea este mai rapidă.', s: { obiecte: [et('h1', 'Cine', 140, 80, '#bfdbfe', 24), et('h2', 'Distanța', 312, 80, '#bfdbfe', 24), et('h3', 'Durata', 484, 80, '#bfdbfe', 24), et('a1', 'Ana', 140, 150, '#f8fafc', 24), et('a2', '50 m', 312, 150, '#f8fafc', 24), et('a3', '10 s', 484, 150, '#bbf7d0', 24), et('b1', 'Radu', 140, 220, '#f8fafc', 24), et('b2', '50 m', 312, 220, '#f8fafc', 24), et('b3', '12 s', 484, 220, '#f8fafc', 24), et('cc', 'același drum, mai puțin timp = mai rapid', 312, 320, '#fde68a', 22)] } },
  { c: 'B', poza: 'arata', t: 'Putem compara și altfel. Într-o oră, un biciclist parcurge cincisprezece kilometri, iar un om care merge pe jos doar cinci. Mai rapid este cel care parcurge o distanță mai mare în același timp.', s: { obiecte: [{ k: 'bi', e: '🚴', l: '15 km într-o oră', x: 180, y: 150, m: 100 }, { k: 'pj', e: '🚶', l: '5 km într-o oră', x: 444, y: 150, m: 100 }] } },
  { c: 'B', q: { text: '🐌 Melcul: 1 m în 20 min. 🐜 Furnica: 1 m în 1 min. Cine e mai rapid?', rostit: 'Melcul parcurge un metru în douăzeci de minute, iar furnica același metru într-un minut. Cine este mai rapid?', var: ['furnica', 'melcul'], corect: 'furnica', bine: 'Bravo! Furnica face același drum în mult mai puțin timp.', rau: 'Distanța e aceeași, un metru. Furnica are nevoie de mai puțin timp, deci ea e mai rapidă.' } },
  { c: 'C', poza: 'gandeste', t: 'Și acul orelor de la ceas? Mie mi se pare că stă pe loc.' },
  { c: 'B', poza: 'arata', t: 'Uită-te din nou după o oră: acul a ajuns în alt loc. Se mișcă, dar foarte încet. Unele mișcări sunt atât de lente încât le observăm doar dacă așteptăm și comparăm.', s: { obiecte: [{ k: 'ce', e: '🕐', l: 'acum', x: 200, y: 150, m: 110 }, { k: 'ce2', e: '🕑', l: 'după o oră', x: 424, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Un biciclist parcurge 20 km în 2 ore, mereu la fel de repede. Câți kilometri parcurge într-o oră?', rostit: 'Un biciclist parcurge douăzeci de kilometri în două ore, mereu la fel de repede. Câți kilometri parcurge într-o oră?', var: [10, 20, 40], corect: 10, bine: 'Corect! Douăzeci împărțit la doi fac zece. În fiecare oră, biciclistul parcurge zece kilometri.', rau: 'Împărțim drumul la cele două ore: douăzeci împărțit la doi fac zece kilometri.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Mai rapid e cel care face același drum în mai puțin timp.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum descriem o mișcare.', s: { obiecte: [], card: { titlu: '⭐ Mișcare și repaus', randuri: ['Reperul: corpul față de care comparăm.', 'Mișcare: corpul își schimbă locul față de reper.', 'Repaus: corpul nu își schimbă locul față de reper.', 'Distanța: în metri și kilometri. Durata: în ore, minute, secunde.', 'Mai rapid: același drum în mai puțin timp.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Mișcarea se judecă față de un reper. Mai rapid este cel care face același drum în mai puțin timp.' });
  return [
    e('Copacul de lângă drum, față de pământ, este:', null, 'în repaus', ['în mișcare']),
    e('Pasagerul din avionul care zboară, față de aeroport, este:', null, 'în mișcare', ['în repaus']),
    e('Câți metri are un kilometru?', null, 1000, [100, 10]),
    e('Cu ce măsurăm distanța de la bancă la tablă?', null, 'cu ruleta', ['cu cronometrul', 'cu termometrul']),
    e('Doi copii aleargă aceeași distanță: unul în 9 s, altul în 11 s. Cine e mai rapid?', 'Doi copii aleargă aceeași distanță. Unul ajunge în nouă secunde, altul în unsprezece secunde. Cine este mai rapid?', 'cel cu nouă secunde', ['cel cu unsprezece secunde', 'sunt la fel']),
    e('Corpul față de care comparăm mișcarea se numește:', null, 'reper', ['durată', 'distanță']),
  ];
}
