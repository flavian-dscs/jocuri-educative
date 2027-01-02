'use strict';
// 🎯 F1 „Nivelul potrivit, singur” (acasă, 6–10 ani): nivelul întrebărilor (🌱 Ușor / 🌿 Normal / 🌳 Greu) se potrivește
// singur după răspunsurile copilului, pe fiecare materie, ca la Khan Academy Kids:
//  - pornim de la clasa copilului, la Normal;
//  - după 4 răspunsuri bune la rând urcăm un nivel, după 2 greșeli la rând coborâm unul;
//  - copilul poate cere oricând „💪 Vreau mai greu” (urcă pe loc un nivel);
//  - părintele vede doar „exersează la nivelul potrivit” pe materie (fără „slab”, fără comparații cu alți copii) și
//    poate opri potrivirea, alegând el nivelul (pentru toate materiile).
// Totul stă pe server (pe copil și pe materie), ca să fie la fel pe telefon, pe tabletă și pe calculator.
// Folosit de: ⚡ Întrebări rapide (și cu Kooli / cu familia pe același telefon), 🎲 Jocurile clasei acasă,
// 👷 De-a meseriile, ⛏️ Mina, 🏃 Traseul cu obstacole, 🥚 Animăluțele.
const { one, all, run, db } = require('./db');

db.exec(`CREATE TABLE IF NOT EXISTS nivel_potrivit (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  materie    TEXT NOT NULL,
  nivel      TEXT NOT NULL DEFAULT 'normal',   -- usor | normal | greu
  bune       INTEGER NOT NULL DEFAULT 0,       -- răspunsuri bune la rând (de la ultima schimbare)
  gresite    INTEGER NOT NULL DEFAULT 0,       -- greșeli la rând
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, materie)
);
CREATE TABLE IF NOT EXISTS nivel_potrivit_ales (
  student_id INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  nivel      TEXT NOT NULL,                    -- nivelul ales de părinte (potrivirea e oprită)
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
)`);

const NIVELURI = ['usor', 'normal', 'greu'];
const ETICHETE = { usor: '🌱 Ușor', normal: '🌿 Normal', greu: '🌳 Greu' };
const URCA_DUPA = 4; // răspunsuri bune la rând
const COBOARA_DUPA = 2; // greșeli la rând

// Materiile care pot avea nivel (cele din banca de întrebări și din jocuri); altele se ignoră.
const MATERII = {
  matematica: ['🔢', 'Matematică'],
  romana: ['📖', 'Limba română'],
  stiinte: ['🌱', 'Științe'],
  explorare: ['🌍', 'Explorarea mediului'],
  engleza: ['🇬🇧', 'Limba engleză'],
  franceza: ['🇫🇷', 'Limba franceză'],
  germana: ['🇩🇪', 'Limba germană'],
  spaniola: ['🇪🇸', 'Limba spaniolă'],
  italiana: ['🇮🇹', 'Limba italiană'],
  istorie: ['🏰', 'Istorie'],
  geografie: ['🗺️', 'Geografie'],
  civica: ['🤝', 'Educație civică'],
  dezvoltare: ['💛', 'Dezvoltare personală'],
  muzica: ['🎵', 'Muzică'],
  arte: ['🎨', 'Arte vizuale'],
  rutiera: ['🚦', 'Educație rutieră'],
  siguranta: ['🩹', 'Siguranță și prim ajutor'],
  financiara: ['💰', 'Educație financiară'],
  ecologie: ['♻️', 'Educație ecologică'],
  online: ['🔒', 'Siguranță online'],
  cultura: ['🧠', 'Cultură generală'],
  sah: ['♟️', 'Șah'],
  traditii: ['🪆', 'Tradiții românești'],
  sport: ['🏅', 'Sport și olimpism'],
  stiai: ['💡', 'Știai că?'],
};
const materieValida = (m) => (Object.hasOwn(MATERII, String(m || '')) ? String(m) : null);
const nivelValid = (n) => (NIVELURI.includes(n) ? n : null);

/** Nivelul ales de părinte (potrivirea oprită) sau null (potrivit singur). */
const alesDeParinte = (studentId) => nivelValid(one('SELECT nivel FROM nivel_potrivit_ales WHERE student_id = ?', studentId)?.nivel) || null;
const rand = (studentId, materie) => one('SELECT nivel, bune, gresite FROM nivel_potrivit WHERE student_id = ? AND materie = ?', studentId, materie);

/** Nivelul de folosit acum, la o materie: cel ales de părinte sau cel potrivit (implicit Normal). */
// 🧩 „Tema pe nivelul lui” (profilul de sprijin): o materie încă nelucrată pornește de la Ușor, nu de la Normal
const implicit = (studentId) => require('./sprijin').nivelImplicit(studentId);
function nivel(studentId, materie) {
  const ales = alesDeParinte(studentId);
  if (ales) return ales;
  const m = materieValida(materie);
  return (m && nivelValid(rand(studentId, m)?.nivel)) || implicit(studentId);
}
/** O funcție materie → nivel pentru un copil (citește o singură dată alegerea părintelui). */
function pentru(studentId) {
  const ales = alesDeParinte(studentId);
  if (ales) return () => ales;
  const cache = new Map(all('SELECT materie, nivel FROM nivel_potrivit WHERE student_id = ?', studentId).map((r) => [r.materie, nivelValid(r.nivel) || 'normal']));
  const start = implicit(studentId);
  return (materie) => cache.get(materie) || start;
}

function scrie(studentId, materie, nivelNou, bune, gresite) {
  run(
    `INSERT INTO nivel_potrivit (student_id, materie, nivel, bune, gresite) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT (student_id, materie) DO UPDATE SET nivel = excluded.nivel, bune = excluded.bune, gresite = excluded.gresite, updated_at = datetime('now')`,
    studentId, materie, nivelNou, bune, gresite,
  );
}

/**
 * Regula (pură, ca s-o putem testa): starea {nivel, bune, gresite} după un răspuns.
 * 4 bune la rând → un nivel mai sus; 2 greșeli la rând → un nivel mai jos; la capete rămâne pe loc.
 */
function dupaRaspuns(st, corect) {
  let { nivel: n, bune, gresite } = { nivel: nivelValid(st?.nivel) || 'normal', bune: st?.bune || 0, gresite: st?.gresite || 0 };
  let schimbat = null;
  const i = NIVELURI.indexOf(n);
  if (corect) {
    bune++;
    gresite = 0;
    if (bune >= URCA_DUPA) {
      bune = 0;
      if (i < NIVELURI.length - 1) (n = NIVELURI[i + 1]), (schimbat = 'sus');
    }
  } else {
    gresite++;
    bune = 0;
    if (gresite >= COBOARA_DUPA) {
      gresite = 0;
      if (i > 0) (n = NIVELURI[i - 1]), (schimbat = 'jos');
    }
  }
  return { nivel: n, bune, gresite, schimbat };
}

const raspunsPublic = (materie, n, schimbat, ales) => ({ materie, nivel: n, eticheta: ETICHETE[n], schimbat: schimbat || null, ales_de_parinte: !!ales, poate_urca: !ales && n !== 'greu' });

/** Un răspuns al copilului la o întrebare din bancă (materia ei). Întoarce nivelul de acum și dacă s-a schimbat. */
function raspuns(studentId, materie, corect) {
  const m = materieValida(materie);
  if (!m) return null;
  const ales = alesDeParinte(studentId);
  if (ales) return raspunsPublic(m, ales, null, true);
  const st = dupaRaspuns(rand(studentId, m) || { nivel: implicit(studentId) }, !!corect);
  scrie(studentId, m, st.nivel, st.bune, st.gresite);
  return raspunsPublic(m, st.nivel, st.schimbat, false);
}

/** Mai multe răspunsuri deodată (de ex. la sfârșitul unui joc): [{materie, corect}], în ordine. */
function raspunsuri(studentId, lista) {
  const out = {};
  for (const x of (Array.isArray(lista) ? lista : []).slice(0, 60)) {
    const r = raspuns(studentId, x?.materie, x?.corect);
    if (r) out[r.materie] = r;
  }
  return out;
}

/** „💪 Vreau mai greu”: urcă pe loc un nivel (dacă părintele n-a ales el nivelul). */
function maiGreu(studentId, materie) {
  const m = materieValida(materie);
  if (!m) return null;
  const ales = alesDeParinte(studentId);
  if (ales) return raspunsPublic(m, ales, null, true);
  const acum = nivelValid(rand(studentId, m)?.nivel) || implicit(studentId);
  const i = NIVELURI.indexOf(acum);
  const nou = NIVELURI[Math.min(NIVELURI.length - 1, i + 1)];
  scrie(studentId, m, nou, 0, 0);
  return raspunsPublic(m, nou, nou !== acum ? 'sus' : null, false);
}

/** Pentru copil: nivelul fiecărei materii (doar cuvântul prietenos) și dacă poate cere „mai greu”. */
function pentruCopil(studentId) {
  const ales = alesDeParinte(studentId);
  const f = pentru(studentId);
  const materii = {};
  for (const m of Object.keys(MATERII)) materii[m] = f(m);
  return { potrivit: !ales, ales: ales || null, materii, etichete: ETICHETE };
}

/**
 * Pentru părinte: „exersează la nivelul potrivit” pe fiecare materie exersată (fără judecăți, fără comparații),
 * plus alegerea: potrivit singur (recomandat) sau ales de părinte.
 */
function pentruParinte(studentId) {
  const ales = alesDeParinte(studentId);
  const randuri = all('SELECT materie, nivel FROM nivel_potrivit WHERE student_id = ? ORDER BY updated_at DESC, materie', studentId).filter((r) => materieValida(r.materie));
  const ordine = Object.keys(MATERII);
  randuri.sort((a, b) => ordine.indexOf(a.materie) - ordine.indexOf(b.materie));
  return {
    potrivit: !ales,
    ales: ales || null,
    niveluri: NIVELURI.map((id) => ({ id, eticheta: ETICHETE[id] })),
    materii: randuri.map((r) => {
      const n = ales || nivelValid(r.nivel) || 'normal';
      return { id: r.materie, icon: MATERII[r.materie][0], nume: MATERII[r.materie][1], nivel: n, eticheta: ETICHETE[n] };
    }),
  };
}

/** Părintele: nivel = null → potrivit singur (recomandat); 'usor' | 'normal' | 'greu' → ales de părinte. */
function alege(studentId, n) {
  if (n === null || n === undefined || n === '' || n === 'potrivit') run('DELETE FROM nivel_potrivit_ales WHERE student_id = ?', studentId);
  else {
    const v = nivelValid(String(n));
    if (!v) return null;
    run(
      "INSERT INTO nivel_potrivit_ales (student_id, nivel) VALUES (?, ?) ON CONFLICT (student_id) DO UPDATE SET nivel = excluded.nivel, updated_at = datetime('now')",
      studentId, v,
    );
  }
  return pentruParinte(studentId);
}

/**
 * Răspunsul la o întrebare din bancă dată la un nivel (mina, traseul, animăluțele: serverul verifică răspunsul).
 * Doar întrebările cu nivel (nu cele din lecția de azi). Dacă nivelul s-a schimbat, coada pregătită se aruncă,
 * ca următoarea întrebare să vină deja la noul nivel.
 */
function dupaIntrebare(studentId, q, corect, coada) {
  if (!q?.nivel || !q.materie) return null;
  const r = raspuns(studentId, q.materie, corect);
  if (r?.schimbat && coada) coada.delete(studentId);
  return r;
}

// ---------- întrebările la nivelul ales ----------
// Ca la școală (Ușor = „recapitulare”, Greu = „avansat”): la Ușor, numere mai mici și 3 variante, plus câteva întrebări
// din clasa de dinainte; la Greu, mai des din banca mare a lecției și câteva întrebări din clasa următoare.
const DIN_CLASA_VECINA = 0.35;
const lectiiPe = new Map(); // `${clasa}|${materie}` → [lecții]
function lectiiDin(C, clasa, materie) {
  const k = `${clasa}|${materie}`;
  if (!lectiiPe.has(k)) lectiiPe.set(k, [...C.lectii.values()].filter((l) => l.grade === clasa && l.subject === materie));
  return lectiiPe.get(k);
}
/** Un exercițiu din lecția l (din catalog), la nivelul dat; r = generatorul de numere al setului. */
function exercitiu(C, l, r, n = 'normal') {
  if (n === 'normal' || !nivelValid(n)) return C.L.exercitiu(C.L.gaseste(l.id), r);
  const vecina = n === 'usor' ? l.grade - 1 : l.grade + 1;
  const alte = vecina >= 1 && vecina <= 4 ? lectiiDin(C, vecina, l.subject) : [];
  const lectie = alte.length && r() < DIN_CLASA_VECINA ? alte[Math.floor(r() * alte.length)] : l;
  return C.L.exercitiu(C.L.gaseste(lectie.id), r, n === 'usor', n === 'greu');
}

module.exports = { exercitiu, dupaIntrebare, materieValida, NIVELURI, ETICHETE, MATERII, URCA_DUPA, COBOARA_DUPA, dupaRaspuns, nivel, pentru, raspuns, raspunsuri, maiGreu, pentruCopil, pentruParinte, alege, alesDeParinte };
