// Arte vizuale și abilități practice, clasa a IV-a: formele clădirilor – arhitectul; formele geometrice din fațade
// (dreptunghi, pătrat, triunghi, trapez, arc) și corpurile (paralelipiped, cilindru, con, piramidă); asemănări cu forme
// din natură (cupola, turla ascuțită, stâlpii); regula fațadei: simetria față de o axă, ritmul și alternanța ferestrelor;
// casa de la sat (prispa, acoperișul înalt la munte, lemnul, poarta maramureșeană) și clădirile orașului; Muzeul Satului
// din București (vizită virtuală); atelierul: roluri (ghid, arhitect, reporter) și fațada desenată din forme geometrice
// sau decupată, cu foarfeca cu vârf rotunjit. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-cladiri-forme', titlu: 'Formele clădirilor: arhitectura satului și a orașului', icon: '🏘️', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-cladiri-forme'] };
export const CAPITOLE = ['Pornim', 'Forme în clădiri', 'Regula fațadei', 'Satul și orașul', 'Atelierul', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const et = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
const CONTUR = 'fill="none" stroke="#facc15" stroke-width="5" stroke-dasharray="10 6"';

// casa de la sat (300 × 220): pereți albi, acoperiș în patru ape (trapez), prispă cu stâlpi
const casaSat = (forme = false) => svg(
  '<rect width="300" height="220" rx="10" fill="#bae6fd"/><rect y="186" width="300" height="34" fill="#86efac"/>' +
    '<rect x="60" y="100" width="180" height="86" fill="#fafaf9" stroke="#57534e" stroke-width="2"/>' +
    '<polygon points="34,100 266,100 222,44 78,44" fill="#7c2d12"/>' +
    '<rect x="44" y="100" width="8" height="86" fill="#a16207"/><rect x="248" y="100" width="8" height="86" fill="#a16207"/><rect x="40" y="180" width="220" height="8" fill="#a16207"/>' +
    '<rect x="80" y="118" width="34" height="34" fill="#60a5fa" stroke="#1e3a8a" stroke-width="3"/><rect x="186" y="118" width="34" height="34" fill="#60a5fa" stroke="#1e3a8a" stroke-width="3"/>' +
    '<rect x="134" y="120" width="32" height="60" fill="#92400e"/>' +
    (forme ? `<polygon points="34,100 266,100 222,44 78,44" ${CONTUR}/><rect x="60" y="100" width="180" height="80" ${CONTUR}/><rect x="80" y="118" width="34" height="34" ${CONTUR}/><rect x="134" y="120" width="32" height="60" ${CONTUR}/>` : ''),
  300, 220,
);
// blocul: ferestre la fel, așezate la distanțe egale, pe rânduri și coloane
const bloc = (rand1 = false) => svg(
  '<rect width="300" height="220" rx="10" fill="#bae6fd"/><rect x="70" y="14" width="160" height="200" fill="#94a3b8"/>' +
    Array.from({ length: 6 }, (_, j) => Array.from({ length: 4 }, (_, i) => `<rect x="${84 + i * 36}" y="${26 + j * 28}" width="24" height="17" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>`).join('')).join('') +
    '<rect x="136" y="194" width="28" height="20" fill="#334155"/>' +
    (rand1 ? `<rect x="78" y="78" width="144" height="29" ${CONTUR}/><rect x="114" y="20" width="36" height="170" ${CONTUR}/>` : ''),
  300, 220,
);
// o clădire veche, simetrică: fronton triunghiular, coloane, ușa în arc la mijloc; axa de simetrie punctată
const cladireVeche = (axa = false) => svg(
  '<rect width="300" height="220" rx="10" fill="#bae6fd"/><rect x="40" y="80" width="220" height="124" fill="#fde68a"/>' +
    '<polygon points="30,80 270,80 150,28" fill="#f59e0b"/><circle cx="150" cy="60" r="10" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' +
    [56, 100, 186, 230].map((x) => `<rect x="${x}" y="88" width="14" height="116" fill="#fffbeb" stroke="#b45309" stroke-width="1.5"/>`).join('') +
    '<rect x="77" y="112" width="18" height="42" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2"/><rect x="205" y="112" width="18" height="42" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2"/>' +
    '<path d="M130 204 V150 A20 20 0 0 1 170 150 V204 Z" fill="#92400e"/><rect x="24" y="204" width="252" height="10" fill="#a8a29e"/>' +
    (axa ? '<line x1="150" y1="14" x2="150" y2="216" stroke="#dc2626" stroke-width="4" stroke-dasharray="10 6"/>' : ''),
  300, 220,
);
// poarta maramureșeană: stâlpi groși de lemn, sculptați cu funia răsucită și cu rozete, sub un acoperiș de șindrilă
const POARTA = svg(
  '<rect width="300" height="220" rx="10" fill="#bae6fd"/><rect y="196" width="300" height="24" fill="#86efac"/>' +
    '<polygon points="8,64 292,64 268,26 32,26" fill="#57534e"/>' + [36, 48].map((y) => `<line x1="${y === 36 ? 26 : 18}" y1="${y}" x2="${y === 36 ? 274 : 282}" y2="${y}" stroke="#a8a29e" stroke-width="2"/>`).join('') +
    '<rect x="20" y="64" width="260" height="16" fill="#b45309"/>' +
    [[22, 30], [178, 30], [250, 30]].map(([x, w]) => `<rect x="${x}" y="80" width="${w}" height="120" fill="#b45309"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M${x + 4} ${92 + i * 13} l${w - 8} 8" stroke="#78350f" stroke-width="3"/>`).join('')).join('') +
    '<path d="M52 140 Q115 86 178 140" fill="none" stroke="#b45309" stroke-width="12"/>' +
    [[37, 72], [193, 72], [265, 72], [115, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fde68a" stroke="#78350f" stroke-width="2"/>`).join(''),
  300, 220,
);
const IMG = (k, img, x = 312, y = 170, m = 330) => ({ k, img, x, y, m, h: Math.round((m * 220) / 300) });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi ne plimbăm cu privirea pe ulițele satului și pe străzile orașului. Vom descoperi că fiecare clădire este alcătuită din forme pe care le cunoști deja.', s: { obiecte: rand([['casa', '🏡', 'sat'], ['bloc', '🏢', 'oraș'], ['muzeu', '🏛️', 'clădire veche']], 150, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Pentru mine, o casă e doar o casă. Ce forme să aibă?' },
  { c: 'B', poza: 'arata', t: 'Privește-o ca un arhitect! Arhitectul este omul care proiectează clădirile: el desenează cum vor arăta și cum vor fi construite. Arhitectura este arta de a gândi și de a construi clădiri.', s: { obiecte: [], creta: ['arhitectul proiectează clădiri', 'arhitectura = arta clădirilor'], cretaY: 140 } },

  // Forme în clădiri
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată o casă de la sat. Are pereți albi, un acoperiș mare și o prispă, adică un fel de terasă lungă, sprijinită pe stâlpi de lemn. Hai să-i căutăm formele.', s: { creta: [], obiecte: [IMG('casa', casaSat())] } },
  { c: 'B', poza: 'arata', t: 'Peretele din față este un dreptunghi. Ferestrele sunt pătrate, iar ușa, un dreptunghi înalt. Acoperișul în patru ape, privit din față, este un trapez. Când acoperișul are doar două ape, din față vedem un triunghi.', s: { obiecte: [IMG('casa', casaSat(true))] } },
  { c: 'B', poza: 'arata', t: 'Clădirile au și volum, ca niște corpuri geometrice. Blocul seamănă cu un paralelipiped, ca o cutie de pantofi. Un turn rotund este un cilindru, iar acoperișul lui ascuțit, un con sau o piramidă.', s: { obiecte: rand([['p', '🧱', 'paralelipiped'], ['ci', '🥫', 'cilindru'], ['co', '🔺', 'con, piramidă']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Un acoperiș în două ape, privit din față, seamănă cu...', var: ['un triunghi', 'un cerc', 'un pătrat'], corect: 'un triunghi', bine: 'Corect! Cele două pante ale acoperișului se întâlnesc sus, în vârful triunghiului.', rau: 'Cele două pante ale acoperișului se întâlnesc sus, într-un vârf. Din față vedem un triunghi.' } },
  { c: 'B', poza: 'arata', t: 'Unele clădiri seamănă cu forme din natură. O cupolă rotunjită arată ca jumătatea unei portocale. Turnurile ascuțite ale bisericilor de lemn din Maramureș se înalță ca vârful unui brad. Stâlpii unei prispe amintesc de trunchiurile copacilor.', s: { obiecte: rand([['cup', '🍊', 'cupola'], ['turn', '🌲', 'turnul ascuțit'], ['stalp', '🪵', 'stâlpii']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'O cupolă rotunjită seamănă cu...', var: ['jumătatea unei portocale', 'o frunză lungă', 'un fulger'], corect: 'jumătatea unei portocale', bine: 'Bravo! Cupola este rotunjită, ca o jumătate de minge sau de portocală.', rau: 'Cupola e rotundă și boltită. Seamănă cu jumătatea unei portocale, nu cu o frunză sau cu un fulger.' } },

  // Regula fațadei
  { cap: 2, c: 'B', poza: 'arata', t: 'Partea din față a unei clădiri se numește fațadă. Arhitecții o desenează după o regulă. Privește această clădire veche: are coloane, o fereastră rotundă sus și o ușă în arc. Observi o regulă?', s: { obiecte: [IMG('veche', cladireVeche())] } },
  { c: 'B', poza: 'arata', t: 'Ușa stă la mijloc. De o parte și de alta, coloanele și ferestrele sunt la fel, ca într-o oglindă. Fațada este simetrică, iar linia din mijloc este axa de simetrie.', s: { obiecte: [IMG('veche', cladireVeche(true))] } },
  { c: 'B', poza: 'arata', t: 'Acum un bloc. Ferestrele sunt la fel și se repetă la distanțe egale, pe rânduri și pe coloane. Această repetare se numește ritm, ca bătăile regulate ale unui cântec.', s: { obiecte: [IMG('bloc', bloc(true))] } },
  { c: 'C', poza: 'bucuros', t: 'La blocul meu, toate balcoanele sunt la fel, etaj după etaj. E un ritm!' },
  { c: 'B', poza: 'arata', t: 'Exact! Iar când două elemente se repetă pe rând, fereastră, coloană, fereastră, coloană, vorbim de alternanță. Simetria, ritmul și alternanța fac o fațadă ordonată și plăcută.', s: { obiecte: [IMG('veche', cladireVeche())] } },
  { c: 'B', q: { text: 'Ferestre la fel, așezate la distanțe egale pe o fațadă, formează...', var: ['un ritm', 'o pată', 'un contur'], corect: 'un ritm', bine: 'Corect! Repetarea regulată a aceluiași element creează ritmul.', rau: 'Când același element se repetă la distanțe egale, vorbim de ritm.' } },

  // Satul și orașul
  { cap: 3, c: 'B', poza: 'arata', t: 'La sat, casele erau construite din ce se găsea în apropiere: lemn, piatră sau pământ amestecat cu paie. La munte, unde ninge mult, acoperișurile sunt înalte și cu pantă mare, ca zăpada să alunece ușor.', s: { obiecte: [IMG('casa', casaSat())] } },
  { c: 'B', poza: 'arata', t: 'În Maramureș, în fața caselor stau porți mari de lemn, sculptate cu funia răsucită, cu soarele și cu pomul vieții. Poarta arăta priceperea meșterului și mândria gospodarilor.', s: { obiecte: [IMG('poarta', POARTA, 312, 150, 300), et('pt', 'poarta maramureșeană, din lemn sculptat', 312, 330, 20)] } },
  { c: 'B', poza: 'arata', t: 'La oraș vedem blocuri cu multe etaje, clădiri din sticlă și beton, dar și clădiri vechi, cu coloane, cupole și ornamente. Fiecare stradă are povestea ei.', s: { obiecte: [IMG('bloc', bloc(), 180, 170, 260), IMG('veche', cladireVeche(), 444, 170, 260)] } },
  { c: 'B', poza: 'arata', t: 'La București se află Muzeul Național al Satului Dimitrie Gusti. Este un muzeu în aer liber, cu case, mori și porți vechi, aduse din multe regiuni ale țării. Dacă nu putem merge acolo, facem o vizită virtuală, privind fotografii și filmări.', s: { obiecte: [{ k: 'm', e: '🏡', x: 200, y: 140, m: 100 }, { k: 'v', e: '🖥️', x: 424, y: 140, m: 100, l: 'vizită virtuală' }] } },
  { c: 'B', q: { text: 'De ce au casele de la munte acoperișuri înalte și ascuțite?', var: ['ca zăpada să alunece', 'ca să fie mai înalte decât brazii', 'ca să se vadă de departe'], corect: 'ca zăpada să alunece', bine: 'Bravo! Pe un acoperiș cu pantă mare, zăpada nu se adună prea multă.', rau: 'La munte ninge mult. Pe un acoperiș înalt, cu pantă mare, zăpada alunecă ușor.' } },

  // Atelierul
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ne împărțim în roluri. Ghidul prezintă clădirea vizitatorilor. Arhitectul desenează fațada. Reporterul pune întrebări și notează răspunsurile.', s: { obiecte: rand([['ghid', '🚩', 'ghid'], ['arh', '📐', 'arhitect'], ['rep', '🎤', 'reporter']], 150, { m: 96 }) } },
  { c: 'B', poza: 'arata', t: 'Arhitectul lucrează pas cu pas. Alege o clădire: casa lui sau școala. Desenează întâi forma mare a fațadei, cu rigla. Apoi acoperișul, ușa și ferestrele, din forme geometrice. Verifică regula: este simetrică sau are ritm? La final colorează.', s: { obiecte: [], creta: ['1. forma mare a fațadei, cu rigla', '2. acoperișul, ușa, ferestrele', '3. verific: simetrie? ritm?', '4. colorez'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Poți face fațada și ca un colaj: decupezi din hârtie colorată dreptunghiuri, pătrate și triunghiuri și le lipești. Folosește foarfeca cu vârful rotunjit și puțin lipici netoxic. Iar dacă observi clădiri pe stradă, mergi cu un adult și stai pe trotuar.', s: { creta: [], obiecte: rand([['f', '✂️', 'vârf rotunjit'], ['l', '🧴', 'lipici netoxic'], ['a', '🧑‍🤝‍🧑', 'cu un adult']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce face arhitectul?', var: ['proiectează clădiri', 'prezintă știrile', 'repară mașini'], corect: 'proiectează clădiri', bine: 'Corect! Arhitectul gândește și desenează clădirile înainte să fie construite.', rau: 'Arhitectul proiectează clădirile: desenează cum vor arăta și cum vor fi construite.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am descoperit în arhitectură.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Formele clădirilor', randuri: ['Fațada: dreptunghiuri, pătrate, triunghiuri, arcuri', 'Volumul: paralelipiped, cilindru, con, piramidă', 'Unele clădiri seamănă cu forme din natură', 'Regula fațadei: simetrie, ritm, alternanță', 'Casa e construită pe potriva locului și a vremii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fațada are forme geometrice. Simetria: la fel de o parte și de alta a axei. Ritmul: același element repetat la distanțe egale. Arhitectul proiectează clădiri.' });
  return [
    e('Partea din față a unei clădiri se numește...', null, 'fațadă', ['acoperiș', 'temelie']),
    e('🏢 Un bloc seamănă cu un...', 'Cu ce corp geometric seamănă un bloc?', 'paralelipiped', ['cerc', 'con']),
    e('Ușa la mijloc și ferestre la fel de o parte și de alta: fațada este...', null, 'simetrică', ['strâmbă', 'rotundă']),
    e('Ferestre la fel, repetate la distanțe egale, formează...', null, 'un ritm', ['o pată', 'un colaj']),
    e('Omul care proiectează clădiri este...', null, 'arhitectul', ['reporterul', 'ghidul']),
    e('🍊 Cupola seamănă cu...', 'Cu ce seamănă cupola?', 'jumătatea unei portocale', ['o frunză', 'un fulger']),
  ];
}
