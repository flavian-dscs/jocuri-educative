// Arte vizuale și abilități practice, clasa a IV-a (varianta Integrală): formele clădirilor — toată lecția de la școală,
// spusă concis. Ce știm deja: formele plane, corpurile geometrice, simetria. Arhitectul și fațada: arhitect, arhitectură,
// fațadă și elementele ei (ușă, ferestre, acoperiș, balcon; fronton, coloane, arc; prispa). Forme geometrice și forme din
// natură: forme plane în fațade, corpuri (paralelipiped, cilindru, con, piramidă, cupola), asemănări cu natura. Regula
// fațadei („Observăm o anumită regulă?”): simetria, ritmul, alternanța. Satul și orașul: materiale din apropiere, clima,
// poarta maramureșeană; blocuri, clădiri noi și vechi (Ateneul Român); muzeele satului (București, Sibiu), vizita
// virtuală. Exersăm (fațada școlii, rolurile de ghid, arhitect, reporter), capcane, aplicăm („Strada noastră”).
// Varianta De bază: cl4-arte-cladiri-forme. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-cladiri-forme-integral', baza: 'cl4-arte-cladiri-forme', titlu: 'Formele clădirilor: arhitectura satului și a orașului', icon: '🏘️', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-cladiri-forme'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Arhitectul și fațada', 'Forme geometrice și din natură', 'Regula fațadei', 'Satul și orașul', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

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
// școala: două etaje, intrarea la mijloc sub un fronton cu ceas, câte trei ferestre de fiecare parte, pe fiecare etaj
const scoala = (lipsa = false, axa = false) => svg(
  '<rect width="300" height="220" rx="10" fill="#bae6fd"/><rect y="200" width="300" height="20" fill="#86efac"/>' +
    '<rect x="20" y="70" width="260" height="130" fill="#fecaca"/><rect x="120" y="50" width="60" height="150" fill="#fca5a5"/>' +
    '<polygon points="112,52 188,52 150,18" fill="#b91c1c"/><circle cx="150" cy="40" r="8" fill="#fff" stroke="#111827" stroke-width="2"/>' +
    [80, 140].map((y) => [32, 62, 92, 184, 214, 244].map((x) => (lipsa && x === 214 && y === 80 ? `<rect x="${x}" y="${y}" width="22" height="30" fill="none" stroke="#facc15" stroke-width="3" stroke-dasharray="5 4"/>` : `<rect x="${x}" y="${y}" width="22" height="30" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>`)).join('')).join('') +
    '<rect x="136" y="150" width="28" height="50" fill="#7c2d12"/><rect x="134" y="80" width="32" height="40" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>' +
    (axa ? '<line x1="150" y1="10" x2="150" y2="214" stroke="#dc2626" stroke-width="4" stroke-dasharray="10 6"/>' : ''),
  300, 220,
);
// același bloc, cu ferestrele desenate fără linii ajutătoare: strâmbe și la înălțimi diferite
const SALT = [3, -4, 6, -2, 5, -6, 2, 7, -5, 4, -3, 6, -6, 2, 5, -4, 7, -2, 3, -5, 6, -3, 4, -6];
const blocStramb = svg(
  '<rect width="300" height="220" rx="10" fill="#bae6fd"/><rect x="70" y="14" width="160" height="200" fill="#94a3b8"/>' +
    Array.from({ length: 6 }, (_, j) => Array.from({ length: 4 }, (_, i) => `<rect x="${84 + i * 36 + SALT[j * 4 + i]}" y="${26 + j * 28 + SALT[(j * 4 + i + 5) % 24]}" width="${20 + (i % 2) * 6}" height="17" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2" transform="rotate(${SALT[j * 4 + i] / 2} ${96 + i * 36} ${34 + j * 28})"/>`).join('')).join('') +
    '<rect x="136" y="194" width="28" height="20" fill="#334155"/>',
  300, 220,
);
// proporțiile: aceeași casă, cu ușa prea mică și cu ușa potrivită, lângă un om de probă
const usa = (mica) => svg(
  '<rect width="200" height="200" rx="10" fill="#bae6fd"/><rect y="180" width="200" height="20" fill="#86efac"/>' +
    '<rect x="30" y="80" width="140" height="100" fill="#fafaf9" stroke="#57534e" stroke-width="2"/><polygon points="18,80 182,80 100,30" fill="#7c2d12"/>' +
    `<rect x="46" y="100" width="30" height="30" fill="#60a5fa" stroke="#1e3a8a" stroke-width="3"/>` +
    (mica ? '<rect x="110" y="156" width="18" height="24" fill="#92400e"/>' : '<rect x="104" y="112" width="30" height="68" fill="#92400e"/>') +
    '<circle cx="160" cy="128" r="7" fill="#f6c79f" stroke="#111827" stroke-width="1.5"/><path d="M160 135 V160 M160 160 L153 180 M160 160 L167 180 M150 144 H170" stroke="#111827" stroke-width="3" fill="none"/>',
  200, 200,
);
const CORPURI = rand([['p', '🧱', 'paralelipiped'], ['ci', '🥫', 'cilindru'], ['co', '🔺', 'con, piramidă'], ['cu', '🌐', 'jumătate de sferă']], 150, { m: 80, cls: 'ingust' });
const NATURA = rand([['cup', '🍊', 'cupola'], ['turn', '🌲', 'turnul ascuțit'], ['stalp', '🪵', 'stâlpii'], ['solzi', '🐟', 'șindrila']], 150, { m: 80, cls: 'ingust' });
const ELEMENTE = [IMG('veche', cladireVeche(), 220, 170, 300), et('e1', 'fronton', 500, 90), et('e2', 'coloane', 500, 170), et('e3', 'ușa în arc', 500, 250)];
const ROLURI = coloanaCuv([['r1', '🚩 ghidul prezintă'], ['r2', '📐 arhitectul desenează'], ['r3', '🎤 reporterul întreabă']], 100, { m: 18, bg: '#fef3c7', c: INCHIS }, 70, 490);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi învățăm toată lecția despre formele clădirilor. Devenim arhitecți, ghizi și reporteri: căutăm formele caselor de la sat și ale clădirilor de la oraș și regula după care sunt desenate.', s: { obiecte: rand([['casa', '🏡', 'sat'], ['bloc', '🏢', 'oraș'], ['muzeu', '🏛️', 'clădire veche']], 150, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu locuiesc la bloc, iar bunicii mei, la sat. Casele noastre nu seamănă deloc!' },
  { c: 'B', poza: 'bucuros', t: 'Și totuși, toate sunt făcute din forme pe care le cunoști. Pornim de la ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'La matematică ai învățat formele plane, pe care le desenăm pe foaie: pătratul, dreptunghiul, triunghiul, cercul. Ai învățat și corpurile geometrice, care au volum: cubul, paralelipipedul, cilindrul, conul, piramida și sfera.', s: { obiecte: [], creta: ['forme plane: pătrat, dreptunghi,', 'triunghi, cerc, trapez', 'corpuri: cub, paralelipiped,', 'cilindru, con, piramidă, sferă'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Mai știi ce este simetria. O figură este simetrică dacă, îndoită pe o linie, cele două jumătăți se potrivesc una peste alta, ca aripile unui fluture. Linia aceea se numește axă de simetrie.', s: { creta: [], obiecte: [{ k: 'flu', e: '🦋', x: 312, y: 140, m: 130 }, et('ax', 'axa de simetrie: la mijloc', 312, 290, 20)] } },
  { c: 'B', q: { text: 'Care dintre acestea este un corp geometric, cu volum?', var: ['paralelipipedul', 'pătratul', 'triunghiul'], corect: 'paralelipipedul', bine: 'Corect! Paralelipipedul are volum, ca o cutie.', rau: 'Pătratul și triunghiul sunt forme plane, desenate pe foaie. Paralelipipedul este un corp, cu volum.' } },

  // Arhitectul și fațada
  { cap: 2, c: 'B', poza: 'arata', t: 'Omul care proiectează clădirile este arhitectul: el desenează cum vor arăta și cum vor fi construite. Arta de a gândi și de a construi clădiri se numește arhitectură. Partea din față a unei clădiri se numește fațadă.', s: { obiecte: [], creta: ['arhitectul proiectează clădiri', 'arhitectura = arta clădirilor', 'fațada = partea din față'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Pe o fațadă găsim ușa, ferestrele, acoperișul și, uneori, balcoane. Clădirile vechi au și alte elemente: frontonul, adică un triunghi mare deasupra intrării, coloanele care îl sprijină și ușa care se termină sus cu un arc.', s: { creta: [], obiecte: ELEMENTE } },
  { c: 'B', poza: 'arata', t: 'Iată o casă de la sat, cu o prispă: un fel de terasă lungă, sprijinită pe stâlpi de lemn. Peretele din față este un dreptunghi, ferestrele sunt pătrate, ușa este un dreptunghi înalt. Acoperișul în patru ape, privit din față, e un trapez. Cel în două ape e un triunghi.', s: { obiecte: [IMG('casa', casaSat(true))] } },
  { c: 'B', q: { text: 'Cum se numește partea din față a unei clădiri?', var: ['fațadă', 'temelie', 'pod'], corect: 'fațadă', bine: 'Corect! Fațada este fața clădirii, cu ușa și ferestrele.', rau: 'Temelia stă sub pământ, iar podul, sub acoperiș. Partea din față se numește fațadă.' } },
  { c: 'B', q: { text: 'Cum se numește triunghiul mare de deasupra intrării unei clădiri vechi?', var: ['fronton', 'prispă', 'coloană'], corect: 'fronton', bine: 'Bravo! Frontonul stă deasupra coloanelor.', rau: 'Prispa e terasa casei de la sat, coloanele sunt stâlpii. Triunghiul de deasupra intrării este frontonul.' }, s: { obiecte: cu(ELEMENTE, 'e1', { lumina: true }) } },

  // Forme geometrice și din natură
  { cap: 3, c: 'B', poza: 'arata', t: 'Privită întreagă, cu volumul ei, clădirea seamănă cu un corp geometric. Blocul e un paralelipiped, ca o cutie de pantofi. Un turn rotund e un cilindru, iar acoperișul lui ascuțit, un con sau o piramidă. Cupola, acoperișul rotunjit, e o jumătate de sferă.', s: { obiecte: CORPURI } },
  { c: 'B', poza: 'arata', t: 'La București, Ateneul Român are o cupolă mare, iar în față, coloane sub un fronton triunghiular. E o clădire de oraș în care găsești multe forme geometrice deodată.', s: { obiecte: [{ k: 'at', e: '🏛️', x: 312, y: 130, m: 110 }, et('att', 'Ateneul Român: cupolă, coloane, fronton', 312, 270, 19)] } },
  { c: 'B', poza: 'arata', t: 'Arhitecții s-au inspirat și din natură. Cupola arată ca jumătatea unei portocale. Turnurile bisericilor de lemn din Maramureș se înalță ascuțite, ca vârful unui brad. Stâlpii amintesc de trunchiuri, iar șindrila de pe acoperiș se suprapune ca solzii unui pește.', s: { obiecte: NATURA } },
  { c: 'C', poza: 'bucuros', t: 'Și fagurele albinelor e ca un bloc, cu multe cămăruțe la fel!' },
  { c: 'B', q: { text: 'Un turn rotund seamănă cu...', var: ['un cilindru', 'un cub', 'o piramidă'], corect: 'un cilindru', bine: 'Bravo! Turnul rotund are baza un cerc și se înalță drept, ca un cilindru.', rau: 'Cubul și piramida au colțuri. Un turn rotund seamănă cu un cilindru.' }, s: { obiecte: cu(CORPURI, 'ci', { lumina: true }) } },
  { c: 'B', q: { text: 'Turnul ascuțit al unei biserici de lemn din Maramureș seamănă cu...', var: ['vârful unui brad', 'o portocală', 'un val'], corect: 'vârful unui brad', bine: 'Corect! Se înalță subțire și ascuțit, ca bradul.', rau: 'Cupola seamănă cu o portocală. Turnul ascuțit amintește de vârful unui brad.' }, s: { obiecte: cu(NATURA, 'turn', { lumina: true }) } },

  // Regula fațadei
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum întrebarea cea mare: observăm o anumită regulă în desenul fațadelor? Privește clădirea veche. Ușa stă la mijloc, iar de o parte și de alta coloanele și ferestrele sunt la fel, ca în oglindă. Fațada este simetrică, iar linia roșie este axa de simetrie.', s: { obiecte: [IMG('veche', cladireVeche(true))] } },
  { c: 'B', poza: 'arata', t: 'La bloc găsim altă regulă. Ferestrele sunt la fel și se repetă la distanțe egale, pe rânduri și pe coloane. Această repetare se numește ritm, ca bătăile regulate ale unui cântec.', s: { obiecte: [IMG('bloc', bloc(true))] } },
  { c: 'B', poza: 'arata', t: 'Când două elemente diferite se repetă pe rând, fereastră, coloană, fereastră, coloană, avem alternanță. Simetria, ritmul și alternanța fac o fațadă ordonată și plăcută ochiului.', s: { obiecte: [IMG('bloc', bloc(), 180, 170, 260), IMG('veche', cladireVeche(), 444, 170, 260), et('rt', 'ritm', 180, 320, 18), et('al', 'alternanță', 444, 320, 18)] } },
  { c: 'B', q: { text: 'Fereastră, coloană, fereastră, coloană... Cum se numește această regulă?', var: ['alternanță', 'simetrie', 'contur'], corect: 'alternanță', bine: 'Corect! Două elemente care se repetă pe rând formează o alternanță.', rau: 'Când două elemente diferite se repetă pe rând, vorbim de alternanță.' } },
  { c: 'B', q: { text: 'Ușa la mijloc și ferestre la fel de o parte și de alta. Fațada este...', var: ['simetrică', 'strâmbă', 'fără regulă'], corect: 'simetrică', bine: 'Bravo! Cele două jumătăți se potrivesc ca în oglindă.', rau: 'Când părțile din stânga și din dreapta axei sunt la fel, fațada este simetrică.' }, s: { obiecte: [IMG('veche', cladireVeche(true))] } },

  // Satul și orașul
  { cap: 5, c: 'B', poza: 'arata', t: 'La sat, oamenii au construit cu ce găseau aproape: lemn la munte, unde sunt păduri, piatră sau pământ amestecat cu paie în alte locuri, iar în Delta Dunării, acoperișuri de stuf. La munte ninge mult, de aceea acoperișurile sunt înalte și cu pantă mare, ca zăpada să alunece.', s: { obiecte: [IMG('casa', casaSat())] } },
  { c: 'B', poza: 'arata', t: 'În Maramureș, în fața gospodăriilor stau porți mari de lemn, cu acoperiș de șindrilă. Stâlpii lor sunt sculptați cu funia răsucită, cu rozete ca niște sori și cu pomul vieții. Poarta arăta priceperea meșterului și mândria gospodarilor.', s: { obiecte: [IMG('poarta', POARTA, 312, 150, 300), et('pt', 'poarta maramureșeană', 312, 330, 20)] } },
  { c: 'B', poza: 'arata', t: 'La oraș vedem blocuri cu multe etaje, clădiri noi din sticlă și beton, dar și clădiri vechi, cu coloane, cupole și ornamente. Clădirile noi și cele vechi stau unele lângă altele, iar fiecare stradă are povestea ei.', s: { obiecte: rand([['b', '🏢', 'bloc'], ['s', '🏙️', 'sticlă și beton'], ['v', '🏛️', 'clădire veche']], 150, { m: 96, cls: 'ingust' }) } },
  { c: 'B', poza: 'arata', t: 'Casele vechi de la sat sunt păstrate în muzee în aer liber. La București este Muzeul Național al Satului Dimitrie Gusti, iar la Sibiu, Muzeul ASTRA, în pădurea Dumbrava. Acolo vezi case, mori și porți aduse din multe regiuni. Le putem vizita și virtual, pe calculator.', s: { obiecte: [{ k: 'm', e: '🏡', x: 200, y: 140, m: 100, l: 'muzeu în aer liber' }, { k: 'v', e: '🖥️', x: 424, y: 140, m: 100, l: 'vizită virtuală' }] } },
  { c: 'B', q: { text: 'De ce au casele de la munte acoperișuri înalte, cu pantă mare?', var: ['ca zăpada să alunece ușor', 'ca să ajungă la nori', 'ca să fie mai grele'], corect: 'ca zăpada să alunece ușor', bine: 'Corect! La munte ninge mult, iar zăpada nu trebuie să rămână pe acoperiș.', rau: 'La munte ninge mult. Acoperișul înalt, cu pantă mare, lasă zăpada să alunece.' }, s: { obiecte: [IMG('casa', casaSat())] } },
  { c: 'B', q: { text: 'Ce vedem într-un muzeu al satului, în aer liber?', var: ['case și porți vechi, din multe regiuni', 'blocuri noi', 'mașini de curse'], corect: 'case și porți vechi, din multe regiuni', bine: 'Bravo! Muzeul satului păstrează casele și meșteșugurile de altădată.', rau: 'Muzeul satului păstrează case, mori și porți vechi, aduse din multe regiuni ale țării.' } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum citim împreună fațada unei școli. Caută formele, apoi regula.', s: { obiecte: [IMG('scoala', scoala())] } },
  { c: 'C', poza: 'gandeste', t: 'Intrarea e la mijloc, sub un triunghi cu ceas. De fiecare parte sunt câte trei ferestre pe fiecare etaj. Toate ferestrele sunt dreptunghiuri la fel!' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Fațada școlii are simetrie, pentru că părțile din stânga și din dreapta sunt la fel. Are și ritm, pentru că ferestrele se repetă la distanțe egale.', s: { obiecte: [IMG('scoala', scoala(false, true))] } },
  { c: 'B', q: { text: 'Pe fațada școlii lipsește o fereastră. Unde o desenăm, ca fațada să rămână simetrică?', var: ['în locul gol, la fel ca fereastra din stânga', 'lângă ușă, mai mare', 'pe acoperiș'], corect: 'în locul gol, la fel ca fereastra din stânga', bine: 'Corect! Fereastra din dreapta trebuie să fie ca perechea ei din stânga, la aceeași distanță de axă.', rau: 'Simetria cere ca fereastra să fie ca perechea ei din stânga, la aceeași înălțime și la aceeași distanță de axă.' }, s: { obiecte: [IMG('scoala', scoala(true, true))] } },
  { c: 'B', poza: 'arata', t: 'Acum jucăm rolurile. Ghidul spune: Bine ați venit! Această casă are acoperișul înalt, potrivit pentru munte, și o prispă pe stâlpi. Arhitectul desenează fațada. Reporterul întreabă: Din ce e construită? De ce are această formă? Cine a locuit aici?', s: { obiecte: [IMG('casa', casaSat(), 200, 170, 280), ...ROLURI] } },
  { c: 'B', q: { text: 'Ce întrebare potrivită ar pune un reporter despre o clădire?', var: ['Din ce material e construită?', 'Ce ai mâncat azi?', 'Care e culoarea ta preferată?'], corect: 'Din ce material e construită?', bine: 'Bravo! Reporterul întreabă despre clădire: material, formă, vechime.', rau: 'Reporterul cercetează clădirea. Întrebarea potrivită este despre ea: din ce e construită, de ce are acea formă.' }, s: { obiecte: cu(ROLURI, 'r3', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: amestecăm formele plane cu corpurile. Pe desenul fațadei, fereastra este un pătrat, nu un cub. Cubul și paralelipipedul sunt pentru clădirea întreagă, privită cu volumul ei.', s: { obiecte: [], creta: ['pe foaie: pătrat, dreptunghi, triunghi', 'în spațiu: cub, paralelipiped, piramidă'], cretaY: 140 } },
  { c: 'B', q: { text: 'Pe desenul unei fațade, o fereastră pătrată este...', var: ['un pătrat', 'un cub', 'un cilindru'], corect: 'un pătrat', bine: 'Corect! Desenul fațadei e plan, deci fereastra e un pătrat.', rau: 'Pe foaie desenăm forme plane. Fereastra este un pătrat, nu un cub.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ferestrele strâmbe, la înălțimi diferite. Ca să le aliniem, trasăm ușor, cu rigla, linii ajutătoare orizontale pentru fiecare etaj.', s: { creta: [], obiecte: [IMG('s', blocStramb, 180, 170, 260), IMG('d', bloc(), 444, 170, 260), et('x1', '✗ fără linii ajutătoare', 180, 330, 18, '#fecaca'), et('x2', '✓ cu linii ajutătoare', 444, 330, 18, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: proporțiile. O ușă mică, cât o fereastră, arată ca la o căsuță de păpuși. Desenăm alături un om de probă: ușa trebuie să fie puțin mai înaltă decât el.', s: { obiecte: [{ k: 's', img: usa(true), x: 180, y: 160, m: 220, h: 220 }, { k: 'd', img: usa(false), x: 444, y: 160, m: 220, h: 220 }, et('x1', '✗ ușa prea mică', 180, 330, 18, '#fecaca'), et('x2', '✓ ușa pe măsura omului', 444, 330, 18, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Cât de înaltă desenăm ușa unei case?', var: ['puțin mai înaltă decât un om', 'cât o fereastră mică', 'cât toată casa'], corect: 'puțin mai înaltă decât un om', bine: 'Bravo! Omul de probă ne arată dacă proporțiile sunt potrivite.', rau: 'Ușa trebuie să fie puțin mai înaltă decât un om, ca el să poată intra.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană e un gând greșit: că doar clădirile noi sunt frumoase. Casele vechi ne spun cum trăiau oamenii de altădată. Le prețuim și le îngrijim: nu scriem pe ziduri și nu stricăm porțile sau gardurile.', s: { obiecte: [] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Proiectul nostru se numește Strada noastră. Fiecare desenează fațada casei sau a blocului în care locuiește. La final lipim toate fațadele una lângă alta, pe o bandă lungă de hârtie, și obținem strada clasei.', s: { obiecte: rand([['c1', '🏠', ''], ['c2', '🏢', ''], ['c3', '🏡', ''], ['c4', '🏫', ''], ['c5', '🏘️', '']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Lucrăm pas cu pas. Desenăm cu rigla forma mare a fațadei. Trasăm ușor linii ajutătoare pentru etaje. Adăugăm acoperișul, ferestrele și ușa, verificând cu omul de probă. Verificăm regula: simetrie sau ritm. Colorăm, apoi decupăm clădirea pe contur.', s: { obiecte: [], creta: ['1. forma mare, cu rigla', '2. linii ajutătoare pentru etaje', '3. acoperiș, ferestre, ușă', '4. verificăm regula, colorăm', '5. decupăm și lipim pe bandă'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Siguranța: tăiem cu foarfeca cu vârful rotunjit, cu degetele departe de lame, și punem lipici netoxic în strat subțire. Când observăm clădiri pe stradă, mergem cu un adult și stăm pe trotuar.', s: { creta: [], obiecte: rand([['f', '✂️', 'vârf rotunjit'], ['l', '🧴', 'lipici netoxic'], ['a', '🧑‍🤝‍🧑', 'cu un adult']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Strada noastră are două blocuri, trei case cu prispă și chiar o casă cu un turn rotund, ca un cilindru!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Acum ghizii prezintă strada vizitatorilor, iar reporterii îi întreabă pe arhitecți de ce au ales acele forme și culori.' },
  { c: 'B', q: { text: 'Ce verificăm la fiecare fațadă de pe strada noastră?', var: ['regula: simetrie sau ritm', 'să fie toate gri', 'să nu aibă uși'], corect: 'regula: simetrie sau ritm', bine: 'Corect! O fațadă bine gândită are o regulă: simetrie, ritm sau alternanță.', rau: 'Culorile pot fi oricare. Verificăm regula fațadei: simetrie, ritm sau alternanță.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre formele clădirilor.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Arhitectul proiectează clădiri; fațada este partea din față.', 'Fațada are forme plane: dreptunghi, pătrat, triunghi, trapez, arc.', 'Clădirea întreagă e ca un corp: paralelipiped, cilindru, con, piramidă, cupolă.', 'Unele clădiri seamănă cu forme din natură: portocala, bradul, trunchiul.', 'Regula fațadei: simetrie, ritm, alternanță.', 'Casa de la sat e pe potriva locului: material din apropiere, acoperiș după climă.', 'Muzeele satului: București (Dimitrie Gusti) și Sibiu (ASTRA).'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['arhitect: omul care proiectează clădiri', 'fațadă: partea din față a clădirii', 'fronton: triunghiul de deasupra intrării', 'prispă: terasă lungă, pe stâlpi', 'ritm: același element repetat la distanțe egale', 'alternanță: două elemente repetate pe rând'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Arhitectul proiectează clădirile. Arhitectura este arta de a gândi și de a construi clădiri. Fațada este partea din față a clădirii.',
    'Pe desenul fațadei găsim forme plane: dreptunghiul, pătratul, triunghiul, trapezul, arcul, cercul.',
    'Clădirea întreagă seamănă cu un corp geometric: blocul cu un paralelipiped, turnul rotund cu un cilindru, acoperișul ascuțit cu un con sau o piramidă, cupola cu o jumătate de sferă.',
    'Unele clădiri amintesc de forme din natură: cupola de o portocală, turnul ascuțit de un brad, stâlpii de trunchiuri.',
    'Regula fațadei: simetria (la fel de o parte și de alta a axei), ritmul (același element repetat la distanțe egale), alternanța (două elemente repetate pe rând).',
    'La sat, casele sunt construite din materiale din apropiere (lemn, piatră, pământ cu paie, stuf), cu acoperișul potrivit climei.',
    'Casele vechi se păstrează în muzee în aer liber: Muzeul Național al Satului „Dimitrie Gusti” (București) și Muzeul ASTRA (Sibiu).',
  ],
  cuvinte: [
    { cuvant: 'arhitect', sens: 'omul care proiectează clădiri' },
    { cuvant: 'fațadă', sens: 'partea din față a unei clădiri' },
    { cuvant: 'fronton', sens: 'triunghiul mare de deasupra intrării unei clădiri vechi' },
    { cuvant: 'prispă', sens: 'terasă lungă a casei de la sat, sprijinită pe stâlpi' },
    { cuvant: 'ritm', sens: 'același element repetat la distanțe egale' },
    { cuvant: 'alternanță', sens: 'două elemente diferite, repetate pe rând' },
  ],
  intrebari: [
    { q: 'Ce corp geometric seamănă cu un bloc?', r: 'Paralelipipedul.' },
    { q: 'Când spunem că o fațadă este simetrică?', r: 'Când părțile din stânga și din dreapta axei sunt la fel, ca în oglindă.' },
    { q: 'De ce au casele de la munte acoperișuri înalte, cu pantă mare?', r: 'Pentru că la munte ninge mult, iar zăpada alunecă ușor de pe ele.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fațada are forme plane, clădirea are volum. Simetria: la fel de o parte și de alta a axei. Ritmul: același element repetat la distanțe egale.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Omul care proiectează clădiri este...', null, 'arhitectul', ['reporterul', 'ghidul']),
    e('Partea din față a unei clădiri se numește...', null, 'fațadă', ['temelie', 'pod']),
    e('🏢 Un bloc seamănă cu un...', 'Cu ce corp geometric seamănă un bloc?', 'paralelipiped', ['con', 'cilindru'], 'Blocul e ca o cutie mare, cu fețe dreptunghiulare.'),
    e('Terasa lungă a casei de la sat, sprijinită pe stâlpi, este...', null, 'prispa', ['frontonul', 'cupola']),
    // mediu
    e('Triunghiul mare de deasupra intrării unei clădiri vechi se numește...', null, 'fronton', ['coloană', 'prispă']),
    e('Acoperișul în patru ape, privit din față, este un...', null, 'trapez', ['cerc', 'pătrat']),
    e('Cupola seamănă cu...', null, 'jumătatea unei portocale', ['un brad', 'o frunză']),
    e('Ușa la mijloc și ferestre la fel de o parte și de alta: fațada este...', null, 'simetrică', ['strâmbă', 'colorată']),
    e('Fereastră, coloană, fereastră, coloană: aceasta este...', null, 'alternanță', ['simetrie', 'pată'], 'Două elemente diferite, repetate pe rând.'),
    e('Unde se află Muzeul ASTRA, un muzeu al satului în aer liber?', null, 'la Sibiu', ['la Constanța', 'la Iași']),
    // de gândire
    e('⛰️ La munte, acoperișurile sunt înalte și au pantă mare ca...', 'De ce au acoperișurile de la munte pantă mare?', 'zăpada să alunece', ['să ajungă la nori', 'să fie mai grele'], 'La munte ninge mult.'),
    e('Ce te ajută să aliniezi ferestrele de pe același etaj?', null, 'linii ajutătoare, cu rigla', ['mâna liberă, repede', 'culorile vii'], 'Trasează ușor linii orizontale pentru fiecare etaj.'),
    e('🚪 Ușa desenată este cât o fereastră mică. Ce faci?', 'Ușa desenată este cât o fereastră mică. Ce faci?', 'o fac puțin mai înaltă decât omul de probă', ['o las așa', 'o fac cât blocul'], 'Ușa trebuie să fie pe măsura omului.'),
  ];
}
