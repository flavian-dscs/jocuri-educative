// Educație fizică, clasa a III-a: Pozițiile de bază (stând, stând depărtat, pe genunchi, așezat, culcat),
// abaterile de la postura corectă și cum le verificăm și le prevenim. Profesor: Iepu.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-postura-corecta', titlu: 'Postura corectă: pozițiile de bază și abaterile', icon: '🧍', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-postura-corecta'] };
export const CAPITOLE = ['Pornim', 'Pozițiile de bază', 'Abaterile', 'Verificăm și prevenim', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const POZ = [['p1', '🧍', 'stând'], ['p2', '🙆', 'stând depărtat'], ['p3', '🧎', 'pe genunchi'], ['p4', '🪑', 'așezat'], ['p5', '🛌', 'culcat']];
// pozițiile pe tablă: până la n, cu ultima luminată
const pozitii = (n) => POZ.slice(0, n).map(([k, e, l], i) => ({ k, e, l, m: 64, x: Math.round((624 * (i + 1)) / 6), y: 150, ...(i === n - 1 ? { lumina: true } : {}) }));
const ABATERI = [
  et('a1', 'spatele rotund, umerii înainte', 312, 90, '#fecdd3'),
  et('a2', 'spatele prea scobit, burta înainte', 312, 180, '#fecdd3'),
  et('a3', 'un umăr mai sus, spatele strâmb', 312, 270, '#fecdd3'),
];
const LINIA = [...coloanaCuv([['l1', 'urechea'], ['l2', 'umărul'], ['l3', 'șoldul'], ['l4', 'glezna']], 60, { m: 22, bg: '#bbf7d0' }, 80, 220), { k: 'prof', e: '🧍', l: 'din profil', m: 140, x: 450, y: 190 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ai făcut proba peretelui și ai învățat să ții spatele drept la mers. Azi trecem prin toate pozițiile de bază și aflăm ce se întâmplă când corpul se obișnuiește strâmb.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Postura este felul în care ne ținem corpul. La ora de sport pornim din câteva poziții de bază. Prima e poziția stând, adică drepți, cu corpul întins ca o coardă.', s: { obiecte: pozitii(1) } },
  { c: 'B', poza: 'arata', t: 'Stând depărtat: picioarele sunt depărtate cam la lățimea umerilor, iar greutatea stă pe ambele tălpi. Din ea facem aplecări și răsuciri, pentru că avem un echilibru mai bun.', s: { obiecte: pozitii(2) } },
  { c: 'B', poza: 'arata', t: 'Pe genunchi: genunchii stau pe saltea, iar trunchiul e drept, de la genunchi până la creștet. Dacă ne lăsăm cu șezutul pe călcâie, stăm pe genunchi, șezând pe călcâie.', s: { obiecte: pozitii(3) } },
  { c: 'B', poza: 'arata', t: 'Așezat: șezutul pe saltea, picioarele întinse înainte, mâinile sprijinite lângă corp și spatele drept. Culcat: pe spate, pe burtă sau pe o parte, cu corpul întins.', s: { obiecte: pozitii(5) } },
  { c: 'C', poza: 'gandeste', t: 'Și în toate pozițiile spatele trebuie să fie drept?' },
  { c: 'B', poza: 'bucuros', t: 'Da, aceasta e regula comună: spatele drept, umerii relaxați și trași ușor înapoi, capul sus. Chiar și culcat pe spate, corpul stă întins, nu răsucit.', s: { obiecte: POZ.map(([k, e, l], i) => ({ k, e, l, m: 64, x: Math.round((624 * (i + 1)) / 6), y: 150 })) } },
  { c: 'B', q: { text: 'În ce poziție avem picioarele depărtate la lățimea umerilor?', var: ['stând depărtat', 'pe genunchi', 'culcat'], corect: 'stând depărtat', bine: 'Corect! Stând depărtat avem un echilibru bun pentru aplecări și răsuciri.', rau: 'Picioarele depărtate la lățimea umerilor înseamnă poziția stând depărtat.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când stăm mult timp greșit, corpul se poate obișnui cu o poziție strâmbă. Acestea sunt abaterile de la postura corectă. Iată trei dintre ele.', s: { obiecte: ABATERI.map((o) => ({ ...o, w: '?' })) } },
  { c: 'B', poza: 'arata', t: 'Prima: spatele rotund, cu umerii aduși înainte și capul aplecat. Apare des la copiii care stau mult aplecați peste telefon sau tabletă.', s: { obiecte: [{ ...ABATERI[0], lumina: true }, { ...ABATERI[1], w: '?' }, { ...ABATERI[2], w: '?' }] } },
  { c: 'B', poza: 'arata', t: 'A doua: spatele prea scobit, cu burta împinsă înainte. A treia: un umăr mai sus decât celălalt, cu spatele îndoit într-o parte. Ea apare des când purtăm ghiozdanul greu pe un singur umăr.', s: { obiecte: ABATERI } },
  { c: 'B', poza: 'arata', t: 'Medicii le dau nume speciale: cifoză, lordoză și scolioză. Dacă un adult observă o abatere, mergem împreună la medic, care ne arată exercițiile potrivite.', s: { obiecte: [...ABATERI, et('med', 'cifoză · lordoză · scolioză', 312, 360, '#ffffff', 20)] } },
  { c: 'B', q: { text: 'Ce poate face ca un umăr să stea mai sus decât celălalt?', var: ['ghiozdanul pe un umăr', 'alergarea', 'somnul'], corect: 'ghiozdanul pe un umăr', bine: 'Bravo! Ghiozdanul greu pe un umăr trage corpul într-o parte.', rau: 'Ghiozdanul purtat pe un singur umăr trage corpul într-o parte. De aceea îl purtăm pe amândoi.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ne putem verifica postura în oglindă, cu ajutorul unui adult. Din față, umerii și șoldurile sunt la aceeași înălțime. Din profil, urechea, umărul, șoldul și glezna stau pe aceeași linie verticală.', s: { obiecte: LINIA } },
  { c: 'B', q: { text: 'Privit din profil, ce stă pe aceeași linie cu urechea?', var: ['umărul și glezna', 'nasul și bărbia', 'palmele'], corect: 'umărul și glezna', bine: 'Corect! Urechea, umărul, șoldul și glezna sunt pe aceeași linie.', rau: 'Din profil, la o postură bună, urechea, umărul, șoldul și glezna stau una sub alta.' }, s: { obiecte: LINIA } },
  { c: 'B', poza: 'arata', t: 'Ca să prevenim abaterile, schimbăm des poziția și ne ridicăm de la birou la fiecare jumătate de oră. Purtăm ghiozdanul pe ambii umeri și facem mișcare în fiecare zi.', s: { obiecte: coloanaCuv([['v1', 'schimbăm des poziția'], ['v2', 'pauză la fiecare jumătate de oră'], ['v3', 'ghiozdanul pe ambii umeri'], ['v4', 'mișcare în fiecare zi']], 80, { m: 22, bg: '#bbf7d0' }, 76) } },
  { c: 'C', poza: 'bucuros', t: 'Deci postura bună nu e doar la ora de sport, e toată ziua!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Iar în lecția următoare învățăm exerciții care întăresc spatele și îndreaptă umerii.' },
  { c: 'B', q: { text: 'Stai la teme de mult timp. Ce faci ca să-ți ajuți spatele?', var: ['mă ridic și mă mișc', 'mai stau o oră', 'mă aplec mai tare'], corect: 'mă ridic și mă mișc', bine: 'Bravo! O pauză scurtă cu mișcare odihnește spatele.', rau: 'Spatele obosește dacă stăm mult nemișcați. Ne ridicăm și ne mișcăm puțin.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: în fiecare poziție de bază ținem spatele drept, cunoaștem abaterile și le prevenim cu pauze, ghiozdan purtat corect și mișcare.', s: { obiecte: [], card: { titlu: '⭐ Postura corectă', randuri: ['Pozițiile de bază: stând, stând depărtat, pe genunchi, așezat, culcat', 'În toate: spatele drept, umerii relaxați, capul sus', 'Abaterile: spatele rotund, spatele scobit, un umăr mai sus', 'Prevenim: pauze, ghiozdanul pe ambii umeri, mișcare zilnică'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pozițiile de bază sunt stând, stând depărtat, pe genunchi, așezat și culcat. În toate ținem spatele drept. Abaterile apar când stăm mult strâmb și le prevenim cu pauze, ghiozdan pe ambii umeri și mișcare.' });
  return [
    e('Șezutul pe saltea și picioarele întinse înainte: ce poziție e?', null, 'așezat', ['culcat', 'pe genunchi']),
    e('Stăm mult aplecați peste tabletă. Ce abatere poate apărea?', null, 'spatele rotund', ['un umăr mai sus', 'nicio abatere']),
    e('În oglindă, din față, umerii trebuie să fie...', null, 'la aceeași înălțime', ['unul mai sus', 'aduși înainte']),
    e('🎒 Ghiozdanul îl purtăm...', 'Cum purtăm ghiozdanul?', 'pe ambii umeri', ['pe un umăr', 'în mână']),
    e('Cine ne arată exercițiile potrivite pentru o abatere?', null, 'medicul', ['un coleg', 'nimeni']),
    e('Culcat pe spate, corpul stă...', null, 'întins', ['răsucit', 'ghemuit']),
  ];
}
