// Geografie, clasa a IV-a: Relieful României – caracteristici generale și trepte de relief. Relief variat, proporționat
// (munții, dealurile și podișurile, câmpiile ocupă fiecare cam o treime) și așezat în trepte, ca un amfiteatru, în jurul
// Carpaților; treapta munților (Carpații Orientali, Meridionali, Occidentali; vârful Moldoveanu, 2544 m, în Munții
// Făgăraș), treapta dealurilor și podișurilor (Podișul Transilvaniei, Podișul Moldovei și altele), treapta câmpiilor
// (Câmpia Română, Câmpia de Vest) și Delta Dunării. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-relieful', titlu: 'Relieful României: trepte de relief', icon: '🏔️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-relieful'] };
export const CAPITOLE = ['Pornim', 'Un relief în trepte', 'Munții', 'Dealuri, podișuri, câmpii', 'Regula'];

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
const txt = (x, y, t, m = 17, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
// treptele de relief, văzute dintr-o parte, ca un amfiteatru (desen 600 × 260)
const TREPTE = { k: 'trepte', img: svg(`<polygon points="0,250 0,205 600,205 600,250" fill="#86efac"/><polygon points="110,205 150,140 450,140 490,205" fill="#fde68a"/><polygon points="230,140 285,45 310,25 335,45 390,140" fill="#b45309"/>${txt(55, 235, 'câmpii')}${txt(545, 235, 'câmpii')}${txt(300, 180, 'dealuri și podișuri')}${txt(310, 125, 'munți', 18, '#fef3c7')}`, 600, 260), x: 312, y: 180, m: 600, h: 260 };
const pe = (k, w, x, y, bg, lum = false) => ({ k, w, box: true, bg: lum ? '#fde68a' : bg, m: 12, ...P(x, y), lumina: lum });
const MUNTI = (lum = []) => [pe('co', 'Carpații Orientali', 262, 100, '#fed7aa', lum.includes('co')), pe('cm', 'Carpații Meridionali', 150, 222, '#fed7aa', lum.includes('cm')), pe('cc', 'Carpații Occidentali', 95, 175, '#fed7aa', lum.includes('cc'))];
const DEALURI = [pe('pt', 'Podișul Transilvaniei', 190, 140, '#fef9c3'), pe('pm', 'Podișul Moldovei', 328, 145, '#fef9c3'), pe('pd', 'Podișul Dobrogei', 352, 252, '#fef9c3')];
const CAMPII = [pe('cr', 'Câmpia Română', 245, 262, '#bbf7d0'), pe('cv', 'Câmpia de Vest', 42, 152, '#bbf7d0'), pe('dd', 'Delta Dunării', 402, 214, '#99f6e4')];
const MOLDOVEANU = oras('mv', 'Moldoveanu 2544 m', 211, 180, '🔺', 20);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Azi urcăm și coborâm prin toată țara: de la câmpiile joase, prin dealuri, până pe vârfurile Carpaților.', s: { obiecte: [harta(RELIEF)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe harta din clasă, țara noastră e verde, galbenă și maro. De ce are atâtea culori?' },

  // Un relief în trepte
  { cap: 1, c: 'B', poza: 'arata', t: 'Culorile arată înălțimea. Maroul înseamnă munți, galbenul dealuri și podișuri, iar verdele câmpii. Relieful României este variat: are de toate.', s: { obiecte: [harta(RELIEF)] } },
  { c: 'B', poza: 'arata', t: 'Este și proporționat: munții, dealurile cu podișurile și câmpiile ocupă fiecare cam o treime din țară. Și este așezat în trepte, ca băncile unui amfiteatru: sus munții, mai jos dealurile și podișurile, iar jos de tot, câmpiile.', s: { obiecte: [TREPTE] } },
  { c: 'B', q: { text: 'Care este treapta de relief cea mai înaltă?', var: ['munții', 'dealurile și podișurile', 'câmpiile'], corect: 'munții', bine: 'Corect! Munții formează treapta cea mai înaltă.', rau: 'Câmpiile sunt jos, dealurile și podișurile la mijloc. Treapta cea mai înaltă e a munților.' } },

  // Munții
  { cap: 2, c: 'B', poza: 'arata', t: 'Munții Carpați trec prin mijlocul țării, ca un arc. Ei au trei grupe: Carpații Orientali, în est, Carpații Meridionali, în sud, și Carpații Occidentali, în vest.', s: { obiecte: [harta(RELIEF), ...MUNTI()] } },
  { c: 'B', poza: 'arata', t: 'Cel mai înalt vârf din România este vârful Moldoveanu, de două mii cinci sute patruzeci și patru de metri. El se află în Munții Făgăraș, în Carpații Meridionali.', s: { obiecte: [harta(RELIEF), ...MUNTI(['cm']), ...MOLDOVEANU] } },
  { c: 'B', q: { text: 'Care este cel mai înalt vârf din România?', var: ['Moldoveanu', 'Omu', 'Ceahlău'], corect: 'Moldoveanu', bine: 'Bravo! Vârful Moldoveanu are două mii cinci sute patruzeci și patru de metri.', rau: 'Omu și Ceahlăul sunt munți frumoși, dar cel mai înalt vârf este Moldoveanu, în Munții Făgăraș.' } },

  // Dealuri, podișuri, câmpii
  { cap: 3, c: 'B', poza: 'arata', t: 'A doua treaptă este a dealurilor și podișurilor. În interiorul arcului Carpaților este Podișul Transilvaniei. În est este Podișul Moldovei, iar între Dunăre și mare, Podișul Dobrogei.', s: { obiecte: [harta(RELIEF), ...DEALURI] } },
  { c: 'B', poza: 'arata', t: 'Treapta cea mai joasă este a câmpiilor. În sud se întinde Câmpia Română, cea mai mare câmpie a țării, iar în vest, Câmpia de Vest. La vărsarea Dunării în mare se află Delta Dunării, cel mai nou și cel mai jos pământ al țării.', s: { obiecte: [harta(RELIEF), ...CAMPII] } },
  { c: 'B', q: { text: 'Unde se află Câmpia Română?', var: ['în sudul țării', 'în nordul țării', 'în mijlocul arcului Carpaților'], corect: 'în sudul țării', bine: 'Corect! Câmpia Română se întinde în sud, până la Dunăre.', rau: 'În mijlocul arcului e Podișul Transilvaniei. Câmpia Română e în sud, lângă Dunăre.' } },
  { c: 'B', q: { text: 'Ce formă de relief se află în interiorul arcului Carpaților?', var: ['Podișul Transilvaniei', 'Câmpia Română', 'Delta Dunării'], corect: 'Podișul Transilvaniei', bine: 'Bravo! Podișul Transilvaniei e înconjurat de Carpați.', rau: 'Câmpia Română e în sud, iar Delta, în est. În interiorul arcului este Podișul Transilvaniei.' }, s: { obiecte: [harta(RELIEF), ...DEALURI, ...MUNTI()] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! În centru sunt munții, în jurul lor dealurile și podișurile, iar spre margini câmpiile.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte relieful țării noastre!', s: { obiecte: [], card: { titlu: '⭐ Relieful României', randuri: ['Variat, proporționat, așezat în trepte.', 'Munții Carpați: Orientali, Meridionali, Occidentali.', 'Cel mai înalt vârf: Moldoveanu, 2544 m.', 'Dealuri și podișuri: Transilvaniei, Moldovei, Dobrogei…', 'Câmpii: Câmpia Română, Câmpia de Vest. Delta Dunării.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Trepte: munți (sus), dealuri și podișuri (mijloc), câmpii (jos).') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Pe harta fizică, culoarea maro arată:', null, 'munții', ['câmpiile', 'apele']),
    e('Câte grupe au Carpații din România?', null, 3, [2, 5], 'Orientali, Meridionali, Occidentali.'),
    e('Vârful Moldoveanu se află în:', null, 'Munții Făgăraș', ['Câmpia Română', 'Delta Dunării']),
    e('Care este treapta de relief cea mai joasă?', null, 'câmpiile', ['munții', 'podișurile']),
    e('Cel mai nou și cel mai jos pământ al țării este:', null, 'Delta Dunării', ['Podișul Transilvaniei', 'Munții Făgăraș']),
    e('Carpații din sudul țării se numesc:', null, 'Carpații Meridionali', ['Carpații Orientali', 'Carpații Occidentali'], 'Meridional înseamnă din sud.'),
  ];
}
