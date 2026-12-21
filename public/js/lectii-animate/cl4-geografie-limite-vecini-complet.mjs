// Geografie, clasa a IV-a (varianta Completă): România – limite și vecini, pe larg. Limita (granița, hotarul) și
// stâlpii de hotar; limite naturale (Prutul cu Republica Moldova, Dunărea cu Serbia, Bulgaria și, în Deltă, cu Ucraina,
// Marea Neagră) și limite pe uscat (cu Ungaria, cu Ucraina în nord, cu Serbia în Banat, cu Bulgaria în Dobrogea);
// cei cinci vecini și Marea Neagră, citiți ca acele ceasornicului; exersăm: ce țară întâlnim plecând dintr-un oraș
// (Iași, Timișoara, Giurgiu); capcane: Marea Neagră nu e o țară, Ucraina e vecină în două părți, Republica Moldova nu e
// regiunea Moldova; aplicăm: o călătorie imaginară în jurul granițelor. Varianta De bază: cl4-geografie-limite-vecini.
// Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-limite-vecini-complet', baza: 'cl4-geografie-limite-vecini', titlu: 'România: limite și vecini', icon: '🧭', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-limite-vecini'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// România, schematic (desen 440 × 305; pe tablă, colțul din stânga sus e la 92, 30): conturul, Dunărea, Marea Neagră
const RO = 'M133 39 159 37 180 39 205 39 222 52 247 40 272 36 290 20 314 45 331 72 352 99 356 126 352 156 356 188 377 201 398 191 419 204 415 225 388 240 377 264 373 291 348 288 322 276 317 269 285 279 264 291 238 299 209 293 180 291 150 285 133 277 124 263 123 238 112 233 96 243 70 229 54 204 37 189 23 149 54 141 62 120 79 96 96 72 108 51Z';
const MAREA = '<path d="M375 305 L440 305 L440 150 L410 200 L419 204 L415 225 L388 240 L377 264 L373 291Z" fill="#7dd3fc"/>';
const DUNAREA = '<path d="M70 227 96 240 112 233 123 238 124 263 135 277 175 289 216 292 237 296 262 283 290 271 317 269 349 256 346 235 346 200 350 190 367 200 381 205 M381 205 398 192 418 201 M381 205 417 207 M381 205 398 219 415 225" fill="none" stroke="#2563eb" stroke-width="5" stroke-linejoin="round"/>';
const harta = (corp = '', fond = '#bbf7d0') => ({ k: 'harta', img: svg(`${MAREA}<path d="${RO}" fill="${fond}" stroke="#fef3c7" stroke-width="3"/>${corp}${DUNAREA}`, 440, 305), x: 312, y: 182, m: 440, h: 305 });
const P = (x, y) => ({ x: 92 + x, y: 30 + y }); // un punct de pe desen, mutat pe tablă
// un oraș: semnul pe hartă și, sub el, numele într-o etichetă
const oras = (k, l, x, y, e = '🔴', m = 14, lum = false) => [{ k, e, m, ...P(x, y), lumina: lum }, { k: `${k}-n`, w: l, box: true, bg: lum ? '#fde68a' : '#ffffff', m: 12, x: P(x, y).x, y: P(x, y).y + m / 2 + 11 }];
const tara = (k, w, x, y, bg = '#fde68a', m = 16) => ({ k, w, box: true, bg, m, x, y });
const VECINI = [
  tara('ua', 'UCRAINA', 250, 22, '#fde68a'), tara('ua2', 'UCRAINA', 568, 205, '#fde68a'), tara('md', 'REPUBLICA MOLDOVA', 528, 92, '#fbcfe8', 14),
  tara('bg', 'BULGARIA', 230, 345, '#bbf7d0'), tara('rs', 'SERBIA', 110, 300, '#fecaca'), tara('hu', 'UNGARIA', 82, 115, '#bfdbfe'), tara('mn', 'Marea Neagră', 558, 300, '#7dd3fc', 15),
];
const PRUT = '<path d="M290 20 314 45 331 72 352 99 356 126 352 156 356 188" fill="none" stroke="#2563eb" stroke-width="5" stroke-linejoin="round"/>';
const TARM = '<path d="M419 204 415 225 388 240 377 264 373 291" fill="none" stroke="#0ea5e9" stroke-width="6"/>';
// limitele pe uscat, cu roșu punctat
const USCAT = '<path d="M23 149 54 141 62 120 79 96 96 72 108 51 133 39 159 37 180 39 205 39 222 52 247 40 272 36 290 20 M70 229 54 204 37 189 23 149 M317 269 322 276 348 288 373 291" fill="none" stroke="#dc2626" stroke-width="4" stroke-dasharray="8 6"/>';
const hartaV = (corp = '') => harta(corp, '#fef3c7');
const ROU = tara('ro', 'ROMÂNIA', 312, 170, '#ffffff', 22);
const LEG = [et('l1', '━ albastru: limită naturală', 312, 345, '#bfdbfe', 15)];
const PLECARI = [...oras('iasi', 'Iași', 331, 86), ...oras('tim', 'Timișoara', 63, 171), ...oras('giu', 'Giurgiu', 262, 290)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Azi pornim într-o călătorie de-a lungul granițelor României. Aflăm pe unde trece hotarul și ce țări vecine întâlnim.', s: { obiecte: [hartaV(), ROU] } },
  { c: 'C', poza: 'gandeste', t: 'Vara trecută am fost în Bulgaria, la mare. Am trecut peste un pod foarte lung, peste Dunăre!' },
  { c: 'B', poza: 'arata', t: 'Atunci ai trecut chiar peste o graniță naturală! Hai să vedem toate granițele țării noastre, una câte una.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Linia care desparte teritoriul unei țări de țările vecine se numește limită, graniță sau hotar. Pe uscat, ea e marcată cu stâlpi de hotar, iar oamenii o trec prin puncte de trecere a frontierei.', s: { obiecte: [hartaV(), ROU] } },
  { c: 'B', poza: 'arata', t: 'Limitele naturale urmează un râu, un fluviu sau țărmul mării. Celelalte sunt pe uscat, stabilite de oameni prin înțelegeri între țări. Pe harta noastră, limitele pe uscat sunt punctate cu roșu.', s: { obiecte: [hartaV(PRUT + TARM + USCAT), ROU, ...LEG] } },
  { c: 'B', q: { text: 'Cum sunt marcate limitele pe uscat?', var: ['cu stâlpi de hotar', 'cu râuri', 'cu valuri'], corect: 'cu stâlpi de hotar', bine: 'Corect! Pe uscat, granița e arătată de stâlpi de hotar.', rau: 'Râurile și marea sunt limite naturale. Pe uscat, oamenii pun stâlpi de hotar.' } },
  { c: 'B', poza: 'arata', t: 'Acum vecinii. Pornim de sus și mergem ca acele ceasornicului. La nord, Ucraina. La est, Republica Moldova, dincolo de Prut. Apoi, din nou Ucraina, în dreptul Deltei Dunării.', s: { obiecte: [hartaV(PRUT + TARM), ROU, ...cu(VECINI, ['ua', 'md', 'ua2'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Mergem mai departe: la sud-est, Marea Neagră. La sud, Bulgaria, dincolo de Dunăre și, în Dobrogea, pe uscat. La sud-vest, Serbia. La vest și la nord-vest, Ungaria.', s: { obiecte: [hartaV(PRUT + TARM), ROU, ...cu(VECINI, ['mn', 'bg', 'rs', 'hu'], { lumina: true })] } },
  { c: 'B', q: { text: 'Câte țări vecine are România?', var: [5, 6, 4], corect: 5, bine: 'Bravo! Ucraina, Republica Moldova, Bulgaria, Serbia și Ungaria. Marea Neagră nu e o țară.', rau: 'Numărăm țările: Ucraina, Republica Moldova, Bulgaria, Serbia, Ungaria. Sunt cinci. Marea Neagră nu se numără.' }, s: { obiecte: [hartaV(PRUT + TARM), ROU, ...VECINI] } },
  { c: 'B', poza: 'arata', t: 'Dunărea formează granița cu Serbia, cu Bulgaria și, la vărsare, prin brațul Chilia, cu Ucraina. Prutul formează granița cu Republica Moldova. Iar țărmul Mării Negre e limita de la sud-est.', s: { obiecte: [hartaV(PRUT + TARM), ROU, ...VECINI, ...LEG] } },
  { c: 'B', q: { text: 'Cu ce vecin are România o graniță numai pe uscat?', var: ['cu Ungaria', 'cu Republica Moldova', 'cu Serbia'], corect: 'cu Ungaria', bine: 'Corect! Granița cu Ungaria e toată pe uscat.', rau: 'Cu Republica Moldova granița e pe Prut, iar cu Serbia, parțial pe Dunăre. Cu Ungaria granița e numai pe uscat.' }, s: { obiecte: [hartaV(PRUT + TARM + USCAT), ROU, ...cu(VECINI, 'hu', { lumina: true })] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Exersăm cu trei călătorii. Pornim din Iași, din Timișoara și din Giurgiu. Ce țară vecină e cea mai apropiată de fiecare oraș?', s: { obiecte: [hartaV(PRUT), ROU, ...VECINI, ...PLECARI] } },
  { c: 'B', q: { text: 'Din Iași mergi spre est și treci Prutul. În ce țară ajungi?', var: ['Republica Moldova', 'Ungaria', 'Serbia'], corect: 'Republica Moldova', bine: 'Bravo! Dincolo de Prut, la est, este Republica Moldova.', rau: 'Iașiul e aproape de Prut, în est. Dincolo de Prut este Republica Moldova.' } },
  { c: 'B', q: { text: 'Din Giurgiu treci podul peste Dunăre. În ce țară ajungi?', var: ['Bulgaria', 'Ucraina', 'Ungaria'], corect: 'Bulgaria', bine: 'Corect! Giurgiu e pe Dunăre, iar pe malul celălalt e Bulgaria.', rau: 'Giurgiu e în sud, pe malul Dunării. Dincolo de fluviu, la sud, este Bulgaria.' } },
  { c: 'B', q: { text: 'Din Timișoara, în ce țări vecine poți ajunge cel mai repede?', var: ['Ungaria și Serbia', 'Ucraina și Republica Moldova', 'Bulgaria și Ucraina'], corect: 'Ungaria și Serbia', bine: 'Bravo! Timișoara e în vest, aproape de Ungaria și de Serbia.', rau: 'Timișoara e în vestul țării, în Banat. Cele mai apropiate țări vecine sunt Ungaria și Serbia.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Marea Neagră e o limită, dar nu e o țară vecină. De aceea spunem că România are cinci vecini și, la sud-est, Marea Neagră.', s: { obiecte: [hartaV(TARM), ROU, ...cu(VECINI, 'mn', { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Ucraina ne e vecină în două locuri: la nord, deasupra Maramureșului și a Bucovinei, și la est, în dreptul Deltei Dunării. Între ele se află Republica Moldova.', s: { obiecte: [hartaV(PRUT), ROU, ...cu(VECINI, ['ua', 'ua2'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Republica Moldova este o țară vecină, dincolo de Prut. Moldova, fără cuvântul republica, este o regiune istorică a României, cu orașe ca Iași și Suceava. Numele seamănă, dar sunt locuri diferite.', s: { obiecte: [hartaV(PRUT), ROU, ...cu(VECINI, 'md', { lumina: true }), tara('mo', 'regiunea Moldova', P(315, 120).x, P(315, 120).y, '#ffffff', 13)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci regiunea Moldova e la noi, în România, iar Republica Moldova e o altă țară, dincolo de Prut.' },
  { c: 'B', q: { text: 'Iașiul se află:', var: ['în regiunea Moldova, în România', 'în Republica Moldova', 'în Ucraina'], corect: 'în regiunea Moldova, în România', bine: 'Corect! Iașiul e în România, în regiunea istorică Moldova, aproape de Prut.', rau: 'Iașiul e la vest de Prut, deci în România, în regiunea istorică Moldova.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum fă o călătorie imaginară în jurul țării, {nume}. Pornești din Maramureș și mergi pe lângă graniță, ca acele ceasornicului. La fiecare vecin, spui ce limită treci: pe uscat, pe un râu sau pe mare.', s: { obiecte: [hartaV(PRUT + TARM + USCAT), ROU, ...VECINI] } },
  { c: 'B', q: { text: 'După Republica Moldova și Ucraina din dreptul Deltei, ce întâlnești la sud-est?', var: ['Marea Neagră', 'Ungaria', 'Serbia'], corect: 'Marea Neagră', bine: 'Bravo! După Deltă urmează țărmul Mării Negre.', rau: 'Mergând ca acele ceasornicului, după Delta Dunării ajungi la țărmul Mării Negre, la sud-est.' } },
  { c: 'B', q: { text: 'Ultimul vecin, înainte să te întorci în Maramureș, este:', var: ['Ungaria', 'Bulgaria', 'Republica Moldova'], corect: 'Ungaria', bine: 'Corect! Ungaria e la vest și la nord-vest, chiar înainte de Maramureș.', rau: 'Ordinea e: Ucraina, Republica Moldova, Ucraina, Marea Neagră, Bulgaria, Serbia, Ungaria. Ultimul vecin e Ungaria.' } },
  { c: 'C', poza: 'bucuros', t: 'Am făcut tot ocolul: Ucraina, Republica Moldova, iar Ucraina, Marea Neagră, Bulgaria, Serbia, Ungaria!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte limitele și vecinii României.', s: { obiecte: [], card: { titlu: '⭐ Limitele și vecinii României', randuri: ['N: Ucraina. E: Republica Moldova. S: Bulgaria. SV: Serbia. V, NV: Ungaria.', 'SE: Marea Neagră; în dreptul Deltei, din nou Ucraina.', 'Limite naturale: Prutul, Dunărea, țărmul Mării Negre.', 'Limite pe uscat: marcate cu stâlpi de hotar.', 'Republica Moldova (țară) ≠ Moldova (regiune a României).'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'N: Ucraina; E: Republica Moldova; S: Bulgaria; SV: Serbia; V: Ungaria; SE: Marea Neagră.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce țară vecină se află la sud?', null, 'Bulgaria', ['Ucraina', 'Ungaria']),
    b('Ce mare se află la sud-estul României?', null, 'Marea Neagră', ['Marea Roșie', 'Marea Albă']),
    b('Ce râu formează granița cu Republica Moldova?', null, 'Prutul', ['Siretul', 'Jiul']),
    // mediu
    e('Cu ce țări vecine se învecinează România pe Dunăre?', null, 'Serbia, Bulgaria și Ucraina', ['Ungaria și Serbia', 'doar Republica Moldova'], 'Dunărea desparte România de Serbia, de Bulgaria și, la vărsare, de Ucraina.'),
    e('Granița cu Ungaria este:', null, 'pe uscat', ['pe Dunăre', 'pe mare'], 'Cu Ungaria, România are numai graniță pe uscat.'),
    e('Ucraina se învecinează cu România:', null, 'la nord și la est', ['doar la sud', 'doar la vest']),
    // de gândire
    e('Suceava e în regiunea Moldova. Atunci Suceava este:', null, 'în România', ['în Republica Moldova', 'în Ucraina'], 'Regiunea istorică Moldova face parte din România.'),
    e('Câte vecine are România, dacă nu numărăm marea?', null, '5 țări', ['6 țări', '4 țări'], 'Ucraina, Republica Moldova, Bulgaria, Serbia, Ungaria.'),
  ];
}
