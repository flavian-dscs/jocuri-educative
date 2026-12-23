'use strict';
// 📘 Manualul aplicației pe server: aceleași articole ca în pagina „Manualul aplicației” (public/js/manual/art-*.js),
// ca Kooli să răspundă din ele și să trimită linkul spre articolul potrivit. Fișierele sunt ale noastre (din repo):
// se citesc ca text și se evaluează lista de după „export default”.
const fs = require('node:fs');
const path = require('node:path');

const DIR = path.join(__dirname, '..', 'public', 'js', 'manual');
let ARTICOLE = null;

function articole() {
  if (ARTICOLE) return ARTICOLE;
  ARTICOLE = [];
  for (const f of fs.readdirSync(DIR).filter((x) => /^art-.*\.js$/.test(x)).sort()) {
    const text = fs.readFileSync(path.join(DIR, f), 'utf8');
    const i = text.indexOf('export default');
    if (i < 0) continue;
    const lista = new Function(`return (${text.slice(i + 'export default'.length).trim().replace(/;\s*$/, '')});`)();
    ARTICOLE.push(...lista);
  }
  return ARTICOLE;
}

const fara = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const STOP = new Set('care este sunt pentru cum unde cand cine ceva mai foarte poate pot vreau vrea aveti avem asta acest aceasta acolo daca sau prin din dar despre fara atunci trebuie face fac facem sa si la de pe cu ce nu un o al ale lui lor mea meu mele mei ma eu tu el ea noi voi imi iti mi se'.split(' '));
const cuvinte = (s) => fara(s).split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !STOP.has(w)).map((w) => w.slice(0, 5));

/** Cele mai potrivite articole pentru o întrebare: [{ articol, scor }]. */
function cauta(intrebare, max = 3) {
  const q = [...new Set(cuvinte(intrebare))];
  if (!q.length) return [];
  return articole()
    .map((a) => {
      const t = new Set(cuvinte(a.titlu));
      const k = new Set(cuvinte(a.cuvinte));
      const c = new Set(cuvinte([...a.pasi, ...a.note].join(' ')));
      let scor = 0;
      for (const w of q) scor += (t.has(w) ? 4 : 0) + (k.has(w) ? 2 : 0) + (c.has(w) ? 1 : 0);
      return { articol: a, scor };
    })
    .filter((x) => x.scor >= 4)
    .sort((x, y) => y.scor - x.scor)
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

/** Tot manualul, pentru ce știe Kooli când răspunde cu AI. */
function caCunostinte() {
  return articole().map((a) => `## ${a.titlu}\n${caText(a).split('\n').slice(1).join('\n')}`).join('\n\n');
}

module.exports = { articole, cauta, caText, caCunostinte };
