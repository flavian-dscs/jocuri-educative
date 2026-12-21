// Geografie, clasa a IV-a (varianta Completă): Locuitorii și așezările omenești ale României, pe larg. Aproximativ
// nouăsprezece milioane de locuitori; românii și minoritățile naționale; limba oficială. Unde trăiesc mulți și unde
// trăiesc puțini oameni, și de ce. Satele, comunele, orașele și municipiile; județele și reședințele lor; capitala
// București și orașele mari pe hartă; ocupațiile oamenilor la sat și la oraș. Exersăm: găsim orașele pe hartă.
// Capcane: un oraș mare nu e neapărat capitală; un loc întins nu are neapărat mulți locuitori; comuna nu e un oraș.
// Aplicăm: localitatea mea. Varianta De bază: cl4-geografie-locuitori-asezari. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-locuitori-asezari-complet', baza: 'cl4-geografie-locuitori-asezari', titlu: 'Locuitorii și așezările României', icon: '🏘️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-locuitori-asezari'] };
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
// orașele mari, pe hartă (capitala cu stea)
const ORASE = (lum = []) => [
  ...oras('buc', 'București', 268, 250, '⭐', 20, lum.includes('buc')), ...oras('cj', 'Cluj-Napoca', 163, 110, '🔴', 14, lum.includes('cj')),
  ...oras('is', 'Iași', 331, 86, '🔴', 14, lum.includes('is')), ...oras('tm', 'Timișoara', 63, 171, '🔴', 14, lum.includes('tm')),
  ...oras('ct', 'Constanța', 375, 265, '🔴', 14, lum.includes('ct')), ...oras('cv', 'Craiova', 171, 257, '🔴', 14, lum.includes('cv')),
  ...oras('bv', 'Brașov', 247, 177, '🔴', 14, lum.includes('bv')), ...oras('gl', 'Galați', 350, 190, '🔴', 14, lum.includes('gl')),
];
// unde trăiesc mulți și unde trăiesc puțini oameni
const DESIMEA = [
  ob('d1', '🌾', 'câmpii și dealuri', 130, 110, 80), ob('d2', '🏔️', 'munții înalți', 312, 110, 80), ob('d3', '🛶', 'Delta Dunării', 494, 110, 80),
  et('d5', 'mulți locuitori', 130, 200, '#bbf7d0', 17), et('d6', 'puțini locuitori', 312, 200, '#fecaca', 17), et('d7', 'puțini locuitori', 494, 200, '#fecaca', 17),
  et('d4', 'în orașe, mulți oameni trăiesc pe un loc mic', 312, 290, '#bfdbfe', 19),
];
const SAT_ORAS = [ob('s1', '🏡', 'satul', 180, 120, 100), ob('s2', '🏙️', 'orașul', 444, 120, 100), et('s3', 'case, grădini, câmpuri, animale', 180, 250, '#bbf7d0', 15), et('s4', 'blocuri, fabrici, spitale, teatre', 444, 250, '#bfdbfe', 15)];
const MINORITATI = [et('m1', 'maghiari', 130, 90, '#bbf7d0', 18), et('m2', 'romi', 312, 90, '#bfdbfe', 18), et('m3', 'ucraineni', 494, 90, '#fbcfe8', 18), et('m4', 'germani', 130, 160, '#fecaca', 18), et('m5', 'ruși-lipoveni', 312, 160, '#fde68a', 18), et('m6', 'turci, tătari', 494, 160, '#ddd6fe', 18), et('m7', 'sârbi și alții', 312, 230, '#e5e7eb', 18), et('m8', 'limba oficială: limba română', 312, 300, '#ffffff', 20)];
const TREPTE = [ob('t1', '🏡', 'satul', 110, 110, 70), ob('t2', '🏘️', 'comuna: mai multe sate', 312, 110, 70), ob('t3', '🏙️', 'orașul', 514, 110, 70), et('t4', 'municipiu: oraș mare și important', 312, 220, '#bfdbfe', 18), et('t5', 'România: 41 de județe și municipiul București', 312, 295, '#fde68a', 18)];
const MESERII = [ob('o1', '🚜', 'agricultori', 110, 110, 70), ob('o2', '🐄', 'crescători de animale', 250, 110, 70), ob('o3', '🏭', 'muncitori', 390, 110, 70), ob('o4', '🏥', 'medici, profesori', 530, 110, 70), et('o5', 'la sat', 180, 230, '#bbf7d0', 20), et('o6', 'mai ales la oraș', 460, 230, '#bfdbfe', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Azi pornim în călătorie prin țară, ca să aflăm cine sunt locuitorii României, unde trăiesc ei și cum arată satele și orașele lor.', s: { obiecte: [ob('a', '👫', '', 200, 160, 110), ob('b', '🏘️', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Bunicii mei stau la sat, iar noi stăm la oraș. Oare unde trăiesc mai mulți oameni?' },
  { c: 'B', poza: 'arata', t: 'Bună întrebare! Hai să aflăm pas cu pas.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'România are aproximativ nouăsprezece milioane de locuitori. Majoritatea sunt români. Alături de ei trăiesc și alte popoare, numite minorități naționale.', s: { obiecte: [et('n1', 'aproximativ 19 milioane de locuitori', 312, 90, '#fde68a', 24), ob('n2', '🧑‍🤝‍🧑', 'majoritatea: români', 312, 220, 90)] } },
  { c: 'B', poza: 'arata', t: 'Printre minorități sunt maghiarii, romii, ucrainenii, germanii, rușii-lipoveni, turcii, tătarii, sârbii și alții. Unii copii învață la școală și în limba lor maternă. Limba oficială a țării este limba română.', s: { obiecte: MINORITATI } },
  { c: 'B', q: { text: 'Cum se numesc popoarele care trăiesc în România alături de români?', var: ['minorități naționale', 'turiști', 'vecini'], corect: 'minorități naționale', bine: 'Corect! Ele trăiesc aici de mult timp și sunt cetățeni ai României.', rau: 'Turiștii doar ne vizitează, iar vecinii sunt țările din jur. Ele se numesc minorități naționale.' } },
  { c: 'B', poza: 'arata', t: 'Oamenii nu sunt răspândiți la fel peste tot. La câmpie și pe dealuri, terenul e bun pentru agricultură, clima e mai blândă, iar drumurile se fac ușor. Acolo trăiesc mulți oameni.', s: { obiecte: DESIMEA } },
  { c: 'B', poza: 'arata', t: 'Sus, la munte, e frig și pantele sunt abrupte. În Delta Dunării e multă apă și puțin uscat. De aceea acolo trăiesc puțini oameni. Iar în orașe, mulți oameni locuiesc pe un loc mic, în blocuri.', s: { obiecte: cu(DESIMEA, ['d6', 'd7'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce trăiesc mulți oameni la câmpie?', var: ['terenul e bun pentru agricultură', 'acolo e cel mai frig', 'acolo nu sunt drumuri'], corect: 'terenul e bun pentru agricultură', bine: 'Bravo! Terenul bun, clima blândă și drumurile ușor de făcut atrag oamenii.', rau: 'La câmpie e mai cald, iar drumurile se fac ușor. Oamenii vin acolo pentru că terenul e bun pentru agricultură.' } },
  { c: 'B', poza: 'arata', t: 'Așezările omenești sunt satele și orașele. Mai multe sate, cu o singură primărie, formează o comună. Orașele cele mai mari și mai importante se numesc municipii.', s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Țara e împărțită în patruzeci și unu de județe și municipiul București. Fiecare județ are un oraș principal, numit reședința județului, unde se află conducerea județului.', s: { obiecte: cu(TREPTE, 't5', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește un oraș mare și important?', var: ['municipiu', 'comună', 'sat'], corect: 'municipiu', bine: 'Corect! Orașele mari și importante sunt municipii.', rau: 'Satul și comuna sunt așezări rurale. Un oraș mare și important se numește municipiu.' } },
  { c: 'B', poza: 'arata', t: 'Capitala României este Bucureștiul, cel mai mare oraș al țării. Alte orașe mari sunt Cluj-Napoca, Iași, Timișoara, Constanța, Craiova, Brașov și Galați.', s: { obiecte: [harta(RELIEF), ...ORASE(['buc'])] } },
  { c: 'B', poza: 'arata', t: 'La sat, mulți oameni lucrează pământul și cresc animale. La oraș, mulți lucrează în fabrici, în magazine, în spitale, în școli și în birouri.', s: { obiecte: MESERII } },
  { c: 'B', q: { text: 'Ce fac mulți oameni de la sat?', var: ['lucrează pământul și cresc animale', 'conduc vapoare pe mare', 'lucrează în teatre'], corect: 'lucrează pământul și cresc animale', bine: 'Bravo! Agricultura și creșterea animalelor sunt ocupații de la sat.', rau: 'La sat, mulți oameni lucrează pământul și cresc animale.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum căutăm orașele pe hartă. Amintește-ți: sus e nordul, jos sudul, în dreapta estul, în stânga vestul.', s: { obiecte: [harta(RELIEF), ...ORASE()] } },
  { c: 'B', q: { text: 'Ce oraș mare se află în vestul țării?', var: ['Timișoara', 'Iași', 'Constanța'], corect: 'Timișoara', bine: 'Corect! Timișoara este în vest, în Câmpia de Vest.', rau: 'Vestul e în stânga hărții. Acolo este Timișoara.' }, s: { obiecte: [harta(RELIEF), ...ORASE(['tm'])] } },
  { c: 'B', q: { text: 'Ce oraș mare se află în estul țării, în Podișul Moldovei?', var: ['Iași', 'Craiova', 'Timișoara'], corect: 'Iași', bine: 'Bravo! Iașiul este în est.', rau: 'Estul e în dreapta hărții. Acolo, în Podișul Moldovei, este Iașiul.' }, s: { obiecte: [harta(RELIEF), ...ORASE(['is'])] } },
  { c: 'B', q: { text: 'Ce oraș este port la Dunăre?', var: ['Galați', 'Cluj-Napoca', 'Brașov'], corect: 'Galați', bine: 'Corect! Galațiul este port la Dunăre, iar Constanța port la Marea Neagră.', rau: 'Clujul și Brașovul sunt departe de Dunăre. Port la Dunăre este Galațiul.' }, s: { obiecte: [harta(RELIEF), ...ORASE(['gl'])] } },
  { c: 'C', poza: 'bucuros', t: 'Iar Brașovul e chiar în mijloc, lângă munți!' },
  { c: 'B', poza: 'arata', t: 'Exact! Brașovul e înconjurat de Carpați, iar Clujul este în Transilvania.', s: { obiecte: [harta(RELIEF), ...ORASE(['bv', 'cj'])] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: un oraș mare nu e neapărat capitală. Clujul, Iașiul și Timișoara sunt orașe mari, dar România are o singură capitală: Bucureștiul.', s: { obiecte: [harta(RELIEF), ...ORASE(['buc'])] } },
  { c: 'B', q: { text: 'Care dintre aceste orașe este capitala României?', var: ['București', 'Iași', 'Timișoara'], corect: 'București', bine: 'Bravo! Iașiul și Timișoara sunt orașe mari, dar capitala e Bucureștiul.', rau: 'Iașiul și Timișoara sunt orașe mari, însă capitala este una singură: Bucureștiul.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un loc întins nu are neapărat mulți locuitori. Delta Dunării ocupă un loc mare pe hartă, dar acolo trăiesc puțini oameni. Un oraș ocupă un loc mic, dar are foarte mulți locuitori.', s: { obiecte: [ob('c1', '🛶', 'Delta: loc mare, puțini oameni', 170, 140, 90), ob('c2', '🏙️', 'orașul: loc mic, mulți oameni', 454, 140, 90)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: comuna nu este un oraș. Comuna e formată din mai multe sate, cu o singură primărie. Oamenii de acolo locuiesc tot la sat.', s: { obiecte: TREPTE } },
  { c: 'B', q: { text: 'Cineva locuiește într-un sat care, împreună cu alte trei sate, are o singură primărie. El locuiește într-o:', var: ['comună', 'capitală', 'municipiu'], corect: 'comună', bine: 'Corect! Mai multe sate cu o singură primărie formează o comună.', rau: 'Capitala și municipiul sunt orașe mari. Satele cu o singură primărie formează o comună.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum gândește-te la localitatea ta, {nume}. Este sat sau oraș? În ce județ se află? Care e reședința județului tău? Care e cel mai apropiat oraș mare?', s: { obiecte: [ob('p1', '🏡', 'sat?', 160, 140, 90), ob('p2', '🏙️', 'oraș?', 464, 140, 90), et('p3', 'județul meu și reședința lui', 312, 280, '#fde68a', 20)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu stau la oraș, iar bunicii stau într-un sat din aceeași comună cu alte sate. Am învățat și cum se numește reședința județului nostru!' },
  { c: 'B', q: { text: 'O familie vrea să locuiască aproape de port, ca să lucreze la vapoare, lângă Marea Neagră. În ce oraș se mută?', var: ['Constanța', 'Brașov', 'Cluj-Napoca'], corect: 'Constanța', bine: 'Bravo! Constanța este portul de la Marea Neagră.', rau: 'Brașovul și Clujul sunt departe de mare. Portul de la Marea Neagră este Constanța.' }, s: { obiecte: [harta(RELIEF), ...ORASE(['ct'])] } },
  { c: 'B', q: { text: 'De ce sunt puține sate sus, pe vârfurile munților?', var: ['e frig și pantele sunt abrupte', 'acolo e prea cald', 'acolo e capitala'], corect: 'e frig și pantele sunt abrupte', bine: 'Corect! Pe munții înalți e greu de trăit și de lucrat pământul.', rau: 'Sus, la munte, e frig și pantele sunt abrupte, așa că acolo trăiesc puțini oameni.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cine trăiește în România și unde.', s: { obiecte: [], card: { titlu: '⭐ Locuitori și așezări', randuri: ['Aproximativ 19 milioane de locuitori, majoritatea români.', 'Minorități: maghiari, romi, ucraineni, germani și alții.', 'Mulți oameni la câmpie și deal, puțini la munte și în Deltă.', 'Sate (mai multe sate = comună), orașe, municipii.', '41 de județe și municipiul București, capitala.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Capitala: București. Așezări: sate, comune, orașe, municipii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care este capitala României?', null, 'București', ['Craiova', 'Galați']),
    b('Care este limba oficială a României?', null, 'limba română', ['limba germană', 'limba engleză']),
    b('Ce formează mai multe sate împreună?', null, 'o comună', ['un județ', 'o capitală'], 'Mai multe sate cu o singură primărie formează o comună.'),
    // mediu
    e('Câți locuitori are România, aproximativ?', null, 'aproximativ 19 milioane', ['aproximativ 2 milioane', 'aproximativ 100 de milioane'], 'Aproximativ nouăsprezece milioane.'),
    e('Ce oraș este port la Marea Neagră?', null, 'Constanța', ['Timișoara', 'Iași']),
    e('Cum se numește orașul principal al unui județ?', null, 'reședința județului', ['comuna', 'satul'], 'Fiecare județ are o reședință.'),
    // de gândire
    e('Unde trăiesc puțini oameni, deși locul e întins?', null, 'în Delta Dunării', ['în București', 'în Câmpia Română'], 'În Deltă e multă apă și puțin uscat.'),
    e('Care oraș e în vestul țării?', null, 'Timișoara', ['Iași', 'Galați'], 'Vestul e în stânga hărții.'),
  ];
}
