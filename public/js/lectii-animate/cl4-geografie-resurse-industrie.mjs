// Geografie, clasa a IV-a: Resurse și activități industriale. Resursele naturale ale României: petrolul, gazele
// naturale (Podișul Transilvaniei), cărbunele (Valea Jiului), sarea (Slănic, Praid), lemnul pădurilor, apa, vântul.
// Energia: hidrocentralele (Porțile de Fier, Vidraru), centralele eoliene din Dobrogea, centrala nucleară de la
// Cernavodă. Industria: ramuri și orașe (Galați, Pitești, Craiova, Ploiești); grija pentru mediu. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-resurse-industrie', titlu: 'Resurse și activități industriale', icon: '🏭', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-resurse-industrie'] };
export const CAPITOLE = ['Pornim', 'Resursele naturale', 'Energia', 'Industria', 'Regula'];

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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Lumina din casă, pâinea, caietul și bicicleta tale au ceva în comun: toate au fost făcute din ce ne oferă natura. Azi aflăm ce bogății are România și ce fac oamenii cu ele.', s: { obiecte: [ob('a', '💡', '', 150, 160, 90), ob('b', '🍞', '', 312, 160, 90), ob('c', '🚲', '', 474, 160, 90)] } },
  { c: 'C', poza: 'gandeste', t: 'Bogății? Adică aur și diamante?' },

  // Resursele naturale
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu doar! Tot ce luăm din natură și folosim se numește resursă naturală. România are petrol și gaze naturale, cărbune, sare, păduri, ape bogate și vânt puternic.', s: { obiecte: [harta(RELIEF), ...RESURSE()] } },
  { c: 'B', poza: 'arata', t: 'Gazele naturale se scot mai ales din Podișul Transilvaniei. Cărbunele vine din Valea Jiului. Sare avem la Slănic și la Praid, unde sunt saline uriașe. Petrolul se scoate din mai multe zone, mai ales din sudul țării.', s: { obiecte: [harta(RELIEF), ...RESURSE(['r2', 'r3', 'r4', 'r5'])] } },
  { c: 'B', q: { text: 'De unde se scoate mai ales cărbunele?', var: ['din Valea Jiului', 'din Delta Dunării', 'din Marea Neagră'], corect: 'din Valea Jiului', bine: 'Corect! Valea Jiului este cunoscută pentru minele de cărbune.', rau: 'În Deltă și în mare nu sunt mine de cărbune. Cărbunele vine din Valea Jiului.' } },
  { c: 'B', poza: 'arata', t: 'Unele resurse se termină dacă le folosim: petrolul, gazele, cărbunele. Altele se refac: apa, vântul, lumina soarelui. Pădurile se refac doar dacă plantăm copaci în locul celor tăiați.', s: { obiecte: [et('n1', 'se termină: petrol, gaze, cărbune', 312, 110, '#fecaca', 20), et('n2', 'se refac: apa, vântul, soarele', 312, 190, '#bbf7d0', 20), et('n3', 'pădurea: dacă plantăm copaci', 312, 270, '#fde68a', 20)] } },

  // Energia
  { cap: 2, c: 'B', poza: 'arata', t: 'Curentul electric se produce în centrale. Hidrocentralele folosesc puterea apei: cea mai mare este la Porțile de Fier, pe Dunăre. Alta e la barajul Vidraru, pe Argeș.', s: { obiecte: [harta(RELIEF), ...ENERGIE(['e1', 'e2'])] } },
  { c: 'B', poza: 'arata', t: 'În Dobrogea, unde bate des vântul, sunt multe centrale eoliene, cu elice mari. La Cernavodă, lângă Dunăre, este centrala nucleară.', s: { obiecte: [harta(RELIEF), ...ENERGIE(['e3', 'e4'])] } },
  { c: 'B', q: { text: 'Ce folosește o hidrocentrală ca să producă curent?', var: ['puterea apei', 'puterea vântului', 'lumina lunii'], corect: 'puterea apei', bine: 'Bravo! Hidro înseamnă apă: hidrocentrala folosește puterea apei.', rau: 'Vântul învârte eolienele. Hidrocentrala folosește puterea apei.' } },

  // Industria
  { cap: 3, c: 'B', poza: 'arata', t: 'Industria transformă resursele în lucruri folositoare. Industria extractivă scoate resursele din pământ. Cea energetică produce curent. Cea metalurgică face oțel, iar cea a construcțiilor de mașini face mașini și utilaje.', s: { obiecte: RAMURI } },
  { c: 'B', poza: 'arata', t: 'Industria chimică prelucrează petrolul. Industria alimentară face pâine, lapte și conserve. Industria lemnului face mobilă și hârtie, iar cea textilă, haine.' },
  { c: 'B', q: { text: 'Ce industrie face pâine, lapte și conserve?', var: ['alimentară', 'metalurgică', 'textilă'], corect: 'alimentară', bine: 'Corect! Industria alimentară prelucrează hrana.', rau: 'Metalurgia face oțel, iar industria textilă face haine. Pâinea și laptele vin din industria alimentară.' }, s: { obiecte: RAMURI } },
  { c: 'B', poza: 'arata', t: 'La Galați este un mare combinat unde se face oțel. Lângă Pitești și la Craiova se fac autoturisme. La Ploiești, petrolul este prelucrat în rafinării.', s: { obiecte: [harta(RELIEF), ...INDUSTRIE()] } },
  { c: 'B', poza: 'arata', t: 'Fabricile pot murdări aerul și apa. De aceea ele trebuie să aibă filtre. Iar noi putem ajuta: economisim curentul și apa, reciclăm și plantăm copaci.', s: { obiecte: [ob('v1', '💡', 'stingem lumina', 130, 140, 80), ob('v2', '♻️', 'reciclăm', 312, 140, 80), ob('v3', '🌱', 'plantăm copaci', 494, 140, 80)] } },
  { c: 'B', q: { text: 'Cum poți ajuta tu natura?', var: ['sting lumina când ies din cameră', 'las apa să curgă', 'arunc hârtiile pe jos'], corect: 'sting lumina când ies din cameră', bine: 'Bravo! Economisind curentul, ajuți natura.', rau: 'Apa lăsată să curgă și hârtiile aruncate fac rău naturii. Ajuți dacă stingi lumina când ieși din cameră.' } },
  { c: 'C', poza: 'bucuros', t: 'Deci și eu pot ajuta, chiar de acasă!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte bogățiile României și ce facem cu ele.', s: { obiecte: [], card: { titlu: '⭐ Resurse și industrie', randuri: ['Resurse: petrol, gaze, cărbune, sare, lemn, apă, vânt.', 'Gaze: Podișul Transilvaniei. Cărbune: Valea Jiului. Sare: Slănic, Praid.', 'Energie: Porțile de Fier, Vidraru, eoliene în Dobrogea, Cernavodă.', 'Industria transformă resursele în lucruri folositoare.', 'Ocrotim mediul: economisim, reciclăm, plantăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gaze: Transilvania. Cărbune: Valea Jiului. Sare: Slănic, Praid.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('De unde se scot mai ales gazele naturale?', null, 'din Podișul Transilvaniei', ['din Delta Dunării', 'din Câmpia de Vest']),
    e('Unde sunt saline mari în România?', null, 'la Slănic și la Praid', ['la Constanța', 'la Galați']),
    e('Unde este cea mai mare hidrocentrală?', null, 'la Porțile de Fier', ['la Cernavodă', 'la Ploiești'], 'Hidrocentrala e pe Dunăre, la Porțile de Fier.'),
    e('Ce resursă se reface singură?', null, 'vântul', ['petrolul', 'cărbunele'], 'Apa, vântul și soarele se refac.'),
    e('Ce face industria metalurgică?', null, 'oțel', ['pâine', 'haine'], 'Metalurgia face oțel, de exemplu la Galați.'),
    e('Unde sunt multe centrale eoliene?', null, 'în Dobrogea', ['în Valea Jiului', 'în Munții Apuseni'], 'În Dobrogea bate des vântul.'),
  ];
}
