// Opțional „Start în aventura cunoașterii Universului”, clasa a III-a: Vreau să fiu astronaut! – racheta (cum zboară,
// treptele, racheta-balon), distanțele în spațiu, cosmonaut/astronaut/taikonaut, costumul, carierele spațiale. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-univers-astronaut', titlu: 'Vreau să fiu astronaut! Racheta, distanțele, costumul și carierele spațiale', icon: '🧑‍🚀', clasa: 3, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-aventura-universului-vreau-sa-fiu-astronaut'] };
export const CAPITOLE = ['Pornim', 'Racheta', 'Distanțe în spațiu', 'Costumul', 'Cariere spațiale', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, m, x, y, bg, ...(c ? { c } : {}) });
const RACHETA = [{ k: 'racheta', e: '🚀', x: 312, y: 120, m: 150 }, { k: 'sus', w: '↑ racheta urcă', x: 480, y: 80, m: 24, c: '#bbf7d0' }, { k: 'gaze', w: '↓ gazele ies în jos', x: 312, y: 300, m: 24, c: '#fca5a5' }];
const TREPTE = [
  et('t3', '🧑‍🚀 capsula', 312, 60, '#e2e8f0', 22),
  et('t2', 'treapta a doua', 312, 140, '#bfdbfe', 22),
  et('t1', 'treapta întâi: se desprinde prima', 312, 220, '#fde68a', 22),
  { k: 'foc', e: '🔥', x: 312, y: 305, m: 60 },
];
const BALON = [{ k: 'scaun1', e: '🪑', x: 60, y: 230, m: 80 }, { k: 'sfoara', w: '────────────', x: 312, y: 150, m: 40, c: '#fde68a' }, { k: 'balon', e: '🎈', l: 'balon lipit de pai', x: 230, y: 160, m: 70 }, { k: 'scaun2', e: '🪑', x: 564, y: 230, m: 80 }];
const NUME = rand([['cosmo', '🇷🇺', 'cosmonaut'], ['astro', '🇺🇸', 'astronaut'], ['taiko', '🇨🇳', 'taikonaut']], 150, { m: 80 });
const COSTUM = [
  { k: 'astro', e: '🧑‍🚀', x: 190, y: 180, m: 190 },
  et('c1', '🪖 cască cu vizor', 470, 50, '#bfdbfe', 20), et('c2', '🧤 mănuși groase', 470, 115, '#bfdbfe', 20),
  et('c3', '🎒 rucsac: aer și apă', 470, 180, '#bfdbfe', 20), et('c4', '💧 tuburi cu apă: răcire', 470, 245, '#bfdbfe', 20),
  et('c5', '🥾 cizme', 470, 310, '#bfdbfe', 20),
];
const CARIERE = [
  et('k1', '🦠 astrobiologul: caută viață în afara Pământului', 312, 70, '#bbf7d0', 20),
  et('k2', '🔭 astrofizicianul: studiază stelele și galaxiile', 312, 150, '#bfdbfe', 20),
  et('k3', '🖥️ controlorul de zbor: urmărește nava', 312, 230, '#fde68a', 20),
  et('k4', '🛠️ ingineri, medici, programatori', 312, 310, '#fecdd3', 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Ți-ar plăcea să zbori în spațiu? Azi ne pregătim ca adevărații astronauți: aflăm cum zboară racheta, cât de departe e totul și ce meserii spațiale există.' },
  { c: 'C', poza: 'gandeste', t: 'Eu vreau să fiu astronaut! Dar cum ajungi atât de sus?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cu o rachetă! Racheta arde combustibil și aruncă în jos, cu mare putere, gaze fierbinți. Gazele sunt împinse în jos, iar racheta este împinsă în sus.', s: { obiecte: RACHETA } },
  { c: 'B', poza: 'arata', t: 'Seamănă cu un balon umflat pe care îl lași liber: aerul iese pe o parte, iar balonul zboară în partea cealaltă.', s: { obiecte: [{ k: 'balon', e: '🎈', l: 'zboară încoace', x: 200, y: 150, m: 120 }, { k: 'aer', w: 'aerul iese încolo →', x: 440, y: 150, m: 24, c: '#bae6fd' }] } },
  { c: 'B', poza: 'arata', t: 'O rachetă are mai multe trepte, așezate una peste alta. Când o treaptă își termină combustibilul, se desprinde. Racheta devine mai ușoară și urcă mai departe. În vârf se află capsula cu astronauții sau satelitul.', s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Construiește o rachetă-balon! Treci o sfoară printr-un pai și leag-o între două scaune. Umflă un balon, ține-i gura strânsă și lipește-l de pai cu bandă adezivă. Dă-i drumul și privește cum zboară de-a lungul sforii!', s: { obiecte: BALON } },
  { c: 'B', q: { text: 'De ce urcă racheta?', var: ['gazele împinse în jos o împing în sus', 'are aripi mari', 'o trage un avion'], corect: 'gazele împinse în jos o împing în sus', bine: 'Bravo! Gazele ies în jos cu putere, iar racheta e împinsă în sus.', rau: 'Racheta nu are nevoie de aripi. Gazele fierbinți ies în jos și o împing în sus.' }, s: { obiecte: RACHETA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Distanțele din spațiu sunt uriașe. Până la Lună sunt cam trei sute optzeci și patru de mii de kilometri. Astronauții care au ajuns acolo au călătorit cam trei zile.', s: { obiecte: [{ k: 'pam', e: '🌍', x: 90, y: 200, m: 100 }, { k: 'drum', w: '· · · · · · · · ▶', x: 312, y: 200, m: 34, c: '#fef9c3' }, { k: 'luna', e: '🌕', x: 540, y: 200, m: 60 }], creta: ['Pământ → Lună: cam 384 000 km', 'cam 3 zile cu nava spațială'], cretaY: 14 } },
  { c: 'B', poza: 'arata', t: 'Soarele este de aproape patru sute de ori mai departe decât Luna: cam o sută cincizeci de milioane de kilometri.', s: { obiecte: [{ k: 'pam', e: '🌍', x: 90, y: 200, m: 100 }, { k: 'drum', w: '· · · · · · · · ▶', x: 312, y: 200, m: 34, c: '#fef9c3' }, { k: 'soare', e: '☀️', x: 540, y: 200, m: 110 }], creta: ['Pământ → Soare: cam 150 000 000 km'] } },
  { c: 'B', poza: 'arata', t: 'Pentru stele, kilometrii nu ne mai ajung. Folosim anul-lumină, adică drumul pe care îl face lumina într-un an. Cea mai apropiată stea după Soare se află la puțin peste patru ani-lumină de noi.', s: { obiecte: [{ k: 'stea', e: '⭐', l: 'cea mai apropiată stea', x: 312, y: 200, m: 110 }], creta: ['1 an-lumină = drumul luminii într-un an'] } },
  { c: 'B', q: { text: 'Ce este anul-lumină?', var: ['drumul făcut de lumină într-un an', 'un an în care e mereu lumină', 'vârsta unei stele'], corect: 'drumul făcut de lumină într-un an', bine: 'Corect! Anul-lumină măsoară o distanță, nu un timp.', rau: 'Anul-lumină nu este un an de zile. Este drumul pe care îl face lumina într-un an.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'Care dintre acestea este cel mai departe de Pământ?', var: ['Soarele', 'Luna', 'Stația Spațială'], corect: 'Soarele', bine: 'Bravo! Soarele este de aproape patru sute de ori mai departe decât Luna.', rau: 'Stația Spațială este aproape, Luna e mai departe, dar Soarele este cel mai departe.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Oamenii care zboară în spațiu au nume diferite în țări diferite. În Rusia li se spune cosmonauți, în China, taikonauți, iar în Statele Unite și în Europa, astronauți. Dar fac aceeași meserie.', s: { obiecte: NUME } },
  { c: 'B', poza: 'arata', t: 'Costumul de astronaut are o cască cu vizor, mănuși groase, cizme și un rucsac cu aer de respirat și apă de răcire. Pe dedesubt, astronautul poartă un costum cu tuburi subțiri prin care curge apă rece, ca să nu se încălzească prea tare.', s: { obiecte: COSTUM } },
  { c: 'C', poza: 'bucuros', t: 'Îmi fac și eu un costum de astronaut!' },
  { c: 'B', poza: 'arata', t: 'Bună idee! Folosește o cutie drept rucsac, cu două sticle goale de plastic drept rezervoare de aer. Casca o poți face din carton, cu o fereastră mare decupată de un adult. Desenează pe mânecă steagul și numele tău.', s: { obiecte: rand([['cutie', '📦', 'rucsac'], ['sticle', '🍶', 'rezervoare'], ['casca', '🪖', 'cască din carton'], ['steag', '🇷🇴', 'steagul']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Cum li se spune oamenilor din China care zboară în spațiu?', var: ['taikonauți', 'cosmonauți', 'marinari'], corect: 'taikonauți', bine: 'Corect! Taikonaut, cosmonaut și astronaut înseamnă aceeași meserie.', rau: 'Cosmonauți li se spune în Rusia. În China li se spune taikonauți.' }, s: { obiecte: cu(NUME, 'taiko', { lumina: true }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'În spațiu nu zboară doar astronauții. Pentru fiecare misiune lucrează, pe Pământ, mii de oameni.' },
  { c: 'B', poza: 'arata', t: 'Astrobiologul caută semne de viață în afara Pământului. Astrofizicianul studiază stelele, galaxiile și legile Universului. Controlorul de zbor stă în centrul de control și urmărește nava zi și noapte.', s: { obiecte: CARIERE.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Mai este nevoie de ingineri care construiesc rachete, de medici care au grijă de astronauți, de programatori și de profesori.', s: { obiecte: CARIERE } },
  { c: 'B', poza: 'arata', t: 'Câțiva oameni au zburat deja ca turiști în spațiu, pentru scurt timp. Poate că, peste ani, turismul spațial va aduce meserii noi: ghid spațial sau bucătar pe o stație de pe orbită!', s: { obiecte: [{ k: 'turist', e: '🧳', l: 'turismul spațial', x: 200, y: 160, m: 100 }, { k: 'statie', e: '🛰️', l: 'meseriile viitorului', x: 440, y: 160, m: 100 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce pot să fac de acum ca să ajung astronaut?' },
  { c: 'B', poza: 'arata', t: 'Învață cu drag matematica și științele, fă sport, ai grijă de sănătatea ta și învață limbi străine. Și, mai ales, învață să lucrezi bine în echipă. Toți astronauții fac asta!', s: { obiecte: rand([['mate', '📐', 'matematică'], ['sport', '⚽', 'sport'], ['limbi', '🗣️', 'limbi străine'], ['echipa', '🤝', 'echipă']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Cine caută semne de viață în afara Pământului?', var: ['astrobiologul', 'controlorul de zbor', 'pilotul de avion'], corect: 'astrobiologul', bine: 'Bravo! Astrobiologul cercetează dacă există viață și pe alte lumi.', rau: 'Controlorul de zbor urmărește nava. Viața în afara Pământului o caută astrobiologul.' }, s: { obiecte: cu(CARIERE, 'k1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce te ajută să devii astronaut?', var: ['învățătura, sportul și lucrul în echipă', 'să stai mult la televizor', 'să nu dormi'], corect: 'învățătura, sportul și lucrul în echipă', bine: 'Perfect! Astronauții învață mult, sunt sănătoși și lucrează bine în echipă.', rau: 'Televizorul și nesomnul nu ajută. Astronauții învață mult, fac sport și lucrează în echipă.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat! Poate că, într-o zi, vei zbura și tu în spațiu.', s: { obiecte: [], card: { titlu: '⭐ Vreau să fiu astronaut!', randuri: ['Racheta urcă împingând gazele în jos.', 'Până la Lună: cam 384 000 km. Pentru stele folosim anul-lumină.', 'Cosmonaut, astronaut, taikonaut: aceeași meserie.', 'Cariere: astrobiolog, astrofizician, controlor de zbor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Racheta urcă împingând gazele în jos. Distanțele din spațiu sunt uriașe. Multe meserii lucrează împreună pentru fiecare zbor.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce iese din partea de jos a rachetei?', 'gaze fierbinți', ['apă rece', 'zăpadă']),
    e('Ce se întâmplă cu o treaptă a rachetei când își termină combustibilul?', 'se desprinde', ['se umflă', 'cântă'], 'Treptele goale se desprind, iar racheta devine mai ușoară.'),
    e('În racheta-balon, prin ce trece sfoara?', 'printr-un pai', ['printr-un ac', 'printr-o cană']),
    e('Cam câte zile a durat drumul astronauților până la Lună?', 'trei', ['o sută', 'jumătate de zi'], 'Astronauții au ajuns pe Lună după cam trei zile de drum.'),
    e('Ce este mai aproape de Pământ?', 'Luna', ['Soarele'], 'Soarele este de aproape patru sute de ori mai departe decât Luna.'),
    e('Anul-lumină măsoară...', 'o distanță', ['o greutate', 'o temperatură'], 'Anul-lumină este drumul pe care îl face lumina într-un an.'),
    e('Cum li se spune în Rusia oamenilor care zboară în spațiu?', 'cosmonauți', ['taikonauți', 'piloți de curse']),
    e('Ce poartă astronautul pe dedesubt, ca să nu se încălzească?', 'un costum cu tuburi cu apă', ['o haină de blană', 'un pulover gros']),
    e('Cine urmărește nava din centrul de control?', 'controlorul de zbor', ['astrobiologul', 'turistul spațial']),
    e('Cine studiază stelele și galaxiile?', 'astrofizicianul', ['bucătarul', 'astrobiologul'], 'Astrofizicianul studiază stelele, galaxiile și legile Universului.'),
  ];
}
