// Educație nutrițională (opțional), clasa I: Igiena la pregătirea mâncării, dinții și ambalajul verificat. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-nutritie-igiena-ambalaj', titlu: 'Igiena la pregătirea mâncării, dinții și ambalajul verificat', icon: '🧼', clasa: 1, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-nutritionala-igiena-si-ambalajul'] };
export const CAPITOLE = ['Pornim', 'Mâini curate', 'Dinți curați', 'Ambalajul', 'Regula'];

const PREGATIRE = rand([['maini', '🧼', 'mâini spălate'], ['par', '🎀', 'părul prins'], ['sort', '🥼', 'șorț curat']], 150, { m: 90 });
const DINTI = rand([['periuta', '🪥', 'periuță'], ['ata', '🧵', 'ață dentară'], ['apa', '🫙', 'apă de gură']], 150, { m: 90 });
const AMBALAJ = [
  { k: 'bun', e: '📦', l: 'întreg, închis', x: 170, y: 150, m: 110 },
  { k: 'rupt', e: '📦', l: 'rupt sau umflat', x: 454, y: 150, m: 110, tai: true },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm trei obiceiuri curate: când pregătim mâncarea, când ne spălăm pe dinți și când verificăm ambalajul.', s: { obiecte: rand([['m', '🧼', 'mâini'], ['d', '🦷', 'dinți'], ['a', '📦', 'ambalaj']], 160, { m: 110 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu o ajut pe bunica să facă clătite!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Foarte bine! Înainte să pregătești mâncarea, te speli pe mâini cu apă și săpun. Freci și palmele, și degetele, și sub unghii.', s: { obiecte: cu(PREGATIRE, 'maini', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Îți prinzi părul, ca să nu cadă în mâncare, și îți pui un șorț curat.', s: { obiecte: cu(PREGATIRE, ['par', 'sort'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Fructele și legumele le speli bine sub jet de apă. Iar dacă strănuți sau tușești, o faci în cot, departe de mâncare, apoi te speli iar pe mâini.', s: { obiecte: rand([['legume', '🥕', 'legume spălate'], ['cot', '💪', 'tușesc în cot']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'După ce atingi carne crudă sau ouă crude, te speli din nou pe mâini.', s: { obiecte: rand([['ou', '🥚', 'ou crud'], ['sapun', '🧼', 'mâini spălate']], 160, { m: 100 }) } },
  { c: 'B', q: { text: 'Ce faci înainte să pregătești mâncarea?', var: ['mă spăl pe mâini cu apă și săpun', 'mă joc cu pisica', 'nimic'], corect: 'mă spăl pe mâini cu apă și săpun', bine: 'Bravo! Mâinile curate țin microbii departe de mâncare.', rau: 'Înainte de orice, ne spălăm pe mâini cu apă și săpun.' }, s: { obiecte: PREGATIRE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'După masă, pe dinți rămân bucățele mici de mâncare. De aceea, ne spălăm pe dinți după fiecare masă.', s: { obiecte: [{ k: 'dinte', e: '🦷', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Periem dinții cu grijă, pe toate fețele, ca să strălucească.', s: { obiecte: cu(DINTI, 'periuta', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ața dentară scoate resturile dintre dinți. Apa de gură clătește gura, dar nu se înghite! Pe acestea le folosești doar cu ajutorul unui adult.', s: { obiecte: cu(DINTI, ['ata', 'apa'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă sunt la școală și nu am periuța?' },
  { c: 'B', poza: 'arata', t: 'Atunci îți clătești gura cu apă după gustare. Acasă te speli pe dinți ca de obicei.', s: { obiecte: [{ k: 'apa', e: '🚰', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Când ne spălăm pe dinți?', var: ['după fiecare masă', 'o dată pe lună', 'doar de sărbători'], corect: 'după fiecare masă', bine: 'Corect! Dinții curați sunt dinți sănătoși.', rau: 'Ne spălăm pe dinți după fiecare masă.' }, s: { obiecte: DINTI } },
  { c: 'B', q: { text: 'Ce facem cu apa de gură?', var: ['clătim gura și o scuipăm', 'o bem'], corect: 'clătim gura și o scuipăm', bine: 'Perfect! Apa de gură nu se înghite.', rau: 'Apa de gură nu se bea. Clătim gura și o scuipăm, cu un adult lângă noi.' }, s: { obiecte: cu(DINTI, 'apa', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mâncarea din magazin are un ambalaj: o cutie, o pungă sau un borcan. Înainte să o mâncăm, ne uităm la ambalaj.', s: { obiecte: rand([['cutie', '📦', 'cutie'], ['punga', '🛍️', 'pungă'], ['borcan', '🫙', 'borcan']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Un ambalaj bun e întreg și bine închis. Dacă e rupt, desfăcut, umflat sau lovit, ori dacă mâncarea are mucegai sau miros ciudat, nu o mâncăm.', s: { obiecte: AMBALAJ } },
  { c: 'B', poza: 'arata', t: 'Pe ambalaj scrie și până când se poate mânca. Îl rugăm pe un adult să verifice data.', s: { obiecte: [{ k: 'data', box: true, w: '📅 expiră la: 10.03', bg: '#fff', c: '#333', x: 312, y: 150, m: 30 }] } },
  { c: 'B', q: { text: 'Punga de biscuiți este ruptă. Ce faci?', var: ['nu mănânc și îi spun unui adult', 'mănânc repede', 'o ascund'], corect: 'nu mănânc și îi spun unui adult', bine: 'Bravo! Un ambalaj rupt poate lăsa microbii să intre.', rau: 'Dacă ambalajul e rupt, nu mâncăm și îi spunem unui adult.' }, s: { obiecte: AMBALAJ } },
  { c: 'B', poza: 'arata', t: 'Activitate: acasă, alege împreună cu un adult un produs din cămară. Verifică dacă ambalajul e întreg și închis și găsiți împreună data.', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 230, y: 160, m: 110 }, { k: 'cutie', e: '📦', x: 420, y: 160, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Devin detectivul ambalajelor!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei obiceiuri curate!', s: { obiecte: [], card: { titlu: '⭐ Obiceiuri curate', randuri: ['🧼 Mâini spălate înainte de gătit', '🪥 Dinți spălați după fiecare masă', '📦 Ambalaj rupt sau umflat? Nu mâncăm!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Mâini spălate înainte de gătit, dinți spălați după masă, ambalajul verificat înainte să mâncăm.' });
  return [
    e('🧼 Înainte de a găti, ne spălăm pe mâini cu...', 'apă și săpun', ['suc', 'nisip']),
    e('🎀 De ce ne prindem părul când gătim?', 'ca să nu cadă în mâncare', ['ca să fim mai înalți', 'ca să auzim mai bine']),
    e('🤧 Când strănuți, o faci...', 'în cot', ['în palmă, peste mâncare', 'în oală']),
    e('🪥 Ne spălăm pe dinți...', 'după fiecare masă', ['o dată pe săptămână', 'niciodată']),
    e('🧵 Ața dentară curăță...', 'între dinți', ['urechile', 'pantofii']),
    e('Apa de gură...', 'nu se înghite', ['se bea la masă', 'se pune în ceai']),
    e('📦 Ambalajul e umflat. Ce faci?', 'nu mănânc', ['mănânc tot', 'îl dau unui coleg']),
    e('📅 Cine verifică data de pe ambalaj?', 'un adult, împreună cu mine', ['nimeni', 'pisica']),
    e('🥚 După ce atingi un ou crud...', 'te speli pe mâini', ['îți ștergi mâinile de haine', 'îți bagi degetele în gură']),
  ];
}
