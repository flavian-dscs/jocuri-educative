// Educație fizică, clasa a IV-a: Igiena personală și colectivă — ce înseamnă fiecare, regulile de igienă colectivă
// (sala, vestiarul, obiectele comune), semnele că igiena personală sau colectivă s-a deteriorat și măsurile luate;
// igienizarea sălii și a aparatelor (de către adulți), trusa de igienă folosită constant și echipamentul igienizat
// după fiecare activitate. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-igiena-personala-colectiva', titlu: 'Igiena personală și colectivă: semne de alarmă și măsuri', icon: '🧼', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-educatie-fizica-igiena-personala-colectiva'] };
export const CAPITOLE = ['Pornim', 'Igiena personală', 'Igiena colectivă', 'Semne de alarmă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 130, m = 70) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const rnd = (items, y = 130, m = 70) => items.map(([k, e, l], i) => ob(k, e, l, Math.round((624 * (i + 1)) / (items.length + 1)), y, m));

const START = [ob('s1', '🧼', null, 220, 130, 100), ob('s2', '🏫', null, 404, 130, 100), et('s3', 'Igiena mea și igiena tuturor', 312, 280, '#fde68a', 26)];
const DOUA = [
  ob('d1', '🙋', null, 160, 100, 80), ob('d2', '👥', null, 464, 100, 80),
  et('d3', 'PERSONALĂ', 160, 200, '#bbf7d0', 24), et('d4', 'COLECTIVĂ', 464, 200, '#bfdbfe', 24),
  et('d5', 'corpul, hainele, obiectele mele', 160, 270, '#ffffff', 17), et('d6', 'locurile folosite de toți', 464, 270, '#ffffff', 17),
];
const DUPA = rnd([['m1', '🚿', 'duș sau spălat'], ['m2', '🧼', 'mâini cu săpun'], ['m3', '👕', 'haine uscate'], ['m4', '✂️', 'unghii scurte']]);
const TRUSA = coloanaCuv([['t1', '🧻 prosop mic'], ['t2', '🧼 săpun sau șervețele umede'], ['t3', '🪮 pieptene'], ['t4', '🧦 tricou și șosete de schimb'], ['t5', '💧 sticla mea cu apă'], ['t6', '🛍️ punga pentru hainele transpirate']], 45, { m: 20, bg: '#fef9c3' }, 58);
const ECHIP = [
  ...rnd([['e1', '🧺', 'hainele la spălat'], ['e2', '👟', 'pantofii la aerisit'], ['e3', '💧', 'sticla spălată'], ['e4', '🧻', 'prosopul la spălat']], 120),
  et('e5', 'după FIECARE oră de sport', 312, 290, '#fde68a', 22),
];
const REGULI = coloanaCuv([['r1', '👟 în sală, doar cu pantofi de sală'], ['r2', '🗑️ gunoiul, la coș'], ['r3', '🧥 vestiarul lăsat în ordine'], ['r4', '💧 fiecare cu sticla lui'], ['r5', '🤧 strănutăm în cot']], 60, { m: 21, bg: '#bfdbfe' }, 62);
const SALA = [
  ...rnd([['a1', '🪟', 'aerisim sala'], ['a2', '🧽', 'curățenie umedă'], ['a3', '🧴', 'saltele dezinfectate']], 120),
  et('a4', 'produsele de curățenie: doar adulții', 312, 290, '#fecaca', 20),
];
const SEMNE_P = coloanaCuv([['p1', 'miros neplăcut de transpirație'], ['p2', 'păr nespălat, unghii lungi și murdare'], ['p3', 'echipament pătat sau transpirat'], ['p4', 'mâncărimi ale pielii, între degete']], 70, { m: 20, bg: '#fecdd3' }, 70);
const SEMNE_C = coloanaCuv([['c1', 'aer greu, miros de umezeală'], ['c2', 'praf pe saltele, gunoaie pe jos'], ['c3', 'toalete fără săpun sau hârtie'], ['c4', 'mulți colegi bolnavi deodată']], 70, { m: 20, bg: '#fecdd3' }, 70);
const MASURI = [
  et('n0', 'SEMN DE ALARMĂ → MĂSURĂ', 312, 50, '#fde68a', 22),
  et('n1', 'la mine: mă spăl, haine curate, unghii tăiate', 312, 120, '#bbf7d0', 19),
  et('n2', 'mâncărimea nu trece: la medic, cu părinții', 312, 185, '#bbf7d0', 19),
  et('n3', 'în sală: aerisim, facem ordine', 312, 250, '#bfdbfe', 19),
  et('n4', 'ceva murdar sau stricat: anunțăm un adult', 312, 315, '#bfdbfe', 19),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ți-ai făcut trusa de igienă și ai învățat ce facem înainte și după ora de sport. Azi aflăm de ce igiena nu e doar treaba fiecăruia, ci a tuturor.', s: { obiecte: START } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Există două feluri de igienă. Igiena personală este grija pentru corpul tău, pentru hainele și pentru obiectele tale. Igiena colectivă cuprinde regulile pe care le respectăm toți, ca locurile folosite de mulți să rămână curate și sănătoase.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'După efort, igiena personală înseamnă: duș sau spălat cu apă și săpun, mâini spălate bine, haine uscate și curate. Unghiile le ținem scurte, iar părul lung îl prindem.', s: { obiecte: DUPA } },
  { c: 'C', poza: 'gandeste', t: 'Dacă nu m-am murdărit deloc, mai trebuie să mă spăl după sport?' },
  { c: 'B', poza: 'arata', t: 'Da. Transpirația nu se vede mereu, dar rămâne pe piele și pe haine. Acolo se înmulțesc microbii și apare mirosul neplăcut.' },
  { c: 'B', q: { text: 'Ce este igiena personală?', var: ['grija pentru corpul și lucrurile mele', 'curățenia sălii de sport', 'regula de a nu alerga în vestiar'], corect: 'grija pentru corpul și lucrurile mele', bine: 'Corect! Igiena personală e grija pentru corpul, hainele și obiectele tale.', rau: 'Curățenia sălii ține de igiena colectivă. Igiena personală e grija pentru corpul și lucrurile tale.' }, s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Trusa de igienă nu doar o porți în sacul de sport, ci o și folosești la fiecare oră. O alcătuiești tu: prosop, săpun sau șervețele umede, pieptene, schimburi, sticla ta cu apă și o pungă pentru hainele transpirate.', s: { obiecte: TRUSA } },
  { c: 'B', poza: 'arata', t: 'Echipamentul sportiv se igienizează după fiecare activitate. Hainele merg la spălat, pantofii stau la aerisit, sticla se spală, iar prosopul merge și el la spălat.', s: { obiecte: ECHIP } },
  { c: 'B', q: { text: 'Când spălăm echipamentul de sport?', var: ['după fiecare oră de sport', 'o dată pe lună', 'doar când e pătat'], corect: 'după fiecare oră de sport', bine: 'Bravo! Echipamentul transpirat se spală după fiecare activitate.', rau: 'Transpirația rămâne în haine chiar dacă nu se vede. Le spălăm după fiecare oră de sport.' }, s: { obiecte: ECHIP } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum igiena colectivă. Sala, vestiarul și toaletele sunt ale tuturor. În sală intrăm doar cu pantofi de sală, gunoiul îl aruncăm la coș, vestiarul îl lăsăm în ordine, fiecare bea din sticla lui și strănutăm în cot.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Sala se aerisește înainte și după oră. Personalul școlii face curățenie umedă și dezinfectează saltelele, aparatele și mânerele. Noi ajutăm: strângem materialele și spunem când ceva e murdar. Produsele de curățenie le folosesc doar adulții.', s: { obiecte: SALA } },
  { c: 'B', q: { text: 'Cine folosește dezinfectantul pentru saltele?', var: ['adulții, personalul școlii', 'copiii, singuri', 'nimeni'], corect: 'adulții, personalul școlii', bine: 'Corect! Produsele de curățenie sunt doar pentru adulți. Noi ajutăm cu ordinea.', rau: 'Produsele de curățenie pot fi periculoase pentru copii. Le folosesc doar adulții.' }, s: { obiecte: SALA } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă sunt răcit și tușesc tare, pot să vin la ora de sport?' },
  { c: 'B', poza: 'arata', t: 'Când ai febră sau tușești tare, rămâi acasă și te vindeci, cum hotărăsc părinții și medicul. Așa nu îi îmbolnăvești pe colegi. Și asta e igienă colectivă.' },
  { c: 'B', q: { text: 'De ce strănutăm în cot?', var: ['ca microbii să nu ajungă la colegi', 'ca să facem mai puțin zgomot', 'ca să ne ștergem mâneca'], corect: 'ca microbii să nu ajungă la colegi', bine: 'Bravo! Cotul oprește picăturile, iar mâinile rămân curate.', rau: 'Strănutul împrăștie microbi. Cotul îi oprește, ca să nu ajungă pe mâini și la colegi.' }, s: { obiecte: REGULI } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Unele semne ne arată că igiena personală nu mai e bună: miros neplăcut de transpirație, păr nespălat, unghii lungi și murdare, echipament pătat sau mâncărimi ale pielii, mai ales între degetele de la picioare.', s: { obiecte: SEMNE_P } },
  { c: 'B', poza: 'arata', t: 'Și igiena colectivă are semne de alarmă: aer greu și miros de umezeală în sală, praf pe saltele, gunoaie pe jos, toalete fără săpun sau hârtie, mulți colegi bolnavi în același timp.', s: { obiecte: SEMNE_C } },
  { c: 'B', q: { text: 'Intri în sală, iar aerul e greu și miroase a umezeală. Ce faci?', var: ['îi spun profesorului', 'nu spun nimic', 'pulverizez parfum'], corect: 'îi spun profesorului', bine: 'Corect! E un semn de alarmă. Profesorul deschide geamurile și anunță personalul.', rau: 'Parfumul doar acoperă mirosul. Aerul greu e un semn de alarmă: îi spunem profesorului, ca sala să fie aerisită.' }, s: { obiecte: SEMNE_C } },
  { c: 'B', poza: 'arata', t: 'Când vedem un semn de alarmă, luăm măsuri. La noi: ne spălăm, ne schimbăm în haine curate, ne tăiem unghiile. Dacă o mâncărime nu trece, mergem cu părinții la medic. În sală: aerisim, facem ordine și anunțăm un adult.', s: { obiecte: MASURI } },
  { c: 'C', poza: 'bucuros', t: 'Deci dacă fiecare își face partea, toată clasa rămâne sănătoasă!' },
  { c: 'B', q: { text: 'Te mănâncă de câteva zile pielea dintre degetele de la picioare. Ce faci?', var: ['le spun părinților, mergem la medic', 'împrumut papucii unui coleg', 'aștept să treacă singură'], corect: 'le spun părinților, mergem la medic', bine: 'Bravo! Medicul spune ce tratament trebuie. Până atunci, papucii și prosopul sunt doar ai tăi.', rau: 'O mâncărime care nu trece e un semn de alarmă. Le spunem părinților și mergem la medic. Papucii nu se împrumută.' }, s: { obiecte: MASURI } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: igiena personală e grija pentru mine, igiena colectivă e grija pentru toți. Recunoaștem semnele de alarmă și luăm măsuri la timp.', s: { obiecte: [], card: { titlu: '⭐ Igiena personală și colectivă', randuri: ['Personală: corpul, hainele și obiectele mele, curate.', 'Colectivă: reguli respectate de toți în sală, vestiar, toalete.', 'Semne de alarmă: miros, murdărie, mâncărimi, aer greu, praf.', 'Măsuri: spălare, aerisire, ordine; anunțăm un adult.', 'Trusa o folosim la fiecare oră; echipamentul, spălat după fiecare oră.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Igiena personală e grija pentru corpul și lucrurile mele. Igiena colectivă e grija pentru locurile folosite de toți. Semnele de alarmă (miros, murdărie, mâncărimi, aer greu) cer măsuri: spălare, aerisire, ordine, un adult anunțat.' });
  return [
    e('Curățenia vestiarului ține de igiena...', null, 'colectivă', ['personală', 'alimentară']),
    e('Ce pui în trusa de igienă?', null, 'prosopul și săpunul', ['mingea clasei', 'ceasul']),
    e('🧦 Șosetele purtate la ora de sport le...', 'Ce facem cu șosetele purtate la ora de sport?', 'dăm la spălat', ['mai purtăm o dată', 'lăsăm în sac']),
    e('Colegul vrea să bea din sticla ta. Ce e mai bine?', null, 'fiecare din sticla lui', ['bem pe rând', 'bem amândoi deodată']),
    e('Care e un semn de alarmă pentru igiena colectivă?', null, 'praf pe saltele', ['ferestre deschise', 'coș de gunoi gol']),
    e('Ai febră și tușești. Ce e mai bine pentru tine și colegi?', null, 'rămân acasă și mă vindec', ['vin la ora de sport', 'împrumut prosopul']),
    e('Cine dezinfectează aparatele din sală?', null, 'personalul școlii', ['elevii, singuri', 'nimeni']),
  ];
}
