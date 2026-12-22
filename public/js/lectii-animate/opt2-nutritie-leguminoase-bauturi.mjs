// Educație nutrițională (opțional), clasa a II-a: Leguminoasele, soia și verdețurile; apa și băuturile. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-nutritie-leguminoase-bauturi', titlu: 'Leguminoasele, soia și verdețurile; apa și băuturile', icon: '🫘', clasa: 2, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-educatie-nutritionala-leguminoase-soia-verdeturi'] };
export const CAPITOLE = ['Pornim', 'Leguminoasele', 'Soia', 'Verdețurile', 'Apa și băuturile', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const LEGUM = rand([['fasole', '🫘', 'fasole'], ['linte', '🟤', 'linte'], ['naut', '🟡', 'năut'], ['mazare', '🟢', 'mazăre']], 150, { m: 80 });
const VERDE = rand([['patrunjel', '🌿', 'pătrunjel'], ['marar', '🌱', 'mărar'], ['leustean', '🍃', 'leuștean']], 150, { m: 95 });
const BAUTURI = [
  et('apa', '💧 apă – oricând', 312, 60, '#bbf7d0', 26),
  et('ceai', '🍵 ceai de plante – bun', 312, 125, '#bbf7d0', 24),
  et('suc', '🧃 suc stors – un pahar mic', 312, 190, '#fde68a', 24),
  et('gaz', '🥤 carbogazos – rar', 312, 255, '#fecdd3', 24),
  et('energ', '⚡ energizant – NU pentru copii', 312, 320, '#fca5a5', 24),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi descoperim boabe hrănitoare, frunze aromate și băuturile bune pentru noi.', s: { obiecte: rand([['f', '🫘'], ['v', '🌿'], ['a', '💧']], 160, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Boabe hrănitoare? Ce fel de boabe?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Leguminoasele sunt plante care își țin boabele în păstăi. Așa sunt fasolea, lintea, năutul și mazărea.', s: { obiecte: LEGUM } },
  { c: 'B', poza: 'arata', t: 'Ele au multe proteine, ca și carnea. De aceea, sunt foarte bune pentru creștere.', s: { obiecte: [...LEGUM, et('prot', '💪 multe proteine', 312, 290, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Fasolea uscată și năutul se țin întâi la înmuiat în apă, apoi se fierb bine. Crude, nu sunt bune de mâncat.', s: { obiecte: [{ k: 'bol', e: '🥣', l: 'la înmuiat', x: 200, y: 150, m: 100 }, { k: 'oala', e: '🍲', l: 'fierte bine', x: 424, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Care dintre acestea este o leguminoasă?', var: ['lintea', 'mărul', 'brânza'], corect: 'lintea', bine: 'Corect! Lintea, ca fasolea și năutul, este o leguminoasă.', rau: 'Mărul este un fruct, iar brânza un lactat. Lintea este o leguminoasă.' }, s: { obiecte: LEGUM } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și soia este o leguminoasă. Din boabele ei se fac laptele de soia și tofu, care seamănă cu o brânză albă.', s: { obiecte: rand([['soia', '🫘', 'boabe de soia'], ['lapte', '🥛', 'lapte de soia'], ['tofu', '⬜', 'tofu']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Lapte făcut din boabe? Ce interesant!' },
  { c: 'B', poza: 'arata', t: 'Da! Laptele de soia îl aleg uneori copiii care nu pot bea lapte de vacă. Tofu se pune în tocănițe sau în salate.', s: { obiecte: [{ k: 'lapte', e: '🥛', l: 'lapte de soia', x: 200, y: 150, m: 100 }, { k: 'salata', e: '🥗', l: 'salată cu tofu', x: 424, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Ce se face din soia?', var: ['tofu și lapte de soia', 'pâine albă', 'miere'], corect: 'tofu și lapte de soia', bine: 'Bravo! Din boabele de soia se fac tofu și laptele de soia.', rau: 'Din soia se fac tofu și laptele de soia. Mierea o fac albinele.' }, s: { obiecte: [{ k: 'soia', e: '🫘', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Verdețurile sunt frunze aromate: pătrunjelul, mărarul și leușteanul. Punem puțin din ele, ca mâncarea să aibă gust bun.', s: { obiecte: VERDE } },
  { c: 'B', poza: 'arata', t: 'Mărarul îl punem în salate și peste cartofi, leușteanul în ciorbe, iar pătrunjelul aproape peste tot. Înainte, le spălăm bine.', s: { obiecte: cu(VERDE, ['patrunjel', 'marar', 'leustean'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'E bine să alegem legume și verdețuri locale și de sezon. Locale înseamnă că au crescut aproape de noi. De sezon înseamnă că s-au copt acum, în anotimpul lor.', s: { obiecte: [et('loc', '🏡 locale: crescute aproape', 312, 120, '#bbf7d0'), et('sez', '🍅 de sezon: coapte acum', 312, 220, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Ele sunt mai proaspete, au mai mult gust și nu călătoresc mult până la noi.', s: { obiecte: [{ k: 'cos', e: '🧺', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Ce înseamnă o legumă de sezon?', var: ['s-a copt acum, în anotimpul ei', 'a venit de foarte departe', 'stă de mult într-o cutie'], corect: 's-a copt acum, în anotimpul ei', bine: 'Corect! De aceea e proaspătă și gustoasă.', rau: 'O legumă de sezon s-a copt acum, în anotimpul ei, de exemplu roșiile vara.' }, s: { obiecte: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Corpul nostru are nevoie de apă în fiecare zi. Apa este cea mai bună băutură.', s: { obiecte: cu(BAUTURI, 'apa', { lumina: true }).slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Ceaiurile de plante sunt bune, mai ales neîndulcite. Sucul stors din fructe e bun, dar doar un pahar mic, pentru că are mult zahăr din fruct.', s: { obiecte: cu(BAUTURI, ['ceai', 'suc'], { lumina: true }).slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Sucurile carbogazoase, cu bule, au mult zahăr, așa că le bem rar. Iar băuturile energizante nu sunt pentru copii!', s: { obiecte: cu(BAUTURI, ['gaz', 'energ'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu sunt pentru copii?' },
  { c: 'B', poza: 'arata', t: 'Pentru că au cofeină, care face inima să bată repede și ne strică somnul. Energia bună o luăm din mâncare și din odihnă.', s: { obiecte: BAUTURI } },
  { c: 'B', q: { text: 'Ce bem cel mai des când ne e sete?', var: ['apă', 'suc carbogazos', 'băutură energizantă'], corect: 'apă', bine: 'Perfect! Apa este cea mai bună băutură.', rau: 'Când ne e sete, bem apă. Sucurile carbogazoase le bem rar.' }, s: { obiecte: BAUTURI } },
  { c: 'B', q: { text: 'Cineva îți oferă o băutură energizantă. Ce faci?', var: ['refuz politicos și beau apă', 'o beau toată', 'beau două'], corect: 'refuz politicos și beau apă', bine: 'Bravo! Băuturile energizante nu sunt pentru copii.', rau: 'Băuturile energizante au cofeină și nu sunt pentru copii. Refuzăm politicos și bem apă.' }, s: { obiecte: cu(BAUTURI, 'energ', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Activitate: cu un adult, miroase pe rând pătrunjelul, mărarul și leușteanul, cu ochii închiși. Poți să le ghicești după miros?', s: { obiecte: [...VERDE, { k: 'nas', e: '👃', x: 312, y: 300, m: 60 }] } },
  { c: 'C', poza: 'bucuros', t: 'Leușteanul miroase a ciorbă de la bunica!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Boabe, verdețuri, băuturi', randuri: ['Leguminoase: fasole, linte, năut, mazăre, soia', 'Verdețuri: pătrunjel, mărar, leuștean', 'Alegem alimente locale și de sezon', 'Bem apă. Energizantele – nu pentru copii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Leguminoasele au boabe în păstăi. Verdețurile dau gust. Cea mai bună băutură este apa.' });
  return [
    e('🫘 Fasolea este o...', 'leguminoasă', ['cereală', 'brânză']),
    e('Năutul uscat se ține întâi...', 'la înmuiat în apă', ['la soare', 'în congelator']),
    e('Tofu se face din...', 'soia', ['lapte de vacă', 'grâu']),
    e('🌿 Care este o verdeață?', 'mărarul', ['fasolea', 'orezul']),
    e('Leușteanul îl punem mai ales în...', 'ciorbe', ['prăjituri', 'ceai cu lapte']),
    e('Alimentele locale au crescut...', 'aproape de noi', ['pe altă planetă', 'într-o cutie']),
    e('💧 Cea mai bună băutură este...', 'apa', ['sucul carbogazos', 'băutura energizantă']),
    e('⚡ Băuturile energizante sunt...', 'nepotrivite pentru copii', ['bune pentru copii', 'un fel de apă']),
    e('🥤 Sucurile carbogazoase le bem...', 'rar', ['în fiecare oră', 'în loc de apă']),
  ];
}
