// Muzică și mișcare, clasa a II-a (varianta Completă): dirijatul intuitiv – semnul de atenție, semnul de respirație
// (mâna urcă puțin, corul ia aer), pornirea pe timpul unu, oprirea; timpii se adună în măsuri, primul timp e mai
// apăsat; măsura de doi timpi (jos, sus – marșul, „Melc, melc, codobelc”, cântec popular) și măsura de trei timpi
// (jos, spre dreapta, sus – valsul, vers original „Leagănă, leagănă”); capcane (mâna bate silabele în loc de timpi,
// timpi inegali, privirea în jos, „încet” față de „rar”); aplicăm: mâna dreaptă bate timpii, stânga arată tare
// sau încet; viteza mâinii dă viteza cântecului. Fără notație muzicală. Varianta De bază: cl2-muzica-dirijatul. Profesor: Noti.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-dirijatul-complet', baza: 'cl2-muzica-dirijatul', titlu: 'Dirijăm în doi și în trei timpi', icon: '🙌', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-dirijatul-intuitiv'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ALB = '#bfdbfe';
const VERDE = '#bbf7d0';
const GALBEN = '#fde68a';
const ROZ = '#fecdd3';

const mana = (e, w, bg) => [{ k: 'mana', e, x: 170, y: 190, m: 120 }, { k: 'sens', w, box: true, bg, m: 26, x: 430, y: 190 }];
// Timpii, ca niște cartonașe numerotate; primul timp din fiecare măsură e colorat (mai apăsat).
const timpi = (sir, y = 110, pref = 't') => sir.map((n, i) => ({ k: `${pref}${i}`, w: String(n), box: true, m: 34, bg: n === 1 ? GALBEN : '#ffffff', x: Math.round((624 * (i + 1)) / (sir.length + 1)), y }));
// Drumul mâinii: un punct pentru fiecare timp, cu săgeata mișcării.
const DOI = [
  { k: 'd1', w: '1 ⬇️ jos', box: true, bg: GALBEN, m: 28, x: 312, y: 300 },
  { k: 'd2', w: '2 ⬆️ sus', box: true, bg: '#ffffff', m: 28, x: 312, y: 90 },
  { k: 'man', e: '✋', m: 70, x: 140, y: 195 },
];
const TREI = [
  { k: 'd1', w: '1 ⬇️ jos', box: true, bg: GALBEN, m: 28, x: 250, y: 300 },
  { k: 'd2', w: '2 ➡️ spre dreapta', box: true, bg: '#ffffff', m: 28, x: 440, y: 200 },
  { k: 'd3', w: '3 ⬆️ sus', box: true, bg: '#ffffff', m: 28, x: 250, y: 90 },
  { k: 'man', e: '✋', m: 70, x: 90, y: 195 },
];
// „Melc, melc, codobelc” (popular): patru timpi, adică două măsuri de doi timpi.
const MELC = [
  ...[['m1', 'Melc'], ['m2', 'melc'], ['m3', 'co-do'], ['m4', 'belc']].map(([k, w], i) => ({ k, w, box: true, m: 30, bg: i % 2 ? '#ffffff' : GALBEN, x: Math.round((624 * (i + 1)) / 5), y: 150, l: i % 2 ? '2: sus' : '1: jos' })),
  { k: 'melc', e: '🐌', m: 60, x: 312, y: 290 },
];
// „Leagănă, leagănă, frunză de tei” (vers original): patru măsuri de câte trei timpi.
const LEAGAN = [
  ...[['l1', 'Lea-gă-nă,'], ['l2', 'lea-gă-nă,'], ['l3', 'frun-ză de'], ['l4', 'tei']].map(([k, w], i) => ({ k, w, box: true, m: 26, bg: ALB, x: Math.round((624 * (i + 1)) / 5), y: 150, l: '1 2 3' })),
  { k: 'frunza', e: '🍃', m: 60, x: 312, y: 290 },
];
const MAINI = coloanaCuv([['g1', 'Mâna dreaptă: bate timpii'], ['g2', 'Mâna stângă: tare sau încet']], 130, { m: 26 }, 100);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja semnele de pornire și de oprire ale dirijorului. Azi învățăm să batem timpii cu mâna, ca un dirijor adevărat: în doi și în trei timpi.', s: { obiecte: [{ k: 'mana', e: '🙌', x: 312, y: 110, m: 110 }, { k: 'sens', e: '🎼', x: 312, y: 280, m: 80 }] } },
  { c: 'C', poza: 'gandeste', t: 'Adică mâna dirijorului nu se mișcă la întâmplare?' },
  { c: 'B', poza: 'bucuros', t: 'Deloc! Mâna lui desenează în aer un drum care se repetă mereu la fel. Din acest drum, corul știe unde e fiecare timp și cât de repede cântăm.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Să ne amintim. Semnul de atenție: ridici mâinile în fața pieptului și privești corul. Toți stau drept și nimeni nu mai vorbește.', s: { obiecte: mana('🙌', 'Atenție: mâinile sus', ALB) } },
  { c: 'B', poza: 'arata', t: 'Acum un semn nou: semnul de respirație. Chiar înainte de pornire, mâna face o mică mișcare în sus. Pe această mișcare, tot corul ia aer deodată.', s: { obiecte: mana('✋', 'Mâna urcă puțin: luăm aer', GALBEN) } },
  { c: 'B', poza: 'arata', t: 'Apoi mâna coboară hotărât, pe primul timp, și toți încep deodată. Respirația și pornirea merg împreună: fără aer, nu poți porni frumos.', s: { obiecte: mana('👇', 'Mâna coboară: pornim', VERDE) } },
  { c: 'B', q: { text: 'Mâna dirijorului urcă puțin, chiar înainte de pornire. Ce face corul?', var: ['ia aer', 'începe să cânte', 'se așază'], corect: 'ia aer', bine: 'Corect! Este semnul de respirație. Pe coborâre, toți pornesc deodată.', rau: 'Mica mișcare în sus este semnul de respirație: corul ia aer. Cântecul pornește abia când mâna coboară.' } },
  { c: 'B', poza: 'arata', t: 'Oprirea o știi: un mic cerc cu mâna, apoi palma se strânge. Corul se oprește pe loc, toți odată, și rămâne nemișcat până când mâinile coboară.', s: { obiecte: mana('✊', 'Palma se strânge: ne oprim', ROZ) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Muzica are timpi egali, ca pașii tăi. Timpii se adună în grupe mici, care se repetă. O astfel de grupă se numește măsură. Primul timp din fiecare măsură e mai apăsat.', s: { obiecte: [...timpi([1, 2, 1, 2, 1, 2]), { k: 'eti', w: 'măsura de doi timpi: 1, 2', box: true, bg: GALBEN, m: 26, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'În măsura de doi timpi numărăm: unu, doi; unu, doi. O auzi la marș: stâng, drept. Mâna dirijorului coboară pe unu și urcă pe doi.', s: { obiecte: DOI } },
  { c: 'B', q: { text: 'În măsura de doi timpi, unde merge mâna pe timpul unu?', var: ['jos', 'sus', 'spre dreapta'], corect: 'jos', bine: 'Corect! Timpul unu cade mereu jos. Pe timpul doi, mâna urcă.', rau: 'Pe timpul unu, cel apăsat, mâna coboară. Pe doi, urcă la loc.' } },
  { c: 'B', poza: 'arata', t: 'Încercăm pe Melc, melc, codobelc, un cântec popular pe care îl știi. Melc, melc: jos, sus. Co-do-belc: jos, sus. Sunt patru timpi, adică două măsuri.', s: { obiecte: MELC } },
  { c: 'C', poza: 'gandeste', t: 'Am încercat: jos, sus, jos, sus. Dar la co-do am coborât mâna de două ori!' },
  { c: 'B', poza: 'arata', t: 'Asta e o greșeală des întâlnită. Co-do sunt două silabe scurte care încap într-un singur timp. Mâna bate timpii, nu silabele, așa că pe co-do coboară o singură dată.', s: { obiecte: cu(MELC, ['m3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe silabele co-do, de câte ori coboară mâna?', var: ['o dată', 'de două ori'], corect: 'o dată', bine: 'Bravo! Două silabe scurte încap într-un timp, deci mâna coboară o dată.', rau: 'Mâna bate timpii, nu silabele. Co-do e un singur timp, deci mâna coboară o singură dată.' } },
  { c: 'B', poza: 'arata', t: 'Acum măsura de trei timpi: unu, doi, trei. O auzi la vals, un dans legănat. Dacă dirijezi cu mâna dreaptă, mâna coboară pe unu, merge spre dreapta pe doi și urcă pe trei. Desenezi un triunghi în aer.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Încercăm pe un vers legănat, inventat de mine: Leagănă, leagănă, frunză de tei. Fiecare grupă de trei silabe este o măsură. Pe silaba lea, mâna coboară. Pe tei, mâna face tot drumul, iar sunetul ține trei timpi.', s: { obiecte: LEAGAN } },
  { c: 'B', q: { text: 'În măsura de trei timpi, ce drum face mâna?', var: ['jos, dreapta, sus', 'jos, sus', 'sus, jos, sus'], corect: 'jos, dreapta, sus', bine: 'Corect! Jos pe unu, spre dreapta pe doi, sus pe trei: un triunghi.', rau: 'În trei timpi mâna desenează un triunghi: jos pe unu, spre dreapta pe doi, sus pe trei.' }, s: { obiecte: TREI } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: mâna se grăbește sau încetinește la întâmplare. Timpii trebuie să rămână egali, altfel corul nu mai știe după cine să meargă. Numără în gând și mișcă mâna liniștit.', s: { obiecte: [{ k: 'k1', w: 'Timpi egali', box: true, bg: VERDE, m: 30, x: 312, y: 120 }, { k: 'k2', w: 'Privirea spre cor', box: true, bg: VERDE, m: 30, x: 312, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: dirijorul se uită în jos, la mâinile lui. Dar corul trebuie să-i vadă privirea! Dirijorul privește mereu copiii, iar ei îl privesc pe el.' },
  { c: 'C', poza: 'gandeste', t: 'Am dirijat foarte repede, iar colegii n-au mai prins cuvintele.' },
  { c: 'B', poza: 'arata', t: 'Viteza o alege dirijorul. Când mâna bate timpii rar, corul cântă rar. Când îi bate repede, corul cântă repede. Atenție la cuvinte: încet înseamnă cu voce mică, iar rar înseamnă fără grabă.', s: { obiecte: [{ k: 'k1', w: 'rar sau repede: viteza', box: true, bg: ALB, m: 28, x: 312, y: 120 }, { k: 'k2', w: 'tare sau încet: vocea', box: true, bg: GALBEN, m: 28, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Mâna dirijorului bate timpii tot mai repede. Ce face corul?', var: ['cântă mai repede', 'cântă mai rar', 'se oprește'], corect: 'cântă mai repede', bine: 'Corect! Viteza mâinii este viteza cântecului.', rau: 'Când mâna bate timpii mai repede, corul cântă mai repede. Mâna care bate rar cere un cântec mai rar.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum dirijezi tu, cu ambele mâini. Mâna dreaptă bate timpii. Mâna stângă arată cât de tare cântăm: palma în sus care urcă cere mai tare, palma în jos care coboară cere mai încet.', s: { obiecte: MAINI } },
  { c: 'B', poza: 'arata', t: 'Planul: dirijezi Melc, melc, codobelc în doi timpi. Prima dată tare, cu mișcări mari. A doua oară încet, ca un ecou, cu mișcări mici. La sfârșit, strângi palma.', s: { obiecte: MELC } },
  { c: 'C', poza: 'bucuros', t: 'Mâna mea a coborât și a urcat, iar colegii au cântat după ea! La ecou, am făcut mișcări mici și toți au cântat încet.' },
  { c: 'B', q: { text: 'Dirijezi Leagănă, leagănă cu mișcări mici și rare. Cum cântă corul?', var: ['încet și rar', 'tare și repede', 'tare și rar'], corect: 'încet și rar', bine: 'Bravo! Mișcările mici cer voce încetă, iar mâna care bate rar cere un cântec fără grabă.', rau: 'Mișcările mici înseamnă încet, iar timpii bătuți rar înseamnă rar. Deci corul cântă încet și rar.' }, s: { obiecte: LEAGAN } },
  { c: 'B', q: { text: 'Un marș se dirijează în...', var: ['doi timpi', 'trei timpi'], corect: 'doi timpi', bine: 'Corect! Marșul are doi timpi, ca pașii: stâng, drept.', rau: 'La marș pășim stâng, drept, stâng, drept. Deci îl dirijăm în doi timpi. Valsul are trei.' }, s: { obiecte: DOI } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce spune mâna dirijorului.', s: { obiecte: [], card: { titlu: '⭐ Dirijăm cântecul', randuri: ['Mâna urcă puțin: luăm aer. Coboară: pornim', 'Palma se strânge: ne oprim toți odată', 'Doi timpi: jos, sus', 'Trei timpi: jos, spre dreapta, sus', 'Mișcări mari: tare. Mișcări mici: încet'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Doi timpi: jos, sus. Trei timpi: jos, spre dreapta, sus. Mâna bate timpii, nu silabele. Viteza mâinii este viteza cântecului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Mâna urcă puțin chiar înainte de pornire. Corul...', null, 'ia aer', ['se oprește', 'pleacă'], 'Este semnul de respirație.'),
    b('O grupă de timpi care se repetă se numește...', null, 'măsură', ['refren', 'strofă'], 'Timpii se adună în măsuri: unu, doi sau unu, doi, trei.'),
    b('În măsura de doi timpi, pe timpul unu, mâna merge...', null, 'jos', ['sus', 'spre dreapta'], 'Timpul unu cade mereu jos.'),
    // mediu
    e('Dirijezi cu mâna dreaptă, în trei timpi. Pe timpul doi, mâna merge...', null, 'spre dreapta', ['jos', 'sus'], 'Trei timpi: jos, spre dreapta, sus.'),
    e('Un marș se dirijează în...', null, 'doi timpi', ['trei timpi', 'cinci timpi'], 'La marș pășim: stâng, drept.'),
    e('Mâna bate timpii mai rar. Corul cântă...', null, 'mai rar', ['mai tare', 'mai repede'], 'Viteza mâinii este viteza cântecului.'),
    // de gândire
    e('Melc, melc, co-do-belc. Pe silabele co-do, mâna coboară...', null, 'o dată', ['de două ori', 'deloc'], 'Mâna bate timpii, nu silabele. Co-do încape într-un timp.'),
    e('Leagănă, leagănă, frunză de tei. Câți timpi are fiecare măsură?', null, 'trei', ['doi', 'patru'], 'Bate din palme: lea-gă-nă, unu, doi, trei.'),
  ];
}
