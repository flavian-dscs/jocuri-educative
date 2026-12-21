// Geografie, clasa a IV-a: Continente și oceane. Planiglobul – imaginea Terrei. Planiglobul: harta întregii Terre, pe o
// suprafață plană (nordul sus, apa albastră). Cele 7 continente (Asia – cel mai mare, Africa – traversată de Ecuator,
// America de Nord, America de Sud, Antarctica – acoperită de gheață, Europa – continentul nostru, Australia – cel mai mic)
// și cele 5 oceane (Pacific – cel mai mare, Atlantic, Indian, Arctic, de Sud). Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-continente-oceane-planiglob', titlu: 'Continente și oceane. Planiglobul', icon: '🗺️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-continente-oceane-planiglob'] };
export const CAPITOLE = ['Pornim', 'Planiglobul', 'Continentele', 'Oceanele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });

// Planiglobul desenat (schematic, nu la scară exactă): fiecare continent are culoarea lui. pg transformă longitudinea
// și latitudinea în puncte pe desen (600 × 300); pe tablă, desenul stă cu colțul în (12, 25).
const pg = (lon, lat) => [Math.round((lon + 180) * 1.667), Math.round((90 - lat) * 1.667)];
const contur = (pts) => pts.map(([a, b], i) => `${i ? 'L' : 'M'}${pg(a, b).join(' ')}`).join('') + 'Z';
const CONT = {
  an: ['#fca5a5', [[-165, 65], [-140, 70], [-95, 72], [-65, 60], [-55, 50], [-75, 35], [-80, 25], [-90, 16], [-80, 8], [-97, 18], [-105, 20], [-118, 32], [-125, 48], [-150, 60]]],
  gr: ['#fca5a5', [[-73, 78], [-60, 82], [-30, 83], [-18, 80], [-20, 70], [-42, 60], [-52, 64], [-58, 75]]],
  as: ['#86efac', [[-80, 10], [-60, 8], [-35, -7], [-40, -22], [-58, -38], [-68, -55], [-75, -45], [-72, -20], [-81, -5]]],
  eu: ['#fde68a', [[-10, 36], [-9, 43], [-5, 48], [5, 52], [8, 58], [5, 62], [15, 70], [30, 70], [40, 66], [55, 68], [60, 55], [50, 45], [40, 42], [28, 41], [25, 36], [15, 38], [10, 44], [3, 43]]],
  af: ['#fdba74', [[-17, 15], [-16, 25], [-6, 35], [10, 37], [32, 31], [35, 28], [43, 12], [51, 12], [40, -5], [35, -25], [20, -35], [12, -18], [9, 0], [-8, 5]]],
  asi: ['#c4b5fd', [[40, 42], [60, 55], [60, 70], [80, 75], [110, 77], [140, 72], [180, 68], [170, 60], [140, 50], [130, 40], [122, 30], [110, 20], [105, 10], [100, 2], [95, 15], [80, 8], [72, 20], [60, 25], [57, 23], [52, 15], [43, 13], [35, 30], [36, 36]]],
  au: ['#f9a8d4', [[115, -22], [130, -12], [142, -11], [153, -28], [145, -38], [135, -34], [115, -34]]],
  ant: ['#f1f5f9', [[-180, -78], [-120, -73], [-65, -64], [-40, -77], [20, -70], [90, -66], [150, -69], [180, -78], [180, -89], [-180, -89]]],
};
const planiglob = ({ lum = [], ecuator = true } = {}) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300"><rect width="600" height="300" rx="10" fill="#3b82f6"/>`
  + Object.entries(CONT).map(([k, [c, p]]) => `<path d="${contur(p)}" fill="${c}" stroke="${lum.includes(k) ? '#ffffff' : 'none'}" stroke-width="4"/>`).join('')
  + (ecuator ? `<line x1="0" y1="150" x2="600" y2="150" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="8 5"/>` : '') + '</svg>')}`;
const PLANI = (o = {}) => ({ k: 'plani', img: planiglob(o), x: 312, y: 175, m: 600, h: 300 });
// o etichetă pe planiglob, după longitudine și latitudine
const pl = (k, w, lon, lat, bg = '#fffbea', m = 14) => { const [x, y] = pg(lon, lat); return et(k, w, x + 12, y + 25, bg, m); };
const N_CONT = { an: pl('lan', 'America de Nord', -105, 48), as: pl('las', 'America de Sud', -60, -15), eu: pl('leu', 'Europa', 20, 54), af: pl('laf', 'Africa', 20, 8), asi: pl('lasi', 'Asia', 100, 55), au: pl('lau', 'Australia', 134, -26), ant: pl('lant', 'Antarctica', 0, -80) };
const N_OC = { pa: pl('opa', 'Oceanul Pacific', -150, 12, '#bfdbfe'), pa2: pl('opa2', 'Pacific', 160, 12, '#bfdbfe', 12), at: pl('oat', 'Oceanul Atlantic', -32, 25, '#bfdbfe'), in: pl('oin', 'Oceanul Indian', 80, -25, '#bfdbfe'), ar: pl('oar', 'Oceanul Arctic', 0, 84, '#bfdbfe'), su: pl('osu', 'Oceanul de Sud', -120, -55, '#bfdbfe') };

const TOATE_C = Object.values(N_CONT);
const TOATE_O = Object.values(N_OC);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi. Pe mine se vede toată Terra, dar ca să o vezi întreagă trebuie să mă învârți. Azi îți arăt o hartă pe care vezi toată Terra dintr-o privire: planiglobul.', s: { obiecte: [ob('g', '🌍', '', 200, 180, 120), ob('h', '🗺️', '', 430, 180, 120), et('sag', '➜', 312, 180, '#fff8dc', 30)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe glob nu pot vedea toate țările deodată. Partea din spate e mereu ascunsă!' },
  { c: 'B', poza: 'arata', t: 'Exact! De aceea, geografii au desenat Terra pe o foaie. Azi afli cum se numesc marile bucăți de uscat, continentele, și marile întinderi de apă, oceanele.' },

  // Planiglobul
  { cap: 1, c: 'B', poza: 'arata', t: 'Acesta este planiglobul: harta întregii suprafețe a Terrei, desenată pe o suprafață plană. Ca orice hartă, are nordul sus și sudul jos.', s: { obiecte: [PLANI({ ecuator: false }), et('n', 'N ⬆', 40, 50, '#fff8dc', 16)] } },
  { c: 'B', poza: 'arata', t: 'Albastrul arată apa: oceanele și mările. Petele colorate arată uscatul. Vezi cât de mult albastru este? Apa acoperă cea mai mare parte a Terrei.', s: { obiecte: [PLANI({ ecuator: false }), et('apa', 'albastru = apă 💧', 312, 345, '#bfdbfe', 16)] } },
  { c: 'B', poza: 'arata', t: 'Linia roșie punctată este Ecuatorul. Deasupra lui este emisfera nordică, iar dedesubt, emisfera sudică.', s: { obiecte: [PLANI({}), et('ec', 'Ecuatorul', 560, 160, '#fecaca', 14)] } },
  { c: 'B', q: { text: 'Ce este planiglobul?', var: ['harta întregii Terre, pe o suprafață plană', 'un glob mai mic', 'harta unui oraș'], corect: 'harta întregii Terre, pe o suprafață plană', bine: 'Corect! Pe planiglob vezi toată Terra dintr-o privire.', rau: 'Planiglobul e o hartă plană a întregii Terre, nu un glob și nici harta unui oraș.' } },

  // Continentele
  { cap: 2, c: 'B', poza: 'arata', t: 'Un continent este o întindere foarte mare de uscat, înconjurată de ape. Pe Terra sunt șapte continente. Le vezi pe toate, fiecare cu altă culoare.', s: { obiecte: [PLANI({}), ...TOATE_C] } },
  { c: 'B', poza: 'arata', t: 'Asia este cel mai mare continent și are cei mai mulți locuitori. Europa, continentul nostru, este lipită de Asia. Împreună, ele formează o singură bucată mare de uscat, numită Eurasia.', s: { obiecte: [PLANI({ lum: ['asi', 'eu'] }), ...cu(TOATE_C, ['lasi', 'leu'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Africa este traversată chiar prin mijloc de Ecuator, de aceea are multe ținuturi calde. America de Nord și America de Sud sunt legate între ele printr-o fâșie îngustă de uscat.', s: { obiecte: [PLANI({ lum: ['af', 'an', 'as'] }), ...cu(TOATE_C, ['laf', 'lan', 'las'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Jos de tot este Antarctica, în jurul Polului Sud. E acoperită de un strat gros de gheață și nu are locuitori permanenți, doar cercetători care stau acolo o vreme. Australia este cel mai mic continent.', s: { obiecte: [PLANI({ lum: ['ant', 'au'] }), ...cu(TOATE_C, ['lant', 'lau'], { lumina: true })] } },
  { c: 'B', q: { text: 'Care este cel mai mare continent?', var: ['Asia', 'Australia', 'Europa'], corect: 'Asia', bine: 'Bravo! Asia este cel mai mare continent.', rau: 'Australia e cel mai mic. Cel mai mare este Asia.' }, s: { obiecte: [PLANI({}), ...TOATE_C] } },
  { c: 'B', q: { text: 'Pe ce continent se află România?', var: ['Europa', 'Africa', 'Asia'], corect: 'Europa', bine: 'Corect! România este în Europa.', rau: 'România este în Europa, continentul nostru.' } },

  // Oceanele
  { cap: 3, c: 'B', poza: 'arata', t: 'Un ocean este o întindere uriașă de apă sărată. Pe Terra sunt cinci oceane, care se leagă între ele.', s: { obiecte: [PLANI({}), ...TOATE_O] } },
  { c: 'B', poza: 'arata', t: 'Oceanul Pacific este cel mai mare și cel mai adânc. El se întinde între cele două Americi, la est, și Asia cu Australia, la vest. Pe planiglob îl vezi în ambele margini.', s: { obiecte: [PLANI({}), ...cu(TOATE_O, ['opa', 'opa2'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Oceanul Atlantic este între cele două Americi și Europa cu Africa. Oceanul Indian este între Africa, Asia și Australia.', s: { obiecte: [PLANI({}), ...cu(TOATE_O, ['oat', 'oin'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Oceanul Arctic este în jurul Polului Nord și e acoperit mare parte din an de gheață. Oceanul de Sud înconjoară Antarctica.', s: { obiecte: [PLANI({}), ...cu(TOATE_O, ['oar', 'osu'], { lumina: true })] } },
  { c: 'B', q: { text: 'Care este cel mai mare ocean?', var: ['Oceanul Pacific', 'Oceanul Atlantic', 'Oceanul Arctic'], corect: 'Oceanul Pacific', bine: 'Corect! Pacificul este cel mai mare și cel mai adânc ocean.', rau: 'Cel mai mare ocean este Pacificul.' } },
  { c: 'B', q: { text: 'Ce ocean se află între Africa, Asia și Australia?', var: ['Oceanul Indian', 'Oceanul Arctic', 'Oceanul Atlantic'], corect: 'Oceanul Indian', bine: 'Bravo! Acolo este Oceanul Indian.', rau: 'Uită-te pe planiglob: între Africa, Asia și Australia este Oceanul Indian.' }, s: { obiecte: [PLANI({}), ...TOATE_C] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre continente și oceane.', s: { obiecte: [], card: { titlu: '⭐ Continente și oceane', randuri: ['Planiglobul: harta întregii Terre, pe o suprafață plană.', '7 continente: Asia, Africa, America de Nord, America de Sud, Antarctica, Europa, Australia.', 'Cel mai mare: Asia. Cel mai mic: Australia. România: în Europa.', '5 oceane: Pacific, Atlantic, Indian, Arctic, de Sud.', 'Cel mai mare ocean: Pacificul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Uită-te pe planiglob: șapte continente și cinci oceane.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câte continente sunt pe Terra?', null, 7, [5, 12], 'Asia, Africa, cele două Americi, Antarctica, Europa și Australia.'),
    e('Câte oceane sunt pe Terra?', null, 5, [7, 3], 'Pacific, Atlantic, Indian, Arctic și de Sud.'),
    e('Care este cel mai mic continent?', null, 'Australia', ['Asia', 'Africa'], 'Australia este cel mai mic continent.'),
    e('Ce continent este acoperit de gheață, în jurul Polului Sud?', null, 'Antarctica', ['Africa', 'Europa'], 'Antarctica este la Polul Sud.'),
    e('Ce ocean este în jurul Polului Nord?', null, 'Oceanul Arctic', ['Oceanul Indian', 'Oceanul Pacific'], 'Arcticul e oceanul de la Polul Nord.'),
    e('Ce arată culoarea albastră pe planiglob?', null, 'apa', ['munții', 'orașele'], 'Albastrul arată oceanele și mările.'),
    e('Ce ocean se află între Europa și America de Nord?', null, 'Oceanul Atlantic', ['Oceanul Indian', 'Oceanul de Sud'], 'Atlanticul desparte Europa și Africa de cele două Americi.'),
  ];
}
