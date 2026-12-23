// Literele de mână pe tabla lecțiilor animate: la CP și la clasa I, copiii învață întâi să scrie literele de mână
// (d mic de mână, D mare de mână), nu doar să recunoască literele de tipar din cărți.
// Scrisul de mână e fontul Playwrite România (OFL, făcut după scrisul de școală din România, cu ș și ț cu virgulă),
// în public/css/fonturi/playwrite-ro-400.woff2.
//
// Pe tablă (lectie-animata.js):
//   { w, mana: true }   textul obiectului se scrie de mână (aceeași mărime m ca la litera de tipar alăturată:
//                       tabla micșorează scrisul de mână, ca literele să fie la fel de înalte; pe cartonaș (box),
//                       cuvintele de mână rămân cât m, ca literele mici să fie cât cele de tipar);
//   { w, mana: 'si' }   cartonașul arată textul de tipar și, sub el, același text de mână.
// Pe cartonașul „Ține minte”: card.mana = 'B b  F f' adaugă un rând scris de mână. Rândul acesta NU se citește
// cu voce (vocile sunt înregistrate pe titlu și pe rânduri), așa că nu schimbă nicio înregistrare.

export const GALBEN = '#fef9c3';
/** Cât din m primește scrisul de mână (litera mare de mână e cât tot corpul fontului, cea de tipar (Kalam) ~76%). */
export const MARIME_MANA = 0.76;

/** Același obiect, scris de mână. */
export const deMana = (o, alt = {}) => ({ ...o, mana: true, ...alt });

/**
 * Litera (sau cuvântul) de tipar în stânga și aceeași, de mână, în dreapta: două obiecte, centrate în jurul lui x.
 * Cheile: k (tiparul) și `${k}m` (scrisul de mână). etichete: „de tipar” / „de mână” dedesubt.
 */
export function tiparSiMana(k, w, x, y, m, { dx = Math.round(m * 1.15), c = GALBEN, etichete = true, tipar = {}, mana = {} } = {}) {
  return [
    { k, w, x: x - dx, y, m, c, ...(etichete ? { l: 'de tipar' } : {}), ...tipar },
    { k: `${k}m`, w, mana: true, x: x + dx, y, m, c, ...(etichete ? { l: 'de mână' } : {}), ...mana },
  ];
}

/** Litera de tipar sus și aceeași literă de mână dedesubt (pentru două litere puse alături pe tablă). */
export function tiparPesteMana(k, w, x, y, m, { dy = Math.round(m * 1.3), c = GALBEN, eticheta = true, tipar = {}, mana = {} } = {}) {
  return [
    { k, w, x, y, m, c, ...tipar },
    { k: `${k}m`, w, mana: true, x, y: y + dy, m, c, ...(eticheta ? { l: 'de mână' } : {}), ...mana },
  ];
}

/** Tot textul scris de mână într-o lecție (pe tablă și pe cartonașe), pentru teste. */
export function textDeMana(M) {
  const t = [];
  for (const p of M.PASI || []) {
    for (const o of p.s?.obiecte || []) if (o.mana && o.w) t.push(String(o.w));
    if (p.s?.card?.mana) t.push(String(p.s.card.mana));
  }
  return t.join(' ');
}
