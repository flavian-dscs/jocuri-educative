// Lecția „Adunarea cu trecere peste 10” (clasa a II-a): textul și pașii.
// Stă separat de pagină ca să poată fi citit și de scriptul care generează vocile
// (scripts/voci-lectie.mjs). Dacă schimbi un text, generează din nou vocile.
export const ID = 'peste-10';

// ---------- lecția: un dialog, pas cu pas ----------
// fiecare pas: cine vorbește (B = Bufnița, C = copilul), textul, poza personajului,
// starea tablei (se adună de la un pas la altul, ca să se poată sări oriunde) și, uneori, o întrebare.
export const CAPITOLE = ['Pornim', 'Facem 10', 'Încearcă tu', 'Regula'];
export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Doamna Bufnița. Azi învățăm un truc grozav: cum adunăm când trecem peste zece.' },
  { c: 'C', poza: 'saluta', t: 'Bună ziua, Doamna Bufnița! Am o problemă: cât face opt plus cinci? Nu am destule degete!', s: { creta: ['8 + 5 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Hai să ne uităm la mere. Uite o cutie cu zece locuri. Punem în ea opt mere roșii.', s: { cadru: true, rosii: 8 } },
  { c: 'B', poza: 'arata', t: 'Și mai avem cinci mere verzi, aici, alături.', s: { verzi: 5 } },
  { c: 'C', poza: 'gandeste', t: 'Și acum le număr pe toate, unul câte unul?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Poți, dar avem un truc mai rapid! Mai întâi umplem cutia până la zece. Uită-te la locurile goale.', s: { lumina: 'goale' } },
  { c: 'B', q: { text: 'Câte locuri goale sunt în cutie?', var: [1, 2, 3], corect: 2, bine: 'Exact! Sunt două locuri goale.', rau: 'Mai uită-te o dată: sunt două locuri goale.' } },
  { c: 'B', poza: 'arata', t: 'Mutăm două mere verzi în cutie. Acum cutia e plină: opt și cu doi fac zece!', s: { lumina: null, mutate: 2, creta: ['8 + 5 = ?', '8 + 2 = 10'] } },
  { c: 'C', poza: 'bucuros', t: 'Și din cele cinci mere verzi mi-au mai rămas trei!', s: { lumina: 'ramase' } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Iar zece și cu trei fac...', s: { creta: ['8 + 5 = ?', '8 + 2 = 10', '10 + 3 = ?'] } },
  { c: 'B', q: { text: 'Cât face 10 + 3?', var: [12, 13, 31], corect: 13, bine: 'Treisprezece! Bravo!', rau: 'Zece și cu trei fac treisprezece.' } },
  { c: 'B', poza: 'bucuros', t: 'Deci opt plus cinci fac treisprezece!', s: { lumina: null, creta: ['8 + 2 = 10', '10 + 3 = 13', '!8 + 5 = 13'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}: nouă plus patru.', s: { rosii: 9, verzi: 4, mutate: 0, creta: ['9 + 4 = ?'] } },
  { c: 'B', q: { text: 'Câte mere îi lipsesc lui 9 până la 10?', var: [1, 2, 4], corect: 1, bine: 'Da! Îi lipsește un singur măr.', rau: 'Uite: e un singur loc gol. Îi lipsește un măr.' }, s: { lumina: 'goale' } },
  { c: 'B', poza: 'arata', t: 'Mutăm un măr. Nouă și cu unu fac zece, și mai rămân trei.', s: { lumina: 'ramase', mutate: 1, creta: ['9 + 4 = ?', '9 + 1 = 10'] } },
  { c: 'B', q: { text: 'Deci 9 + 4 = ?', var: [12, 13, 14], corect: 13, bine: 'Perfect! Nouă plus patru fac treisprezece.', rau: 'Zece și cu trei fac treisprezece.' }, s: { creta: ['9 + 4 = ?', '9 + 1 = 10', '10 + 3 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi fac zece, apoi adaug ce a rămas!', s: { lumina: null, creta: ['9 + 1 = 10', '10 + 3 = 13', '!9 + 4 = 13'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Exact! Asta e regula noastră. Unu: completăm până la zece. Doi: adăugăm ce a rămas.', s: { regula: true } },
  { c: 'B', poza: 'bucuros', t: 'Bravo, {nume}! Acum hai la câteva exerciții, iar la final te așteaptă un joc!' },
];

// Exercițiile de după lecție: a (6–9) + b, cu trecere peste 10.
export function perechiExercitii() {
  const p = [];
  for (let a = 6; a <= 9; a++) for (let b = 11 - a; b <= 9; b++) p.push({ a, b });
  return p;
}

// Ce se aude (poate diferi de ce scrie în balon): numele copilului nu e înregistrat,
// așa că vocea spune „prietene/prietenă”, iar balonul arată numele.
export function rostire(t, gen) {
  return t.replaceAll('{nume}', gen === 'F' ? 'prietenă' : 'prietene').replaceAll('{singur}', gen === 'F' ? 'singură' : 'singur');
}
export const pronunta = (t) => t.replace(/\s*\+\s*/g, ' plus ').replace(/\s*=\s*/g, ' egal ').replace(/\s+/g, ' ').trim();

// Toate replicile care se aud, o singură dată fiecare: { cine, text }.
// cine: B = Bufnița, CM = copilul (băiat), CF = copilul (fată).
export function replici() {
  const r = new Map();
  const adauga = (cine, t) => r.set(`${cine}|${pronunta(t)}`, { cine, text: pronunta(t) });
  for (const pas of PASI) {
    if (pas.q) {
      adauga('B', pas.q.text);
      adauga('B', pas.q.bine);
      adauga('B', pas.q.rau);
    } else for (const g of ['M', 'F']) adauga(pas.c === 'C' ? 'C' + g : pas.c, rostire(pas.t, g));
  }
  for (const { a, b } of perechiExercitii()) adauga('B', `${a} + ${b}`);
  return [...r.values()];
}
