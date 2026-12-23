// Opțional „Educație prin minibaschet”, clasa a IV-a: pasele de pe loc și din deplasare: cu două mâini de la piept la piept,
// cu două mâini de la piept cu pământul, de deasupra capului; la diferite distanțe și în diferite unghiuri. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-baschet-pasele', titlu: 'Pasele: de la piept, cu pământul și de deasupra capului', icon: '🏀', clasa: 4, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minibaschet-pasele'] };
export const CAPITOLE = ['Pornim', 'Pasa de la piept', 'Pasa cu pământul', 'Deasupra capului', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['p1', '🤲', 'de la piept'], ['p2', '⤵️', 'cu pământul'], ['p3', '🙌', 'de deasupra capului']], 170, { m: 90 });
const PIEPT = [
  et('t1', '🖐️ degetele răsfirate, degetele mari în spatele mingii', 312, 60, '#bfdbfe', 20),
  et('t2', '💪 coatele lângă corp, mingea la piept', 312, 125, '#bbf7d0', 20),
  et('t3', '👣 un pas spre coleg, brațele se întind', 312, 190, '#fde68a', 20),
  et('t4', '👇 palmele se rotesc în afară, degetele mari în jos', 312, 255, '#fecaca', 20),
];
const DOI = [
  { k: 'a', e: '🧒', x: 110, y: 200, m: 70 }, { k: 'b', e: '👧', x: 514, y: 200, m: 70 },
  { k: 'm', e: '🏀', x: 210, y: 180, m: 36 },
  { k: 'zbor', w: '— — — — — ➜ la pieptul colegului', c: '#ffffff', m: 18, x: 330, y: 140 },
];
const PAMANT = [
  { k: 'a', e: '🧒', x: 110, y: 180, m: 70 }, { k: 'b', e: '👧', x: 514, y: 180, m: 70 },
  { k: 'drum', w: '↘ ↗', c: '#ffffff', m: 60, x: 380, y: 230 },
  { k: 'pct', e: '✖️', l: 'aici atinge podeaua: mai aproape de coleg', x: 380, y: 300, m: 30 },
  { k: 'ad', e: '🙋', l: 'adversarul', x: 300, y: 140, m: 56 },
];
const CAP = [
  et('c1', '🙌 mingea deasupra frunții, nu la ceafă', 312, 90, '#bfdbfe', 21),
  et('c2', '💨 o trimitem din încheieturi și antebrațe', 312, 160, '#bbf7d0', 21),
  et('c3', '📏 bună peste un adversar și la distanțe mai mari', 312, 230, '#fde68a', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Pasa e cel mai rapid drum al mingii: mingea zboară mai repede decât poate alerga orice jucător. Azi învățăm trei pase: de la piept, cu pământul și de deasupra capului.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Înainte de orice pasă, ne uităm la coleg și ne asigurăm că ne vede. Colegul care primește întinde mâinile spre minge, ca o țintă.' },
  { c: 'B', q: { text: 'Ce facem înainte să pasăm?', var: ['ne uităm la coleg, să vedem că e pregătit', 'închidem ochii', 'aruncăm cât mai tare, oricum'], corect: 'ne uităm la coleg, să vedem că e pregătit', bine: 'Corect! O pasă bună e o pasă văzută de amândoi.', rau: 'Dacă colegul nu ne vede, pasa se pierde sau îl lovește. Întâi ne uităm la el.' } },

  // Pasa de la piept
  { cap: 1, c: 'B', poza: 'arata', t: 'Pasa cu două mâini de la piept: ținem mingea cu degetele răsfirate, iar degetele mari stau în spatele mingii. Coatele sunt lângă corp, mingea e la piept.', s: { obiecte: cu(PIEPT, ['t1', 't2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Facem un pas spre coleg și împingem mingea, întinzând brațele. La final, palmele se rotesc în afară, iar degetele mari privesc în jos. Mingea zboară drept, la pieptul colegului.', s: { obiecte: cu(PIEPT, ['t3', 't4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pasa de la piept este cea mai sigură și cea mai folosită. Ținta este pieptul colegului: acolo o prinde cel mai ușor.', s: { obiecte: DOI } },
  { c: 'B', q: { text: 'Unde țintim pasa de la piept?', var: ['la pieptul colegului', 'la picioarele colegului', 'peste capul colegului'], corect: 'la pieptul colegului', bine: 'Bravo! La piept, colegul o prinde ușor, cu ambele mâini.', rau: 'Pasa de la piept merge la piept, de aceea are numele „de la piept la piept”.' } },
  { c: 'B', q: { text: 'Ce fac degetele mari la sfârșitul pasei de la piept?', var: ['privesc în jos', 'privesc în sus', 'rămân în spatele mingii'], corect: 'privesc în jos', bine: 'Corect! Palmele se rotesc în afară și mingea pleacă drept.', rau: 'La final palmele se rotesc în afară, iar degetele mari ajung în jos.' } },

  // Pasa cu pământul
  { cap: 2, c: 'B', poza: 'arata', t: 'Pasa cu pământul pornește tot de la piept, cu două mâini, dar mingea atinge o dată podeaua înainte să ajungă la coleg. O folosim când un adversar stă între noi, cu brațele sus.', s: { obiecte: PAMANT } },
  { c: 'B', poza: 'arata', t: 'Mingea atinge podeaua mai aproape de coleg decât de noi, cam la două treimi din drum. Așa urcă și ajunge la el pe la brâu, ușor de prins.', s: { obiecte: cu(PAMANT, 'pct', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dacă bate prea aproape de mine, ajunge la el pe jos, la glezne!' },
  { c: 'B', q: { text: 'Unde atinge podeaua mingea la pasa cu pământul?', var: ['mai aproape de colegul care primește', 'chiar lângă picioarele mele', 'nu atinge podeaua'], corect: 'mai aproape de colegul care primește', bine: 'Corect! Cam la două treimi din drum, și urcă până la brâul colegului.', rau: 'Dacă bate lângă noi, ajunge jos și greu de prins. O trimitem mai aproape de coleg.' } },

  // Deasupra capului
  { cap: 3, c: 'B', poza: 'arata', t: 'Pasa de deasupra capului: ținem mingea cu ambele mâini deasupra frunții, nu o ducem la ceafă. Brațele sunt aproape întinse și trimitem mingea din încheieturi și antebrațe.', s: { obiecte: cu(CAP, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O folosim ca să trecem mingea peste un adversar mai scund sau ca să pasăm mai departe. După recuperare, e bună ca să trimitem repede mingea spre un coleg liber.', s: { obiecte: cu(CAP, 'c3', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde ținem mingea la pasa de deasupra capului?', var: ['deasupra frunții', 'la ceafă', 'la genunchi'], corect: 'deasupra frunții', bine: 'Bravo! De acolo adversarul nu o poate lua ușor din spate.', rau: 'Mingea dusă la ceafă poate fi luată de adversar. O ținem deasupra frunții.' } },
  { c: 'B', poza: 'arata', t: 'Toate pasele le facem de pe loc și din deplasare, la distanțe diferite și în unghiuri diferite: înainte, în lateral, în diagonală. Pasa scurtă e moale, cea lungă e mai puternică.' },
  { c: 'B', q: { text: 'Un adversar înalt stă între tine și coleg, cu brațele sus. Ce pasă alegi?', var: ['pasa cu pământul', 'pasa de deasupra capului'], corect: 'pasa cu pământul', bine: 'Corect! Mingea trece pe jos, pe sub brațele lui.', rau: 'Brațele lui sus opresc mingea de deasupra. Trimitem pe jos, cu pământul.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei pase.', s: { obiecte: [], card: { titlu: '⭐ Pasele la minibaschet', randuri: ['Întâi privim colegul, apoi pasăm', 'De la piept: pas înainte, brațele întinse, degetele mari în jos', 'Cu pământul: mingea bate mai aproape de coleg', 'De deasupra capului: mingea deasupra frunții, nu la ceafă', 'Pasă moale aproape, mai puternică departe'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La pasa de la piept facem un pas spre coleg și întindem brațele. La pasa cu pământul mingea bate mai aproape de coleg. La pasa de deasupra capului mingea stă deasupra frunții.' });
  return [
    e('Cea mai sigură și mai folosită pasă este cea...', null, 'de la piept', ['cu piciorul', 'de la spate']),
    e('La pasa de la piept, coatele stau...', null, 'lângă corp', ['ridicate sus', 'la spate']),
    e('Pasa care trece pe sub brațele adversarului este pasa...', null, 'cu pământul', ['de deasupra capului', 'cu capul']),
    e('La pasa de deasupra capului nu ducem mingea la...', null, 'ceafă', ['frunte', 'piept']),
    e('🏀 O pasă scurtă o trimitem...', 'Cum trimitem o pasă scurtă?', 'moale', ['cât mai tare', 'cu ochii închiși']),
    e('Înainte de pasă ne uităm la...', null, 'coleg', ['tavan', 'pantofi']),
  ];
}
