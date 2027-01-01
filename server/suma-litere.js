'use strict';
// 🧾 Suma în litere, în română, pentru chitanță („o sută douăzeci și cinci de lei și cincizeci de bani”).
// Regulile: „un leu”, „doi lei”, „douăsprezece mii”, „două sute”, „o mie”; „de” după numerele care se termină în 00 sau
// în 20–99 („douăzeci de lei”, „o sută de lei”, „o mie de lei”), nu și după 1–19 („o sută cinci lei”, „unsprezece lei”).
// Lei și bani sunt masculine (unu, doi), sutele și miile feminine (o, două).

const UNITATI_M = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă'];
const UNITATI_F = ['zero', 'una', 'două', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă'];
const ZECE_19 = ['zece', 'unsprezece', 'doisprezece', 'treisprezece', 'paisprezece', 'cincisprezece', 'șaisprezece', 'șaptesprezece', 'optsprezece', 'nouăsprezece'];
const ZECI = ['', '', 'douăzeci', 'treizeci', 'patruzeci', 'cincizeci', 'șaizeci', 'șaptezeci', 'optzeci', 'nouăzeci'];

/** 0–99, cu genul cerut (f = feminin: „două”, „douăsprezece”, „douăzeci și una”). */
function sub100(n, f) {
  if (n < 10) return (f ? UNITATI_F : UNITATI_M)[n];
  if (n < 20) return f && n === 12 ? 'douăsprezece' : ZECE_19[n - 10];
  const z = ZECI[Math.floor(n / 10)];
  const u = n % 10;
  return u ? `${z} și ${(f ? UNITATI_F : UNITATI_M)[u]}` : z;
}
/** 1–999 (fără „de”). */
function sub1000(n, f) {
  const s = Math.floor(n / 100);
  const r = n % 100;
  const sute = s === 0 ? '' : s === 1 ? 'o sută' : `${s === 2 ? 'două' : UNITATI_M[s]} sute`;
  return [sute, r ? sub100(r, f) : ''].filter(Boolean).join(' ');
}
/** „de” înainte de substantiv: când ultimele două cifre sunt 00 sau 20–99 (și numărul nu e 0). */
const cuDe = (n) => n > 0 && (n % 100 === 0 || n % 100 >= 20);

/** Un număr întreg (0 – 999 999 999), urmat de substantiv: (n, 'leu', 'lei') → „douăzeci și unu de lei”. */
function numar(n, sg, pl) {
  n = Math.floor(Math.abs(Number(n) || 0));
  if (n === 0) return `zero ${pl}`;
  if (n === 1) return `un ${sg}`;
  const milioane = Math.floor(n / 1e6);
  const mii = Math.floor((n % 1e6) / 1000);
  const rest = n % 1000;
  const parti = [];
  // „milion” e neutru: la plural ia formele feminine („două milioane”), dar „douăzeci și unu de milioane”
  if (milioane) parti.push(milioane === 1 ? 'un milion' : `${sub1000(milioane, true).replace(/una$/, 'unu')}${cuDe(milioane) ? ' de' : ''} milioane`);
  if (mii) parti.push(mii === 1 ? 'o mie' : `${sub1000(mii, true)}${cuDe(mii) ? ' de' : ''} mii`);
  if (rest) parti.push(rest === 1 && parti.length ? 'unu' : sub1000(rest, false));
  return `${parti.join(' ')}${cuDe(n) ? ' de' : ''} ${pl}`;
}

/** Suma în bani (întreg) → „o sută cincizeci de lei și cincizeci de bani” (fără bani: doar leii). */
function sumaInLitere(bani) {
  const b = Math.round(Math.abs(Number(bani) || 0));
  const lei = Math.floor(b / 100);
  const rest = b % 100;
  const textLei = numar(lei, 'leu', 'lei');
  return rest ? `${textLei} și ${numar(rest, 'ban', 'bani')}` : textLei;
}

module.exports = { sumaInLitere, numar };
