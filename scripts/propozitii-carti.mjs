// Propozițiile din cele 372 de cărți de citit (public/js/carti), pentru formatul „🔢 Ordonează” din jocuri
// (public/games/shared/formate.js): „Pune cuvintele în ordine, ca să faci propoziția.”
// Vocea citește doar enunțul, nu propoziția, deci nu trebuie nicio înregistrare nouă.
// Păstrăm doar propozițiile care se pot ordona fără îndoială (aceeași regulă ca în formate.js): literă mare doar la
// primul cuvânt, punct / semnul întrebării / al exclamării la sfârșit, fără ghilimele, paranteze, două puncte; câte
// cuvinte cât se potrivesc clasei; fără sărbătorile religioase (școala le poate opri).
// Rulare: node scripts/propozitii-carti.mjs  → scrie public/games/shared/propozitii-carti.js
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RADACINA = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOSAR = path.join(RADACINA, 'public', 'js', 'carti');
const IESIRE = path.join(RADACINA, 'public', 'games', 'shared', 'propozitii-carti.js');
const FISIERE = { 0: ['c0-ascultare'], 1: ['c1-usor', 'c1-normal', 'c1-greu'], 2: ['c2-usor', 'c2-normal', 'c2-greu'], 3: ['c3-usor', 'c3-normal', 'c3-greu'], 4: ['c4-usor', 'c4-normal', 'c4-greu'] };
// aceleași limite ca în formate.js (CUVINTE_CLASA), ca propoziția să încapă și să fie pe măsura clasei
const CUVINTE_CLASA = { 0: [3, 5], 1: [3, 7], 2: [4, 9], 3: [4, 10], 4: [4, 12] };
const MAX_PE_CLASA = 400;

const propozitieClara = (s) =>
  /^\p{Lu}/u.test(s) && /[.!?]$/.test(s) && !/[„”"«»():;…–—-]/.test(s) && !/\d/.test(s) && s.split(' ').slice(1).every((c) => !/^\p{Lu}/u.test(c));
// o singură ordine bună: fără virgule și fără „și / sau / dar / iar” (acolo bucățile s-ar putea schimba între ele)
const O_ORDINE = (s) => !s.includes(',') && !/\s(și|sau|dar|iar|ori)\s/i.test(s);
// fără propozițiile care nu se înțeleg fără restul cărții („Apoi bea lapte.”, „Ea aruncă mărul jos.”)
const DE_SINE = (s) => !/^(el|ea|ei|ele|apoi|acolo|aici|dar|iar|așa|altfel|atunci|acum|mai|și|asta|aceasta|acesta|de|deci|totuși|îl|o|le|i|îi|ne|pe|cu)\s/i.test(s);
const RELIGIOS = /cr[ăa]ciun|pa[șs]te|biseric|rug[ăa]ciun|[îi]nger|colind|icoan|sf[âa]nt|preot|cruce|dumnezeu|moș nicolae/i;

/** O pagină are una sau două propoziții: le despărțim după semnul de la sfârșit. */
const propozitii = (text) => String(text).replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);

const out = {};
let carti = 0;
for (const [g, fisiere] of Object.entries(FISIERE)) {
  const vazute = new Set();
  const lista = [];
  const [min, max] = CUVINTE_CLASA[g];
  for (const f of fisiere) {
    // fișierele cărților sunt module ES în public/ (fără „type: module”): le încărcăm din text
    const src = fs.readFileSync(path.join(DOSAR, `${f}.js`), 'utf8');
    const { default: c } = await import(`data:text/javascript;charset=utf-8,${encodeURIComponent(src)}`);
    for (const carte of c) {
      carti++;
      for (const [, text] of carte.p || []) {
        for (const s of propozitii(text)) {
          const n = s.split(' ').length;
          if (n < min || n > max || !propozitieClara(s) || !O_ORDINE(s) || !DE_SINE(s) || RELIGIOS.test(s) || vazute.has(s)) continue;
          vazute.add(s);
          lista.push(s);
        }
      }
    }
  }
  // la fel la fiecare rulare: în ordinea din cărți, tăiate la MAX_PE_CLASA
  out[g] = lista.slice(0, MAX_PE_CLASA);
}

const text = `// Generat de scripts/propozitii-carti.mjs din cele ${carti} de cărți de citit (public/js/carti): propoziții clare, pe clase,
// pentru formatul „🔢 Ordonează” (formate.js). Nu se scrie de mână: se rulează din nou scriptul.
(function () {
  (typeof window !== 'undefined' ? window : globalThis).JOCURI_PROPOZITII_CARTI = ${JSON.stringify(out)};
})();
`;
fs.writeFileSync(IESIRE, text);
console.log(`${carti} cărți → ${Object.entries(out).map(([g, l]) => `clasa ${g}: ${l.length}`).join(', ')} (${Math.round(text.length / 1024)} KB)`);
