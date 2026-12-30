'use strict';
// 🌐 Limbile interfeței (faza 1: română, engleză, franceză, maghiară). Aceeași listă ca în public/js/limba/limba.js.
// Spaniola, italiana și germana vin după (docs/limbi.md): se adaugă aici și acolo, odată cu dicționarul lor.
const { HttpError } = require('./auth');

const LIMBI = ['ro', 'en', 'fr', 'hu'];

/** Codul limbii trimis de aplicație, verificat. */
function limbaValida(v) {
  const c = String(v ?? '').trim().toLowerCase();
  if (!LIMBI.includes(c)) throw new HttpError(400, 'Limba aleasă nu este disponibilă.');
  return c;
}

module.exports = { LIMBI, limbaValida };
