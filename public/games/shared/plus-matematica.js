/*
 * Mai multe exerciții la matematică: probleme cu personaje și obiecte diferite, numere lipsă,
 * transformări, figuri. Generate la fiecare joc, ca întrebările să nu se repete.
 */
(function () {
  'use strict';
  const L = window.JOCURI_LECTII;
  const S = L.sablon;
  const { pick, range, num, de, exercitiu, shuffle } = L.util;
  const M = 'matematica';
  const ex = (prompt, corect, gresite, rng, extra) => exercitiu(M, null, prompt, String(corect), gresite.map(String), rng, extra);
  /** Variante greșite apropiate, fără negative și fără răspunsul corect. */
  const langa = (n, rng, pas = 1, min = 0, max = Infinity) => shuffle(rng, [...new Set([n + pas, n - pas, n + 2 * pas, n - 2 * pas, n + 10, n - 10, n + 1, n - 1])].filter((x) => x >= min && x <= max && x !== n)).slice(0, 4);

  const NUME = ['Ana', 'Mihai', 'Ioana', 'Radu', 'Maria', 'Andrei', 'Elena', 'Matei', 'Sofia', 'Luca', 'Daria', 'Tudor', 'Bianca', 'Vlad', 'Irina', 'Ștefan', 'Alina', 'Victor', 'Carla', 'Paul'];
  const LUCRURI = [['mere', '🍎'], ['pere', '🍐'], ['baloane', '🎈'], ['creioane', '✏️'], ['bomboane', '🍬'], ['cărți', '📚'], ['flori', '🌷'], ['mașinuțe', '🚗'], ['nuci', '🌰'], ['timbre', '📮'], ['abțibilduri', '⭐'], ['bile', '🔵'], ['ouă', '🥚'], ['scoici', '🐚'], ['căpșuni', '🍓'], ['cireșe', '🍒'], ['jetoane', '🪙'], ['cuburi', '🧱']];
  const LOCURI = [['Pe o creangă', 'vrăbiuțe', '🐦', 'zboară'], ['Într-un lac', 'rățuște', '🦆', 'pleacă'], ['În parc', 'copii', '🧒', 'pleacă acasă'], ['Într-un acvariu', 'peștișori', '🐟', 'sunt mutați în alt acvariu'], ['Pe o floare', 'fluturi', '🦋', 'zboară'], ['În autobuz', 'călători', '🚌', 'coboară'], ['Într-o cutie', 'creioane', '✏️', 'sunt luate']];

  /** Probleme de adunare și scădere, cu numere date. */
  function problemaPlus(rng, a, b) {
    const c = a + b;
    const f = rng();
    if (f < 0.4) {
      const [o, e] = pick(rng, LUCRURI);
      const p = pick(rng, NUME);
      return ex(`${p} are ${de(a, o)} și mai primește ${b}. Câte ${o} are acum?`, c, langa(c, rng), rng, { visual: e, explicatie: `${a} + ${b} = ${c}` });
    }
    if (f < 0.7) {
      const [loc, cine, e] = pick(rng, LOCURI);
      return ex(`${loc} sunt ${de(a, cine)}. Mai vin ${b}. Câți (câte) ${cine} sunt acum?`, c, langa(c, rng), rng, { visual: e, explicatie: `${a} + ${b} = ${c}` });
    }
    const [p, q] = shuffle(rng, NUME).slice(0, 2);
    const [o, e] = pick(rng, LUCRURI);
    return ex(`${p} are ${de(a, o)}. ${q} are cu ${b} mai multe. Câte ${o} are ${q}?`, c, langa(c, rng), rng, { visual: e, explicatie: `„Cu ${b} mai multe” înseamnă că adunăm: ${a} + ${b} = ${c}` });
  }
  function problemaMinus(rng, a, b) {
    const c = a - b;
    const f = rng();
    if (f < 0.4) {
      const [o, e] = pick(rng, LUCRURI);
      const p = pick(rng, NUME);
      return ex(`${p} are ${de(a, o)} și dă ${b} unui prieten. Câte ${o} îi rămân?`, c, langa(c, rng), rng, { visual: e, explicatie: `${a} − ${b} = ${c}` });
    }
    if (f < 0.7) {
      const [loc, cine, e, pleaca] = pick(rng, LOCURI);
      return ex(`${loc} sunt ${de(a, cine)}. ${b} ${pleaca}. Câți (câte) ${cine} rămân?`, c, langa(c, rng), rng, { visual: e, explicatie: `${a} − ${b} = ${c}` });
    }
    const [p, q] = shuffle(rng, NUME).slice(0, 2);
    const [o, e] = pick(rng, LUCRURI);
    return ex(`${p} are ${de(a, o)}. ${q} are cu ${b} mai puține. Câte ${o} are ${q}?`, c, langa(c, rng), rng, { visual: e, explicatie: `„Cu ${b} mai puține” înseamnă că scădem: ${a} − ${b} = ${c}` });
  }
  /** Adunare: calcul, termen lipsă, problemă, „care adunare dă…”. */
  function formeAdunare(rng, a, b) {
    const c = a + b;
    const f = Math.floor(rng() * 6);
    if (f === 0) return ex(`${num(a)} + ? = ${num(c)}`, b, langa(b, rng), rng, { explicatie: `${num(c)} − ${num(a)} = ${num(b)}` });
    if (f === 1) return ex(`? + ${num(b)} = ${num(c)}`, a, langa(a, rng), rng, { explicatie: `${num(c)} − ${num(b)} = ${num(a)}` });
    if (f === 2) return ex(`Care adunare are rezultatul ${num(c)}?`, `${a} + ${b}`, [`${a} + ${b + 1}`, `${Math.max(0, a - 1)} + ${b}`, `${a + 2} + ${b}`, `${a} + ${b + 10}`].filter((x) => x !== `${a} + ${b}`), rng);
    if (f === 3) return ex(`Ce număr este cu ${num(b)} mai mare decât ${num(a)}?`, c, langa(c, rng), rng);
    return problemaPlus(rng, a, b);
  }
  function formeScadere(rng, a, b) {
    const c = a - b;
    const f = Math.floor(rng() * 6);
    if (f === 0) return ex(`${num(a)} − ? = ${num(c)}`, b, langa(b, rng), rng, { explicatie: `${num(a)} − ${num(c)} = ${num(b)}` });
    if (f === 1) return ex(`? − ${num(b)} = ${num(c)}`, a, langa(a, rng), rng, { explicatie: `${num(c)} + ${num(b)} = ${num(a)}` });
    if (f === 2) return ex(`Care scădere are rezultatul ${num(c)}?`, `${a} − ${b}`, [`${a} − ${b + 1}`, `${a + 1} − ${b}`, `${a} + ${b}`].filter((x) => x !== `${a} − ${b}`), rng);
    if (f === 3) return ex(`Ce număr este cu ${num(b)} mai mic decât ${num(a)}?`, c, langa(c, rng), rng);
    return problemaMinus(rng, a, b);
  }
  const ad = (min, max, trecere) => (rng, recap) => {
    let a, b;
    for (let t = 0; t < 100; t++) {
      a = range(min, (recap ? Math.ceil(max / 2) : max) - 1, rng);
      b = range(1, Math.max(1, (recap ? Math.ceil(max / 2) : max) - a), rng);
      if (trecere == null || ((a % 10) + (b % 10) >= 10) === trecere) break;
    }
    return formeAdunare(rng, a, b);
  };
  const sc = (max, trecere) => (rng, recap) => {
    let a, b;
    for (let t = 0; t < 100; t++) {
      a = range(2, recap ? Math.ceil(max / 2) : max, rng);
      b = range(1, a - 1, rng);
      if (trecere == null || (a % 10 < b % 10) === trecere) break;
    }
    return formeScadere(rng, a, b);
  };

  L.extinde('1-matematica-adunare-0-10', ad(0, 10, null), 150);
  L.extinde('1-matematica-scadere-0-10', sc(10, null), 150);
  L.extinde('1-matematica-adunare-0-20-cu', ad(2, 20, true), 200);
  L.extinde('1-matematica-scadere-0-20-cu', (rng, recap) => {
    const a = range(11, recap ? 15 : 18, rng);
    const b = range(a - 9, 9, rng);
    return formeScadere(rng, a, Math.max(2, b));
  }, 200);

  // Vecinii numerelor 0–10
  L.extinde('1-matematica-vecini-0-10', (rng) => {
    const n = range(1, 9, rng);
    const f = Math.floor(rng() * 6);
    if (f === 0) return ex(`Care sunt vecinii numărului ${n}?`, `${n - 1} și ${n + 1}`, [`${n} și ${n + 1}`, `${n - 2} și ${n + 2}`, `${n - 1} și ${n}`, `${n + 1} și ${n + 2}`].filter((x) => !x.includes('-')), rng, { explicatie: `Vecinii sunt numărul dinainte (${n - 1}) și cel de după (${n + 1}).` });
    if (f === 1) return ex(`Ce număr se află între ${n - 1} și ${n + 1}?`, n, langa(n, rng, 1, 0, 10), rng);
    if (f === 2) return ex(`Ce număr lipsește?  ${n - 1}, ___, ${n + 1}`, n, langa(n, rng, 1, 0, 10), rng);
    if (f === 3) {
      const [o, e] = pick(rng, LUCRURI);
      return ex(`Câte ${o} sunt cu una mai multe decât acestea?`, n + 1, langa(n + 1, rng), rng, { visual: e.repeat(n), explicatie: `Sunt ${n}; cu una mai multe: ${n + 1}.` });
    }
    if (f === 4) {
      const [o, e] = pick(rng, LUCRURI);
      return ex(`Câte ${o} sunt cu una mai puține decât acestea?`, n - 1, langa(n - 1, rng), rng, { visual: e.repeat(n), explicatie: `Sunt ${n}; cu una mai puține: ${n - 1}.` });
    }
    const p = pick(rng, NUME);
    return ex(`${p} are ${n} ani. Câți ani va avea peste un an?`, n + 1, langa(n + 1, rng), rng, { visual: '🎂' });
  }, 60);

  // Numerele 0–31
  const CUV = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă', 'zece', 'unsprezece', 'doisprezece', 'treisprezece', 'paisprezece', 'cincisprezece', 'șaisprezece', 'șaptesprezece', 'optsprezece', 'nouăsprezece'];
  const cuvant = (n) => (n < 20 ? CUV[n] : `${['', '', 'douăzeci', 'treizeci'][Math.floor(n / 10)]}${n % 10 ? ` și ${n % 10 === 1 ? 'unu' : n % 10 === 2 ? 'doi' : CUV[n % 10]}` : ''}`);
  L.extinde('1-matematica-numere-0-31', (rng) => {
    const n = range(0, 31, rng);
    const f = Math.floor(rng() * 6);
    const alte = langa(n, rng, 1, 0, 31);
    if (f === 0) return ex(`Cum se scrie cu cifre numărul „${cuvant(n)}”?`, n, alte, rng);
    if (f === 1) return ex(`Cum se citește numărul ${n}?`, cuvant(n), alte.map(cuvant), rng);
    if (f === 2 && n >= 10) return ex(`Câte zeci și câte unități are numărul ${n}?`, `${Math.floor(n / 10)} zeci și ${n % 10} unități`, [`${n % 10} zeci și ${Math.floor(n / 10)} unități`, `${Math.floor(n / 10) + 1} zeci și ${n % 10} unități`, `${Math.floor(n / 10)} zeci și ${(n % 10) + 1} unități`].filter((x, i, a) => a.indexOf(x) === i), rng);
    if (f === 3 && n >= 10) return ex(`Ce număr are ${Math.floor(n / 10)} ${Math.floor(n / 10) === 1 ? 'zece' : 'zeci'} și ${n % 10} unități?`, n, [n % 10 * 10 + Math.floor(n / 10), ...alte].filter((x) => x !== n && x <= 39), rng);
    if (f === 4) {
      const lista = shuffle(rng, [n, ...alte.slice(0, 3)]);
      const mare = rng() < 0.5;
      const c = mare ? Math.max(...lista) : Math.min(...lista);
      return ex(`Care este cel mai ${mare ? 'mare' : 'mic'} număr: ${lista.join(', ')}?`, c, lista.filter((x) => x !== c), rng);
    }
    return ex(`Ce număr este „${cuvant(n)}”?`, n, alte, rng);
  }, 120);
  L.extinde('1-matematica-zeci-intregi', (rng) => {
    const a = range(1, 8, rng) * 10;
    const b = range(1, (100 - a) / 10, rng) * 10;
    return rng() < 0.5 ? formeAdunare(rng, a, b) : formeScadere(rng, a + b, b);
  }, 80);

  // Figuri plane
  const FIGURI = [['🔺', 'triunghi', 'triunghiuri'], ['🟦', 'pătrat', 'pătrate'], ['🔴', 'cerc', 'cercuri'], ['▬', 'dreptunghi', 'dreptunghiuri']];
  L.extinde('1-matematica-figuri-plane', (rng) => {
    const [e, nume, plural] = pick(rng, FIGURI);
    const k = range(1, 6, rng);
    const altele = FIGURI.filter((x) => x[0] !== e);
    const sir = shuffle(rng, [...Array(k).fill(e), ...Array.from({ length: range(2, 5, rng) }, () => pick(rng, altele)[0])]);
    return ex(`Câte ${plural} sunt în șir?`, k, langa(k, rng, 1, 0), rng, { visual: sir.join(''), explicatie: `Numărăm doar figurile de tip ${nume}: ${k}.` });
  }, 80);
  L.extinde('1-matematica-figuri-plane', ...S.perechi('roata bicicletei=cerc=🚲;moneda=cerc=🪙;farfuria=cerc=🍽️;ceasul de perete=cerc=🕰️;luna plină=cerc=🌕;nasturele=cerc;tabla din clasă=dreptunghi=🟫;ușa=dreptunghi=🚪;cartea=dreptunghi=📕;telefonul=dreptunghi=📱;plicul=dreptunghi=✉️;covorul=dreptunghi;fața zarului=pătrat=🎲;tabla de șah=pătrat=♟️;batista=pătrat;o fereastră cu laturile egale=pătrat=🪟;semnul „Cedează trecerea”=triunghi=⚠️;acoperișul casei desenate=triunghi=🏠;felia de pizza=triunghi=🍕;steguletul=triunghi=🚩;felia de pepene=triunghi=🍉;cortul=triunghi=⛺', (a) => `Ce formă are ${a}?`, null, M));
  L.extinde('1-matematica-figuri-plane', [
    ['Ce figură nu are colțuri?', 'cercul', 'pătratul|triunghiul|dreptunghiul', '⭕'],
    ['Ce figură are 3 colțuri?', 'triunghiul', 'pătratul|cercul|dreptunghiul', '🔺'],
    ['Câte laturi are un dreptunghi?', '4', '3|2|5', '▬'],
    ['Ce figură are toate cele 4 laturi egale?', 'pătratul', 'dreptunghiul|triunghiul|cercul', '🟦'],
    ['Câte colțuri au împreună un triunghi și un pătrat?', '7', '6|8|5', '🔺'],
  ]);

  // Măsurări (clasa I): bani, zile, ore
  const ZILE = ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică'];
  const ORE = ['', '🕐', '🕑', '🕒', '🕓', '🕔', '🕕', '🕖', '🕗', '🕘', '🕙', '🕚', '🕛'];
  L.extinde('1-matematica-masurari-1', (rng) => {
    const f = Math.floor(rng() * 5);
    if (f === 0) {
      const a = pick(rng, [1, 5, 10]);
      const b = pick(rng, [1, 5, 10]);
      const c = rng() < 0.5 ? 0 : pick(rng, [1, 5]);
      const s = a + b + c;
      return ex(`Câți lei sunt: ${[a, b, c].filter(Boolean).map((x) => (x === 1 ? 'o monedă de 1 leu' : `o bancnotă de ${x} lei`)).join(', ')}?`, `${s} lei`, langa(s, rng, 1, 1).map((x) => `${x} lei`), rng, { visual: '💰' });
    }
    if (f === 1) {
      const i = range(0, 6, rng);
      const k = range(1, 3, rng);
      return ex(`Azi este ${ZILE[i]}. Ce zi va fi peste ${k === 1 ? 'o zi' : `${k} zile`}?`, ZILE[(i + k) % 7], ZILE.filter((_, j) => j !== (i + k) % 7), rng, { visual: '📅' });
    }
    if (f === 2) {
      const h = range(1, 12, rng);
      return ex('Ce oră arată ceasul?', `ora ${h}`, [`ora ${(h % 12) + 1}`, `ora ${((h + 10) % 12) + 1}`, `ora ${((h + 5) % 12) + 1}`], rng, { visual: ORE[h] });
    }
    if (f === 3) {
      const a = range(2, 9, rng);
      const b = range(1, 10 - a, rng);
      const [p] = shuffle(rng, NUME);
      return ex(`${p} are ${a} lei și primește ${b} lei. Câți lei are?`, `${a + b} lei`, langa(a + b, rng, 1, 1).map((x) => `${x} lei`), rng, { visual: '🪙' });
    }
    const i = range(0, 6, rng);
    return ex(`Ce zi este înainte de ${ZILE[i]}?`, ZILE[(i + 6) % 7], ZILE.filter((_, j) => j !== (i + 6) % 7), rng, { visual: '📅' });
  }, 70);
  // [a|b|răspuns]
  const cmp = (intrebare, text) => text.split(';').map((r) => { const [a, b, bun] = r.split('|'); return [`${intrebare}: ${a} sau ${b}?`, bun === '1' ? a : b, bun === '1' ? b : a]; });
  L.extinde('1-matematica-masurari-1', [
    ...cmp('Ce este mai lung', 'un creion|un autobuz|2;o furnică|o șopârlă|2;o riglă|o bancă|2;o lingură|o masă|2;un tren|un pix|1;un pod|o carte|1;un șarpe|o râmă|1;un copac|o floare|1;o bicicletă|o cheie|1;o radieră|un covor|2'),
    ...cmp('Ce cântărește mai mult', 'o pană|o piatră|2;un măr|un pepene|2;o frunză|o carte groasă|2;un balon|o minge de fotbal|2;un ghiozdan plin|o bomboană|1;un cal|o pisică|1;un elefant|un iepure|1;o mașină|o bicicletă|1;un caiet|un dulap|2'),
    ...cmp('În ce vas încape mai multă apă', 'o cană|o găleată|2;un pahar|o cadă|2;o lingură|o oală|2;un butoi|o sticluță|1;o sticlă|un degetar|1;o piscină|o cană|1;o ceașcă|un acvariu|2'),
  ]);

  // Clasa a II-a: înmulțirea ca adunare repetată, tabla, împărțirea
  L.extinde('2-matematica-inmultire-adunare', (rng, recap) => {
    const a = range(2, recap ? 5 : 10, rng);
    const b = range(2, 5, rng);
    const sir = Array(b).fill(a).join(' + ');
    const f = Math.floor(rng() * 4);
    if (f === 0) return ex(`${sir} = ? × ?`, `${b} × ${a}`, [`${a} × ${a}`, `${b} × ${b}`, `${b + 1} × ${a}`, `${b} × ${a + 1}`], rng, { explicatie: `Îl adunăm pe ${a} de ${b} ori: ${b} × ${a}.` });
    if (f === 1) return ex(`Cum scriem ${b} × ${a} ca adunare?`, sir, [Array(a).fill(b + 1).join(' + '), Array(b + 1).fill(a).join(' + '), `${b} + ${a}`].filter((x) => x !== sir), rng, { explicatie: `${b} × ${a} înseamnă ${a} luat de ${b} ori.` });
    if (f === 2) {
      const [o, e] = pick(rng, LUCRURI);
      return ex(`Sunt ${b} grupe a câte ${de(a, o)}. Câte ${o} sunt în total?`, a * b, langa(a * b, rng, a), rng, { visual: Array(b).fill(e.repeat(Math.min(a, 5))).join('  '), explicatie: `${sir} = ${b} × ${a} = ${a * b}` });
    }
    return ex(`${sir} = ?`, a * b, langa(a * b, rng, a), rng, { explicatie: `${b} × ${a} = ${a * b}` });
  }, 100);
  function tabla(factori) {
    return (rng) => {
      const a = pick(rng, factori);
      const b = range(0, 10, rng);
      const c = a * b;
      const f = Math.floor(rng() * 6);
      if (f === 0) return ex(`${a} × ? = ${c}`, b, langa(b, rng), rng, { explicatie: `${a} × ${b} = ${c}` });
      if (f === 1 && b > 0) {
        const [o, e] = pick(rng, LUCRURI);
        const p = pick(rng, NUME);
        return ex(`${p} are ${b} pungi cu câte ${de(a, o)}. Câte ${o} are în total?`, c, langa(c, rng, a), rng, { visual: e, explicatie: `${b} × ${a} = ${c}` });
      }
      if (f === 2) return ex(a <= 3 ? `Cât este ${a === 2 ? 'dublul' : 'triplul'} lui ${b}?` : `Cât fac ${a} grupe a câte ${b}?`, c, langa(c, rng, a), rng, { explicatie: `${a} × ${b} = ${c}` });
      if (f === 3) return ex(`Care înmulțire are rezultatul ${c}?`, `${a} × ${b}`, [`${a} × ${b + 1}`, `${a + 1} × ${b}`, `${a} + ${b}`].filter((x) => x !== `${a} × ${b}`), rng);
      if (f === 4) return ex(`${b} × ${a} = ?`, c, langa(c, rng, a), rng, { explicatie: `Ordinea factorilor nu schimbă produsul: ${b} × ${a} = ${a} × ${b} = ${c}.` });
      return b ? ex(`Ce număr este de ${a} ori mai mare decât ${b}?`, c, langa(c, rng, a), rng) : ex(`${a} × 0 = ?`, 0, [a, 1, 10], rng);
    };
  }
  L.extinde('2-matematica-tabla-2-5', tabla([2, 3, 4, 5]), 120);
  L.extinde('2-matematica-tabla-6-10', tabla([6, 7, 8, 9, 10]), 150);
  L.extinde('3-matematica-tabla-inmultirii', tabla([2, 3, 4, 5, 6, 7, 8, 9, 10]), 100);
  function imp(divizori) {
    return (rng) => {
      const a = pick(rng, divizori);
      const b = range(1, 10, rng);
      const c = a * b;
      const f = Math.floor(rng() * 5);
      const [o, e] = pick(rng, LUCRURI);
      if (f === 0) return ex(`${c} ${o} se împart în mod egal la ${a} copii. Câte primește fiecare?`, b, langa(b, rng, 1, 1), rng, { visual: e, explicatie: `${c} : ${a} = ${b}` });
      if (f === 1) return ex(`${c} : ? = ${b}`, a, langa(a, rng, 1, 1), rng, { explicatie: `${c} : ${a} = ${b}, pentru că ${a} × ${b} = ${c}` });
      if (f === 2) return ex(`Câte grupe de câte ${a} ${o} faci din ${c} ${o}?`, b, langa(b, rng, 1, 1), rng, { visual: e, explicatie: `${c} : ${a} = ${b}` });
      if (f === 3) return ex(`Ce număr este de ${a} ori mai mic decât ${c}?`, b, langa(b, rng, 1, 1), rng, { explicatie: `${c} : ${a} = ${b}` });
      return ex(`${c} : ${a} = ?`, b, langa(b, rng, 1, 1), rng, { explicatie: `${a} × ${b} = ${c}, deci ${c} : ${a} = ${b}` });
    };
  }
  L.extinde('2-matematica-impartire-2', imp([2, 3, 4, 5, 10]), 120);
  L.extinde('3-matematica-tabla-impartirii', imp([2, 3, 4, 5, 6, 7, 8, 9, 10]), 100);

  // Corpuri geometrice
  L.extinde('2-matematica-corpuri', ...S.grupe({
    'cub': 'zarul;cubul Rubik;un cub de zahăr;o cutie de cadou cu toate fețele pătrate;un cub de joacă',
    'cuboid (paralelipiped)': 'cutia de chibrituri;cărămida;cutia de pantofi;dulapul;cartea groasă;frigiderul;acvariul',
    'sferă': 'mingea;globul pământesc;portocala;bila;mărgeaua rotundă;globul de Crăciun;pepenele verde',
    'cilindru': 'doza de suc;lumânarea;un creion rotund (fără vârf);tubul de hârtie;oala;bușteanul;paharul drept',
    'con': 'cornetul de înghețată;coiful de petrecere;conul de semnalizare din trafic;pâlnia;vârful creionului ascuțit',
  }, { din: (x) => `Cu ce corp geometric seamănă ${x}?`, care: (g) => `Ce obiect are forma ${{ 'cub': 'unui cub', 'sferă': 'unei sfere', 'cilindru': 'unui cilindru', 'con': 'unui con' }[g] || 'unui cuboid'}?` }));
  L.extinde('2-matematica-corpuri', [
    ['Câte fețe are un cuboid?', '6', '4|8|12', '📦'], ['Câte muchii are un cuboid?', '12', '6|8|10', '📦'], ['Câte vârfuri are un cuboid?', '8', '6|12|4', '📦'],
    ['Câte vârfuri are un cub?', '8', '6|4|12', '🎲'], ['Câte muchii are un cub?', '12', '8|6|10', '🎲'],
    ['Câte vârfuri are un con?', '1', '0|2|3', '🍦'], ['Câte baze are un cilindru?', '2', '1|0|3', '🥫'], ['Câte vârfuri are sfera?', '0', '1|2|8', '⚽'],
    ['Ce corp are o singură bază și un vârf?', 'conul', 'cilindrul|cubul|sfera', '🍦'], ['Ce corp are două baze în formă de cerc?', 'cilindrul', 'conul|cubul|sfera', '🥫'],
    ['Care corp nu se poate rostogoli?', 'cubul', 'sfera|cilindrul|conul', '🎲'], ['Ce figură are baza cilindrului?', 'cerc', 'pătrat|triunghi|dreptunghi', '🥫'],
  ]);

  // Unități de măsură (clasa a II-a)
  L.extinde('2-matematica-masurari-2', (rng) => {
    const f = Math.floor(rng() * 7);
    const n = range(2, 9, rng);
    if (f === 0) return ex(`${n} m = ? cm`, n * 100, [n * 10, n * 1000, n + 100, (n + 1) * 100], rng, { explicatie: `1 m = 100 cm, deci ${n} m = ${n * 100} cm.` });
    if (f === 1) return ex(`Câte minute au ${n} ore?`, n * 60, [n * 100, n * 10, (n + 1) * 60, n * 30], rng, { explicatie: `1 oră = 60 de minute; ${n} × 60 = ${n * 60}.` });
    if (f === 2) return ex(`Câte zile au ${n} săptămâni?`, n * 7, [n * 5, n * 10, (n + 1) * 7, n * 7 - 1], rng, { explicatie: `O săptămână are 7 zile; ${n} × 7 = ${n * 7}.` });
    if (f === 3) return ex(`${n} lei = ? bani`, n * 100, [n * 10, n * 1000, (n + 1) * 100], rng, { explicatie: `1 leu = 100 de bani.` });
    if (f === 4) {
      const h = range(1, 11, rng);
      const m = pick(rng, [15, 30, 45]);
      const t = m === 30 ? `${h} și jumătate` : m === 15 ? `${h} și un sfert` : `${h + 1} fără un sfert`;
      return ex(`Ceasul arată ${h}:${m}. Cum spunem?`, t, [`${h} și jumătate`, `${h} și un sfert`, `${h + 1} fără un sfert`, `${h} fix`].filter((x) => x !== t), rng, { visual: '🕰️' });
    }
    if (f === 5) {
      const a = range(10, 80, rng);
      const b = range(5, 100 - a, rng);
      return ex(`O panglică are ${a} cm. Mai lipim ${b} cm. Ce lungime are acum?`, `${a + b} cm`, langa(a + b, rng, 1, 1).map((x) => `${x} cm`), rng, { visual: '🎀' });
    }
    const a = range(2, 9, rng);
    const b = range(1, 9, rng);
    return ex(`Un vas are ${a} litri de apă. Mai turnăm ${b} litri. Câți litri sunt acum?`, `${a + b} l`, langa(a + b, rng, 1, 1).map((x) => `${x} l`), rng, { visual: '🪣' });
  }, 140);

  // Cifrele romane
  const roman = (n) => [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, '');
  L.extinde('3-matematica-numere-romane', (rng, recap) => {
    const n = range(1, recap ? 20 : 100, rng);
    const alte = [n + 1, n - 1, n + 4, n + 10, n - 5, n + 5].filter((x) => x > 0 && x !== n);
    const f = Math.floor(rng() * 4);
    if (f === 0) return ex(`Ce număr este scris cu cifre romane: ${roman(n)}?`, n, alte, rng, { explicatie: `I = 1, V = 5, X = 10, L = 50, C = 100. ${roman(n)} = ${n}.` });
    if (f === 1) return ex(`Cum se scrie ${n} cu cifre romane?`, roman(n), alte.map(roman), rng, { explicatie: `${n} = ${roman(n)}` });
    if (f === 2) {
      const m = pick(rng, alte);
      const mare = Math.max(n, m);
      return ex(`Care număr este mai mare: ${roman(n)} sau ${roman(m)}?`, roman(mare), [roman(Math.min(n, m))], rng, { explicatie: `${roman(n)} = ${n}, ${roman(m)} = ${m}.` });
    }
    const a = range(1, 30, rng);
    const b = range(1, 20, rng);
    return ex(`${roman(a)} + ${roman(b)} = ?`, roman(a + b), [a + b + 1, a + b - 1, a + b + 10, a + b - 5].filter((x) => x > 0).map(roman), rng, { explicatie: `${a} + ${b} = ${a + b} = ${roman(a + b)}` });
  }, 200);

  // Fracții
  const PARTI = ['', 'întreg', 'doime', 'treime', 'pătrime', 'cincime', 'șesime', 'șeptime', 'optime', 'noime', 'zecime'];
  const PARTI_PL = ['', 'întregi', 'doimi', 'treimi', 'pătrimi', 'cincimi', 'șesimi', 'șeptimi', 'optimi', 'noimi', 'zecimi'];
  const MANCARE = [['O pizza este tăiată', '🍕', 'felii'], ['Un tort este tăiat', '🎂', 'felii'], ['O ciocolată este ruptă', '🍫', 'pătrățele'], ['O plăcintă este tăiată', '🥧', 'bucăți'], ['Un pepene este tăiat', '🍉', 'felii'], ['O pâine este tăiată', '🍞', 'felii']];
  L.extinde('3-matematica-fractii-3', (rng) => {
    const n = range(2, 10, rng);
    const f = Math.floor(rng() * 6);
    if (f === 0) return ex(`Un întreg este împărțit în ${n} părți egale. Cum se numește o parte?`, `o ${PARTI[n]} (1/${n})`, [2, 3, 4, 5, 8, 10].filter((x) => x !== n).map((x) => `o ${PARTI[x]} (1/${x})`), rng);
    if (f === 1) return ex(`Câte ${PARTI_PL[n]} are un întreg?`, n, langa(n, rng, 1, 2), rng, { explicatie: `${n}/${n} = 1 întreg.` });
    if (f === 2) {
      let m = range(2, 10, rng);
      if (m === n) m = n === 10 ? 9 : n + 1;
      const mare = rng() < 0.5;
      const c = mare ? Math.min(n, m) : Math.max(n, m);
      return ex(`Care fracție este mai ${mare ? 'mare' : 'mică'}: 1/${n} sau 1/${m}?`, `1/${c}`, [`1/${c === n ? m : n}`, 'sunt egale'], rng, { explicatie: 'Cu cât întregul e împărțit în mai multe părți, cu atât o parte e mai mică.' });
    }
    const [ce, e, bucati] = pick(rng, MANCARE);
    const k = range(1, n - 1, rng);
    if (f === 3) return ex(`${ce} în ${n} ${bucati} egale. Ai mâncat ${k}. Ce fracție ai mâncat?`, `${k}/${n}`, [`${n}/${k}`, `${n - k}/${n}`, `${k}/${n + 1}`, `1/${n}`].filter((x) => x !== `${k}/${n}`), rng, { visual: e });
    if (f === 4) return ex(`${ce} în ${n} ${bucati} egale. S-au mâncat ${k}. Ce fracție a rămas?`, `${n - k}/${n}`, [`${k}/${n}`, `${n}/${n - k}`, `${n - k}/${k}`, `1/${n}`].filter((x) => x !== `${n - k}/${n}`), rng, { visual: e, explicatie: `Au rămas ${n} − ${k} = ${n - k} părți din ${n}.` });
    return ex(`În fracția ${k}/${n}, care este numitorul?`, n, [k, n + k, n - 1].filter((x) => x !== n && x > 0), rng, { explicatie: 'Numitorul se scrie sub linia de fracție și arată în câte părți egale am împărțit întregul.' });
  }, 150);
  L.extinde('3-matematica-fractie-din-numar-3', (rng, recap) => {
    const [nume, d] = pick(rng, [['jumătate', 2], ['o treime', 3], ['un sfert', 4], ['o cincime', 5], ['o zecime', 10]]);
    const r = range(1, recap ? 10 : 25, rng);
    const n = r * d;
    const f = Math.floor(rng() * 3);
    if (f === 0) return ex(`Cât este ${nume} din ${n}?`, r, langa(r, rng, 1, 1).concat(n - r), rng, { explicatie: `${n} : ${d} = ${r}` });
    const [o, e] = pick(rng, LUCRURI);
    const p = pick(rng, NUME);
    if (f === 1) return ex(`${p} are ${de(n, o)} și dă ${nume} din ele. Câte dă?`, r, langa(r, rng, 1, 1), rng, { visual: e, explicatie: `${n} : ${d} = ${r}` });
    return ex(`${p} are ${de(n, o)} și dă ${nume} din ele. Câte îi rămân?`, n - r, langa(n - r, rng, 1, 1).concat(r), rng, { visual: e, explicatie: `Dă ${n} : ${d} = ${r}; rămân ${n} − ${r} = ${n - r}.` });
  }, 150);
  L.extinde('3-matematica-unitati-3', (rng, recap) => {
    const t = pick(rng, [['m', 'cm', 100], ['m', 'dm', 10], ['dm', 'cm', 10], ['cm', 'mm', 10], ['kg', 'g', 1000], ['l', 'ml', 1000], ['l', 'dl', 10], ['ore', 'minute', 60], ['minute', 'secunde', 60], ['lei', 'bani', 100], ['săptămâni', 'zile', 7], ['ani', 'luni', 12]]);
    const n = range(2, recap ? 5 : 12, rng);
    if (rng() < 0.5) return ex(`${num(n * t[2])} ${t[1]} = ? ${t[0]}`, n, langa(n, rng, 1, 1), rng, { explicatie: `1 ${t[0]} = ${t[2]} ${t[1]}; ${num(n * t[2])} : ${t[2]} = ${n}.` });
    const a = range(1, 5, rng);
    const b = range(1, t[2] - 1, rng);
    return ex(`${a} ${t[0]} și ${b} ${t[1]} = ? ${t[1]}`, num(a * t[2] + b), [a * t[2] + b + 1, a + b, a * 10 + b, (a + 1) * t[2] + b].filter((x) => x !== a * t[2] + b).map(num), rng, { explicatie: `${a} × ${t[2]} + ${b} = ${num(a * t[2] + b)}` });
  }, 150);

  // Figuri și corpuri (clasa a III-a)
  const POLI = [[3, 'triunghi'], [4, 'patrulater'], [5, 'pentagon'], [6, 'hexagon'], [8, 'octogon']];
  L.extinde('3-matematica-figuri-3', (rng) => {
    const f = Math.floor(rng() * 5);
    if (f === 0) { const [n, p] = pick(rng, POLI); return ex(`Câte laturi are un ${p}?`, n, POLI.map((x) => x[0]).filter((x) => x !== n), rng); }
    if (f === 1) { const [n, p] = pick(rng, POLI); return ex(`Cum se numește un poligon cu ${n} laturi?`, p, POLI.map((x) => x[1]).filter((x) => x !== p), rng); }
    if (f === 2) { const a = range(2, 20, rng); return ex(`Un pătrat are latura de ${a} cm. Care este perimetrul?`, `${4 * a} cm`, [`${2 * a} cm`, `${a * a} cm`, `${4 * a + 2} cm`, `${3 * a} cm`].filter((x) => x !== `${4 * a} cm`), rng, { visual: '🟦', explicatie: `P = 4 × ${a} = ${4 * a} cm` }); }
    if (f === 3) { const a = range(5, 20, rng); const b = range(2, a - 1, rng); return ex(`Un dreptunghi are lungimea de ${a} cm și lățimea de ${b} cm. Care este perimetrul?`, `${2 * (a + b)} cm`, [`${a + b} cm`, `${a * b} cm`, `${2 * a + b} cm`, `${2 * (a + b) + 2} cm`].filter((x) => x !== `${2 * (a + b)} cm`), rng, { visual: '▬', explicatie: `P = ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} cm` }); }
    const [n, p] = pick(rng, POLI);
    return ex(`Câte vârfuri (colțuri) are un ${p}?`, n, POLI.map((x) => x[0]).filter((x) => x !== n), rng);
  }, 120);
  L.extinde('3-matematica-figuri-3', [
    ['Cum se numește unghiul ca un colț de caiet?', 'unghi drept', 'unghi ascuțit|unghi obtuz|unghi rotund', '📐'],
    ['Un unghi mai mic decât unghiul drept este…', 'ascuțit', 'obtuz|drept|alungit', '📐'],
    ['Un unghi mai mare decât unghiul drept este…', 'obtuz', 'ascuțit|drept|mic', '📐'],
    ['Cu ce verificăm dacă un unghi este drept?', 'cu echerul', 'cu compasul|cu radiera|cu cântarul', '📐'],
    ['Ce poligon are fiecare fagure al albinelor?', 'hexagon', 'pentagon|triunghi|pătrat', '🐝'],
    ['Câte fețe are un cub?', '6', '4|8|12', '🎲'],
    ['Ce linie nu are capete?', 'dreapta', 'segmentul|latura|unghiul'],
    ['Câte capete are un segment?', '2', '1|0|3'],
  ]);
  // Simetrie și arie (clasa a IV-a)
  L.extinde('4-matematica-simetrie-arie', (rng) => {
    const f = Math.floor(rng() * 4);
    const a = range(2, 9, rng);
    const b = range(2, 9, rng);
    if (f === 0) return ex(`Un dreptunghi este acoperit de ${a} rânduri a câte ${b} pătrățele. Câte pătrățele are aria lui?`, a * b, [a + b, 2 * (a + b), a * b + a, a * b - b].filter((x) => x !== a * b), rng, { visual: '🟩'.repeat(Math.min(b, 9)), explicatie: `${a} × ${b} = ${a * b} pătrățele` });
    if (f === 1) return ex(`Un pătrat are latura de ${a} pătrățele. Câte pătrățele îl acoperă?`, a * a, [4 * a, 2 * a, a * a + a].filter((x) => x !== a * a), rng, { visual: '🟦', explicatie: `${a} × ${a} = ${a * a}` });
    if (f === 2) return ex(`Un dreptunghi are ${a} cm și ${b} cm. Care este perimetrul?`, `${2 * (a + b)} cm`, [`${a + b} cm`, `${a * b} cm`, `${2 * (a + b) + 2} cm`].filter((x) => x !== `${2 * (a + b)} cm`), rng, { explicatie: `P = 2 × (${a} + ${b}) = ${2 * (a + b)} cm` });
    const arie = a * b;
    return ex(`Aria unui dreptunghi este de ${arie} pătrățele, iar o latură are ${a} pătrățele. Câte pătrățele are cealaltă latură?`, b, langa(b, rng, 1, 1), rng, { explicatie: `${arie} : ${a} = ${b}` });
  }, 150);
  L.extinde('4-matematica-simetrie-arie', ...S.grupe({
    'are axă de simetrie': 'A;H;M;O;T;U;V;W;X;Y;Î;8;0',
    'nu are axă de simetrie': 'F;G;J;L;N;P;R;S;Z;2;4;7',
  }, { din: (x) => `Litera sau cifra „${x}” are axă de simetrie?`, care: (g) => `Care dintre acestea ${g}?`, intrus: false }));
  // Timpul (clasa a IV-a)
  const SEC = (an) => Math.floor((an - 1) / 100) + 1;
  L.extinde('4-matematica-timp-4', (rng) => {
    const f = Math.floor(rng() * 6);
    const n = range(2, 9, rng);
    if (f === 0) { const an = range(1000, 2100, rng); const s = SEC(an); return ex(`În ce secol este anul ${an}?`, `secolul ${roman(s)}`, [s - 1, s + 1, s - 2].map((x) => `secolul ${roman(x)}`), rng, { explicatie: `Anii ${(s - 1) * 100 + 1}–${s * 100} formează secolul ${roman(s)}.` }); }
    if (f === 1) return ex(`Câți ani au ${n} decenii?`, n * 10, [n * 100, n, n * 12], rng);
    if (f === 2) return ex(`Câți ani au ${n} secole?`, n * 100, [n * 10, n * 1000, n * 60], rng);
    if (f === 3) { const m = range(1, 5, rng); return ex(`Câte minute au ${m} ore și ${n * 5} minute?`, m * 60 + n * 5, [m * 100 + n * 5, m * 60, (m + 1) * 60 + n * 5, m * 60 + n], rng); }
    if (f === 4) return ex(`Câte secunde au ${n} minute?`, n * 60, [n * 100, n * 10, (n + 1) * 60], rng);
    const zi = range(1, 20, rng);
    const luna = pick(rng, ['martie', 'aprilie', 'mai', 'iunie', 'octombrie', 'noiembrie']);
    return ex(`Azi este ${zi} ${luna}. Ce dată va fi peste o săptămână?`, `${zi + 7} ${luna}`, [`${zi + 6} ${luna}`, `${zi + 8} ${luna}`, `${zi + 10} ${luna}`], rng, { visual: '📅' });
  }, 150);
  L.extinde('4-matematica-timp-4', ...S.perechi('ianuarie=31;februarie (an obișnuit)=28;martie=31;aprilie=30;mai=31;iunie=30;iulie=31;august=31;septembrie=30;octombrie=31;noiembrie=30;decembrie=31', (a) => `Câte zile are luna ${a}?`, null, M));
})();
