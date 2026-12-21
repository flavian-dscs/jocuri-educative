// Joc și mișcare, clasa a IV-a: rolurile din jocurile de mișcare (de conducere: căpitanul, arbitrul, conducătorul
// jocului; de executant, cu subordonare față de căpitan; participantul egal); drepturile (joc în condiții egale,
// regulile cunoscute dinainte, respect, oprirea la durere) și obligațiile participanților (regulile, respectul față de
// toți, sarcina din echipă, grija pentru materiale); constituirea corectă a echipelor prin numărare; Vizitiul și doi
// cai, cu rolurile schimbate pe rând (variantă de clasă, cu eșarfe în loc de hățuri). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-roluri-drepturi-obligatii', titlu: 'Roluri, drepturi și obligații în joc', icon: '🧢', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-joc-miscare-roluri-drepturi-obligatii'] };
export const CAPITOLE = ['Pornim', 'Rolurile din joc', 'Drepturi și obligații', 'Vizitiul și doi cai', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['cond', '🧢', 'conducător'], ['exe', '🏃', 'executant'], ['egal', '🤝', 'participant egal']], 170, { m: 90 });
const ROLURI = [
  et('r0', 'Roluri de conducere', 312, 45, '#bfdbfe', 22),
  ob('cap', '🧢', 'căpitanul: împarte sarcinile', 110, 140, 60), ob('arb', '🧑‍⚖️', 'arbitrul: urmărește regulile', 312, 140, 60), ob('con', '📣', 'conducătorul jocului: pornește, oprește', 514, 140, 60),
  et('r1', 'Rolul de executant', 312, 250, '#bbf7d0', 22),
  ob('exe', '🏃', 'îndeplinește sarcina primită', 312, 315, 44),
];
const DREPTURI = coloanaCuv([['d1', 'să joc în condiții egale'], ['d2', 'să știu regulile dinainte'], ['d3', 'să fiu respectat'], ['d4', 'să mă opresc dacă mă doare']], 90, { m: 23, bg: '#bbf7d0' }, 64);
const OBLIGATII = coloanaCuv([['o1', 'să respect regulile'], ['o2', 'să respect colegii, adversarii, arbitrul'], ['o3', 'să-mi fac sarcina în echipă'], ['o4', 'să am grijă de materiale']], 90, { m: 23, bg: '#bfdbfe' }, 64);
const NUMARARE = [
  ...Array.from({ length: 8 }, (_, i) => ({ k: `n${i}`, e: i % 2 ? '👧' : '🧒', m: 44, x: 60 + i * 72, y: 170, l: i % 2 ? '2' : '1' })),
  et('t', 'Ne numărăm: 1, 2, 1, 2…', 312, 60, '#fde68a', 24),
  et('e1', 'cei cu 1 → echipa Albastră', 170, 290, '#bfdbfe', 19), et('e2', 'cei cu 2 → echipa Roșie', 454, 290, '#fecaca', 19),
];
const VIZITIU = [
  ob('c1', '🐴', 'cal', 230, 140, 70), ob('c2', '🐴', 'cal', 394, 140, 70),
  { k: 'h', w: '\\          /', c: '#f59e0b', m: 34, x: 312, y: 210 },
  ob('viz', '🧑', 'vizitiul: dă comenzile', 312, 280, 60),
  ...[0, 1].map((i) => ({ k: `j${i}`, e: '🔺', m: 34, x: 100 + i * 430, y: 60 })),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Într-un joc fiecare are un rol: unii conduc, alții execută, dar toți sunt participanți egali. Azi aflăm ce drepturi și ce obligații are fiecare jucător.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu vreau să fiu mereu căpitan!' },
  { c: 'B', poza: 'arata', t: 'Toți vrem uneori să conducem. De aceea, la noi rolurile se schimbă: azi ești căpitan, mâine îndeplinești sarcinile date de un coleg. Fiecare rol e important pentru echipă.' },

  // Rolurile din joc
  { cap: 1, c: 'B', poza: 'arata', t: 'Rolurile de conducere: căpitanul conduce echipa și împarte sarcinile, arbitrul urmărește regulile, iar conducătorul jocului îl pornește și îl oprește. Cine conduce are mai multă răspundere, nu mai multe drepturi.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Executantul îndeplinește sarcina primită, de exemplu: Tu apără zona din spate! Ascultă de căpitan în timpul jocului, chiar dacă ar fi preferat altă sarcină. După joc își poate spune părerea.', s: { obiecte: cu(ROLURI, ['r1', 'exe'], { lumina: true }) } },
  { c: 'B', q: { text: 'Căpitanul îți cere să aperi, dar tu voiai să ataci. Ce faci?', var: ['apăr acum și îmi spun părerea după joc', 'atac oricum', 'ies din joc'], corect: 'apăr acum și îmi spun părerea după joc', bine: 'Corect! Echipa merge bine când fiecare își face sarcina.', rau: 'Dacă fiecare face ce vrea, echipa se destramă. Îndeplinim sarcina, iar după joc ne spunem părerea.' } },
  { c: 'B', poza: 'arata', t: 'Un căpitan bun nu poruncește și nu țipă. Explică, ascultă ideile colegilor și dă fiecăruia o sarcină potrivită. Iar mingea nu o păstrează doar pentru el.', s: { obiecte: cu(ROLURI, 'cap', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face un căpitan bun?', var: ['explică și ascultă colegii', 'țipă la cei care greșesc', 'își păstrează doar lui mingea'], corect: 'explică și ascultă colegii', bine: 'Bravo! Așa colegii au încredere în el.', rau: 'Un căpitan bun nu țipă și nu joacă singur. Explică, ascultă și împarte sarcinile cinstit.' } },

  // Drepturi și obligații
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare participant are drepturi: să joace în condiții egale cu ceilalți, să afle regulile dinainte, să fie respectat și să se oprească dacă se lovește.', s: { obiecte: DREPTURI } },
  { c: 'B', poza: 'arata', t: 'Și are obligații: să respecte regulile, să-i respecte pe colegi, pe adversari și pe arbitru, să-și facă sarcina în echipă și să aibă grijă de mingi, jaloane și cercuri.', s: { obiecte: OBLIGATII } },
  { c: 'C', poza: 'gandeste', t: 'Deci dreptul meu de a juca vine cu obligația de a-i lăsa și pe ceilalți să joace!' },
  { c: 'B', q: { text: 'Care este un drept al fiecărui jucător?', var: ['să joace în condiții egale', 'să schimbe regulile când vrea', 'să nu asculte de arbitru'], corect: 'să joace în condiții egale', bine: 'Corect! Toți participă la fel, cu aceleași reguli.', rau: 'Regulile nu se schimbă în timpul jocului, iar arbitrul trebuie ascultat. Dreptul fiecăruia e să joace în condiții egale.' } },
  { c: 'B', poza: 'arata', t: 'Și echipele le formăm corect. Nu alegem doar prietenii sau doar pe cei mai rapizi. Ne numărăm: unu, doi, unu, doi. Cei cu unu fac o echipă, cei cu doi, cealaltă. Așa nimeni nu rămâne ultimul ales.', s: { obiecte: NUMARARE } },
  { c: 'B', q: { text: 'Cum formăm echipe corecte?', var: ['ne numărăm unu, doi', 'căpitanii își aleg prietenii', 'cei rapizi într-o echipă'], corect: 'ne numărăm unu, doi', bine: 'Corect! Numărarea e cinstită și rapidă.', rau: 'Când alegem prietenii sau doar pe cei rapizi, cineva rămâne mereu pe dinafară. Ne numărăm unu, doi.' } },

  // Vizitiul și doi cai
  { cap: 3, c: 'B', poza: 'arata', t: 'Exersăm rolurile într-un joc vechi: Vizitiul și doi cai. Doi copii sunt caii și aleargă unul lângă altul. În spatele lor, vizitiul ține două eșarfe, iar fiecare cal ține de celălalt capăt al unei eșarfe, ca de niște hățuri.', s: { obiecte: VIZITIU } },
  { c: 'B', poza: 'arata', t: 'Vizitiul e conducătorul: el dă comenzile la dreapta, la stânga, mai încet, stop. Caii sunt executanții: ascultă comenzile și aleargă împreună, în același ritm, ocolind jaloanele.', s: { obiecte: cu(VIZITIU, 'viz', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După o tură, rolurile se schimbă, până când fiecare a fost și vizitiu, și cal. Un vizitiu bun conduce cu grijă, cu comenzi clare și la timp, ca nimeni să nu cadă.' },
  { c: 'B', q: { text: 'La Vizitiul și doi cai, cine dă comenzile?', var: ['vizitiul', 'caii', 'spectatorii'], corect: 'vizitiul', bine: 'Corect! Vizitiul conduce, caii execută. Apoi schimbăm rolurile.', rau: 'Vizitiul e conducătorul și dă comenzile. Caii sunt executanții și le ascultă.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte rolurile, drepturile și obligațiile din joc.', s: { obiecte: [], card: { titlu: '⭐ Roluri, drepturi, obligații', randuri: ['Conducătorul are mai multă răspundere, nu mai multe drepturi', 'Executantul își face sarcina, apoi își spune părerea', 'Drept: să joc în condiții egale', 'Obligație: să respect regulile și pe toți ceilalți', 'Echipele le formăm prin numărare; rolurile se schimbă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Căpitanul, arbitrul și conducătorul jocului au roluri de conducere. Executantul îndeplinește sarcina primită. Toți au dreptul să joace în condiții egale și obligația să respecte regulile și pe ceilalți. Echipele le formăm prin numărare, iar rolurile se schimbă.' });
  return [
    e('Cine urmărește respectarea regulilor?', null, 'arbitrul', ['executantul', 'spectatorul']),
    e('Jucătorul care îndeplinește sarcina primită de căpitan este...', null, 'executant', ['arbitru', 'conducătorul jocului']),
    e('Un drept al fiecărui jucător este...', null, 'să joace în condiții egale', ['să nu respecte regulile', 'să joace doar el']),
    e('O obligație a fiecărui jucător este...', null, 'să respecte adversarii', ['să câștige mereu', 'să fie căpitan']),
    e('🧢 Echipele corecte le formăm...', 'Cum formăm echipele corecte?', 'prin numărare: unu, doi', ['alegându-ne prietenii', 'după cine e mai înalt']),
    e('La Vizitiul și doi cai, caii...', null, 'ascultă comenzile vizitiului', ['aleargă unde vor', 'dau comenzi']),
  ];
}
