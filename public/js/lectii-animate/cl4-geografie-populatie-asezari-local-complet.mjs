// Geografie, clasa a IV-a (varianta Completă): Orizontul local – populație, așezări, activități, pe larg. Populația
// (copii, adulți, vârstnici; numărul aflat la primărie; cum crește și cum scade); așezările: satul (vatra și moșia,
// sate adunate, răsfirate, risipite) și orașul (centrul, cartierele, zona cu fabrici); comuna, orașul, municipiul;
// activitățile: agricultura, industria, comerțul, transportul, serviciile, turismul; exersăm pe Valea Florilor
// (inventată); capcane: satul nu e totuna cu comuna, un sat mare poate avea mai mulți locuitori decât un oraș mic,
// activitățile depind de natura locului; aplicăm: harta meseriilor din familia mea. Varianta De bază:
// cl4-geografie-populatie-asezari-local. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-populatie-asezari-local-complet', baza: 'cl4-geografie-populatie-asezari-local', titlu: 'Orizontul local: populație, așezări, activități', icon: '🏘️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-populatie-asezari-local'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const LOCUITORI = [ob('o1', '👶', 'copii', 110, 140, 70), ob('o2', '🧑‍🔧', 'adulți', 312, 140, 70), ob('o3', '👵', 'vârstnici', 514, 140, 70), et('o4', 'toți = populația localității', 312, 280, '#fde68a', 22)];
const SAT_ORAS = [
  et('s0', 'SATUL (rural)', 160, 40, '#bbf7d0', 22), ob('s1', '🏡', 'case cu curți', 90, 130, 56), ob('s2', '🐄', 'animale', 230, 130, 56), ob('s3', '🌽', 'grădini, câmpuri', 160, 250, 56),
  et('o0', 'ORAȘUL (urban)', 464, 40, '#bfdbfe', 22), ob('o1', '🏢', 'blocuri', 394, 130, 56), ob('o2', '🏭', 'fabrici', 534, 130, 56), ob('o3', '🏥', 'spitale, licee', 464, 250, 56),
];
const ACTIV = [
  ob('a1', '🚜', 'agricultura', 90, 100, 60), ob('a2', '🏭', 'industria', 240, 100, 60), ob('a3', '🛒', 'comerțul', 390, 100, 60), ob('a4', '🚌', 'transportul', 540, 100, 60),
  ob('a5', '🏫', 'învățământul', 160, 250, 60), ob('a6', '🏥', 'sănătatea', 312, 250, 60), ob('a7', '🏨', 'turismul', 464, 250, 60),
];
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const casa = (x, y) => `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" fill="#b91c1c"/>`;
// satul văzut de sus: vatra (casele) și moșia (terenurile din jur) (desen 520 × 300)
const VATRA = { k: 'vatra', img: svg(`<rect width="520" height="300" fill="#fde68a"/>${[40, 80, 220, 260].map((y) => `<line x1="0" y1="${y}" x2="520" y2="${y}" stroke="#ca8a04" stroke-width="2"/>`).join('')}<ellipse cx="90" cy="70" rx="80" ry="50" fill="#16a34a"/>${txt(90, 76, 'pădure', 15, '#ffffff')}<rect x="380" y="200" width="130" height="90" fill="#86efac"/>${txt(445, 250, 'pășune', 15)}<ellipse cx="260" cy="155" rx="135" ry="80" fill="#fefce8" stroke="#374151" stroke-width="3"/>${[[200, 120], [230, 110], [265, 118], [300, 112], [325, 135], [210, 150], [245, 150], [285, 150], [320, 165], [215, 185], [255, 190], [295, 192]].map(([x, y]) => casa(x, y)).join('')}${txt(260, 225, 'vatra satului', 18)}${txt(190, 290, 'moșia satului: câmpuri, pădure, pășune', 15)}`, 520, 300), x: 312, y: 180, m: 520, h: 300 };
// trei forme de sate (desen 600 × 220)
const punct = (pts) => pts.map(([x, y]) => casa(x, y)).join('');
const FORME_SAT = { k: 'forme', img: svg(`<rect x="10" y="10" width="180" height="170" fill="#bbf7d0"/>${punct([[80, 80], [95, 80], [110, 80], [80, 95], [95, 95], [110, 95], [125, 95], [80, 110], [95, 110], [110, 110], [95, 125], [125, 110]])}${txt(100, 205, 'adunat (la câmpie)', 15, '#fde68a')}<rect x="210" y="10" width="180" height="170" fill="#bbf7d0"/><path d="M220 160 C 260 120, 320 110, 380 30" stroke="#3b82f6" stroke-width="6" fill="none"/>${punct([[238, 132], [258, 120], [280, 114], [300, 108], [318, 96], [336, 82], [352, 66], [366, 50]])}${txt(300, 205, 'răsfirat (pe vale)', 15, '#fde68a')}<rect x="410" y="10" width="180" height="170" fill="#86efac"/>${punct([[430, 40], [500, 30], [560, 70], [450, 110], [530, 130], [470, 160], [575, 165]])}${txt(500, 205, 'risipit (la munte)', 15, '#fde68a')}`, 600, 220), x: 312, y: 170, m: 600, h: 220 };
const ORAS = [ob('c1', '🏛️', 'centrul: primăria, piața', 110, 130, 64), ob('c2', '🏢', 'cartierele de locuințe', 312, 130, 64), ob('c3', '🏭', 'zona cu fabrici', 514, 130, 64), et('c4', 'oraș mare și important = municipiu', 312, 280, '#bfdbfe', 20)];
const NATURA = [ob('n1', '🐑', 'la munte: oi, lemn, turism', 110, 150, 70), ob('n2', '🍇', 'la deal: livezi, vii', 312, 150, 70), ob('n3', '🌾', 'la câmpie: grâu, porumb', 514, 150, 70)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Azi cercetăm oamenii din orizontul local: câți sunt, în ce fel de așezări trăiesc și cu ce se ocupă. Pe scurt: populația, așezările și activitățile.', s: { obiecte: [ob('g', '🏘️', '', 312, 160, 130)] } },
  { c: 'C', poza: 'gandeste', t: 'Bunica locuiește la sat și are găini, iar noi stăm la bloc, la oraș. Suntem în același orizont local?' },
  { c: 'B', poza: 'arata', t: 'Dacă satul bunicii e aproape de orașul tău, da! Orizontul local cuprinde localitatea ta și împrejurimile ei. Exersăm pe Valea Florilor, o localitate inventată, iar tu te gândești la a ta.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Toți oamenii care locuiesc într-o localitate formează populația ei: copii, adulți și vârstnici. Numărul locuitorilor îl afli de la primărie.', s: { obiecte: LOCUITORI } },
  { c: 'B', poza: 'arata', t: 'Populația se schimbă. Crește când se nasc copii și când vin oameni noi să locuiască acolo. Scade când mulți oameni se mută în altă parte, de exemplu ca să lucreze la oraș.' },
  { c: 'B', q: { text: 'Într-un sat s-au mutat zece familii noi. Ce se întâmplă cu populația?', var: ['crește', 'scade', 'rămâne la fel'], corect: 'crește', bine: 'Corect! Oamenii veniți să locuiască acolo măresc populația.', rau: 'Familiile noi au venit să locuiască în sat, deci numărul locuitorilor crește.' } },
  { c: 'B', poza: 'arata', t: 'Așezările omenești sunt de două feluri: satele, numite așezări rurale, și orașele, numite așezări urbane.', s: { obiecte: SAT_ORAS } },
  { c: 'B', poza: 'arata', t: 'Un sat are două părți. Vatra satului este locul cu case, curți și grădini. Moșia satului sunt terenurile din jur: câmpuri, pășuni, păduri, unde oamenii muncesc.', s: { obiecte: [VATRA] } },
  { c: 'B', poza: 'arata', t: 'Satele au forme diferite. La câmpie, casele stau adunate. Pe văi, se înșiră de-a lungul râului și al drumului: satul e răsfirat. La munte, casele sunt departe una de alta: satul e risipit.', s: { obiecte: [FORME_SAT] } },
  { c: 'B', q: { text: 'Un sat cu case împrăștiate pe pantele munților, departe una de alta, este:', var: ['risipit', 'adunat', 'răsfirat'], corect: 'risipit', bine: 'Bravo! La munte, casele sunt risipite printre pășuni.', rau: 'Satul adunat e la câmpie, iar cel răsfirat se înșiră pe vale. Casele depărtate, la munte, formează un sat risipit.' } },
  { c: 'B', poza: 'arata', t: 'Orașul are un centru, cu primăria și piața, cartiere de locuințe și, adesea, o zonă cu fabrici. Un oraș mare și important se numește municipiu. Mai multe sate vecine, cu o singură primărie, formează o comună.', s: { obiecte: ORAS } },
  { c: 'B', poza: 'arata', t: 'Oamenii fac multe activități: agricultura, cu culturi și animale; industria, în fabrici; comerțul; transportul; serviciile, ca învățământul și sănătatea; și turismul.', s: { obiecte: ACTIV } },
  { c: 'B', q: { text: 'Medicul și învățătoarea lucrează în:', var: ['servicii', 'industrie', 'agricultură'], corect: 'servicii', bine: 'Corect! Sănătatea și învățământul sunt servicii pentru oameni.', rau: 'Ei nu lucrează în fabrici și nici la câmp. Sănătatea și învățământul sunt servicii.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum exersăm pe Valea Florilor. Vatra satului e în vale, lângă râu. Pe moșie sunt lanuri de grâu, o pășune și o pădure. Satul are o școală, o primărie, un magazin și o mică fabrică de lactate.', s: { obiecte: [VATRA] } },
  { c: 'B', q: { text: 'Fabrica de lactate din Valea Florilor ține de:', var: ['industrie', 'comerț', 'turism'], corect: 'industrie', bine: 'Bravo! În fabrică se face brânză din lapte: asta e industrie.', rau: 'În fabrică laptele devine brânză și iaurt. Transformarea în fabrică înseamnă industrie.' } },
  { c: 'B', q: { text: 'Laptele pentru fabrică vine de la fermele din sat. Ce activitate îl produce?', var: ['creșterea animalelor', 'comerțul', 'transportul'], corect: 'creșterea animalelor', bine: 'Corect! Vacile crescute la ferme dau laptele. Agricultura și industria lucrează împreună.', rau: 'Laptele vine de la vaci, deci de la creșterea animalelor, care face parte din agricultură.' } },
  { c: 'C', poza: 'gandeste', t: 'Iar brânza ajunge la magazin cu un camion. Deci acolo lucrează și transportul, și comerțul!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Activitățile oamenilor sunt legate ca verigile unui lanț: de la fermă la fabrică, apoi la magazin și pe masa noastră.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: satul nu e totuna cu comuna. Satul este o așezare. Comuna este un grup de sate vecine, conduse de aceeași primărie. Satul în care e primăria se numește reședința comunei.', s: { obiecte: [et('k1', 'sat + sat + sat = comună', 312, 140, '#bbf7d0', 24), et('k2', 'o singură primărie', 312, 220, '#fde68a', 22)] } },
  { c: 'B', q: { text: 'Comuna Valea Florilor are trei sate. Câte primării are?', var: ['una', 'trei', 'niciuna'], corect: 'una', bine: 'Bravo! Comuna are o singură primărie, în satul de reședință.', rau: 'Toate satele unei comune au o singură primărie, aflată în satul de reședință.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu doar numărul locuitorilor face dintr-o așezare un oraș. Un sat mare poate avea mai mulți locuitori decât un oraș mic. Orașul se recunoaște după activități și dotări: fabrici, licee, spitale, multe magazine.', s: { obiecte: SAT_ORAS } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: activitățile nu sunt la fel peste tot. Ele depind de natura locului. La munte, oamenii cresc oi și vaci, lucrează lemnul și primesc turiști. La deal sunt livezi și vii. La câmpie se cultivă grâu și porumb.', s: { obiecte: NATURA } },
  { c: 'B', q: { text: 'Într-un sat de munte, care activitate e cea mai potrivită?', var: ['creșterea oilor', 'cultivarea orezului', 'pescuitul pe mare'], corect: 'creșterea oilor', bine: 'Corect! Pășunile de munte sunt bune pentru oi.', rau: 'Orezul are nevoie de câmpie cu multă apă, iar marea e departe. La munte sunt pășuni bune pentru oi.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum fă harta meseriilor din familia ta, {nume}. Întreabă-i pe părinți, pe bunici și pe frați ce meserie au și scrie fiecare meserie în căsuța activității potrivite.', s: { obiecte: ACTIV } },
  { c: 'C', poza: 'bucuros', t: 'Mama e asistentă, la sănătate. Tata e mecanic la o fabrică, la industrie. Bunicul are livadă, deci agricultură!' },
  { c: 'B', q: { text: 'Mătușa are o pensiune unde primește oaspeți veniți în vacanță. În ce căsuță o scrii?', var: ['turism', 'industrie', 'transport'], corect: 'turism', bine: 'Bravo! Primirea oaspeților în vacanță înseamnă turism.', rau: 'Pensiunea primește oameni veniți să se odihnească și să viziteze. Asta e turism.' } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, gândește-te: ce activitate e cea mai des întâlnită în localitatea ta? Și de ce crezi că acolo oamenii au ales-o?' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre oamenii orizontului local.', s: { obiecte: [], card: { titlu: '⭐ Oamenii orizontului local', randuri: ['Populația: toți locuitorii; crește și scade.', 'Satul (rural): vatra și moșia; adunat, răsfirat, risipit.', 'Orașul (urban); municipiul; comuna = mai multe sate.', 'Activități: agricultură, industrie, comerț, transport, servicii, turism.', 'Activitățile depind de natura locului.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Satul: vatra și moșia. Comuna: mai multe sate. Activitățile depind de natura locului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Orașul este o așezare:', null, 'urbană', ['rurală', 'risipită']),
    b('Toți locuitorii unei localități formează:', null, 'populația', ['moșia', 'vatra']),
    b('Lucrul într-o fabrică ține de:', null, 'industrie', ['agricultură', 'turism']),
    // mediu
    e('Partea satului cu case, curți și grădini se numește:', null, 'vatra satului', ['moșia satului', 'comuna'], 'Vatra are casele; moșia, terenurile din jur.'),
    e('Câmpurile, pășunile și pădurile din jurul satului formează:', null, 'moșia satului', ['vatra satului', 'centrul'], 'Moșia este terenul pe care muncesc sătenii.'),
    e('Un oraș mare și important se numește:', null, 'municipiu', ['comună', 'sat'], 'Orașele mari și importante sunt municipii.'),
    // de gândire
    e('De la fermă la magazin: laptele trece prin agricultură, industrie, transport și:', null, 'comerț', ['turism', 'învățământ'], 'La magazin se vinde: asta este comerț.'),
    e('Un sat la câmpie, cu pământ fertil. Ce activitate e cea mai potrivită?', null, 'cultivarea grâului', ['creșterea caprelor negre', 'exploatarea lemnului'], 'La câmpie se cultivă cereale.'),
  ];
}
