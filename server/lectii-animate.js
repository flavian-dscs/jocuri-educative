'use strict';
// Lista lecțiilor animate (public/js/lectii-animate), citită o dată din modulele paginii,
// ca serverul să știe titlul, materia și mascota fiecărei lecții (pentru mesajele către părinți și raport).
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const DOSAR = path.join(__dirname, '..', 'public', 'js', 'lectii-animate');
const HARTA = new Map();
let gata = null;

function incarca() {
  if (!gata)
    gata = import(pathToFileURL(path.join(DOSAR, 'index.mjs')).href)
      .then(async ({ LISTA }) => {
        for (const id of LISTA) {
          const { LECTIE } = await import(pathToFileURL(path.join(DOSAR, `${id}.mjs`)).href);
          if (LECTIE) HARTA.set(id, LECTIE);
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

module.exports = { incarca, lectie, materie, dupaCatalog, toate };
