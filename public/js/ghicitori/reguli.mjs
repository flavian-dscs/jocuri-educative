// 🤔 Ghicitori (3 ani → clasa a IV-a): nivelurile, ghicitorile citite din date/<nivel>.mjs și potrivirea răspunsului.
// Același modul în aplicație (cei mici, acasă, tabla clasei) și pe server (server/ghicitori.js verifică răspunsul copilului,
// ca bănuții să nu se poată trișa). Fără nimic de DOM aici.
//
// Potrivirea: fără diacritice, fără litere mari, fără semne; cuvintele de umplutură de la început („e”, „este”, „un”, „o”,
// „litera”…) nu contează, iar la răspunsurile lungi (7 litere sau mai mult) o singură literă greșită, lipsă sau în plus
// e primită (copilul scrie pe tastatură; „hipopotamu” e tot hipopotamul).

export const NIVELURI = {
  g3: { nume: '3 ani', scurt: '3 ani', varsta: 3, poze: true, variante: 3 },
  g4: { nume: '4 ani', scurt: '4 ani', varsta: 4, poze: true, variante: 4 },
  g5: { nume: '5 ani', scurt: '5 ani', varsta: 5, poze: true, variante: 4 },
  cp: { nume: 'Clasa pregătitoare', scurt: 'CP', clasa: 0, mod: 'alege' },
  c1: { nume: 'Clasa I', scurt: 'I', clasa: 1, mod: 'alege' },
  c2: { nume: 'Clasa a II-a', scurt: 'a II-a', clasa: 2, mod: 'scrie' },
  c3: { nume: 'Clasa a III-a', scurt: 'a III-a', clasa: 3, mod: 'scrie' },
  c4: { nume: 'Clasa a IV-a', scurt: 'a IV-a', clasa: 4, mod: 'scrie' },
};
export const ORDINE = Object.keys(NIVELURI);
export const MICI = ['g3', 'g4', 'g5'];

/** Nivelul unui copil de 3–6 ani (6 ani: tot 5 ani, ultimul an de grădiniță). */
export const nivelDupaVarsta = (v) => (Number(v) <= 3 ? 'g3' : Number(v) === 4 ? 'g4' : 'g5');
/** Nivelul unui școlar (clasa 0 = pregătitoare … 4). */
export const nivelDupaClasa = (g) => ['cp', 'c1', 'c2', 'c3', 'c4'][Math.max(0, Math.min(4, Number(g) || 0))];

const curat = (t) => String(t ?? '').trim();
const lista = (t) => curat(t).split('/').map((x) => x.trim()).filter(Boolean);
/** id stabil: nivelul și răspunsul, fără diacritice (răspunsurile nu se repetă nicăieri). */
export const idDin = (nivel, raspuns) => `${nivel}-${normalizeaza(raspuns, { faraUmplutura: false }).replace(/ /g, '-')}`;

/** Un rând din date/<nivel>.mjs → ghicitoarea. */
export function dinRand(nivel, r) {
  const mic = !!NIVELURI[nivel]?.poze;
  const [text, raspuns, alte, desen, indiciu] = r;
  const g = { id: idDin(nivel, raspuns), nivel, text: curat(text), raspuns: curat(raspuns), accept: lista(alte), desen: desen || null, indiciu: curat(indiciu) };
  if (mic) g.optiuni = [desen, ...curat(r[5]).split(/\s+/).filter(Boolean)];
  g.populara = r[mic ? 6 : 5] === 'p';
  return g;
}

// ------------------------------------------------------------------ încărcarea (aplicația: la nevoie; serverul: incarcaSync)
const DATE = new Map();
/** Ghicitorile unui nivel (în aplicație, fișierul se încarcă abia acum). */
export async function incarca(nivel) {
  if (!NIVELURI[nivel]) throw new Error('Nivel necunoscut.');
  if (!DATE.has(nivel)) {
    const m = await import(`./date/${nivel}.mjs`);
    DATE.set(nivel, m.default.map((r) => dinRand(nivel, r)));
  }
  return DATE.get(nivel);
}
/** Pentru server și teste: rândurile deja citite (cu require). */
export const pune = (nivel, randuri) => (DATE.set(nivel, randuri.map((r) => dinRand(nivel, r))), DATE.get(nivel));
export const dejaIncarcat = (nivel) => DATE.get(nivel) || null;

// ------------------------------------------------------------------ potrivirea răspunsului
const UMPLUTURA = new Set(['e', 'este', 'sunt', 'cred', 'ca', 'un', 'o', 'niste', 'litera', 'cifra', 'numarul', 'cuvantul']);
/** Textul fără diacritice, litere mari, semne și (de obicei) fără cuvintele de umplutură de la început. */
export function normalizeaza(t, { faraUmplutura = true } = {}) {
  let s = String(t ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[şș]/g, 's').replace(/[ţț]/g, 't').replace(/[^a-z0-9]+/g, ' ').trim();
  if (faraUmplutura) {
    let c = s.split(' ');
    while (c.length > 1 && UMPLUTURA.has(c[0])) c = c.slice(1);
    s = c.join(' ');
  }
  return s;
}
/** Câte litere trebuie schimbate ca să ajungi de la a la b (se oprește repede peste 1). */
function distanta(a, b) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 1) return 2;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1) ? 1 : 2; // o literă schimbată
  if (a.length > b.length) return a.slice(i + 1) === b.slice(i) ? 1 : 2; // o literă lipsă
  return a.slice(i) === b.slice(i + 1) ? 1 : 2; // o literă în plus
}
/** Toate formele primite ale ghicitorii (normalizate). */
export const forme = (g) => [...new Set([g.raspuns, ...(g.accept || [])].map((x) => normalizeaza(x)).filter(Boolean))];
/** E bun răspunsul scris (sau ales) de copil? */
export function potriveste(g, text) {
  const t = normalizeaza(text);
  if (!t) return false;
  return forme(g).some((f) => f === t || (f.length >= 7 && distanta(f, t) <= 1));
}

// ------------------------------------------------------------------ variantele (alege dintre cuvinte, de la pregătitoare)
const hash = (t) => [...String(t)].reduce((a, ch) => (a * 31 + ch.codePointAt(0)) >>> 0, 7);
/** Răspunsul bun și încă (n − 1) răspunsuri ale altor ghicitori din același nivel, mereu aceleași, în ordine amestecată. */
export function variante(g, toate, n = 4) {
  const altele = toate.filter((x) => x.id !== g.id).sort((a, b) => hash(`${g.id}|${a.id}`) - hash(`${g.id}|${b.id}`)).slice(0, n - 1);
  return [g, ...altele].sort((a, b) => hash(`${g.id}#${a.id}`) - hash(`${g.id}#${b.id}`)).map((x) => ({ text: x.raspuns, desen: x.desen, bun: x.id === g.id }));
}
/** Ordinea ghicitorilor unui copil (amestecate, mereu la fel pentru același copil). */
export const ordine = (toate, cheie = '') => [...toate].sort((a, b) => hash(`${cheie}|${a.id}`) - hash(`${cheie}|${b.id}`));

/** Prima literă a răspunsului (al doilea indiciu, la scris). */
export const primaLitera = (g) => (g.raspuns.replace(/^(litera|cifra)\s+/i, '').trim()[0] || '').toUpperCase();
