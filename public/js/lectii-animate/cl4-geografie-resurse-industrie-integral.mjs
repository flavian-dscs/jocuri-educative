// Geografie, clasa a IV-a (varianta Integrală): Resurse și activități industriale — toată lecția de la școală, spusă concis.
// Ce știm deja: activitățile economice; treptele de relief. Resursele naturale: ce sunt; din subsol și de la suprafață;
// resurse care se termină și resurse care se refac. Bogățiile subsolului: petrol (Subcarpați, Câmpia Română, sub Marea
// Neagră), gaze naturale (Podișul Transilvaniei), cărbune (huila din Valea Jiului, lignitul din Oltenia), minereuri (aur și
// argint în Apuseni și la Baia Mare, fier în Poiana Ruscă), sare (Slănic, Praid, Turda, Târgu Ocna), piatră, ape minerale.
// Bogățiile de la suprafață: păduri, ape, soluri, pășuni, vânt, soare. Energia: termocentrale (Rovinari, Turceni),
// hidrocentrale (Porțile de Fier, Vidraru, Bicaz), centrala nucleară de la Cernavodă, eoliene în Dobrogea, panouri solare.
// Industria: materie primă, produs; ramurile ei și orașele (Galați, Pitești, Craiova, Ploiești, Constanța). Exersăm,
// capcane, grija pentru mediu. Varianta De bază: cl4-geografie-resurse-industrie. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-resurse-industrie-integral', baza: 'cl4-geografie-resurse-industrie', titlu: 'Resurse și activități industriale', icon: '🏭', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-resurse-industrie'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce sunt resursele naturale', 'Bogățiile din subsol', 'Bogățiile de la suprafață', 'Energia electrică', 'Industria și ramurile ei', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// România, schematic (desen 440 × 305; pe tablă, colțul din stânga sus e la 92, 30): conturul, Dunărea, Marea Neagră
const RO = 'M133 39 159 37 180 39 205 39 222 52 247 40 272 36 290 20 314 45 331 72 352 99 356 126 352 156 356 188 377 201 398 191 419 204 415 225 388 240 377 264 373 291 348 288 322 276 317 269 285 279 264 291 238 299 209 293 180 291 150 285 133 277 124 263 123 238 112 233 96 243 70 229 54 204 37 189 23 149 54 141 62 120 79 96 96 72 108 51Z';
const MAREA = '<path d="M375 305 L440 305 L440 150 L410 200 L419 204 L415 225 L388 240 L377 264 L373 291Z" fill="#7dd3fc"/>';
const DUNAREA = '<path d="M70 227 96 240 112 233 123 238 124 263 135 277 175 289 216 292 237 296 262 283 290 271 317 269 349 256 346 235 346 200 350 190 367 200 381 205 M381 205 398 192 418 201 M381 205 417 207 M381 205 398 219 415 225" fill="none" stroke="#2563eb" stroke-width="5" stroke-linejoin="round"/>';
const harta = (corp = '', fond = '#bbf7d0') => ({ k: 'harta', img: svg(`${MAREA}<path d="${RO}" fill="${fond}" stroke="#fef3c7" stroke-width="3"/>${corp}${DUNAREA}`, 440, 305), x: 312, y: 182, m: 440, h: 305 });
const P = (x, y) => ({ x: 92 + x, y: 30 + y }); // un punct de pe desen, mutat pe tablă
// un loc: semnul pe hartă și, sub el, numele într-o etichetă
const loc = (k, l, x, y, e = '🔴', m = 20, lum = false) => [{ k, e, m, ...P(x, y), lumina: lum }, { k: `${k}-n`, w: l, box: true, bg: lum ? '#fde68a' : '#ffffff', m: 12, x: P(x, y).x, y: P(x, y).y + m / 2 + 11 }];
// harta fizică, schematic: câmpiile verzi, dealurile și podișurile galbene, Carpații maro, Delta Dunării
const CARP = 'M180 42 230 78 259 126 276 168 255 189 222 189 180 189 138 198 108 216 96 219 M96 219 117 180 121 138 138 105';
const DEAL = 'M163 48 201 60 264 72 293 120 301 168 285 207 222 216 163 222 125 234 87 198 91 144 104 96 121 72Z';
const RELIEF = `<defs><clipPath id="ro"><path d="${RO}"/></clipPath></defs><g clip-path="url(#ro)"><rect width="440" height="305" fill="#86efac"/><path d="${DEAL}" fill="#fde68a"/><path d="M296 48 330 75 352 100 356 150 346 185 305 182 292 120Z" fill="#fde68a"/><ellipse cx="362" cy="248" rx="28" ry="30" fill="#fde68a"/><path d="${CARP}" fill="none" stroke="#b45309" stroke-width="26" stroke-linejoin="round" stroke-linecap="round"/><path d="M383 197 L420 190 L420 228 L392 222Z" fill="#5eead4"/></g>`;
const H = harta(RELIEF);

// hărțile lecției (fiecare cu puține semne, ca să nu se suprapună etichetele)
const COMBUSTIBILI = (lum = []) => [H, ...loc('r1', 'petrol', 240, 236, '🛢️', 20, lum.includes('r1')), ...loc('r2', 'gaze naturale', 190, 150, '🔥', 20, lum.includes('r2')), ...loc('r3', 'huilă', 150, 192, '⚫', 18, lum.includes('r3')), ...loc('r4', 'lignit', 125, 228, '⚫', 18, lum.includes('r4'))];
const METALE = [H, ...loc('m1', 'Baia Mare: aur, argint', 162, 56, '🟡', 20), ...loc('m2', 'Apuseni: aur, argint', 140, 132, '🟡', 20), ...loc('m3', 'Poiana Ruscă: fier', 112, 182, '🔩', 20)];
const SARE = [H, ...loc('s1', 'Turda', 171, 121, '🧂'), ...loc('s2', 'Praid', 227, 123, '🧂'), ...loc('s3', 'Târgu Ocna', 290, 139, '🧂'), ...loc('s4', 'Slănic', 268, 196, '🧂')];
const TERMO = [H, ...loc('t1', 'Rovinari, Turceni', 145, 222, '🏭', 22, true)];
const HIDRO = [H, ...loc('h1', 'Porțile de Fier', 118, 236, '💧', 22, true), ...loc('h2', 'Vidraru', 206, 192, '💧', 20), ...loc('h3', 'Bicaz', 267, 101, '💧', 20)];
const ALTE_CENTRALE = [H, ...loc('n1', 'Cernavodă', 349, 256, '⚛️', 22, true), ...loc('n2', 'eoliene', 398, 228, '🌬️', 22), ...loc('n3', 'panouri solare', 250, 262, '☀️', 20)];
const ORASE = (lum = []) => [H, ...loc('i1', 'Galați', 350, 190, '🔩', 20, lum.includes('i1')), ...loc('i2', 'Pitești', 205, 224, '🚗', 20, lum.includes('i2')), ...loc('i3', 'Craiova', 160, 257, '🚗', 20, lum.includes('i3')), ...loc('i4', 'Ploiești', 272, 212, '🛢️', 20, lum.includes('i4')), ...loc('i5', 'Constanța', 372, 262, '🚢', 20, lum.includes('i5'))];

const START = [ob('a', '💡', '', 130, 150, 80), ob('b', '🍞', '', 250, 150, 80), ob('c', '📓', '', 374, 150, 80), ob('d', '🚲', '', 494, 150, 80), et('e', 'Resurse și activități industriale', 312, 290, '#fde68a', 24)];
const ACTIV = [ob('a1', '🌾', 'agricultura', 70, 120, 58), ob('a2', '🏭', 'industria', 190, 120, 58), ob('a3', '🚚', 'transporturile', 312, 120, 58), ob('a4', '🛒', 'comerțul', 434, 120, 58), ob('a5', '🧳', 'turismul', 554, 120, 58), et('a6', 'activitățile economice: oamenii produc, transportă, vând', 312, 270, '#fef3c7', 17)];
const DEF = [et('d1', 'RESURSĂ NATURALĂ', 312, 70, '#fde68a', 28), et('d2', 'tot ce luăm din natură și folosim', 312, 140, '#fffbea', 21), ob('d3', '⛏️', 'din subsol', 200, 250, 70), ob('d4', '🌲', 'de la suprafață', 424, 250, 70)];
const LOCURI = [
  et('l1', '⛏️ în SUBSOL (sub pământ)', 160, 50, '#fed7aa', 18), et('l2', '🌲 la SUPRAFAȚĂ', 464, 50, '#bbf7d0', 18),
  et('l3', 'petrol, gaze naturale', 160, 110, '#fffbea', 16), et('l4', 'păduri, ape', 464, 110, '#fffbea', 16),
  et('l5', 'cărbune, minereuri', 160, 160, '#fffbea', 16), et('l6', 'soluri, pășuni', 464, 160, '#fffbea', 16),
  et('l7', 'sare, piatră', 160, 210, '#fffbea', 16), et('l8', 'vânt, lumina soarelui', 464, 210, '#fffbea', 16),
  et('l9', 'le scoatem cu mine, cariere, sonde', 312, 290, '#f8fafc', 17),
];
const TERMINA = [et('n1', '❌ se termină: petrol, gaze, cărbune, minereuri, sare', 312, 90, '#fecaca', 18), et('n2', '♻️ se refac: apa, vântul, lumina soarelui', 312, 170, '#bbf7d0', 19), et('n3', '🌲 pădurea: se reface doar dacă plantăm', 312, 250, '#fde68a', 19)];
const ALTE = [ob('p1', '🪨', 'piatră pentru construcții', 130, 130, 70), ob('p2', '🏛️', 'marmură', 312, 130, 70), ob('p3', '💧', 'ape minerale: Borsec', 494, 130, 70), et('p4', 'apele minerale izvorăsc mai ales în Carpații Orientali', 312, 280, '#bfdbfe', 17)];
const PADURE = [ob('f1', '🪵', 'lemn', 110, 120, 66), ob('f2', '🪑', 'mobilă', 250, 120, 66), ob('f3', '📓', 'hârtie', 380, 120, 66), ob('f4', '🍄', 'ciuperci, fructe', 520, 120, 66), et('f5', 'pădurile curăță aerul și țin solul pe loc', 312, 270, '#bbf7d0', 19)];
const SUPRAFATA = [ob('w1', '💧', 'apă de băut', 90, 110, 58), ob('w2', '🐟', 'pește', 210, 110, 58), ob('w3', '⚡', 'energie', 330, 110, 58), ob('w4', '🌾', 'soluri fertile', 450, 110, 58), ob('w5', '🐑', 'pășuni', 560, 110, 58), et('w6', 'apele: râuri, lacuri, Dunărea, Marea Neagră', 312, 250, '#bfdbfe', 18), et('w7', 'solurile cele mai bune: în câmpii', 312, 305, '#fef3c7', 18)];
const RAMURI = [ob('m1', '⛏️', 'extractivă', 90, 90, 52), ob('m2', '⚡', 'energetică', 210, 90, 52), ob('m3', '🔩', 'metalurgică', 330, 90, 52), ob('m4', '🚗', 'de mașini', 450, 90, 52), ob('m5', '🧪', 'chimică', 560, 90, 52), ob('m6', '🧱', 'materiale de construcții', 130, 230, 52), ob('m7', '🪑', 'a lemnului', 250, 230, 52), ob('m8', '👕', 'textilă', 374, 230, 52), ob('m9', '🍞', 'alimentară', 494, 230, 52)].map((o) => (o.l && o.l.length > 11 ? { ...o, cls: 'ingust' } : o));
const DRUM = (a, an, b, bn, c, cn) => [ob('x1', a, an, 110, 140, 80), et('x2', '→', 211, 140, '#ffffff', 28), ob('x3', b, bn, 312, 140, 80), et('x4', '→', 413, 140, '#ffffff', 28), ob('x5', c, cn, 514, 140, 80)];
const MATERIE = [...DRUM('🌲', 'lemn', '🏭', 'fabrica de mobilă', '🪑', 'mobilă'), et('y1', 'materia primă', 110, 270, '#fed7aa', 17), et('y2', 'fabrica', 312, 270, '#fef3c7', 17), et('y3', 'produsul', 514, 270, '#bbf7d0', 17)];
const MEDIU = [ob('v1', '🏭', 'filtre la fabrici', 110, 130, 70), ob('v2', '💡', 'economisim curentul', 250, 130, 70), ob('v3', '♻️', 'reciclăm', 380, 130, 70), ob('v4', '🌱', 'plantăm copaci', 520, 130, 70), et('v5', 'fabricile și minele pot murdări aerul, apa, solul', 312, 280, '#fecaca', 18)].map((o) => (o.l && o.l.length > 11 ? { ...o, cls: 'ingust' } : o));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Lumina din casă, pâinea, caietul și bicicleta ta au ceva în comun: toate pornesc de la bogății ale naturii. Azi învățăm toată lecția despre resursele României și despre industrie.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Bogății? Adică aur și diamante?' },
  { c: 'B', poza: 'bucuros', t: 'Și aur, dar mai ales lucruri de care avem nevoie în fiecare zi. Hai să pornim!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Oamenii muncesc ca să trăiască: cultivă pământul, fac lucruri în fabrici, transportă mărfuri, vând și cumpără, primesc turiști. Acestea se numesc activități economice. Azi învățăm despre industrie.', s: { obiecte: ACTIV } },
  { c: 'B', poza: 'arata', t: 'Știi deja relieful României: munții maro, dealurile și podișurile galbene, câmpiile verzi. Fiecare treaptă de relief are alte bogății, ascunse în pământ sau la vedere.', s: { obiecte: [H] } },
  { c: 'B', q: { text: 'Cum se numesc activitățile prin care oamenii produc, transportă și vând lucruri?', var: ['activități economice', 'activități sportive', 'jocuri'], corect: 'activități economice', bine: 'Corect! Industria este una dintre activitățile economice.', rau: 'Sportul și jocurile sunt pentru plăcere. Când oamenii produc și vând, vorbim de activități economice.' }, s: { obiecte: cu(ACTIV, 'a2', { lumina: true }) } },

  // Ce sunt resursele naturale
  { cap: 2, c: 'B', poza: 'arata', t: 'Tot ce luăm din natură și folosim se numește resursă naturală. După locul în care se află, resursele sunt de două feluri.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Unele sunt în subsol, adică sub pământ: petrolul, gazele naturale, cărbunele, minereurile, sarea, piatra. Le scoatem cu mine, cariere și sonde. Altele sunt la suprafață: pădurile, apele, solurile, pășunile, vântul și lumina soarelui.', s: { obiecte: LOCURI } },
  { c: 'B', q: { text: 'Unde se află cărbunele și petrolul?', var: ['în subsol, sub pământ', 'la suprafață, ca pădurile', 'în aer, ca vântul'], corect: 'în subsol, sub pământ', bine: 'Bravo! De aceea se sapă mine și se forează sonde.', rau: 'Pădurile sunt la suprafață, vântul e în aer. Cărbunele și petrolul sunt în subsol.' }, s: { obiecte: cu(LOCURI, ['l3', 'l5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Resursele se mai împart și altfel. Unele se termină dacă le folosim, pentru că s-au format în milioane de ani: petrolul, gazele, cărbunele, minereurile, sarea. Altele se refac mereu: apa, vântul, lumina soarelui.', s: { obiecte: TERMINA } },
  { c: 'C', poza: 'gandeste', t: 'Și pădurile? Copacii cresc la loc.' },
  { c: 'B', poza: 'arata', t: 'Da, dar foarte încet. Pădurea se reface doar dacă plantăm copaci în locul celor tăiați și o îngrijim.', s: { obiecte: cu(TERMINA, 'n3', { lumina: true }) } },
  { c: 'B', q: { text: 'Care resursă se reface mereu?', var: ['vântul', 'petrolul', 'cărbunele'], corect: 'vântul', bine: 'Corect! Vântul, apa și lumina soarelui nu se termină.', rau: 'Petrolul și cărbunele s-au format în milioane de ani și se termină. Vântul se reface mereu.' }, s: { obiecte: TERMINA } },

  // Bogățiile din subsol
  { cap: 3, c: 'B', poza: 'arata', t: 'Petrolul se scoate cu ajutorul sondelor, mai ales din Subcarpați și din Câmpia Română, dar și de sub fundul Mării Negre. Gazele naturale, numite și gaz metan, se scot mai ales din Podișul Transilvaniei.', s: { obiecte: COMBUSTIBILI(['r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Cărbunele se scoate din mine. Huila, un cărbune de calitate bună, vine din Valea Jiului, din Depresiunea Petroșani. Lignitul, un cărbune mai sărac, se scoate în Oltenia, mai ales din cariere deschise.', s: { obiecte: COMBUSTIBILI(['r3', 'r4']) } },
  { c: 'B', q: { text: 'De unde se scot mai ales gazele naturale?', var: ['din Podișul Transilvaniei', 'din Delta Dunării', 'din Munții Apuseni'], corect: 'din Podișul Transilvaniei', bine: 'Corect! Flacăra de pe hartă e în mijlocul țării, în Podișul Transilvaniei.', rau: 'Privește harta: gazele naturale se scot mai ales din Podișul Transilvaniei.' }, s: { obiecte: COMBUSTIBILI(['r2']) } },
  { c: 'B', poza: 'arata', t: 'Minereurile sunt roci din care se scot metale. Din Munții Apuseni și din zona orașului Baia Mare s-au scos aur și argint încă din vechime. Din Munții Poiana Ruscă s-a scos minereu de fier.', s: { obiecte: METALE } },
  { c: 'B', poza: 'arata', t: 'Sarea este o bogăție veche a țării. Avem saline uriașe la Slănic, la Praid, la Turda și la Târgu Ocna. Unele pot fi vizitate, iar aerul lor face bine celor care tușesc des.', s: { obiecte: SARE } },
  { c: 'B', poza: 'arata', t: 'Din subsol mai luăm piatră pentru construcții și marmură. Tot de acolo izvorăsc apele minerale, mai ales în Carpații Orientali, ca la Borsec.', s: { obiecte: ALTE } },
  { c: 'B', q: { text: 'Unde sunt saline mari în România?', var: ['la Slănic și la Praid', 'la Constanța și la Galați', 'în Delta Dunării'], corect: 'la Slănic și la Praid', bine: 'Bravo! Și la Turda și Târgu Ocna sunt saline.', rau: 'Constanța și Galați sunt porturi. Saline mari sunt la Slănic, Praid, Turda și Târgu Ocna.' }, s: { obiecte: SARE } },
  { c: 'B', q: { text: 'Ce metale prețioase se scot din Munții Apuseni?', var: ['aur și argint', 'cărbune și petrol', 'sare și marmură'], corect: 'aur și argint', bine: 'Corect! Aurul din Apuseni este cunoscut de foarte mult timp.', rau: 'Cărbunele, petrolul și sarea nu sunt metale. Din Apuseni se scot aur și argint.' }, s: { obiecte: METALE } },

  // Bogățiile de la suprafață
  { cap: 4, c: 'B', poza: 'arata', t: 'Pădurile acoperă mai ales munții și dealurile. Ele ne dau lemn pentru mobilă, hârtie și construcții, dar și ciuperci și fructe de pădure. Pădurile curăță aerul și țin solul pe loc, să nu alunece.', s: { obiecte: PADURE } },
  { c: 'B', poza: 'arata', t: 'Râurile, lacurile, Dunărea și Marea Neagră ne dau apă de băut, apă pentru câmpuri și fabrici, pește și energie. Solurile fertile din câmpii sunt bogăția agriculturii, iar pășunile de la munte și deal hrănesc animalele.', s: { obiecte: SUPRAFATA } },
  { c: 'B', q: { text: 'Ce resursă ne dau mai ales pădurile?', var: ['lemn', 'sare', 'petrol'], corect: 'lemn', bine: 'Corect! Din lemn se fac mobilă, hârtie și case.', rau: 'Sarea și petrolul sunt în subsol. Pădurile ne dau lemn.' }, s: { obiecte: PADURE } },
  { c: 'B', q: { text: 'Care resursă se află la suprafață, nu în subsol?', var: ['solul fertil', 'huila', 'gazele naturale'], corect: 'solul fertil', bine: 'Bravo! Solul e stratul de deasupra, în care cresc plantele.', rau: 'Huila și gazele sunt adânc, în subsol. Solul fertil e la suprafață.' }, s: { obiecte: SUPRAFATA } },

  // Energia electrică
  { cap: 5, c: 'B', poza: 'arata', t: 'Curentul electric se produce în centrale electrice. Termocentralele ard cărbune sau gaze. Cele mari din Oltenia, de la Rovinari și Turceni, folosesc lignitul scos chiar din apropiere.', s: { obiecte: TERMO } },
  { c: 'B', poza: 'arata', t: 'Hidrocentralele folosesc puterea apei care cade de la un baraj. Cea mai mare este la Porțile de Fier, pe Dunăre. Altele sunt la Vidraru, pe Argeș, și la Bicaz, pe Bistrița.', s: { obiecte: HIDRO } },
  { c: 'B', poza: 'arata', t: 'La Cernavodă, lângă Dunăre, este centrala nucleară. În Dobrogea, unde bate des vântul, sunt multe centrale eoliene, cu elice uriașe. Iar panourile solare transformă lumina soarelui în curent.', s: { obiecte: ALTE_CENTRALE } },
  { c: 'C', poza: 'gandeste', t: 'Și care centrală e cea mai bună?' },
  { c: 'B', poza: 'arata', t: 'Cele care folosesc apa, vântul și soarele nu își termină resursa și murdăresc mai puțin aerul. Dar vântul nu bate mereu și soarele nu strălucește noaptea, așa că avem nevoie de mai multe feluri de centrale.' },
  { c: 'B', q: { text: 'Ce folosește o hidrocentrală ca să producă curent?', var: ['puterea apei', 'puterea vântului', 'cărbunele'], corect: 'puterea apei', bine: 'Bravo! Hidro înseamnă apă.', rau: 'Vântul învârte eolienele, iar cărbunele arde în termocentrale. Hidrocentrala folosește puterea apei.' }, s: { obiecte: HIDRO } },
  { c: 'B', q: { text: 'Ce fel de centrală este la Cernavodă?', var: ['centrala nucleară', 'o hidrocentrală', 'o centrală eoliană'], corect: 'centrala nucleară', bine: 'Corect! Este singura centrală nucleară a țării.', rau: 'Hidrocentralele sunt la Porțile de Fier, Vidraru și Bicaz. La Cernavodă este centrala nucleară.' }, s: { obiecte: ALTE_CENTRALE } },

  // Industria și ramurile ei
  { cap: 6, c: 'B', poza: 'arata', t: 'Industria este activitatea prin care resursele sunt transformate, în fabrici și uzine, în produse folositoare. Ce intră în fabrică se numește materie primă. Ce iese este produsul. De exemplu, din lemn se face mobilă.', s: { obiecte: MATERIE } },
  { c: 'B', poza: 'arata', t: 'Industria are multe ramuri. Industria extractivă scoate resursele din subsol. Cea energetică produce curent. Cea metalurgică face fontă, oțel și alte metale. Industria construcțiilor de mașini face autoturisme, tractoare, vagoane și nave.', s: { obiecte: cu(RAMURI, ['m1', 'm2', 'm3', 'm4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe hartă: la Galați, pe Dunăre, este cel mai mare combinat de oțel. Lângă Pitești și la Craiova se fac autoturisme. La Constanța și la Galați se construiesc nave. La Ploiești, petrolul este prelucrat în rafinării.', s: { obiecte: ORASE() } },
  { c: 'B', poza: 'arata', t: 'Industria chimică face din petrol benzină, mase plastice, îngrășăminte și medicamente. Alte fabrici fac ciment, cărămizi și sticlă. Industria lemnului face mobilă și hârtie, cea textilă face țesături și haine, iar cea alimentară face pâine, lapte, ulei, zahăr și conserve.', s: { obiecte: cu(RAMURI, ['m5', 'm6', 'm7', 'm8', 'm9'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce industrie face pâine, lapte și conserve?', var: ['industria alimentară', 'industria metalurgică', 'industria textilă'], corect: 'industria alimentară', bine: 'Corect! Fabrici de pâine și de lapte sunt în aproape toate orașele.', rau: 'Metalurgia face oțel, iar industria textilă face haine. Hrana vine din industria alimentară.' }, s: { obiecte: cu(RAMURI, 'm9', { lumina: true }) } },
  { c: 'B', q: { text: 'În ce oraș este cel mai mare combinat de oțel?', var: ['Galați', 'Sinaia', 'Suceava'], corect: 'Galați', bine: 'Bravo! Galați este pe Dunăre, unde vin ușor pe apă minereul și cărbunele.', rau: 'Privește harta: oțelul se face la Galați, pe Dunăre.' }, s: { obiecte: ORASE(['i1']) } },
  { c: 'B', q: { text: 'Lemnul intră în fabrica de mobilă. Cum se numește lemnul pentru această fabrică?', var: ['materie primă', 'produs', 'deșeu'], corect: 'materie primă', bine: 'Corect! Materia primă intră în fabrică, iar produsul iese.', rau: 'Produsul este ce iese: mobila. Lemnul care intră este materia primă.' }, s: { obiecte: MATERIE } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Uneori produsul unei fabrici devine materia primă a alteia. Din minereu de fier se face oțel, iar din oțel se fac mașini.', s: { obiecte: DRUM('🪨', 'minereu de fier', '🔩', 'oțel', '🚗', 'mașini') } },
  { c: 'B', q: { text: 'Petrolul ajunge la rafinărie. Ce produs iese?', var: ['benzina', 'pâinea', 'hârtia'], corect: 'benzina', bine: 'Bravo! Din petrol se fac benzina și multe alte produse.', rau: 'Pâinea vine din grâu, hârtia din lemn. Din petrol se face benzina.' }, s: { obiecte: DRUM('🛢️', 'petrol', '🏭', 'rafinăria', '⛽', '?') } },
  { c: 'B', poza: 'arata', t: 'Prima capcană: benzina nu se scoate din pământ. Din pământ se scoate petrolul, iar benzina se face din el, în rafinărie. La fel, oțelul nu se găsește gata făcut: se face din minereu de fier.', s: { obiecte: DRUM('🛢️', 'petrol: din pământ', '🏭', 'rafinăria', '⛽', 'benzina: din fabrică') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Cernavodă e lângă Dunăre, dar nu e hidrocentrală, ci centrala nucleară. Iar sarea, deși avem multă, nu se reface: și ea se termină.', s: { obiecte: ALTE_CENTRALE } },
  { c: 'B', q: { text: 'Care afirmație este adevărată?', var: ['benzina se face din petrol, în rafinărie', 'benzina se scoate direct din pământ', 'oțelul se găsește gata făcut în munți'], corect: 'benzina se face din petrol, în rafinărie', bine: 'Bravo! Ai ocolit capcana.', rau: 'Din pământ se scot petrolul și minereul. Benzina și oțelul se fac în fabrici.' } },
  { c: 'B', poza: 'arata', t: 'Fabricile și minele pot murdări aerul, apa și solul. De aceea fabricile trebuie să aibă filtre. Și noi ajutăm: economisim curentul și apa, reciclăm hârtia, sticla și plasticul și plantăm copaci.', s: { obiecte: MEDIU } },
  { c: 'C', poza: 'bucuros', t: 'Lângă noi e o fabrică de lapte. Deci la noi este industria alimentară!' },
  { c: 'B', q: { text: 'Un oraș vrea curent dintr-o resursă care nu se termină. Ce poate alege?', var: ['centrale eoliene', 'mai mult cărbune', 'mai mult petrol'], corect: 'centrale eoliene', bine: 'Corect! Vântul se reface mereu.', rau: 'Cărbunele și petrolul se termină. Vântul se reface, deci eolienele sunt alegerea bună.' }, s: { obiecte: MEDIU } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre resurse și industrie.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Resursele naturale: ce luăm din natură și folosim; din subsol sau de la suprafață.', 'Se termină: petrol, gaze, cărbune, minereuri, sare. Se refac: apa, vântul, soarele.', 'Gaze: Podișul Transilvaniei. Huilă: Valea Jiului. Lignit: Oltenia.', 'Aur și argint: Apuseni, Baia Mare. Sare: Slănic, Praid, Turda, Târgu Ocna.', 'Curent: termocentrale, hidrocentrale (Porțile de Fier), Cernavodă, eoliene.', 'Industria transformă materia primă în produse, în fabrici.', 'Oțel: Galați. Mașini: Pitești, Craiova. Rafinării: Ploiești.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['resursă naturală: ce luăm din natură și folosim', 'subsol: partea de sub pământ', 'minereu: rocă din care se scot metale', 'materie primă: ce intră în fabrică', 'hidrocentrală: centrală care folosește apa', 'salină: mină de sare'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Resursele naturale sunt tot ce luăm din natură și folosim. Unele sunt în subsol, altele la suprafață.',
    'Unele resurse se termină (petrol, gaze naturale, cărbune, minereuri, sare); altele se refac (apa, vântul, lumina soarelui). Pădurea se reface doar dacă plantăm.',
    'Petrol: Subcarpați, Câmpia Română, sub Marea Neagră. Gaze naturale: Podișul Transilvaniei. Huilă: Valea Jiului. Lignit: Oltenia.',
    'Aur și argint: Munții Apuseni și Baia Mare. Sare: Slănic, Praid, Turda, Târgu Ocna. Ape minerale: Carpații Orientali (Borsec).',
    'Curentul electric: termocentrale (Rovinari, Turceni), hidrocentrale (Porțile de Fier, Vidraru, Bicaz), centrala nucleară (Cernavodă), eoliene (Dobrogea), panouri solare.',
    'Industria transformă materia primă în produse, în fabrici și uzine. Ramuri: extractivă, energetică, metalurgică, construcții de mașini, chimică, a lemnului, textilă, alimentară.',
    'Oțel: Galați. Autoturisme: Pitești și Craiova. Nave: Constanța și Galați. Rafinării: Ploiești.',
    'Fabricile pot murdări mediul; ajutăm economisind, reciclând și plantând copaci.',
  ],
  cuvinte: [
    { cuvant: 'resursă naturală', sens: 'ceva luat din natură și folosit de oameni' },
    { cuvant: 'subsol', sens: 'partea de sub pământ' },
    { cuvant: 'minereu', sens: 'rocă din care se scot metale' },
    { cuvant: 'materie primă', sens: 'ce intră într-o fabrică pentru a fi transformat' },
    { cuvant: 'hidrocentrală', sens: 'centrală care produce curent cu ajutorul apei' },
    { cuvant: 'salină', sens: 'mină de sare' },
  ],
  intrebari: [
    { q: 'Numește trei resurse care se termină și două care se refac.', r: 'Se termină: petrolul, gazele naturale, cărbunele. Se refac: apa, vântul (și lumina soarelui).' },
    { q: 'De unde se scot gazele naturale și de unde huila?', r: 'Gazele naturale din Podișul Transilvaniei, huila din Valea Jiului.' },
    { q: 'Ce este materia primă? Dă un exemplu.', r: 'Ce intră în fabrică pentru a fi transformat; de exemplu, lemnul pentru mobilă.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gaze: Podișul Transilvaniei. Huilă: Valea Jiului. Sare: Slănic, Praid. Oțel: Galați.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum numim tot ce luăm din natură și folosim?', null, 'resurse naturale', ['produse finite', 'activități economice'], 'Resursele naturale vin din natură: petrol, lemn, apă, sare.'),
    e('Ce resursă se reface singură?', null, 'apa', ['petrolul', 'gazele naturale'], 'Apa, vântul și lumina soarelui se refac.'),
    e('Ce folosește o hidrocentrală?', null, 'puterea apei', ['puterea vântului', 'cărbunele'], 'Hidro înseamnă apă.'),
    e('Ce face industria textilă?', null, 'țesături și haine', ['oțel', 'pâine'], 'Industria textilă face țesături și haine.'),
    // mediu
    e('De unde vine huila, cărbunele de calitate bună?', null, 'din Valea Jiului', ['din Delta Dunării', 'din Câmpia de Vest'], 'Huila se scoate din Valea Jiului, din Depresiunea Petroșani.'),
    e('Unde sunt saline mari?', null, 'la Praid și la Turda', ['la Galați și la Pitești', 'la Constanța']),
    e('Din ce munți se scot aur și argint?', null, 'din Munții Apuseni', ['din Munții Făgăraș', 'din Munții Bucegi'], 'Aurul și argintul vin din Apuseni și din zona Baia Mare.'),
    e('Unde sunt multe centrale eoliene?', null, 'în Dobrogea', ['în Valea Jiului', 'în Munții Apuseni'], 'În Dobrogea bate des vântul.'),
    e('Unde se prelucrează petrolul în rafinării?', null, 'la Ploiești', ['la Praid', 'la Borsec'], 'Ploiești este orașul rafinăriilor.'),
    e('Ce ard termocentralele din Oltenia?', null, 'lignit', ['sare', 'lemn de brad'], 'Termocentralele de la Rovinari și Turceni ard lignitul scos din apropiere.'),
    // de gândire
    e('Ce este materia primă pentru o fabrică de pâine?', null, 'făina din grâu', ['pâinea', 'cuptorul'], 'Materia primă intră în fabrică; pâinea este produsul.'),
    e('Ce se scoate din pământ: benzina sau petrolul?', null, 'petrolul', ['benzina', 'amândouă'], 'Benzina se face din petrol, în rafinărie.'),
    e('De ce sunt multe centrale eoliene în Dobrogea?', null, 'acolo bate des vântul', ['acolo sunt munți înalți', 'acolo sunt mine de cărbune'], 'Eolienele au nevoie de vânt.'),
    e('Din ce resursă se face hârtia caietului?', null, 'din lemn', ['din sare', 'din marmură'], 'Lemnul din pădure ajunge la fabrica de hârtie.'),
  ];
}
