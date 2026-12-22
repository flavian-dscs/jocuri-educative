// Opțional „Comunicare relațională”, clasa a II-a: Tipurile de comportamente; gândurile, spațiul mental și structurarea
// ideilor; emoțiile ca factor de influență asupra acțiunilor mele. Profesor: Inimi.
import { rand, cu, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-comunicare-comportamente', titlu: 'Comportamentele mele și ale celorlalți. Gândurile și emoțiile din spatele lor', icon: '🧩', clasa: 2, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-comunicare-relationala-tipuri-de-comportamente'] };
export const CAPITOLE = ['Pornim', 'Trei feluri', 'Gândurile', 'Emoțiile', 'Semaforul', 'Regula'];

const TREI = [
  { k: 'tac', e: '🙊', l: 'tac', x: 110, y: 150, m: 90 },
  { k: 'atac', e: '😡', l: 'atac', x: 312, y: 150, m: 90 },
  { k: 'spun', e: '🙂', l: 'spun calm', x: 514, y: 150, m: 90 },
];
const LANT = rand([['gand', '💭', 'gândul'], ['emotie', '💓', 'emoția'], ['fapta', '🏃', 'fapta']], 150, { m: 90 });
const SEMAFOR = coloanaCuv([['rosu', '🔴 Stop! Respir.'], ['galben', '🟡 Mă gândesc.'], ['verde', '🟢 Fac o alegere bună.']], 100, {}, 85);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi ne uităm la ce facem noi și la ce fac ceilalți. Și aflăm ce se ascunde în spatele faptelor.', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'În spatele faptelor? Ca un secret?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Comportamentul este felul în care ne purtăm. Când ceva nu ne convine, putem reacționa în trei feluri. Să le vedem!', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Primul fel: tac și mă retrag. Nu spun ce simt, iar supărarea rămâne înăuntru.', s: { obiecte: cu(TREI, 'tac', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea fel: atac. Strig, împing sau jignesc. Celălalt se supără, iar problema crește.', s: { obiecte: cu(TREI, 'atac', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al treilea fel: spun calm ce simt și ce vreau. Mă respect pe mine și îl respect pe celălalt. Acesta este cel mai bun drum.', s: { obiecte: cu(TREI, 'spun', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg îți ia locul la rând. Care este reacția cea mai bună?', var: ['îi spun calm că eram eu acolo', 'îl împing', 'tac și plâng pe ascuns'], corect: 'îi spun calm că eram eu acolo', bine: 'Bravo! Ai spus calm ce s-a întâmplat. Așa se rezolvă problemele.', rau: 'Dacă împingem, problema crește. Dacă tăcem, supărarea rămâne în noi. Cel mai bine spunem calm.' }, s: { obiecte: TREI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte de orice faptă, în mintea noastră apare un gând. Mintea e ca o cameră în care stau gândurile.', s: { obiecte: [{ k: 'minte', e: '🧠', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă în cameră e dezordine, ne este greu să găsim ce căutăm. De aceea punem gândurile în ordine, ca pe niște sertare: întâi, apoi, la sfârșit.', s: { obiecte: coloanaCuv([['s1', '1️⃣ întâi'], ['s2', '2️⃣ apoi'], ['s3', '3️⃣ la sfârșit']], 100, {}, 85) } },
  { c: 'C', poza: 'bucuros', t: 'Ca atunci când povestesc ce am făcut în vacanță: întâi am plecat, apoi am ajuns, la sfârșit am venit acasă!' },
  { c: 'B', q: { text: 'Cum ne ordonăm ideile când povestim?', var: ['întâi, apoi, la sfârșit', 'totul deodată', 'de la sfârșit, la întâmplare'], corect: 'întâi, apoi, la sfârșit', bine: 'Corect! Așa ideile stau în ordine și ceilalți ne înțeleg.', rau: 'Ordonăm ideile ca pe niște sertare: întâi, apoi, la sfârșit.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe lângă gânduri, avem și emoții: bucurie, tristețe, frică, furie. Emoțiile ne împing să facem anumite lucruri.', s: { obiecte: rand([['bucurie', '😄', 'bucurie'], ['tristete', '😢', 'tristețe'], ['frica', '😨', 'frică'], ['furie', '😠', 'furie']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Uite cum merge: un gând aduce o emoție, iar emoția ne împinge spre o faptă. Gândul, emoția, fapta.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'De exemplu: cineva mi-a stricat desenul. Gândesc: a făcut-o intenționat! Simt furie. Și îmi vine să țip.', s: { obiecte: cu(LANT, ['gand', 'emotie', 'fapta'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar poate că n-a făcut-o intenționat. Poate s-a împiedicat.' },
  { c: 'B', poza: 'arata', t: 'Exact! Dacă schimbi gândul, se schimbă și emoția. Și atunci alegi altă faptă: îl întrebi ce s-a întâmplat.', s: { obiecte: LANT } },
  { c: 'B', q: { text: 'Ce vine, de obicei, înaintea unei fapte?', var: ['un gând și o emoție', 'nimic', 'doar o întâmplare'], corect: 'un gând și o emoție', bine: 'Perfect! Gândul aduce emoția, iar emoția ne împinge spre faptă.', rau: 'Înaintea faptei apar un gând și o emoție. De aceea contează ce gândim.' }, s: { obiecte: LANT } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Când emoția e foarte puternică, folosim semaforul din minte. Roșu: stop, respir adânc. Galben: mă gândesc. Verde: fac o alegere bună.', s: { obiecte: SEMAFOR } },
  { c: 'B', q: { text: 'Simți multă furie. Ce faci întâi, la semaforul din minte?', var: ['mă opresc și respir', 'lovesc', 'strig cât pot de tare'], corect: 'mă opresc și respir', bine: 'Bravo! Roșu înseamnă stop și respirăm. Abia apoi alegem ce facem.', rau: 'La roșu ne oprim și respirăm adânc. Așa furia se mai liniștește.' }, s: { obiecte: cu(SEMAFOR, 'rosu', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Exersează acasă: desenează un semafor pe o foaie și lipește-l lângă birou. Când simți furie, uită-te la el și fă cei trei pași.', s: { obiecte: [{ k: 'sem', e: '🚦', x: 312, y: 150, m: 130 }] } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: gândurile și emoțiile stau în spatele faptelor noastre.', s: { obiecte: [], card: { titlu: '⭐ Comportamentele', randuri: ['🙂 Nu tac, nu atac: spun calm', '💭 Gândul ➜ emoția ➜ fapta', '🚦 Stop, respir, gândesc, aleg'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Nu tac, nu atac: spun calm. Gândul aduce emoția, emoția ne împinge spre faptă.' });
  return [
    e('Comportamentul este...', 'felul în care ne purtăm', ['culoarea hainelor', 'numele nostru']),
    e('Care este cea mai bună reacție?', 'spun calm ce simt', ['strig', 'tac și plâng']),
    e('A împinge pe cineva este o reacție de...', 'atac', ['calm', 'ajutor']),
    e('Ordinea gândurilor când povestim este...', 'întâi, apoi, la sfârșit', ['la întâmplare', 'de-a-ndoaselea']),
    e('Care este o emoție?', 'bucuria', ['masa', 'pixul']),
    e('Gândul aduce...', 'o emoție', ['o ploaie', 'un pix']),
    e('🔴 La semaforul din minte, roșu înseamnă...', 'stop, respir', ['fugi', 'strigă'], 'La semaforul din minte, roșu înseamnă...'),
    e('🟢 Verde înseamnă...', 'fac o alegere bună', ['lovesc', 'mă ascund'], 'Verde înseamnă...'),
    e('Dacă schimb gândul, se poate schimba și...', 'emoția', ['vremea', 'ziua de azi']),
  ];
}
