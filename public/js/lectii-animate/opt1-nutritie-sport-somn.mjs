// Educație nutrițională (opțional), clasa I: Mâncarea, sportul și somnul. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-nutritie-sport-somn', titlu: 'Mâncarea, sportul și somnul', icon: '⚽', clasa: 1, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-nutritionala-mancare-sport-somn'] };
export const CAPITOLE = ['Pornim', 'Energia', 'Înainte și după sport', 'Mâncarea și somnul', 'Regula'];

const CARBO = rand([['paine', '🍞', 'pâine'], ['paste', '🍝', 'paste'], ['orez', '🍚', 'orez'], ['cartof', '🥔', 'cartofi'], ['banana', '🍌', 'fructe']], 160, { m: 70 });
const SPORT = [
  { k: 'inainte', box: true, w: '⏪ înainte: gustare ușoară', bg: '#e8f5e9', c: '#2e7d32', x: 312, y: 80, m: 26 },
  { k: 'timp', box: true, w: '💧 în timpul jocului: apă', bg: '#e3f2fd', c: '#1565c0', x: 312, y: 170, m: 26 },
  { k: 'dupa', box: true, w: '⏩ după: masă cu lapte, ouă, legume', bg: '#fff8e1', c: '#e65100', x: 312, y: 260, m: 26 },
];
const SEARA = [
  { k: 'usoara', e: '🥗', l: 'cină ușoară', x: 150, y: 150, m: 90 },
  { k: 'devreme', e: '🕖', l: 'mai devreme de culcare', x: 312, y: 150, m: 90 },
  { k: 'fara', e: '🥤', l: 'fără cofeină și dulciuri', x: 474, y: 150, m: 90, tai: true },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm cum ne ajută mâncarea când facem sport și când dormim.', s: { obiecte: rand([['mancare', '🍎', 'mâncare'], ['sport', '⚽', 'sport'], ['somn', '😴', 'somn']], 160, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Ce legătură are mâncarea cu fotbalul?' },
  { c: 'B', poza: 'bucuros', t: 'O legătură foarte mare! Corpul tău e ca o mașinuță. Ca să meargă, are nevoie de combustibil. Combustibilul nostru este mâncarea.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cea mai rapidă energie pentru joacă și sport ne-o dau carbohidrații. Îi găsim în pâine, paste, orez, cartofi și fructe.', s: { obiecte: CARBO } },
  { c: 'B', poza: 'arata', t: 'Cei mai buni carbohidrați sunt în pâinea integrală, în fulgii de ovăz și în fructe. Ei ne dau energie multă vreme.', s: { obiecte: [...cu(CARBO, ['paine', 'banana'], { lumina: true }), { k: 'ovaz', e: '🥣', l: 'ovăz', x: 312, y: 290, m: 60 }] } },
  { c: 'B', q: { text: 'Ce ne dă energie pentru sport?', var: ['carbohidrații din pâine, paste și fructe', 'statul la televizor', 'băuturile energizante'], corect: 'carbohidrații din pâine, paste și fructe', bine: 'Bravo! Carbohidrații sunt combustibilul mușchilor.', rau: 'Energia pentru sport ne-o dau carbohidrații: pâinea, pastele, orezul, fructele.' }, s: { obiecte: CARBO } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte de sport, mâncăm o gustare ușoară: o banană, un măr sau o felie de pâine. Nu facem sport imediat după o masă mare.', s: { obiecte: cu(SPORT, 'inainte', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când alergăm, transpirăm și pierdem apă. De aceea, bem apă înainte, în timpul jocului și după.', s: { obiecte: cu(SPORT, 'timp', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După sport, corpul are nevoie să se refacă. O masă cu lapte sau iaurt, ouă, pește sau fasole, și legume ajută mușchii să devină mai puternici.', s: { obiecte: cu(SPORT, 'dupa', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci după fotbal, un pahar cu apă și apoi masa!' },
  { c: 'B', q: { text: 'Ce mâncăm înainte de ora de sport?', var: ['o gustare ușoară, ca o banană', 'o masă foarte mare', 'o pungă de bomboane'], corect: 'o gustare ușoară, ca o banană', bine: 'Corect! O gustare ușoară ne dă energie, fără să ne îngreuneze.', rau: 'Înainte de sport mâncăm ceva ușor, de exemplu o banană sau un măr.' }, s: { obiecte: SPORT } },
  { c: 'B', q: { text: 'Ce bem când facem sport?', var: ['apă', 'suc acidulat', 'nimic, toată ziua'], corect: 'apă', bine: 'Bravo! Apa înlocuiește ce pierdem când transpirăm.', rau: 'Când facem sport bem apă, pentru că transpirăm.' }, s: { obiecte: cu(SPORT, 'timp', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mâncarea ne ajută și să dormim bine. Seara mâncăm o cină ușoară, nu chiar înainte de culcare.', s: { obiecte: cu(SEARA, ['usoara', 'devreme'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Seara nu mâncăm multe dulciuri și nu bem băuturi cu cofeină, ca ceaiul negru sau sucul de tip cola. Ele ne țin treji.', s: { obiecte: SEARA } },
  { c: 'B', poza: 'arata', t: 'În timp ce dormim, corpul crește și se odihnește. Așa că a doua zi avem din nou putere de joacă și de învățat.', s: { obiecte: [{ k: 'somn', e: '😴', x: 230, y: 160, m: 110 }, { k: 'stea', e: '🌙', x: 420, y: 160, m: 100 }] } },
  { c: 'B', q: { text: 'Cum e bine să fie cina?', var: ['ușoară, mai devreme de culcare', 'foarte mare, chiar în pat', 'doar din dulciuri'], corect: 'ușoară, mai devreme de culcare', bine: 'Perfect! O cină ușoară ne ajută să dormim liniștit.', rau: 'Cina e bine să fie ușoară și mâncată mai devreme de ora de culcare.' }, s: { obiecte: SEARA } },
  { c: 'B', poza: 'arata', t: 'Activitate: hai să ne mișcăm! Ridică-te și fă zece sărituri pe loc. Simți cum bate inima? Acum bea câteva înghițituri de apă.', s: { obiecte: [{ k: 'sar', e: '🤸', x: 230, y: 160, m: 110, cls: 'pulseaza' }, { k: 'apa', e: '💧', x: 420, y: 160, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Gata! Mi s-a făcut cald. Apa a fost foarte bună!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: mâncarea, mișcarea și somnul lucrează împreună!', s: { obiecte: [], card: { titlu: '⭐ Mâncare, sport, somn', randuri: ['🍞 Carbohidrații ne dau energie', '🍌 Înainte de sport – gustare ușoară', '💧 Apă înainte, în timpul și după joc', '🌙 Cină ușoară, somn liniștit'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Carbohidrații ne dau energie. Înainte de sport, o gustare ușoară; apă mereu; seara, o cină ușoară.' });
  return [
    e('🍝 Pastele ne dau...', 'energie', ['somn', 'febră']),
    e('🍌 Înainte de sport e bine să mănânci...', 'o banană', ['o tavă de prăjituri', 'nimic toată ziua']),
    e('💧 Când transpirăm, bem...', 'apă', ['suc acidulat', 'cafea']),
    e('🥛 După sport, mușchii se refac cu...', 'lapte, ouă, legume', ['bomboane', 'chipsuri']),
    e('🌙 Cina e bine să fie...', 'ușoară', ['foarte mare', 'doar dulce']),
    e('😴 Când dormim, corpul...', 'crește și se odihnește', ['se strică', 'nu face nimic']),
    e('☕ Băuturile cu cofeină seara...', 'ne țin treji', ['ne ajută să dormim', 'sunt apă']),
    e('🚗 Corpul e ca o mașinuță, iar combustibilul lui este...', 'mâncarea', ['jucăria', 'televizorul']),
    e('⚽ Imediat după o masă mare...', 'nu alergăm', ['facem un maraton', 'înotăm mult']),
  ];
}
