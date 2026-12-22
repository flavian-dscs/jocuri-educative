// Educație pentru sănătate (opțional), clasa I: Dinți curați, dinți sănătoși – igiena gurii. Profesor: Trusi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-dintii', titlu: 'Dinți curați, dinți sănătoși: igiena gurii', icon: '🦷', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-dintii'] };
export const CAPITOLE = ['Pornim', 'Periajul', 'Dulciurile și dinții', 'La dentist', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 26) => ({ k, w, box: true, bg, m, x, y });
const r = (items, m = 80) => ({ obiecte: rand(items, 160, { m }) });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Zâmbește! Azi învățăm cum să avem dinți curați și sănătoși.', s: r([['z', '😁', '']], 140) },
  { c: 'C', poza: 'gandeste', t: 'Eu mă spăl pe dinți, dar seara mai uit. E grav?' },
  { c: 'B', poza: 'arata', t: 'Pe dinți rămân resturi mici de mâncare. Microbii din gură se hrănesc cu ele și, încet-încet, pot face o gaură în dinte. Gaura aceasta se numește carie.', s: r([['d', '🦷', 'dinte'], ['m', '🦠', 'microbi']], 110) },
  { c: 'B', q: { text: 'Ce este o carie?', var: ['o gaură în dinte, făcută de microbi', 'un dinte nou', 'o periuță'], corect: 'o gaură în dinte, făcută de microbi', bine: 'Bravo! Periajul ne apără de carii.', rau: 'Caria este o gaură în dinte. O fac microbii care se hrănesc cu resturile de mâncare.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să nu apară carii, ne spălăm pe dinți de două ori pe zi: dimineața și seara, înainte de culcare.', s: { obiecte: [et('dim', '☀️ dimineața', 200, 160, '#fde68a', 32), et('sea', '🌙 seara', 424, 160, '#bfdbfe', 32)] } },
  { c: 'B', poza: 'arata', t: 'Pe periuță punem pastă de dinți cât un bob de mazăre. Pasta nu se înghite: la final o scuipăm și clătim gura.', s: r([['p', '🪥', 'periuța'], ['b', '🟢', 'cât un bob de mazăre']], 100) },
  { c: 'B', poza: 'arata', t: 'Periem ușor fiecare dinte: pe față, pe spate și pe partea cu care mestecăm. Nu uităm nici limba!', s: r([['f', '🦷', 'față'], ['s', '🦷', 'spate'], ['m', '🦷', 'unde mestecăm'], ['l', '👅', 'limba']], 70) },
  { c: 'B', poza: 'arata', t: 'Ne spălăm pe dinți cam două minute. Ca să nu te grăbești, poți fredona un cântec în gând.', s: { obiecte: [{ k: 'ceas', e: '⏱️', x: 312, y: 130, m: 110 }, et('min', '2 minute', 312, 280, '#bbf7d0', 32)] } },
  { c: 'B', q: { text: 'Când ne spălăm pe dinți?', var: ['dimineața și seara', 'o dată pe săptămână', 'doar când ne amintim'], corect: 'dimineața și seara', bine: 'Corect! De două ori pe zi, dimineața și seara.', rau: 'Ne spălăm pe dinți în fiecare zi, de două ori: dimineața și seara.' }, s: { obiecte: [et('dim', '☀️ dimineața', 200, 160, '#fde68a', 32), et('sea', '🌙 seara', 424, 160, '#bfdbfe', 32)] } },
  { c: 'B', q: { text: 'Câtă pastă punem pe periuță?', var: ['cât un bob de mazăre', 'tot tubul', 'cât o nucă'], corect: 'cât un bob de mazăre', bine: 'Perfect! Puțină pastă este destulă.', rau: 'Ajunge puțină pastă, cât un bob de mazăre.' }, s: r([['p', '🪥', '']], 110) },
  { c: 'B', poza: 'arata', t: 'Periuța este doar a ta. După folosire, o clătești. Când perii ei s-au îndoit, roagă un adult să-ți ia una nouă.', s: r([['p', '🪥', 'doar a mea'], ['n', '✨', 'una nouă, la timp']], 100) },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și bomboanele strică dinții?' },
  { c: 'B', poza: 'arata', t: 'Dulciurile lipicioase și sucurile dulci rămân pe dinți, iar microbii le iubesc! De aceea, dulciurile le mâncăm rar și puțin, de obicei după masă.', s: r([['b', '🍬', 'rar'], ['s', '🥤', 'rar'], ['m', '🦠', '']], 90) },
  { c: 'B', poza: 'arata', t: 'După ce mâncăm, putem clăti gura cu apă. Fructele, legumele crude și apa sunt prietenii dinților.', s: r([['m', '🍎', 'fructe'], ['c', '🥕', 'legume crude'], ['a', '💧', 'apă']], 90) },
  { c: 'B', q: { text: 'Ce este bine pentru dinți?', var: ['apa și morcovul crud', 'bomboanele lipicioase', 'sucul dulce toată ziua'], corect: 'apa și morcovul crud', bine: 'Bravo! Apa și legumele crude sunt prietenii dinților.', rau: 'Dulciurile lipicioase și sucurile hrănesc microbii. Pentru dinți sunt bune apa și legumele crude.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mergem la dentist pentru control, cu un adult, chiar dacă nu ne doare nimic. Dentistul este medicul dinților. El ne verifică dinții și ne arată cum să-i periem.', s: r([['doc', '👩‍⚕️', 'dentistul'], ['d', '🦷', 'control']], 110) },
  { c: 'B', poza: 'arata', t: 'Dacă te doare un dinte, spui unui adult. Dentistul știe să te ajute, iar tu poți sta liniștit.' },
  { c: 'C', poza: 'bucuros', t: 'Data trecută, dentistul m-a lăudat pentru dinții curați!' },
  { c: 'B', q: { text: 'Când mergem la dentist?', var: ['la control, chiar dacă nu ne doare', 'niciodată', 'doar când pierdem periuța'], corect: 'la control, chiar dacă nu ne doare', bine: 'Corect! La control, dentistul vede din timp dacă dinții au nevoie de ajutor.', rau: 'Mergem la dentist și pentru control, chiar dacă nu ne doare nimic.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: în seara asta, spală-te pe dinți în fața oglinzii, cât timp un adult fredonează un cântec. Verifică: ai periat toți dinții, și pe față, și pe spate?', s: r([['o', '🪞', 'oglinda'], ['p', '🪥', ''], ['c', '🎵', 'un cântec']], 90) },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ai grijă de dinții tăi!', s: { obiecte: [], card: { titlu: '⭐ Dinți sănătoși', randuri: ['Dimineața și seara, cam 2 minute', 'Pastă cât un bob de mazăre', 'Dulciuri rar, apă des', 'La dentist pentru control'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Ne spălăm pe dinți dimineața și seara, mâncăm dulciuri rar și mergem la dentist pentru control.' });
  return [
    e('🪥 Ne spălăm pe dinți...', 'dimineața și seara', ['doar duminica', 'o dată pe lună']),
    e('O carie este...', 'o gaură în dinte', ['un dinte nou', 'o pastă de dinți']),
    e('Pasta de dinți...', 'o scuipăm', ['o înghițim', 'o mâncăm']),
    e('🍬 Dulciurile lipicioase...', 'strică dinții', ['curăță dinții', 'întăresc dinții']),
    e('După masă, putem clăti gura cu...', 'apă', ['suc dulce', 'sirop']),
    e('Periuța de dinți o folosim...', 'doar noi', ['cu colegii', 'cu toată familia']),
    e('Periem dinții...', 'pe toate părțile', ['doar pe față', 'doar pe cei din față']),
    e('👩‍⚕️ Dentistul este medicul...', 'dinților', ['ochilor', 'urechilor']),
    e('Spălatul pe dinți durează cam...', 'două minute', ['două secunde', 'două ore']),
  ];
}
