'use strict';
// 📘 Manualul aplicației pe server: aceleași articole ca în pagina „Manualul aplicației” (public/js/manual/art-*.js),
// ca Kooli să răspundă din ele și să trimită linkul spre articolul potrivit. Fișierele sunt ale noastre (din repo):
// se citesc ca text și se evaluează lista de după „export default”.
const fs = require('node:fs');
const path = require('node:path');

const DIR = path.join(__dirname, '..', 'public', 'js', 'manual');
let ARTICOLE = null;
const CAPITOL = new Map(); // id articol → titlul capitolului din manual (CAPITOLE din index.js)

/** Capitolele manualului, din index.js: fișierul art-*.js → titlul capitolului. */
function capitole() {
  const idx = fs.readFileSync(path.join(DIR, 'index.js'), 'utf8');
  const fisier = new Map([...idx.matchAll(/^import (\w+) from '\.\/(art-[\w-]+\.js)'/gm)].map((m) => [m[1], m[2]]));
  return new Map([...idx.matchAll(/\{ id: '[\w-]+', titlu: '([^']+)', articole: (\w+) \}/g)].map((m) => [fisier.get(m[2]), m[1]]));
}

function articole() {
  if (ARTICOLE) return ARTICOLE;
  ARTICOLE = [];
  const cap = capitole();
  // art-gradinita.js e al portalului grădiniței (produs separat): nu intră în manualul școlii și nici în ce știe Kooli acolo
  for (const f of fs.readdirSync(DIR).filter((x) => /^art-.*\.js$/.test(x) && x !== 'art-gradinita.js').sort()) {
    const text = fs.readFileSync(path.join(DIR, f), 'utf8');
    const i = text.indexOf('export default');
    if (i < 0) continue;
    const lista = new Function(`return (${text.slice(i + 'export default'.length).trim().replace(/;\s*$/, '')});`)();
    for (const a of lista) CAPITOL.set(a.id, cap.get(f) || f);
    ARTICOLE.push(...lista);
  }
  return ARTICOLE;
}

const fara = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const STOP = new Set('care este sunt pentru cum unde cand cine ceva mai foarte poate pot vreau vrea aveti avem asta acest aceasta acolo daca sau prin din dar despre fara atunci trebuie face fac facem sa si la de pe cu ce nu un o al ale lui lor mea meu mele mei ma eu tu el ea noi voi imi iti mi se'.split(' '));
const cuvinte = (s) => fara(s).split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !STOP.has(w)).map((w) => w.slice(0, 5));

/** Cele mai potrivite articole pentru o întrebare: [{ articol, scor }]. */
function cauta(intrebare, max = 3, { rol = null } = {}) {
  const q = [...new Set(cuvinte(intrebare))];
  if (!q.length) return [];
  return articole()
    .map((a) => {
      const t = new Set(cuvinte(a.titlu));
      const k = new Set(cuvinte(a.cuvinte));
      const c = new Set(cuvinte([...a.pasi, ...a.note].join(' ')));
      let scor = 0;
      let inTitlu = 0;
      for (const w of q) scor += (t.has(w) ? (inTitlu++, 4) : 0) + (k.has(w) ? 2 : 0) + (c.has(w) ? 1 : 0);
      // cine întreabă: un învățător primește întâi articolul pentru învățători, nu pe cel pentru părinți
      if (rol && scor) scor += a.roluri.includes(rol) ? 3 : a.roluri.length === 1 && a.roluri[0] === 'parinte' ? -3 : 0;
      // la egalitate: titlul cel mai „la obiect” (cât din titlu e chiar întrebarea)
      return { articol: a, scor, precizie: t.size ? inTitlu / t.size : 0 };
    })
    .filter((x) => x.scor >= 4)
    .sort((x, y) => y.scor - x.scor || y.precizie - x.precizie)
    .slice(0, max);
}

const curat = (s) => String(s).replace(/\*\*/g, '');
/** Articolul ca text simplu, pentru chat. */
function caText(a) {
  return [
    a.titlu,
    ...a.pasi.map((p, i) => `${i + 1}. ${curat(p)}`),
    ...a.note.map((n) => `• ${curat(n)}`),
  ].join('\n');
}

const NUME_ROL = { director: 'director', profesor: 'profesor', secretariat: 'secretariat', contabilitate: 'contabilitate', proiect: 'personal de proiect', parinte: 'părinte' };
/** Tot manualul, pe capitole, pentru ce știe Kooli când răspunde cu AI: la fiecare articol, cui i se adresează. */
function caCunostinte() {
  const out = [];
  let capitol = null;
  for (const a of articole()) {
    if (CAPITOL.get(a.id) !== capitol) out.push(`# Capitolul: ${(capitol = CAPITOL.get(a.id))}`);
    out.push(`## ${a.titlu}\n(Pentru: ${a.roluri.map((r) => NUME_ROL[r] || r).join(', ')})\n${caText(a).split('\n').slice(1).join('\n')}`);
  }
  return out.join('\n\n');
}

module.exports = { articole, cauta, caText, caCunostinte };
