// Educație civică, clasa a III-a (varianta Completă): Persoana mea și persoana lui/ei – asemănări și deosebiri
// (definiții); criteriile de comparație: înfățișarea, gusturile, ce știm să facem, felul de a fi, familia și locul de
// unde venim; diagrama Venn; deosebirile care se schimbă și cele care rămân; un aparat auditiv e o deosebire ca oricare
// alta; trăsăturile de caracter se descoperă în timp; capcane: prejudecata, comparația ca un concurs, deosebirile
// nu ne despart (toți avem aceleași drepturi); aplicăm: o diagramă Venn cu cineva din familie; ne completăm în echipă.
// Întâmplare originală: „Colegul nou”, de Bali. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-eu-si-celalalt-complet', baza: 'cl3-civica-eu-si-celalalt', titlu: 'Persoana mea și persoana lui: asemănări și deosebiri', icon: '👫', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-persoana-mea-persoana-lui'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const DEFINITII = [
  { k: 'as', w: 'ASEMĂNĂRI: ce avem la fel', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 120 },
  { k: 'de', w: 'DEOSEBIRI: prin ce suntem diferiți', box: true, bg: '#bfdbfe', m: 26, x: 312, y: 230 },
];
const CRITERII = [
  { k: 'ct', w: 'Criterii de comparație', box: true, bg: '#fde68a', m: 24, x: 312, y: 40 },
  ...rand([['inf', '👀', 'înfățișarea'], ['gus', '🍓', 'gusturile'], ['stiu', '🛠️', 'ce știm să facem']], 135, { m: 64 }),
  ...rand([['fel', '💭', 'felul de a fi'], ['fam', '🏡', 'familia, locul']], 285, { m: 64 }),
];
// Diagrama Venn: două cercuri care se suprapun (Dora în stânga, Mihnea în dreapta, amândoi la mijloc).
const CERCURI = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 330"><circle cx="200" cy="165" r="155" fill="#fbcfe8" fill-opacity="0.35" stroke="#f9a8d4" stroke-width="4"/><circle cx="360" cy="165" r="155" fill="#bfdbfe" fill-opacity="0.35" stroke="#93c5fd" stroke-width="4"/></svg>')}`;
const VX = [140, 312, 484];
const VENN = [
  { k: 'venn', img: CERCURI, m: 560, h: 330, x: 312, y: 215 },
  { k: 'vd', w: 'doar Dora', m: 20, c: '#f9a8d4', x: VX[0], y: 22 },
  { k: 'va', w: 'amândoi', m: 20, c: '#86efac', x: VX[1], y: 22 },
  { k: 'vm', w: 'doar Mihnea', m: 20, c: '#93c5fd', x: VX[2], y: 22 },
];
const cel = (k, col, r, w, alt = {}) => ({ k, w, box: true, m: 15, x: VX[col], y: 135 + r * 52, ...alt });
const VENN_PLIN = [
  ...VENN,
  cel('d1', 0, 0, 'ochi albaștri'), cel('d2', 0, 1, 'iubește dansul'), cel('d3', 0, 2, 'e aici din clasa I'),
  cel('a1', 1, 0, '9 ani'), cel('a2', 1, 1, 'un frățior mic'), cel('a3', 1, 2, 'frica de furtună'),
  cel('m1', 2, 0, 'ochelari'), cel('m2', 2, 1, 'face roboți'), cel('m3', 2, 2, 'aparat auditiv'),
];
const COLEG_NOU = [
  { k: 'clasa', e: '🏫', x: 150, y: 140, m: 110 },
  { k: 'mihnea', e: '👦', l: 'Mihnea, venit de la Iași', x: 400, y: 140, m: 110 },
  { k: 'aparat', e: '🦻', l: 'aparat auditiv', x: 400, y: 300, m: 60 },
];
const PREJUDECATI = [
  { k: 'pt', w: 'Prejudecată: părere făcută înainte să cunoști.', box: true, bg: '#fde68a', m: 21, x: 312, y: 50 },
  ...coloanaCuv([['pj1', 'Cine poartă ochelari e tocilar.'], ['pj2', 'Fetele nu se pricep la roboți.'], ['pj3', 'Băieții nu plâng.']], 140, { m: 22, bg: '#fee2e2', tai: true }, 75),
];
const INTREBARI = coloanaCuv([['iq1', 'Ce-ți place să mănânci?'], ['iq2', 'Ce știi să faci bine?'], ['iq3', 'De ce te temi?'], ['iq4', 'Ce joc îți place?']], 80, { m: 22, bg: '#e0f2fe' }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi învățăm să ne comparăm cu alți oameni: persoana mea și persoana lui sau a ei. Nu ca să vedem cine e mai bun, ci ca să ne cunoaștem mai bine.', s: { obiecte: [{ k: 'lupa', e: '🔎', x: 312, y: 170, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Două cuvinte ne ajută. Asemănările sunt lucrurile pe care le avem la fel. Deosebirile sunt lucrurile prin care suntem diferiți. Orice doi oameni au și asemănări, și deosebiri.', s: { obiecte: DEFINITII } },
  { c: 'C', poza: 'gandeste', t: 'Chiar și gemenii? Ei arată exact la fel.' },
  { c: 'B', poza: 'arata', t: 'Chiar și gemenii! Pot avea aceeași față, dar unul iubește fotbalul, iar celălalt pictura. Unul e vorbăreț, celălalt tăcut. Fiecare om e unic, chiar dacă seamănă cu altul.', s: { obiecte: [{ k: 'g1', e: '🧒', l: 'iubește fotbalul', x: 200, y: 160, m: 110 }, { k: 'g2', e: '🧒', l: 'iubește pictura', x: 424, y: 160, m: 110 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Când comparăm două persoane, ne uităm la mai multe lucruri. Le numim criterii de comparație: înfățișarea, gusturile, ce știm să facem, felul de a fi, familia și locul de unde venim.', s: { obiecte: CRITERII } },
  { c: 'B', poza: 'arata', t: 'Ascultă povestea Dorei. Luni a venit în clasă un coleg nou, Mihnea, mutat de la Iași. Avea după ureche un aparat mic, care îl ajută să audă mai bine. Câțiva copii s-au uitat lung la el.', s: { obiecte: COLEG_NOU } },
  { c: 'B', poza: 'arata', t: 'Doamna învățătoare le-a dat o temă: să lucreze în perechi și să afle cât mai multe unul despre celălalt. Dora a ajuns în pereche cu Mihnea. Au desenat două cercuri care se suprapun.', s: { obiecte: VENN } },
  { c: 'B', poza: 'arata', t: 'Acest organizator se numește diagrama Venn. În cercul Dorei scriem ce are doar ea. În cercul lui Mihnea, ce are doar el. Iar la mijloc, unde cercurile se întâlnesc, ce au amândoi.', s: { obiecte: cu(VENN, 'va', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dora are ochii albaștri și iubește dansul. Mihnea poartă ochelari și construiește roboți din piese. Amândoi au nouă ani, amândoi au un frățior mic și amândoi se tem de furtună.', s: { obiecte: VENN_PLIN } },
  { c: 'B', q: { text: 'Unde scriem că amândoi au un frățior mic?', var: ['la mijloc', 'în cercul Dorei', 'în cercul lui Mihnea'], corect: 'la mijloc', bine: 'Corect! La mijloc, unde cercurile se întâlnesc, stau asemănările.', rau: 'Frățiorul mic îl au amândoi, deci e o asemănare. Asemănările stau la mijloc.' }, s: { obiecte: cu(VENN_PLIN, 'a2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aparatul auditiv al lui Mihnea e o deosebire, ca ochelarii sau culoarea ochilor. Nu-l face mai slab sau ciudat. Îl ajută să audă, așa cum ochelarii îl ajută să vadă.', s: { obiecte: cu(VENN_PLIN, 'm3', { lumina: true }) } },
  { c: 'B', q: { text: 'Mihnea construiește roboți. La ce criteriu de comparație se potrivește?', var: ['ce știe să facă', 'înfățișarea', 'familia'], corect: 'ce știe să facă', bine: 'Bravo! Construitul roboților e o pricepere, adică ceva ce știe să facă.', rau: 'Roboții nu țin de cum arată sau de familie. E o pricepere: ce știe Mihnea să facă.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt trei propoziții despre Dora și Mihnea. Spune-mi care arată o asemănare și care o deosebire.', s: { obiecte: coloanaCuv([['e1', 'Amândoi se tem de furtună.'], ['e2', 'Dora e aici din clasa întâi, Mihnea e nou.'], ['e3', 'Amândoi preferă clătitele cu gem.']], 100, { m: 21 }, 90) } },
  { c: 'C', poza: 'gandeste', t: 'Furtuna și clătitele sunt asemănări. Faptul că Mihnea e nou e o deosebire. Dar oare rămâne mereu așa?' },
  { c: 'B', poza: 'arata', t: 'Ai răspuns corect și ai pus o întrebare bună! Unele deosebiri rămân, altele se schimbă: peste o lună, Mihnea nu va mai fi nou. O comparație e ca o fotografie: arată cum suntem acum.', s: { obiecte: [{ k: 'foto', e: '📷', x: 312, y: 170, m: 130 }] } },
  { c: 'B', q: { text: 'Mihnea așteaptă liniștit să-i vină rândul și ascultă până la capăt. Ce trăsătură de caracter are?', var: ['răbdarea', 'înălțimea', 'ochelarii'], corect: 'răbdarea', bine: 'Corect! Răbdarea ține de felul de a fi. Înălțimea și ochelarii țin de înfățișare.', rau: 'Înălțimea și ochelarii se văd cu ochii, țin de înfățișare. Răbdarea ține de felul de a fi.' } },
  { c: 'B', poza: 'arata', t: 'Felul de a fi nu-l vezi din prima zi. Dora credea că Mihnea e îngâmfat, pentru că nu se întorcea când îl striga. Apoi a înțeles: îl striga din spate, iar el nu o auzea. Acum îi vorbește privindu-l în față.', s: { obiecte: [{ k: 'dora', e: '👧', l: 'Dora', x: 200, y: 160, m: 110 }, { k: 'mihnea', e: '👦', l: 'Mihnea', x: 424, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Ce a învățat Dora din întâmplare?', var: ['să nu judece din prima', 'că Mihnea e îngâmfat', 'să nu-i mai vorbească'], corect: 'să nu judece din prima', bine: 'Bravo! Prima ei părere era greșită. A aflat adevărul abia când l-a cunoscut.', rau: 'Mihnea nu era îngâmfat, doar nu auzea din spate. Dora a învățat să nu judece din prima.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: părerea făcută înainte să cunoști pe cineva. Se numește prejudecată. Ea pune o etichetă pe un grup întreg și nu mai vede omul.', s: { obiecte: PREJUDECATI } },
  { c: 'C', poza: 'gandeste', t: 'Eu am o verișoară care joacă fotbal mai bine decât toți copiii din bloc.' },
  { c: 'B', poza: 'arata', t: 'Vezi? Verișoara ta răstoarnă o prejudecată. Ca să nu cazi în capcana asta, cunoaște persoana: întreab-o, ascult-o, petrece timp cu ea. Abia apoi îți faci o părere.' },
  { c: 'B', q: { text: 'Care propoziție este o prejudecată?', var: ['băieții nu plâng niciodată', 'Mihnea face roboți', 'Dora are ochii albaștri'], corect: 'băieții nu plâng niciodată', bine: 'Corect! Toți oamenii plâng uneori, și băieții, și fetele. Propoziția judecă un grup întreg.', rau: 'Celelalte spun ceva adevărat despre o persoană. Băieții nu plâng niciodată judecă un grup întreg: e o prejudecată.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: comparația ca un concurs. Dacă te compari doar ca să afli cine e mai frumos sau mai bun, cineva iese mereu trist. Comparăm ca să ne cunoaștem, nu ca să ne clasăm.', s: { obiecte: [{ k: 'pod', e: '🏆', x: 312, y: 140, m: 110, tai: true }, { k: 'cun', w: 'Ne cunoaștem, nu ne clasăm.', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că deosebirile ne despart. În ce contează cu adevărat, suntem la fel: toți vrem să fim ascultați, respectați și să avem prieteni. Toți copiii au aceleași drepturi.', s: { obiecte: rand([['c1', '👂', 'ascultați'], ['c2', '🤝', 'respectați'], ['c3', '👫', 'cu prieteni']], 170, { m: 80 }) } },
  { c: 'B', q: { text: 'La ce ne folosește să ne comparăm cu un coleg?', var: ['să ne cunoaștem mai bine', 'să vedem cine e mai bun', 'să râdem de el'], corect: 'să ne cunoaștem mai bine', bine: 'Exact! Comparația ne ajută să ne înțelegem și să lucrăm mai bine împreună.', rau: 'Comparația nu e un concurs și nici un motiv de râs. O facem ca să ne cunoaștem mai bine.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplici chiar tu. Alege pe cineva din familie și faceți împreună o diagramă Venn. Puneți-vă întrebări ca acestea.', s: { obiecte: INTREBARI } },
  { c: 'C', poza: 'bucuros', t: 'Am făcut-o cu bunicul! Ne place la amândoi pescuitul și ciorba de perișoare. Dar el a crescut la sat, fără telefon, iar eu cresc la oraș.' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Ai găsit și o deosebire care vine din timp: bunicul a fost copil acum mai bine de cincizeci de ani. El te poate învăța jocurile lui de atunci, iar tu pe ale tale. Așa vă completați.', s: { obiecte: [{ k: 'bunic', e: '👴', l: 'jocurile de atunci', x: 200, y: 160, m: 110 }, { k: 'plus', w: '+', m: 60, x: 312, y: 160 }, { k: 'copil', e: '🧒', l: 'jocurile de acum', x: 424, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'La serbare, clasa pregătește un robot care dansează. Cum lucrează Dora și Mihnea?', var: ['fiecare aduce ce știe', 'lucrează doar unul', 'se ceartă cine e șef'], corect: 'fiecare aduce ce știe', bine: 'Corect! Mihnea se pricepe la roboți, Dora la dans. Împreună fac ce n-ar putea face niciunul.', rau: 'Când lucrează împreună, fiecare aduce ce știe mai bine: Mihnea roboții, Dora dansul.' } },
  { c: 'B', poza: 'bucuros', t: 'Așa a fost. Mihnea a construit robotul, iar Dora i-a inventat pașii de dans. Deosebirile lor au făcut cel mai frumos număr din serbare.', s: { obiecte: [{ k: 'dora', e: '💃', l: 'Dora: pașii', x: 170, y: 160, m: 110 }, { k: 'robot', e: '🤖', l: 'robotul dansator', x: 312, y: 160, m: 110 }, { k: 'mihnea', e: '🔧', l: 'Mihnea: robotul', x: 454, y: 160, m: 110 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată pe scurt cum comparăm două persoane.', s: { obiecte: [], card: { titlu: '⭐ Persoana mea și persoana lui', randuri: ['Asemănările sunt ce avem la fel, deosebirile ce avem diferit.', 'Comparăm înfățișarea, gusturile, ce știm să facem și felul de a fi.', 'În diagrama Venn, asemănările stau la mijloc.', 'Prejudecata judecă un om înainte să-l cunoască.', 'Comparăm ca să ne cunoaștem, nu ca să ne clasăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Asemănările sunt ce avem la fel, deosebirile ce avem diferit. Comparăm ca să ne cunoaștem.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Lucrurile pe care le avem la fel cu altcineva se numesc...', null, 'asemănări', ['deosebiri', 'prejudecăți']),
    b('Înălțimea unei persoane ține de...', null, 'înfățișare', ['caracter', 'gusturi'], 'Înfățișarea e ce vezi cu ochii: înălțimea, ochii, părul.'),
    b('În diagrama Venn, la mijloc scriem...', null, 'asemănările', ['deosebirile', 'numele'], 'La mijloc, unde cercurile se întâlnesc, stau lucrurile pe care le au amândoi.'),
    // mediu
    e('Care cuvânt arată felul de a fi al unei persoane?', null, 'săritor', ['blond', 'înalt'], 'Trăsăturile de caracter țin de felul de a fi, nu de cum arăți.'),
    e('Mihnea construiește roboți. Ce criteriu de comparație este?', null, 'ce știe să facă', ['înfățișarea', 'familia']),
    e('Toate fetele sunt fricoase. Aceasta este...', null, 'o prejudecată', ['un fapt', 'o asemănare'], 'Prejudecata judecă un grup întreg, fără să cunoască oamenii.'),
    // de gândire
    e('Un coleg nou nu se întoarce când îl strigi din spate. Ce e mai înțelept?', null, 'să aflu de ce', ['să spun că e îngâmfat', 'să-l ocolesc'], 'Poate nu te-a auzit. Întâi îl cunoști, apoi îți faci o părere.'),
    e('De ce ne comparăm cu ceilalți?', null, 'ca să ne cunoaștem', ['ca să ne clasăm', 'ca să ne certăm']),
  ];
}
