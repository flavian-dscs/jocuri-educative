// Educație nutrițională (opțional), clasa pregătitoare: Piramida alimentelor. Profesor: Labo.
import { cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-nutritie-piramida', titlu: 'Piramida alimentelor', icon: '🔺', clasa: 0, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-educatie-nutritionala-piramida-alimentelor'] };
export const CAPITOLE = ['Pornim', 'Piramida', 'Etajele', 'Regula'];

// Etajele piramidei: jos cel mai lat (mâncăm des), sus cel mai îngust (mâncăm puțin).
const etaj = (k, w, bg, y) => ({ k, box: true, w, bg, c: '#333', x: 312, y, m: 30 });
const PIRAMIDA = [
  etaj('varf', '🍬 🧈', '#f8bbd0', 70),
  etaj('proteine', '🥛 🧀 🍗 🐟 🥚', '#ffe0b2', 140),
  etaj('legume', '🥕 🍎 🥦 🍌 🍅 🍐', '#c8e6c9', 210),
  etaj('paine', '🍞 🍚 🍝 🥣 🌾 🫓 🥨', '#fff59d', 280),
];
const LANGA = [
  { k: 'apa', e: '💧', l: 'apă', x: 60, y: 260, m: 60 },
  { k: 'miscare', e: '🏃', l: 'mișcare', x: 564, y: 260, m: 60 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi construim piramida alimentelor.' },
  { c: 'C', poza: 'gandeste', t: 'O piramidă din mâncare?' },
  { c: 'B', poza: 'arata', t: 'Da! Ea ne arată ce mâncăm mai mult și ce mâncăm mai puțin.', s: { obiecte: PIRAMIDA } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Jos, unde piramida e lată, stau alimentele pe care le mâncăm des.', s: { obiecte: cu(PIRAMIDA, 'paine', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Sus, în vârf, locul e mic. Acolo stau alimentele pe care le mâncăm puțin.', s: { obiecte: cu(PIRAMIDA, 'varf', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce alimente stau în vârful piramidei?', var: ['dulciurile', 'legumele', 'pâinea'], corect: 'dulciurile', bine: 'Corect! Dulciurile stau sus. Le mâncăm puțin.', rau: 'În vârf stau dulciurile și grăsimile. Le mâncăm puțin.' }, s: { obiecte: PIRAMIDA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La bază sunt pâinea, orezul, pastele și cerealele. Ele ne dau energie.', s: { obiecte: cu(PIRAMIDA, 'paine', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai sus sunt legumele și fructele. Le mâncăm în fiecare zi, cât mai colorate.', s: { obiecte: cu(PIRAMIDA, 'legume', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și laptele unde stă?' },
  { c: 'B', poza: 'arata', t: 'Mai sus, lângă carne, pește și ouă. Le mâncăm zilnic, dar mai puțin decât legumele.', s: { obiecte: cu(PIRAMIDA, 'proteine', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În vârf sunt dulciurile și grăsimile, cum e untul. Puțin și rar!', s: { obiecte: cu(PIRAMIDA, 'varf', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce stă la baza piramidei?', var: ['pâinea și cerealele', 'bomboanele', 'înghețata'], corect: 'pâinea și cerealele', bine: 'Bravo! Pâinea și cerealele sunt la bază.', rau: 'La bază stau pâinea, orezul, pastele și cerealele.' }, s: { obiecte: PIRAMIDA } },
  { c: 'B', q: { text: 'Unde stau merele și morcovii?', var: ['la legume și fructe', 'în vârf, la dulciuri', 'la pâine'], corect: 'la legume și fructe', bine: 'Corect! Merele și morcovii stau la legume și fructe.', rau: 'Merele și morcovii stau la etajul legumelor și fructelor.' }, s: { obiecte: PIRAMIDA } },
  { c: 'B', q: { text: 'Unde stă brânza?', var: ['lângă lapte și ouă', 'în vârf, cu bomboanele', 'la bază, cu orezul'], corect: 'lângă lapte și ouă', bine: 'Bravo! Brânza stă lângă lapte, carne, pește și ouă.', rau: 'Brânza se face din lapte, deci stă lângă lapte.' }, s: { obiecte: PIRAMIDA } },
  { c: 'B', poza: 'arata', t: 'Lângă piramidă punem mereu apa și mișcarea.', s: { obiecte: [...PIRAMIDA, ...LANGA] } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău! Desenează o piramidă cu patru etaje. Pune în fiecare etaj câte un aliment.', s: { obiecte: [{ k: 'triunghi', e: '🔺', x: 312, y: 150, m: 130 }, { k: 'creion', e: '🖍️', x: 470, y: 160, m: 70 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu pun pâinea jos și o bomboană mică sus!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Piramida alimentelor', randuri: ['Jos: pâine și cereale – des', 'Apoi: legume și fructe', 'Apoi: lapte, carne, pește, ouă', 'Sus: dulciuri și grăsimi – puțin'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Jos: pâine și cereale. Apoi legume și fructe. Apoi lapte, carne, pește, ouă. Sus: dulciuri.' });
  return [
    e('🔺 În vârful piramidei stau...', 'dulciurile', ['legumele', 'pâinea']),
    e('La baza piramidei stau...', 'pâinea și cerealele', ['bomboanele', 'prăjiturile']),
    e('🥕 Morcovul stă la etajul...', 'legumelor', ['dulciurilor', 'pâinii']),
    e('🧀 Brânza stă lângă...', 'lapte și ouă', ['bomboane', 'orez']),
    e('Ce mâncăm cel mai puțin?', 'dulciurile', ['fructele', 'legumele']),
    e('🍝 Pastele stau...', 'la bază', ['în vârf', 'lângă bomboane']),
    e('Piramida ne arată...', 'ce să mâncăm mai des', ['cum să zburăm', 'ce culoare are cerul']),
    e('🐟 Peștele stă lângă...', 'carne și ouă', ['bomboane', 'prăjituri']),
    e('Lângă piramidă stau apa și...', 'mișcarea', ['televizorul', 'zahărul']),
  ];
}
