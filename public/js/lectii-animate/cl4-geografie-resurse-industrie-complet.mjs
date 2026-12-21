// Geografie, clasa a IV-a (varianta Completă): Resurse și activități industriale, pe larg. Resursele naturale ale
// României și unde se găsesc (gaze: Podișul Transilvaniei; cărbune: Valea Jiului; sare: Slănic, Praid; petrol; lemn;
// apă; vânt); resurse care se termină și resurse care se refac. Energia: Porțile de Fier, Vidraru, eolienele din
// Dobrogea, Cernavodă. Ramurile industriei și orașele lor (Galați, Pitești, Craiova, Ploiești). Exersăm: de la resursă
// la produs. Capcane: benzina nu se scoate din pământ; pădurea nu e fără sfârșit; Cernavodă nu e hidrocentrală.
// Aplicăm: resursele și fabricile din jurul meu, grija pentru mediu. Varianta De bază: cl4-geografie-resurse-industrie.
// Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-resurse-industrie-complet', baza: 'cl4-geografie-resurse-industrie', titlu: 'Resurse și activități industriale', icon: '🏭', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-resurse-industrie'] };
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
// harta fizică, schematic: câmpiile verzi, dealurile și podișurile galbene, Carpații maro, Delta Dunării
const CARP = 'M180 42 230 78 259 126 276 168 255 189 222 189 180 189 138 198 108 216 96 219 M96 219 117 180 121 138 138 105';
const DEAL = 'M163 48 201 60 264 72 293 120 301 168 285 207 222 216 163 222 125 234 87 198 91 144 104 96 121 72Z';
const RELIEF = `<defs><clipPath id="ro"><path d="${RO}"/></clipPath></defs><g clip-path="url(#ro)"><rect width="440" height="305" fill="#86efac"/><path d="${DEAL}" fill="#fde68a"/><path d="M296 48 330 75 352 100 356 150 346 185 305 182 292 120Z" fill="#fde68a"/><ellipse cx="362" cy="248" rx="28" ry="30" fill="#fde68a"/><path d="${CARP}" fill="none" stroke="#b45309" stroke-width="26" stroke-linejoin="round" stroke-linecap="round"/><path d="M383 197 L420 190 L420 228 L392 222Z" fill="#5eead4"/></g>`;
// resursele, pe hartă
const RESURSE = (lum = []) => [
  ...oras('r1', 'petrol', 240, 236, '🛢️', 20, lum.includes('r1')), ...oras('r2', 'gaze naturale', 185, 150, '🔥', 20, lum.includes('r2')),
  ...oras('r3', 'cărbune', 150, 192, '⚫', 18, lum.includes('r3')), ...oras('r4', 'sare: Slănic', 268, 196, '🧂', 20, lum.includes('r4')),
  ...oras('r5', 'sare: Praid', 240, 112, '🧂', 20, lum.includes('r5')), ...oras('r6', 'lemn', 272, 76, '🌲', 20, lum.includes('r6')),
];
// centralele care produc energie electrică
const ENERGIE = (lum = []) => [
  ...oras('e1', 'Porțile de Fier', 118, 236, '💧', 20, lum.includes('e1')), ...oras('e2', 'Vidraru', 206, 192, '💧', 20, lum.includes('e2')),
  ...oras('e3', 'eoliene', 395, 212, '🌬️', 20, lum.includes('e3')), ...oras('e4', 'Cernavodă', 349, 256, '⚛️', 20, lum.includes('e4')),
];
// orașe cu industrie
const INDUSTRIE = (lum = []) => [
  ...oras('i1', 'Galați', 350, 190, '🏭', 20, lum.includes('i1')), ...oras('i2', 'Pitești', 205, 224, '🚗', 20, lum.includes('i2')),
  ...oras('i3', 'Craiova', 160, 257, '🚗', 20, lum.includes('i3')), ...oras('i4', 'Ploiești', 272, 212, '🛢️', 20, lum.includes('i4')),
];
const RAMURI = [ob('m1', '⛏️', 'extractivă', 110, 100, 60), ob('m2', '⚡', 'energetică', 250, 100, 60), ob('m3', '🔩', 'metalurgică', 390, 100, 60), ob('m4', '🚗', 'construcții de mașini', 530, 100, 60), ob('m5', '🧪', 'chimică', 110, 240, 60), ob('m6', '🍞', 'alimentară', 250, 240, 60), ob('m7', '🪑', 'a lemnului', 390, 240, 60), ob('m8', '👕', 'textilă', 530, 240, 60)];
const DRUM = (a, an, b, bn, c, cn) => [ob('x1', a, an, 110, 140, 80), et('x2', '→', 211, 140, '#ffffff', 28), ob('x3', b, bn, 312, 140, 80), et('x4', '→', 413, 140, '#ffffff', 28), ob('x5', c, cn, 514, 140, 80)];
const TERMINA = [et('n1', 'se termină: petrol, gaze, cărbune, sare', 312, 110, '#fecaca', 20), et('n2', 'se refac: apa, vântul, soarele', 312, 190, '#bbf7d0', 20), et('n3', 'pădurea: dacă plantăm copaci', 312, 270, '#fde68a', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Lumina din casă, pâinea, caietul și bicicleta tale au ceva în comun: toate au fost făcute din ce ne oferă natura. Azi pornim pe urmele lor.', s: { obiecte: [ob('a', '💡', '', 150, 160, 90), ob('b', '🍞', '', 312, 160, 90), ob('c', '🚲', '', 474, 160, 90)] } },
  { c: 'C', poza: 'gandeste', t: 'Caietul meu vine din natură? Dar e făcut într-o fabrică!' },
  { c: 'B', poza: 'arata', t: 'Și da, și nu! Hârtia se face în fabrică, dar din lemnul copacilor. Hai să vedem de unde pornește totul.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Tot ce luăm din natură și folosim se numește resursă naturală. România are petrol și gaze naturale, cărbune, sare, păduri, ape bogate și vânt puternic.', s: { obiecte: [harta(RELIEF), ...RESURSE()] } },
  { c: 'B', poza: 'arata', t: 'Gazele naturale se scot mai ales din Podișul Transilvaniei. Cărbunele vine din Valea Jiului și din Oltenia. Sare avem la Slănic și la Praid, unde sunt saline uriașe, pe care le poți și vizita.', s: { obiecte: [harta(RELIEF), ...RESURSE(['r2', 'r3', 'r4', 'r5'])] } },
  { c: 'B', poza: 'arata', t: 'Petrolul se scoate din mai multe zone, mai ales din sudul țării. Lemnul vine din pădurile Carpaților.', s: { obiecte: [harta(RELIEF), ...RESURSE(['r1', 'r6'])] } },
  { c: 'B', q: { text: 'De unde se scot mai ales gazele naturale?', var: ['din Podișul Transilvaniei', 'din Delta Dunării', 'din Câmpia de Vest'], corect: 'din Podișul Transilvaniei', bine: 'Corect! Podișul Transilvaniei are gaze naturale.', rau: 'Privește harta: flacăra e în mijlocul țării, în Podișul Transilvaniei.' }, s: { obiecte: [harta(RELIEF), ...RESURSE(['r2'])] } },
  { c: 'B', poza: 'arata', t: 'Unele resurse se termină dacă le folosim: petrolul, gazele, cărbunele, sarea. Altele se refac: apa, vântul, lumina soarelui. Pădurile se refac doar dacă plantăm copaci în locul celor tăiați.', s: { obiecte: TERMINA } },
  { c: 'B', q: { text: 'Care resursă se termină dacă o folosim mult?', var: ['cărbunele', 'vântul', 'lumina soarelui'], corect: 'cărbunele', bine: 'Bravo! Cărbunele se formează în milioane de ani, așa că pentru noi se termină.', rau: 'Vântul și soarele se refac mereu. Cărbunele se termină.' } },
  { c: 'B', poza: 'arata', t: 'Curentul electric se produce în centrale. Hidrocentralele folosesc puterea apei: cea mai mare este la Porțile de Fier, pe Dunăre. Alta e la barajul Vidraru, pe Argeș.', s: { obiecte: [harta(RELIEF), ...ENERGIE(['e1', 'e2'])] } },
  { c: 'B', poza: 'arata', t: 'În Dobrogea, unde bate des vântul, sunt multe centrale eoliene. La Cernavodă este centrala nucleară. Există și centrale care ard cărbune sau gaze, iar pe unele acoperișuri sunt panouri solare.', s: { obiecte: [harta(RELIEF), ...ENERGIE(['e3', 'e4'])] } },
  { c: 'B', q: { text: 'De ce sunt multe centrale eoliene în Dobrogea?', var: ['acolo bate des vântul', 'acolo sunt munți înalți', 'acolo sunt mine de cărbune'], corect: 'acolo bate des vântul', bine: 'Corect! Eolienele au nevoie de vânt.', rau: 'Dobrogea nu are munți înalți sau mine de cărbune. Acolo bate des vântul.' } },
  { c: 'B', poza: 'arata', t: 'Industria transformă resursele în lucruri folositoare. Are multe ramuri: extractivă, energetică, metalurgică, a construcțiilor de mașini, chimică, alimentară, a lemnului și textilă.', s: { obiecte: RAMURI } },
  { c: 'B', poza: 'arata', t: 'La Galați este un mare combinat unde se face oțel. Lângă Pitești și la Craiova se fac autoturisme. La Ploiești, petrolul este prelucrat în rafinării. Fabrici de pâine, de lapte sau de mobilă sunt în multe orașe.', s: { obiecte: [harta(RELIEF), ...INDUSTRIE()] } },
  { c: 'B', q: { text: 'În ce oraș este un mare combinat unde se face oțel?', var: ['Galați', 'Constanța', 'Iași'], corect: 'Galați', bine: 'Bravo! La Galați, pe Dunăre, se face oțel.', rau: 'Privește harta: fabrica de oțel e la Galați, pe Dunăre.' }, s: { obiecte: [harta(RELIEF), ...INDUSTRIE(['i1'])] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum urmărim drumul de la resursă la produs. Lemnul din pădure ajunge la fabrică și devine mobilă sau hârtie, deci caietul tău.', s: { obiecte: DRUM('🌲', 'lemn', '🏭', 'fabrica', '📓', 'caiet, mobilă') } },
  { c: 'B', q: { text: 'Grâul ajunge la moară și la brutărie. Ce produs iese?', var: ['pâinea', 'oțelul', 'benzina'], corect: 'pâinea', bine: 'Corect! Asta face industria alimentară.', rau: 'Oțelul vine din metal, benzina din petrol. Din grâu se face pâinea.' }, s: { obiecte: DRUM('🌾', 'grâu', '🏭', 'moara, brutăria', '🍞', '?') } },
  { c: 'B', q: { text: 'Petrolul ajunge la rafinărie. Ce produs iese?', var: ['benzina', 'pâinea', 'hârtia'], corect: 'benzina', bine: 'Bravo! Din petrol se fac benzina și multe alte produse.', rau: 'Pâinea vine din grâu, hârtia din lemn. Din petrol se face benzina.' }, s: { obiecte: DRUM('🛢️', 'petrol', '🏭', 'rafinăria', '⛽', '?') } },
  { c: 'C', poza: 'bucuros', t: 'Iar din oțel se fac mașini, la Pitești sau la Craiova!' },
  { c: 'B', poza: 'arata', t: 'Exact! Uneori produsul unei fabrici devine materia primă a alteia.', s: { obiecte: DRUM('🔩', 'oțel', '🏭', 'fabrica de mașini', '🚗', 'autoturisme') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: benzina nu se scoate din pământ. Din pământ se scoate petrolul, iar benzina se face din el, în rafinărie.', s: { obiecte: DRUM('🛢️', 'petrol: din pământ', '🏭', 'rafinăria', '⛽', 'benzina: în fabrică') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: pădurea pare fără sfârșit, dar nu este. Dacă tăiem copaci și nu plantăm alții, pădurea dispare. Ea se reface doar cu grija noastră.', s: { obiecte: TERMINA } },
  { c: 'B', q: { text: 'Pădurea se reface dacă:', var: ['plantăm copaci în locul celor tăiați', 'tăiem cât mai mulți copaci', 'nu facem nimic'], corect: 'plantăm copaci în locul celor tăiați', bine: 'Corect! Fără copaci noi, pădurea dispare.', rau: 'Pădurea se reface doar dacă plantăm copaci în locul celor tăiați.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Cernavodă este lângă Dunăre, dar nu e o hidrocentrală. Este centrala nucleară. Hidrocentralele sunt la Porțile de Fier și la Vidraru.', s: { obiecte: [harta(RELIEF), ...ENERGIE(['e4'])] } },
  { c: 'B', q: { text: 'Ce fel de centrală este la Cernavodă?', var: ['nucleară', 'hidrocentrală', 'eoliană'], corect: 'nucleară', bine: 'Bravo! La Cernavodă este centrala nucleară.', rau: 'Hidrocentralele sunt la Porțile de Fier și la Vidraru. La Cernavodă este centrala nucleară.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Fabricile pot murdări aerul și apa. De aceea trebuie să aibă filtre. Iar tu poți ajuta: economisești curentul și apa, reciclezi și plantezi copaci.', s: { obiecte: [ob('v1', '💡', 'stingem lumina', 130, 140, 80), ob('v2', '♻️', 'reciclăm', 312, 140, 80), ob('v3', '🌱', 'plantăm copaci', 494, 140, 80)] } },
  { c: 'B', poza: 'arata', t: 'Acum gândește-te la locul tău, {nume}. Ce resurse sunt prin preajmă: păduri, ape, sare, câmpuri? Ce fabrici sunt în orașul tău sau în cel mai apropiat? Ce produc ele?', s: { obiecte: [ob('p1', '🌲', 'resurse din jur', 180, 140, 90), ob('p2', '🏭', 'fabrici din jur', 444, 140, 90)] } },
  { c: 'C', poza: 'bucuros', t: 'Lângă noi e o fabrică de lapte și una de mobilă. Deci la noi sunt industria alimentară și industria lemnului!' },
  { c: 'B', q: { text: 'Un oraș vrea curent dintr-o resursă care nu se termină. Ce poate alege?', var: ['centrale eoliene', 'mai mult cărbune', 'mai mult petrol'], corect: 'centrale eoliene', bine: 'Corect! Vântul se reface mereu.', rau: 'Cărbunele și petrolul se termină. Vântul se reface, deci centralele eoliene sunt alegerea bună.' } },
  { c: 'B', q: { text: 'Ce faci cu caietele vechi, ca să ocrotești pădurile?', var: ['le duc la reciclat', 'le arunc în râu', 'le ard în curte'], corect: 'le duc la reciclat', bine: 'Bravo! Din hârtia reciclată se face hârtie nouă, și se taie mai puțini copaci.', rau: 'Aruncate sau arse, ele murdăresc natura. Le ducem la reciclat.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte bogățiile României și ce facem cu ele.', s: { obiecte: [], card: { titlu: '⭐ Resurse și industrie', randuri: ['Gaze: Podișul Transilvaniei. Cărbune: Valea Jiului. Sare: Slănic, Praid.', 'Se termină: petrol, gaze, cărbune. Se refac: apa, vântul, soarele.', 'Energie: Porțile de Fier, Vidraru, eoliene în Dobrogea, Cernavodă.', 'Industria: resursă → fabrică → produs (oțel la Galați).', 'Ocrotim mediul: economisim, reciclăm, plantăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gaze: Transilvania. Cărbune: Valea Jiului. Sare: Slănic, Praid.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('De unde vine mai ales cărbunele?', null, 'din Valea Jiului', ['din Delta Dunării', 'din Marea Neagră']),
    b('Ce folosește o hidrocentrală?', null, 'puterea apei', ['puterea vântului', 'cărbunele'], 'Hidro înseamnă apă.'),
    b('Ce face industria textilă?', null, 'haine', ['oțel', 'pâine'], 'Industria textilă face țesături și haine.'),
    // mediu
    e('Unde sunt saline mari?', null, 'la Slănic și la Praid', ['la Galați', 'la Pitești']),
    e('Unde se prelucrează petrolul în rafinării?', null, 'la Ploiești', ['la Praid', 'în Delta Dunării'], 'Ploiești are rafinării.'),
    e('Ce resursă se reface singură?', null, 'apa', ['petrolul', 'gazele naturale'], 'Apa, vântul și soarele se refac.'),
    // de gândire
    e('Din ce resursă se face hârtia caietului?', null, 'din lemn', ['din sare', 'din petrol'], 'Lemnul din pădure ajunge la fabrica de hârtie.'),
    e('Ce se scoate din pământ: benzina sau petrolul?', null, 'petrolul', ['benzina', 'amândouă'], 'Benzina se face din petrol, în rafinărie.'),
  ];
}
