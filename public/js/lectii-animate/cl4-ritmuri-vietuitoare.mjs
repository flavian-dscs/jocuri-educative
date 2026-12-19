// Științe ale naturii, clasa a IV-a: Ritmuri zilnice și anuale în viața viețuitoarelor – ce este un ritm, ceasul intern;
// ritmul zilnic: animale de zi și animale de noapte (bufnița, liliacul și ecoul), florile care se deschid și se închid,
// frunzele care „dorm”, somnul omului (cât dormim, de ce, ora de culcare); ritmul anual: zilele care se scurtează ca semnal,
// calendarul migrației (barza, rândunica) și al hibernării (ariciul, pârșul), căderea frunzelor și înflorirea de primăvară,
// pe rând. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ritmuri-vietuitoare', titlu: 'Ritmuri zilnice și anuale în viața viețuitoarelor', icon: '🦉', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-ritmuri-vietuitoare'] };
export const CAPITOLE = ['Pornim', 'Ziua și noaptea', 'Plantele și oamenii', 'Ritmul anului', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, c = '#1e293b', anc = 'middle') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" text-anchor="${anc}" fill="${c}">${t}</text>`;

// Calendarul anului: pe fiecare rând, lunile în care pasărea e la noi (verde) sau în care animalul hibernează (albastru).
// Intervalele sunt în luni de la începutul lui ianuarie (2.5 = jumătatea lui martie).
const calendar = (randuri) => {
  const X0 = 170, L = 372, px = L / 12, H = 60 + randuri.length * 44 + 40;
  let s = `<rect width="560" height="${H}" rx="14" fill="#ffffff"/>`;
  'IFMAMIIASOND'.split('').forEach((l, i) => {
    s += `<rect x="${X0 + i * px}" y="20" width="${px}" height="${H - 70}" fill="${i % 2 ? '#f8fafc' : '#eef2f7'}"/>` + txt(X0 + (i + 0.5) * px, 42, l, 15, '#475569');
  });
  randuri.forEach(([nume, culoare, ...bucati], r) => {
    const y = 56 + r * 44;
    s += txt(X0 - 10, y + 22, nume, 15, '#1e293b', 'end');
    for (const [a, b] of bucati) s += `<rect x="${X0 + a * px}" y="${y + 4}" width="${(b - a) * px}" height="28" rx="6" fill="${culoare}"/>`;
  });
  const yl = H - 22;
  s += `<rect x="40" y="${yl - 13}" width="26" height="16" rx="4" fill="#22c55e"/>` + txt(74, yl, 'pasărea e la noi', 14, '#1e293b', 'start');
  s += `<rect x="300" y="${yl - 13}" width="26" height="16" rx="4" fill="#3b82f6"/>` + txt(334, yl, 'animalul hibernează', 14, '#1e293b', 'start');
  return svg(s, 560, H);
};
const VERDE = '#22c55e', ALBASTRU = '#3b82f6';
const ANUL_IMG = calendar([
  ['barza albă', VERDE, [2.5, 8.5]],
  ['rândunica', VERDE, [3, 9]],
  ['ariciul', ALBASTRU, [10, 12], [0, 3]],
  ['pârșul', ALBASTRU, [9.5, 12], [0, 4.5]],
]);
const ANUL = [{ k: 'anul', img: ANUL_IMG, x: 312, y: 190, m: 560, h: 276 }];

const START = [
  ...rand([['c1', '🌞', 'ziua'], ['c2', '🌙', 'noaptea']], 110, { m: 80 }),
  ...rand([['c3', '🌸', ''], ['c4', '☀️', ''], ['c5', '🍂', ''], ['c6', '❄️', '']], 270, { m: 64 }),
];
const DEF = [
  et('d0', 'RITMUL: o activitate care se repetă mereu la fel', 312, 50, '#bbf7d0', 21),
  et('d1', '🌞🌙 ritm zilnic: se repetă în fiecare zi', 312, 150, '#fde68a', 22),
  et('d2', '🌸☀️🍂❄️ ritm anual: se repetă în fiecare an', 312, 230, '#bfdbfe', 22),
  et('d3', 'ceasul intern: „ceasul” din corpul viețuitoarelor', 312, 330, '#f8fafc', 19),
];
const ZI = [
  et('z0', '🌞 animale de zi (diurne)', 312, 50, '#fde68a', 24),
  ...rand([['z1', '🐦', 'vrabia'], ['z2', '🐝', 'albina'], ['z3', '🐿️', 'veverița'], ['z4', '🦋', 'fluturele']], 180, { m: 70 }),
  et('z5', 'se bazează mult pe văz', 312, 320, '#f8fafc', 20),
];
const NOAPTE = [
  et('n0', '🌙 animale de noapte (nocturne)', 312, 50, '#c7d2fe', 24),
  ...rand([['n1', '🦉', 'bufnița'], ['n2', '🦇', 'liliacul'], ['n3', '🦔', 'ariciul'], ['n4', '🦡', 'bursucul']], 180, { m: 70 }),
  et('n5', 'auz și miros foarte fine', 312, 320, '#f8fafc', 20),
];
const LILIAC = [
  ob('l1', '🦇', 'liliacul', 150, 150, 120),
  et('l2', '1. scoate sunete foarte înalte', 420, 90, '#c7d2fe', 19),
  et('l3', '2. ascultă ecoul lor', 420, 160, '#c7d2fe', 19),
  et('l4', '3. află unde e insecta', 420, 230, '#c7d2fe', 19),
];
const FLORI = [
  ...rand([['f1', '🌼', 'păpădia'], ['f2', '🌷', 'laleaua']], 110, { m: 74 }),
  et('f3', 'florile: deschise ziua, închise seara', 312, 200, '#fde68a', 20),
  ...rand([['f4', '☘️', 'trifoiul'], ['f5', '🌱', 'fasolea']], 290, { m: 60 }),
  et('f6', 'frunzele se strâng noaptea', 312, 365, '#c7d2fe', 19),
];
const SEARA = [
  ob('s1', '🌺', 'barba-împăratului', 170, 140, 110),
  ob('s2', '🦋', 'fluturii de noapte', 454, 140, 110),
  et('s3', 'florile se deschid spre seară', 312, 300, '#c7d2fe', 22),
];
const SOMN = [
  ob('o1', '🛌', 'somnul de noapte', 140, 150, 120),
  et('o2', 'corpul crește și se odihnește', 420, 90, '#c7d2fe', 19),
  et('o3', 'creierul pune în ordine ce am învățat', 420, 160, '#c7d2fe', 17),
  et('o4', 'copiii: 9–12 ore de somn', 420, 230, '#fde68a', 19),
  et('o5', 'la culcare: aceeași oră, fără ecrane', 312, 330, '#bbf7d0', 19),
];
const SEMNAL = [
  ob('g1', '🍂', 'toamna', 312, 90, 90),
  et('g2', 'zilele se scurtează', 160, 220, '#fde68a', 22),
  et('g3', 'se răcește', 464, 220, '#bfdbfe', 22),
  et('g4', 'semnal: vine iarna, pregătește-te!', 312, 320, '#bbf7d0', 22),
];
const PLANTE = [
  ob('p1', '🍁', 'toamna: frunzele cad', 160, 100, 80), ob('p2', '🌿', 'mugurii sunt gata', 464, 100, 80),
  et('p3', 'primăvara înfloresc pe rând:', 312, 210, '#fbcfe8', 21),
  ...['1. ghiocelul', '2. viorelele', '3. caisul', '4. cireșul', '5. mărul'].map((w, i) => et(`p${i + 4}`, w, [70, 190, 312, 434, 554][i], i % 2 ? 340 : 290, '#fbcfe8', 18)),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. În natură, multe lucruri se repetă: noaptea vine după zi, iar vara după primăvară. Azi vedem cum își potrivesc viețuitoarele viața după aceste repetări.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Cum adică își potrivesc viața? Animalele nu au ceas.' },
  { c: 'B', poza: 'arata', t: 'Nu au ceas pe perete, dar au un ceas în corp, numit ceas intern. O activitate care se repetă mereu la fel se numește ritm. Ritmul zilnic se repetă în fiecare zi, după zi și noapte. Ritmul anual se repetă în fiecare an, după anotimpuri.', s: { obiecte: DEF } },
  { c: 'B', q: { text: 'Berzele pleacă în fiecare toamnă și revin în fiecare primăvară. Ce fel de ritm este?', var: ['ritm anual', 'ritm zilnic'], corect: 'ritm anual', bine: 'Bravo! Se repetă o dată pe an, după anotimpuri: e un ritm anual.', rau: 'Plecarea și întoarcerea berzelor se repetă o dată pe an, nu în fiecare zi. Este un ritm anual.' }, s: { obiecte: cu(DEF, 'd2', { lumina: true }) } },

  // Ziua și noaptea
  { cap: 1, c: 'B', poza: 'arata', t: 'Cele mai multe animale sunt active ziua și se odihnesc noaptea. Le numim animale de zi, sau diurne: vrabia, albina, veverița, fluturii. Își caută hrana la lumină, pentru că se bazează mult pe văz.', s: { obiecte: ZI } },
  { c: 'B', poza: 'arata', t: 'Altele dorm ziua și ies noaptea: bufnița, liliacul, ariciul și bursucul. Ele sunt animale de noapte, sau nocturne. Au auzul și mirosul foarte fine, iar bufnița are ochi mari, care adună și lumina slabă a nopții.', s: { obiecte: NOAPTE } },
  { c: 'B', poza: 'arata', t: 'Liliacul are un truc minunat. Scoate sunete foarte înalte, pe care noi nu le auzim, și ascultă ecoul lor, care se întoarce de la insecte și de la copaci. Așa își găsește hrana în întuneric.', s: { obiecte: LILIAC } },
  { c: 'B', q: { text: 'Care dintre aceste animale este nocturn?', var: ['bufnița', 'vrabia', 'albina'], corect: 'bufnița', bine: 'Corect! Bufnița vânează noaptea, cu ajutorul ochilor mari și al auzului fin.', rau: 'Vrabia și albina sunt active ziua. Bufnița iese la vânătoare noaptea: e un animal nocturn.' }, s: { obiecte: NOAPTE } },

  // Plantele și oamenii
  { cap: 2, c: 'B', poza: 'arata', t: 'Și plantele au ritm zilnic. Păpădia și laleaua își deschid florile dimineața și le închid seara. Trifoiul și fasolea își strâng frunzele sau le lasă în jos peste noapte, ca și cum ar dormi.', s: { obiecte: FLORI } },
  { c: 'B', poza: 'arata', t: 'Altele fac pe dos. Barba-împăratului își deschide florile parfumate spre seară. Atunci o vizitează fluturii de noapte, care duc polenul de la o floare la alta.', s: { obiecte: SEARA } },
  { c: 'B', q: { text: 'Ce face păpădia seara?', var: ['își închide florile', 'își deschide florile', 'își scutură frunzele'], corect: 'își închide florile', bine: 'Bravo! Păpădia își deschide florile la lumină și le închide seara.', rau: 'Păpădia e o floare de zi: se deschide dimineața și se închide seara.' }, s: { obiecte: cu(FLORI, 'f1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și noi, oamenii, avem un ritm zilnic. Ziua învățăm, ne jucăm și mâncăm, iar noaptea dormim. În somn corpul crește și se odihnește, iar creierul pune în ordine ce am învățat peste zi.', s: { obiecte: SOMN } },
  { c: 'B', poza: 'arata', t: 'Copiii de vârsta ta au nevoie de nouă până la douăsprezece ore de somn pe noapte. Ceasul intern merge bine dacă ne culcăm și ne trezim cam la aceeași oră și dacă lăsăm ecranele deoparte înainte de culcare.', s: { obiecte: cu(SOMN, ['o4', 'o5'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu mă culc la ora nouă seara și mă trezesc la ora șapte. Până la miezul nopții sunt trei ore, apoi încă șapte. Dorm zece ore!', s: { obiecte: [ob('o1', '🛌', '', 312, 330, 80)], creta: ['de la ora 21 la ora 24: 3 ore', 'de la ora 0 la ora 7: 7 ore', '3 + 7 = 10 ore de somn'], cretaY: 40 } },
  { c: 'B', q: { text: 'Câte ore de somn îi trebuie pe noapte unui copil de vârsta ta?', var: ['cam zece ore', 'cam cinci ore', 'cam două ore'], corect: 'cam zece ore', bine: 'Corect! Între nouă și douăsprezece ore. Zece ore de somn sunt foarte bune.', rau: 'Cinci sau două ore sunt mult prea puțin. Copiii au nevoie de nouă până la douăsprezece ore, deci cam zece.' } },

  // Ritmul anului
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum ritmul anual. Toamna, zilele se scurtează și se răcește. Pentru multe viețuitoare, zilele tot mai scurte sunt un semnal: vine iarna, trebuie să te pregătești.', s: { obiecte: SEMNAL, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Privește calendarul. Barza albă pleacă din România la sfârșitul verii spre Africa și se întoarce în martie sau aprilie, adesea la același cuib. Rândunica pleacă în septembrie și revine în aprilie. Drumul acesta, numit migrație, se repetă în fiecare an.', s: { obiecte: ANUL } },
  { c: 'B', poza: 'arata', t: 'Alte animale hibernează: dorm adânc, cu inima bătând foarte rar. Ariciul doarme cam din noiembrie până în martie. Pârșul, un mic rozător al pădurilor, doarme cam șapte luni pe an. De aici vine vorba: doarme ca un pârș!', s: { obiecte: ANUL } },
  { c: 'B', q: { text: 'Ce semnal le arată multor viețuitoare că vine iarna?', var: ['zilele se scurtează', 'înfloresc pomii', 'cântă cocoșul'], corect: 'zilele se scurtează', bine: 'Bravo! Zilele tot mai scurte și răcoarea anunță iarna, an de an.', rau: 'Pomii înfloresc primăvara, iar cocoșul cântă în fiecare dimineață. Semnalul iernii sunt zilele care se scurtează.' }, s: { obiecte: SEMNAL } },
  { c: 'B', poza: 'arata', t: 'Plantele au și ele ritm anual. Toamna, mulți copaci își îngălbenesc frunzele și le scutură, dar mugurii pentru anul viitor sunt deja gata. Primăvara, când zilele cresc și se încălzește, florile apar pe rând: întâi ghiocelul, apoi viorelele, caisul, cireșul și mărul.', s: { obiecte: PLANTE } },
  { c: 'B', q: { text: 'Care floare apare prima, primăvara?', var: ['ghiocelul', 'floarea de măr', 'floarea de tei'], corect: 'ghiocelul', bine: 'Corect! Ghiocelul înflorește uneori chiar când mai e zăpadă, la sfârșitul iernii.', rau: 'Mărul înflorește mai târziu, iar teiul abia vara. Primul vine ghiocelul.' }, s: { obiecte: cu(PLANTE, 'p4', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci natura are două ceasuri: unul al zilei și unul al anului!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ritmurile din viața viețuitoarelor.', s: { obiecte: [], card: { titlu: '⭐ Ritmurile viețuitoarelor', randuri: ['Ritmul zilnic se repetă în fiecare zi; ritmul anual, în fiecare an.', 'Animale de zi: vrabia, albina. Animale de noapte: bufnița, liliacul.', 'Florile se deschid și se închid; copiii dorm nouă până la douăsprezece ore.', 'Toamna: migrație, hibernare, căderea frunzelor.', 'Primăvara: revin păsările și înfloresc plantele, pe rând.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Ritmul zilnic se repetă în fiecare zi, după zi și noapte. Ritmul anual se repetă în fiecare an, după anotimpuri.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum se numesc animalele active noaptea?', 'nocturne', ['diurne', 'migratoare'], 'Nocturn înseamnă de noapte, diurn înseamnă de zi.'),
    e('Cum își găsește liliacul hrana în întuneric?', 'ascultă ecoul', ['vede cu lanterna', 'miroase florile'], 'Liliacul scoate sunete foarte înalte și ascultă ecoul care se întoarce.'),
    e('Care plantă își deschide florile spre seară?', 'barba-împăratului', ['păpădia', 'laleaua'], 'Barba-împăratului se deschide seara, iar păpădia și laleaua se închid.'),
    e('Când se întoarce barza albă la cuibul ei?', 'în martie sau aprilie', ['în noiembrie', 'în ianuarie'], 'Barza pleacă la sfârșitul verii și revine primăvara, în martie sau aprilie.'),
    e('Ce face pârșul cam șapte luni pe an?', 'hibernează', ['migrează', 'își face cuib'], 'Pârșul doarme adânc o mare parte din an. De aici vine vorba: doarme ca un pârș.'),
    e('Ce fac mulți copaci toamna?', 'își scutură frunzele', ['înfloresc', 'fac flori noi'], 'Toamna frunzele se îngălbenesc și cad, iar mugurii pentru anul viitor sunt deja gata.'),
  ];
}
