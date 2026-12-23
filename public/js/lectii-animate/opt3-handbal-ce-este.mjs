// Minihandbal (opțional), clasa a III-a: ce este minihandbalul – handbal simplificat, în echipe mixte;
// echipa (cel mult 16 jucători; în teren 4 jucători de câmp, 2 băieți și 2 fete, și un portar), terenul
// (20–24 m × 12–16 m), porțile (1,70 × 3 m sau 1,60 × 2 m), semicercul cu raza de 5 m, mingea mărimea 0. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-handbal-ce-este', titlu: 'Ce este minihandbalul?', icon: '🤾', clasa: 3, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minihandbal-ce-este-minihandbalul'] };
export const CAPITOLE = ['Pornim', 'Echipa', 'Terenul', 'Poarta și mingea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['mana', '🤾', 'aruncăm cu mâna'], ['echipa', '👫', 'echipe mixte'], ['poarta', '🥅', 'marcăm goluri']], 170, { m: 90 });
const ECHIPA = [
  ob('b1', '👦', 'băiat', 140, 130, 64), ob('b2', '👦', 'băiat', 140, 270, 64),
  ob('f1', '👧', 'fată', 330, 130, 64), ob('f2', '👧', 'fată', 330, 270, 64),
  ob('port', '🧤', 'portarul', 520, 200, 74),
  et('cate', '4 jucători de câmp + 1 portar', 312, 370, '#bbf7d0', 20),
];
const BANCA = [
  et('max', 'cel mult 16 jucători în echipă', 312, 80, '#fde68a', 22),
  ...[0, 1, 2, 3, 4].map((i) => ob(`t${i}`, i % 2 ? '👧' : '👦', '', 152 + i * 80, 190, 50)),
  et('rez', 'ceilalți așteaptă pe banca de rezerve', 312, 300, '#eff6ff', 19),
];
const TEREN = [
  { k: 'mij', w: '┃', c: '#f59e0b', m: 200, x: 312, y: 200 },
  ob('p1', '🥅', '', 70, 200, 60), ob('p2', '🥅', '', 554, 200, 60),
  { k: 's1', w: '(', c: '#38bdf8', m: 170, x: 120, y: 200 }, { k: 's2', w: ')', c: '#38bdf8', m: 170, x: 504, y: 200 },
  et('lung', 'lungime: 20–24 m', 312, 40, '#fde68a', 19),
  et('lat', 'lățime: 12–16 m', 312, 370, '#fde68a', 19),
];
const POARTA = [
  ob('poarta', '🥅', '', 180, 170, 130),
  et('p1', 'poartă mare: 1,70 m × 3 m', 440, 130, '#bfdbfe', 19),
  et('p2', 'poartă mică: 1,60 m × 2 m', 440, 200, '#eff6ff', 19),
  et('sem', 'semicercul: rază de 5 m, doar pentru portar', 312, 320, '#fecaca', 19),
];
const MINGEA = [
  ob('minge', '🏐', '', 200, 180, 120),
  et('m0', 'mingea: mărimea 0', 440, 140, '#bbf7d0', 21),
  et('m1', 'circumferința: 44–49 cm', 440, 210, '#eff6ff', 19),
  et('m2', 'încape bine în palma unui copil', 440, 280, '#fde68a', 18),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm ce este minihandbalul: un joc cu mingea, pe echipe, în care mingea se poartă cu mâinile și se aruncă în poarta adversarilor.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Minihandbalul este handbalul cel mare, simplificat pentru copii. Terenul e mai mic, porțile pot fi mai mici, mingea e mai mică și mai ușoară, iar echipele sunt mixte: băieții și fetele joacă împreună.', s: { obiecte: cu(START, 'echipa', { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce purtăm mingea la minihandbal?', var: ['cu mâinile', 'cu picioarele', 'cu capul'], corect: 'cu mâinile', bine: 'Corect! La handbal mingea se pasează, se driblează și se aruncă cu mâna.', rau: 'La minihandbal mingea se poartă cu mâinile: o pasăm, o driblăm și o aruncăm la poartă.' } },
  { c: 'B', q: { text: 'Ce înseamnă că echipele sunt mixte?', var: ['joacă împreună băieți și fete', 'joacă doar băieți', 'joacă doar fete'], corect: 'joacă împreună băieți și fete', bine: 'Bravo! În echipă sunt și băieți, și fete.', rau: 'Echipă mixtă înseamnă că băieții și fetele joacă împreună, în aceeași echipă.' } },

  // Echipa
  { cap: 1, c: 'B', poza: 'arata', t: 'În teren, fiecare echipă are cinci jucători: patru jucători de câmp și un portar. Dintre cei patru de câmp, doi sunt băieți și două sunt fete.', s: { obiecte: ECHIPA } },
  { c: 'B', poza: 'arata', t: 'Portarul apără poarta. Jucătorii de câmp atacă poarta adversă și, când mingea e la adversari, se întorc să-și apere poarta.', s: { obiecte: cu(ECHIPA, 'port', { lumina: true }) } },
  { c: 'B', q: { text: 'Câți jucători de câmp are o echipă în teren?', var: ['patru', 'șase', 'zece'], corect: 'patru', bine: 'Corect! Patru jucători de câmp și un portar.', rau: 'În teren sunt patru jucători de câmp, doi băieți și două fete, plus portarul.' } },
  { c: 'B', poza: 'arata', t: 'O echipă poate avea cel mult șaisprezece jucători. Cei care nu sunt în teren stau pe banca de rezerve și intră când se fac schimbări. Așa, toți copiii ajung să joace.', s: { obiecte: BANCA } },
  { c: 'C', poza: 'gandeste', t: 'Deci și eu, dacă stau pe bancă, intru mai târziu în joc?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Rezervele sunt tot jucători ai echipei. Ei urmăresc jocul, își încurajează colegii și sunt gata să intre.' },
  { c: 'B', q: { text: 'Câți jucători poate avea cel mult o echipă de minihandbal?', var: ['șaisprezece', 'cinci', 'treizeci'], corect: 'șaisprezece', bine: 'Bravo! Cel mult șaisprezece, dintre care cinci sunt în teren.', rau: 'O echipă are cel mult șaisprezece jucători. În teren intră cinci, ceilalți sunt rezerve.' } },

  // Terenul
  { cap: 2, c: 'B', poza: 'arata', t: 'Terenul de minihandbal este un dreptunghi. Are între douăzeci și douăzeci și patru de metri lungime și între doisprezece și șaisprezece metri lățime. Pe mijloc este linia de centru.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'La fiecare capăt al terenului este o poartă. În fața porții e trasat un semicerc cu raza de cinci metri. În semicerc are voie să stea doar portarul.', s: { obiecte: cu(TEREN, ['s1', 's2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cine are voie să stea în semicercul din fața porții?', var: ['doar portarul', 'toți jucătorii', 'doar căpitanul'], corect: 'doar portarul', bine: 'Corect! Semicercul este spațiul portarului.', rau: 'În semicerc stă doar portarul. Jucătorii de câmp aruncă din afara lui.' } },
  { c: 'B', q: { text: 'Ce formă are terenul de minihandbal?', var: ['dreptunghi', 'cerc', 'triunghi'], corect: 'dreptunghi', bine: 'Bravo! Un dreptunghi, cu câte o poartă la fiecare capăt.', rau: 'Terenul este un dreptunghi, cu linia de centru la mijloc și câte o poartă la capete.' } },

  // Poarta și mingea
  { cap: 3, c: 'B', poza: 'arata', t: 'Porțile au două mărimi. Poarta mai mare are un metru și șaptezeci de centimetri înălțime și trei metri lățime. Poarta mai mică are un metru și șaizeci de centimetri înălțime și doi metri lățime.', s: { obiecte: POARTA } },
  { c: 'B', poza: 'arata', t: 'Mingea de minihandbal are mărimea zero. E mică și ușoară, cu circumferința între patruzeci și patru și patruzeci și nouă de centimetri, ca s-o putem prinde și ține bine cu mâna.', s: { obiecte: MINGEA } },
  { c: 'B', q: { text: 'De ce mingea de minihandbal e mică și ușoară?', var: ['ca s-o putem ține și arunca bine', 'ca să sară mai sus', 'ca să nu o vadă portarul'], corect: 'ca s-o putem ține și arunca bine', bine: 'Corect! E pe măsura mâinilor noastre.', rau: 'Mingea e mică și ușoară ca s-o putem prinde, ține și arunca bine cu mâna.' } },
  { c: 'B', poza: 'arata', t: 'Golul se marchează când mingea trece în întregime linia porții. Câștigă echipa care a marcat mai multe goluri. Dar la minihandbal câștigăm toți: ne mișcăm, învățăm și ne distrăm împreună.', s: { obiecte: [ob('gol', '🥅', 'GOL!', 312, 180, 140)] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce este minihandbalul.', s: { obiecte: [], card: { titlu: '⭐ Ce este minihandbalul', randuri: ['Handbal simplificat, pentru copii', 'Echipe mixte: băieți și fete împreună', 'În teren: 4 jucători de câmp și un portar', 'Teren dreptunghiular, cu câte o poartă la capete', 'În semicerc stă doar portarul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Minihandbalul e handbal simplificat, în echipe mixte. În teren sunt 4 jucători de câmp (2 băieți și 2 fete) și un portar. Echipa are cel mult 16 jucători. În semicercul de 5 m stă doar portarul, iar mingea are mărimea 0.' });
  return [
    e('În teren, o echipă de minihandbal are...', null, '4 jucători de câmp și un portar', ['10 jucători și un portar', '2 jucători și niciun portar']),
    e('Dintre jucătorii de câmp...', null, '2 sunt băieți și 2 sunt fete', ['toți sunt băieți', 'toate sunt fete']),
    e('O echipă are cel mult...', null, '16 jucători', ['5 jucători', '30 de jucători']),
    e('🥅 În semicercul din fața porții stă...', 'Cine stă în semicercul din fața porții?', 'doar portarul', ['oricine vrea', 'arbitrul']),
    e('Mingea de minihandbal are mărimea...', null, '0', ['5', '10']),
    e('Un gol se marchează când mingea...', null, 'trece în întregime linia porții', ['atinge plasa de afară', 'iese pe margine']),
  ];
}
