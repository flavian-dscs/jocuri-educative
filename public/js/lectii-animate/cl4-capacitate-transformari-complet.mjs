// Matematică, clasa a IV-a (varianta Completă): Unități pentru volumul lichidelor – transformări, pe larg. De ce comparăm doar în
// aceeași unitate (1 l față de 400 ml); scara litrului (multipli și submultipli), × 10 în jos și : 10 în sus; centilitrul de pe
// sticlele mici; tabelul unităților, în ambele sensuri (2 l 350 ml = 2 350 ml, 1 600 l = 1 kl 600 l); proba prin drumul invers;
// compararea capacităților a trei vase; adunare cu transformare; capcanele (decalitru / decilitru, direcția greșită, zeroul
// uitat); vasele gradate; probleme cu rezervorul și găleata, sticlele și paharele. Doar numere naturale. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-capacitate-transformari-complet', baza: 'cl4-capacitate-transformari', titlu: 'Unități pentru volumul lichidelor: transformări', icon: '🥛', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-volum-transformari'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const UN = ['kl', 'hl', 'dal', 'l', 'dl', 'cl', 'ml'];
const X = (i) => 60 + i * 84;
const culoare = (u, i, L) => (L.includes(u) ? '#fde68a' : i < 3 ? '#bbf7d0' : i > 3 ? '#bfdbfe' : '#fff');
const et = (k, w, x, y, bg = '#fff', m = 22) => ({ k, w, box: true, bg, m, x, y });
// scara în trepte, de sus-stânga (kl) până jos-dreapta (ml); `sag` = 'ambele': × 10 la coborâre, : 10 la urcare
const scara = (lum = '', sag = '') => {
  const L = lum.split(' ');
  const o = UN.map((u, i) => ({ k: `u${u}`, w: u, box: true, m: 24, x: X(i), y: 70 + i * 40, bg: culoare(u, i, L), lumina: L.includes(u) }));
  for (let i = 0; i < 6 && sag; i++) o.push({ k: `j${i}`, w: '× 10', m: 16, c: '#bbf7d0', x: X(i) + 26, y: 70 + i * 40 + 42 }, { k: `s${i}`, w: ': 10', m: 16, c: '#bfdbfe', x: X(i) + 58, y: 70 + i * 40 - 2 });
  if (sag) o.push(et('lj', '↓ în jos: înmulțim cu 10', 450, 40, '#bbf7d0', 20), et('ls', '↑ în sus: împărțim la 10', 450, 90, '#bfdbfe', 20));
  return o;
};
// scara pe un rând, sus pe tablă (și capul de tabel al tabelului unităților)
const rand7 = (lum = '') => UN.map((u, i) => ({ k: `u${u}`, w: u, box: true, m: 24, x: X(i), y: 45, bg: culoare(u, i, lum.split(' ')), lumina: lum.split(' ').includes(u) }));
const op = (w, de, la) => et('op', w, (X(UN.indexOf(de)) + X(UN.indexOf(la))) / 2, 98, '#fde68a', 22);
// tabelul unităților: cifre = 'l:2 dl:3 cl:5 ml:0'; zerourile adăugate de noi se scriu cu * (galbene)
const tabel = (lum, cifre) => [...rand7(lum), ...cifre.split(' ').map((c) => {
  const [u, v] = c.split(':');
  const nou = v.endsWith('*');
  return { k: `c${u}`, w: v.replace('*', ''), box: true, m: 40, x: X(UN.indexOf(u)), y: 115, bg: nou ? '#fde68a' : '#fffbea', lumina: nou };
})];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg transformările unităților de volum pentru lichide. Comparăm capacitățile vaselor și rezolvăm probleme cu sticle, găleți și rezervoare.' },
  { c: 'C', poza: 'gandeste', t: 'Pe cutia de lapte scrie un litru, iar pe borcanul de iaurt scrie patru sute de mililitri. Patru sute e mai mult decât unu, deci în borcan e mai mult?', s: { obiecte: [{ k: 'lapte', e: '🥛', m: 90, x: 170, y: 110, l: '1 l' }, { k: 'iaurt', e: '🫙', m: 90, x: 454, y: 110, l: '400 ml' }] } },
  { c: 'B', poza: 'arata', t: 'Atenție! Nu comparăm numerele când unitățile sunt diferite. Un litru înseamnă o mie de mililitri, iar o mie e mai mult decât patru sute. Cutia de lapte are mai mult.', s: { creta: ['1 l = 1 000 ml', '1 000 ml > 400 ml'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Pentru astfel de transformări folosim scara litrului. Litrul este unitatea principală. Submultiplii lui sunt decilitrul, centilitrul și mililitrul. Multiplii lui sunt decalitrul, hectolitrul și kilolitrul.', s: { obiecte: [...scara('l'), et('mul', 'multiplii litrului', 450, 60, '#bbf7d0', 22), et('sub', 'submultiplii litrului', 170, 320, '#bfdbfe', 22)], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Între două trepte vecine, unitatea de sus este de zece ori mai mare decât cea de jos. Când coborâm o treaptă, înmulțim cu zece. Când urcăm o treaptă, împărțim la zece.', s: { obiecte: scara('', 'ambele') } },
  { c: 'B', poza: 'arata', t: 'Peste două trepte folosim o sută, iar peste trei trepte, o mie. De la litru la mililitru sunt trei trepte, așa că un litru are o mie de mililitri.', s: { obiecte: rand7('l dl cl ml'), creta: ['1 treaptă → 10', '2 trepte → 100', '3 trepte → 1 000'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Centilitrul apare des pe sticlele mici. O sticluță de douăzeci și cinci de centilitri are două sute cincizeci de mililitri: coborâm o treaptă și înmulțim cu zece.', s: { obiecte: [...rand7('cl ml'), op('× 10', 'cl', 'ml')], creta: ['25 cl = ? ml', '25 × 10 = 250', '!25 cl = 250 ml'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Și aici ne ajută tabelul unităților. Trei hectolitri în litri: scriem trei la hectolitri, apoi zero la decalitri și zero la litri. Obținem trei sute de litri.', s: { obiecte: tabel('hl l', 'hl:3 dal:0* l:0*'), creta: ['3 hl = 300 l'], cretaY: 190 } },
  { c: 'B', q: { text: '6 l = ? cl', rostit: 'Câți centilitri au șase litri?', var: [600, 60, 6000], corect: 600, bine: 'Bravo! De la litri la centilitri coborâm două trepte și înmulțim cu o sută: șase sute de centilitri.', rau: 'Numără treptele: litru, decilitru, centilitru. Sunt două, deci înmulțim cu o sută: șase sute.' }, s: { obiecte: rand7('l dl cl'), creta: ['6 l = ? cl'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Acum urcăm. O cisternă are patru mii de litri. Câți kilolitri înseamnă asta? Urcăm trei trepte și împărțim la o mie: patru kilolitri.', s: { obiecte: [...rand7('kl hl dal l'), op(': 1 000', 'kl', 'l')], creta: ['4 000 l = ? kl', '4 000 : 1 000 = 4', '!4 000 l = 4 kl'], cretaY: 150 } },
  { c: 'B', q: { text: '900 cl = ? l', rostit: 'Câți litri sunt în nouă sute de centilitri?', var: [9, 90, 900], corect: 9, bine: 'Corect! De la centilitri la litri urcăm două trepte și împărțim la o sută: nouă litri.', rau: 'Litrul e mai mare, deci urcăm: centilitru, decilitru, litru. Sunt două trepte, așa că împărțim la o sută și obținem nouă.' }, s: { obiecte: rand7('l dl cl'), creta: ['900 cl = ? l'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Cantitățile cu două unități le scriem în tabel. Doi litri și trei sute cincizeci de mililitri: doi stă la litri, iar trei sute cincizeci se termină la mililitri. Citim tot numărul: două mii trei sute cincizeci de mililitri.', s: { obiecte: tabel('l ml', 'l:2 dl:3 cl:5 ml:0'), creta: ['2 l 350 ml = 2 350 ml'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Și invers: o mie șase sute de litri. Ultima cifră stă la litri, iar cifra din coloana kilolitrilor ne arată un kilolitru. Avem deci un kilolitru și șase sute de litri.', s: { obiecte: tabel('kl l', 'kl:1 hl:6 dal:0 l:0'), creta: ['1 600 l = 1 kl 600 l'], cretaY: 190 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Transformă în decilitri: trei litri și cinci decilitri.', s: { obiecte: rand7('l dl'), creta: ['3 l 5 dl = ? dl'], cretaY: 190 } },
  { c: 'C', poza: 'gandeste', t: 'Trei litri au treizeci de decilitri. Încă cinci… Treizeci și cinci de decilitri!' },
  { c: 'B', poza: 'bucuros', t: 'Corect! Hai să facem și proba, pe drumul invers. Treizeci și cinci de decilitri înseamnă trei grupe de câte zece decilitri, adică trei litri, și încă cinci decilitri.', s: { obiecte: tabel('l dl', 'l:3 dl:5'), creta: ['3 l 5 dl = 35 dl', 'proba: 35 dl = 3 l 5 dl'], cretaY: 190 } },
  { c: 'B', q: { text: '5 l 40 ml = ? ml', rostit: 'Cinci litri și patruzeci de mililitri. Câți mililitri sunt în total?', var: ['5 040', '5 400', '540'], corect: '5 040', bine: 'Bravo! Cinci litri au cinci mii de mililitri. Cu încă patruzeci, fac cinci mii patruzeci. La decilitri scriem zero.', rau: 'După litri urmează trei coloane: decilitri, centilitri, mililitri. Patruzeci ocupă doar două, deci la decilitri scriem zero: cinci mii patruzeci.' }, s: { obiecte: rand7('l ml'), creta: ['5 l 40 ml = ? ml'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Comparăm capacitățile a trei vase: un ibric de doisprezece decilitri, o cutie de suc de un litru și un borcan de nouă sute de mililitri. Le scriem pe toate în mililitri: o mie două sute, o mie și nouă sute.', s: { obiecte: [{ k: 'v1', e: '🫖', m: 70, x: 110, y: 80, l: 'ibricul: 12 dl' }, { k: 'v2', e: '🧃', m: 70, x: 312, y: 80, l: 'cutia de suc: 1 l' }, { k: 'v3', e: '🫙', m: 70, x: 514, y: 80, l: 'borcanul: 900 ml' }], creta: ['12 dl = 1 200 ml', '1 l = 1 000 ml', '900 ml'], cretaY: 200 } },
  { c: 'B', q: { text: 'Care vas are capacitatea cea mai mare?', var: ['ibricul', 'cutia de suc', 'borcanul'], corect: 'ibricul', bine: 'Corect! O mie două sute de mililitri e cel mai mult. În ordine: ibricul, cutia de suc, apoi borcanul.', rau: 'Scrise în mililitri: ibricul are o mie două sute, cutia o mie, borcanul nouă sute. Cel mai mult încape în ibric.' } },
  { c: 'B', poza: 'arata', t: 'Socotim ca la lungimi. În oală punem un litru și cinci sute de mililitri de apă, apoi încă opt sute de mililitri. O mie cinci sute plus opt sute fac două mii trei sute de mililitri, adică doi litri și trei sute de mililitri.', s: { obiecte: [{ k: 'oala', e: '🍲', m: 70, x: 540, y: 60 }], creta: ['1 l 500 ml + 800 ml', '1 500 + 800 = 2 300 ml', '2 300 ml = 2 l 300 ml'], cretaY: 130 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: decalitrul și decilitrul. Decalitrul are zece litri, iar decilitrul este de zece ori mai mic decât litrul. Între ei sunt două trepte, așa că un decalitru are o sută de decilitri!', s: { obiecte: rand7('dal l dl'), creta: ['1 dal = 10 l', '1 l = 10 dl', '1 dal = 100 dl'], cretaY: 130 } },
  { c: 'B', q: { text: '2 dal = ? dl', rostit: 'Câți decilitri au doi decalitri?', var: [200, 20, 2], corect: 200, bine: 'Bravo! De la decalitri la decilitri coborâm două trepte și înmulțim cu o sută: două sute de decilitri.', rau: 'Între decalitru și decilitru sunt două trepte: decalitru, litru, decilitru. Înmulțim cu o sută: două sute de decilitri.' }, s: { creta: ['2 dal = ? dl'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: direcția greșită. Cineva a scris că patruzeci de decilitri fac patru sute de litri. A înmulțit, deși trebuia să împartă! Litrul e mai mare, deci numărul trebuie să scadă: patru litri.', s: { obiecte: [], creta: ['✘ 40 dl = 400 l', '✔ 40 dl = 4 l'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: zeroul uitat. Patru litri și șaizeci de mililitri nu fac patru sute șaizeci de mililitri, ci patru mii șaizeci. După litri urmează trei cifre: zero, șase, zero.', s: { obiecte: tabel('l ml', 'l:4 dl:0* cl:6 ml:0'), creta: ['✘ 4 l 60 ml = 460 ml', '✔ 4 l 60 ml = 4 060 ml'], cretaY: 190 } },
  { c: 'B', q: { text: 'Care transformare este corectă?', var: ['3 l = 3 000 ml', '3 l = 300 ml', '30 ml = 3 l'], corect: '3 l = 3 000 ml', bine: 'Corect! Un litru are o mie de mililitri, deci trei litri au trei mii de mililitri.', rau: 'Un litru are o mie de mililitri, nu o sută. Trei litri au trei mii de mililitri.' }, s: { obiecte: [], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Lichidele le măsurăm cu vase gradate: cana gradată din bucătărie, cilindrul gradat din laborator, seringa dozatoare pentru medicamente. La benzinărie, pompa măsoară litrii de combustibil.', s: { obiecte: [{ k: 'i1', e: '🫗', m: 64, x: 170, y: 90, l: 'cana gradată: l, dl' }, { k: 'i2', e: '🧪', m: 64, x: 454, y: 90, l: 'cilindrul gradat: ml' }, { k: 'i3', e: '💉', m: 64, x: 170, y: 260, l: 'seringa dozatoare: ml' }, { k: 'i4', e: '⛽', m: 64, x: 454, y: 260, l: 'pompa de benzină: l' }] } },
  { c: 'B', poza: 'arata', t: 'O problemă. Rezervorul de apă din grădina bunicului are capacitatea de doi hectolitri. Bunicul îl umple cu o găleată de un decalitru.', s: { obiecte: [{ k: 'rez', e: '🛢️', m: 90, x: 170, y: 110, l: 'rezervorul: 2 hl' }, { k: 'gal', e: '🪣', m: 90, x: 454, y: 110, l: 'găleata: 1 dal' }] } },
  { c: 'B', q: { text: 'Câte găleți pline toarnă bunicul?', var: [20, 2, 200], corect: 20, bine: 'Corect! Doi hectolitri au două sute de litri, iar o găleată are zece litri. Două sute împărțit la zece fac douăzeci de găleți.', rau: 'Transformăm totul în litri: rezervorul are două sute de litri, găleata are zece litri. Două sute împărțit la zece fac douăzeci.' }, s: { creta: ['2 hl = 200 l', '1 dal = 10 l', '200 l : 10 l = ?'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Altă problemă. La serbare, doamna învățătoare are șase sticle de suc, de câte doi litri fiecare. Toarnă sucul în pahare de câte doi decilitri.', s: { obiecte: [{ k: 'st', e: '🧃', m: 80, x: 170, y: 110, l: '6 sticle de câte 2 l' }, { k: 'ph', e: '🥤', m: 80, x: 454, y: 110, l: 'un pahar: 2 dl' }], creta: [] } },
  { c: 'B', q: { text: 'Câte pahare se umplu?', var: [60, 12, 6], corect: 60, bine: 'Bravo! Șase sticle de doi litri au doisprezece litri, adică o sută douăzeci de decilitri. O sută douăzeci împărțit la doi fac șaizeci de pahare.', rau: 'Pas cu pas: șase ori doi fac doisprezece litri. Doisprezece litri au o sută douăzeci de decilitri. Împărțim la doi: șaizeci de pahare.' }, s: { creta: ['6 × 2 l = 12 l', '12 l = 120 dl', '120 dl : 2 dl = ?'], cretaY: 220 } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu: aduc cantitățile la aceeași unitate, apoi compar sau socotesc. Și verific: unitate mai mare, număr mai mic!', s: { obiecte: scara('', 'ambele'), creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile transformărilor de volum.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Transformări de volum', randuri: ['În jos pe scară: înmulțim cu 10.', 'În sus pe scară: împărțim la 10.', 'Un litru are 1 000 de mililitri.', 'Un decalitru are 100 de decilitri.', 'Comparăm vasele în aceeași unitate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adu cantitățile la aceeași unitate. În jos pe scară înmulțești cu zece la fiecare treaptă, în sus împarți la zece.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('7 l = ? dl', 'Câți decilitri au șapte litri?', 70, [700, 7], 'Un litru are zece decilitri.'),
    b('3 000 ml = ? l', 'Câți litri sunt în trei mii de mililitri?', 3, [30, 300], 'Un litru are o mie de mililitri: împarte la o mie.'),
    b('1 hl = ? l', 'Câți litri are un hectolitru?', 100, [10, 1000], 'Hecto înseamnă o sută.'),
    // mediu
    e('4 l 250 ml = ? ml', 'Câți mililitri au patru litri și două sute cincizeci de mililitri?', '4 250', ['4 025', '425'], 'Patru litri au patru mii de mililitri. Adaugă restul de mililitri.'),
    e('80 dl = ? l', 'Câți litri sunt în optzeci de decilitri?', 8, [800, 80], 'Litrul e mai mare: urci o treaptă și împarți la zece.'),
    e('2 l ? 1 900 ml', 'Compară: doi litri și o mie nouă sute de mililitri. Ce semn punem?', '>', ['<', '='], 'Transformă întâi litrii în mililitri, apoi compară numerele.'),
    // de gândire
    e('🪣 Un bidon are 1 dal de apă. Câte sticle de 500 ml umple?', 'Un bidon are un decalitru de apă. Câte sticle de câte cinci sute de mililitri umple?', 20, [2, 50], 'Un decalitru are zece litri. Un litru umple două sticle de cinci sute de mililitri.'),
    e('Dintr-un vas cu 5 l de apă scoatem 1 l 200 ml. Câtă apă rămâne?', 'Dintr-un vas cu cinci litri de apă scoatem un litru și două sute de mililitri. Câtă apă rămâne?', '3 l 800 ml', ['4 l 800 ml', '3 l 200 ml'], 'Scrie totul în mililitri: cinci mii minus o mie două sute.'),
  ];
}
