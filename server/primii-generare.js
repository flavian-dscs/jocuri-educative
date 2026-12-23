'use strict';
// 🤖 PRIMII, „Documente generate”: locul unde se va lega generarea cu Claude (API-ul Anthropic). Deocamdată e OPRITĂ:
// școala trimite modelul (draftul) și ce trebuie să iasă, iar echipa platformei pregătește documentul și îl încarcă
// înapoi din 🎯 Cereri PRIMII (zona administratorului). Nu se face aici nicio cerere spre exterior.
//
// Pasul următor (SARCINI.md): `genereaza()` trimite lui Claude `materiale(id)` (modelul școlii, nota și documentele de
// bază ale proiectului: contractul, anexele, bugetul, graficul, cererea de finanțare) și întoarce un fișier (Word sau
// Excel), pe care administratorul îl verifică înainte să-l încarce la școală. Școala nu pornește niciodată generarea.
const { one, all } = require('./db');
const { HttpError } = require('./auth');

const ACTIVA = false;

/** Tot ce ar primi Claude pentru o cerere: cererea, modelul trimis și documentele proiectului școlii (fără cele șterse). */
function materiale(cerereId) {
  const c = one('SELECT * FROM primii_cereri WHERE id = ? AND sters_la IS NULL', Number(cerereId));
  if (!c) throw new HttpError(404, 'Cererea nu există.');
  const { DOCUMENTE_CHEIE } = require('./routes/primii');
  const ordine = DOCUMENTE_CHEIE.map((d) => d.cheie);
  const documente = all('SELECT categorie, titlu, nume, mime, continut FROM primii_documente WHERE org_id = ? AND sters_la IS NULL ORDER BY id', c.org_id)
    .sort((a, b) => (ordine.indexOf(a.categorie) + 1 || 99) - (ordine.indexOf(b.categorie) + 1 || 99));
  return {
    cerere: { id: c.id, org_id: c.org_id, titlu: c.titlu, nota: c.nota },
    model: { nume: c.nume, mime: c.mime, continut: c.continut },
    documente,
  };
}

/** Generarea cu Claude: încă nepornită (nu trimite nimic nicăieri). */
async function genereaza(cerereId) {
  materiale(cerereId); // verifică cererea
  if (!ACTIVA) throw new HttpError(501, 'Generarea automată nu este încă pornită. Pregătiți documentul și încărcați-l cu „⬆️ Încarcă documentul gata”.');
  throw new HttpError(501, 'Generarea automată nu este încă legată.');
}

module.exports = { ACTIVA, materiale, genereaza };
