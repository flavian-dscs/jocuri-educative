// Muzică și mișcare, clasa a II-a (varianta Completă): audiția interioară (audiție = ascultare, interioară = în minte);
// de la voce la gând, pas cu pas: cu voce tare, fredonat cu gura închisă, în gând; jocul cuvântului ascuns, jocul
// radioului (palma sus: tare, palma jos: în gând), ghicitoarea ritmică (ta, ta, ti-ti, ta are cinci silabe, ca
// „Melc, melc, codobelc”); capcane (buzele se mișcă, viteza se schimbă în gând, pauza nenumărată, pornim de pe alt
// sunet); aplicăm: învățăm cântecul repetându-l în gând și cântecul care se micșorează. Cântec original: „Ninge lin”,
// de Noti. Varianta De bază: cl2-muzica-cantam-in-gand. Profesor: Noti.
import { FINAL, coloanaCuv, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-cantam-in-gand-complet', baza: 'cl2-muzica-cantam-in-gand', titlu: 'Cântăm în gând: jocuri pentru minte', icon: '🤫', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-auditia-interioara'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TARE = '#fde68a';
const GAND = '#e9d5ff';
const VERDE = '#bbf7d0';
const RAU = '#fecdd3';

// „Ninge lin” (versuri originale). gand = numerele versurilor cântate în gând.
const VERSURI = ['Ninge lin, ninge pe sat,', 'Totul e acum curat.', 'Sania pornește-n zbor,', 'Fulgii cântă toți în cor!'];
const CANTEC = (gand = []) => VERSURI.flatMap((w, i) => {
  const g = gand.includes(i + 1);
  const y = 70 + i * 85;
  return [{ k: `v${i}s`, e: g ? '🤫' : '🔊', x: 80, y, m: 44 }, { k: `v${i}`, w, box: true, bg: g ? GAND : TARE, m: 24, x: 360, y }];
});
const ASCUNS = [
  { k: 'v0s', e: '🔊', x: 80, y: 70, m: 44 }, { k: 'v0', w: '🤫 lin, 🤫 pe sat,', box: true, bg: TARE, m: 24, x: 360, y: 70 },
  ...CANTEC().slice(2),
];
const TREPTE = coloanaCuv([['p1', '🔊 Cu voce tare'], ['p2', '🙂 Fredonăm: hmm, hmm'], ['p3', '🤫 Doar în gând']], 100, { m: 28 }, 95).map((o, i) => ({ ...o, bg: [TARE, VERDE, GAND][i] }));
const RITM = randCuv([['r1', 'ta'], ['r2', 'ta'], ['r3', 'ti-ti'], ['r4', 'ta']], 120, { m: 36, bg: TARE });
const PAUZA = [...randCuv([['z1', '1'], ['z2', '2'], ['z3', '3'], ['z4', '4']], 150, { m: 40, bg: GAND }), { k: 'zt', w: 'pauza: numărăm în gând', box: true, bg: VERDE, m: 26, x: 312, y: 280 }];
// Cântecul care se micșorează: la fiecare repetare, încă un vers trece în gând, de la sfârșit.
const RUNDE = [[], [4], [3, 4], [2, 3, 4]].map((g, r) => ({ k: `ru${r}`, w: `${['Prima oară', 'A doua oară', 'A treia oară', 'A patra oară'][r]}: ${[1, 2, 3, 4].map((n) => (g.includes(n) ? '🤫' : '🔊')).join(' ')}`, box: true, bg: r === 2 ? TARE : '#ffffff', m: 24, x: 312, y: 70 + r * 80 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja că putem cânta în gând: buzele tac, dar cântecul merge mai departe în minte. Azi exersăm această putere în jocuri noi.', s: { obiecte: [{ k: 'cap', e: '🧠', x: 230, y: 170, m: 110 }, { k: 'nota', e: '🎶', x: 400, y: 120, m: 80 }] } },
  { c: 'C', poza: 'gandeste', t: 'La ce îmi folosește să cânt în gând, dacă nu mă aude nimeni?' },
  { c: 'B', poza: 'bucuros', t: 'Îți folosește mult! Repeți un cântec oriunde, fără să deranjezi pe cineva. Știi când să intri după o pauză. Și pornești cântecul de pe sunetul potrivit.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Muzicienii numesc cântatul în gând audiție interioară. Audiție înseamnă ascultare. Interioară înseamnă înăuntru, în mintea ta. Deci ascultăm muzica pe dinăuntru.', s: { obiecte: coloanaCuv([['d1', 'audiție = ascultare'], ['d2', 'interioară = înăuntru, în minte']], 130, { m: 28, bg: GAND }, 110) } },
  { c: 'B', poza: 'arata', t: 'Trecem pas cu pas de la voce la gând. Întâi cântăm cu voce tare. Apoi fredonăm: cântăm cu gura închisă, fără cuvinte. La sfârșit, cântăm doar în gând, fără niciun sunet.', s: { obiecte: TREPTE } },
  { c: 'B', q: { text: 'Fredonăm cu gura închisă. Se aude ceva?', var: ['da, încet', 'nu, nimic'], corect: 'da, încet', bine: 'Corect! Fredonatul încă se aude, puțin. Doar cântatul în gând nu se aude deloc.', rau: 'Când fredonăm, se aude un sunet încet, cu gura închisă. În gând nu se aude nimic.' }, s: { obiecte: cu(TREPTE, ['p2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uite un cântec nou, scris de mine pentru azi: Ninge lin. Întâi îl cântăm de două ori cu voce tare, ca să-l învățăm bine.', s: { obiecte: CANTEC() } },
  { c: 'B', poza: 'arata', t: 'Acum jocul cuvântului ascuns. De fiecare dată când apare cuvântul ninge, îl cântăm doar în gând. Restul cântecului îl cântăm cu voce tare.', s: { obiecte: ASCUNS } },
  { c: 'C', poza: 'gandeste', t: 'A fost greu! Prima dată am cântat ninge cu voce tare, din obișnuință.' },
  { c: 'B', poza: 'bucuros', t: 'E normal! Mintea are nevoie de exercițiu. Te ajută să pui degetul pe buze exact pe cuvântul ascuns. Data viitoare ascundem două cuvinte: ninge și zbor.' },
  { c: 'B', q: { text: 'La jocul cuvântului ascuns, cuvântul ninge îl cântăm...', var: ['doar în gând', 'mai tare', 'de două ori'], corect: 'doar în gând', bine: 'Bravo! Buzele tac pe ninge, dar cântecul merge mai departe în minte.', rau: 'Cuvântul ascuns îl cântăm doar în gând. Restul îl cântăm cu voce tare.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea joc: radioul. Doamna învățătoare este radioul. Când ridică palma, cântăm tare. Când o lasă jos, cântecul merge mai departe doar în gând. Nu știm dinainte unde se schimbă!', s: { obiecte: [{ k: 'radio', e: '📻', m: 90, x: 312, y: 90 }, { k: 'u1', w: '✋ Palma sus: tare', box: true, bg: TARE, m: 26, x: 312, y: 220 }, { k: 'u2', w: '🤚 Palma jos: în gând', box: true, bg: GAND, m: 26, x: 312, y: 300 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am cântat în gând, dar când palma s-a ridicat, eram la alt cuvânt decât colegii.' },
  { c: 'B', poza: 'arata', t: 'Înseamnă că în gând ai mers mai repede. În minte, cântecul are aceeași viteză ca atunci când îl cânți tare. Te ajută să atingi ușor genunchiul cu degetul, pe fiecare timp, fără zgomot.' },
  { c: 'B', q: { text: 'Când cântăm în gând, viteza cântecului...', var: ['rămâne aceeași', 'crește mult', 'nu contează'], corect: 'rămâne aceeași', bine: 'Corect! Dacă viteza rămâne aceeași, ne regăsim toți la același cuvânt.', rau: 'În gând cântăm cu aceeași viteză ca tare. Altfel intrăm la alt cuvânt decât colegii.' } },
  { c: 'B', poza: 'arata', t: 'Al treilea joc: ghicitoarea ritmică. Bat din palme doar ritmul unui vers: ta, ta, ti-ti, ta. Tu cânți în gând versurile pe care le știi, până găsești unul care se potrivește.', s: { obiecte: [...RITM, { k: 'pal', e: '👏', m: 70, x: 312, y: 270 }] } },
  { c: 'B', q: { text: 'Ritmul: ta, ta, ti-ti, ta. Ce vers se potrivește?', var: ['Melc, melc, codobelc', 'Sania pornește-n zbor', 'Bate vântul la fereastră'], corect: 'Melc, melc, codobelc', bine: 'Bravo! Ritmul are cinci bătăi, iar melc, melc, co-do-belc are cinci silabe. Ti-ti se potrivește pe co-do.', rau: 'Numără bătăile: ta, ta, ti-ti, ta înseamnă cinci bătăi. Doar melc, melc, co-do-belc are cinci silabe.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: mișcăm buzele sau șoptim. Atunci nu mai cântăm în gând, ci cântăm foarte încet. În gând, buzele stau închise și liniștite.', s: { obiecte: [{ k: 'k1', w: 'Șoptim', box: true, bg: RAU, m: 30, x: 170, y: 150, tai: true }, { k: 'k2', w: 'Buzele tac', box: true, bg: GAND, m: 30, x: 454, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ne pierdem în gând, mai ales la o pauză lungă. Numărăm în gând timpii pauzei: unu, doi, trei, patru. Așa știm exact când intrăm din nou.', s: { obiecte: PAUZA } },
  { c: 'B', q: { text: 'Cântecul are o pauză de patru timpi. Ce facem?', var: ['numărăm în gând', 'cântăm mai departe', 'vorbim cu colegul'], corect: 'numărăm în gând', bine: 'Corect! Numărăm în gând unu, doi, trei, patru, apoi intrăm toți deodată.', rau: 'La pauză tăcem și numărăm în gând timpii. Așa intrăm la timp.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: pornim de pe alt sunet decât ceilalți. Unii încep prea sus, alții prea jos. De aceea, doamna învățătoare cântă întâi primul sunet. Noi îl auzim o clipă în gând, apoi pornim toți.', s: { obiecte: [{ k: 'cap', e: '🧠', x: 312, y: 140, m: 100 }, { k: 'nota', w: 'Întâi aud primul sunet în gând', box: true, bg: VERDE, m: 26, x: 312, y: 290 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Cântatul în gând te ajută să înveți. Seara, cântă în gând cântecul nou de la școală. Unde te-ai împiedicat? Acolo nu știi încă versurile. A doua zi le verifici.', s: { obiecte: [{ k: 'luna', e: '🌙', m: 90, x: 312, y: 130 }, { k: 'nota', w: 'Repet cântecul în gând', box: true, bg: GAND, m: 26, x: 312, y: 280 }] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să cânt în gând și în autobuz, și nu deranjez pe nimeni!' },
  { c: 'B', poza: 'arata', t: 'Ultimul joc: cântecul care se micșorează. Cântăm Ninge lin de patru ori. La fiecare repetare, încă un vers trece în gând, începând de la sfârșit. A patra oară, doar primul vers se aude tare.', s: { obiecte: RUNDE } },
  { c: 'B', q: { text: 'A treia oară, câte versuri cântăm cu voce tare?', var: ['două', 'trei', 'unul'], corect: 'două', bine: 'Corect! A treia oară, versurile trei și patru sunt în gând, deci primele două se aud.', rau: 'Uită-te pe rândul al treilea: două difuzoare și două degete pe buze. Deci două versuri tare.' }, s: { obiecte: cu(RUNDE, ['ru2'], { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'La sfârșit, cântăm iar tot cântecul cu voce tare. Vei vedea că îl știi mult mai bine, pentru că l-ai ascultat și pe dinăuntru.', s: { obiecte: CANTEC() } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum cântăm în gând.', s: { obiecte: [], card: { titlu: '⭐ Cântăm în gând', randuri: ['Audiția interioară: auzim muzica în minte', 'Buzele tac, nu șoptim', 'Păstrăm aceeași viteză și numărăm pauza', 'Auzim primul sunet în gând, apoi pornim', 'Repetăm în gând ca să învățăm cântecul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Când cântăm în gând, buzele tac, dar auzim melodia în minte, cu aceeași viteză. Asta se numește audiție interioară.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cântatul în gând se mai numește...', null, 'audiție interioară', ['dialog', 'lanț']),
    b('Când cântăm în gând, buzele...', null, 'tac', ['șoptesc', 'cântă']),
    b('Cântăm cu gura închisă, fără cuvinte. Asta înseamnă că...', null, 'fredonăm', ['strigăm', 'vorbim'], 'Fredonatul se aude încet, cu gura închisă.'),
    // mediu
    e('În gând, viteza cântecului...', null, 'rămâne aceeași', ['crește', 'nu contează']),
    e('La o pauză de patru timpi, noi...', null, 'numărăm în gând', ['vorbim', 'cântăm tare'], 'Numărăm în gând unu, doi, trei, patru, apoi intrăm.'),
    e('De ce auzim întâi în gând primul sunet?', null, 'să pornim la fel', ['să cântăm tare', 'să terminăm repede'], 'Așa nimeni nu pornește prea sus sau prea jos.'),
    // de gândire
    e('De câte ori batem din palme ritmul ta, ta, ti-ti, ta?', null, 'de cinci ori', ['de patru ori', 'de șase ori'], 'Ta este o bătaie, iar ti-ti sunt două bătăi scurte.'),
    e('Cântecul are patru versuri. Al doilea și al treilea le cântăm în gând. Câte versuri se aud?', null, 'două', ['trei', 'patru'], 'Scade din patru versurile cântate în gând.'),
  ];
}
