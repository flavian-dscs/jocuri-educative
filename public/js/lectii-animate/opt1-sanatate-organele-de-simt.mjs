// Educație pentru sănătate (opțional), clasa I: Organele de simț – văd, aud, miros, gust, pipăi. Profesor: Trusi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-organele-de-simt', titlu: 'Organele de simț: văd, aud, miros, gust, pipăi', icon: '👁️', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-organele-de-simt'] };
export const CAPITOLE = ['Pornim', 'Cele cinci simțuri', 'Le ocrotim', 'Joaca simțurilor', 'Regula'];

const SIMTURI = rand([['o', '👁️', 'văz'], ['u', '👂', 'auz'], ['n', '👃', 'miros'], ['l', '👅', 'gust'], ['p', '✋', 'pipăit']], 160, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi aflăm cum cunoaștem lumea din jur: cu organele de simț.' },
  { c: 'C', poza: 'gandeste', t: 'Ce sunt organele de simț?' },
  { c: 'B', poza: 'arata', t: 'Sunt părți ale corpului care ne spun ce se întâmplă în jur. Avem cinci simțuri: văzul, auzul, mirosul, gustul și pipăitul.', s: { obiecte: SIMTURI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cu ochii vedem culori, forme și lumină. Văzul ne ajută să citim și să fim atenți pe stradă.', s: { obiecte: cu(SIMTURI, 'o', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu urechile auzim vocile oamenilor, muzica și clopoțelul. Auzul ne anunță și când vine o mașină.', s: { obiecte: cu(SIMTURI, 'u', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu nasul simțim mirosurile: al florilor, al pâinii calde. Nasul ne anunță și când ceva a ars sau s-a stricat.', s: { obiecte: cu(SIMTURI, 'n', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu limba simțim gustul: dulce, sărat, acru sau amar.', s: { obiecte: cu(SIMTURI, 'l', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu pielea pipăim. Ea ne spune dacă un lucru e moale sau tare, neted sau aspru, cald sau rece.', s: { obiecte: cu(SIMTURI, 'p', { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce auzim?', var: ['cu urechile', 'cu ochii', 'cu nasul'], corect: 'cu urechile', bine: 'Bravo! Auzim cu urechile.', rau: 'Cu ochii vedem, cu nasul mirosim. Auzim cu urechile.' }, s: { obiecte: SIMTURI } },
  { c: 'B', q: { text: 'Ce ne spune pielea?', var: ['dacă ceva e cald sau rece', 'ce culoare are cerul', 'cum sună un pian'], corect: 'dacă ceva e cald sau rece', bine: 'Corect! Pielea simte căldura, frigul, moalele și tarele.', rau: 'Culoarea o vedem cu ochii, sunetul îl auzim cu urechile. Pielea ne spune dacă ceva e cald sau rece.' }, s: { obiecte: SIMTURI } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și cum am grijă de ochii și de urechile mele?' },
  { c: 'B', poza: 'arata', t: 'Ochii îi ocrotim așa: nu ne uităm direct la soare, citim la lumină bună și nu ținem ecranul lângă nas. Din când în când, privim departe, pe fereastră.', s: { obiecte: rand([['soare', '☀️', 'nu direct'], ['bec', '💡', 'lumină bună'], ['fer', '🪟', 'privim departe']], 160, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Urechile le ocrotim așa: nu ascultăm muzica foarte tare și nu băgăm nimic în ureche. Dacă ne doare urechea, spunem unui adult.', s: { obiecte: [{ k: 'tare', e: '🔊', x: 200, y: 160, m: 90, tai: true }, { k: 'creion', e: '✏️', x: 424, y: 160, m: 90, tai: true }] } },
  { c: 'B', poza: 'arata', t: 'Avem grijă și de celelalte: ne suflăm nasul în batistă, nu gustăm lucruri necunoscute și ne ferim pielea de lucrurile fierbinți și de soarele puternic.', s: { obiecte: rand([['bat', '🤧', 'batista'], ['nec', '🧪', 'nu gust'], ['fierb', '♨️', 'atenție']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce faci ca să-ți ocrotești ochii?', var: ['citesc la lumină bună', 'mă uit direct la soare', 'țin tableta lângă nas'], corect: 'citesc la lumină bună', bine: 'Bravo! Lumina bună ajută ochii să nu obosească.', rau: 'Soarele privit direct și ecranul prea aproape obosesc ochii. Citim la lumină bună.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Găsești o sticluță necunoscută. Ce faci?', var: ['nu o gust și chem un adult', 'o gust repede', 'o miros de foarte aproape'], corect: 'nu o gust și chem un adult', bine: 'Perfect! Nu gustăm lucruri necunoscute și chemăm un adult.', rau: 'În sticluță poate fi ceva periculos. Nu o gustăm și chemăm un adult.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Activitate: închide ochii. Roagă un adult să-ți pună în mână un obiect: un măr, o lingură sau o jucărie. Ghicește ce este doar pipăindu-l!', s: { obiecte: rand([['och', '🙈', ''], ['mana', '✋', ''], ['mar', '🍎', '?']], 160, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am ghicit mărul: e rotund și neted. Și miroase frumos!' },
  { c: 'B', poza: 'arata', t: 'Vezi? Simțurile lucrează împreună. Acum ascultă cu atenție: ce sunete auzi în camera ta? Poate un ceas, o voce sau o mașină afară.', s: { obiecte: rand([['ceas', '⏰', ''], ['voce', '🗣️', ''], ['masina', '🚗', '']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Cu ce simț recunoști mirosul pâinii calde?', var: ['mirosul', 'auzul', 'văzul'], corect: 'mirosul', bine: 'Bravo! Nasul simte mirosul pâinii.', rau: 'Mirosul pâinii îl simțim cu nasul. Acesta este simțul mirosului.' }, s: { obiecte: SIMTURI } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele cinci simțuri și ai grijă de ele!', s: { obiecte: [], card: { titlu: '⭐ Cele cinci simțuri', randuri: ['Ochii – văz', 'Urechile – auz', 'Nasul – miros', 'Limba – gust', 'Pielea – pipăit'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Ochii – văz, urechile – auz, nasul – miros, limba – gust, pielea – pipăit.' });
  return [
    e('👁️ Cu ochii...', 'vedem', ['auzim', 'gustăm']),
    e('👃 Cu nasul simțim...', 'mirosurile', ['culorile', 'sunetele']),
    e('🍋 Lămâia are gust...', 'acru', ['dulce', 'sărat']),
    e('🍯 Mierea are gust...', 'dulce', ['amar', 'acru']),
    e('Cu ce simțim dacă apa e caldă?', 'cu pielea', ['cu urechile', 'cu ochii']),
    e('🎧 Muzica o ascultăm...', 'nu foarte tare', ['cât mai tare', 'tare, toată ziua']),
    e('Câte simțuri avem?', 'cinci', ['două', 'zece']),
    e('🔔 Clopoțelul îl recunoaștem cu...', 'auzul', ['gustul', 'mirosul']),
    e('☀️ Ne putem uita direct la soare?', 'nu, ne face rău ochilor', ['da, oricât']),
  ];
}
