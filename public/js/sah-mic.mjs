// 🐣 Șahul mic, pentru 5–7 ani (CP–I): jocuri pe table mici, fără cronometru și fără clasament.
//  - ⚔️ Războiul pionilor (6×6, doar pionii; regulile sunt în sah-reguli.mjs: razboiStart, razboiGata, razboiKooli);
//  - ♞ Șahul pe tabla mică (6×6, fără nebuni): turnul, calul, regina și regele, cu câte 6 pioni. Pionul merge câte o
//    căsuță (fără săritura de două și fără luarea în trecere), fără rocadă; la capăt se transformă.
// Se joacă cu Kooli sau cu Poni (amândoi ușor de învins) sau cu familia, pe același telefon. Același fișier e folosit în
// aplicație (care alege mutările lui Kooli și Poni) și pe server (care rejoacă partida și dă bănuții).
import { din, fen, idx, legale, muta, inSah, tip, culoare, razboiStart, razboiGata, razboiKooli } from './sah-reguli.mjs';

export const SASE_START = 'rnqknr/pppppp/6/6/PPPPPP/RNQKNR';
/** Tabla de 6×6 de la început. `faraDublu`: pionii mută câte o căsuță (ca să fie simplu pentru cei mici). */
export const saseStart = () => ({ ...din(SASE_START, { faraEp: true }), faraDublu: true });
export const SASE_MAX = 160; // jumătăți de mutare; după atât, remiză

export const JOCURI_MIC = [
  { id: 'pioni', titlu: 'Războiul pionilor', icon: '⚔️', text: 'Doar pionii, pe tabla de 6 pe 6. Câștigă cine duce primul un pion pe ultimul rând sau cine ia toți pionii celuilalt.' },
  { id: 'sase', titlu: 'Șahul pe tabla mică', icon: '♞', text: 'Tabla de 6 pe 6, cu turnuri, cai, regina și regele. Câștigă cine dă mat. Pionii merg câte o căsuță.' },
];
// Kooli e cel mai ușor de învins, Poni puțin mai atent; amândoi greșesc des, ca la 5–7 ani să se poată câștiga.
export const ADVERSARI_MIC = [
  { id: 'kooli', titlu: 'Cu Kooli', icon: '🐣', greseala: 0.4, adanc: 1 },
  { id: 'poni', titlu: 'Cu Poni', icon: '🦄', greseala: 0.2, adanc: 2 },
];

const alt = (c) => (c === 'w' ? 'b' : 'w');
const VAL = { P: 1, N: 3, B: 3, R: 5, Q: 9, K: 0 };
/** Cheia poziției, pentru repetarea de trei ori. */
export const cheieMic = (poz) => `${fen(poz)} ${poz.tura}`;

/** Mutările voie la Șahul pe tabla mică (fără săritura de două a pionului). */
export function legaleMic(poz, i = null) {
  return legale(poz, i).filter((m) => !m.dublu);
}

/**
 * Cum s-a terminat jocul: null (se joacă) sau { cum: 'mat'|'pat'|'material'|'repetare'|'lunga'|'capat'|'toti'|'blocat',
 * castiga: 'w'|'b'|null }.
 */
export function gataMic(joc, poz, vazute = null, plies = 0) {
  if (joc === 'pioni') {
    const g = razboiGata(poz);
    if (!g) return null;
    if (g === 'remiza') return { cum: 'blocat', castiga: null };
    const capat = poz.b.some((p, i) => p && ((culoare(p) === 'w' && i >= (poz.h - 1) * poz.w) || (culoare(p) === 'b' && i < poz.w)));
    return { cum: capat ? 'capat' : 'toti', castiga: g };
  }
  const ms = legaleMic(poz);
  if (!ms.length) return inSah(poz, poz.tura) ? { cum: 'mat', castiga: alt(poz.tura) } : { cum: 'pat', castiga: null };
  const rest = poz.b.filter((p) => p && tip(p) !== 'K');
  if (!rest.length || (rest.length === 1 && tip(rest[0]) === 'N')) return { cum: 'material', castiga: null };
  if (vazute && (vazute.get(cheieMic(poz)) || 0) >= 3) return { cum: 'repetare', castiga: null };
  if (plies >= SASE_MAX) return { cum: 'lunga', castiga: null };
  return null;
}

export const FINAL_MIC = {
  capat: 'a dus un pion până la capăt',
  toti: 'a luat toți pionii celuilalt',
  blocat: 'Nimeni nu mai poate muta: e remiză!',
  mat: 'Șah mat!',
  pat: 'Pat: regele nu e în șah, dar nu mai are unde să meargă. Remiză!',
  material: 'Au rămas prea puține piese. Remiză!',
  repetare: 'Aceeași poziție s-a repetat de trei ori. Remiză!',
  lunga: 'Partida a fost foarte lungă. Remiză!',
};

/** Poziția de start a jocului. */
export const startMic = (joc) => (joc === 'pioni' ? razboiStart() : saseStart());
/** Mutările voie în joc. */
export const mutariMic = (joc, poz, i = null) => (joc === 'pioni' ? legale(poz, i) : legaleMic(poz, i));
/** Mutarea completă din „de unde, unde” (null dacă nu e voie). */
export function gasesteMic(joc, poz, de, la, promo = null) {
  const toate = mutariMic(joc, poz).filter((m) => m.de === de && m.la === la);
  if (!toate.length) return null;
  if (toate[0].promo) return toate.find((m) => m.promo === (promo || 'Q').toUpperCase()) || null;
  return toate[0];
}

/** Cât de bine stă jucătorul c: materialul, plus pionii mai avansați. */
function scor(poz, c) {
  let s = 0;
  for (let i = 0; i < poz.b.length; i++) {
    const p = poz.b[i];
    if (!p) continue;
    const y = Math.floor(i / poz.w);
    const inainte = culoare(p) === 'w' ? y : poz.h - 1 - y;
    const v = VAL[tip(p)] * 10 + (tip(p) === 'P' ? inainte : 0);
    s += culoare(p) === c ? v : -v;
  }
  return s;
}

/** Mutarea lui Kooli sau a lui Poni (cel la mutare) la Șahul pe tabla mică. */
export function mutareMic(poz, { greseala = 0.3, adanc = 1, rnd = Math.random } = {}) {
  const ms = legaleMic(poz).filter((m) => !m.promo || m.promo === 'Q');
  if (!ms.length) return null;
  const c = poz.tura;
  const daMat = (p, m) => {
    const d = muta(p, m);
    return inSah(d, d.tura) && !legaleMic(d).length;
  };
  const mat = ms.find((m) => daMat(poz, m));
  if (mat && rnd() >= greseala / 2) return mat;
  if (rnd() < greseala) return ms[Math.floor(rnd() * ms.length)];
  // se uită `adanc` mutări înainte: a lui, apoi (la 2) răspunsul cel mai bun al copilului
  const valoare = (p, d) => {
    if (d === 0) return scor(p, c);
    const r = legaleMic(p).filter((m) => !m.promo || m.promo === 'Q');
    if (!r.length) return inSah(p, p.tura) ? (p.tura === c ? -1000 : 1000) : 0;
    const v = r.map((m) => valoare(muta(p, m), d - 1));
    return p.tura === c ? Math.max(...v) : Math.min(...v);
  };
  let cel = -Infinity;
  let bune = [];
  for (const m of ms) {
    const v = valoare(muta(poz, m), adanc);
    if (v > cel) (cel = v), (bune = [m]);
    else if (v === cel) bune.push(m);
  }
  return bune[Math.floor(rnd() * bune.length)];
}

/** Mutarea adversarului (Kooli sau Poni) în jocul `joc`. */
export function mutareAdversar(joc, poz, cine = 'kooli', rnd = Math.random) {
  const a = ADVERSARI_MIC.find((x) => x.id === cine) || ADVERSARI_MIC[0];
  if (joc === 'pioni') return razboiKooli(poz, { greseala: a.greseala, rnd });
  return mutareMic(poz, { greseala: a.greseala, adanc: a.adanc, rnd });
}

/** Rejoacă un joc de la început (mutările ca { de: 'a2', la: 'a3', promo }); aruncă o eroare la o mutare care nu e voie. */
export function rejoacaMic(joc, mutari) {
  let poz = startMic(joc);
  const vazute = new Map([[cheieMic(poz), 1]]);
  for (let i = 0; i < mutari.length; i++) {
    if (gataMic(joc, poz, vazute, i)) throw new Error('Jocul s-a terminat deja.');
    const x = mutari[i];
    const m = x && gasesteMic(joc, poz, idx(poz, x.de), idx(poz, x.la), x.promo);
    if (!m) throw new Error(`Mutarea ${i + 1} nu e voie.`);
    poz = muta(poz, m);
    vazute.set(cheieMic(poz), (vazute.get(cheieMic(poz)) || 0) + 1);
  }
  return { poz, gata: gataMic(joc, poz, vazute, mutari.length) };
}
