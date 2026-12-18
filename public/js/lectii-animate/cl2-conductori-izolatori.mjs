// Matematică și explorarea mediului, clasa a II-a: circuitul simplu (baterie, bec, fire); conductori (metalele) și izolatori (plastic, lemn, cauciuc); reguli de siguranță. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-conductori-izolatori', titlu: 'Ce conduce electricitatea? Conductori și izolatori', icon: '🔌', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-conductori-izolatori'] };
export const CAPITOLE = ['Pornim', 'Circuitul', 'Conductori', 'Izolatori', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, m: 22, x, y, bg });
// Circuitul de pe tablă: baterie, fire, bec și un loc liber unde punem obiectul de încercat.
const circuit = (obiect, aprins) => [
  { k: 'bat', e: '🔋', l: 'bateria', x: 110, y: 170, m: 80 },
  { k: 'f1', w: '━━━━', x: 215, y: 170, m: 30, c: '#f59e0b' },
  { k: 'obj', m: 60, ...obiect, x: 312, y: 170 },
  { k: 'f2', w: '━━━━', x: 410, y: 170, m: 30, c: '#f59e0b' },
  { k: 'bec', e: '💡', l: aprins ? 'aprins' : 'stins', x: 514, y: 170, m: 80, ...(aprins ? { lumina: true } : { tai: true }) },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm prin ce materiale trece electricitatea și prin ce nu trece.' },
  { c: 'C', poza: 'gandeste', t: 'De ce au firele electrice o haină de plastic?' },
  { c: 'B', poza: 'arata', t: 'Foarte bună întrebare! Vei afla răspunsul până la sfârșitul lecției. Dar mai întâi, o regulă: nu umblăm niciodată la prize și la fire. Experimentele le facem doar cu o baterie mică și numai împreună cu un adult.', s: { obiecte: [{ k: 'pr', e: '🔌', x: 220, y: 150, m: 90 }, { k: 'x', e: '🚫', x: 220, y: 150, m: 120 }, { k: 'bm', e: '🔋', l: 'baterie mică + un adult', x: 420, y: 150, m: 90 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite un circuit simplu: o baterie, un bec mic și fire. Electricitatea pleacă din baterie, trece prin fire și prin bec, apoi se întoarce în baterie. Becul se aprinde!', s: { obiecte: circuit({ w: '━━━━', c: '#f59e0b', m: 30 }, true) } },
  { c: 'B', poza: 'arata', t: 'Dacă desfacem un fir, drumul se întrerupe și becul se stinge. Electricitatea are nevoie de un drum închis, ca un cerc.', s: { obiecte: circuit({ w: '✂️' }, false) } },
  { c: 'B', q: { text: 'Când se aprinde becul din circuit?', var: ['când drumul e închis', 'când firul e desfăcut'], corect: 'când drumul e închis', bine: 'Bravo! Electricitatea trece doar pe un drum închis.', rau: 'Becul se aprinde doar când drumul electricității este închis, fără întreruperi.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lăsăm un loc liber în circuit și punem acolo, pe rând, diferite obiecte. Dacă becul se aprinde, obiectul lasă electricitatea să treacă.', s: { obiecte: circuit({ w: '?', box: true, bg: '#fef9c3' }, false) } },
  { c: 'B', poza: 'arata', t: 'Becul se aprinde cu un cui, cu o agrafă, cu o lingură de metal sau cu o bucată de folie de aluminiu. Metalele sunt conductori: ele conduc electricitatea.', s: { obiecte: circuit({ e: '🥄' }, true), creta: ['conductori: metalele'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Și apa lasă electricitatea să treacă, la fel și corpul nostru. De aceea nu atingem niciodată aparatele electrice cu mâinile ude.', s: { obiecte: [{ k: 'apa', e: '💧', x: 220, y: 150, m: 90 }, { k: 'mana', e: '✋', x: 404, y: 150, m: 90 }, { k: 'x', e: '🚫', x: 404, y: 150, m: 120 }], creta: [] } },
  { c: 'B', q: { text: 'Cu ce obiect pus în circuit se aprinde becul?', var: ['o lingură de metal', 'o gumă de șters', 'o riglă de lemn'], corect: 'o lingură de metal', bine: 'Corect! Metalul este conductor.', rau: 'Becul se aprinde cu lingura de metal, pentru că metalele conduc electricitatea.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cu o riglă de plastic, o bucată de lemn, o gumă de cauciuc sau o foaie de hârtie, becul rămâne stins. Aceste materiale sunt izolatori: nu lasă electricitatea să treacă.', s: { obiecte: circuit({ e: '📏' }, false), creta: ['izolatori: plastic, lemn, cauciuc, hârtie'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Acum știm de ce firele au o haină de plastic! Înăuntru e metal, care duce electricitatea, iar plasticul de afară ne apără. Mânerele uneltelor electricianului sunt tot din plastic sau din cauciuc.', s: { obiecte: [et('in', 'înăuntru: metal', 312, 120, '#fed7aa'), et('af', 'afară: plastic', 312, 200, '#bbf7d0'), { k: 'ut', e: '🪛', l: 'mâner de plastic', x: 312, y: 300, m: 60 }], creta: [] } },
  { c: 'B', q: { text: 'Din ce este făcută haina firelor electrice?', var: ['din plastic', 'din fier', 'din aluminiu'], corect: 'din plastic', bine: 'Bravo! Plasticul este izolator și ne apără.', rau: 'Haina firelor este din plastic, un izolator care ne apără de electricitate.' } },
  { c: 'B', q: { text: 'Vezi un fir cu haina de plastic ruptă. Ce faci?', var: ['nu-l ating, chem un adult', 'îl repar eu', 'îl ating ușor'], corect: 'nu-l ating, chem un adult', bine: 'Corect! Un fir dezvelit este foarte periculos.', rau: 'Un fir cu haina ruptă nu se atinge. Chemăm imediat un adult.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Metalul conduce electricitatea, iar plasticul ne apără.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: conductorii lasă electricitatea să treacă, izolatorii nu. Și nu umblăm niciodată la prize și la fire!', s: { obiecte: [], card: { titlu: '⭐ Conductori și izolatori', randuri: ['Conductori: metalele (cui, agrafă, lingură).', 'Izolatori: plastic, lemn, cauciuc, hârtie.', 'Nu umblăm la prize și fire; nu atingem aparatele cu mâinile ude.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Metalele sunt conductori. Plasticul, lemnul, cauciucul și hârtia sunt izolatori.' });
  return [
    e('Ce material conduce electricitatea?', 'metalul', ['plasticul', 'lemnul']),
    e('Ce este cauciucul?', 'un izolator', ['un conductor']),
    e('Cu ce obiect se aprinde becul în circuit?', 'o agrafă', ['o foaie de hârtie', 'un dop de plută']),
    e('De ce au firele haină de plastic?', 'ca să ne apere', ['ca să fie grele', 'ca să lumineze']),
    e('Cum atingem aparatele electrice?', 'cu mâinile uscate', ['cu mâinile ude']),
    e('Cu cine facem experimente cu bateria?', 'cu un adult', ['fără niciun adult', 'cu un frate mic']),
  ];
}
