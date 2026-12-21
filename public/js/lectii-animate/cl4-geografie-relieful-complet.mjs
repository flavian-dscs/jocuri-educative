// Geografie, clasa a IV-a (varianta Completă): Relieful României, pe larg. Altitudinea (înălțimea față de nivelul
// mării) și culorile hărții fizice; relieful variat, proporționat (cam o treime munți, o treime dealuri și podișuri, o
// treime câmpii), așezat în trepte, ca un amfiteatru, și concentric, în jurul Podișului Transilvaniei; Carpații
// Orientali (cei mai lungi), Meridionali (cei mai înalți, Moldoveanu 2544 m în Munții Făgăraș), Occidentali (cei mai
// scunzi și mai fragmentați); dealurile și podișurile (Subcarpații, Podișul Getic, Dealurile de Vest, Podișul
// Transilvaniei, al Moldovei, al Dobrogei); câmpiile (Câmpia Română, Câmpia de Vest) și Delta Dunării; capcane:
// verdele hărții fizice nu e pădure, podișul din mijloc nu e munte, Delta nu e o câmpie oarecare; aplicăm: drumul
// București – Ploiești – Brașov urcă din câmpie prin dealuri în munți. Varianta De bază: cl4-geografie-relieful.
// Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-relieful-complet', baza: 'cl4-geografie-relieful', titlu: 'Relieful României: trepte de relief', icon: '🏔️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-relieful'] };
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
const txt = (x, y, t, m = 17, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const TREPTE = { k: 'trepte', img: svg(`<polygon points="0,250 0,205 600,205 600,250" fill="#86efac"/><polygon points="110,205 150,140 450,140 490,205" fill="#fde68a"/><polygon points="230,140 285,45 310,25 335,45 390,140" fill="#b45309"/>${txt(55, 235, 'câmpii')}${txt(545, 235, 'câmpii')}${txt(300, 180, 'dealuri și podișuri')}${txt(310, 125, 'munți', 18, '#fef3c7')}`, 600, 260), x: 312, y: 180, m: 600, h: 260 };
// altitudinea: de la nivelul mării în sus (desen 600 × 260)
const ALT = { k: 'alt', img: svg(`<rect y="215" width="600" height="45" fill="#7dd3fc"/>${txt(80, 245, 'nivelul mării: 0 m', 16)}<polygon points="200,215 330,40 460,215" fill="#b45309"/><line x1="330" y1="40" x2="520" y2="40" stroke="#fde68a" stroke-width="3" stroke-dasharray="8 6"/><line x1="500" y1="40" x2="500" y2="215" stroke="#fde68a" stroke-width="4"/><polygon points="500,30 492,46 508,46" fill="#fde68a"/>${txt(555, 130, 'altitudinea', 16, '#fde68a')}`, 600, 260), x: 312, y: 180, m: 600, h: 260 };
const pe = (k, w, x, y, bg, lum = false) => ({ k, w, box: true, bg: lum ? '#fde68a' : bg, m: 12, ...P(x, y), lumina: lum });
const MUNTI = (lum = []) => [pe('co', 'Carpații Orientali', 262, 100, '#fed7aa', lum.includes('co')), pe('cm', 'Carpații Meridionali', 150, 222, '#fed7aa', lum.includes('cm')), pe('cc', 'Carpații Occidentali', 95, 175, '#fed7aa', lum.includes('cc'))];
const DEALURI = (lum = []) => [['pt', 'Podișul Transilvaniei', 190, 140], ['pm', 'Podișul Moldovei', 328, 145], ['pd', 'Podișul Dobrogei', 352, 252], ['sc', 'Subcarpații', 285, 195], ['pg', 'Podișul Getic', 165, 232], ['dv', 'Dealurile de Vest', 70, 105]].map(([k, w, x, y]) => pe(k, w, x, y, '#fef9c3', lum.includes(k)));
const CAMPII = (lum = []) => [['cr', 'Câmpia Română', 245, 262, '#bbf7d0'], ['cv', 'Câmpia de Vest', 42, 152, '#bbf7d0'], ['dd', 'Delta Dunării', 402, 214, '#99f6e4']].map(([k, w, x, y, bg]) => pe(k, w, x, y, bg, lum.includes(k)));
const MOLDOVEANU = oras('mv', 'Moldoveanu 2544 m', 211, 180, '🔺', 20);
const DRUM = [...oras('buc', 'București', 268, 250, '⭐', 18), ...oras('plo', 'Ploiești', 264, 220), ...oras('bv', 'Brașov', 247, 177)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Azi citim harta fizică a României ca niște adevărați geografi: aflăm unde sunt munții, dealurile, podișurile și câmpiile și de ce spunem că relieful e așezat în trepte.', s: { obiecte: [harta(RELIEF)] } },
  { c: 'C', poza: 'gandeste', t: 'Când mergem la bunici, la munte, simt cum urcă mașina tot timpul. Și urechile mi se înfundă!' },
  { c: 'B', poza: 'arata', t: 'Pentru că urcați la altitudine tot mai mare! Hai să vedem ce înseamnă asta.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Altitudinea este înălțimea unui loc față de nivelul mării. Se măsoară în metri. Pe hartă, ea se arată prin culori: verde pentru câmpiile joase, galben pentru dealuri și podișuri, maro pentru munți.', s: { obiecte: [ALT] } },
  { c: 'B', poza: 'arata', t: 'Relieful României are trei însușiri. Este variat, pentru că are munți, dealuri, podișuri și câmpii. Este proporționat: fiecare treaptă ocupă cam o treime din țară. Și este așezat în trepte, ca băncile unui amfiteatru.', s: { obiecte: [TREPTE] } },
  { c: 'B', poza: 'arata', t: 'Treptele sunt așezate și ca niște inele, unul în jurul altuia. În centru e Podișul Transilvaniei, în jurul lui arcul Carpaților, apoi dealurile și podișurile, iar spre margini, câmpiile.', s: { obiecte: [harta(RELIEF)] } },
  { c: 'B', q: { text: 'Ce culoare au câmpiile pe harta fizică?', var: ['verde', 'maro', 'albastru'], corect: 'verde', bine: 'Corect! Verdele arată locurile joase: câmpiile.', rau: 'Maroul e pentru munți, iar albastrul pentru ape. Câmpiile sunt verzi.' } },
  { c: 'B', poza: 'arata', t: 'Treapta cea mai înaltă e a Munților Carpați. Carpații Orientali, în est, sunt cei mai lungi. Carpații Meridionali, în sud, sunt cei mai înalți. Carpații Occidentali, în vest, sunt cei mai scunzi și sunt despărțiți în mai multe grupe.', s: { obiecte: [harta(RELIEF), ...MUNTI()] } },
  { c: 'B', poza: 'arata', t: 'În Carpații Meridionali, în Munții Făgăraș, se află vârful Moldoveanu, cel mai înalt din țară: două mii cinci sute patruzeci și patru de metri.', s: { obiecte: [harta(RELIEF), ...MUNTI(['cm']), ...MOLDOVEANU] } },
  { c: 'B', q: { text: 'Care Carpați sunt cei mai înalți?', var: ['Carpații Meridionali', 'Carpații Orientali', 'Carpații Occidentali'], corect: 'Carpații Meridionali', bine: 'Bravo! În Carpații Meridionali e și vârful Moldoveanu.', rau: 'Orientalii sunt cei mai lungi, Occidentalii cei mai scunzi. Cei mai înalți sunt Carpații Meridionali.' } },
  { c: 'B', poza: 'arata', t: 'A doua treaptă e a dealurilor și podișurilor. Lângă munți sunt Subcarpații, Podișul Getic și Dealurile de Vest. În centru, Podișul Transilvaniei. În est, Podișul Moldovei, iar în sud-est, Podișul Dobrogei.', s: { obiecte: [harta(RELIEF), ...DEALURI()] } },
  { c: 'B', poza: 'arata', t: 'Treapta cea mai joasă e a câmpiilor: Câmpia Română, în sud, cea mai mare, și Câmpia de Vest. La vărsarea Dunării în Marea Neagră se află Delta Dunării, cea mai nouă și cea mai joasă formă de relief din țară.', s: { obiecte: [harta(RELIEF), ...CAMPII()] } },
  { c: 'B', q: { text: 'Care este cea mai nouă și cea mai joasă formă de relief?', var: ['Delta Dunării', 'Câmpia de Vest', 'Podișul Dobrogei'], corect: 'Delta Dunării', bine: 'Corect! Delta crește și azi, din nisipul și mâlul aduse de Dunăre.', rau: 'Câmpia de Vest și Podișul Dobrogei sunt mult mai vechi. Delta Dunării e cea mai nouă și cea mai joasă.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Exersăm citirea hărții. Pornim din vest spre est, prin mijlocul țării: Câmpia de Vest, Dealurile de Vest, Carpații Occidentali, Podișul Transilvaniei, Carpații Orientali, Subcarpații și Podișul Moldovei.', s: { obiecte: [harta(RELIEF), ...CAMPII(['cv']), ...DEALURI(['dv', 'pt', 'pm'])] } },
  { c: 'C', poza: 'gandeste', t: 'Am coborât de pe munți și am urcat iar pe dealuri. Ca într-un amfiteatru, cobori treptele de pe o parte și urci pe cealaltă!' },
  { c: 'B', q: { text: 'Ce formă de relief înconjoară Podișul Transilvaniei?', var: ['Munții Carpați', 'Câmpia Română', 'Delta Dunării'], corect: 'Munții Carpați', bine: 'Bravo! Arcul Carpaților înconjoară Podișul Transilvaniei.', rau: 'Câmpia Română e în sud, iar Delta în est. Podișul Transilvaniei e înconjurat de Munții Carpați.' }, s: { obiecte: [harta(RELIEF), ...MUNTI(), pe('pt', 'Podișul Transilvaniei', 190, 140, '#fde68a', true)] } },
  { c: 'B', q: { text: 'Ce podiș se află între Dunăre și Marea Neagră?', var: ['Podișul Dobrogei', 'Podișul Getic', 'Podișul Moldovei'], corect: 'Podișul Dobrogei', bine: 'Corect! Podișul Dobrogei e în sud-est, între Dunăre și mare.', rau: 'Podișul Getic e în sud, sub Carpați, iar al Moldovei în est. Între Dunăre și mare e Podișul Dobrogei.' }, s: { obiecte: [harta(RELIEF), ...DEALURI()] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: pe harta fizică, verdele nu înseamnă pădure, ci teren jos. Câmpia Română e verde pe hartă, deși acolo sunt mai ales lanuri, iar pădurile cele mai mari sunt pe munți, colorați cu maro.', s: { obiecte: [harta(RELIEF), ...CAMPII(['cr'])] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Podișul Transilvaniei e în mijlocul țării și e înconjurat de munți, dar nu e munte. E o treaptă mai joasă, cu dealuri și văi largi, unde sunt multe orașe.', s: { obiecte: [harta(RELIEF), pe('pt', 'Podișul Transilvaniei', 190, 140, '#fde68a', true)] } },
  { c: 'B', q: { text: 'Podișul Transilvaniei face parte din treapta:', var: ['dealurilor și podișurilor', 'munților', 'câmpiilor'], corect: 'dealurilor și podișurilor', bine: 'Bravo! Chiar dacă e în centru, e un podiș, nu un munte.', rau: 'Podișul e o treaptă de mijloc. Podișul Transilvaniei face parte din treapta dealurilor și podișurilor.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Delta Dunării nu e o câmpie oarecare. E un pământ nou, format din nisipul și mâlul aduse de Dunăre, plin de brațe de apă, lacuri și stuf. De aceea o numim separat.', s: { obiecte: [harta(RELIEF), ...CAMPII(['dd'])] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm, {nume}. O familie pleacă din București spre Brașov, prin Ploiești. București e în Câmpia Română. După Ploiești, drumul intră printre dealuri, în Subcarpați, apoi urcă în munți, înainte de Brașov.', s: { obiecte: [harta(RELIEF), ...DRUM] } },
  { c: 'B', q: { text: 'În ce ordine trece familia prin treptele de relief?', var: ['câmpie, dealuri, munți', 'munți, câmpie, dealuri', 'dealuri, câmpie, munți'], corect: 'câmpie, dealuri, munți', bine: 'Corect! Drumul urcă treaptă cu treaptă: câmpie, dealuri, munți.', rau: 'București e la câmpie, apoi vin dealurile Subcarpaților și, la sfârșit, munții. Drumul urcă treaptă cu treaptă.' } },
  { c: 'B', poza: 'arata', t: 'Acum gândește-te la localitatea ta. Este la câmpie, la deal sau la munte? Caută-o pe o hartă fizică și uită-te la culoarea locului.' },
  { c: 'C', poza: 'bucuros', t: 'Orașul meu e pe o pată galbenă, deci e în treapta dealurilor și podișurilor!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte relieful României.', s: { obiecte: [], card: { titlu: '⭐ Relieful României', randuri: ['Variat, proporționat, în trepte și în inele, ca un amfiteatru.', 'Carpații: Orientali (lungi), Meridionali (înalți), Occidentali (scunzi).', 'Vârful Moldoveanu, 2544 m, în Munții Făgăraș.', 'Dealuri și podișuri: Subcarpați, Transilvaniei, Moldovei, Getic, Dobrogei, de Vest.', 'Câmpii: Română, de Vest. Delta Dunării: cea mai nouă și cea mai joasă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Munții sus, dealurile și podișurile la mijloc, câmpiile jos. Verde = câmpie, galben = deal, maro = munte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cel mai înalt vârf din România este:', null, 'Moldoveanu', ['Omu', 'Negoiu']),
    b('Treapta cea mai joasă de relief este a:', null, 'câmpiilor', ['munților', 'dealurilor']),
    b('În ce parte a țării este Câmpia Română?', null, 'în sud', ['în nord', 'în vest']),
    // mediu
    e('Înălțimea unui loc față de nivelul mării se numește:', null, 'altitudine', ['distanță', 'scară'], 'Altitudinea se măsoară în metri, de la nivelul mării.'),
    e('Carpații cei mai lungi sunt:', null, 'Carpații Orientali', ['Carpații Meridionali', 'Carpații Occidentali']),
    e('Vârful Moldoveanu are:', null, '2544 m', ['1544 m', '3544 m'], 'Două mii cinci sute patruzeci și patru de metri.'),
    // de gândire
    e('Un oraș e pe o pată maro a hărții fizice. Orașul e:', null, 'la munte', ['la câmpie', 'pe malul mării'], 'Maroul arată munții.'),
    e('De ce spunem că relieful e proporționat?', null, 'fiecare treaptă ocupă cam o treime', ['are numai munți', 'are numai câmpii'], 'Munți, dealuri și podișuri, câmpii: cam câte o treime.'),
  ];
}
