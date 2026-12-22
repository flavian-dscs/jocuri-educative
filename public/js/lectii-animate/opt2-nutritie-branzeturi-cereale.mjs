// Educație nutrițională (opțional), clasa a II-a: Brânzeturile maturate și cerealele. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-nutritie-branzeturi-cereale', titlu: 'Brânzeturile maturate și cerealele', icon: '🧀', clasa: 2, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-educatie-nutritionala-lactate-maturate-cereale'] };
export const CAPITOLE = ['Pornim', 'Brânzeturile maturate', 'Cerealele', 'Micul dejun', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const BRANZA = rand([['telemea', '🧀', 'telemea'], ['cascaval', '🧀', 'cașcaval'], ['parmezan', '🧀', 'parmezan']], 150, { m: 90 });
const CEREALE = rand([['paine', '🍞', 'pâine'], ['paste', '🍝', 'paste'], ['orez', '🍚', 'orez'], ['ovaz', '🥣', 'fulgi de ovăz'], ['quinoa', '🌾', 'quinoa']], 150, { m: 75 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre brânzeturi și despre alimentele făcute din cereale.', s: { obiecte: rand([['b', '🧀'], ['p', '🍞']], 160, { m: 120 }) } },
  { c: 'C', poza: 'gandeste', t: 'Brânza se face tot din lapte, nu?' },
  { c: 'B', poza: 'arata', t: 'Da! Brânza se face din lapte. Unele brânzeturi se mănâncă proaspete, iar altele sunt lăsate să se maturizeze.', s: { obiecte: [{ k: 'lapte', e: '🥛', x: 200, y: 150, m: 100 }, { k: 's', e: '➡️', x: 312, y: 150, m: 60 }, { k: 'branza', e: '🧀', x: 424, y: 150, m: 100 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Maturată înseamnă că brânza a stat mult timp la păstrat, săptămâni sau chiar luni. Așa devine mai tare și are un gust mai puternic.', s: { obiecte: [{ k: 'cal', e: '🗓️', x: 230, y: 150, m: 100 }, { k: 'branza', e: '🧀', x: 420, y: 150, m: 100 }, et('mat', 'mai tare, gust mai puternic', 312, 300, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Brânzeturi maturate sunt telemeaua, cașcavalul și parmezanul.', s: { obiecte: BRANZA } },
  { c: 'B', poza: 'arata', t: 'Telemeaua stă în saramură, adică în apă cu sare. Cașcavalul se topește frumos. Parmezanul e foarte tare și se rade peste paste.', s: { obiecte: cu(BRANZA, ['telemea', 'cascaval', 'parmezan'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă brânză maturată?', var: ['brânză lăsată mult timp să se maturizeze', 'brânză făcută chiar azi', 'brânză făcută din fructe'], corect: 'brânză lăsată mult timp să se maturizeze', bine: 'Corect! Așa devine mai tare și mai gustoasă.', rau: 'Brânza maturată a stat mult timp la păstrat, săptămâni sau luni.' }, s: { obiecte: BRANZA } },
  { c: 'B', poza: 'arata', t: 'Brânzeturile au calciu, care ne face oasele și dinții puternici. Dar sunt sărate, așa că mâncăm din ele porții mici.', s: { obiecte: [{ k: 'dinte', e: '🦷', l: 'dinți', x: 200, y: 150, m: 90 }, { k: 'os', e: '🦴', l: 'oase', x: 424, y: 150, m: 90 }, et('sare', '🧂 sunt sărate: porții mici', 312, 300, '#fecdd3')] } },
  { c: 'B', q: { text: 'Ce ne dă brânza?', var: ['calciu pentru oase și dinți', 'doar zahăr', 'nimic bun'], corect: 'calciu pentru oase și dinți', bine: 'Bravo! Calciul ne face oasele și dinții puternici.', rau: 'Brânza are calciu, care ne ajută oasele și dinții. O mâncăm în porții mici, pentru că e sărată.' }, s: { obiecte: [{ k: 'branza', e: '🧀', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cerealele sunt plante ca grâul, orezul, ovăzul și porumbul. Din boabele lor se fac multe alimente.', s: { obiecte: rand([['grau', '🌾', 'grâu'], ['orez', '🍚', 'orez'], ['ovaz', '🌾', 'ovăz'], ['porumb', '🌽', 'porumb']], 150, { m: 85 }) } },
  { c: 'B', poza: 'arata', t: 'Din grâu se face pâinea. Din grâul dur se fac pastele. Orezul îl fierbem, iar din ovăz se fac fulgii de ovăz.', s: { obiecte: CEREALE.slice(0, 4) } },
  { c: 'C', poza: 'gandeste', t: 'Am auzit și de quinoa. Ce e?' },
  { c: 'B', poza: 'arata', t: 'Quinoa este o plantă cu semințe mici, care se gătesc la fel ca orezul. Ea vine de departe, din America de Sud.', s: { obiecte: cu(CEREALE, 'quinoa', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cerealele ne dau energie pentru joacă și pentru învățat. Pâinea și pastele integrale ne dau și fibre, care ajută burtica.', s: { obiecte: [...CEREALE, et('en', '⚡ energie', 200, 290, '#bbf7d0'), et('fibre', '🌾 fibre', 424, 290, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Din ce se fac pastele?', var: ['din grâu dur', 'din lapte', 'din fructe'], corect: 'din grâu dur', bine: 'Corect! Pastele se fac din făină de grâu dur.', rau: 'Pastele se fac din grâu dur, o cereală.' }, s: { obiecte: [{ k: 'paste', e: '🍝', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La micul dejun, mulți copii mănâncă biscuiți sau cereale cu lapte. Unele dintre ele au foarte mult zahăr.', s: { obiecte: [{ k: 'bisc', e: '🍪', l: 'biscuiți', x: 200, y: 150, m: 100 }, { k: 'cer', e: '🥣', l: 'cereale', x: 424, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Alege mai des fulgi de ovăz sau cereale cu puțin zahăr. Un adult te ajută să citești ce scrie pe cutie.', s: { obiecte: [{ k: 'ovaz', e: '🥣', l: 'fulgi de ovăz', x: 200, y: 150, m: 100 }, { k: 'lupa', e: '🔍', l: 'citim cutia', x: 424, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Care mic dejun ne dă energie toată dimineața?', var: ['fulgi de ovăz cu lapte și fructe', 'doar biscuiți cu cremă', 'nimic'], corect: 'fulgi de ovăz cu lapte și fructe', bine: 'Perfect! Ovăzul, laptele și fructele ne țin în putere până la prânz.', rau: 'Fulgii de ovăz cu lapte și fructe ne dau energie mai mult timp decât biscuiții cu cremă.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează un mic dejun bun. Pune o felie de pâine, o bucățică de brânză și o legumă.', s: { obiecte: [{ k: 'foaie', e: '📄', x: 230, y: 150, m: 110 }, { k: 'creion', e: '🖍️', x: 420, y: 150, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez pâine cu telemea și castraveți!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Brânzeturi și cereale', randuri: ['Maturate: telemea, cașcaval, parmezan', 'Brânza are calciu, dar e sărată', 'Cereale: pâine, paste, orez, ovăz, quinoa', 'Alegem cereale cu puțin zahăr'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Brânzeturile maturate au stat mult la păstrat. Cerealele ne dau energie.' });
  return [
    e('🧀 Brânza se face din...', 'lapte', ['grâu', 'ouă']),
    e('Telemeaua se păstrează în...', 'saramură', ['suc', 'zahăr']),
    e('Care brânză e foarte tare și se rade?', 'parmezanul', ['brânza proaspătă de vaci', 'iaurtul']),
    e('🦷 Brânza ajută oasele și dinții pentru că are...', 'calciu', ['zahăr', 'cofeină']),
    e('🍞 Pâinea se face din...', 'grâu', ['lapte', 'carne']),
    e('🥣 Fulgii de ovăz sunt făcuți din...', 'ovăz', ['orez', 'porumb']),
    e('Cerealele ne dau...', 'energie', ['somn', 'sete']),
    e('La micul dejun alegem cereale cu...', 'puțin zahăr', ['mult zahăr', 'cremă multă']),
    e('Quinoa se gătește la fel ca...', 'orezul', ['cașcavalul', 'oul']),
  ];
}
