'use strict';
// Fișierele CSV deschise în Excel: o celulă care începe cu = + - @ (sau tab / enter) ar fi citită ca formulă.
// Un nume scris de cineva („=HYPERLINK(…)”) ar putea rula ceva pe calculatorul celui care deschide fișierul,
// așa că punem un apostrof în față: Excel îl arată ca text. Numerele rămân numere.

/** O celulă CSV, între ghilimele și fără formule. */
function celula(v) {
  let s = String(v ?? '');
  if (typeof v !== 'number' && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

/** Tabelul întreg, cu BOM (ca Excel să citească diacriticele). */
const csv = (rows, sep = ';', rand = '\r\n') => '\ufeff' + rows.map((r) => r.map(celula).join(sep)).join(rand);

module.exports = { celula, csv };
