// Muzică și mișcare, clasa a II-a (varianta Completă): Sunete egale și pauza, pe larg: sunete egale lungi (ta, ta, ta, ta)
// și egale scurte (ti-ti, ti-ti), sunete inegale; pauza (jetonul Z) ține o bătaie de liniște; sunete și bătăi într-un ritm
// cu pauză; două pauze la rând; capcanele (ne grăbim după pauză, pauza nu e sfârșitul, pe pauză nu batem încet);
// aplicăm: respirăm pe pauză, cântecelul original „Cioc, cioc! Cine?”, jocul statuilor pe jetoane. Profesor: Noti.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-pauza-complet', baza: 'cl2-muzica-pauza', titlu: 'Sunete egale și pauza', icon: '🤫', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['2-muzica-sunete-egale-pauza'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// Jetoane: 'ta' (linia lungă), 'ti' (două linii scurte), 'z' (pauza, desenată ca un Z).
const JET = { ta: { w: '━━━━', bg: '#bfdbfe', l: 'ta' }, ti: { w: '━━  ━━', bg: '#fde68a', l: 'ti-ti' }, z: { w: 'Z', bg: '#e9d5ff', l: 'pauză 🤫' } };
const sir = (tipuri, y = 170, etichete = [], pref = 'j') => tipuri.map((t, i) => ({ k: `${pref}${i}`, ...JET[t], box: true, m: 30, x: Math.round((624 * (i + 1)) / (tipuri.length + 1)), y, ...(etichete[i] !== undefined ? { l: etichete[i] } : {}) }));
// Bătăile egale, numerotate, sub jetoane.
const BATAI = (y = 300, n = 4) => Array.from({ length: n }, (_, i) => ({ k: `b${i}`, w: String(i + 1), l: '👣', m: 26, c: '#fde68a', x: Math.round((624 * (i + 1)) / (n + 1)), y }));
const cart = (k, w, x, y, bg, m = 24) => ({ k, w, box: true, m, x, y, ...(bg ? { bg } : {}) });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi lucrăm pe larg cu sunetele egale și cu pauza, liniștea din muzică. Vei vedea că și liniștea se numără!', s: { obiecte: rand([['i1', '🎵', ''], ['i2', '🤫', ''], ['i3', '🎵', '']], 170, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Cum să numeri liniștea? Ea nu se aude deloc.' },
  { c: 'B', poza: 'bucuros', t: 'Nu se aude, dar ține un timp anume. Când jucăm statuile, muzica tace și toți înghețăm. Tăcerea aceea face și ea parte din joc.', s: { obiecte: [{ k: 'i2', e: '🗿', m: 110, x: 312, y: 170 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Sunetele egale țin fiecare la fel de mult. Tic-tacul ceasului, picăturile de la robinet, pașii soldaților la paradă: niciun sunet nu e mai lung decât altul.', s: { obiecte: rand([['e1', '⏰', 'tic-tac'], ['e2', '💧', 'pic, pic'], ['e3', '💂', 'pași la paradă']], 170, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Pe jetoane, sunetele egale și lungi se scriu ta, ta, ta, ta. Dar și ti-ti, ti-ti, ti-ti, ti-ti sunt sunete egale: toate la fel de scurte.', s: { obiecte: [...sir(['ta', 'ta', 'ta', 'ta'], 110, [], 'a'), ...sir(['ti', 'ti', 'ti', 'ti'], 260, [], 'b')] } },
  { c: 'B', q: { text: 'Care rând are sunete egale?', var: ['ti-ti, ti-ti, ti-ti', 'ta, ti-ti, ta', 'ti-ti, ta, ta'], corect: 'ti-ti, ti-ti, ti-ti', bine: 'Corect! Toate sunetele sunt la fel de scurte, deci sunt egale.', rau: 'Sunete egale înseamnă că toate țin la fel. În ti-ti, ti-ti, ti-ti, toate sunetele sunt la fel de scurte.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Când amestecăm sunete lungi și scurte, ca în ta, ti-ti, ta, sunetele sunt inegale. Cele mai multe cântece amestecă sunete lungi și scurte, ca să fie mai vii.', s: { obiecte: [...sir(['ta', 'ti', 'ta'], 150), cart('ineg', 'sunete inegale: lungi și scurte', 312, 290, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Uneori muzica tace o clipă. Această tăcere se numește pauză. Pe jeton o desenăm cu un semn care seamănă cu litera Z.', s: { obiecte: [{ k: 'j0', ...JET.z, box: true, m: 60, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Pauza ține cât un ta: o bătaie întreagă. Pe ea nu se aude nimic, dar bătaia egală merge mai departe, în gând.', s: { obiecte: [...sir(['ta', 'ta', 'ta', 'z'], 140), ...BATAI(290)] } },
  { c: 'B', poza: 'arata', t: 'Pe pauză nu batem din palme. Deschidem palmele în lateral, fără zgomot. Așa simțim bătaia în corp, dar nu o auzim.', s: { obiecte: [...sir(['ta', 'ta', 'ta', 'z'], 140, ['👏', '👏', '👏', '👐']), ...BATAI(290)] } },
  { c: 'B', q: { text: 'Cât ține jetonul pauzei?', var: ['o bătaie', 'jumătate de bătaie', 'tot cântecul'], corect: 'o bătaie', bine: 'Corect! Pauza ține cât un ta: o bătaie întreagă de liniște.', rau: 'Pauza ține cât un ta, adică o bătaie întreagă. Doar că pe ea tăcem.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Citim împreună: ta, pauză, ta, pauză. Tu bați din palme, iar eu număr bătăile cu voce: unu, doi, trei, patru.', s: { obiecte: [...sir(['ta', 'z', 'ta', 'z'], 140), ...BATAI(290)] } },
  { c: 'C', poza: 'gandeste', t: 'Am bătut din palme de două ori. Deci ritmul are două bătăi.' },
  { c: 'B', poza: 'arata', t: 'Ai bătut corect, de două ori. Dar ritmul are patru bătăi: două cu sunet și două de liniște. Pauzele se numără, chiar dacă nu se aud.', s: { obiecte: [...sir(['ta', 'z', 'ta', 'z'], 110).map((o) => (o.w === 'Z' ? { ...o, lumina: true } : o)), ...BATAI(220)], creta: ['sunete: 1 + 0 + 1 + 0 = 2', 'bătăi: 4 jetoane = 4 bătăi'], cretaY: 290 } },
  { c: 'B', q: { text: 'Ti-ti, pauză, ta, pauză. Câte sunete se aud?', var: ['trei', 'patru', 'două'], corect: 'trei', bine: 'Bravo! Două sunete la ti-ti și unul la ta. Pauzele nu se aud.', rau: 'Ti-ti are două sunete, ta are unul, iar pauzele nu se aud. În total, trei sunete.' }, s: { obiecte: sir(['ti', 'z', 'ta', 'z'], 170), creta: [] } },
  { c: 'B', q: { text: 'Și câte bătăi are ritmul ti-ti, pauză, ta, pauză?', var: ['patru', 'trei', 'două'], corect: 'patru', bine: 'Corect! Patru jetoane, patru bătăi. Pauzele se numără și ele.', rau: 'Fiecare jeton ține o bătaie, și pauza la fel. Patru jetoane înseamnă patru bătăi.' } },
  { c: 'B', poza: 'arata', t: 'Pot sta și două pauze una după alta: ta, ta, pauză, pauză. Atunci tăcem două bătăi întregi și numărăm în gând: trei, patru.', s: { obiecte: [...sir(['ta', 'ta', 'z', 'z'], 140), ...BATAI(290)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ne grăbim după pauză. Liniștea pare lungă, așa că pornim prea devreme. Ca să nu greșim, numărăm pauza în gând sau pășim pe loc.', s: { obiecte: [cart('c1', 'Pe pauză numărăm în gând', 312, 130, '#e9d5ff', 28), { k: 'c2', e: '🐇', l: 'nu ne grăbim', m: 70, x: 312, y: 270 }] } },
  { c: 'B', q: { text: 'După o pauză, când pornim din nou?', var: ['exact pe bătaia următoare', 'când vrem noi', 'mai devreme'], corect: 'exact pe bătaia următoare', bine: 'Corect! Bătaia merge egal și în liniște, așa că intrăm exact la timp.', rau: 'Bătaia nu se oprește pe pauză. Pornim exact pe bătaia următoare, nici mai devreme, nici mai târziu.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: credem că pauza înseamnă sfârșitul. Pauza e doar o clipă de liniște în mijlocul cântecului. După ea, muzica merge mai departe.', s: { obiecte: [...sir(['ta', 'z', 'ti', 'ta'], 170), { k: 'c1', w: 'pauza nu e sfârșitul', m: 24, c: '#fde68a', x: 312, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: pe pauză batem încet sau șoptim. Nu! Pe pauză e liniște deplină. Pauza nu e un sunet mai încet, ci lipsa sunetului.', s: { obiecte: [cart('c1', 'pauză ≠ sunet încet', 312, 130, '#e9d5ff', 30), { k: 'c2', e: '🤫', m: 80, x: 312, y: 270 }] } },
  { c: 'B', q: { text: 'Ce facem pe jetonul pauzei?', var: ['tăcem complet', 'batem încet', 'șoptim ta'], corect: 'tăcem complet', bine: 'Corect! Pauza e liniște deplină, dar o numărăm în gând.', rau: 'Pe pauză nu se aude nimic, nici măcar o bătaie încetă. Tăcem complet și numărăm în gând.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'În cântece, pauza ne ajută să respirăm. Cântărețul trage aer pe pauză, ca să aibă glas pentru versul următor.', s: { obiecte: [{ k: 'mic', e: '🎤', m: 80, x: 312, y: 120 }, cart('c1', 'pe pauză respirăm', 312, 270, '#e9d5ff', 28)] } },
  { c: 'B', poza: 'arata', t: 'Am compus un cântecel cu pauze. Primul rând întreabă: Cioc, cioc! Ci-ne? Al doilea răspunde: Ie-pu-ra-șul! Hop! Fiecare rând se termină cu o pauză.', s: { obiecte: [...sir(['ta', 'ta', 'ti', 'z'], 110, ['Cioc,', 'cioc!', 'Ci-ne?', '🤫'], 'a'), ...sir(['ti', 'ti', 'ta', 'z'], 260, ['Ie-pu-', 'ra-șul!', 'Hop!', '🤫'], 'b')] } },
  { c: 'B', q: { text: 'Câte sunete se aud în rândul „Cioc, cioc! Cine?”', rostit: 'Câte sunete se aud în rândul: cioc, cioc, cine?', var: ['patru', 'trei', 'cinci'], corect: 'patru', bine: 'Bravo! Cioc și cioc fac două, iar ci-ne încă două. Pauza de la sfârșit nu se aude.', rau: 'Cioc, cioc sunt două sunete, iar ci-ne încă două. Pauza nu se aude, deci sunt patru sunete.' } },
  { c: 'B', poza: 'arata', t: 'Acum jocul statuilor, cu jetoane. Pe ta faci un pas, pe ti-ti doi pași mărunți, iar pe pauză îngheți. Cine se mișcă pe pauză stă o tură pe margine.', s: { obiecte: [{ k: 'st', e: '🗿', m: 70, x: 312, y: 80 }, ...sir(['ta', 'ti', 'ta', 'z'], 230, ['pas', 'pași mărunți', 'pas', 'statuie'])] } },
  { c: 'C', poza: 'bucuros', t: 'Pe pauză am înghețat și am numărat în gând. Am pornit exact la timp!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce sunt sunetele egale și pauza.', s: { obiecte: [], card: { titlu: '⭐ Sunete egale și pauza', randuri: ['Sunete egale: țin la fel de mult', 'Pauza, semnul Z: o bătaie de liniște', 'Pauza se numără, dar nu se aude', 'Pe pauză tăcem complet', 'După pauză pornim exact pe bătaie'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Sunetele egale țin la fel de mult. Pauza este o bătaie de liniște: se numără, dar nu se aude. Ti-ti are două sunete, ta are unul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Sunetele care țin la fel de mult sunt...', null, 'egale', ['inegale', 'tari']),
    b('Tăcerea din muzică, cât o bătaie, se numește...', null, 'pauză', ['refren', 'strofă']),
    b('🤫 Jetonul pauzei seamănă cu litera...', 'Jetonul pauzei seamănă cu ce literă?', 'Z', ['O', 'A']),
    // mediu
    e('Ta, pauză, ti-ti, ta. Câte sunete se aud?', null, 'patru', ['cinci', 'trei']),
    e('Ta, ta, pauză, pauză. Câte bătăi are ritmul?', null, 'patru', ['două', 'trei'], 'Fiecare jeton ține o bătaie, chiar și pauza.'),
    e('Care rând are sunete inegale?', null, 'ta, ti-ti, ta', ['ta, ta, ta', 'ti-ti, ti-ti'], 'Inegale înseamnă amestecate: unele lungi, altele scurte.'),
    // de gândire
    e('Pe pauză, bătaia egală...', null, 'merge în gând', ['se oprește', 'se grăbește'], 'Liniștea nu oprește bătaia: o numărăm în gând.'),
    e('Un ritm de 4 bătăi are 2 pauze, iar restul sunt ta. Câte sunete se aud?', 'Un ritm de patru bătăi are două pauze, iar restul sunt ta. Câte sunete se aud?', 'două', ['patru', 'șase'], 'Scade pauzele din bătăi: ce rămâne sunt jetoanele ta, câte un sunet fiecare.'),
  ];
}
