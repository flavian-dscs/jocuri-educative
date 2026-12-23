// Opțional „Educație prin minibaschet”, clasa a III-a: pasele de pe loc și din deplasare: pasa cu două mâini de la
// piept la piept (ținerea mingii, pasul spre partener, întinderea brațelor) și pasa cu două mâini de la piept cu
// pământul (mingea atinge podeaua mai aproape de partener); prinderea mingii; pase la diferite distanțe și în
// diferite unghiuri. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-baschet-pase-de-la-piept', titlu: 'Pasele cu două mâini de la piept', icon: '🏀', clasa: 3, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minibaschet-pasele-de-la-piept'] };
export const CAPITOLE = ['Ținem mingea', 'Pasa de la piept', 'Pasa cu pământul', 'Distanțe și unghiuri', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const TINERE = [
  { k: 'mg', e: '🏀', m: 110, x: 200, y: 170 },
  et('t1', 'degetele răsfirate, pe părțile mingii', 430, 90, '#fed7aa', 20),
  et('t2', 'degetele mari în spatele mingii', 430, 160, '#fef3c7', 20),
  et('t3', 'mingea la piept, coatele lângă corp', 430, 230, '#fef3c7', 20),
  et('t4', 'mingea stă pe degete, nu în palme', 430, 300, '#fde68a', 20),
];
const PASA = [
  { k: 'eu', e: '🧒', l: 'eu', m: 90, x: 110, y: 200 },
  { k: 'el', e: '👧', l: 'partenerul', m: 90, x: 514, y: 200 },
  { k: 'mg', e: '🏀', m: 40, x: 170, y: 175 },
  { k: 'drum', w: '➡️ drept, la nivelul pieptului ➡️', c: '#ffffff', m: 20, x: 312, y: 150 },
];
const PASI_PASA = coloanaCuv([['s1', '1. mă uit la partener'], ['s2', '2. fac un pas spre el'], ['s3', '3. împing mingea, întind brațele'], ['s4', '4. la final: degetele mari în jos, palmele în afară']], 80, { m: 21, bg: '#dbeafe' }, 75);
const PAMANT = [
  { k: 'eu', e: '🧒', m: 80, x: 90, y: 180 },
  { k: 'el', e: '👧', m: 80, x: 534, y: 180 },
  { k: 'v1', w: '↘', c: '#f97316', m: 60, x: 250, y: 220 },
  { k: 'pct', e: '🔸', l: 'mingea atinge podeaua aici', m: 30, x: 380, y: 300 },
  { k: 'v2', w: '↗', c: '#f97316', m: 50, x: 460, y: 240 },
  et('pa', 'mai aproape de partener, cam la două treimi din drum', 312, 70, '#fde68a', 19),
];
const PRINDERE = coloanaCuv([['p1', 'ies în întâmpinarea mingii'], ['p2', 'mâinile în față, degetele în sus, ca o pâlnie'], ['p3', 'trag mingea ușor spre piept']], 110, { m: 22, bg: '#dcfce7' }, 80);
const UNGHIURI = [
  { k: 'eu', e: '🧒', l: 'eu', m: 70, x: 312, y: 320 },
  { k: 'a', e: '👧', l: 'aproape', m: 60, x: 312, y: 220 },
  { k: 'b', e: '🧒', l: 'departe', m: 60, x: 312, y: 70 },
  { k: 'c', e: '👧', l: 'în stânga', m: 60, x: 120, y: 170 },
  { k: 'd', e: '🧒', l: 'în dreapta', m: 60, x: 504, y: 170 },
];

export const PASI = [
  // Ținem mingea
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Pasa este cel mai rapid drum al mingii spre coș: mingea zboară mai repede decât aleargă orice jucător. Azi învățăm două pase cu două mâini, de la piept.' },
  { c: 'B', poza: 'arata', t: 'Întâi, cum ținem mingea. Degetele sunt răsfirate, pe părțile mingii, iar degetele mari stau în spatele ei. Mingea stă pe degete, nu lipită de palme.', s: { obiecte: cu(TINERE, ['t1', 't2', 't4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mingea stă la nivelul pieptului, iar coatele sunt lângă corp, nu desfăcute ca niște aripi. Picioarele sunt în poziția fundamentală.', s: { obiecte: cu(TINERE, 't3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum ținem mingea înainte de pasa de la piept?', var: ['pe degete, la nivelul pieptului', 'lipită de palme, deasupra capului', 'cu o singură mână, la șold'], corect: 'pe degete, la nivelul pieptului', bine: 'Corect! Pe degete, la piept, cu coatele lângă corp.', rau: 'Mingea stă pe degetele răsfirate, la nivelul pieptului.' } },

  // Pasa de la piept
  { cap: 1, c: 'B', poza: 'arata', t: 'Pasa cu două mâini de la piept la piept merge drept, prin aer, din pieptul meu spre pieptul partenerului.', s: { obiecte: PASA } },
  { c: 'B', poza: 'arata', t: 'Pașii pasei: mă uit la partener. Fac un pas spre el. Împing mingea înainte și întind brațele. La final, degetele mari ajung în jos, iar palmele sunt întoarse în afară.', s: { obiecte: PASI_PASA } },
  { c: 'B', q: { text: 'Unde trimitem mingea la pasa de la piept la piept?', var: ['spre pieptul partenerului', 'spre picioarele lui', 'cât mai sus, peste el'], corect: 'spre pieptul partenerului', bine: 'Bravo! Acolo partenerul o prinde cel mai ușor.', rau: 'Mingea pleacă de la pieptul meu și ajunge la pieptul partenerului.' } },
  { c: 'B', poza: 'arata', t: 'Partenerul prinde mingea așa: iese puțin în întâmpinarea ei, ține mâinile în față, cu degetele în sus, ca o pâlnie, și trage mingea ușor spre piept.', s: { obiecte: PRINDERE } },
  { c: 'B', q: { text: 'Cum arată mâinile la final, după pasa de la piept?', var: ['degetele mari în jos, palmele în afară', 'pumnii strânși', 'mâinile la spate'], corect: 'degetele mari în jos, palmele în afară', bine: 'Corect! Așa știm că am împins mingea bine.', rau: 'La final, degetele mari sunt în jos, iar palmele întoarse în afară.' } },

  // Pasa cu pământul
  { cap: 2, c: 'B', poza: 'arata', t: 'Pasa cu două mâini de la piept cu pământul pornește la fel, de la piept. Dar mingea lovește o dată podeaua și sare apoi spre partener.', s: { obiecte: PAMANT } },
  { c: 'B', poza: 'arata', t: 'Mingea trebuie să atingă podeaua mai aproape de partener, cam la două treimi din drum. Așa sare până la brâul lui și o prinde ușor.', s: { obiecte: cu(PAMANT, ['pct', 'pa'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și o folosesc când adversarul are brațele sus, ca mingea să treacă pe sub ele!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Pasa cu pământul trece pe lângă brațele ridicate ale adversarului.' },
  { c: 'B', q: { text: 'La pasa cu pământul, unde atinge mingea podeaua?', var: ['mai aproape de partener', 'chiar lângă picioarele mele', 'nu atinge podeaua'], corect: 'mai aproape de partener', bine: 'Corect! Cam la două treimi din drum.', rau: 'Mingea atinge podeaua mai aproape de partener, ca să sară până la brâul lui.' } },

  // Distanțe și unghiuri
  { cap: 3, c: 'B', poza: 'arata', t: 'Pasăm la diferite distanțe și în diferite unghiuri: unui coleg aproape, unuia departe, unuia din stânga sau din dreapta. Pentru un coleg aflat departe, pasul e mai mare și împingem mai puternic.', s: { obiecte: UNGHIURI } },
  { c: 'B', poza: 'arata', t: 'Pasăm și de pe loc, și din deplasare. Din mers sau din alergare, prindem mingea, facem cel mult doi pași și o pasăm mai departe, la un coleg liber.' },
  { c: 'B', q: { text: 'Colegul tău e departe. Cum faci pasa?', var: ['fac un pas mai mare și împing mai puternic', 'arunc cu o mână, cu ochii închiși', 'o rostogolesc încet'], corect: 'fac un pas mai mare și împing mai puternic', bine: 'Bravo! Pasa ajunge până la el.', rau: 'Pentru un coleg aflat departe, facem un pas mai mare și împingem mai puternic.' } },
  { c: 'B', q: { text: 'Cui pasăm mingea în joc?', var: ['unui coleg liber, care se uită la noi', 'colegului marcat de doi adversari', 'oricui, fără să ne uităm'], corect: 'unui coleg liber, care se uită la noi', bine: 'Corect! Pasa la colegul liber ajunge sigur.', rau: 'Pasăm unui coleg liber, care e pregătit să prindă.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum facem pasele de la piept.', s: { obiecte: [], card: { titlu: '⭐ Pasele de la piept', randuri: ['Mingea pe degete, la piept, coatele lângă corp', 'Privesc partenerul, fac un pas spre el', 'Împing și întind brațele: palmele în afară', 'Cu pământul: mai aproape de partener', 'Pasez colegului liber, aproape sau departe'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Mingea stă pe degete, la piept. Privim partenerul, facem un pas spre el, împingem și întindem brațele. La pasa cu pământul, mingea atinge podeaua mai aproape de partener.' });
  return [
    e('La pasa de la piept, degetele mari stau...', null, 'în spatele mingii', ['în buzunar', 'pe sub minge, ascunse']),
    e('Când pasăm, facem un pas...', null, 'spre partener', ['înapoi', 'într-o parte, departe de el']),
    e('La pasa cu pământul, mingea sare până la...', null, 'brâul partenerului', ['tavan', 'gleznele lui']),
    e('Pasa cu pământul trece bine pe sub...', null, 'brațele ridicate ale adversarului', ['panou', 'banca rezervelor']),
    e('Prindem mingea cu mâinile...', null, 'în față, ca o pâlnie', ['la spate', 'strânse pumn']),
    e('La final, după pasă, brațele sunt...', null, 'întinse spre partener', ['îndoite la spate', 'ridicate în lateral']),
  ];
}
