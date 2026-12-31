// 🧩 Codez cu Kooli: tot ce spune Kooli, doar propoziții fixe (se înregistrează cu vocea lui, colecția „codare”
// din scripts/voci-texte.mjs). Lecțiile sunt în niveluri.mjs (lectie[].t).

export const SCOP = {
  drum: { masina: 'Du mașinuța la garaj.', robot: 'Du roboțelul la steag.' },
  stele: { masina: 'Ia toate stelele și du mașinuța la garaj.', robot: 'Ia toate stelele și du roboțelul la steag.' },
  becuri: 'Aprinde toate becurile.',
  becuriTinta: 'Aprinde toate becurile și du roboțelul la steag.',
  desen: 'Programează creionul să deseneze exact ca modelul.',
  dans: 'Fă-l pe roboțel să danseze exact ca modelul.',
  repara: 'Programul are o greșeală. Găsește-o și repar-o!',
  doua: 'Același program trebuie să meargă pe amândouă hărțile.',
  max: (n) => `Poți folosi cel mult ${n} ${n === 1 ? 'bloc' : 'blocuri'}.`,
};

export const MOTIV = {
  gol: 'Pune întâi un bloc în program.',
  bum: 'Bum! Acolo nu e drum. Uită-te din nou pe hartă.',
  tinta: 'Aproape! Încă nu am ajuns la țintă.',
  stele: 'Au mai rămas stele pe drum.',
  becuri: 'A rămas un bec stins.',
  desen: 'Desenul nu e încă la fel ca modelul.',
  dans: 'Dansul nu e la fel ca al modelului. Mai privește o dată!',
  max: 'Merge, dar ai folosit prea multe blocuri. Caută ce se repetă!',
  maxFara: 'Ai folosit prea multe blocuri.',
  prea: 'Programul nu se mai oprește. Verifică bucla.',
  blocuri: 'Folosește doar blocurile de aici.',
};

export const BRAVO = ['Bravo! Programul tău merge!', 'Super! Ai codat ca un programator!', 'Foarte bine! Exact așa!', 'Ura! Ai reușit!', 'Excelent! Ce program frumos!'];
export const STELE_TXT = {
  3: 'Trei stele! Programul tău e cel mai scurt.',
  2: 'Două stele! Se poate și cu mai puține blocuri.',
  1: 'O stea! Încearcă un program mai scurt.',
};

export const VORBE = {
  salut: 'Salut! Hai să codăm împreună! Eu îți arăt, tu dai comenzile.',
  revenire: 'Bine ai revenit! Ce codăm azi?',
  alegeClasa: 'Alege clasa ta. Poți încerca oricând și altă clasă.',
  incuiat: 'Capitolul ăsta se deschide după ce rezolvi mai multe exerciții din cel de dinainte.',
  incuiatEx: 'Rezolvă întâi exercițiul de dinainte.',
  lectieGata: 'Gata lecția! Acum e rândul tău.',
  model: 'Privește modelul.',
  harta2: 'Acum același program, pe a doua hartă.',
  ajutor: 'Uite primul bloc din programul meu. Continuă tu!',
  ajutorMai: 'Încă un bloc din programul meu.',
  ajutorTot: 'Acesta e programul meu. Încearcă să-l faci și tu!',
  oprit: 'Am oprit. Schimbă programul și pornește din nou.',
  capitolGata: 'Ai terminat capitolul! Bravo!',
  clasaGata: 'Ai terminat toate exercițiile clasei! Ești un adevărat programator!',
  atelier: 'Aici codezi ce vrei tu. Nu e nicio greșeală, doar încerci și vezi ce se întâmplă.',
  sterge: 'Am șters blocul.',
  bani: 'Ai primit un bănuț!',
};

/** Toate propozițiile, pentru înregistrare. */
export function toateTextele(clase = [], exercitii = {}) {
  const s = new Set();
  const add = (x) => x && s.add(x);
  Object.values(SCOP).forEach((v) => (typeof v === 'string' ? add(v) : typeof v === 'object' && Object.values(v).forEach(add)));
  Object.values(MOTIV).forEach(add);
  BRAVO.forEach(add);
  Object.values(STELE_TXT).forEach(add);
  Object.values(VORBE).forEach(add);
  for (const c of clase) for (const cap of c.capitole) cap.lectie.forEach((p) => add(p.t));
  for (const n of new Set(Object.values(exercitii).map((e) => e.max).filter(Boolean))) add(SCOP.max(n));
  return [...s];
}
