// Educație civică, clasa a III-a: Curajul opus lașității – curajul nu e lipsa fricii, curajul de zi cu zi al
// copiilor, lașitatea (fuga de răspundere, a-i lăsa pe alții să sufere), cum ajutăm un coleg necăjit fără să ne
// batem, nesăbuința (pericolul inutil) și cum crește curajul pas cu pas. Profesor: Bali.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-curajul', titlu: 'Curajul opus lașității', icon: '🦁', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-curajul'] };
export const CAPITOLE = ['Pornim', 'Ce este curajul', 'Lașitatea', 'Curaj sau nesăbuință', 'Regula'];

const ZILNIC = rand([['mana', '✋', 'ridic mâna'], ['adevar', '🗣️', 'spun adevărul'], ['citesc', '📖', 'citesc în fața clasei'], ['nou', '🏊', 'încerc ceva nou']], 170, { m: 76 });
const AJUT = coloanaCuv([['a1', 'Spun ferm: Dă-i mingea înapoi!'], ['a2', 'Stau lângă cel necăjit.'], ['a3', 'Chem un adult.']], 130, { m: 24, bg: '#bbf7d0' }, 80);
const NESABUIT = rand([['garaj', '🏚️', 'sar de pe garaj'], ['gheata', '🧊', 'merg pe gheață subțire'], ['rosu', '🚦', 'trec pe roșu']], 160, { m: 90, bg: '#fecaca' });
const INTREBARI = [
  { k: 'it', w: 'Înainte să fac ceva, mă întreb:', box: true, bg: '#fde68a', m: 24, x: 312, y: 50 },
  ...coloanaCuv([['i1', 'Este bine ce fac?'], ['i2', 'Ajută pe cineva?'], ['i3', 'Pun pe cineva în pericol?']], 130, { m: 24 }, 75),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre curaj. La ce te gândești când auzi cuvântul curaj?', s: { obiecte: [{ k: 'leu', e: '🦁', x: 312, y: 170, m: 150 }] } },
  { c: 'C', poza: 'bucuros', t: 'La pompieri! Și la eroii din povești care se luptă cu balauri!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Și ei sunt curajoși. Dar curajul nu înseamnă să nu-ți fie frică. Înseamnă să-ți fie frică și totuși să faci ce e bine. Pompierul simte și el frică, dar intră să salveze oameni.', s: { obiecte: [{ k: 'pomp', e: '🧑‍🚒', x: 220, y: 160, m: 120 }, { k: 'foc', e: '🚒', x: 420, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Există și curajul de zi cu zi, al copiilor. Să ridici mâna la oră, deși ți-e teamă că greșești. Să spui adevărul când ai greșit. Să citești în fața clasei. Să încerci un sport nou.', s: { obiecte: ZILNIC } },
  { c: 'B', q: { text: 'Care faptă cere curaj?', var: ['să recunosc o greșeală', 'să mă uit la televizor', 'să mănânc o înghețată'], corect: 'să recunosc o greșeală', bine: 'Corect! Când recunoști o greșeală, îți învingi frica de ceartă.', rau: 'Televizorul și înghețata nu cer curaj. Să recunoști o greșeală, da, pentru că îți învingi frica.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Opusul curajului este lașitatea. Lașul fuge de răspundere și îi lasă pe alții să sufere în locul lui. Ascultă: în curte, un băiat mare îi ia mingea lui Dan, cel mai mic din grup. Toți ceilalți se fac că nu văd.', s: { obiecte: [{ k: 'mare', e: '🧑', l: 'băiatul mare', x: 170, y: 150, m: 120 }, { k: 'minge', e: '⚽', x: 312, y: 170, m: 60 }, { k: 'dan', e: '🧒', l: 'Dan', x: 454, y: 170, m: 80 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă mă bag și băiatul cel mare se ia de mine?' },
  { c: 'B', poza: 'arata', t: 'E firesc să te gândești la asta. Curajul nu înseamnă să te bați. Poți spune ferm: Dă-i mingea înapoi! Poți să-l iei pe Dan lângă tine. Poți chema profesorul de serviciu. Toate acestea sunt curaj.', s: { obiecte: AJUT } },
  { c: 'B', q: { text: 'Un coleg este necăjit de alții. Ce faptă curajoasă poți face?', var: ['chem un adult', 'mă prefac că nu văd', 'râd și eu'], corect: 'chem un adult', bine: 'Bravo! Să chemi un adult nu e pârâre, e curaj. Îl aperi pe cel necăjit.', rau: 'Să te prefaci că nu vezi sau să râzi e lașitate. Curajos e cel care cheamă un adult sau spune ferm stop.' } },
  { c: 'B', poza: 'arata', t: 'Lașitate e și să dai vina pe altul ca să scapi de pedeapsă. Cine își recunoaște greșeala arată că e mai puternic decât frica lui.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Atenție, curajul are o soră falsă: nesăbuința. Să sari de pe garaj ca să arăți că nu-ți e frică, să mergi pe gheața subțire a unui lac sau să traversezi pe roșu nu e curaj. E un pericol inutil.', s: { obiecte: NESABUIT } },
  { c: 'B', q: { text: 'Colegii te provoacă să sari peste un pârâu lat și adânc. Ce faci?', var: ['refuz', 'sar ca să mă laud', 'îi provoc și eu'], corect: 'refuz', bine: 'Bravo! Să spui nu unei provocări periculoase cere mult curaj.', rau: 'Saltul peste un pârâu adânc nu e curaj, e nesăbuință. Curajul adevărat e să spui nu.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci uneori e curaj să spui nu, chiar dacă alții râd de tine.' },
  { c: 'B', poza: 'arata', t: 'Exact! Înainte să faci ceva, întreabă-te: Este bine ce fac? Ajută pe cineva? Pun pe cineva în pericol? Dacă e bine și nu e periculos, curajul te ajută să mergi înainte.', s: { obiecte: INTREBARI } },
  { c: 'B', q: { text: 'Ce este nesăbuința?', var: ['un pericol inutil', 'un fel de curaj', 'o faptă bună'], corect: 'un pericol inutil', bine: 'Corect! Nesăbuința pare curaj, dar e doar un pericol fără rost.', rau: 'Nesăbuința nu e curaj: e un pericol inutil, făcut ca să te lauzi.' } },
  { c: 'B', poza: 'arata', t: 'Curajul crește cu antrenament, ca un mușchi. Azi ridici mâna o dată la oră. Mâine citești un rând în fața clasei. Peste o lună, poate prezinți un proiect întreg.', s: { obiecte: [{ k: 'p1', w: 'ridic mâna', box: true, bg: '#dcfce7', m: 20, x: 140, y: 300 }, { k: 'p2', w: 'citesc un rând', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 220 }, { k: 'p3', w: 'prezint un proiect', box: true, bg: '#86efac', m: 20, x: 484, y: 140 }, { k: 'muschi', e: '💪', x: 520, y: 50, m: 60 }] } },
  { c: 'C', poza: 'bucuros', t: 'Mâine o să ridic mâna la matematică, chiar dacă mi-e puțin teamă.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce este curajul adevărat.', s: { obiecte: [], card: { titlu: '⭐ Curajul', randuri: ['Curajul înseamnă să faci binele, deși ți-e frică.', 'Lașitatea înseamnă să fugi de răspundere.', 'Nesăbuința nu e curaj, ci un pericol inutil.', 'Curajul crește pas cu pas.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Curajul înseamnă să faci binele deși ți-e frică. Lașitatea fuge de răspundere, iar nesăbuința e un pericol inutil.' });
  return [
    e('Curajul înseamnă să...', null, 'faci binele, deși ți-e frică', ['nu simți nicio frică', 'te bați']),
    e('Care este opusul curajului?', null, 'lașitatea', ['modestia', 'sinceritatea']),
    e('Să traversezi pe roșu ca să arăți că nu-ți e frică este...', null, 'nesăbuință', ['curaj', 'politețe']),
    e('Cineva necăjește un copil mai mic. Ce faci?', null, 'chem un adult', ['mă uit', 'plec']),
    e('Ai rupt o carte de la bibliotecă. Fapta curajoasă este să...', null, 'recunosc', ['o ascund', 'dau vina pe altul']),
    e('Cum crește curajul?', null, 'pas cu pas', ['dintr-odată', 'niciodată']),
  ];
}
