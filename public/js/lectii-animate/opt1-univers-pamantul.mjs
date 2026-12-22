// Opțional „Start în aventura cunoașterii Universului”, clasa I: Pământul, planeta noastră – forma, apa, uscatul,
// atmosfera, cum s-a format Pământul, macheta planetei. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-univers-pamantul', titlu: 'Pământul, planeta noastră', icon: '🌍', clasa: 1, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-aventura-universului-pamantul'] };
export const CAPITOLE = ['Pornim', 'Cum arată', 'Apă, uscat, aer', 'Cum s-a format', 'Macheta', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', c) => ({ k, w, box: true, m: 22, x, y, bg, ...(c ? { c } : {}) });
const GLOB = { k: 'glob', e: '🌍', x: 312, y: 170, m: 170 };
const PARTI = [
  GLOB,
  et('apa', 'apă', 110, 90, '#bfdbfe'), et('uscat', 'uscat', 520, 90, '#bbf7d0'),
  et('gheata', 'gheață', 110, 260, '#f1f5f9'), et('aer', 'aer', 520, 260, '#e0f2fe'),
];
const PRAF = [
  { k: 'soare', e: '☀️', x: 312, y: 170, m: 90 },
  { k: 'p1', e: '🪨', x: 140, y: 90, m: 40 }, { k: 'p2', e: '🪨', x: 480, y: 110, m: 34 }, { k: 'p3', e: '🪨', x: 170, y: 270, m: 30 },
  { k: 'p4', e: '🪨', x: 470, y: 260, m: 44 }, { k: 'p5', w: '· · ·', x: 312, y: 60, m: 40, c: '#e7e5e4' }, { k: 'p6', w: '· · ·', x: 312, y: 290, m: 40, c: '#e7e5e4' },
];
const MACHETA = rand([['minge', '⚽', 'o minge veche'], ['plastilina', '🟦🟩🟫⬜', 'plastilină'], ['vata', '☁️', 'vată']], 160, { m: 70 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre casa noastră din Univers: planeta Pământ.' },
  { c: 'C', poza: 'gandeste', t: 'Pământul e mare? Mai mare decât orașul meu?' },
  { c: 'B', poza: 'arata', t: 'Mult mai mare! Pe Pământ sunt toate orașele, toate țările, munții și mările. Și noi toți trăim pe el.', s: { obiecte: rand([['oras', '🏙️'], ['munte', '⛰️'], ['mare', '🌊']], 160, { m: 100 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pământul are forma unei mingi uriașe. O astfel de formă se numește sferă.', s: { obiecte: [GLOB, { k: 'minge', e: '⚽', l: 'ca o minge', x: 520, y: 260, m: 60 }] } },
  { c: 'B', poza: 'arata', t: 'Văzut din spațiu, Pământul arată albastru, cu pete verzi, maro și albe. De aceea i se spune planeta albastră.', s: { obiecte: [GLOB], creta: ['planeta albastră'], cretaY: 20 } },
  { c: 'B', q: { text: 'Ce formă are Pământul?', var: ['ca o minge', 'ca o farfurie', 'ca un cub'], corect: 'ca o minge', bine: 'Corect! Pământul are forma unei sfere, ca o minge.', rau: 'Pământul nu este plat și nici nu are colțuri. Este rotund, ca o minge.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Partea albastră este apa: oceanele și mările. Pe Pământ este mai multă apă decât uscat.', s: { obiecte: [GLOB, et('apa', 'apă', 110, 90, '#bfdbfe')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Uscatul are munți, câmpii, păduri și deșerturi. Petele albe de sus și de jos sunt gheață și zăpadă.', s: { obiecte: PARTI.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'În jurul Pământului este un strat de aer, numit atmosferă. Aerul ne ajută să respirăm și ne apără de razele prea puternice ale Soarelui.', s: { obiecte: PARTI } },
  { c: 'B', q: { text: 'Ce este mai mult pe Pământ?', var: ['apă', 'uscat'], corect: 'apă', bine: 'Bravo! Oceanele și mările acoperă cea mai mare parte a Pământului.', rau: 'Uscatul e mult, dar apa e și mai multă. Oceanele acoperă cea mai mare parte a Pământului.' } },
  { c: 'B', q: { text: 'Cum se numește stratul de aer din jurul Pământului?', var: ['atmosferă', 'orbită', 'constelație'], corect: 'atmosferă', bine: 'Corect! Atmosfera este stratul de aer care învelește Pământul.', rau: 'Orbita este un drum în jurul Soarelui. Stratul de aer se numește atmosferă.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Dar cum s-a format Pământul?', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Demult, foarte demult, în jurul Soarelui se învârteau nori de praf și bucăți de rocă.', s: { obiecte: PRAF } },
  { c: 'B', poza: 'arata', t: 'Încet-încet, ele s-au lipit unele de altele și au format o minge tot mai mare. Așa s-a născut Pământul, într-un timp foarte, foarte lung.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 160, y: 170, m: 80 }, { k: 'p4', e: '🪨', x: 440, y: 170, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Apoi s-au format aerul și apa. Abia după foarte mult timp au apărut plantele și animalele.', s: { obiecte: [{ k: 'p4', e: '🌍', x: 312, y: 170, m: 150 }] } },
  { c: 'B', q: { text: 'Din ce s-a format Pământul?', var: ['din praf și bucăți de rocă', 'din apă de ploaie', 'din lumina Lunii'], corect: 'din praf și bucăți de rocă', bine: 'Bravo! Praful și rocile s-au adunat, încet-încet, într-o planetă.', rau: 'Ploaia a apărut mult mai târziu, iar Luna nu face lumină. Pământul s-a format din praf și bucăți de rocă.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Hai să facem o machetă a Pământului! Ai nevoie de o minge veche și de plastilină albastră, verde, maro și albă.', s: { obiecte: MACHETA } },
  { c: 'B', poza: 'arata', t: 'Acoperi mingea cu albastru, pentru apă. Pui pete verzi și maro pentru uscat, iar sus și jos, puțin alb, pentru gheață.', s: { obiecte: [GLOB, et('apa', 'albastru = apă', 140, 50, '#bfdbfe'), et('uscat', 'verde, maro = uscat', 470, 120, '#bbf7d0'), et('gheata', 'alb = gheață', 312, 320, '#f1f5f9')] } },
  { c: 'C', poza: 'bucuros', t: 'Și pot să lipesc deasupra niște nori din vată!', s: { obiecte: [GLOB, { k: 'vata', e: '☁️', x: 230, y: 100, m: 60 }] } },
  { c: 'B', q: { text: 'Pe machetă, ce culoare punem pentru oceane?', var: ['albastru', 'roșu', 'galben'], corect: 'albastru', bine: 'Perfect! Apa o facem albastră.', rau: 'Oceanele și mările le facem cu albastru, ca pe planeta albastră.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre planeta noastră!', s: { obiecte: [], card: { titlu: '⭐ Pământul', randuri: ['Pământul are forma unei sfere.', 'Are mai multă apă decât uscat.', 'Atmosfera este stratul de aer din jurul lui.', 'S-a format demult, din praf și rocă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Pământul este o sferă, are mai multă apă decât uscat și este învelit de atmosferă.' });
  return [
    e('Forma Pământului se numește...', 'sferă', ['pătrat', 'triunghi']),
    e('Pământului i se mai spune...', 'planeta albastră', ['planeta roșie', 'steaua verde']),
    e('Ce culoare are apa pe glob?', 'albastru', ['verde', 'alb']),
    e('Petele albe de sus și de jos ale globului sunt...', 'gheață și zăpadă', ['nisip', 'păduri']),
    e('Aerul din jurul Pământului se numește...', 'atmosferă', ['ocean', 'deșert']),
    e('Ce ne ajută aerul să facem?', 'să respirăm', ['să zburăm', 'să vedem noaptea']),
    e('Pe Pământ, ce ocupă mai mult loc?', 'apa', ['uscatul']),
    e('Pământul s-a format...', 'demult, într-un timp foarte lung', ['ieri', 'într-o singură zi']),
    e('Ce a apărut după ce s-au format aerul și apa?', 'plantele și animalele', ['Soarele', 'stelele']),
  ];
}
