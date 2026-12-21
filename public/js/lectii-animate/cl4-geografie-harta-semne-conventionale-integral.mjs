// Geografie, clasa a IV-a (varianta Integrală): Hărți ale orizontului local — toată lecția de la școală, spusă concis.
// Ce știm deja: planul (văzut de sus, micșorat, cu legendă și cu nordul sus). De la plan la hartă (harta arată un loc mare,
// micșorat mult mai mult, cu mai puține amănunte; harta localității cu împrejurimile, harta județului, harta turistică).
// Elementele hărții: titlul, legenda, scara, orientarea (nordul). Semnele convenționale: punctuale, liniare, de suprafață;
// unele seamănă cu lucrul arătat. Culorile: albastru pentru ape; pe harta fizică verde câmpiile, galben dealurile și
// podișurile, maro munții; pe harta administrativă, culori doar ca să deosebim județele. Scara: grafică și numerică
// (1 : 100 000 înseamnă 1 cm = 1 km), calculul distanței, ața pentru drumul cotit. Exersăm pe harta Văii Florilor
// (inventată), capcane, orientarea hărții cu busola, harta drumului meu.
// Varianta De bază: cl4-geografie-harta-semne-conventionale. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-harta-semne-conventionale-integral', baza: 'cl4-geografie-harta-semne-conventionale', titlu: 'Harta orizontului local: semne convenționale și scara', icon: '🗺️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-harta-semne-conventionale'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'De la plan la hartă', 'Elementele hărții', 'Semnele convenționale', 'Culorile hărții', 'Scara hărții', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 15, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;

// harta Văii Florilor (desen 420 × 300), nordul sus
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
const START = [ob('s1', '🗺️', '', 312, 150, 130), et('s2', 'Harta orizontului local', 312, 290, '#fde68a', 26)];
const PLAN = [ob('p1', '📐', 'planul', 120, 120, 70), et('p2', 'văzut de sus', 400, 70, '#fffbea', 20), et('p3', 'micșorat la fel pentru tot', 400, 130, '#fffbea', 20), et('p4', 'legendă și nordul sus', 400, 190, '#fffbea', 20)];
const PLAN_HARTA = [
  et('a0', 'PLANUL', 160, 50, '#bbf7d0', 22), et('a1', 'un loc mic', 160, 120, '#ffffff', 19), et('a2', 'micșorat puțin', 160, 180, '#ffffff', 19), et('a3', 'multe amănunte', 160, 240, '#ffffff', 19),
  et('b0', 'HARTA', 464, 50, '#bfdbfe', 22), et('b1', 'un loc mare', 464, 120, '#ffffff', 19), et('b2', 'micșorat foarte mult', 464, 180, '#ffffff', 19), et('b3', 'doar lucrurile importante', 464, 240, '#ffffff', 19),
];
const HARTI = [ob('h1', '🏘️', 'harta localității și a împrejurimilor', 112, 140, 70), ob('h2', '🗺️', 'harta județului', 312, 140, 70), ob('h3', '🥾', 'harta turistică: trasee, cabane', 512, 140, 70)];
const ELEMENTE = [ob('e1', '🏷️', 'titlul', 90, 130, 60), ob('e2', '📋', 'legenda', 240, 130, 60), ob('e3', '📏', 'scara', 390, 130, 60), ob('e4', '🧭', 'orientarea', 540, 130, 60)];
const FELURI = [
  et('f1', 'punctuale', 110, 60, '#fecaca', 22), et('f2', 'liniare', 312, 60, '#bfdbfe', 22), et('f3', 'de suprafață', 514, 60, '#bbf7d0', 22),
  ob('p1', '🔴', 'localitate', 65, 150, 40), ob('p2', '▲', 'vârf', 155, 150, 40),
  ob('p3', '〰', 'râu', 265, 150, 40), ob('p4', '┼┼┼', 'cale ferată', 360, 150, 34),
  ob('p5', '🟩', 'pădure', 470, 150, 40), ob('p6', '🟦', 'lac', 560, 150, 40),
];
const DESENE = [ob('d1', '🏰', 'cetate', 90, 150, 56), ob('d2', '🛖', 'cabană', 240, 150, 56), ob('d3', '✈️', 'aeroport', 390, 150, 56), ob('d4', '🕳️', 'peșteră', 540, 150, 56), et('d5', 'unele semne seamănă cu lucrul arătat', 312, 280, '#fde68a', 19)];
const CULORI = [et('c1', 'albastru: ape (râuri, lacuri, mări)', 312, 50, '#93c5fd', 19), et('c2', 'maro: munți (mai închis = mai înalt)', 312, 120, '#d6a36b', 19), et('c3', 'galben: dealuri și podișuri', 312, 180, '#fde047', 19), et('c4', 'verde: câmpii', 312, 240, '#86efac', 19), et('c5', 'pe harta fizică', 312, 310, '#ffffff', 18)];
const ADMIN = [ob('j1', '🟪', 'un județ', 160, 130, 64), ob('j2', '🟨', 'județul vecin', 312, 130, 64), ob('j3', '⭐', 'reședința de județ', 464, 130, 50), et('j4', 'harta administrativă: culorile doar despart județele', 312, 270, '#fde68a', 18)];
const SCARI = [et('s1', 'scara grafică: ▬▬ 1 km', 312, 90, '#fde68a', 22), et('s2', 'scara numerică: 1 : 100 000', 312, 170, '#fde68a', 22), et('s3', '1 cm pe hartă = 100 000 cm = 1 km', 312, 250, '#ffffff', 20)];
// drum cotit și linie dreaptă (desen 560 × 200)
const COTIT = { k: 'cotit', img: svg(`<polyline points="40,150 140,50 240,150 340,50 440,150 520,80" fill="none" stroke="#fde68a" stroke-width="7" stroke-linejoin="round"/><line x1="40" y1="150" x2="520" y2="80" stroke="#86efac" stroke-width="4" stroke-dasharray="10 8"/><circle cx="40" cy="150" r="10" fill="#dc2626"/><circle cx="520" cy="80" r="10" fill="#dc2626"/>`, 560, 200), x: 312, y: 160, m: 560, h: 200 };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi. Azi parcurgem toată lecția despre harta orizontului local: ce este harta, ce elemente are, ce înseamnă semnele și culorile ei și cum aflăm distanțele adevărate cu ajutorul scării.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Bunicul are o hartă veche a zonei, plină de linii și de culori. Eu nu înțeleg nimic pe ea!' },
  { c: 'B', poza: 'bucuros', t: 'După lecția de azi, o să înțelegi. Fiecare linie și fiecare culoare are o explicație.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja ce este planul: desenul unui loc mic, văzut de sus și micșorat la fel pentru tot. Are o legendă, care explică semnele, și o săgeată care arată nordul, sus.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'Ce explică legenda unui plan?', var: ['ce înseamnă semnele', 'cine a desenat planul', 'cât costă planul'], corect: 'ce înseamnă semnele', bine: 'Corect! Legenda este cheia semnelor.', rau: 'Legenda explică semnele și culorile de pe plan.' } },
  { c: 'B', q: { text: 'Pe plan, nordul este de obicei:', var: ['sus', 'jos', 'în dreapta'], corect: 'sus', bine: 'Bravo! Nordul sus, sudul jos, estul în dreapta, vestul în stânga.', rau: 'Pe plan și pe hartă, nordul este sus.' } },

  // De la plan la hartă
  { cap: 2, c: 'B', poza: 'arata', t: 'Harta este tot un desen văzut de sus și micșorat, dar arată un loc mult mai mare: o localitate cu împrejurimile ei, un județ, o țară. Iată harta Văii Florilor, o localitate inventată.', s: { obiecte: [HARTA] } },
  { c: 'B', poza: 'arata', t: 'Pe hartă, locul e micșorat de foarte multe ori, mult mai mult decât pe plan. De aceea nu mai vedem casele una câte una, ci doar lucrurile importante: localitățile, râurile, drumurile, pădurile.', s: { obiecte: PLAN_HARTA } },
  { c: 'B', poza: 'arata', t: 'Pentru orizontul local folosim harta localității și a împrejurimilor, harta județului și harta turistică. Harta turistică arată traseele marcate, cabanele și locurile de vizitat.', s: { obiecte: HARTI } },
  { c: 'B', q: { text: 'Care desen arată cel mai mare loc?', var: ['harta județului', 'planul clasei', 'planul locuinței'], corect: 'harta județului', bine: 'Corect! Județul cuprinde multe localități, deci e un loc foarte mare.', rau: 'Clasa și locuința sunt locuri mici, desenate pe planuri. Județul e mare: îl arată o hartă.' }, s: { obiecte: PLAN_HARTA } },
  { c: 'B', q: { text: 'Ce găsim pe o hartă turistică?', var: ['traseele marcate și cabanele', 'băncile din clasă', 'orarul școlii'], corect: 'traseele marcate și cabanele', bine: 'Bravo! Turiștii o folosesc ca să nu se rătăcească.', rau: 'Harta turistică arată traseele, cabanele și locurile de vizitat.' }, s: { obiecte: cu(HARTI, 'h3', { lumina: true }) } },

  // Elementele hărții
  { cap: 3, c: 'B', poza: 'arata', t: 'Orice hartă are patru elemente. Titlul spune ce arată harta. Legenda explică semnele. Scara arată de câte ori e micșorat locul. Orientarea, adică săgeata nordului, ne arată punctele cardinale.', s: { obiecte: ELEMENTE } },
  { c: 'B', poza: 'arata', t: 'Privește harta Văii Florilor. Titlul e sus. Legenda e în dreapta. Scara e jos, în stânga. Nordul este sus, ca pe aproape toate hărțile.', s: { obiecte: [HARTA, ...LEGENDA] } },
  { c: 'B', q: { text: 'Ce element ne spune ce arată harta?', var: ['titlul', 'scara', 'săgeata nordului'], corect: 'titlul', bine: 'Corect! Titlul ne spune ce loc arată harta.', rau: 'Scara arată micșorarea, iar săgeata nordul. Ce arată harta aflăm din titlu.' }, s: { obiecte: cu(ELEMENTE, 'e1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce element arată de câte ori a fost micșorat locul?', var: ['scara', 'legenda', 'titlul'], corect: 'scara', bine: 'Bravo! Cu scara aflăm distanțele adevărate.', rau: 'Legenda explică semnele, titlul spune ce arată harta. Micșorarea o arată scara.' }, s: { obiecte: cu(ELEMENTE, 'e3', { lumina: true }) } },

  // Semnele convenționale
  { cap: 4, c: 'B', poza: 'arata', t: 'Semnele de pe hartă se numesc semne convenționale. Convențional înseamnă stabilit de oameni, ca să fie înțeles de toți la fel. Ele sunt de trei feluri: punctuale, liniare și de suprafață.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Semnele punctuale sunt mici, ca un punct: localitățile, vârfurile. Semnele liniare sunt linii: râurile, drumurile, căile ferate, granițele. Semnele de suprafață acoperă o porțiune: pădurile, lacurile, lanurile.', s: { obiecte: cu(FELURI, ['f1', 'f2', 'f3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unele semne seamănă cu lucrul pe care îl arată: o cetate mică, o cabană, un avion pentru aeroport. Așa le recunoaștem mai ușor.', s: { obiecte: DESENE } },
  { c: 'B', q: { text: 'Ce fel de semn este drumul pe hartă?', var: ['liniar', 'punctual', 'de suprafață'], corect: 'liniar', bine: 'Corect! Drumul e lung și îngust, deci îl desenăm ca o linie.', rau: 'Drumul e lung și îngust, ca o linie. E un semn liniar, ca râul și calea ferată.' }, s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Ce fel de semn este un lac pe hartă?', var: ['de suprafață', 'liniar', 'punctual'], corect: 'de suprafață', bine: 'Bravo! Lacul acoperă o porțiune, ca o pată albastră.', rau: 'Lacul ocupă o porțiune întreagă, nu e o linie și nici un punct. E un semn de suprafață.' }, s: { obiecte: FELURI } },

  // Culorile hărții
  { cap: 5, c: 'B', poza: 'arata', t: 'Și culorile au înțelesul lor. Apele sunt mereu albastre: râurile sunt linii albastre, iar lacurile și mările, pete albastre.', s: { obiecte: CULORI } },
  { c: 'B', poza: 'arata', t: 'Pe harta fizică, culorile arată înălțimea: verde pentru câmpii, galben pentru dealuri și podișuri, maro pentru munți. Cu cât maroul e mai închis, cu atât munții sunt mai înalți.', s: { obiecte: cu(CULORI, ['c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe harta administrativă, fiecare județ are altă culoare, doar ca să le deosebim. Aici culoarea nu arată înălțimea. Orașul în care se află conducerea județului se numește reședința de județ.', s: { obiecte: ADMIN } },
  { c: 'B', q: { text: 'Pe harta fizică, munții sunt colorați cu:', var: ['maro', 'verde', 'albastru'], corect: 'maro', bine: 'Corect! Maroul închis arată munții cei mai înalți.', rau: 'Verdele arată câmpiile, iar albastrul apele. Munții sunt maro.' }, s: { obiecte: CULORI } },
  { c: 'B', q: { text: 'Ce arată culorile de pe harta administrativă?', var: ['județele diferite', 'înălțimea munților', 'adâncimea apelor'], corect: 'județele diferite', bine: 'Bravo! Culorile ne ajută doar să deosebim un județ de altul.', rau: 'Pe harta administrativă, culorile nu arată înălțimea. Ele despart județele între ele.' }, s: { obiecte: ADMIN } },

  // Scara hărții
  { cap: 6, c: 'B', poza: 'arata', t: 'Scara poate fi desenată ca o linie, cu lungimea ei în realitate: aceasta este scara grafică. Sau poate fi scrisă cu numere: aceasta este scara numerică.', s: { obiecte: SCARI } },
  { c: 'B', poza: 'arata', t: 'Scara unu la o sută de mii înseamnă că un centimetru pe hartă ține locul a o sută de mii de centimetri în realitate, adică a o mie de metri, adică a unui kilometru.', s: { obiecte: cu(SCARI, ['s2', 's3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Scara 1 : 100 000 înseamnă că 1 cm pe hartă este în realitate:', rostit: 'Scara unu la o sută de mii înseamnă că un centimetru pe hartă este în realitate:', var: ['1 km', '1 m', '100 km'], corect: '1 km', bine: 'Corect! O sută de mii de centimetri fac un kilometru.', rau: 'O sută de mii de centimetri înseamnă o mie de metri, adică un kilometru.' }, s: { obiecte: SCARI } },
  { c: 'B', poza: 'arata', t: 'Cum aflăm o distanță adevărată? Măsurăm cu rigla pe hartă, în centimetri, apoi înmulțim cu cât înseamnă un centimetru. Dacă un centimetru înseamnă doi kilometri, patru centimetri înseamnă opt kilometri.', s: { obiecte: [], creta: ['1 cm = 2 km', '4 cm → 4 × 2 km = 8 km'], cretaY: 130 } },
  { c: 'B', q: { text: 'Scara: 1 cm = 2 km. Pe hartă, două sate sunt la 6 cm. Cât e în realitate?', rostit: 'Scara: un centimetru înseamnă doi kilometri. Pe hartă, două sate sunt la șase centimetri. Cât e în realitate?', var: ['12 km', '6 km', '8 km'], corect: '12 km', bine: 'Bravo! Șase ori doi fac doisprezece kilometri.', rau: 'Fiecare centimetru înseamnă doi kilometri. Șase centimetri înseamnă de șase ori câte doi: doisprezece kilometri.' } },
  { c: 'B', poza: 'arata', t: 'Drumurile au cotituri. Cu rigla, în linie dreaptă, afli doar distanța în linie dreaptă. Lungimea drumului cotit o măsori așezând o ață pe el; apoi întinzi ața pe riglă.', s: { obiecte: [COTIT, { k: 'c1', w: 'drumul: mai lung', x: 160, y: 300, m: 18, box: true, bg: '#fde68a' }, { k: 'c2', w: 'linia dreaptă: mai scurtă', x: 450, y: 300, m: 18, box: true, bg: '#bbf7d0' }], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Deci cu ața urmăresc toate cotiturile, iar rigla îmi spune câți centimetri are ața!' },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum citim împreună harta Văii Florilor. Vedem o pădure în nord-vest, un deal în nord-est, un râu care traversează harta și un lac în sud-est.', s: { obiecte: [HARTA, ...LEGENDA] } },
  { c: 'B', q: { text: 'Ce traversează calea ferată, în drumul ei spre nord-est?', var: ['râul', 'lacul', 'pădurea'], corect: 'râul', bine: 'Corect! Calea ferată taie linia albastră a râului: acolo trebuie să fie un pod.', rau: 'Urmărește linia cu liniuțe: ea taie linia albastră, adică râul.' }, s: { obiecte: [HARTA, ...cu(LEGENDA, ['l2', 'l6'], { lumina: true })] } },
  { c: 'B', q: { text: 'Ce leagă Valea Florilor de Poienița?', var: ['un drum', 'calea ferată', 'râul'], corect: 'un drum', bine: 'Bravo! Linia groasă dintre cele două cerculețe roșii este un drum.', rau: 'Între cele două cerculețe roșii este o linie groasă; legenda spune că e un drum.' }, s: { obiecte: [HARTA, ...cu(LEGENDA, ['l1', 'l5'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Prima capcană: culorile nu înseamnă același lucru pe toate hărțile. Pe harta noastră, verdele e pădurea. Pe harta fizică a țării, verdele arată câmpia. De aceea citim mereu legenda.', s: { obiecte: [ob('h1', '🗺️', 'harta locală: verde = pădure', 170, 150, 90), ob('h2', '🗺️', 'harta fizică: verde = câmpie', 454, 150, 90)] } },
  { c: 'B', q: { text: 'Vezi o pată verde pe o hartă nouă. Ce faci ca să afli ce înseamnă?', var: ['citesc legenda', 'ghicesc', 'mă uit la scară'], corect: 'citesc legenda', bine: 'Bravo! Legenda e cheia fiecărei hărți.', rau: 'Scara arată distanțele, nu culorile. Ce înseamnă o culoare aflăm din legendă.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: aceeași lungime de pe hartă poate însemna distanțe diferite. Doi centimetri pe harta orașului pot fi câteva sute de metri, iar pe harta țării, zeci de kilometri. Uită-te mereu la scară!', s: { obiecte: [ob('h1', '🏙️', 'harta orașului: 2 cm = câteva sute de metri', 312, 100, 70), ob('h2', '🇷🇴', 'harta țării: 2 cm = zeci de kilometri', 312, 240, 70)] } },
  { c: 'B', q: { text: 'Două hărți: una cu 1 cm = 1 km, alta cu 1 cm = 10 km. Care arată un loc mai mare pe aceeași foaie?', rostit: 'Două hărți: una în care un centimetru înseamnă un kilometru, alta în care un centimetru înseamnă zece kilometri. Care arată un loc mai mare pe aceeași foaie?', var: ['a doua', 'prima', 'sunt la fel'], corect: 'a doua', bine: 'Corect! Pe a doua, fiecare centimetru cuprinde mai mult teren.', rau: 'Pe a doua hartă, un centimetru cuprinde zece kilometri, nu unul. Aceeași foaie cuprinde un loc mai mare.' } },
  { c: 'B', poza: 'arata', t: 'Pe teren, orientăm harta cu busola: o rotim până când nordul hărții arată spre nordul arătat de acul busolei. Atunci drumul de pe hartă are aceeași direcție cu drumul adevărat.', s: { obiecte: [ob('o1', '🗺️', 'harta', 200, 150, 90), ob('o2', '🧭', 'busola', 424, 150, 90), et('o3', 'nordul hărții spre nordul busolei', 312, 280, '#bfdbfe', 20)] } },
  { c: 'B', poza: 'arata', t: 'Acum fă harta drumului tău, {nume}: casa și școala ca semne punctuale, strada ca semn liniar, un parc ca semn de suprafață. Pune titlul, legenda, nordul și scara. Dacă drumul are cinci sute de metri și îl desenezi pe cinci centimetri, un centimetru înseamnă o sută de metri.', s: { obiecte: [ob('a1', '🏠', 'semn punctual', 110, 120, 64), ob('a2', '━', 'semn liniar', 312, 120, 56), ob('a3', '🟩', 'semn de suprafață', 514, 120, 64)], creta: ['500 m → 5 cm', '1 cm = 100 m'], cretaY: 250 } },
  { c: 'B', q: { text: 'Pe harta ta, 1 cm = 100 m. Parcul e la 3 cm de casă. Cât e în realitate?', rostit: 'Pe harta ta, un centimetru înseamnă o sută de metri. Parcul e la trei centimetri de casă. Cât e în realitate?', var: ['300 m', '3 km', '30 m'], corect: '300 m', bine: 'Bravo! Trei ori o sută de metri fac trei sute de metri.', rau: 'Fiecare centimetru înseamnă o sută de metri. Trei centimetri înseamnă trei sute de metri.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum înțeleg și harta bunicului! Mă uit întâi la titlu și la legendă, apoi la scară.' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre hartă.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Harta: un loc mare, văzut de sus și micșorat foarte mult.', 'Elementele hărții: titlul, legenda, scara, orientarea (nordul).', 'Semne convenționale: punctuale, liniare, de suprafață.', 'Apele sunt albastre. Harta fizică: verde câmpii, galben dealuri și podișuri, maro munți.', 'Scara: grafică sau numerică; scara unu la o sută de mii: 1 cm pe hartă înseamnă 1 km.', 'Distanța reală: centimetrii de pe hartă înmulțiți cu cât înseamnă 1 cm.', 'Drumul cotit se măsoară cu ața. Culorile se citesc în legendă.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['hartă: desenul micșorat al unui loc mare, văzut de sus', 'semne convenționale: semne stabilite de oameni, înțelese de toți la fel', 'legendă: explicația semnelor', 'scară: arată de câte ori e micșorat locul', 'reședință de județ: orașul unde se află conducerea județului'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Harta este desenul unui loc mare (localitate cu împrejurimi, județ, țară), văzut de sus și micșorat de foarte multe ori.',
    'Elementele hărții: titlul, legenda, scara și orientarea (săgeata nordului; nordul este sus).',
    'Semnele convenționale sunt de trei feluri: punctuale (localități, vârfuri), liniare (râuri, drumuri, căi ferate), de suprafață (păduri, lacuri).',
    'Apele sunt albastre. Pe harta fizică: verde – câmpii, galben – dealuri și podișuri, maro – munți. Pe harta administrativă, culorile despart județele.',
    'Scara poate fi grafică (o linie) sau numerică (de exemplu 1 : 100 000, adică 1 cm pe hartă = 1 km în realitate).',
    'Distanța reală = centimetrii măsurați pe hartă × cât înseamnă 1 cm. Drumul cotit se măsoară cu o ață.',
    'Pe teren, rotim harta până când nordul ei arată spre nordul busolei.',
  ],
  cuvinte: [
    { cuvant: 'hartă', sens: 'desenul micșorat al unui loc mare, văzut de sus' },
    { cuvant: 'semne convenționale', sens: 'semne stabilite de oameni, înțelese de toți la fel' },
    { cuvant: 'legendă', sens: 'explicația semnelor de pe hartă' },
    { cuvant: 'scară', sens: 'arată de câte ori a fost micșorat locul' },
    { cuvant: 'reședință de județ', sens: 'orașul în care se află conducerea județului' },
  ],
  intrebari: [
    { q: 'Care sunt cele trei feluri de semne convenționale?', r: 'Punctuale, liniare și de suprafață.' },
    { q: 'Ce înseamnă scara 1 : 100 000?', r: 'Că 1 cm pe hartă înseamnă 100 000 cm, adică 1 km, în realitate.' },
    { q: 'Scara: 1 cm = 3 km. Pe hartă, între două sate sunt 4 cm. Cât e în realitate?', r: '12 km (4 × 3 km).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Legenda explică semnele. Distanța reală: centimetrii de pe hartă înmulțiți cu scara.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce element explică semnele hărții?', null, 'legenda', ['titlul', 'scara'], 'Legenda este cheia semnelor.'),
    e('Localitatea pe hartă este un semn:', null, 'punctual', ['liniar', 'de suprafață'], 'Localitățile sunt cerculețe, adică semne punctuale.'),
    e('Pădurea pe hartă este un semn:', null, 'de suprafață', ['punctual', 'liniar'], 'Pădurea acoperă o porțiune de teren.'),
    e('Ce culoare au apele pe hartă?', null, 'albastru', ['maro', 'galben'], 'Râurile, lacurile și mările sunt albastre.'),
    // mediu
    e('Calea ferată pe hartă este un semn:', null, 'liniar', ['punctual', 'de suprafață'], 'Calea ferată e lungă și îngustă, ca o linie.'),
    e('Pe harta fizică, dealurile și podișurile sunt:', null, 'galbene', ['verzi', 'albastre'], 'Verde: câmpii. Galben: dealuri și podișuri. Maro: munți.'),
    e('Scara: 1 cm = 1 km. Pe hartă: 7 cm. În realitate:', 'Scara: un centimetru înseamnă un kilometru. Pe hartă sunt șapte centimetri. În realitate:', '7 km', ['7 m', '70 km'], 'Fiecare centimetru înseamnă un kilometru.'),
    e('Scara: 1 cm = 5 km. Pe hartă: 3 cm. În realitate:', 'Scara: un centimetru înseamnă cinci kilometri. Pe hartă sunt trei centimetri. În realitate:', '15 km', ['8 km', '3 km'], 'Înmulțim: trei ori cinci.'),
    e('Cu ce măsurăm pe hartă un drum cu multe cotituri?', null, 'cu o ață', ['cu rigla, în linie dreaptă', 'cu busola'], 'Ața urmărește cotiturile, apoi o măsurăm pe riglă.'),
    e('Orașul în care se află conducerea județului se numește:', null, 'reședința de județ', ['capitala țării', 'comună'], 'Fiecare județ are o reședință de județ.'),
    // de gândire
    e('Pe harta fizică a țării, verdele arată:', null, 'câmpiile', ['pădurile', 'lacurile'], 'Pe harta fizică, culorile arată înălțimea: verde câmpia, maro munții.'),
    e('Scara 1 : 100 000. Pe hartă: 4 cm. În realitate:', 'Scara unu la o sută de mii. Pe hartă sunt patru centimetri. În realitate:', '4 km', ['400 m', '40 km'], 'La această scară, un centimetru înseamnă un kilometru.'),
    e('Cum orientăm harta pe teren?', null, 'nordul hărții spre nordul busolei', ['titlul spre Soare', 'legenda spre noi'], 'Rotim harta până când nordul ei arată spre nordul busolei.'),
  ];
}
