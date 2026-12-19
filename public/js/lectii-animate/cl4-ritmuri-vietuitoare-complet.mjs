// Științe ale naturii, clasa a IV-a (varianta Completă): Ritmuri zilnice și anuale în viața viețuitoarelor, pe larg –
// ritmul, ritmul zilnic (cotidian) și cel anual; ceasul intern și experimentul cu mimoza ținută la întuneric; animale
// diurne, nocturne și crepusculare, avantajele vieții de noapte; florile care se închid seara sau la frig, somnul plantelor,
// florile de seară și fluturii de noapte; omul, viețuitoare diurnă: somnul și ora de culcare; ritmul anual: lungimea zilei
// ca semnal sigur, calendarul migrației (barza, rândunica, prigoria) și al hibernării (ariciul, popândăul, pârșul), ursoaica
// în bârlog, anotimpul puilor; exersăm: sortăm ritmurile, calculăm orele de somn; capcanele (bufnița nu e oarbă ziua, zada
// își pierde acele, berzele pleacă după hrană, lumina ecranelor seara); aplicăm: tabelul florilor și calendarul naturii.
// Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ritmuri-vietuitoare-complet', baza: 'cl4-ritmuri-vietuitoare', titlu: 'Ritmuri zilnice și anuale în viața viețuitoarelor', icon: '🦉', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-ritmuri-vietuitoare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, c = '#1e293b', anc = 'middle') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" text-anchor="${anc}" fill="${c}">${t}</text>`;

// Calendarul anului: pe fiecare rând, lunile în care pasărea e la noi (verde) sau în care animalul hibernează (albastru).
// Intervalele sunt în luni de la începutul lui ianuarie (2.5 = jumătatea lui martie).
const calendar = (randuri, dy = 38) => {
  const X0 = 170, L = 372, px = L / 12, H = 60 + randuri.length * dy + 40;
  let s = `<rect width="560" height="${H}" rx="14" fill="#ffffff"/>`;
  'IFMAMIIASOND'.split('').forEach((l, i) => {
    s += `<rect x="${X0 + i * px}" y="20" width="${px}" height="${H - 70}" fill="${i % 2 ? '#f8fafc' : '#eef2f7'}"/>` + txt(X0 + (i + 0.5) * px, 42, l, 15, '#475569');
  });
  randuri.forEach(([nume, culoare, ...bucati], r) => {
    const y = 54 + r * dy;
    s += txt(X0 - 10, y + 20, nume, 15, '#1e293b', 'end');
    for (const [a, b] of bucati) s += `<rect x="${X0 + a * px}" y="${y + 4}" width="${(b - a) * px}" height="24" rx="6" fill="${culoare}"/>`;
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
  ['prigoria', VERDE, [4, 8.3]],
  ['ariciul', ALBASTRU, [10, 12], [0, 3]],
  ['popândăul', ALBASTRU, [7.5, 12], [0, 2.5]],
  ['pârșul', ALBASTRU, [9.5, 12], [0, 4.5]],
]);
const ANUL = [{ k: 'anul', img: ANUL_IMG, x: 312, y: 200, m: 560, h: 328 }];

const START = [
  ob('c1', '🦉', 'noaptea', 110, 120, 80), ob('c2', '🐦', 'toamna', 312, 120, 80), ob('c3', '🌼', 'seara', 514, 120, 80),
  et('c4', 'Cine le spune viețuitoarelor când e momentul?', 312, 290, '#bbf7d0', 21),
];
const CICLURI = [
  et('r1', '🌞 ➜ 🌙 ➜ 🌞 ➜ 🌙', 160, 110, '#fde68a', 26), et('r2', 'la fiecare 24 de ore', 160, 190, '#f8fafc', 20),
  et('r3', '🌸 ➜ ☀️ ➜ 🍂 ➜ ❄️', 464, 110, '#bfdbfe', 26), et('r4', 'în fiecare an', 464, 190, '#f8fafc', 20),
];
const DEF = [
  et('d0', 'RITMUL: o activitate care se repetă la intervale egale', 312, 50, '#bbf7d0', 20),
  et('d1', 'ritmul zilnic (cotidian): o dată pe zi', 312, 150, '#fde68a', 22),
  et('d2', 'ritmul anual: o dată pe an', 312, 230, '#bfdbfe', 22),
  et('d3', 'cotidian = de fiecare zi', 312, 330, '#f8fafc', 20),
];
const CEAS = [
  ob('h1', '⏰', 'ceasul intern: cam 24 de ore', 160, 140, 110),
  et('h2', 'seara: ne face somnoroși', 440, 100, '#c7d2fe', 20),
  et('h3', 'dimineața: ne trezește', 440, 170, '#fde68a', 20),
  et('h4', 'lumina dimineții îl potrivește, ca pe un ceas dat la oră', 312, 320, '#bbf7d0', 18),
];
const MIMOZA = [
  ob('m1', '🌿', 'mimoza, într-un dulap întunecat', 160, 140, 110),
  et('m2', 'frunzele se deschid și se închid', 440, 100, '#f8fafc', 19),
  et('m3', 'cam la aceleași ore', 440, 170, '#f8fafc', 19),
  et('m4', 'Ritmul vine și din interiorul viețuitoarei!', 312, 320, '#bbf7d0', 21),
];
const XG = [110, 312, 514];
const GRUPE = [
  et('g1', '🌞 diurne', XG[0], 50, '#fde68a', 22), et('g2', '🌙 nocturne', XG[1], 50, '#c7d2fe', 22), et('g3', '🌅 crepusculare', XG[2], 50, '#fed7aa', 22),
  ob('g4', '🐦', 'vrabia', XG[0], 150, 64), ob('g5', '🦎', 'șopârla', XG[0], 270, 64),
  ob('g6', '🦉', 'bufnița', XG[1], 150, 64), ob('g7', '🦇', 'liliacul', XG[1], 270, 64),
  ob('g8', '🦌', 'căprioara', XG[2], 150, 64), ob('g9', '🐇', 'iepurele', XG[2], 270, 64),
  et('g10', 'active ziua', XG[0], 360, '#f8fafc', 17), et('g11', 'active noaptea', XG[1], 360, '#f8fafc', 17), et('g12', 'în zori și la amurg', XG[2], 360, '#f8fafc', 17),
];
const NOAPTE = [
  et('n0', 'Noaptea: mai puțini dușmani, răcoare, multe insecte', 312, 50, '#c7d2fe', 19),
  ob('n1', '🦉', 'aude șoarecele sub frunze', 170, 180, 100),
  ob('n2', '🦇', 'ascultă ecoul strigătelor', 454, 180, 100),
];
const FLORI = [
  ...rand([['f1', '🌼', 'păpădia'], ['f2', '🌷', 'laleaua']], 100, { m: 64 }),
  et('f3', 'brândușa: se închide și la frig', 312, 175, '#fbcfe8', 19),
  ...rand([['f4', '☘️', 'trifoiul'], ['f5', '🌳', 'salcâmul'], ['f6', '🌱', 'fasolea']], 265, { m: 56 }),
  et('f7', 'somnul plantelor: frunzele se strâng noaptea', 312, 365, '#c7d2fe', 18),
];
const SEARA = [
  ob('s1', '🌺', 'barba-împăratului', 110, 140, 90), ob('s2', '🌼', 'luminița-nopții', 312, 140, 90), ob('s3', '🦋', 'fluturii de noapte', 514, 140, 90),
  et('s4', 'se deschid spre seară, la amurg', 312, 300, '#c7d2fe', 22),
];
const SOMN = [
  ob('o1', '🛌', 'omul: viețuitoare diurnă', 140, 150, 110),
  et('o2', 'în somn, corpul crește și se repară', 420, 80, '#c7d2fe', 18),
  et('o3', 'creierul pune în ordine ce am învățat', 420, 150, '#c7d2fe', 18),
  et('o4', 'copiii: 9–12 ore pe noapte', 420, 220, '#fde68a', 19),
  et('o5', 'culcare la aceeași oră, și în vacanță', 312, 330, '#bbf7d0', 20),
];
const SEMNAL = [
  et('e1', '🌡️ frigul și căldura: vin și pleacă de la o zi la alta', 312, 90, '#f8fafc', 19),
  et('e2', '🕰️ lungimea zilei: scade toamna, crește primăvara, an de an', 312, 180, '#fde68a', 19),
  et('e3', 'semnalul cel mai sigur: lungimea zilei', 312, 300, '#bbf7d0', 22),
];
const PRIMAVARA = [
  et('v0', '🌸 PRIMĂVARA: anotimpul puilor', 312, 45, '#fbcfe8', 22),
  ...rand([['v1', '🐸', 'ouă în bălți'], ['v2', '🐦', 'cuiburi noi'], ['v3', '🦌', 'pui în mai, iunie']], 140, { m: 64 }),
  et('v4', '🍂 TOAMNA: foioasele își scutură frunzele', 312, 270, '#fed7aa', 20),
  et('v5', 'mugurii pentru anul viitor: gata, apărați de solzi', 312, 340, '#f8fafc', 18),
];
// sortarea: aceleași cartonașe (aceleași chei) se mută din listă în cele două coloane
const SORT_LISTA = [
  et('x1', '🦉 bufnița vânează noaptea', 312, 70, '#f8fafc', 20),
  et('x2', '🐦 rândunica pleacă în septembrie', 312, 150, '#f8fafc', 20),
  et('x3', '🌷 laleaua se închide seara', 312, 230, '#f8fafc', 20),
  et('x4', '🍂 fagul își scutură frunzele', 312, 310, '#f8fafc', 20),
];
const SORT_COL = [
  et('x0', 'RITM ZILNIC', 160, 50, '#fde68a', 24), et('x5', 'RITM ANUAL', 464, 50, '#bfdbfe', 24),
  { ...SORT_LISTA[0], x: 156, y: 150, m: 16 }, { ...SORT_LISTA[2], x: 156, y: 230, m: 16 },
  { ...SORT_LISTA[1], x: 458, y: 150, m: 16 }, { ...SORT_LISTA[3], x: 458, y: 230, m: 16 },
  et('x6', 'Cât de des se repetă?', 312, 340, '#bbf7d0', 22),
];
const ZADA = [
  ob('a1', '🌲', 'bradul, molidul: verzi', 170, 140, 110),
  ob('a2', '🌲', 'zada: acele cad toamna', 454, 140, 110),
  et('a3', 'nu toți arborii cu ace rămân verzi', 312, 310, '#fecdd3', 21),
];
const BERZE = [
  ob('b1', '🐦', 'barza albă', 312, 100, 100),
  et('b2', 'iarna: broaștele, șerpii și insectele se ascund', 312, 240, '#f8fafc', 19),
  et('b3', 'pleacă după hrană, nu de frig', 312, 320, '#fecdd3', 22),
];
const ECRAN = [
  ob('w1', '📱', 'lumina ecranului, seara', 160, 140, 110),
  et('w2', 'ceasul intern crede că e încă zi', 430, 110, '#f8fafc', 19),
  et('w3', 'somnul vine mai greu', 430, 180, '#fecdd3', 20),
  et('w4', 'ecranele: deoparte înainte de culcare', 312, 310, '#bbf7d0', 21),
];
const XT = [150, 380, 530];
const rt = (i, a, b, c, bg = '#f8fafc') => [et(`t${i}a`, a, XT[0], 60 + i * 75, bg, 19), et(`t${i}b`, b, XT[1], 60 + i * 75, bg, 19), et(`t${i}c`, c, XT[2], 60 + i * 75, bg, 19)];
const TABEL = [
  ...rt(0, 'Planta', 'La prânz', 'Seara', '#bfdbfe'),
  ...rt(1, '🌼 păpădia: floarea', 'deschisă', 'închisă'),
  ...rt(2, '☘️ trifoiul: frunzele', 'deschise', 'strânse'),
  ...rt(3, '🌺 barba-împăratului', 'închisă', 'deschisă'),
];
const CAL = [
  et('k0', 'Calendarul naturii: ce am văzut prima dată', 312, 40, '#bbf7d0', 21),
  et('k1', 'februarie: primul ghiocel', 312, 105, '#f8fafc', 20),
  et('k2', 'martie: prima barză la cuib', 312, 165, '#f8fafc', 20),
  et('k3', 'aprilie: cireșii înfloriți, prima rândunică', 312, 225, '#f8fafc', 20),
  et('k4', 'septembrie: rândunelele se adună pe sârme', 312, 285, '#f8fafc', 20),
  et('k5', 'octombrie: frunzele teiului îngălbenite', 312, 345, '#f8fafc', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cercetăm pe larg ritmurile din viața viețuitoarelor: ce fac ele în fiecare zi, ce fac în fiecare an și cine le spune când a venit momentul.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Știu că ariciul hibernează și că barza pleacă toamna. Dar de unde știe barza când să plece?' },
  { c: 'B', poza: 'arata', t: 'O întrebare de cercetător! În natură, unele schimbări se repetă la fel, iar și iar: ziua și noaptea, la fiecare douăzeci și patru de ore, și anotimpurile, în fiecare an. Viețuitoarele își potrivesc activitățile după ele.', s: { obiecte: CICLURI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O activitate care se repetă la intervale egale se numește ritm. Ritmul zilnic, numit și ritm cotidian, se repetă o dată pe zi. Ritmul anual se repetă o dată pe an. Cuvântul cotidian înseamnă de fiecare zi.', s: { obiecte: DEF } },
  { c: 'B', q: { text: 'Liliacul iese la vânătoare în fiecare seară. Ce fel de ritm este?', var: ['ritm zilnic', 'ritm anual'], corect: 'ritm zilnic', bine: 'Corect! Se repetă o dată pe zi, deci e un ritm zilnic, adică cotidian.', rau: 'Vânătoarea de seară se repetă în fiecare zi, nu o dată pe an. Este un ritm zilnic.' }, s: { obiecte: cu(DEF, 'd1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Viețuitoarele au în corp un ceas intern, care măsoară cam douăzeci și patru de ore. Seara ne face somnoroși, dimineața ne trezește. Lumina dimineții îl potrivește în fiecare zi, ca pe un ceas care se dă la oră.', s: { obiecte: CEAS } },
  { c: 'B', poza: 'arata', t: 'Acum aproape trei sute de ani, un savant francez a pus într-un dulap întunecat o mimoză, planta ale cărei frunze se strâng când o atingi. Planta și-a deschis și și-a închis frunzele mai departe, cam la aceleași ore, deși nu vedea Soarele. Așa s-a aflat că ritmul vine și din interiorul viețuitoarei.', s: { obiecte: MIMOZA } },
  { c: 'B', poza: 'arata', t: 'După ritmul zilnic, animalele se împart în trei grupe. Animalele diurne sunt active ziua, ca vrabia și șopârla. Animalele nocturne sunt active noaptea, ca bufnița și liliacul. Căprioara și iepurele ies mai ales în zori și la amurg: sunt animale crepusculare.', s: { obiecte: GRUPE } },
  { c: 'B', poza: 'arata', t: 'Viața de noapte are avantajele ei: sunt mai puțini dușmani, e mai răcoare, iar insectele de noapte sunt hrană bogată. Bufnița aude un șoarece care foșnește sub frunze, iar liliacul ascultă ecoul propriilor strigăte, prea înalte pentru urechile noastre.', s: { obiecte: NOAPTE } },
  { c: 'B', q: { text: 'Căprioara iese la păscut mai ales în zori și la amurg. Cum se numește un astfel de animal?', var: ['crepuscular', 'nocturn', 'diurn'], corect: 'crepuscular', bine: 'Bravo! Crepusculare sunt animalele active în lumina slabă, de dimineață și de seară.', rau: 'Diurn înseamnă activ ziua, nocturn, activ noaptea. Animalul activ în zori și la amurg este crepuscular.' }, s: { obiecte: cu(GRUPE, ['g3', 'g8'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și plantele au ritm zilnic. Păpădia și laleaua își deschid florile la lumină și le închid seara, iar brândușa se închide și când se face frig. Frunzele de trifoi, de salcâm și de fasole se strâng noaptea. Oamenii de știință numesc asta somnul plantelor.', s: { obiecte: FLORI } },
  { c: 'B', poza: 'arata', t: 'Altele se deschid tocmai seara. Barba-împăratului și luminița-nopții, o floare galbenă de pe marginea drumurilor, își deschid florile la amurg. Atunci le vizitează fluturii de noapte, care duc polenul de la o floare la alta.', s: { obiecte: SEARA } },
  { c: 'B', q: { text: 'De ce își deschide luminița-nopții florile la amurg?', var: ['vin fluturii de noapte', 'se teme de soare', 'doarme ziua'], corect: 'vin fluturii de noapte', bine: 'Corect! Florile ei se deschid exact când zboară fluturii de noapte, care o polenizează.', rau: 'Florile de seară se deschid când zboară polenizatorii lor: fluturii de noapte.' }, s: { obiecte: cu(SEARA, 's3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Omul este o viețuitoare diurnă. Ziua învățăm și ne mișcăm, iar noaptea dormim. În somn, corpul crește și se repară, iar creierul pune în ordine ce am învățat peste zi.', s: { obiecte: SOMN } },
  { c: 'B', poza: 'arata', t: 'Copiii de vârsta ta au nevoie de nouă până la douăsprezece ore de somn pe noapte. Ceasul intern merge cel mai bine când ne culcăm și ne trezim la aceleași ore, chiar și în vacanță.', s: { obiecte: cu(SOMN, ['o4', 'o5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum ritmul anual. Frigul și căldura vin și pleacă de la o zi la alta, așa că pot păcăli. Lungimea zilei, însă, scade toamna și crește primăvara, an de an, fără greș. De aceea, pentru multe viețuitoare, ea este semnalul cel mai sigur.', s: { obiecte: SEMNAL } },
  { c: 'B', q: { text: 'Care e semnalul cel mai sigur că se apropie iarna?', var: ['zilele se scurtează', 'o zi mai rece', 'o ploaie de toamnă'], corect: 'zilele se scurtează', bine: 'Bravo! O zi rece poate veni și primăvara, dar zilele se scurtează doar spre iarnă, în fiecare an.', rau: 'O zi rece sau o ploaie pot veni oricând. Scurtarea zilelor se repetă la fel în fiecare toamnă: e semnalul sigur.' }, s: { obiecte: cu(SEMNAL, 'e3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Privește calendarul migrației. Barza albă pleacă la sfârșitul verii spre Africa, zboară mii de kilometri și revine în martie sau aprilie, adesea la același cuib. Rândunica vine în aprilie și pleacă în septembrie. Prigoria, o pasăre colorată care prinde albine și alte insecte, vine abia în mai.', s: { obiecte: ANUL } },
  { c: 'B', poza: 'arata', t: 'Hibernarea are și ea calendarul ei. Ariciul doarme cam din noiembrie până în martie. Popândăul se culcă încă de la sfârșitul verii, iar pârșul doarme cam șapte luni pe an. Ursoaica nu hibernează adânc, dar în ianuarie sau februarie naște puii chiar în bârlog.', s: { obiecte: cu(ANUL, 'anul', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Primăvara este anotimpul puilor: broaștele își depun ouăle în bălți, păsările își fac cuiburi, iar căprioara naște în mai sau iunie. Toamna, arborii foioși își scutură frunzele, dar mugurii pentru anul următor stau deja gata, apărați de solzi.', s: { obiecte: PRIMAVARA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Exersăm. Sortează aceste activități: ritm zilnic sau ritm anual? Bufnița vânează noaptea. Rândunica pleacă în septembrie. Laleaua se închide seara. Fagul își scutură frunzele.', s: { obiecte: SORT_LISTA } },
  { c: 'C', poza: 'gandeste', t: 'Bufnița și laleaua au ritm zilnic, pentru că fac asta în fiecare zi. Rândunica și fagul au ritm anual, pentru că fac asta o dată pe an, toamna.' },
  { c: 'B', poza: 'arata', t: 'Exact! Întrebarea-cheie este: cât de des se repetă? O dată pe zi înseamnă ritm zilnic. O dată pe an înseamnă ritm anual.', s: { obiecte: SORT_COL } },
  { c: 'B', q: { text: 'Mierla cântă în fiecare dimineață, în zori. Ce fel de ritm este?', var: ['ritm zilnic', 'ritm anual'], corect: 'ritm zilnic', bine: 'Bravo! Cântecul din zori se repetă în fiecare dimineață: e un ritm zilnic.', rau: 'Se repetă în fiecare dimineață, deci o dată pe zi. Este un ritm zilnic.' }, s: { obiecte: cu(SORT_COL, 'x0', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum un calcul despre somn. Un copil de zece ani se culcă la ora zece seara și se trezește la șase și jumătate dimineața. Câte ore doarme?', s: { obiecte: [ob('o1', '🛌', '', 312, 200, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'De la zece seara la miezul nopții sunt două ore. De la miezul nopții la șase și jumătate, încă șase ore și jumătate. În total, opt ore și jumătate.', s: { obiecte: [ob('o1', '🛌', '', 312, 340, 70)], creta: ['ora 22 → ora 24: 2 ore', 'ora 0 → ora 6 și 30:', '6 ore și jumătate', 'total: 8 ore și jumătate'], cretaY: 30 } },
  { c: 'B', q: { text: 'Opt ore și jumătate de somn sunt destule pentru un copil de zece ani?', var: ['nu, sunt prea puține', 'da, chiar prea multe'], corect: 'nu, sunt prea puține', bine: 'Corect! Îi trebuie cel puțin nouă ore. Dacă s-ar culca la nouă și jumătate seara, ar dormi nouă ore.', rau: 'Copiii au nevoie de nouă până la douăsprezece ore. Opt ore și jumătate sunt prea puține.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: bufnița nu e oarbă ziua. Vede și la lumină, dar vânează noaptea, când ies șoarecii. Dacă vezi ziua o bufniță nemișcată pe o creangă, las-o în pace: se odihnește.', s: { obiecte: [ob('u1', '🦉', 'ziua se odihnește, nu e oarbă', 312, 170, 140)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu toți arborii cu ace rămân verzi iarna. Zada, numită și larice, crește în munții noștri. Toamna acele ei se îngălbenesc și cad, iar primăvara îi cresc ace noi, verde deschis.', s: { obiecte: ZADA } },
  { c: 'B', q: { text: 'Care arbore cu ace își pierde acele toamna?', var: ['zada', 'bradul', 'molidul'], corect: 'zada', bine: 'Bravo! Zada e un arbore cu ace care, toamna, își scutură acele, ca foioasele.', rau: 'Bradul și molidul rămân verzi toată iarna. Zada, sau laricele, își pierde acele toamna.' }, s: { obiecte: ZADA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: berzele nu pleacă pentru că le e frig. Pleacă pentru că iarna, la noi, broaștele, șerpii și insectele cu care se hrănesc se ascund. Migrația înseamnă, de fapt, o călătorie după hrană.', s: { obiecte: BERZE } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: lumina puternică de seară păcălește ceasul intern. Ecranul tabletei sau al telefonului îi spune corpului că încă e zi, iar somnul vine mai greu. De aceea lăsăm ecranele deoparte înainte de culcare.', s: { obiecte: ECRAN } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm, ca un cercetător al naturii. Maria a observat într-o zi de vară trei plante din grădină: o dată la prânz și o dată seara. Iată ce a notat în tabel.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Care plantă din tabel are florile deschise seara?', var: ['barba-împăratului', 'păpădia', 'trifoiul'], corect: 'barba-împăratului', bine: 'Corect! Barba-împăratului e o floare de seară, care îi așteaptă pe fluturii de noapte.', rau: 'Păpădia se închide seara, iar trifoiul își strânge frunzele. Barba-împăratului își deschide florile seara.' }, s: { obiecte: cu(TABEL, ['t3a', 't3c'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Clasa a ținut și un calendar al naturii, pe tot anul. Elevii au notat când au văzut prima dată un lucru: primul ghiocel, prima barză, primii cireși înfloriți, primele frunze galbene. Anul următor compară datele.', s: { obiecte: CAL } },
  { c: 'B', q: { text: 'Ce putem afla dacă ținem calendarul naturii mai mulți ani la rând?', var: ['dacă primăvara vine mai devreme', 'câți ani are barza', 'cât cântărește un ghiocel'], corect: 'dacă primăvara vine mai devreme', bine: 'Bravo! Comparând datele, oamenii de știință văd dacă florile și păsările apar mai devreme sau mai târziu decât în alți ani.', rau: 'Calendarul notează datele la care apar florile și păsările. Comparându-le, aflăm dacă primăvara vine mai devreme sau mai târziu.' }, s: { obiecte: CAL } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ritmurile din viața viețuitoarelor.', s: { obiecte: [], card: { titlu: '⭐ Ritmurile viețuitoarelor', randuri: ['Ritmul zilnic, sau cotidian, se repetă în fiecare zi; ritmul anual, în fiecare an.', 'Animalele sunt diurne, nocturne sau crepusculare.', 'Florile și frunzele se deschid și se închid; copiii dorm nouă până la douăsprezece ore.', 'Zilele care se scurtează vestesc iarna: migrație, hibernare, căderea frunzelor.', 'Primăvara: păsările revin, plantele înfloresc, apar puii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ritmul zilnic se repetă în fiecare zi, după zi și noapte. Ritmul anual se repetă în fiecare an, după anotimpuri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numesc animalele active ziua?', null, 'diurne', ['nocturne', 'crepusculare'], 'Diurn înseamnă de zi, nocturn înseamnă de noapte.'),
    b('Care floare se închide seara?', null, 'păpădia', ['barba-împăratului', 'luminița-nopții'], 'Păpădia e o floare de zi. Barba-împăratului și luminița-nopții se deschid seara.'),
    b('Când pleacă barza albă din România?', null, 'la sfârșitul verii', ['primăvara', 'în plină iarnă'], 'Barza pleacă la sfârșitul verii spre Africa și revine în martie sau aprilie.'),
    // mediu
    e('Cum se numește un animal activ mai ales în zori și la amurg?', null, 'crepuscular', ['nocturn', 'diurn'], 'Căprioara și iepurele sunt animale crepusculare.'),
    e('Ce potrivește ceasul intern în fiecare dimineață?', null, 'lumina', ['zgomotul', 'ploaia'], 'Lumina dimineții potrivește ceasul intern, ca pe un ceas dat la oră.'),
    e('Care arbore cu ace se îngălbenește toamna?', null, 'zada', ['molidul', 'bradul'], 'Zada, sau laricele, își pierde acele toamna și îi cresc altele primăvara.'),
    // de gândire
    e('De ce pleacă berzele toamna din România?', null, 'nu mai găsesc hrană', ['le e frig la picioare', 'vor să se odihnească'], 'Iarna, broaștele și insectele se ascund, iar berzele n-ar mai avea ce mânca.'),
    e('Un copil se culcă la ora 23 și se trezește la ora 7. Doarme destul?', 'Un copil se culcă la ora unsprezece seara și se trezește la ora șapte dimineața. Doarme destul?', 'nu, doar opt ore', ['da, zece ore', 'da, nouă ore'], 'Până la miezul nopții e o oră, apoi încă șapte: opt ore. Copiii au nevoie de cel puțin nouă.'),
  ];
}
