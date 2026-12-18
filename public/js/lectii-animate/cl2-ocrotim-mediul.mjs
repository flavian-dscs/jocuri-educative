// Matematică și explorarea mediului, clasa a II-a: ocrotim mediile de viață – reguli în pădure, la picnic și cu focul; rezervații și plante ocrotite. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-ocrotim-mediul', titlu: 'Ocrotim natura: în pădure și la picnic', icon: '🏕️', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-ocrotim-mediul'] };
export const CAPITOLE = ['Pornim', 'În pădure', 'La picnic', 'Focul', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi pregătim o excursie în pădure și învățăm regulile prin care ocrotim natura.' },
  { c: 'C', poza: 'bucuros', t: 'Abia aștept! Iau rucsacul și o sticlă cu apă.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pădurea este casa multor viețuitoare. Noi suntem musafiri, așa că mergem doar pe potecile marcate și nu călcăm plantele.', s: { obiecte: rand([['p1', '🌲', 'copacii'], ['p2', '🦌', 'căprioara'], ['p3', '🦉', 'bufnița']], 150, { m: 90 }), creta: ['În pădure suntem musafiri.'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Nu strigăm și nu punem muzica tare, ca să nu speriem animalele. Așa putem asculta ciocănitoarea, cucul și susurul pârâului.', s: { obiecte: rand([['a1', '🤫', 'vorbim încet'], ['a2', '🐦', 'ascultăm păsările']], 150, { m: 100 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Nu rupem crengi și nu stricăm cuiburile. Dacă găsim un pui de animal singur, îl lăsăm în pace: mama lui este, de obicei, pe aproape.', s: { obiecte: rand([['r1', '🌿', 'nu rupem crengi'], ['r2', '🪺', 'nu stricăm cuiburi'], ['r3', '🦌', 'lăsăm puii în pace']], 150, { m: 84 }) } },
  { c: 'B', q: { text: 'Găsești în pădure un pui de căprioară singur. Ce faci?', var: ['îl las în pace', 'îl iau acasă', 'îl hrănesc cu pâine'], corect: 'îl las în pace', bine: 'Bravo! Mama lui se va întoarce după el.', rau: 'Puii de animale sălbatice nu se iau acasă. Îi lăsăm în pace, pentru că mama lor e pe aproape.' } },
  { c: 'B', poza: 'arata', t: 'Unele locuri sunt rezervații naturale. Acolo, plantele și animalele rare sunt ocrotite prin lege. Floarea de colț, care crește sus pe munte, este o plantă ocrotită.', s: { obiecte: [{ k: 'fc', e: '🌼', l: 'floarea de colț', x: 312, y: 150, m: 110 }], creta: ['rezervație naturală = loc ocrotit prin lege'], cretaY: 320 } },
  { c: 'B', q: { text: 'Ce facem când vedem o floare de colț?', var: ['o lăsăm să crească', 'o culegem', 'o călcăm'], corect: 'o lăsăm să crească', bine: 'Corect! Floarea de colț este ocrotită și nu se culege.', rau: 'Floarea de colț este o plantă ocrotită: o privim, dar nu o culegem.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La picnic ne bucurăm de natură. La plecare strângem tot gunoiul în saci și îl luăm cu noi, până la primul coș de gunoi.', s: { obiecte: rand([['k1', '🧺', 'picnicul'], ['k2', '🛍️', 'sacul cu gunoi'], ['k3', '🗑️', 'coșul']], 150, { m: 90 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Lăsăm locul la fel de curat cum l-am găsit, sau chiar mai curat. Nu aruncăm resturi în pârâu și nu spălăm vase în el, ca să nu murdărim apa.', s: { obiecte: [{ k: 'par', e: '🏞️', l: 'pârâul curat', x: 312, y: 150, m: 130 }], creta: ['Lăsăm locul curat!'], cretaY: 320 } },
  { c: 'B', q: { text: 'Ce faci cu gunoiul la sfârșitul picnicului?', var: ['îl iau cu mine', 'îl las sub un copac', 'îl arunc în pârâu'], corect: 'îl iau cu mine', bine: 'Bravo! Gunoiul pleacă odată cu noi.', rau: 'Gunoiul îl strângem și îl luăm cu noi, până la un coș.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Un foc lăsat nesupravegheat poate aprinde toată pădurea. Focul îl face doar un adult, numai în locurile amenajate pentru asta.', s: { obiecte: [{ k: 'foc', e: '🔥', x: 220, y: 150, m: 110 }, { k: 'adult', e: '🧑', l: 'doar un adult', x: 420, y: 150, m: 100 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'La plecare, adultul stinge focul complet, cu apă, până nu mai iese deloc fum. Nici sticlele nu le lăsăm în iarbă: razele Soarelui, trecând prin ele, pot aprinde iarba uscată.', s: { obiecte: rand([['f1', '🪣', 'stingem cu apă'], ['f2', '💨', 'fără fum'], ['f3', '🍾', 'nu lăsăm sticle']], 150, { m: 84 }) } },
  { c: 'B', q: { text: 'Cine aprinde focul la picnic?', var: ['doar un adult', 'copiii', 'oricine, oriunde'], corect: 'doar un adult', bine: 'Corect! Și numai într-un loc amenajat.', rau: 'Focul îl aprinde doar un adult, într-un loc amenajat, și îl stinge complet la plecare.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Merg pe potecă, vorbesc încet și iau gunoiul cu mine.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: în natură suntem musafiri și lăsăm totul curat, așa cum am găsit.', s: { obiecte: [], card: { titlu: '⭐ Ocrotim natura', randuri: ['Mergem pe poteci și vorbim încet.', 'Nu rupem plante ocrotite, nu luăm puii acasă.', 'Luăm gunoiul cu noi; focul îl face doar un adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'În natură suntem musafiri: păstrăm liniștea, nu stricăm nimic și luăm gunoiul cu noi.' });
  return [
    e('Pe unde mergem în pădure?', 'pe potecile marcate', ['prin straturile de flori', 'oriunde vrem']),
    e('Cum vorbim în pădure?', 'încet', ['strigând', 'cu muzica tare']),
    e('Ce este floarea de colț?', 'o plantă ocrotită', ['o buruiană', 'o plantă de grădină']),
    e('Ce facem cu gunoiul de la picnic?', 'îl luăm cu noi', ['îl îngropăm', 'îl lăsăm în iarbă']),
    e('Cum stingem focul la plecare?', 'complet, cu apă', ['îl lăsăm să ardă', 'doar puțin']),
    e('Ce este o rezervație naturală?', 'un loc ocrotit', ['un loc de joacă', 'un depozit de gunoi']),
  ];
}
