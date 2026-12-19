// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Magneții – regula de siguranță de la început
// (magneții mici nu se bagă în gură); magnetul atrage fierul și oțelul (agrafe, cuie, ace, capace de borcan); atracția
// crește când apropiem magnetul și trece prin hârtie, sticlă și apă (agrafa scoasă din pahar); polii nord și sud, cel mai
// puternici la capete; exersăm: copilul apropie poli diferiți (se atrag) și poli la fel (se resping); capcanele (nu toate
// metalele: aluminiul, cuprul, aurul nu sunt atrase, dar conservele de oțel da; busola păcălită de un magnet); aplicăm:
// la ce folosim magneții, regulile de siguranță (gură, telefoane, carduri, degete), pescuitul magnetic (7 × 5 = 35).
// Varianta De bază: cl2-magnetii. Profesor: Labo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-magnetii-complet', baza: 'cl2-magnetii', titlu: 'Magneții: atracție și respingere', icon: '🧲', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-magnetii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// Un magnet bară: două cartonașe lipite, N (roșu) și S (albastru).
const pol = (k, w, x, y) => ({ k, w, box: true, m: 30, x, y, bg: w === 'N' ? '#fca5a5' : '#93c5fd' });
const bara = (k, x, y, ordine = 'NS') => [pol(k + 'a', ordine[0], x - 30, y), pol(k + 'b', ordine[1], x + 30, y)];
const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
const ob = (k, e, l, x, y, m = 80, alt = {}) => ({ k, e, l, x, y, m, ...alt });

const SORTARE = [
  et('ga', 'atrase', 170, 50, '#bbf7d0'), et('gn', 'neatrase', 454, 50, '#e5e7eb'),
  ob('a1', '📎', 'agrafa', 90, 150, 60, { lumina: true }), ob('a2', '🔩', 'șurubul', 170, 150, 60, { lumina: true }), ob('a3', '🪡', 'acul', 250, 150, 60, { lumina: true }),
  ob('n1', '🧽', 'guma', 374, 150, 60), ob('n2', '✏️', 'creionul', 454, 150, 60), ob('n3', '🥛', 'paharul', 534, 150, 60),
  ob('mag', '🧲', 'magnetul', 312, 290, 90),
];
const NEATRASE = coloanaCuv([['m1', 'doza de suc, din aluminiu'], ['m2', 'folia de aluminiu'], ['m3', 'sârma de cupru'], ['m4', 'inelul de aur']], 110, { m: 20, bg: '#fecaca', tai: true }, 56, 180);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cercetăm pe larg magneții: ce atrag, prin ce atrag, cum se poartă polii lor și cum îi folosim fără pericol.' },
  { c: 'C', poza: 'bucuros', t: 'Pe frigiderul nostru e un magnet care ține lista de cumpărături!' },
  { c: 'B', poza: 'arata', t: 'Magnetul este un corp care atrage, adică trage spre el, obiectele din fier. Ușa frigiderului are fier în ea, așa că magnetul se prinde de ea și ține hârtia.', s: { obiecte: [ob('mag', '🧲', 'magnetul', 220, 160, 110), ob('lis', '📝', 'lista, pe ușa frigiderului', 420, 160, 100)] } },
  { c: 'B', poza: 'arata', t: 'Întâi, regula cea mai importantă: magneții mici nu se bagă niciodată în gură. Dacă cineva înghite doi magneți, ei se pot lipi unul de altul în burtă și îl pot răni grav. Atunci anunțăm imediat un adult.', s: { obiecte: [ob('gu', '👄', 'nu în gură', 190, 160, 100), { k: 'x', e: '🚫', x: 190, y: 160, m: 130 }, ob('ad', '🗣️', 'anunțăm un adult', 434, 160, 100)] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Facem un experiment: apropiem magnetul, pe rând, de mai multe obiecte. Agrafa, șurubul și acul sar spre magnet. Guma, creionul de lemn și paharul de sticlă rămân pe loc.', s: { obiecte: SORTARE } },
  { c: 'B', poza: 'arata', t: 'Magnetul atrage obiectele din fier sau din oțel. Oțelul este un metal făcut din fier. Din oțel sunt acele, agrafele și capacele de metal ale borcanelor.', s: { obiecte: rand([['o1', '🪡', 'acul'], ['o2', '📎', 'agrafa'], ['o3', '🫙', 'capacul borcanului']], 160, { m: 90 }), creta: ['oțelul este făcut din fier'], cretaY: 320 } },
  { c: 'B', q: { text: 'Ce atrage magnetul?', var: ['un ac', 'o gumă', 'o frunză'], corect: 'un ac', bine: 'Bravo! Acul este din oțel, iar oțelul este făcut din fier.', rau: 'Magnetul atrage acul, pentru că acul este din oțel. Guma și frunza nu sunt atrase.' } },
  { c: 'B', poza: 'arata', t: 'Magnetul nu trebuie să atingă obiectul ca să-l atragă. Îl apropiem încet de o agrafă. Când ajunge destul de aproape, agrafa sare singură spre el. Cu cât e mai aproape, cu atât trage mai tare.', s: { obiecte: [ob('mg1', '🧲', '', 100, 110, 80), ob('ag1', '📎', 'departe: rămâne pe loc', 480, 110, 60), ob('mg2', '🧲', '', 100, 260, 80), ob('ag2', '📎', 'aproape: sare spre magnet', 230, 260, 60, { lumina: true })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Magnetul atrage și prin alte materiale. Punem o agrafă într-un pahar cu apă. Plimbăm magnetul pe afară, pe sticlă, iar agrafa îl urmează. Așa o scoatem fără să ne udăm degetele.', s: { obiecte: [ob('pah', '🥛', 'paharul cu apă', 270, 170, 140), ob('ag', '📎', '', 270, 200, 40), ob('mag', '🧲', 'pe afară', 410, 150, 80)] } },
  { c: 'B', q: { text: 'Agrafa e în paharul cu apă. Poate magnetul s-o atragă prin sticlă?', var: ['da', 'nu'], corect: 'da', bine: 'Corect! Magnetul atrage prin sticlă, prin apă, prin hârtie și prin carton subțire.', rau: 'Da, poate. Magnetul atrage și prin sticlă, prin apă sau prin hârtie, dacă e destul de aproape.' } },
  { c: 'B', poza: 'arata', t: 'Orice magnet are doi poli: polul nord și polul sud. La poli, magnetul trage cel mai tare. Punem un magnet peste agrafe: cele mai multe se prind la capete, iar la mijloc aproape deloc.', s: { obiecte: [...bara('m1', 312, 160), ob('c1', '📎', '', 270, 215, 40), ob('c2', '📎', '', 354, 215, 40), et('ln', 'polul nord', 200, 290, '#fecaca'), et('ls', 'polul sud', 424, 290, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'Când apropiem doi magneți, polii diferiți, nord și sud, se atrag. Polii la fel, nord cu nord sau sud cu sud, se resping, adică se împing unul pe altul.', s: { obiecte: [...bara('m1', 200, 90, 'NS'), ...bara('m2', 320, 90, 'NS'), et('r1', 'S lângă N: se atrag', 470, 90, '#bbf7d0'), ...bara('m3', 120, 240, 'SN'), ...bara('m4', 320, 240, 'NS'), et('r2', 'N lângă N: se resping', 500, 240, '#fecaca')] } },

  // Exersăm împreună
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Pot să încerc? Pun polul sud al primului magnet lângă polul nord al celui de-al doilea.', s: { obiecte: [...bara('m1', 200, 160, 'NS'), ...bara('m2', 424, 160, 'NS'), et('r1', 'S lângă N', 312, 280, '#fef9c3')] } },
  { c: 'B', q: { text: 'Polul sud al unui magnet lângă polul nord al altuia. Ce se întâmplă?', var: ['se atrag', 'se resping', 'nimic'], corect: 'se atrag', bine: 'Bravo! Polii diferiți se atrag, iar magneții se lipesc unul de altul.', rau: 'Sudul și nordul sunt poli diferiți. Polii diferiți se atrag.' } },
  { c: 'C', poza: 'gandeste', t: 'Acum întorc al doilea magnet. Se întâlnesc doi poli sud.', s: { obiecte: [...bara('m1', 170, 160, 'NS'), ...bara('m2', 454, 160, 'SN'), et('r1', 'S lângă S', 312, 280, '#fef9c3')] } },
  { c: 'B', poza: 'arata', t: 'Bine observat! Polii la fel se resping. Simți cum magnetul îți împinge mâna înapoi, deși magneții nu se ating. Magnetul poate trage sau împinge fără să atingă.', s: { obiecte: [...bara('m1', 140, 160, 'NS'), ...bara('m2', 484, 160, 'SN'), et('r1', 'S lângă S: se resping', 312, 280, '#fecaca')] } },
  { c: 'B', q: { text: 'Un magnet împinge alt magnet. Ce poli se întâlnesc?', var: ['poli la fel', 'poli diferiți'], corect: 'poli la fel', bine: 'Corect! Nord cu nord sau sud cu sud: polii la fel se resping.', rau: 'Magneții se împing când se întâlnesc poli la fel. Polii diferiți se atrag.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu toate metalele sunt atrase. Doza de suc e din aluminiu, iar magnetul nu o atrage. Nici folia de aluminiu, nici sârma de cupru, nici inelul de aur.', s: { obiecte: [et('gn', 'metale neatrase', 180, 50, '#e5e7eb'), ...NEATRASE] } },
  { c: 'B', poza: 'arata', t: 'În schimb, cutiile de conserve sunt de obicei din oțel, așa că magnetul le atrage. La reciclare, un magnet mare scoate oțelul dintre celelalte deșeuri.', s: { obiecte: [et('gn', 'metale neatrase', 180, 50, '#e5e7eb'), ...NEATRASE, et('ga', 'atrasă', 470, 50, '#bbf7d0'), ob('con', '🥫', 'conserva, din oțel', 470, 170, 100, { lumina: true })] } },
  { c: 'B', q: { text: 'Care metal nu este atras de magnet?', var: ['aluminiul', 'fierul', 'oțelul'], corect: 'aluminiul', bine: 'Bravo! Aluminiul este un metal, dar magnetul nu îl atrage.', rau: 'Fierul și oțelul sunt atrase. Aluminiul este tot metal, dar magnetul nu îl atrage.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană e la busolă. Acul busolei este un mic magnet, așa că arată spre nord. Dar dacă apropiem de ea un magnet sau un obiect de fier, acul se întoarce spre el și ne păcălește.', s: { obiecte: [ob('bus', '🧭', 'busola', 220, 160, 130), ob('mag', '🧲', 'magnet aproape', 430, 160, 90)] } },
  { c: 'B', q: { text: 'Ții un magnet lângă busolă. Ce face acul ei?', var: ['se întoarce spre magnet', 'arată tot spre nord', 'se oprește pentru totdeauna'], corect: 'se întoarce spre magnet', bine: 'Corect! Magnetul păcălește busola. De aceea o ținem departe de magneți și de fier.', rau: 'Acul busolei este un mic magnet, așa că se întoarce spre magnetul apropiat. Busola ne păcălește.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Magneții ne ajută peste tot. Țin ușa frigiderului bine închisă și închid unele genți și penare. La fierul vechi, o macara cu un magnet uriaș ridică bucățile grele de fier.', s: { obiecte: rand([['u1', '🚪', 'ușa frigiderului'], ['u2', '👜', 'geanta'], ['u3', '🏗️', 'macaraua']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Acum toate regulile de siguranță. Magneții mici nu ajung în gură și nu se dau fraților mici. Îi ținem departe de telefoane, carduri, tablete și calculatoare, pentru că le pot strica. Magneții puternici ne pot ciupi degetele.', s: { obiecte: rand([['s1', '👄', 'nu în gură'], ['s2', '📱', 'departe de telefon'], ['s3', '💳', 'departe de carduri'], ['s4', '✋', 'atenție la degete']], 160, { m: 76 }) } },
  { c: 'B', q: { text: 'Fratele tău mic vrea să bage în gură un magnet mic. Ce faci?', var: ['chem repede un adult', 'îl las', 'îi mai dau unul'], corect: 'chem repede un adult', bine: 'Bravo! Îi luăm magnetul și chemăm un adult. Magneții mici sunt foarte periculoși dacă sunt înghițiți.', rau: 'Îi luăm magnetul și chemăm imediat un adult. Magneții înghițiți sunt foarte periculoși.' } },
  { c: 'B', poza: 'arata', t: 'Jucăm pescuitul magnetic! Peștișorii de hârtie au câte o agrafă, iar undița are un magnet. Un peștișor fără agrafă nu se prinde, pentru că hârtia nu este atrasă.', s: { obiecte: [ob('und', '🎣', 'undița cu magnet', 130, 150, 100), ob('p1', '🐟', 'cu agrafă: se prinde', 330, 150, 80, { lumina: true }), ob('p2', '🐠', 'fără agrafă: nu', 510, 150, 80)] } },
  { c: 'B', poza: 'arata', t: 'Ai prins șapte peștișori, iar fiecare aduce cinci puncte. Câte puncte ai în total?', s: { obiecte: [{ k: 'f5', w: '🐟🐟🐟🐟🐟', x: 230, y: 130, m: 44 }, { k: 'f2', w: '🐟🐟', x: 460, y: 130, m: 44 }, et('pp', 'fiecare peștișor: 5 puncte', 312, 230)], creta: ['7 × 5 = ?'], cretaY: 330 } },
  { c: 'B', q: { text: '7 × 5 = ?', rostit: 'Șapte ori cinci. Câte puncte ai?', var: [35, 30, 40], corect: 35, bine: 'Corect! Șapte ori cinci fac treizeci și cinci de puncte.', rau: 'Numărăm din cinci în cinci de șapte ori: cinci, zece, cincisprezece, douăzeci, douăzeci și cinci, treizeci, treizeci și cinci.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Magnetul atrage fierul și oțelul, polii diferiți se atrag, iar magneții mici nu ajung niciodată în gură.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce știm despre magneți.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Magneții', randuri: ['Magnetul atrage fierul și oțelul.', 'Nu atrage aluminiul, lemnul, plasticul, hârtia.', 'Atrage și prin hârtie, sticlă sau apă.', 'Poli diferiți se atrag, poli la fel se resping.', 'Magneții mici nu se bagă în gură!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Magnetul atrage fierul și oțelul. Polii diferiți se atrag, polii la fel se resping.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce atrage magnetul?', null, 'un cui', ['o gumă', 'o foaie de hârtie']),
    b('Câți poli are un magnet?', null, 'doi', ['unul', 'trei'], 'Orice magnet are polul nord și polul sud.'),
    b('Unde nu punem niciodată magneții mici?', null, 'în gură', ['în cutia lor', 'pe frigider'], 'Magneții mici înghițiți sunt foarte periculoși.'),
    // mediu
    e('Polul nord și polul nord:', null, 'se resping', ['se atrag']),
    e('Care obiect nu este atras de magnet?', null, 'doza de aluminiu', ['acul', 'cuiul'], 'Aluminiul este metal, dar magnetul nu îl atrage.'),
    e('Poate magnetul să atragă o agrafă prin hârtie?', null, 'da', ['nu'], 'Magnetul atrage și prin hârtie, sticlă sau apă.'),
    // de gândire
    e('Ai prins 6 peștișori, fiecare de 5 puncte. Câte puncte ai?', 'Ai prins șase peștișori, fiecare de cinci puncte. Câte puncte ai?', 30, [11, 35], 'Înmulțește numărul de peștișori cu cinci.'),
    e('De ce ținem busola departe de magneți?', null, 'magnetul îi întoarce acul', ['busola se încălzește', 'busola se face grea'], 'Acul busolei este un mic magnet și se întoarce spre magnetul apropiat.'),
  ];
}
