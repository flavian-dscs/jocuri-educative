// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre unitățile pentru volumul lichidelor – ce știm deja
// (capacitatea unui vas, litrul, jumătatea și sfertul de litru); multiplii (decalitrul, hectolitrul, kilolitrul) și submultiplii
// (decilitrul, centilitrul, mililitrul) litrului, cu sensul prefixelor și simbolurile; scara unităților (× 10 la fiecare treaptă);
// transformări în unități mai mici (înmulțim) și mai mari (împărțim), doar cu numere naturale; cantități scrise cu două unități,
// în tabelul unităților (zeroul care ține locul); compararea și ordonarea capacităților unor vase; capcane (decalitru / decilitru,
// direcția, zeroul uitat); vasele gradate; probleme. Programa: litrul cu multiplii și submultiplii; transformări în limita
// operațiilor cunoscute; compararea capacităților unor vase. Variantele De bază și Completă: cl4-capacitate-transformari(-complet).
// Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-capacitate-transformari-integral', baza: 'cl4-capacitate-transformari', titlu: 'Unități pentru volumul lichidelor: transformări', icon: '🥛', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-volum-transformari'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Multiplii și submultiplii litrului', 'Spre unități mai mici', 'Spre unități mai mari', 'Cantități cu două unități', 'Comparăm capacități', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const UN = ['kl', 'hl', 'dal', 'l', 'dl', 'cl', 'ml'];
const NUME = ['kilolitrul', 'hectolitrul', 'decalitrul', 'litrul', 'decilitrul', 'centilitrul', 'mililitrul'];
const X = (i) => 60 + i * 84;
const culoare = (u, i, L) => (L.includes(u) ? '#fde68a' : i < 3 ? '#bbf7d0' : i > 3 ? '#bfdbfe' : '#fff');
const et = (k, w, x, y, bg = '#fff', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), m, x, y });
// scara în trepte, de sus-stânga (kl) până jos-dreapta (ml); `sag`: × 10 la coborâre, : 10 la urcare
const scara = (lum = '', sag = false, nume = false) => {
  const L = lum.split(' ');
  const o = UN.map((u, i) => ({ k: `u${u}`, w: u, ...(nume ? { l: NUME[i] } : {}), box: true, m: 24, x: X(i), y: 60 + i * 40, bg: culoare(u, i, L), lumina: L.includes(u) }));
  for (let i = 0; i < 6 && sag; i++) o.push({ k: `j${i}`, w: '× 10', m: 16, c: '#bbf7d0', x: X(i) + 26, y: 60 + i * 40 + 42 }, { k: `s${i}`, w: ': 10', m: 16, c: '#bfdbfe', x: X(i) + 58, y: 60 + i * 40 - 2 });
  if (sag) o.push(et('lj', '↓ în jos: înmulțim cu 10', 450, 34, '#bbf7d0', 20), et('ls', '↑ în sus: împărțim la 10', 450, 84, '#bfdbfe', 20));
  return o;
};
// scara pe un rând, sus pe tablă (și capul tabelului unităților)
const rand7 = (lum = '') => UN.map((u, i) => ({ k: `u${u}`, w: u, box: true, m: 24, x: X(i), y: 45, bg: culoare(u, i, lum.split(' ')), lumina: lum.split(' ').includes(u) }));
const op = (w, de, la) => et('op', w, (X(UN.indexOf(de)) + X(UN.indexOf(la))) / 2, 98, '#fde68a', 22);
// tabelul unităților: cifre = 'l:2 dl:3 cl:5 ml:0'; zerourile care țin locul se scriu cu * (galbene)
const tabel = (lum, cifre) => [...rand7(lum), ...cifre.split(' ').map((c) => {
  const [u, v] = c.split(':');
  const nou = v.endsWith('*');
  return { k: `c${u}`, w: v.replace('*', ''), box: true, m: 40, x: X(UN.indexOf(u)), y: 115, bg: nou ? '#fde68a' : '#fffbea', lumina: nou };
})];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre unitățile de măsură pentru volumul lichidelor: litrul, unitățile mai mari și mai mici decât el, transformările și compararea vaselor.', s: { obiecte: [ob('lapte', '🥛', '', 230, 160, 100), ob('galeata', '🪣', '', 400, 165, 100)] } },
  { c: 'C', poza: 'gandeste', t: 'Sticla mare de apă are doi litri, iar sticluța mea de școală are cinci sute de mililitri. De câte ori umplu sticluța din sticla mare?', s: { obiecte: [ob('mare', '🍶', '2 l', 200, 150, 100), ob('mica', '🧴', '500 ml', 424, 150, 80)] } },
  { c: 'B', poza: 'bucuros', t: 'Întrebare bună! Litrii și mililitrii nu se pot compara direct. Până la sfârșitul lecției vei ști să scrii totul în aceeași unitate și vei afla singur răspunsul.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Capacitatea unui vas este cantitatea de lichid care încape în el. Pentru volumul lichidelor, unitatea principală de măsură este litrul. Se scrie prescurtat cu litera L mică.', s: { obiecte: [ob('a', '🥛', 'cutie: 1 l', 140, 140, 80), ob('b', '🪣', 'găleată: 10 l', 312, 140, 80), ob('c', '🛢️', 'butoi: 100 l', 484, 140, 80)], creta: ['litrul: l'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Știi deja că două sticle de jumătate de litru fac un litru, iar patru pahare de un sfert de litru fac tot un litru. Lichidele le măsurăm cu vase gradate, pe care sunt trase liniuțe.', s: { obiecte: [ob('j', '🧴', 'jumătate de litru', 170, 130, 70), ob('s', '🥤', 'un sfert de litru', 454, 130, 70)], creta: ['1 l = 2 jumătăți de litru', '1 l = 4 sferturi de litru'], cretaY: 250 } },
  { c: 'B', q: { text: 'Ce este capacitatea unui vas?', var: ['cât lichid încape în el', 'cât de greu este vasul', 'cât de înalt este vasul'], corect: 'cât lichid încape în el', bine: 'Corect! Capacitatea ne spune cât lichid încape în vas, de exemplu un litru.', rau: 'Capacitatea nu e greutatea și nici înălțimea. Ea ne spune cât lichid încape în vas.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'Câte pahare de un sfert de litru umple o cutie de un litru?', var: [4, 2, 10], corect: 4, bine: 'Bravo! Un litru are patru sferturi, deci umple patru pahare.', rau: 'Un sfert înseamnă una din patru părți egale. Un litru umple patru pahare de un sfert.' } },

  // Multiplii și submultiplii litrului
  { cap: 2, c: 'B', poza: 'arata', t: 'Unitățile mai mici decât litrul se numesc submultipli. Decilitrul este a zecea parte dintr-un litru, centilitrul a suta parte, iar mililitrul a mia parte. De aceea un litru are zece decilitri, o sută de centilitri și o mie de mililitri.', s: { obiecte: [...rand7('l dl cl ml'), et('d', 'deci = a zecea parte', 312, 140, '#bfdbfe'), et('c', 'centi = a suta parte', 312, 200, '#bfdbfe'), et('m', 'mili = a mia parte', 312, 260, '#bfdbfe')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Unitățile mai mari decât litrul se numesc multipli. Decalitrul are zece litri, hectolitrul are o sută de litri, iar kilolitrul are o mie de litri.', s: { obiecte: [...rand7('kl hl dal l'), et('d', 'deca = zece', 312, 140, '#bbf7d0'), et('h', 'hecto = o sută', 312, 200, '#bbf7d0'), et('k', 'kilo = o mie', 312, 260, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Așezăm unitățile pe o scară: sus cea mai mare, kilolitrul, jos cea mai mică, mililitrul. Simbolurile se scriu cu litere mici și fără punct. Atenție: simbolul decalitrului are trei litere, iar al decilitrului doar două.', s: { obiecte: scara('l', false, true) } },
  { c: 'B', poza: 'arata', t: 'Între două trepte vecine, unitatea de sus este de zece ori mai mare decât cea de jos. Decalitrul are zece litri, litrul are zece decilitri, decilitrul are zece centilitri.', s: { obiecte: scara('', true) } },
  { c: 'C', poza: 'gandeste', t: 'Și unde se folosesc unitățile acestea? N-am văzut niciodată un hectolitru.' },
  { c: 'B', poza: 'arata', t: 'Hectolitrii apar la butoaie mari și la rezervoare, iar kilolitrii la cisterne și piscine. Mililitrii îi vezi pe sticluțele de sirop și pe tuburile de pastă de dinți, iar centilitrii pe unele sticle mici.', s: { obiecte: [ob('a', '🛢️', 'butoi: hl', 110, 140, 70), ob('b', '🚛', 'cisternă: kl', 250, 140, 70), ob('c', '🧴', 'sirop: ml', 390, 140, 70), ob('d', '🍾', 'sticlă: cl', 530, 140, 70)] } },
  { c: 'B', q: { text: 'Câți litri are un hectolitru?', var: [100, 10, 1000], corect: 100, bine: 'Bravo! Hecto înseamnă o sută: un hectolitru are o sută de litri.', rau: 'Hecto înseamnă o sută. Deca ar fi zece, iar kilo, o mie.' }, s: { obiecte: rand7('hl dal l') } },
  { c: 'B', q: { text: 'Care unitate este de zece ori mai mică decât litrul?', var: ['decilitrul', 'decalitrul', 'mililitrul'], corect: 'decilitrul', bine: 'Corect! Deci înseamnă a zecea parte. Decalitrul, cu A, este de zece ori mai mare.', rau: 'Decilitrul, cu I, este a zecea parte dintr-un litru. Decalitrul, cu A, este de zece ori mai mare.' }, s: { obiecte: rand7('dal l dl') } },

  // Spre unități mai mici
  { cap: 3, c: 'B', poza: 'arata', t: 'Când trecem la o unitate mai mică, coborâm pe scară și înmulțim: cu zece pentru o treaptă, cu o sută pentru două trepte, cu o mie pentru trei trepte. Doi litri în decilitri: o treaptă, deci douăzeci de decilitri.', s: { obiecte: [...rand7('l dl'), op('× 10', 'l', 'dl')], creta: ['2 l = ? dl', '2 × 10 = 20', '!2 l = 20 dl'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Un butoi are trei hectolitri. Câți litri sunt? De la hectolitri la litri coborâm două trepte și înmulțim cu o sută: trei sute de litri.', s: { obiecte: [...rand7('hl dal l'), op('× 100', 'hl', 'l')], creta: ['3 hl = ? l', '3 × 100 = 300', '!3 hl = 300 l'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă sunt patru trepte, de la decalitri la mililitri?' },
  { c: 'B', poza: 'arata', t: 'Numeri treptele și pui câte un zero pentru fiecare. De la decalitru la mililitru sunt patru trepte, deci înmulțim cu zece mii. Un decalitru are zece mii de mililitri.', s: { obiecte: [...rand7('dal l dl cl ml'), op('× 10 000', 'dal', 'ml')], creta: ['1 dal = 10 l = 10 000 ml'], cretaY: 150 } },
  { c: 'B', q: { text: '5 l = ? ml', rostit: 'Câți mililitri au cinci litri?', var: ['5 000', '500', '50'], corect: '5 000', bine: 'Bravo! Trei trepte în jos, deci înmulțim cu o mie: cinci mii de mililitri.', rau: 'Un litru are o mie de mililitri, deci cinci litri au cinci mii de mililitri.' }, s: { obiecte: rand7('l dl cl ml'), creta: ['5 l = ? ml'], cretaY: 150 } },
  { c: 'B', q: { text: '7 dal = ? l', rostit: 'Câți litri au șapte decalitri?', var: [70, 700, 7], corect: 70, bine: 'Corect! Un decalitru are zece litri, deci șapte decalitri au șaptezeci de litri.', rau: 'De la decalitru la litru coborâm o treaptă: șapte ori zece fac șaptezeci.' }, s: { obiecte: rand7('dal l'), creta: ['7 dal = ? l'], cretaY: 150 } },

  // Spre unități mai mari
  { cap: 4, c: 'B', poza: 'arata', t: 'Când trecem la o unitate mai mare, urcăm pe scară și împărțim. Șase mii de mililitri în litri: urcăm trei trepte și împărțim la o mie. Obținem șase litri.', s: { obiecte: [...rand7('l dl cl ml'), op(': 1 000', 'l', 'ml')], creta: ['6 000 ml = ? l', '6 000 : 1 000 = 6', '!6 000 ml = 6 l'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Când numărul se termină în zerouri, împărțirea la zece, la o sută sau la o mie înseamnă să tăiem unul, două sau trei zerouri. Opt sute de litri fac opt hectolitri: tăiem două zerouri.', s: { obiecte: [...rand7('hl dal l'), op(': 100', 'hl', 'l')], creta: ['800 l = ? hl', '800 : 100 = 8', '!800 l = 8 hl'], cretaY: 150 } },
  { c: 'B', q: { text: '90 cl = ? dl', rostit: 'Câți decilitri sunt în nouăzeci de centilitri?', var: [9, 900, 90], corect: 9, bine: 'Bravo! Decilitrul e mai mare, urcăm o treaptă și împărțim la zece: nouă decilitri.', rau: 'De la centilitri la decilitri urcăm o treaptă. Nouăzeci împărțit la zece fac nouă.' }, s: { obiecte: rand7('dl cl'), creta: ['90 cl = ? dl'], cretaY: 150 } },
  { c: 'B', q: { text: '3 000 l = ? kl', rostit: 'Câți kilolitri sunt în trei mii de litri?', var: [3, 30, 300], corect: 3, bine: 'Corect! Urcăm trei trepte și împărțim la o mie: trei kilolitri.', rau: 'Kilolitrul are o mie de litri. Trei mii împărțit la o mie fac trei.' }, s: { obiecte: rand7('kl hl dal l'), creta: ['3 000 l = ? kl'], cretaY: 150 } },

  // Cantități cu două unități
  { cap: 5, c: 'B', poza: 'arata', t: 'Unele cantități se scriu cu două unități. Ne ajută tabelul unităților: fiecare cifră stă în coloana ei. Doi litri și trei sute cincizeci de mililitri: doi la litri, iar trei sute cincizeci se termină la mililitri. Citim: două mii trei sute cincizeci de mililitri.', s: { obiecte: tabel('l ml', 'l:2 dl:3 cl:5 ml:0'), creta: ['2 l 350 ml = 2 350 ml'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Invers: trei mii două sute cincizeci de mililitri. Ultimele trei cifre sunt mililitrii, iar ce rămâne în față sunt litrii. Avem trei litri și două sute cincizeci de mililitri.', s: { obiecte: tabel('l ml', 'l:3 dl:2 cl:5 ml:0'), creta: ['3 250 ml = 3 l 250 ml'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Atenție la coloanele goale! Cinci litri și patruzeci de mililitri: patruzeci ocupă doar centilitrii și mililitrii, iar la decilitri scriem zero. Obținem cinci mii patruzeci de mililitri.', s: { obiecte: tabel('l ml', 'l:5 dl:0* cl:4 ml:0'), creta: ['5 l 40 ml = 5 040 ml'], cretaY: 190 } },
  { c: 'B', q: { text: '1 l 500 ml = ? ml', rostit: 'Câți mililitri au un litru și cinci sute de mililitri?', var: ['1 500', '1 050', '150'], corect: '1 500', bine: 'Bravo! O mie de mililitri plus cinci sute fac o mie cinci sute.', rau: 'Un litru are o mie de mililitri. Adăugăm cinci sute: o mie cinci sute de mililitri.' }, s: { obiecte: rand7('l ml'), creta: ['1 l 500 ml = ? ml'], cretaY: 150 } },
  { c: 'B', q: { text: '2 075 ml = 2 l și ? ml', rostit: 'Două mii șaptezeci și cinci de mililitri înseamnă doi litri și încă câți mililitri?', var: [75, 750, 207], corect: 75, bine: 'Corect! Două mii de mililitri fac doi litri, iar șaptezeci și cinci de mililitri rămân.', rau: 'Despărțim: două mii de mililitri, adică doi litri, și încă șaptezeci și cinci de mililitri.' }, s: { creta: ['2 075 ml = 2 l ? ml'], cretaY: 150 } },

  // Comparăm capacități
  { cap: 6, c: 'B', poza: 'arata', t: 'Comparăm doar cantități scrise în aceeași unitate. Acum putem răspunde colegului: doi litri înseamnă două mii de mililitri. Două mii împărțit la cinci sute fac patru: sticluța se umple de patru ori.', s: { obiecte: [ob('mare', '🍶', '2 l', 160, 110, 90), ob('mica', '🧴', '500 ml', 464, 110, 70)], creta: ['2 l = 2 000 ml', '2 000 ml : 500 ml = 4'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Ordonăm trei vase: un ibric de doisprezece decilitri, o cutie de suc de un litru și un borcan de nouă sute de mililitri. În mililitri: o mie două sute, o mie, nouă sute. Cel mai încăpător este ibricul.', s: { obiecte: [ob('v1', '🫖', 'ibricul: 12 dl', 110, 80, 70), ob('v2', '🧃', 'cutia: 1 l', 312, 80, 70), ob('v3', '🫙', 'borcanul: 900 ml', 514, 80, 70)], creta: ['12 dl = 1 200 ml', '1 l = 1 000 ml', '1 200 ml > 1 000 ml > 900 ml'], cretaY: 190 } },
  { c: 'B', q: { text: '4 l ? 3 900 ml', rostit: 'Ce semn punem între patru litri și trei mii nouă sute de mililitri?', var: ['>', '<', '='], corect: '>', bine: 'Bravo! Patru litri au patru mii de mililitri, mai mult decât trei mii nouă sute.', rau: 'Transformăm: patru litri înseamnă patru mii de mililitri. Patru mii este mai mare, deci punem semnul mai mare.' }, s: { obiecte: [], creta: ['4 l ? 3 900 ml'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care vas are capacitatea cea mai mare: 2 l, 18 dl sau 2 100 ml?', rostit: 'Care vas are capacitatea cea mai mare: unul de doi litri, unul de optsprezece decilitri sau unul de două mii o sută de mililitri?', var: ['2 100 ml', '2 l', '18 dl'], corect: '2 100 ml', bine: 'Corect! În mililitri: două mii, o mie opt sute și două mii o sută. Cel mai mult încape în ultimul vas.', rau: 'Scriem totul în mililitri: doi litri fac două mii, optsprezece decilitri fac o mie opt sute. Două mii o sută este cel mai mare.' }, s: { creta: ['2 l = ? ml', '18 dl = ? ml'], cretaY: 150 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: decalitrul și decilitrul. Între ei sunt două trepte, cu litrul la mijloc. De aceea un decalitru are o sută de decilitri, nu zece.', s: { obiecte: rand7('dal l dl'), creta: ['1 dal = 10 l', '1 l = 10 dl', '1 dal = 100 dl'], cretaY: 130 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: direcția. Cineva a scris că patruzeci de decilitri fac patru sute de litri. Litrul e mai mare, deci numărul trebuie să scadă: patru litri. Verifică mereu: unitate mai mare, număr mai mic. Și fă proba pe drumul invers.', s: { obiecte: [], creta: ['✘ 40 dl = 400 l', '✔ 40 dl = 4 l', 'proba: 4 l = 40 dl'], cretaY: 130 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: zeroul uitat. Patru litri și șaizeci de mililitri nu fac patru sute șaizeci de mililitri, ci patru mii șaizeci.', s: { obiecte: tabel('l ml', 'l:4 dl:0* cl:6 ml:0'), creta: ['✘ 4 l 60 ml = 460 ml', '✔ 4 l 60 ml = 4 060 ml'], cretaY: 190 } },
  { c: 'B', q: { text: '3 dal = ? dl', rostit: 'Câți decilitri au trei decalitri?', var: [300, 30, 3], corect: 300, bine: 'Bravo! Două trepte în jos, deci înmulțim cu o sută: trei sute de decilitri.', rau: 'Decalitru, litru, decilitru: două trepte. Înmulțim cu o sută și obținem trei sute.' }, s: { obiecte: rand7('dal l dl'), creta: ['3 dal = ? dl'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care transformare este corectă?', var: ['2 l 5 ml = 2 005 ml', '2 l 5 ml = 25 ml', '2 l 5 ml = 2 500 ml'], corect: '2 l 5 ml = 2 005 ml', bine: 'Corect! Două mii de mililitri plus cinci fac două mii cinci. Zerourile țin locul sutelor și zecilor.', rau: 'Doi litri au două mii de mililitri. Adăugăm doar cinci: două mii cinci mililitri.' }, s: { obiecte: [], creta: [] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Lichidele le măsurăm cu vase gradate: cana gradată din bucătărie, cilindrul gradat din laborator, seringa dozatoare pentru medicamente. La benzinărie, pompa măsoară litrii de combustibil.', s: { obiecte: [ob('i1', '🫗', 'cana gradată', 170, 90, 64), ob('i2', '🧪', 'cilindrul gradat', 454, 90, 64), ob('i3', '💉', 'seringa dozatoare', 170, 250, 64), ob('i4', '⛽', 'pompa de benzină', 454, 250, 64)] } },
  { c: 'B', poza: 'arata', t: 'Rezervorul din grădina bunicului are doi hectolitri. Bunicul îl umple cu o găleată de un decalitru. Transformăm totul în litri: rezervorul are două sute de litri, găleata zece.', s: { obiecte: [ob('rez', '🛢️', 'rezervorul: 2 hl', 170, 110, 90), ob('gal', '🪣', 'găleata: 1 dal', 454, 110, 90)], creta: ['2 hl = 200 l', '1 dal = 10 l'], cretaY: 240 } },
  { c: 'B', q: { text: 'Câte găleți pline toarnă bunicul?', var: [20, 2, 200], corect: 20, bine: 'Corect! Două sute de litri împărțit la zece litri fac douăzeci de găleți.', rau: 'Rezervorul are două sute de litri, găleata zece. Două sute împărțit la zece fac douăzeci.' } },
  { c: 'B', poza: 'arata', t: 'La serbare sunt șase sticle de suc, de câte doi litri. Sucul se toarnă în pahare de câte doi decilitri. Șase sticle au doisprezece litri, adică o sută douăzeci de decilitri.', s: { obiecte: [ob('st', '🧃', '6 sticle de câte 2 l', 170, 110, 80), ob('ph', '🥤', 'un pahar: 2 dl', 454, 110, 80)], creta: ['6 × 2 l = 12 l', '12 l = 120 dl'], cretaY: 240 } },
  { c: 'B', q: { text: 'Câte pahare se umplu?', var: [60, 12, 6], corect: 60, bine: 'Bravo! O sută douăzeci de decilitri împărțit la doi fac șaizeci de pahare.', rau: 'Avem o sută douăzeci de decilitri, iar un pahar are doi. O sută douăzeci împărțit la doi fac șaizeci.' } },
  { c: 'B', poza: 'arata', t: 'Socotim și cu două unități. În oală sunt un litru și cinci sute de mililitri de apă. Mai turnăm opt sute de mililitri. O mie cinci sute plus opt sute fac două mii trei sute de mililitri, adică doi litri și trei sute de mililitri.', s: { obiecte: [ob('oala', '🍲', '', 540, 70, 70)], creta: ['1 l 500 ml + 800 ml', '1 500 ml + 800 ml = 2 300 ml', '2 300 ml = 2 l 300 ml'], cretaY: 130 } },
  { c: 'B', q: { text: 'Un vas are 5 l de apă. Scoatem 1 l 200 ml. Câtă apă rămâne?', rostit: 'Un vas are cinci litri de apă. Scoatem un litru și două sute de mililitri. Câtă apă rămâne?', var: ['3 l 800 ml', '4 l 800 ml', '3 l 200 ml'], corect: '3 l 800 ml', bine: 'Corect! Cinci mii minus o mie două sute fac trei mii opt sute de mililitri, adică trei litri și opt sute de mililitri.', rau: 'Scriem totul în mililitri: cinci mii minus o mie două sute fac trei mii opt sute, adică trei litri și opt sute de mililitri.' }, s: { obiecte: [], creta: ['5 l = 5 000 ml', '1 l 200 ml = 1 200 ml'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Aduc totul la aceeași unitate, apoi compar sau socotesc. Spre unități mai mici înmulțesc, spre unități mai mari împart.', s: { obiecte: scara('', true), creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Capacitatea unui vas: cât lichid încape în el. Unitatea principală: litrul.', 'Submultiplii: decilitrul, centilitrul, mililitrul. Multiplii: decalitrul, hectolitrul, kilolitrul.', 'Între două trepte vecine: de 10 ori mai mare.', 'Un litru are 1 000 de mililitri; un hectolitru are 100 de litri.', 'Spre o unitate mai mică înmulțim, spre una mai mare împărțim.', 'Comparăm vasele doar după ce le scriem în aceeași unitate.'] } } },
  { c: 'B', poza: 'arata', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Capacitate: cât lichid încape într-un vas.', 'Multiplu: unitate mai mare decât litrul.', 'Submultiplu: unitate mai mică decât litrul.', 'Transformare: aceeași cantitate scrisă în altă unitate.', 'Vas gradat: vas cu liniuțe pentru măsurat.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Capacitatea unui vas este cantitatea de lichid care încape în el. Unitatea principală pentru volumul lichidelor este litrul (l).',
    'Submultiplii litrului: decilitrul (dl), centilitrul (cl), mililitrul (ml). Multiplii: decalitrul (dal), hectolitrul (hl), kilolitrul (kl).',
    'Scara: kl, hl, dal, l, dl, cl, ml. Fiecare unitate este de 10 ori mai mare decât cea de sub ea.',
    '1 l = 10 dl = 100 cl = 1 000 ml; 1 dal = 10 l; 1 hl = 100 l; 1 kl = 1 000 l.',
    'Spre o unitate mai mică înmulțim cu 10, 100, 1 000 (câte trepte coborâm); spre una mai mare împărțim.',
    'Cantități cu două unități: 2 l 350 ml = 2 350 ml; 5 l 40 ml = 5 040 ml (zeroul ține locul).',
    'Comparăm capacitățile vaselor numai după ce le scriem în aceeași unitate.',
  ],
  cuvinte: [
    { cuvant: 'capacitate', sens: 'cât lichid încape într-un vas' },
    { cuvant: 'multiplu', sens: 'unitate mai mare decât unitatea principală (dal, hl, kl)' },
    { cuvant: 'submultiplu', sens: 'unitate mai mică decât unitatea principală (dl, cl, ml)' },
    { cuvant: 'transformare', sens: 'scrierea aceleiași cantități în altă unitate' },
    { cuvant: 'vas gradat', sens: 'vas cu liniuțe care arată cantitatea de lichid' },
  ],
  intrebari: [
    { q: '3 l 80 ml = ? ml', r: '3 080 ml' },
    { q: '700 l = ? hl', r: '7 hl' },
    { q: 'Care vas încape mai mult: unul de 15 dl sau unul de 1 l 400 ml?', r: 'cel de 15 dl (1 500 ml > 1 400 ml)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spre o unitate mai mică cobori pe scară și înmulțești cu zece la fiecare treaptă. Spre o unitate mai mare urci și împarți la zece.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care este unitatea principală pentru volumul lichidelor?', undefined, 'litrul', ['mililitrul', 'kilogramul'], 'Pe cutia de lapte scrie: un litru.'),
    e('1 dal = ? l', 'Câți litri are un decalitru?', 10, [100, 1000], 'Deca înseamnă zece.'),
    e('4 l = ? dl', 'Câți decilitri au patru litri?', 40, [400, 4], 'Un litru are zece decilitri.'),
    e('Care unitate este un submultiplu al litrului?', undefined, 'centilitrul', ['hectolitrul', 'decalitrul'], 'Submultiplii sunt mai mici decât litrul.'),
    // mediu
    e('6 hl = ? l', 'Câți litri au șase hectolitri?', 600, [60, 6000], 'Un hectolitru are o sută de litri.'),
    e('9 000 ml = ? l', 'Câți litri sunt în nouă mii de mililitri?', 9, [90, 900], 'Urci trei trepte: împarți la o mie.'),
    e('50 dl = ? l', 'Câți litri sunt în cincizeci de decilitri?', 5, [500, 50], 'Litrul e mai mare: împarți la zece.'),
    e('2 l 750 ml = ? ml', 'Câți mililitri au doi litri și șapte sute cincizeci de mililitri?', '2 750', ['2 075', '275'], 'Doi litri au două mii de mililitri.'),
    e('3 l 9 ml = ? ml', 'Câți mililitri au trei litri și nouă mililitri?', '3 009', ['3 090', '39'], 'Zerourile țin locul decilitrilor și centilitrilor.'),
    e('5 l ? 4 800 ml', 'Ce semn punem între cinci litri și patru mii opt sute de mililitri?', '>', ['<', '='], 'Transformă litrii în mililitri, apoi compară.'),
    // de gândire
    e('1 dal = ? dl', 'Câți decilitri are un decalitru?', 100, [10, 1], 'Între decalitru și decilitru sunt două trepte.'),
    e('O sticlă de 2 l umple pahare de 250 ml. Câte pahare?', 'O sticlă de doi litri umple pahare de câte două sute cincizeci de mililitri. Câte pahare umple?', 8, [4, 10], 'Doi litri au două mii de mililitri.'),
    e('Un bidon are 1 dal de apă. Câte sticle de 500 ml umple?', 'Un bidon are un decalitru de apă. Câte sticle de câte cinci sute de mililitri umple?', 20, [2, 50], 'Un decalitru are zece litri, iar un litru umple două sticle.'),
    e('Care vas încape cel mai puțin: 3 l, 25 dl, 2 800 ml?', 'Care vas încape cel mai puțin: unul de trei litri, unul de douăzeci și cinci de decilitri sau unul de două mii opt sute de mililitri?', '25 dl', ['3 l', '2 800 ml'], 'Scrie totul în mililitri.'),
  ];
}
