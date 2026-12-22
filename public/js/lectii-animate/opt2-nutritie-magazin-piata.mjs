// Educație nutrițională (opțional), clasa a II-a: La magazin și la piață – alegem alimente naturale. Profesor: Labo.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-nutritie-magazin-piata', titlu: 'La magazin și la piață: alegem alimente naturale', icon: '🛒', clasa: 2, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-educatie-nutritionala-magazine-si-piete'] };
export const CAPITOLE = ['Pornim', 'Unde cumpărăm', 'La piață', 'Ghidul cumpărăturilor', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const LOCURI = rand([['piata', '🧺', 'piața'], ['magazin', '🏪', 'magazinul'], ['brutarie', '🥖', 'brutăria'], ['macelarie', '🥩', 'măcelăria']], 150, { m: 85 });
const GHID = coloanaCuv([
  ['g1', '1. 📝 Fac o listă, nu merg flămând'],
  ['g2', '2. 🥕 Aleg alimente naturale'],
  ['g3', '3. 🍅 Aleg fructe și legume de sezon'],
  ['g4', '4. 🔍 Verific prospețimea și eticheta'],
  ['g5', '5. 💧 Apă, nu suc · 🛍️ sacoșă de acasă'],
], 50, { bg: '#ffffff', c: '#333', m: 22 }, 66);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi mergem, cu gândul, la cumpărături și învățăm să alegem alimente naturale.', s: { obiecte: [{ k: 'cos', e: '🛒', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'De unde cumpărăm mâncarea?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Avem multe locuri: piața, magazinul de cartier și magazinele mari. Mai sunt și brutăria, cu pâine, și măcelăria, cu carne.', s: { obiecte: LOCURI } },
  { c: 'B', poza: 'arata', t: 'În magazinele mari găsim aproape de toate, dar și multe alimente procesate, în ambalaje colorate. Acolo trebuie să fim mai atenți.', s: { obiecte: [{ k: 'mare', e: '🏬', x: 230, y: 150, m: 110 }, et('atent', '👀 atenți la ambalaje', 440, 150, '#fde68a')] } },
  { c: 'B', q: { text: 'Unde cumpărăm pâine proaspătă?', var: ['la brutărie', 'la farmacie', 'la librărie'], corect: 'la brutărie', bine: 'Corect! La brutărie se coace pâinea.', rau: 'Pâinea proaspătă se cumpără de la brutărie.' }, s: { obiecte: LOCURI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La piață, fermierii și oamenii de la țară vând legume, fructe, ouă și brânză din gospodăriile lor.', s: { obiecte: rand([['leg', '🥬', 'legume'], ['fr', '🍎', 'fructe'], ['oua', '🥚', 'ouă'], ['br', '🧀', 'brânză']], 150, { m: 85 }) } },
  { c: 'B', poza: 'arata', t: 'Aici găsim multe alimente locale și de sezon. Vara, roșii și pepeni. Toamna, mere, struguri și dovleci.', s: { obiecte: [et('vara', '☀️ vara: 🍅 🍉', 312, 120, '#fde68a', 30), et('toamna', '🍂 toamna: 🍎 🍇 🎃', 312, 230, '#fed7aa', 30)] } },
  { c: 'C', poza: 'gandeste', t: 'Și iarna ce găsim la piață?' },
  { c: 'B', poza: 'arata', t: 'Iarna găsim ce se păstrează bine: mere, cartofi, morcovi, ceapă, nuci și varză murată.', s: { obiecte: [et('iarna', '❄️ iarna: 🍎 🥔 🥕 🧅 🌰', 312, 150, '#bfdbfe', 30)] } },
  { c: 'B', q: { text: 'Ce găsim la piață vara?', var: ['roșii și pepeni', 'doar varză murată', 'doar bomboane'], corect: 'roșii și pepeni', bine: 'Bravo! Vara e anotimpul roșiilor și al pepenilor.', rau: 'Vara se coc roșiile și pepenii. Varza murată o găsim mai ales iarna.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să facem un ghid pentru cumpărături. Primul pas: facem acasă o listă și nu mergem la cumpărături flămânzi.', s: { obiecte: cu(GHID, 'g1', { lumina: true }).slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Al doilea: alegem mai ales alimente naturale, ca fructele, legumele, ouăle și laptele. Al treilea: alegem fructe și legume de sezon.', s: { obiecte: cu(GHID, ['g2', 'g3'], { lumina: true }).slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Al patrulea: verificăm prospețimea, iar la produsele ambalate citim eticheta împreună cu un adult.', s: { obiecte: cu(GHID, 'g4', { lumina: true }).slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Al cincilea: pentru sete alegem apa, nu sucul. Și luăm de acasă o sacoșă de pânză.', s: { obiecte: cu(GHID, 'g5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce facem înainte să mergem la cumpărături?', var: ['facem o listă', 'desenăm pe perete', 'nimic'], corect: 'facem o listă', bine: 'Corect! Cu o listă cumpărăm doar ce ne trebuie.', rau: 'Înainte de cumpărături facem o listă.' }, s: { obiecte: GHID } },
  { c: 'B', q: { text: 'Ce alegem mai des la cumpărături?', var: ['alimente naturale, ca fructele și legumele', 'chipsuri și sucuri', 'bomboane colorate'], corect: 'alimente naturale, ca fructele și legumele', bine: 'Perfect! Alimentele naturale ne țin sănătoși.', rau: 'Alegem mai des alimente naturale: fructe, legume, ouă, lapte.' }, s: { obiecte: GHID } },
  { c: 'B', poza: 'arata', t: 'Și încă ceva important: la cumpărături mergem mereu împreună cu un adult și stăm aproape de el.', s: { obiecte: [{ k: 'adult', e: '🧑', x: 260, y: 150, m: 110 }, { k: 'copil', e: '🧒', x: 370, y: 170, m: 85 }] } },
  { c: 'B', poza: 'arata', t: 'Activitate: scrie cu familia ghidul tău de cumpărături, în cinci pași. Lipește-l pe frigider!', s: { obiecte: [{ k: 'foaie', e: '📝', x: 230, y: 150, m: 110 }, { k: 'frigider', e: '🧊', l: 'pe frigider', x: 420, y: 150, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare, eu țin lista de cumpărături!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ghidul cumpărătorului isteț!', s: { obiecte: [], card: { titlu: '⭐ Cumpărătorul isteț', randuri: ['Fac o listă și nu merg flămând', 'Aleg alimente naturale, de sezon', 'Verific prospețimea și eticheta', 'Apă, nu suc; sacoșă de acasă', 'Merg mereu cu un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Facem o listă, alegem alimente naturale și de sezon, verificăm prospețimea și mergem cu un adult.' });
  return [
    e('🥖 Pâinea proaspătă o găsim la...', 'brutărie', ['farmacie', 'papetărie']),
    e('🥩 Carnea o găsim la...', 'măcelărie', ['librărie', 'florărie']),
    e('🧺 La piață, fermierii vând...', 'legume și fructe', ['jucării', 'cărți']),
    e('🍉 Pepenii sunt fructe de...', 'vară', ['iarnă', 'toamnă târzie']),
    e('📝 Înainte de cumpărături facem...', 'o listă', ['o prăjitură', 'un somn']),
    e('Nu mergem la cumpărături...', 'flămânzi', ['cu lista', 'cu un adult']),
    e('🛍️ De acasă luăm...', 'o sacoșă de pânză', ['zece pungi noi', 'nimic']),
    e('La cumpărături mergem...', 'cu un adult', ['singuri, noaptea', 'fără să spunem nimănui']),
    e('Alegem mai des alimente...', 'naturale', ['foarte procesate', 'cu mult zahăr']),
  ];
}
