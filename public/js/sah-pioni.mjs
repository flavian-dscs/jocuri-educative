// 🤖 Pioni joacă șah: adversarul copilului în partidele adevărate (8×8), pe 3 niveluri.
// Același fișier merge în aplicație (unde Pioni își alege mutările) și pe server (care verifică partida).
//
//  1 „Pioni învață” – mută mai mult la întâmplare, dar ia piesele lăsate neapărate;
//  2 „Pioni se pricepe” – se uită 2 mutări înainte și mai greșește din când în când;
//  3 „Pioni campionul” – se uită 3 mutări înainte și urmărește schimburile de piese până la capăt.

import { din, fen, legale, muta, inSah, tip, culoare, START_8 } from './sah-reguli.mjs';

export const NIVELURI_PIONI = [
  { n: 1, titlu: 'Pioni învață', icon: '🐣', text: 'Abia a învățat mutările. Perfect pentru primele partide!' },
  { n: 2, titlu: 'Pioni se pricepe', icon: '🦊', text: 'Se gândește două mutări înainte. Ai grijă la piesele tale!' },
  { n: 3, titlu: 'Pioni campionul', icon: '🦁', text: 'Cel mai bun Pioni. Ai nevoie de toate strategiile învățate!' },
];

export const startPartida = () => din(START_8, { rocada: 'KQkq' });

const VAL = { P: 100, N: 300, B: 315, R: 500, Q: 900, K: 0 };
// bonus pentru centru (căsuțele din mijloc valorează mai mult pentru cai, nebuni și pioni)
const CENTRU = [0, 1, 2, 3, 3, 2, 1, 0];

/** Cât de bine stă albul (pozitiv) sau negrul (negativ), în „sutimi de pion”. */
export function evalueaza(poz) {
  let s = 0;
  let piese = 0;
  for (let i = 0; i < 64; i++) {
    const p = poz.b[i];
    if (!p) continue;
    const t = tip(p);
    if (t !== 'P' && t !== 'K') piese++;
    const x = i % 8;
    const y = Math.floor(i / 8);
    const yr = culoare(p) === 'w' ? y : 7 - y; // rândul văzut de proprietar
    let v = VAL[t];
    if (t === 'N' || t === 'B') v += (CENTRU[x] + CENTRU[y]) * 4 - (yr === 0 ? 12 : 0);
    else if (t === 'P') v += yr * yr * 2 + (x >= 2 && x <= 5 ? CENTRU[y] * 3 : 0);
    else if (t === 'Q') v += (CENTRU[x] + CENTRU[y]) * 1;
    else if (t === 'K') v += yr === 0 && (x <= 2 || x >= 6) ? 20 : 0; // regele la adăpost după rocadă
    s += culoare(p) === 'w' ? v : -v;
  }
  // spre final, regele trebuie să vină spre centru (altfel nu poate da mat cu turnul/regina); cine are
  // mult mai mult material împinge regele celuilalt spre margine și își apropie regele de el
  if (piese <= 4) {
    const K = poz.b.indexOf('K');
    const k = poz.b.indexOf('k');
    if (K >= 0 && k >= 0) {
      const c = (i) => CENTRU[i % 8] + CENTRU[Math.floor(i / 8)];
      if (Math.abs(s) >= 300) {
        const [tare, slab] = s > 0 ? [K, k] : [k, K];
        const dist = Math.max(Math.abs((tare % 8) - (slab % 8)), Math.abs(Math.floor(tare / 8) - Math.floor(slab / 8)));
        const imping = (6 - c(slab)) * 12 + (7 - dist) * 6;
        s += s > 0 ? imping : -imping;
      } else s += (c(K) - c(k)) * 6;
    }
  }
  return s;
}

const MAT = 100000;
// capturile întâi (piesa luată cât mai valoroasă, cu piesa cât mai ieftină), apoi transformările
const prioritate = (poz, m) => (m.ia ? VAL[tip(m.ia)] * 10 + 1000 - VAL[tip(poz.b[m.de])] : 0) + (m.promo === 'Q' ? 8000 : 0);
const ordine = (poz, ms) => ms.sort((a, b) => prioritate(poz, b) - prioritate(poz, a));
const doarRegina = (ms) => ms.filter((m) => !m.promo || m.promo === 'Q' || m.promo === 'N');

/** Doar capturile, ca să nu se oprească din calcul în mijlocul unui schimb de piese. */
function linisteste(poz, alfa, beta, adanc, semn, st) {
  st.noduri++;
  const pe = semn * evalueaza(poz);
  if (pe >= beta) return pe;
  if (pe > alfa) alfa = pe;
  if (adanc <= 0) return pe;
  const ms = ordine(poz, legale(poz).filter((m) => m.ia || m.promo === 'Q'));
  for (const m of ms) {
    const v = -linisteste(muta(poz, m), -beta, -alfa, adanc - 1, -semn, st);
    if (v >= beta) return v;
    if (v > alfa) alfa = v;
  }
  return alfa;
}

function cauta(poz, adanc, alfa, beta, semn, st, ply) {
  if (st.pana && (st.noduri & 255) === 0 && Date.now() > st.pana) st.stop = true;
  if (st.stop) return 0;
  const ms = doarRegina(legale(poz));
  if (!ms.length) return inSah(poz, poz.tura) ? -MAT + ply : 0;
  if (adanc <= 0) return st.liniste ? linisteste(poz, alfa, beta, st.liniste, semn, st) : semn * evalueaza(poz);
  st.noduri++;
  let cel = -Infinity;
  for (const m of ordine(poz, ms)) {
    const v = -cauta(muta(poz, m), adanc - 1, -beta, -alfa, -semn, st, ply + 1);
    if (v > cel) cel = v;
    if (v > alfa) alfa = v;
    if (alfa >= beta) break;
  }
  return cel;
}

/** Scorul fiecărei mutări (din perspectiva celui la mutare); null dacă a expirat timpul de gândire. */
function scoruri(poz, adanc, liniste, pana = 0) {
  const st = { noduri: 0, liniste, pana, stop: false };
  const semn = poz.tura === 'w' ? 1 : -1;
  const r = [];
  for (const m of ordine(poz, doarRegina(legale(poz)))) {
    r.push({ m, s: -cauta(muta(poz, m), adanc - 1, -Infinity, Infinity, -semn, st, 1) });
    if (st.stop) return null;
  }
  return r;
}

/** Se gândește cât mai adânc, dar nu mai mult de `ms` milisecunde (pe telefoanele mai încete, mai puțin adânc). */
function gandeste(poz, adanc, liniste, ms) {
  let r = scoruri(poz, 1, liniste);
  const pana = Date.now() + ms;
  for (let d = 2; d <= adanc; d++) {
    const x = scoruri(poz, d, liniste, pana);
    if (!x) break;
    r = x;
  }
  return r;
}

/**
 * Mutarea lui Pioni (cel la mutare în `poz`), la nivelul 1, 2 sau 3. Întoarce mutarea din `legale` (cu promo
 * pus pe regină/cal) sau null dacă nu mai are mutări. `vazute` (cheie → de câte ori) îl ajută să nu repete
 * pozițiile când e în avantaj.
 */
export function mutarePioni(poz, nivel = 1, { rnd = Math.random, vazute = null } = {}) {
  const toate = doarRegina(legale(poz));
  if (!toate.length) return null;
  const alege = (lista) => lista[Math.floor(rnd() * lista.length)];
  // matul într-o mutare nu-l ratează nici începătorul (la nivelul 1, doar uneori)
  const mat = toate.find((m) => {
    const n = muta(poz, m);
    return inSah(n, n.tura) && !legale(n).length;
  });
  if (mat && (nivel > 1 || rnd() < 0.6)) return mat;
  let r;
  let toleranta;
  if (nivel <= 1) {
    if (rnd() < 0.45) return alege(toate);
    r = scoruri(poz, 1, 0);
    toleranta = 60;
  } else if (nivel === 2) {
    if (rnd() < 0.12) return alege(toate);
    r = gandeste(poz, 2, 2, 700);
    toleranta = 25;
  } else {
    r = gandeste(poz, 3, 4, 1500);
    toleranta = 8;
  }
  if (vazute && Math.max(...r.map((x) => x.s)) > 150) {
    for (const x of r) x.s -= (vazute.get(cheie(muta(poz, x.m))) || 0) * 80;
  }
  return alegeBun(r, toleranta, rnd);
}

/** Una dintre mutările cele mai bune (cele la cel mult `toleranta` de cea mai bună), ca să nu joace mereu la fel. */
function alegeBun(r, toleranta, rnd) {
  const max = Math.max(...r.map((x) => x.s));
  const bune = r.filter((x) => x.s >= max - toleranta);
  return bune[Math.floor(rnd() * bune.length)].m;
}

// ---------------------------------------------------------------- sfârșitul partidei
/** Material prea puțin ca să dea cineva mat (rege contra rege, rege + nebun sau cal). */
export function materialInsuficient(poz) {
  const rest = poz.b.filter((p) => p && tip(p) !== 'K');
  if (!rest.length) return true;
  return rest.length === 1 && (tip(rest[0]) === 'B' || tip(rest[0]) === 'N');
}

/** Cheia poziției, pentru repetarea de trei ori. */
export const cheie = (poz) => `${fen(poz)} ${poz.tura} ${poz.rocada} ${poz.ep ?? '-'}`;

export const MAX_MUTARI = 300; // jumătăți de mutare; după atât, partida se încheie remiză

/**
 * Cum s-a terminat partida din poziția `poz` (cu istoricul `vazute` = cheie → de câte ori):
 * null (se joacă) sau { cum: 'mat'|'pat'|'material'|'repetare'|'lunga', castiga: 'w'|'b'|null }.
 */
export function finalPartida(poz, vazute = null, plies = 0) {
  const ms = legale(poz);
  if (!ms.length) return inSah(poz, poz.tura) ? { cum: 'mat', castiga: poz.tura === 'w' ? 'b' : 'w' } : { cum: 'pat', castiga: null };
  if (materialInsuficient(poz)) return { cum: 'material', castiga: null };
  if (vazute && (vazute.get(cheie(poz)) || 0) >= 3) return { cum: 'repetare', castiga: null };
  if (plies >= MAX_MUTARI) return { cum: 'lunga', castiga: null };
  return null;
}

export const FINAL_TEXT = {
  mat: 'Șah mat!',
  pat: 'Pat: regele nu mai are unde să meargă, dar nu e în șah. Remiză!',
  material: 'Au rămas prea puține piese ca să mai dea cineva mat. Remiză!',
  repetare: 'Aceeași poziție s-a repetat de trei ori. Remiză!',
  lunga: 'Partida a fost foarte lungă. Remiză!',
  renunt: 'Partida s-a încheiat.',
};
