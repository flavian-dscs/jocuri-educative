// Opțional „Start în aventura cunoașterii Universului”, clasa I: Viteza sunetului și viteza luminii – fulgerul și tunetul,
// lumina e mai rapidă, lumina Soarelui ajunge la noi prin spațiu, sunetul are nevoie de aer. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-univers-sunet-lumina-viteza', titlu: 'Cine ajunge primul? Viteza sunetului și viteza luminii', icon: '⚡', clasa: 1, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-aventura-universului-viteza-sunetului-luminii'] };
export const CAPITOLE = ['Pornim', 'Fulger și tunet', 'Cine e mai rapid', 'Sunetul în spațiu', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', c) => ({ k, w, box: true, m: 22, x, y, bg, ...(c ? { c } : {}) });
const FURTUNA = [{ k: 'nor', e: '🌩️', x: 160, y: 120, m: 120 }, { k: 'casa', e: '🏠', x: 470, y: 230, m: 110 }];
const INTRECERE = [
  { k: 'lumina', e: '💡', l: 'lumina', x: 520, y: 100, m: 70 }, { k: 'pista1', w: '━━━━━━━━━━', x: 300, y: 100, m: 30, c: '#fde047' },
  { k: 'sunet', e: '🔊', l: 'sunetul', x: 180, y: 240, m: 70 }, { k: 'pista2', w: '━━━━━━━━━━', x: 300, y: 240, m: 30, c: '#93c5fd' },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi facem o întrecere: cine ajunge primul la noi, sunetul sau lumina?' },
  { c: 'C', poza: 'gandeste', t: 'Eu cred că sunetul! Îl aud imediat când strig.', s: { obiecte: rand([['sunet', '🔊', 'sunetul'], ['lumina', '💡', 'lumina']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Hai să vedem! Ne gândim la o furtună de vară.', s: { obiecte: FURTUNA } },
  { cap: 1, c: 'B', poza: 'arata', t: 'În timpul unei furtuni, fulgerul și tunetul se fac în același timp, sus, în nori.' },
  { c: 'B', poza: 'arata', t: 'Dar noi vedem mai întâi fulgerul. Abia după aceea auzim tunetul: bum!', s: { obiecte: [...FURTUNA, et('t1', 'întâi: fulgerul ⚡', 450, 70), et('t2', 'apoi: tunetul 🔊', 450, 130, '#bfdbfe')] } },
  { c: 'B', q: { text: 'În timpul furtunii, ce observăm mai întâi?', var: ['fulgerul', 'tunetul'], corect: 'fulgerul', bine: 'Corect! Întâi vedem fulgerul, apoi auzim tunetul.', rau: 'Tunetul se aude puțin mai târziu. Întâi vedem fulgerul.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar de ce ajung la noi pe rând, dacă se fac în același timp?' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pentru că lumina călătorește mult, mult mai repede decât sunetul. Lumina este cea mai rapidă din tot Universul!', s: { obiecte: INTRECERE } },
  { c: 'B', poza: 'arata', t: 'Și sunetul e rapid, mai rapid decât un avion obișnuit. Dar rămâne mult în urma luminii.', s: { obiecte: [...INTRECERE, { k: 'avion', e: '✈️', x: 90, y: 320, m: 50 }] } },
  { c: 'B', poza: 'arata', t: 'La fel se întâmplă și la artificii: vedem întâi luminile colorate, apoi auzim pocnetul.', s: { obiecte: [{ k: 'artificii', e: '🎆', x: 312, y: 150, m: 150 }] } },
  { c: 'B', q: { text: 'Cine este mai rapid?', var: ['lumina', 'sunetul'], corect: 'lumina', bine: 'Bravo! Lumina câștigă mereu întrecerea.', rau: 'Sunetul este rapid, dar lumina este mult mai rapidă.' }, s: { obiecte: INTRECERE } },
  { c: 'B', poza: 'arata', t: 'Poți afla dacă furtuna e aproape sau departe! Când vezi fulgerul, numără încet: unu, doi, trei, până auzi tunetul.', s: { obiecte: FURTUNA, creta: ['⚡ ... 1, 2, 3 ... 🔊'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Cu cât numeri mai mult, cu atât furtuna e mai departe. Dar fă asta doar din casă, împreună cu un adult. Când e furtună, stăm la adăpost!' },
  { c: 'B', q: { text: 'Ai numărat mult între fulger și tunet. Furtuna este...', var: ['departe', 'chiar deasupra noastră'], corect: 'departe', bine: 'Corect! Cu cât numărăm mai mult, cu atât furtuna e mai departe.', rau: 'Când numărăm mult, înseamnă că sunetul a avut un drum lung de făcut. Furtuna e departe.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Lumina Soarelui vine de foarte departe, prin spațiu. Chiar dacă e atât de rapidă, are nevoie de cam opt minute ca să ajungă la noi.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 90, y: 160, m: 110 }, { k: 'raze', w: '〰〰〰〰', x: 290, y: 160, m: 40, c: '#fef08a' }, { k: 'glob', e: '🌍', x: 500, y: 160, m: 100 }], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Și pe Soare îl auzim?' },
  { c: 'B', poza: 'arata', t: 'Nu! Sunetul are nevoie de aer, de apă sau de lucruri solide ca să călătorească. În spațiu nu este aer, așa că acolo e liniște.', s: { obiecte: [{ k: 'astro', e: '🧑‍🚀', x: 312, y: 150, m: 110 }, { k: 'liniste', e: '🔇', x: 470, y: 120, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Lumina, în schimb, nu are nevoie de aer. Ea trece prin spațiul gol, de aceea vedem Soarele și stelele.' },
  { c: 'B', poza: 'arata', t: 'Încearcă în clasă: pune urechea pe bancă, iar un coleg bate ușor cu degetul la celălalt capăt. Sunetul ajunge la tine prin lemn!', s: { obiecte: [{ k: 'banca', w: '▬▬▬▬▬▬▬▬', x: 312, y: 220, m: 40, c: '#d6a26a' }, { k: 'ureche', e: '👂', x: 160, y: 170, m: 70 }, { k: 'deget', e: '☝️', x: 470, y: 170, m: 70 }] } },
  { c: 'B', q: { text: 'De ce nu se aud sunete în spațiu?', var: ['nu este aer', 'e prea frig', 'e prea întuneric'], corect: 'nu este aer', bine: 'Bravo! Fără aer, sunetul nu are cum să călătorească.', rau: 'Nu frigul sau întunericul opresc sunetul. Sunetul are nevoie de aer, iar în spațiu nu există aer.' }, s: { obiecte: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cine câștigă întrecerea!', s: { obiecte: [], card: { titlu: '⭐ Sunetul și lumina', randuri: ['Lumina este mai rapidă decât sunetul.', 'Întâi vedem fulgerul, apoi auzim tunetul.', 'Sunetul are nevoie de aer. Lumina, nu.', 'Când e furtună, stau în casă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Lumina e mult mai rapidă decât sunetul. Sunetul are nevoie de aer; lumina trece și prin spațiul gol.' });
  return [
    e('Ce este mai rapid?', 'lumina', ['sunetul', 'un avion']),
    e('La furtună, mai întâi...', 'vedem fulgerul', ['auzim tunetul']),
    e('La artificii, ce se întâmplă mai întâi?', 'vedem luminile', ['auzim pocnetul']),
    e('În spațiu este...', 'liniște', ['mult zgomot']),
    e('Sunetul are nevoie de...', 'aer, apă sau lucruri solide', ['lumină', 'întuneric']),
    e('Lumina Soarelui ajunge la noi prin...', 'spațiu', ['tuneluri', 'nori de ploaie']),
    e('Când e furtună, unde stăm?', 'în casă, la adăpost', ['sub un copac', 'pe câmp']),
    e('Numeri puțin între fulger și tunet. Furtuna este...', 'aproape', ['foarte departe']),
    e('Sunetul trece și prin lemnul băncii?', 'da', ['nu']),
  ];
}
