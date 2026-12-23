// Emoția personajelor din lecțiile animate, aleasă din poza replicii (și, la „arata”, din textul ei). Fără DOM, ca să se poată testa.

// pozițiile din lecțiile animate → starea animată
export const DIN_POZA = { saluta: 'salut', gandeste: 'ganditor', bucuros: 'bravo', intreaba: 'curios', fericit: 'fericit' }; // „trist” nu vine din poze: doar la răspunsul greșit din lecție

// Replica însăși spune ce simte personajul. Cele mai multe replici au poza „arata” (mâna spre tablă), care nu are o emoție
// a ei: cerut de Flavian (23 dec.), personajul are trăiri la FIECARE replică, nu doar la salut și la întrebări (înainte,
// 78% din replicile profesorilor rămâneau cu poza nemișcată). Ordinea: bucuria de la început („Bravo!”, „Super!”) →
// fericit; confirmarea („Așa este!”, „Corect!”) → bravo; întrebarea → curios; „Atenție”, „Ține minte”, „Nu uita” →
// gânditor; o exclamație → fericit; explicația obișnuită → curios (palma deschisă, ca atunci când arată ceva) sau,
// cam o dată din trei, fericit.
// Tristețea rămâne doar la răspunsul greșit (din text ar ieși prea des pe nedrept). Textele lecțiilor nu se schimbă
// (sunt înregistrate cu voce): emoția se alege doar la afișare.
const BUCURIE = /^(?:bravo|super|minunat|grozav|excelent|perfect|felicitări|ura|uau|yupi|foarte bine|ce frumos|ce tare)(?!\p{L})/iu;
const CONFIRMARE = /^(?:așa este|așa e|corect|exact|da,|ai dreptate|bine ai|bine)(?!\p{L})/iu;
const ATENTIE = /^(?:atenție|ține minte|țineți minte|nu uita|să nu|gândește|hmm|oare)(?!\p{L})|(?:^|[.!?]\s+)(?:atenție|ține minte|nu uita)(?!\p{L})/iu;
export function emotieDin(poza, text = '') {
  if (DIN_POZA[poza]) return DIN_POZA[poza];
  const t = String(text).replace(/\{[^}]*\}/g, ' ').replace(/^[\s,]+/, '').trim();
  if (BUCURIE.test(t)) return 'fericit';
  if (CONFIRMARE.test(t)) return 'bravo';
  if (/\?[\s"”»)]*$/.test(t)) return 'curios';
  if (ATENTIE.test(t)) return 'ganditor';
  if (/![\s"”»)]*$/.test(t)) return 'fericit';
  if (poza && poza !== 'arata') return null;
  // explicațiile: ca să nu fie mereu aceeași mișcare, cam una din trei e veselă; alegerea ține de text, deci aceeași
  // replică are mereu aceeași emoție
  let h = 0;
  for (const c of t) h = (h * 31 + c.codePointAt(0)) >>> 0;
  return h % 3 === 0 ? 'fericit' : 'curios';
}
