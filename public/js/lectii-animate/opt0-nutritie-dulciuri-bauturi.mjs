// Educație nutrițională (opțional), clasa pregătitoare: Dulciurile și băuturile. Profesor: Labo.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-nutritie-dulciuri-bauturi', titlu: 'Dulciurile și băuturile', icon: '🍯', clasa: 0, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-educatie-nutritionala-dulciuri-si-bauturi'] };
export const CAPITOLE = ['Pornim', 'Dulciurile', 'Băuturile', 'Apa', 'Regula'];

const DULCIURI = rand([['prajitura', '🍰', 'prăjitură'], ['biscuit', '🍪', 'biscuiți'], ['bomboana', '🍬', 'bomboane'], ['inghetata', '🍦', 'înghețată']], 150, { m: 80 });
const BAUTURI = rand([['apa', '💧', 'apă'], ['ceai', '🍵', 'ceai'], ['suc', '🍊', 'suc stors']], 150, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre dulciuri și despre băuturi.' },
  { c: 'C', poza: 'bucuros', t: 'Mie îmi place mult înghețata!' },
  { c: 'B', poza: 'bucuros', t: 'Și mie! Dulciurile sunt gustoase. Hai să le cunoaștem.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Zahărul poate fi alb sau brun. Și mierea este dulce.', s: { obiecte: [{ k: 'alb', box: true, w: 'zahăr alb', bg: '#ffffff', c: '#333', x: 156, y: 150, m: 28 }, { k: 'brun', box: true, w: 'zahăr brun', bg: '#a1887f', c: '#fff', x: 312, y: 150, m: 28 }, { k: 'miere', e: '🍯', l: 'miere', x: 468, y: 150, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Cu zahăr se fac prăjituri, biscuiți, bomboane și înghețată.', s: { obiecte: DULCIURI } },
  { c: 'B', poza: 'arata', t: 'Dulciurile le mâncăm puțin și mai rar. După masă, nu în locul mesei.', s: { obiecte: [{ k: 'masa', e: '🍽️', l: 'întâi masa', x: 200, y: 150, m: 90 }, { k: 'prajitura', e: '🍰', l: 'apoi puțin dulce', x: 424, y: 150, m: 70 }] } },
  { c: 'B', q: { text: 'Când mâncăm un dulce?', var: ['puțin, după masă', 'în locul mesei', 'toată ziua'], corect: 'puțin, după masă', bine: 'Bravo! Un dulce mic, după masă.', rau: 'Dulciurile le mâncăm puțin, după masă, nu în locul ei.' }, s: { obiecte: [{ k: 'bomboana', e: '🍬', x: 312, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'După dulciuri ne spălăm pe dinți. Zahărul nu le face bine dinților.', s: { obiecte: rand([['periuta', '🪥', 'periuța'], ['dinte', '🦷', 'dinți curați']], 150, { m: 100 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ce bem? Apă, ceai sau suc natural, stors din fructe.', s: { obiecte: BAUTURI } },
  { c: 'B', poza: 'arata', t: 'Băuturile carbogazoase, cu bule, și sucurile îndulcite au mult zahăr. Le bem rar.', s: { obiecte: [{ k: 'cola', e: '🥤', l: 'mult zahăr', x: 312, y: 150, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar apa minerală are bule!' },
  { c: 'B', poza: 'arata', t: 'Da, dar ea nu are zahăr. Apa poate fi plată sau minerală.', s: { obiecte: [{ k: 'plata', box: true, w: '💧 apă plată', bg: '#e3f2fd', c: '#1565c0', x: 200, y: 150, m: 28 }, { k: 'minerala', box: true, w: '🫧 apă minerală', bg: '#e3f2fd', c: '#1565c0', x: 424, y: 150, m: 28 }] } },
  { c: 'B', q: { text: 'Care băutură are mult zahăr?', var: ['sucul îndulcit', 'apa plată', 'apa minerală'], corect: 'sucul îndulcit', bine: 'Corect! Sucul îndulcit are mult zahăr.', rau: 'Sucurile îndulcite au mult zahăr. Apa nu are deloc.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când ți-e sete, cea mai bună alegere este apa.', s: { obiecte: [{ k: 'apa', e: '💧', x: 312, y: 150, m: 130, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'Acasă, cu un adult, pune în apă o felie de lămâie sau de măr. Apa are gust, fără zahăr!', s: { obiecte: rand([['apa', '💧', 'apă'], ['lamaie', '🍋', 'lămâie'], ['mar', '🍎', 'măr']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ți-e sete după joacă. Ce bei?', var: ['apă', 'suc cu bule', 'sirop'], corect: 'apă', bine: 'Bravo! Apa ne potolește setea.', rau: 'Când ne e sete, cea mai bună este apa.' }, s: { obiecte: [{ k: 'minge', e: '⚽', x: 312, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Ce facem după ce mâncăm dulciuri?', var: ['ne spălăm pe dinți', 'mai mâncăm unul', 'ne culcăm imediat'], corect: 'ne spălăm pe dinți', bine: 'Corect! Dinții rămân curați și sănătoși.', rau: 'După dulciuri ne spălăm pe dinți.' }, s: { obiecte: [{ k: 'periuta', e: '🪥', x: 312, y: 150, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu beau apă, iar înghețata o mănânc uneori!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Dulciuri și băuturi', randuri: ['Dulciuri: puțin, după masă', 'Apoi mă spăl pe dinți', 'Sucuri îndulcite: rar', 'Când mi-e sete, beau apă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Dulciurile: puțin și rar. Când ți-e sete, apa e cea mai bună.' });
  return [
    e('🍯 Mierea este...', 'dulce', ['sărată', 'acră']),
    e('Care este un dulce?', 'bomboana', ['morcovul', 'brânza']),
    e('Când ți-e sete, cel mai bine bei...', 'apă', ['suc cu bule', 'sirop']),
    e('🥤 Sucul îndulcit are mult...', 'zahăr', ['lapte', 'pește']),
    e('Dulciurile le mâncăm...', 'puțin și rar', ['mereu', 'în locul mesei']),
    e('🍵 Ceaiul este...', 'o băutură', ['un dulce', 'o legumă']),
    e('Sucul natural se face din...', 'fructe stoarse', ['bule și zahăr', 'pâine']),
    e('După dulciuri, ne spălăm pe...', 'dinți', ['picioare', 'urechi']),
    e('Zahărul poate fi alb sau...', 'brun', ['verde', 'albastru']),
  ];
}
