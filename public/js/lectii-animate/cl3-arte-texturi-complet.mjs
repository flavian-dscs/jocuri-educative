// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): texturile – definiția; texturi naturale și
// artificiale; textura tactilă (reală) și textura vizuală (sugerată în desen sau în fotografie); lumina din lateral scoate
// textura la iveală; semne care se repetă după o regulă (lână, solzi, bule, scoarță); tabelul detectivului de texturi
// (cum se simte, cum arată); exersăm: frotajul unei frunze, ștampilarea, gratajul; capcane: lucios nu înseamnă neted,
// semnele puse la întâmplare, siguranța (nu pipăim orice); aplicăm: Rinocerul lui Albrecht Dürer, pictura în pastă a lui
// Van Gogh – din domeniul public, doar descrise; proiectul „Grădina texturilor”, un tablou tactil (foarfecă cu vârf
// rotunjit, lipici netoxic, pistolul de lipit doar la adult). Varianta De bază: cl3-arte-texturi. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-texturi-complet', baza: 'cl3-arte-texturi', titlu: 'Texturi: cum se simt și cum arată lucrurile', icon: '🪵', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-texturi'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const GRAFIT = '#374151';
const eticheta = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
const foaie = (corp, w = 120, h = 120) => svg(`<rect width="${w}" height="${h}" rx="8" fill="#f8fafc"/>${corp}`, w, h);
const linii = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const tras = (d, g = 2.5) => `<path d="${d}" stroke="${GRAFIT}" stroke-width="${g}" fill="none" stroke-linecap="round"/>`;

// textura vizuală: semne care se repetă după o regulă
const MOSTRE = [
  ['lana', linii(16, (i) => tras(`M${18 + (i % 4) * 26} ${24 + Math.floor(i / 4) * 24} c8 -12 18 -2 10 6 c-8 8 -16 -4 -6 -8`, 2.2)), 'lână'],
  ['solzi', linii(20, (i) => { const r = Math.floor(i / 5); return tras(`M${8 + (i % 5) * 22 + (r % 2) * 11} ${30 + r * 22} a11 11 0 0 0 22 0`); }), 'solzi'],
  ['bule', linii(16, (i) => `<circle cx="${18 + (i % 4) * 27 + (Math.floor(i / 4) % 2) * 8}" cy="${18 + Math.floor(i / 4) * 27}" r="${5 + ((i * 7) % 4) * 2}" stroke="${GRAFIT}" stroke-width="2" fill="none"/>`), 'spumă'],
  ['scoarta', linii(7, (i) => tras(`M${14 + i * 15} 8 q6 20 -2 36 q-6 18 3 34 q5 18 -2 34`)), 'scoarță'],
].map(([k, corp, l], i) => ({ k, img: foaie(corp), m: 110, h: 110, l, x: 85 + i * 151, y: 165 }));
// frotajul unei frunze: nervurile ridicate au prins culoarea creionului cerat
const FROTAJ = svg(
  '<defs><clipPath id="f"><path d="M150 20 C230 40 260 120 150 200 C40 120 70 40 150 20 Z"/></clipPath></defs>' +
    '<rect width="300" height="220" rx="8" fill="#fffbeb"/>' +
    `<g clip-path="url(#f)">${linii(60, (i) => `<path d="M${i * 6 - 60} 220 L${i * 6} 0" stroke="#65a30d" stroke-width="3" opacity=".55"/>`)}` +
    '<path d="M150 22 V200 M150 70 L110 45 M150 70 L190 45 M150 110 L95 80 M150 110 L205 80 M150 150 L105 125 M150 150 L195 125" stroke="#3f6212" stroke-width="5" stroke-linecap="round"/></g>' +
    '<path d="M150 200 V214" stroke="#3f6212" stroke-width="5"/>',
  300, 220,
);
// gratajul: stratul negru zgâriat lasă să se vadă creioanele cerate colorate de dedesubt
const GRATAJ = svg(
  '<defs><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ef4444"/><stop offset=".25" stop-color="#facc15"/><stop offset=".5" stop-color="#22c55e"/><stop offset=".75" stop-color="#3b82f6"/><stop offset="1" stop-color="#a855f7"/></linearGradient></defs>' +
    '<rect width="300" height="200" rx="8" fill="#111827"/>' +
    '<g stroke="url(#c)" stroke-width="4" fill="none" stroke-linecap="round"><path d="M40 160 Q150 20 260 160"/><path d="M70 160 Q150 60 230 160"/><path d="M100 160 Q150 100 200 160"/>' +
    `${linii(9, (i) => `<path d="M${40 + i * 27} 180 l0 -14"/>`)}<circle cx="60" cy="50" r="18"/><path d="M60 22 v-10 M60 78 v10 M32 50 h-10 M88 50 h10"/></g>`,
  300, 200,
);
// tabelul detectivului de texturi
const TABEL = [
  ...[['h1', 'obiectul', 120], ['h2', 'cum se simte', 312], ['h3', 'cum arată', 504]].map(([k, w, x]) => eticheta(k, w, x, 70, 22, '#bfdbfe')),
  ...[['piersică', 'catifelată', 'mată'], ['măr', 'netedă', 'lucioasă'], ['nucă', 'aspră, zbârcită', 'mată']].flatMap((r, i) =>
    r.map((w, j) => ({ k: `t${i}${j}`, w, box: true, bg: '#ffffff', c: INCHIS, m: 21, x: [120, 312, 504][j], y: 150 + i * 75 }))),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi folosim două simțuri deodată: atingerea și văzul. Cercetăm texturile ca niște detectivi, le desenăm și le copiem cu tehnici speciale.' },
  { c: 'C', poza: 'gandeste', t: 'Ca niște detectivi? Și ce căutăm?' },
  { c: 'B', poza: 'arata', t: 'Căutăm fața lucrurilor. Textura este felul în care se simte la atingere și felul în care arată suprafața unui obiect. Pune palma pe bancă, apoi pe un pulover și pe coperta unei cărți: simți trei texturi diferite.', s: { obiecte: rand([['banca', '🪑', 'bancă'], ['pulover', '🧶', 'pulover'], ['carte', '📕', 'copertă']], 170, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce simți când atingi partea verde a unui burete de vase?', rostit: null, var: ['e aspră', 'e lucioasă', 'e catifelată'], corect: 'e aspră', bine: 'Corect! Partea verde e aspră, ca să curețe bine vasele. Degetele simt fiecare fir.', rau: 'Partea verde a buretelui e aspră: o simți zgâriind ușor sub degete. Partea galbenă e moale.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Texturile au două familii. Texturile naturale sunt făcute de natură: scoarța, blana, penele, piatra. Texturile artificiale sunt făcute de oameni: țesătura unui pulover, zidul de cărămidă, șmirghelul.', s: { obiecte: [eticheta('nat', 'naturale', 170, 70, 26, '#bbf7d0'), eticheta('art', 'artificiale', 454, 70, 26, '#bfdbfe'), ...[['n1', '🪵'], ['n2', '🪶'], ['n3', '🪨'], ['a1', '🧶'], ['a2', '🧱'], ['a3', '🧺']].map(([k, e], i) => ({ k, e, m: 64, x: (i < 3 ? 80 : 364) + (i % 3) * 90, y: 180 }))] } },
  { c: 'B', q: { text: 'Țesătura unui fular este o textură...', rostit: null, var: ['artificială', 'naturală'], corect: 'artificială', bine: 'Bravo! Firele au fost țesute de oameni, deci textura fularului e artificială.', rau: 'Fularul e țesut de oameni sau de mașini făcute de oameni. Textura lui este artificială.' } },
  { c: 'B', poza: 'arata', t: 'Mai facem o împărțire. Textura tactilă, numită și reală, o simți cu degetele: e chiar pe obiect. Textura vizuală doar o vezi. Într-un desen, blana pare pufoasă, dar sub deget foaia e netedă.', s: { obiecte: [eticheta('tt', 'tactilă: o simt cu degetele', 312, 120, 24, '#bbf7d0'), eticheta('tv', 'vizuală: o văd, dar nu o simt', 312, 230, 24, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'Lumina ne ajută să vedem textura. Când vine din lateral, aproape culcată pe suprafață, fiecare mică ridicătură aruncă o umbră. Seara, luminează cu lanterna din lateral o coajă de portocală și vei vedea zeci de gropițe.', s: { obiecte: [{ k: 'lant', e: '🔦', m: 80, x: 130, y: 170 }, { k: 'port', e: '🍊', m: 120, x: 400, y: 170 }, eticheta('ll', 'lumină din lateral', 312, 300)] } },
  { c: 'B', q: { text: 'Cum ții lanterna ca să se vadă cel mai bine textura unui zid?', rostit: null, var: ['din lateral', 'drept din față', 'în spatele meu'], corect: 'din lateral', bine: 'Corect! Lumina din lateral face umbre mici în fiecare adâncitură, iar textura iese la iveală.', rau: 'Din față, lumina umple adânciturile și zidul pare plat. Din lateral apar umbrele mici care arată textura.' } },
  { c: 'B', poza: 'arata', t: 'În desen, textura vizuală o construim din semne care se repetă după o regulă. Buclele mici fac lâna oii. Arcurile așezate ca țiglele fac solzii peștelui. Cercurile mici fac spuma, iar liniile frânte, scoarța.', s: { obiecte: MOSTRE } },
  { c: 'B', q: { text: 'Cu ce semne desenezi solzii unui pește?', rostit: null, var: ['arcuri ca țiglele', 'linii lungi și drepte', 'o pată netedă'], corect: 'arcuri ca țiglele', bine: 'Bravo! Arcurile mici, așezate rând peste rând ca țiglele, seamănă cu solzii.', rau: 'Solzii stau rând peste rând, ca țiglele pe acoperiș. Îi desenăm din arcuri mici.' } },
  { c: 'B', poza: 'arata', t: 'Detectivii de texturi notează ce găsesc într-un tabel: obiectul, cum se simte și cum arată. O piersică se simte catifelată și arată mată. Un măr se simte neted și arată lucios.', s: { obiecte: TABEL } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum facem împreună un frotaj cu o frunză. Așezăm frunza cu nervurile în sus, punem peste ea o foaie subțire și o prindem cu bandă adezivă. De ce crezi că punem nervurile în sus?', s: { obiecte: rand([['fr', '🍂', 'frunză'], ['fo', '📄', 'foaie subțire'], ['cc', '🖍️', 'creion cerat']], 170, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Pentru că nervurile sunt ridicate și le prinde creionul?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Creionul cerat, ținut culcat, atinge doar părțile ridicate și le colorează. Adânciturile rămân deschise. Poți schimba culorile și poți așeza mai multe frunze, ca să faci un model.', s: { obiecte: [{ k: 'frotaj', img: FROTAJ, m: 300, h: 220, x: 312, y: 170 }, eticheta('lf', 'frotajul unei frunze', 312, 320)] } },
  { c: 'B', q: { text: 'La frotaj, de ce rămân deschise unele locuri?', rostit: null, var: ['sunt adâncituri', 'am uitat de ele', 'creionul e stricat'], corect: 'sunt adâncituri', bine: 'Corect! Creionul trece pe deasupra adânciturilor fără să le atingă. Așa apare desenul texturii.', rau: 'Creionul ținut culcat atinge doar ce e ridicat. Adânciturile nu sunt atinse, de aceea rămân deschise.' } },
  { c: 'B', poza: 'arata', t: 'Altă tehnică este ștampilarea. Înmuiem în guașă un burete, o frunză sau jumătatea unui cartof și o apăsăm pe hârtie. Tu desenezi modelul pe cartof, iar adultul îl decupează cu cuțitul, pentru că lama e ascuțită.', s: { obiecte: [...rand([['bur', '🧽', 'burete'], ['fru', '🍃', 'frunză'], ['car', '🥔', 'cartof']], 140, { m: 90 }), eticheta('lc', 'cuțitul: doar adultul', 312, 290)] } },
  { c: 'B', poza: 'arata', t: 'Și o tehnică surpriză: gratajul. Colorăm apăsat o foaie cu creioane cerate. Peste ele întindem guașă neagră cu un strop de săpun lichid, ca să se prindă. După ce se usucă, zgâriem cu un bețișor de lemn și apar linii colorate.', s: { obiecte: [{ k: 'grataj', img: GRATAJ, m: 300, h: 200, x: 312, y: 160 }, eticheta('lg', 'grataj: zgâriem cu un bețișor', 312, 310)] } },
  { c: 'B', q: { text: 'Cu ce zgâriem la grataj?', rostit: null, var: ['un bețișor de lemn', 'un cuțit', 'un ac'], corect: 'un bețișor de lemn', bine: 'Corect! Bețișorul de lemn zgârie bine stratul negru și nu ne rănește.', rau: 'Pentru grataj ajunge un bețișor de lemn. Cuțitul și acul sunt ascuțite: le folosim doar cu un adult, iar aici nici nu e nevoie de ele.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: credem că lucios înseamnă neted. Coaja de portocală e lucioasă, dar plină de gropițe. Hârtia de desen e mată, dar netedă. Lucios sau mat ține de cum strălucește, neted sau aspru ține de cum se simte.', s: { obiecte: [{ k: 'port', e: '🍊', m: 90, x: 170, y: 150 }, { k: 'hart', e: '📄', m: 90, x: 454, y: 150 }, eticheta('l1', 'lucioasă, cu gropițe', 170, 270), eticheta('l2', 'mată, netedă', 454, 270)] } },
  { c: 'B', q: { text: 'Cum este coaja de portocală?', rostit: null, var: ['lucioasă, cu gropițe', 'mată și netedă', 'pufoasă'], corect: 'lucioasă, cu gropițe', bine: 'Bravo! Strălucește, deci e lucioasă, dar degetele simt gropițele.', rau: 'Coaja de portocală strălucește, deci e lucioasă. Totuși, la atingere simțim gropițe mici.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: semnele puse la întâmplare. Dacă desenezi blana cu linii în toate direcțiile, pare un ghem încurcat. Semnele unei texturi urmează o regulă: aceeași formă și aceeași direcție, repetate cu mici schimbări.', s: { obiecte: [{ k: 'x1', w: 'semne la întâmplare', box: true, tai: true, bg: '#fecaca', c: INCHIS, m: 24, x: 312, y: 130 }, { k: 'x2', w: 'aceeași formă, aceeași direcție', box: true, bg: '#bbf7d0', c: INCHIS, m: 24, x: 312, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană e de siguranță. Nu pipăim orice! Cactușii, sârma ruptă, cioburile și tava scoasă din cuptor se privesc, nu se ating. Pentru lucrări alegem doar materiale sigure.', s: { obiecte: rand([['cact', '🌵', 'țepi'], ['ciob', '🔪', 'tăios'], ['cupt', '🔥', 'fierbinte']], 170, { m: 90 }) } },
  { c: 'B', q: { text: 'Vrei să cercetezi textura unui cactus. Cum o faci în siguranță?', rostit: null, var: ['doar privind', 'cu palma', 'cu obrazul'], corect: 'doar privind', bine: 'Bravo! Textura țepilor o vezi foarte bine și fără s-o atingi. Apoi o poți desena din linii scurte și ascuțite.', rau: 'Țepii cactusului înțeapă. Îi cercetăm doar cu ochii: textura se vede foarte bine și așa.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Și marii artiști s-au jucat cu texturile. Albrecht Dürer a făcut o gravură cu un rinocer pe care nu-l văzuse niciodată, după o descriere și o schiță primite de la altcineva. Pielea lui pare o armură, din plăci, solzi și puncte mici.', s: { obiecte: [{ k: 'rin', e: '🦏', m: 120, x: 312, y: 150 }, eticheta('lr', 'Dürer, Rinocerul, gravură în lemn, 1515', 312, 290)] } },
  { c: 'B', poza: 'arata', t: 'Vincent van Gogh punea culoarea atât de groasă, încât urmele pensulei rămâneau în relief, ca niște brazde. Tehnica se numește pictură în pastă. În tablourile lui cu floarea-soarelui, ochii aproape că simt textura.', s: { obiecte: [{ k: 'rin', e: '🌻', m: 120, x: 312, y: 150 }, eticheta('lr', 'Van Gogh: pictură în pastă', 312, 290)] } },
  { c: 'B', poza: 'arata', t: 'Proiectul tău: un tablou tactil, Grădina texturilor. Pe un carton lipești materiale diferite: hârtie creponată pentru flori, sfoară pentru tulpini, șmirghel pentru pământ și nasturi pentru boboci.', s: { obiecte: coloanaCuv([['m1', 'flori: hârtie creponată'], ['m2', 'tulpini: sfoară'], ['m3', 'pământ: șmirghel'], ['m4', 'boboci: nasturi']], 80, { m: 22, bg: '#fef3c7', c: INCHIS }, 70) } },
  { c: 'B', poza: 'arata', t: 'Decupezi cu foarfeca cu vârful rotunjit și lipești cu lipici netoxic. Nasturii grei se prind mai bine cu pistolul de lipit, dar acela e fierbinte: îl folosește doar adultul, iar tu îi arăți unde. La sfârșit închizi ochii și citești tabloul cu degetele.', s: { obiecte: [['foarf', '✂️', 'vârf rotunjit'], ['lip', '🧴', 'lipici netoxic'], ['ad', '🧑‍🏫', 'cu un adult']].map(([k, e, l], i) => ({ k, e, l, m: 90, x: 104 + i * 208, y: 170 })) } },
  { c: 'C', poza: 'bucuros', t: 'Am făcut petale din hârtie creponată și tulpini din sfoară răsucită. Cu ochii închiși, simt fiecare floare!' },
  { c: 'B', q: { text: 'Ce material dă pământului din grădină o textură aspră și granulată?', rostit: null, var: ['șmirghelul', 'folia de aluminiu', 'mătasea'], corect: 'șmirghelul', bine: 'Corect! Șmirghelul are grăunțe mici, care se simt aspre, ca pământul uscat.', rau: 'Folia și mătasea sunt netede. Șmirghelul are grăunțe mici și se simte aspru și granulat.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce face un bun detectiv de texturi.', s: { obiecte: [], card: { titlu: '⭐ Texturile', randuri: ['Textura: cum se simte și cum arată', 'Naturală sau artificială', 'Tactilă o simt, vizuală doar o văd', 'Frotaj, ștampilare, grataj, pastă', 'Ce e ascuțit sau fierbinte: cu adultul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Textura tactilă o simțim, cea vizuală doar o vedem. Frotajul, ștampilarea și gratajul sunt tehnici cu texturi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🐈 Blana pisicii este o textură...', 'Blana pisicii este o textură naturală sau artificială?', 'naturală', ['artificială'], 'Blana e făcută de natură.'),
    b('🍑 O piersică se simte...', 'Cum se simte o piersică?', 'catifelată', ['spinoasă', 'aspră']),
    b('Apăsăm pe hârtie un burete înmuiat în guașă. Tehnica se numește...', null, 'ștampilare', ['frotaj', 'grataj']),
    // mediu
    e('Blana desenată pe o foaie netedă este o textură...', null, 'vizuală', ['tactilă'], 'O vedem, dar degetele simt foaia netedă.'),
    e('Zgâriem un strat negru și apar culori. Tehnica este...', null, 'gratajul', ['frotajul', 'modelajul']),
    e('Ca să vezi bine textura unui zid, îl luminezi...', null, 'din lateral', ['din față'], 'Lumina din lateral face umbre mici în adâncituri.'),
    // de gândire
    e('Coaja de portocală e lucioasă. Înseamnă că e și netedă?', null, 'nu, are gropițe', ['da, mereu'], 'Lucios ține de strălucire, neted ține de atingere.'),
    e('Cine folosește pistolul de lipit fierbinte?', null, 'doar un adult', ['copiii mici', 'colegul de bancă'], 'Ce e fierbinte folosim doar cu un adult.'),
  ];
}
