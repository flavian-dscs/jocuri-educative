// 🎨 Ilustrațiile de carte ale poveștilor: registrul pieselor și al decorurilor + ce folosește cititorul.
// Se încarcă abia când se deschide o poveste (import dinamic din povesti-familie.js și views/povesti.js).
import oameni from './piese/oameni.mjs';
import animalePadure from './piese/animale-padure.mjs';
import animaleCasa from './piese/animale-casa.mjs';
import mici from './piese/mici-apa-pasari.mjs';
import natura from './piese/natura-cer.mjs';
import obiecte1 from './piese/obiecte-1.mjs';
import obiecte2 from './piese/obiecte-2.mjs';
import obiecte3 from './piese/obiecte-3.mjs';
import mancare from './piese/mancare-vehicule.mjs';
import adevarate1 from './piese/adevarate-1.mjs';
import adevarate2 from './piese/adevarate-2.mjs';
import locuri2 from './piese/locuri-2.mjs';
import decoruriNatura from './decoruri-natura.mjs';
import decoruriConstruite from './decoruri-construite.mjs';
import decoruriAdevarate from './decoruri-adevarate.mjs';
import { PAGINI as N01 } from './n01.mjs';
import { planifica, ilustreaza } from './compune.mjs';

export const REG = {
  // la dubluri câștigă ultimul: 🎈 e balonul cu aer cald (mâncare-vehicule), cum apare în povești; piesele poveștilor adevărate pierd dublurile
  piese: { ...locuri2, ...adevarate1, ...adevarate2, ...obiecte3, ...obiecte2, ...obiecte1, ...mancare, ...natura, ...mici, ...animaleCasa, ...animalePadure, ...oameni },
  decoruri: { ...decoruriNatura, ...decoruriConstruite, ...decoruriAdevarate },
};

// fără personaje religioase (regula aplicației): călugărul cu robă și bol devine un om obișnuit
REG.piese['🧑‍🦲'] = REG.piese['🧑'];

// poveștile cu ilustrații făcute de mână, pagină cu pagină (au întâietate)
const MANUALE = { n01: N01 };

/**
 * Ilustrațiile unei cărți: întoarce o funcție (idx) → șir SVG, desenat la cerere, păstrat după prima dată.
 * opt.timp: momentul zilei implicit ('noapte' la poveștile de noapte bună, 'zi' la celelalte).
 */
export function ilustratiiCarte(carte, opt = {}) {
  const manual = MANUALE[carte.id];
  const plan = planifica(carte, REG, opt);
  const gata = new Map();
  return (idx) => {
    if (!gata.has(idx)) {
      const svg = manual?.[idx] ? manual[idx]() : ilustreaza(carte.pagini[idx], plan[idx], { reg: REG, id: carte.id, idx, icon: carte.icon });
      gata.set(idx, svg);
    }
    return gata.get(idx);
  };
}
