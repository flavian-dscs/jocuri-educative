// Educație nutrițională (opțional), clasa a II-a: Fructele de mare, ouăle și produsele cu ouă. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-nutritie-fructe-de-mare-oua', titlu: 'Fructele de mare, ouăle și produsele cu ouă', icon: '🦐', clasa: 2, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-educatie-nutritionala-fructe-de-mare-si-oua'] };
export const CAPITOLE = ['Pornim', 'Fructele de mare', 'Ouăle', 'Produse cu ouă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const MARE = rand([['crevete', '🦐', 'creveți'], ['midii', '🦪', 'midii'], ['calamar', '🦑', 'calamari']], 150, { m: 100 });
const OUA = [
  { k: 'prepelita', e: '🥚', l: 'prepeliță', x: 100, y: 170, m: 40 },
  { k: 'gaina', e: '🥚', l: 'găină', x: 240, y: 170, m: 70 },
  { k: 'rata', e: '🥚', l: 'rață', x: 390, y: 170, m: 85 },
  { k: 'gasca', e: '🥚', l: 'gâscă', x: 540, y: 170, m: 110 },
];
const CU_OUA = rand([['paste', '🍝', 'paste'], ['prajitura', '🍰', 'prăjituri'], ['maioneza', '🥣', 'maioneză']], 150, { m: 95 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm ce sunt fructele de mare și descoperim mai multe feluri de ouă.', s: { obiecte: rand([['mare', '🦐'], ['ou', '🥚']], 160, { m: 120 }) } },
  { c: 'C', poza: 'gandeste', t: 'Fructe de mare? Cresc în copaci, pe malul mării?' },
  { c: 'B', poza: 'arata', t: 'Nu, deloc! Așa se numesc niște animăluțe din mare pe care oamenii le mănâncă. Ele fac parte din grupa cu carnea și peștele.', s: { obiecte: [{ k: 'val', e: '🌊', x: 312, y: 150, m: 130 }, et('grupa', 'grupa: carne, pește, ouă', 312, 300, '#bfdbfe')] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cele mai cunoscute fructe de mare sunt creveții, midiile și calamarii.', s: { obiecte: MARE } },
  { c: 'B', poza: 'arata', t: 'Midiile trăiesc într-o cochilie închisă la culoare, din două părți. Calamarul are corpul moale și multe brațe lungi.', s: { obiecte: cu(MARE, ['midii', 'calamar'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea este un fruct de mare?', var: ['creveții', 'căpșunile', 'merele'], corect: 'creveții', bine: 'Corect! Creveții sunt animăluțe din mare.', rau: 'Căpșunile și merele sunt fructe adevărate. Creveții sunt fructe de mare, adică animăluțe din mare.' }, s: { obiecte: [{ k: 'crevete', e: '🦐', x: 200, y: 150, m: 90 }, { k: 'capsuna', e: '🍓', x: 312, y: 150, m: 90 }, { k: 'mar', e: '🍎', x: 424, y: 150, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Fructele de mare au multe proteine, care ne ajută să creștem. Le mâncăm doar proaspete și bine gătite.', s: { obiecte: [{ k: 'tigaie', e: '🍳', x: 230, y: 150, m: 100 }, { k: 'muschi', e: '💪', x: 420, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Unii copii au alergie la fructele de mare. Dacă le guști prima dată, fă-o împreună cu un adult.', s: { obiecte: [{ k: 'adult', e: '🧑', l: 'un adult e lângă tine', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum mâncăm fructele de mare?', var: ['proaspete și bine gătite', 'crude, direct din mare', 'lăsate la soare'], corect: 'proaspete și bine gătite', bine: 'Bravo! Doar proaspete și bine gătite.', rau: 'Fructele de mare se mănâncă doar proaspete și bine gătite.' }, s: { obiecte: MARE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ouăle sunt și ele în grupa cu carnea și peștele. Mâncăm ouă de găină, de prepeliță, de rață și de gâscă.', s: { obiecte: OUA } },
  { c: 'C', poza: 'gandeste', t: 'Ce e prepelița? N-am văzut-o niciodată.' },
  { c: 'B', poza: 'arata', t: 'Prepelița este o pasăre mică. Ouăle ei sunt mici, cu pete maronii pe coajă. Cel mai mare ou este cel de gâscă.', s: { obiecte: cu(OUA, ['prepelita', 'gasca'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care ou este cel mai mic?', var: ['oul de prepeliță', 'oul de gâscă', 'oul de rață'], corect: 'oul de prepeliță', bine: 'Corect! Prepelița e o pasăre mică, iar ouăle ei sunt mici.', rau: 'Cel mai mic este oul de prepeliță. Oul de gâscă este cel mai mare.' }, s: { obiecte: OUA } },
  { c: 'B', poza: 'arata', t: 'Ouăle se păstrează în frigider. După ce atingi un ou crud, te speli pe mâini cu apă și săpun.', s: { obiecte: [{ k: 'frigider', e: '🧊', l: 'în frigider', x: 200, y: 150, m: 100 }, { k: 'sapun', e: '🧼', l: 'mâini spălate', x: 424, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Ouăle le mâncăm bine gătite: fierte, ochiuri sau omletă.', s: { obiecte: rand([['fiert', '🥚', 'fierte'], ['ochi', '🍳', 'ochiuri'], ['omleta', '🥚🍳', 'omletă']], 150, { m: 95 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ouăle se ascund și în alte mâncăruri. Multe paste și prăjituri se fac cu ouă.', s: { obiecte: CU_OUA } },
  { c: 'B', poza: 'arata', t: 'Și maioneza se face din gălbenuș de ou și ulei. Ea se ține în frigider, nu la soare.', s: { obiecte: cu(CU_OUA, 'maioneza', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci și în tortul de la ziua mea au fost ouă?' },
  { c: 'B', poza: 'arata', t: 'Aproape sigur că da! De aceea, copiii cu alergie la ouă citesc ambalajul împreună cu un adult.', s: { obiecte: [{ k: 'tort', e: '🎂', x: 230, y: 150, m: 110 }, { k: 'lupa', e: '🔍', x: 420, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'În care dintre acestea găsim ouă?', var: ['în maioneză', 'în apă', 'în mere'], corect: 'în maioneză', bine: 'Bravo! Maioneza se face din gălbenuș de ou și ulei.', rau: 'Apa și merele nu au ouă. Maioneza se face din gălbenuș de ou.' }, s: { obiecte: CU_OUA } },
  { c: 'B', poza: 'arata', t: 'Activitate: acasă, uită-te cu un adult prin frigider și prin cămară. Găsiți împreună trei alimente care au ouă în ele.', s: { obiecte: [{ k: 'frigider', e: '🧊', x: 230, y: 150, m: 100 }, { k: 'lista', e: '📝', x: 420, y: 150, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu știu deja unul: prăjitura de la bunica!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Fructe de mare și ouă', randuri: ['Fructe de mare: creveți, midii, calamari', 'Ouă: de găină, prepeliță, rață, gâscă', 'Ouă găsim în paste, prăjituri, maioneză', 'Le mâncăm proaspete și bine gătite'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Fructele de mare sunt animăluțe din mare. Ouă mâncăm de la găină, prepeliță, rață și gâscă.' });
  return [
    e('🦐 Creveții sunt...', 'fructe de mare', ['fructe din copac', 'legume']),
    e('🦑 Calamarul trăiește...', 'în mare', ['în pădure', 'în pământ']),
    e('🥚 Cel mai mic ou este de...', 'prepeliță', ['gâscă', 'rață']),
    e('🥚 Cel mai mare ou este de...', 'gâscă', ['prepeliță', 'găină']),
    e('Maioneza se face din gălbenuș și...', 'ulei', ['apă', 'zahăr']),
    e('🍳 Ouăle le mâncăm...', 'bine gătite', ['crude', 'stricate']),
    e('Ouăle se păstrează...', 'în frigider', ['la soare', 'în ghiozdan']),
    e('După ce atingi un ou crud...', 'te speli pe mâini', ['te joci', 'mănânci imediat']),
    e('🦪 Midiile au...', 'o cochilie din două părți', ['pene', 'blană']),
  ];
}
