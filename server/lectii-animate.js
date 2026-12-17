'use strict';
// Lista lecțiilor animate (public/js/lectii-animate), citită o dată din modulele paginii,
// ca serverul să știe titlul, materia și mascota fiecărei lecții (pentru mesajele către părinți și raport).
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const DOSAR = path.join(__dirname, '..', 'public', 'js', 'lectii-animate');
const HARTA = new Map();
const MODULE = new Map(); // id → modulul lecției (pentru exercițiile ei)
let gata = null;

function incarca() {
  if (!gata)
    gata = import(pathToFileURL(path.join(DOSAR, 'index.mjs')).href)
      .then(async ({ LISTA }) => {
        for (const id of LISTA) {
          const m = await import(pathToFileURL(path.join(DOSAR, `${id}.mjs`)).href);
          if (m.LECTIE) HARTA.set(id, m.LECTIE), MODULE.set(id, m);
        }
        return HARTA;
      })
      .catch((e) => {
        console.error('Lecțiile animate nu s-au putut citi:', e.message);
        gata = null;
        return HARTA;
      });
  return gata;
}

const NUME_MATERII = {
  matematica: 'Matematică', romana: 'Limba română', stiinte: 'Științe', engleza: 'Limba engleză', istorie: 'Istorie',
  geografie: 'Geografie', civica: 'Educație civică', dezvoltare: 'Dezvoltare personală', muzica: 'Muzică', arte: 'Arte vizuale',
  rutiera: 'Educație rutieră', siguranta: 'Siguranță și prim ajutor', financiara: 'Educație financiară', ecologie: 'Educație ecologică',
  online: 'Siguranță online', cultura: 'Cultură generală', sah: 'Șah', traditii: 'Tradiții românești', sport: 'Sport și olimpism',
  franceza: 'Limba franceză', germana: 'Limba germană', logica: 'Logică',
};

/** Lecția cu acest id (după incarca()), sau null. */
const lectie = (id) => HARTA.get(id) || null;
const materie = (k) => NUME_MATERII[k] || k;
/** Lecția animată pentru o lecție din catalog (drumul din aplicația familiei), dacă există. */
const dupaCatalog = (catalogId) => [...HARTA.values()].find((l) => l.catalog === catalogId) || null;

/** Toate lecțiile animate încărcate (după incarca()). */
const toate = () => [...HARTA.values()];

/** Întrebările unei lecții, pentru jocuri: exercițiile de după lecție și întrebările din lecție,
 * ca { prompt, rostit, choices, corect, sunet }. Variantele rămân în ordinea din lecție. */
function intrebari(id) {
  const m = MODULE.get(id);
  if (!m) return [];
  const out = [];
  const vazute = new Set();
  const pune = (q, rostit, varr, corect, sunet) => {
    const choices = [...new Set((varr || []).map(String))];
    const k = choices.indexOf(String(corect));
    if (!q || choices.length < 2 || choices.length > 4 || k < 0 || vazute.has(String(q) + choices.join('|'))) return;
    vazute.add(String(q) + choices.join('|'));
    out.push({ prompt: String(q), rostit: rostit ? String(rostit) : null, visual: null, choices, corect: k, sunet: sunet ? String(sunet) : null, materie: m.LECTIE.materie, lectie: id });
  };
  try {
    for (const e of m.exercitii?.() || []) pune(e.q, e.rostit, e.var, e.corect, e.sunet && `/audio/sunete/${e.sunet}`);
  } catch {
    /* exercițiile stricate nu opresc restul */
  }
  for (const p of m.PASI || []) if (p.q) pune(p.q.text, p.q.rostit, p.q.var, p.q.corect, p.q.sunet && `/audio/sunete/${p.q.sunet}`);
  return out;
}

module.exports = { incarca, lectie, materie, dupaCatalog, toate, intrebari };
