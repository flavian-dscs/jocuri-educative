// Comunicare în limba română, clasa a II-a: Citim cu intonație – punctul (vocea coboară), semnul întrebării
// (vocea urcă), semnul exclamării (bucurie, mirare, chemare: vocea puternică, cu emoție); aceleași cuvinte cu
// semne diferite; dialogul citit expresiv, cu două puncte și linia de dialog. Continuă lecțiile cp-intonatia și
// cl1-citim-propozitii. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-citim-cu-intonatie', titlu: 'Citim cu intonație', icon: '🎭', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-citim-cu-intonatie'] };
export const CAPITOLE = ['Pornim', 'Semnul exclamării', 'Trei semne, trei voci', 'Dialogul', 'Regula'];

const prop = (k, w, y = 250, bg) => ({ k, w, box: true, m: 30, x: 312, y, bg });
const semn = (w, bg) => ({ k: 'semn', w, box: true, bg, m: 60, x: 540, y: 90 });
const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const ROZ = '#fecdd3';
// un dialog: personajele în stânga, rândurile în dreapta
const rd = (k, w, y, bg) => ({ k, w, box: true, m: 22, x: 360, y, bg });
const DIALOG = [
  { k: 'ari', e: '🦔', x: 70, y: 110, m: 60 },
  { k: 'vev', e: '🐿️', x: 70, y: 260, m: 60 },
  rd('d1', 'Ariciul a strigat:', 40),
  rd('d2', '— Am găsit un măr!', 95, ROZ),
  rd('d3', 'Veverița a întrebat:', 165),
  rd('d4', '— Unde l-ai găsit?', 220, GALBEN),
  rd('d5', 'Ariciul a răspuns:', 290),
  rd('d6', '— Sub pomul cel mare.', 345, ALBASTRU),
];
const lum = (chei) => DIALOG.map((o) => ([].concat(chei).includes(o.k) ? { ...o, lumina: true } : o));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi citim ca niște actori: cu vocea potrivită pentru fiecare semn de la sfârșitul propoziției.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja punctul și semnul întrebării. Mai sunt și alte semne?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Semnul exclamării. Îl punem când spunem ceva cu putere: când ne bucurăm, ne mirăm sau chemăm pe cineva. Ura, am câștigat!', s: { obiecte: [{ k: 'des', e: '🏆', x: 200, y: 110, m: 90 }, semn('!', ROZ), prop('p1', 'Ura, am câștigat!')] } },
  { c: 'B', poza: 'arata', t: 'Ascultă și altele. Ce flori frumoase! Vino repede, Mihai! La semnul exclamării, vocea este mai puternică și plină de emoție.', s: { obiecte: [{ k: 'des', e: '🌷', x: 200, y: 110, m: 90 }, semn('!', ROZ), prop('p1', 'Ce flori frumoase!', 220), prop('p2', 'Vino repede, Mihai!', 320)] } },
  { c: 'B', q: { text: 'Ce semn punem? Ce mare e elefantul_', rostit: 'Ce semn punem la sfârșitul propoziției: Ce mare e elefantul', var: ['!', '?', '.'], corect: '!', bine: 'Bravo! Ne mirăm cât de mare e, deci punem semnul exclamării.', rau: 'Aici ne mirăm, nu întrebăm. Punem semnul exclamării.' }, s: { obiecte: [{ k: 'des', e: '🐘', x: 312, y: 120, m: 110 }, prop('p1', 'Ce mare e elefantul_', 280)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ascultă aceleași cuvinte, cu trei semne diferite. A venit bunica. A venit bunica? A venit bunica!', s: { obiecte: [{ k: 'des', e: '👵', x: 312, y: 60, m: 70 }, prop('a', 'A venit bunica.', 150, ALBASTRU), prop('b', 'A venit bunica?', 240, GALBEN), prop('c', 'A venit bunica!', 330, ROZ)] } },
  { c: 'B', poza: 'arata', t: 'Cu punct, doar spunem ce s-a întâmplat. Cu semnul întrebării, vrem să aflăm. Cu semnul exclamării, ne bucurăm din tot sufletul.', s: { obiecte: [{ k: 'des', e: '👵', x: 312, y: 60, m: 70 }, { ...prop('a', 'A venit bunica.', 150, ALBASTRU), l: 'spunem' }, { ...prop('b', 'A venit bunica?', 240, GALBEN), l: 'întrebăm' }, { ...prop('c', 'A venit bunica!', 330, ROZ), l: 'ne bucurăm', lumina: true }] } },
  { c: 'B', q: { text: 'Te bucuri foarte mult că a venit bunica. Ce semn pui la sfârșit?', rostit: null, var: ['semnul exclamării', 'semnul întrebării', 'punctul'], corect: 'semnul exclamării', bine: 'Corect! Bucuria o arătăm cu semnul exclamării.', rau: 'Când ne bucurăm tare, punem semnul exclamării.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și în dialog citim cu intonație. Două puncte și linia de dialog ne anunță că vorbește un personaj. Ascultă!', s: { obiecte: DIALOG } },
  { c: 'B', poza: 'arata', t: 'Ariciul a strigat: Am găsit un măr! Veverița a întrebat: Unde l-ai găsit? Ariciul a răspuns: Sub pomul cel mare.', s: { obiecte: lum(['d2', 'd4', 'd6']) } },
  { c: 'B', q: { text: 'Cum citim replica: — Am găsit un măr!', rostit: 'Cum citim replica ariciului, cea cu semnul exclamării?', var: ['cu bucurie', 'cu tristețe', 'în șoaptă'], corect: 'cu bucurie', bine: 'Bravo! Ariciul strigă de bucurie, iar semnul exclamării ne arată asta.', rau: 'Ariciul a strigat, iar replica are semnul exclamării. O citim cu bucurie.' }, s: { obiecte: lum('d2') } },
  { c: 'B', q: { text: 'Ce semn are replica veveriței?', rostit: null, var: ['semnul întrebării', 'semnul exclamării', 'punctul'], corect: 'semnul întrebării', bine: 'Corect! Veverița întreabă, deci la sfârșitul replicii vocea urcă.', rau: 'Veverița a întrebat: Unde l-ai găsit? Replica are semnul întrebării.' }, s: { obiecte: lum('d4') } },
  { c: 'C', poza: 'bucuros', t: 'Pot să schimb vocea pentru arici și pentru veveriță, ca la teatru!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Așa citim expresiv. Cine ne ascultă înțelege și ce simt personajele.' },
  { c: 'B', q: { text: 'Câte replici are dialogul?', rostit: 'Câte replici are dialogul dintre arici și veveriță?', var: ['trei', 'două', 'șase'], corect: 'trei', bine: 'Bravo! Trei linii de dialog, deci trei replici.', rau: 'Numără liniile de dialog: sunt trei, deci trei replici.' }, s: { obiecte: lum(['d2', 'd4', 'd6']) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: semnul de la sfârșitul propoziției ne spune cum s-o citim.', s: { obiecte: [], card: { titlu: '⭐ Citim cu intonație', randuri: ['Punctul: spunem ceva, vocea coboară.', 'Semnul întrebării: întrebăm, vocea urcă.', 'Semnul exclamării: bucurie, mirare, chemare.', 'În dialog, fiecare personaj are vocea lui.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spunem: punct. Întrebăm: semnul întrebării. Ne bucurăm sau ne mirăm: semnul exclamării.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce semn punem? Ce frumos cântă privighetoarea_', 'Ce semn punem la sfârșitul propoziției: Ce frumos cântă privighetoarea', '!', ['?', '.']),
    e('Ce semn punem? Unde ai pus cheile_', 'Ce semn punem la sfârșitul propoziției: Unde ai pus cheile', '?', ['!', '.']),
    e('Ce semn punem? Mâine este luni_', 'Ce semn punem la sfârșitul propoziției: Mâine este luni', '.', ['!', '?']),
    e('Când punem semnul exclamării?', null, 'când ne bucurăm', ['când întrebăm', 'la orice propoziție']),
    e('Ce ne anunță linia de dialog?', null, 'vorbește un personaj', ['s-a terminat textul', 'urmează un titlu'], 'Linia de dialog stă la începutul replicii.'),
    e('Cum citim o propoziție cu semnul exclamării?', null, 'cu putere și emoție', ['foarte încet', 'fără nicio pauză']),
  ];
}
