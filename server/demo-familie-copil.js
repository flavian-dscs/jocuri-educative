'use strict';
// Școala demo: datele de acasă ale familiilor demo (copil). Apelat din server/demo-scoala.js, în aceeași tranzacție.
// Pentru fiecare copil al unei familii demo: progresul din jocurile și lecțiile de acasă, ca după câteva săptămâni
// de folosit aplicația (animăluțe, grădina, albumul, trofeele, șahul, muzeul, orașul, culorile, meseriile,
// magazinul, traseele, picturile, poveștile, cărțile, sporturile, insula, testele de unitate, recapitularea,
// lecțiile animate, garderoba, „Știai că?”). Totul pe măsura clasei copilului: la CP mai puțin, la a IV-a mai mult.
// Valorile urmează exact formatul scris de jocuri (aceleași id-uri de obiecte, plante, exponate, lecții).
// Ziua de azi rămâne liberă: plafoanele zilei (bănuți, ture) nu sunt atinse, ca la prezentare
// copilul să poată juca și câștiga.
const { one, all, run } = require('./db');

const Fm = () => require('./familie');

// tabelele scrise aici (toate au student_id cu ON DELETE CASCADE; sterge() le golește oricum explicit)
const TABELE = [
  'animale', 'gradina_strat', 'gradina_stare', 'gradina_ierbar', 'gradina_lunar', 'student_stickers', 'sticker_events',
  'album_lectii', 'album_animate', 'abtibilduri_joc', 'trofee_saptamana', 'test_saptamana', 'sah_lectii', 'sah_centuri',
  'sah_stare', 'sah_colectie', 'sah_zi', 'sah_probleme', 'sah_partide', 'sah_serie_premii', 'muzeu_exponate', 'muzeu_duel',
  'oras_meserii', 'oras_zi', 'oras_stare', 'oras_garaj', 'oras_case', 'oras_case_zi', 'culori_stare', 'culori_obiecte', 'culori_lumi', 'culori_zi',
  'meserii', 'meserii_nivele', 'meserii_zi', 'insigne', 'magazin', 'traseu_ture', 'trasee_copii_stele', 'trasee_copii_ture',
  'trasee_copii', 'student_desene', 'atelier_bani', 'povesti_copil', 'povesti_zi', 'noapte_povesti', 'scriem_copil',
  'cartile_partide', 'cartile_stare', 'jocuri_scoala_partide', 'jocuri_scoala_stare', 'sporturi_stare', 'sporturi_zi', 'lume_inimi', 'lumi', 'test_unitate', 'unitati_copil',
  'recap_familie', 'recap_familie_zi', 'animata_nivel', 'animata_efort', 'avatar_obiecte', 'stiai_zi',
  'dueluri_parinte', 'codare_rezolvate',
];

// modulele care își creează tabelele la încărcare
const MODULE = ['./gradina', './sah', './muzeu', './oras', './culori', './meserii', './cartile', './scoala-jocuri', './sporturi', './povesti-copil',
  './test-unitate', './test-saptamana', './recap-familie', './album-copil', './trasee-copii', './stiai', './setari-copil', './magazin',
  './lume', './animale', './garderoba', './traseu', './harta-mea', './codare'];

const pad = (n) => String(n).padStart(2, '0');

/** Uneltele pentru un copil: zilele (în ora României), momente din trecut, aleatoriu cu sămânță. */
function copil(ctx, fam) {
  const s = fam.elev;
  const F = Fm();
  const azi = F.ziRo();
  const r = ctx.rng;
  const zi = (k) => F.plusZile(azi, -k);
  const la = (k, ora = 18, min = 0) => `${zi(k)} ${pad(ora)}:${pad(min)}:00`;
  const int = (a, b) => a + Math.floor(r() * (b - a + 1));
  const alege = (a) => a[Math.floor(r() * a.length)];
  const g = Math.max(0, Math.min(4, fam.clasa?.grade ?? F.gradeOf(s) ?? 0));
  return { s, id: s.id, g, azi, zi, la, r, int, alege, fam, ctx };
}

/** Rulează o secțiune; o greșeală într-un joc nu oprește restul datelor demo. */
function sectiune(nume, c, f) {
  try {
    f(c);
  } catch (e) {
    console.error(`Școala demo (acasă, ${nume}, copilul ${c.id}):`, e.message);
  }
}

// ---------------------------------------------------------------- 🐾 animăluțele
function animale(c) {
  const A = require('./animale');
  const obisnuite = A.SPECII.filter((x) => !x.dupa).map((x) => x.id);
  const n = [1, 2, 2, 3, 3][c.g];
  const alese = [];
  while (alese.length < n) {
    const sp = c.alege(obisnuite);
    if (!alese.includes(sp)) alese.push(sp);
  }
  // primul e crescut mare (la cei mari), al doilea pe la jumătate, ultimul abia ieșit din ou
  const xp = [[180], [320, 90], [340, 160], [380, 220, 60], [460, 300, 80]][c.g];
  let primul = null;
  alese.forEach((sp, k) => {
    const id = Number(run('INSERT INTO animale (student_id, specie, xp, created_at) VALUES (?, ?, ?, ?)', c.id, sp, xp[k], c.la(26 - k * 8, 18, 10 + k)).lastInsertRowid);
    primul ||= id;
  });
  // oul de acum e pe jumătate încălzit (Premium: 2 lecții noi clocesc un ou)
  run('UPDATE students SET animal_ales = ?, ou_caldura = 1, hrana_zi = ?, hrana_n = ? WHERE id = ?', primul, c.zi(1), c.int(6, 14), c.id);
}

// ---------------------------------------------------------------- 🌱 grădina
function gradina(c) {
  const G = require('../public/js/gradina-date.mjs');
  const luna = Number(c.azi.slice(5, 7));
  const an = Number(c.azi.slice(0, 4));
  const recolte = [4, 5, 7, 9, 11][c.g];
  // ierbarul: plantele culese în ultimele 3 luni (planta lunii, culeasă în luna ei, intră și în calendar)
  const ierbar = new Map();
  const lunar = [];
  for (let k = 3; k >= 1; k--) {
    const m = ((luna - k - 1 + 12) % 12) + 1;
    const lunii = G.LUNI[m].planta;
    ierbar.set(lunii, (ierbar.get(lunii) || 0) + 1);
    if (k <= 2 || c.g >= 2) lunar.push({ luna: m, an: m > luna ? an - 1 : an });
    const alta = c.alege(G.plantePentru(m).filter((p) => p.id !== lunii));
    if (alta) ierbar.set(alta.id, (ierbar.get(alta.id) || 0) + 1);
  }
  // restul recoltelor: plantele de acum
  const deAcum = G.plantePentru(luna);
  let total = [...ierbar.values()].reduce((a, b) => a + b, 0);
  for (let k = 0; total < recolte; k++, total++) {
    const p = deAcum[k % deAcum.length];
    ierbar.set(p.id, (ierbar.get(p.id) || 0) + 1);
  }
  for (const [planta, n] of ierbar) run('INSERT INTO gradina_ierbar (student_id, planta, recoltate) VALUES (?, ?, ?)', c.id, planta, n);
  for (const x of lunar) if (ierbar.has(G.LUNI[x.luna].planta)) run('INSERT OR IGNORE INTO gradina_lunar (student_id, luna, an) VALUES (?, ?, ?)', c.id, x.luna, x.an);
  const picaturi = total * 7 + c.int(5, 20);
  run('INSERT INTO gradina_stare (student_id, picaturi, intrebari, recolte, parti, zi, intrebari_azi, bani_azi) VALUES (?, ?, ?, ?, ?, ?, 0, 0)',
    c.id, picaturi, Math.round(picaturi * 1.15), total, Math.max(0, total - c.int(1, 2)), c.zi(1));
  // straturile de acum: unul gata de cules, unul care așteaptă apă, unul care crește (cu îngrășământ), unul gol
  const deschise = G.straturi(total);
  const t = Date.now();
  const ocupate = Math.min(deschise - 1, 4);
  for (let loc = 0; loc < ocupate; loc++) {
    const p = deAcum[(loc + c.g) % deAcum.length];
    const apa = G.apaPentru(p, luna);
    const fel = loc % 4;
    // 0: gata de cules; 1: răsărită, mai vrea apă; 2: toată apa, crește (așteaptă, cu un pic de îngrășământ); 3: abia semănată
    const [etapa, a, grabit, laMs] = fel === 0 ? [G.GATA, 0, 0, t - 3600e3] : fel === 1 ? [1, Math.max(0, apa - 1), 0, t - 600e3] : fel === 2 ? [2, apa, 1, t] : [0, 0, 0, t - 120e3];
    run('INSERT INTO gradina_strat (student_id, loc, planta, etapa, apa, grabit, la) VALUES (?, ?, ?, ?, ?, ?, ?)', c.id, loc, p.id, etapa, a, grabit, laMs);
  }
}

// ---------------------------------------------------------------- 📒 albumul: colecțiile cu plicuri
function colectii(c) {
  const S = require('./stickers');
  const plicuri = [2, 2, 3, 3, 4][c.g];
  const avute = new Set();
  for (let k = 0; k < plicuri; k++) {
    const plic = S.drawPack(avute);
    if (!plic.length) break;
    const zi = 24 - k * 6;
    for (const st of plic) {
      avute.add(st.id);
      run('INSERT INTO student_stickers (student_id, sticker_id, count, first_at) VALUES (?, ?, 1, ?)', c.id, st.id, c.la(zi, 19, 5));
    }
    run("INSERT INTO sticker_events (student_id, kind, detail, coins, xp, created_at) VALUES (?, 'plic', ?, ?, 0, ?)", c.id, plic.map((x) => x.id).join(','), -S.PACK_PRICE, c.la(zi, 19, 5));
    // pagina completată acum: XP și diploma „Colecționar!”
    for (const p of S.PAGES) {
      if (!p.stickers.every((x) => avute.has(x.id)) || one("SELECT 1 AS x FROM sticker_events WHERE student_id = ? AND kind = 'pagina' AND detail = ?", c.id, p.id)) continue;
      run("INSERT INTO sticker_events (student_id, kind, detail, coins, xp, created_at) VALUES (?, 'pagina', ?, 0, ?, ?)", c.id, p.id, S.PAGE_XP, c.la(zi, 19, 6));
      require('./diplome').verificaAlbum(c.id, p);
    }
  }
}

// ---------------------------------------------------------------- 🏆 Marea provocare a săptămânii (trofee)
function intrebariDin(c, lectii, n) {
  const C = require('./catalog').catalog();
  const { intrebareDin } = require('./test-saptamana');
  const { rng } = require('./concurs');
  const r = rng(Math.floor(c.r() * 2 ** 31) || 1);
  const out = [];
  const vazute = new Set();
  for (let t = 0; t < 6 && out.length < n; t++)
    for (const id of lectii) {
      if (out.length >= n) break;
      let q = null;
      try {
        q = intrebareDin(C, id, r, vazute);
      } catch {
        q = null;
      }
      if (q) out.push(q);
    }
  return out;
}
/** Răspunsurile copilului: primele `corecte` întrebări (amestecat) bune, celelalte greșite. */
function raspunsuri(c, q, corecte) {
  const bune = new Set([...q.keys()].sort(() => c.r() - 0.5).slice(0, corecte));
  return q.map((x, i) => (bune.has(i) ? x.corect : (x.corect + 1) % x.choices.length));
}
function lectiiClasei(c) {
  const C = require('./catalog').catalog();
  const facute = all('SELECT lesson FROM drum WHERE student_id = ? AND facuta = 1 ORDER BY at', c.id).map((r) => r.lesson);
  const cls = [...C.lectii.values()].filter((l) => l.grade === c.g).map((l) => l.id);
  return [...new Set([...facute, ...cls.slice(0, 40)])];
}
function trofee(c) {
  const T = require('./test-saptamana');
  const luni = Fm().luniDin(c.azi);
  const lectii = lectiiClasei(c);
  // săptămânile trecute: medalia fiecăreia (null = încercată, fără medalie)
  const tipar = [['argint', null, 'bronz'], ['aur', 'argint', 'bronz'], ['argint', 'aur', null, 'bronz'], ['aur', 'argint', 'aur', 'bronz'], ['aur', 'aur', 'argint', 'argint']][c.g];
  let castigate = 0;
  tipar.forEach((med, w) => {
    const sapt = Fm().plusZile(luni, -7 * (w + 1));
    const m = T.MEDALII.find((x) => x.id === med);
    const corecte = m ? m.prag + (med === 'aur' ? 0 : c.int(0, 1)) : c.int(3, 5);
    const incercari = med === 'aur' || !m ? 1 : c.int(1, 2);
    for (let k = 0; k < incercari; k++) {
      const q = intrebariDin(c, [...lectii].sort(() => c.r() - 0.5), T.N);
      if (!q.length) continue;
      const cor = Math.min(q.length, k === incercari - 1 ? corecte : Math.max(0, corecte - 2));
      const cand = `${Fm().plusZile(sapt, 4 + k)} 17:${pad(10 + k * 20)}:00`;
      run('INSERT INTO test_saptamana (student_id, saptamana, intrebari, raspunsuri, corecte, created_at, terminat_la) VALUES (?, ?, ?, ?, ?, ?, ?)',
        c.id, sapt, JSON.stringify(q), JSON.stringify(raspunsuri(c, q, cor)), cor, cand, cand);
    }
    if (!m) return;
    run('INSERT INTO trofee_saptamana (student_id, saptamana, medalie, corecte, trofeu, at) VALUES (?, ?, ?, ?, ?, ?)', c.id, sapt, m.id, corecte, T.nrTrofeu(sapt), `${Fm().plusZile(sapt, 4)} 17:30:00`);
    castigate++;
  });
  // obiectele de campion pentru avatar (după 1, 3 săptămâni câștigate)
  for (const [k, ob] of T.CAMPION) if (castigate >= k) run('INSERT OR IGNORE INTO avatar_obiecte (student_id, obiect, cumparat_at) VALUES (?, ?, ?)', c.id, ob, c.la(7 * (tipar.length - k) + 3, 17, 30));
}

// ---------------------------------------------------------------- ♟️ Școala de șah
function sah(c) {
  const S = require('../public/js/sah-scoala.mjs');
  const P = require('../public/js/sah-probleme.mjs');
  const lectii = S.TREPTE.flatMap((t) => t.lectii.map((l) => ({ id: l.id, treapta: t.id })));
  const n = [7, 9, 13, 15, 19][c.g];
  const facute = lectii.slice(0, n);
  facute.forEach((l, k) => {
    run('INSERT INTO sah_lectii (student_id, lectie, stele, ori, la) VALUES (?, ?, ?, ?, ?)', c.id, l.id, c.r() < 0.7 ? 3 : 2, c.r() < 0.3 ? 2 : 1, c.la(Math.max(2, 30 - Math.round((k * 26) / n)), 17, 15 + (k % 40)));
  });
  const ids = new Set(facute.map((l) => l.id));
  const centuri = [];
  S.TREPTE.forEach((t) => {
    if (!t.lectii.every((l) => ids.has(l.id))) return;
    const ultima = facute.findIndex((l) => l.id === t.lectii.at(-1).id);
    run('INSERT INTO sah_centuri (student_id, centura, la) VALUES (?, ?, ?)', c.id, t.id, c.la(Math.max(2, 30 - Math.round((ultima * 26) / n)), 17, 40));
    centuri.push(t.id);
  });
  // colecția: o tablă de lemn (și, la cei mari, piesele de rubin)
  const cumparate = c.g >= 1 ? ['tabla:lemn', ...(c.g >= 3 ? ['piese:rubin'] : [])] : [];
  cumparate.forEach((o, k) => run('INSERT INTO sah_colectie (student_id, obiect, la) VALUES (?, ?, ?)', c.id, o, c.la(15 - k * 5, 18)));
  const razboi = ids.has('razboiul');
  run('INSERT INTO sah_stare (student_id, tabla, piese, razboi_jucate, razboi_castigate) VALUES (?, ?, ?, ?, ?)',
    c.id, cumparate.includes('tabla:lemn') ? 'lemn' : 'clasica', cumparate.includes('piese:rubin') ? 'rubin' : 'clasic', razboi ? 4 + c.g * 2 : 0, razboi ? 2 + c.g : 0);
  if (razboi) for (const k of [3, 6, 11]) run('INSERT INTO sah_zi (student_id, zi, razboi) VALUES (?, ?, ?)', c.id, c.zi(k), c.int(1, 2));
  // problemele zilei: o serie de câteva zile până ieri, plus zile mai vechi; nivelurile deschise de centuri
  const niveluri = P.NIVELURI.filter((x) => centuri.includes(x.treapta)).map((x) => x.id);
  if (niveluri.length) {
    const serie = [3, 4, 5, 8, 9][c.g];
    const zile = [...Array.from({ length: serie }, (_, k) => k + 1), serie + 3, serie + 4, serie + 7, serie + 9];
    for (const k of zile) {
      let platite = 0;
      for (const nv of niveluri.slice(-2)) {
        const cate = c.int(1, nv === niveluri.at(-1) ? 3 : 2);
        for (let p = 0; p < cate; p++) {
          const gresite = c.r() < 0.25 ? 1 : 0;
          const indiciu = c.r() < 0.15 ? 1 : 0;
          const stele = !gresite && !indiciu ? 3 : gresite <= 1 && !(gresite && indiciu) ? 2 : 1;
          const bani = platite < 6 ? 2 : 0;
          platite++;
          run('INSERT OR IGNORE INTO sah_probleme (student_id, zi, nivel, k, gresite, indiciu, stele, bani) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', c.id, c.zi(k), nv, p, gresite, indiciu, stele, bani);
        }
      }
    }
    if (serie >= 3) run('INSERT INTO sah_serie_premii (student_id, prag, la) VALUES (?, 3, ?)', c.id, c.la(serie - 2, 17, 50));
    if (serie >= 7) run('INSERT INTO sah_serie_premii (student_id, prag, la) VALUES (?, 7, ?)', c.id, c.la(serie - 6, 17, 50));
  }
  // partidele cu Poni și cu familia (după lecția despre mat)
  if (ids.has('matul')) {
    const partide = [[1, 'castig', 'mat'], [1, 'pierdere', 'mat'], [1, 'castig', 'mat']];
    if (c.g >= 3) partide.push([2, 'pierdere', 'material'], [2, 'castig', 'mat']);
    if (c.g >= 4) partide.push([3, 'pierdere', 'mat']);
    partide.forEach(([nivel, rez, cum], k) => {
      const zi = 16 - k * 2;
      run('INSERT INTO sah_partide (student_id, cu, nivel, culoare, rezultat, cum, mutari, bani, zi, la) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        c.id, 'pioni', nivel, 'w', rez, cum, c.int(24, 70), rez === 'castig' ? [3, 5, 8][nivel - 1] : 0, c.zi(zi), c.la(zi, 18, 20));
    });
    for (const [k, rez] of [[9, 'alb'], [4, 'negru']]) run("INSERT INTO sah_partide (student_id, cu, nivel, culoare, rezultat, cum, mutari, bani, zi, la) VALUES (?, 'familie', 0, 'w', ?, 'mat', ?, 0, ?, ?)", c.id, rez, c.int(30, 80), c.zi(k), c.la(k, 20, 5));
  }
}

// ---------------------------------------------------------------- 🏛️ muzeul
function muzeu(c) {
  const M = require('./muzeu');
  const n = [4, 6, 8, 10, 13][c.g];
  const dino = M.exponate('dinozauri') || [];
  const alte = M.SALI.filter((x) => x.id !== 'dinozauri').flatMap((x) => (M.exponate(x.id) || []).slice(0, 2).map((e) => [x.id, e.id]));
  const lista = [...dino.slice(0, Math.ceil(n * 0.6)).map((e) => ['dinozauri', e.id]), ...alte.slice(0, n)].slice(0, n);
  lista.forEach(([sala, ex], k) => {
    run('INSERT OR IGNORE INTO muzeu_exponate (student_id, sala, exponat, stele, vizite, la) VALUES (?, ?, ?, ?, ?, ?)', c.id, sala, ex, c.r() < 0.6 ? 3 : 2, c.r() < 0.3 ? 2 : 1, c.la(Math.max(1, 25 - k * 2), 17, 30));
  });
  if (c.g >= 1) run('INSERT INTO muzeu_duel (student_id, jucate, castigate, zi, rasplatite) VALUES (?, ?, ?, ?, 0)', c.id, 3 + c.g, 1 + c.g, c.zi(2));
}

// ---------------------------------------------------------------- 🏙️ Orașul sKOOLplay
function insigna(id, cod, titlu, cand) {
  if (one('SELECT 1 AS x FROM insigne WHERE student_id = ? AND (cod = ? OR titlu = ?)', id, cod, titlu)) return;
  run('INSERT INTO insigne (student_id, cod, titlu, created_at) VALUES (?, ?, ?, ?)', id, cod, titlu, cand);
}
function oras(c) {
  const O = require('./oras');
  const n = [3, 5, 7, 9, 11][c.g];
  const centru = O.MESERII_ORAS.filter((m) => m.cartier === 'centru');
  const parc = O.MESERII_ORAS.filter((m) => m.cartier === 'parc');
  const lista = c.g >= 3 ? [...centru.slice(0, n - 2), ...parc.slice(0, 2)] : centru.slice(0, n);
  lista.forEach((m, k) => {
    const stele = k === 0 || (k === 3 && c.g >= 2) ? 3 : c.r() < 0.6 ? 2 : 1;
    const ture = c.int(1, 3);
    const zi = Math.max(1, 22 - k * 2);
    run('INSERT INTO oras_meserii (student_id, meserie, stele, ture, bune) VALUES (?, ?, ?, ?, ?)', c.id, m.id, stele, ture, stele >= 2 ? Math.max(1, ture - 1) : 0);
    if (stele === 3) {
      insigna(c.id, `oras-${m.id}`, m.insigna, c.la(zi, 18, 30));
      if (m.uniforma) run('INSERT OR IGNORE INTO avatar_obiecte (student_id, obiect, cumparat_at) VALUES (?, ?, ?)', c.id, m.uniforma, c.la(zi, 18, 30));
    }
  });
  for (const k of [2, 5, 8, 12]) run('INSERT INTO oras_zi (student_id, zi, n) VALUES (?, ?, ?)', c.id, c.zi(k), c.int(1, 4));
  const garaj = c.g >= 2 ? ['vehicul:bicicleta', 'culoare:albastru'] : c.g === 1 ? ['culoare:verde'] : [];
  garaj.forEach((o, k) => run('INSERT INTO oras_garaj (student_id, obiect, la) VALUES (?, ?, ?)', c.id, o, c.la(10 - k * 3, 18)));
  run('INSERT INTO oras_stare (student_id, opriri, vehicul, culoare, impreuna) VALUES (?, ?, ?, ?, 0)',
    c.id, c.g === 0 ? 6 : 10 + c.g * 2, garaj.includes('vehicul:bicicleta') ? 'bicicleta' : 'masina', garaj.find((x) => x.startsWith('culoare:'))?.slice(8) || 'rosu');
  // 🏡 casele personajelor: primele vizite (Kooli, Sclipi, Cifo, …), cu câte un răspuns bun
  O.Case.PERSONAJE.slice(0, 3 + c.g).forEach((p, k) => run('INSERT INTO oras_case (student_id, personaj, vizite, corecte) VALUES (?, ?, ?, ?)', c.id, p.id, 1 + (k % 2), k === 2 && c.g === 0 ? 0 : 1));
}

// ---------------------------------------------------------------- 💦 Bătălia Culorilor
function culori(c) {
  const ob = [['arma:dubla', 'costum:sapca'], ['arma:dubla', 'abilitate:salt', 'costum:sapca'], ['arma:dubla', 'abilitate:salt', 'costum:sapca', 'abilitate:role'],
    ['arma:dubla', 'abilitate:salt', 'costum:sapca', 'arma:tun', 'abilitate:role'], ['arma:dubla', 'abilitate:salt', 'costum:coronita', 'arma:tun', 'abilitate:role', 'abilitate:scut']][c.g];
  ob.forEach((o, k) => run('INSERT INTO culori_obiecte (student_id, obiect, la) VALUES (?, ?, ?)', c.id, o, c.la(20 - k * 3, 18, 45)));
  const arma = ob.includes('arma:tun') ? 'tun' : 'dubla';
  const abilitate = ob.filter((o) => o.startsWith('abilitate:')).at(-1)?.slice(10) || null;
  const costum = ob.find((o) => o.startsWith('costum:'))?.slice(7) || null;
  const runde = 6 + c.g * 4;
  // cristale: 0 (o singură monedă, bănuții); c.int rămâne, ca restul numerelor demo să nu se schimbe
  run(`INSERT INTO culori_stare (student_id, cristale, arma, abilitate, runde, curatate, val_max, stele_max, raspunsuri_bune, costum, pict_runde, pict_castig, pict_max, impreuna)
       VALUES (?, ?, ?, ?, ?, ?, 10, 3, ?, ?, ?, ?, ?, 0)`,
  c.id, (c.int(3, 9), 0), arma, abilitate, runde, runde * 14 + c.int(5, 30), 20 + c.g * 18, costum, 2 + c.g, 1 + Math.floor(c.g / 2), 55 + c.g * 6);
  // lumile: parcul curat; plaja (și, la cei mari, zăpada) cu șeful lor împrietenit
  const lumi = [['parc', 3, 10, 0], ...(c.g >= 1 ? [['plaja', c.g >= 3 ? 3 : 2, c.g >= 3 ? 10 : 7, c.g >= 3 ? 1 : 0]] : []), ...(c.g >= 3 ? [['iarna', c.g >= 4 ? 2 : 1, c.g >= 4 ? 7 : 4, 0]] : [])];
  for (const [lume, stele, val, sef] of lumi) run('INSERT INTO culori_lumi (student_id, lume, stele, val_max, sef) VALUES (?, ?, ?, ?, ?)', c.id, lume, stele, val, sef);
  for (const k of [1, 3, 6, 9]) run('INSERT INTO culori_zi (student_id, zi, cristale) VALUES (?, ?, ?)', c.id, c.zi(k), c.int(4, 10));
}

// ---------------------------------------------------------------- 👷 De-a meseriile
function meserii(c) {
  const Me = require('./meserii');
  const n = [2, 3, 4, 5, 6][c.g];
  // doar primele 20 de meserii (cele de la început): așa, șirul aleatoriu al datelor demo rămâne același
  const lista = Me.MESERII.slice(0, 20).sort(() => c.r() - 0.5).slice(0, n);
  lista.forEach((m, k) => {
    // nivelurile trecute la rând (≥ 2 stele); prima meserie e cea preferată
    const trecute = k === 0 ? [2, 3, 4, 5, 6][c.g] : c.int(1, Math.max(1, c.g + 1));
    let max = 0;
    let ture = 0;
    for (let nv = 1; nv <= trecute + 1 && nv <= Me.NR_NIVELE; nv++) {
      const st = nv <= trecute ? (c.r() < 0.45 || (k === 0 && nv === 1) ? 3 : 2) : 1; // ultimul nivel: încercat, încă netrecut
      max = Math.max(max, st);
      ture += st === 3 ? 1 : c.int(1, 2);
      run('INSERT INTO meserii_nivele (student_id, meserie, nivel, stele) VALUES (?, ?, ?, ?)', c.id, m.id, nv, st);
      if (nv === 5 && st >= 2) insigna(c.id, `meserie-${m.id}-n5`, `⭐ ${m.nume}: nivelul 5 – ${Me.TITLURI[4]}`, c.la(3, 18, 50));
    }
    run('INSERT INTO meserii (student_id, meserie, stele, ture) VALUES (?, ?, ?, ?)', c.id, m.id, max, ture);
    if (max === 3) {
      insigna(c.id, `meserie-${m.id}`, m.insigna, c.la(20 - k * 3, 18, 40));
      run('INSERT OR IGNORE INTO avatar_obiecte (student_id, obiect, cumparat_at) VALUES (?, ?, ?)', c.id, m.uniforma, c.la(20 - k * 3, 18, 40));
    }
  });
  for (const k of [1, 4, 7, 10, 13]) run('INSERT INTO meserii_zi (student_id, zi, n) VALUES (?, ?, ?)', c.id, c.zi(k), c.int(1, 4));
}
/** Una dintre cele 5 meserii noi (dentist, bibliotecar, pădurar, marinar, actor), încercată de curând: nivelul 1–2.
 *  Rulează după toate celelalte secțiuni (la final), ca datele de dinainte să rămână aceleași. */
function meseriiNoi(c) {
  const Me = require('./meserii');
  const noi = Me.MESERII.slice(20);
  const m = noi[c.int(0, noi.length - 1)];
  const st = c.int(1, 3);
  run('INSERT OR IGNORE INTO meserii_nivele (student_id, meserie, nivel, stele) VALUES (?, ?, 1, ?)', c.id, m.id, st);
  if (st >= 2 && c.g >= 1) run('INSERT OR IGNORE INTO meserii_nivele (student_id, meserie, nivel, stele) VALUES (?, ?, 2, 1)', c.id, m.id);
  run('INSERT OR IGNORE INTO meserii (student_id, meserie, stele, ture) VALUES (?, ?, ?, ?)', c.id, m.id, st, st >= 2 && c.g >= 1 ? 2 : 1);
  if (st === 3) {
    insigna(c.id, `meserie-${m.id}`, m.insigna, c.la(2, 18, 30));
    run('INSERT OR IGNORE INTO avatar_obiecte (student_id, obiect, cumparat_at) VALUES (?, ?, ?)', c.id, m.uniforma, c.la(2, 18, 30));
  }
}

// ---------------------------------------------------------------- 🧁 magazinul
function magazin(c) {
  // lei: 0 (o singură monedă, bănuții); c.int rămâne, ca restul numerelor demo să nu se schimbe
  const stele = [12, 18, 30, 45, 62][c.g];
  const deblocate = ['cofetarie:gogoasa', 'decor:planta', ...(c.g >= 1 ? ['decor:baloane', 'cofetarie:inghetata'] : []), ...(c.g >= 2 ? ['cofetarie:ciocolata', 'decor:lumini'] : []), ...(c.g >= 3 ? ['tema:fructarie', 'decor:tablou'] : [])];
  run('INSERT INTO magazin (student_id, tema, lei, stele, deblocate, zi, clienti_n, corecti_n) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    c.id, 'cofetarie', (c.int(40, 140), 0), stele, JSON.stringify(deblocate), c.zi(1), c.int(6, 12), c.int(5, 10));
}

// ---------------------------------------------------------------- 🏁 traseul săptămânii
function tura(studentId, sapt, nivel, puncte, k, c, prima) {
  const zi = c.zi(k);
  const start = Date.parse(`${zi}T15:${pad(10 + (studentId % 40))}:00Z`);
  const timp = c.int(18, 40) * 1000 + puncte * 6000;
  run('INSERT INTO traseu_ture (student_id, saptamana, nivel, start_at, puncte, timp_ms, zi, bani) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', studentId, sapt, nivel, start, puncte, timp, zi, prima ? 12 : 2);
}
function traseu(c, colegi) {
  const T = require('./traseu');
  const sapt = require('./comunitate').saptamana();
  const niv = (id) => T.NIVELURI.find((x) => x.id === id).puncte;
  // săptămâna asta (de luni până ieri), apoi cele trecute
  const zileSapt = Math.max(0, Math.round((Date.parse(`${c.azi}T12:00:00Z`) - Date.parse(`${sapt}T12:00:00Z`)) / 864e5));
  const kAcum = Math.max(1, Math.min(zileSapt, 1));
  if (zileSapt >= 1) {
    tura(c.id, sapt, 'usor', niv('usor'), kAcum, c, true);
    tura(c.id, sapt, 'usor', niv('usor'), kAcum, c, false);
    if (c.g >= 1) tura(c.id, sapt, 'mediu', niv('mediu'), kAcum, c, true);
    for (const x of colegi.slice(1, 5)) tura(x.id, sapt, c.alege(['usor', 'mediu']), niv('usor'), kAcum, c, true);
  }
  for (let w = 1; w <= 2; w++) {
    const s2 = Fm().plusZile(sapt, -7 * w);
    const k = Math.round((Date.parse(`${c.azi}T12:00:00Z`) - Date.parse(`${s2}T12:00:00Z`)) / 864e5) - c.int(1, 4);
    tura(c.id, s2, 'usor', niv('usor'), k, c, true);
    if (c.g >= 1) tura(c.id, s2, 'mediu', niv('mediu'), k, c, true);
    if (c.g >= 3) tura(c.id, s2, 'greu', niv('greu'), k, c, true);
    for (const x of colegi.slice(1, 4)) tura(x.id, s2, 'usor', niv('usor'), k, c, true);
  }
}

// ---------------------------------------------------------------- 🛠️ traseele construite de copil
function traseeMele(c, colegi, altiCopii) {
  const trasee = [
    { a: 3, b: 4, piese: ['salt', 'sus', 'punct', 'ingust', 'salt', 'trambulina', 'salt', 'punct', 'dreapta', 'mobil', 'salt'], publicat: 1, zi: 9 },
    { a: 1, b: 7, piese: ['salt', 'stanga', 'salt', 'punct', 'dispare', 'sus', 'salt', 'bara', 'salt', 'punct', 'jos', 'salt', 'trambulina', 'salt'], publicat: 0, zi: 3 },
  ].slice(0, c.g === 0 ? 1 : 2);
  for (const t of trasee) {
    const id = Number(run('INSERT INTO trasee_copii (student_id, nume_a, nume_b, piese, versiune, verificat, publicat, created_at, updated_at) VALUES (?, ?, ?, ?, 1, ?, ?, ?, ?)',
      c.id, (t.a + c.g) % 12, (t.b + c.g) % 12, JSON.stringify(t.piese), t.publicat ? 1 : 0, t.publicat, c.la(t.zi + 1, 17), c.la(t.zi, 17, 30)).lastInsertRowid);
    const puncte = t.piese.filter((p) => p === 'punct').length + 1;
    const turaTraseu = (sid, k) => run('INSERT INTO trasee_copii_ture (traseu_id, student_id, versiune, start_at, puncte, timp_ms, zi, bani) VALUES (?, ?, 1, ?, ?, ?, ?, ?)',
      id, sid, Date.parse(`${c.zi(k)}T16:00:00Z`), puncte, (t.piese.length * 2 + c.int(6, 20)) * 1000, c.zi(k), 2);
    // autorul l-a terminat (de aceea e „verificat”); cel publicat l-au jucat și prietenii, care i-au dat steluțe
    turaTraseu(c.id, t.zi);
    if (t.publicat) {
      turaTraseu(c.id, t.zi - 2);
      for (const x of [...altiCopii, ...colegi.slice(1, 3)].slice(0, 4)) {
        turaTraseu(x.id, c.int(1, t.zi - 1));
        run('INSERT OR IGNORE INTO trasee_copii_stele (traseu_id, student_id, stele) VALUES (?, ?, ?)', id, x.id, c.r() < 0.7 ? 3 : 2);
      }
    }
  }
}

// ---------------------------------------------------------------- 🎨 picturile de acasă
// scena din server/demo-imagini.js → planșa din Atelier cu același subiect (bifată „pictată” în grilă)
const PLANSA = { casa: 'e1f3e1', flori: 'e1f337', iarna: 'e26c4', peste: 'e1f41f', curcubeu: 'e1f308', pom: 'e1f333', barca: 'e26f5', soare: 'e1f31e' };
function desene(c) {
  const PI = require('./demo-imagini');
  const n = [3, 4, 4, 5, 5][c.g];
  const scene = [...PI.SCENE].sort(() => c.r() - 0.5).slice(0, n);
  scene.forEach((sc, k) => {
    const zi = 2 + k * 4;
    run('INSERT INTO student_desene (student_id, class_id, user_id, desen, titlu, mime, imagine, trimis, created_at) VALUES (?, ?, NULL, ?, ?, ?, ?, 0, ?)',
      c.id, c.s.class_id || null, PLANSA[sc] || 'liber', PI.TITLURI[sc], 'image/png', PI.pictura(sc, c.id + k * 7), c.la(zi, 18, 25));
    run('INSERT INTO atelier_bani (student_id, zi, bani, picturi) VALUES (?, ?, ?, 1) ON CONFLICT (student_id, zi) DO UPDATE SET bani = bani + excluded.bani, picturi = picturi + 1', c.id, c.zi(zi), c.int(2, 4));
  });
}

// ---------------------------------------------------------------- 📚 poveștile
function povesti(c) {
  const n = [4, 5, 6, 7, 8][c.g];
  const ids = c.g === 0
    ? Array.from({ length: n }, (_, k) => `c0a${pad(k + 1)}`)
    : [...Array.from({ length: Math.ceil(n * 0.6) }, (_, k) => `c${c.g}u${pad(k + 1)}`), ...Array.from({ length: n }, (_, k) => `c${c.g}n${pad(k + 1)}`)].slice(0, n);
  const zile = new Map();
  ids.forEach((id, k) => {
    const total = c.g === 0 ? 3 : 4;
    const corecte = c.r() < 0.65 ? total : total - 1;
    const stele = require('./povesti-copil').steleDin(corecte, total);
    const zi = k === ids.length - 1 ? 1 : Math.max(2, 26 - k * 3); // ultima carte: ieri
    const citiri = c.r() < 0.3 ? 2 : 1;
    run("INSERT INTO povesti_copil (student_id, poveste, fel, stele, corecte, total, citiri, prima_la, ultima_la) VALUES (?, ?, 'carte', ?, ?, ?, ?, ?, ?)",
      c.id, id, stele, corecte, total, citiri, c.la(zi, 19, 10), c.la(citiri > 1 ? Math.max(1, zi - 2) : zi, 19, 10));
    const z = zile.get(zi) || { banuti: 0, citite: 0 };
    zile.set(zi, { banuti: z.banuti + stele * 3, citite: z.citite + 1 });
  });
  // poveștile de noapte bună (pornite de părinte, seara)
  [1, 2, 3, 4].slice(0, 2 + Math.min(2, c.g)).forEach((nr, k) => {
    const zi = 2 + k * 3;
    run("INSERT INTO povesti_copil (student_id, poveste, fel, stele, corecte, total, citiri, prima_la, ultima_la) VALUES (?, ?, 'noapte', 0, 0, 0, 1, ?, ?)",
      c.id, `n${c.g}-${String(nr).padStart(3, '0')}`, c.la(zi, 18, 45), c.la(zi, 18, 45));
    run('INSERT INTO noapte_povesti (student_id, noapte, n) VALUES (?, ?, 1)', c.id, c.zi(zi));
    const z = zile.get(zi) || { banuti: 0, citite: 0 };
    zile.set(zi, { banuti: z.banuti, citite: z.citite + 1 });
  });
  for (const [k, z] of zile) run('INSERT INTO povesti_zi (student_id, zi, banuti, citite) VALUES (?, ?, ?, ?)', c.id, c.zi(k), Math.min(30, z.banuti), z.citite);
  // ✍️ „Scriem”: literele scrise (pregătitoarea: literele mari și cifrele; apoi literele mici și scrisul de mână)
  const seturi = c.g === 0 ? [['mari', 'AMEOUIL'], ['cifre', '012345']] : c.g === 1 ? [['mici', 'amerusin'], ['mana', 'aeiou']] : [['mana', 'abcdemn'], ['cursiv', 'aelmn']];
  for (const [setul, litere] of seturi)
    [...litere].forEach((l, k) => run('INSERT INTO scriem_copil (student_id, setul, litera, stele, ori, zi) VALUES (?, ?, ?, ?, ?, ?)', c.id, setul, l, c.r() < 0.6 ? 3 : 2, c.int(1, 3), c.zi(Math.max(1, 20 - k * 2))));
}

// ---------------------------------------------------------------- 🃏 Cărțile lui Kooli
function cartile(c) {
  const C = require('../public/js/cartile-reguli.mjs');
  const mod = C.modRazboiPentru(c.g);
  const jocuri = [['razboi', 6 + c.g * 2, 0.6], ...(c.g >= 1 ? [['macao', 3 + c.g, 0.5]] : []), ...(c.g >= 2 ? [['septica', 2 + c.g, 0.45]] : []), ['patru', 3 + c.g, 0.5]];
  let zi = 2;
  for (const [joc, jucate, rata] of jocuri) {
    let castigate = 0;
    let bune = 0;
    for (let k = 0; k < jucate; k++) {
      const castig = c.r() < rata;
      castigate += castig ? 1 : 0;
      const intrebari = joc === 'razboi' ? c.int(8, 14) : c.int(4, 8);
      const corecte = Math.max(0, intrebari - c.int(0, 2));
      bune += corecte;
      const opt = joc === 'razboi' ? { mod } : joc === 'macao' ? { jucatori: c.int(2, 3), nivel: 'usor' }
        : joc === 'patru' ? { jucatori: c.int(2, 3), nivel: 'usor', fel: C.patruFelPentru(c.g) } : { nivel: 'usor', incepe: 0 };
      const bani = castig ? (joc === 'razboi' ? 1 : 2 + (joc === 'septica' ? 1 : 0)) : 0;
      run('INSERT INTO cartile_partide (student_id, joc, opt, seed, zi, la, gata, rezultat, corecte, intrebari, bani) VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?)',
        c.id, joc, JSON.stringify(opt), Math.floor(c.r() * 2 ** 31), c.zi(zi), c.la(zi, 17, 30 + k), castig ? 'castig' : 'pierdere', corecte, intrebari, bani);
      zi = (zi % 20) + 2;
    }
    run('INSERT INTO cartile_stare (student_id, joc, jucate, castigate, bune, reguli) VALUES (?, ?, ?, ?, ?, 1)', c.id, joc, jucate, castigate, bune);
  }
}

// ---------------------------------------------------------------- 🏅 Ești arbitru!
function sporturi(c) {
  const lista = [['fotbal'], ['fotbal', 'baschet'], ['fotbal', 'baschet', 'oina'], ['fotbal', 'baschet', 'oina', 'volei', 'handbal'], ['fotbal', 'baschet', 'oina', 'volei', 'handbal', 'tenis-masa', 'inot']][c.g];
  lista.forEach((sp, k) => {
    const meciuri = c.int(1, 4);
    const record = k === 0 ? 6 : c.int(4, 6);
    run('INSERT INTO sporturi_stare (student_id, sport, reguli, meciuri, bune, record, aur) VALUES (?, ?, 1, ?, ?, ?, ?)', c.id, sp, meciuri, Math.min(meciuri * 6, record + (meciuri - 1) * c.int(3, 5)), record, record === 6 ? 1 : 0);
  });
  for (const k of [2, 5, 9]) run('INSERT INTO sporturi_zi (student_id, zi, bani, meciuri) VALUES (?, ?, ?, ?)', c.id, c.zi(k), c.int(2, 6), c.int(1, 3));
}

// ---------------------------------------------------------------- 🧱 insula din cuburi
function lume(c, altiCopii) {
  const L = require('./lume');
  const b = L.genereaza(c.id);
  const { X, Y, Z } = L;
  const ix = (x, y, z) => x + z * X + y * X * Z;
  const top = (x, z) => {
    let y = Y - 1;
    while (y > 0 && !b[ix(x, y, z)]) y--;
    return y;
  };
  let puse = 0;
  const pune = (x, y, z, t) => {
    if (x < 0 || x >= X || z < 0 || z >= Z || y < 1 || y >= Y || b[ix(x, y, z)]) return;
    b[ix(x, y, z)] = t;
    puse++;
  };
  // căsuța: 5 × 4, pe o fundație de piatră, cu ferestre, ușă, acoperiș și o lampă înăuntru
  const [x0, z0, w, d] = [7, 12, 5, 4];
  let baza = 0;
  for (let x = x0; x < x0 + w; x++) for (let z = z0; z < z0 + d; z++) baza = Math.max(baza, top(x, z));
  const perete = c.g >= 2 ? 8 : 7; // cărămidă sau scânduri
  const inalt = c.g === 0 ? 2 : 3;
  for (let x = x0; x < x0 + w; x++)
    for (let z = z0; z < z0 + d; z++) {
      for (let y = top(x, z) + 1; y <= baza; y++) pune(x, y, z, 3);
      const margine = x === x0 || x === x0 + w - 1 || z === z0 || z === z0 + d - 1;
      for (let y = baza + 1; y <= baza + inalt; y++) {
        if (!margine) continue;
        const usa = z === z0 + d - 1 && x === x0 + 2 && y <= baza + 2;
        if (usa) continue;
        const fereastra = y === baza + 2 && ((z === z0 && (x === x0 + 1 || x === x0 + 3)) || ((x === x0 || x === x0 + w - 1) && z === z0 + 1));
        pune(x, y, z, fereastra ? 9 : perete);
      }
      pune(x, baza + inalt + 1, z, c.g >= 3 ? 12 : 7); // acoperișul
    }
  pune(x0 + 1, baza + 1, z0 + 1, 17);
  // un strat de flori lângă casă și o cărare de nisip spre ușă
  for (const [x, z, t] of [[13, 15, 12], [14, 15, 13], [13, 16, 13], [14, 16, 12], [15, 15, 14]]) pune(x, top(x, z) + 1, z, t);
  for (let z = z0 + d; z < z0 + d + 2; z++) {
    const y = top(x0 + 2, z);
    if (b[ix(x0 + 2, y, z)] === 1) {
      b[ix(x0 + 2, y, z)] = 4;
    }
  }
  if (c.g >= 3) for (let y = 1; y <= 4; y++) pune(17, top(17, 13) + 1, 13, y === 4 ? 17 : 5); // un felinar
  const minaTot = [15, 24, 35, 48, 62][c.g];
  const inventar = { 2: c.int(4, 10), 3: c.int(5, 12), 7: c.int(3, 9), 9: c.int(1, 4), 12: c.int(1, 3), 13: c.int(1, 3), 15: Math.floor(minaTot / 20) + 1, ...(minaTot >= 20 ? { 16: 1 } : {}) };
  const inimi = altiCopii.slice(0, 1 + Math.min(2, c.g));
  run('INSERT INTO lumi (student_id, blocuri, inventar, inimi, serie, mina_zi, mina_n, updated_at, mina_tot, puse) VALUES (?, ?, ?, ?, 0, ?, ?, ?, ?, ?)',
    c.id, Buffer.from(b).toString('base64'), JSON.stringify(inventar), inimi.length, c.zi(1), c.int(5, 12), c.la(1, 18, 40), minaTot, puse + c.int(10, 40));
  inimi.forEach((x, k) => run('INSERT OR IGNORE INTO lume_inimi (student_id, de_la, zi) VALUES (?, ?, ?)', c.id, x.id, c.zi(2 + k * 3)));
}

// ---------------------------------------------------------------- 🎓 testele de unitate (I–IV)
function unitati(c) {
  if (c.g === 0) return;
  const F = Fm();
  const T = require('./test-unitate');
  const d = F.drumCopil(c.s);
  const drum = new Map(all('SELECT lesson, at FROM drum WHERE student_id = ? AND facuta = 1', c.id).map((r) => [r.lesson, r.at]));
  const rec = one('SELECT materie, unitate FROM recomandare_parinte WHERE student_id = ?', c.id);
  for (const m of d.materii || [])
    for (const u of m.unitati || []) {
      if (!u.lectii.length || !u.lectii.every((l) => l.parcursa)) continue;
      if (rec && rec.materie === m.subject && rec.unitate === u.titlu) continue; // unitatea recomandată de părinte rămâne de lucrat
      const k = T.cheie(d.grade, m.subject, u.titlu);
      const q = intrebariDin(c, u.lectii.map((l) => l.id), T.N);
      if (q.length < 5) continue;
      const corecte = Math.min(q.length, c.r() < 0.5 ? c.int(9, 10) : c.int(7, 8));
      const cal = T.calificativ(corecte, q.length);
      const ultima = u.lectii.map((l) => drum.get(l.id)).filter(Boolean).sort().at(-1) || c.la(5);
      const cand = `${F.plusZile(ultima.slice(0, 10), 1) > c.azi ? c.azi : F.plusZile(ultima.slice(0, 10), 1)} 18:20:00`;
      // o încercare mai slabă înainte, la unele unități
      if (c.r() < 0.35) {
        const slab = Math.max(4, corecte - 3);
        run('INSERT INTO test_unitate (student_id, unitate, zi, intrebari, raspunsuri, corecte, created_at, terminat_la) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', c.id, k, cand.slice(0, 10), JSON.stringify(q), JSON.stringify(raspunsuri(c, q, slab)), slab, cand.replace('18:20', '18:05'), cand.replace('18:20', '18:05'));
      }
      run('INSERT INTO test_unitate (student_id, unitate, zi, intrebari, raspunsuri, corecte, created_at, terminat_la) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', c.id, k, cand.slice(0, 10), JSON.stringify(q), JSON.stringify(raspunsuri(c, q, corecte)), corecte, cand, cand);
      if (!cal) continue;
      const materie = require('./catalog').catalog().nume[m.subject] || m.nume || m.subject;
      const CLASE = ['clasa pregătitoare', 'clasa I', 'clasa a II-a', 'clasa a III-a', 'clasa a IV-a'];
      const dpl = require('./diplome').acorda(c.id, { kind: 'unitate', key: `test-unitate:${k}`, emoji: cal.icon, title: 'Diploma unității', text: `pentru calificativul „${cal.nume}” la testul unității „${u.titlu}”, ${materie}, ${CLASE[d.grade]}` });
      if (dpl) run('UPDATE diplomas SET created_at = ? WHERE id = ?', cand, dpl.id);
      run('INSERT INTO unitati_copil (student_id, unitate, calificativ, corecte, total, diploma_id, la) VALUES (?, ?, ?, ?, ?, ?, ?)', c.id, k, cal.id, corecte, q.length, dpl?.id || null, cand);
    }
}

// ---------------------------------------------------------------- 🔁 recapitularea (I–IV)
function recapitulare(c) {
  if (c.g === 0) return;
  const R = require('./recap-familie');
  R.adaugaParcurse(c.id, c.azi);
  // lecțiile mai vechi au trecut deja prin recapitulări (pasul 1 sau 2); câteva rămân scadente azi
  const rows = all('SELECT lesson, pas, due_on FROM recap_familie WHERE student_id = ? ORDER BY due_on', c.id);
  rows.forEach((x, k) => {
    if (x.due_on && x.due_on <= c.azi && k % 3 !== 0) {
      const pas = x.pas + 1 >= R.GATA ? R.GATA - 1 : x.pas + 1;
      const ultim = c.zi(c.int(1, 5));
      run('UPDATE recap_familie SET pas = ?, ultim = ?, due_on = ? WHERE student_id = ? AND lesson = ?', pas, ultim, Fm().plusZile(ultim, R.INTERVALE[pas]), c.id, x.lesson);
    }
  });
  for (const k of [1, 2, 4, 5, 7, 9, 11, 14].slice(0, 4 + c.g)) {
    const corecte = c.int(4, 6);
    run('INSERT INTO recap_familie_zi (student_id, day, correct, total, banuti) VALUES (?, ?, ?, 6, ?)', c.id, c.zi(k), corecte, R.BANUTI);
  }
}

// ---------------------------------------------------------------- 🎬 lecțiile animate văzute (și abțibildurile lecțiilor)
function animate(c) {
  const F = Fm();
  const LA = require('./lectii-animate');
  const d = F.drumCopil(c.s);
  const drum = new Map(all('SELECT lesson, at FROM drum WHERE student_id = ? AND facuta = 1', c.id).map((r) => [r.lesson, r.at]));
  let efort = 0;
  for (const m of d.materii || [])
    for (const u of m.unitati || [])
      for (const l of u.lectii || []) {
        if (!drum.has(l.id)) continue;
        const at = drum.get(l.id);
        const zi = at.slice(0, 10);
        run('INSERT OR IGNORE INTO album_lectii (student_id, lesson, at) VALUES (?, ?, ?)', c.id, l.id, at);
        // la pregătitoare lecția din drum e chiar lecția animată; la I–IV, lecția animată a lecției din programă
        const a = c.g === 0 ? (LA.lectie(l.id) ? { id: l.id } : null) : l.animata?.id ? l.animata : null;
        if (!a || (c.g > 0 && c.r() < 0.25)) continue;
        const nivel = c.g === 4 && LA.areIntegral(a.id) && c.r() < 0.3 ? 3 : c.g >= 2 && LA.areComplet(a.id) && c.r() < 0.4 ? 2 : 1;
        run('INSERT OR IGNORE INTO animata_nivel (student_id, lectie, nivel, at) VALUES (?, ?, ?, ?)', c.id, a.id, nivel, at);
        run('INSERT OR IGNORE INTO album_animate (student_id, lectie, at) VALUES (?, ?, ?)', c.id, a.id, at);
        if (a.id !== l.id) run('INSERT OR IGNORE INTO album_lectii (student_id, lesson, at) VALUES (?, ?, ?)', c.id, a.id, at);
        if (efort < 3 && c.r() < 0.3) {
          run('INSERT OR IGNORE INTO animata_efort (student_id, lectie, zi, banuti) VALUES (?, ?, ?, ?)', c.id, a.id, zi, c.int(1, 3));
          efort++;
        }
      }
}

// ---------------------------------------------------------------- 👕 garderoba și ținuta
function garderoba(c) {
  const cumparate = [['tricou-galben', 'flori'], ['tricou-verde', 'sapca', 'ochelari-soare'], ['tricou-turcoaz', 'caciula', 'rucsac', 'ochelari-rotunzi'],
    ['tricou-mov', 'casti', 'rucsac', 'ochelari-soare', 'sclipiri'], ['tricou-negru', 'palarie-pirat', 'mantie-albastra', 'ochelari-rotunzi', 'note', 'par-albastru']][c.g];
  cumparate.forEach((o, k) => run('INSERT OR IGNORE INTO avatar_obiecte (student_id, obiect, cumparat_at) VALUES (?, ?, ?)', c.id, o, c.la(28 - k * 4, 19, 30)));
  const G = require('./garderoba');
  const are = new Set(all('SELECT obiect FROM avatar_obiecte WHERE student_id = ?', c.id).map((r) => r.obiect));
  const slot = (sl) => cumparate.find((o) => G.OBIECTE.find((x) => x.id === o)?.slot === sl);
  const tinuta = {
    piele: c.alege(['piele-1', 'piele-2', 'piele-1']),
    par: slot('par') || (c.s.gender === 'F' ? c.alege(['par-saten', 'par-blond', 'par-roscat']) : c.alege(['par-saten', 'par-negru', 'par-blond'])),
    tricou: slot('tricou'),
    cap: slot('cap'),
    fata: slot('fata'),
    spate: slot('spate'),
    efect: are.has('stele-campion') ? 'stele-campion' : slot('efect'),
  };
  for (const k of Object.keys(tinuta)) if (!tinuta[k]) delete tinuta[k];
  run('UPDATE students SET tinuta = ? WHERE id = ?', JSON.stringify(tinuta), c.id);
}

// ---------------------------------------------------------------- 💡 „Știai că?” al zilei
function stiai(c) {
  const ST = require('./stiai');
  if (typeof ST.fapteClasa !== 'function') return;
  const hash = (t) => [...String(t)].reduce((a, ch) => (a * 31 + ch.codePointAt(0)) >>> 0, 7);
  const toate = ST.fapteClasa(c.g);
  if (!toate.length) return;
  const ordine = [...toate].sort((a, b) => hash(`${c.id}|${a.lesson}#${a.idx}`) - hash(`${c.id}|${b.lesson}#${b.idx}`));
  const zile = [3, 2, 1, 4, 5].map((k) => 4 + k * 2)[c.g];
  let i = 0;
  for (let k = zile; k >= 1; k--) {
    if (k % 5 === 3) continue; // câte o zi sărită
    const f = ordine[i++ % ordine.length];
    run('INSERT OR IGNORE INTO stiai_zi (student_id, zi, lesson, idx, raspuns, at) VALUES (?, ?, ?, ?, ?, ?)', c.id, c.zi(k), f.lesson, f.idx, c.r() < 0.6 ? 'nou' : 'stiam', c.la(k, 17, 5));
  }
}

// ---------------------------------------------------------------- abțibildurile din jocuri, la datele lor
function abtibilduriJoc(c) {
  require('./album-copil').verificaJocuri(c.id);
  const rows = all('SELECT cheie FROM abtibilduri_joc WHERE student_id = ?', c.id);
  rows.forEach((x, k) => run('UPDATE abtibilduri_joc SET at = ? WHERE student_id = ? AND cheie = ?', c.la(Math.max(1, 24 - ((k * 23) % 24)), 18, 15 + (k % 40)), c.id, x.cheie));
}

/** Completează datele pentru familiile demo. ctx: { org, rng, familii: [{ elev, parinte, clasa }], colegi(classId), ajutor } */
function populeaza(ctx) {
  for (const m of MODULE) {
    try {
      require(m);
    } catch (e) {
      console.error(`Școala demo (acasă): modulul ${m}`, e.message);
    }
  }
  const copii = ctx.familii.map((f) => f.elev);
  for (const fam of ctx.familii) {
    const c = copil(ctx, fam);
    const colegi = fam.elev.class_id ? ctx.colegi(fam.elev.class_id) : [];
    const altiCopii = copii.filter((x) => x.id !== c.id);
    sectiune('animale', c, animale);
    sectiune('grădina', c, gradina);
    sectiune('colecții', c, colectii);
    sectiune('trofee', c, trofee);
    sectiune('șah', c, sah);
    sectiune('muzeu', c, muzeu);
    sectiune('oraș', c, oras);
    sectiune('culori', c, culori);
    sectiune('meserii', c, meserii);
    sectiune('magazin', c, magazin);
    sectiune('traseu', c, (x) => traseu(x, colegi));
    sectiune('trasee', c, (x) => traseeMele(x, colegi, altiCopii));
    sectiune('desene', c, desene);
    sectiune('povești', c, povesti);
    sectiune('cărți', c, cartile);
    sectiune('sporturi', c, sporturi);
    sectiune('lume', c, (x) => lume(x, altiCopii));
    sectiune('animate', c, animate);
    sectiune('unități', c, unitati);
    sectiune('recapitulare', c, recapitulare);
    sectiune('garderobă', c, garderoba);
    sectiune('știai', c, stiai);
    // Kooli: copiii au trecut deja de turul de la prima intrare (vocea, „Știi să citești?”); doar la pregătitoare
    // îl lăsăm, ca la prezentare să se vadă cum îl întâmpină Kooli pe un copil nou
    sectiune('kooli', c, (x) => {
      if (x.g === 0) return;
      require('./kooli').salveaza(x.id, { intro: true, citeste: x.g >= 2 ? 1 : 0, cuvinte_min: x.g >= 2 ? 40 + 15 * x.g : null });
    });
  }
  // meseriile noi din „De-a meseriile” (la sfârșit, ca șirul aleatoriu de mai sus să rămână același)
  for (const fam of ctx.familii) sectiune('meserii noi', copil(ctx, fam), meseriiNoi);
  // la final: abțibildurile câștigate în jocuri (pragurile atinse de datele de mai sus)
  for (const fam of ctx.familii) sectiune('abțibilduri', copil(ctx, fam), abtibilduriJoc);
  // 🧩 Codez cu Kooli (după toate celelalte, ca șirul aleatoriu de mai sus să rămână același)
  for (const fam of ctx.familii) sectiune('codare', copil(ctx, fam), codare);
}

// ---------------------------------------------------------------- 🧩 Codez cu Kooli
// primele capitole ale clasei copilului, rezolvate în zilele trecute (azi rămâne liber: plafonul de bănuți e neatins)
function codare(c) {
  const N = require('../public/js/codare/niveluri.mjs');
  const M = require('../public/js/codare/motor.mjs');
  const cls = N.CLASE_CODARE.find((x) => x.id === N.clasaPentru(c.g));
  const capitole = cls.capitole.slice(0, 1 + Math.min(2, c.int(0, 2)));
  let zi = c.int(2, 6);
  capitole.forEach((cap, k) => {
    const cate = k < capitole.length - 1 ? cap.exercitii.length : c.int(2, Math.max(2, cap.exercitii.length - 2));
    cap.exercitii.slice(0, cate).forEach((ex, i) => {
      const stele = c.r() < 0.75 ? 3 : 2;
      run('INSERT INTO codare_rezolvate (student_id, exercitiu, stele, blocuri, program, bani, zi, la) VALUES (?, ?, ?, ?, ?, 1, ?, ?)',
        c.id, ex.id, stele, ex.optim + (stele === 3 ? 0 : 1), M.scrie(M.citeste(ex.sol)), c.zi(zi), c.la(zi, 17, 10 + i));
      if (i % 4 === 3) zi = Math.max(1, zi - 1);
    });
  });
}

/** Șterge ce a pus populeaza (înainte de ștergerea școlii demo). Toate tabelele au ON DELETE CASCADE spre elevi;
 *  le golim totuși explicit, pentru elevii școlii demo, ca ștergerea să nu depindă de ordinea cascadelor. */
function sterge({ elevi }) {
  if (!elevi?.length) return;
  for (let i = 0; i < elevi.length; i += 400) {
    const ids = elevi.slice(i, i + 400);
    const q = ids.map(() => '?').join(',');
    run(`UPDATE students SET animal_ales = NULL WHERE id IN (${q})`, ...ids);
    for (const t of TABELE) {
      try {
        run(`DELETE FROM ${t} WHERE student_id IN (${q})`, ...ids);
      } catch {
        /* tabelul nu există în baza asta */
      }
    }
    try {
      run(`DELETE FROM lume_inimi WHERE de_la IN (${q})`, ...ids);
    } catch {
      /* idem */
    }
  }
}

module.exports = { populeaza, sterge };
