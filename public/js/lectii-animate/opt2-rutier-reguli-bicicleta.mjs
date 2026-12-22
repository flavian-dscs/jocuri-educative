// Opțional „Educație pentru prevenirea riscului rutier”, clasa a II-a: Pe bicicletă – riscuri (viteză, teren alunecos,
// trafic, fără mâini, doi pe bicicletă) și reguli (cască, bicicletă verificată, lumini, mers pe dreapta, traversare pe jos). Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-rutier-reguli-bicicleta', titlu: 'Pe bicicletă: reguli și pericole', icon: '🚴', clasa: 2, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-prevenirea-riscului-rutier-reguli-bicicleta'] };
export const CAPITOLE = ['Pornim', 'Pericole', 'Bicicleta în regulă', 'Reguli pe drum', 'Regula'];

const BICI = { k: 'bici', e: '🚲', x: 312, y: 190, m: 150 };
const eticheta = (k, w, x, y) => ({ k, w, box: true, bg: '#fff', c: '#333', x, y, m: 22 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi vorbim despre plimbarea cu bicicleta: ce pericole există și ce reguli respectăm.', s: { obiecte: [{ k: 'ciclist', e: '🚴', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu merg cu bicicleta în parc. E cel mai frumos lucru!' },
  { c: 'B', poza: 'arata', t: 'Plimbarea cu bicicleta este sănătoasă și veselă. Ca să rămână așa, trebuie să știm regulile.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce pericole pot fi? Viteza prea mare, mai ales la vale. Gropile, pietrișul, frunzele ude și gheața, pe care roata alunecă.', s: { obiecte: [{ k: 'vale', e: '⛰️', l: 'la vale', x: 120, y: 170, m: 90 }, { k: 'pietre', e: '🪨', l: 'pietriș', x: 250, y: 170, m: 80 }, { k: 'frunze', e: '🍂', l: 'frunze ude', x: 380, y: 170, m: 80 }, { k: 'gheata', e: '🧊', l: 'gheață', x: 510, y: 170, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Un alt pericol este mersul printre mașini. Pe drumurile publice, legea le dă voie să meargă cu bicicleta doar copiilor de la paisprezece ani în sus. Tu te plimbi în parc, în curte sau pe aleile fără mașini.', s: { obiecte: [{ k: 'strada', e: '🚗', l: 'printre mașini', x: 200, y: 170, m: 100, tai: true }, { k: 'parc', e: '🌳', l: 'în parc', x: 424, y: 170, m: 110, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'Alte pericole: mersul fără mâini pe ghidon, doi copii pe o bicicletă făcută pentru unul, căștile cu muzică în urechi sau o bicicletă cu frânele stricate.', s: { obiecte: [{ k: 'casti', e: '🎧', x: 200, y: 170, m: 90, tai: true }, { k: 'doi', e: '🧒🧒', l: 'doi pe o bicicletă', x: 424, y: 170, m: 80, tai: true }] } },
  { c: 'B', q: { text: 'Care este un pericol pe bicicletă?', var: ['viteza prea mare la vale', 'casca pe cap', 'frânele bune'], corect: 'viteza prea mare la vale', bine: 'Corect! La vale mergem încet și frânăm ușor.', rau: 'Casca și frânele bune ne apără. Pericolul este viteza prea mare, mai ales la vale.' }, s: { obiecte: [{ k: 'vale', e: '⛰️', x: 312, y: 170, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte de plimbare, verificăm bicicleta împreună cu un adult: frânele, roțile umflate, lanțul și ghidonul strâns bine.', s: { obiecte: [BICI, eticheta('frane', 'frâne', 130, 80), eticheta('roti', 'roți umflate', 312, 60), eticheta('lant', 'lanț', 494, 80)] } },
  { c: 'B', poza: 'arata', t: 'Bicicleta are nevoie de sonerie, de o lumină albă în față, de o lumină roșie în spate și de elemente care strălucesc în lumină, numite catadioptri.', s: { obiecte: [BICI, eticheta('sonerie', '🔔 sonerie', 130, 70), eticheta('fata', '⚪ lumină albă – față', 400, 60), eticheta('spate', '🔴 lumină roșie – spate', 400, 110)] } },
  { c: 'B', poza: 'arata', t: 'Iar pe cap, mereu cască! Casca trebuie să fie pe măsura ta și cu catarama prinsă.', s: { obiecte: [{ k: 'casca', e: '⛑️', x: 312, y: 170, m: 140, lumina: true }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu uit uneori să închid catarama.' },
  { c: 'B', poza: 'arata', t: 'Atunci roagă un adult să te verifice. O cască neprinsă poate să cadă de pe cap și nu te mai apără.' },
  { c: 'B', q: { text: 'Ce purtăm mereu când mergem cu bicicleta?', var: ['cască', 'pălărie de soare', 'ochelari de înot'], corect: 'cască', bine: 'Bravo! Casca ne apără capul.', rau: 'Pe bicicletă purtăm mereu cască, cu catarama prinsă.' }, s: { obiecte: [{ k: 'casca', e: '⛑️', x: 312, y: 170, m: 120 }] } },
  { c: 'B', q: { text: 'Ce verificăm înainte de plimbare?', var: ['frânele și roțile', 'culoarea bicicletei', 'câte abțibilduri are'], corect: 'frânele și roțile', bine: 'Perfect! O bicicletă verificată e o bicicletă sigură.', rau: 'Înainte de plimbare verificăm frânele, roțile, lanțul și ghidonul.' }, s: { obiecte: [BICI] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe alee mergem pe partea dreaptă, cu viteză mică. Ținem amândouă mâinile pe ghidon.', s: { obiecte: [{ k: 'ciclist', e: '🚴', l: 'pe dreapta', x: 420, y: 170, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Când vrem să cotim, ne uităm în jur și arătăm cu brațul încotro mergem. Cu cealaltă mână ținem bine ghidonul.', s: { obiecte: [{ k: 'st', e: '👈', l: 'la stânga', x: 200, y: 170, m: 90 }, { k: 'dr', e: '👉', l: 'la dreapta', x: 424, y: 170, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Pe alei avem grijă de pietoni. Sunăm din sonerie din timp, încetinim și îi ocolim cu grijă.', s: { obiecte: [{ k: 'sonerie', e: '🔔', x: 200, y: 170, m: 90 }, { k: 'pieton', e: '🚶', x: 424, y: 170, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Ca să traversăm strada, coborâm de pe bicicletă și o împingem pe trecerea de pietoni.', s: { obiecte: [{ k: 'zebra', box: true, w: '▮ ▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 312, y: 230, m: 44 }, { k: 'om', e: '🚶', x: 270, y: 120, m: 90 }, { k: 'bici', e: '🚲', x: 370, y: 130, m: 80 }] } },
  { c: 'B', q: { text: 'Cum traversezi strada când ai bicicleta cu tine?', var: ['cobor și o împing pe trecere', 'pedalez repede printre mașini', 'merg fără mâini'], corect: 'cobor și o împing pe trecere', bine: 'Corect! Pe trecere suntem pietoni și împingem bicicleta.', rau: 'Strada o traversăm pe jos, pe trecerea de pietoni, împingând bicicleta.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: acasă, verifică bicicleta împreună cu un adult. Apasă frânele, sună din sonerie, aprinde luminile și încearcă-ți casca. Bifează pe o listă tot ce este în regulă.', s: { obiecte: [{ k: 'lista', e: '📋', x: 200, y: 170, m: 110 }, { k: 'bif', e: '✅', x: 424, y: 170, m: 100 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile bicicliștilor!', s: { obiecte: [], card: { titlu: '⭐ Pe bicicletă', randuri: ['Mereu cu cască, prinsă bine', 'Frâne, sonerie, lumini, catadioptri', 'În parc și pe alei, cu viteză mică', 'Ambele mâini pe ghidon, un singur copil', 'Strada o traversez pe jos, împingând bicicleta'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Cască pe cap, bicicletă verificată, viteză mică, ambele mâini pe ghidon. Strada o traversăm pe jos.' });
  return [
    e('Pe bicicletă, pe cap porți...', 'cască', ['căciulă de baie', 'coroană']),
    e('Lumina din fața bicicletei este...', 'albă', ['roșie', 'verde']),
    e('Lumina din spatele bicicletei este...', 'roșie', ['albă', 'albastră']),
    e('Pe ghidon ții...', 'amândouă mâinile', ['nicio mână', 'telefonul']),
    e('La vale, cu bicicleta, mergi...', 'încet, frânând ușor', ['cât mai repede', 'fără mâini']),
    e('Pe o bicicletă pentru un copil merge...', 'un singur copil', ['doi copii', 'trei copii']),
    e('Pietrișul și frunzele ude sunt periculoase pentru că...', 'roata alunecă', ['fac zgomot', 'sunt colorate']),
    e('Vrei să cotești la stânga. Ce faci?', 'mă uit și arăt cu brațul', ['cotesc brusc', 'închid ochii']),
    e('Pe trecerea de pietoni, bicicleta...', 'o împingi', ['o conduci repede', 'o lași acolo']),
  ];
}
