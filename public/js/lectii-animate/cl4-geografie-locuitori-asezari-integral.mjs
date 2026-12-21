// Geografie, clasa a IV-a (varianta Integrală): Locuitorii și așezările omenești ale României — toată lecția, concis.
// Ce știm deja: locuitori, așezări omenești (sate și orașe), 41 de județe și municipiul București. Locuitorii:
// recensământul; aproximativ nouăsprezece milioane; numărul a scăzut (mai puține nașteri, plecări în alte țări);
// românii și minoritățile naționale (maghiarii – cea mai mare, mai ales în Harghita, Covasna, Mureș; romii; germanii;
// ucrainenii; sârbii; rușii-lipoveni; turcii și tătarii); aceleași drepturi; limba oficială; școala în limba maternă.
// Unde trăiesc oamenii: mulți la câmpie, pe dealuri, în văi și depresiuni; puțini la munte și în Deltă; în orașe, mulți
// pe un loc mic; puțin peste jumătate la oraș. Satele (așezări rurale; adunate, răsfirate, risipite); comuna, primăria,
// satul reședință de comună. Orașele (așezări urbane), municipiile, reședințele de județ, capitala București și orașele
// mari; porturi, stațiuni, orașe vechi. Ocupațiile: la sat (agricultură, creșterea animalelor, lemnul, pescuitul), la
// oraș (industrie, construcții, transporturi, comerț, servicii); legăturile sat – oraș. Exersăm și capcane.
// Varianta De bază: cl4-geografie-locuitori-asezari. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-locuitori-asezari-integral', baza: 'cl4-geografie-locuitori-asezari', titlu: 'Locuitorii și așezările României', icon: '🏘️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-locuitori-asezari'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Locuitorii României', 'Unde trăiesc oamenii', 'Satele și comunele', 'Orașele', 'Ocupațiile oamenilor', 'Exersăm și capcane', 'Fișa lecției'];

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
const pe = (k, w, x, y, bg = '#ffffff', m = 12) => ({ k, w, box: true, bg, m, ...P(x, y) });
// harta fizică, schematic: câmpiile verzi, dealurile și podișurile galbene, Carpații maro, Delta Dunării
const CARP = 'M180 42 230 78 259 126 276 168 255 189 222 189 180 189 138 198 108 216 96 219 M96 219 117 180 121 138 138 105';
const DEAL = 'M163 48 201 60 264 72 293 120 301 168 285 207 222 216 163 222 125 234 87 198 91 144 104 96 121 72Z';
const RELIEF = `<defs><clipPath id="ro"><path d="${RO}"/></clipPath></defs><g clip-path="url(#ro)"><rect width="440" height="305" fill="#86efac"/><path d="${DEAL}" fill="#fde68a"/><path d="M296 48 330 75 352 100 356 150 346 185 305 182 292 120Z" fill="#fde68a"/><ellipse cx="362" cy="248" rx="28" ry="30" fill="#fde68a"/><path d="${CARP}" fill="none" stroke="#b45309" stroke-width="26" stroke-linejoin="round" stroke-linecap="round"/><path d="M383 197 L420 190 L420 228 L392 222Z" fill="#5eead4"/></g>`;
// orașele mari, pe hartă (capitala cu stea)
const ORASE = (lum = []) => [
  ...oras('buc', 'București', 268, 250, '⭐', 20, lum.includes('buc')), ...oras('cj', 'Cluj-Napoca', 163, 110, '🔴', 14, lum.includes('cj')),
  ...oras('is', 'Iași', 331, 86, '🔴', 14, lum.includes('is')), ...oras('tm', 'Timișoara', 63, 171, '🔴', 14, lum.includes('tm')),
  ...oras('ct', 'Constanța', 375, 265, '🔴', 14, lum.includes('ct')), ...oras('cv', 'Craiova', 171, 257, '🔴', 14, lum.includes('cv')),
  ...oras('bv', 'Brașov', 247, 177, '🔴', 14, lum.includes('bv')), ...oras('gl', 'Galați', 350, 190, '🔴', 14, lum.includes('gl')),
];
const STIM = [ob('s1', '👨‍👩‍👧', 'locuitorii', 170, 120, 90), ob('s2', '🏘️', 'așezările omenești', 454, 120, 90), et('s3', 'sate și orașe', 454, 250, '#bbf7d0', 18), et('s4', 'oamenii care trăiesc într-un loc', 170, 250, '#bfdbfe', 15), et('s5', 'România: 41 de județe și municipiul București', 312, 320, '#fde68a', 17)];
const NUMAR = [et('n1', 'RECENSĂMÂNTUL: numărarea tuturor locuitorilor', 312, 70, '#e0f2fe', 18), et('n2', 'aproximativ 19 milioane de locuitori', 312, 150, '#fde68a', 22), obi('n3', '👶', 'se nasc mai puțini copii', 200, 250, 60), obi('n4', '✈️', 'mulți pleacă să lucreze în alte țări', 424, 250, 60)];
const MINORITATI = [
  et('m0', 'cei mai mulți: români', 312, 40, '#fde68a', 21),
  et('m1', 'maghiari: Harghita, Covasna, Mureș', 312, 95, '#bbf7d0', 17), et('m2', 'romi: în toată țara', 160, 145, '#bfdbfe', 16), et('m3', 'germani: Transilvania, Banat', 450, 145, '#fecaca', 16),
  et('m4', 'ucraineni: Maramureș, Bucovina', 160, 195, '#fbcfe8', 16), et('m5', 'sârbi: Banat', 450, 195, '#ddd6fe', 16),
  et('m6', 'ruși-lipoveni: Delta Dunării', 160, 245, '#99f6e4', 16), et('m7', 'turci și tătari: Dobrogea', 450, 245, '#fed7aa', 16),
  et('m8', 'limba oficială: limba română', 312, 310, '#ffffff', 19),
];
const DESIMEA = [
  obi('d1', '🌾', 'câmpii, dealuri, văi', 130, 100, 70), obi('d2', '🏔️', 'munții înalți', 312, 100, 70), obi('d3', '🛶', 'Delta Dunării', 494, 100, 70),
  et('d5', 'mulți locuitori', 130, 190, '#bbf7d0', 16), et('d6', 'puțini locuitori', 312, 190, '#fecaca', 16), et('d7', 'puțini locuitori', 494, 190, '#fecaca', 16),
  et('d4', 'în orașe: mulți oameni pe un loc mic', 312, 270, '#bfdbfe', 19), et('d8', 'puțin peste jumătate trăiesc la oraș', 312, 325, '#fde68a', 17),
];
// felurile satelor, după cum stau casele (desen 600 × 230)
const casa = (x, y) => `<rect x="${x}" y="${y}" width="12" height="10" fill="#fef3c7"/><polygon points="${x - 2},${y} ${x + 6},${y - 7} ${x + 14},${y}" fill="#dc2626"/>`;
const ADUNAT = Array.from({ length: 20 }, (_, i) => casa(30 + (i % 5) * 26, 50 + Math.floor(i / 5) * 26)).join('');
const RASFIRAT = '<path d="M215 170 Q260 120 300 110 T385 40" fill="none" stroke="#60a5fa" stroke-width="5"/>' + [[220, 145], [250, 130], [262, 100], [295, 125], [310, 85], [340, 95], [350, 60], [375, 70], [380, 30]].map(([x, y]) => casa(x, y)).join('');
const RISIPIT = '<path d="M410 175 L470 60 L520 110 L560 40 L600 175Z" fill="#a3a3a3"/>' + [[430, 150], [478, 95], [530, 140], [560, 75], [500, 60]].map(([x, y]) => casa(x, y)).join('');
const SATE = { k: 'sate', img: svg(`<rect width="600" height="180" fill="#86efac"/>${ADUNAT}${RASFIRAT}${RISIPIT}<text x="95" y="210" font-size="20" font-family="Arial" font-weight="700" fill="#fef3c7" text-anchor="middle">adunat</text><text x="300" y="210" font-size="20" font-family="Arial" font-weight="700" fill="#fef3c7" text-anchor="middle">răsfirat</text><text x="505" y="210" font-size="20" font-family="Arial" font-weight="700" fill="#fef3c7" text-anchor="middle">risipit</text>`, 600, 230), x: 312, y: 150, m: 600, h: 230 };
const SATE_ET = [et('t1', 'câmpie: case lipite', 105, 310, '#bbf7d0', 14), et('t2', 'deal: case depărtate', 312, 310, '#fef3c7', 14), et('t3', 'munte: case izolate', 520, 310, '#e5e7eb', 14)];
const SAT = [ob('a1', '🏡', 'case cu curți și grădini', 130, 110, 80), ob('a2', '🌾', 'câmpuri, livezi, pășuni', 312, 110, 80), ob('a3', '🐄', 'animale', 494, 110, 80), et('a4', 'SATUL: așezare rurală', 312, 270, '#bbf7d0', 22)].map((o) => ({ ...o, cls: 'ingust' }));
const COMUNA = [ob('c1', '🏡', 'satul A', 110, 110, 60), ob('c2', '🏛️', 'satul reședință: primăria', 312, 110, 60), ob('c3', '🏡', 'satul B', 514, 110, 60), et('c4', 'COMUNA: mai multe sate, o singură primărie', 312, 250, '#fde68a', 19), et('c5', 'condusă de primar', 312, 310, '#ffffff', 18)].map((o) => ({ ...o, cls: 'ingust' }));
const ORAS = [ob('o1', '🏢', 'blocuri', 90, 100, 60), ob('o2', '🏭', 'fabrici', 236, 100, 60), ob('o3', '🏥', 'spitale', 388, 100, 60), ob('o4', '🎭', 'teatre', 534, 100, 60), et('o5', 'ORAȘUL: așezare urbană', 312, 220, '#bfdbfe', 22), et('o6', 'MUNICIPIUL: oraș mare și important', 312, 290, '#fde68a', 19)];
const RESEDINTA = [et('r0', 'REȘEDINȚA JUDEȚULUI: orașul unde e conducerea', 312, 70, '#fde68a', 17), et('r1', 'județul Iași → orașul Iași', 312, 150, '#ffffff', 20), et('r2', 'județul Brașov → orașul Brașov', 312, 210, '#ffffff', 20), et('r3', 'județul Cluj → orașul Cluj-Napoca', 312, 270, '#ffffff', 20)];
const FELURI = [obi('f1', '🚢', 'porturi: Constanța, Galați, Brăila', 112, 110), obi('f2', '⛷️', 'stațiuni: Sinaia, Băile Herculane', 312, 110), obi('f3', '🏰', 'orașe vechi: Sighișoara', 512, 110), et('f4', 'orașele sunt de mai multe feluri', 312, 280, '#bfdbfe', 19)];
const LA_SAT = [ob('l1', '🚜', 'agricultori', 90, 110, 60), ob('l2', '🐑', 'crescători de animale', 236, 110, 60), ob('l3', '🪵', 'lucrul lemnului', 388, 110, 60), ob('l4', '🎣', 'pescari, în Deltă', 534, 110, 60), et('l5', 'ocupații de la sat', 312, 270, '#bbf7d0', 21)].map((o) => ({ ...o, cls: 'ingust' }));
const LA_ORAS = [ob('u1', '🏭', 'fabrici, uzine', 90, 110, 60), ob('u2', '🏗️', 'construcții', 236, 110, 60), ob('u3', '🚌', 'transporturi', 388, 110, 60), ob('u4', '🏥', 'medici, profesori', 534, 110, 60), et('u5', 'ocupații de la oraș: mărfuri și servicii', 312, 270, '#bfdbfe', 19)].map((o) => ({ ...o, cls: 'ingust' }));
const LEGATURI = [ob('g1', '🏡', 'satul', 140, 130, 90), ob('g2', '🏙️', 'orașul', 484, 130, 90), et('g3', 'hrană ➜', 312, 100, '#bbf7d0', 20), et('g4', '⬅ unelte, haine, servicii', 312, 160, '#bfdbfe', 18), et('g5', 'legate prin drumuri și căi ferate', 312, 290, '#fde68a', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi. Azi călătorim prin țară, ca să aflăm cine sunt locuitorii României, unde trăiesc ei, cum arată satele și orașele și cu ce se ocupă oamenii.', s: { obiecte: [ob('a', '👫', '', 200, 160, 110), ob('b', '🏘️', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Bunicii mei stau la sat, iar noi stăm la oraș. Unde trăiesc mai mulți oameni?' },
  { c: 'B', poza: 'bucuros', t: 'Bună întrebare! O aflăm pe drum.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știm că locuitorii sunt oamenii care trăiesc într-un loc. Locurile în care oamenii și-au făcut case și trăiesc împreună se numesc așezări omenești: satele și orașele. Mai știm că România are patruzeci și unu de județe și municipiul București.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Ce sunt așezările omenești?', var: ['satele și orașele', 'munții și dealurile', 'râurile și lacurile'], corect: 'satele și orașele', bine: 'Corect! Acolo oamenii și-au făcut case și trăiesc împreună.', rau: 'Munții și râurile țin de natură. Așezările omenești sunt satele și orașele.' }, s: { obiecte: STIM } },

  // Locuitorii României
  { cap: 2, c: 'B', poza: 'arata', t: 'Numărul locuitorilor se află prin recensământ, o numărătoare a tuturor oamenilor din țară, făcută cam o dată la zece ani. România are aproximativ nouăsprezece milioane de locuitori.', s: { obiecte: NUMAR.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'În ultimii ani, numărul locuitorilor a scăzut, pentru că se nasc mai puțini copii, iar mulți oameni au plecat să lucreze în alte țări.', s: { obiecte: NUMAR } },
  { c: 'B', q: { text: 'Cum se numește numărătoarea tuturor locuitorilor unei țări?', var: ['recensământ', 'inventar', 'catalog'], corect: 'recensământ', bine: 'Corect! Recensământul se face cam o dată la zece ani.', rau: 'Catalogul e la școală, iar inventarul e pentru lucruri. Numărarea locuitorilor se numește recensământ.' }, s: { obiecte: NUMAR } },
  { c: 'B', poza: 'arata', t: 'Cei mai mulți locuitori sunt români. Alături de ei trăiesc, de foarte mult timp, și alte popoare, numite minorități naționale. Cea mai mare minoritate este a maghiarilor, care trăiesc mai ales în județele Harghita, Covasna și Mureș.', s: { obiecte: MINORITATI.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Romii trăiesc în toată țara. Germanii trăiesc mai ales în Transilvania și în Banat, ucrainenii în Maramureș și Bucovina, sârbii în Banat, rușii-lipoveni în Delta Dunării, iar turcii și tătarii în Dobrogea.', s: { obiecte: MINORITATI.slice(0, 8) } },
  { c: 'B', poza: 'arata', t: 'Toți sunt cetățeni ai României și au aceleași drepturi. Limba oficială a țării este limba română, dar copiii minorităților pot învăța la școală și în limba lor maternă.', s: { obiecte: MINORITATI } },
  { c: 'B', q: { text: 'Care este cea mai mare minoritate națională din România?', var: ['maghiarii', 'turcii', 'sârbii'], corect: 'maghiarii', bine: 'Corect! Maghiarii trăiesc mai ales în Harghita, Covasna și Mureș.', rau: 'Turcii și sârbii sunt minorități mai mici. Cea mai mare minoritate este a maghiarilor.' }, s: { obiecte: MINORITATI } },
  { c: 'B', q: { text: 'Care este limba oficială a României?', var: ['limba română', 'limba maghiară', 'limba engleză'], corect: 'limba română', bine: 'Bravo! Limba oficială a țării este limba română.', rau: 'Unii copii învață și în limba lor maternă, dar limba oficială a țării este limba română.' }, s: { obiecte: cu(MINORITATI, 'm8', { lumina: true }) } },

  // Unde trăiesc oamenii
  { cap: 3, c: 'B', poza: 'arata', t: 'Oamenii nu sunt răspândiți la fel peste tot. Mulți trăiesc la câmpie și pe dealuri, unde terenul e bun pentru agricultură, clima e mai blândă și drumurile se fac ușor. Mulți trăiesc și în văile râurilor și în depresiunile dintre munți.', s: { obiecte: DESIMEA.slice(0, 7) } },
  { c: 'B', poza: 'arata', t: 'Puțini oameni trăiesc sus, la munte, unde e frig și pantele sunt abrupte, și în Delta Dunării, unde e multă apă și puțin uscat. În orașe, mulți oameni trăiesc pe un loc mic, în blocuri. Azi, puțin mai mult de jumătate dintre locuitori trăiesc la oraș.', s: { obiecte: cu(DESIMEA, ['d6', 'd7'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce trăiesc mulți oameni la câmpie?', var: ['terenul e bun pentru agricultură', 'acolo e cel mai frig', 'acolo nu sunt drumuri'], corect: 'terenul e bun pentru agricultură', bine: 'Bravo! Terenul bun, clima blândă și drumurile ușor de făcut atrag oamenii.', rau: 'La câmpie e mai cald, iar drumurile se fac ușor. Oamenii vin acolo pentru că terenul e bun pentru agricultură.' }, s: { obiecte: DESIMEA } },
  { c: 'B', q: { text: 'Unde trăiesc puțini oameni, deși locul e întins?', var: ['în Delta Dunării', 'în București', 'în Câmpia Română'], corect: 'în Delta Dunării', bine: 'Corect! În Deltă e multă apă și puțin uscat.', rau: 'Bucureștiul și Câmpia Română au mulți locuitori. În Delta Dunării, deși e întinsă, trăiesc puțini oameni.' }, s: { obiecte: DESIMEA } },

  // Satele și comunele
  { cap: 4, c: 'B', poza: 'arata', t: 'Satele sunt așezări rurale. Au case cu curți și grădini, iar în jur sunt câmpuri, livezi, pășuni și păduri. Mulți săteni lucrează pământul și cresc animale.', s: { obiecte: SAT } },
  { c: 'B', poza: 'arata', t: 'După cum stau casele, satele pot fi adunate, cu casele lipite unele de altele, mai ales la câmpie; răsfirate, cu casele mai depărtate, pe dealuri și de-a lungul văilor; sau risipite, cu case singuratice, sus pe munte.', s: { obiecte: [SATE, ...SATE_ET] } },
  { c: 'B', q: { text: 'Cum sunt de obicei satele de sus, de pe munte?', var: ['risipite, cu casele departe unele de altele', 'adunate, cu casele lipite', 'cu blocuri înalte'], corect: 'risipite, cu casele departe unele de altele', bine: 'Corect! Pe munte, casele stau singuratice, lângă pășuni.', rau: 'Satele adunate sunt la câmpie, iar blocurile la oraș. Pe munte, satele sunt risipite.' }, s: { obiecte: [SATE, ...cu(SATE_ET, 't3', { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Mai multe sate formează o comună. Comuna are o singură primărie, condusă de primar. Primăria se află în satul cel mai important, numit reședința comunei.', s: { obiecte: COMUNA } },
  { c: 'B', q: { text: 'Ce formează mai multe sate cu o singură primărie?', var: ['o comună', 'un județ', 'o capitală'], corect: 'o comună', bine: 'Bravo! Comuna e formată din sate.', rau: 'Județul e mult mai mare, iar capitala e un oraș. Mai multe sate cu o singură primărie formează o comună.' }, s: { obiecte: COMUNA } },

  // Orașele
  { cap: 5, c: 'B', poza: 'arata', t: 'Orașele sunt așezări urbane. Au mulți locuitori, străzi, blocuri, fabrici, magazine, spitale, școli, universități, teatre și muzee. Orașele mari și importante se numesc municipii.', s: { obiecte: ORAS } },
  { c: 'B', poza: 'arata', t: 'Fiecare județ are un oraș de reședință, unde se află conducerea județului. Uneori județul are același nume ca reședința lui, ca județul Iași, cu orașul Iași, sau județul Brașov, cu orașul Brașov.', s: { obiecte: RESEDINTA } },
  { c: 'B', poza: 'arata', t: 'Capitala României este Bucureștiul, cel mai mare oraș al țării. Aici se află Parlamentul, Guvernul și Președinția. Alte orașe mari sunt Cluj-Napoca, Iași, Timișoara, Constanța, Craiova, Brașov și Galați.', s: { obiecte: [harta(RELIEF), ...ORASE(['buc'])] } },
  { c: 'B', poza: 'arata', t: 'Unele orașe sunt porturi: Constanța, la Marea Neagră, Galați și Brăila, la Dunăre. Altele sunt stațiuni, ca Sinaia, la munte, sau Băile Herculane, cu ape termale. Altele sunt foarte vechi, cu cetăți, ca Sighișoara.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Care este capitala României?', var: ['București', 'Cluj-Napoca', 'Iași'], corect: 'București', bine: 'Corect! Bucureștiul este capitala și cel mai mare oraș al țării.', rau: 'Clujul și Iașiul sunt orașe mari, dar capitala este una singură: Bucureștiul.' }, s: { obiecte: [harta(RELIEF), ...ORASE(['buc'])] } },
  { c: 'B', q: { text: 'Ce oraș este port la Marea Neagră?', var: ['Constanța', 'Brașov', 'Cluj-Napoca'], corect: 'Constanța', bine: 'Bravo! Constanța este portul de la Marea Neagră.', rau: 'Brașovul și Clujul sunt departe de mare. Portul de la Marea Neagră este Constanța.' }, s: { obiecte: [harta(RELIEF), ...ORASE(['ct'])] } },
  { c: 'B', q: { text: 'Cum se numește orașul în care se află conducerea unui județ?', var: ['reședința județului', 'comuna', 'satul'], corect: 'reședința județului', bine: 'Corect! Fiecare județ are o reședință.', rau: 'Comuna și satul sunt așezări mai mici. Orașul cu conducerea județului e reședința județului.' }, s: { obiecte: RESEDINTA } },

  // Ocupațiile oamenilor
  { cap: 6, c: 'B', poza: 'arata', t: 'La sat, mulți oameni lucrează în agricultură: cultivă grâu, porumb, legume și pomi fructiferi și cresc vaci, oi, porci și păsări. La munte, oamenii cresc oi și vaci și lucrează lemnul. În Deltă, pescuitul e o ocupație de bază.', s: { obiecte: LA_SAT } },
  { c: 'B', poza: 'arata', t: 'La oraș, mulți oameni lucrează în fabrici și uzine, în construcții, în transporturi, în magazine, în spitale, în școli și în birouri. Ei produc mărfuri sau oferă servicii pentru ceilalți.', s: { obiecte: LA_ORAS } },
  { c: 'B', q: { text: 'Ce ocupație de bază au mulți oameni din Delta Dunării?', var: ['pescuitul', 'creșterea oilor pe munte', 'lucrul în fabrici de mașini'], corect: 'pescuitul', bine: 'Corect! Apele Deltei sunt bogate în pește.', rau: 'În Deltă e multă apă și puțin uscat. Acolo, mulți oameni sunt pescari.' }, s: { obiecte: cu(LA_SAT, 'l4', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Bunicul meu e agricultor, iar mama e medic la spitalul din oraș. Și au nevoie unul de altul!' },
  { c: 'B', poza: 'arata', t: 'Exact! Satul dă orașului hrană, iar orașul dă satului unelte, haine, medicamente și servicii. Satele și orașele sunt legate prin drumuri și căi ferate.', s: { obiecte: LEGATURI } },
  { c: 'B', q: { text: 'Ce primește satul de la oraș?', var: ['unelte, haine și medicamente', 'grâu și lapte', 'pește din Deltă'], corect: 'unelte, haine și medicamente', bine: 'Bravo! Iar satul trimite orașului hrană.', rau: 'Grâul și laptele vin de la sat spre oraș. De la oraș, satul primește unelte, haine și medicamente.' }, s: { obiecte: LEGATURI } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Căutăm orașele pe hartă. Amintește-ți: sus e nordul, jos sudul, în dreapta estul, în stânga vestul.', s: { obiecte: [harta(RELIEF), ...ORASE()] } },
  { c: 'B', q: { text: 'Ce oraș mare se află în vestul țării?', var: ['Timișoara', 'Iași', 'Constanța'], corect: 'Timișoara', bine: 'Corect! Timișoara este în vest, în Câmpia de Vest.', rau: 'Vestul e în stânga hărții. Acolo este Timișoara.' }, s: { obiecte: [harta(RELIEF), ...ORASE(['tm'])] } },
  { c: 'B', q: { text: 'Ce oraș mare se află în estul țării, în Moldova?', var: ['Iași', 'Craiova', 'Timișoara'], corect: 'Iași', bine: 'Bravo! Iașiul este în est.', rau: 'Estul e în dreapta hărții. Acolo, în Moldova, este Iașiul.' }, s: { obiecte: [harta(RELIEF), ...ORASE(['is'])] } },
  { c: 'B', poza: 'arata', t: 'Prima capcană: un oraș mare nu e neapărat capitală. România are o singură capitală, Bucureștiul. A doua: un loc întins nu are neapărat mulți locuitori. Delta e întinsă, dar are puțini oameni, iar un oraș ocupă un loc mic, dar are foarte mulți.', s: { obiecte: [obi('x1', '🛶', 'Delta: loc mare, puțini oameni', 170, 140, 90), obi('x2', '🏙️', 'orașul: loc mic, mulți oameni', 454, 140, 90)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: comuna nu este un oraș. Comuna e formată din sate, iar oamenii de acolo locuiesc la sat.', s: { obiecte: COMUNA } },
  { c: 'B', q: { text: 'Care afirmație este adevărată?', var: ['Comuna este formată din sate', 'Comuna este un oraș mare', 'Orice oraș mare este capitală'], corect: 'Comuna este formată din sate', bine: 'Corect! Ai ocolit capcanele.', rau: 'Comuna nu e oraș, iar capitala e una singură. Adevărat e că o comună e formată din sate.' } },
  { c: 'B', poza: 'arata', t: 'Acum gândește-te la localitatea ta, {nume}. Este sat sau oraș? În ce județ se află? Care e reședința județului tău? Ce ocupații au oamenii de acolo?', s: { obiecte: [ob('p1', '🏡', 'sat?', 160, 140, 90), ob('p2', '🏙️', 'oraș?', 464, 140, 90), et('p3', 'județul meu și reședința lui', 312, 280, '#fde68a', 20)] } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre locuitorii și așezările României.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Aproximativ 19 milioane de locuitori, numărați prin recensământ.', 'Cei mai mulți sunt români; minorități: maghiari, romi, germani, ucraineni și alții.', 'Limba oficială: limba română.', 'Mulți oameni la câmpie, pe dealuri, în văi; puțini la munte și în Deltă.', 'Sate: adunate, răsfirate, risipite. Mai multe sate formează o comună.', 'Orașe, municipii, reședințe de județ; capitala: București.', 'La sat: agricultură. La oraș: fabrici, construcții, transporturi, servicii.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['recensământ: numărarea tuturor locuitorilor', 'minoritate națională: popor care trăiește alături de români', 'așezare rurală: satul', 'așezare urbană: orașul', 'municipiu: oraș mare și important', 'reședință: localitatea unde e conducerea comunei sau a județului'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'România are aproximativ 19 milioane de locuitori. Ei sunt numărați prin recensământ.',
    'Cei mai mulți locuitori sunt români. Minorități naționale: maghiarii (cea mai mare), romii, germanii, ucrainenii, sârbii, rușii-lipoveni, turcii, tătarii și alții.',
    'Limba oficială este limba română; toți cetățenii au aceleași drepturi.',
    'Mulți oameni trăiesc la câmpie, pe dealuri, în văi și depresiuni; puțini la munte și în Delta Dunării. Puțin peste jumătate trăiesc la oraș.',
    'Satele (așezări rurale) pot fi adunate, răsfirate sau risipite. Mai multe sate cu o singură primărie formează o comună.',
    'Orașele (așezări urbane); municipiile sunt orașe mari. Fiecare județ are o reședință. Capitala este Bucureștiul.',
    'La sat: agricultură, creșterea animalelor, lucrul lemnului, pescuitul. La oraș: industrie, construcții, transporturi, comerț, servicii.',
  ],
  cuvinte: [
    { cuvant: 'recensământ', sens: 'numărarea tuturor locuitorilor unei țări' },
    { cuvant: 'minoritate națională', sens: 'popor care trăiește de mult timp în România, alături de români' },
    { cuvant: 'așezare rurală', sens: 'satul' },
    { cuvant: 'așezare urbană', sens: 'orașul' },
    { cuvant: 'municipiu', sens: 'oraș mare și important' },
    { cuvant: 'reședință de județ', sens: 'orașul în care se află conducerea județului' },
  ],
  intrebari: [
    { q: 'Câți locuitori are România, aproximativ?', r: 'Aproximativ 19 milioane.' },
    { q: 'Ce formează mai multe sate cu o singură primărie?', r: 'O comună.' },
    { q: 'De ce trăiesc puțini oameni la munte?', r: 'Pentru că e frig, pantele sunt abrupte și pământul e greu de lucrat.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Capitala: București. Așezări: sate (adunate, răsfirate, risipite), comune, orașe, municipii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care este capitala României?', null, 'București', ['Craiova', 'Galați']),
    e('Care este limba oficială a României?', null, 'limba română', ['limba germană', 'limba engleză']),
    e('Ce formează mai multe sate cu o singură primărie?', null, 'o comună', ['un județ', 'o capitală'], 'Mai multe sate cu o singură primărie formează o comună.'),
    e('Satul este o așezare:', null, 'rurală', ['urbană', 'portuară'], 'Rural: de la sat. Urban: de la oraș.'),
    // mediu
    e('Câți locuitori are România, aproximativ?', null, 'aproximativ nouăsprezece milioane', ['aproximativ două milioane', 'aproximativ o sută de milioane'], 'Aproximativ nouăsprezece milioane.'),
    e('Ce oraș este port la Marea Neagră?', null, 'Constanța', ['Timișoara', 'Iași']),
    e('Cum se numește orașul principal al unui județ?', null, 'reședința județului', ['comuna', 'satul'], 'Fiecare județ are o reședință.'),
    e('Cum se numește numărarea tuturor locuitorilor?', null, 'recensământ', ['catalog', 'concurs']),
    e('Care este cea mai mare minoritate națională din România?', null, 'maghiarii', ['sârbii', 'tătarii'], 'Maghiarii trăiesc mai ales în Harghita, Covasna și Mureș.'),
    e('Un sat cu casele lipite unele de altele, la câmpie, este un sat:', null, 'adunat', ['risipit', 'răsfirat'], 'Adunat: casele sunt lipite, mai ales la câmpie.'),
    // de gândire
    e('Unde trăiesc puțini oameni, deși locul e întins?', null, 'în Delta Dunării', ['în București', 'în Câmpia Română'], 'În Deltă e multă apă și puțin uscat.'),
    e('Care oraș e în vestul țării?', null, 'Timișoara', ['Iași', 'Galați'], 'Vestul e în stânga hărții.'),
    e('De ce satele de munte sunt risipite?', null, 'casele stau lângă pășuni, pe pante', ['acolo sunt multe blocuri', 'acolo e câmpie netedă'], 'Pe munte, fiecare gospodărie stă lângă pășunea ei.'),
    e('Ce primește orașul de la sat?', null, 'hrană', ['fabrici', 'teatre'], 'Satul dă hrană; orașul dă unelte, haine, servicii.'),
  ];
}
