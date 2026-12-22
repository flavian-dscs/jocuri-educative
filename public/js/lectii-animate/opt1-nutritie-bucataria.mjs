// Educație nutrițională (opțional), clasa I: Bucătăria – aparate, ustensile, vase și curățenia lor. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-nutritie-bucataria', titlu: 'Bucătăria: aparate, ustensile, vase și curățenia lor', icon: '🍳', clasa: 1, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-nutritionala-bucataria-curata'] };
export const CAPITOLE = ['Pornim', 'Aparatele', 'Ustensile și vase', 'Curățenia', 'Regula'];

const APARATE = [
  { k: 'fierbator', e: '🫖', l: 'fierbător, ceainic', x: 110, y: 110, m: 70 },
  { k: 'cafea', e: '☕', l: 'filtru de cafea', x: 312, y: 110, m: 70 },
  { k: 'storcator', e: '🍊', l: 'storcător', x: 514, y: 110, m: 70 },
  { k: 'friteuza', e: '🍟', l: 'friteuză', x: 200, y: 260, m: 70 },
  { k: 'grill', e: '🔥', l: 'grill', x: 424, y: 260, m: 70 },
];
const USTENSILE = rand([['lingura', '🥄', 'lingură'], ['polonic', '🥣', 'polonic'], ['tel', '🌀', 'tel'], ['tocator', '🪵', 'tocător']], 110, { m: 70 });
const VASE = rand([['oala', '🍲', 'oală'], ['tigaie', '🍳', 'tigaie'], ['farfurie', '🍽️', 'farfurie'], ['cana', '☕', 'cană']], 260, { m: 70 });
const CURAT = rand([['detergent', '🧴', 'detergent'], ['burete', '🧽', 'burete'], ['prosop', '🧻', 'prosop curat']], 150, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi intrăm în bucătărie și cunoaștem obiectele de acolo: aparatele, ustensilele și vasele.', s: { obiecte: [{ k: 'buc', e: '🧑‍🍳', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Bucătăria e locul meu preferat! Acolo miroase mereu frumos.' },
  { c: 'B', poza: 'arata', t: 'E un loc minunat, dar și un loc unde trebuie să fim atenți. Hai să vedem de ce.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'În bucătărie sunt aparate electrice. Fierbătorul și ceainicul încălzesc apa. Filtrul de cafea face cafea pentru adulți. Storcătorul scoate sucul din fructe.', s: { obiecte: cu(APARATE, ['fierbator', 'cafea', 'storcator'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Friteuza prăjește în ulei încins, iar grillul frige carnea și legumele. Ele se încălzesc foarte tare.', s: { obiecte: cu(APARATE, ['friteuza', 'grill'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Regula cea mai importantă: aparatele le pornește și le folosește un adult. Tu poți ajuta doar cu un adult lângă tine.', s: { obiecte: [...APARATE, { k: 'adult', box: true, w: '🧑 doar cu un adult', bg: '#ffebee', c: '#c62828', x: 312, y: 190, m: 26 }] } },
  { c: 'B', poza: 'arata', t: 'Nu atingem aparatele fierbinți. Nu băgăm degetele în storcător. Și nu atingem prizele și cablurile, mai ales cu mâinile ude.', s: { obiecte: rand([['cald', '🔥', 'fierbinte'], ['priza', '🔌', 'priză'], ['ud', '💦', 'mâini ude']], 160, { m: 90, tai: true }) } },
  { c: 'B', q: { text: 'Cine pornește friteuza?', var: ['un adult', 'eu, singur', 'pisica'], corect: 'un adult', bine: 'Bravo! Aparatele fierbinți le folosește un adult.', rau: 'Friteuza se încălzește foarte tare. O pornește și o folosește doar un adult.' }, s: { obiecte: cu(APARATE, 'friteuza', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ustensilele sunt uneltele bucătarului: lingura de lemn amestecă, polonicul ia supa, telul bate ouăle, iar pe tocător tăiem.', s: { obiecte: [...USTENSILE, ...VASE] } },
  { c: 'B', poza: 'arata', t: 'Vasele sunt oala și tigaia, în care gătim. Vesela înseamnă farfuriile, cănile și paharele, din care mâncăm și bem.', s: { obiecte: cu([...USTENSILE, ...VASE], ['oala', 'tigaie', 'farfurie', 'cana'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Tacâmurile sunt lingura, furculița și cuțitul. Cuțitele ascuțite le folosesc doar adulții.', s: { obiecte: rand([['lin', '🥄', 'lingură'], ['furc', '🍴', 'furculiță'], ['cutit', '🔪', 'cuțit: doar adulții']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Cu ce luăm supa din oală?', var: ['cu polonicul', 'cu telul', 'cu tocătorul'], corect: 'cu polonicul', bine: 'Corect! Polonicul e ca o lingură mare și adâncă.', rau: 'Supa o luăm cu polonicul. Telul bate ouăle, iar pe tocător tăiem.' }, s: { obiecte: USTENSILE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'După masă, vasele se spală. Avem nevoie de detergent de vase, de un burete și de apă caldă.', s: { obiecte: CURAT } },
  { c: 'B', poza: 'arata', t: 'Mai întâi ștergem resturile de mâncare. Apoi spălăm cu buretele și detergentul și clătim bine cu apă.', s: { obiecte: cu(CURAT, ['detergent', 'burete'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Tacâmurile le spălăm unul câte unul, apoi le ștergem cu un prosop curat, doar pentru vase.', s: { obiecte: [...cu(CURAT, 'prosop', { lumina: true }), { k: 'tacamuri', e: '🍴', x: 312, y: 290, m: 70 }] } },
  { c: 'C', poza: 'gandeste', t: 'Detergentul miroase a lămâie. Se poate gusta?' },
  { c: 'B', poza: 'arata', t: 'Nu! Detergenții nu se gustă și nu se pun lângă mâncare. Ei stau într-un loc separat, pe care îl știu adulții.', s: { obiecte: [{ k: 'det', e: '🧴', x: 312, y: 160, m: 130, tai: true }] } },
  { c: 'B', q: { text: 'Cu ce ștergem tacâmurile spălate?', var: ['cu un prosop curat pentru vase', 'cu tricoul', 'cu perdeaua'], corect: 'cu un prosop curat pentru vase', bine: 'Perfect! Prosopul de vase e curat și uscat.', rau: 'Tacâmurile le ștergem cu un prosop curat, doar pentru vase.' }, s: { obiecte: CURAT } },
  { c: 'B', q: { text: 'Se poate gusta detergentul de vase?', var: ['nu, niciodată', 'da, puțin'], corect: 'nu, niciodată', bine: 'Bravo! Detergentul e doar pentru spălat.', rau: 'Detergentul nu se gustă niciodată. E doar pentru spălat vasele.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: după masă, ajută un adult. Adultul spală lingurițele și furculițele, iar tu le ștergi cu prosopul și le pui la locul lor.', s: { obiecte: rand([['furc', '🍴', 'șterg'], ['sertar', '🗄️', 'pun la loc']], 160, { m: 100 }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile bucătăriei!', s: { obiecte: [], card: { titlu: '⭐ În bucătărie', randuri: ['🔌 Aparatele le folosește un adult', '🔥 Nu ating ce e fierbinte', '🧽 Vasele: spălate și clătite bine', '🧴 Detergentul nu se gustă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Aparatele le folosește un adult. Vasele se spală cu burete și detergent, se clătesc și se șterg cu un prosop curat.' });
  return [
    e('🫖 Fierbătorul încălzește...', 'apa', ['pantofii', 'perna']),
    e('🍊 Storcătorul scoate...', 'sucul din fructe', ['apa din pâine', 'culoarea din flori']),
    e('🔌 Prizele le atingem...', 'deloc', ['cu mâinile ude', 'cu o furculiță']),
    e('🔪 Cuțitul ascuțit îl folosește...', 'un adult', ['un copil singur', 'nimeni, niciodată']),
    e('🍳 În tigaie...', 'gătim', ['dormim', 'ne spălăm pe mâini']),
    e('🍽️ Farfuriile și cănile se numesc...', 'veselă', ['ustensile de grădină', 'jucării']),
    e('🧽 Cu ce spălăm vasele?', 'cu burete și detergent', ['cu nisip', 'cu suc']),
    e('🍴 După spălare, tacâmurile...', 'se șterg cu prosopul', ['se aruncă', 'se pun ude în sertar']),
    e('🧴 Detergentul se păstrează...', 'departe de mâncare', ['lângă pâine', 'în frigider, lângă lapte']),
  ];
}
