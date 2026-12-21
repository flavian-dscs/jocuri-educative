// 🃏 Cărțile lui Kooli: regulile celor trei jocuri (Războiul cu socoteli, Macao, Șeptică), aceleași în aplicație și
// pe server. Partida pornește dintr-un număr (seed) dat de server; amestecul cărților și mutările personajelor sunt
// deterministe, așa că serverul poate rejuca partida de la început, din mutările copilului, ca la șah.
// O carte e un text: rangul + culoarea, de ex. '10i' (10 de inimă roșie), 'Ar' (As de romb), 'Qt' (Damă de treflă).

export const CULORI = {
  i: { nume: 'inimă roșie', simbol: '♥', rosie: true },
  r: { nume: 'romb', simbol: '♦', rosie: true },
  t: { nume: 'treflă', simbol: '♣', rosie: false },
  n: { nume: 'inimă neagră', simbol: '♠', rosie: false },
};
export const ORDINE_CULORI = ['i', 'r', 't', 'n'];
export const RANGURI = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
export const NUME_RANG = { A: 'As', J: 'Valet', Q: 'Damă', K: 'Popă' };

export const rang = (c) => c.slice(0, -1);
export const culoare = (c) => c.slice(-1);
export const numeCarte = (c) => `${NUME_RANG[rang(c)] || rang(c)} de ${CULORI[culoare(c)].nume}`;

/** Generator de numere pseudo-aleatoare (mulberry32): același seed dă aceleași numere. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function amesteca(v, r) {
  const a = v.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const pachet = (ranguri) => ORDINE_CULORI.flatMap((s) => ranguri.map((x) => x + s));

export const JOCURI = {
  razboi: { id: 'razboi', nume: 'Războiul cu socoteli', icon: '⚔️', scurt: 'Cine are cartea mai mare? Compari, aduni sau înmulțești.' },
  macao: { id: 'macao', nume: 'Macao', icon: '🎴', scurt: 'Pui carte peste carte: aceeași culoare sau același număr. Cine scapă primul de cărți câștigă.' },
  septica: { id: 'septica', nume: 'Șeptică', icon: '7️⃣', scurt: 'Tai cu 7 și strângi zecii și așii. Cine adună mai multe puncte câștigă.' },
};
export const JUCATORI = ['Kooli', 'Bipo', 'Sclipi']; // personajele care joacă alături de copil (în ordine)
export const MAX_MUTARI = 600;

// ================================================================== ⚔️ Războiul cu socoteli
// mod: 'mare' (o carte fiecare, cine are cartea mai mare), 'adun' (două cărți, adunăm), 'inmul' (două cărți, înmulțim).
// La 'adun' și 'inmul' jucăm doar cu cărțile de la As (1) la 10. Copilul spune la fiecare rundă cine câștigă.
export const MODURI_RAZBOI = {
  mare: { nume: 'Cine e mai mare?', icon: '🔢', pentru: 'clasa pregătitoare și clasa I', carti: 2 * 13, deFiecare: 1 },
  adun: { nume: 'Adunăm cărțile', icon: '➕', pentru: 'clasele I–II', carti: 40, deFiecare: 2 },
  inmul: { nume: 'Înmulțim cărțile', icon: '✖️', pentru: 'clasele III–IV', carti: 40, deFiecare: 2 },
};
export const modRazboiPentru = (clasa) => (clasa >= 3 ? 'inmul' : clasa >= 1 ? 'adun' : 'mare');
const VAL_MARE = { J: 11, Q: 12, K: 13, A: 14 };
export const valoareRazboi = (c, mod) => (mod === 'mare' ? VAL_MARE[rang(c)] || Number(rang(c)) : rang(c) === 'A' ? 1 : Number(rang(c)));
export const scorRazboi = (carti, mod) => {
  const v = carti.map((c) => valoareRazboi(c, mod));
  return mod === 'inmul' ? v.reduce((a, b) => a * b, 1) : v.reduce((a, b) => a + b, 0);
};

export function razboiNou(seed, mod = 'mare') {
  if (!MODURI_RAZBOI[mod]) throw new Error('mod necunoscut');
  const r = rng(seed);
  const ranguri = mod === 'mare' ? RANGURI : RANGURI.slice(0, 10);
  const p = amesteca(pachet(ranguri), r).slice(0, MODURI_RAZBOI[mod].carti);
  const n = p.length / 2;
  return { joc: 'razboi', mod, maini: [p.slice(0, n), p.slice(n)], gramezi: [[], []], masa: [[], []], runde: 0, corecte: 0, intrebari: 0, gata: false, castigator: null, ultima: null };
}
/** Cărțile întoarse în runda următoare (fără să schimbe starea): [cărțile copilului, ale lui Kooli]. */
export function razboiUrmatoarele(st) {
  const k = MODURI_RAZBOI[st.mod].deFiecare;
  if (st.maini[0].length < k || st.maini[1].length < k) return null;
  return [st.maini[0].slice(0, k), st.maini[1].slice(0, k)];
}
/** Cine câștigă runda cu aceste cărți: 'eu' | 'kooli' | 'egal'. */
export function razboiCine(carti, mod) {
  const a = scorRazboi(carti[0], mod);
  const b = scorRazboi(carti[1], mod);
  return a > b ? 'eu' : b > a ? 'kooli' : 'egal';
}
/** O rundă: copilul a spus cine câștigă (`spune`); se compară, cărțile de pe masă merg la câștigător. */
export function razboiRunda(st, spune) {
  if (st.gata) throw new Error('Partida s-a terminat.');
  const carti = razboiUrmatoarele(st);
  if (!carti) throw new Error('Nu mai sunt cărți.');
  const k = carti[0].length;
  st.maini = [st.maini[0].slice(k), st.maini[1].slice(k)];
  st.masa = [[...st.masa[0], ...carti[0]], [...st.masa[1], ...carti[1]]];
  const cine = razboiCine(carti, st.mod);
  st.intrebari++;
  const bine = spune === cine;
  if (bine) st.corecte++;
  st.runde++;
  st.ultima = { carti, cine, spune, bine, scor: [scorRazboi(carti[0], st.mod), scorRazboi(carti[1], st.mod)], luate: 0 };
  if (cine !== 'egal') {
    const i = cine === 'eu' ? 0 : 1;
    const toate = [...st.masa[0], ...st.masa[1]];
    st.gramezi[i] = [...st.gramezi[i], ...toate];
    st.ultima.luate = toate.length;
    st.masa = [[], []];
  }
  if (!razboiUrmatoarele(st)) {
    // la egalitate fără cărți de rezervă, fiecare își ia înapoi cărțile de pe masă
    st.gramezi = [[...st.gramezi[0], ...st.masa[0]], [...st.gramezi[1], ...st.masa[1]]];
    st.masa = [[], []];
    st.gata = true;
    const [a, b] = [st.gramezi[0].length, st.gramezi[1].length];
    st.castigator = a > b ? 0 : b > a ? 1 : null;
  }
  return st;
}

// ================================================================== 🎴 Macao
// 2–4 jucători (copilul e 0). 5 cărți fiecare. Pui o carte de aceeași culoare sau același număr cu cea de jos.
//  2 → următorul ia 2 cărți, 3 → ia 3 (se pot aduna, punând alt 2 sau 3); 4 → oprește cărțile de luat;
//  7 → schimbi culoarea (se pune oricând); As → următorul stă o tură (scapă dacă pune și el un As).
// Când îți rămâne o singură carte strigi „Macao!”; dacă uiți, iei 2 cărți. Cine rămâne primul fără cărți câștigă.
export const MACAO_CARTI = 5;
export const MACAO_UITAT = 2;
const SPECIALE = new Set(['2', '3', '4', '7', 'A']);

export function macaoNou(seed, jucatori = 2, nivel = 'usor') {
  const n = Math.max(2, Math.min(4, Math.floor(jucatori) || 2));
  const r = rng(seed);
  let p = amesteca(pachet(RANGURI), r);
  const maini = [];
  for (let i = 0; i < n; i++) maini.push(p.slice(i * MACAO_CARTI, (i + 1) * MACAO_CARTI));
  p = p.slice(n * MACAO_CARTI);
  // prima carte de jos nu e specială: cele speciale trec sub teanc
  let k = p.findIndex((c) => !SPECIALE.has(rang(c)));
  const jos = [p[k]];
  p = [...p.slice(0, k), ...p.slice(k + 1)];
  return { joc: 'macao', n, nivel, seed, pas: 0, maini, talon: p, jos, cul: null, penal: 0, stai: 0, rand: 0, gata: false, castigator: null, corecte: 0, intrebari: 0, ultima: null };
}
export const macaoSus = (st) => st.jos[st.jos.length - 1];
export const macaoCuloare = (st) => st.cul || culoare(macaoSus(st));
/** Se poate pune cartea c acum? */
export function macaoMerge(st, c) {
  const r = rang(c);
  if (st.penal > 0) return r === '2' || r === '3' || r === '4';
  if (st.stai > 0) return r === 'A';
  return r === '7' || r === rang(macaoSus(st)) || culoare(c) === macaoCuloare(st);
}
function macaoTrage(st, i, k) {
  for (let x = 0; x < k; x++) {
    if (!st.talon.length) {
      // teancul s-a terminat: cărțile de jos (fără ultima) se amestecă și devin teancul nou
      const sus = st.jos.pop();
      st.talon = amesteca(st.jos, rng((st.seed ^ (st.pas * 7919)) >>> 0));
      st.jos = [sus];
    }
    if (!st.talon.length) return;
    st.maini[i].push(st.talon.shift());
  }
}
const urm = (st, i = st.rand) => (i + 1) % st.n;
/**
 * O mutare a jucătorului de la rând:
 *  { t: 'pune', c, cul?, macao? }  — pune cartea c (cul = culoarea aleasă la 7; macao = a strigat „Macao!”);
 *  { t: 'trage' }                   — ia o carte din teanc (și trece rândul);
 *  { t: 'ia', r? }                  — ia cărțile de luat (r = câte a spus copilul că ia);
 *  { t: 'stau' }                    — stă o tură (după un As).
 */
export function macaoMuta(st, m) {
  if (st.gata) throw new Error('Partida s-a terminat.');
  const i = st.rand;
  const mana = st.maini[i];
  st.pas++;
  st.ultima = { i, t: m?.t };
  if (m?.t === 'pune') {
    const k = mana.indexOf(m.c);
    if (k < 0 || !macaoMerge(st, m.c)) throw new Error('Cartea nu se poate pune.');
    mana.splice(k, 1);
    st.jos.push(m.c);
    const r = rang(m.c);
    st.ultima.c = m.c;
    st.cul = null;
    if (r === '7') {
      if (!CULORI[m.cul]) throw new Error('Alege culoarea.');
      st.cul = m.cul;
      st.ultima.cul = m.cul;
    }
    if (r === '2' || r === '3') st.penal += Number(r);
    else if (r === '4' && st.penal > 0) (st.penal = 0), (st.ultima.oprit = true);
    else if (r === 'A') st.stai = 1;
    if (!mana.length) {
      st.gata = true;
      st.castigator = i;
      return st;
    }
    if (mana.length === 1) {
      st.ultima.macao = !!m.macao;
      if (!m.macao) macaoTrage(st, i, MACAO_UITAT), (st.ultima.uitat = true);
    }
    st.rand = urm(st);
    return st;
  }
  if (m?.t === 'ia') {
    if (st.penal <= 0) throw new Error('Nu ai cărți de luat.');
    if (i === 0) {
      st.intrebari++;
      if (Number(m.r) === st.penal) st.corecte++;
      st.ultima.raspuns = Number(m.r);
    }
    st.ultima.k = st.penal;
    macaoTrage(st, i, st.penal);
    st.penal = 0;
    st.rand = urm(st);
    return st;
  }
  if (m?.t === 'stau') {
    if (st.stai <= 0) throw new Error('Nu trebuie să stai.');
    st.stai = 0;
    st.rand = urm(st);
    return st;
  }
  if (m?.t === 'trage') {
    if (st.penal > 0 || st.stai > 0) throw new Error('Întâi ia cărțile sau stai o tură.');
    macaoTrage(st, i, 1);
    st.rand = urm(st);
    return st;
  }
  throw new Error('Mutare necunoscută.');
}
/** Mutarea unui personaj (Kooli, Bipo, Sclipi): la „ușor” prima carte bună, la „isteț” cu socoteală. */
export function macaoAI(st) {
  const i = st.rand;
  const mana = st.maini[i];
  const bune = mana.filter((c) => macaoMerge(st, c));
  const cuMacao = (m) => (mana.length === 2 ? { ...m, macao: true } : m);
  const culoareaMea = () => {
    const f = {};
    for (const c of mana) if (rang(c) !== '7') f[culoare(c)] = (f[culoare(c)] || 0) + 1;
    return ORDINE_CULORI.slice().sort((a, b) => (f[b] || 0) - (f[a] || 0))[0];
  };
  if (st.penal > 0) {
    if (!bune.length) return { t: 'ia', r: st.penal };
    const pref = st.nivel === 'istet' ? ['4', '3', '2'] : ['2', '3', '4'];
    const c = pref.map((r) => bune.find((x) => rang(x) === r)).find(Boolean);
    return cuMacao({ t: 'pune', c });
  }
  if (st.stai > 0) return bune.length ? cuMacao({ t: 'pune', c: bune[0] }) : { t: 'stau' };
  if (!bune.length) return { t: 'trage' };
  let c = bune[0];
  if (st.nivel === 'istet') {
    const urmMana = st.maini[urm(st)].length;
    const scor = (x) => {
      const r = rang(x);
      if (r === '7') return -5; // păstrează 7-le pentru la nevoie
      let s = mana.filter((y) => culoare(y) === culoare(x)).length;
      if ((r === '2' || r === '3' || r === 'A') && urmMana <= 2) s += 6; // vecinul e aproape să termine
      if (r === '2' || r === '3') s += 1;
      return s;
    };
    c = bune.slice().sort((a, b) => scor(b) - scor(a))[0];
  }
  return cuMacao({ t: 'pune', c, ...(rang(c) === '7' ? { cul: culoareaMea() } : {}) });
}

// ================================================================== 7️⃣ Șeptică (în doi: copilul și Kooli)
// 32 de cărți (de la 7 la As). Fiecare are 4 cărți. Cel care începe pune o carte; celălalt pune orice carte.
// Dacă pune o carte de același fel cu prima sau un 7, „taie” și levata e a lui — dar cel care a început poate
// tăia înapoi (tot cu același fel sau cu 7), sau se oprește. Cine a tăiat ultimul ia levata. Fiecare 10 și fiecare
// As valorează un punct (8 puncte în tot jocul). După fiecare levată, fiecare ia câte o carte până are iar 4.
export const SEPTICA_RANGURI = ['7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
export const punctSeptica = (c) => (rang(c) === '10' || rang(c) === 'A' ? 1 : 0);
export const tai = (c, prim) => rang(c) === prim || rang(c) === '7';

export function septicaNou(seed, nivel = 'usor', incepe = 0) {
  const r = rng(seed);
  const p = amesteca(pachet(SEPTICA_RANGURI), r);
  return { joc: 'septica', nivel, seed, maini: [p.slice(0, 4), p.slice(4, 8)], talon: p.slice(8), masa: [], prim: null, conduce: incepe, castiga: incepe, rand: incepe, faza: 'start', levate: [[], []], puncte: [0, 0], gata: false, castigator: null, ultima: null, levata: null };
}
/** Ce poate face jucătorul de la rând: cărțile bune și dacă se poate opri. */
export function septicaPoate(st) {
  const mana = st.maini[st.rand];
  if (st.faza === 'continua') return { carti: mana.filter((c) => tai(c, st.prim)), opresc: true };
  return { carti: mana.slice(), opresc: false };
}
function septicaIncheie(st) {
  const i = st.castiga;
  const pct = st.masa.reduce((s, x) => s + punctSeptica(x.c), 0);
  st.levate[i] = [...st.levate[i], ...st.masa.map((x) => x.c)];
  st.puncte[i] += pct;
  st.levata = { cine: i, carti: st.masa.map((x) => x.c), puncte: pct };
  st.masa = [];
  st.prim = null;
  // cine a luat levata trage primul, pe rând, până au iar câte 4
  let j = i;
  while (st.talon.length && (st.maini[0].length < 4 || st.maini[1].length < 4)) {
    if (st.maini[j].length < 4) st.maini[j].push(st.talon.shift());
    j = 1 - j;
  }
  st.conduce = i;
  st.castiga = i;
  st.rand = i;
  st.faza = 'start';
  if (!st.maini[0].length && !st.maini[1].length) {
    st.gata = true;
    st.castigator = st.puncte[0] > st.puncte[1] ? 0 : st.puncte[1] > st.puncte[0] ? 1 : null;
  }
}
/** Mutarea: { t: 'pune', c } sau { t: 'opresc' } (doar cel care a început, după ce a fost tăiat). */
export function septicaMuta(st, m) {
  if (st.gata) throw new Error('Partida s-a terminat.');
  const i = st.rand;
  const mana = st.maini[i];
  st.levata = null;
  st.ultima = { i, t: m?.t };
  if (m?.t === 'opresc') {
    if (st.faza !== 'continua') throw new Error('Nu te poți opri acum.');
    septicaIncheie(st);
    return st;
  }
  if (m?.t !== 'pune') throw new Error('Mutare necunoscută.');
  const k = mana.indexOf(m.c);
  if (k < 0) throw new Error('Nu ai cartea asta.');
  if (st.faza === 'continua' && !tai(m.c, st.prim)) throw new Error('Ca să continui, pune o carte de același fel cu prima sau un 7.');
  mana.splice(k, 1);
  st.masa.push({ p: i, c: m.c });
  st.ultima.c = m.c;
  if (st.faza === 'start') {
    st.prim = rang(m.c);
    st.castiga = i;
    st.faza = 'raspuns';
    st.rand = 1 - i;
    return st;
  }
  if (st.faza === 'continua') {
    st.castiga = i;
    st.ultima.taie = true;
    st.faza = 'raspuns';
    st.rand = 1 - i;
    if (!st.maini[1 - i].length) septicaIncheie(st);
    return st;
  }
  // răspunsul celui care n-a început
  if (tai(m.c, st.prim)) {
    st.castiga = i;
    st.ultima.taie = true;
  }
  if (st.castiga === st.conduce) {
    septicaIncheie(st); // n-a tăiat: levata e a celui care a început
    return st;
  }
  // a tăiat: cel care a început poate tăia înapoi, dacă are cu ce
  st.rand = st.conduce;
  st.faza = 'continua';
  if (!septicaPoate(st).carti.length) septicaIncheie(st);
  return st;
}
/** Mutarea lui Kooli la Șeptică. */
export function septicaAI(st) {
  const mana = st.maini[st.rand];
  const pePuncte = st.masa.reduce((s, x) => s + punctSeptica(x.c), 0);
  const ieftine = (v) => v.slice().sort((a, b) => cost(a) - cost(b));
  const cost = (c) => (rang(c) === '7' ? 10 : punctSeptica(c) ? 8 : SEPTICA_RANGURI.indexOf(rang(c)));
  if (st.faza === 'start') return { t: 'pune', c: ieftine(mana)[0] };
  const taietoare = mana.filter((c) => tai(c, st.prim));
  if (st.faza === 'continua') {
    if (!taietoare.length) return { t: 'opresc' };
    const bun = st.nivel === 'istet' ? pePuncte > 0 : pePuncte > 0 && taietoare.some((c) => rang(c) !== '7');
    if (!bun) return { t: 'opresc' };
    return { t: 'pune', c: ieftine(taietoare.filter((c) => rang(c) !== '7')).concat(ieftine(taietoare))[0] };
  }
  // răspuns
  const fara7 = taietoare.filter((c) => rang(c) !== '7');
  if (pePuncte > 0 && fara7.length) return { t: 'pune', c: ieftine(fara7)[0] };
  if (pePuncte > 0 && st.nivel === 'istet' && taietoare.length) return { t: 'pune', c: ieftine(taietoare)[0] };
  // nu taie: dă o carte ieftină, care nu taie și nu are puncte, dacă se poate
  const alte = mana.filter((c) => !tai(c, st.prim));
  return { t: 'pune', c: ieftine(alte.length ? alte : mana)[0] };
}

// ================================================================== rejucarea (pe server și în teste)
/**
 * Rejoacă o partidă din mutările copilului; mutările personajelor le calculează singur.
 * opt: razboi { mod }, macao { jucatori, nivel }, septica { nivel }. Întoarce starea de la final.
 */
export function rejoaca(joc, seed, opt, mutari) {
  if (!Array.isArray(mutari) || mutari.length > MAX_MUTARI) throw new Error('Partida lipsește.');
  let k = 0;
  if (joc === 'razboi') {
    const st = razboiNou(seed, opt.mod);
    for (const x of mutari) razboiRunda(st, x);
    return st;
  }
  if (joc === 'macao') {
    const st = macaoNou(seed, opt.jucatori, opt.nivel);
    for (let pasi = 0; !st.gata && pasi < MAX_MUTARI * 4; pasi++) {
      if (st.rand === 0) {
        if (k >= mutari.length) break;
        macaoMuta(st, mutari[k++]);
      } else macaoMuta(st, macaoAI(st));
    }
    if (k < mutari.length) throw new Error('Prea multe mutări.');
    return st;
  }
  if (joc === 'septica') {
    const st = septicaNou(seed, opt.nivel, opt.incepe || 0);
    for (let pasi = 0; !st.gata && pasi < 200; pasi++) {
      if (st.rand === 0) {
        if (k >= mutari.length) break;
        septicaMuta(st, mutari[k++]);
      } else septicaMuta(st, septicaAI(st));
    }
    if (k < mutari.length) throw new Error('Prea multe mutări.');
    return st;
  }
  throw new Error('Joc necunoscut.');
}
