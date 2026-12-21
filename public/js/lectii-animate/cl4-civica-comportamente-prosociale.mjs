// Educație civică, clasa a IV-a: Comportamente prosociale – fapte prin care facem bine altora și grupului: ajutorarea
// (fac ceva pentru cine nu se descurcă singur), sprijinul (sunt alături, încurajez), cooperarea (lucrăm împreună pentru
// un scop comun), competiția corectă (ne întrecem după reguli, cu fair-play), toleranța (accept că alții sunt diferiți
// și au alte păreri) și voluntariatul (muncă de bunăvoie, fără plată, pentru comunitate).
// Întâmplare originală: „Ziua sportului”. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-comportamente-prosociale', titlu: 'Comportamente prosociale: ajutorare, cooperare, competiție, toleranță, sprijin, voluntariat', icon: '🙌', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-comportamente-prosociale'] };
export const CAPITOLE = ['Pornim', 'Ajutorare, sprijin, cooperare', 'Competiție și toleranță', 'Voluntariat', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const SASE = [
  et('t', 'Comportamente prosociale', 312, 40, '#fde68a', 26),
  ...rand([['a', '🤲', 'ajutorare'], ['s', '📣', 'sprijin'], ['c', '🧩', 'cooperare']], 140, { m: 70 }),
  ...rand([['co', '🏃', 'competiție'], ['to', '🌈', 'toleranță'], ['v', '🌳', 'voluntariat']], 270, { m: 70 }),
];
const TREI = [
  et('a1', '🤲 Ajutorare: fac ceva pentru cine nu poate singur.', 312, 80, '#dcfce7', 19),
  et('s1', '📣 Sprijin: sunt alături, îl încurajez.', 312, 170, '#dcfce7', 19),
  et('c1', '🧩 Cooperare: lucrăm împreună pentru un scop.', 312, 260, '#dcfce7', 19),
];
const CORECT = coloanaCuv([['k1', '📏 respect regulile'], ['k2', '🤝 dau mâna cu adversarul'], ['k3', '👏 mă bucur de reușita lui'], ['k4', '💪 învăț din înfrângere']], 70, { m: 22, bg: '#dcfce7' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre comportamentele prosociale. Cuvântul e greu, dar înseamnă ceva simplu: faptele prin care facem bine altora și grupului din care facem parte.', s: { obiecte: [ob('m', '🙌', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Sunt șase: ajutorarea, sprijinul, cooperarea, competiția corectă, toleranța și voluntariatul. Le găsim pe toate într-o singură zi: Ziua sportului de la școala Dariei.', s: { obiecte: SASE } },
  { c: 'C', poza: 'gandeste', t: 'Competiția e o faptă bună? Eu credeam că la întrecere fiecare vrea doar să câștige.' },

  // Ajutorare, sprijin, cooperare
  { cap: 1, c: 'B', poza: 'arata', t: 'Răspund imediat, dar întâi celelalte. Ajutorarea înseamnă să faci ceva pentru cineva care nu se descurcă singur. Înainte de cursa cu obstacole, Luca l-a ajutat pe un băiat din clasa întâi să-și lege șireturile.', s: { obiecte: cu(TREI, 'a1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Sprijinul înseamnă să fii alături de cineva și să-l încurajezi. Daria obosise la ultimul obstacol. Colegii de pe margine i-au strigat: Poți, Daria! Mai ai puțin! Și Daria a terminat cursa.', s: { obiecte: cu(TREI, 's1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cooperarea înseamnă să lucrăm împreună pentru un scop comun. La ștafetă, fiecare alergător își duce bucata de drum și îi dă bățul următorului. Nimeni nu poate câștiga ștafeta singur.', s: { obiecte: cu(TREI, 'c1', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegii o încurajează pe Daria: Poți! Mai ai puțin! Ce comportament este?', var: ['sprijin', 'competiție', 'voluntariat'], corect: 'sprijin', bine: 'Corect! Prin încurajări, colegii au fost alături de ea.', rau: 'Colegii n-au alergat în locul ei și nici nu s-au întrecut cu ea. Au încurajat-o: asta e sprijinul.' } },
  { c: 'B', q: { text: 'La ștafetă, fiecare aleargă o bucată de drum pentru echipă. Ce comportament este?', var: ['cooperare', 'toleranță', 'ajutorare'], corect: 'cooperare', bine: 'Bravo! Lucrează împreună pentru același scop.', rau: 'Când lucrăm împreună pentru același scop, se numește cooperare.' } },

  // Competiție și toleranță
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, întrebarea ta. Competiția înseamnă să ne întrecem. Este prosocială când e corectă: respectăm regulile, dăm mâna cu adversarul, ne bucurăm de reușita lui și învățăm din înfrângere. Competiția corectă ne face pe toți mai buni.', s: { obiecte: CORECT } },
  { c: 'B', poza: 'arata', t: 'La cursa cu obstacole, Teodora a ajuns a doua, după Daria. A mers la ea și a felicitat-o. Apoi a spus: Data viitoare mă antrenez mai mult! Asta înseamnă fair-play, adică joc corect.', s: { obiecte: [ob('d', '🥇', 'Daria', 200, 150, 90), ob('i', '🥈', 'Teodora o felicită', 430, 150, 90), et('fp', 'fair-play = joc corect', 312, 290, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Echipa ta a pierdut meciul. Ce faci?', var: ['îi felicit pe câștigători', 'spun că au trișat', 'plec supărat fără să salut'], corect: 'îi felicit pe câștigători', bine: 'Corect! Asta e fair-play. Din înfrângere înveți ce poți face mai bine.', rau: 'Să acuzi fără dovezi sau să pleci supărat nu e corect. Îi feliciți pe câștigători.' } },
  { c: 'B', poza: 'arata', t: 'Toleranța înseamnă să accepți că alții sunt diferiți: au alte păreri, alte obiceiuri, alte gusturi. La picnicul de după întreceri, Radu nu mânca dulciuri, iar Ana ținea cu altă echipă de fotbal. Nimeni nu i-a luat peste picior.', s: { obiecte: [ob('t', '🌈', 'accept că suntem diferiți', 312, 150, 120)] } },
  { c: 'B', q: { text: 'Un coleg ține cu altă echipă de fotbal decât tine. Ce e tolerant?', var: ['accept că are altă părere', 'nu mai vorbesc cu el', 'râd de echipa lui'], corect: 'accept că are altă părere', bine: 'Corect! Puteți fi colegi buni chiar dacă țineți cu echipe diferite.', rau: 'Să râzi sau să nu mai vorbești cu el e lipsă de toleranță. Accepți că are altă părere.' } },

  // Voluntariat
  { cap: 3, c: 'B', poza: 'arata', t: 'Ultimul comportament: voluntariatul. Voluntarul muncește de bunăvoie, fără plată, pentru binele comunității. După Ziua sportului, câțiva elevi și părinți au rămas să strângă curtea școlii și să ude copacii plantați în toamnă.', s: { obiecte: rand([['g', '🧤', 'strâng curtea'], ['c', '🌳', 'ud copacii'], ['p', '👨‍👩‍👧', 'elevi și părinți']], 160, { m: 85 }) } },
  { c: 'B', poza: 'arata', t: 'Copiii pot fi voluntari, împreună cu adulții: plantează flori, citesc povești copiilor de la grădiniță, fac hrănitori pentru păsări iarna sau ajută la o colectă de cărți.', s: { obiecte: rand([['f', '🌷', 'plantăm'], ['c', '📖', 'citim celor mici'], ['h', '🐦', 'hrănitori'], ['k', '📦', 'colecte']], 160, { m: 75 }) } },
  { c: 'B', q: { text: 'Ce face un voluntar?', var: ['ajută de bunăvoie, fără plată', 'muncește doar pentru bani', 'ajută doar dacă e obligat'], corect: 'ajută de bunăvoie, fără plată', bine: 'Corect! Voluntarul alege singur să ajute comunitatea.', rau: 'Voluntarul nu e plătit și nu e obligat. Ajută de bunăvoie, fără plată.' } },
  { c: 'C', poza: 'bucuros', t: 'Atunci, într-o singură zi, la școala Dariei au fost toate șase!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Și ai văzut ceva important: aceste fapte fac un grup să se simtă bine. Fiecare dintre noi poate începe chiar de mâine cu una dintre ele.', s: { obiecte: SASE } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele șase comportamente prosociale.', s: { obiecte: [], card: { titlu: '⭐ Comportamente prosociale', randuri: ['Ajutorare: fac ceva pentru cine nu poate singur.', 'Sprijin: sunt alături, încurajez. Cooperare: lucrăm împreună.', 'Competiție corectă: respect regulile și adversarul (fair-play).', 'Toleranță: accept că alții sunt diferiți.', 'Voluntariat: ajut comunitatea de bunăvoie, fără plată.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Comportamentele prosociale sunt faptele prin care facem bine altora și grupului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Comportamentele prosociale sunt fapte care:', null, 'fac bine altora', ['fac rău altora', 'nu privesc pe nimeni']),
    e('Îl ajuți pe un copil mic să-și lege șireturile. Aceasta este:', null, 'ajutorare', ['competiție', 'toleranță'], 'Ajutorarea: faci ceva pentru cine nu se descurcă singur.'),
    e('Lucrați în echipă la un afiș. Aceasta este:', null, 'cooperare', ['voluntariat', 'competiție'], 'Cooperarea: lucrăm împreună pentru un scop comun.'),
    e('Fair-play înseamnă:', null, 'joc corect', ['joc rapid', 'joc fără reguli'], 'Respecți regulile și adversarul.'),
    e('Accepți că o colegă are alte obiceiuri decât tine. Aceasta este:', null, 'toleranță', ['sprijin', 'competiție'], 'Toleranța: accept că alții sunt diferiți.'),
    e('Voluntarul este:', null, 'cel care ajută fără plată', ['cel care câștigă mereu', 'cel care e obligat'], 'Voluntarul ajută comunitatea de bunăvoie.'),
  ];
}
