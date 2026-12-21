// Istorie, clasa a IV-a (varianta Integrală): Trecut și prezent — timpul istoric, toată lecția de la școală, spusă concis.
// Istoria și istoricul (când? unde? de unde știm?); ce știm deja: zi, săptămână, lună, an, calendarul și ceasul. Trecut
// (apropiat, îndepărtat), prezent, viitor. Deceniu (decem), secol sau veac, mileniu (mille); cifrele romane. Numărarea
// anilor de la nașterea lui Hristos; secolul I = anii 1–100; regula „tăiem două cifre și adunăm unu”, anii terminați în
// 00; mileniile. Cele cinci epoci istorice (Preistoria, Antichitatea, Evul Mediu, Epoca modernă, Epoca contemporană),
// cu trăsăturile lor; hotarele nu sunt tăiate cu foarfeca. Axa timpului: pas egal, săgeata spre viitor, cronologia,
// intervale de ani. Capcane: î.Hr./d.Hr., anii 1900/2000, secolul nu e anul. Varianta De bază: cl4-timpul-istoric.
// Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-timpul-istoric-integral', baza: 'cl4-timpul-istoric', titlu: 'Trecut și prezent: deceniu, secol, mileniu, epoci istorice', icon: '⏳', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-timpul-istoric'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Trecut, prezent, viitor', 'Deceniu, secol, mileniu', 'Cum aflăm secolul', 'Epocile istorice', 'Axa timpului', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
// o axă a timpului: liniuțele la X0, X0 + PAS, …, cu etichetele date; jos, texte suplimentare [x, y, text, culoare]
const axaImg = (etichete, X0, PAS, extra = []) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}${extra.map(([x, y, t, f]) => txt(x, y, t, 17, f)).join('')}`, 624, 100);
// un eveniment pe axă: emoji, eticheta sub el și o liniuță până la axă
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim
const START = [ob('s1', '⏳', '', 312, 120, 120), et('s2', 'ISTORIA: știința despre trecutul oamenilor', 312, 270, '#fde68a', 19)];
const CAND = [ob('c1', '⏳', 'CÂND?', 130, 140, 90), ob('c2', '🗺️', 'UNDE?', 312, 140, 90), ob('c3', '🔎', 'DE UNDE ȘTIM?', 494, 140, 90), et('c4', 'azi: CÂND? timpul istoric', 312, 300, '#fde68a', 21)];

// Ce știm deja
const MICI = [
  ob('m1', '🕐', 'ceasul: ore, minute', 160, 110, 80), ob('m2', '📅', 'calendarul: zile, luni', 464, 110, 80),
  et('m3', '1 săptămână = 7 zile', 312, 230, '#e5e7eb', 19), et('m4', '1 an = 12 luni = 365 sau 366 de zile', 312, 290, '#e5e7eb', 19),
];

// Trecut, prezent, viitor
const TPV = [
  et('t1', 'trecut îndepărtat', 120, 80, '#fde68a', 19), et('t2', 'trecut apropiat', 250, 170, '#fef3c7', 19),
  et('t3', 'PREZENT', 390, 80, '#bbf7d0', 21), et('t4', 'VIITOR', 520, 170, '#bfdbfe', 21),
  ALB('t5', 'dacii', 120, 125), ALB('t6', 'copilăria bunicului', 250, 215), ALB('t7', 'acum', 390, 125), ALB('t8', 'mâine', 520, 215),
  ALB('sg', '━━━━━━━━━━━━━━━━━━━━━━━━━➜', 312, 280, 24),
];
const CUVINTE_T = [
  et('w1', 'TRECUT: demult, odinioară, ieri, pe vremuri', 312, 80, '#fde68a', 19),
  et('w2', 'PREZENT: acum, azi, în zilele noastre', 312, 170, '#bbf7d0', 19),
  et('w3', 'VIITOR: mâine, peste ani, cândva', 312, 260, '#bfdbfe', 19),
];

// Deceniu, secol, mileniu
const SCARA = [
  et('z1', 'zi', 110, 50, '#e5e7eb', 18), et('z2', 'săptămână', 245, 50, '#e5e7eb', 18), et('z3', 'lună', 380, 50, '#e5e7eb', 18), et('z4', 'an', 500, 50, '#e5e7eb', 18),
  et('z5', 'deceniu', 150, 110, '#fde68a', 22), et('z6', 'secol (veac)', 312, 110, '#fde68a', 22), et('z7', 'mileniu', 474, 110, '#fde68a', 22),
];
const ROMANE = [
  et('r1', 'I = 1', 90, 70, '#fffbea', 22), et('r2', 'V = 5', 220, 70, '#fffbea', 22), et('r3', 'X = 10', 360, 70, '#fffbea', 22), et('r4', 'L = 50', 510, 70, '#fffbea', 22),
  et('r5', 'C = 100', 220, 140, '#fffbea', 22), et('r6', 'M = 1 000', 420, 140, '#fffbea', 22),
  et('r7', 'secolul al XV-lea = secolul 15', 312, 240, '#fde68a', 20), et('r8', 'mileniul al III-lea = mileniul 3', 312, 300, '#fde68a', 20),
];

// Cum aflăm secolul
const HR = [ob('h1', '⭐', 'anul 1', 312, 110, 90), et('h2', 'numărăm anii de la nașterea lui Hristos', 312, 240, '#fffbea', 19), et('h3', 'după Hristos (d.Hr.) · înainte de Hristos (î.Hr.)', 312, 300, '#fffbea', 17)];
const SECOLE = ['secolul I: anii 1–100', 'al II-lea: anii 101–200', '…', 'al XX-lea: anii 1901–2000', 'al XXI-lea: anii 2001–2100'];
const MILENII = ['mileniul I: anii 1–1000', 'mileniul al II-lea: anii 1001–2000', 'mileniul al III-lea: anii 2001–3000'];

// Epocile istorice
const EPOCI = [
  et('e1', '🪨 Preistoria', 312, 50, '#e5e7eb', 25), et('e2', '🏛️ Antichitatea', 312, 108, '#fde68a', 25), et('e3', '🏰 Evul Mediu', 312, 166, '#fecaca', 25),
  et('e4', '🚂 Epoca modernă', 312, 224, '#bfdbfe', 25), et('e5', '💻 Epoca contemporană', 312, 282, '#bbf7d0', 25),
  ALB('ea', '↓ de la cea mai veche la cea mai nouă', 312, 345, 18),
];
const PREIST = [ob('p1', '🏹', 'vânătoare, cules', 112, 120, 76), ob('p2', '🌾', 'agricultura', 312, 120, 76), ob('p3', '⚒️', 'metalele', 512, 120, 76), et('p4', 'PREISTORIA: oamenii nu știau să scrie', 312, 280, '#e5e7eb', 20)];
const ANTIC = [ob('a1', '✍️', 'apare scrisul', 112, 120, 76), ob('a2', '🏛️', 'grecii, romanii', 312, 120, 76), ob('a3', '🛡️', 'geto-dacii', 512, 120, 76), et('a4', 'ANTICHITATEA: de la apariția scrisului', 312, 280, '#fde68a', 20)];
const MEDIU = [ob('v1', '🏰', 'cetăți, castele', 112, 120, 76), ob('v2', '👑', 'voievozi, regi', 312, 120, 76), ob('v3', '📜', 'cronici', 512, 120, 76), et('v4', 'EVUL MEDIU: Mircea, Ștefan, Mihai', 312, 280, '#fecaca', 20)];
const MODCON = [
  ob('n1', '🏭', '', 112, 70, 56), ob('n2', '🚂', '', 312, 70, 56), ob('n3', '📰', '', 512, 70, 56), et('n4', 'EPOCA MODERNĂ: fabrici, trenuri, ziare; 1859', 312, 140, '#bfdbfe', 18),
  ob('k1', '✈️', '', 112, 220, 56), ob('k2', '💻', '', 312, 220, 56), ob('k3', '🌐', '', 512, 220, 56), et('k4', 'EPOCA CONTEMPORANĂ: continuă și azi', 312, 290, '#bbf7d0', 18),
];

// Axa timpului: 1400 – 2000, pas de un secol
const X1 = 50, P1 = 88, x1 = (an) => Math.round(X1 + ((an - 1400) / 100) * P1);
const AXA1 = { k: 'axa', img: axaImg(['1400', '1500', '1600', '1700', '1800', '1900', '2000'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const STEFAN = (l = false) => pe('stefan', '👑', '1457', x1(1457), l), MIHAI = (l = false) => pe('mihai', '⚔️', '1600', x1(1600), l);
const CUZA = (l = false) => pe('cuza', '🤝', '1859', x1(1859), l), UNIRE = (l = false) => pe('unire', '🇷🇴', '1918', x1(1918), l);
const LEG1 = [et('l1', '1457: Ștefan cel Mare devine domn', 312, 36, '#fffbea', 16), et('l2', '1600: Mihai Viteazul, domn al celor trei țări', 312, 72, '#fffbea', 16), et('l3', '1859: Unirea Principatelor', 312, 108, '#fffbea', 16), et('l4', '1918: Marea Unire', 312, 144, '#fffbea', 16)];
const REGULI_AXA = [et('ra1', '1. o linie dreaptă, cu săgeata spre viitor', 312, 60, '#fffbea', 19), et('ra2', '2. pas egal: aceeași distanță = același timp', 312, 125, '#fffbea', 19), et('ra3', '3. mai vechi: la stânga; mai nou: la dreapta', 312, 190, '#fffbea', 19)];

// Capcane: înainte și după Hristos
const X2 = 40, P2 = 76, x2 = (an) => Math.round(X2 + ((an + 500) / 100) * P2); // an negativ = înainte de Hristos
const AXA2 = { k: 'axa', img: axaImg(['500', '400', '300', '200', '100', '★', '100', '200'], X2, P2, [[230, 92, 'înainte de Hristos (î.Hr.)', '#fecaca'], [510, 92, 'după Hristos (d.Hr.)', '#bbf7d0']]), x: 312, y: 310, m: 624, h: 100 };
const VECHI = [
  ...pe('herodot', '📜', 'Herodot', x2(-440)), ...pe('burebista', '👑', 'Burebista', x2(-70)), ...pe('decebal', '🛡️', 'Decebal', x2(100)),
  et('hv', '← î.Hr.: cu cât numărul e mai mare, cu atât e mai vechi', 312, 60, '#fecaca', 16),
];
const ZERO = ['1900 → ultimul an al secolului al XIX-lea', '1901 → primul an al secolului al XX-lea', '2000 → ultimul an al secolului al XX-lea', '2001 → începe secolul al XXI-lea și mileniul al III-lea'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Nisipul meu curge mereu, la fel ca timpul. Azi învățăm toată lecția despre timpul istoric: cum măsoară istoricii timpul și cum îl desenăm pe axa timpului.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Dar ce este, de fapt, istoria?' },
  { c: 'B', poza: 'arata', t: 'Istoria este știința care cercetează trecutul oamenilor, iar cel care o studiază se numește istoric. Despre orice întâmplare, istoricul întreabă: când s-a petrecut, unde s-a petrecut și de unde știm. Azi ne ocupăm de prima întrebare: când?', s: { obiecte: CAND } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Tu știi deja să măsori timpul scurt. Ceasul ne arată orele și minutele, iar calendarul, zilele, săptămânile și lunile. O săptămână are șapte zile, iar un an are douăsprezece luni.', s: { obiecte: MICI } },
  { c: 'B', q: { text: 'Câte luni are un an?', var: [12, 10, 7], corect: 12, bine: 'Corect! De la ianuarie până la decembrie sunt douăsprezece luni.', rau: 'Un an are douăsprezece luni, de la ianuarie până la decembrie. Șapte sunt zilele săptămânii.' }, s: { obiecte: cu(MICI, 'm4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar istoria are mii de ani. Cum socotești atâția ani, cu zile și săptămâni?' },
  { c: 'B', poza: 'arata', t: 'Nu se poate, ar fi prea multe! De aceea, istoricii folosesc unități de timp mai mari decât anul. Le învățăm imediat. Întâi, însă, câteva cuvinte despre trecut.' },

  // Trecut, prezent, viitor
  { cap: 2, c: 'B', poza: 'arata', t: 'Tot ce s-a petrecut înainte de clipa de acum este trecut. Prezentul este ce trăim acum, iar viitorul este ce urmează. Timpul curge mereu într-o singură direcție: din trecut, prin prezent, spre viitor.', s: { obiecte: TPV } },
  { c: 'B', poza: 'arata', t: 'Trecutul poate fi apropiat, cum e copilăria bunicului, sau îndepărtat, cum e vremea dacilor. Cu cât un lucru s-a întâmplat mai demult, cu atât e mai departe de noi în timp.', s: { obiecte: cu(TPV, ['t1', 't2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Vremea dacilor este un trecut:', var: ['îndepărtat', 'apropiat', 'viitor'], corect: 'îndepărtat', bine: 'Bravo! Dacii au trăit acum aproape două mii de ani.', rau: 'Dacii au trăit cu foarte mult timp în urmă. Este un trecut îndepărtat.' }, s: { obiecte: cu(TPV, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unele cuvinte ne arată despre ce timp vorbim. Demult, odinioară și pe vremuri arată trecutul. Acum și în zilele noastre arată prezentul. Mâine și peste ani arată viitorul.', s: { obiecte: CUVINTE_T } },
  { c: 'B', q: { text: '„Odinioară, oamenii mergeau la târg cu căruța.” Despre ce timp vorbește propoziția?', var: ['trecut', 'prezent', 'viitor'], corect: 'trecut', bine: 'Corect! Odinioară înseamnă demult, deci trecutul.', rau: 'Cuvântul odinioară înseamnă demult. Propoziția vorbește despre trecut.' }, s: { obiecte: cu(CUVINTE_T, 'w1', { lumina: true }) } },

  // Deceniu, secol, mileniu
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată scara unităților de timp. Cele mici, zi, săptămână, lună și an, le știi. Pentru istorie folosim trei trepte mai mari: deceniul, secolul și mileniul.', s: { obiecte: SCARA } },
  { c: 'B', poza: 'arata', t: 'Deceniul înseamnă zece ani. Cuvântul vine din limba latină, unde decem înseamnă zece. Tu ai trăit cam un deceniu.', s: { obiecte: cu(SCARA, 'z5', { lumina: true }), creta: ['1 deceniu = 10 ani'], cretaY: 180 } },
  { c: 'B', poza: 'arata', t: 'Secolul înseamnă o sută de ani, adică zece decenii. Un cuvânt vechi pentru secol este veac. Mileniul înseamnă o mie de ani, adică zece secole. În latină, mille înseamnă o mie.', s: { obiecte: cu(SCARA, ['z6', 'z7'], { lumina: true }), creta: ['1 deceniu = 10 ani', '1 secol (veac) = 100 de ani = 10 decenii', '1 mileniu = 1 000 de ani = 10 secole'], cretaY: 175 } },
  { c: 'B', q: { text: 'Câte decenii are un secol?', var: [10, 100, 5], corect: 10, bine: 'Bravo! O sută de ani înseamnă de zece ori câte zece ani.', rau: 'Un secol are o sută de ani, iar un deceniu are zece ani. În o sută intră de zece ori zece, deci zece decenii.' } },
  { c: 'B', q: { text: 'Câți ani are un mileniu?', var: ['1 000', '100', '10'], rostit: 'Câți ani are un mileniu?', corect: '1 000', bine: 'Corect! Mileniul are o mie de ani, adică zece secole.', rau: 'Zece ani are deceniul, o sută, secolul. Mileniul are o mie de ani.' } },
  { c: 'B', poza: 'arata', t: 'Istoricii scriu numărul secolelor și al mileniilor cu cifre romane. Le-ai învățat la matematică: I înseamnă unu, V cinci, X zece, L cincizeci, C o sută, iar M o mie. Așa, secolul al cincisprezecelea se scrie cu zece și cinci, adică X și V.', s: { obiecte: ROMANE, creta: [] } },

  // Cum aflăm secolul
  { cap: 4, c: 'B', poza: 'arata', t: 'Noi numărăm anii de la nașterea lui Iisus Hristos. Anii de după se numesc ani după Hristos, iar cei de dinainte, ani înainte de Hristos. Când nu scrie nimic lângă an, e vorba de un an după Hristos.', s: { obiecte: HR } },
  { c: 'B', poza: 'arata', t: 'Secolul întâi cuprinde anii de la unu la o sută. Secolul al doilea, anii de la o sută unu la două sute, și tot așa. Secolul al douăzecilea cuprinde anii de la o mie nouă sute unu la două mii. Noi trăim în secolul al douăzeci și unulea.', s: { obiecte: [], creta: SECOLE, cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm secolul unui an, avem o regulă. Ștefan cel Mare a devenit domn în anul o mie patru sute cincizeci și șapte. Tăiem ultimele două cifre și rămâne paisprezece. Adunăm unu și obținem cincisprezece: secolul al cincisprezecelea.', s: { creta: ['1457 → 14 + 1 = 15', 'secolul al XV-lea'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Atenție la anii terminați în două zerouri! Ei încheie un secol. Anul o mie șase sute, când Mihai Viteazul a unit cele trei țări, este ultimul an al secolului al șaisprezecelea. Aici tăiem zerourile și nu mai adunăm unu.', s: { creta: ['1600 → 16', 'ultimul an al secolului al XVI-lea'], cretaY: 150 } },
  { c: 'B', q: { text: 'Anul 1859, al Unirii Principatelor, este în secolul:', rostit: 'Anul o mie opt sute cincizeci și nouă, al Unirii Principatelor, este în secolul:', var: ['al nouăsprezecelea', 'al optsprezecelea', 'al douăzecilea'], corect: 'al nouăsprezecelea', bine: 'Corect! Tăiem cincizeci și nouă, rămâne optsprezece, iar optsprezece plus unu fac nouăsprezece.', rau: 'Tăiem ultimele două cifre: rămâne optsprezece. Adunăm unu și obținem secolul al nouăsprezecelea.' }, s: { creta: ['1859 → 18 + 1 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Anul 1700 este în secolul:', rostit: 'Anul o mie șapte sute este în secolul:', var: ['al șaptesprezecelea', 'al optsprezecelea'], corect: 'al șaptesprezecelea', bine: 'Bravo! Se termină în două zerouri, deci încheie secolul al șaptesprezecelea.', rau: 'Anii terminați în două zerouri încheie un secol. O mie șapte sute este ultimul an al secolului al șaptesprezecelea.' }, s: { creta: ['1700 → ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Mileniile se numără la fel. Mileniul întâi cuprinde anii de la unu la o mie, al doilea, anii de la o mie unu la două mii. Noi trăim în mileniul al treilea, care a început în anul două mii unu.', s: { creta: MILENII, cretaY: 130 } },

  // Epocile istorice
  { cap: 5, c: 'B', poza: 'arata', t: 'Pentru perioade foarte lungi, istoricii împart trecutul în epoci istorice. O epocă este o perioadă lungă, cu trăsături care o deosebesc de celelalte. Sunt cinci, de la cea mai veche la cea mai nouă.', s: { obiecte: EPOCI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Preistoria este cea mai lungă. La început, oamenii vânau și culegeau fructe. Apoi au învățat să cultive pământul, să crească animale și să lucreze metalele. Dar nu știau încă să scrie.', s: { obiecte: PREIST } },
  { c: 'B', poza: 'arata', t: 'Antichitatea începe odată cu apariția scrisului, acum peste cinci mii de ani. Atunci au trăit grecii, romanii și strămoșii noștri, geto-dacii. Mulți istorici spun că Antichitatea se încheie în anul patru sute șaptezeci și șase.', s: { obiecte: ANTIC } },
  { c: 'B', q: { text: 'Ce deosebește Antichitatea de Preistorie?', var: ['apariția scrisului', 'apariția trenurilor', 'apariția internetului'], corect: 'apariția scrisului', bine: 'Corect! Oamenii din Preistorie nu știau să scrie. Antichitatea începe cu scrisul.', rau: 'Trenurile și internetul sunt mult mai noi. Antichitatea începe odată cu apariția scrisului.' }, s: { obiecte: EPOCI } },
  { c: 'B', poza: 'arata', t: 'Evul Mediu este vremea cetăților, a castelelor și a cronicilor. Atunci au domnit voievozi ca Mircea cel Bătrân, Ștefan cel Mare și Mihai Viteazul.', s: { obiecte: MEDIU } },
  { c: 'B', poza: 'arata', t: 'Epoca modernă aduce fabrici, trenuri și ziare. Atunci, în o mie opt sute cincizeci și nouă, s-au unit Moldova și Țara Românească, sub Alexandru Ioan Cuza. Epoca contemporană este vremea bunicilor, a părinților și a noastră, cu avioane, calculatoare și internet. Ea continuă și azi.', s: { obiecte: MODCON } },
  { c: 'B', q: { text: 'În ce epocă au domnit Ștefan cel Mare și Mihai Viteazul?', var: ['Evul Mediu', 'Preistoria', 'Epoca contemporană'], corect: 'Evul Mediu', bine: 'Bravo! Evul Mediu este vremea voievozilor și a cetăților.', rau: 'Voievozii, cetățile și cronicile sunt semne ale Evului Mediu.' }, s: { obiecte: cu(EPOCI, 'e3', { lumina: true }) } },
  { c: 'B', q: { text: 'În ce epocă trăim noi?', var: ['Epoca contemporană', 'Epoca modernă', 'Antichitatea'], corect: 'Epoca contemporană', bine: 'Corect! Epoca contemporană continuă și azi.', rau: 'Noi trăim în cea mai nouă epocă: Epoca contemporană.' }, s: { obiecte: cu(EPOCI, 'e5', { lumina: true }) } },

  // Axa timpului
  { cap: 6, c: 'B', poza: 'arata', t: 'Ca să vedem dintr-o privire ordinea întâmplărilor, desenăm axa timpului. Avem trei reguli. Linia are săgeata spre dreapta, adică spre viitor. Pasul este egal: aceeași distanță înseamnă mereu același timp. Ce e mai vechi stă la stânga.', s: { obiecte: REGULI_AXA } },
  { c: 'B', poza: 'arata', t: 'Pe această axă, pasul este de un secol. Așezăm patru întâmplări: Ștefan cel Mare devine domn, Mihai Viteazul unește cele trei țări, Unirea Principatelor și Marea Unire.', s: { obiecte: [AXA1, ...STEFAN(), ...MIHAI(), ...CUZA(), ...UNIRE(), ...LEG1] } },
  { c: 'C', poza: 'gandeste', t: 'Deci axa pune întâmplările în ordinea în care s-au petrecut?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Așezarea întâmplărilor în ordinea în care s-au petrecut se numește cronologie. Cuvântul vine din greacă, unde cronos înseamnă timp.' },
  { c: 'B', q: { text: 'Care întâmplare stă cel mai la stânga pe axă?', var: ['Ștefan cel Mare devine domn', 'Marea Unire', 'Unirea Principatelor'], corect: 'Ștefan cel Mare devine domn', bine: 'Corect! Este cea mai veche, deci stă cel mai la stânga.', rau: 'Pe axă, cea mai veche întâmplare stă cel mai la stânga. Cea mai veche este Ștefan cel Mare, devenit domn.' }, s: { obiecte: [AXA1, ...STEFAN(true), ...MIHAI(), ...CUZA(), ...UNIRE(), ...LEG1] } },
  { c: 'B', poza: 'arata', t: 'Pe axă putem și socoti. Câți ani au trecut între două întâmplări? Scădem anul mai vechi din anul mai nou. De la Unirea Principatelor până la Marea Unire au trecut cincizeci și nouă de ani, aproape șase decenii.', s: { obiecte: [AXA1, ...STEFAN(), ...MIHAI(), ...CUZA(true), ...UNIRE(true)], creta: ['1918 − 1859 = 59 de ani'], cretaY: 40 } },
  { c: 'B', q: { text: 'Câți ani au trecut de la 1600 până la 1918?', rostit: 'Câți ani au trecut de la unirea lui Mihai Viteazul, din o mie șase sute, până la Marea Unire, din o mie nouă sute optsprezece?', var: [318, 418, 308], corect: 318, bine: 'Bravo! O mie nouă sute optsprezece minus o mie șase sute fac trei sute optsprezece ani, adică peste trei secole.', rau: 'Scădem anul mai vechi din cel mai nou: o mie nouă sute optsprezece minus o mie șase sute fac trei sute optsprezece ani.' }, s: { obiecte: [AXA1, ...STEFAN(), ...MIHAI(true), ...CUZA(), ...UNIRE(true)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Poți face și axa vieții tale, cu pasul de un an: anul nașterii, primii pași, prima zi de școală. Sau axa familiei, cu pasul de un deceniu.' },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: anii de dinainte de Hristos se numără înapoi, ca la o numărătoare inversă. Cu cât numărul e mai mare, cu atât anul e mai vechi. Herodot a scris despre geți cu mult înainte de regele Burebista.', s: { obiecte: [AXA2, ...VECHI], creta: [] } },
  { c: 'B', q: { text: 'Burebista a trăit în secolul I î.Hr., iar Decebal în secolul I d.Hr. Cine a trăit primul?', rostit: 'Burebista a trăit în secolul întâi înainte de Hristos, iar Decebal, în secolul întâi după Hristos. Cine a trăit primul?', var: ['Burebista', 'Decebal', 'în același timp'], corect: 'Burebista', bine: 'Corect! Anii înainte de Hristos vin înaintea celor de după.', rau: 'Tot ce este înainte de Hristos stă mai la stânga pe axă, deci e mai vechi. Burebista a trăit înaintea lui Decebal.' }, s: { obiecte: [AXA2, ...cu(VECHI, ['burebista', 'decebal'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: anul o mie nouă sute nu e în secolul al douăzecilea, ci îl încheie pe al nouăsprezecelea. La fel, anul două mii încheie secolul al douăzecilea și mileniul al doilea.', s: { obiecte: [], creta: ZERO, cretaY: 110 } },
  { c: 'B', q: { text: 'Anul 2000 face parte din secolul:', rostit: 'Anul două mii face parte din secolul:', var: ['al douăzecilea', 'al douăzeci și unulea'], corect: 'al douăzecilea', bine: 'Bravo! Este ultimul an al secolului al douăzecilea.', rau: 'Anii terminați în două zerouri încheie un secol. Anul două mii este ultimul an al secolului al douăzecilea.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: nu ne luăm după primele cifre ale anului. Anul o mie nouă sute șaptezeci și șapte începe cu nouăsprezece, dar este în secolul al douăzecilea. Și încă ceva: hotarele dintre epoci nu sunt tăiate cu foarfeca. Schimbările au venit încet, iar istoricii aleg uneori ani diferiți.', s: { obiecte: EPOCI, creta: [] } },
  { c: 'B', q: { text: 'Anul 1977 este în secolul:', rostit: 'Anul o mie nouă sute șaptezeci și șapte este în secolul:', var: ['al douăzecilea', 'al nouăsprezecelea'], corect: 'al douăzecilea', bine: 'Corect! Tăiem șaptezeci și șapte, rămâne nouăsprezece, iar nouăsprezece plus unu fac douăzeci.', rau: 'Nu ne luăm după primele cifre. Tăiem ultimele două, rămâne nouăsprezece, și adunăm unu: secolul al douăzecilea.' } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre timpul istoric.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Istoria cercetează trecutul oamenilor: când, unde, de unde știm.', 'Deceniu: 10 ani. Secol (veac): 100 de ani. Mileniu: 1 000 de ani.', 'Secolul: tăiem două cifre și adunăm unu (1457: al XV-lea).', 'Anii terminați în 00 încheie secolul (1600: al XVI-lea).', 'Epocile: Preistoria, Antichitatea, Evul Mediu, modernă, contemporană.', 'Axa timpului: pas egal, săgeata spre viitor, mai vechi la stânga.', 'Înainte de Hristos: numărul mai mare e mai vechi.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['deceniu: zece ani', 'secol sau veac: o sută de ani', 'mileniu: o mie de ani', 'epocă istorică: perioadă lungă, cu trăsături proprii', 'cronologie: ordinea în care s-au petrecut întâmplările', 'axa timpului: linia pe care așezăm întâmplările'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Istoria este știința care cercetează trecutul oamenilor. Istoricul întreabă: când? unde? de unde știm?',
    'Deceniul are 10 ani, secolul (veacul) 100 de ani, mileniul 1 000 de ani.',
    'Anii se numără de la nașterea lui Hristos: înainte de Hristos (î.Hr.) și după Hristos (d.Hr.).',
    'Secolul unui an: tăiem ultimele două cifre și adunăm 1 (1457 → secolul al XV-lea).',
    'Anii terminați în 00 încheie secolul: 1600 este ultimul an al secolului al XVI-lea.',
    'Epocile istorice: Preistoria, Antichitatea, Evul Mediu, Epoca modernă, Epoca contemporană.',
    'Pe axa timpului: pas egal, săgeata spre viitor; ce e mai vechi stă la stânga.',
  ],
  cuvinte: [
    { cuvant: 'deceniu', sens: 'perioadă de 10 ani' },
    { cuvant: 'secol (veac)', sens: 'perioadă de 100 de ani' },
    { cuvant: 'mileniu', sens: 'perioadă de 1 000 de ani' },
    { cuvant: 'epocă istorică', sens: 'perioadă lungă din trecut, cu trăsături proprii' },
    { cuvant: 'cronologie', sens: 'ordinea în timp a întâmplărilor' },
  ],
  intrebari: [
    { q: 'În ce secol este anul 1457? Dar anul 1600?', r: '1457: secolul al XV-lea. 1600: secolul al XVI-lea (ultimul lui an).' },
    { q: 'Care sunt cele cinci epoci istorice, în ordine?', r: 'Preistoria, Antichitatea, Evul Mediu, Epoca modernă, Epoca contemporană.' },
    { q: 'Cine a trăit mai demult: cineva din anul 300 î.Hr. sau cineva din anul 100 î.Hr.?', r: 'Cel din anul 300 î.Hr.: înainte de Hristos, numărul mai mare e mai vechi.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Deceniu: zece ani. Secol: o sută de ani. Mileniu: o mie de ani. Secolul: tăiem două cifre și adunăm unu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce cercetează istoria?', null, 'trecutul oamenilor', ['vremea de mâine', 'stelele'], 'Istoria cercetează cum au trăit oamenii în trecut.'),
    e('Câți ani are un deceniu?', null, 10, [100, 12], 'Deceniul are zece ani: în latină, decem înseamnă zece.'),
    e('Ce alt cuvânt folosim pentru secol?', null, 'veac', ['an', 'deceniu'], 'Secolul se mai numește veac.'),
    e('Pe axa timpului, săgeata arată spre:', null, 'viitor', ['trecut', 'Preistorie'], 'Axa merge de la trecut, în stânga, spre viitor, în dreapta.'),
    // mediu
    e('Câte secole are un mileniu?', null, 10, [100, 1000], 'Un mileniu are o mie de ani, adică zece secole de câte o sută de ani.'),
    e('Anul 1457 este în secolul:', 'Anul o mie patru sute cincizeci și șapte este în secolul:', 'al cincisprezecelea', ['al paisprezecelea', 'al patrulea']),
    e('Anul 1800 este în secolul:', 'Anul o mie opt sute este în secolul:', 'al optsprezecelea', ['al nouăsprezecelea', 'al optulea'], 'Anii terminați în două zerouri încheie secolul: o mie opt sute este ultimul an al secolului al optsprezecelea.'),
    e('Ce epocă vine imediat după Antichitate?', null, 'Evul Mediu', ['Epoca modernă', 'Preistoria'], 'Ordinea: Preistoria, Antichitatea, Evul Mediu, Epoca modernă, Epoca contemporană.'),
    e('Ce epocă începe odată cu apariția scrisului?', null, 'Antichitatea', ['Preistoria', 'Evul Mediu'], 'Înainte de scris era Preistoria. Cu scrisul începe Antichitatea.'),
    e('Cum se scrie cu cifre romane secolul 19?', 'Cum se scrie cu cifre romane secolul nouăsprezece?', 'XIX', ['XVIIII', 'IXX'], 'Zece se scrie X, iar nouă se scrie IX: împreună, XIX.'),
    // de gândire
    e('Câți ani au trecut de la 1859 până la 1918?', 'Câți ani au trecut de la o mie opt sute cincizeci și nouă până la o mie nouă sute optsprezece?', 59, [69, 49], 'Scădem anul mai vechi din anul mai nou.'),
    e('Un vas este din anul 300 î.Hr., altul din anul 100 î.Hr. Care este mai vechi?', 'Un vas este din anul trei sute înainte de Hristos, altul din anul o sută înainte de Hristos. Care este mai vechi?', 'primul vas', ['al doilea vas', 'au aceeași vârstă'], 'Înainte de Hristos, numărul mai mare arată un an mai vechi.'),
    e('Mileniul al III-lea a început în anul:', 'Mileniul al treilea a început în anul:', 2001, [2000, 3000], 'Fiecare secol și fiecare mileniu încep cu un an terminat în unu.'),
    e('Anul 1999 este în secolul:', 'Anul o mie nouă sute nouăzeci și nouă este în secolul:', 'al douăzecilea', ['al nouăsprezecelea', 'al douăzeci și unulea'], 'Tăiem nouăzeci și nouă, rămâne nouăsprezece; adunăm unu: secolul al douăzecilea.'),
  ];
}
