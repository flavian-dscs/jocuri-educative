// Educație nutrițională (opțional), clasa pregătitoare: În bucătărie: obiecte, vase, veselă și tacâmuri. Profesor: Labo.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-nutritie-bucataria', titlu: 'În bucătărie: obiecte, vase, veselă și tacâmuri', icon: '🍳', clasa: 0, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-educatie-nutritionala-bucataria-si-obiectele-ei'] };
export const CAPITOLE = ['Pornim', 'Aparatele', 'Vase și ustensile', 'Vesela și tacâmurile', 'Regula'];

const cutie = (k, w, x, y = 150, bg = '#fff3e0') => ({ k, box: true, w, bg, c: '#4e342e', x, y, m: 28 });
const TACAMURI = rand([['lingura', '🥄', 'lingură'], ['furculita', '🍴', 'furculiță'], ['cutit', '🔪', 'cuțit']], 150, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi intrăm în bucătărie și cunoaștem obiectele ei.' },
  { c: 'C', poza: 'gandeste', t: 'Pot să gătesc și eu {singur}?' },
  { c: 'B', poza: 'arata', t: 'Nu {singur}, ci doar împreună cu un adult. Bucătăria are reguli de siguranță.', s: { obiecte: rand([['adult', '🧑', 'adult'], ['copil', '🧒', 'copil']], 150, { m: 100 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'La chiuvetă spălăm vasele și fructele. În frigider ținem mâncarea la rece.', s: { obiecte: [cutie('chiuveta', '🚰 chiuvetă', 200), cutie('frigider', '🧊 frigider', 424, 150, '#e3f2fd')] } },
  { c: 'B', poza: 'arata', t: 'Pe aragaz și în cuptor se gătește la foc. Ele se încing tare!', s: { obiecte: [cutie('aragaz', '🔥 aragaz', 200, 150, '#ffe0b2'), cutie('cuptor', '♨️ cuptor', 424, 150, '#ffe0b2')] } },
  { c: 'B', poza: 'arata', t: 'Mașina de spălat vase spală farfuriile în locul nostru.', s: { obiecte: [cutie('masina', '🍽️ 💦 mașina de spălat vase', 312, 150, '#e3f2fd')] } },
  { c: 'B', q: { text: 'Cine folosește aragazul și cuptorul?', var: ['doar un adult', 'copilul, singur', 'pisica'], corect: 'doar un adult', bine: 'Corect! Doar un adult folosește focul.', rau: 'Aragazul și cuptorul le folosește doar un adult.' }, s: { obiecte: [cutie('aragaz', '🔥 aragaz', 312, 150, '#ffe0b2')] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Supa se fierbe în oală. Ochiurile se fac în tigaie.', s: { obiecte: rand([['oala', '🍲', 'oală'], ['tigaie', '🍳', 'tigaie']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Pastele le scurgem în strecurătoare. Legumele le tăiem pe tocător.', s: { obiecte: [cutie('strecuratoare', 'strecurătoare', 200), cutie('tocator', '🪵 tocător', 424)] } },
  { c: 'B', poza: 'arata', t: 'Cu polonicul punem supa în farfurie. Cu telul și cu mixerul amestecăm.', s: { obiecte: randCuv([['polonic', 'polonic'], ['tel', 'tel'], ['mixer', 'mixer']], 150) } },
  { c: 'B', poza: 'arata', t: 'În ceaun, bunica face mămăligă.', s: { obiecte: [cutie('ceaun', 'ceaun', 312, 110), { k: 'mamaliga', box: true, w: 'mămăligă', bg: '#fdd835', c: '#4e342e', x: 312, y: 210, m: 28 }] } },
  { c: 'B', q: { text: 'În ce fierbem supa?', var: ['în oală', 'pe tocător', 'în pahar'], corect: 'în oală', bine: 'Bravo! Supa fierbe în oală.', rau: 'Supa se fierbe în oală, pe aragaz.' }, s: { obiecte: [{ k: 'oala', e: '🍲', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Vesela înseamnă farfurii, castroane și platouri.', s: { obiecte: [{ k: 'farfurie', e: '🍽️', l: 'farfurie', x: 156, y: 150, m: 90 }, { k: 'castron', e: '🥣', l: 'castron', x: 312, y: 150, m: 90 }, cutie('platou', 'platou', 468)] } },
  { c: 'B', poza: 'arata', t: 'Tacâmurile sunt lingura, furculița și cuțitul.', s: { obiecte: TACAMURI } },
  { c: 'B', q: { text: 'Cum se numesc farfuriile și castroanele, împreună?', var: ['vesela', 'tacâmurile', 'mobilierul'], corect: 'vesela', bine: 'Corect! Farfuriile și castroanele sunt vesela.', rau: 'Farfuriile, castroanele și platourile sunt vesela.' }, s: { obiecte: rand([['farfurie', '🍽️'], ['castron', '🥣']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Cuțitul este ascuțit. Îl folosim doar cu un adult lângă noi.', s: { obiecte: [{ k: 'cutit', e: '🔪', l: 'doar cu un adult', x: 312, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Cu ce mâncăm supa?', var: ['cu lingura', 'cu furculița', 'cu cuțitul'], corect: 'cu lingura', bine: 'Corect! Supa se mănâncă cu lingura.', rau: 'Supa o mâncăm cu lingura.' }, s: { obiecte: TACAMURI } },
  { c: 'B', poza: 'arata', t: 'Pentru servirea mesei avem masă și scaune. La masă stăm drepți și liniștiți.', s: { obiecte: [cutie('masa', 'masă', 230), { k: 'scaun', e: '🪑', l: 'scaun', x: 420, y: 150, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Acasă, ajută la masă: pune lângă fiecare farfurie o lingură și o furculiță.', s: { obiecte: rand([['furculita', '🍴'], ['farfurie', '🍽️'], ['lingura', '🥄']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu pun lingurile și furculițele!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ În bucătărie', randuri: ['Aragaz, cuptor, cuțit: doar cu un adult', 'Vase: oală, tigaie, tocător', 'Veselă: farfurii, castroane, platouri', 'Tacâmuri: lingură, furculiță, cuțit'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Vase: oală, tigaie. Veselă: farfurii, castroane. Tacâmuri: lingură, furculiță, cuțit.' });
  return [
    e('🍳 Ochiurile le facem în...', 'tigaie', ['strecurătoare', 'pahar']),
    e('Cu polonicul punem în farfurie...', 'supa', ['sarea', 'pâinea']),
    e('Pe tocător...', 'tăiem legumele', ['dormim', 'spălăm vasele']),
    e('🥄 Lingura este...', 'un tacâm', ['un vas', 'un aragaz']),
    e('Farfuriile și castroanele sunt...', 'vesela', ['tacâmurile', 'scaunele']),
    e('🔥 Aragazul îl folosește...', 'doar un adult', ['oricine', 'copilul, singur']),
    e('🧊 În frigider ținem...', 'mâncarea la rece', ['hainele', 'jucăriile']),
    e('Pastele le scurgem în...', 'strecurătoare', ['tigaie', 'farfurie']),
    e('În ceaun se face...', 'mămăligă', ['înghețată', 'salată']),
  ];
}
