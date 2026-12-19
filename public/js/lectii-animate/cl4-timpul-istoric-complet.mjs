// Istorie, clasa a IV-a (varianta Completă): Trecut și prezent – timpul istoric, pe larg. Trecut apropiat și îndepărtat,
// prezent, viitor; istoria și istoricul (când și unde); scara unităților (zi … an, deceniu, secol sau veac, mileniu) și
// originea latină a cuvintelor (decem, mille); numerotarea secolelor (secolul I: anii 1–100; al XX-lea:
// 1901–2000), cifrele romane pe tablă, regula „tăiem două cifre și adunăm unu” (1457 → al XV-lea; 1600 → al XVI-lea);
// cele cinci epoci istorice cu trăsăturile lor; exersăm: construim axa (pas egal), adăugăm 1859, socotim intervale
// (1918 − 1859 = 59; 1918 − 1600 = 318); capcane: anii înainte și după Hristos (Herodot, Burebista, Decebal), anul 1900 și
// anul 2000 încheie secole, hotarele dintre epoci nu sunt tăiate cu foarfeca; aplicăm: axa timpului a unei familii
// (pas de un deceniu, generația), prezentul de azi va fi trecutul de mâine. Varianta De bază: cl4-timpul-istoric.
// Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-timpul-istoric-complet', baza: 'cl4-timpul-istoric', titlu: 'Trecut și prezent: deceniu, secol, mileniu, epoci istorice', icon: '⏳', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-timpul-istoric'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
// o axă a timpului desenată: liniuțele la X0, X0 + PAS, …, cu etichetele date; jos, texte suplimentare [x, y, text, culoare]
const axaImg = (etichete, X0, PAS, extra = []) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}${extra.map(([x, y, t, f]) => txt(x, y, t, 17, f)).join('')}`, 624, 100);
// un eveniment pe axă: emoji, anul sub el și o liniuță până la axă
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim
const TPV = [
  et('t1', 'trecut îndepărtat', 120, 80, '#fde68a', 19), et('t2', 'trecut apropiat', 250, 170, '#fef3c7', 19),
  et('t3', 'PREZENT', 390, 80, '#bbf7d0', 21), et('t4', 'VIITOR', 520, 170, '#bfdbfe', 21),
  ALB('t5', 'dacii', 120, 125), ALB('t6', 'copilăria bunicului', 250, 215), ALB('t7', 'acum', 390, 125), ALB('t8', 'mâine', 520, 215),
  ALB('sg', '━━━━━━━━━━━━━━━━━━━━━━━━━➜', 312, 280, 24),
];
const CAND = [ob('c1', '⏳', 'CÂND?', 200, 150, 110), ob('c2', '🗺️', 'UNDE?', 430, 150, 110), et('c3', 'azi: CÂND?', 312, 300, '#fde68a', 22)];

// Descoperim
const SCARA = [
  et('z1', 'zi', 110, 50, '#e5e7eb', 18), et('z2', 'săptămână', 245, 50, '#e5e7eb', 18), et('z3', 'lună', 380, 50, '#e5e7eb', 18), et('z4', 'an', 500, 50, '#e5e7eb', 18),
  et('z5', 'deceniu', 150, 110, '#fde68a', 22), et('z6', 'secol', 312, 110, '#fde68a', 22), et('z7', 'mileniu', 474, 110, '#fde68a', 22),
];
const SECOLE = ['secolul I: anii 1–100', 'al II-lea: anii 101–200', '…', 'al XX-lea: anii 1901–2000', 'al XXI-lea: anii 2001–2100'];
const EPOCI = [
  et('e1', '🪨 Preistoria', 312, 50, '#e5e7eb', 25), et('e2', '🏛️ Antichitatea', 312, 108, '#fde68a', 25), et('e3', '🏰 Evul Mediu', 312, 166, '#fecaca', 25),
  et('e4', '🚂 Epoca modernă', 312, 224, '#bfdbfe', 25), et('e5', '💻 Epoca contemporană', 312, 282, '#bbf7d0', 25),
  ALB('ea', '↓ de la cea mai veche la cea mai nouă', 312, 345, 18),
];
const sub = (k, w, y) => ALB(k, w, 312, y, 17);

// Exersăm: axa 1400 – 2000, pas de un secol
const X1 = 50, P1 = 88, x1 = (an) => Math.round(X1 + ((an - 1400) / 100) * P1);
const AXA1 = { k: 'axa', img: axaImg(['1400', '1500', '1600', '1700', '1800', '1900', '2000'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const STEFAN = pe('stefan', '👑', '1457', x1(1457)), MIHAI = pe('mihai', '⚔️', '1600', x1(1600)), CUZA = pe('cuza', '🤝', '1859', x1(1859)), UNIRE = pe('unire', '🇷🇴', '1918', x1(1918));
const LEG1 = [et('l1', '1457: Ștefan cel Mare devine domn', 312, 40, '#fffbea', 16), et('l2', '1600: Mihai Viteazul, domn al celor trei țări', 312, 76, '#fffbea', 16), et('l3', '1918: Marea Unire', 312, 112, '#fffbea', 16)];
const LEGC = et('l4', '1859: Unirea Principatelor', 312, 148, '#fde68a', 16);

// Capcane: înainte și după Hristos
const X2 = 40, P2 = 76, x2 = (an) => Math.round(X2 + ((an + 500) / 100) * P2); // an negativ = înainte de Hristos
const AXA2 = { k: 'axa', img: axaImg(['500', '400', '300', '200', '100', '★', '100', '200'], X2, P2, [[230, 92, 'înainte de Hristos (î.Hr.)', '#fecaca'], [510, 92, 'după Hristos (d.Hr.)', '#bbf7d0']]), x: 312, y: 310, m: 624, h: 100 };
const HRISTOS = [et('h0', '★ începutul socotelii anilor: nașterea lui Hristos', 312, 60, '#fffbea', 17)];
const VECHI = [
  ...pe('herodot', '📜', 'Herodot', x2(-440)), ...pe('burebista', '👑', 'Burebista', x2(-70)), ...pe('decebal', '🛡️', 'Decebal', x2(100)),
  et('hv', '← cu cât numărul e mai mare, cu atât e mai vechi', 230, 120, '#fecaca', 16),
];

// Aplicăm: axa familiei, 1950 – 2030, pas de un deceniu
const X3 = 40, P3 = 68, x3 = (an) => Math.round(X3 + ((an - 1950) / 10) * P3);
const AXA3 = { k: 'axa', img: axaImg(['1950', '1960', '1970', '1980', '1990', '2000', '2010', '2020', '2030'], X3, P3), x: 312, y: 310, m: 624, h: 100 };
const FAMILIE = [
  ...pe('bunic', '👴', 'bunicul, 1958', x3(1958)), ...pe('mama', '👩', 'mama, 1987', x3(1987)), ...pe('ioana', '👧', 'Ioana, 2016', x3(2016)),
  et('fg', 'pasul axei: un deceniu', 312, 60, '#fffbea', 18),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Nisipul meu curge mereu, la fel ca timpul. Azi învățăm să măsurăm timpul ca istoricii și călătorim pe axa timpului până la daci și înapoi.', s: { obiecte: [ob('s1', '⏳', '', 312, 160, 130)] } },
  { c: 'C', poza: 'gandeste', t: 'Bunicul spune că, pe vremea lui, nu existau telefoane mobile. Asta înseamnă că și copilăria lui e istorie?' },
  { c: 'B', poza: 'arata', t: 'Da! Tot ce s-a petrecut înainte de clipa de acum este trecut. Copilăria bunicului e un trecut apropiat, iar vremea dacilor, un trecut îndepărtat. Prezentul este ce trăim acum, iar viitorul, ce urmează.', s: { obiecte: TPV } },
  { c: 'B', poza: 'arata', t: 'Istoria este știința care cercetează trecutul oamenilor, iar cel care o studiază este istoricul. Despre orice întâmplare, istoricul vrea să afle când s-a petrecut și unde. Azi ne ocupăm de prima întrebare: când?', s: { obiecte: CAND } },
  { c: 'B', q: { text: 'Ce cercetează istoria?', var: ['trecutul oamenilor', 'stelele și planetele', 'vremea de mâine'], corect: 'trecutul oamenilor', bine: 'Corect! Istoria cercetează cum au trăit oamenii în trecut și ce întâmplări le-au schimbat viața.', rau: 'Stelele le cercetează astronomia, iar vremea, meteorologia. Istoria cercetează trecutul oamenilor.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru a măsura timpul folosim o scară de unități. Pentru o vacanță numărăm zilele și săptămânile, pentru vârstă numărăm anii. Pentru istorie, care cuprinde mii de ani, ne trebuie trepte mai mari.', s: { obiecte: SCARA } },
  { c: 'B', poza: 'arata', t: 'Deceniul înseamnă zece ani. Cuvântul vine din limba latină, în care decem înseamnă zece. Copiii din clasa a patra au trăit cam un deceniu.', s: { obiecte: cu(SCARA, 'z5', { lumina: true }), creta: ['1 deceniu = 10 ani'], cretaY: 180 } },
  { c: 'B', poza: 'arata', t: 'Secolul înseamnă o sută de ani, adică zece decenii. Bunicii îi spun uneori veac. Mileniul înseamnă o mie de ani, adică zece secole: în latină, mille înseamnă o mie.', s: { obiecte: cu(SCARA, ['z6', 'z7'], { lumina: true }), creta: ['1 deceniu = 10 ani', '1 secol (veac) = 100 de ani = 10 decenii', '1 mileniu = 1 000 de ani = 10 secole'], cretaY: 175 } },
  { c: 'B', q: { text: 'Câte decenii are un secol?', var: [10, 100, 5], corect: 10, bine: 'Bravo! O sută de ani împărțiți în bucăți de câte zece ani fac zece decenii.', rau: 'Un secol are o sută de ani, iar un deceniu are zece ani. În o sută intră de zece ori zece, deci zece decenii.' } },
  { c: 'B', poza: 'arata', t: 'Secolele se numără de la începutul socotelii anilor. Secolul întâi cuprinde anii de la unu la o sută, secolul al doilea, anii de la o sută unu la două sute, și tot așa. Istoricii scriu numărul secolului cu cifre romane.', s: { obiecte: [], creta: SECOLE, cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Primul exemplu: Ștefan cel Mare a devenit domn al Moldovei în anul o mie patru sute cincizeci și șapte. Tăiem ultimele două cifre și rămâne paisprezece. Adunăm unu și obținem cincisprezece: secolul al cincisprezecelea.', s: { creta: ['1457 → 14 + 1 = 15', 'secolul al XV-lea'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Al doilea exemplu: Mihai Viteazul a ajuns domn al celor trei țări în anul o mie șase sute. Acest an se termină în două zerouri, deci încheie un secol: este ultimul an al secolului al șaisprezecelea. Aici nu mai adunăm unu.', s: { creta: ['1600 → ultimul an al secolului al XVI-lea'], cretaY: 150 } },
  { c: 'B', q: { text: 'Ștefan cel Mare a domnit până în anul 1504. În ce secol este acest an?', rostit: 'Ștefan cel Mare a domnit până în anul o mie cinci sute patru. În ce secol este acest an?', var: ['al șaisprezecelea', 'al cincisprezecelea', 'al cincilea'], corect: 'al șaisprezecelea', bine: 'Corect! Tăiem patru și rămâne cincisprezece, iar cincisprezece plus unu fac șaisprezece. Ștefan a domnit în două secole: al cincisprezecelea și al șaisprezecelea.', rau: 'Tăiem ultimele două cifre: rămâne cincisprezece. Adunăm unu și obținem secolul al șaisprezecelea.' } },
  { c: 'B', poza: 'arata', t: 'Pentru perioade și mai lungi, istoricii împart trecutul în epoci istorice. O epocă este o perioadă lungă, cu trăsături care o deosebesc de celelalte. Sunt cinci, așezate de la cea mai veche la cea mai nouă.', s: { obiecte: EPOCI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Preistoria este cea mai lungă. Oamenii vânau, culegeau, apoi au învățat să cultive pământul și să lucreze metalele, dar nu știau să scrie. Antichitatea începe cu apariția scrisului, acum peste cinci mii de ani. Atunci au trăit grecii, romanii și dacii.', s: { obiecte: cu(EPOCI, ['e1', 'e2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Evul Mediu este vremea cetăților, a castelelor și a voievozilor, ca Mircea cel Bătrân, Ștefan cel Mare și Mihai Viteazul. Epoca modernă aduce fabrici, trenuri și ziare. Atunci s-au unit Moldova și Țara Românească, sub Alexandru Ioan Cuza.', s: { obiecte: cu(EPOCI, ['e3', 'e4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Epoca contemporană este epoca bunicilor, a părinților și a noastră, cu avioane, calculatoare și internet. Ea continuă și azi.', s: { obiecte: cu(EPOCI, 'e5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce epocă începe odată cu apariția scrisului?', var: ['Antichitatea', 'Preistoria', 'Evul Mediu'], corect: 'Antichitatea', bine: 'Corect! Înainte de scris era Preistoria. Odată cu scrisul începe Antichitatea.', rau: 'Preistoria este epoca dinainte de scris. Antichitatea începe odată cu apariția scrisului.' }, s: { obiecte: cu(EPOCI, 'e2', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum construim împreună o axă a timpului. Tragem o linie cu săgeata spre dreapta, adică spre viitor. Alegem un pas, aici un secol, și îl păstrăm la fel pe toată axa: intervale egale de timp, distanțe egale pe linie.', s: { obiecte: [AXA1] } },
  { c: 'C', poza: 'gandeste', t: 'Pun întâmplările în ordine: Ștefan cel Mare devine domn în o mie patru sute cincizeci și șapte, Mihai Viteazul ajunge domn al celor trei țări în o mie șase sute, iar Marea Unire e în o mie nouă sute optsprezece.', s: { obiecte: [AXA1, ...STEFAN, ...MIHAI, ...UNIRE, ...LEG1] } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Le-ai așezat de la stânga la dreapta, de la cea mai veche la cea mai nouă. Acum adaug Unirea Principatelor, din anul o mie opt sute cincizeci și nouă.', s: { obiecte: [AXA1, ...STEFAN, ...MIHAI, ...UNIRE, ...LEG1, LEGC] } },
  { c: 'B', q: { text: 'Unde așezăm pe axă Unirea Principatelor (1859)?', rostit: 'Unde așezăm pe axă Unirea Principatelor, din o mie opt sute cincizeci și nouă?', var: ['între Mihai și Marea Unire', 'înainte de Ștefan', 'după Marea Unire'], corect: 'între Mihai și Marea Unire', bine: 'Corect! O mie opt sute cincizeci și nouă vine după o mie șase sute și înainte de o mie nouă sute optsprezece.', rau: 'Comparăm anii: o mie opt sute cincizeci și nouă este după o mie șase sute, dar înainte de o mie nouă sute optsprezece. Deci stă între ele.' } },
  { c: 'B', poza: 'arata', t: 'Pe axă putem și socoti. De la Unirea Principatelor până la Marea Unire au trecut cincizeci și nouă de ani. Scădem anul mai vechi din anul mai nou. Cincizeci și nouă de ani înseamnă aproape șase decenii.', s: { obiecte: [AXA1, ...STEFAN, ...MIHAI, ...pe('cuza', '🤝', '1859', x1(1859), true), ...pe('unire', '🇷🇴', '1918', x1(1918), true)], creta: ['1918 − 1859 = 59 de ani', 'aproape 6 decenii'], cretaY: 24 } },
  { c: 'B', q: { text: 'Câți ani au trecut de la 1600 până la 1918?', rostit: 'Câți ani au trecut de la unirea lui Mihai Viteazul, din o mie șase sute, până la Marea Unire, din o mie nouă sute optsprezece?', var: [318, 418, 308], corect: 318, bine: 'Bravo! O mie nouă sute optsprezece minus o mie șase sute fac trei sute optsprezece ani, adică peste trei secole.', rau: 'Scădem anul mai vechi din cel mai nou: o mie nouă sute optsprezece minus o mie șase sute fac trei sute optsprezece ani.' }, s: { obiecte: [AXA1, ...STEFAN, ...pe('mihai', '⚔️', '1600', x1(1600), true), ...CUZA, ...pe('unire', '🇷🇴', '1918', x1(1918), true)], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: anii de dinainte de Hristos. Noi numărăm anii de la nașterea lui Iisus Hristos. Anii de după se numesc ani după Hristos, iar cei dinainte, ani înainte de Hristos. Pe tablă și în cărți îi scriem prescurtat, ca aici.', s: { obiecte: [AXA2, ...HRISTOS] } },
  { c: 'B', poza: 'arata', t: 'Înainte de Hristos, anii se numără înapoi, ca la o numărătoare inversă: cu cât numărul e mai mare, cu atât anul e mai vechi. Herodot a scris despre geți în secolul al cincilea înainte de Hristos, cu mult înainte de regele Burebista, care a trăit în secolul întâi înainte de Hristos.', s: { obiecte: [AXA2, ...VECHI] } },
  { c: 'B', q: { text: 'Burebista a trăit în secolul I î.Hr., iar Decebal în secolul I d.Hr. Cine a trăit primul?', rostit: 'Burebista a trăit în secolul întâi înainte de Hristos, iar Decebal, în secolul întâi după Hristos. Cine a trăit primul?', var: ['Burebista', 'Decebal', 'în același timp'], corect: 'Burebista', bine: 'Corect! Anii înainte de Hristos vin înaintea celor de după. Burebista a trăit cu peste o sută de ani înaintea lui Decebal.', rau: 'Tot ce este înainte de Hristos stă mai la stânga pe axă, deci e mai vechi. Burebista a trăit înaintea lui Decebal.' }, s: { obiecte: [AXA2, ...cu(VECHI, ['burebista', 'decebal'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: anul o mie nouă sute nu face parte din secolul al douăzecilea. El încheie secolul al nouăsprezecelea. La fel, anul două mii încheie secolul al douăzecilea, iar mileniul al treilea a început abia în anul două mii unu.', s: { obiecte: [], creta: ['1900 → ultimul an al secolului al XIX-lea', '1901 → primul an al secolului al XX-lea', '2001 → începe mileniul al III-lea'], cretaY: 130 } },
  { c: 'B', q: { text: 'Anul 2000 face parte din secolul:', rostit: 'Anul două mii face parte din secolul:', var: ['al douăzecilea', 'al douăzeci și unulea'], corect: 'al douăzecilea', bine: 'Bravo! Anul două mii este ultimul an al secolului al douăzecilea. Secolul al douăzeci și unulea începe cu două mii unu.', rau: 'Anii terminați în două zerouri încheie un secol. Anul două mii este ultimul an al secolului al douăzecilea.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: hotarele dintre epoci nu sunt tăiate cu foarfeca. Oamenii nu s-au trezit într-o dimineață în Evul Mediu! Schimbările au venit încet, iar istoricii aleg ca hotare câteva întâmplări mari, uneori diferite de la o țară la alta.', s: { obiecte: EPOCI, creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm totul la o familie. Ioana, o elevă din clasa a patra, a făcut axa timpului a familiei ei, cu pasul de un deceniu. Bunicul s-a născut în o mie nouă sute cincizeci și opt, mama în o mie nouă sute optzeci și șapte, iar Ioana în două mii șaisprezece.', s: { obiecte: [AXA3, ...FAMILIE] } },
  { c: 'B', q: { text: 'Cam câte decenii sunt între nașterea mamei (1987) și a Ioanei (2016)?', rostit: 'Cam câte decenii sunt între nașterea mamei, în o mie nouă sute optzeci și șapte, și nașterea Ioanei, în două mii șaisprezece?', var: ['cam trei decenii', 'cam un secol', 'cam un deceniu'], corect: 'cam trei decenii', bine: 'Corect! Două mii șaisprezece minus o mie nouă sute optzeci și șapte fac douăzeci și nouă de ani, aproape trei decenii.', rau: 'Socotim: două mii șaisprezece minus o mie nouă sute optzeci și șapte fac douăzeci și nouă de ani. Asta înseamnă cam trei decenii.' }, s: { obiecte: [AXA3, ...cu(FAMILIE, ['mama', 'ioana'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Între bunici, părinți și copii trec, de obicei, câteva decenii. O astfel de treaptă din familie se numește generație. Pe axa Ioanei sunt trei generații, iar bunicul s-a născut în secolul trecut, în al douăzecilea.', s: { obiecte: [AXA3, ...FAMILIE, et('gn', 'bunicul → mama → Ioana: 3 generații', 312, 120, '#bbf7d0', 18)] } },
  { c: 'C', poza: 'bucuros', t: 'Pot face și eu axa familiei mele! Îi întreb pe părinți și pe bunici în ce an s-au născut.' },
  { c: 'B', poza: 'arata', t: 'Minunat! Și gândește-te la ceva: peste o sută de ani, alți copii vor învăța la istorie despre vremea noastră. Prezentul de azi va fi trecutul lor. De aceea, istoria nu se termină niciodată.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum se măsoară timpul în istorie.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Timpul istoric', randuri: ['Deceniu: 10 ani. Secol: 100 de ani. Mileniu: 1 000 de ani.', 'Secolul al douăzecilea: anii 1901–2000.', 'Epocile: Preistoria, Antichitatea, Evul Mediu, modernă, contemporană.', 'Axa timpului: pas egal, săgeata spre viitor.', 'Înainte de Hristos: numărul mai mare e mai vechi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Deceniu: zece ani. Secol: o sută de ani. Mileniu: o mie de ani. Secolul: tăiem două cifre și adunăm unu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câți ani are un mileniu?', null, '1 000', ['100', '10'], 'Mileniul are o mie de ani, adică zece secole.'),
    b('Ce cercetează istoria?', null, 'trecutul oamenilor', ['vremea de mâine', 'stelele'], 'Istoria cercetează cum au trăit oamenii în trecut.'),
    b('Pe axa timpului, săgeata arată spre:', null, 'viitor', ['trecut', 'Preistorie'], 'Axa merge de la trecut, în stânga, spre viitor, în dreapta.'),
    // mediu
    e('Anul 1859 face parte din secolul:', 'Anul o mie opt sute cincizeci și nouă face parte din secolul:', 'al nouăsprezecelea', ['al optsprezecelea', 'al douăzecilea']),
    e('Anul 1800 face parte din secolul:', 'Anul o mie opt sute face parte din secolul:', 'al optsprezecelea', ['al nouăsprezecelea', 'al optulea'], 'Anii terminați în două zerouri încheie secolul: o mie opt sute este ultimul an al secolului al optsprezecelea.'),
    e('Ce epocă vine imediat după Antichitate?', null, 'Evul Mediu', ['Epoca modernă', 'Preistoria'], 'Ordinea: Preistoria, Antichitatea, Evul Mediu, Epoca modernă, Epoca contemporană.'),
    // de gândire
    e('Un vas este din anul 300 î.Hr., altul din anul 100 î.Hr. Care este mai vechi?', 'Un vas este din anul trei sute înainte de Hristos, altul din anul o sută înainte de Hristos. Care este mai vechi?', 'primul vas', ['al doilea vas', 'au aceeași vârstă'], 'Înainte de Hristos, numărul mai mare arată un an mai vechi.'),
    e('Mileniul al III-lea a început în anul:', 'Mileniul al treilea a început în anul:', 2001, [2000, 3000], 'Fiecare secol și fiecare mileniu încep cu un an terminat în unu.'),
  ];
}
