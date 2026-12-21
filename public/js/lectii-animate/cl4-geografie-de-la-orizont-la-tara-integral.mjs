// Geografie, clasa a IV-a (varianta Integrală): De la localitatea natală la regiune și țară — toată lecția, spusă concis.
// Ce știm deja: orizontul, punctele cardinale și intermediare, orientarea după busolă și după Soare. Localitatea natală
// (satul sau orașul în care te-ai născut; ce cercetăm la o localitate; sat și oraș). Orizontul local (localitatea cu
// împrejurimile ei; legăturile prin drumuri). Regiunea înconjurătoare (teritoriu cu relief, climă și ocupații
// asemănătoare; regiuni după relief pe harta fizică; regiunile istorice și tradițiile lor). De la localitate la țară
// (sat → comună → oraș, municipiu → județ și reședința lui → țară, 41 de județe și municipiul București → continent).
// Hărți tot mai cuprinzătoare (plan, harta localității, a județului, a țării; scara, semnele convenționale).
// Exersăm și capcane (poziția orașelor; județ ≠ regiune istorică ≠ regiune de relief; comuna nu e oraș).
// Varianta De bază: cl4-geografie-de-la-orizont-la-tara. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-de-la-orizont-la-tara-integral', baza: 'cl4-geografie-de-la-orizont-la-tara', titlu: 'De la localitatea natală la regiune și țară', icon: '🇷🇴', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-de-la-orizont-la-tara'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Localitatea natală', 'Orizontul local', 'Regiunea înconjurătoare', 'De la localitate la țară', 'Hărți tot mai cuprinzătoare', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const obi = (k, e, l, x, y = 150, m = 70) => ({ ...ob(k, e, l, x, y, m), cls: 'ingust' }); // etichetă lungă, pe două rânduri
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
const pe = (k, w, x, y, bg = '#ffffff', m = 13) => ({ k, w, box: true, bg, m, ...P(x, y) });
// harta fizică, schematic: câmpiile verzi, dealurile și podișurile galbene, Carpații maro, Delta Dunării
const CARP = 'M180 42 230 78 259 126 276 168 255 189 222 189 180 189 138 198 108 216 96 219 M96 219 117 180 121 138 138 105';
const DEAL = 'M163 48 201 60 264 72 293 120 301 168 285 207 222 216 163 222 125 234 87 198 91 144 104 96 121 72Z';
const RELIEF = `<defs><clipPath id="ro"><path d="${RO}"/></clipPath></defs><g clip-path="url(#ro)"><rect width="440" height="305" fill="#86efac"/><path d="${DEAL}" fill="#fde68a"/><path d="M296 48 330 75 352 100 356 150 346 185 305 182 292 120Z" fill="#fde68a"/><ellipse cx="362" cy="248" rx="28" ry="30" fill="#fde68a"/><path d="${CARP}" fill="none" stroke="#b45309" stroke-width="26" stroke-linejoin="round" stroke-linecap="round"/><path d="M383 197 L420 190 L420 228 L392 222Z" fill="#5eead4"/></g>`;
const RELIEF_ET = [pe('r1', 'Carpații', 212, 186, '#fed7aa'), pe('r2', 'Podișul Moldovei', 326, 140, '#fef9c3'), pe('r3', 'Câmpia Română', 245, 262, '#bbf7d0'), pe('r4', 'Câmpia de Vest', 42, 152, '#bbf7d0')];
// regiunile istorice, scrise pe hartă
const REG = [['mm', 'Maramureș', 185, 48], ['bu', 'Bucovina', 278, 60], ['mo', 'Moldova', 318, 125], ['tr', 'Transilvania', 190, 130], ['cr', 'Crișana', 72, 110], ['ba', 'Banat', 62, 190], ['ol', 'Oltenia', 165, 245], ['mu', 'Muntenia', 280, 235], ['do', 'Dobrogea', 372, 252]];
const regiuni = (lum = []) => REG.map(([k, w, x, y]) => ({ k, w, box: true, bg: lum.includes(k) ? '#fde68a' : '#ffffff', m: 13, ...P(x, y), lumina: lum.includes(k) }));
const BUC = (lum = false) => oras('buc', 'București', 268, 250, '⭐', 20, lum);
const ORASE = (lum = []) => [['iasi', 'Iași', 331, 86], ['tim', 'Timișoara', 63, 171], ['cta', 'Constanța', 375, 265], ['cluj', 'Cluj-Napoca', 163, 110], ['cra', 'Craiova', 171, 257]].flatMap(([k, l, x, y]) => oras(k, l, x, y, '🔴', 14, lum.includes(k)));

const START = [ob('g', '🏡', '', 150, 160, 90), sag('a', 250, 160), ob('j', '🗺️', '', 340, 160, 90), sag('b', 430, 160), ob('r', '🇷🇴', '', 520, 160, 90)];
const ROZA = [ob('r0', '🧭', '', 312, 172, 90), et('rn', 'N', 312, 55, '#bfdbfe', 26), et('rs', 'S', 312, 295, '#bfdbfe', 26), et('re', 'E', 452, 172, '#bfdbfe', 26), et('rv', 'V', 172, 172, '#bfdbfe', 26), et('rne', 'NE', 412, 85, '#f8fafc', 18), et('rse', 'SE', 412, 262, '#f8fafc', 18), et('rsv', 'SV', 212, 262, '#f8fafc', 18), et('rnv', 'NV', 212, 85, '#f8fafc', 18)];
const SOARE = [obi('so1', '🌅', 'dimineața, Soarele răsare la est', 112, 120), obi('so2', '☀️', 'la amiază, e spre sud', 312, 120), obi('so3', '🌇', 'seara, apune la vest', 512, 120), et('so4', '🧭 acul busolei arată mereu nordul', 312, 290, '#bfdbfe', 19)];
const CERCETAM = [et('c0', 'Ce aflăm despre o localitate', 312, 40, '#e0f2fe', 22), et('c1', '📛 numele și istoria ei', 312, 95, '#fffbea', 18), et('c2', '🏡 dacă e sat sau oraș', 312, 145, '#fffbea', 18), et('c3', '⛰️ relieful, apele, clima', 312, 195, '#fffbea', 18), et('c4', '👨‍🌾 locuitorii și ocupațiile lor', 312, 245, '#fffbea', 18), et('c5', '🏛️ clădiri și monumente vechi', 312, 295, '#fffbea', 18)];
const SAT_ORAS = [ob('s1', '🏡', 'satul', 170, 120, 100), ob('s2', '🏙️', 'orașul', 454, 120, 100), et('s3', 'case cu grădini, animale', 170, 250, '#bbf7d0', 15), et('s4', 'blocuri, fabrici, spitale', 454, 250, '#bfdbfe', 15)];
const ORIZONT = [ob('o0', '🏡', 'localitatea', 312, 165, 80), ob('o1', '🌾', 'câmpuri', 120, 80, 56), ob('o2', '🌳', 'pădurea', 504, 80, 56), ob('o3', '🏞️', 'râul', 120, 250, 56), ob('o4', '🏘️', 'satul vecin', 504, 250, 56), ob('o5', '⛰️', 'dealul', 312, 45, 50), et('o6', 'orizontul local: localitatea și împrejurimile', 312, 335, '#fde68a', 17)];
const DRUMURI = [ob('d1', '🛣️', 'drumuri', 140, 130, 70), ob('d2', '🚆', 'căi ferate', 312, 130, 70), ob('d3', '⛴️', 'râuri', 484, 130, 70), et('d4', 'leagă localitățile între ele', 312, 270, '#fde68a', 20)];
const REGIUNE = [et('g0', 'REGIUNEA: un teritoriu mai mare,', 312, 70, '#fde68a', 20), et('g1', 'în care locurile seamănă între ele', 312, 120, '#fde68a', 20), obi('g2', '⛰️', 'același fel de relief', 140, 215), obi('g3', '🌦️', 'climă asemănătoare', 312, 215), obi('g4', '🧑‍🌾', 'ocupații și obiceiuri', 484, 215)];
const TREPTE = [
  ob('t1', '🏡', 'satul', 50, 140, 46), sag('s1', 100, 140), ob('t2', '🏛️', 'comuna', 150, 140, 46), sag('s2', 200, 140),
  ob('t3', '🗂️', 'județul', 250, 140, 46), sag('s3', 300, 140), ob('t4', '🏞️', 'regiunea', 350, 140, 46), sag('s4', 400, 140),
  ob('t5', '🇷🇴', 'țara', 450, 140, 46), sag('s5', 500, 140), { ...ob('t6', '🌍', 'continentul', 565, 140, 46), cls: 'ingust' },
];
const ADMIN = [ob('a1', '🏘️', 'comuna: mai multe sate', 130, 100, 60), ob('a2', '🏙️', 'orașul', 312, 100, 60), ob('a3', '🏢', 'municipiul', 494, 100, 60), et('a4', 'au primării, conduse de primari', 312, 215, '#fde68a', 19), et('a5', 'municipiu: oraș mare și important', 312, 275, '#bfdbfe', 19)];
const JUDET = [et('j0', 'JUDEȚUL: comune, orașe, municipii', 312, 60, '#fde68a', 21), et('j1', 'reședința județului: orașul unde e conducerea', 312, 130, '#fffbea', 17), et('j2', 'județul Cluj → reședința: Cluj-Napoca', 312, 195, '#bfdbfe', 18), et('j3', 'România: 41 de județe și municipiul București', 312, 270, '#bbf7d0', 18)];
const ZOOM = [ob('z1', '📐', 'planul', 90, 130, 60), sag('a1', 170, 130), obi('z2', '🗺️', 'harta localității', 250, 130, 60), sag('a2', 330, 130), obi('z3', '🗺️', 'harta județului', 410, 130, 60), sag('a3', 490, 130), obi('z4', '🇷🇴', 'harta țării', 560, 130, 60), et('z5', 'tot mai mult loc, tot mai puține amănunte', 312, 290, '#fde68a', 19)];
const SEMNE = [et('e0', 'Ce ne ajută să citim harta', 312, 50, '#e0f2fe', 22), et('e1', 'SCARA: de câte ori e micșorat locul', 312, 120, '#fffbea', 19), et('e2', 'SEMNELE CONVENȚIONALE:', 312, 190, '#fffbea', 19), et('e3', '🔴 localitate   〰️ râu   ━ drum', 312, 250, '#ffffff', 19), et('e4', 'le găsim în legenda hărții', 312, 310, '#bbf7d0', 18)];
const NU_E_LA_FEL = [et('k1', 'JUDEȚUL: granițe stabilite prin lege', 312, 90, '#fde68a', 19), et('k2', 'REGIUNEA ISTORICĂ: Moldova, Banat…', 312, 170, '#bfdbfe', 19), et('k3', 'REGIUNEA DE RELIEF: câmpie, dealuri, munți', 312, 250, '#bbf7d0', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi pornim din localitatea ta și facem pași tot mai mari: orizontul local, regiunea, județul și, la sfârșit, toată țara, România.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Ca o păpușă rusească? Localitatea mea e într-un loc mai mare, care e într-unul și mai mare?' },
  { c: 'B', poza: 'bucuros', t: 'Exact așa! Dar întâi ne amintim ce știm deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne orientăm după punctele cardinale: nord, sud, est și vest. Pe hartă, nordul e sus, sudul jos, estul în dreapta, iar vestul în stânga. Între ele sunt punctele intermediare: nord-est, sud-est, sud-vest și nord-vest.', s: { obiecte: ROZA } },
  { c: 'B', q: { text: 'Pe hartă, unde se află estul?', var: ['în dreapta', 'în stânga', 'sus'], corect: 'în dreapta', bine: 'Corect! Estul e în dreapta, iar vestul în stânga.', rau: 'Sus e nordul, iar în stânga e vestul. Estul e în dreapta hărții.' }, s: { obiecte: cu(ROZA, 're', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ne putem orienta și în natură. Soarele răsare dimineața la est, iar seara apune la vest. La amiază, el se află spre sud. Iar acul busolei arată mereu spre nord.', s: { obiecte: SOARE } },
  { c: 'B', q: { text: 'Încotro arată mereu acul busolei?', var: ['spre nord', 'spre sud', 'spre est'], corect: 'spre nord', bine: 'Bravo! Cu busola găsim nordul oriunde ne-am afla.', rau: 'Acul busolei arată mereu spre nord. Apoi găsim ușor și celelalte puncte cardinale.' }, s: { obiecte: SOARE } },

  // Localitatea natală
  { cap: 2, c: 'B', poza: 'arata', t: 'Localitatea natală este satul sau orașul în care te-ai născut. Ea poate fi aceeași cu localitatea în care locuiești acum sau poate fi alta, dacă familia ta s-a mutat.', s: { obiecte: [ob('n1', '👶', 'aici m-am născut', 200, 150, 90), ob('n2', '🏡', 'aici locuiesc', 424, 150, 90), et('n3', 'pot fi aceeași localitate sau două diferite', 312, 290, '#fde68a', 18)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu m-am născut în alt oraș, lângă bunici. Atunci acolo e localitatea mea natală?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Acolo e localitatea ta natală, chiar dacă acum locuiești în altă parte.' },
  { c: 'B', poza: 'arata', t: 'Când cercetăm o localitate, aflăm mai multe lucruri: numele ei și de unde vine, dacă e sat sau oraș, pe ce formă de relief se află, ce ape trec pe acolo, cine sunt locuitorii, cu ce se ocupă și ce clădiri și monumente vechi are.', s: { obiecte: CERCETAM } },
  { c: 'B', poza: 'arata', t: 'Localitățile sunt de două feluri. Satele sunt mai mici, cu case cu grădini, iar mulți oameni lucrează pământul și cresc animale. Orașele sunt mai mari, cu blocuri, fabrici, spitale, teatre și multe magazine.', s: { obiecte: SAT_ORAS } },
  { c: 'B', q: { text: 'Ce este localitatea natală?', var: ['localitatea în care te-ai născut', 'capitala țării', 'orice oraș mare'], corect: 'localitatea în care te-ai născut', bine: 'Corect! Natal înseamnă legat de naștere.', rau: 'Natal înseamnă legat de naștere. Localitatea natală e cea în care te-ai născut, fie sat, fie oraș.' }, s: { obiecte: SAT_ORAS } },
  { c: 'B', q: { text: 'Unde găsim mai ales blocuri, fabrici și spitale?', var: ['la oraș', 'la sat', 'în pădure'], corect: 'la oraș', bine: 'Bravo! Orașele sunt mai mari și au multe clădiri și servicii.', rau: 'La sat sunt mai ales case cu grădini. Blocurile, fabricile și spitalele sunt mai ales la oraș.' }, s: { obiecte: cu(SAT_ORAS, 's2', { lumina: true }) } },

  // Orizontul local
  { cap: 3, c: 'B', poza: 'arata', t: 'Localitatea, împreună cu locurile din jurul ei pe care le putem cerceta în drumeții, formează orizontul local. Acolo pot fi câmpuri, dealuri, păduri, un râu sau un lac și alte sate și orașe vecine.', s: { obiecte: ORIZONT } },
  { c: 'B', poza: 'arata', t: 'Localitățile vecine sunt legate prin drumuri, căi ferate și, uneori, prin râuri. Pe ele circulă oamenii și mărfurile: copiii merg la școală, părinții la serviciu, iar produsele ajung la piață.', s: { obiecte: DRUMURI } },
  { c: 'C', poza: 'bucuros', t: 'Deci și pădurea în care merg cu tata după ciuperci face parte din orizontul meu local!' },
  { c: 'B', q: { text: 'Ce formează localitatea împreună cu împrejurimile ei?', var: ['orizontul local', 'continentul', 'Marea Neagră'], corect: 'orizontul local', bine: 'Corect! Orizontul local e locul pe care îl putem cerceta în drumeții.', rau: 'Continentul și marea sunt mult mai departe. Localitatea și împrejurimile ei formează orizontul local.' }, s: { obiecte: ORIZONT } },

  // Regiunea înconjurătoare
  { cap: 4, c: 'B', poza: 'arata', t: 'Dacă mergem mai departe de orizontul local, ajungem în regiunea înconjurătoare. O regiune este un teritoriu mai mare, în care locurile seamănă între ele: au același fel de relief, o climă asemănătoare, iar oamenii au ocupații și obiceiuri asemănătoare.', s: { obiecte: REGIUNE } },
  { c: 'B', poza: 'arata', t: 'Unele regiuni le recunoaștem după relief. Pe harta fizică, maroul arată munții, galbenul dealurile și podișurile, iar verdele câmpiile. De exemplu, Câmpia Română este în sud, iar Podișul Moldovei în est.', s: { obiecte: [harta(RELIEF), ...RELIEF_ET] } },
  { c: 'B', q: { text: 'Ce culoare au munții pe harta fizică?', var: ['maro', 'verde', 'albastru'], corect: 'maro', bine: 'Corect! Maroul arată munții, iar verdele câmpiile.', rau: 'Verdele arată câmpiile, iar albastrul apele. Munții sunt colorați cu maro.' }, s: { obiecte: [harta(RELIEF), ...RELIEF_ET] } },
  { c: 'B', poza: 'arata', t: 'Alte regiuni au nume vechi, din istorie. Ele se numesc regiuni istorice: Moldova, Muntenia, Oltenia, Dobrogea, Transilvania, Banatul, Crișana, Maramureșul și Bucovina.', s: { obiecte: [harta(), ...regiuni()] } },
  { c: 'B', poza: 'arata', t: 'Fiecare regiune istorică are tradițiile ei: porturi populare, adică haine tradiționale, cântece, dansuri și mâncăruri. De exemplu, Maramureșul e cunoscut pentru porțile mari de lemn, sculptate, și pentru bisericile vechi de lemn.', s: { obiecte: [harta(), ...regiuni(['mm'])] } },
  { c: 'B', q: { text: 'Care regiune istorică se află între Dunăre și Marea Neagră?', var: ['Dobrogea', 'Banatul', 'Maramureșul'], corect: 'Dobrogea', bine: 'Bravo! Dobrogea este în sud-est, între Dunăre și mare.', rau: 'Banatul e în vest, iar Maramureșul în nord. Între Dunăre și Marea Neagră este Dobrogea.' }, s: { obiecte: [harta(), ...regiuni(['do'])] } },
  { c: 'B', q: { text: 'Ce regiune istorică se află în vestul țării?', var: ['Banatul', 'Moldova', 'Dobrogea'], corect: 'Banatul', bine: 'Corect! Banatul e în stânga hărții, adică în vest.', rau: 'Moldova e în est, iar Dobrogea în sud-est. În vest, în stânga hărții, e Banatul.' }, s: { obiecte: [harta(), ...regiuni(['ba'])] } },

  // De la localitate la țară
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum urcăm treptele. Mai multe sate formează o comună. Comunele și orașele au primării, conduse de primari. Orașele mari și importante se numesc municipii.', s: { obiecte: ADMIN } },
  { c: 'B', poza: 'arata', t: 'Comunele, orașele și municipiile formează un județ. Fiecare județ are un oraș de reședință, unde se află conducerea județului. De exemplu, reședința județului Cluj este orașul Cluj-Napoca.', s: { obiecte: JUDET } },
  { c: 'B', poza: 'arata', t: 'România are patruzeci și unu de județe și municipiul București, capitala țării. Bucureștiul este cel mai mare oraș al țării și se află în sud, în Câmpia Română.', s: { obiecte: [harta(), ...BUC(true)] } },
  { c: 'B', q: { text: 'Câte județe are România, pe lângă municipiul București?', var: ['patruzeci și unu', 'doisprezece', 'o sută'], corect: 'patruzeci și unu', bine: 'Corect! Patruzeci și unu de județe și municipiul București.', rau: 'România are patruzeci și unu de județe și, pe lângă ele, municipiul București.' }, s: { obiecte: JUDET } },
  { c: 'B', poza: 'arata', t: 'Toate localitățile, județele și regiunile formează împreună țara noastră, România. Iar România se află pe continentul Europa, în partea de sud-est a Europei Centrale.', s: { obiecte: TREPTE } },
  { c: 'B', q: { text: 'Care este ordinea corectă, de la mic la mare?', var: ['sat, comună, județ, țară', 'județ, sat, țară, comună', 'țară, județ, comună, sat'], corect: 'sat, comună, județ, țară', bine: 'Bravo! Fiecare treaptă o cuprinde pe cea dinainte.', rau: 'Pornim de la locul cel mai mic: satul, apoi comuna, apoi județul și, la sfârșit, țara.' }, s: { obiecte: TREPTE } },
  { c: 'C', poza: 'bucuros', t: 'Adresa mea geografică: orașul meu, județul meu, regiunea Moldova, țara România, continentul Europa!' },

  // Hărți tot mai cuprinzătoare
  { cap: 6, c: 'B', poza: 'arata', t: 'Fiecare treaptă are harta ei. Planul arată strada sau cartierul, cu fiecare clădire. Harta localității arată străzile. Harta județului arată localitățile, drumurile și râurile. Harta țării arată toată România.', s: { obiecte: ZOOM } },
  { c: 'B', poza: 'arata', t: 'Cu cât harta cuprinde un teritoriu mai mare, cu atât îl micșorează mai mult și arată mai puține amănunte. Pe harta țării, localitatea ta e doar un punct mic sau poate nici nu apare.', s: { obiecte: [harta(), ...ORASE(), ...BUC()] } },
  { c: 'B', poza: 'arata', t: 'De câte ori e micșorat locul ne spune scara hărții. Iar semnele convenționale ne arată ce înseamnă fiecare desen: un cerculeț pentru localitate, o linie albastră pentru râu, o linie pentru drum. Ele sunt explicate în legenda hărții.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Pe ce hartă vezi cele mai multe amănunte despre strada ta?', var: ['pe planul cartierului', 'pe harta țării', 'pe harta Europei'], corect: 'pe planul cartierului', bine: 'Corect! Planul cuprinde puțin loc, dar arată multe amănunte.', rau: 'Harta țării și a Europei cuprind foarte mult loc și au puține amănunte. Strada o vezi cel mai bine pe plan.' }, s: { obiecte: ZOOM } },
  { c: 'B', q: { text: 'Unde aflăm ce înseamnă semnele de pe o hartă?', var: ['în legenda hărții', 'în titlul cărții', 'pe coperta caietului'], corect: 'în legenda hărții', bine: 'Bravo! Legenda explică toate semnele convenționale.', rau: 'Semnele convenționale sunt explicate în legenda hărții, de obicei într-un colț al ei.' }, s: { obiecte: SEMNE } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Exersăm cu harta țării. Iași e în estul țării, în Moldova. Timișoara e în vest, în Banat. Constanța e în sud-est, lângă Marea Neagră. Cluj-Napoca e în Transilvania, iar Craiova în Oltenia.', s: { obiecte: [harta(), ...ORASE(), ...BUC()] } },
  { c: 'B', q: { text: 'În ce parte a țării se află Timișoara?', var: ['în vest', 'în est', 'în sud'], corect: 'în vest', bine: 'Corect! Timișoara e în stânga hărții, adică în vest.', rau: 'Pe hartă, vestul e în stânga. Timișoara e în stânga hărții, deci în vest.' }, s: { obiecte: [harta(), ...ORASE(['tim']), ...BUC()] } },
  { c: 'B', q: { text: 'Ce oraș se află lângă Marea Neagră?', var: ['Constanța', 'Cluj-Napoca', 'Iași'], corect: 'Constanța', bine: 'Bravo! Constanța e un port mare la Marea Neagră.', rau: 'Marea Neagră e în sud-estul țării. Acolo, pe țărm, este Constanța.' }, s: { obiecte: [harta(), ...ORASE(['cta']), ...BUC()] } },
  { c: 'B', poza: 'arata', t: 'Prima capcană: județul, regiunea istorică și regiunea de relief nu sunt același lucru. Județul are granițe stabilite prin lege. Regiunea istorică are un nume vechi. Regiunea de relief este o câmpie, un șir de dealuri sau de munți.', s: { obiecte: NU_E_LA_FEL } },
  { c: 'B', q: { text: 'Care dintre acestea este o regiune istorică?', var: ['Banatul', 'o câmpie', 'o comună'], corect: 'Banatul', bine: 'Corect! Banatul este o regiune istorică, în vestul țării.', rau: 'Câmpia e o formă de relief, iar comuna face parte dintr-un județ. Banatul e o regiune istorică.' }, s: { obiecte: NU_E_LA_FEL } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: comuna nu este un oraș. Comuna e formată din sate, iar oamenii de acolo locuiesc la sat. Și a treia: un oraș mare nu e neapărat capitală. România are o singură capitală, Bucureștiul.', s: { obiecte: ADMIN } },
  { c: 'B', q: { text: 'Un sat are aceeași primărie cu alte trei sate. Ce formează ele împreună?', var: ['o comună', 'un municipiu', 'o capitală'], corect: 'o comună', bine: 'Bravo! Mai multe sate cu o singură primărie formează o comună.', rau: 'Municipiul și capitala sunt orașe mari. Satele cu o singură primărie formează o comună.' }, s: { obiecte: ADMIN } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre drumul de la localitatea ta până la țară.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Localitatea natală: satul sau orașul în care te-ai născut.', 'Orizontul local: localitatea și împrejurimile ei.', 'Regiunea: un teritoriu cu relief, climă și ocupații asemănătoare.', 'Regiuni istorice: Moldova, Muntenia, Oltenia, Dobrogea, Transilvania, Banat, Crișana, Maramureș, Bucovina.', 'Sat → comună → județ → regiune → țară → continent.', 'România: 41 de județe și municipiul București, capitala.', 'Loc mai mare → hartă mai micșorată → mai puține amănunte.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['localitate natală: locul în care te-ai născut', 'orizont local: localitatea și împrejurimile ei', 'regiune: teritoriu cu trăsături asemănătoare', 'comună: mai multe sate cu o singură primărie', 'municipiu: oraș mare și important', 'reședință de județ: orașul unde e conducerea județului'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Localitatea natală este satul sau orașul în care te-ai născut.',
    'Ne orientăm după punctele cardinale: pe hartă, nordul e sus, sudul jos, estul în dreapta, vestul în stânga.',
    'Orizontul local: localitatea împreună cu împrejurimile ei, pe care le putem cerceta în drumeții.',
    'Regiunea este un teritoriu mai mare, cu relief, climă și ocupații asemănătoare.',
    'Regiunile istorice: Moldova, Muntenia, Oltenia, Dobrogea, Transilvania, Banatul, Crișana, Maramureșul, Bucovina.',
    'Sat → comună → județ → regiune → țară → continent. România are 41 de județe și municipiul București, capitala.',
    'Cu cât harta cuprinde un loc mai mare, cu atât îl micșorează mai mult și arată mai puține amănunte.',
  ],
  cuvinte: [
    { cuvant: 'localitate natală', sens: 'satul sau orașul în care te-ai născut' },
    { cuvant: 'orizont local', sens: 'localitatea și împrejurimile ei' },
    { cuvant: 'regiune', sens: 'teritoriu mai mare, în care locurile seamănă între ele' },
    { cuvant: 'comună', sens: 'mai multe sate cu o singură primărie' },
    { cuvant: 'municipiu', sens: 'oraș mare și important' },
    { cuvant: 'reședință de județ', sens: 'orașul în care se află conducerea județului' },
  ],
  intrebari: [
    { q: 'Ce este localitatea natală?', r: 'Satul sau orașul în care te-ai născut.' },
    { q: 'Scrie treptele de la localitate la continent.', r: 'Sat (sau oraș) → comună → județ → regiune → țară → continent.' },
    { q: 'Câte județe are România și care este capitala?', r: '41 de județe și municipiul București, care este capitala.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Sat → comună → județ → regiune → țară → continent.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Localitatea în care te-ai născut se numește:', null, 'localitate natală', ['capitală', 'regiune'], 'Natal înseamnă legat de naștere.'),
    e('Capitala României este:', null, 'București', ['Brașov', 'Constanța']),
    e('Pe ce continent se află România?', null, 'Europa', ['Asia', 'Africa']),
    e('Pe hartă, nordul se află:', null, 'sus', ['jos', 'în stânga'], 'Nordul e sus, sudul jos, estul în dreapta, vestul în stânga.'),
    // mediu
    e('Mai multe sate cu o singură primărie formează:', null, 'o comună', ['un județ', 'o regiune istorică'], 'Comuna e formată din sate.'),
    e('Câte județe are România, pe lângă municipiul București?', null, 'patruzeci și unu', ['doisprezece', 'nouă'], 'Patruzeci și unu de județe și municipiul București.'),
    e('Care este o regiune istorică a României?', null, 'Oltenia', ['Câmpia Română', 'Europa'], 'Regiuni istorice: Moldova, Muntenia, Oltenia, Dobrogea, Transilvania și altele.'),
    e('Ce formează localitatea împreună cu împrejurimile ei?', null, 'orizontul local', ['continentul', 'județul'], 'Orizontul local e locul pe care îl cercetăm în drumeții.'),
    e('Orașul în care se află conducerea unui județ se numește:', null, 'reședința județului', ['comună', 'regiune'], 'Exemplu: reședința județului Cluj este Cluj-Napoca.'),
    e('Seara, Soarele apune spre:', null, 'vest', ['est', 'nord'], 'Soarele răsare la est și apune la vest.'),
    // de gândire
    e('Un oraș e aproape de marginea de jos a hărții României. În ce parte a țării e?', null, 'în sud', ['în nord', 'în est'], 'Pe hartă, sudul e jos.'),
    e('Banatul este:', null, 'o regiune istorică', ['un județ', 'o formă de relief'], 'Banatul e o regiune istorică din vestul țării.'),
    e('Vrei să afli pe ce stradă e biblioteca din orașul tău. Ce folosești?', null, 'planul orașului', ['harta României', 'harta Europei'], 'Harta țării cuprinde prea mult loc ca să arate străzile.'),
    e('Care ordine merge de la mare la mic?', null, 'țară, județ, comună, sat', ['sat, comună, județ, țară', 'județ, țară, sat, comună'], 'De la mare la mic: țara cuprinde județele, județul cuprinde comunele, comuna cuprinde satele.'),
  ];
}
