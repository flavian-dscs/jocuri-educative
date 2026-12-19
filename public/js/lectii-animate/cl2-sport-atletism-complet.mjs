// Educație fizică, clasa a II-a (varianta Completă): atletismul pe larg. Încălzirea, apa, pauzele, oprirea la durere
// sau amețeală; alergarea de rezistență (ritmul în care putem vorbi, alternarea alergare–mers, respirația regulată);
// startul din picioare pe comenzi (poziția la „Pe locuri!” și „Atenție!”, brațul opus piciorului din față, startul
// greșit, simplificat pentru clasă), accelerarea și trecerea liniei în viteză; aruncarea mingii de oină de pe loc
// (poziția laterală, transferul greutății, răsucirea, traiectoria înainte și în sus, măsurarea de la linie);
// capcane și siguranța la aruncare (nimeni în față, aruncăm pe rând, adunăm mingile toți odată); aplicăm: minutele
// de alergare (înmulțire) și progresul la oină, comparat cu propria aruncare. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-atletism-complet', baza: 'cl2-sport-atletism', titlu: 'Atletism: rezistență, viteză și aruncarea la distanță', icon: '🏃', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['2-educatie-fizica-atletism'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 40) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(312 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol) }));
};

const PROBE = rand([['p1', '🫁', 'rezistență'], ['p2', '🏁', 'viteză'], ['p3', '⚾', 'oina']], 160, { m: 100 });
const INCALZ = coloanaCuv([['i1', 'Mers, apoi alergare ușoară'], ['i2', 'Rotiri de brațe și de umeri'], ['i3', 'Câteva genuflexiuni ușoare']], 120, { m: 24 }, 70);
const GRIJA = rand([['apa', '💧', 'apă în pauze'], ['siret', '👟', 'șireturi legate'], ['prof', '🧑‍🏫', 'profesorul']], 150, { m: 90 });
const ALT = rand([['a1', '🏃', 'alerg'], ['m1', '🚶', 'merg'], ['a2', '🏃', 'alerg'], ['m2', '🚶', 'merg']], 130, { m: 80 });
const START = coloanaCuv([['c1', 'Pe locuri! Piciorul din față la linie'], ['c2', 'Atenție! Aplecat, fără mișcare'], ['c3', 'Start! Pornesc cu pași scurți']], 100, { m: 24 }, 75);
const OINA = coloanaCuv([['o1', '1. Lateral, brațul întins înapoi'], ['o2', '2. Greutatea pe piciorul din spate'], ['o3', '3. Mut greutatea în față, mă răsucesc'], ['o4', '4. Brațul trece pe sus, mingea pleacă']], 80, { m: 24 }, 70);
const MASOR = [{ k: 'lin', w: 'linia de aruncare', box: true, bg: '#e0e7ff', m: 22, x: 130, y: 300 }, { k: 'oi', e: '⚾', m: 60, l: 'aici cade mingea', x: 500, y: 290 }, { k: 'rig', e: '📏', m: 70, l: 'măsurăm', x: 312, y: 150 }];
const GRESELI = coloanaCuv([['x1', '❌ pornim în viteză la rezistență'], ['x2', '❌ ne oprim brusc după alergare'], ['x3', '❌ privim în spate, încetinim la sosire'], ['x4', '❌ aruncăm doar din braț'], ['x5', '❌ aruncăm când e cineva în față']], 60, { m: 22, bg: '#fee2e2' }, 70);
const RUNDE = [0, 1, 2].map((i) => et(`r${i}`, '🏃 2 min + 🚶 1 min', 312, 90 + i * 70, '#bbf7d0'));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm pe larg trei probe de atletism: alergarea de rezistență, startul cu alergarea de viteză și aruncarea mingii de oină.', s: { obiecte: PROBE } },
  { c: 'B', poza: 'arata', t: 'Înainte de orice alergare ne încălzim: mers, alergare ușoară, rotiri de brațe și câteva genuflexiuni. Mușchii încălziți lucrează mai bine și ne accidentăm mai greu.', s: { obiecte: INCALZ } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă obosesc tare sau mă doare ceva?' },
  { c: 'B', poza: 'bucuros', t: 'Te oprești și îi spui profesorului, la fel dacă amețești. În pauze bem apă, câte puțin. Alergăm în încălțăminte sport, cu șireturile legate.', s: { obiecte: GRIJA } },
  { c: 'B', q: { text: 'Te doare piciorul în timpul alergării. Ce faci?', var: ['mă opresc și spun', 'alerg mai repede', 'nu spun nimic'], corect: 'mă opresc și spun', bine: 'Corect! Ne oprim și îi spunem profesorului. Nu alergăm cu durere.', rau: 'Când ne doare ceva sau amețim, ne oprim și îi spunem imediat profesorului.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Alergarea de rezistență înseamnă să alergăm mult timp, într-un ritm potrivit. Ritmul e bun dacă putem spune câteva cuvinte în timp ce alergăm.', s: { obiecte: [{ k: 'al', e: '🏃', m: 110, x: 312, y: 120 }, et('def', 'rezistență = alerg mult, într-un ritm potrivit', 312, 280, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'La început alternăm: alergăm puțin, apoi mergem, apoi iar alergăm. De la o oră la alta, alergăm puțin mai mult și mergem mai puțin. Respirăm adânc și regulat.', s: { obiecte: ALT } },
  { c: 'B', poza: 'arata', t: 'Acum, startul din picioare. La comanda pe locuri, ne apropiem de linie cu piciorul din față, fără s-o călcăm. Celălalt picior stă în spate, la o talpă distanță.', s: { obiecte: cu(START, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La comanda atenție, îndoim puțin genunchii și ne aplecăm înainte. Greutatea trece pe piciorul din față, iar brațul opus lui stă înainte. Stăm fără să ne mișcăm și ascultăm.', s: { obiecte: cu(START, 'c2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La start sau la fluier, pornim cu pași scurți și repezi, apoi tot mai lungi. Brațele, îndoite din cot, merg înainte și înapoi, pe lângă corp. Linia de sosire o trecem în viteză.', s: { obiecte: cu(START, 'c3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai piciorul stâng în față, la linie. Ce braț stă înainte?', var: ['dreptul', 'stângul', 'amândouă'], corect: 'dreptul', bine: 'Bravo! Brațul opus piciorului din față stă înainte, ca la mers.', rau: 'Înainte stă brațul opus piciorului din față. Piciorul stâng e în față, deci brațul drept vine înainte.' } },
  { c: 'B', poza: 'arata', t: 'Dacă pornim înainte de semnal, este start greșit. La noi la clasă, profesorul ne cheamă înapoi și repetăm startul. Așa e corect pentru toți.', s: { obiecte: START, creta: ['start greșit = pornesc înainte de semnal'], cretaY: 340 } },
  { c: 'B', poza: 'arata', t: 'Aruncarea mingii de oină de pe loc. Stăm cu umărul opus mâinii de aruncare spre direcția aruncării. Brațul cu mingea e întins înapoi, iar greutatea stă pe piciorul din spate.', s: { obiecte: cu(OINA, ['o1', 'o2'], { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Apoi mutăm greutatea pe piciorul din față și ne răsucim spre direcția aruncării. Brațul trece pe deasupra umărului. Mingea pleacă înainte și în sus, ca spre vârful unui copac aflat departe.', s: { obiecte: cu(OINA, ['o3', 'o4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Distanța se măsoară de la linia de aruncare până unde cade mingea. La clasă, dacă trecem peste linie, aruncarea nu se măsoară și mai încercăm o dată.', s: { obiecte: MASOR } },
  { c: 'B', q: { text: 'De unde se măsoară aruncarea mingii de oină?', var: ['de la linie', 'de la colegi', 'de la poartă'], corect: 'de la linie', bine: 'Corect! Măsurăm de la linia de aruncare până unde a căzut mingea.', rau: 'Măsurăm de la linia de aruncare până unde cade mingea.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Ești la start și auzi comanda pe locuri. Unde pui piciorul din față?', s: { obiecte: cu(START, 'c1', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Lângă linie, dar fără s-o calc. Celălalt picior stă în spate.' },
  { c: 'B', poza: 'bucuros', t: 'Corect! La atenție te apleci puțin și nu te miști până la semnal. La start pornești cu pași scurți și repezi.', s: { obiecte: cu(START, ['c2', 'c3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum aruncarea. Matei aruncă cu mâna dreaptă. Stă cu umărul stâng spre direcția aruncării și cu piciorul stâng în față. Ce face apoi?', s: { obiecte: [{ k: 'mt', e: '🧒', l: 'Matei', m: 100, x: 200, y: 160 }, { k: 'oi', e: '⚾', m: 60, x: 300, y: 100 }, { k: 'dir', e: '➡️', l: 'direcția aruncării', m: 70, x: 450, y: 160 }] } },
  { c: 'C', poza: 'bucuros', t: 'Mută greutatea pe piciorul din față, se răsucește și trece brațul pe sus!' },
  { c: 'B', q: { text: 'Ioana aleargă la rezistență și nu mai poate spune niciun cuvânt. Ce face?', var: ['încetinește', 'aleargă mai repede', 'se culcă pe iarbă'], corect: 'încetinește', bine: 'Bravo! Încetinește sau merge puțin, până respiră mai ușor, apoi aleargă din nou.', rau: 'Dacă nu mai putem vorbi deloc, alergăm prea repede. Ioana încetinește sau merge puțin.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. La rezistență pornim în viteză și obosim după câțiva pași. Iar după alergare ne oprim brusc sau ne culcăm pe iarbă, în loc să mergem încet.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La viteză privim în spate la ceilalți sau încetinim înainte de linia de sosire. La oină aruncăm doar din braț, cu picioarele nemișcate, și mingea cade aproape.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și cea mai importantă: nu aruncăm niciodată dacă e cineva în față. Aruncăm pe rând, la semnal, spre un loc liber. Mingile le adunăm toți odată, după ce au aruncat toți.', s: { obiecte: cu(GRESELI, 'x5', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg a intrat pe teren să-și ia mingea. Ce faci?', var: ['aștept să iasă', 'arunc oricum', 'arunc spre el'], corect: 'aștept să iasă', bine: 'Corect! Aruncăm doar când în față nu e nimeni.', rau: 'Nu aruncăm cât timp e cineva în față. Așteptăm să iasă de pe teren și semnalul profesorului.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La ora de sport, Matei alternează: aleargă două minute, apoi merge un minut. Face asta de trei ori.', s: { obiecte: RUNDE } },
  { c: 'B', q: { text: '3 × 2 = ?', rostit: 'De trei ori câte două minute de alergare. Câte minute aleargă Matei în total?', var: [6, 5, 9], corect: 6, bine: 'Bravo! Trei ori doi fac șase minute de alergare, plus trei minute de mers.', rau: 'Numărăm doar alergarea: de trei ori câte două minute. Trei ori doi fac șase.' } },
  { c: 'B', poza: 'arata', t: 'La oină, fiecare se întrece cu propria aruncare. Luna trecută, Ana a aruncat mingea la doisprezece metri. Azi a ajuns la stegulețul cu numărul cincisprezece. Fiecare steguleț e un metru.', s: { obiecte: [...grupe('st', '🚩', 15, 150, 26), et('luna', 'Luna trecută: 12 m', 312, 280)] } },
  { c: 'B', q: { text: '15 − 12 = ?', rostit: 'Cincisprezece metri minus doisprezece metri. Cu câți metri mai departe a aruncat Ana azi?', var: [3, 27, 2], corect: 3, bine: 'Corect! Trei metri mai departe. Ana se compară cu ea însăși, nu cu colegii. Asta e progresul ei.', rau: 'Scădem: cincisprezece minus doisprezece fac trei. Ana a aruncat cu trei metri mai departe.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile atletismului.', s: { obiecte: [], card: { titlu: '⭐ Atletism, pe larg', randuri: ['Mă încălzesc; la durere mă opresc', 'Rezistență: un ritm în care pot vorbi', 'Start: pe locuri, atenție, start!', 'Oina: cu tot corpul, înainte și în sus', 'Arunc doar când în față nu e nimeni'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne încălzim înainte. La rezistență alergăm într-un ritm în care putem vorbi. La start ascultăm comenzile. Mingea de oină o aruncăm cu tot corpul, doar când în față nu e nimeni.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Înainte de alergare, ne...', null, 'încălzim', ['culcăm', 'oprim']),
    b('Comenzile de start sunt: pe locuri, atenție și...', null, 'start', ['stop', 'pauză']),
    b('⚾ Mingea de oină o aruncăm doar când în față...', 'Mingea de oină o aruncăm doar când în față...', 'nu e nimeni', ['stă un coleg', 'vine cineva']),
    // mediu
    e('La rezistență, ritmul e bun dacă pot...', null, 'spune câteva cuvinte', ['alerga cât mai tare', 'ține respirația'], 'Ritmul e potrivit dacă putem spune câteva cuvinte în timp ce alergăm.'),
    e('Pornesc înainte de semnal. Este un...', null, 'start greșit', ['start bun', 'final']),
    e('Piciorul drept e în față la start. Ce braț stă înainte?', null, 'stângul', ['dreptul', 'niciunul'], 'Înainte stă brațul opus piciorului din față.'),
    // de gândire
    e('📏 Aruncarea la oină se măsoară de la...', 'De unde se măsoară aruncarea la oină?', 'linia de aruncare', ['copac', 'colegi'], 'Măsurăm de la linia de aruncare până unde cade mingea.'),
    e('🏃 Alerg 3 minute și merg 1 minut, de 2 ori. Câte minute alerg?', 'Alerg trei minute și merg un minut, de două ori. Câte minute alerg?', 6, [8, 4], 'Adunăm doar minutele de alergare: trei plus trei.'),
  ];
}
