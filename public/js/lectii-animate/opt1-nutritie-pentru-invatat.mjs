// Educație nutrițională (opțional), clasa I: Mâncarea pentru învățat. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-nutritie-pentru-invatat', titlu: 'Mâncarea pentru învățat', icon: '🧠', clasa: 1, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-nutritionala-mancare-pentru-invatat'] };
export const CAPITOLE = ['Pornim', 'Energie lentă', 'Grăsimi bune', 'Prea mult zahăr', 'Regula'];

const LENTE = rand([['ovaz', '🥣', 'fulgi de ovăz'], ['paine', '🍞', 'pâine integrală'], ['orez', '🍚', 'orez brun']], 150, { m: 90 });
const OMEGA = rand([['somon', '🐟', 'somon'], ['macrou', '🐠', 'macrou'], ['nuci', '🌰', 'nuci'], ['in', '🌱', 'semințe de in']], 150, { m: 80 });
const VALURI = [
  { k: 'lent', box: true, w: '🐢 ovăz: energie ca un drum drept ➖➖➖', bg: '#e8f5e9', c: '#2e7d32', x: 312, y: 100, m: 26 },
  { k: 'rapid', box: true, w: '🎢 dulciuri: sus repede, jos repede 📈📉', bg: '#ffebee', c: '#c62828', x: 312, y: 220, m: 26 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Știai că și creierul are nevoie de mâncare? Azi aflăm ce îl ajută să învețe.', s: { obiecte: [{ k: 'creier', e: '🧠', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Creierul mănâncă? Dar nu are gură!' },
  { c: 'B', poza: 'bucuros', t: 'Nu are gură, dar primește energie din tot ce mâncăm. Când învățăm, creierul lucrează mult și are nevoie de energie toată ziua.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cea mai bună energie pentru învățat o dau carbohidrații complecși. Ei sunt în fulgii de ovăz, în pâinea integrală și în orezul brun.', s: { obiecte: LENTE } },
  { c: 'B', poza: 'arata', t: 'Ei dau energie încet, puțin câte puțin, ca o lumânare care arde mult timp. Așa putem fi atenți toată ora.', s: { obiecte: [...cu(LENTE, ['ovaz', 'paine', 'orez'], { lumina: true }), { k: 'lum', e: '🕯️', x: 312, y: 290, m: 60 }] } },
  { c: 'B', poza: 'arata', t: 'De aceea e important micul dejun, înainte de școală. De exemplu, fulgi de ovăz cu lapte și un fruct.', s: { obiecte: [{ k: 'ovaz', e: '🥣', x: 230, y: 160, m: 110 }, { k: 'mar', e: '🍎', x: 420, y: 160, m: 100 }] } },
  { c: 'B', q: { text: 'Ce mic dejun te ajută să fii atent la școală?', var: ['fulgi de ovăz cu lapte și un fruct', 'o ciocolată mare', 'nimic'], corect: 'fulgi de ovăz cu lapte și un fruct', bine: 'Bravo! Ovăzul îți dă energie toată dimineața.', rau: 'Fulgii de ovăz cu lapte și un fruct ne dau energie multă vreme.' }, s: { obiecte: LENTE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Creierul iubește și niște grăsimi bune, care se numesc Omega trei. Le găsim în pește, cum sunt somonul și macroul.', s: { obiecte: [...cu(OMEGA, ['somon', 'macrou'], { lumina: true }), { k: 'eticheta', box: true, w: '🧠 Omega-3', bg: '#e3f2fd', c: '#1565c0', x: 312, y: 290, m: 28 }] } },
  { c: 'B', poza: 'arata', t: 'Le găsim și în nuci și în semințele de in. Nucile au chiar forma unui creier mic!', s: { obiecte: [...cu(OMEGA, ['nuci', 'in'], { lumina: true }), { k: 'eticheta', box: true, w: '🧠 Omega-3', bg: '#e3f2fd', c: '#1565c0', x: 312, y: 290, m: 28 }] } },
  { c: 'C', poza: 'bucuros', t: 'Bunica pune nuci în cozonac!' },
  { c: 'B', q: { text: 'Care aliment are grăsimi bune pentru creier?', var: ['nucile', 'bomboanele', 'sucul acidulat'], corect: 'nucile', bine: 'Corect! Nucile sunt bune pentru creier.', rau: 'Nucile, somonul, macroul și semințele de in au grăsimi bune pentru creier.' }, s: { obiecte: OMEGA } },
  { c: 'B', q: { text: 'În ce pește găsim grăsimi bune pentru creier?', var: ['în somon', 'în peștele de ciocolată', 'în peștele de jucărie'], corect: 'în somon', bine: 'Bravo! Somonul și macroul sunt pești buni pentru creier.', rau: 'Somonul și macroul au grăsimi bune pentru creier.' }, s: { obiecte: cu(OMEGA, ['somon', 'macrou'], { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Dulciurile, cum sunt bomboanele și sucurile dulci, au mult zahăr. Zahărul ne dă energie foarte repede, dar ea se termină tot foarte repede.', s: { obiecte: VALURI } },
  { c: 'B', poza: 'arata', t: 'Întâi ne simțim plini de energie, apoi deodată obosiți și neatenți. Zahărul din sânge urcă repede și coboară repede, ca un vagonet în parcul de distracții.', s: { obiecte: cu(VALURI, 'rapid', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Atunci la pauză e mai bine să mănânc un măr decât o ciocolată?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Un măr, câteva nuci sau un sandviș cu pâine integrală te țin atent până la sfârșitul orelor.', s: { obiecte: rand([['mar', '🍎', 'măr'], ['nuci', '🌰', 'nuci'], ['sandvis', '🥪', 'sandviș']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce se întâmplă după multe dulciuri?', var: ['energie repede, apoi oboseală', 'energie toată ziua', 'creștem aripi'], corect: 'energie repede, apoi oboseală', bine: 'Perfect! De aceea dulciurile le mâncăm rar și puțin.', rau: 'Zahărul dă energie repede, dar ea se termină repede și ne simțim obosiți.' }, s: { obiecte: VALURI } },
  { c: 'B', poza: 'arata', t: 'Și nu uita de apă! Și creierul are nevoie de apă ca să lucreze bine.', s: { obiecte: [{ k: 'apa', e: '💧', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează gustarea ta pentru o zi de școală. Alege din ce ai învățat azi: un fruct, pâine integrală, nuci și o sticluță cu apă.', s: { obiecte: rand([['mar', '🍎', 'fruct'], ['paine', '🍞', 'pâine integrală'], ['apa', '💧', 'apă']], 160, { m: 90 }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce mâncăm ca să învățăm bine!', s: { obiecte: [], card: { titlu: '⭐ Mâncare pentru învățat', randuri: ['🥣 Ovăz, pâine integrală, orez brun', '🐟 Somon, macrou, nuci, semințe de in', '🍬 Dulciuri – puțin și rar', '💧 Apă pentru creier'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Ovăzul și pâinea integrală dau energie lentă. Peștele și nucile au grăsimi bune. Dulciurile – rar.' });
  return [
    e('🥣 Fulgii de ovăz dau energie...', 'încet, multă vreme', ['doar un minut', 'deloc']),
    e('🍞 Pentru învățat alegem pâinea...', 'integrală', ['cu mult zahăr', 'mucegăită']),
    e('🍚 Orezul brun este un carbohidrat...', 'complex', ['de jucărie', 'înghețat']),
    e('🌰 Nucile sunt bune pentru...', 'creier', ['pantofi', 'biciclete']),
    e('🐟 Macroul este...', 'un pește', ['o legumă', 'un dulce']),
    e('🍬 Multe dulciuri ne fac...', 'obosiți după puțin timp', ['atenți toată ziua', 'mai înalți']),
    e('🌅 Ce masă nu sărim înainte de școală?', 'micul dejun', ['cina', 'gustarea de noapte']),
    e('🍎 La pauză, o gustare bună este...', 'un măr', ['o pungă de bomboane', 'un suc energizant']),
    e('💧 Creierul are nevoie și de...', 'apă', ['suc acidulat', 'cafea']),
  ];
}
