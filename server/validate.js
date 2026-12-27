'use strict';
// Validarea datelor primite de la browser.
const { HttpError } = require('./auth');

function str(value, label, { required = true, max = 200 } = {}) {
  const v = value == null ? '' : String(value).trim();
  if (!v && required) throw new HttpError(400, `Câmpul „${label}” trebuie completat.`);
  if (v.length > max) throw new HttpError(400, `„${label}” poate avea cel mult ${max} caractere.`);
  return v || null;
}

function int(value, label, { min = -Infinity, max = Infinity, required = true } = {}) {
  if ((value == null || value === '') && !required) return null;
  const n = Number(value);
  if (!Number.isInteger(n) || n < min || n > max) throw new HttpError(400, `Valoare greșită pentru „${label}”.`);
  return n;
}

function oneOf(value, label, options) {
  if (!options.includes(value)) throw new HttpError(400, `Valoare greșită pentru „${label}”.`);
  return value;
}

function date(value, label) {
  const v = String(value ?? '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(Date.parse(v))) {
    throw new HttpError(400, `Data „${label}” nu e validă.`);
  }
  return v;
}

function email(value, label = 'Email') {
  const v = str(value, label, { max: 160 }).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) throw new HttpError(400, 'Adresa de email nu e validă.');
  return v;
}

const bool = (value) => value === true || value === 1 || value === '1' || value === 'true';

module.exports = { str, int, oneOf, date, email, bool };
