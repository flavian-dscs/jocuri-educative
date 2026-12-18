// Dezvoltare personală, clasa I: Reguli de igienă acasă și la școală (dinți, baie, haine, obiecte personale, strănutul, clasa curată). Profesor: Inimi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-dp-igiena-acasa-scoala', titlu: 'Curat acasă și la școală', icon: '🪥', clasa: 1, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-dezvoltare-igiena-acasa-scoala'] };
export const CAPITOLE = ['Pornim', 'Acasă', 'La școală', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi vorbim despre curățenie: cum avem grijă de corpul nostru acasă și la școală.', s: { obiecte: rand([['casa', '🏠', 'acasă'], ['scoala', '🏫', 'la școală']], 160, { m: 120 }) } },
  { c: 'C', poza: 'bucuros', t: 'Știu deja să mă spăl pe mâini cu săpun!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Azi aflăm și alte reguli, ca să rămânem sănătoși și să ne simțim bine în pielea noastră.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Acasă, ne spălăm pe dinți dimineața și seara, câte două minute. Seara facem baie sau duș.', s: { obiecte: rand([['dim', '🌅', 'dimineața'], ['dinti', '🪥', 'dinții'], ['seara', '🌙', 'seara'], ['dus', '🚿', 'duș']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Ne schimbăm hainele murdare cu haine curate, ne pieptănăm și ne tăiem unghiile cu ajutorul unui adult.', s: { obiecte: rand([['haine', '👕', 'haine curate'], ['par', '💇', 'păr pieptănat'], ['unghii', '✂️', 'unghii scurte']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'De câte ori pe zi ne spălăm pe dinți?', var: ['de două ori', 'o dată pe săptămână', 'niciodată'], corect: 'de două ori', bine: 'Corect! Dimineața și seara.', rau: 'Ne spălăm pe dinți de două ori pe zi: dimineața și seara.' }, s: { obiecte: [{ k: 'dinti', e: '🪥', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să folosesc periuța fratelui meu, dacă a mea e udă?' },
  { c: 'B', poza: 'arata', t: 'Nu. Periuța de dinți, prosopul și pieptenele sunt obiecte personale. Fiecare le folosește doar pe ale lui, ca să nu treacă microbii de la unul la altul.', s: { obiecte: [{ k: 'dinti', e: '🪥', x: 312, y: 130, m: 110 }, { k: 'w', w: 'Obiecte personale: doar ale mele', box: true, m: 28, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Care obiect îl folosește o singură persoană?', var: ['periuța de dinți', 'mingea', 'cartea din bibliotecă'], corect: 'periuța de dinți', bine: 'Bravo! Periuța de dinți e un obiect personal.', rau: 'Periuța de dinți e personală. Mingea și cărțile le putem împărți.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La școală, ne spălăm pe mâini înainte de gustare și după ce mergem la toaletă. Frecăm cu săpun cât cântăm de două ori La mulți ani.', s: { obiecte: rand([['sapun', '🧼', 'spăl mâinile'], ['sag', '→'], ['gustare', '🍎', 'apoi mănânc']], 150, { m: 96 }) } },
  { c: 'B', q: { text: 'Când ne spălăm pe mâini la școală?', var: ['înainte de gustare', 'doar vinerea', 'niciodată'], corect: 'înainte de gustare', bine: 'Da! Și după toaletă, desigur.', rau: 'Ne spălăm pe mâini înainte de gustare și după toaletă.' } },
  { c: 'B', poza: 'arata', t: 'Când strănutăm sau tușim, punem un șervețel sau cotul la gură. Apoi aruncăm șervețelul la coș și ne spălăm pe mâini.', s: { obiecte: rand([['sternut', '🤧', 'strănut'], ['cot', '💪', 'în cot'], ['cos', '🗑️', 'la coș']], 150, { m: 96 }) } },
  { c: 'B', q: { text: 'Ai nevoie să strănuți. Ce faci?', var: ['strănut în cot', 'strănut spre coleg', 'strănut în palmă'], corect: 'strănut în cot', bine: 'Perfect! Așa îi ferești pe colegi de microbi.', rau: 'Strănutăm în cot sau în șervețel, ca microbii să nu ajungă la alții.' } },
  { c: 'B', poza: 'arata', t: 'Și clasa are nevoie de curățenie. Ținem banca în ordine, aruncăm hârtiile la coș și deschidem fereastra în pauză, ca să intre aer curat.', s: { obiecte: rand([['banca', '📚', 'banca în ordine'], ['cos', '🗑️', 'hârtiile la coș'], ['fereastra', '🪟', 'aer curat']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Atunci azi deschid eu fereastra în pauză!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: un corp curat și o clasă curată ne feresc de boli. Și dacă nu te simți bine, spune-i unui adult.', s: { obiecte: [], card: { titlu: '⭐ Curat acasă și la școală', randuri: ['🪥 Dinții: dimineața și seara', '🧼 Mâinile: înainte de masă, după toaletă', '🤧 Strănut în cot sau în șervețel'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Dinții de două ori pe zi, mâinile înainte de masă și după toaletă, strănutul în cot. Periuța și prosopul sunt doar ale noastre.' });
  return [
    e('🪥 Când ne spălăm pe dinți?', 'Când ne spălăm pe dinți?', 'dimineața și seara', ['doar la prânz', 'o dată pe lună']),
    e('Prosopul meu îl folosesc...', null, 'doar eu', ['toată clasa', 'oricine vrea']),
    e('🤧 Tușești în clasă. Pui la gură...', 'Tușești în clasă. Ce pui la gură?', 'cotul', ['caietul', 'nimic']),
    e('După toaletă...', null, 'mă spăl pe mâini', ['mănânc imediat', 'mă joc cu mingea']),
    e('Hârtiile de pe jos le punem...', null, 'la coș', ['sub bancă', 'în ghiozdan']),
    e('🪟 De ce deschidem fereastra în pauză?', 'De ce deschidem fereastra în pauză?', 'să intre aer curat', ['să intre ploaia', 'să plece colegii']),
  ];
}
