'use strict';
// Întrebările pentru clasa pregătitoare (Mina, traseul, animăluțele, concursul de acasă): la pregătitoare
// lecțiile sunt doar animate, așa că luăm exercițiile lor (public/js/lectii-animate/cp-*.mjs).
// Modulele sunt ES; le încărcăm o dată, la pornire.
const fs = require('node:fs');
const path = require('node:path');

const DOSAR = path.join(__dirname, '..', 'public', 'js', 'lectii-animate');
let POOL = null;
let incarcare = null;

function incarca() {
  incarcare ||= (async () => {
    const out = [];
    for (const f of fs.readdirSync(DOSAR).filter((x) => /^cp-.*\.mjs$/.test(x)).sort()) {
      try {
        const m = await import(path.join(DOSAR, f));
        if (m.LECTIE?.clasa !== 0 || typeof m.exercitii !== 'function') continue;
        for (const e of m.exercitii() || []) {
          const choices = [...new Set((e.var || []).map(String))];
          const corect = choices.indexOf(String(e.corect));
          if (choices.length < 2 || choices.length > 4 || corect < 0 || !e.q) continue;
          out.push({ prompt: String(e.q), rostit: e.rostit ? String(e.rostit) : null, visual: null, choices, corect, materie: m.LECTIE.materie, lectie: m.LECTIE.id });
        }
      } catch {
        /* o lecție stricată nu oprește restul */
      }
    }
    POOL = out;
    return out;
  })();
  return incarcare;
}
incarca();

/** Exercițiile de la pregătitoare (gol până se încarcă, în primele clipe după pornire). */
const exercitiiCP = () => POOL || [];

module.exports = { incarca, exercitiiCP };
