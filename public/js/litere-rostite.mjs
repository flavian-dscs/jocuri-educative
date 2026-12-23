// Literele rostite în română: folosit de lecțiile animate (comun.mjs), de vocea lui Kooli (server/kooli.js, la generarea
// vocilor) și de scripts/voci-*.mjs. Fără importuri, ca să meargă și în browser, și pe server.
// Literele rostite în română (cerut de Flavian, 23 dec.: Bipo e profesor de română, iar vocea citea „P” ca „pi” în
// engleză și încurca „Z”, „D”). O consoană singură se spune ca la abecedar, cu „â” (Flavian: „Z nu se zice ze, se zice
// zâ”): „b mare și b mic” → „bâ mare și bâ mic”, „litera P” → „litera pâ”; cele rare cu numele lor (chiu, dublu ve, ics,
// i grec). Textul din balon rămâne același; doar vocea primește numele literei.
// Nu se aplică: lângă cratimă sau apostrof („s-a”, „l-am”), după un număr (unitățile: „5 m”), la numeralele romane
// („clasa I”, „secolul X”) și în lecțiile de limbi străine (acolo literele se spun în limba lecției).
export const NUME_LITERE = { b: 'bâ', c: 'câ', d: 'dâ', f: 'fâ', g: 'gâ', h: 'hâ', j: 'jâ', k: 'kâ', l: 'lâ', m: 'mâ', n: 'nâ', p: 'pâ', q: 'chiu', r: 'râ', s: 'sâ', ș: 'șâ', t: 'tâ', ț: 'țâ', v: 'vâ', w: 'dublu ve', x: 'ics', y: 'i grec', z: 'zâ' };
const VOCALE = 'aăâeiîou';
// o literă care nu face parte dintr-un cuvânt; nu „P.S.” sau „S.U.A.” (prescurtări citite așa) și nu „5 m.”
const LITERA = /(?<![\p{L}\p{N}’'\-]|\p{L}\.)([\p{L}])(?![\p{L}\p{N}’'\-]|\.\s*\d|\.\p{L})/gu;
const ROMANE = /(?:clasa|clasei|secolul|secolului|capitolul|capitolului|volumul|lecția|unitatea|partea|carol|ferdinand|mihai|ștefan|regele|papa|ludovic|henric|petru|ecaterina|alexandru|cuza|saturn|vlaicu|apollo|ioan|vasile|constantin|nicolae|elisabeta|războiul mondial)\s*$/iu;
const CONTEXT_VOCALA = /(?:litera|literele|literei|literelor|vocala|vocalele|vocalei|sunetul|sunetele|sunetului|cu|pe|după|înainte de|lângă)\s*$/iu;
let litereOprite = false;
export const litereOpriteAcum = () => litereOprite;
/** Lecțiile de limbi străine: literele nu se schimbă (se spun în limba lecției). */
export function faraNumeLitere(da) {
  litereOprite = !!da;
}
// „B b” de pe tablă (litera mare și cea mică, una lângă alta): se spune „bâ mare, bâ mic”, nu „bâ bâ” (Flavian, 23 dec.)
const PERECHE = /(?<![\p{L}\p{N}’'\-])(\p{Lu})\s+(\p{Ll})(?![\p{L}\p{N}’'\-])/gu;
const laInceput = (tot, i) => /(?:^|[.!?…]\s+)$/u.test(tot.slice(0, i));
const mare = (x) => x[0].toLocaleUpperCase('ro') + x.slice(1);
export function litereRo(t) {
  if (litereOprite) return t;
  return String(t)
    .replace(PERECHE, (m, M, mi, i, tot) => {
      if (M.toLocaleLowerCase('ro') !== mi || !(NUME_LITERE[mi] || VOCALE.includes(mi))) return m;
      const nume = NUME_LITERE[mi] || mi;
      return `${laInceput(tot, i) ? mare(nume) : nume} mare, ${nume} mic`;
    })
    .replace(LITERA, (m, c, i, tot) => {
    const mic = c.toLocaleLowerCase('ro');
    if (!NUME_LITERE[mic] && !VOCALE.includes(mic)) return m;
    const inainte = tot.slice(Math.max(0, i - 30), i);
    if (/[\d½¼¾]\s*$/.test(inainte)) return m;
    if (/[A-ZĂÂÎȘȚ]/.test(c) && /^\.\s+\p{Ll}/u.test(tot.slice(i + 1))) return m; // „T. rex”: prescurtare de nume // „5 m”, „3 l”: unități de măsură
    if (ROMANE.test(inainte) && /[IVXLCDM]/.test(c)) return m; // „clasa I”, „secolul X”
    if (/(?:clasa|clasei)\s+(?:a\s+)?(?:[IVX]+|pregătitoare|\p{L}+-a)\s*$/iu.test(inainte)) return m; // „clasa I B”: litera clasei
    if (VOCALE.includes(mic) && laInceput(tot, i)) return m; // vocala mare de la început de propoziție se citește la fel
    if (VOCALE.includes(mic)) {
      // o vocală singură e de obicei un cuvânt („a”, „o”, „e”, „și”): doar litera scrisă mare, când e chiar o literă
      if (c === mic || !(CONTEXT_VOCALA.test(inainte) || /^\s+(?:mare|mic)\b/u.test(tot.slice(i + 1)) || /[,;]\s*$|^\s*[,;]/.test(inainte.slice(-2) + tot.slice(i + 1, i + 3)))) return m;
      return mic;
    }
    const nume = NUME_LITERE[mic];
    // la început de propoziție, cu majusculă („Bâ mic are…”), ca vocea să înceapă firesc propoziția
    return /(?:^|[.!?…]\s+)$/u.test(tot.slice(0, i)) ? nume[0].toLocaleUpperCase('ro') + nume.slice(1) : nume;
  });
}
