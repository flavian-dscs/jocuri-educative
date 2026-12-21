// Geografie, clasa a IV-a (varianta Completă): Hărți ale orizontului local, pe larg. Harta față de plan; elementele
// hărții (titlul, legenda, scara, nordul); trei feluri de semne convenționale: punctuale, liniare și de suprafață;
// scara grafică și scara numerică (1 : 100 000 înseamnă 1 cm = 1 km); exersăm pe harta Văii Florilor (localitate
// inventată): citim semnele, socotim distanțe la două scări; capcane: culorile se citesc în legendă (pe harta fizică
// verdele e câmpia, nu pădurea), drumul cotit se măsoară cu o ață, aceeași lungime înseamnă altceva la altă scară;
// aplicăm: harta drumului meu. Varianta De bază: cl4-geografie-harta-semne-conventionale. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-harta-semne-conventionale-complet', baza: 'cl4-geografie-harta-semne-conventionale', titlu: 'Harta orizontului local: semne convenționale și scara', icon: '🗺️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-harta-semne-conventionale'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 15, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;

// harta Văii Florilor (desen 420 × 300)
const HARTA_SVG = svg(`<rect width="420" height="300" fill="#fefce8" stroke="#374151" stroke-width="4"/>
${txt(210, 24, 'Valea Florilor și împrejurimile', 16)}
<ellipse cx="95" cy="95" rx="75" ry="45" fill="#4ade80"/>${txt(95, 100, 'Pădurea Mare', 13)}
<path d="M0 185 C 90 160, 160 215, 250 180 S 360 140, 420 150" fill="none" stroke="#2563eb" stroke-width="6"/>${txt(330, 140, 'Râul Lin', 13, '#1d4ed8')}
<ellipse cx="310" cy="245" rx="48" ry="24" fill="#60a5fa"/>${txt(310, 250, 'lac', 13)}
<polygon points="345,55 365,90 325,90" fill="#92400e"/>${txt(345, 108, 'Dealul Mare', 13)}
<line x1="170" y1="220" x2="380" y2="210" stroke="#374151" stroke-width="5"/>
<line x1="20" y1="265" x2="230" y2="125" stroke="#111827" stroke-width="3"/>${Array.from({ length: 8 }, (_, i) => { const x = 35 + i * 25, y = 255 - i * 16.7; return `<line x1="${x - 5}" y1="${y - 8}" x2="${x + 5}" y2="${y + 7}" stroke="#111827" stroke-width="3"/>`; }).join('')}
<circle cx="170" cy="220" r="11" fill="#dc2626" stroke="#111827" stroke-width="3"/>${txt(140, 250, 'Valea Florilor', 14)}
<circle cx="380" cy="210" r="7" fill="#dc2626" stroke="#111827" stroke-width="2"/>${txt(385, 195, 'Poienița', 13)}
<line x1="20" y1="288" x2="80" y2="288" stroke="#111827" stroke-width="4"/>${txt(50, 282, '1 km', 12)}`, 420, 300);
const HARTA = { k: 'harta', img: HARTA_SVG, x: 225, y: 180, m: 420, h: 300 };
const leg = (k, w, y, bg = '#ffffff') => et(k, w, 535, y, bg, 17);
const LEGENDA = [
  leg('lt', 'Legenda', 30, '#e0f2fe'), leg('l1', '🔴 localitate', 68), leg('l2', '〰 râu (albastru)', 104), leg('l3', '🟦 lac', 140),
  leg('l4', '🟩 pădure', 176), leg('l5', '━ drum', 212), leg('l6', '┼┼┼ cale ferată', 248), leg('l7', '▲ deal', 284), leg('n', 'N ↑', 330, '#bfdbfe'),
];
const ELEMENTE = [ob('e1', '🏷️', 'titlul', 90, 130, 60), ob('e2', '📋', 'legenda', 240, 130, 60), ob('e3', '📏', 'scara', 390, 130, 60), ob('e4', '🧭', 'nordul', 540, 130, 60)];
const FELURI = [
  et('f1', 'punctuale', 110, 70, '#fecaca', 22), et('f2', 'liniare', 312, 70, '#bfdbfe', 22), et('f3', 'de suprafață', 514, 70, '#bbf7d0', 22),
  ob('p1', '🔴', 'localitate', 70, 160, 40), ob('p2', '▲', 'vârf de deal', 150, 160, 40),
  ob('p3', '〰', 'râu', 260, 160, 40), ob('p4', '┼┼┼', 'cale ferată', 360, 160, 34),
  ob('p5', '🟩', 'pădure', 470, 160, 40), ob('p6', '🟦', 'lac', 560, 160, 40),
];
const SCARI = [et('s1', 'scara grafică: ▬▬ 1 km', 312, 120, '#fde68a', 22), et('s2', 'scara numerică: 1 : 100 000', 312, 200, '#fde68a', 22), et('s3', '1 cm pe hartă = 100 000 cm = 1 km', 312, 280, '#ffffff', 20)];
// drum cotit și linie dreaptă (desen 560 × 200)
const COTIT = { k: 'cotit', img: svg(`<polyline points="40,150 140,50 240,150 340,50 440,150 520,80" fill="none" stroke="#fde68a" stroke-width="7" stroke-linejoin="round"/><line x1="40" y1="150" x2="520" y2="80" stroke="#86efac" stroke-width="4" stroke-dasharray="10 8"/><circle cx="40" cy="150" r="10" fill="#dc2626"/><circle cx="520" cy="80" r="10" fill="#dc2626"/>`, 560, 200), x: 312, y: 170, m: 560, h: 200 };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Azi învățăm să citim harta locurilor din jurul nostru: semnele ei, scara și cum aflăm distanțele adevărate.', s: { obiecte: [ob('g', '🗺️', '', 312, 160, 130)] } },
  { c: 'C', poza: 'gandeste', t: 'Bunicul are o hartă veche a zonei, plină de linii și de culori. Eu nu înțeleg nimic pe ea!' },
  { c: 'B', poza: 'arata', t: 'După lecția de azi, o să înțelegi. Fiecare linie și fiecare culoare are o explicație. Trebuie doar să știi unde s-o cauți.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Planul arată un loc mic, ca o clasă sau un cartier. Harta arată un loc mult mai mare, micșorat de foarte multe ori: o localitate cu împrejurimile ei, un județ, o țară.', s: { obiecte: [HARTA] } },
  { c: 'B', poza: 'arata', t: 'Orice hartă are patru elemente. Titlul spune ce arată harta. Legenda explică semnele. Scara arată cât de micșorat e locul. Iar săgeata arată nordul, care e de obicei sus.', s: { obiecte: ELEMENTE } },
  { c: 'B', poza: 'arata', t: 'Semnele de pe hartă se numesc semne convenționale, adică semne stabilite de oameni, pe care toți le înțeleg la fel. Sunt de trei feluri: punctuale, liniare și de suprafață.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Semnele punctuale sunt mici, ca un punct: localitățile, vârfurile de deal. Semnele liniare sunt linii: râurile, drumurile, căile ferate. Semnele de suprafață acoperă o porțiune: pădurile, lacurile.', s: { obiecte: cu(FELURI, ['f1', 'f2', 'f3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce fel de semn este drumul pe hartă?', var: ['liniar', 'punctual', 'de suprafață'], corect: 'liniar', bine: 'Corect! Drumul este lung și îngust, deci îl desenăm ca o linie.', rau: 'Drumul e lung și îngust, ca o linie. De aceea e un semn liniar, ca râul și calea ferată.' } },
  { c: 'B', poza: 'arata', t: 'Scara poate fi desenată ca o linie, cu lungimea ei în realitate: aceasta este scara grafică. Sau poate fi scrisă cu numere: aceasta este scara numerică. Unu la o sută de mii înseamnă că un centimetru pe hartă ține locul a o sută de mii de centimetri, adică un kilometru.', s: { obiecte: SCARI } },
  { c: 'B', q: { text: 'Scara 1 : 100 000 înseamnă că 1 cm pe hartă este în realitate:', rostit: 'Scara unu la o sută de mii înseamnă că un centimetru pe hartă este în realitate:', var: ['1 km', '1 m', '100 km'], corect: '1 km', bine: 'Bravo! O sută de mii de centimetri fac o mie de metri, adică un kilometru.', rau: 'O sută de mii de centimetri înseamnă o mie de metri, adică un kilometru.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum citim împreună harta Văii Florilor, cu legenda ei. Ce vedem? O pădure în nord-vest, un deal în nord-est, un râu care traversează harta și un lac în sud-est.', s: { obiecte: [HARTA, ...LEGENDA] } },
  { c: 'B', q: { text: 'Ce traversează calea ferată, în drumul ei spre nord-est?', var: ['râul', 'lacul', 'pădurea'], corect: 'râul', bine: 'Corect! Calea ferată taie linia albastră a râului: acolo trebuie să fie un pod.', rau: 'Urmărește linia cu liniuțe: ea taie linia albastră, adică râul. Acolo e un pod.' }, s: { obiecte: [HARTA, ...cu(LEGENDA, ['l2', 'l6'], { lumina: true })] } },
  { c: 'B', q: { text: 'Ce leagă Valea Florilor de Poienița?', var: ['un drum', 'calea ferată', 'râul'], corect: 'un drum', bine: 'Bravo! Linia groasă dintre cele două cerculețe roșii este un drum.', rau: 'Între cele două cerculețe roșii este o linie groasă, iar legenda spune că aceea e un drum.' }, s: { obiecte: [HARTA, ...cu(LEGENDA, ['l1', 'l5'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Pe harta tipărită, drumul are patru centimetri. La scara de un centimetru pentru un kilometru, drumul are patru kilometri. Pe o altă hartă, un centimetru înseamnă doi kilometri. Acolo, patru centimetri înseamnă opt kilometri.', s: { obiecte: [HARTA, et('r1', '1 cm = 1 km', 535, 90, '#ffffff', 18), et('r2', '4 cm → 4 km', 535, 130, '#ffffff', 18), et('r3', '1 cm = 2 km', 535, 210, '#bbf7d0', 18), et('r4', '4 cm → 8 km', 535, 250, '#bbf7d0', 18)] } },
  { c: 'B', q: { text: 'Scara: 1 cm = 2 km. Pe hartă, două sate sunt la 6 cm. Cât e în realitate?', rostit: 'Scara: un centimetru înseamnă doi kilometri. Pe hartă, două sate sunt la șase centimetri. Cât e în realitate?', var: ['12 km', '6 km', '8 km'], corect: '12 km', bine: 'Corect! Șase ori doi fac doisprezece kilometri.', rau: 'Fiecare centimetru înseamnă doi kilometri. Șase centimetri înseamnă de șase ori câte doi: doisprezece kilometri.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: culorile nu înseamnă același lucru pe toate hărțile. Pe harta noastră, verdele e pădurea. Pe harta fizică a țării, verdele arată câmpia, iar maroul, munții. De aceea citim mereu legenda.', s: { obiecte: [ob('h1', '🗺️', 'harta locală: verde = pădure', 170, 150, 90), ob('h2', '🗺️', 'harta fizică: verde = câmpie', 454, 150, 90)] } },
  { c: 'B', q: { text: 'Vezi o pată verde pe o hartă nouă. Ce faci ca să afli ce înseamnă?', var: ['citesc legenda', 'ghicesc', 'mă uit la scară'], corect: 'citesc legenda', bine: 'Bravo! Legenda e cheia fiecărei hărți.', rau: 'Scara arată distanțele, nu culorile. Ce înseamnă o culoare aflăm doar din legendă.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: drumurile cotesc. Dacă măsori cu rigla în linie dreaptă, afli distanța în linie dreaptă, nu lungimea drumului. Lungimea drumului cotit o măsori așezând o ață pe el, apoi întinzi ața pe riglă.', s: { obiecte: [COTIT, et('c1', 'drumul: mai lung', 160, 320, '#fde68a', 18), et('c2', 'linia dreaptă: mai scurtă', 450, 320, '#bbf7d0', 18)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci cu ața urmăresc toate cotiturile, iar rigla îmi spune câți centimetri are ața!' },
  { c: 'B', poza: 'arata', t: 'A treia capcană: aceeași lungime de pe hartă poate însemna distanțe diferite. Doi centimetri pe harta orașului pot fi câteva sute de metri, iar pe harta țării, zeci de kilometri. Uită-te mereu la scară!', s: { obiecte: [ob('h1', '🏙️', 'harta orașului: 2 cm = câteva sute de metri', 312, 100, 70), ob('h2', '🇷🇴', 'harta țării: 2 cm = zeci de kilometri', 312, 240, 70)] } },
  { c: 'B', q: { text: 'Două hărți: una cu 1 cm = 1 km, alta cu 1 cm = 10 km. Care arată un loc mai mare pe aceeași foaie?', rostit: 'Două hărți: una în care un centimetru înseamnă un kilometru, alta în care un centimetru înseamnă zece kilometri. Care arată un loc mai mare pe aceeași foaie?', var: ['a doua', 'prima', 'sunt la fel'], corect: 'a doua', bine: 'Corect! Pe a doua, fiecare centimetru cuprinde mai mult teren, deci foaia arată un loc mai mare.', rau: 'Pe a doua hartă, un centimetru cuprinde zece kilometri, nu unul. Aceeași foaie cuprinde deci un loc mai mare.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum fă harta drumului tău, {nume}. Desenează-ți casa și școala ca semne punctuale, strada ca semn liniar și un parc sau o pădure ca semn de suprafață.', s: { obiecte: [ob('a1', '🏠', 'semn punctual', 110, 150, 70), ob('a2', '━', 'semn liniar', 312, 150, 60), ob('a3', '🟩', 'semn de suprafață', 514, 150, 70)] } },
  { c: 'B', poza: 'arata', t: 'Nu uita: un titlu, o legendă, săgeata nordului și o scară. Dacă drumul are cinci sute de metri și îl desenezi pe cinci centimetri, scara ta este un centimetru pentru o sută de metri.', s: { creta: ['500 m → 5 cm', '1 cm = 100 m'], cretaY: 250 } },
  { c: 'B', q: { text: 'Pe harta ta, 1 cm = 100 m. Parcul e la 3 cm de casă. Cât e în realitate?', rostit: 'Pe harta ta, un centimetru înseamnă o sută de metri. Parcul e la trei centimetri de casă. Cât e în realitate?', var: ['300 m', '3 km', '30 m'], corect: '300 m', bine: 'Bravo! Trei ori o sută de metri fac trei sute de metri.', rau: 'Fiecare centimetru înseamnă o sută de metri. Trei centimetri înseamnă trei sute de metri.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum înțeleg și harta bunicului! Mă uit întâi la titlu și la legendă, apoi la scară.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum citim o hartă.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Harta', randuri: ['Elementele: titlul, legenda, scara, nordul.', 'Semne convenționale: punctuale, liniare, de suprafață.', 'Scara 1 : 100 000 → 1 cm pe hartă = 1 km.', 'Distanța reală = centimetrii de pe hartă înmulțiți cu scara.', 'Culorile se citesc în legendă; drumul cotit se măsoară cu ața.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Legenda explică semnele. Distanța reală: centimetrii de pe hartă înmulțiți cu scara.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce element explică semnele hărții?', null, 'legenda', ['titlul', 'scara']),
    b('Localitatea pe hartă este un semn:', null, 'punctual', ['liniar', 'de suprafață'], 'Localitățile sunt cerculețe, adică semne punctuale.'),
    b('Pădurea pe hartă este un semn:', null, 'de suprafață', ['punctual', 'liniar'], 'Pădurea acoperă o porțiune de teren.'),
    // mediu
    e('Scara: 1 cm = 1 km. Pe hartă: 7 cm. În realitate:', 'Scara: un centimetru înseamnă un kilometru. Pe hartă sunt șapte centimetri. În realitate:', '7 km', ['7 m', '70 km']),
    e('Scara: 1 cm = 5 km. Pe hartă: 3 cm. În realitate:', 'Scara: un centimetru înseamnă cinci kilometri. Pe hartă sunt trei centimetri. În realitate:', '15 km', ['8 km', '3 km'], 'Înmulțim: trei ori cinci.'),
    e('Cu ce măsurăm pe hartă un drum cu multe cotituri?', null, 'cu o ață', ['cu rigla, în linie dreaptă', 'cu busola'], 'Ața urmărește cotiturile, apoi o măsurăm pe riglă.'),
    // de gândire
    e('Pe harta fizică a țării, verdele arată:', null, 'câmpiile', ['pădurile', 'lacurile'], 'Pe harta fizică, culorile arată înălțimea: verde câmpia, maro munții.'),
    e('Scara 1 : 100 000. Pe hartă: 4 cm. În realitate:', 'Scara unu la o sută de mii. Pe hartă sunt patru centimetri. În realitate:', '4 km', ['400 m', '40 km'], 'La această scară, un centimetru înseamnă un kilometru.'),
  ];
}
