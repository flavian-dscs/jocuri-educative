// Opțional „Start în aventura cunoașterii Universului”, clasa I: Vreau să fiu astronaut! – astronaut, cosmonaut, taikonaut;
// costumul de astronaut; pregătirea astronauților; meseriile spațiale (controlor de zbor, astrofizician, astrobiolog). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-univers-astronaut', titlu: 'Vreau să fiu astronaut! Astronaut, cosmonaut, taikonaut, costumul și meseriile spațiale', icon: '👩‍🚀', clasa: 1, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-aventura-universului-vreau-sa-fiu-astronaut'] };
export const CAPITOLE = ['Pornim', 'Cum le spunem', 'Costumul', 'Pregătirea', 'Meserii spațiale', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', c) => ({ k, w, box: true, m: 22, x, y, bg, ...(c ? { c } : {}) });
const NUME = [et('n1', 'astronaut', 120, 250, '#bfdbfe'), et('n2', 'cosmonaut', 312, 250, '#fecaca'), et('n3', 'taikonaut', 504, 250, '#fde68a')];
const ASTRO = { k: 'astro', e: '🧑‍🚀', x: 312, y: 120, m: 130 };
const COSTUM = [
  { k: 'astro', e: '🧑‍🚀', x: 312, y: 170, m: 170 },
  et('aer', 'aer de respirat', 120, 90, '#e0f2fe'), et('casca', 'cască cu geam', 504, 90, '#fde68a'),
  et('cald', 'frig și căldură', 130, 290, '#fecaca'), et('manusi', 'mănuși groase', 504, 290, '#e2e8f0'),
];
const MESERII = rand([['controlor', '🖥️', 'controlor de zbor'], ['astrofizician', '🔭', 'astrofizician'], ['astrobiolog', '🦠', 'astrobiolog']], 160, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm cum devine cineva astronaut și ce meserii spațiale există.' },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau să zbor în spațiu când o să fiu mare!', s: { obiecte: [ASTRO] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Oamenii care zboară în spațiu au nume diferite, în funcție de țara lor. În America și în Europa li se spune astronauți.', s: { obiecte: [ASTRO, NUME[0]] } },
  { c: 'B', poza: 'arata', t: 'În Rusia li se spune cosmonauți, iar în China, taikonauți. Toate aceste cuvinte înseamnă același lucru: călători în spațiu.', s: { obiecte: [ASTRO, ...NUME] } },
  { c: 'B', poza: 'arata', t: 'Și România a avut un cosmonaut care a zburat în spațiu!', s: { obiecte: [ASTRO, et('ro', 'și din România!', 312, 250, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Cum li se spune în China călătorilor în spațiu?', var: ['taikonauți', 'cosmonauți', 'piloți'], corect: 'taikonauți', bine: 'Corect! În China li se spune taikonauți.', rau: 'Cosmonauți li se spune în Rusia. În China, călătorii în spațiu se numesc taikonauți.' }, s: { obiecte: [ASTRO, ...NUME] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când ies din stație, astronauții poartă un costum special. El este ca o navă spațială mică, făcută pe măsura lor.', s: { obiecte: [COSTUM[0]] } },
  { c: 'B', poza: 'arata', t: 'Costumul le dă aer ca să respire și îi ferește de frigul și de căldura din spațiu.', s: { obiecte: COSTUM.slice(0, 2).concat(COSTUM[3]) } },
  { c: 'B', poza: 'arata', t: 'Casca are un geam special, care le apără ochii de lumina puternică a Soarelui. Mănușile sunt groase, dar le lasă degetele să lucreze.', s: { obiecte: COSTUM } },
  { c: 'B', q: { text: 'De ce poartă astronauții costum când ies în spațiu?', var: ['le dă aer și îi apără', 'e la modă', 'îi face să zboare mai repede'], corect: 'le dă aer și îi apără', bine: 'Bravo! Costumul le dă aer și îi apără de frig, de căldură și de lumina puternică.', rau: 'Costumul nu e pentru modă sau viteză. În spațiu nu e aer, iar costumul le dă aer și îi apără.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să devină astronaut, un om învață mulți ani: științe, limbi străine și cum funcționează nava.', s: { obiecte: rand([['carte', '📚', 'științe'], ['limbi', '🗣️', 'limbi străine'], ['nava', '🚀', 'nava']], 160, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Astronauții se antrenează și într-o piscină uriașă. Sub apă, se mișcă aproape ca în spațiu.', s: { obiecte: [{ k: 'piscina', e: '🌊', x: 312, y: 220, m: 140 }, { k: 'astro', e: '🧑‍🚀', x: 312, y: 150, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Ei fac mult sport, se odihnesc bine și învață să lucreze în echipă, ca să se ajute unii pe alții.', s: { obiecte: rand([['sport', '🏃', 'sport'], ['somn', '😴', 'odihnă'], ['echipa', '🤝', 'echipă']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Unde se antrenează astronauții ca să se miște aproape ca în spațiu?', var: ['într-o piscină uriașă', 'pe un tobogan', 'în deșert'], corect: 'într-o piscină uriașă', bine: 'Corect! Sub apă, corpul se mișcă aproape ca atunci când plutește în spațiu.', rau: 'Pe tobogan sau în deșert nu plutești. Astronauții se antrenează sub apă, într-o piscină uriașă.' } },
  { c: 'B', poza: 'arata', t: 'Încearcă și tu un antrenament de astronaut: stai într-un picior, cu brațele întinse, cât numeri până la zece. Apoi schimbă piciorul!', s: { obiecte: [{ k: 'echilibru', e: '🧘', x: 312, y: 150, m: 130 }], creta: ['1, 2, 3 ... 10'], cretaY: 300 } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Nu doar astronauții lucrează pentru spațiu. Pe Pământ, foarte mulți oameni îi ajută.', s: { obiecte: MESERII, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Controlorul de zbor stă într-o sală plină de ecrane și ține legătura cu astronauții, ca totul să meargă bine.', s: { obiecte: cuLumina('controlor') } },
  { c: 'B', poza: 'arata', t: 'Astrofizicianul studiază stelele și planetele. Astrobiologul caută urme de viață în Univers.', s: { obiecte: cuLumina('astrofizician', 'astrobiolog') } },
  { c: 'B', poza: 'arata', t: 'Inginerii construiesc rachete și sateliți, iar medicii au grijă de sănătatea astronauților.', s: { obiecte: rand([['inginer', '🛠️', 'inginer'], ['medic', '🩺', 'medic']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Cine caută urme de viață în Univers?', var: ['astrobiologul', 'controlorul de zbor', 'bucătarul'], corect: 'astrobiologul', bine: 'Bravo! Astrobiologul caută viață dincolo de Pământ.', rau: 'Controlorul de zbor ține legătura cu astronauții. Astrobiologul caută urme de viață în Univers.' }, s: { obiecte: MESERII } },
  { c: 'C', poza: 'bucuros', t: 'Poate o să studiez stelele și o să descopăr una nouă!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: orice meserie spațială începe cu multă curiozitate și cu multă învățătură!', s: { obiecte: [], card: { titlu: '⭐ Vreau să fiu astronaut!', randuri: ['Astronaut, cosmonaut, taikonaut: călători în spațiu.', 'Costumul le dă aer și îi apără.', 'Se antrenează în piscină, fac sport și învață mult.', 'Controlor de zbor, astrofizician, astrobiolog.'] } } },
  FINAL,
];

function cuLumina(...chei) {
  return MESERII.map((o) => (chei.includes(o.k) ? { ...o, lumina: true } : o));
}

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Astronaut, cosmonaut și taikonaut înseamnă același lucru. Costumul le dă aer și îi apără. Pe Pământ îi ajută controlorii de zbor.' });
  return [
    e('Cum li se spune în Rusia călătorilor în spațiu?', 'cosmonauți', ['taikonauți', 'marinari']),
    e('Astronaut, cosmonaut și taikonaut înseamnă...', 'același lucru', ['lucruri diferite']),
    e('Ce le dă costumul astronauților?', 'aer de respirat', ['aripi', 'putere să alerge']),
    e('Geamul căștii apără ochii de...', 'lumina puternică a Soarelui', ['ploaie', 'zăpadă']),
    e('Cine ține legătura cu astronauții de pe Pământ?', 'controlorul de zbor', ['astrobiologul', 'poștașul']),
    e('Cine studiază stelele și planetele?', 'astrofizicianul', ['bucătarul', 'croitorul']),
    e('Cine construiește rachete?', 'inginerii', ['pictorii', 'grădinarii']),
    e('Ca să devină astronaut, un om...', 'învață mulți ani', ['doarme mult', 'doar se joacă']),
    e('A avut și România un cosmonaut?', 'da', ['nu']),
  ];
}
