// Geografie, clasa a IV-a (varianta Integrală): România – limite și vecini — toată lecția, spusă concis.
// Ce știm deja: punctele cardinale și intermediare; fluviul. Poziția României: în Europa, în sud-estul Europei Centrale,
// în emisfera nordică, cam la jumătatea drumului dintre Ecuator și Polul Nord; țară carpatică, dunăreană și pontică
// (Pontul Euxin). Ce este o graniță (limită, hotar, frontieră; stâlpi de hotar, puncte de trecere a frontierei,
// polițiștii de frontieră). Felurile limitelor: naturale (Dunărea, Prutul, o parte din Tisa, țărmul Mării Negre; mai
// mult de jumătate din graniță) și pe uscat. Vecinii, ca acele ceasornicului: Ucraina (N, uscat și Tisa), Republica
// Moldova (E, Prutul), Ucraina (în dreptul Deltei, brațul Chilia), Marea Neagră (SE), Bulgaria (S, Dunărea și uscat în
// Dobrogea), Serbia (SV, Dunărea și uscat în Banat), Ungaria (V și NV, numai uscat). Punctele extreme: Horodiștea (N),
// Zimnicea (S), Beba Veche (V), Sulina (E). Exersăm: călătorii din Iași, Giurgiu, Timișoara. Capcane: Marea Neagră nu e
// țară; Ucraina vecină în două locuri; Republica Moldova ≠ regiunea Moldova; Dunărea nu e graniță în Dobrogea.
// Varianta De bază: cl4-geografie-limite-vecini. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-limite-vecini-integral', baza: 'cl4-geografie-limite-vecini', titlu: 'România: limite și vecini', icon: '🧭', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-limite-vecini'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Poziția României', 'Ce este o graniță', 'Felurile limitelor', 'Vecinii României', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const obi = (k, e, l, x, y = 150, m = 70) => ({ ...ob(k, e, l, x, y, m), cls: 'ingust' }); // etichetă lungă, pe două rânduri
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
const TISA = '<path d="M159 37 180 39 205 39" fill="none" stroke="#2563eb" stroke-width="5"/>';
const TARM = '<path d="M419 204 415 225 388 240 377 264 373 291" fill="none" stroke="#0ea5e9" stroke-width="6"/>';
// limitele pe uscat, cu roșu punctat
const USCAT = '<path d="M23 149 54 141 62 120 79 96 96 72 108 51 133 39 159 37 M205 39 222 52 247 40 272 36 290 20 M70 229 54 204 37 189 23 149 M317 269 322 276 348 288 373 291" fill="none" stroke="#dc2626" stroke-width="4" stroke-dasharray="8 6"/>';
const APE = PRUT + TISA + TARM;
const hartaV = (corp = '') => harta(corp, '#fef3c7');
const ROU = tara('ro', 'ROMÂNIA', 312, 170, '#ffffff', 22);
const LEG = [et('l1', 'albastru: pe apă   roșu punctat: pe uscat', 312, 345, '#ffffff', 14)];
const PLECARI = [...oras('iasi', 'Iași', 331, 86), ...oras('tim', 'Timișoara', 63, 171), ...oras('giu', 'Giurgiu', 262, 290)];
const EXTREME = [...oras('xn', 'Horodiștea (N)', 290, 20, '📍', 18), ...oras('xs', 'Zimnicea (S)', 237, 296, '📍', 18), ...oras('xv', 'Beba Veche (V)', 23, 149, '📍', 18), ...oras('xe', 'Sulina (E)', 418, 201, '📍', 18)];
const ROZA = [ob('r0', '🧭', '', 312, 172, 90), et('rn', 'N', 312, 55, '#bfdbfe', 26), et('rs', 'S', 312, 295, '#bfdbfe', 26), et('re', 'E', 452, 172, '#bfdbfe', 26), et('rv', 'V', 172, 172, '#bfdbfe', 26), et('rne', 'NE', 412, 85, '#f8fafc', 18), et('rse', 'SE', 412, 262, '#f8fafc', 18), et('rsv', 'SV', 212, 262, '#f8fafc', 18), et('rnv', 'NV', 212, 85, '#f8fafc', 18)];
// globul: Ecuatorul, Polul Nord și, la jumătatea drumului dintre ele, locul României (desen 300 × 300)
const GLOB = { k: 'glob', img: svg(`<circle cx="150" cy="150" r="130" fill="#7dd3fc" stroke="#fef3c7" stroke-width="4"/><line x1="20" y1="150" x2="280" y2="150" stroke="#fde68a" stroke-width="4"/><path d="M58 58 Q150 78 242 58" fill="none" stroke="#fca5a5" stroke-width="4" stroke-dasharray="8 6"/><circle cx="150" cy="20" r="7" fill="#ffffff"/><circle cx="175" cy="66" r="10" fill="#dc2626"/>`, 300, 300), x: 220, y: 175, m: 280, h: 280 };
const GLOB_ET = [et('gp', 'Polul Nord', 470, 50, '#ffffff', 17), et('gr', '🔴 România: la jumătatea drumului', 470, 115, '#fde68a', 15), et('ge', 'Ecuatorul', 470, 180, '#fde68a', 17), et('gx', 'Europa, sud-estul Europei Centrale', 470, 270, '#bbf7d0', 14)];
const TREI = [obi('c1', '⛰️', 'Carpații: țară carpatică', 120, 120), obi('c2', '🌊', 'Dunărea: țară dunăreană', 312, 120), obi('c3', '🏖️', 'Marea Neagră: țară pontică', 504, 120), et('c4', 'Pontul Euxin: numele vechi al Mării Negre', 312, 290, '#bfdbfe', 18)];
const GRANITA = [et('n0', 'limită = graniță = hotar = frontieră', 312, 60, '#fde68a', 21), obi('n1', '🪧', 'stâlpi de hotar, pe uscat', 140, 170), obi('n2', '🛂', 'puncte de trecere a frontierei', 312, 170), obi('n3', '👮', 'polițiști de frontieră', 484, 170)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi. Azi călătorim pe hartă de-a lungul granițelor României. Aflăm unde se află țara noastră, pe unde trece granița și care sunt țările vecine.', s: { obiecte: [hartaV(), ROU] } },
  { c: 'C', poza: 'gandeste', t: 'Vara trecută am fost în Bulgaria, la mare. Am trecut peste un pod foarte lung, peste Dunăre!' },
  { c: 'B', poza: 'bucuros', t: 'Atunci ai trecut chiar peste o graniță! Hai să le cunoaștem pe toate.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne amintim punctele cardinale: pe hartă, nordul e sus, sudul jos, estul în dreapta, iar vestul în stânga. Între ele sunt nord-estul, sud-estul, sud-vestul și nord-vestul.', s: { obiecte: ROZA } },
  { c: 'B', q: { text: 'Pe hartă, ce parte se află în stânga?', var: ['vestul', 'estul', 'nordul'], corect: 'vestul', bine: 'Corect! Vestul e în stânga, iar estul în dreapta.', rau: 'Estul e în dreapta, iar nordul sus. În stânga hărții e vestul.' }, s: { obiecte: cu(ROZA, 'rv', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai știm că un fluviu este o apă curgătoare foarte mare, care se varsă direct în mare. Cel mai mare fluviu care trece prin țara noastră este Dunărea.', s: { obiecte: [hartaV(), ROU, tara('du', 'Dunărea', 300, 318, '#bfdbfe', 16)] } },

  // Poziția României
  { cap: 2, c: 'B', poza: 'arata', t: 'România se află în Europa, în partea de sud-est a Europei Centrale. Este în emisfera nordică, cam la jumătatea drumului dintre Ecuator și Polul Nord.', s: { obiecte: [GLOB, ...GLOB_ET] } },
  { c: 'B', poza: 'arata', t: 'Trei mari elemente naturale arată locul țării noastre: Munții Carpați, în mijloc, fluviul Dunărea, în sud, și Marea Neagră, în sud-est. De aceea spunem că România este o țară carpatică, dunăreană și pontică.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Pontică? Ce înseamnă cuvântul ăsta?' },
  { c: 'B', poza: 'arata', t: 'Pontul Euxin este numele vechi al Mării Negre, din vremea grecilor din Antichitate. Pontică înseamnă că România are ieșire la Marea Neagră.', s: { obiecte: cu(TREI, 'c4', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce continent se află România?', var: ['Europa', 'Asia', 'Africa'], corect: 'Europa', bine: 'Bravo! În partea de sud-est a Europei Centrale.', rau: 'România se află în Europa, în partea de sud-est a Europei Centrale.' }, s: { obiecte: [GLOB, ...GLOB_ET] } },
  { c: 'B', q: { text: 'Ce înseamnă că România este o țară pontică?', var: ['are ieșire la Marea Neagră', 'are mulți munți', 'are multe poduri'], corect: 'are ieșire la Marea Neagră', bine: 'Corect! Pontul Euxin era numele vechi al Mării Negre.', rau: 'Carpatică vine de la munți. Pontică vine de la Pontul Euxin, numele vechi al Mării Negre.' }, s: { obiecte: TREI } },

  // Ce este o graniță
  { cap: 3, c: 'B', poza: 'arata', t: 'Linia care desparte teritoriul unei țări de țările vecine se numește limită, graniță, hotar sau frontieră. Toate aceste cuvinte înseamnă același lucru.', s: { obiecte: [hartaV(APE + USCAT), ROU] } },
  { c: 'C', poza: 'gandeste', t: 'Adică în jurul țării e un gard mare?' },
  { c: 'B', poza: 'arata', t: 'De obicei, nu. Granița e o linie stabilită prin înțelegeri între țări. Pe uscat e marcată cu stâlpi de hotar. Oamenii trec granița prin punctele de trecere a frontierei, unde lucrează polițiștii de frontieră.', s: { obiecte: GRANITA } },
  { c: 'B', q: { text: 'Cum se mai numește limita unei țări?', var: ['graniță', 'capitală', 'județ'], corect: 'graniță', bine: 'Corect! Limita, granița, hotarul și frontiera înseamnă același lucru.', rau: 'Capitala e orașul principal, iar județul e o parte a țării. Limita se mai numește graniță, hotar sau frontieră.' }, s: { obiecte: GRANITA } },

  // Felurile limitelor
  { cap: 4, c: 'B', poza: 'arata', t: 'Unele limite sunt naturale: urmează un râu, un fluviu sau țărmul mării. Altele trec pe uscat și sunt stabilite de oameni. Pe harta noastră, limitele pe apă sunt albastre, iar cele pe uscat, roșii și punctate.', s: { obiecte: [hartaV(APE + USCAT), ROU, ...LEG] } },
  { c: 'B', poza: 'arata', t: 'Limitele naturale ale României sunt: fluviul Dunărea, în sud; râul Prut, în est; o parte din râul Tisa, în nord; și țărmul Mării Negre, în sud-est. Mai mult de jumătate din granița țării trece pe ape.', s: { obiecte: [hartaV(APE), ROU, tara('pr', 'Prut', 485, 150, '#bfdbfe', 14), tara('ti', 'Tisa', 274, 52, '#bfdbfe', 13), tara('du', 'Dunărea', 300, 318, '#bfdbfe', 14), tara('mn', 'Marea Neagră', 558, 300, '#7dd3fc', 15)] } },
  { c: 'B', q: { text: 'Ce fel de limită este râul Prut?', var: ['o limită naturală', 'o limită pe uscat', 'o limită pe mare'], corect: 'o limită naturală', bine: 'Bravo! Granița urmează cursul râului Prut.', rau: 'Prutul este un râu, iar granița urmează cursul lui. Este o limită naturală.' }, s: { obiecte: [hartaV(PRUT), ROU] } },
  { c: 'B', q: { text: 'Cum este marcată granița pe uscat?', var: ['cu stâlpi de hotar', 'cu valuri', 'cu poduri'], corect: 'cu stâlpi de hotar', bine: 'Corect! Pe uscat, granița e arătată de stâlpi de hotar.', rau: 'Valurile sunt pe mare, iar podurile trec peste ape. Pe uscat, granița e marcată cu stâlpi de hotar.' }, s: { obiecte: [hartaV(USCAT), ROU, ...LEG] } },

  // Vecinii României
  { cap: 5, c: 'B', poza: 'arata', t: 'România are cinci țări vecine. Le citim pe hartă ca acele ceasornicului, pornind de sus. La nord este Ucraina. Aici granița trece mai ales pe uscat și, pe o porțiune, pe râul Tisa.', s: { obiecte: [hartaV(APE + USCAT), ROU, ...cu(VECINI, 'ua', { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'La est este Republica Moldova. Toată granița cu ea urmează râul Prut. Mai jos, în dreptul Deltei Dunării, este din nou Ucraina, iar granița urmează brațul Chilia al Dunării.', s: { obiecte: [hartaV(APE + USCAT), ROU, ...cu(VECINI, ['md', 'ua2'], { lumina: true })] } },
  { c: 'B', q: { text: 'Ce râu desparte România de Republica Moldova?', var: ['Prutul', 'Oltul', 'Mureșul'], corect: 'Prutul', bine: 'Bravo! Prutul curge la granița de est.', rau: 'Oltul și Mureșul curg prin interiorul țării. La granița cu Republica Moldova curge Prutul.' }, s: { obiecte: [hartaV(PRUT), ROU, ...cu(VECINI, 'md', { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'La sud-est, România nu are o țară vecină, ci Marea Neagră. La sud este Bulgaria. Granița cu ea urmează mai întâi Dunărea, iar în Dobrogea trece pe uscat, până la mare.', s: { obiecte: [hartaV(APE + USCAT), ROU, ...cu(VECINI, ['mn', 'bg'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'La sud-vest este Serbia. Și aici granița trece pe Dunăre, prin Defileul Dunării, iar în Banat, pe uscat. La vest și la nord-vest este Ungaria, cu o graniță numai pe uscat.', s: { obiecte: [hartaV(APE + USCAT), ROU, ...cu(VECINI, ['rs', 'hu'], { lumina: true })] } },
  { c: 'B', q: { text: 'Câte țări vecine are România?', var: ['cinci', 'șase', 'patru'], corect: 'cinci', bine: 'Bravo! Ucraina, Republica Moldova, Bulgaria, Serbia și Ungaria. Marea Neagră nu e o țară.', rau: 'Numărăm țările: Ucraina, Republica Moldova, Bulgaria, Serbia, Ungaria. Sunt cinci. Marea Neagră nu se numără.' }, s: { obiecte: [hartaV(APE), ROU, ...VECINI] } },
  { c: 'B', q: { text: 'Cu ce țară are România o graniță numai pe uscat?', var: ['cu Ungaria', 'cu Republica Moldova', 'cu Bulgaria'], corect: 'cu Ungaria', bine: 'Corect! Granița cu Ungaria e toată pe uscat.', rau: 'Cu Republica Moldova granița e pe Prut, iar cu Bulgaria, mai ales pe Dunăre. Cu Ungaria e numai pe uscat.' }, s: { obiecte: [hartaV(APE + USCAT), ROU, ...cu(VECINI, 'hu', { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Acum punctele cele mai îndepărtate ale țării. Cel mai la nord e satul Horodiștea. Cel mai la sud, orașul Zimnicea, pe Dunăre. Cel mai la vest, satul Beba Veche. Cel mai la est, orașul Sulina, unde Dunărea se varsă în mare.', s: { obiecte: [hartaV(), ...EXTREME] } },
  { c: 'B', q: { text: 'Care oraș se află cel mai la est în România?', var: ['Sulina', 'Zimnicea', 'Beba Veche'], corect: 'Sulina', bine: 'Bravo! Sulina e la vărsarea Dunării în Marea Neagră.', rau: 'Zimnicea e cel mai la sud, iar Beba Veche cel mai la vest. Cel mai la est e Sulina, lângă mare.' }, s: { obiecte: [hartaV(), ...EXTREME] } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Exersăm cu trei călătorii închipuite. Pornim din Iași, din Giurgiu și din Timișoara. Ce țară vecină e cea mai apropiată de fiecare oraș?', s: { obiecte: [hartaV(APE), ROU, ...VECINI, ...PLECARI] } },
  { c: 'B', q: { text: 'Din Iași mergi spre est și treci Prutul. În ce țară ajungi?', var: ['Republica Moldova', 'Ungaria', 'Serbia'], corect: 'Republica Moldova', bine: 'Bravo! Dincolo de Prut, la est, este Republica Moldova.', rau: 'Iașiul e aproape de Prut, în est. Dincolo de Prut este Republica Moldova.' } },
  { c: 'B', q: { text: 'Din Giurgiu treci podul peste Dunăre. În ce țară ajungi?', var: ['Bulgaria', 'Ucraina', 'Ungaria'], corect: 'Bulgaria', bine: 'Corect! Giurgiu e pe Dunăre, iar pe malul celălalt e Bulgaria.', rau: 'Giurgiu e în sud, pe malul Dunării. Dincolo de fluviu, la sud, este Bulgaria.' } },
  { c: 'B', q: { text: 'Din Timișoara, ce țări vecine sunt cele mai apropiate?', var: ['Ungaria și Serbia', 'Ucraina și Republica Moldova', 'Bulgaria și Ucraina'], corect: 'Ungaria și Serbia', bine: 'Bravo! Timișoara e în vest, aproape de Ungaria și de Serbia.', rau: 'Timișoara e în vestul țării, în Banat. Cele mai apropiate țări vecine sunt Ungaria și Serbia.' } },
  { c: 'C', poza: 'bucuros', t: 'Am făcut tot ocolul: Ucraina, Republica Moldova, iar Ucraina, Marea Neagră, Bulgaria, Serbia și Ungaria!' },
  { c: 'B', q: { text: 'Mergi ca acele ceasornicului. Ce vecin urmează după Bulgaria?', var: ['Serbia', 'Ucraina', 'Republica Moldova'], corect: 'Serbia', bine: 'Corect! După Bulgaria, la sud, vine Serbia, la sud-vest.', rau: 'Ordinea este: Ucraina, Republica Moldova, Ucraina, Marea Neagră, Bulgaria, Serbia, Ungaria. După Bulgaria vine Serbia.' }, s: { obiecte: [hartaV(APE), ROU, ...cu(VECINI, ['bg', 'rs'], { lumina: true })] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: Marea Neagră este o limită, dar nu e o țară vecină. De aceea spunem că România are cinci vecini și, la sud-est, Marea Neagră.', s: { obiecte: [hartaV(TARM), ROU, ...cu(VECINI, 'mn', { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Ucraina ne este vecină în două locuri, la nord și la est, în dreptul Deltei. Între ele se află Republica Moldova.', s: { obiecte: [hartaV(PRUT), ROU, ...cu(VECINI, ['ua', 'ua2'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Republica Moldova este o țară vecină, dincolo de Prut. Moldova, fără cuvântul republica, este o regiune istorică a României, cu orașe ca Iași și Suceava.', s: { obiecte: [hartaV(PRUT), ...cu(VECINI, 'md', { lumina: true }), tara('mo', 'regiunea Moldova', P(315, 120).x, P(315, 120).y, '#ffffff', 13)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci regiunea Moldova e la noi, în România, iar Republica Moldova e o altă țară.' },
  { c: 'B', q: { text: 'Iașiul se află:', var: ['în regiunea Moldova, în România', 'în Republica Moldova', 'în Ucraina'], corect: 'în regiunea Moldova, în România', bine: 'Corect! Iașiul e în România, în regiunea istorică Moldova, aproape de Prut.', rau: 'Iașiul e la vest de Prut, deci în România, în regiunea istorică Moldova.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: Dunărea nu e graniță peste tot pe unde curge. Lângă Dobrogea, ea curge prin interiorul țării, iar granița cu Bulgaria trece acolo pe uscat.', s: { obiecte: [hartaV(USCAT), ROU, ...cu(VECINI, 'bg', { lumina: true }), tara('dob', 'Dobrogea', P(345, 240).x, P(345, 240).y, '#ffffff', 13)] } },
  { c: 'B', q: { text: 'Care afirmație este adevărată?', var: ['Ucraina ne e vecină la nord și la est', 'Marea Neagră este o țară vecină', 'Granița cu Ungaria trece pe Dunăre'], corect: 'Ucraina ne e vecină la nord și la est', bine: 'Bravo! Ai ocolit toate capcanele.', rau: 'Marea Neagră nu e o țară, iar granița cu Ungaria e pe uscat. Adevărat este că Ucraina ne e vecină la nord și la est.' } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre limitele și vecinii României.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['România: în Europa, în sud-estul Europei Centrale; țară carpatică, dunăreană și pontică.', 'Limită = graniță = hotar = frontieră; pe uscat, stâlpi de hotar.', 'Limite naturale: Dunărea, Prutul, o parte din Tisa, țărmul Mării Negre.', 'Nord: Ucraina. Est: Republica Moldova, apoi Ucraina, în dreptul Deltei.', 'Sud-est: Marea Neagră. Sud: Bulgaria. Sud-vest: Serbia. Vest: Ungaria.', 'Republica Moldova (țară) nu e regiunea Moldova din România.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['graniță, hotar, frontieră: limita unei țări', 'limită naturală: pe un râu, un fluviu sau pe țărm', 'stâlp de hotar: semnul graniței pe uscat', 'pontic: legat de Marea Neagră (Pontul Euxin)', 'vecin: țară cu care avem graniță comună'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'România se află în Europa, în sud-estul Europei Centrale, cam la jumătatea drumului dintre Ecuator și Polul Nord.',
    'România este țară carpatică, dunăreană și pontică (de la Pontul Euxin, numele vechi al Mării Negre).',
    'Limita (granița, hotarul, frontiera) desparte o țară de vecinii ei. Pe uscat e marcată cu stâlpi de hotar.',
    'Limite naturale: Dunărea (S), Prutul (E), o parte din Tisa (N), țărmul Mării Negre (SE).',
    'Vecinii: Ucraina (N și în dreptul Deltei), Republica Moldova (E), Bulgaria (S), Serbia (SV), Ungaria (V și NV). La SE: Marea Neagră.',
    'Cu Ungaria, granița este numai pe uscat. Cu Republica Moldova, numai pe Prut.',
    'Punctele extreme: Horodiștea (N), Zimnicea (S), Beba Veche (V), Sulina (E).',
  ],
  cuvinte: [
    { cuvant: 'graniță (hotar, frontieră)', sens: 'linia care desparte o țară de țările vecine' },
    { cuvant: 'limită naturală', sens: 'graniță care urmează un râu, un fluviu sau țărmul mării' },
    { cuvant: 'stâlp de hotar', sens: 'semn care arată granița pe uscat' },
    { cuvant: 'pontic', sens: 'legat de Marea Neagră (Pontul Euxin)' },
  ],
  intrebari: [
    { q: 'Care sunt țările vecine ale României?', r: 'Ucraina, Republica Moldova, Bulgaria, Serbia și Ungaria.' },
    { q: 'Ce ape formează granițe naturale ale României?', r: 'Dunărea, Prutul, o parte din Tisa și țărmul Mării Negre.' },
    { q: 'Cu ce țară are România graniță numai pe uscat?', r: 'Cu Ungaria.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'N: Ucraina; E: Republica Moldova; S: Bulgaria; SV: Serbia; V: Ungaria; SE: Marea Neagră.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce țară vecină se află la sud?', null, 'Bulgaria', ['Ucraina', 'Ungaria']),
    e('Ce mare se află la sud-estul României?', null, 'Marea Neagră', ['Marea Roșie', 'Marea Albă']),
    e('Ce râu formează granița cu Republica Moldova?', null, 'Prutul', ['Siretul', 'Jiul']),
    e('Cum se mai numește granița?', null, 'hotar', ['capitală', 'reședință'], 'Limită, graniță, hotar, frontieră: toate înseamnă același lucru.'),
    // mediu
    e('Ce țară vecină se află la vest de România?', null, 'Ungaria', ['Bulgaria', 'Republica Moldova']),
    e('Cu ce țări se învecinează România pe Dunăre?', null, 'Serbia, Bulgaria și Ucraina', ['Ungaria și Serbia', 'doar Republica Moldova'], 'Dunărea desparte România de Serbia, de Bulgaria și, la vărsare, de Ucraina.'),
    e('Granița cu Ungaria este:', null, 'numai pe uscat', ['pe Dunăre', 'pe mare'], 'Cu Ungaria, România are numai graniță pe uscat.'),
    e('Ucraina se învecinează cu România:', null, 'la nord și la est', ['doar la sud', 'doar la vest']),
    e('Pontică înseamnă că România:', null, 'are ieșire la Marea Neagră', ['are munți înalți', 'are multe râuri'], 'Pontul Euxin era numele vechi al Mării Negre.'),
    e('Care localitate este cea mai la sud din România?', null, 'Zimnicea', ['Horodiștea', 'Sulina'], 'Zimnicea e pe Dunăre, în sud.'),
    // de gândire
    e('Suceava este în regiunea Moldova. Atunci Suceava este:', null, 'în România', ['în Republica Moldova', 'în Ucraina'], 'Regiunea istorică Moldova face parte din România.'),
    e('Câte țări vecine are România, dacă nu numărăm marea?', null, 'cinci', ['șase', 'patru'], 'Ucraina, Republica Moldova, Bulgaria, Serbia, Ungaria.'),
    e('În Dobrogea, granița cu Bulgaria trece:', null, 'pe uscat', ['pe Dunăre', 'pe Prut'], 'Lângă Dobrogea, Dunărea curge prin interiorul țării.'),
    e('Mergi ca acele ceasornicului, de la Republica Moldova. Ce întâlnești după Ucraina din dreptul Deltei?', null, 'Marea Neagră', ['Ungaria', 'Serbia'], 'Ordinea: Ucraina, Republica Moldova, Ucraina, Marea Neagră, Bulgaria, Serbia, Ungaria.'),
  ];
}
