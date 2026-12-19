// Muzică și mișcare, clasa a II-a (varianta Completă): versul, strofa și refrenul pe un cântec întreg – strofele au
// aceeași melodie și cuvinte noi și povestesc, refrenul revine neschimbat și repetă ideea principală, adesea cu
// cuvinte-joc; forma cântecului (strofă, refren, strofă, refren); numărăm refrenele; inventăm o strofă nouă pe
// aceeași melodie; capcane (cântecul nu începe mereu cu refrenul, versul nu e strofa, refrenul dublat la sfârșit,
// cântece fără refren); aplicăm: împărțim cântecul între soliști și clasă, învățăm întâi refrenul.
// Cântec original: „Trenulețul”, de Noti (trei strofe și un refren). Varianta De bază: cl2-muzica-strofa-refren.
// Profesor: Noti.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-strofa-refren-complet', baza: 'cl2-muzica-strofa-refren', titlu: 'Strofa, refrenul și forma cântecului', icon: '🚂', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-strofa-refren'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const STROFA = '#fde68a';
const REFREN = '#bfdbfe';
const VERDE = '#bbf7d0';

const v = (k, w, bg) => ({ k, w, box: true, bg, m: 24, x: 370, y: 0 });
const et = (k, w, y, bg) => ({ k, w, box: true, bg, m: 16, x: 80, y });
// Așază versurile de sus în jos, de la y, la distanța dy.
const aseaza = (lista, y, dy = 56, m) => lista.map((o, i) => ({ ...o, y: y + i * dy, ...(m ? { m } : {}) }));

const S1 = [v('s1a', 'Pleacă trenul de la gară,', STROFA), v('s1b', 'Fluieră-n lumina clară.', STROFA)];
const S2 = [v('s2a', 'Trece podul peste râu,', STROFA), v('s2b', 'Pe lângă un lan de grâu.', STROFA)];
const S3 = [v('s3a', 'Seara intră în depou,', STROFA), v('s3b', 'Mâine pleacă iar, din nou.', STROFA)];
const S4 = [v('s4a', 'Urcă trenul pe la munte,', VERDE), v('s4b', 'Peste brazi și peste punte.', VERDE)];
const R = [v('ra', 'Ciu-ciu-ciu și tu-tu-tu,', REFREN), v('rb', 'Vine trenul, hai și tu!', REFREN)];
// O strofă (sau refrenul) cu eticheta ei, așezată de la y.
const bloc = (eticheta, versuri, y, bg, m) => [et(`e${versuri[0].k}`, eticheta, y + 28, bg), ...aseaza(versuri, y, 56, m)];

// Forma cântecului: cartonașe colorate, unul după altul (S = strofă, R = refren).
const forma = (sir, y = 200, alt = {}) => sir.map((w, i) => ({ k: `f${i}`, w, box: true, m: 30, bg: w.startsWith('R') ? REFREN : w === '?' ? '#ffffff' : STROFA, x: Math.round((624 * (i + 1)) / (sir.length + 1)), y, ...alt }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja ce sunt versul, strofa și refrenul. Azi aflăm cum se așază ele într-un cântec întreg, ca vagoanele unui tren!', s: { obiecte: rand([['loc', '🚂'], ['vag1', '🚃'], ['vag2', '🚃'], ['vag3', '🚃']], 150, { m: 80 }), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Un cântec seamănă cu un tren?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Fiecare strofă e ca un vagon cu alți călători, adică alte cuvinte. Refrenul e ca fluierul trenului: se aude la fel de fiecare dată.', s: { obiecte: [...rand([['loc', '🚂', 'refrenul: fluierul'], ['vag1', '🚃', 'strofa 1'], ['vag2', '🚃', 'strofa 2'], ['vag3', '🚃', 'strofa 3']], 150, { m: 80 })] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Am scris un cântec nou, Trenulețul. Prima strofă: Pleacă trenul de la gară, fluieră-n lumina clară. Fiecare rând e un vers.', s: { obiecte: [{ k: 'loc', e: '🚂', m: 70, x: 312, y: 70 }, ...bloc('Strofa 1', S1, 190, STROFA)] } },
  { c: 'B', q: { text: 'Câte versuri are prima strofă a Trenulețului?', var: ['două', 'unul', 'patru'], corect: 'două', bine: 'Corect! Două rânduri, adică două versuri. Împreună formează o strofă.', rau: 'Numără rândurile: pleacă trenul de la gară, apoi fluieră-n lumina clară. Sunt două versuri.' } },
  { c: 'B', poza: 'arata', t: 'Urmează refrenul: Ciu-ciu-ciu și tu-tu-tu, vine trenul, hai și tu! Cuvintele ciu-ciu și tu-tu imită trenul. Multe refrene au astfel de cuvinte-joc, ușor de ținut minte.', s: { obiecte: [...bloc('Strofa 1', S1, 70, STROFA), ...bloc('Refren', R, 230, REFREN)] } },
  { c: 'B', poza: 'arata', t: 'A doua strofă: Trece podul peste râu, pe lângă un lan de grâu. Cuvintele sunt noi, dar melodia e aceeași ca la prima strofă.', s: { obiecte: [...bloc('Strofa 2', S2, 70, STROFA), ...bloc('Refren', R, 230, REFREN)] } },
  { c: 'B', poza: 'arata', t: 'Și a treia: Seara intră în depou, mâine pleacă iar, din nou. Depoul e locul unde se odihnesc trenurile peste noapte.', s: { obiecte: [...bloc('Strofa 3', S3, 70, STROFA), ...bloc('Refren', R, 230, REFREN)] } },
  { c: 'B', q: { text: 'Ce au la fel cele trei strofe ale Trenulețului?', var: ['melodia', 'cuvintele', 'nimic'], corect: 'melodia', bine: 'Bravo! Toate strofele se cântă pe aceeași melodie, doar cuvintele se schimbă.', rau: 'Cuvintele strofelor sunt diferite, dar melodia lor e aceeași. Așa le cântăm pe toate la fel de ușor.' } },
  { c: 'B', poza: 'arata', t: 'Strofele povestesc: de unde pleacă trenul, pe unde trece, unde se odihnește. Refrenul nu povestește nimic nou. El repetă ideea principală a cântecului: vine trenul!', s: { obiecte: [...coloanaCuv([['i1', 'Strofele: povestesc ceva nou'], ['i2', 'Refrenul: repetă ideea principală']], 130, { m: 26 }, 110)].map((o, i) => ({ ...o, bg: i ? REFREN : STROFA })) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum desenăm planul cântecului. Strofele primesc cartonașe galbene, iar refrenul cartonașe albastre. Ce vine după a doua strofă?', s: { obiecte: forma(['S1', 'R', 'S2', '?']) } },
  { c: 'C', poza: 'bucuros', t: 'Refrenul! Apoi a treia strofă și iar refrenul.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Strofă, refren, strofă, refren, strofă, refren. Galben, albastru, de trei ori. Acesta este planul, adică forma cântecului.', s: { obiecte: forma(['S1', 'R', 'S2', 'R', 'S3', 'R']) } },
  { c: 'B', q: { text: 'Trenulețul are trei strofe și refren după fiecare. De câte ori cântăm refrenul?', var: ['de trei ori', 'o dată', 'de două ori'], corect: 'de trei ori', bine: 'Corect! Câte un refren după fiecare strofă: trei strofe, trei refrene.', rau: 'Refrenul vine după fiecare strofă. Trei strofe, deci îl cântăm de trei ori.' } },
  { c: 'C', poza: 'gandeste', t: 'Pot să inventez și eu o strofă? Urcă trenul pe la munte, peste brazi și peste punte!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai făcut o strofă adevărată: două versuri, cuvinte noi, aceeași melodie. O punem după a treia strofă. Iar după ea vine, desigur, refrenul.', s: { obiecte: [...bloc('Strofa 4', S4, 70, VERDE), ...bloc('Refren', R, 230, REFREN)] } },
  { c: 'B', q: { text: 'Cu strofa nouă, cântecul are patru strofe. De câte ori cântăm acum refrenul?', var: ['de patru ori', 'de trei ori', 'o dată'], corect: 'de patru ori', bine: 'Bravo! O strofă în plus aduce și un refren în plus.', rau: 'Refrenul vine după fiecare strofă. Patru strofe, deci de patru ori.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cântecul nu începe mereu cu refrenul. Trenulețul începe cu o strofă. Refrenul îl recunoști când îl auzi a doua oară, neschimbat.', s: { obiecte: cu(forma(['S1', 'R', 'S2', 'R', 'S3', 'R']), 'f0', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un vers e un singur rând, nu toată strofa. Pleacă trenul de la gară este un vers. Împreună cu versul următor, formează o strofă.', s: { obiecte: cu(bloc('Strofa 1', S1, 150, STROFA), 's1a', { lumina: true }) } },
  { c: 'B', q: { text: 'Pleacă trenul de la gară. Ce este acest rând?', var: ['un vers', 'o strofă', 'refrenul'], corect: 'un vers', bine: 'Corect! E un singur rând, deci un vers. Strofa are două versuri.', rau: 'Un rând singur este un vers. Strofa este grupul de versuri.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: uneori, la sfârșit, refrenul se cântă de două ori, ca să se încheie frumos. Atunci numărăm cu atenție, cartonaș cu cartonaș!', s: { obiecte: forma(['S1', 'R', 'S2', 'R', 'S3', 'R', 'R'], 200, { m: 28 }), creta: ['3 strofe', 'refrenul: 1 + 1 + 2 = 4'], cretaY: 290 } },
  { c: 'B', q: { text: 'Trei strofe, iar la sfârșit refrenul se cântă de două ori. De câte ori se aude refrenul?', var: ['de patru ori', 'de trei ori', 'de șase ori'], corect: 'de patru ori', bine: 'Corect! Câte o dată după primele două strofe, apoi de două ori la sfârșit: patru.', rau: 'Numără cartonașele albastre: unul, încă unul, apoi două la sfârșit. Sunt patru.' } },
  { c: 'B', poza: 'arata', t: 'Și ține minte: unele cântece nu au refren deloc, au doar strofe. Dacă nicio parte nu revine la fel, cântecul n-are refren.', s: { obiecte: forma(['S1', 'S2', 'S3']), creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum cântăm Trenulețul toată clasa. Câte un solist cântă fiecare strofă. La refren cântă toată clasa, iar brațele fac roțile trenului.', s: { obiecte: rand([['sol1', '🎤', 'strofa 1'], ['sol2', '🎤', 'strofa 2'], ['sol3', '🎤', 'strofa 3'], ['cor', '🧑‍🤝‍🧑', 'refren: toți']], 160, { m: 80 }) } },
  { c: 'C', poza: 'bucuros', t: 'La strofe ascult solistul, iar la refren mă ridic și fac roțile: ciu-ciu-ciu!' },
  { c: 'B', q: { text: 'Solistul a terminat a doua strofă. Ce urmează?', var: ['refrenul, cu toată clasa', 'a treia strofă', 'sfârșitul cântecului'], corect: 'refrenul, cu toată clasa', bine: 'Bravo! După fiecare strofă vine refrenul, cântat de toți.', rau: 'Planul e strofă, refren, strofă, refren. După a doua strofă vine refrenul, cântat de toată clasa.' } },
  { c: 'B', poza: 'arata', t: 'Un sfat pentru acasă: când înveți un cântec nou, începe cu refrenul. Îl auzi de mai multe ori și îl ții minte primul. Apoi înveți strofele, una câte una.', s: { obiecte: [...bloc('Refren', R, 100, REFREN), { k: 'stea', e: '⭐', m: 60, x: 312, y: 290 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum e construit un cântec.', s: { obiecte: [], card: { titlu: '⭐ Forma cântecului', randuri: ['Versul: un rând din cântec', 'Strofa: câteva versuri, cu cuvinte noi', 'Strofele au aceeași melodie', 'Refrenul revine la fel după strofe', 'Strofă, refren, strofă, refren'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Versul e un rând. Strofa e un grup de versuri cu cuvinte noi, pe aceeași melodie. Refrenul revine la fel după strofe.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Un rând dintr-un cântec se numește...', null, 'vers', ['strofă', 'refren'], 'Un rând este un vers. Mai multe versuri fac o strofă.'),
    b('Partea care revine la fel după fiecare strofă este...', null, 'refrenul', ['strofa', 'titlul'], 'Refrenul are mereu aceleași cuvinte și aceeași melodie.'),
    b('Strofele unui cântec au...', null, 'aceeași melodie', ['aceleași cuvinte', 'alt titlu'], 'Cuvintele strofelor se schimbă, melodia rămâne.'),
    // mediu
    e('🚂 Ciu-ciu-ciu și tu-tu-tu se cântă după fiecare strofă. Este...', 'Versul ciu-ciu-ciu și tu-tu-tu se cântă după fiecare strofă. Ce este?', 'refrenul', ['o strofă', 'titlul'], 'Ce revine neschimbat după fiecare strofă este refrenul.'),
    e('Un cântec are patru strofe, cu refren după fiecare. Refrenul se cântă...', null, 'de patru ori', ['de două ori', 'o dată'], 'Câte un refren după fiecare strofă.'),
    e('Ce urmează? Strofă, refren, strofă...', null, 'refren', ['strofă', 'titlu'], 'Forma cântecului: strofă, refren, strofă, refren.'),
    // de gândire
    e('Două strofe, iar la sfârșit refrenul se cântă de două ori. De câte ori se aude refrenul?', null, 'de trei ori', ['de două ori', 'de patru ori'], 'Numără: un refren după prima strofă, apoi încă două la sfârșit.'),
    e('Vrei să înveți repede un cântec nou. Începi cu...', null, 'refrenul', ['ultima strofă', 'titlul'], 'Refrenul se aude de mai multe ori, așa că îl ții minte primul.'),
  ];
}
