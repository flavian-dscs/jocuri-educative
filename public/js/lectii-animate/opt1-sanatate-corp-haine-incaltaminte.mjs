// Educație pentru sănătate (opțional), clasa I: Corpul, hainele și încălțămintea curate. Profesor: Trusi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-corp-haine-incaltaminte', titlu: 'Corpul, hainele și încălțămintea curate', icon: '🛁', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-corp-haine-incaltaminte'] };
export const CAPITOLE = ['Pornim', 'Corpul', 'Hainele', 'Încălțămintea', 'Regula'];

const r = (items, m = 80) => ({ obiecte: rand(items, 160, { m }) });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi aflăm cum ținem curat tot corpul, dar și hainele și încălțămintea.', s: r([['b', '🛁', 'corpul'], ['h', '👕', 'hainele'], ['p', '👟', 'încălțămintea']], 90) },
  { c: 'C', poza: 'gandeste', t: 'De ce să fac baie, dacă nu m-am murdărit?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pielea noastră transpiră, adică face picături mici de apă, mai ales când alergăm. Peste zi, pe ea se adună și praf, și microbi. Baia o curăță.', s: r([['t', '💦', 'transpirăm'], ['p', '🌫️', 'praf'], ['m', '🦠', 'microbi']], 85) },
  { c: 'B', poza: 'arata', t: 'Facem baie sau duș des, cu apă călduță și săpun, mai ales după sport și când e cald.', s: r([['d', '🚿', 'duș'], ['s', '🧼', 'săpun'], ['sp', '⚽', 'după sport']], 90) },
  { c: 'B', poza: 'arata', t: 'Dimineața și seara ne spălăm pe față. Seara, înainte de culcare, ne spălăm și pe picioare.', s: r([['f', '☀️', 'fața, dimineața'], ['p', '🌙', 'fața și picioarele, seara']], 100) },
  { c: 'B', poza: 'arata', t: 'După baie, ne ștergem bine cu prosopul nostru, și printre degetele de la picioare.', s: r([['p', '🧺', 'prosopul meu'], ['d', '🦶', 'printre degete']], 100) },
  { c: 'B', q: { text: 'Când e bine să faci duș?', var: ['după ce am făcut sport', 'doar o dată pe lună', 'niciodată vara'], corect: 'după ce am făcut sport', bine: 'Bravo! După sport, dușul curăță pielea transpirată.', rau: 'Când facem sport, pielea transpiră. Atunci e bine să facem duș.' } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și hainele? Pot purta același tricou toată săptămâna?' },
  { c: 'B', poza: 'arata', t: 'Hainele care stau lângă piele, adică lenjeria de corp și ciorapii, le schimbăm în fiecare zi.', s: r([['l', '🩲', 'în fiecare zi'], ['c', '🧦', 'în fiecare zi']], 100) },
  { c: 'B', poza: 'arata', t: 'Hainele murdare sau transpirate le punem la spălat. Pentru ora de sport avem echipament separat, pe care îl spălăm după ce l-am folosit.', s: r([['m', '🧺', 'la spălat'], ['e', '🎽', 'echipament de sport']], 100) },
  { c: 'B', poza: 'arata', t: 'Ne îmbrăcăm potrivit vremii: iarna gros, vara subțire, iar când plouă, cu o haină de ploaie.', s: r([['i', '❄️', 'gros'], ['v', '☀️', 'subțire'], ['p', '🌧️', 'haină de ploaie']], 90) },
  { c: 'B', q: { text: 'Ce schimbăm în fiecare zi?', var: ['lenjeria de corp și ciorapii', 'geaca de iarnă', 'căciula'], corect: 'lenjeria de corp și ciorapii', bine: 'Corect! Ce stă lângă piele schimbăm zilnic.', rau: 'Geaca și căciula nu stau lângă piele. Lenjeria de corp și ciorapii le schimbăm în fiecare zi.' } },
  { c: 'B', q: { text: 'Vara e foarte cald. Ce porți?', var: ['haine subțiri și o pălărie', 'haine groase', 'fular și mănuși'], corect: 'haine subțiri și o pălărie', bine: 'Bravo! Hainele subțiri și pălăria te feresc de căldură.', rau: 'Vara, hainele groase ne încălzesc prea tare. Purtăm haine subțiri și o pălărie.' }, s: r([['v', '☀️', '']], 120) },
  { cap: 3, c: 'B', poza: 'arata', t: 'Încălțămintea trebuie să fie curată, uscată și pe măsura piciorului. Pantofii prea mici strâng degetele.', s: r([['p', '👟', 'curați, uscați, pe măsură']], 120) },
  { c: 'B', poza: 'arata', t: 'Seara punem pantofii la aerisit. Dacă s-au udat, îi lăsăm să se usuce. În casă ne schimbăm și purtăm papuci.', s: r([['a', '👞', 'la aerisit'], ['c', '🩴', 'papuci de casă']], 100) },
  { c: 'B', poza: 'arata', t: 'Încălțămintea, la fel ca ciorapii, nu o împrumutăm. Fiecare poartă pantofii lui.' },
  { c: 'B', q: { text: 'Pantofii s-au udat în ploaie. Ce faci?', var: ['îi las să se usuce', 'îi port uzi și mâine', 'îi pun în ghiozdan'], corect: 'îi las să se usuce', bine: 'Perfect! Pantofii uscați țin picioarele sănătoase.', rau: 'Pantofii uzi ne țin picioarele reci și umede. Îi lăsăm întâi să se usuce.' }, s: r([['p', '👢', ''], ['pl', '🌧️', '']], 100) },
  { c: 'B', poza: 'arata', t: 'Activitate: diseară, pregătește-ți singur hainele curate pentru mâine. Apoi pune pantofii la aerisit, lângă ușă.', s: r([['h', '👕', 'haine curate'], ['c', '🧦', 'ciorapi curați'], ['p', '👟', 'la aerisit']], 85) },
  { c: 'C', poza: 'bucuros', t: 'Am pus și ciorapii curați lângă haine. Mâine sunt gata!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: curat din cap până în picioare!', s: { obiecte: [], card: { titlu: '⭐ Curat din cap până în picioare', randuri: ['Baie sau duș des, mai ales după sport', 'Lenjerie și ciorapi curați în fiecare zi', 'Haine potrivite vremii', 'Pantofi curați, uscați, pe măsură'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Baie des, lenjerie și ciorapi curați zilnic, haine potrivite vremii, pantofi curați și uscați.' });
  return [
    e('🛁 Baia îndepărtează de pe piele...', 'praful și microbii', ['culoarea pielii', 'pistruii']),
    e('🧦 Ciorapii îi schimbăm...', 'în fiecare zi', ['o dată pe lună', 'doar când se rup']),
    e('❄️ Iarna ne îmbrăcăm...', 'gros', ['în tricou', 'în sandale']),
    e('👟 Pantofii buni sunt...', 'pe măsura piciorului', ['mult prea mici', 'mereu uzi']),
    e('Când intrăm în casă, încălțăm...', 'papuci de casă', ['cizmele cu noroi', 'pantofii uzi']),
    e('🎽 Echipamentul de sport îl...', 'spălăm după ce l-am folosit', ['purtăm toată săptămâna', 'ținem nespălat în ghiozdan']),
    e('După duș, ne ștergem bine și...', 'printre degetele de la picioare', ['doar pe nas', 'deloc']),
    e('Încălțămintea colegului...', 'nu o împrumut', ['o port des', 'o schimb cu a mea']),
    e('💦 Pielea transpiră mai mult când...', 'alergăm', ['dormim', 'citim']),
  ];
}
