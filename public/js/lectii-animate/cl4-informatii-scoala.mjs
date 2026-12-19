// Limba și literatura română, clasa a IV-a: oferim informații despre școală și despre activitățile noastre – ascultăm
// ce vrea să afle celălalt și răspundem util, exact și ordonat; repere pentru locuri; informațiile sigure le luăm din
// orarul clasei și de la avizier (anunțul are o dată: e încă valabil?); prezentăm o activitate (cercul de șah) după
// întrebările Ce? Când? Unde? Cine poate veni? Ce aduc?; activități din afara școlii; faptul și părerea; datele
// personale ale altora nu le dăm mai departe. Merge mai departe de cl3-informatii. Situațiile sunt originale. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-informatii-scoala', titlu: 'Oferim informații despre școală și activitățile noastre', icon: '🏫', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-informatii-scoala'] };
export const CAPITOLE = ['Pornim', 'Ce vrea să afle?', 'Din orar și de la avizier', 'Activitățile noastre', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const TREI = [
  { k: 'sof', e: '👧', l: 'Sofia, colega nouă', x: 312, y: 90, m: 80 },
  { k: 't1', w: 'utilă', l: 'răspunde la ce vrea să afle', box: true, bg: '#bbf7d0', m: 24, x: 110, y: 260 },
  { k: 't2', w: 'exactă', l: 'sigură, verificată', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 260 },
  { k: 't3', w: 'ordonată', l: 'pe rând, clar', box: true, bg: '#fde68a', m: 24, x: 514, y: 260 },
];
const INTREB = [
  { k: 'sof', e: '👧', x: 90, y: 90, m: 70 },
  { k: 'iq', w: 'Unde e sala de sport și când avem educație fizică?', box: true, bg: '#e0f2fe', m: 17, x: 370, y: 90 },
  { k: 'u1', e: '📍', l: 'un loc: unde?', x: 210, y: 250, m: 70 },
  { k: 'u2', e: '🕘', l: 'un moment: când?', x: 414, y: 250, m: 70 },
];
const REPER = [
  { k: 'rp', w: 'Reperul: un loc ușor de recunoscut', box: true, bg: '#fde68a', m: 22, x: 312, y: 60 },
  { k: 'r1', e: '🚪', l: 'intrarea', x: 130, y: 170, m: 60 },
  { k: 'r2', e: '⬆️', l: 'scara', x: 312, y: 170, m: 60 },
  { k: 'r3', e: '📚', l: 'biblioteca', x: 494, y: 170, m: 60 },
  { k: 'r4', w: 'Biblioteca e la etajul 1, vizavi de scară.', box: true, m: 20, x: 312, y: 310 },
];
const ORAR = [
  { k: 'ot', w: 'Orarul clasei a IV-a B', x: 312, y: 36, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['o1', 'Luni: română, matematică, engleză, muzică'],
    ['o2', 'Marți: matematică, română, științe, arte'],
    ['o3', 'Miercuri: română, istorie, matematică, educație civică'],
    ['o4', 'Joi: educație fizică, română, geografie, matematică'],
    ['o5', 'Vineri: română, matematică, engleză, educație fizică'],
  ], 95, { m: 17 }, 60),
  { k: 'os', w: 'Sala de sport: parter, lângă intrare', m: 16, x: 312, y: 385, c: '#bbf7d0' },
];
const AVIZIER = [
  { k: 'av', w: '📌 Avizierul școlii', x: 312, y: 36, m: 24, c: '#fde68a' },
  { k: 'azi', w: 'Azi: 3 noiembrie', box: true, bg: '#e0f2fe', m: 20, x: 312, y: 95 },
  { k: 'a1', w: 'Cercul de teatru începe pe 10 noiembrie.', box: true, bg: '#bbf7d0', m: 19, x: 312, y: 190 },
  { k: 'a2', w: 'Înscrieri la cros: până pe 20 octombrie.', box: true, bg: '#fecdd3', m: 19, x: 312, y: 280 },
];
const CERCURI = [
  { k: 'cr', w: 'Cercurile școlii: grupe pentru un lucru îndrăgit', box: true, bg: '#fde68a', m: 20, x: 312, y: 60 },
  { k: 'k1', e: '♟️', l: 'șah', x: 100, y: 200, m: 70 },
  { k: 'k2', e: '📖', l: 'lectură', x: 240, y: 200, m: 70 },
  { k: 'k3', e: '🤖', l: 'robotică', x: 384, y: 200, m: 70 },
  { k: 'k4', e: '🎭', l: 'teatru', x: 524, y: 200, m: 70 },
];
const FISA = [
  { k: 'ft', w: '♟️ Cercul de șah', box: true, bg: '#fde68a', m: 26, x: 312, y: 50 },
  ...coloanaCuv([
    ['f1', 'Când? Joia, de la 13:00 la 14:00'],
    ['f2', 'Unde? Sala 12, etajul 1'],
    ['f3', 'Cine poate veni? Elevii claselor III–IV'],
    ['f4', 'Ce aduci? Un caiet'],
  ], 130, { m: 19, bg: '#e0f2fe' }, 66),
];
const AFARA = [
  { k: 'af', w: 'În afara școlii', box: true, bg: '#fde68a', m: 24, x: 312, y: 60 },
  { k: 'x1', e: '📚', l: 'biblioteca din cartier', x: 130, y: 200, m: 70 },
  { k: 'x2', e: '🏊', l: 'clubul de înot', x: 312, y: 200, m: 70 },
  { k: 'x3', e: '⛺', l: 'tabăra de vară', x: 494, y: 200, m: 70 },
  { k: 'x4', w: 'ce • când • unde • cine poate veni', m: 18, x: 312, y: 330 },
];
const FP = [
  { k: 'fa', w: 'faptul', l: 'se poate verifica', box: true, bg: '#bfdbfe', m: 26, x: 160, y: 90 },
  { k: 'pa', w: 'părerea', l: 'ce gândesc eu', box: true, bg: '#fde68a', m: 26, x: 464, y: 90 },
  { k: 'fa1', w: 'Cercul de șah e joia.', box: true, m: 18, x: 160, y: 230 },
  { k: 'pa1', w: 'E cel mai interesant cerc.', box: true, m: 18, x: 464, y: 230 },
  { k: 'pa2', w: 'Mie îmi place mult!', box: true, bg: '#bbf7d0', m: 18, x: 464, y: 320 },
];
const PRIVAT = [
  { k: 'pv', e: '🔒', x: 312, y: 110, m: 90 },
  { k: 'pv1', w: 'telefonul, adresa colegilor: nu le dau mai departe', box: true, bg: '#fecdd3', m: 18, x: 312, y: 270 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. În clasa ta vine o colegă nouă, Sofia, care s-a mutat din alt oraș. Nu știe încă nimic despre școala voastră. Azi învățăm să oferim informații despre școală și despre activitățile noastre.' },
  { c: 'C', poza: 'bucuros', t: 'Îi spun tot ce știu, de la poartă până la cantină!' },
  { c: 'B', poza: 'arata', t: 'Dacă îi spui totul deodată, Sofia nu va ține minte nimic. O informație bună este utilă, exactă și ordonată. Utilă înseamnă că răspunde la ce vrea să afle celălalt.', s: { obiecte: TREI } },

  // Ce vrea să afle?
  { cap: 1, c: 'B', poza: 'arata', t: 'Sofia te întreabă: Unde e sala de sport și când avem educație fizică? Ascultăm întrebarea până la capăt. Ea vrea să afle un loc și un moment.', s: { obiecte: INTREB } },
  { c: 'B', q: { text: 'Sofia vrea să știe unde este sala de sport. Ce informație îi folosește?', rostit: null, var: ['e la parter, lângă intrare', 'are mingi noi', 'e cea mai frumoasă'], corect: 'e la parter, lângă intrare', bine: 'Bravo! Sofia a întrebat unde, deci îi spui locul. Intrarea este un reper care o ajută să găsească sala.', rau: 'Sofia a întrebat unde. Mingile și frumusețea sălii nu-i spun locul. Răspunsul util: la parter, lângă intrare.' }, s: { obiecte: cu(INTREB, 'u1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un reper este un loc ușor de recunoscut, care ne ajută să găsim alt loc: intrarea, scara, biblioteca. Cu repere, informația devine clară: biblioteca e la etajul întâi, vizavi de scară.', s: { obiecte: REPER } },

  // Din orar și de la avizier
  { cap: 2, c: 'B', poza: 'arata', t: 'Informațiile exacte le luăm din surse sigure. La școală, sursele sunt orarul clasei, avizierul de pe hol și doamna învățătoare. Uite orarul clasei a patra B.', s: { obiecte: ORAR } },
  { c: 'B', q: { text: 'Uită-te în orar. În ce zile are clasa educație fizică?', rostit: null, var: ['joi și vineri', 'luni și marți', 'doar miercuri'], corect: 'joi și vineri', bine: 'Corect! Ai căutat în orar, nu ai ghicit. Acum îi poți da Sofiei o informație exactă.', rau: 'Caută cuvintele educație fizică în orar. Le găsești joi, la prima oră, și vineri, la ultima oră.' }, s: { obiecte: lumina(ORAR, ['o4', 'o5']) } },
  { c: 'C', poza: 'bucuros', t: 'Atunci îi spun Sofiei: Avem educație fizică joia, la prima oră, și vinerea, la ultima oră. Sala de sport e la parter, lângă intrare.', s: { obiecte: lumina(ORAR, ['o4', 'o5', 'os']) } },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai răspuns exact la ce a întrebat: când și unde. Ai luat zilele din orar și ai dat un reper pentru sală.' },
  { c: 'B', poza: 'arata', t: 'Avizierul ne spune noutățile. Anunțurile de acolo au o dată, ca să știm dacă mai sunt valabile. Un anunț care a expirat nu mai este o informație bună.', s: { obiecte: AVIZIER } },
  { c: 'B', q: { text: 'Azi este trei noiembrie. Care anunț nu mai este valabil?', rostit: null, var: ['înscrierile la cros', 'cercul de teatru'], corect: 'înscrierile la cros', bine: 'Corect! Înscrierile s-au terminat pe douăzeci octombrie. Nu îi trimitem pe colegi după o informație expirată.', rau: 'Înscrierile la cros au fost până pe douăzeci octombrie, adică înainte de azi. Cercul de teatru abia urmează.' }, s: { obiecte: cu(AVIZIER, 'a2', { lumina: true }) } },

  // Activitățile noastre
  { cap: 3, c: 'B', poza: 'arata', t: 'Sofia vrea să afle și ce putem face după ore. La școală sunt cercuri, adică grupe de copii care fac împreună un lucru îndrăgit: șah, lectură, robotică sau teatru.', s: { obiecte: CERCURI } },
  { c: 'B', poza: 'arata', t: 'Când prezentăm o activitate, răspundem la câteva întrebări. Ce este? Când? Unde? Cine poate veni? Ce trebuie să aducă? Iată fișa cercului de șah.', s: { obiecte: FISA } },
  { c: 'B', q: { text: 'Ce trebuie să aducă Sofia la cercul de șah?', rostit: null, var: ['un caiet', 'o minge', 'o tablă de șah'], corect: 'un caiet', bine: 'Corect! Pe fișă scrie: un caiet. Când oferim informații, nu adăugăm lucruri care nu sunt scrise acolo.', rau: 'Citește ultimul rând al fișei: Ce aduci? Un caiet. Nu adăugăm lucruri care nu scriu pe fișă.' }, s: { obiecte: lumina(FISA, 'f4') } },
  { c: 'C', poza: 'bucuros', t: 'Sofia, la noi există un cerc de șah. Se ține joia, de la ora treisprezece la ora paisprezece, în sala doisprezece, la etajul întâi. Pot veni elevii din clasele a treia și a patra. Adu un caiet!', s: { obiecte: lumina(FISA, ['f1', 'f2', 'f3', 'f4']) } },
  { c: 'B', poza: 'arata', t: 'Foarte bine, ai dat toate informațiile, în ordine. Putem oferi informații și despre activități din afara școlii: biblioteca din cartier, clubul de înot, tabăra de vară. Le prezentăm la fel: ce, când, unde și cine poate veni.', s: { obiecte: AFARA } },
  { c: 'B', q: { text: 'Care activitate este din afara școlii?', rostit: null, var: ['clubul de înot din oraș', 'cercul de șah din sala doisprezece', 'ora de muzică de luni'], corect: 'clubul de înot din oraș', bine: 'Bravo! Clubul de înot este în oraș, nu în școală. Este o activitate extrașcolară.', rau: 'Cercul de șah și ora de muzică au loc în școală. Clubul de înot din oraș este în afara școlii.' } },
  { c: 'B', poza: 'arata', t: 'Încă un lucru important: despărțim faptele de păreri. Faptul se poate verifica: cercul de șah e joia. Părerea este ce gândim noi: e cel mai interesant cerc. O părere o anunțăm: Mie îmi place mult!', s: { obiecte: FP } },
  { c: 'B', q: { text: 'Care propoziție este un fapt, nu o părere?', rostit: null, var: ['Cercul de teatru e vinerea.', 'Teatrul e cel mai frumos.', 'Șahul e plictisitor.'], corect: 'Cercul de teatru e vinerea.', bine: 'Corect! Ziua se poate verifica pe fișă sau la avizier. Celelalte spun ce gândește cineva.', rau: 'Cel mai frumos și plictisitor sunt păreri. Ziua cercului se poate verifica, deci este un fapt.' }, s: { obiecte: cu(FP, 'fa', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și ultimul lucru. Despre colegi și profesori oferim doar informații despre școală. Numărul de telefon sau adresa cuiva nu le dăm mai departe, mai ales unui necunoscut.', s: { obiecte: PRIVAT } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum oferim informații despre școală și despre activitățile noastre.', s: { obiecte: [], card: { titlu: '⭐ Oferim informații', randuri: ['Ascult ce vrea să afle celălalt și răspund la asta.', 'Iau informațiile din surse sigure: orarul, avizierul.', 'Pentru o activitate: ce, când, unde, cine, ce aduc.', 'Despart faptele de păreri: Mie îmi place…', 'Nu dau mai departe datele personale ale altora.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O informație bună este utilă, exactă și ordonată.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce înseamnă o informație exactă?', null, 'precisă și sigură', ['spusă pe ghicite', 'foarte lungă']),
    e('De unde afli sigur când ai ora de muzică?', null, 'din orarul clasei', ['de la un necunoscut', 'ghicind'], 'Orarul este o sursă sigură.'),
    e('Care propoziție este o părere?', null, 'Robotica e cea mai tare.', ['Robotica e marțea.', 'Robotica e în sala opt.'], 'Părerea spune ce gândește cineva; faptul se poate verifica.'),
    e('Un coleg nou întreabă unde e biblioteca. Ce îi spui?', null, 'la etajul întâi, lângă scară', ['e plină de cărți', 'mie îmi place acolo'], 'A întrebat unde, deci îi spui locul, cu un reper.'),
    e('Un necunoscut îți cere numărul de telefon al colegei tale. Ce faci?', null, 'nu îl dau', ['îl dau repede', 'îl scriu pe un bilet'], 'Datele personale ale altora nu le dăm mai departe.'),
    e('Pe avizier găsești un anunț expirat. Este o informație bună azi?', null, 'nu, nu mai e valabil', ['da, mereu', 'doar vinerea'], 'Ne uităm la data anunțului.'),
  ];
}
