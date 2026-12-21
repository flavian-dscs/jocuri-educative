// Geografie, clasa a IV-a (varianta Completă): Continente și oceane. Planiglobul – imaginea Terrei, pe larg. Planiglobul
// (harta plană a întregii Terre; nordul sus; uneori în două cercuri – emisfera vestică și estică; deformează puțin formele,
// mai ales lângă poli). Continent, insulă, ocean, mare. Cele 7 continente, în ordinea mărimii (Asia, Africa, America de
// Nord, America de Sud, Antarctica, Europa, Australia) și cele 5 oceane (Pacific, Atlantic, Indian, de Sud, Arctic).
// Exersăm: ce ocean traversăm. Capcane: Australia – continent și țară; Europa și Asia – despărțite pe uscat (Munții Ural);
// Marea Neagră nu e ocean; la Polul Nord – ocean înghețat, la Polul Sud – continent; Groenlanda pare uriașă pe planiglob.
// Aplicăm: ghicitori și o călătorie imaginară. Varianta De bază: cl4-geografie-continente-oceane-planiglob. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-continente-oceane-planiglob-complet', baza: 'cl4-geografie-continente-oceane-planiglob', titlu: 'Continente și oceane. Planiglobul', icon: '🗺️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-continente-oceane-planiglob'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
const MARIME_C = [et('c1', '1. Asia', 160, 60, '#c4b5fd', 18), et('c2', '2. Africa', 160, 110, '#fdba74', 18), et('c3', '3. America de Nord', 160, 160, '#fca5a5', 18), et('c4', '4. America de Sud', 160, 210, '#86efac', 18), et('c5', '5. Antarctica', 460, 60, '#f1f5f9', 18), et('c6', '6. Europa', 460, 110, '#fde68a', 18), et('c7', '7. Australia', 460, 160, '#f9a8d4', 18), et('cm', 'de la cel mai mare la cel mai mic', 460, 230, '#fff8dc', 15)];
const MARIME_O = [et('o1', '1. Pacific', 312, 60, '#93c5fd', 19), et('o2', '2. Atlantic', 312, 115, '#bfdbfe', 19), et('o3', '3. Indian', 312, 170, '#bfdbfe', 19), et('o4', '4. de Sud', 312, 225, '#dbeafe', 19), et('o5', '5. Arctic', 312, 280, '#e0f2fe', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi. Pe mine vezi Terra rotundă, dar doar pe jumătate: cealaltă parte e mereu în spate. Azi desfacem Terra pe o foaie, ca s-o vedem toată dintr-o privire.', s: { obiecte: [ob('g', '🌍', '', 200, 180, 120), et('sag', '➜', 312, 180, '#fff8dc', 30), ob('h', '🗺️', '', 430, 180, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Cum poți întinde o minge pe o foaie? Ar trebui s-o tai sau s-o turtești!' },
  { c: 'B', poza: 'arata', t: 'Ai dreptate, nu e ușor! De aceea, pe orice hartă a lumii, formele se schimbă puțin. Dar câștigăm ceva: vedem toate continentele și oceanele deodată.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Planiglobul este harta întregii suprafețe a Terrei, desenată pe o suprafață plană. Nordul este sus, sudul jos, estul în dreapta și vestul în stânga.', s: { obiecte: [PLANI({ ecuator: false }), et('n', 'N ⬆', 40, 50, '#fff8dc', 16)] } },
  { c: 'B', poza: 'arata', t: 'Pe unele planiglobe, Terra e desenată în două cercuri. Într-unul, emisfera vestică, se văd cele două Americi. În celălalt, emisfera estică, se văd Europa, Africa, Asia și Australia.', s: { obiecte: [ob('ev', '🌎', '', 170, 160, 150), ob('ee', '🌍', '', 454, 160, 150), et('evl', 'emisfera vestică', 170, 290, '#bfdbfe', 17), et('eel', 'emisfera estică', 454, 290, '#bfdbfe', 17)] } },
  { c: 'B', poza: 'arata', t: 'Albastrul arată apa, iar petele colorate arată uscatul. Linia roșie este Ecuatorul. Vezi cât albastru este? Apa acoperă cea mai mare parte a Terrei.', s: { obiecte: [PLANI({}), et('ec', 'Ecuatorul', 560, 160, '#fecaca', 14)] } },
  { c: 'B', poza: 'arata', t: 'Un continent este o întindere foarte mare de uscat, înconjurată de ape. O insulă este tot uscat înconjurat de apă, dar mult mai mică. Pe Terra sunt șapte continente.', s: { obiecte: [PLANI({}), ...TOATE_C] } },
  { c: 'B', poza: 'arata', t: 'Iată-le, de la cel mai mare la cel mai mic: Asia, Africa, America de Nord, America de Sud, Antarctica, Europa și Australia.', s: { obiecte: MARIME_C } },
  { c: 'B', poza: 'arata', t: 'Asia este cel mai mare continent și are cei mai mulți locuitori. Europa, continentul nostru, este lipită de Asia: împreună formează Eurasia.', s: { obiecte: [PLANI({ lum: ['asi', 'eu'] }), ...cu(TOATE_C, ['lasi', 'leu'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Africa este traversată de Ecuator și are cel mai mare deșert cald, Sahara. America de Nord și America de Sud sunt legate printr-o fâșie îngustă de uscat.', s: { obiecte: [PLANI({ lum: ['af', 'an', 'as'] }), ...cu(TOATE_C, ['laf', 'lan', 'las'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Antarctica, în jurul Polului Sud, este acoperită de un strat gros de gheață. Nu are locuitori permanenți, doar cercetători. Australia este cel mai mic continent.', s: { obiecte: [PLANI({ lum: ['ant', 'au'] }), ...cu(TOATE_C, ['lant', 'lau'], { lumina: true })] } },
  { c: 'B', q: { text: 'Care este cel mai mic continent?', var: ['Australia', 'Europa', 'Antarctica'], corect: 'Australia', bine: 'Corect! Australia este cel mai mic continent.', rau: 'Europa e mică, dar Australia e și mai mică: e cel mai mic continent.' }, s: { obiecte: MARIME_C } },
  { c: 'B', poza: 'arata', t: 'Un ocean este o întindere uriașă de apă sărată. Pe Terra sunt cinci oceane, toate legate între ele. O mare este mai mică și se află la marginea unui ocean sau între uscaturi.', s: { obiecte: [PLANI({}), ...TOATE_O] } },
  { c: 'B', poza: 'arata', t: 'Pacificul este cel mai mare și cel mai adânc ocean. În el se află locul cel mai adânc de pe Terra, adânc de aproape unsprezece mii de metri. Urmează Atlanticul, Indianul, Oceanul de Sud și, cel mai mic, Arcticul.', s: { obiecte: MARIME_O } },
  { c: 'B', q: { text: 'Care este cel mai mare ocean?', var: ['Pacificul', 'Atlanticul', 'Arcticul'], corect: 'Pacificul', bine: 'Bravo! Pacificul este cel mai mare și cel mai adânc.', rau: 'Cel mai mare ocean este Pacificul. Arcticul este cel mai mic.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să călătorim pe planiglob! Plecăm cu vaporul din Europa spre America de Nord. Ce ocean traversăm?', s: { obiecte: [PLANI({ lum: ['eu', 'an'] }), ...TOATE_O] } },
  { c: 'B', q: { text: 'Ce ocean traversăm din Europa spre America de Nord?', var: ['Oceanul Atlantic', 'Oceanul Indian', 'Oceanul Pacific'], corect: 'Oceanul Atlantic', bine: 'Corect! Atlanticul este între Europa și cele două Americi.', rau: 'Uită-te pe planiglob: între Europa și America de Nord este Oceanul Atlantic.' } },
  { c: 'B', poza: 'arata', t: 'Acum plecăm din Africa spre Australia. Mergem spre est, pe sub Asia.', s: { obiecte: [PLANI({ lum: ['af', 'au'] }), ...TOATE_O] } },
  { c: 'B', q: { text: 'Ce ocean traversăm din Africa spre Australia?', var: ['Oceanul Indian', 'Oceanul Arctic', 'Oceanul Atlantic'], corect: 'Oceanul Indian', bine: 'Bravo! Între Africa, Asia și Australia este Oceanul Indian.', rau: 'Între Africa, Asia și Australia este Oceanul Indian.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă plec din America de Sud spre Australia? Pe planiglob, Pacificul e și la stânga, și la dreapta!' },
  { c: 'B', poza: 'arata', t: 'Bine ai observat! Pacificul e tăiat în două pe planiglob, dar pe glob este o singură apă. Din America de Sud spre Australia traversezi Pacificul.', s: { obiecte: [PLANI({ lum: ['as', 'au'] }), ...cu(TOATE_O, ['opa', 'opa2'], { lumina: true })] } },
  { c: 'B', q: { text: 'Ce continent este traversat chiar prin mijloc de Ecuator?', var: ['Africa', 'Europa', 'Antarctica'], corect: 'Africa', bine: 'Corect! Ecuatorul trece prin mijlocul Africii.', rau: 'Uită-te după linia roșie: ea trece prin mijlocul Africii.' }, s: { obiecte: [PLANI({}), ...TOATE_C] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'gandeste', t: 'Capcana întâi: Australia este și un continent, și o țară. Pe continentul Australia se află o singură țară, care se numește tot Australia.', s: { obiecte: [PLANI({ lum: ['au'] }), ...cu(TOATE_C, 'lau', { lumina: true })] } },
  { c: 'B', poza: 'gandeste', t: 'Capcana a doua: Europa și Asia nu sunt despărțite de un ocean. Sunt lipite, iar granița dintre ele trece pe uscat, de exemplu pe Munții Ural.', s: { obiecte: [PLANI({ lum: ['eu', 'asi'] }), ...cu(TOATE_C, ['leu', 'lasi'], { lumina: true }), et('ural', 'Munții Ural', 412, 42, '#fff8dc', 13)] } },
  { c: 'B', q: { text: 'Marea Neagră, la care are ieșire România, este un ocean?', var: ['nu, este o mare', 'da, e cel mai mic ocean', 'da, e Oceanul de Sud'], corect: 'nu, este o mare', bine: 'Corect! Marea Neagră este o mare. Prin alte mări, ea este legată de Oceanul Atlantic.', rau: 'Marea Neagră e mult mai mică decât un ocean: este o mare, legată prin alte mări de Atlantic.' } },
  { c: 'B', poza: 'gandeste', t: 'Capcana a patra: la Polul Nord nu este un continent, ci Oceanul Arctic, înghețat la suprafață. La Polul Sud este un continent, Antarctica, acoperit de gheață.', s: { obiecte: [PLANI({ lum: ['ant'] }), N_OC.ar, N_CONT.ant] } },
  { c: 'B', poza: 'gandeste', t: 'Capcana a cincea: pe planiglob, ținuturile de lângă poli par mai mari decât sunt. Groenlanda, cea mai mare insulă de pe Terra, pare cât un continent, dar e de câteva ori mai mică decât Australia.', s: { obiecte: [PLANI({ lum: ['gr', 'au'] }), pl('gr', 'Groenlanda: insulă', -40, 72, '#fff8dc', 13), N_CONT.au] } },
  { c: 'C', poza: 'gandeste', t: 'Într-o carte mai veche am citit că sunt doar patru oceane. Cine are dreptate?' },
  { c: 'B', q: { text: 'Câte oceane învățăm azi că are Terra?', var: ['cinci', 'patru', 'șapte'], corect: 'cinci', bine: 'Corect! Azi numărăm cinci oceane. Unele cărți mai vechi nu socoteau separat Oceanul de Sud, din jurul Antarcticii.', rau: 'Azi numărăm cinci oceane: Pacific, Atlantic, Indian, de Sud și Arctic. Cărțile mai vechi nu socoteau separat Oceanul de Sud.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ghicitoare: sunt cel mai rece continent, n-am orașe și n-am locuitori permanenți, doar pinguini și cercetători. Cine sunt?', s: { obiecte: [ob('p', '🐧', '', 312, 160, 120)] } },
  { c: 'B', q: { text: 'Ce continent este?', var: ['Antarctica', 'Africa', 'Europa'], corect: 'Antarctica', bine: 'Bravo! E Antarctica, de la Polul Sud.', rau: 'Pinguinii și gheața ne duc la Polul Sud: este Antarctica.' } },
  { c: 'B', poza: 'arata', t: 'Acum găsește-ne pe noi! România este în Europa, în emisfera nordică, nu departe de Asia.', s: { obiecte: [PLANI({ lum: ['eu'] }), ...cu(TOATE_C, 'leu', { lumina: true, x: 330, y: 58 }), ob('ro', '📍', '', pg(25, 46)[0] + 12, pg(25, 46)[1] + 15, 26), et('rol', 'România', 410, 108, '#fff8dc', 13)] } },
  { c: 'B', q: { text: 'Pornim din România și vrem să ajungem cu vaporul în America de Nord. Ce ocean trebuie neapărat să traversăm?', var: ['Oceanul Atlantic', 'Oceanul Indian', 'Oceanul Arctic'], corect: 'Oceanul Atlantic', bine: 'Corect! Ieșim din Marea Neagră, prin alte mări, în Atlantic și îl traversăm până în America.', rau: 'Între Europa și America de Nord este Oceanul Atlantic.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș vrea să vizitez toate cele șapte continente! Primul ar fi Africa, să văd un elefant.' },
  { c: 'B', poza: 'bucuros', t: 'Ce frumos! Tu pe ce continent ai vrea să ajungi primul? Caută-l pe planiglob și spune ce ocean ar trebui să traversezi.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre continente și oceane.', s: { obiecte: [], card: { titlu: '⭐ Continente și oceane', randuri: ['Planiglobul: harta întregii Terre, pe o suprafață plană.', '7 continente: Asia, Africa, America de Nord, America de Sud, Antarctica, Europa, Australia.', 'Cel mai mare: Asia. Cel mai mic: Australia. România: în Europa.', '5 oceane: Pacific, Atlantic, Indian, de Sud, Arctic.', 'Pacificul: cel mai mare și cel mai adânc. Marea Neagră: o mare, nu un ocean.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Uită-te pe planiglob: șapte continente și cinci oceane.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte continente sunt pe Terra?', null, 7, [5, 10]),
    b('Care este cel mai mare continent?', null, 'Asia', ['Europa', 'Australia']),
    b('Ce arată culoarea albastră pe planiglob?', null, 'apa', ['pădurile', 'orașele'], 'Albastrul arată oceanele și mările.'),
    // mediu
    e('Ce ocean înconjoară Antarctica?', null, 'Oceanul de Sud', ['Oceanul Arctic', 'Oceanul Indian'], 'Oceanul de Sud este în jurul Antarcticii.'),
    e('Care este cel mai mic ocean?', null, 'Oceanul Arctic', ['Oceanul Pacific', 'Oceanul Atlantic'], 'Arcticul, de la Polul Nord, este cel mai mic ocean.'),
    e('Cum se numește uscatul format din Europa și Asia?', null, 'Eurasia', ['Antarctica', 'Australia'], 'Europa și Asia sunt lipite: împreună formează Eurasia.'),
    // de gândire
    e('Ce găsim la Polul Nord?', null, 'un ocean înghețat', ['un continent', 'un deșert cald'], 'La Polul Nord e Oceanul Arctic. Continentul Antarctica e la Polul Sud.'),
    e('Groenlanda este:', null, 'o insulă', ['un continent', 'un ocean'], 'Groenlanda este cea mai mare insulă, nu un continent.'),
    e('Ce ocean traversezi din Africa spre Australia?', null, 'Oceanul Indian', ['Oceanul Arctic', 'Oceanul Atlantic'], 'Între Africa, Asia și Australia este Oceanul Indian.'),
  ];
}
