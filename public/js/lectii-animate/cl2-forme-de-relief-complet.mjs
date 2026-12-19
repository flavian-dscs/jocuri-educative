// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Formele de relief. Ce este relieful; munții
// (vârfuri ascuțite, pante abrupte, lanțul de munți; Carpații în formă de arc; Vârful Moldoveanu din Munții Făgăraș, cel
// mai înalt; fagi jos, brazi și molizi mai sus, pajiști și jnepeni pe vârfuri; ursul brun, cerbul, râsul, capra neagră;
// stâne, lemn, drumeții și schi); dealurile (vârfuri rotunjite, pante domoale; Subcarpații; livezi și vii); valea cu râul
// și satele; câmpiile (joase, netede, roditoare; Câmpia Română în sud, Câmpia de Vest; grâu, porumb, floarea-soarelui);
// exersăm: culorile hărții (verde, galben, maro), drumul râului de la munte la câmpie; capcanele (sus pe munte e mai frig,
// vremea se schimbă repede, drumeția doar cu un adult); aplicăm: câți metri urcăm până la poiană.
// Varianta De bază: cl2-forme-de-relief. Profesor: Labo.
import { FINAL, rand, cu, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-forme-de-relief-complet', baza: 'cl2-forme-de-relief', titlu: 'Formele de relief: munți, dealuri, câmpii', icon: '⛰️', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-forme-de-relief'] };
export const CAPITOLE = ['Pornim', 'Munții', 'Dealurile și câmpiile', 'Exersăm împreună', 'Capcane', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
const ob = (k, e, l, x, y, m = 80, alt = {}) => ({ k, e, l, x, y, m, ...alt });

const TREPTE = [
  ob('munte', '🏔️', '', 130, 150, 150), et('em', 'munte', 130, 280, '#e5e7eb'),
  ob('deal', '⛰️', '', 312, 185, 95), et('ed', 'deal', 312, 280, '#fde68a'),
  ob('campie', '🌾', '', 494, 215, 60), et('ec', 'câmpie', 494, 280, '#bbf7d0'),
];
// plantele muntelui, de sus în jos
const ETAJE = coloanaCuv([
  ['t1', 'vârful: pajiști și jnepeni'],
  ['t2', 'mai sus: brazi și molizi'],
  ['t3', 'jos: păduri de fag'],
], 90, { m: 24, bg: '#dcfce7' }, 90, 380);
// culorile hărții
const HARTA = [
  et('h1', 'verde: câmpii', 160, 100, '#86efac', 24),
  et('h2', 'galben, portocaliu: dealuri', 400, 100, '#fdba74', 24),
  et('h3', 'maro: munți', 160, 200, '#a16207', 24),
  et('h4', 'maro închis: munți mai înalți', 400, 200, '#78350f', 22),
];
const harta = (chei) => cu(HARTA, chei, { lumina: true });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi călătorim prin toată România, de sus de pe munte până jos la câmpie, și învățăm pe larg formele de relief.' },
  { c: 'C', poza: 'gandeste', t: 'Vara trecută am urcat pe un munte. Sus era frig, deși jos era cald!' },
  { c: 'B', poza: 'arata', t: 'Ținem minte asta pentru mai târziu. Uscatul nu este peste tot la fel: undeva e înalt, undeva e jos și neted. Formele uscatului se numesc forme de relief. Cele mai cunoscute sunt munții, dealurile și câmpiile.', s: { obiecte: TREPTE, creta: ['relief = formele uscatului'], cretaY: 350 } },
  { c: 'B', q: { text: 'Care dintre acestea NU este o formă de relief?', rostit: 'Care dintre acestea nu este o formă de relief?', var: ['râul', 'muntele', 'dealul', 'câmpia'], corect: 'râul', bine: 'Bravo! Râul este o apă curgătoare. Munții, dealurile și câmpiile sunt forme de relief.', rau: 'Formele de relief sunt formele uscatului: munți, dealuri, câmpii. Râul este o apă.' } },

  // Munții
  { cap: 1, c: 'B', poza: 'arata', t: 'Munții sunt cele mai înalte forme de relief. Au vârfuri ascuțite și pante abrupte, adică foarte înclinate. Mai mulți munți așezați unul lângă altul formează un lanț de munți.', s: { obiecte: [ob('munte', '🏔️', '', 220, 170, 170), et('v', 'vârful ascuțit', 470, 90, '#e5e7eb'), et('pa', 'panta abruptă', 470, 180, '#e5e7eb'), et('ln', 'lanț de munți: 🏔️🏔️🏔️', 470, 270, '#e5e7eb')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Prin România trec Munții Carpați. Ei se întind ca un arc mare, prin mijlocul țării. Cel mai înalt vârf din România este Vârful Moldoveanu, din Munții Făgăraș.', s: { obiecte: [et('arc', 'Carpații: în formă de arc', 180, 150, '#e5e7eb', 24), ob('vm', '🏔️', 'Vârful Moldoveanu', 440, 150, 110)], creta: ['Munții Carpați', 'Vârful Moldoveanu: cel mai înalt din România'], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'Pe munte, plantele se schimbă pe măsură ce urci. Jos cresc păduri de fag. Mai sus cresc brazi și molizi. Sus, pe vârfuri, e prea frig pentru copaci înalți: acolo sunt pajiști și jnepeni, niște pini pitici.', s: { obiecte: [ob('munte', '🏔️', '', 140, 180, 170), ...ETAJE], creta: [] } },
  { c: 'B', q: { text: 'Ce crește sus, pe vârfurile munților?', var: ['pajiști și jnepeni', 'porumb', 'viță-de-vie'], corect: 'pajiști și jnepeni', bine: 'Corect! Sus e prea frig pentru copacii înalți, așa că acolo sunt pajiști și jnepeni.', rau: 'Pe vârfuri e frig și bate vântul. Acolo cresc pajiști și jnepeni, niște pini pitici.' } },
  { c: 'B', poza: 'arata', t: 'În munți trăiesc ursul brun, cerbul, râsul și capra neagră, care sare ușor pe stânci. Oamenii cresc oi la stâne, taie lemn din păduri și vin în drumeții sau la schi.', s: { obiecte: rand([['m1', '🐻', 'ursul brun'], ['m2', '🦌', 'cerbul'], ['m3', '🐑', 'oile la stână']], 150, { m: 90 }) } },

  // Dealurile și câmpiile
  { cap: 2, c: 'B', poza: 'arata', t: 'Dealurile sunt mai joase decât munții. Au vârfuri rotunjite și pante domoale, adică puțin înclinate, pe care urci ușor. Dealurile din fața Carpaților, în sud și în est, se numesc Subcarpați.', s: { obiecte: [ob('deal', '⛰️', '', 220, 170, 140), et('r', 'vârf rotunjit', 470, 110), et('pd', 'pantă domoală', 470, 200)] } },
  { c: 'B', poza: 'arata', t: 'Pe dealuri, oamenii au livezi cu meri, pruni și peri și vii cu struguri. Între două dealuri sau între doi munți se află o vale. Pe fundul văii curge adesea un râu, iar lângă el se așază satele.', s: { obiecte: rand([['d1', '🍎', 'livezi'], ['d2', '🍇', 'vii'], ['d3', '🏡', 'satele din vale']], 150, { m: 90 }), creta: ['valea = locul jos dintre dealuri sau munți'], cretaY: 320 } },
  { c: 'B', q: { text: 'Cum se numește locul jos dintre două dealuri?', var: ['valea', 'vârful', 'panta'], corect: 'valea', bine: 'Bravo! Pe fundul văii curge adesea un râu.', rau: 'Locul jos dintre dealuri sau munți se numește vale.' } },
  { c: 'B', poza: 'arata', t: 'Câmpiile sunt întinse, joase și netede. Privești departe și nu vezi urcușuri. Cea mai mare este Câmpia Română, în sudul țării. În vest se află Câmpia de Vest.', s: { obiecte: [ob('campie', '🌾', '', 312, 130, 110), et('cr', 'Câmpia Română: în sud', 190, 250, '#bbf7d0'), et('cv', 'Câmpia de Vest', 450, 250, '#bbf7d0')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'La câmpie, pământul este roditor și ușor de arat cu tractorul. Aici cresc grâu, porumb, floarea-soarelui și legume.', s: { obiecte: rand([['c1', '🌾', 'grâu'], ['c2', '🌽', 'porumb'], ['c3', '🌻', 'floarea-soarelui']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'De ce se cultivă grâul mai ales la câmpie?', var: ['terenul e neted', 'e foarte frig', 'sunt multe stânci'], corect: 'terenul e neted', bine: 'Corect! Pe terenul neted și roditor se ară și se seamănă ușor.', rau: 'La câmpie terenul este neted și roditor, așa că se ară ușor.' } },

  // Exersăm împreună
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe harta țării, fiecare formă de relief are culoarea ei. Verdele arată câmpiile. Galbenul și portocaliul arată dealurile. Maroul arată munții: cu cât e mai închis, cu atât munții sunt mai înalți.', s: { obiecte: HARTA } },
  { c: 'C', poza: 'bucuros', t: 'Pot să încerc? Pe hartă, în sud, e mult verde. Acolo e o câmpie!', s: { obiecte: harta('h1') } },
  { c: 'B', poza: 'arata', t: 'Exact! Este Câmpia Română. Iar maroul în formă de arc, din mijlocul hărții, sunt Munții Carpați.', s: { obiecte: harta(['h3', 'h4']) } },
  { c: 'B', q: { text: 'Ce culoare au munții pe hartă?', var: ['maro', 'verde', 'albastru'], corect: 'maro', bine: 'Bravo! Maroul arată munții. Albastrul de pe hartă arată apele.', rau: 'Pe hartă, munții sunt maro, dealurile galbene, iar câmpiile verzi.' }, s: { obiecte: HARTA } },
  { c: 'B', poza: 'arata', t: 'Acum urmărim un râu. Izvorul lui este sus, la munte. Apoi râul coboară printre dealuri și curge liniștit prin câmpie, până se varsă în alt râu, în Dunăre sau în mare.', s: { obiecte: [...TREPTE, { k: 's1', w: '➜', x: 221, y: 200, m: 40 }, { k: 's2', w: '➜', x: 403, y: 215, m: 40 }], creta: ['izvorul la munte ➜ deal ➜ câmpie'], cretaY: 350 } },

  // Capcane
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum îți explic ce ai simțit pe munte. Prima capcană: sus pe munte e mai frig, nu mai cald, chiar dacă ești puțin mai aproape de Soare. Cu cât urci mai sus, cu atât aerul e mai rece. De aceea zăpada stă pe vârfuri până vara.', s: { obiecte: [ob('munte', '🏔️', '', 220, 170, 170), et('su', 'sus: mai frig', 470, 100, '#e0f2fe', 24), et('jo', 'jos: mai cald', 470, 250, '#fde68a', 24)], creta: [] } },
  { c: 'B', q: { text: 'Unde este mai frig?', var: ['pe vârful muntelui', 'la câmpie', 'pe deal'], corect: 'pe vârful muntelui', bine: 'Corect! Cu cât urci mai sus, cu atât e mai frig.', rau: 'Sus pe munte aerul e mai rece. De aceea zăpada stă acolo mai mult.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: pe munte, vremea se schimbă repede. Soarele de dimineață poate fi urmat de ploaie sau de ceață. Mergem doar cu un adult, pe trasee marcate, și luăm o haină groasă chiar și vara.', s: { obiecte: rand([['z1', '🧑‍🤝‍🧑', 'cu un adult'], ['z2', '🥾', 'pe traseu marcat'], ['z3', '🧥', 'haină groasă']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Pornim de la cabană, la 600 de metri, și urcăm la o poiană aflată la 900 de metri. Câți metri urcăm?', rostit: 'Pornim de la cabană, la șase sute de metri, și urcăm la o poiană aflată la nouă sute de metri. Câți metri urcăm?', var: [300, 1500, 200], corect: 300, bine: 'Bravo! Nouă sute minus șase sute egal trei sute de metri.', rau: 'Ca să aflăm cât urcăm, scădem: nouă sute minus șase sute egal trei sute de metri.' }, s: { obiecte: [et('po', 'poiana: 900 m', 470, 90, '#bbf7d0', 24), et('cb', 'cabana: 600 m', 160, 250, '#fde68a', 24), { k: 'su2', w: '↗', x: 312, y: 170, m: 50 }], creta: ['900 − 600 = ?'], cretaY: 340 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Muntele e înalt și ascuțit, dealul e rotunjit, câmpia e netedă, iar valea e jos, între ele.', s: { obiecte: TREPTE, creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: munții, dealurile și câmpiile sunt formele de relief, iar România le are pe toate trei.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Formele de relief', randuri: ['Munții: înalți, cu vârfuri ascuțite; Carpații.', 'Dealurile: mai joase, rotunjite; livezi și vii.', 'Câmpiile: joase și netede; Câmpia Română.', 'Valea: locul jos dintre dealuri sau munți.', 'Pe hartă: câmpii verzi, dealuri galbene, munți maro.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Munții sunt cei mai înalți, dealurile sunt mai joase și rotunjite, câmpiile sunt joase și netede.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care formă de relief este cea mai înaltă?', null, 'muntele', ['dealul', 'câmpia']),
    b('Cum sunt vârfurile dealurilor?', null, 'rotunjite', ['ascuțite']),
    b('Cum este câmpia?', null, 'joasă și netedă', ['înaltă și abruptă', 'plină de stânci']),
    // mediu
    e('Care este cel mai înalt vârf din România?', null, 'Moldoveanu', ['Negoiu', 'Omu'], 'Vârful Moldoveanu, din Munții Făgăraș, este cel mai înalt din țară.'),
    e('Ce culoare are câmpia pe hartă?', null, 'verde', ['maro', 'albastru'], 'Pe hartă, câmpiile sunt verzi, dealurile galbene, munții maro.'),
    e('Ce curge adesea pe fundul unei văi?', null, 'un râu', ['o mare', 'un ocean'], 'Valea este locul jos dintre dealuri sau munți. Pe fundul ei curge adesea un râu.'),
    // de gândire
    e('Un deal are 400 de metri, iar altul are 650 de metri. Cu câți metri este mai înalt al doilea?', 'Un deal are patru sute de metri, iar altul are șase sute cincizeci de metri. Cu câți metri este mai înalt al doilea?', 250, [350, 1050], 'Scădem: șase sute cincizeci minus patru sute.'),
    e('De ce luăm o haină groasă pe munte, chiar și vara?', null, 'sus e mai frig', ['sus e mai cald', 'e mai grea'], 'Cu cât urci mai sus, cu atât aerul e mai rece, iar vremea se schimbă repede.'),
  ];
}
