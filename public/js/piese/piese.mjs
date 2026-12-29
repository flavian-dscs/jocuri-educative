// 🔧 Piese de construit: nucleul comun (în browser și în teste).
// Un plan de construit e o listă de pași; fiecare pas pune câteva piese pe placă. O piesă: { x, y, z, l, w, c }
//   x, y = colțul piesei pe placă (în „butoni”, de la 0), z = rândul (0 = direct pe placă),
//   l = câți butoni are pe lungime (axa x), w = câți pe lățime (axa y), c = culoarea (cheie din CULORI).
// Același plan desenează pașii fișei (desen.mjs, pentru piesele adevărate, de orice marcă) și ghidează atelierul 3D.
// Regula de construit: o piesă de pe rândul z > 0 se sprijină pe cel puțin un buton al unei piese de dedesubt, pusă înainte.

/** Culorile pieselor: numele (pentru copii și pentru lista de piese) și culoarea pe ecran. */
export const CULORI = {
  rosu: { nume: 'roșu', hex: '#e53935' },
  galben: { nume: 'galben', hex: '#fdd835' },
  albastru: { nume: 'albastru', hex: '#1e88e5' },
  verde: { nume: 'verde', hex: '#43a047' },
  alb: { nume: 'alb', hex: '#f5f5f5' },
  portocaliu: { nume: 'portocaliu', hex: '#fb8c00' },
  maro: { nume: 'maro', hex: '#8d6e63' },
  negru: { nume: 'negru', hex: '#424242' },
  roz: { nume: 'roz', hex: '#f48fb1' },
  mov: { nume: 'mov', hex: '#8e24aa' },
};

/** Mărimile pieselor (lungime × lățime, în butoni). Piesele se pot întoarce: 2×4 culcată devine 4×2. */
export const MARIMI = [[1, 1], [1, 2], [1, 3], [1, 4], [2, 2], [2, 3], [2, 4]];
export const eMarime = (l, w) => MARIMI.some(([a, b]) => (a === l && b === w) || (a === w && b === l));
/** Numele mărimii, la fel indiferent de cum e întoarsă piesa: „2×4”. */
export const numeMarime = (l, w) => `${Math.min(l, w)}×${Math.max(l, w)}`;

/** Nivelurile de vârstă: placa, câte piese are cel mult o fișă și ce mărimi folosește. */
export const NIVELURI = {
  g3: { nume: 'Grădiniță, 3–4 ani', scurt: '3–4 ani', placa: 8, maxPiese: 8, marimi: ['2×2', '2×4'], produs: 'gradinita' },
  g4: { nume: 'Grădiniță, 4–5 ani', scurt: '4–5 ani', placa: 10, maxPiese: 14, marimi: ['2×2', '2×3', '2×4', '1×2'], produs: 'gradinita' },
  g5: { nume: 'Grădiniță, 5–6 ani', scurt: '5–6 ani', placa: 12, maxPiese: 22, marimi: null, produs: 'gradinita' },
  cp: { nume: 'Clasa pregătitoare', scurt: 'CP', placa: 12, maxPiese: 28, marimi: null, produs: 'scoala', clasa: 0 },
  c1: { nume: 'Clasa I', scurt: 'clasa I', placa: 14, maxPiese: 36, marimi: null, produs: 'scoala', clasa: 1 },
  c2: { nume: 'Clasa a II-a', scurt: 'clasa a II-a', placa: 16, maxPiese: 44, marimi: null, produs: 'scoala', clasa: 2 },
  c3: { nume: 'Clasa a III-a', scurt: 'clasa a III-a', placa: 16, maxPiese: 56, marimi: null, produs: 'scoala', clasa: 3 },
  c4: { nume: 'Clasa a IV-a', scurt: 'clasa a IV-a', placa: 16, maxPiese: 64, marimi: null, produs: 'scoala', clasa: 4 },
};
export const ORDINE_NIVELURI = ['g3', 'g4', 'g5', 'cp', 'c1', 'c2', 'c3', 'c4'];
/** Nivelul potrivit: după vârsta copilului mic (3–6) sau după clasa școlarului (0–4). */
export const nivelDupaVarsta = (varsta) => (varsta <= 3 ? 'g3' : varsta === 4 ? 'g4' : 'g5');
export const nivelDupaClasa = (clasa) => ['cp', 'c1', 'c2', 'c3', 'c4'][Math.max(0, Math.min(4, Number(clasa) || 0))];

/** Toate piesele planului, în ordinea punerii. */
export const toatePiesele = (fisa) => (fisa.pasi || []).flatMap((p) => p.piese || []);

/** Lista de piese pentru fișă: „2 × 2×4 roșu”, grupate după mărime și culoare. */
export function listaPiese(piese) {
  const m = new Map();
  for (const p of piese) {
    const k = `${numeMarime(p.l, p.w)}|${p.c}`;
    m.set(k, (m.get(k) || 0) + 1);
  }
  return [...m].map(([k, n]) => { const [marime, c] = k.split('|'); return { marime, c, n, culoare: CULORI[c]?.nume || c }; })
    .sort((a, b) => b.n - a.n || a.marime.localeCompare(b.marime));
}

const cheie = (x, y, z) => `${x},${y},${z}`;

/**
 * Verifică un plan: mărimi și culori știute, piese pe placă, fără suprapuneri, fiecare piesă sprijinită (pe placă sau pe un
 * buton al unei piese puse înainte). Întoarce lista de greșeli (goală = planul e bun).
 */
export function verificaPlan(fisa, placa = NIVELURI[fisa.nivel]?.placa || 16) {
  const erori = [];
  const ocupat = new Map(); // celulă → indexul piesei
  let i = 0;
  (fisa.pasi || []).forEach((pas, k) => {
    if (!pas.piese?.length) erori.push(`pasul ${k + 1} nu are piese`);
    for (const p of pas.piese || []) {
      const unde = `pasul ${k + 1}, piesa ${numeMarime(p.l, p.w)} ${p.c} la (${p.x},${p.y},${p.z})`;
      if (![p.x, p.y, p.z, p.l, p.w].every(Number.isInteger)) { erori.push(`${unde}: coordonate întregi`); continue; }
      if (!eMarime(p.l, p.w)) erori.push(`${unde}: mărime necunoscută`);
      if (!CULORI[p.c]) erori.push(`${unde}: culoare necunoscută`);
      if (p.x < 0 || p.y < 0 || p.z < 0 || p.x + p.l > placa || p.y + p.w > placa) erori.push(`${unde}: iese de pe placa de ${placa}×${placa}`);
      if (p.z > 30) erori.push(`${unde}: prea sus`);
      let sprijin = p.z === 0;
      for (let dx = 0; dx < p.l; dx++) for (let dy = 0; dy < p.w; dy++) {
        const c = cheie(p.x + dx, p.y + dy, p.z);
        if (ocupat.has(c)) erori.push(`${unde}: se suprapune cu altă piesă`);
        if (p.z > 0 && ocupat.has(cheie(p.x + dx, p.y + dy, p.z - 1))) sprijin = true;
      }
      if (!sprijin) erori.push(`${unde}: stă în aer (nu are nicio piesă dedesubt)`);
      for (let dx = 0; dx < p.l; dx++) for (let dy = 0; dy < p.w; dy++) ocupat.set(cheie(p.x + dx, p.y + dy, p.z), i);
      i++;
    }
  });
  return erori;
}

/** Verifică o fișă întreagă: nivelul, textele și planul. */
export function verificaFisa(f) {
  const erori = [];
  const N = NIVELURI[f.nivel];
  if (!f.id || !/^[a-z0-9-]+$/.test(f.id)) erori.push('id lipsă sau cu alte caractere');
  if (!N) { erori.push(`nivel necunoscut: ${f.nivel}`); return erori; }
  for (const k of ['titlu', 'emoji', 'scop', 'intrebare', 'provocare']) if (!f[k] || (typeof f[k] === 'string' && !f[k].trim())) erori.push(`lipsește ${k}`);
  if (!f.legatura?.text) erori.push('lipsește legătura cu programa (legatura.text)');
  if (!f.pasi?.length) erori.push('nu are pași');
  for (const [k, p] of (f.pasi || []).entries()) if (!p.text?.trim()) erori.push(`pasul ${k + 1} nu are text`);
  const piese = toatePiesele(f);
  if (piese.length > N.maxPiese) erori.push(`${piese.length} piese, peste ${N.maxPiese} pentru ${N.scurt}`);
  if (N.marimi) for (const p of piese) if (!N.marimi.includes(numeMarime(p.l, p.w))) erori.push(`mărimea ${numeMarime(p.l, p.w)} nu e pentru ${N.scurt}`);
  return erori.concat(verificaPlan(f, N.placa));
}

/** Piesa pusă de copil e cea din plan? Aceeași mărime, același loc; culoarea contează doar dacă `cuCuloare`. */
export function aceeasiPiesa(a, b, cuCuloare = true) {
  const la = a.l === b.l && a.w === b.w;
  return a.x === b.x && a.y === b.y && a.z === b.z && la && (!cuCuloare || a.c === b.c);
}

/** Cea mai mică cutie care cuprinde piesele (pentru desen și pentru cameră). */
export function cutie(piese) {
  if (!piese.length) return { x0: 0, y0: 0, z0: 0, x1: 1, y1: 1, z1: 1 };
  return piese.reduce((b, p) => ({ x0: Math.min(b.x0, p.x), y0: Math.min(b.y0, p.y), z0: Math.min(b.z0, p.z),
    x1: Math.max(b.x1, p.x + p.l), y1: Math.max(b.y1, p.y + p.w), z1: Math.max(b.z1, p.z + 1) }), { x0: Infinity, y0: Infinity, z0: Infinity, x1: -Infinity, y1: -Infinity, z1: -Infinity });
}
