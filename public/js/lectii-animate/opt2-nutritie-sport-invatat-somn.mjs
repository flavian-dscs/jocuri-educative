// Educație nutrițională (opțional), clasa a II-a: Mâncarea pentru sport, pentru învățat și pentru somn. Profesor: Labo.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-nutritie-sport-invatat-somn', titlu: 'Mâncarea pentru sport, pentru învățat și pentru somn', icon: '⚽', clasa: 2, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-educatie-nutritionala-mancare-sport-invatat-somn'] };
export const CAPITOLE = ['Pornim', 'Pentru sport', 'Pentru învățat', 'Pentru somn', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const AJUTOARE = coloanaCuv([['carbo', '⚡ carbohidrați: 🍞 🍝 🍚 🥔 🍌'], ['prot', '💪 proteine: 🥚 🐟 🍗 🧀 🫘'], ['gras', '🥜 grăsimi sănătoase: nuci, semințe, 🫒']], 90, { bg: '#ffffff', c: '#333', m: 24 }, 90);
const MINTE = rand([['afine', '🫐', 'fructe de pădure'], ['citrice', '🍊', 'citrice'], ['verzi', '🥦', 'legume verzi']], 150, { m: 95 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm ce mâncăm când facem sport, când învățăm și înainte de somn.', s: { obiecte: rand([['s', '⚽'], ['i', '📚'], ['d', '🌙']], 160, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Contează ce mănânc înainte de fotbal?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Contează! Pentru mișcare, corpul are nevoie de trei ajutoare: carbohidrați, proteine și grăsimi sănătoase.', s: { obiecte: AJUTOARE } },
  { c: 'B', poza: 'arata', t: 'Carbohidrații ne dau energie. Îi găsim în pâine, paste, orez, cartofi și fructe.', s: { obiecte: cu(AJUTOARE, 'carbo', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Proteinele construiesc și refac mușchii. Le găsim în ouă, pește, carne, lactate și fasole.', s: { obiecte: cu(AJUTOARE, 'prot', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Grăsimile sănătoase sunt în nuci, semințe, pește și uleiul de măsline. Avem nevoie doar de puțin din ele.', s: { obiecte: cu(AJUTOARE, 'gras', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce ne dă energie pentru sport?', var: ['carbohidrații din pâine, paste și fructe', 'băuturile energizante', 'multe dulciuri'], corect: 'carbohidrații din pâine, paste și fructe', bine: 'Corect! Carbohidrații sunt combustibilul corpului.', rau: 'Energia bună pentru sport vine din carbohidrați: pâine, paste, orez, fructe.' }, s: { obiecte: AJUTOARE } },
  { c: 'B', poza: 'arata', t: 'Și nu uita: în timpul sportului bem apă, câte câteva înghițituri.', s: { obiecte: [{ k: 'apa', e: '💧', x: 230, y: 150, m: 100 }, { k: 'minge', e: '⚽', x: 420, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Ce construiește și reface mușchii?', var: ['proteinele', 'bomboanele', 'sucul carbogazos'], corect: 'proteinele', bine: 'Bravo! Proteinele din ouă, pește și fasole ajută mușchii.', rau: 'Mușchii sunt construiți și refăcuți de proteine.' }, s: { obiecte: AJUTOARE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pentru învățat, creierul are nevoie de vitamine. Le găsim în fructe de pădure, în citrice și în legumele verzi.', s: { obiecte: MINTE } },
  { c: 'B', poza: 'arata', t: 'Citricele sunt portocalele, mandarinele, lămâile și grepfrutul. Fructele de pădure sunt afinele, zmeura și murele.', s: { obiecte: cu(MINTE, ['afine', 'citrice'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și băuturile energizante? Ele nu ajută la învățat?' },
  { c: 'B', poza: 'arata', t: 'Nu! Băuturile energizante și sucurile carbogazoase cu cofeină nu sunt pentru copii. Ne fac agitați și ne strică somnul.', s: { obiecte: [et('en', '⚡ energizante – NU', 312, 120, '#fca5a5'), et('cola', '🥤 carbogazoase cu cofeină – NU', 312, 220, '#fca5a5')] } },
  { c: 'B', q: { text: 'Care gustare ajută la învățat?', var: ['afine și o portocală', 'o băutură energizantă', 'un suc carbogazos cu cofeină'], corect: 'afine și o portocală', bine: 'Perfect! Fructele au vitamine bune pentru creier.', rau: 'Băuturile cu cofeină nu sunt pentru copii. Afinele și portocalele au vitamine.' }, s: { obiecte: MINTE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și somnul are nevoie de o masă potrivită. Cina e bine să fie ușoară și să nu fie chiar înainte de culcare.', s: { obiecte: [{ k: 'luna', e: '🌙', x: 230, y: 150, m: 100 }, { k: 'farf', e: '🍽️', l: 'cină ușoară', x: 420, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'De exemplu: o supă de legume, o omletă sau un iaurt cu fructe. Seara nu bem băuturi cu cofeină.', s: { obiecte: rand([['supa', '🍲', 'supă de legume'], ['omleta', '🍳', 'omletă'], ['iaurt', '🥛', 'iaurt']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Dacă mâncăm mult și târziu, adormim mai greu. Iar un somn bun ne ajută a doua zi, și la joacă, și la ore.', s: { obiecte: [{ k: 'pat', e: '🛌', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Cum e bine să fie cina?', var: ['ușoară, nu chiar înainte de somn', 'foarte bogată, chiar în pat', 'doar din dulciuri'], corect: 'ușoară, nu chiar înainte de somn', bine: 'Corect! Așa dormim liniștit.', rau: 'Cina e bine să fie ușoară și să nu fie chiar înainte de culcare.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: alcătuiește-ți meniul pentru o zi cu sport. Ce mănânci la prânz, ce bei în timpul jocului și ce mănânci seara?', s: { obiecte: rand([['pranz', '☀️', 'prânz'], ['joc', '⚽', 'la joc'], ['seara', '🌙', 'seara']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu aleg paste cu brânză la prânz, apă la fotbal și supă de legume seara!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Mâncare pentru zi și noapte', randuri: ['Sport: carbohidrați, proteine, apă', 'Învățat: fructe de pădure, citrice, legume verzi', 'Fără energizante și cofeină', 'Seara: cină ușoară, nu chiar înainte de somn'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Carbohidrații dau energie, proteinele ajută mușchii, fructele au vitamine. Seara, cină ușoară.' });
  return [
    e('🍝 Pastele ne dau...', 'energie', ['somn', 'sete']),
    e('🥚 Ouăle au multe...', 'proteine', ['bule', 'cofeină']),
    e('🥜 Grăsimi sănătoase găsim în...', 'nuci', ['bomboane', 'suc carbogazos']),
    e('🍊 Portocala este un...', 'citric', ['fruct de pădure', 'lactat']),
    e('🫐 Afinele sunt...', 'fructe de pădure', ['citrice', 'cereale']),
    e('⚡ Băuturile energizante sunt...', 'nepotrivite pentru copii', ['bune la învățat', 'bune seara']),
    e('În timpul sportului bem...', 'apă', ['băuturi energizante', 'nimic']),
    e('🌙 Cina este bine să fie...', 'ușoară', ['foarte bogată', 'chiar înainte de somn']),
    e('Seara evităm băuturile cu...', 'cofeină', ['apă', 'lapte cald']),
  ];
}
