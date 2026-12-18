// Comunicare în limba română, clasa a II-a: cuvintele care leagă propozițiile (fără terminologie):
// și (adaugă), atunci (ce urmează), însă (ceva neașteptat), deoarece (de ce), dacă (o condiție). Profesor: Bipo.
import { FINAL, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-cuvinte-de-legatura', titlu: 'Cuvinte care leagă propozițiile', icon: '🌉', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-cuvinte-de-legatura'] };
export const CAPITOLE = ['Pornim', 'Și, atunci', 'Însă, deoarece', 'Dacă', 'Regula'];

const PODURI = randCuv([['si', 'și'], ['at', 'atunci'], ['in', 'însă'], ['de', 'deoarece'], ['da', 'dacă']], 210, { m: 24, bg: '#fde68a' });
// două propoziții, una sub alta, legate de cuvântul-pod din mijloc
const leg = (a, pod, b, ascuns = false) => [
  { k: 'pa', w: a, box: true, m: 26, x: 312, y: 110 },
  { k: 'pod', w: ascuns ? '?' : pod, box: true, bg: '#fde68a', m: 30, x: 312, y: 200, lumina: !ascuns },
  { k: 'pb', w: b, box: true, m: 26, x: 312, y: 290 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm cuvinte mici care leagă propozițiile între ele, ca niște poduri.' },
  { c: 'C', poza: 'gandeste', t: 'Cuvinte-pod? Care sunt acestea?' },
  { c: 'B', poza: 'arata', t: 'Uite-le: și, atunci, însă, deoarece, dacă. Fiecare leagă altfel două propoziții.', s: { obiecte: [{ k: 'pod0', e: '🌉', x: 312, y: 80, m: 90 }, ...PODURI] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cuvântul și adaugă ceva: Ana citește și Dan desenează. Ne spune că se întâmplă amândouă lucrurile.', s: { obiecte: leg('Ana citește', 'și', 'Dan desenează.') } },
  { c: 'B', poza: 'arata', t: 'Cuvântul atunci arată ce s-a întâmplat imediat după aceea: A sunat clopoțelul. Atunci copiii au intrat în clasă.', s: { obiecte: leg('A sunat clopoțelul.', 'Atunci', 'copiii au intrat în clasă.') } },
  { c: 'B', q: { text: 'Ce cuvânt potrivim? A început filmul. ___ toți au tăcut.', rostit: 'Ce cuvânt potrivim între propozițiile: A început filmul. Toți au tăcut.', var: ['Atunci', 'Deoarece', 'Dacă'], corect: 'Atunci', bine: 'Bravo! A început filmul. Atunci toți au tăcut.', rau: 'Toți au tăcut imediat după ce a început filmul, deci punem atunci.' }, s: { obiecte: leg('A început filmul.', 'Atunci', 'toți au tăcut.', true) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cuvântul însă arată că urmează ceva neașteptat, altfel decât ne gândeam: Voiam să ies la joacă, însă a început să plouă.', s: { obiecte: leg('Voiam să ies la joacă,', 'însă', 'a început să plouă.') } },
  { c: 'B', poza: 'arata', t: 'Cuvântul deoarece spune de ce: Mă îmbrac gros, deoarece afară e frig. După deoarece aflăm motivul.', s: { obiecte: leg('Mă îmbrac gros,', 'deoarece', 'afară e frig.') } },
  { c: 'C', poza: 'gandeste', t: 'Deci deoarece răspunde la întrebarea: de ce?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! De ce mă îmbrac gros? Deoarece e frig.' },
  { c: 'B', q: { text: 'Dan a luat umbrela, ___ ploua.', rostit: 'Ce cuvânt potrivim între propozițiile: Dan a luat umbrela. Ploua.', var: ['deoarece', 'însă', 'atunci'], corect: 'deoarece', bine: 'Corect! Dan a luat umbrela deoarece ploua. Am aflat de ce.', rau: 'De ce a luat Dan umbrela? Deoarece ploua.' }, s: { obiecte: leg('Dan a luat umbrela,', 'deoarece', 'ploua.', true) } },
  { c: 'B', q: { text: 'Am alergat repede, ___ am pierdut autobuzul.', rostit: 'Ce cuvânt potrivim între propozițiile: Am alergat repede. Am pierdut autobuzul.', var: ['însă', 'deoarece', 'dacă'], corect: 'însă', bine: 'Bravo! Am alergat, însă tot am pierdut autobuzul. Neașteptat!', rau: 'Am alergat, dar s-a întâmplat altceva decât voiam. Punem însă.' }, s: { obiecte: leg('Am alergat repede,', 'însă', 'am pierdut autobuzul.', true) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cuvântul dacă pune o condiție: Dacă termin temele, merg în parc. Merg în parc doar după ce termin temele.', s: { obiecte: [{ k: 'pa', e: '🌳', x: 312, y: 110, m: 80 }, { k: 'pod', w: 'Dacă', box: true, bg: '#fde68a', m: 30, x: 312, y: 200, lumina: true }, { k: 'pb', w: 'termin temele, merg în parc.', box: true, m: 26, x: 312, y: 290 }] } },
  { c: 'B', q: { text: '___ plouă, luăm umbrela.', rostit: 'Ce cuvânt punem la începutul propoziției: plouă, luăm umbrela.', var: ['Dacă', 'Însă', 'Atunci'], corect: 'Dacă', bine: 'Perfect! Dacă plouă, luăm umbrela.', rau: 'Luăm umbrela doar în cazul în care plouă. Punem dacă.' }, s: { obiecte: [{ k: 'pa', e: '☔', x: 312, y: 110, m: 80 }, { k: 'pod', w: '?', box: true, bg: '#fde68a', m: 30, x: 312, y: 200 }, { k: 'pb', w: 'plouă, luăm umbrela.', box: true, m: 26, x: 312, y: 290 }] } },
  { c: 'B', poza: 'bucuros', t: 'Cu aceste cuvinte, propozițiile nu mai sunt bucățele separate. Povestea curge frumos, ca un râu.', s: { obiecte: [{ k: 'pod0', e: '🌉', x: 312, y: 80, m: 90 }, ...PODURI.map((o) => ({ ...o, lumina: true }))] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cuvintele care leagă propozițiile.', s: { obiecte: [], card: { titlu: '⭐ Cuvinte care leagă', randuri: ['și: adaugă · atunci: ce urmează', 'însă: ceva neașteptat · deoarece: de ce', 'dacă: o condiție'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te: adaugă, urmează, e neașteptat, spune de ce sau pune o condiție?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Pisica doarme ___ cățelul se joacă.', 'Ce cuvânt potrivim între propozițiile: Pisica doarme. Cățelul se joacă.', 'și', ['dacă', 'deoarece']),
    e('Ana nu a venit la școală, ___ era bolnavă.', 'Ce cuvânt potrivim între propozițiile: Ana nu a venit la școală. Era bolnavă.', 'deoarece', ['însă', 'și']),
    e('___ te grăbești, ajungi la timp.', 'Ce cuvânt punem la începutul propoziției: te grăbești, ajungi la timp.', 'Dacă', ['Însă', 'Deoarece']),
    e('Mingea era nouă, ___ s-a spart repede.', 'Ce cuvânt potrivim între propozițiile: Mingea era nouă. S-a spart repede.', 'însă', ['deoarece', 'dacă']),
    e('S-a stins lumina. ___ am aprins o lanternă.', 'Ce cuvânt potrivim între propozițiile: S-a stins lumina. Am aprins o lanternă.', 'Atunci', ['Însă', 'Dacă']),
    e('Care cuvânt ne spune de ce?', null, 'deoarece', ['și', 'atunci', 'dacă']),
  ];
}
