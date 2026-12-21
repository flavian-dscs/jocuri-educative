// Geografie, clasa a IV-a: De la orizontul local la țară. Localitatea natală; regiunea înconjurătoare (un ținut cu
// relief asemănător și o regiune istorică: Moldova, Muntenia, Oltenia, Dobrogea, Transilvania, Banat, Crișana,
// Maramureș, Bucovina); treptele: localitate → comună sau oraș → județ → regiune → țară; România pe hartă, capitala
// București; harta tot mai cuprinzătoare. Valea Florilor este inventată. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-de-la-orizont-la-tara', titlu: 'De la localitatea natală la regiune și țară', icon: '🇷🇴', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-de-la-orizont-la-tara'] };
export const CAPITOLE = ['Pornim', 'Localitatea natală', 'Regiunea', 'Țara', 'Regula'];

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
  ob('t1', '🏡', 'localitatea', 60, 140, 52), sag('s1', 122, 140), ob('t2', '🏛️', 'comuna sau orașul', 184, 140, 52), sag('s2', 246, 140),
  ob('t3', '🗂️', 'județul', 312, 140, 52), sag('s3', 378, 140), ob('t4', '🏞️', 'regiunea', 440, 140, 52), sag('s4', 502, 140), ob('t5', '🇷🇴', 'țara', 564, 140, 52),
];
// regiunile istorice, scrise pe hartă
const REG = [['mm', 'Maramureș', 185, 48], ['bu', 'Bucovina', 278, 60], ['mo', 'Moldova', 318, 125], ['tr', 'Transilvania', 190, 130], ['cr', 'Crișana', 72, 110], ['ba', 'Banat', 62, 190], ['ol', 'Oltenia', 165, 245], ['mu', 'Muntenia', 280, 235], ['do', 'Dobrogea', 372, 252]];
const regiuni = (lum = []) => REG.map(([k, w, x, y]) => ({ k, w, box: true, bg: lum.includes(k) ? '#fde68a' : '#ffffff', m: 13, ...P(x, y), lumina: lum.includes(k) }));
const BUC = oras('buc', 'București', 268, 250, '⭐', 20);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Până acum am cercetat orizontul local. Azi facem pași tot mai mari: de la localitatea ta, la regiune și până la toată țara.', s: { obiecte: [ob('g', '🌍', '', 220, 160, 110), ob('r', '🇷🇴', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Ca o păpușă rusească: localitatea e în ceva mai mare, care e în ceva și mai mare?' },

  // Localitatea natală
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact așa! Localitatea natală este satul sau orașul în care te-ai născut. Locul în care trăiești acum poate fi același sau altul.', s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Un sat face parte dintr-o comună. Comunele și orașele fac parte dintr-un județ. România are patruzeci și unu de județe și municipiul București.', s: { obiecte: cu(TREPTE, ['t1', 't2', 't3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este mai mare?', var: ['județul', 'comuna', 'satul'], corect: 'județul', bine: 'Corect! Județul cuprinde mai multe comune și orașe.', rau: 'Satul e parte dintr-o comună, iar comunele sunt parte dintr-un județ. Județul e cel mai mare.' } },

  // Regiunea
  { cap: 2, c: 'B', poza: 'arata', t: 'În jurul localității tale se întinde o regiune. Poate fi o câmpie, o zonă de dealuri sau de munți, unde peisajul și viața oamenilor seamănă.', s: { obiecte: [harta(RELIEF)] } },
  { c: 'B', poza: 'arata', t: 'Țara noastră are și regiuni istorice, cu nume vechi: Moldova, Muntenia, Oltenia, Dobrogea, Transilvania, Banatul, Crișana, Maramureșul și Bucovina.', s: { obiecte: [harta(), ...regiuni()] } },
  { c: 'B', q: { text: 'Care regiune istorică se află între Dunăre și Marea Neagră?', var: ['Dobrogea', 'Banatul', 'Maramureșul'], corect: 'Dobrogea', bine: 'Bravo! Dobrogea este în sud-est, între Dunăre și mare.', rau: 'Banatul e în vest, iar Maramureșul în nord. Între Dunăre și Marea Neagră este Dobrogea.' }, s: { obiecte: [harta(), ...regiuni(['do'])] } },

  // Țara
  { cap: 3, c: 'B', poza: 'arata', t: 'Toate regiunile alcătuiesc țara noastră, România. Capitala ei este orașul București, în sudul țării.', s: { obiecte: [harta(), ...BUC] } },
  { c: 'B', poza: 'arata', t: 'Cu cât locul pe care îl privim e mai mare, cu atât harta îl micșorează mai mult. Pe harta țării, localitatea ta e doar un punct mic.' },
  { c: 'B', q: { text: 'Care este capitala României?', var: ['București', 'Cluj-Napoca', 'Iași'], corect: 'București', bine: 'Corect! București este capitala și cel mai mare oraș al țării.', rau: 'Cluj-Napoca și Iași sunt orașe mari, dar capitala României este București.' } },
  { c: 'B', q: { text: 'Pe harta țării, cum apare o localitate?', var: ['ca un punct mic', 'cu toate străzile', 'cu fiecare casă'], corect: 'ca un punct mic', bine: 'Bravo! Țara e foarte mare, așa că localitățile apar ca niște puncte.', rau: 'Harta țării e micșorată foarte mult. Străzile și casele nu mai încap: localitatea e un punct.' } },
  { c: 'C', poza: 'bucuros', t: 'Satul meu e în comuna noastră, comuna e în județ, județul e în Muntenia, iar Muntenia e în România!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte treptele, de la locul tău până la țară.', s: { obiecte: [], card: { titlu: '⭐ De la localitate la țară', randuri: ['Localitate → comună sau oraș → județ → regiune → țară.', 'România: 41 de județe și municipiul București.', 'Regiuni istorice: Moldova, Muntenia, Oltenia, Dobrogea, Transilvania, Banat, Crișana, Maramureș, Bucovina.', 'Capitala: București.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Localitate → comună sau oraș → județ → regiune → țară.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Localitatea în care te-ai născut se numește:', null, 'localitate natală', ['capitală', 'regiune'], 'Natal înseamnă legat de naștere.'),
    e('Mai multe comune și orașe formează:', null, 'un județ', ['un sat', 'o stradă']),
    e('Câte județe are România, pe lângă municipiul București?', null, 41, [12, 100], 'România are patruzeci și unu de județe și municipiul București.'),
    e('Care este o regiune istorică a României?', null, 'Oltenia', ['Valea Florilor', 'Europa'], 'Regiuni istorice: Moldova, Muntenia, Oltenia, Dobrogea, Transilvania și altele.'),
    e('Capitala României este:', null, 'București', ['Brașov', 'Constanța']),
    e('Pe harta țării, satul tău apare:', null, 'ca un punct', ['cu toate casele', 'cu toate străzile'], 'Harta țării micșorează foarte mult.'),
  ];
}
