'use strict';
// Verificările din contabilitate: IBAN (cifrele de control, ISO 13616) și CIF/CUI (cifra de control românească).
// Sunt reguli publice; nu ne spun dacă un cont sau o firmă există, doar dacă un cod e scris corect.

/** IBAN românesc: RO + 2 cifre de control + 4 litere (banca) + 16 caractere; restul împărțirii la 97 trebuie să fie 1. */
function ibanValid(iban) {
  const s = String(iban || '').toUpperCase().replace(/\s/g, '');
  if (!/^RO\d{2}[A-Z]{4}[A-Z0-9]{16}$/.test(s)) return false;
  const mutat = s.slice(4) + s.slice(0, 4);
  let rest = 0;
  for (const ch of mutat) {
    const v = /\d/.test(ch) ? ch : String(ch.charCodeAt(0) - 55);
    for (const c of v) rest = (rest * 10 + Number(c)) % 97;
  }
  return rest === 1;
}

/** Contul e la Trezorerie (codul băncii TREZ). */
const ibanTrezorerie = (iban) => String(iban || '').toUpperCase().replace(/\s/g, '').slice(4, 8) === 'TREZ';

/** CIF/CUI: 2–10 cifre (cu sau fără „RO”); ultima e cifra de control, cu cheia 753217532. */
function cuiValid(cui) {
  const s = String(cui || '').toUpperCase().replace(/\s/g, '').replace(/^RO/, '');
  if (!/^\d{2,10}$/.test(s)) return false;
  const control = Number(s.at(-1));
  const cifre = s.slice(0, -1).padStart(9, '0');
  const cheie = '753217532';
  let suma = 0;
  for (let i = 0; i < 9; i++) suma += Number(cifre[i]) * Number(cheie[i]);
  let c = (suma * 10) % 11;
  if (c === 10) c = 0;
  return c === control;
}

/** Cifrele de control pentru un IBAN (folosit doar la datele demo inventate). */
function cuCifreDeControl(faraControl) {
  // faraControl: „RO” + bancă + cont, fără cele 2 cifre de control
  const tara = faraControl.slice(0, 2);
  const rest = faraControl.slice(2);
  for (let k = 2; k <= 98; k++) {
    const iban = `${tara}${String(k).padStart(2, '0')}${rest}`;
    if (ibanValid(iban)) return iban;
  }
  return null;
}

module.exports = { ibanValid, ibanTrezorerie, cuiValid, cuCifreDeControl };
