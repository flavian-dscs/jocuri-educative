// 🏝️ Kooliland: face tablele jocului (o dată, pe calculator; rezultatul e în public/js/kooliland/date/k4…k8.json).
//   node scripts/kooliland-genereaza.mjs            (toate mărimile)
//   node scripts/kooliland-genereaza.mjs k6 k7      (doar unele)
// Deterministic: același seed dă aceleași table. Fiecare tablă e verificată: zonele dintr-o bucată, exact o soluție
// (numărată cu căutare), se rezolvă doar cu judecată (public/js/kooliland/reguli.mjs), iar greutatea e tehnica cea
// mai grea de care e nevoie. Tablele identice sau doar întoarse / oglindite se păstrează o singură dată.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as K from '../public/js/kooliland/reguli.mjs';
import { rng } from '../public/js/domino-reguli.mjs';

const AICI = path.dirname(fileURLToPath(import.meta.url));
const DOSAR = path.join(AICI, '..', 'public', 'js', 'kooliland', 'date');
const PE_GREUTATE = 30; // 3 greutăți × 30 = 90 de table pe mărime (cel puțin 50)
const SEED = { k4: 4401, k5: 5501, k6: 6601, k7: 7701, k8: 8801 };
const INCERCARI = { k4: 400000, k5: 400000, k6: 300000, k7: 200000, k8: 150000 };

const intreg = (r, k) => Math.floor(r() * k);
const amesteca = (v, r) => {
  const a = v.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = intreg(r, i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** O așezare a lui Kooli: câte unul pe rând și coloană, fără să se atingă. */
function asezare(n, r) {
  const p = [];
  const folosit = new Set();
  const pas = (rr) => {
    if (rr === n) return true;
    for (const c of amesteca([...Array(n).keys()], r)) {
      if (folosit.has(c) || (rr && Math.abs(p[rr - 1] - c) <= 1)) continue;
      p.push(c);
      folosit.add(c);
      if (pas(rr + 1)) return true;
      p.pop();
      folosit.delete(c);
    }
    return false;
  };
  pas(0);
  return p;
}
const vecini4 = (n, i) => {
  const r = Math.floor(i / n);
  const c = i % n;
  return [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([a, b]) => a >= 0 && a < n && b >= 0 && b < n).map(([a, b]) => a * n + b);
};

/** Zonele crescute din căsuțele lui Kooli, la întâmplare (unele zone cresc mai repede: forme diferite). */
function zone(n, p, r) {
  const zona = new Array(n * n).fill(-1);
  p.forEach((c, rr) => (zona[rr * n + c] = rr));
  const pond = Array.from({ length: n }, () => 0.2 + r() * r() * 3);
  let rest = n * n - n;
  while (rest > 0) {
    const tot = pond.reduce((s, x) => s + x, 0);
    let x = r() * tot;
    let z = 0;
    while (x > pond[z] && z < n - 1) x -= pond[z++];
    const front = [];
    zona.forEach((v, i) => {
      if (v === z) for (const j of vecini4(n, i)) if (zona[j] === -1) front.push(j);
    });
    if (!front.length) {
      pond[z] *= 0.5;
      if (pond.every((w) => w < 1e-6)) return null;
      continue;
    }
    zona[front[intreg(r, front.length)]] = z;
    rest--;
  }
  return zona;
}
const legata = (n, zona, z) => {
  const c = [];
  zona.forEach((v, i) => v === z && c.push(i));
  if (!c.length) return false;
  const vazut = new Set([c[0]]);
  const coada = [c[0]];
  while (coada.length) {
    const i = coada.pop();
    for (const j of vecini4(n, i)) if (zona[j] === z && !vazut.has(j)) {
      vazut.add(j);
      coada.push(j);
    }
  }
  return vazut.size === c.length;
};

/** Repară tabla până rămâne o singură soluție: mută câte o căsuță din a doua soluție într-o zonă vecină. */
function faUnica(n, zona, kooli, r) {
  const fixe = new Set(kooli);
  for (let pas = 0; pas < 60; pas++) {
    const T = K.pregateste({ z: zona.join('') });
    const s = K.solutii(T, 2);
    if (s.length === 1) return true;
    const alta = s.find((x) => x.some((i) => !fixe.has(i)));
    if (!alta) return false;
    const mutabile = amesteca(alta.filter((i) => !fixe.has(i)), r);
    let mutat = false;
    for (const i of mutabile) {
      const vechi = zona[i];
      for (const j of amesteca(vecini4(n, i), r)) {
        const nou = zona[j];
        if (nou === vechi) continue;
        zona[i] = nou;
        if (legata(n, zona, vechi)) {
          mutat = true;
          break;
        }
        zona[i] = vechi;
      }
      if (mutat) break;
    }
    if (!mutat) return false;
  }
  return K.numaraSolutii(K.pregateste({ z: zona.join('') })) === 1;
}

/** Cheia tablei, aceeași pentru tablele întoarse sau oglindite (zonele renumerotate în ordinea apariției). */
function cheie(n, zona) {
  const trans = [
    (r, c) => [r, c], (r, c) => [c, n - 1 - r], (r, c) => [n - 1 - r, n - 1 - c], (r, c) => [n - 1 - c, r],
    (r, c) => [r, n - 1 - c], (r, c) => [n - 1 - r, c], (r, c) => [c, r], (r, c) => [n - 1 - c, n - 1 - r],
  ];
  let best = null;
  for (const t of trans) {
    const v = new Array(n * n);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const [a, b] = t(r, c);
      v[a * n + b] = zona[r * n + c];
    }
    const m = new Map();
    const s = v.map((z) => {
      if (!m.has(z)) m.set(z, m.size);
      return m.get(z);
    }).join('');
    if (!best || s < best) best = s;
  }
  return best;
}

/** Zonele renumerotate în ordinea în care apar (de sus în jos), ca fiecare culoare să aibă locul ei pe tablă. */
function renumeroteaza(zona) {
  const m = new Map();
  return zona.map((z) => {
    if (!m.has(z)) m.set(z, m.size);
    return m.get(z);
  });
}

function genereaza(nivel) {
  const n = K.NIVELURI[nivel].n;
  const r = rng(SEED[nivel]);
  const pe = { usor: [], normal: [], greu: [] };
  const vazute = new Set();
  let incercari = 0;
  while (incercari++ < INCERCARI[nivel] && K.ORDINE_GREUTATI.some((g) => pe[g].length < PE_GREUTATE)) {
    const p = asezare(n, r);
    let zona = zone(n, p, r);
    if (!zona) continue;
    const kooli = p.map((c, rr) => rr * n + c);
    if (!faUnica(n, zona, kooli, r)) continue;
    zona = renumeroteaza(zona);
    const k = cheie(n, zona);
    if (vazute.has(k)) continue;
    const s = p.join('');
    const T = K.pregateste({ z: zona.join(''), s });
    if (!K.zoneBune(T) || K.numaraSolutii(T) !== 1) continue;
    const g = K.greutateTabla(T);
    if (!g || pe[g].length >= PE_GREUTATE) continue;
    // o zonă de o singură căsuță face tabla prea ușoară: doar la „ușor”, și cel mult una
    const mici = T.zone.filter((x) => x.length === 1).length;
    if (mici > (g === 'usor' ? 1 : 0)) continue;
    vazute.add(k);
    pe[g].push({ z: zona.join(''), s, g, pasi: K.rezolvaLogic(T).pasi });
  }
  const table = K.ORDINE_GREUTATI.flatMap((g) => pe[g].sort((a, b) => a.pasi - b.pasi).map(({ z, s }) => ({ z, s, g })));
  console.log(`${nivel}: ${table.length} table (${K.ORDINE_GREUTATI.map((g) => `${g} ${pe[g].length}`).join(', ')}) după ${incercari - 1} încercări`);
  return { n, table };
}

fs.mkdirSync(DOSAR, { recursive: true });
const alese = process.argv.slice(2).filter((x) => K.ORDINE.includes(x));
for (const nivel of alese.length ? alese : K.ORDINE) {
  const d = genereaza(nivel);
  const txt = `{"n":${d.n},"table":[\n${d.table.map((t) => JSON.stringify(t)).join(',\n')}\n]}\n`;
  fs.writeFileSync(path.join(DOSAR, `${nivel}.json`), txt);
}
