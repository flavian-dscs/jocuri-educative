'use strict';
// Lista lecțiilor animate (public/js/lectii-animate), citită o dată din modulele paginii,
// ca serverul să știe titlul, materia și mascota fiecărei lecții (pentru mesajele către părinți și raport).
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const DOSAR = path.join(__dirname, '..', 'public', 'js', 'lectii-animate');
const HARTA = new Map();
const MODULE = new Map(); // id → modulul lecției (pentru exercițiile ei)
const COMPLET = new Map(); // id (De bază) → modulul variantei Aprofundate (`<id>-complet.mjs`; afișată „Aprofundată”)
const INTEGRAL = new Map(); // id (De bază) → modulul variantei Complete de la clasa a IV-a (`<id>-integral.mjs`; afișată „Completă”)
let gata = null;

function incarca() {
  if (!gata)
    gata = import(pathToFileURL(path.join(DOSAR, 'index.mjs')).href)
      .then(async ({ LISTA, COMPLETE = [], INTEGRALE = [] }) => {
        for (const id of LISTA) {
          const m = await import(pathToFileURL(path.join(DOSAR, `${id}.mjs`)).href);
          if (m.LECTIE) HARTA.set(id, m.LECTIE), MODULE.set(id, m);
        }
        // varianta Completă (de la clasa a II-a): doar pentru lecțiile din LISTA, cu `baza` = id-ul lecției
        for (const id of COMPLETE) {
          if (!HARTA.has(id) || !(HARTA.get(id).clasa >= 2)) continue;
          try {
            const m = await import(pathToFileURL(path.join(DOSAR, `${id}-complet.mjs`)).href);
            if (m.LECTIE?.baza === id) COMPLET.set(id, m);
          } catch (e) {
            console.error(`Varianta Aprofundată a lecției ${id} nu s-a putut citi:`, e.message);
          }
        }
        // varianta Completă (lecția întreagă), doar la clasa a IV-a, peste De bază și Aprofundată
        for (const id of INTEGRALE) {
          if (!HARTA.has(id) || HARTA.get(id).clasa !== 4) continue;
          try {
            const m = await import(pathToFileURL(path.join(DOSAR, `${id}-integral.mjs`)).href);
            if (m.LECTIE?.baza === id) INTEGRAL.set(id, m);
          } catch (e) {
            console.error(`Varianta Completă (integrală) a lecției ${id} nu s-a putut citi:`, e.message);
          }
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
  online: 'Siguranță online', cultura: 'Cultură generală', stiai: 'Știai că?', sah: 'Șah', traditii: 'Tradiții românești', sport: 'Sport și olimpism',
  franceza: 'Limba franceză', germana: 'Limba germană', spaniola: 'Limba spaniolă', italiana: 'Limba italiană', logica: 'Logică',
  // opționalele (aceleași nume ca în public/js/materii-nume.js)
  'aventuri-lumea-sunetelor': 'Aventuri în lumea sunetelor', 'educatie-nutritionala': 'Educație nutrițională',
  'aventura-universului': 'Aventura cunoașterii Universului', 'educatie-sanatate': 'Educație pentru sănătate',
  'prevenirea-riscului-rutier': 'Prevenirea riscului rutier', 'comunicare-relationala': 'Comunicare relațională',
  'de-a-arhitectura': 'De-a arhitectura', 'design-thinking': 'Design Thinking', 'educatie-audiovizuala': 'Educație audiovizuală',
  'ora-de-fotbal': 'Ora de fotbal', minibaschet: 'Minibaschet', minihandbal: 'Minihandbal', 'viitorii-olimpioni': 'Viitorii olimpioni',
};

/** Lecția cu acest id (după incarca()), sau null. */
const lectie = (id) => HARTA.get(id) || null;
const materie = (k) => NUME_MATERII[k] || k;
/** Lecția animată pentru o lecție din catalog (drumul din aplicația familiei), dacă există. */
const dupaCatalog = (catalogId) => [...HARTA.values()].find((l) => l.catalog === catalogId) || null;

/** Toate lecțiile animate încărcate (după incarca()). */
const toate = () => [...HARTA.values()];

/** Are lecția și varianta Completă? (după incarca()) */
const areComplet = (id) => COMPLET.has(id);
/** Are lecția și varianta Completă de la clasa a IV-a (`-integral`)? (după incarca()) */
const areIntegral = (id) => INTEGRAL.has(id);
/** Nivelul cerut, valabil pentru lecție: 'integral' / 'complet' doar dacă lecția are acea variantă
 * (o Completă cerută la o lecție fără ea coboară la Aprofundată, apoi la De bază). */
const nivelValid = (id, nivel) => (nivel === 'integral' && areIntegral(id) ? 'integral' : (nivel === 'complet' || nivel === 'integral') && areComplet(id) ? 'complet' : 'baza');

/** Întrebările unei lecții, pentru jocuri: exercițiile de după lecție și întrebările din lecție,
 * ca { prompt, rostit, choices, corect, sunet }. Variantele rămân în ordinea din lecție.
 * nivel 'baza': doar întrebările simple (lecția De bază); 'complet': cele simple plus cele din varianta
 * Completă, amestecate de jocuri (o lecție fără variantă Completă dă tot întrebările De bază). */
function intrebari(id, nivel = 'baza') {
  const m = MODULE.get(id);
  if (!m) return [];
  const out = [];
  const vazute = new Set();
  const nv = nivelValid(id, nivel);
  for (const mod of nv === 'integral' ? [m, COMPLET.get(id), INTEGRAL.get(id)].filter(Boolean) : nv === 'complet' ? [m, COMPLET.get(id)] : [m]) adauga(mod, id, out, vazute);
  return out;
}
function adauga(m, id, out, vazute) {
  const pune = (q, rostit, varr, corect, sunet, dinPas = false) => {
    const choices = [...new Set((varr || []).map(String))];
    const k = choices.indexOf(String(corect));
    if (!q || choices.length < 2 || choices.length > 4 || k < 0 || vazute.has(String(q) + choices.join('|'))) return;
    vazute.add(String(q) + choices.join('|'));
    out.push({ prompt: String(q), rostit: rostit ? String(rostit) : null, visual: null, choices, corect: k, sunet: sunet ? String(sunet) : null, materie: m.LECTIE.materie, lectie: id, ...(dinPas ? { din_pas: true } : {}) });
  };
  try {
    for (const e of m.exercitii?.() || []) pune(e.q, e.rostit, e.var, e.corect, e.sunet && `/audio/sunete/${e.sunet}`);
  } catch {
    /* exercițiile stricate nu opresc restul */
  }
  for (const p of m.PASI || []) if (p.q) pune(p.q.text, p.q.rostit, p.q.var, p.q.corect, p.q.sunet && `/audio/sunete/${p.q.sunet}`, true); // din_pas: au nevoie de scena lecției
}

module.exports = { incarca, lectie, materie, dupaCatalog, toate, intrebari, areComplet, areIntegral, nivelValid };
