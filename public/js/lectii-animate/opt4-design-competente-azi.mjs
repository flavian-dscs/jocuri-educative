// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a IV-a: Competențe de care avem nevoie azi.
// Competențe în context actual: lumea se schimbă repede; ce este o competență (ce știu, ce pot face, cum mă port);
// cele patru C (gândire critică, creativitate, colaborare, comunicare), plus empatie, responsabilitate,
// folosirea în siguranță a tehnologiei și încrederea „Eu pot!”. Profesor: Bufi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-design-competente-azi', titlu: 'Competențe de care avem nevoie azi', icon: '🧰', clasa: 4, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-design-thinking-competente-in-context-actual'] };
export const CAPITOLE = ['Pornim', 'Lumea se schimbă', 'Cele patru C', 'Încă trei comori', 'Eu pot!', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PATRU_C = rand([['gc', '🔍', 'gândire critică'], ['cr', '💡', 'creativitate'], ['co', '🤝', 'colaborare'], ['cm', '💬', 'comunicare']], 140, { m: 80 });
const unC = (k) => cu(PATRU_C, k, { lumina: true });
const TREI = coloanaCuv([['em', '💗 empatie: înțeleg ce simte altul'], ['re', '✅ responsabilitate: duc treaba la capăt'], ['di', '💻 tehnologie folosită cu grijă']], 90, { m: 24, bg: '#bbf7d0' }, 80);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi, bufnița care știe multe. Anul acesta pornim împreună într-o aventură: vom învăța cum poate un copil să schimbe ceva în bine în jurul lui.', s: { obiecte: [{ k: 'bufi', e: '🦉', x: 312, y: 140, m: 130 }, et('motto', 'Eu fac schimbarea!', 312, 300, '#fde68a', 32)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu? Să schimb ceva? Dar sunt doar în clasa a patra.' },
  { c: 'B', poza: 'bucuros', t: 'Tocmai de aceea! Ca să reușești, ai nevoie de câteva unelte. Nu unelte din cutia cu scule, ci unelte ale minții. Ele se numesc competențe.', s: { obiecte: [{ k: 'cutie', e: '🧰', x: 312, y: 140, m: 140 }, et('comp', 'uneltele minții = competențe', 312, 300, '#bfdbfe', 28)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Gândește-te cât de repede se schimbă lumea. Bunicii tăi scriau scrisori pe hârtie. Azi vorbim prin video cu cineva din altă țară. Apar mereu meserii noi și unelte noi.', s: { obiecte: [{ k: 'scr', e: '✉️', l: 'pe vremea bunicilor', x: 170, y: 140, m: 100 }, { k: 'sag', e: '➡️', x: 312, y: 140, m: 70 }, { k: 'vid', e: '📱', l: 'azi', x: 454, y: 140, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'De aceea nu ajunge să ținem minte lucruri. Avem nevoie să știm să gândim, să căutăm soluții, să lucrăm cu alții și să învățăm toată viața.', s: { obiecte: coloanaCuv([['g1', '🧠 să gândim'], ['g2', '🧩 să rezolvăm probleme'], ['g3', '👫 să lucrăm cu alții'], ['g4', '📚 să învățăm mereu']], 80, { m: 26, bg: '#fde68a' }, 70) } },
  { c: 'B', poza: 'arata', t: 'O competență are trei părți: ce știi, ce poți să faci și cum te porți. De exemplu, la înot: știi regulile din bazin, poți să înoți dând din mâini și din picioare, ai curaj, dar ești și atent.', s: { obiecte: [et('s1', '📘 ce știu', 110, 120, '#bfdbfe', 24), et('s2', '🖐️ ce pot face', 312, 120, '#bbf7d0', 24), et('s3', '🙂 cum mă port', 514, 120, '#fecdd3', 24), { k: 'inot', e: '🏊', x: 312, y: 260, m: 100 }] } },
  { c: 'B', q: { text: 'Ce înseamnă o competență?', var: ['doar să știi pe de rost o lecție', 'ce știi, ce poți face și cum te porți', 'să ai o unealtă scumpă'], corect: 'ce știi, ce poți face și cum te porți', bine: 'Corect! O competență adună cunoștințe, priceperi și felul în care ne purtăm.', rau: 'O lecție știută pe de rost e doar o parte. Competența înseamnă ce știi, ce poți face și cum te porți.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Specialiștii în educație vorbesc des despre patru competențe foarte importante azi. Toate încep cu litera C: gândire critică, creativitate, colaborare și comunicare.', s: { obiecte: [...PATRU_C, et('c4', '4 C', 312, 290, '#fde68a', 40)] } },
  { c: 'B', poza: 'arata', t: 'Gândirea critică înseamnă să nu crezi orice. Întrebi de ce, verifici de unde vine o informație și deosebești un fapt de o părere.', s: { obiecte: unC('gc') } },
  { c: 'B', q: { text: 'Un coleg îți arată pe internet o știre ciudată. Ce faci, ca un gânditor critic?', var: ['o trimit repede tuturor', 'o cred, dacă e pe internet', 'verific de unde vine și întreb un adult'], corect: 'verific de unde vine și întreb un adult', bine: 'Bravo! Gândirea critică ne ajută să nu credem orice citim.', rau: 'Nu tot ce e pe internet este adevărat. Verificăm sursa și întrebăm un adult de încredere.' }, s: { obiecte: unC('gc') } },
  { c: 'B', poza: 'arata', t: 'Creativitatea înseamnă să ai idei noi sau să folosești lucrurile vechi într-un fel nou. Un borcan gol poate deveni suport pentru creioane!', s: { obiecte: [...unC('cr'), et('bor', '🫙 → ✏️ suport de creioane', 312, 290, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'Colaborarea înseamnă să lucrezi în echipă: împarți sarcinile, ajuți, ceri ajutor. Comunicarea înseamnă să spui clar ce gândești și să asculți cu atenție ce spun alții.', s: { obiecte: cu(PATRU_C, ['co', 'cm'], { lumina: true }) } },
  { c: 'B', q: { text: 'Echipa ta construiește o machetă. Fiecare are o sarcină și vă ajutați. Ce competență folosiți?', var: ['colaborarea', 'gândirea critică', 'niciuna'], corect: 'colaborarea', bine: 'Perfect! Când lucrăm împreună și ne ajutăm, colaborăm.', rau: 'Când împărțim sarcinile și ne ajutăm unii pe alții, folosim colaborarea.' }, s: { obiecte: unC('co') } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Mai sunt și alte competențe, în afară de cele patru C?' },
  { c: 'B', poza: 'arata', t: 'Da! Îți mai arăt trei comori. Empatia: încerci să înțelegi ce simte celălalt. Responsabilitatea: duci la capăt ce ai promis. Și folosirea tehnologiei cu grijă și în siguranță.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Pe internet păstrăm secretele noastre: nu spunem parola, adresa sau școala unor necunoscuți. Iar dacă ceva ne sperie sau ne încurcă, îi spunem imediat unui adult de încredere.', s: { obiecte: [...cu(TREI, 'di', { lumina: true })] } },
  { c: 'B', q: { text: 'Colegul tău e trist, iar tu încerci să înțelegi ce simte. Ce competență folosești?', var: ['creativitatea', 'empatia', 'responsabilitatea'], corect: 'empatia', bine: 'Corect! Empatia înseamnă să înțelegi ce simte celălalt.', rau: 'Când încercăm să simțim ce simte altcineva, folosim empatia.' }, s: { obiecte: cu(TREI, 'em', { lumina: true }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Și mai e o comoară, poate cea mai importantă: încrederea că poți. Spune cu voce tare: Eu pot! Fiecare copil poate face o schimbare, mică sau mare.', s: { obiecte: [{ k: 'stea', e: '🌟', x: 312, y: 130, m: 130 }, et('pot', 'Eu pot!', 312, 290, '#fde68a', 40)] } },
  { c: 'B', poza: 'arata', t: 'Hai să le încercăm pe toate! Activitate practică: în echipe de câte patru, construiți cel mai înalt turn din foi de hârtie și puțină bandă adezivă, în zece minute.', s: { obiecte: [{ k: 'turn', e: '🗼', x: 200, y: 150, m: 120 }, et('a1', '📄 foi de hârtie', 450, 90, '#bfdbfe', 24), et('a2', '🩹 bandă adezivă', 450, 170, '#bfdbfe', 24), et('a3', '⏱️ 10 minute', 450, 250, '#fde68a', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Ca să facem turnul, ne vin idei noi, vorbim între noi, ne împărțim treaba și verificăm ce merge.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! La final, fiecare echipă spune ce a mers bine. Vei vedea că ai folosit toate cele patru C fără să-ți dai seama.', s: { obiecte: PATRU_C } },
  { c: 'B', q: { text: 'Care sunt cele patru C?', var: ['culori, cifre, cuvinte, cărți', 'gândire critică, creativitate, colaborare, comunicare', 'calcul, citire, caligrafie, cântec'], corect: 'gândire critică, creativitate, colaborare, comunicare', bine: 'Bravo! Acestea sunt cele patru C de care avem nevoie azi.', rau: 'Cele patru C sunt: gândire critică, creativitate, colaborare și comunicare.' }, s: { obiecte: PATRU_C } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: uneltele minții te ajută să faci schimbarea!', s: { obiecte: [], card: { titlu: '⭐ Competențele de azi', randuri: ['Competența: ce știu, ce pot face, cum mă port', 'Cele 4 C: gândire critică, creativitate, colaborare, comunicare', 'Empatie, responsabilitate și „Eu pot!”'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Cele patru C: gândire critică, creativitate, colaborare, comunicare.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('O competență înseamnă...', 'ce știu, ce pot face și cum mă port', ['doar ce știu pe de rost', 'doar ce pot cumpăra'], 'O competență are trei părți: cunoștințe, priceperi și atitudini.'),
    e('Verifici dacă o știre e adevărată. Ce competență folosești?', 'gândirea critică', ['colaborarea', 'creativitatea']),
    e('Inventezi un joc nou pentru pauză. Ce competență folosești?', 'creativitatea', ['gândirea critică', 'responsabilitatea']),
    e('Lucrezi în echipă și îți ajuți colegii. Asta este...', 'colaborarea', ['comunicarea', 'creativitatea']),
    e('Spui clar ce gândești și asculți ce spun ceilalți. Asta este...', 'comunicarea', ['colaborarea', 'gândirea critică']),
    e('Înțelegi ce simte un coleg trist. Asta este...', 'empatia', ['creativitatea', 'gândirea critică'], 'Empatia înseamnă să înțelegi ce simte celălalt.'),
    e('Duci la capăt sarcina pe care ai promis-o. Asta înseamnă...', 'responsabilitate', ['creativitate', 'comunicare'], 'Responsabil este cel care face ce a promis.'),
    e('Un necunoscut îți cere parola pe internet. Ce faci?', 'nu i-o spun și anunț un adult', ['i-o spun repede', 'i-o scriu pe o foaie'], 'Parola, adresa și școala nu le spunem necunoscuților.'),
    e('De ce avem nevoie de competențe noi azi?', 'pentru că lumea se schimbă repede', ['pentru că nu mai există școli', 'pentru că nu mai citim'], 'Apar mereu meserii și unelte noi, așa că învățăm toată viața.'),
  ];
}
