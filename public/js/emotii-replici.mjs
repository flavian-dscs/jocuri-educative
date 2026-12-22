// Emoția personajelor din lecțiile animate, aleasă din poza replicii (și, la „arata”, din textul ei). Fără DOM, ca să se poată testa.

// pozițiile din lecțiile animate → starea animată
export const DIN_POZA = { saluta: 'salut', gandeste: 'ganditor', bucuros: 'bravo', intreaba: 'curios', fericit: 'fericit' }; // „trist” nu vine din poze: doar la răspunsul greșit din lecție

// Replica însăși spune ce simte personajul: unde poza nu are o emoție a ei (cele mai multe sunt „arata”, cu mâna spre tablă),
// o replică ce începe cu bucurie („Bravo!”, „Super!”, „Foarte bine!”) îl face fericit, iar o întrebare îl face curios.
// Tristețea rămâne doar la răspunsul greșit (din text ar ieși prea des pe nedrept). Textele lecțiilor nu se schimbă
// (sunt înregistrate cu voce): emoția se alege doar la afișare.
const BUCURIE = /^(?:bravo|super|minunat|grozav|excelent|perfect|felicitări|ura|uau|yupi|foarte bine|ce frumos|ce tare)(?!\p{L})/iu;
export function emotieDin(poza, text = '') {
  if (DIN_POZA[poza]) return DIN_POZA[poza];
  const t = String(text).replace(/\{[^}]*\}/g, ' ').trim();
  if (BUCURIE.test(t)) return 'fericit';
  if (/\?[\s"”»)]*$/.test(t)) return 'curios';
  return null;
}
