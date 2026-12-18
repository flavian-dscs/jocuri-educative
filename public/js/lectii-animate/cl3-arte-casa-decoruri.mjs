// Arte vizuale și abilități practice, clasa a III-a: casa pe care mi-aș dori-o (gândită pentru cei ce locuiesc în ea,
// fațada și planul văzut de sus, macheta cu proporții) și decorul pentru serbare (fundal, elemente cu suport, recuzită). Profesor: Penso.
import { FINAL, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-casa-decoruri', titlu: 'Casa visurilor și decoruri pentru serbare', icon: '🏡', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-casa-mea-decoruri'] };
export const CAPITOLE = ['Pornim', 'Casa visurilor', 'Fațada, planul, macheta', 'Decorul de serbare', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi suntem arhitecți și scenografi. Mai întâi ne imaginăm casa în care ne-am dori să locuim. Apoi pregătim decorul pentru serbarea clasei.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Arhitectul se gândește întâi la oamenii care vor locui în casă. Câți sunt? Ce le place să facă? Au un animal? Casa trebuie să fie frumoasă, dar și bună de locuit.' },
  { c: 'C', poza: 'gandeste', t: 'Eu aș vrea o casă într-un copac, cu o scară de frânghie și un mic observator pentru stele!' },
  { c: 'B', poza: 'bucuros', t: 'Ce idee! Unii copii își doresc o casă pe apă, alții una cu grădină pe acoperiș și panouri solare. Nu există o casă greșită, dacă ne-am gândit cum se trăiește în ea.', s: { obiecte: rand([['copac', '🌳', 'casă în copac'], ['apa', '🛶', 'casă pe apă'], ['solar', '🏠', 'grădină pe acoperiș']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'La ce se gândește arhitectul înainte să deseneze casa?', var: ['la cei care locuiesc', 'la culoarea mașinii', 'la vremea de mâine'], corect: 'la cei care locuiesc', bine: 'Corect! Casa se face pentru oamenii care trăiesc în ea.', rau: 'Arhitectul se gândește mai întâi la oamenii care vor locui în casă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Desenăm casa în două feluri. Fațada este casa văzută din față: ușa, ferestrele, acoperișul. Planul este casa văzută de sus, ca de o pasăre, fără acoperiș: vedem camerele și pereții.', s: { obiecte: randCuv([['fat', 'fațada: din față'], ['plan', 'planul: de sus']], 150, { m: 26 }) } },
  { c: 'B', q: { text: 'Desenul care arată camerele casei, văzute de sus, este...', var: ['planul', 'fațada', 'peisajul'], corect: 'planul', bine: 'Bravo! Planul arată casa de sus, cu toate camerele.', rau: 'Casa văzută de sus, cu camerele, se numește plan.' } },
  { c: 'B', poza: 'arata', t: 'Pe plan desenăm pereții cu linii groase și lăsăm goluri pentru uși. În fiecare cameră scriem ce este: bucătărie, dormitor, baie. Ne gândim ca bucătăria să fie aproape de sufragerie.' },
  { c: 'B', poza: 'arata', t: 'Macheta casei o facem dintr-o cutie de carton. Un adult decupează ușile și ferestrele. Acoperișul este un carton îndoit în două, ca un cort, lipit deasupra.', s: { obiecte: [{ k: 'macheta', e: '🏠', l: 'macheta din cutie', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și cum fac mobila, ca să încapă înăuntru?' },
  { c: 'B', poza: 'bucuros', t: 'Păstrăm proporțiile: mobila trebuie să încapă pe ușă, iar patul să fie mai lung decât masa. Masa o poți face dintr-un capac cu patru bețișoare, iar patul dintr-o cutiuță de bomboane.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'La serbare, decorul arată locul în care se petrece povestea: o pădure, un castel, o iarnă cu zăpadă. Cel care gândește decorul unui spectacol se numește scenograf.', s: { obiecte: rand([['padure', '🌲', 'pădure'], ['castel', '🏰', 'castel'], ['iarna', '❄️', 'iarnă']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Decorul se vede de departe, din ultimul rând. De aceea desenăm forme mari, cu contur gros și culori puternice. Detaliile mici nu se văd din sală.' },
  { c: 'B', q: { text: 'Cum desenăm formele pe un decor de serbare?', var: ['mari, cu contur gros', 'mici și fine', 'doar cu creionul'], corect: 'mari, cu contur gros', bine: 'Corect! Formele mari și conturul gros se văd și din ultimul rând.', rau: 'Decorul se vede de departe, așa că desenăm forme mari, cu contur gros.' } },
  { c: 'B', poza: 'arata', t: 'Fundalul este o coală mare de hârtie sau un carton lung, pictat și prins pe perete. În fața lui punem elemente care stau în picioare, ca un brad din carton, sprijinit în spate de un triunghi tot din carton.' },
  { c: 'B', poza: 'arata', t: 'Recuzita sunt obiectele pe care le folosesc personajele: coroana regelui, coșulețul Scufiței Roșii, bagheta zânei. Le facem ușoare și rezistente, ca să nu se rupă pe scenă.', s: { obiecte: rand([['coroana', '👑', 'coroana'], ['cos', '🧺', 'coșulețul'], ['bagheta', '🪄', 'bagheta']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Noi am împărțit treaba pe echipe: unii pictează fundalul, alții fac brazii, iar eu fac coroanele!' },
  { c: 'B', q: { text: 'Coroana regelui, folosită în piesă, face parte din...', var: ['recuzită', 'fundal', 'planul casei'], corect: 'recuzită', bine: 'Bravo! Obiectele pe care le țin personajele în mână sunt recuzita.', rau: 'Obiectele folosite de personaje, ca o coroană, se numesc recuzită.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: casa o gândim pentru cei care locuiesc în ea și o desenăm din față și de sus. Decorul arată locul poveștii, cu forme mari și culori puternice, iar recuzita sunt obiectele personajelor.', s: { obiecte: [], card: { titlu: '⭐ Casa și decorul', randuri: ['Fațada: casa văzută din față', 'Planul: casa văzută de sus, cu camerele', 'Decorul: forme mari, contur gros, culori puternice', 'Recuzita: obiectele folosite de personaje'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fațada e casa văzută din față, planul e casa văzută de sus. Decorul are forme mari, iar recuzita sunt obiectele personajelor.' });
  return [
    e('Casa văzută din față, cu ușa și ferestrele, este...', null, 'fațada', ['planul', 'acoperișul']),
    e('Casa văzută de sus, cu toate camerele, este...', null, 'planul', ['fațada', 'macheta']),
    e('🏠 Casa făcută în mic, dintr-o cutie, se numește...', 'Cum se numește casa făcută în mic, dintr-o cutie?', 'machetă', ['schiță', 'fotografie']),
    e('🎭 Cine gândește decorul unui spectacol?', 'Cine gândește decorul unui spectacol?', 'scenograful', ['bucătarul', 'șoferul']),
    e('Pe un decor de serbare, formele sunt...', null, 'mari, cu contur gros', ['mici și fine', 'foarte palide']),
    e('👑 Coroana regelui din piesă face parte din...', 'Din ce face parte coroana regelui din piesă?', 'recuzită', ['fundal', 'planul casei']),
  ];
}
