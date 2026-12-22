// Opțional „Educație audiovizuală”, clasa a III-a: Narațiunea creată prin imagini: limbajul corpului (mimică,
// gesturi), scenografia (decorul), lumina și cromatica; „stop cadru” și secvențe fără sunet. Profesor: Scutu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-audiovizual-fara-cuvinte', titlu: 'Povestim fără cuvinte: gesturi, decor, lumină și culoare', icon: '🤫', clasa: 3, materie: 'educatie-audiovizuala', mascota: 'scutu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-audiovizuala-povestim-prin-imagini'] };
export const CAPITOLE = ['Pornim', 'Limbajul corpului', 'Decorul', 'Lumina și culoarea', 'Stop cadru', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const CADRU = rand([['ploaie', '🌧️', 'afară plouă'], ['fata', '☂️', 'umbrela'], ['catel', '🐕', 'cățelul ud']], 150, { m: 100 });
const CITIM = coloanaCuv([['r1', '📍 locul: afară, pe stradă'], ['r2', '⏰ timpul: o zi ploioasă'], ['r3', '✋ gestul: umbrela peste cățel'], ['r4', '💬 povestea: îl apără de ploaie']], 70, { m: 24, bg: '#bbf7d0' }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Scutu. Poți spune o poveste fără niciun cuvânt? Azi descoperim că da!', s: { obiecte: [{ k: 'liniste', e: '🤫', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Fără cuvinte? Dar cum înțelege cel care privește?' },
  { c: 'B', poza: 'arata', t: 'Primele filme nu aveau sunet. Erau filme mute. Actorii spuneau povestea prin gesturi și prin expresia feței, iar în sală, adesea, un pianist cânta muzica.', s: { obiecte: [{ k: 'film', e: '🎞️', x: 200, y: 150, m: 110 }, { k: 'pian', e: '🎹', x: 424, y: 150, m: 110 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Limbajul corpului spune foarte mult. Un personaj care merge cu pași mici și privește în jur pare speriat. Unul care pășește apăsat, cu pumnii strânși, pare furios.', s: { obiecte: rand([['sp', '😨', 'pași mici: speriat'], ['fu', '😠', 'pumni strânși: furios']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Mimica este ce face fața: zâmbetul, încruntarea, ochii mari. Gesturile sunt mișcările mâinilor și ale corpului: un salut, un deget la buze pentru liniște.', s: { obiecte: rand([['mim', '😊', 'mimica'], ['salut', '👋', 'un salut'], ['sst', '🤫', 'liniște']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Un personaj pune degetul la buze. Ce ne spune?', var: ['să facem liniște', 'să cântăm tare', 'să alergăm'], corect: 'să facem liniște', bine: 'Corect! Gestul spune liniște, fără niciun cuvânt.', rau: 'Degetul pus la buze este gestul pentru liniște.' } },
  { c: 'B', poza: 'arata', t: 'Joc de pantomimă în clasă: fiecare copil primește în taină o întâmplare, de exemplu îmi caut cheile sau am găsit un cățel. O joacă fără cuvinte, iar colegii ghicesc.', s: { obiecte: [et('p1', '🔑 îmi caut cheile', 312, 110, '#fde68a', 28), et('p2', '🐶 am găsit un cățel', 312, 220, '#bfdbfe', 28)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș juca: mi-a căzut înghețata! Cu o față foarte dezamăgită.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Decorul, adică scenografia, este locul construit pentru film: casa, strada, pădurea și obiectele din jur. Și decorul spune povestea.', s: { obiecte: rand([['casa', '🏠', 'casa'], ['strada', '🛣️', 'strada'], ['padure', '🌲', 'pădurea']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'O cameră cu jucării împrăștiate ne spune că acolo locuiește un copil. Un castel cu pânze de păianjen ne spune că este vechi și părăsit.', s: { obiecte: rand([['jucarii', '🧸', 'camera unui copil'], ['castel', '🏰', 'un castel vechi'], ['panza', '🕸️', 'părăsit']], 150, { m: 96 }) } },
  { c: 'B', q: { text: 'Ce este scenografia?', var: ['decorul și obiectele din film', 'muzica filmului', 'vocea actorilor'], corect: 'decorul și obiectele din film', bine: 'Bravo! Scenografia construiește locul în care se petrece povestea.', rau: 'Muzica și vocile se aud. Scenografia se vede: este decorul, cu obiectele lui.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Lumina schimbă tot. Lumina puternică, de zi, face scena veselă și clară. Lumina slabă, cu umbre mari, face scena misterioasă.', s: { obiecte: [{ k: 'soare', e: '☀️', l: 'vesel, clar', x: 200, y: 150, m: 110 }, { k: 'luna', e: '🌙', l: 'misterios', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Culorile, adică cromatica, au și ele un rol. Culorile calde și luminoase arată adesea bucurie. Culorile reci și închise arată adesea tristețe sau mister.', s: { obiecte: [et('calde', 'calde: bucurie', 180, 150, '#fdba74', 28), { k: 'reci', w: 'reci: mister', box: true, bg: '#1e3a8a', c: '#fff', m: 28, x: 444, y: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ca în desenul meu animat preferat: când vine personajul rău, totul se face gri!' },
  { c: 'B', q: { text: 'Cum arată de obicei o scenă misterioasă?', var: ['cu lumină slabă și umbre', 'cu soare puternic și flori', 'cu baloane colorate'], corect: 'cu lumină slabă și umbre', bine: 'Perfect! Lumina slabă și umbrele creează mister.', rau: 'Soarele și culorile vii fac scena veselă. Misterul vine din lumina slabă și din umbre.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, stop cadru. Privim o imagine oprită și citim povestea din ea, fără cuvinte. Pe tablă: afară plouă, o fetiță ține o umbrelă, iar lângă ea tremură un cățel ud.', s: { obiecte: CADRU } },
  { c: 'B', poza: 'arata', t: 'Ce putem citi? Locul: afară, pe stradă. Timpul: o zi ploioasă. Gestul: fetița ține umbrela deasupra cățelului. Povestea: îl apără de ploaie.', s: { obiecte: CITIM } },
  { c: 'B', q: { text: 'Ce ne spune gestul fetiței care ține umbrela deasupra cățelului?', var: ['că vrea să-l apere', 'că vrea să-l sperie', 'că nu-l vede'], corect: 'că vrea să-l apere', bine: 'Bravo! Ai citit povestea doar din gest, fără niciun cuvânt.', rau: 'Umbrela ținută deasupra cățelului îl apără de ploaie. Gestul arată grijă.' }, s: { obiecte: CADRU } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă, cu un adult: privește câteva minute dintr-un desen animat, fără sunet. Apoi povestește ce s-a întâmplat, doar din ce ai văzut.', s: { obiecte: [{ k: 'mut', e: '🔇', x: 200, y: 150, m: 110 }, { k: 'tv', e: '📺', x: 424, y: 150, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu înțeleg tot?' },
  { c: 'B', poza: 'arata', t: 'Nu-i nimic! Pornești apoi sunetul și verifici. Vei vedea că imaginea spune mult mai mult decât credeai.' },
  { c: 'B', q: { text: 'Într-un film mut, cum aflăm povestea?', var: ['din gesturi, decor, lumină și culoare', 'din dialoguri lungi', 'nu aflăm nimic'], corect: 'din gesturi, decor, lumină și culoare', bine: 'Corect! Imaginea singură poate spune o poveste întreagă.', rau: 'Filmul mut nu are dialoguri auzite. Povestea o spun gesturile, decorul, lumina și culoarea.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: o imagine bună poate povesti fără cuvinte.', s: { obiecte: [], card: { titlu: '⭐ Povestim fără cuvinte', randuri: ['🤸 Corpul povestește prin gesturi și mimică', '🏰 Decorul arată unde se petrece povestea', '💡 Lumina și culoarea dau starea scenei', '⏸️ Pe un cadru oprit, citesc povestea fără cuvinte'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Fără cuvinte, povestea o spun gesturile, mimica, decorul, lumina și culoarea.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Primele filme, fără sunet, se numeau...', 'filme mute', ['filme sonore', 'emisiuni radio']),
    e('Mimica este ce face...', 'fața', ['decorul', 'muzica']),
    e('Pantomima înseamnă să joci...', 'fără cuvinte', ['doar cu vocea', 'cu ochii închiși']),
    e('Scenografia înseamnă...', 'decorul', ['sunetul', 'scenariul'], 'Scenografia este decorul construit pentru film.'),
    e('Lumina slabă și umbrele mari fac scena...', 'misterioasă', ['veselă', 'zgomotoasă']),
    e('Cromatica înseamnă...', 'culorile folosite', ['sunetele', 'gesturile']),
    e('Un personaj cu pumnii strânși și pași apăsați pare...', 'furios', ['somnoros', 'fericit']),
    e('Ce se auzea adesea în sală la filmele mute?', 'muzică la pian', ['vocile actorilor', 'reclame la radio'], 'La filmele mute, în sală cânta adesea un pianist.'),
    e('O cameră plină de jucării ne spune că acolo...', 'locuiește un copil', ['e o bucătărie', 'e un magazin de pâine']),
  ];
}
