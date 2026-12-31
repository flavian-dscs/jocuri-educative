// 🧩 Codez cu Kooli: lecțiile și exercițiile, de la grădiniță la clasa a IV-a (aceleași în aplicație și pe server).
// Drumul urmează ce spun cercetările despre codarea la copiii mici (ScratchJr, Code.org, Bebras): de la 5 ani se poate
// coda cu blocuri-imagine, fără citit, dacă pașii sunt mici și copilul vede imediat ce face fiecare bloc.
//  - grădinița (5–6 ani): săgețile ecranului, câte un bloc nou o dată, dansul roboțelului, găsim greșeala;
//  - clasa pregătitoare: drumuri lungi, ocolim copacii, aprindem becuri, primul „Repetă”;
//  - clasa I: personajul are o direcție (înainte, rotește-te), bucle cu mai multe blocuri;
//  - clasa a II-a: creionul (desenăm), bucle în bucle, cel mai scurt program, „Repetă până la țintă”;
//  - clasa a III-a: „Dacă”, „Dacă … altfel”, culorile drumului, un program pentru două hărți, desene cu bucle;
//  - clasa a IV-a: „Blocul meu” (funcții), labirintul (regula mâinii drepte), provocările maeștrilor.
// Fiecare clasă are 6 capitole; fiecare capitol începe cu o lecție pas cu pas (Kooli arată pe hartă ce face blocul nou),
// apoi vin exercițiile. Hărțile se fac singure din soluția lui Kooli (drumul pe unde trece), așa că orice exercițiu are
// sigur o soluție; testul (test/codare.test.js) verifică totul.
import { citeste, ruleaza, numara, scrie } from './motor.mjs';
import { rng } from '../domino-reguli.mjs';

const MAX_LAT = 9; // hărțile încap pe telefon: cel mult 9 × 9 căsuțe (cu marginea)

const SAGETI = ['sus', 'jos', 'st', 'dr'];
const DANS4 = ['M', 'J', 'B', 'W'];
const DANS6 = ['M', 'J', 'T', 'B', 'W', 'S'];
const REL = ['F', 'L', 'R'];

const hash = (s) => [...s].reduce((a, ch) => (Math.imul(a, 31) + ch.charCodeAt(0)) >>> 0, 7);

// ---------------------------------------------------------------- hărțile, din drumul soluției
/** Pe unde trece personajul când rulează `traseu` pe un câmp gol: căsuțele, becurile aprinse, cotiturile. */
function urma(traseu, dir) {
  const N = 41;
  const c = 20;
  const camp = Array.from({ length: N }, (_, j) => (j === c ? `${'.'.repeat(c)}S${'.'.repeat(N - c - 1)}` : '.'.repeat(N)));
  const p = citeste(traseu);
  const r = ruleaza(p, camp, dir);
  if (r.stare.bum || r.stare.prea) throw new Error(`Traseul ${traseu} nu merge`);
  const celule = [[c, c]];
  const becuri = [];
  const cotituri = []; // [căsuța, 'R' | 'L']: unde se rotește personajul și încotro
  let d = dir;
  for (const x of r.pasi) {
    if (x.t === 'mers') {
      celule.push([x.x, x.y]);
      d = x.dir;
    }
    if (x.t === 'act' && x.a === 'A') becuri.push([x.x, x.y]);
    if (x.t === 'rot') {
      cotituri.push([celule[celule.length - 1], x.dir === (d + 1) % 4 ? 'R' : 'L']);
      d = x.dir;
    }
  }
  return { celule, becuri, cotituri, fin: [r.stare.x, r.stare.y], start: [c, c] };
}

/**
 * Face harta unui exercițiu. o: { traseu, dir, stele: [pași], ramuri, desen, culori, faraTinta, seed }.
 * Pașii pentru stele: al câtelea pas (0 = prima căsuță după plecare).
 */
function harta(o) {
  const u = urma(o.traseu, o.dir ?? 1);
  const R = rng(o.seed || 1);
  const k = (x, y) => `${x},${y}`;
  const drum = new Set(u.celule.map(([x, y]) => k(x, y)));
  const extra = new Set();
  // drumuri înfundate (ca să nu fie doar „urmează drumul”): ies din drum și nu ating altă bucată de drum
  const vecini = (x, y) => [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]];
  const ocupat = (x, y) => drum.has(k(x, y)) || extra.has(k(x, y));
  for (let n = 0, incercari = 0; n < (o.ramuri || 0) && incercari < 200; incercari++) {
    const [bx, by] = u.celule[1 + Math.floor(R() * Math.max(1, u.celule.length - 2))] || u.celule[0];
    const [dx, dy] = [[1, 0], [-1, 0], [0, 1], [0, -1]][Math.floor(R() * 4)];
    const lung = 1 + Math.floor(R() * 2);
    const noi = [];
    let ok = true;
    for (let s = 1; s <= lung && ok; s++) {
      const x = bx + dx * s;
      const y = by + dy * s;
      const prev = s === 1 ? k(bx, by) : k(x - dx, y - dy);
      if (ocupat(x, y)) ok = false;
      else if (vecini(x, y).some(([vx, vy]) => k(vx, vy) !== prev && (ocupat(vx, vy) || noi.includes(k(vx, vy))))) ok = false;
      else noi.push(k(x, y));
    }
    if (!ok || !noi.length) continue;
    // drumul înfundat nu are voie să mărească harta peste ce încape pe telefon
    const pts = [...drum, ...extra, ...noi].map((z) => z.split(',').map(Number));
    const lat = (v) => Math.max(...v) - Math.min(...v) + 3;
    if (lat(pts.map(([x]) => x)) > MAX_LAT || lat(pts.map(([, y]) => y)) > MAX_LAT) continue;
    noi.forEach((z) => extra.add(z));
    n++;
  }
  const toate = [...drum, ...extra].map((z) => z.split(',').map(Number));
  const xs = toate.map(([x]) => x);
  const ys = toate.map(([, y]) => y);
  const m = 1;
  const x0 = Math.min(...xs) - m;
  const y0 = Math.min(...ys) - m;
  const w = Math.max(...xs) - x0 + 1 + m;
  const hh = Math.max(...ys) - y0 + 1 + m;
  if (w > MAX_LAT || hh > MAX_LAT) throw new Error(`Harta pentru ${o.traseu} e prea mare (${w} × ${hh})`);
  const DECOR = ['#', '#', '#', '#', 't', 't', 'h', '#', 't', '~'];
  const g = Array.from({ length: hh }, () => Array.from({ length: w }, () => (o.desen ? '.' : DECOR[Math.floor(R() * DECOR.length)])));
  const pune = ([x, y], ch) => { g[y - y0][x - x0] = ch; };
  if (o.desen) {
    u.celule.forEach((c) => pune(c, 'x'));
  } else {
    drum.forEach((z) => pune(z.split(',').map(Number), '.'));
    extra.forEach((z) => pune(z.split(',').map(Number), '.'));
    if (o.culori) for (const [c, d] of u.cotituri) pune(c, d === 'R' ? 'g' : 'r');
    (o.stele || []).forEach((i) => pune(u.celule[i + 1], '*'));
    u.becuri.forEach((c) => pune(c, 'b'));
  }
  const laFel = (a, b) => a[0] === b[0] && a[1] === b[1];
  const becLaFinal = u.becuri.some((c) => laFel(c, u.fin));
  if (!o.desen && !o.faraTinta && !becLaFinal && !laFel(u.fin, u.start)) pune(u.fin, 'G');
  pune(u.start, 'S');
  return g.map((r) => r.join(''));
}
// ---------------------------------------------------------------- capitolele
// Un exercițiu, scris scurt: { s: soluția lui Kooli, h: traseele hărților (dacă nu e soluția), st: pașii cu stele,
// r: drumuri înfundate, m: cel mult atâtea blocuri (true = cât soluția), d: programul dat, de reparat, dir, t: tipul,
// a: personajul, cul: cotiturile colorate, fara: fără țintă }.
const CLASE = [
  {
    id: 'g', nume: 'Grădiniță', varsta: '5–6 ani', ic: '🐣', culoare: '#f59e0b',
    capitole: [
      {
        id: 'g1', nume: 'Mașinuța merge', ic: '🚗', actor: 'masina', blocuri: ['dr'],
        lectie: [
          { t: 'Salut! Eu sunt Kooli. Azi învățăm să dăm comenzi unei mașinuțe.', demo: { s: '>' } },
          { t: 'Blocul cu săgeata spre dreapta îi spune mașinuței: mergi un pas la dreapta.', demo: { s: '>' } },
          { t: 'Pui blocurile unul după altul. Două blocuri înseamnă doi pași.', demo: { s: '>>' } },
          { t: 'Când apeși pe butonul verde, mașinuța face pașii, pe rând. Hai să încercăm!', demo: { s: '>>>' } },
        ],
        ex: [{ s: '>' }, { s: '>>' }, { s: '>>>' }, { s: '>>', st: [0] }, { s: '>>>>' }, { s: '>>>', st: [1] }, { s: '>>>>>' }, { s: '>>>>', st: [0, 2] }],
      },
      {
        id: 'g2', nume: 'Sus și jos', ic: '↕️', actor: 'masina', blocuri: ['sus', 'jos', 'dr'],
        lectie: [
          { t: 'Avem blocuri noi: săgeata în sus și săgeata în jos.', demo: { s: '^' } },
          { t: 'Săgeata în jos duce mașinuța un pas în jos.', demo: { s: 'v' } },
          { t: 'Le putem amesteca: întâi la dreapta, apoi în sus.', demo: { s: '>^' } },
        ],
        ex: [{ s: '^' }, { s: 'v' }, { s: '^^' }, { s: '>^' }, { s: '>v' }, { s: '^>' }, { s: 'v>>' }, { s: '>^>' }],
      },
      {
        id: 'g3', nume: 'Toate săgețile', ic: '🧭', actor: 'robot', blocuri: SAGETI,
        lectie: [
          { t: 'Acum îl ajutăm pe roboțel să ajungă la steag. El merge exact ca mașinuța.', demo: { s: '>>' } },
          { t: 'A venit și săgeata spre stânga. Acum avem toate cele patru săgeți.', demo: { s: '<' } },
          { t: 'Uită-te pe unde e drumul, apoi pune săgețile în ordine.', demo: { s: '^<' } },
        ],
        ex: [{ s: '<' }, { s: '<<' }, { s: '^<' }, { s: '>>v' }, { s: '^^>' }, { s: 'v<<' }, { s: '>^^>' }, { s: '<v<' }, { s: '^>>v' }, { s: '>v>^' }],
      },
      {
        id: 'g4', nume: 'Roboțelul dansează', ic: '🤖', tip: 'dans', actor: 'robot', blocuri: DANS4,
        lectie: [
          { t: 'Roboțelul știe și să danseze! Fiecare bloc verde e o mișcare.', demo: { t: 'dans', s: 'M' } },
          { t: 'Blocul cu mâinile sus: roboțelul ridică mâinile.', demo: { t: 'dans', s: 'M' } },
          { t: 'Blocul care sare: roboțelul face o săritură.', demo: { t: 'dans', s: 'J' } },
          { t: 'Privește întâi roboțelul-model, apoi pune aceleași mișcări, în aceeași ordine.', demo: { t: 'dans', s: 'MJ' } },
        ],
        ex: ['M', 'J', 'MJ', 'BW', 'JJ', 'MBM', 'WJB', 'MJMJ', 'BBJ', 'WMJB'].map((s) => ({ s })),
      },
      {
        id: 'g5', nume: 'Culege stelele', ic: '⭐', actor: 'masina', blocuri: SAGETI,
        lectie: [
          { t: 'Pe drum sunt stele. Mașinuța le ia când trece peste ele.', demo: { s: '>>', st: [0] } },
          { t: 'Ca să câștigi, ia toate stelele și ajungi la garaj.', demo: { s: '>v', st: [0] } },
        ],
        ex: [{ s: '>>', st: [0] }, { s: '^^', st: [0] }, { s: '>v', st: [0] }, { s: '>>^', st: [0, 1] }, { s: '^>>', st: [1] }, { s: 'v>v', st: [0, 1] }, { s: '>>>^', st: [0, 2] }, { s: '<^^', st: [1] }],
      },
      {
        id: 'g6', nume: 'Găsește greșeala', ic: '🔍', actor: 'masina', blocuri: SAGETI,
        lectie: [
          { t: 'Uneori programul are o greșeală. Programatorii adevărați caută greșeala și o repară.', demo: { s: '>>' } },
          { t: 'Apasă pe butonul verde ca să vezi ce face programul. Apoi schimbă blocul greșit.', demo: { s: '>^' } },
        ],
        ex: [
          { s: '>>', d: '>^' }, { s: '^>', d: 'v>' }, { s: '>>v', d: '>>^' }, { s: '>^>', d: '>v>' },
          { s: '<<', d: '<' }, { s: '^^>', d: '^>' }, { s: '>v<', d: '>v>' }, { s: 'v>>', d: 'v>>>' },
        ],
      },
    ],
  },
  {
    id: 'cp', nume: 'Clasa pregătitoare', varsta: '6–7 ani', ic: '🐥', culoare: '#10b981',
    capitole: [
      {
        id: 'cp1', nume: 'Drumuri lungi', ic: '🛣️', actor: 'masina', blocuri: SAGETI,
        lectie: [
          { t: 'Un program e un șir de comenzi, puse în ordine. Mașinuța le face pe rând, de sus în jos.', demo: { s: '>>^^' } },
          { t: 'Atenție la drumurile înfundate! Urmărește drumul până la garaj înainte să pui blocurile.', demo: { s: '>>vv', r: 1 } },
        ],
        ex: ['>>>>', '^^>>', '>>vv', '>^>^', 'v>v>', '>>^^<', '^>>v>', '<<^^'].map((s) => ({ s, r: 1 })),
      },
      {
        id: 'cp2', nume: 'Ocolește copacii', ic: '🌳', actor: 'masina', blocuri: SAGETI,
        lectie: [
          { t: 'Mașinuța nu poate trece prin copaci, prin case sau prin apă. Dacă încearcă, se oprește.', demo: { s: '>^>>v', r: 1 } },
          { t: 'Numără căsuțele de drum: câte la dreapta, câte în sus. Fiecare căsuță e un bloc.', demo: { s: '^>>v>', r: 1 } },
        ],
        ex: ['>^>>v', '^>>v>', 'v>>^>>', '>>^^>>', '^^>>vv', '>v>v>v', '<^<^<', '>^^>vv>', 'v<<^<'].map((s) => ({ s, r: 2 })),
      },
      {
        id: 'cp3', nume: 'Aprinde becurile', ic: '💡', actor: 'robot', blocuri: [...SAGETI, 'A'],
        lectie: [
          { t: 'Roboțelul are o lanternă. Blocul galben, cu becul, aprinde becul de pe căsuța unde stă roboțelul.', demo: { s: '>>A' } },
          { t: 'Du roboțelul la fiecare bec și aprinde-l. Câștigi când toate becurile sunt aprinse.', demo: { s: '>A>>A' } },
        ],
        ex: ['>>A', '^A^A', '>A>>A', '^^A>A', 'v>A>vA', '>>A^^A', '<A<A<A', '^>A>vA', '>A^A>A'].map((s) => ({ s })),
      },
      {
        id: 'cp4', nume: 'Dansul roboțelului', ic: '💃', tip: 'dans', actor: 'robot', blocuri: DANS6,
        lectie: [
          { t: 'Roboțelul a învățat mișcări noi: se învârte și face o plecăciune.', demo: { t: 'dans', s: 'TS' } },
          { t: 'Ordinea contează! Bate din palme și apoi sari nu e același dans cu sari și apoi bate din palme.', demo: { t: 'dans', s: 'BJ' } },
        ],
        ex: ['MJT', 'WSB', 'JJTT', 'MBMB', 'BWJS', 'TMJW', 'SMMJB', 'JBJBT', 'WMTSJ'].map((s) => ({ s })),
      },
      {
        id: 'cp5', nume: 'Repară programul', ic: '🔧', actor: 'masina', blocuri: [...SAGETI, ...DANS6],
        lectie: [
          { t: 'Programul are o greșeală. Rulează-l, uită-te unde se oprește, apoi repară blocul greșit.', demo: { s: '>>^>', r: 1 } },
          { t: 'Poți șterge un bloc atingându-l, apoi pui altul în locul lui.', demo: { s: '^^<<' } },
        ],
        ex: [
          { s: '>>^>', d: '>^>>', r: 1 }, { s: '^^<<', d: '^^>>' }, { s: '>v>v', d: '>v>' }, { s: '<^<^', d: '<^<' },
          { s: 'v>>^', d: 'v>^' }, { t: 'dans', a: 'robot', s: 'MJB', d: 'MJW' }, { t: 'dans', a: 'robot', s: 'TTS', d: 'TS' }, { t: 'dans', a: 'robot', s: 'WJMS', d: 'WMJS' },
        ],
      },
      {
        id: 'cp6', nume: 'Primul „Repetă”', ic: '🔁', actor: 'masina', blocuri: [...SAGETI, 'rep'],
        lectie: [
          { t: 'Când un bloc se repetă de multe ori, folosim blocul portocaliu „Repetă”.', demo: { s: '>>>>' } },
          { t: 'Pui săgeata înăuntrul lui „Repetă” și alegi de câte ori. Repetă de 4 ori „dreapta” înseamnă 4 pași.', demo: { s: '4{>}' } },
          { t: 'Un program scurt e un program bun! Cu „Repetă” folosești mai puține blocuri.', demo: { s: '3{^}' } },
        ],
        ex: [
          { s: '4{>}', m: true }, { s: '3{^}', m: true }, { s: '5{>}', m: true }, { s: '3{>}2{^}', m: true }, { s: '2{>}3{v}', m: true },
          { t: 'dans', a: 'robot', s: '4{J}', m: true, bl: [...DANS6, 'rep'] }, { t: 'dans', a: 'robot', s: '3{B}W', m: true, bl: [...DANS6, 'rep'] },
          { s: '2{>}2{^}2{>}', m: true }, { s: '6{>}', m: true },
        ],
      },
    ],
  },
  {
    id: 'c1', nume: 'Clasa I', varsta: '7–8 ani', ic: '🦊', culoare: '#3b82f6',
    capitole: [
      {
        id: 'c11', nume: 'Înainte și rotește-te', ic: '🔃', actor: 'masina', blocuri: REL,
        lectie: [
          { t: 'Acum mașinuța are o direcție: se uită într-o parte. Blocul „Înainte” o duce un pas în față, încotro se uită.', demo: { s: 'FF' } },
          { t: 'Blocul „Rotește la dreapta” o întoarce pe loc, fără să meargă. Abia apoi „Înainte” o duce în noua direcție.', demo: { s: 'RF' } },
          { t: 'Ca să-ți fie ușor, închipuie-ți că tu ești la volan: încotro e stânga ta, încotro e dreapta ta?', demo: { s: 'FLF' } },
        ],
        ex: ['FF', 'FFF', 'LF', 'RF', 'FLF', 'FRF', 'FFLFF', 'LFRF', 'RFFLF'].map((s) => ({ s })),
      },
      {
        id: 'c12', nume: 'Drumuri cu viraje', ic: '↪️', actor: 'masina', blocuri: REL,
        lectie: [
          { t: 'La fiecare cotitură, mașinuța se rotește întâi, apoi merge înainte.', demo: { s: 'FFRFF' } },
          { t: 'Când mașinuța merge în jos, stânga ei e în dreapta ecranului! Gândește ca șoferul.', demo: { s: 'RFFLF' } },
        ],
        ex: ['FFRFF', 'FLFFRF', 'FFLFLF', 'RFFLFFLF', 'FRFLFRF', 'LFFRFFRFF', 'FFRFFRFF', 'LFRFLFRF', 'FFLFFLFF'].map((s) => ({ s, r: 2 })),
      },
      {
        id: 'c13', nume: 'Repetă', ic: '🔁', actor: 'masina', blocuri: [...REL, 'rep'],
        lectie: [
          { t: 'Ne amintim blocul „Repetă”: tot ce e înăuntrul lui se face de mai multe ori.', demo: { s: '5{F}' } },
          { t: 'Putem pune mai multe bucle una după alta: repetă de 3 ori „înainte”, rotește, apoi iar repetă.', demo: { s: '3{F}R3{F}' } },
        ],
        ex: ['5{F}', '3{F}R3{F}', '4{F}L2{F}', '2{F}R4{F}', '6{F}', '3{F}L3{F}L3{F}', '2{F}R2{F}L2{F}', '4{F}R4{F}', '3{F}L4{F}'].map((s) => ({ s, m: true })),
      },
      {
        id: 'c14', nume: 'Bucla cu mai multe blocuri', ic: '🪜', actor: 'masina', blocuri: [...REL, 'rep'],
        lectie: [
          { t: 'În „Repetă” pot sta mai multe blocuri. Se fac toate, în ordine, apoi bucla începe din nou.', demo: { s: '3{FLFR}' } },
          { t: 'Caută bucata de drum care se repetă, ca o scară. Acea bucată merge în buclă.', demo: { s: '3{FFR}' } },
        ],
        ex: ['3{FLFR}', '3{FRFL}', '4{FLFR}', '2{FFLFFR}', '3{FFR}', '2{FRFL}F', '3{LFRF}', '4{FRFL}', '2{FFFRFL}'].map((s) => ({ s, m: true })),
      },
      {
        id: 'c15', nume: 'Dans cu repetă', ic: '🕺', tip: 'dans', actor: 'robot', blocuri: [...DANS6, 'rep'],
        lectie: [
          { t: 'Și dansurile au bucăți care se repetă. Le găsești și le pui în „Repetă”.', demo: { t: 'dans', s: '3{MB}' } },
        ],
        ex: ['4{J}', '3{MB}', '2{TJ}W', '3{W}3{B}', '2{MJB}', '4{BJ}', 'S3{T}S', '2{M}2{J}'].map((s) => ({ s, m: true })),
      },
      {
        id: 'c16', nume: 'Repară bucla', ic: '🔧', actor: 'masina', blocuri: [...REL, 'rep', ...DANS6],
        lectie: [
          { t: 'Și în bucle se ascund greșeli: un număr greșit sau o rotire în partea cealaltă.', demo: { s: '3{F}R2{F}' } },
        ],
        ex: [
          { s: '5{F}', d: '4{F}' }, { s: '3{F}R2{F}', d: '3{F}L2{F}' }, { s: '3{FLFR}', d: '3{FRFL}' }, { s: '2{FFR}F', d: '2{FFL}F' },
          { s: '4{F}L3{F}', d: '4{F}L2{F}' }, { t: 'dans', a: 'robot', s: '3{MJ}', d: '3{JM}' }, { t: 'dans', a: 'robot', s: '4{B}W', d: '3{B}W' }, { s: '2{FLFR}FF', d: '2{FLFR}F' },
        ],
      },
    ],
  },
  {
    id: 'c2', nume: 'Clasa a II-a', varsta: '8–9 ani', ic: '🦉', culoare: '#8b5cf6',
    capitole: [
      {
        id: 'c21', nume: 'Bucle pe drumuri lungi', ic: '🛤️', actor: 'masina', blocuri: [...REL, 'rep'],
        lectie: [
          { t: 'Un programator bun caută ce se repetă. Cu o buclă bine aleasă, un drum lung încape în câteva blocuri.', demo: { s: '5{F}L5{F}' } },
        ],
        ex: [
          { s: '6{F}', m: true }, { s: '3{F}R5{F}', m: true }, { s: '5{F}L5{F}', m: true }, { s: '4{FLFR}', st: [1, 5], m: true }, { s: '3{FFRFFL}', m: true },
          { s: '5{FRFL}', m: true }, { s: '3{FFFL}', m: true }, { s: '6{F}R6{F}', m: true }, { s: '3{FFRFL}', st: [3], m: true },
        ],
      },
      {
        id: 'c22', nume: 'Creionul lui Kooli', ic: '✏️', tip: 'desen', actor: 'creion', blocuri: [...REL, 'rep'],
        lectie: [
          { t: 'Acum programăm un creion! Pe unde trece, colorează căsuța.', demo: { t: 'desen', s: '4{F}' } },
          { t: 'Desenul trebuie să fie exact ca modelul: toate căsuțele punctate colorate, și nimic în plus.', demo: { t: 'desen', s: '3{F}R3{F}' } },
          { t: 'Un pătrat are patru laturi la fel. Așa că: repetă de 4 ori „înainte, înainte, rotește”.', demo: { t: 'desen', s: '4{FFR}' } },
        ],
        ex: ['4{F}', '3{F}R3{F}', '4{FFR}', '4{FFFR}', '3{FLFR}', '2{FFRFR}', '3{FFL}', '2{FFFRFR}', '3{FFLFFR}'].map((s) => ({ s, m: true })),
      },
      {
        id: 'c23', nume: 'Bucle în bucle', ic: '🪆', actor: 'masina', blocuri: [...REL, 'rep'],
        lectie: [
          { t: 'Putem pune un „Repetă” înăuntrul altui „Repetă”. Bucla dinăuntru se face toată, la fiecare tură a buclei mari.', demo: { s: '2{3{F}R}' } },
          { t: 'Pătratul mare: repetă de 4 ori (repetă de 3 ori „înainte”, apoi rotește). Doar câteva blocuri!', demo: { t: 'desen', s: '4{3{F}R}' } },
        ],
        ex: [
          { s: '2{3{F}R}', m: true }, { s: '3{2{F}R}', m: true }, { t: 'desen', a: 'creion', s: '4{3{F}R}', m: true }, { s: '2{2{F}L2{F}R}', m: true },
          { s: '2{4{F}L}', m: true }, { t: 'desen', a: 'creion', s: '2{2{FFR}F}', m: true }, { t: 'dans', a: 'robot', s: '3{2{J}B}', m: true, bl: [...DANS6, 'rep'] },
          { t: 'dans', a: 'robot', s: '2{3{T}W}', m: true, bl: [...DANS6, 'rep'] }, { s: '2{2{FLFR}F}', m: true },
        ],
      },
      {
        id: 'c24', nume: 'Coregrafia roboțelului', ic: '🎵', tip: 'dans', actor: 'robot', blocuri: [...DANS6, 'rep'],
        lectie: [
          { t: 'Un dans lung are bucăți care se repetă, ca refrenul unui cântec. Găsește refrenul!', demo: { t: 'dans', s: '2{2{J}T}' } },
        ],
        ex: ['4{MJ}', '2{TTB}', '3{WS}J', '2{2{J}T}', 'M3{BJ}M', '2{MBJ}2{T}', '3{2{B}W}', 'S2{MJT}S'].map((s) => ({ s, m: true })),
      },
      {
        id: 'c25', nume: 'Cel mai scurt program', ic: '🏆', actor: 'masina', blocuri: [...REL, 'rep'],
        lectie: [
          { t: 'Aici primești stele doar cu programul cel mai scurt. Numără blocurile tale și caută ce se poate pune în buclă.', demo: { s: '2{4{F}R}' } },
        ],
        ex: [
          { s: '6{F}', m: true }, { s: '2{4{F}R}', m: true }, { s: '4{FLFR}', m: true }, { s: '3{3{F}L}', m: true },
          { t: 'desen', a: 'creion', s: '4{4{F}R}', m: true }, { t: 'desen', a: 'creion', s: '2{5{F}R2{F}R}', m: true }, { s: '2{2{F}R2{F}L}', m: true }, { s: '5{FRFL}', m: true },
        ],
      },
      {
        id: 'c26', nume: 'Repetă până la țintă', ic: '🏁', actor: 'masina', blocuri: [...REL, 'rep', 'pana'],
        lectie: [
          { t: 'Blocul „Repetă până la țintă” nu are număr: repetă ce e înăuntru până când mașinuța ajunge la garaj.', demo: { s: 'U{F}', h: '6{F}' } },
          { t: 'Atenție: bucla se oprește doar când se termină o tură și mașinuța e la țintă.', demo: { s: 'U{FFR}', h: '3{FFR}' } },
        ],
        ex: [
          { s: 'U{F}', h: '6{F}' }, { s: 'U{FFR}', h: '3{FFR}' }, { s: 'U{FLFR}', h: '4{FLFR}' }, { s: 'U{FRFL}', h: '3{FRFL}' }, { s: 'U{FFL}', h: '3{FFL}' },
          { s: 'U{FFFR}', h: '3{FFFR}' }, { s: 'U{FLFR}', h: '5{FLFR}', st: [2, 6] }, { s: 'U{FFRFFL}', h: '2{FFRFFL}' }, { s: 'U{FFFL}', h: '3{FFFL}' },
        ],
      },
    ],
  },
  {
    id: 'c3', nume: 'Clasa a III-a', varsta: '9–10 ani', ic: '🐬', culoare: '#ef4444',
    capitole: [
      {
        id: 'c31', nume: 'Până la țintă, cu becuri', ic: '🔦', actor: 'robot', blocuri: [...REL, 'rep', 'pana', 'A'],
        lectie: [
          { t: 'Ne amintim „Repetă până la țintă”. Acum roboțelul aprinde și becuri pe drum.', demo: { s: 'U{FA}', h: '3{FA}F' } },
        ],
        ex: [
          { s: 'U{F}', h: '5{F}', st: [1, 3] }, { s: 'U{FA}', h: '4{FA}F' }, { s: 'U{FFR}', h: '3{FFR}', st: [0, 3] }, { s: 'U{FLFR}', h: '5{FLFR}' },
          { s: 'U{FFAL}', h: '2{FFAL}FF' }, { s: 'U{3{F}R}', h: '2{3{F}R}' }, { s: 'U{FRFLA}', h: '2{FRFLA}FRFL' }, { s: 'U{FAFR}', h: '2{FAFR}FAF' }, { s: 'U{2{FA}L}', h: '2{FA}LFAF' },
        ],
      },
      {
        id: 'c32', nume: 'Dacă e drum…', ic: '❓', actor: 'masina', blocuri: [...REL, 'pana', 'daca'],
        lectie: [
          { t: 'Blocul „Dacă” verifică ceva. Dacă e adevărat, face ce e înăuntru. Dacă nu, sare peste.', demo: { s: 'U{F?R{R}}', h: ['3{FFFR}'] } },
          { t: 'Cu „Dacă” poți scrie un singur program care merge pe drumuri diferite. Mașinuța se uită singură după cotituri!', demo: { s: 'U{F?R{R}}', h: ['FFRFFRFF'] } },
        ],
        ex: [
          { s: 'U{F?R{R}}', h: ['3{FFFR}'] }, { s: 'U{F?L{L}}', h: ['2{FFFL}F'] }, { s: 'U{F?R{R}}', h: ['FFRFFRFF', 'FFFRFFF'] }, { s: 'U{F?L{L}}', h: ['FFLFFLFF', 'FFFLFF'] },
          { s: 'U{?R{R}?L{L}F}', h: ['FFRFFLFF'] }, { s: 'U{?R{R}?L{L}F}', h: ['FLFFRFFRF', 'FFRFLFF'] }, { s: 'U{?R{R}?L{L}F}', h: ['FRFLFRFLF', 'FFFLFRFF'] },
          { s: 'U{?L{L}?R{R}F}', h: ['FFLFRFFRF', 'FRFFLFFL F'.replace(' ', '')] }, { s: 'U{?R{R}?L{L}F}', h: ['LFFRFFRFLF', 'RFFLFFLFRF'] },
        ],
      },
      {
        id: 'c33', nume: 'Dacă … altfel', ic: '❔', actor: 'masina', blocuri: [...REL, 'pana', 'daca', 'dacaAltfel'],
        lectie: [
          { t: '„Dacă … altfel” are două guri: una pentru „da” și una pentru „nu”. Mereu se face una dintre ele.', demo: { s: 'U{?F{F}:{R}}', h: ['3{FFFR}'] } },
          { t: 'Dacă e drum în față, mergi. Altfel, rotește-te. Așa mașinuța găsește singură drumul!', demo: { s: 'U{?F{F}:{L}}', h: ['FFFLFFLFF'] } },
        ],
        ex: [
          { s: 'U{?F{F}:{R}}', h: ['3{FFFR}'] }, { s: 'U{?F{F}:{L}}', h: ['FFFLFFLFF'] }, { s: 'U{?F{F}:{R}}', h: ['FFRFFRFF', 'FFFFRFF'] }, { s: 'U{?F{F}:{L}}', h: ['FFLFFFLF', 'FLFFLFF'] },
          { s: 'U{?F{F}:{?R{R}:{L}}}', h: ['FFRFFLFF'] }, { s: 'U{?F{F}:{?R{R}:{L}}}', h: ['FFLFFRFF', 'FRFFLFFRF'] }, { s: 'U{?F{F}:{?L{L}:{R}}}', h: ['FFRFFLFFRF', 'FLFRFFLF'] },
          { s: 'U{?F{F}:{?R{R}:{L}}}', h: ['LFFRFFRFF', 'RFFLFFLFF'] }, { s: 'U{?F{F}:{?L{L}:{R}}}', h: ['FFFRFLFLF', 'FLFFRFFRF'] },
        ],
      },
      {
        id: 'c34', nume: 'Culorile drumului', ic: '🚦', actor: 'masina', blocuri: [...REL, 'pana', 'daca', 'dacaAltfel'],
        lectie: [
          { t: 'Pe drum sunt căsuțe colorate. Regula: pe verde te rotești la dreapta, pe roșu te rotești la stânga.', demo: { s: 'U{F?g{R}?r{L}}', h: ['FFRFFLFF'], cul: true } },
          { t: 'Blocul „Dacă” se poate uita și la culoarea căsuței pe care stai.', demo: { s: 'U{F?g{R}?r{L}}', h: ['FFLFFRFF'], cul: true } },
        ],
        ex: [
          { s: 'U{F?g{R}}', h: ['FFRFFRFF'], cul: true }, { s: 'U{F?r{L}}', h: ['FFLFFLFF'], cul: true }, { s: 'U{F?g{R}?r{L}}', h: ['FFRFFLFF'], cul: true },
          { s: 'U{F?g{R}?r{L}}', h: ['FLFFRFFRF', 'FFRFLFF'], cul: true }, { s: 'U{F?g{R}?r{L}}', h: ['FRFLFRFLF', 'FFFLFRFF'], cul: true },
          { s: 'U{F?g{R}:{?r{L}}}', h: ['FFLFRFFRF', 'FRFFLFFLF'], cul: true }, { s: 'U{F?g{R}?r{L}}', h: ['FFRFFFLFF', 'FLFRFRFLF'], cul: true },
          { s: 'U{F?g{R}?r{L}}', h: ['FRFFLFFLFF', 'FLFFRFRFF'], cul: true },
        ],
      },
      {
        id: 'c35', nume: 'Un program, două hărți', ic: '🗺️', actor: 'robot', blocuri: [...REL, 'pana', 'daca', 'dacaAltfel', 'A', 'rep'],
        lectie: [
          { t: 'Becurile nu sunt în același loc pe cele două hărți. Programul tău trebuie să le aprindă pe toate, pe ambele hărți!', demo: { s: 'U{F?b{A}}', h: ['FFAFFAF', 'FAFFAFF'] } },
        ],
        ex: [
          { s: 'U{F?b{A}}', h: ['FFAFFAF', 'FAFFAFF'] }, { s: 'U{F?b{A}}', h: ['FAFAFF', 'FFFAFAF'] }, { s: 'U{F?b{A}?R{R}}', h: ['FFAFRFFAF', 'FAFFRFAFF'] },
          { s: 'U{F?b{A}?L{L}}', h: ['FFLFAFF', 'FAFFLFAF'] }, { s: 'U{?b{A}?F{F}:{R}}', h: ['FFAFRFFAF', 'FAFFRFFAF'] },
          { s: 'U{?b{A}?F{F}:{?R{R}:{L}}}', h: ['FFAFRFLFAF', 'FAFLFFRFAF'] }, { s: 'U{F?b{A}?R{R}?L{L}}', h: ['FAFRFFLFAF', 'FFLFAFRFF'] },
          { s: 'U{?b{A}?F{F}:{?L{L}:{R}}}', h: ['FFLFAFRFAF', 'FARFFLFAF'] },
        ],
      },
      {
        id: 'c36', nume: 'Desene cu bucle', ic: '🎨', tip: 'desen', actor: 'creion', blocuri: [...REL, 'rep'],
        lectie: [
          { t: 'Desenele frumoase au tipare care se repetă: laturi, trepte, zigzaguri. Găsește tiparul și pune-l în buclă.', demo: { t: 'desen', s: '4{FLFR}' } },
        ],
        ex: ['4{2{F}R}', '4{3{F}R}', '2{5{F}R2{F}R}', '2{FFRFFL}FF', '4{FLFR}', '2{3{F}L3{F}R}', '3{FFRFRFFLFL}', '2{FRFL}4{F}', '2{FFRFRFLFL}'].map((s) => ({ s, m: true })),
      },
    ],
  },
  {
    id: 'c4', nume: 'Clasa a IV-a', varsta: '10–11 ani', ic: '🦁', culoare: '#0ea5e9',
    capitole: [
      {
        id: 'c41', nume: 'Blocul meu', ic: '⭐', actor: 'masina', blocuri: [...REL, 'rep', 'fn'],
        lectie: [
          { t: 'Poți să-ți faci un bloc al tău! Pui în el câteva blocuri, apoi îl folosești de câte ori vrei.', demo: { s: 'XXX|FLFR' } },
          { t: 'Programatorii numesc asta o funcție. Scrii o dată, folosești de multe ori, iar programul rămâne scurt și ușor de citit.', demo: { t: 'desen', s: 'XXXX|FFR' } },
        ],
        ex: [
          { s: 'XXX|FLFR', m: true }, { t: 'dans', a: 'robot', s: 'XX|MJB', m: true, bl: [...DANS6, 'rep', 'fn'] }, { t: 'dans', a: 'robot', s: 'XSX|TW', m: true, bl: [...DANS6, 'rep', 'fn'] },
          { s: 'XRX|FFF', m: true }, { t: 'desen', a: 'creion', s: 'XXXX|FFR', m: true }, { s: 'XLXRX|FF', m: true },
          { t: 'dans', a: 'robot', s: 'XXX|BJ', m: true, bl: [...DANS6, 'rep', 'fn'] }, { t: 'desen', a: 'creion', s: 'XRXRXRX|FFF', m: true }, { s: 'XFX|FRFL', m: true },
        ],
      },
      {
        id: 'c42', nume: 'Blocul meu cu bucle', ic: '🌀', actor: 'masina', blocuri: [...REL, 'rep', 'fn'],
        lectie: [
          { t: 'În blocul tău poate sta o buclă, iar blocul tău poate sta într-o buclă. Combinațiile fac programe foarte scurte!', demo: { t: 'desen', s: '4{X}|3{F}R' } },
        ],
        ex: [
          { t: 'desen', a: 'creion', s: '4{X}|3{F}R', m: true }, { s: '3{X}|FLFR', m: true }, { t: 'dans', a: 'robot', s: '3{X}|2{J}B', m: true, bl: [...DANS6, 'rep', 'fn'] },
          { s: 'X R X|3{F}'.replace(/ /g, ''), m: true }, { t: 'desen', a: 'creion', s: '2{X}|2{F}R2{F}R', m: true }, { s: '2{X}F|2{FLFR}', m: true },
          { t: 'desen', a: 'creion', s: '2{XR}|4{F}R', m: true }, { t: 'dans', a: 'robot', s: 'X3{T}X|2{MB}', m: true, bl: [...DANS6, 'rep', 'fn'] }, { s: '2{X}|2{F}R2{F}L', m: true },
        ],
      },
      {
        id: 'c43', nume: 'Labirintul', ic: '🌀', actor: 'robot', blocuri: [...REL, 'pana', 'daca', 'dacaAltfel'],
        lectie: [
          { t: 'Un truc vechi pentru labirinturi: ține mâna dreaptă pe perete. Dacă poți, ia-o la dreapta; altfel, înainte; altfel, la stânga.', demo: { s: 'U{?R{RF}:{?F{F}:{L}}}', h: ['FFRFFLFF'], r: 2 } },
          { t: 'Roboțelul poate intra pe un drum înfundat, dar regula îl scoate de acolo și tot ajunge la steag.', demo: { s: 'U{?R{RF}:{?F{F}:{L}}}', h: ['FLFFRFRF'], r: 3 } },
        ],
        ex: [
          { s: 'U{?R{RF}:{?F{F}:{L}}}', h: ['FFRFFLFF'], r: 2 }, { s: 'U{?R{RF}:{?F{F}:{L}}}', h: ['FLFFRFRF'], r: 3 }, { s: 'U{?R{RF}:{?F{F}:{L}}}', h: ['FFLFFRFF', 'FRFFLFF'], r: 2 },
          { s: 'U{?L{LF}:{?F{F}:{R}}}', h: ['FFLFFRFF'], r: 2 }, { s: 'U{?L{LF}:{?F{F}:{R}}}', h: ['FRFFLFLF', 'FFFLFF'], r: 3 },
          { s: 'U{?R{RF}:{?F{F}:{L}}}', h: ['LFFRFFRFF', 'FFRFLFFL'], r: 3 }, { s: 'U{?R{RF}:{?F{F}:{L}}}', h: ['FRFLFFLFR', 'FFLFRFFRF'], r: 3 },
          { s: 'U{?L{LF}:{?F{F}:{R}}}', h: ['RFFLFFLFF', 'FLFRFFRFL'], r: 3 },
        ],
      },
      {
        id: 'c44', nume: 'Desene cu blocul meu', ic: '🖌️', tip: 'desen', actor: 'creion', blocuri: [...REL, 'rep', 'fn'],
        lectie: [
          { t: 'Fă-ți un bloc pentru o bucată de desen, de exemplu o treaptă sau un colț. Apoi construiești tot desenul din el.', demo: { t: 'desen', s: '4{X}|FLFR' } },
        ],
        ex: ['4{X}|FLFR', 'XRXRXRX|4{F}', '2{XL}|FFRFFR', '2{X}|2{F}R2{F}L', '3{X}|FRFLF', 'XXRXX|2{F}', '2{XRR}|5{F}R', '2{X}|FFRFRFFLFL', '4{XR}|FF'].map((s) => ({ s, m: true })),
      },
      {
        id: 'c45', nume: 'Coregrafia cu blocul meu', ic: '🎶', tip: 'dans', actor: 'robot', blocuri: [...DANS6, 'rep', 'fn'],
        lectie: [
          { t: 'Pune pașii refrenului în blocul tău. Apoi dansul întreg are doar câteva blocuri.', demo: { t: 'dans', s: 'XWX|MJT' } },
        ],
        ex: ['XWX|MJT', '2{X}S|BJ', 'X2{T}X|MB', '3{X}|W2{J}', 'MXMX|BT', '2{XW}|2{B}', 'X3{S}X|TJ', '2{X}2{M}|JBT'].map((s) => ({ s, m: true })),
      },
      {
        id: 'c46', nume: 'Provocările maeștrilor', ic: '👑', actor: 'robot', blocuri: [...REL, 'rep', 'pana', 'daca', 'dacaAltfel', 'A', 'fn'],
        lectie: [
          { t: 'Ultimul capitol! Aici folosești tot ce ai învățat: bucle, „Dacă”, becuri și blocul tău. Gândește întâi, apoi construiește.', demo: { s: 'U{?b{A}?F{F}:{?R{R}:{L}}}', h: ['FFAFRFFAF'] } },
        ],
        ex: [
          { s: '3{X}|FFAR', m: true }, { s: 'U{X}|F?b{A}', h: ['FAFFAFAF', 'FFAFAF'] }, { s: 'U{?b{A}?F{F}:{?R{R}:{L}}}', h: ['FFAFRFLFAF', 'FAFLFFRFF'] },
          { s: 'U{?R{RF}:{?F{F}:{L}}}', h: ['FFRFAFLFF'.replace('A', ''), 'FLFFRFFRF'], r: 3 }, { s: '2{X}|3{FA}R', m: true }, { s: 'X X X|2{F}A L'.replace(/ /g, ''), m: true },
          { t: 'desen', a: 'creion', s: '2{XR}|2{2{F}R}F', m: true, bl: [...REL, 'rep', 'fn'] }, { t: 'dans', a: 'robot', s: '2{X2{J}}|MTB', m: true, bl: [...DANS6, 'rep', 'fn'] },
          { s: 'U{F?b{A}?g{R}?r{L}}', h: ['FFRFAFLFF', 'FAFLFFRFAF'], cul: true },
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------- exercițiile, gata de jucat
function exercitiu(cls, cap, e, k) {
  const id = `${cap.id}-${k + 1}`;
  const tip = e.t || cap.tip || 'drum';
  const actor = e.a || (tip === 'desen' ? 'creion' : cap.actor);
  const sol = e.s;
  const p = citeste(sol);
  const optim = numara(p);
  // la dans nu apar săgețile, iar pe hartă nu apar mișcările de dans (capitolele cu exerciții amestecate)
  const dansBl = (b) => DANS6.includes(b) || ['rep', 'fn'].includes(b);
  const blocuri = e.bl || cap.blocuri.filter((b) => (tip === 'dans' ? dansBl(b) : !DANS6.includes(b)));
  const ex = { id, clasa: cls.id, capitol: cap.id, nr: k + 1, tip, actor, sol, optim, blocuri };
  if (e.m) ex.max = e.m === true ? optim : e.m;
  if (e.d) ex.dat = e.d;
  const seed = hash(id);
  if (tip === 'dans') {
    ex.model = ruleaza(p, null).stare.actiuni.join('');
  } else {
    const trasee = e.h ? (Array.isArray(e.h) ? e.h : [e.h]) : [sol];
    const dir = e.dir ?? 1;
    ex.harti = trasee.map((t, j) => ({
      harta: harta({ traseu: t, dir, stele: e.st, ramuri: e.r, desen: tip === 'desen', culori: e.cul, seed: seed + j * 101 }),
      dir,
    }));
    if (ex.harti.length === 1) {
      ex.harta = ex.harti[0].harta;
      ex.dir = dir;
      delete ex.harti;
    }
  }
  return ex;
}
function demoLectie(cap, d, k) {
  return exercitiu({ id: 'demo' }, { ...cap, id: `${cap.id}-demo` }, d, k);
}

/** Exercițiile care nu s-au putut face (testul cere să nu fie niciunul). */
export const ERORI = [];
export const CLASE_CODARE = CLASE.map((cls) => ({
  id: cls.id, nume: cls.nume, varsta: cls.varsta, ic: cls.ic, culoare: cls.culoare,
  capitole: cls.capitole.map((cap) => ({
    id: cap.id, nume: cap.nume, ic: cap.ic, actor: cap.actor, blocuri: cap.blocuri,
    lectie: cap.lectie.map((pas, k) => ({ t: pas.t, demo: pas.demo ? demoLectie(cap, pas.demo, k) : null })),
    exercitii: cap.ex.map((e, k) => {
      try {
        return exercitiu(cls, cap, e, k);
      } catch (err) {
        ERORI.push(`${cap.id}-${k + 1}: ${err.message}`);
        return null;
      }
    }).filter(Boolean),
  })),
}));

export const EXERCITII = Object.fromEntries(CLASE_CODARE.flatMap((c) => c.capitole.flatMap((cap) => cap.exercitii)).map((e) => [e.id, e]));
export const ORDINE_CLASE = CLASE_CODARE.map((c) => c.id);
/** Clasa potrivită copilului: grădiniță (−1 sau mai mic), CP (0), I–IV. */
export const clasaPentru = (clasa) => (clasa == null || clasa < 0 ? 'g' : clasa === 0 ? 'cp' : `c${Math.min(4, clasa)}`);
export { scrie };
