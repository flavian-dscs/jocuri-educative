// Educație nutrițională (opțional), clasa a II-a: Salate de fructe și de legume – ornare și așezare pe platou. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-nutritie-salate-platouri', titlu: 'Salate de fructe și de legume: ornare și așezare pe platou', icon: '🥗', clasa: 2, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-educatie-nutritionala-salate-si-platouri'] };
export const CAPITOLE = ['Pornim', 'Salata de fructe', 'Salata de legume', 'Ornăm și așezăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const FRUCTE = rand([['mar', '🍎', 'măr'], ['banana', '🍌', 'banană'], ['portocala', '🍊', 'portocală'], ['struguri', '🍇', 'struguri']], 150, { m: 85 });
const LEGUME = rand([['rosie', '🍅', 'roșii'], ['castravete', '🥒', 'castraveți'], ['ardei', '🫑', 'ardei'], ['ceapa', '🧅', 'ceapă verde']], 150, { m: 85 });
const PASII = rand([['spal', '🚰', '1. spălăm'], ['curat', '🍊', '2. curățăm'], ['tai', '🔪', '3. tăiem'], ['amestec', '🥄', '4. amestecăm']], 150, { m: 75 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi pregătim preparate reci: salate de fructe și de legume, așezate frumos pe platou.', s: { obiecte: rand([['sf', '🍓'], ['sl', '🥗']], 160, { m: 120 }) } },
  { c: 'C', poza: 'gandeste', t: 'Preparate reci? Adică nu le gătim pe foc?' },
  { c: 'B', poza: 'arata', t: 'Exact! Ele nu se fierb și nu se coc. Le spălăm, le curățăm, le tăiem și le amestecăm.', s: { obiecte: PASII } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru salata de fructe alegem fructe proaspete, de exemplu măr, banană, portocală și struguri.', s: { obiecte: FRUCTE } },
  { c: 'B', poza: 'arata', t: 'Întâi ne spălăm pe mâini și spălăm bine fructele. Apoi curățăm coaja fructelor care trebuie curățate, cum sunt banana și portocala.', s: { obiecte: cu(FRUCTE, ['banana', 'portocala'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Le tăiem în bucăți mici, cu un cuțit potrivit pentru copii, sau ne ajută un adult.', s: { obiecte: [{ k: 'tocator', e: '🔪', x: 230, y: 150, m: 90 }, { k: 'adult', e: '🧑', l: 'ne ajută un adult', x: 420, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Un sfat: câteva picături de suc de lămâie nu lasă mărul și banana să se înnegrească.', s: { obiecte: [{ k: 'lamaie', e: '🍋', x: 312, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Ce facem întâi cu fructele?', var: ['le spălăm', 'le tăiem direct', 'le punem nespălate pe platou'], corect: 'le spălăm', bine: 'Corect! Întâi spălăm mâinile și fructele.', rau: 'Primul pas este spălatul: mâinile și fructele.' }, s: { obiecte: PASII } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Salata de legume se poate face din roșii, castraveți, ardei și ceapă verde.', s: { obiecte: LEGUME } },
  { c: 'B', poza: 'arata', t: 'La sfârșit punem puțin ulei, puțină sare și verdețuri tocate, apoi amestecăm ușor.', s: { obiecte: rand([['ulei', '🫒', 'puțin ulei'], ['sare', '🧂', 'puțină sare'], ['verde', '🌿', 'verdețuri']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să adaug și puțină brânză?' },
  { c: 'B', poza: 'arata', t: 'Sigur! O salată de legume cu telemea este foarte gustoasă.', s: { obiecte: [{ k: 'salata', e: '🥗', x: 230, y: 150, m: 110 }, { k: 'branza', e: '🧀', l: 'telemea', x: 420, y: 150, m: 90 }] } },
  { c: 'B', q: { text: 'Care dintre acestea merge într-o salată de legume?', var: ['castraveții', 'bomboanele', 'biscuiții'], corect: 'castraveții', bine: 'Bravo! Castraveții sunt legume proaspete.', rau: 'Bomboanele și biscuiții nu sunt legume. Castraveții sunt.' }, s: { obiecte: LEGUME } },
  { cap: 3, c: 'B', poza: 'arata', t: 'A orna înseamnă a decora mâncarea, ca să arate frumos. Putem pune frunze de mentă, felii de lămâie sau fire de mărar.', s: { obiecte: rand([['menta', '🌿', 'mentă'], ['lamaie', '🍋', 'lămâie'], ['marar', '🌱', 'mărar']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Pe platou așezăm mâncarea cu grijă, pe culori: un rând roșu, unul verde, unul galben. Marginea platoului o lăsăm curată.', s: { obiecte: [et('r1', '🍓 🍓 🍓 🍓', 312, 100, '#ffffff', 40), et('r2', '🥝 🥝 🥝 🥝', 312, 180, '#ffffff', 40), et('r3', '🍌 🍌 🍌 🍌', 312, 260, '#ffffff', 40)] } },
  { c: 'B', poza: 'arata', t: 'Putem face și desene: un soare din felii de portocală sau o floare din felii de castravete.', s: { obiecte: rand([['soare', '🌞', 'soare din portocale'], ['floare', '🌼', 'floare din castraveți']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Ce înseamnă a orna un preparat?', var: ['a-l decora frumos', 'a-l arunca', 'a-l încălzi'], corect: 'a-l decora frumos', bine: 'Corect! Ornăm ca mâncarea să arate frumos.', rau: 'A orna înseamnă a decora, de exemplu cu frunze de mentă.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Cum așezăm mâncarea pe platou?', var: ['cu grijă, pe culori', 'totul grămadă', 'până pe marginea mesei'], corect: 'cu grijă, pe culori', bine: 'Perfect! Așa platoul arată frumos și îmbietor.', rau: 'Așezăm cu grijă, pe culori, și lăsăm marginea platoului curată.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: cu un adult, pregătește acasă o salată de fructe. Așaz-o pe un platou în formă de floare.', s: { obiecte: [{ k: 'platou', e: '🍽️', x: 312, y: 150, m: 140 }, { k: 'floare', e: '🌸', x: 312, y: 150, m: 60 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu fac petalele din banană, iar mijlocul din struguri!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte pașii micului bucătar!', s: { obiecte: [], card: { titlu: '⭐ Salate și platouri', randuri: ['Spălăm, curățăm, tăiem, amestecăm', 'Cuțitul – cu grijă sau cu un adult', 'Ornăm: mentă, lămâie, mărar', 'Pe platou: pe culori, margine curată'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Spălăm, curățăm, tăiem, amestecăm. Ornăm și așezăm frumos, pe culori.' });
  return [
    e('🥗 Salatele sunt preparate...', 'reci', ['coapte', 'prăjite']),
    e('Primul pas la o salată este...', 'spălatul', ['ornatul', 'mâncatul']),
    e('🍌 Banana o...', 'curățăm de coajă', ['fierbem', 'sărăm']),
    e('🍋 Lămâia nu lasă mărul să se...', 'înnegrească', ['înghețe', 'topească']),
    e('🥒 Care este o legumă pentru salată?', 'castravetele', ['ciocolata', 'biscuitul']),
    e('A orna înseamnă a...', 'decora', ['arunca', 'fierbe']),
    e('🌿 Cu ce putem orna?', 'cu frunze de mentă', ['cu hârtie', 'cu sare multă']),
    e('Pe platou așezăm...', 'pe culori, cu grijă', ['grămadă', 'pe margine']),
    e('🔪 Fructele le tăiem...', 'cu grijă sau ajutați de un adult', ['alergând', 'cu ochii închiși']),
  ];
}
