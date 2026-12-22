// Educație pentru sănătate (opțional), clasa I: Termenul de valabilitate și păstrarea alimentelor. Profesor: Trusi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-termen-valabilitate', titlu: 'Termenul de valabilitate și păstrarea alimentelor', icon: '📅', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-termen-valabilitate'] };
export const CAPITOLE = ['Pornim', 'Data de pe ambalaj', 'Aliment stricat', 'Păstrarea', 'Regula'];

const CUTIE = [
  { k: 'lapte', e: '🥛', x: 150, y: 170, m: 130 },
  { k: 'text', w: 'A se consuma înainte de:', box: true, bg: '#fff', c: '#333', x: 420, y: 140, m: 22 },
  { k: 'data', w: '20.05.2027', box: true, bg: '#fff', c: '#c62828', x: 420, y: 210, m: 30 },
];
const SEMNE = rand([['miros', '👃', 'miros urât'], ['mucegai', '🟢', 'pete de mucegai'], ['culoare', '🎨', 'altă culoare'], ['conserva', '🥫', 'capac umflat']], 170, { m: 80 });
const LOCURI = [
  { k: 'frigider', e: '🧊', l: 'frigider', x: 170, y: 120, m: 90 },
  { k: 'dulap', e: '🗄️', l: 'dulap, cămară', x: 454, y: 120, m: 90 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi. Azi învățăm cum știm dacă un aliment mai e bun de mâncat și cum îl păstrăm.', s: { obiecte: rand([['lapte', '🥛'], ['branza', '🧀'], ['conserva', '🥫'], ['paine', '🍞']], 160, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Mâncarea se poate strica? Cum?' },
  { c: 'B', poza: 'arata', t: 'Da. Cu timpul, în mâncare se înmulțesc microbi pe care nu îi vedem. Mâncarea stricată ne poate îmbolnăvi. De exemplu, ne poate durea burta.', s: { obiecte: [{ k: 'microb', e: '🦠', x: 312, y: 160, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe ambalaj este scrisă o dată: ziua, luna și anul. Ea ne arată până când alimentul este bun. Se numește termenul de valabilitate.', s: { obiecte: CUTIE, creta: ['!termenul de valabilitate'], cretaY: 30 } },
  { c: 'B', poza: 'arata', t: 'Până la data aceea, alimentul este bun, dacă a fost păstrat corect. După ce trece data, spunem că alimentul a expirat. Pe acela nu îl mai mâncăm.', s: { obiecte: cu(CUTIE, 'data', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Data e scrisă cu cifre mici. Roagă un adult să te ajute să o găsești și să o citești.', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 200, y: 160, m: 110 }, { k: 'adult', e: '🧑', x: 424, y: 160, m: 110 }], creta: [] } },
  { c: 'B', q: { text: 'Ce înseamnă că un iaurt a expirat?', var: ['a trecut data de pe ambalaj', 'e foarte proaspăt', 'e mai gustos'], corect: 'a trecut data de pe ambalaj', bine: 'Corect! A trecut termenul de valabilitate.', rau: 'Expirat înseamnă că a trecut data scrisă pe ambalaj. Atunci nu îl mai mâncăm.' }, s: { obiecte: CUTIE } },
  { c: 'B', q: { text: 'Data de pe cutia de lapte a trecut de ieri. Ce faci?', var: ['nu îl beau și îi spun unui adult', 'îl beau repede', 'îl dau unui coleg'], corect: 'nu îl beau și îi spun unui adult', bine: 'Bravo! Laptele expirat nu se bea.', rau: 'Laptele expirat nu se mai bea. Îi spunem unui adult, care știe ce să facă.' }, s: { obiecte: CUTIE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori, un aliment se strică chiar înainte de dată, dacă nu a fost păstrat bine. Îl recunoști după câteva semne.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Miroase urât. Are pete pufoase de mucegai, verzi, albe sau negre. Și-a schimbat culoarea. Sau conserva are capacul umflat.', s: { obiecte: SEMNE.map((o) => ({ ...o, lumina: true })) } },
  { c: 'B', poza: 'arata', t: 'Nu gusta ca să verifici! Dacă ți se pare ceva ciudat, arată-i alimentul unui adult.', s: { obiecte: [{ k: 'gust', e: '👅', x: 312, y: 160, m: 120, tai: true }] } },
  { c: 'B', q: { text: 'Pâinea are pete pufoase, verzi. Ce faci?', var: ['n-o mănânc și îi spun unui adult', 'rup petele și o mănânc', 'o gust puțin'], corect: 'n-o mănânc și îi spun unui adult', bine: 'Corect! Pâinea mucegăită nu se mănâncă.', rau: 'Petele verzi sunt mucegai. Pâinea aceea nu se mai mănâncă deloc, nici dacă rupem petele.' }, s: { obiecte: [{ k: 'paine', e: '🍞', x: 312, y: 160, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să nu se strice repede, alimentele trebuie păstrate corect. Fiecare are locul lui.', s: { obiecte: LOCURI } },
  { c: 'B', poza: 'arata', t: 'În frigider păstrăm laptele, iaurtul, brânza, carnea, ouăle și mâncarea gătită. Frigul îi face pe microbi să se înmulțească mai încet.', s: { obiecte: [...cu(LOCURI, 'frigider', { lumina: true }), ...rand([['lapte', '🥛'], ['branza', '🧀'], ['carne', '🍗'], ['ou', '🥚']], 270, { m: 60 })] } },
  { c: 'B', poza: 'arata', t: 'Făina, orezul, pastele și conservele închise stau în dulap sau în cămară, la loc uscat și răcoros.', s: { obiecte: [...cu(LOCURI, 'dulap', { lumina: true }), ...rand([['faina', '🌾'], ['orez', '🍚'], ['paste', '🍝'], ['conserva', '🥫']], 270, { m: 60 })] } },
  { c: 'B', poza: 'arata', t: 'Pungile și cutiile deschise le închidem bine. Mâncarea gătită nu o lăsăm mult timp la căldură. O punem la frigider, într-un vas cu capac.', s: { obiecte: [{ k: 'vas', e: '🥡', x: 200, y: 160, m: 110 }, { k: 'frigider', e: '🧊', x: 424, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Unde păstrăm iaurtul?', var: ['în frigider', 'pe calorifer', 'în ghiozdan, toată săptămâna'], corect: 'în frigider', bine: 'Bravo! Lactatele stau în frigider.', rau: 'Iaurtul este un lactat, iar lactatele se păstrează la rece, în frigider.' }, s: { obiecte: LOCURI } },
  { c: 'B', q: { text: 'Unde păstrăm punga de orez?', var: ['în dulap, la loc uscat', 'în chiuvetă, în apă', 'pe pervaz, la soare'], corect: 'în dulap, la loc uscat', bine: 'Corect! Orezul stă la loc uscat și răcoros.', rau: 'Orezul, făina și pastele se păstrează în dulap, la loc uscat și răcoros.' }, s: { obiecte: LOCURI } },
  { c: 'B', poza: 'arata', t: 'Activitate: împreună cu un adult, caută data pe trei ambalaje din bucătărie. Apoi spune care aliment stă în frigider și care stă în dulap.', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 312, y: 120, m: 100 }, ...LOCURI.map((o) => ({ ...o, y: 270, m: 70 }))] } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit data pe cutia de lapte! Laptele mai e bun până la sfârșitul lunii.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regula alimentelor sigure!', s: { obiecte: [], card: { titlu: '⭐ Alimente sigure', randuri: ['Mă uit la data de pe ambalaj', 'Expirat sau mucegăit – nu mănânc', 'Nu gust ca să verific – întreb un adult', 'Lactate, carne, ouă – în frigider'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Mă uit la data de pe ambalaj. Ce e expirat sau mucegăit nu mănânc. Lactatele și carnea stau în frigider.' });
  return [
    e('Termenul de valabilitate este...', 'data până la care alimentul e bun', ['prețul alimentului', 'numele magazinului']),
    e('Un aliment expirat...', 'nu îl mai mâncăm', ['îl mâncăm repede', 'îl dăm unui coleg']),
    e('🧀 Brânza se păstrează...', 'în frigider', ['pe calorifer', 'la soare']),
    e('🍝 Pastele se păstrează...', 'în dulap, la loc uscat', ['în apă', 'în ghiozdan']),
    e('🥫 O conservă cu capacul umflat...', 'nu se mănâncă', ['e mai bună', 'se mănâncă repede']),
    e('Pete pufoase, verzi, pe pâine înseamnă...', 'mucegai', ['vitamine', 'zahăr']),
    e('Cum verifici dacă un aliment e stricat?', 'îl arăt unui adult', ['îl gust', 'îl mănânc tot']),
    e('🥡 Mâncarea gătită rămasă o punem...', 'la frigider, într-un vas cu capac', ['pe masă, toată ziua', 'la soare']),
  ];
}
