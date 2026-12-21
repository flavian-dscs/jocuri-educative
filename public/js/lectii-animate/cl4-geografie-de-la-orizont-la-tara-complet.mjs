// Geografie, clasa a IV-a (varianta Completă): De la orizontul local la țară, pe larg. Localitatea natală și locul în
// care trăim; treptele: sat → comună (sau oraș) → județ → regiune → țară → continent; regiunea înconjurătoare ca ținut
// cu relief asemănător (câmpie, dealuri, munți, harta fizică schematică) și regiunile istorice; România, capitala
// București; poziția unui oraș în țară (Iași în est, Timișoara în vest, Constanța în sud-est, Cluj-Napoca în
// Transilvania); hărți tot mai cuprinzătoare; capcane: județul, regiunea istorică și regiunea de relief nu sunt același
// lucru; sudul țării e jos pe hartă; pe harta țării nu apar străzile; aplicăm: adresa mea geografică. Valea Florilor
// este inventată. Varianta De bază: cl4-geografie-de-la-orizont-la-tara. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-de-la-orizont-la-tara-complet', baza: 'cl4-geografie-de-la-orizont-la-tara', titlu: 'De la localitatea natală la regiune și țară', icon: '🇷🇴', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-de-la-orizont-la-tara'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 26, c: '#fde68a' });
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
const TREPTE = [
  ob('t1', '🏡', 'satul', 50, 140, 46), sag('s1', 100, 140), ob('t2', '🏛️', 'comuna', 150, 140, 46), sag('s2', 200, 140),
  ob('t3', '🗂️', 'județul', 250, 140, 46), sag('s3', 300, 140), ob('t4', '🏞️', 'regiunea', 350, 140, 46), sag('s4', 400, 140),
  ob('t5', '🇷🇴', 'țara', 450, 140, 46), sag('s5', 500, 140), ob('t6', '🌍', 'continentul', 560, 140, 46),
];
const REG = [['mm', 'Maramureș', 185, 48], ['bu', 'Bucovina', 278, 60], ['mo', 'Moldova', 318, 125], ['tr', 'Transilvania', 190, 130], ['cr', 'Crișana', 72, 110], ['ba', 'Banat', 62, 190], ['ol', 'Oltenia', 165, 245], ['mu', 'Muntenia', 280, 235], ['do', 'Dobrogea', 372, 252]];
const regiuni = (lum = []) => REG.map(([k, w, x, y]) => ({ k, w, box: true, bg: lum.includes(k) ? '#fde68a' : '#ffffff', m: 13, ...P(x, y), lumina: lum.includes(k) }));
const RELIEF_ET = [tara('r1', 'munți', 312, 215, '#fed7aa', 15), tara('r2', 'dealuri și podișuri', 290, 150, '#fef9c3', 15), tara('r3', 'câmpie', 330, 300, '#bbf7d0', 15), tara('r4', 'câmpie', 135, 185, '#bbf7d0', 15)];
const BUC = oras('buc', 'București', 268, 250, '⭐', 20);
const ORASE = (lum = []) => [['iasi', 'Iași', 331, 86], ['tim', 'Timișoara', 63, 171], ['cta', 'Constanța', 375, 265], ['cluj', 'Cluj-Napoca', 163, 110]].flatMap(([k, l, x, y]) => oras(k, l, x, y, '🔴', 14, lum.includes(k)));
const ZOOM = [ob('z1', '📐', 'planul străzii', 90, 140, 60), sag('a1', 170, 140), ob('z2', '🗺️', 'harta localității', 250, 140, 60), sag('a2', 330, 140), ob('z3', '🗺️', 'harta județului', 410, 140, 60), sag('a3', 490, 140), ob('z4', '🇷🇴', 'harta țării', 560, 140, 60), et('z5', 'tot mai mult loc, tot mai puține amănunte', 312, 280, '#fde68a', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Azi pornim din pragul casei tale și facem pași tot mai mari: localitatea, județul, regiunea și, la sfârșit, toată țara.', s: { obiecte: [ob('g', '🌍', '', 220, 160, 110), ob('r', '🇷🇴', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Când scriu o scrisoare bunicii, pun pe plic satul, comuna și județul. Asta e o adresă geografică?' },
  { c: 'B', poza: 'arata', t: 'Aproape! Adresa de pe plic arată exact treptele de care vorbim azi. La sfârșitul lecției îți vei scrie adresa geografică întreagă, până la continent.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Localitatea natală este satul sau orașul în care te-ai născut. Uneori locuim tot acolo, alteori ne mutăm în altă localitate.', s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Satul face parte dintr-o comună. Comunele și orașele formează un județ. Județele alcătuiesc țara: România are patruzeci și unu de județe și municipiul București. Iar țara se află pe un continent, Europa.', s: { obiecte: cu(TREPTE, ['t2', 't3', 't5', 't6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce cuprinde mai multe comune și orașe?', var: ['județul', 'satul', 'strada'], corect: 'județul', bine: 'Corect! Județul cuprinde mai multe comune și orașe.', rau: 'Satul și strada sunt mai mici decât o comună. Județul cuprinde mai multe comune și orașe.' }, s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Localitatea ta se află într-o regiune mai largă, un ținut cu relief asemănător. Pe această hartă fizică, maroul arată munții, galbenul dealurile și podișurile, iar verdele câmpiile.', s: { obiecte: [harta(RELIEF), ...RELIEF_ET] } },
  { c: 'B', poza: 'arata', t: 'Țara are și regiuni istorice, cu nume vechi, pe care le păstrăm și azi: Moldova, Muntenia, Oltenia, Dobrogea, Transilvania, Banatul, Crișana, Maramureșul și Bucovina.', s: { obiecte: [harta(), ...regiuni()] } },
  { c: 'B', q: { text: 'Ce regiune istorică se află în nordul țării?', var: ['Maramureșul', 'Oltenia', 'Dobrogea'], corect: 'Maramureșul', bine: 'Bravo! Maramureșul este sus pe hartă, adică în nord.', rau: 'Nordul e sus pe hartă. Acolo sunt Maramureșul și Bucovina. Oltenia și Dobrogea sunt în sud.' }, s: { obiecte: [harta(), ...regiuni(['mm'])] } },
  { c: 'B', poza: 'arata', t: 'Toate acestea formează România. Capitala ei este București, cel mai mare oraș al țării, aflat în sud, în Muntenia.', s: { obiecte: [harta(), ...BUC] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Exersăm poziția orașelor în țară. Iași e în estul țării, în Moldova. Timișoara e în vest, în Banat. Constanța e în sud-est, lângă Marea Neagră. Cluj-Napoca e în Transilvania.', s: { obiecte: [harta(), ...ORASE(), ...BUC] } },
  { c: 'B', q: { text: 'În ce parte a țării se află Timișoara?', var: ['în vest', 'în est', 'în sud'], corect: 'în vest', bine: 'Corect! Timișoara e în stânga hărții, adică în vest.', rau: 'Pe hartă, vestul e în stânga. Timișoara e în stânga hărții, deci în vest.' }, s: { obiecte: [harta(), ...ORASE(['tim']), ...BUC] } },
  { c: 'B', q: { text: 'Ce oraș se află lângă Marea Neagră?', var: ['Constanța', 'Iași', 'Cluj-Napoca'], corect: 'Constanța', bine: 'Bravo! Constanța e un mare port la Marea Neagră.', rau: 'Marea Neagră e în sud-estul țării. Acolo, pe țărm, este Constanța.' }, s: { obiecte: [harta(), ...ORASE(['cta']), ...BUC] } },
  { c: 'B', poza: 'arata', t: 'Cu cât cuprindem mai mult loc, cu atât harta micșorează mai mult. Pe planul străzii vezi fiecare casă. Pe harta țării, orașul tău e doar un punct.', s: { obiecte: ZOOM } },
  { c: 'B', q: { text: 'Pe ce hartă găsești cele mai multe amănunte despre strada ta?', var: ['pe planul străzii', 'pe harta județului', 'pe harta țării'], corect: 'pe planul străzii', bine: 'Corect! Planul cuprinde puțin loc, dar arată multe amănunte.', rau: 'Harta țării și a județului cuprind mult loc și au puține amănunte. Strada o vezi cel mai bine pe plan.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: județul, regiunea istorică și regiunea de relief nu sunt același lucru. Județul are granițe stabilite prin lege. Regiunea istorică are un nume vechi. Regiunea de relief e o câmpie, un șir de dealuri sau de munți.', s: { obiecte: [et('k1', 'județul: o unitate administrativă', 312, 90, '#fde68a', 20), et('k2', 'regiunea istorică: Moldova, Banat…', 312, 170, '#bfdbfe', 20), et('k3', 'regiunea de relief: câmpie, dealuri, munți', 312, 250, '#bbf7d0', 20)] } },
  { c: 'B', q: { text: 'Care dintre acestea este o regiune istorică?', var: ['Banatul', 'o câmpie', 'o comună'], corect: 'Banatul', bine: 'Bravo! Banatul este o regiune istorică, în vestul țării.', rau: 'Câmpia e o formă de relief, iar comuna e o unitate administrativă. Banatul e o regiune istorică.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: când citim poziția unui oraș, ne uităm și sus-jos, și stânga-dreapta. Constanța e în dreapta hărții, dar și jos. Deci nu e doar în est, ci în sud-est. Iar Dunărea curge de-a lungul sudului țării.', s: { obiecte: [harta(), ...ORASE(['cta']), tara('n', 'N ↑', 575, 40, '#bfdbfe', 18)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci București și Craiova sunt în sud, pentru că sunt jos pe hartă, aproape de Dunăre.' },
  { c: 'B', poza: 'arata', t: 'A treia capcană: pe harta țării nu vei găsi strada ta. Ca să vezi străzile, ai nevoie de planul localității. Fiecare hartă e bună pentru altceva.' },
  { c: 'B', q: { text: 'Vrei să afli pe ce stradă e biblioteca din orașul tău. Ce folosești?', var: ['planul orașului', 'harta României', 'harta Europei'], corect: 'planul orașului', bine: 'Corect! Pe planul orașului apar străzile și clădirile importante.', rau: 'Harta României și harta Europei cuprind prea mult loc ca să arate străzile. Îți trebuie planul orașului.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum scrie-ți adresa geografică, {nume}, de la locul tău până la continent. Iată exemplul Anei, din Valea Florilor, o localitate inventată.', s: { obiecte: [et('a0', 'Adresa geografică a Anei', 312, 40, '#e0f2fe', 22), et('a1', 'satul: Valea Florilor', 312, 95, '#ffffff', 19), et('a2', 'comuna: Valea Florilor', 312, 145, '#ffffff', 19), et('a3', 'județul: …   regiunea: Muntenia', 312, 195, '#ffffff', 19), et('a4', 'țara: România', 312, 245, '#ffffff', 19), et('a5', 'continentul: Europa', 312, 295, '#ffffff', 19)] } },
  { c: 'B', poza: 'arata', t: 'Pentru adresa ta, întreabă-i pe părinți cum se numesc comuna sau orașul și județul. Apoi caută pe harta țării în ce regiune istorică se află.' },
  { c: 'B', q: { text: 'Care este ordinea corectă, de la mic la mare?', var: ['sat, comună, județ, țară', 'țară, județ, sat, comună', 'județ, sat, țară, comună'], corect: 'sat, comună, județ, țară', bine: 'Bravo! Fiecare treaptă o cuprinde pe cea dinainte.', rau: 'Pornim de la cel mai mic loc: satul, apoi comuna, apoi județul, apoi țara.' } },
  { c: 'C', poza: 'bucuros', t: 'Adresa mea: orașul meu, județul meu, regiunea Moldova, țara România, continentul Europa!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte drumul de la locul tău până la continent.', s: { obiecte: [], card: { titlu: '⭐ De la localitate la țară', randuri: ['Sat → comună (sau oraș) → județ → regiune → țară → continent.', 'România: 41 de județe și municipiul București; capitala: București.', 'Regiuni istorice: Moldova, Muntenia, Oltenia, Dobrogea, Transilvania, Banat, Crișana, Maramureș, Bucovina.', 'Pe hartă: nordul sus, sudul jos, estul în dreapta, vestul în stânga.', 'Loc mai mare → hartă mai micșorată → mai puține amănunte.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Sat → comună → județ → regiune → țară → continent.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Capitala României este:', null, 'București', ['Timișoara', 'Iași']),
    b('Pe ce continent se află România?', null, 'Europa', ['Asia', 'Africa']),
    b('Satul face parte dintr-o:', null, 'comună', ['regiune istorică', 'capitală'], 'Mai multe sate formează o comună.'),
    // mediu
    e('Ce regiune istorică se află în sud-estul țării, lângă mare?', null, 'Dobrogea', ['Crișana', 'Maramureșul'], 'Dobrogea e între Dunăre și Marea Neagră.'),
    e('Iașiul se află în regiunea istorică:', null, 'Moldova', ['Oltenia', 'Banat'], 'Iașiul e în estul țării, în Moldova.'),
    e('Pe harta fizică, culoarea maro arată:', null, 'munții', ['câmpiile', 'apele'], 'Maro: munți; galben: dealuri și podișuri; verde: câmpii.'),
    // de gândire
    e('Un oraș e aproape de marginea de jos a hărții României. În ce parte a țării e?', null, 'în sud', ['în nord', 'în est'], 'Pe hartă, sudul e jos.'),
    e('Banatul este:', null, 'o regiune istorică', ['un județ', 'o formă de relief'], 'Banatul e o regiune istorică din vestul țării.'),
  ];
}
