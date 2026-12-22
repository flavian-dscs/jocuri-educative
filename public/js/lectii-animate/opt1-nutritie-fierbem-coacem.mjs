// Educație nutrițională (opțional), clasa I: Fierbem, coacem, prăjim – procedee și rețete simple. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-nutritie-fierbem-coacem', titlu: 'Fierbem, coacem, prăjim: procedee și rețete simple', icon: '🍲', clasa: 1, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-nutritionala-fierbem-coacem-prajim'] };
export const CAPITOLE = ['Pornim', 'Fierbem', 'Coacem și prăjim', 'Rețete simple', 'Regula'];

const PROCEDEE = rand([['fierb', '🍲', 'fierbem: în apă'], ['coc', '🥧', 'coacem: în cuptor'], ['praj', '🍳', 'prăjim: în tigaie']], 150, { m: 90 });
const OUA = rand([['posat', '🥚', 'ou poșat'], ['omleta', '🍳', 'omletă'], ['pane', '🟠', 'ouă pane']], 160, { m: 90 });
const LEGUMINOASE = rand([['hummus', '🥣', 'hummus'], ['salata', '🥗', 'salată de năut'], ['chiftele', '🧆', 'chiftele de linte']], 160, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm cum se gătește mâncarea: o fierbem, o coacem sau o prăjim.', s: { obiecte: PROCEDEE } },
  { c: 'C', poza: 'gandeste', t: 'Și eu pot găti?' },
  { c: 'B', poza: 'bucuros', t: 'Poți ajuta, cu un adult lângă tine! Focul, aragazul și cuptorul le folosesc doar adulții. Tu poți spăla legumele și amesteca în bol.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'A fierbe înseamnă a găti mâncarea în apă care clocotește. Așa gătim pastele, orezul, ouăle și supa.', s: { obiecte: cu(PROCEDEE, 'fierb', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Oul poșat este un ou spart cu grijă în apă fierbinte. Albușul se încheagă în jurul gălbenușului.', s: { obiecte: cu(OUA, 'posat', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Leguminoasele uscate, cum sunt năutul, fasolea și lintea, se fierb mult, până devin moi.', s: { obiecte: rand([['naut', '🫘', 'năut'], ['oala', '🍲', 'fierbe mult'], ['linte', '🟠', 'linte']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'În ce gătim mâncarea când o fierbem?', var: ['în apă care clocotește', 'în cuptor, fără apă', 'în frigider'], corect: 'în apă care clocotește', bine: 'Bravo! Fierbem în apă fierbinte.', rau: 'A fierbe înseamnă a găti în apă care clocotește.' }, s: { obiecte: PROCEDEE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'A coace înseamnă a găti în cuptor, la căldură. Așa se fac pâinea, prăjiturile și legumele la cuptor.', s: { obiecte: [...cu(PROCEDEE, 'coc', { lumina: true }), { k: 'paine', e: '🍞', x: 312, y: 290, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'A prăji înseamnă a găti în tigaie, cu puțin ulei încins. Așa se face omleta: ouăle bătute se pun în tigaie.', s: { obiecte: [...cu(PROCEDEE, 'praj', { lumina: true }), { k: 'omleta', e: '🍳', l: 'omletă', x: 312, y: 290, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Ouăle pane sunt ouă fierte, date prin făină, ou bătut și pesmet, apoi prăjite. Uleiul încins poate sări, de aceea stăm departe de tigaie.', s: { obiecte: OUA } },
  { c: 'B', poza: 'arata', t: 'Mâncarea fiartă sau coaptă o mâncăm mai des. Prăjelile le mâncăm mai rar, pentru că au mult ulei.', s: { obiecte: [...cu(PROCEDEE, ['fierb', 'coc'], { lumina: true })] } },
  { c: 'B', q: { text: 'Cum se face omleta?', var: ['se prăjește în tigaie', 'se fierbe în supă', 'se îngheață'], corect: 'se prăjește în tigaie', bine: 'Corect! Omleta se face în tigaie.', rau: 'Omleta se face din ouă bătute, prăjite în tigaie.' }, s: { obiecte: OUA } },
  { c: 'B', q: { text: 'Unde coacem pâinea?', var: ['în cuptor', 'în apă', 'pe pervaz'], corect: 'în cuptor', bine: 'Bravo! Pâinea se coace în cuptor.', rau: 'A coace înseamnă a găti în cuptor. Acolo se face pâinea.' }, s: { obiecte: PROCEDEE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Unele rețete nu au nevoie de foc. Iaurtul cu fructe: pui iaurt într-un bol și adaugi fructe tăiate de un adult.', s: { obiecte: rand([['iaurt', '🍶', 'iaurt'], ['plus', '➕'], ['fructe', '🍓', 'fructe']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Brânza proaspătă cu legume: pui brânză în farfurie, alături de roșii, castraveți și ardei.', s: { obiecte: rand([['branza', '🧀', 'brânză'], ['rosie', '🍅', 'roșie'], ['castravete', '🥒', 'castravete']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Din leguminoase fierte se fac mâncăruri gustoase: hummus, adică năut fiert și pasat, salată de năut cu legume și chiftele de linte.', s: { obiecte: LEGUMINOASE } },
  { c: 'C', poza: 'bucuros', t: 'Am mâncat hummus pe pâine. E foarte bun!' },
  { c: 'B', q: { text: 'Din ce se face hummusul?', var: ['din năut fiert și pasat', 'din ciocolată', 'din pește prăjit'], corect: 'din năut fiert și pasat', bine: 'Perfect! Hummusul se face din năut.', rau: 'Hummusul se face din năut fiert, pasat foarte fin.' }, s: { obiecte: LEGUMINOASE } },
  { c: 'B', poza: 'arata', t: 'Activitate: acasă, pregătește împreună cu un adult un iaurt cu fructe. Tu speli fructele și amesteci, iar adultul le taie.', s: { obiecte: [{ k: 'bol', e: '🥣', x: 230, y: 160, m: 110 }, { k: 'fructe', e: '🍌', x: 420, y: 160, m: 100 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum gătim!', s: { obiecte: [], card: { titlu: '⭐ Cum gătim?', randuri: ['🍲 Fierbem – în apă care clocotește', '🥧 Coacem – în cuptor', '🍳 Prăjim – în tigaie, cu ulei: mai rar', '🧑 Focul și cuptorul – doar adulții'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Fierbem în apă, coacem în cuptor, prăjim în tigaie. Focul îl folosesc doar adulții.' });
  return [
    e('🍝 Pastele le gătim...', 'fierbându-le în apă', ['coapte pe pervaz', 'înghețate']),
    e('🍞 Pâinea se...', 'coace în cuptor', ['fierbe în supă', 'prăjește în frigider']),
    e('🍳 Omleta se...', 'prăjește în tigaie', ['coace pe gheață', 'fierbe în ceai']),
    e('🥚 Oul poșat se gătește în...', 'apă fierbinte', ['ulei mult', 'cuptor rece']),
    e('🥣 Hummusul se face din...', 'năut', ['mere', 'lapte']),
    e('🧆 Chiftelele de linte se fac din...', 'linte fiartă', ['zahăr', 'pește crud']),
    e('🍶 Iaurtul cu fructe are nevoie de foc?', 'nu', ['da, de mult foc', 'da, de cuptor']),
    e('🔥 Cine folosește aragazul?', 'un adult', ['un copil, singur', 'pisica']),
    e('Prăjelile le mâncăm...', 'mai rar', ['la fiecare masă', 'în loc de apă']),
  ];
}
