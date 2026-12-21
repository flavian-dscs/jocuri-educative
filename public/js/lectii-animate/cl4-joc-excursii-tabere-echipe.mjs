// Joc și mișcare, clasa a IV-a: jocuri pentru excursii, drumeții și tabere (zona stabilită de adulți, grupul);
// echipe stabile în tabără (nume, culoare, steag, strigătură, punctele adunate zi de zi); jocuri cunoscute adaptate
// pentru afară (Naveta spațială, Calculatoarele, Ancorăm corabia la mal) și vânătoarea de comori; echipamentul de
// drumeție și materialele de joc ușoare; ofertele școlii și ale comunității (concursuri școlare, serbări sportive,
// cercuri, cluburi și centre de inițiere sportivă). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-excursii-tabere-echipe', titlu: 'Jocuri pentru excursii și tabere; echipamente; sportul în comunitate', icon: '⛺', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-joc-miscare-excursii-tabere-echipe'] };
export const CAPITOLE = ['Pornim', 'Echipe stabile în tabără', 'Echipamentul', 'Sportul în comunitate', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['ex', '🥾', 'drumeții'], ['tb', '⛺', 'tabere'], ['com', '🏅', 'sport în comunitate']], 170, { m: 90 });
const ZONA = [
  ob('pajiste', '🌳', 'pajiștea taberei', 312, 150, 110),
  ob('adult', '🧑‍🏫', 'un adult aproape', 140, 260, 60),
  ob('grup', '🧑‍🤝‍🧑', 'grupul împreună', 484, 260, 60),
];
const ECHIPE = [
  ob('e1', '🦊', 'Vulpițele: steag portocaliu', 120, 150, 80),
  ob('e2', '🦉', 'Bufnițele: steag albastru', 312, 150, 80),
  ob('e3', '🐿️', 'Veverițele: steag verde', 504, 150, 80),
  et('p', 'punctele se adună zi de zi', 312, 300, '#fde68a', 22),
];
const ADAPTARE = coloanaCuv([['a1', '🚀 Naveta spațială: pietricele în loc de cuburi'], ['a2', '🧮 Calculatoarele: exerciții pe cartonașe'], ['a3', '⛵ Ancorăm corabia: o pătură pe iarbă'], ['a4', '🗺️ Vânătoarea de comori: cu indicii']], 80, { m: 20, bg: '#bbf7d0' }, 66);
const ECHIP = [
  ob('i1', '👟', 'încălțări închise, comode', 100, 120, 64), ob('i2', '🧥', 'haine în straturi', 250, 120, 64), ob('i3', '🧢', 'șapcă', 390, 120, 64), ob('i4', '💧', 'apă', 530, 120, 64),
  ob('m1', '🏐', 'minge moale', 100, 270, 54), ob('m2', '🪢', 'coardă', 250, 270, 54), ob('m3', '🧣', 'eșarfe colorate', 390, 270, 54), ob('m4', '📯', 'fluier', 530, 270, 54),
];
const COMUN = coloanaCuv([['c1', '🏃 crosul școlii, ziua sportului'], ['c2', '👨‍👩‍👧 serbări sportive cu familiile'], ['c3', '🏊 cercuri și cluburi sportive'], ['c4', '🤸 centre de inițiere sportivă']], 80, { m: 22, bg: '#bfdbfe' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Jocurile nu se termină la ora de sport! Azi vedem ce jucăm în excursii, drumeții și tabere, ce echipament ne trebuie și unde putem face sport în comunitatea noastră.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'În tabără sau în excursie ne jucăm pe pajiști, în poieni sau pe terenul taberei, dar mereu în zona stabilită de adulți și cu un adult aproape. Nimeni nu pleacă singur din grup.', s: { obiecte: ZONA } },
  { c: 'B', q: { text: 'Unde ne jucăm în excursie?', var: ['în zona stabilită de adulți', 'unde vrem, singuri', 'lângă drum'], corect: 'în zona stabilită de adulți', bine: 'Corect! Acolo adulții ne văd și știu că suntem în siguranță.', rau: 'Departe de grup sau lângă drum ne putem rătăci ori lovi. Ne jucăm în zona stabilită de adulți.' } },

  // Echipe stabile în tabără
  { cap: 1, c: 'B', poza: 'arata', t: 'În tabără formăm echipe stabile, care rămân aceleași toate zilele. Fiecare echipă își alege un nume, o culoare, un steag și o strigătură. Punctele se adună de la o zi la alta.', s: { obiecte: ECHIPE } },
  { c: 'B', poza: 'arata', t: 'Echipele joacă jocuri cunoscute, adaptate pentru afară: Naveta spațială cu pietricele în loc de cuburi, Calculatoarele cu exerciții scrise pe cartonașe, Ancorăm corabia la mal cu o pătură trasă pe iarbă.', s: { obiecte: ADAPTARE } },
  { c: 'C', poza: 'bucuros', t: 'Și o vânătoare de comori! Echipa primește indicii și caută un obiect ascuns de profesori.' },
  { c: 'B', poza: 'arata', t: 'Da! La vânătoarea de comori, echipa merge împreună de la un indiciu la altul, fără să se despartă. Cine ajunge primul la un indiciu îi așteaptă pe ceilalți.', s: { obiecte: cu(ADAPTARE, 'a4', { lumina: true }) } },
  { c: 'B', q: { text: 'La vânătoarea de comori, echipa...', var: ['merge împreună, fără să se despartă', 'se împrăștie prin pădure', 'îi lasă în urmă pe cei mai lenți'], corect: 'merge împreună, fără să se despartă', bine: 'Corect! Echipa ajunge la comoară toată odată.', rau: 'În natură ne putem rătăci ușor. Echipa merge împreună și își așteaptă colegii.' } },

  // Echipamentul
  { cap: 2, c: 'B', poza: 'arata', t: 'Echipamentul pentru drumeție: încălțări închise și comode, purtate dinainte, haine în straturi, o pelerină de ploaie, o șapcă, apă și o gustare în rucsac.', s: { obiecte: cu(ECHIP, ['i1', 'i2', 'i3', 'i4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru jocuri luăm materiale ușoare: o minge moale, o coardă, eșarfe colorate pentru echipe și un fluier pentru semnale. Încap toate într-un rucsac.', s: { obiecte: cu(ECHIP, ['m1', 'm2', 'm3', 'm4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce încălțări luăm într-o drumeție?', var: ['închise și comode, purtate dinainte', 'sandale de plajă', 'pantofi noi, nepurtați'], corect: 'închise și comode, purtate dinainte', bine: 'Corect! Picioarele rămân protejate și fără bășici.', rau: 'Sandalele nu protejează piciorul, iar pantofii noi pot face bășici. Luăm încălțări închise, comode, deja purtate.' } },
  { c: 'B', q: { text: 'De ce luăm eșarfe colorate în tabără?', var: ['ca să se recunoască echipele', 'ca să ne ascundem', 'doar ca decor'], corect: 'ca să se recunoască echipele', bine: 'Corect! Fiecare echipă are culoarea ei.', rau: 'Eșarfele colorate arată cine e în ce echipă. Așa jocul pe echipe merge ușor.' } },

  // Sportul în comunitate
  { cap: 3, c: 'B', poza: 'arata', t: 'Și în comunitate sunt multe ocazii de mișcare: concursuri școlare, ca un cros sau o zi a sportului, serbări sportive cu familiile, cercuri și cluburi sportive pentru copii.', s: { obiecte: COMUN } },
  { c: 'B', poza: 'arata', t: 'Există și centre unde copiii încep un sport nou: înot, gimnastică, atletism, jocuri cu mingea. Întreabă-ți profesorul sau părinții ce oferă școala ta și localitatea ta.', s: { obiecte: cu(COMUN, 'c4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu aș vrea să alerg la crosul școlii, chiar dacă nu ajung pe primul loc!' },
  { c: 'B', poza: 'bucuros', t: 'Asta e cel mai important: să participi, să te bucuri de mișcare și să-ți încurajezi colegii.' },
  { c: 'B', q: { text: 'De ce participăm la o serbare sportivă?', var: ['pentru mișcare, bucurie și prieteni', 'doar ca să câștigăm medalii', 'ca să lipsim de la ore'], corect: 'pentru mișcare, bucurie și prieteni', bine: 'Corect! Medalia e un bonus, bucuria e pentru toți.', rau: 'Nu doar câștigătorii se bucură. Participăm pentru mișcare, bucurie și prieteni.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne mișcăm și în afara orei de sport.', s: { obiecte: [], card: { titlu: '⭐ Excursii, tabere, comunitate', randuri: ['Ne jucăm în zona stabilită, cu un adult aproape', 'În tabără: echipe stabile, cu nume și culoare', 'Echipele merg împreună, nimeni nu rămâne în urmă', 'Încălțări comode, haine în straturi, apă, șapcă', 'Participăm la concursuri, serbări și cluburi sportive'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În excursii și tabere ne jucăm în zona stabilită, cu un adult aproape, și nu ne despărțim de grup. Echipele stabile au nume și culoare. Luăm încălțări comode, haine în straturi, apă și o șapcă. În comunitate ne putem mișca la concursuri, serbări și cluburi sportive.' });
  return [
    e('În tabără, echipele stabile...', null, 'rămân aceleași toate zilele', ['se schimbă la fiecare joc', 'nu au nume']),
    e('În excursie ne jucăm...', null, 'cu un adult aproape', ['singuri, departe de grup', 'pe marginea drumului']),
    e('Într-o drumeție, în rucsac nu trebuie să lipsească...', null, 'apa', ['jucăriile grele', 'tableta']),
    e('🧣 Eșarfele colorate ne ajută să...', 'La ce ne ajută eșarfele colorate?', 'recunoaștem echipele', ['ne ascundem', 'alergăm mai repede']),
    e('Crosul școlii este...', null, 'un concurs școlar de alergare', ['o temă la matematică', 'o excursie la mare']),
    e('Hainele pentru drumeție le îmbrăcăm...', null, 'în straturi', ['o singură haină groasă', 'cât mai subțiri']),
  ];
}
