// Comunicare în limba română, clasa a II-a: Simboluri, semne și coduri – ce este un cod (o înțelegere: un semn
// sau o culoare înseamnă ceva); codul culorilor la semaforul pentru pietoni și la coșurile de reciclare (galben:
// plastic și metal, albastru: hârtie și carton, verde: sticlă); semne de circulație simple (trecerea de pietoni,
// STOP); un cod secret cu simboluri și cheia lui. Continuă lecția din clasa I (cl1-simboluri). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-simboluri-coduri', titlu: 'Simboluri, semne și coduri', icon: '🚦', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-romana-simboluri-si-coduri'] };
export const CAPITOLE = ['Pornim', 'Codul culorilor', 'Semne pe stradă', 'Codul secret', 'Regula'];

const panou = (k, w, bg, l, x, y = 150, m = 34) => ({ k, w, box: true, bg, c: '#fff', m, x, y, l });
const SEMAFOR = [
  { k: 'sem', e: '🚦', x: 312, y: 80, m: 90 },
  panou('rosu', '🧍 STAI', '#dc2626', 'roșu', 200, 250),
  panou('verde', '🚶 TRECI', '#16a34a', 'verde', 424, 250),
];
const COSURI = [
  panou('cg', 'PLASTIC, METAL', '#ca8a04', 'galben', 110, 170, 20),
  panou('ca', 'HÂRTIE', '#2563eb', 'albastru', 312, 170, 20),
  panou('cv', 'STICLĂ', '#16a34a', 'verde', 514, 170, 20),
  { k: 'cos', e: '♻️', x: 312, y: 60, m: 60 },
];
// cheia codului secret: fiecare simbol ține locul unei litere
const CHEIE = [
  { k: 'ct', w: 'Cheia codului', x: 312, y: 35, m: 26, c: '#fde68a' },
  ...[['★', 'A'], ['●', 'M'], ['▲', 'R'], ['◆', 'E'], ['♥', 'S']].map(([s, l], i) => ({ k: `ch${i}`, w: `${s} = ${l}`, box: true, m: 24, x: 72 + i * 120, y: 95 })),
];
const mesaj = (k, w, y, alt = {}) => ({ k, w, box: true, bg: '#bfdbfe', m: 40, x: 312, y, ...alt });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja multe semne din oraș. Azi aflăm că și culorile pot fi un cod. Și scriem chiar un mesaj secret!' },
  { c: 'C', poza: 'bucuros', t: 'Un mesaj secret? Vreau să-l descifrez!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un cod este o înțelegere: un semn sau o culoare înseamnă ceva anume. Toți cunosc codul, așa că toți înțeleg mesajul. Cel mai cunoscut cod de culori este semaforul.', s: { obiecte: SEMAFOR } },
  { c: 'B', poza: 'arata', t: 'La semaforul pentru pietoni, roșu înseamnă: stai! Verde înseamnă: poți traversa. Dar și la verde, te uiți mai întâi în stânga și în dreapta.', s: { obiecte: SEMAFOR.map((o) => (o.k === 'verde' ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Semaforul pentru pietoni arată roșu. Ce faci?', rostit: null, var: ['aștept pe trotuar', 'traversez în fugă', 'traversez încet'], corect: 'aștept pe trotuar', bine: 'Bravo! La roșu, pietonii așteaptă pe trotuar.', rau: 'Roșu înseamnă stai. Așteptăm pe trotuar până se face verde.' }, s: { obiecte: SEMAFOR.map((o) => (o.k === 'rosu' ? { ...o, lumina: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Și coșurile de reciclare au un cod de culori. În cel galben punem plastic și metal. În cel albastru, hârtie și carton. În cel verde, sticlă.', s: { obiecte: COSURI } },
  { c: 'B', q: { text: 'În ce coș punem un borcan gol, de sticlă?', rostit: null, var: ['verde', 'galben', 'albastru'], corect: 'verde', bine: 'Corect! Sticla merge în coșul verde.', rau: 'Codul culorilor spune: sticla merge în coșul verde.' }, s: { obiecte: [...COSURI, { k: 'obj', e: '🫙', x: 312, y: 320, m: 70 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe stradă, semnele de circulație ne vorbesc fără cuvinte. Semnul albastru cu un pieton ne arată trecerea de pietoni. Acolo traversăm strada.', s: { obiecte: [panou('tp', '🚶', '#2563eb', 'trecere de pietoni', 200, 150, 80), { k: 'zebra', w: '▮▮▮▮▮', x: 424, y: 150, m: 60, c: '#fff' }] } },
  { c: 'B', poza: 'arata', t: 'Semnul roșu, cu opt laturi, pe care scrie STOP, le cere șoferilor să oprească de tot mașina.', s: { obiecte: [{ k: 'stop', e: '🛑', l: 'STOP', x: 312, y: 150, m: 140 }] } },
  { c: 'B', q: { text: 'Unde traversăm strada?', rostit: null, var: ['pe trecerea de pietoni', 'printre mașini', 'pe unde vrem'], corect: 'pe trecerea de pietoni', bine: 'Bravo! Trecerea de pietoni este locul sigur pentru traversare.', rau: 'Traversăm doar pe trecerea de pietoni, unde ne arată semnul albastru.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, codul secret! Fiecare simbol ține locul unei litere. Aceasta este cheia codului. Fără cheie, nimeni nu poate citi mesajul.', s: { obiecte: CHEIE } },
  { c: 'B', poza: 'arata', t: 'Să descifrăm! Cercul ține locul literei M, steaua al literei A, triunghiul al literei R, iar rombul al literei E. Cuvântul este: mare!', s: { obiecte: [...CHEIE, mesaj('cod', '● ★ ▲ ◆', 220), mesaj('dez', 'M A R E', 320, { bg: '#fde68a', lumina: true })] } },
  { c: 'B', q: { text: 'Ce cuvânt este scris? ♥ ★ ▲ ◆', rostit: 'Folosește cheia de pe tablă. Ce cuvânt este scris cu inimă, stea, triunghi și romb?', var: ['sare', 'mare', 'mere'], corect: 'sare', bine: 'Bravo! Inima este S, steaua A, triunghiul R, rombul E: sare.', rau: 'Inima ține locul literei S, steaua al literei A, triunghiul al literei R, rombul al literei E. Cuvântul este sare.' }, s: { obiecte: [...CHEIE, mesaj('cod', '♥ ★ ▲ ◆', 240)] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să-i scriu un mesaj secret unui prieten și să-i dau cheia!' },
  { c: 'B', poza: 'bucuros', t: 'Da! Numai cine are cheia codului poate citi mesajul.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: semnele, culorile și simbolurile ne transmit mesaje, dacă știm codul.', s: { obiecte: [], card: { titlu: '⭐ Semne și coduri', randuri: ['Un cod: un semn sau o culoare înseamnă ceva.', 'Semaforul pentru pietoni: roșu – stai, verde – treci.', 'Codul secret se citește cu ajutorul cheii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te ce înseamnă fiecare culoare sau semn.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce înseamnă verde la semaforul pentru pietoni?', null, 'poți traversa', ['stai pe loc', 'fugi acasă'], 'Și la verde, te uiți în stânga și în dreapta.'),
    e('În ce coș punem ziarele vechi?', null, 'albastru', ['verde', 'galben'], 'Hârtia și cartonul merg în coșul albastru.'),
    e('În ce coș punem o sticlă goală de suc, din plastic?', null, 'galben', ['albastru', 'verde'], 'Plasticul și metalul merg în coșul galben.'),
    e('Ce scrie pe semnul roșu cu opt laturi?', null, 'STOP', ['START', 'PARCARE']),
    e('Cheia: ● = M, ★ = A. Ce cuvânt este scris? ● ★ ● ★', 'Cercul este litera M, iar steaua este litera A. Ce cuvânt este scris cu cerc, stea, cerc, stea?', 'mama', ['tata', 'apa'], 'Pune litera în locul fiecărui simbol.'),
    e('Ce ne trebuie ca să citim un mesaj secret?', null, 'cheia codului', ['o lupă', 'un creion']),
  ];
}
