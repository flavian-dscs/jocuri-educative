// Matematică și explorarea mediului, clasa I: Cum se produce sunetul (vibrații) și cum călătorește (prin aer, apă, solide). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-sunetul', titlu: 'Cum se produce și cum călătorește sunetul', icon: '🔔', clasa: 1, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-matematica-sunetul-propagare'] };
export const CAPITOLE = ['Pornim', 'Vibrațiile', 'Drumul sunetului', 'Experiment', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, m: 22, x, y, bg });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm cum se naște sunetul și cum ajunge până la urechile noastre.' },
  { c: 'C', poza: 'gandeste', t: 'Cum ajunge sunetul tobei până la mine?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, sunetul se naște. Când lovim toba, pielea ei tremură foarte repede. Tremuratul acesta se numește vibrație.', s: { obiecte: [{ k: 'toba', e: '🥁', x: 312, y: 150, m: 140 }], creta: ['vibrație = tremurat foarte repede'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Ciupește o coardă de chitară: o vezi cum vibrează și auzi sunetul. Când coarda se oprește, se oprește și sunetul.', s: { obiecte: [{ k: 'chit', e: '🎸', x: 312, y: 150, m: 140 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pune mâna pe gât și spune lung: aaa. Simți ceva? Acolo vibrează corzile vocale. Așa vorbim și cântăm.', s: { obiecte: [{ k: 'gat', e: '🗣️', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Simt! Gâtul meu bâzâie ca o albină!' },
  { c: 'B', q: { text: 'Ce face un lucru când scoate un sunet?', var: ['vibrează', 'doarme', 'se topește'], corect: 'vibrează', bine: 'Bravo! Sunetul se naște din vibrații.', rau: 'Orice sunet se naște când ceva vibrează, adică tremură repede.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Vibrațiile călătoresc prin aer, ca valurile pe apă când arunci o pietricică. Ajung la urechi și noi auzim. Cu cât suntem mai departe, cu atât sunetul se aude mai încet.', s: { obiecte: [{ k: 'toba', e: '🥁', x: 110, y: 160, m: 90 }, { k: 'u1', w: ')))', x: 250, y: 160, m: 60, c: '#fef9c3' }, { k: 'u2', w: ')))', x: 360, y: 160, m: 60, c: '#fef9c3' }, { k: 'ur', e: '👂', x: 500, y: 160, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Sunetul călătorește și prin apă. Delfinii și balenele își trimit sunete unii altora, sub apă.', s: { obiecte: rand([['d1', '🐬', 'delfinul'], ['d2', '🌊', 'prin apă'], ['d3', '🐋', 'balena']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Și prin lucruri tari! Lipește urechea de bancă, iar un coleg bate încet cu degetul la celălalt capăt. Se aude foarte bine!', s: { obiecte: [{ k: 'ur', e: '👂', x: 130, y: 150, m: 80 }, et('banca', 'banca de lemn', 312, 170, '#d6b38a'), { k: 'deg', e: '👆', x: 494, y: 150, m: 80 }] } },
  { c: 'B', q: { text: 'Prin ce poate călători sunetul?', var: ['prin aer, apă, lemn', 'doar prin aer', 'prin nimic'], corect: 'prin aer, apă, lemn', bine: 'Corect! Sunetul trece prin aer, prin apă și prin lucruri tari.', rau: 'Sunetul călătorește prin aer, prin apă și prin lucruri tari, ca lemnul.' } },
  { c: 'B', q: { text: 'Cum se aude un sunet care vine de departe?', var: ['mai încet', 'mai tare'], corect: 'mai încet', bine: 'Bravo! De departe, sunetul se aude mai încet.', rau: 'Cu cât sunetul vine de mai departe, cu atât se aude mai încet.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Facem un telefon cu fir! Luăm două pahare de carton și le legăm cu o sfoară lungă. Întindem bine sfoara.', s: { obiecte: [{ k: 'p1', e: '🥤', x: 110, y: 160, m: 80 }, { k: 'sf', w: '────────────', x: 312, y: 160, m: 30, c: '#f5deb3' }, { k: 'p2', e: '🥤', x: 514, y: 160, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Vorbești în pahar, iar vibrațiile merg pe sfoară până la celălalt pahar. Colegul te aude, chiar dacă vorbești încet!', s: { obiecte: [{ k: 'p1', e: '🥤', x: 110, y: 160, m: 80 }, { k: 'sf', w: '────────────', x: 312, y: 160, m: 30, c: '#f5deb3', lumina: true }, { k: 'p2', e: '🥤', x: 514, y: 160, m: 80 }] } },
  { c: 'B', q: { text: 'Pe unde merge sunetul la telefonul cu fir?', var: ['pe sfoară', 'prin lumină', 'prin pământ'], corect: 'pe sfoară', bine: 'Corect! Vibrațiile călătoresc pe sfoara întinsă.', rau: 'Vibrațiile merg pe sfoară, de la un pahar la altul.' } },
  { c: 'B', poza: 'arata', t: 'Sunetele foarte puternice ne pot răni urechile. Nu țipăm la urechea cuiva și nu ascultăm muzica prea tare în căști.', s: { obiecte: [{ k: 'cas', e: '🎧', x: 220, y: 150, m: 90 }, { k: 'vol', e: '🔉', l: 'mai încet', x: 404, y: 150, m: 90 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: sunetul se naște din vibrații și călătorește prin aer, prin apă și prin lucruri tari.', s: { obiecte: [], card: { titlu: '⭐ Sunetul', randuri: ['Sunetul se naște din vibrații.', 'Călătorește prin aer, apă și solide.', 'Avem grijă de urechi!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Sunetul se naște când ceva vibrează și călătorește prin aer, apă și lucruri tari.' });
  return [
    e('Ce face pielea tobei când o lovim?', 'vibrează', ['se topește', 'se colorează']),
    e('Ce vibrează în gât când vorbim?', 'corzile vocale', ['dinții', 'părul']),
    e('Cum ajunge la noi sunetul unei viori?', 'prin aer', ['prin lumină', 'nu ajunge']),
    e('Se aud sunete sub apă?', 'da', ['nu']),
    e('Cum se aude un sunet care vine de departe?', 'mai încet', ['mai tare']),
    e('Ce e bine pentru urechile noastre?', 'muzica mai încet', ['muzica foarte tare', 'țipetele la ureche']),
  ];
}
