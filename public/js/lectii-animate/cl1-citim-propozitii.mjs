// Comunicare în limba română, clasa I: Citim propoziții – propoziția prin care spunem ceva (se termină cu punct,
// vocea coboară) și propoziția prin care întrebăm (semnul întrebării, vocea urcă); pauza la punct; răspundem cu o
// propoziție întreagă. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-citim-propozitii', titlu: 'Citim propoziții: spunem și întrebăm', icon: '💬', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-citim-propozitii'] };
export const CAPITOLE = ['Pornim', 'Spunem', 'Întrebăm', 'Citim un text', 'Regula'];

const prop = (k, w, y = 250, bg) => ({ k, w, box: true, m: 30, x: 312, y, bg });
const semn = (w, bg) => ({ k: 'semn', w, box: true, bg, m: 60, x: 540, y: 90 });
const voce = (urca) => ({ k: 'voce', w: urca ? '↗' : '↘', x: 540, y: 330, m: 50, c: urca ? '#fde68a' : '#bfdbfe' });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Acum că știi literele, citim propoziții întregi. Și le citim frumos, cu vocea potrivită.' },
  { c: 'C', poza: 'gandeste', t: 'Cum adică cu vocea potrivită?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Unele propoziții spun ceva: Pisica doarme pe covor. La sfârșit are punct. Când citim, vocea coboară și ne oprim puțin.', s: { obiecte: [{ k: 'pis', e: '🐈💤', x: 200, y: 110, m: 90 }, semn('.', '#bfdbfe'), prop('p1', 'Pisica doarme pe covor.'), voce(false)] } },
  { c: 'B', poza: 'arata', t: 'Încă una: Afară ninge. Punctul ne spune: aici s-a terminat ce am avut de spus.', s: { obiecte: [{ k: 'pis', e: '🌨️', x: 200, y: 110, m: 90 }, semn('.', '#bfdbfe'), prop('p1', 'Afară ninge.'), voce(false)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Alte propoziții întreabă: Unde este mingea? La sfârșit are semnul întrebării. Când citim, vocea urcă la sfârșit.', s: { obiecte: [{ k: 'pis', e: '⚽', x: 200, y: 110, m: 90 }, semn('?', '#fde68a'), prop('p1', 'Unde este mingea?'), voce(true)] } },
  { c: 'B', poza: 'arata', t: 'Întrebările încep des cu cuvinte ca: cine, ce, unde, când, cum.', s: { obiecte: [{ k: 'cuv', w: 'Cine? Ce? Unde? Când? Cum?', box: true, bg: '#fde68a', m: 30, x: 312, y: 160 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Pisica doarme. Pisica doarme? Sunt aceleași cuvinte, dar sună altfel!', s: { obiecte: [prop('a', 'Pisica doarme.', 130, '#bfdbfe'), prop('b', 'Pisica doarme?', 250, '#fde68a')] } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Semnul de la sfârșit ne spune dacă spunem sau întrebăm.' },
  { c: 'B', q: { text: 'Ce semn punem? Cine a venit la ușă_', rostit: 'Ce semn punem la sfârșitul propoziției: Cine a venit la ușă', var: ['?', '.'], corect: '?', bine: 'Bravo! Întrebăm cine a venit, deci punem semnul întrebării.', rau: 'Propoziția începe cu cine și întreabă ceva. Punem semnul întrebării.' }, s: { obiecte: [{ k: 'usa', e: '🚪', x: 312, y: 110, m: 100 }, prop('p1', 'Cine a venit la ușă_')] } },
  { c: 'B', q: { text: 'Care propoziție întreabă?', rostit: 'Care propoziție întreabă ceva?', var: ['Ai un cățel?', 'Am un cățel.'], corect: 'Ai un cățel?', bine: 'Corect! Are semnul întrebării, iar vocea urcă.', rau: 'Întrebarea are la sfârșit semnul întrebării: Ai un cățel?' }, s: { obiecte: [{ k: 'cat', e: '🐶', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim un text scurt. Ascultă cum fac pauză la punct și cum urc vocea la întrebare. Dana are un cățel. Cum îl cheamă? Îl cheamă Bobi.', s: { obiecte: [{ k: 'dana', e: '👧🐶', x: 312, y: 80, m: 70 }, prop('t1', 'Dana are un cățel.', 170, '#bfdbfe'), prop('t2', 'Cum îl cheamă?', 240, '#fde68a'), prop('t3', 'Îl cheamă Bobi.', 310, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Câte propoziții sunt în text?', rostit: 'Câte propoziții sunt în textul nostru?', var: ['trei', 'două', 'cinci'], corect: 'trei', bine: 'Bravo! Două spun ceva și una întreabă.', rau: 'Numără semnele de la sfârșit: punct, semnul întrebării, punct. Sunt trei.' } },
  { c: 'B', poza: 'arata', t: 'La o întrebare răspundem cu o propoziție întreagă. Întrebare: Ce face Dana? Răspuns: Dana se joacă cu Bobi.', s: { obiecte: [{ k: 'dana', e: '👧🐶', x: 312, y: 80, m: 70 }, prop('t2', 'Ce face Dana?', 190, '#fde68a'), prop('t3', 'Dana se joacă cu Bobi.', 280, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Care este un răspuns în propoziție întreagă?', rostit: 'Unde doarme Bobi? Care este un răspuns în propoziție întreagă?', var: ['Bobi doarme în coș.', 'În coș', 'Bobi?'], corect: 'Bobi doarme în coș.', bine: 'Perfect! Răspunsul are punct și spune totul.', rau: 'Un răspuns întreg spune cine și ce face: Bobi doarme în coș.' }, s: { obiecte: [{ k: 'dana', e: '🐶🧺', x: 312, y: 110, m: 90 }, prop('t2', 'Unde doarme Bobi?', 260, '#fde68a')] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: când spunem, punem punct și vocea coboară. Când întrebăm, punem semnul întrebării și vocea urcă.', s: { obiecte: [], card: { titlu: '⭐ Spunem și întrebăm', randuri: ['Spunem ceva: punct, vocea coboară ↘', 'Întrebăm: semnul întrebării, vocea urcă ↗', 'La punct facem o mică pauză.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spunem: punct. Întrebăm: semnul întrebării.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce semn punem? Mâine mergem la bunica_', 'Ce semn punem la sfârșitul propoziției: Mâine mergem la bunica', '.', ['?']),
    e('Ce semn punem? Când pleacă trenul_', 'Ce semn punem la sfârșitul propoziției: Când pleacă trenul', '?', ['.']),
    e('Care propoziție întreabă?', 'Care propoziție întreabă ceva?', 'Ce mănânci?', ['Mănânc un măr.', 'Mărul e roșu.']),
    e('Care propoziție spune ceva?', null, 'Soarele strălucește.', ['Unde e soarele?', 'Cine strălucește?']),
    e('La semnul întrebării, vocea…', 'Când citim o propoziție cu semnul întrebării, vocea…', 'urcă', ['coboară', 'tace']),
    e('Cu ce cuvânt poate începe o întrebare?', null, 'unde', ['masă', 'roșu'], 'Întrebările încep des cu cine, ce, unde, când, cum.'),
  ];
}
