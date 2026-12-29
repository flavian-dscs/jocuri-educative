// 🧲 Fișa de frigider (Acasă 3–6 ani, pentru părinte; docs/analiza-piata/jocuri-3-6.md, #12): datele, fără pagină.
// Din fiecare vineri: ce a făcut copilul în săptămână (din jurnalul de pe server), o fișă de tipărit legată de tema
// săptămânii (încercuiește, numără și colorează, unește perechile; desenele sunt emoji) și 3 întrebări de pus la masă.
// Totul vine din conținutul existent („Ideea zilei”, aceeași ca în 📚 Împreună), fără AI și fără texte generate.
// Le verifică test/mici-poienita.test.js (toate cele 36 de săptămâni).

/**
 * Săptămâna tematică după calendar: ordinea propusă pe anul școlar (aceeași ca ORDINEA_ANULUI din
 * server/idei-gradinita.js, pe luni), iar vara câteva teme potrivite pentru vacanță. Luna 1 = ianuarie.
 */
export const PE_LUNI = {
  9: ['la-gradinita', 'corpul-meu', 'emotiile', 'familia'],
  10: ['toamna', 'hrana', 'ferma', 'casa'],
  11: ['hainele', 'padurea', 'apa', 'vremea'],
  12: ['bunatatea', 'iarna', 'petrecerea'],
  1: ['timpul', 'povestile', 'cresc'],
  2: ['meserii', 'oameni-munca', 'muzica', 'culorile'],
  3: ['primavara', 'plantele', 'teatrul', 'constructii'],
  4: ['gazele', 'natura', 'exploratori', 'strada'],
  5: ['transport', 'animale-departe', 'cerul', 'sportul'],
  6: ['ce-vreau-sa-fiu', 'scoala'],
  7: ['apa', 'gazele', 'natura', 'vremea'],
  8: ['animale-departe', 'transport', 'exploratori', 'sportul'],
};
export const ORDINEA_AN = [9, 10, 11, 12, 1, 2, 3, 4, 5, 6].flatMap((l) => PE_LUNI[l]);

const zi = (iso) => new Date(`${iso}T12:00:00Z`);
const iso = (d) => d.toISOString().slice(0, 10);
export const ziPlus = (s, n) => { const d = zi(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
/** Lunea săptămânii unei zile („2026-12-29” → „2026-12-28”). */
export const luniDin = (s) => ziPlus(s, -((zi(s).getUTCDay() + 6) % 7));

/** Tema săptămânii care începe lunea `luni`, după calendar. */
export function temaDupaData(luni) {
  const d = zi(luniDin(luni));
  const lista = PE_LUNI[d.getUTCMonth() + 1];
  return lista[Math.min(lista.length - 1, Math.floor((d.getUTCDate() - 1) / 7))];
}

/** Ce săptămână arată fișa azi: de vineri, săptămâna aceasta; de luni până joi, săptămâna trecută (încheiată). */
export function saptamanaFisei(azi) {
  const z = zi(azi).getUTCDay(); // 0 duminică … 5 vineri, 6 sâmbătă
  const deVineri = z === 5 || z === 6 || z === 0;
  const luni = deVineri ? luniDin(azi) : ziPlus(luniDin(azi), -7);
  return { luni, duminica: ziPlus(luni, 6), aceasta: deVineri, urmatoareaVineri: ziPlus(luniDin(azi), 4) };
}

const LUNI_RO = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
export const dataRo = (s) => `${Number(s.slice(8, 10))} ${LUNI_RO[Number(s.slice(5, 7)) - 1]}`;

/** Un șir de numere „la întâmplare”, dar mereu același pentru aceeași săptămână și vârstă (fișa iese la fel la retipărire). */
function aleator(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Până la cât numără copilul pe fișă, după vârstă. */
export const NUMARAT = { 3: [1, 3], 4: [1, 5], 5: [2, 7], 6: [3, 9] };
const varstaOk = (v) => ([3, 4, 5, 6].includes(Number(v)) ? Number(v) : 4);

/** Desenele săptămânii: întâi răspunsurile bune din jocurile zilelor, apoi celelalte variante (fără repetări). */
export function desene(sapt) {
  const bune = [];
  const alte = [];
  for (const z of sapt.zile) {
    for (const q of [z.joc, z.dimineata, ...(z.intrebari || [])].filter(Boolean)) {
      q.variante.forEach((v, i) => (i === q.corect ? bune : alte).push(v));
    }
  }
  const vazute = new Set(['📅', '📆', '🗓️']); // calendarele au scris pe ele (în engleză): nu le punem pe fișă
  return [...bune, ...alte].filter((v) => v.emoji && !vazute.has(v.emoji) && vazute.add(v.emoji));
}

/** Cele 3 întrebări de la masă: de luni, de miercuri și de vineri (recapitularea), din „Ideea zilei”. */
export function intrebariLaMasa(sapt) {
  const toate = sapt.zile.map((z) => z.seara?.intreaba).filter(Boolean);
  const alese = [0, 2, 4].map((i) => toate[i]).filter(Boolean);
  for (const q of toate) if (alese.length < 3 && !alese.includes(q)) alese.push(q);
  return alese.slice(0, 3);
}

/**
 * Fișa de tipărit pentru o săptămână: 🔵 Încercuiește (întrebările jocurilor, citite de părinte),
 * 🔢 Numără și colorează tot atâtea cerculețe, 🔗 Unește perechile. Greutatea după vârstă.
 */
export function fisa(sapt, varsta) {
  const v = varstaOk(varsta);
  const r = aleator(sapt.nr * 97 + v);
  const d = desene(sapt);
  const intrebari = sapt.zile.filter((z) => z.joc).slice(0, v === 3 ? 2 : 3).map((z) => ({
    intrebare: z.joc.intrebare, variante: z.joc.variante.map((x) => x.emoji), raspuns: z.joc.variante[z.joc.corect].nume,
  }));
  const [min, max] = NUMARAT[v];
  const numara = d.slice(0, 3).map((x) => ({ emoji: x.emoji, nume: x.nume, n: min + Math.floor(r() * (max - min + 1)) }));
  const nPerechi = v === 3 ? 3 : 4;
  const perechi = (d.length > 3 + nPerechi ? d.slice(3, 3 + nPerechi) : d.slice(0, nPerechi)).map((x) => x.emoji);
  let dreapta = [...perechi];
  for (let k = 0; k < 10 && dreapta.some((x, i) => x === perechi[i]); k++) dreapta = perechi.map((x) => [r(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  if (dreapta.some((x, i) => x === perechi[i])) dreapta = [...perechi.slice(1), perechi[0]]; // niciunul în dreptul perechii lui
  return {
    titlu: sapt.titlu, emoji: sapt.emoji, varsta: v,
    intrebari, numara, cercuri: max, perechi: { stanga: perechi, dreapta },
  };
}

/** Partea părintelui: ideile săptămânii, cuvintele noi și joaca de weekend. */
export function pentruParinte(sapt) {
  return {
    despre: sapt.pentru_parinte || '',
    idei: sapt.zile.filter((z) => !z.recapitulare).map((z) => ({ emoji: z.emoji, idee: z.idee })),
    cuvinte: sapt.zile.map((z) => z.cuvant_nou).filter(Boolean),
    weekend: sapt.weekend || null,
    intrebari: intrebariLaMasa(sapt),
  };
}

const lista = (x) => (x.length <= 1 ? x.join('') : `${x.slice(0, -1).join(', ')} și ${x.at(-1)}`);
const cuOri = (t) => (t.n > 1 ? `${t.titlu} (de ${t.n} ori)` : t.titlu);
const ZILE = ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă'];

/** Rezumatul săptămânii, în propoziții (din GET /copii/:id/mici/saptamana). Fără note și fără comparații. */
export function rezumat(r, nume) {
  if (!r || !r.total) return [`În această săptămână ${nume} nu a folosit aplicația. Fișa și întrebările merg și așa: sunt despre tema săptămânii.`];
  const p = [];
  p.push(`${nume} s-a jucat în aplicație ${r.zile.length === 1 ? 'o zi' : `${r.zile.length} zile`}: ${lista(r.zile.map((z) => ZILE[zi(z).getUTCDay()]))}.`);
  if (r.povesti.length) p.push(`📖 A ascultat ${r.povesti.length === 1 ? 'povestea' : 'poveștile'} ${lista(r.povesti.map((t) => `„${cuOri(t)}”`))}.`);
  if (r.jocuri.length) p.push(`🧩 S-a jucat: ${lista(r.jocuri.map(cuOri))}.`);
  if (r.picturi.length) p.push(`🎨 A pictat: ${lista(r.picturi.map(cuOri))}.`);
  if (r.animale) p.push('🐾 A ascultat animalele din Muzeu.');
  if (r.poienita.length) p.push(`🌼 În poienița lui Kooli au apărut: ${lista(r.poienita.map((e) => `${e.emoji} ${e.eticheta[0].toLowerCase()}${e.eticheta.slice(1)}`))}.`);
  return p;
}
