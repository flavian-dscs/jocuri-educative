// Educație nutrițională (opțional), clasa a II-a: Micul bucătar – echipament, curățenie și sortarea deșeurilor. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-nutritie-micul-bucatar', titlu: 'Micul bucătar: echipament, curățenie și sortarea deșeurilor', icon: '🧑‍🍳', clasa: 2, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-educatie-nutritionala-micul-bucatar'] };
export const CAPITOLE = ['Pornim', 'Echipamentul', 'Bucătăria curată', 'Sortăm deșeurile', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const ECHIP = [...rand([['maini', '🧼', 'mâini spălate'], ['par', '🎀', 'părul prins'], ['sort', '', ''], ['boneta', '🧑‍🍳', 'bonetă']], 150, { m: 80 })];
ECHIP[2] = et('sort', 'ȘORȚ', ECHIP[2].x, 150, '#fecaca', 30);
const pubela = (k, bg, c, l, x) => ({ k, box: true, w: '🗑️', bg, c, l, x, y: 290, m: 46 });
const PUBELE = [
  pubela('galben', '#fdd835', '#333', 'plastic, metal', 78),
  pubela('albastru', '#1e88e5', '#fff', 'hârtie', 234),
  pubela('verde', '#43a047', '#fff', 'sticlă', 390),
  pubela('maro', '#795548', '#fff', 'fracție umedă', 546),
];
const deSus = (k, e, x = 312) => ({ k, e, x, y: 110, m: 85 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi ne pregătim să fim mici bucătari, curați și atenți.', s: { obiecte: [{ k: 'bucatar', e: '🧑‍🍳', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce îmi trebuie ca să gătesc?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi ne spălăm pe mâini cu apă și săpun. Frecăm bine, și între degete, și sub unghii.', s: { obiecte: cu(ECHIP, 'maini', { lumina: true }).slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Dacă avem părul lung, îl prindem cu o clamă sau cu un elastic. Așa, niciun fir de păr nu ajunge în mâncare.', s: { obiecte: cu(ECHIP, 'par', { lumina: true }).slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Apoi ne punem echipamentul: un șorț, care ne apără hainele, și o bonetă pe cap.', s: { obiecte: cu(ECHIP, ['sort', 'boneta'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce purtăm bonetă când gătim?', var: ['ca să nu cadă păr în mâncare', 'ca să ne fie cald', 'ca să nu auzim zgomotul'], corect: 'ca să nu cadă păr în mâncare', bine: 'Corect! Boneta ține părul departe de mâncare.', rau: 'Boneta, ca și părul prins, nu lasă firele de păr să cadă în mâncare.' }, s: { obiecte: ECHIP } },
  { c: 'B', poza: 'arata', t: 'Cuțitul ascuțit, aragazul și cuptorul le folosim doar împreună cu un adult.', s: { obiecte: [{ k: 'cutit', e: '🔪', x: 200, y: 150, m: 90 }, { k: 'foc', e: '🔥', x: 312, y: 150, m: 90 }, { k: 'adult', e: '🧑', l: 'doar cu un adult', x: 440, y: 150, m: 100 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte să gătim, ștergem masa de lucru și spălăm ustensilele. Bucătăria trebuie să fie curată.', s: { obiecte: rand([['masa', '🧽', 'ștergem masa'], ['vase', '🥄', 'ustensile curate']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'După ce gătim, facem din nou curat: strângem resturile, spălăm vasele și ștergem masa.', s: { obiecte: rand([['resturi', '🗑️', 'strângem'], ['spalam', '🫧', 'spălăm vasele'], ['stergem', '🧽', 'ștergem masa']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și cine dezinfectează bucătăria?' },
  { c: 'B', poza: 'arata', t: 'Din când în când, adulții dezinfectează masa, chiuveta și tocătorul cu produse speciale. Copiii nu ating aceste produse.', s: { obiecte: [{ k: 'sticla', e: '🧴', l: 'doar adulții', x: 230, y: 150, m: 100 }, { k: 'stop', e: '✋', l: 'copiii nu ating', x: 420, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Când facem curat în bucătărie?', var: ['și înainte, și după ce gătim', 'o dată pe an', 'niciodată'], corect: 'și înainte, și după ce gătim', bine: 'Bravo! O bucătărie curată ne ferește de microbi.', rau: 'Facem curat și înainte, și după ce gătim.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când gătim, rămân și deșeuri. Le sortăm în pubele diferite, ca să poată fi reciclate.', s: { obiecte: PUBELE } },
  { c: 'B', poza: 'arata', t: 'Sticla, de exemplu un borcan gol, merge la pubela verde. Hârtia și cartonul merg la pubela albastră.', s: { obiecte: [...cu(PUBELE, ['verde', 'albastru'], { lumina: true }), deSus('borcan', '🫙', 390), deSus('cutie', '📦', 234)] } },
  { c: 'B', poza: 'arata', t: 'Plasticul și metalul, cum sunt sticla de plastic și conserva, merg la pubela galbenă. Cojile și resturile de legume sunt fracția umedă și merg la maro.', s: { obiecte: [...cu(PUBELE, ['galben', 'maro'], { lumina: true }), deSus('pet', '🧴', 78), deSus('coaja', '🥔', 546)] } },
  { c: 'B', q: { text: 'Unde aruncăm cojile de cartofi?', var: ['la fracția umedă, maro', 'la sticlă, verde', 'la hârtie, albastru'], corect: 'la fracția umedă, maro', bine: 'Corect! Cojile sunt fracție umedă.', rau: 'Cojile și resturile de legume sunt fracție umedă. Merg la pubela maro.' }, s: { obiecte: [...PUBELE, deSus('coaja', '🥔')] } },
  { c: 'B', q: { text: 'Unde aruncăm cutia de carton de la ouă?', var: ['la albastru, cu hârtia', 'la verde, cu sticla', 'la maro, cu resturile'], corect: 'la albastru, cu hârtia', bine: 'Bravo! Cartonul merge la albastru.', rau: 'Cartonul merge împreună cu hârtia, la pubela albastră.' }, s: { obiecte: [...PUBELE, deSus('cutie', '📦')] } },
  { c: 'B', poza: 'arata', t: 'Activitate: acasă, ajută un adult să pregătească o salată. Spală-te pe mâini, prinde-ți părul, pune-ți un șorț, iar la final sortează resturile.', s: { obiecte: rand([['m', '🧼'], ['s', '🥗'], ['r', '♻️']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am un șorț cu buline. Îl pun chiar diseară!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile micului bucătar!', s: { obiecte: [], card: { titlu: '⭐ Micul bucătar', randuri: ['Mâini spălate, păr prins, șorț, bonetă', 'Cuțit și foc doar cu un adult', 'Curat înainte și după gătit', 'Sortăm: sticlă, hârtie, plastic, umed'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Mâini curate, păr prins, șorț și bonetă. Curat înainte și după. Sortăm deșeurile.' });
  return [
    e('🧼 Înainte să gătim, ne spălăm...', 'pe mâini', ['doar pe față', 'pe picioare']),
    e('Șorțul ne apără...', 'hainele', ['urechile', 'pantofii']),
    e('Părul lung îl...', 'prindem', ['lăsăm liber', 'udăm']),
    e('🔪 Cuțitul ascuțit îl folosim...', 'doar cu un adult', ['singuri', 'în joacă']),
    e('Produsele de dezinfectat le folosesc...', 'adulții', ['copiii mici', 'animalele']),
    e('🫙 Borcanul gol de sticlă merge la pubela...', 'verde', ['maro', 'albastră']),
    e('🧴 Sticla de plastic merge la pubela...', 'galbenă', ['verde', 'maro']),
    e('🍌 Coaja de banană este...', 'fracție umedă', ['hârtie', 'sticlă']),
    e('Facem curat în bucătărie...', 'înainte și după gătit', ['doar înainte', 'niciodată']),
  ];
}
