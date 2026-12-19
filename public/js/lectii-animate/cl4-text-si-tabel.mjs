// Limba și literatura română, clasa a IV-a: din text în tabel și din tabel în text – de ce mutăm informațiile
// (tabelul ordonează și compară, textul leagă ideile); din text în tabel: alegem ce comparăm (capul de tabel),
// câte un rând pentru fiecare element, cuvintele-cheie în celule; din tabel în text: fiecare rând devine o
// propoziție întreagă, legată de celelalte prin iar, dar, în schimb; verificăm: nimic uitat, nimic inventat.
// Texte originale: „Trei copaci din pădurile noastre” și tabelul „Vremea la sfârșit de săptămână”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-text-si-tabel', titlu: 'Din text în tabel și din tabel în text', icon: '📋', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-text-si-tabel'] };
export const CAPITOLE = ['Pornim', 'Din text în tabel', 'Din tabel în text', 'Verificăm', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });

const DRUM = [
  { k: 'dtx', e: '📄', l: 'textul: leagă ideile', x: 150, y: 140, m: 90 },
  { k: 'dsg', w: '⇄', m: 60, x: 312, y: 130 },
  { k: 'dtb', e: '📋', l: 'tabelul: ordonează, compară', x: 474, y: 140, m: 90 },
  { k: 'dq', w: 'Aceleași informații, în două haine.', box: true, bg: '#e0f2fe', m: 22, x: 312, y: 310 },
];

// textul despre copaci
const TEXT = [
  { k: 'tt', w: 'Trei copaci din pădurile noastre', x: 312, y: 40, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Stejarul are frunze late, crestate pe margini.'],
    ['r1', 'Fructul lui este ghinda.'],
    ['r2', 'Fagul are tot frunze late, dar ovale.'],
    ['r3', 'Fructele fagului se numesc jir.'],
    ['r4', 'Toamna, stejarul și fagul își pierd frunzele.'],
    ['r5', 'Bradul are frunze subțiri, numite ace.'],
    ['r6', 'Semințele lui stau în conuri. Iarna, bradul rămâne verde.'],
  ], 88, { m: 16 }, 49),
];

// tabelul copacilor, completat treptat
const XS = [80, 232, 392, 548];
const YT = (i) => 100 + i * 62;
const CAP = ['copacul', 'frunzele', 'fructe, semințe', 'iarna'];
const DATE = [
  ['st', 'stejarul', 'late, crestate', 'ghinda', 'fără frunze'],
  ['fa', 'fagul', 'late, ovale', 'jirul', 'fără frunze'],
  ['br', 'bradul', 'ace', 'semințe în conuri', 'rămâne verde'],
];
// plin: câte rânduri sunt completate; gol: celula care rămâne cu semn de întrebare
const tabel = (plin, gol = '') => [
  { k: 'tit', w: 'Copacii din text', m: 22, c: '#fde68a', x: 312, y: 40 },
  ...CAP.map((w, i) => ({ k: `h${i}`, w, box: true, bg: '#fde68a', m: 16, x: XS[i], y: YT(0) })),
  ...DATE.flatMap(([k, ...val], r) => val.map((w, i) => {
    const cheie = `${k}${i}`;
    const scris = i === 0 || r < plin;
    return { k: cheie, w: cheie === gol ? '?' : scris ? w : '…', box: true, ...(i === 0 ? { bg: '#e0f2fe' } : cheie === gol ? { bg: '#fecdd3' } : {}), m: 16, x: XS[i], y: YT(r + 1) };
  })),
];
const TABEL = tabel(3);

// tabelul vremii
const CAPV = ['ziua', 'vremea', 'temperatura', 'luăm cu noi'];
const VREME = [
  ['vi', 'vineri', 'soare', '22 °C', 'șapca'],
  ['sa', 'sâmbătă', 'ploaie', '15 °C', 'umbrela'],
  ['du', 'duminică', 'nori', '18 °C', 'geaca'],
];
const TV = [
  { k: 'tvt', w: 'Vremea la sfârșit de săptămână', m: 22, c: '#fde68a', x: 312, y: 40 },
  ...CAPV.map((w, i) => ({ k: `v${i}`, w, box: true, bg: '#bfdbfe', m: 16, x: XS[i], y: 95 })),
  ...VREME.flatMap(([k, ...val], r) => val.map((w, i) => ({ k: `${k}${i}`, w, box: true, ...(i === 0 ? { bg: '#e0f2fe' } : {}), m: 16, x: XS[i], y: 150 + r * 52 }))),
];
const prop = (w, bg = '#bbf7d0') => ({ k: 'prop', w, box: true, bg, m: 17, x: 312, y: 340 });
const TEXT_VREME = [
  { k: 'tvt', w: 'Vremea la sfârșit de săptămână', m: 22, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['p0', 'Vineri va fi soare și cald, cu 22 de grade,'],
    ['p0b', 'deci luăm șapca.'],
    ['p1', 'Sâmbătă, în schimb, va ploua și vor fi doar 15 grade,'],
    ['p1b', 'așa că luăm umbrela.'],
    ['p2', 'Duminică va fi înnorat, cu 18 grade, iar noi luăm geaca.'],
  ], 100, { m: 16, bg: '#e0f2fe' }, 56),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Anul trecut ai așezat informațiile într-un tabel. Azi facem drumul în ambele sensuri: din text în tabel și din tabel înapoi în text.' },
  { c: 'C', poza: 'gandeste', t: 'Dar de ce să mutăm informațiile dintr-o parte în alta?' },
  { c: 'B', poza: 'arata', t: 'Pentru că fiecare ne ajută altfel. Tabelul ordonează informațiile și ne lasă să comparăm dintr-o privire. Textul le leagă între ele, ca să le putem povesti altora.', s: { obiecte: DRUM } },

  // Din text în tabel
  { cap: 1, c: 'B', poza: 'arata', t: 'Citește cu mine un text despre trei copaci. Stejarul are frunze late, crestate pe margini, iar fructul lui este ghinda. Fagul are tot frunze late, dar ovale, și face fructe numite jir.', s: { obiecte: lumina(TEXT, ['r0', 'r1', 'r2', 'r3']) } },
  { c: 'B', poza: 'arata', t: 'Toamna, stejarul și fagul își pierd frunzele. Bradul are frunze subțiri, numite ace, iar semințele lui stau în conuri. Iarna, bradul rămâne verde.', s: { obiecte: lumina(TEXT, ['r4', 'r5', 'r6']) } },
  { c: 'B', poza: 'arata', t: 'Primul pas: aflăm ce comparăm. Textul spune despre fiecare copac cum îi sunt frunzele, ce fructe sau semințe are și cum arată iarna. Acestea devin capul de tabel.', s: { obiecte: lumina(tabel(0), ['h0', 'h1', 'h2', 'h3']) } },
  { c: 'B', q: { text: 'Câte rânduri cu copaci va avea tabelul?', rostit: null, var: ['trei', 'unul', 'șapte'], corect: 'trei', bine: 'Corect! Textul vorbește despre trei copaci: stejarul, fagul și bradul. Fiecare primește rândul lui.', rau: 'Fiecare copac primește un rând. În text sunt trei copaci: stejarul, fagul și bradul.' }, s: { obiecte: lumina(tabel(0), ['st0', 'fa0', 'br0']) } },
  { c: 'B', poza: 'arata', t: 'Al doilea pas: căutăm în text cuvintele-cheie și le scriem în celule. Pentru stejar: late, crestate; ghinda; fără frunze iarna. Nu copiem propoziții întregi, doar cuvintele importante.', s: { obiecte: lumina(tabel(1), ['st1', 'st2', 'st3']) } },
  { c: 'B', q: { text: 'Ce scriem pe rândul fagului, în coloana fructe, semințe?', rostit: null, var: ['jirul', 'ghinda', 'conuri'], corect: 'jirul', bine: 'Bravo! Textul spune: fructele fagului se numesc jir. Ghinda este fructul stejarului.', rau: 'Caută în text propoziția despre fructele fagului: ele se numesc jir. Ghinda este a stejarului.' }, s: { obiecte: tabel(2, 'fa2') } },
  { c: 'B', poza: 'arata', t: 'Iată tabelul întreg. Acum citește coloana iarna, de sus în jos. Dintr-o privire vezi că doar bradul rămâne verde.', s: { obiecte: lumina(TABEL, ['h3', 'st3', 'fa3', 'br3']) } },
  { c: 'B', q: { text: 'Care copac își ține semințele în conuri?', rostit: null, var: ['bradul', 'fagul', 'stejarul'], corect: 'bradul', bine: 'Corect! Pe rândul bradului, în coloana fructe, semințe, scrie: semințe în conuri.', rau: 'Mergi pe fiecare rând până la coloana fructe, semințe. Conurile apar doar pe rândul bradului.' }, s: { obiecte: TABEL } },

  // Din tabel în text
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum facem drumul invers. Iată un tabel cu vremea pentru vineri, sâmbătă și duminică. Din el scriem un text, ca să-i spunem bunicii ce ne așteaptă.', s: { obiecte: TV } },
  { c: 'B', poza: 'arata', t: 'Citim tabelul rând cu rând. Fiecare rând devine o propoziție întreagă. Rândul lui vineri devine: Vineri va fi soare, cu douăzeci și două de grade, deci luăm șapca.', s: { obiecte: [...lumina(TV, ['vi0', 'vi1', 'vi2', 'vi3']), prop('Vineri va fi soare, cu 22 de grade, deci luăm șapca.')] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să încerc rândul de sâmbătă? Sâmbătă va ploua și vor fi cincisprezece grade, așa că luăm umbrela.', s: { obiecte: [...lumina(TV, ['sa0', 'sa1', 'sa2', 'sa3']), prop('Sâmbătă va ploua și vor fi 15 grade, așa că luăm umbrela.')] } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai folosit toate cele patru celule ale rândului. Acum legăm propozițiile între ele cu cuvinte de legătură, ca textul să curgă: iar, dar, în schimb.', s: { obiecte: TEXT_VREME } },
  { c: 'B', q: { text: 'Vineri va fi soare, … sâmbătă va ploua. Ce cuvânt potrivim?', rostit: 'Vineri va fi soare, sâmbătă va ploua. Ce cuvânt de legătură potrivim între ele?', var: ['dar', 'deci', 'pentru că'], corect: 'dar', bine: 'Bravo! Cele două zile se opun: una cu soare, alta cu ploaie. Pentru ce se opune folosim dar sau în schimb.', rau: 'Vremea de vineri și cea de sâmbătă se opun. Pentru opoziție folosim dar sau în schimb, nu deci.' } },

  // Verificăm
  { cap: 3, c: 'B', poza: 'arata', t: 'La final verificăm textul cu tabelul alături. Întrebăm două lucruri: am trecut toate informațiile? Am adăugat ceva ce tabelul nu spune? Iată ce a scris un coleg despre duminică.', s: { obiecte: [...lumina(TV, ['du0', 'du1', 'du2', 'du3']), prop('Duminică va fi soare, cu 18 grade, iar noi luăm geaca.', '#fecdd3')] } },
  { c: 'B', q: { text: 'Ce greșeală are propoziția colegului?', rostit: null, var: ['duminică sunt nori', 'nu sunt 18 grade', 'nu are greșeli'], corect: 'duminică sunt nori', bine: 'Corect! În tabel, la duminică, scrie nori, nu soare. Textul trebuie să spună exact ce spune tabelul.', rau: 'Uită-te pe rândul lui duminică, în coloana vremea: scrie nori. Colegul a scris soare, deci a greșit.' } },
  { c: 'C', poza: 'gandeste', t: 'Atunci scriu: Duminică va fi înnorat, cu optsprezece grade, iar noi luăm geaca.' },
  { c: 'B', q: { text: 'Unde găsești mai repede temperatura de sâmbătă?', rostit: null, var: ['în tabel', 'în text'], corect: 'în tabel', bine: 'Bravo! În tabel mergi pe rândul lui sâmbătă până la coloana temperatura. În text ar trebui să citești totul.', rau: 'În tabel găsești imediat celula: rândul sâmbătă, coloana temperatura. În text cauți printre toate propozițiile.' }, s: { obiecte: lumina(TV, ['sa0', 'v2', 'sa2']) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte drumul în ambele sensuri.', s: { obiecte: [], card: { titlu: '⭐ Din text în tabel și înapoi', randuri: ['Din text în tabel: aleg ce compar și caut cuvintele-cheie.', 'Capul de tabel spune ce scriem în fiecare coloană.', 'Din tabel în text: fiecare rând devine o propoziție.', 'Leg propozițiile cu iar, dar, în schimb.', 'Verific: nimic uitat, nimic inventat.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În tabel scriem cuvinte-cheie; în text, fiecare rând devine o propoziție întreagă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce scriem în celulele unui tabel?', null, 'cuvinte-cheie', ['propoziții lungi', 'povești întregi']),
    e('Stejarul face ghinde. Fagul face jir. Ce fructe are fagul?', null, 'jir', ['ghinde', 'conuri'], 'Caută rândul fagului.'),
    e('Care copac din lecție rămâne verde și iarna?', null, 'bradul', ['stejarul', 'fagul'], 'Citește coloana iarna, de sus în jos.'),
    e('Când trecem din tabel în text, ce devine fiecare rând?', null, 'o propoziție', ['un titlu', 'o coloană']),
    e('În tabel, la duminică, scrie nori. Care propoziție e corectă?', null, 'Duminică va fi înnorat.', ['Duminică va fi soare.', 'Duminică va ninge.'], 'Textul spune exact ce spune tabelul.'),
    e('Vineri e cald, sâmbătă e frig. Ce cuvânt le leagă cel mai bine?', null, 'în schimb', ['deci', 'pentru că'], 'Pentru lucruri care se opun folosim dar sau în schimb.'),
  ];
}
