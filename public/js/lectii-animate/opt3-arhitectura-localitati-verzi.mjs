// Opțional „De-a arhitectura”, clasa a III-a: Localități verzi – dezvoltarea echilibrată, energia regenerabilă (soare, vânt,
// apă), monitorizarea consumului de resurse și a deșeurilor în familie, proiectul „Comunitatea noastră”. Profesor: Penso.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-arhitectura-localitati-verzi', titlu: 'Localități verzi: dezvoltare echilibrată și energie regenerabilă', icon: '🌱', clasa: 3, materie: 'de-a-arhitectura', mascota: 'penso', catalog: null, joc: '/games/quiz-arena/', programa: ['3-de-a-arhitectura-localitati-verzi'] };
export const CAPITOLE = ['Pornim', 'Dezvoltarea echilibrată', 'Energia regenerabilă', 'Resursele familiei', 'Comunitatea noastră', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const BALANTA = [{ k: 'bal', e: '⚖️', x: 312, y: 150, m: 140 }, et('azi', 'ce ne trebuie azi', 130, 280, '#fde68a', 22), et('maine', 'natura pentru mâine', 494, 280, '#bbf7d0', 22)];
const REGEN = [{ k: 'soare', e: '☀️', l: 'panouri solare', x: 130, y: 130, m: 90 }, { k: 'vant', e: '🌬️', l: 'turbine eoliene', x: 312, y: 130, m: 90 }, { k: 'apa', e: '💧', l: 'hidrocentrale', x: 494, y: 130, m: 90 }];
const SE_TERMINA = [{ k: 'carb', e: '⛏️', l: 'cărbune', x: 150, y: 270, m: 60 }, { k: 'pet', e: '🛢️', l: 'petrol', x: 312, y: 270, m: 60 }, { k: 'gaz', e: '🔥', l: 'gaze', x: 474, y: 270, m: 60 }];
const TABEL = [
  et('h0', 'Săptămâna mea', 312, 40, '#fde68a', 26),
  et('a', '🚿 duș scurt', 140, 110, '#bfdbfe', 22), et('a2', '✔ ✔ ✔', 450, 110, '#ffffff', 22),
  et('l', '💡 lumina stinsă', 140, 180, '#fde68a', 22), et('l2', '✔ ✔', 450, 180, '#ffffff', 22),
  et('d', '♻️ gunoi sortat', 140, 250, '#bbf7d0', 22), et('d2', '✔ ✔ ✔ ✔', 450, 250, '#ffffff', 22),
  et('r', '🛍️ sacoșă refolosită', 140, 320, '#fecdd3', 22), et('r2', '✔', 450, 320, '#ffffff', 22),
];
const COMUNITATE = [
  { k: 'bic', e: '🚲', l: 'piste de biciclete', x: 100, y: 110, m: 70 }, { k: 'pan', e: '☀️', l: 'panouri solare', x: 240, y: 110, m: 70 }, { k: 'par', e: '🌳', l: 'parcuri', x: 384, y: 110, m: 70 },
  { k: 'rec', e: '♻️', l: 'reciclare', x: 524, y: 110, m: 70 }, { k: 'bus', e: '🚌', l: 'autobuze electrice', x: 200, y: 260, m: 70 }, { k: 'gr', e: '🥕', l: 'grădini', x: 424, y: 260, m: 70 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Îmi place să pictez cu verde: copaci, iarbă, frunze. Azi ne imaginăm o localitate verde, în care oamenii și natura trăiesc bine împreună.' },
  { c: 'C', poza: 'gandeste', t: 'O localitate verde? Adică vopsită toată în verde?' },
  { c: 'B', poza: 'bucuros', t: 'Nu chiar! Verde înseamnă că are grijă de natură: are aer curat, folosește cu măsură apa și energia și nu risipește nimic.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Dezvoltarea echilibrată înseamnă să construim ce ne trebuie azi, fără să stricăm natura și fără să lăsăm copiii de mâine fără apă curată, fără păduri și fără aer bun.', s: { obiecte: BALANTA } },
  { c: 'B', poza: 'arata', t: 'Este ca o balanță: pe un taler sunt casele, drumurile și fabricile de care avem nevoie, pe celălalt sunt natura și resursele ei. Le ținem în echilibru.' },
  { c: 'B', poza: 'arata', t: 'Natura din localitate contează mult. Copacii curăță aerul și fac umbră vara, iar parcurile sunt locuri de joacă și de odihnă pentru toți.', s: { obiecte: [{ k: 'cop', e: '🌳', l: 'aer curat, umbră', x: 200, y: 160, m: 120 }, { k: 'parc', e: '🏞️', l: 'joacă și odihnă', x: 430, y: 160, m: 120 }] } },
  { c: 'B', q: { text: 'Ce înseamnă dezvoltarea echilibrată?', var: ['construim ce ne trebuie, cu grijă pentru natură', 'tăiem toți copacii pentru clădiri', 'nu mai construim nimic niciodată'], corect: 'construim ce ne trebuie, cu grijă pentru natură', bine: 'Corect! Ținem în echilibru nevoile oamenilor și natura.', rau: 'Nu tăiem tot și nici nu ne oprim din construit. Construim ce ne trebuie, cu grijă pentru natură.' }, s: { obiecte: BALANTA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O localitate are nevoie de multă energie: pentru lumină, căldură și mașini. Cărbunele, petrolul și gazele se vor termina într-o zi, iar când le ardem murdărim aerul.', s: { obiecte: SE_TERMINA } },
  { c: 'B', poza: 'arata', t: 'Energia regenerabilă vine din surse care nu se termină: soarele, vântul și apa care curge. Panourile solare prind lumina, turbinele eoliene se învârt în vânt, iar hidrocentralele folosesc apa râurilor.', s: { obiecte: [...REGEN, ...SE_TERMINA] } },
  { c: 'B', q: { text: 'Care este o sursă de energie regenerabilă?', var: ['soarele', 'cărbunele', 'petrolul'], corect: 'soarele', bine: 'Bravo! Soarele va străluci încă foarte, foarte mult timp, iar energia lui nu se termină.', rau: 'Cărbunele și petrolul se vor termina. Soarele este o sursă regenerabilă.' }, s: { obiecte: cu([...REGEN, ...SE_TERMINA], 'soare', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Într-o localitate verde, casele au panouri solare pe acoperiș, iar clădirile sunt bine izolate, ca să nu piardă căldura iarna. Oamenii merg mai des pe jos, cu bicicleta sau cu transportul în comun.', s: { obiecte: [{ k: 'casa', e: '🏠', l: 'panouri pe acoperiș', x: 150, y: 150, m: 100 }, { k: 'bic', e: '🚲', l: 'bicicleta', x: 312, y: 150, m: 100 }, { k: 'bus', e: '🚌', l: 'autobuzul', x: 474, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Ce prinde lumina Soarelui și o face curent electric?', var: ['panoul solar', 'coșul de fum', 'tunelul'], corect: 'panoul solar', bine: 'Corect! Panourile solare transformă lumina în curent electric.', rau: 'Coșul de fum și tunelul nu fac curent. Panoul solar transformă lumina Soarelui în curent electric.' }, s: { obiecte: REGEN } },
  { cap: 3, c: 'B', poza: 'arata', t: 'O localitate verde începe din fiecare casă. Hai să fim detectivi ai resurselor în familie, timp de o săptămână! Facem un tabel și punem o bifă de fiecare dată când economisim ceva.', s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'O bifă pentru un duș scurt. O bifă când stingem lumina într-o cameră goală. O bifă când sortăm gunoiul. O bifă când mergem la cumpărături cu sacoșa de acasă.' },
  { c: 'B', poza: 'arata', t: 'Ține minte cum sortăm gunoiul: hârtia și cartonul la albastru, plasticul și metalul la galben, sticla la verde.', s: { obiecte: [{ ...et('g1', 'hârtie', 150, 150, '#1e88e5', 26), c: '#fff' }, et('g2', 'plastic, metal', 312, 150, '#fdd835', 26), { ...et('g3', 'sticlă', 474, 150, '#43a047', 26), c: '#fff' }] } },
  { c: 'C', poza: 'gandeste', t: 'Și la sfârșit numărăm bifele?', s: { obiecte: TABEL } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Numărați-le împreună cu familia și alegeți un obicei bun de păstrat. Apoi încercați să adunați mai multe bife în săptămâna următoare.' },
  { c: 'B', q: { text: 'Ce poți face acasă ca să economisești curent?', var: ['sting lumina când ies din cameră', 'las televizorul pornit toată ziua', 'deschid frigiderul des'], corect: 'sting lumina când ies din cameră', bine: 'Bravo! Un gest mic, făcut zilnic, contează mult.', rau: 'Televizorul pornit și frigiderul deschis consumă curent degeaba. Stinge lumina când ieși din cameră.' }, s: { obiecte: cu(TABEL, ['l', 'l2'], { lumina: true }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, proiectul clasei: Comunitatea noastră! Fiecare grupă desenează localitatea în care și-ar dori să trăiască. Cum arată străzile? Unde sunt parcurile? De unde vine energia?', s: { obiecte: COMUNITATE } },
  { c: 'B', poza: 'arata', t: 'Puteți pune piste pentru biciclete, panouri solare, parcuri mari, grădini, centre de reciclare și autobuze electrice. Apoi prezentați planul colegilor.' },
  { c: 'C', poza: 'bucuros', t: 'În comunitatea noastră, fiecare stradă are copaci, iar pe acoperișul școlii punem panouri solare!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Nu uitați nici de oameni: școala, magazinul și locul de joacă să fie aproape de case, ca să ajungem la ele pe jos.' },
  { c: 'B', q: { text: 'Ce ai pune într-o localitate verde?', var: ['piste de biciclete și parcuri', 'mai multe fabrici fumegânde', 'gunoi lăsat pe stradă'], corect: 'piste de biciclete și parcuri', bine: 'Perfect! Așa localitatea are aer curat și oameni sănătoși.', rau: 'Fumul și gunoiul strică aerul și natura. Într-o localitate verde punem piste de biciclete și parcuri.' }, s: { obiecte: COMUNITATE } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum arată o localitate verde!', s: { obiecte: [], card: { titlu: '⭐ Localități verzi', randuri: ['Construim ce ne trebuie, cu grijă pentru natură.', 'Energia regenerabilă vine de la soare, vânt și apă.', 'Economisim apa și curentul și sortăm gunoiul, chiar de acasă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Energia regenerabilă vine de la soare, vânt și apă. O localitate verde nu risipește.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care sursă de energie NU se termină?', 'vântul', ['cărbunele', 'petrolul']),
    e('Turbinele eoliene folosesc...', 'vântul', ['zăpada', 'nisipul']),
    e('Hidrocentralele folosesc...', 'apa care curge', ['lumina lunii', 'focul']),
    e('Dezvoltarea echilibrată ține în echilibru...', 'nevoile oamenilor și natura', ['doar clădirile', 'doar mașinile'], 'Construim ce ne trebuie, cu grijă pentru natură.'),
    e('Cum economisești apa?', 'fac un duș scurt', ['las robinetul deschis', 'umplu cada de mai multe ori'], 'Un duș scurt economisește multă apă.'),
    e('O casă bine izolată iarna...', 'nu pierde căldura', ['se răcește repede', 'are ferestrele deschise'], 'Izolația ține căldura în casă.'),
    e('Cu ce mergem la cumpărături într-o familie verde?', 'cu sacoșa de acasă', ['cu o pungă nouă de fiecare dată', 'cu mâinile pline de ambalaje'], 'Refolosim sacoșa și nu risipim.'),
    e('Când ardem cărbune și petrol...', 'murdărim aerul', ['curățăm aerul', 'creștem copaci'], 'Arderea lor murdărește aerul.'),
    e('Într-o localitate verde, oamenii merg des...', 'pe jos sau cu bicicleta', ['doar cu mașina', 'doar cu avionul'], 'Mersul pe jos și bicicleta nu murdăresc aerul.'),
  ];
}
