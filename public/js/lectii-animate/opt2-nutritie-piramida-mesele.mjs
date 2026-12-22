// Educație nutrițională (opțional), clasa a II-a: Piramida alimentelor și mesele zilei. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-nutritie-piramida-mesele', titlu: 'Piramida alimentelor și mesele zilei', icon: '🔺', clasa: 2, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-educatie-nutritionala-piramida-mesele'] };
export const CAPITOLE = ['Pornim', 'Piramida', 'Mesele zilei', 'Mâncare și sănătate', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const etaj = (k, w, bg, y, c = '#fff') => ({ k, box: true, w, bg, c, x: 312, y, m: 30 });
const VARF = etaj('varf', '🍰 🧈', '#e53935', 60);
const PROT = etaj('prot', '🥛 🧀 🐟 🥚 🍗 🫘', '#1e88e5', 140);
const LEG = etaj('leg', '🥕 🥦 🍎 🍐 🍇 🍅', '#43a047', 220);
const BAZA = etaj('baza', '🍞 🍚 🍝 🥣 🥔 🌽 🫓', '#f9a825', 300, '#333');
const PIRAMIDA = [VARF, PROT, LEG, BAZA];
const MESE = rand([['dejun', '🌅', 'micul dejun'], ['gust1', '🍎', 'gustare'], ['pranz', '☀️', 'prânzul'], ['gust2', '🥛', 'gustare'], ['cina', '🌙', 'cina']], 150, { m: 70 });
const FARFURIE = [
  { k: 'farf', e: '🍽️', x: 312, y: 160, m: 200 },
  et('f1', '½ legume 🥦🥕', 110, 160, '#bbf7d0', 22),
  et('f2', 'cereale 🍚', 515, 160, '#fde68a', 22),
  et('f3', 'carne, pește, ouă, fasole 🐟', 312, 320, '#bfdbfe', 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi folosim piramida alimentelor ca să alcătuim mesele zilei.', s: { obiecte: PIRAMIDA } },
  { c: 'C', poza: 'gandeste', t: 'Piramida o știu! Jos sunt cerealele, iar sus sunt dulciurile.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Piramida ne arată cât de des mâncăm din fiecare grupă. Cu cât etajul e mai lat, cu atât mâncăm mai mult din el.', s: { obiecte: PIRAMIDA } },
  { c: 'B', poza: 'arata', t: 'Jos sunt cerealele și cartofii: din ele mâncăm la fiecare masă. Deasupra, legumele și fructele: de mai multe ori pe zi.', s: { obiecte: cu(PIRAMIDA, ['baza', 'leg'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai sus stau lactatele și grupa cu carne, pește, ouă și fasole: în porții mai mici. Iar în vârf, dulciurile și grăsimile: foarte puțin.', s: { obiecte: cu(PIRAMIDA, ['prot', 'varf'], { lumina: true }) } },
  { c: 'B', q: { text: 'Din ce grupă mâncăm cel mai puțin?', var: ['dulciuri și grăsimi', 'legume și fructe', 'cereale'], corect: 'dulciuri și grăsimi', bine: 'Corect! Ele stau în vârful îngust al piramidei.', rau: 'Vârful piramidei e cel mai îngust. Acolo stau dulciurile și grăsimile, din care mâncăm foarte puțin.' }, s: { obiecte: PIRAMIDA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Într-o zi avem trei mese principale: micul dejun, prânzul și cina. Între ele, putem lua câte o gustare mică.', s: { obiecte: MESE } },
  { c: 'B', poza: 'arata', t: 'Micul dejun ne dă energie pentru școală. De exemplu: lapte cu fulgi de ovăz și un măr, sau pâine cu brânză și o roșie.', s: { obiecte: [...cu(MESE, 'dejun', { lumina: true }), et('ex1', '🥣 ovăz cu lapte + 🍎', 312, 280, '#fff7ed', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă dimineața nu mi-e foame?' },
  { c: 'B', poza: 'arata', t: 'Mănâncă măcar ceva mic, de exemplu un iaurt sau o banană. Fără mic dejun, ne concentrăm mai greu la ore.', s: { obiecte: rand([['iaurt', '🥛', 'iaurt'], ['banana', '🍌', 'banană']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Prânzul este masa cea mai bogată: o supă sau o ciorbă de legume, apoi pește sau carne cu orez și salată.', s: { obiecte: [...cu(MESE, 'pranz', { lumina: true }), et('ex2', '🍲 ciorbă · 🐟 pește, 🍚 orez, 🥗 salată', 312, 280, '#fff7ed', 20)] } },
  { c: 'B', poza: 'arata', t: 'Cina este mai ușoară: o omletă cu legume sau paste cu brânză, alături de o salată.', s: { obiecte: [...cu(MESE, 'cina', { lumina: true }), et('ex3', '🍳 omletă cu legume · 🥗 salată', 312, 280, '#fff7ed', 20)] } },
  { c: 'B', poza: 'arata', t: 'Un truc bun: jumătate din farfurie o umplem cu legume. Cealaltă jumătate o împărțim între cereale și carne, pește, ouă sau fasole.', s: { obiecte: FARFURIE } },
  { c: 'B', q: { text: 'Care masă ne dă energie dimineața, pentru școală?', var: ['micul dejun', 'cina', 'gustarea de seară'], corect: 'micul dejun', bine: 'Bravo! Micul dejun ne pregătește pentru ore.', rau: 'Dimineața mâncăm micul dejun. El ne dă energie pentru școală.' }, s: { obiecte: MESE } },
  { c: 'B', q: { text: 'Cu ce umplem jumătate din farfurie?', var: ['cu legume', 'cu dulciuri', 'cu pâine'], corect: 'cu legume', bine: 'Perfect! Legumele ocupă jumătate din farfurie.', rau: 'Jumătate din farfurie o umplem cu legume.' }, s: { obiecte: FARFURIE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mâncarea și sănătatea sunt prietene. Când mâncăm variat, din toate grupele, corpul crește, avem energie și ne îmbolnăvim mai rar.', s: { obiecte: rand([['crestem', '📏', 'creștem'], ['energie', '⚡', 'energie'], ['sanatos', '💪', 'sănătate']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Prea multe dulciuri ne pot strica dinții. Iar dacă sărim peste mese, ne simțim obosiți și suntem mai puțin atenți.', s: { obiecte: [{ k: 'dinte', e: '🦷', l: 'dinți sănătoși', x: 200, y: 150, m: 100 }, { k: 'somn', e: '🥱', l: 'oboseală', x: 424, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Ce ne ajută să fim sănătoși?', var: ['să mâncăm variat, din toate grupele', 'să mâncăm doar dulciuri', 'să sărim peste mese'], corect: 'să mâncăm variat, din toate grupele', bine: 'Corect! Fiecare grupă îi dă corpului altceva bun.', rau: 'Mâncarea variată, din toate grupele piramidei, ne ajută să fim sănătoși.' }, s: { obiecte: PIRAMIDA } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează trei farfurii: micul dejun, prânzul și cina. Apoi verifică pe piramidă dacă ai pus alimente din toate grupele.', s: { obiecte: rand([['p1', '🍽️', 'micul dejun'], ['p2', '🍽️', 'prânzul'], ['p3', '🍽️', 'cina']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu am pus la prânz ciorbă, pește cu orez și salată de roșii!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Piramida și mesele', randuri: ['Jos – mult; sus, în vârf – foarte puțin', 'Trei mese: micul dejun, prânzul, cina', 'Jumătate din farfurie – legume', 'Mâncăm variat, din toate grupele'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Jos, în piramidă, e ce mâncăm des; sus, ce mâncăm puțin. Avem trei mese principale.' });
  return [
    e('🔺 La baza piramidei stau...', 'cerealele', ['dulciurile', 'grăsimile']),
    e('🍰 Dulciurile stau...', 'în vârful piramidei', ['la bază', 'pe toate etajele']),
    e('Câte mese principale avem într-o zi?', 'trei', ['una', 'zece']),
    e('🌅 Prima masă a zilei este...', 'micul dejun', ['cina', 'prânzul']),
    e('Cea mai bogată masă este...', 'prânzul', ['gustarea', 'cina']),
    e('🌙 Cina este bine să fie...', 'ușoară', ['foarte bogată', 'doar din dulciuri']),
    e('🍎 O gustare bună între mese este...', 'un fruct', ['o ciocolată mare', 'un suc carbogazos']),
    e('🍽️ Jumătate din farfurie o umplem cu...', 'legume', ['prăjituri', 'cartofi prăjiți']),
    e('Ne îmbolnăvim mai rar când mâncăm...', 'variat', ['doar paste', 'doar dulciuri']),
  ];
}
