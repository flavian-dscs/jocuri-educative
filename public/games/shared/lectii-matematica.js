/*
 * Matematică (și partea de matematică din „Matematică și explorarea mediului”), clasele I–IV.
 * Lecțiile urmează programa școlară; exercițiile sunt generate la fiecare joc, cu explicație.
 */
(function () {
  'use strict';
  const L = window.JOCURI_LECTII;
  const { pick, range, num, de, exercitiu, aproape, shuffle } = L.util;
  const M = 'matematica';
  const ex = (prompt, corect, gresite, rng, extra) => exercitiu(M, null, prompt, corect, gresite, rng, extra);
  const nr = (n, rng, opts) => aproape(n, rng, opts).map(num);

  const OBIECTE = ['🍎', '⭐', '🎈', '🐤', '🌸', '🍐', '⚽', '🐞', '🍓', '🚗'];
  const NUME_COPII = ['Ana', 'Mihai', 'Ioana', 'Radu', 'Maria', 'Andrei', 'Elena', 'Matei', 'Sofia', 'Luca'];
  const LUCRURI = [
    ['mere', '🍎'],
    ['creioane', '✏️'],
    ['bomboane', '🍬'],
    ['baloane', '🎈'],
    ['cărți', '📚'],
    ['flori', '🌸'],
    ['nuci', '🌰'],
    ['timbre', '📮'],
  ];

  // ---------- Generatoare refolosite ----------
  function numara(rng, max) {
    const n = range(1, max, rng);
    const o = pick(rng, OBIECTE);
    return ex(`Câte ${o} sunt?`, n, nr(n, rng, { min: 1 }), rng, { visual: o.repeat(n), explicatie: `Numărăm pe rând: 1, 2, … ${n}.` });
  }
  function vecini(rng, min, max) {
    const n = range(min + 1, max - 1, rng);
    const dupa = rng() < 0.5;
    const r = dupa ? n + 1 : n - 1;
    return ex(dupa ? `Ce număr urmează după ${num(n)}?` : `Ce număr este înaintea lui ${num(n)}?`, num(r), nr(r, rng).concat(num(n)), rng, {
      explicatie: dupa ? `Succesorul lui ${num(n)} este ${num(n)} + 1 = ${num(r)}.` : `Predecesorul lui ${num(n)} este ${num(n)} – 1 = ${num(r)}.`,
    });
  }
  function compara(rng, max) {
    const a = range(0, max, rng);
    const b = rng() < 0.2 ? a : range(0, max, rng);
    const s = a < b ? '<' : a > b ? '>' : '=';
    return ex(`Ce semn pui între numere?  ${num(a)} ☐ ${num(b)}`, s, ['<', '>', '='], rng, {
      explicatie: s === '=' ? 'Numerele sunt egale.' : `${num(Math.max(a, b))} este mai mare decât ${num(Math.min(a, b))}. „Ciocul” semnului se deschide spre numărul mai mare.`,
    });
  }
  /** Adunare: a + b, cu sau fără trecere peste ordin. */
  function adunare(rng, max, { trecere = null, minA = 0 } = {}) {
    let a;
    let b;
    for (let t = 0; t < 200; t++) {
      a = range(minA, max, rng);
      b = range(0, max - a, rng);
      const cu = (a % 10) + (b % 10) >= 10;
      if (trecere === null || cu === trecere) break;
    }
    const s = a + b;
    const pana10 = 10 - (a % 10);
    const pas =
      trecere && (a % 10) + (b % 10) > 10 && max <= 20
        ? `Completăm până la ${a + pana10}: ${a} + ${pana10} = ${a + pana10}, apoi adăugăm restul: ${a + pana10} + ${b - pana10} = ${s}.`
        : `${num(a)} + ${num(b)} = ${num(s)}.`;
    return ex(`${num(a)} + ${num(b)} = ?`, num(s), nr(s, rng, { pas: rng() < 0.5 ? 1 : 10 }), rng, { explicatie: pas });
  }
  function scadere(rng, max, { trecere = null } = {}) {
    let a;
    let b;
    for (let t = 0; t < 200; t++) {
      a = range(1, max, rng);
      b = range(0, a, rng);
      const cu = a % 10 < b % 10;
      if (trecere === null || cu === trecere) break;
    }
    const d = a - b;
    return ex(`${num(a)} – ${num(b)} = ?`, num(d), nr(d, rng, { pas: rng() < 0.5 ? 1 : 10 }), rng, { explicatie: `Verificăm prin adunare: ${num(d)} + ${num(b)} = ${num(a)}.` });
  }
  function termen(rng, max) {
    const a = range(0, max, rng);
    const b = range(0, max - a, rng);
    const s = a + b;
    if (rng() < 0.5) return ex(`${num(a)} + ☐ = ${num(s)}. Ce număr lipsește?`, num(b), nr(b, rng), rng, { explicatie: `Termenul necunoscut: ${num(s)} – ${num(a)} = ${num(b)}.` });
    return ex(`☐ – ${num(b)} = ${num(a)}. Ce număr lipsește?`, num(s), nr(s, rng), rng, { explicatie: `Descăzutul este suma: ${num(a)} + ${num(b)} = ${num(s)}.` });
  }
  function inmultire(rng, factori, maxB = 10) {
    const a = pick(rng, factori);
    const b = range(0, maxB, rng);
    const p = a * b;
    const wrong = [p + a, p - a, a + b, (a + 1) * b, p + 1, p - 1].filter((x) => x >= 0);
    return ex(`${a} × ${b} = ?`, p, wrong, rng, {
      explicatie: b > 0 && b <= 5 ? `${a} × ${b} înseamnă ${Array(b).fill(a).join(' + ')} = ${p}.` : `${a} × ${b} = ${p}. Ordinea factorilor nu schimbă rezultatul: ${b} × ${a} = ${p}.`,
    });
  }
  function impartire(rng, impartitori, maxCat = 10) {
    const d = pick(rng, impartitori);
    const c = range(0, maxCat, rng);
    const D = d * c;
    return ex(`${D} : ${d} = ?`, c, [c + 1, c - 1, c + 2, D - d, d].filter((x) => x >= 0), rng, { explicatie: `Ne întrebăm: ${d} × ? = ${D}. Pentru că ${d} × ${c} = ${D}, câtul este ${c}.` });
  }
  function zeciUnitati(rng, max) {
    const n = range(10, max, rng);
    if (n >= 100) {
      const [s, z, u] = [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];
      return ex(`Câte sute, zeci și unități are ${n}?`, `${s} s, ${z} z, ${u} u`, [`${z} s, ${s} z, ${u} u`, `${s} s, ${u} z, ${z} u`, `${u} s, ${z} z, ${s} u`, `${s} s, ${z + 1} z, ${u} u`], rng, {
        explicatie: `${n} = ${s * 100} + ${z * 10} + ${u}.`,
      });
    }
    const [z, u] = [Math.floor(n / 10), n % 10];
    const zu = (zz, uu) => `${zz === 1 ? '1 zece' : `${zz} zeci`} și ${uu === 1 ? '1 unitate' : `${uu} unități`}`;
    return ex(`Câte zeci și câte unități are numărul ${n}?`, zu(z, u), [zu(u, z), zu(z + 1, u), zu(z, u + 1)], rng, {
      explicatie: `${n} = ${z * 10} + ${u}: cifra zecilor este ${z}, cifra unităților este ${u}.`,
    });
  }
  function rotunjire(rng, max, la) {
    const n = range(la + 1, max, rng);
    const r = Math.round(n / la) * la;
    const jos = Math.floor(n / la) * la;
    const sus = jos + la;
    return ex(`Rotunjește numărul ${num(n)} la ${la === 10 ? 'zeci' : la === 100 ? 'sute' : 'mii'}.`, num(r), [jos, sus, r + la, r - la].filter((x) => x >= 0).map(num), rng, {
      explicatie: `Ne uităm la cifra din dreapta ordinului: dacă e 5 sau mai mare, rotunjim în sus; altfel, în jos. ${num(n)} ≈ ${num(r)}.`,
    });
  }
  const zeci = (n) => (n === 1 ? '1 zece' : `${n} zeci`);
  function problemaAdunare(rng, max, recap) {
    const [ce, o] = pick(rng, LUCRURI);
    const [p1, p2] = shuffle(rng, NUME_COPII);
    const a = range(2, max - 1, rng); // de la 2: „are 1 baloane” n-ar suna bine
    const b = range(1, max - a, rng);
    const tip = range(0, recap ? 1 : 3, rng);
    if (tip === 0) return ex(`${p1} are ${de(a, ce)}. Primește încă ${b}. Câte ${ce} are acum?`, a + b, nr(a + b, rng, { min: 1 }).concat(String(Math.abs(a - b))), rng, { visual: o, explicatie: `„Primește” înseamnă adunare: ${a} + ${b} = ${a + b}.` });
    if (tip === 1) return ex(`${p1} avea ${de(a + b, ce)}. A dat ${b} lui ${p2}. Câte ${ce} i-au rămas?`, a, nr(a, rng).concat(String(a + 2 * b)), rng, { visual: o, explicatie: `„A dat” înseamnă scădere: ${a + b} – ${b} = ${a}.` });
    if (tip === 2) return ex(`${p1} are ${de(a, ce)}, iar ${p2} cu ${b} mai multe. Câte ${ce} are ${p2}?`, a + b, nr(a + b, rng).concat(String(Math.abs(a - b))), rng, { visual: o, explicatie: `„Cu ${b} mai multe” înseamnă ${a} + ${b} = ${a + b}.` });
    return ex(`${p1} are ${de(a + b, ce)}, iar ${p2} cu ${b} mai puține. Câte ${ce} are ${p2}?`, a, nr(a, rng).concat(String(a + 2 * b)), rng, { visual: o, explicatie: `„Cu ${b} mai puține” înseamnă ${a + b} – ${b} = ${a}.` });
  }
  function problemaInmultire(rng, maxF, recap) {
    const [ce, o] = pick(rng, LUCRURI);
    const p = pick(rng, NUME_COPII);
    const a = range(2, maxF, rng);
    const b = range(2, recap ? 5 : 10, rng);
    if (rng() < 0.5) return ex(`${p} are ${b} pungi. În fiecare pungă sunt ${de(a, ce)}. Câte ${ce} are în total?`, a * b, [a + b, a * b + a, a * b - b, (a + 1) * b], rng, { visual: o, explicatie: `De ${b} ori câte ${a}: ${b} × ${a} = ${a * b}.` });
    return ex(`${p} împarte în mod egal ${de(a * b, ce)} la ${b} prieteni. Câte ${ce} primește fiecare?`, a, [a + 1, a - 1, a * b - b, b].filter((x) => x > 0 && x !== a), rng, { visual: o, explicatie: `Împărțim în părți egale: ${a * b} : ${b} = ${a}.` });
  }
  function ordine(rng, recap) {
    const a = range(2, 9, rng);
    const b = range(2, 9, rng);
    const c = range(1, recap ? 5 : 9, rng);
    const forme = [
      [`${c} + ${a} × ${b}`, c + a * b, (c + a) * b, `Întâi înmulțirea: ${a} × ${b} = ${a * b}, apoi adunarea: ${c} + ${a * b} = ${c + a * b}.`],
      [`(${c} + ${a}) × ${b}`, (c + a) * b, c + a * b, `Întâi paranteza: ${c} + ${a} = ${c + a}, apoi ${c + a} × ${b} = ${(c + a) * b}.`],
      [`${a * b} : ${b} + ${c}`, a + c, Math.max(0, a * b / (b + c)) | 0, `Întâi împărțirea: ${a * b} : ${b} = ${a}, apoi ${a} + ${c} = ${a + c}.`],
      [`${a * b + c} – ${a} × ${b}`, c, (a * b + c - a) * b, `Întâi înmulțirea: ${a} × ${b} = ${a * b}, apoi ${a * b + c} – ${a * b} = ${c}.`],
    ];
    const [e, r, gresit, expl] = pick(rng, forme);
    return ex(`Calculează: ${e} = ?`, r, [gresit, r + 1, r + a, r - 1].filter((x) => x >= 0), rng, { explicatie: `${expl} Înmulțirea și împărțirea se fac înaintea adunării și scăderii; parantezele, primele.` });
  }
  const FRACTII = { 2: 'doime', 3: 'treime', 4: 'pătrime (sfert)', 5: 'cincime', 6: 'șesime', 8: 'optime', 10: 'zecime' };
  function fractieDinNumar(rng, numitori, recap) {
    const d = pick(rng, numitori);
    const k = recap ? 1 : range(1, d - 1, rng);
    const parte = range(1, recap ? 5 : 10, rng);
    const n = d * parte;
    const r = k * parte;
    return ex(`Cât este ${k}/${d} din ${n}?`, r, [parte, n - r, r + parte, n].filter((x) => x !== r && x > 0), rng, {
      explicatie: `Împărțim ${n} în ${d} părți egale: ${n} : ${d} = ${parte}. Luăm ${k} ${k === 1 ? 'parte' : 'părți'}: ${k} × ${parte} = ${r}.`,
    });
  }
  function cifraRomana(n) {
    const t = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    let s = '';
    for (const [v, c] of t) while (n >= v) (s += c), (n -= v);
    return s;
  }

  // =================================================================== CLASA I
  L.adauga(M, 1, 'Numerele naturale de la 0 la 10', [
    ['numere-0-10', 'Numerele de la 0 la 10', (rng) => numara(rng, 10)],
    ['vecini-0-10', 'Vecinii numerelor 0–10', (rng) => vecini(rng, 0, 10)],
    ['comparare-0-10', 'Compararea numerelor 0–10', (rng) => compara(rng, 10)],
    ['adunare-0-10', 'Adunarea în concentrul 0–10', (rng, r) => adunare(rng, r ? 5 : 10)],
    ['scadere-0-10', 'Scăderea în concentrul 0–10', (rng, r) => scadere(rng, r ? 5 : 10)],
    ['probleme-0-10', 'Probleme cu o operație (0–10)', (rng, r) => problemaAdunare(rng, 10, r)],
  ]);
  L.adauga(M, 1, 'Numerele naturale de la 0 la 31', [
    ['numere-0-31', 'Numerele de la 0 la 31', (rng) => (rng() < 0.5 ? zeciUnitati(rng, 31) : vecini(rng, 10, 31))],
    ['comparare-0-31', 'Compararea și ordonarea numerelor 0–31', (rng) => compara(rng, 31)],
    ['adunare-0-20-fara', 'Adunarea 0–20 fără trecere peste ordin', (rng, r) => adunare(rng, 20, { trecere: false, minA: r ? 10 : 0 })],
    ['scadere-0-20-fara', 'Scăderea 0–20 fără trecere peste ordin', (rng) => scadere(rng, 20, { trecere: false })],
    ['adunare-0-20-cu', 'Adunarea 0–20 cu trecere peste ordin', (rng) => adunare(rng, 20, { trecere: true })],
    ['scadere-0-20-cu', 'Scăderea 0–20 cu trecere peste ordin', (rng) => scadere(rng, 20, { trecere: true })],
  ]);
  L.adauga(M, 1, 'Numerele naturale de la 0 la 100', [
    ['numere-0-100', 'Numerele de la 0 la 100', (rng) => pick(rng, [zeciUnitati, (r) => vecini(r, 0, 100), (r) => compara(r, 100)])(rng, 100)],
    [
      'zeci-intregi',
      'Adunarea și scăderea zecilor întregi',
      (rng) => {
        const a = range(1, 9, rng) * 10;
        const b = range(1, 10 - a / 10, rng) * 10;
        return rng() < 0.5
          ? ex(`${a} + ${b} = ?`, a + b, nr(a + b, rng, { pas: 10 }), rng, { explicatie: `${zeci(a / 10)} + ${zeci(b / 10)} = ${zeci((a + b) / 10)} = ${a + b}.` })
          : ex(`${a + b} – ${b} = ?`, a, nr(a, rng, { pas: 10 }), rng, { explicatie: `${(a + b) / 10} zeci – ${b / 10} zeci = ${a / 10} zeci = ${a}.` });
      },
    ],
    ['adunare-0-100-fara', 'Adunarea și scăderea 0–100 fără trecere peste ordin', (rng) => (rng() < 0.5 ? adunare(rng, 99, { trecere: false }) : scadere(rng, 99, { trecere: false }))],
    ['probleme-0-100', 'Probleme (0–100)', (rng, r) => problemaAdunare(rng, r ? 20 : 99, r)],
  ]);
  L.adauga(M, 1, 'Figuri geometrice și măsurări', [
    [
      'figuri-plane',
      'Figuri geometrice plane',
      [
        ['Ce figură geometrică este aceasta?', 'pătrat', 'cerc|triunghi|dreptunghi', '🟥', 'Pătratul are 4 laturi egale.'],
        ['Ce figură geometrică este aceasta?', 'cerc', 'pătrat|triunghi|dreptunghi', '🔵', 'Cercul este rotund și nu are colțuri.'],
        ['Ce figură geometrică este aceasta?', 'triunghi', 'pătrat|cerc|dreptunghi', '🔺', 'Triunghiul are 3 laturi și 3 colțuri.'],
        ['Câte laturi are un triunghi?', '3', '4|2|5', '🔺', 'Tri- înseamnă trei: 3 laturi.'],
        ['Câte laturi are un pătrat?', '4', '3|5|6', '🟥', 'Pătratul are 4 laturi egale.'],
        ['Câte colțuri are un cerc?', '0', '1|3|4', '⚪', 'Cercul nu are colțuri.'],
        ['Ce formă are roata bicicletei?', 'cerc', 'pătrat|triunghi|dreptunghi', '🚲'],
        ['Ce formă are ușa clasei?', 'dreptunghi', 'cerc|triunghi|pătrat', '🚪', 'Ușa are două laturi lungi și două scurte: este un dreptunghi.'],
        ['Ce formă are o felie de pizza?', 'triunghi', 'cerc|pătrat|dreptunghi', '🍕'],
      ],
    ],
    [
      'masurari-1',
      'Măsurări: lungime, capacitate, timp, bani',
      [
        ['Cu ce măsurăm lungimea băncii?', 'cu palma sau cu rigla', 'cu cântarul|cu ceasul|cu termometrul', '📏'],
        ['Ce cântărește mai mult?', 'un pepene', 'o cireașă|o nucă|o frunză', '🍉'],
        ['În ce vas încape mai multă apă?', 'găleata', 'cana|lingura|paharul', '🪣'],
        ['Câte zile are o săptămână?', '7', '5|10|12', '📅', 'Luni, marți, miercuri, joi, vineri, sâmbătă, duminică: 7 zile.'],
        ['Ce zi urmează după luni?', 'marți', 'miercuri|duminică|joi'],
        ['Ce zi este înainte de vineri?', 'joi', 'sâmbătă|miercuri|luni'],
        ['Ce oră arată ceasul?', 'ora 3', 'ora 9|ora 12|ora 6', '🕒', 'Acul mic arată ora: 3. Acul mare este la 12.'],
        ['Ce oră arată ceasul?', 'ora 7', 'ora 1|ora 5|ora 12', '🕖'],
        ['Câți lei sunt într-o bancnotă de 5 lei și una de 1 leu?', '6 lei', '5 lei|4 lei|10 lei', '💵', '5 lei + 1 leu = 6 lei.'],
        ['Ce anotimp urmează după iarnă?', 'primăvara', 'vara|toamna|iarna'],
      ],
    ],
  ]);

  // =================================================================== CLASA a II-a
  L.adauga(M, 2, 'Numerele naturale de la 0 la 1000', [
    ['numere-0-1000', 'Numerele de la 0 la 1000', (rng) => (rng() < 0.5 ? zeciUnitati(rng, 999) : vecini(rng, 100, 999))],
    ['comparare-0-1000', 'Compararea și ordonarea numerelor 0–1000', (rng) => compara(rng, 999)],
    ['pare-impare', 'Numere pare și impare', (rng, r) => {
      const n = range(1, r ? 20 : 999, rng);
      const par = n % 2 === 0;
      return ex(`Numărul ${n} este…`, par ? 'par' : 'impar', [par ? 'impar' : 'par'], rng, { explicatie: `Ne uităm la ultima cifră (${n % 10}): ${par ? 'este 0, 2, 4, 6 sau 8, deci numărul e par' : 'este 1, 3, 5, 7 sau 9, deci numărul e impar'}.` });
    }],
    ['rotunjire-2', 'Rotunjirea numerelor la zeci', (rng) => rotunjire(rng, 999, 10)],
  ]);
  L.adauga(M, 2, 'Adunarea și scăderea 0–1000', [
    ['adunare-0-100-cu', 'Adunarea 0–100 cu trecere peste ordin', (rng, r) => adunare(rng, r ? 40 : 100, { trecere: true })],
    ['scadere-0-100-cu', 'Scăderea 0–100 cu trecere peste ordin', (rng, r) => scadere(rng, r ? 40 : 100, { trecere: true })],
    ['adunare-0-1000', 'Adunarea și scăderea 0–1000', (rng, r) => (rng() < 0.5 ? adunare(rng, r ? 300 : 1000) : scadere(rng, r ? 300 : 1000))],
    ['termen-necunoscut', 'Aflarea termenului necunoscut', (rng, r) => termen(rng, r ? 20 : 100)],
    ['probleme-2', 'Probleme cu adunări și scăderi', (rng, r) => problemaAdunare(rng, r ? 30 : 100, r)],
  ]);
  L.adauga(M, 2, 'Înmulțirea și împărțirea 0–100', [
    ['inmultire-adunare', 'Înmulțirea ca adunare repetată', (rng) => {
      const a = range(2, 5, rng);
      const b = range(2, 5, rng);
      return ex(`Ce înmulțire scrie adunarea ${Array(b).fill(a).join(' + ')}?`, `${b} × ${a}`, [`${b} + ${a}`, `${a} × ${a}`, `${b + 1} × ${a}`, `${b} × ${a + 1}`], rng, { explicatie: `Numărul ${a} apare de ${b} ori: ${b} × ${a} = ${a * b}.` });
    }],
    ['tabla-2-5', 'Înmulțirea cu 2, 3, 4, 5', (rng, r) => inmultire(rng, r ? [2, 5] : [2, 3, 4, 5])],
    ['tabla-6-10', 'Înmulțirea cu 6, 7, 8, 9, 10', (rng, r) => inmultire(rng, r ? [10, 6] : [6, 7, 8, 9, 10])],
    ['impartire-2', 'Împărțirea în părți egale', (rng, r) => impartire(rng, r ? [2, 5, 10] : [2, 3, 4, 5, 10])],
    ['probleme-inmultire-2', 'Probleme cu înmulțiri și împărțiri', (rng, r) => problemaInmultire(rng, 5, r)],
  ]);
  L.adauga(M, 2, 'Figuri, corpuri și măsurări', [
    [
      'corpuri',
      'Corpuri geometrice',
      [
        ['Ce corp geometric seamănă cu un zar?', 'cubul', 'sfera|cilindrul|conul', '🎲', 'Cubul are 6 fețe pătrate.'],
        ['Ce corp geometric seamănă cu o minge?', 'sfera', 'cubul|cilindrul|cuboidul', '⚽'],
        ['Ce corp geometric seamănă cu o cutie de chibrituri?', 'cuboidul (paralelipipedul)', 'cubul|sfera|conul', '📦'],
        ['Ce corp geometric seamănă cu o doză de suc?', 'cilindrul', 'conul|cubul|sfera', '🥫'],
        ['Ce corp geometric seamănă cu un cornet de înghețată?', 'conul', 'cilindrul|sfera|cubul', '🍦'],
        ['Câte fețe are un cub?', '6', '4|8|12', '🎲', 'Sus, jos, față, spate, stânga, dreapta: 6 fețe.'],
        ['Ce figură are fiecare față a cubului?', 'pătrat', 'cerc|triunghi|dreptunghi', '🎲'],
        ['Care corp se poate rostogoli în orice direcție?', 'sfera', 'cubul|cuboidul|piramida'],
      ],
    ],
    [
      'masurari-2',
      'Unități de măsură',
      [
        ['Câți centimetri are un metru?', '100', '10|1000|60', '📏', '1 m = 100 cm.'],
        ['Câte minute are o oră?', '60', '100|30|24', '⏰', '1 oră = 60 de minute.'],
        ['Câte ore are o zi?', '24', '12|60|10', '🌞', 'O zi și o noapte au împreună 24 de ore.'],
        ['Câte luni are un an?', '12', '10|7|24', '📅'],
        ['Câți bani are un leu?', '100', '10|50|1000', '🪙', '1 leu = 100 de bani.'],
        ['Cu ce măsurăm cât lichid încape într-o sticlă?', 'cu litrul', 'cu metrul|cu kilogramul|cu ora', '🍼'],
        ['Ce oră arată ceasul: acul mic la 4, acul mare la 6?', '4 și jumătate', 'ora 6|ora 4|6 și jumătate', '🕟', 'Acul mare la 6 înseamnă „și jumătate” (30 de minute).'],
        ['Cât este jumătate de oră?', '30 de minute', '15 minute|50 de minute|60 de minute'],
        ['Cât este un sfert de oră?', '15 minute', '25 de minute|30 de minute|4 minute'],
        ['Ce lună urmează după martie?', 'aprilie', 'mai|februarie|iunie'],
      ],
    ],
  ]);

  // =================================================================== CLASA a III-a
  L.adauga(M, 3, 'Numerele naturale 0–10 000', [
    ['numere-0-10000', 'Numerele de la 0 la 10 000', (rng) => {
      const n = range(1000, 9999, rng);
      const ord = pick(rng, [['miilor', 3], ['sutelor', 2], ['zecilor', 1], ['unităților', 0]]);
      const c = Math.floor(n / 10 ** ord[1]) % 10;
      return ex(`Care este cifra ${ord[0]} în numărul ${n}?`, c, String(n).split('').concat(String((c + 1) % 10)), rng, { explicatie: `${n}: mii ${String(n)[0]}, sute ${String(n)[1]}, zeci ${String(n)[2]}, unități ${String(n)[3]}.` });
    }],
    ['comparare-0-10000', 'Compararea și ordonarea numerelor', (rng) => compara(rng, 9999)],
    ['rotunjire-3', 'Rotunjirea la zeci și la sute', (rng) => rotunjire(rng, 9999, rng() < 0.5 ? 10 : 100)],
    ['numere-romane', 'Cifrele romane', (rng, r) => {
      const n = range(1, r ? 12 : 39, rng);
      const alte = [n + 1, n - 1, n + 4, n + 10, n - 5].filter((x) => x > 0 && x !== n).map(cifraRomana);
      return ex(`Cum se scrie numărul ${n} cu cifre romane?`, cifraRomana(n), alte, rng, { explicatie: 'I = 1, V = 5, X = 10. O cifră mai mică pusă în stânga uneia mai mari se scade (IV = 4, IX = 9); pusă în dreapta, se adună (VI = 6).' });
    }],
  ]);
  L.adauga(M, 3, 'Adunarea și scăderea 0–10 000', [
    ['adunare-0-10000', 'Adunarea numerelor 0–10 000', (rng, r) => adunare(rng, r ? 1000 : 9999)],
    ['scadere-0-10000', 'Scăderea numerelor 0–10 000', (rng, r) => scadere(rng, r ? 1000 : 9999)],
    ['termen-3', 'Aflarea numărului necunoscut', (rng, r) => termen(rng, r ? 100 : 1000)],
    ['probleme-3', 'Probleme cu mai multe operații', (rng, r) => {
      const p = pick(rng, NUME_COPII);
      const a = range(20, r ? 60 : 300, rng);
      const b = range(5, Math.floor(a / 2), rng);
      const c = range(5, 50, rng);
      return ex(`${p} avea ${de(a, 'lei')}. A cheltuit ${de(b, 'lei')} pe o carte, apoi a primit ${de(c, 'lei')} de la bunici. Câți lei are acum?`, a - b + c, [a + b + c, a - b - c, a - b, a + c].filter((x) => x >= 0), rng, { visual: '💰', explicatie: `Întâi scădem ce a cheltuit: ${a} – ${b} = ${a - b}. Apoi adunăm ce a primit: ${a - b} + ${c} = ${a - b + c}.` });
    }],
  ]);
  L.adauga(M, 3, 'Înmulțirea și împărțirea', [
    ['tabla-inmultirii', 'Tabla înmulțirii', (rng, r) => inmultire(rng, r ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10])],
    ['tabla-impartirii', 'Tabla împărțirii', (rng, r) => impartire(rng, r ? [2, 5, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10])],
    ['inmultire-3', 'Înmulțirea unui număr cu un număr de o cifră', (rng, r) => {
      const a = range(11, r ? 30 : 250, rng);
      const b = range(2, r ? 4 : 9, rng);
      const z = Math.floor(a / 10) * 10;
      return ex(`${a} × ${b} = ?`, num(a * b), nr(a * b, rng, { pas: b }), rng, { explicatie: `Descompunem: ${z} × ${b} = ${z * b} și ${a - z} × ${b} = ${(a - z) * b}; adunăm: ${z * b} + ${(a - z) * b} = ${a * b}.` });
    }],
    ['ordinea-operatiilor', 'Ordinea efectuării operațiilor', (rng, r) => ordine(rng, r)],
    ['probleme-inmultire-3', 'Probleme cu înmulțiri și împărțiri', (rng, r) => problemaInmultire(rng, r ? 5 : 10, r)],
  ]);
  L.adauga(M, 3, 'Fracții', [
    ['fractii-3', 'Fracțiile: doimi, treimi, pătrimi…', [
      ['Cum se numește o parte dintr-un întreg împărțit în 2 părți egale?', 'o doime (1/2)', 'o treime (1/3)|o pătrime (1/4)|un întreg', '🍕', 'Întregul împărțit în 2 părți egale: fiecare parte este 1/2.'],
      ['Cum se numește o parte dintr-un întreg împărțit în 4 părți egale?', 'o pătrime (1/4)', 'o doime (1/2)|o treime (1/3)|o optime (1/8)', '🍫', 'Pătrimea se mai numește și sfert.'],
      ['Câte pătrimi are un întreg?', '4', '2|3|8', '🟩', '4/4 = 1 întreg.'],
      ['Câte treimi are un întreg?', '3', '2|4|6', '', '3/3 = 1 întreg.'],
      ['Care fracție este mai mare: 1/2 sau 1/4?', '1/2', '1/4|sunt egale', '🍕', 'Cu cât împărțim întregul în mai multe părți, cu atât fiecare parte este mai mică.'],
      ['Care fracție este mai mică: 1/3 sau 1/10?', '1/10', '1/3|sunt egale', '', 'O zecime este mai mică decât o treime: întregul a fost împărțit în mai multe părți.'],
      ['În fracția 3/4, ce arată numărul 4 (numitorul)?', 'în câte părți egale am împărțit întregul', 'câte părți am luat|câți întregi avem|cât am mâncat'],
      ['În fracția 3/4, ce arată numărul 3 (numărătorul)?', 'câte părți am luat', 'în câte părți am împărțit întregul|câți întregi avem|nimic'],
      ['Un tort este tăiat în 8 felii egale. Ai mâncat 3. Ce fracție din tort ai mâncat?', '3/8', '8/3|3/5|5/8', '🎂', 'Numitorul (jos) = 8 felii în total; numărătorul (sus) = 3 felii luate.'],
    ]],
    ['fractie-din-numar-3', 'Jumătate, sfert, treime dintr-un număr', (rng, r) => fractieDinNumar(rng, [2, 3, 4], true)],
  ]);
  L.adauga(M, 3, 'Măsurări și geometrie', [
    ['unitati-3', 'Unități de măsură și transformări', (rng, r) => {
      const t = pick(rng, [['m', 'cm', 100], ['m', 'dm', 10], ['dm', 'cm', 10], ['cm', 'mm', 10], ['kg', 'g', 1000], ['l', 'ml', 1000], ['ore', 'minute', 60], ['lei', 'bani', 100]]);
      const n = range(2, r ? 5 : 9, rng);
      return ex(`${n} ${t[0]} = ? ${t[1]}`, num(n * t[2]), [n * 10, n * 100, n * 1000, n * 60].filter((x) => x !== n * t[2]).map(num), rng, { explicatie: `1 ${t[0]} = ${t[2]} ${t[1]}, deci ${n} ${t[0]} = ${n} × ${t[2]} = ${num(n * t[2])} ${t[1]}.` });
    }],
    ['perimetru-3', 'Perimetrul', (rng, r) => {
      if (rng() < 0.5) {
        const a = range(2, r ? 6 : 15, rng);
        return ex(`Un pătrat are latura de ${a} cm. Care este perimetrul lui?`, `${4 * a} cm`, [`${2 * a} cm`, `${3 * a} cm`, `${a * a} cm`, `${4 * a + 4} cm`], rng, { visual: '🟦', explicatie: `Perimetrul = suma tuturor laturilor: ${a} + ${a} + ${a} + ${a} = ${4 * a} cm.` });
      }
      const a = range(3, r ? 6 : 12, rng);
      const b = range(3, r ? 6 : 12, rng);
      const c = range(3, r ? 6 : 12, rng);
      return ex(`Un triunghi are laturile de ${a} cm, ${b} cm și ${c} cm. Care este perimetrul lui?`, `${a + b + c} cm`, [`${a + b} cm`, `${a + b + c + 1} cm`, `${a * 3} cm`, `${a + b + c - 2} cm`], rng, { visual: '🔺', explicatie: `Adunăm laturile: ${a} + ${b} + ${c} = ${a + b + c} cm.` });
    }],
    ['figuri-3', 'Unghiuri, poligoane, corpuri', [
      ['Câte unghiuri are un dreptunghi?', '4', '3|2|6', '▭', 'Dreptunghiul are 4 unghiuri drepte.'],
      ['Ce fel de unghiuri are un pătrat?', 'drepte', 'ascuțite|obtuze|rotunde', '🟥'],
      ['Cum se numește un poligon cu 5 laturi?', 'pentagon', 'hexagon|patrulater|triunghi', '⬟'],
      ['Cum se numește un poligon cu 6 laturi?', 'hexagon', 'pentagon|octogon|patrulater', '⬢', 'Fagurii albinelor au formă de hexagon.'],
      ['Câte muchii are un cub?', '12', '6|8|4', '🎲', 'Cubul are 12 muchii, 6 fețe și 8 vârfuri.'],
      ['Câte vârfuri are un cub?', '8', '6|12|4', '🎲'],
      ['Ce este un segment de dreaptă?', 'o porțiune de dreaptă cu două capete', 'o linie curbă|un punct|o dreaptă fără capete'],
      ['Ce figură are 4 laturi egale și 4 unghiuri drepte?', 'pătratul', 'dreptunghiul|triunghiul|cercul'],
    ]],
  ]);

  // =================================================================== CLASA a IV-a
  L.adauga(M, 4, 'Numerele naturale 0–1 000 000', [
    ['numere-0-1000000', 'Clase și ordine. Citirea numerelor', (rng) => {
      const n = range(10000, 999999, rng);
      const ord = pick(rng, [['sutelor de mii', 5], ['zecilor de mii', 4], ['miilor', 3], ['sutelor', 2]]);
      const s = String(n).padStart(6, '0');
      const c = s[5 - ord[1]];
      return ex(`Care este cifra ${ord[0]} în numărul ${num(n)}?`, c, s.split('').concat(String((Number(c) + 1) % 10)), rng, { explicatie: `Clasa miilor: ${s.slice(0, 3)}; clasa unităților: ${s.slice(3)}. Cifra ${ord[0]} este ${c}.` });
    }],
    ['comparare-4', 'Compararea și ordonarea numerelor', (rng) => compara(rng, 999999)],
    ['rotunjire-4', 'Rotunjirea numerelor', (rng) => rotunjire(rng, 999999, pick(rng, [10, 100, 1000]))],
  ]);
  L.adauga(M, 4, 'Operații cu numere naturale', [
    ['adunare-4', 'Adunarea și scăderea 0–1 000 000', (rng, r) => (rng() < 0.5 ? adunare(rng, r ? 10000 : 999999) : scadere(rng, r ? 10000 : 999999))],
    ['inmultire-4', 'Înmulțirea cu numere de două cifre', (rng, r) => {
      const a = range(11, r ? 30 : 99, rng);
      const b = range(11, r ? 15 : 60, rng);
      const z = Math.floor(b / 10) * 10;
      return ex(`${a} × ${b} = ?`, num(a * b), nr(a * b, rng, { pas: a }), rng, { explicatie: `${a} × ${z} = ${a * z}; ${a} × ${b - z} = ${a * (b - z)}; ${a * z} + ${a * (b - z)} = ${num(a * b)}.` });
    }],
    ['impartire-rest', 'Împărțirea cu rest', (rng, r) => {
      const d = range(2, r ? 5 : 9, rng);
      const c = range(2, r ? 9 : 99, rng);
      const rest = range(0, d - 1, rng);
      const D = d * c + rest;
      return ex(`${D} : ${d} = ? (cât și rest)`, `${c} rest ${rest}`, [`${c + 1} rest ${rest}`, `${c} rest ${(rest + 1) % d}`, `${c - 1} rest ${rest + d > 9 ? rest : rest + d}`, `${c} rest ${d}`], rng, { explicatie: `${d} × ${c} = ${d * c}, iar ${D} – ${d * c} = ${rest}. Restul este întotdeauna mai mic decât împărțitorul (${d}).` });
    }],
    ['ordinea-4', 'Ordinea operațiilor și parantezele', (rng, r) => ordine(rng, r)],
  ]);
  L.adauga(M, 4, 'Fracții', [
    ['fractii-comparare', 'Compararea fracțiilor', (rng) => {
      if (rng() < 0.5) {
        const d = range(3, 12, rng);
        const a = range(1, d - 1, rng);
        let b = range(1, d - 1, rng);
        if (b === a) b = a === 1 ? 2 : a - 1;
        const s = a > b ? '>' : '<';
        return ex(`Compară: ${a}/${d} ☐ ${b}/${d}`, s, ['<', '>', '='], rng, { explicatie: 'Fracțiile au același numitor: este mai mare cea cu numărătorul mai mare.' });
      }
      const a = range(2, 9, rng);
      let b = range(2, 9, rng);
      if (b === a) b = a + 1;
      const s = a < b ? '>' : '<';
      return ex(`Compară: 1/${a} ☐ 1/${b}`, s, ['<', '>', '='], rng, { explicatie: 'Numărătorii sunt egali: e mai mare fracția cu numitorul mai mic (părțile sunt mai mari).' });
    }],
    ['fractii-adunare', 'Adunarea și scăderea fracțiilor cu același numitor', (rng) => {
      const d = range(3, 12, rng);
      const a = range(1, d - 2, rng);
      const b = range(1, d - a, rng);
      if (rng() < 0.5) return ex(`${a}/${d} + ${b}/${d} = ?`, `${a + b}/${d}`, [`${a + b}/${2 * d}`, `${a + b + 1}/${d}`, `${a * b}/${d}`, `${Math.abs(a - b)}/${d}`], rng, { explicatie: `Numitorul rămâne ${d}; adunăm numărătorii: ${a} + ${b} = ${a + b}.` });
      return ex(`${a + b}/${d} – ${b}/${d} = ?`, `${a}/${d}`, [`${a}/0`, `${a + 1}/${d}`, `${a + 2 * b}/${d}`, `${a}/${2 * d}`], rng, { explicatie: `Numitorul rămâne ${d}; scădem numărătorii: ${a + b} – ${b} = ${a}.` });
    }],
    ['fractie-din-numar-4', 'Fracții dintr-un număr', (rng, r) => fractieDinNumar(rng, [2, 3, 4, 5, 10], r)],
  ]);
  L.adauga(M, 4, 'Probleme', [
    ['suma-diferenta', 'Aflarea a două numere din sumă și diferență', (rng, r) => {
      const mic = range(5, r ? 20 : 200, rng);
      const dif = range(2, r ? 10 : 100, rng);
      const S = 2 * mic + dif;
      const [p1, p2] = shuffle(rng, NUME_COPII);
      return ex(`${p1} și ${p2} au împreună ${de(S, 'timbre')}. ${p1} are cu ${dif} mai multe decât ${p2}. Câte timbre are ${p2}?`, mic, [mic + dif, S - dif, S / 2, mic + 1].filter((x) => Number.isInteger(x)), rng, { visual: '📮', explicatie: `Scădem diferența: ${S} – ${dif} = ${S - dif} = două părți egale. ${S - dif} : 2 = ${mic} (${p2}); ${p1} are ${mic} + ${dif} = ${mic + dif}.` });
    }],
    ['mers-invers', 'Metoda mersului invers', (rng, r) => {
      const x = range(2, r ? 10 : 50, rng);
      const a = range(2, 20, rng);
      const k = range(2, r ? 3 : 5, rng);
      const rez = (x + a) * k;
      return ex(`M-am gândit la un număr. I-am adunat ${a}, apoi am înmulțit rezultatul cu ${k} și am obținut ${rez}. La ce număr m-am gândit?`, x, [rez / k, rez - a, x + a, x + 1].filter((y) => Number.isInteger(y) && y !== x), rng, { visual: '🤔', explicatie: `Mergem invers: ${rez} : ${k} = ${rez / k}, apoi ${rez / k} – ${a} = ${x}.` });
    }],
    ['probleme-4', 'Probleme cu mai multe operații', (rng, r) => {
      const buc = range(2, r ? 5 : 12, rng);
      const pret = range(2, r ? 5 : 15, rng);
      const ai = buc * pret + range(1, 50, rng);
      return ex(`Ai ${de(ai, 'lei')}. Cumperi ${de(buc, 'caiete')}, fiecare cu ${de(pret, 'lei')}. Câți lei îți rămân?`, ai - buc * pret, [ai - buc - pret, buc * pret, ai - pret, ai + buc * pret], rng, { visual: '📒', explicatie: `Costul caietelor: ${buc} × ${pret} = ${de(buc * pret, 'lei')}. Rămân: ${ai} – ${buc * pret} = ${de(ai - buc * pret, 'lei')}.` });
    }],
  ]);
  L.adauga(M, 4, 'Geometrie și măsurări', [
    ['simetrie-arie', 'Axa de simetrie. Aria cu pătrățele', [
      ['Câte axe de simetrie are un pătrat?', '4', '2|1|0', '🟥', 'Două diagonale și două linii prin mijlocul laturilor: 4 axe.'],
      ['Câte axe de simetrie are un dreptunghi (care nu e pătrat)?', '2', '4|1|0', '▭', 'Liniile prin mijlocul laturilor opuse.'],
      ['Care literă are o axă de simetrie verticală?', 'A', 'F|G|J', '🔤', 'Dacă îndoim litera A pe mijloc, cele două părți se suprapun.'],
      ['Un dreptunghi este acoperit de 3 rânduri a câte 5 pătrățele. Câte pătrățele are aria lui?', '15', '8|16|10', '🟩', 'Aria = 3 × 5 = 15 pătrățele.'],
      ['Un pătrat are latura de 4 pătrățele. Câte pătrățele îl acoperă?', '16', '8|12|4', '🟦', '4 × 4 = 16.'],
      ['Câte fețe are un cuboid (paralelipiped)?', '6', '4|8|12', '📦'],
      ['Câte muchii are un cuboid?', '12', '6|8|10', '📦'],
      ['Ce figură obținem dacă desfășurăm fața laterală a unui cilindru?', 'un dreptunghi', 'un cerc|un triunghi|un pătrat mic', '🥫'],
    ]],
    ['perimetru-4', 'Perimetrul pătratului și al dreptunghiului', (rng, r) => {
      const Lg = range(5, r ? 10 : 40, rng);
      const l = range(2, Lg - 1, rng);
      return ex(`Un dreptunghi are lungimea de ${Lg} m și lățimea de ${l} m. Care este perimetrul?`, `${2 * (Lg + l)} m`, [`${Lg + l} m`, `${Lg * l} m`, `${2 * Lg + l} m`, `${2 * (Lg + l) + 2} m`], rng, { visual: '▭', explicatie: `P = 2 × (L + l) = 2 × (${Lg} + ${l}) = 2 × ${Lg + l} = ${2 * (Lg + l)} m.` });
    }],
    ['timp-4', 'Măsurarea timpului', [
      ['Câți ani are un deceniu?', '10', '100|5|1000', '📆', 'Deceniu = 10 ani.'],
      ['Câți ani are un secol?', '100', '10|50|1000', '📆', 'Secol = 100 de ani.'],
      ['Câți ani are un mileniu?', '1000', '100|10|10000', '📆', 'Mileniu = 1000 de ani.'],
      ['Câte zile are un an obișnuit?', '365', '360|300|366', '🗓️', 'Anul bisect are 366 de zile (februarie are 29).'],
      ['Câte zile are februarie într-un an bisect?', '29', '28|30|31'],
      ['În ce secol suntem (anul 2025)?', 'secolul XXI', 'secolul XX|secolul XIX|secolul XXII', '', 'Anii 2001–2100 formează secolul XXI.'],
      ['Câte secunde are un minut?', '60', '100|30|24'],
      ['Câte minute au 2 ore și jumătate?', '150', '120|250|90', '⏰', '2 × 60 + 30 = 150 de minute.'],
    ]],
  ]);
})();
