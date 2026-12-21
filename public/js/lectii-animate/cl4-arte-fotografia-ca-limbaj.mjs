// Arte vizuale și abilități practice, clasa a IV-a: fotografia ca limbaj – fotografia povestește fără cuvinte (ce
// arătăm, de unde și cum); același loc din unghiuri diferite: din față, din spate, lateral, de sus, de jos (căsuța
// desenată în patru vederi) și cum schimbă unghiul mesajul; scenariul în cadre (început, desfășurare, încheiere),
// planul general, planul mediu, prim-planul; povestea „Semințele”, în patru cadre; atelierul: scenariul schițat și apoi
// fotografiat sau desenat, cu reguli: aparatul unui adult, fotografiem oamenii doar cu acordul lor, nu publicăm fără
// acord, nu ne cățărăm pentru un unghi. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-fotografia-ca-limbaj', titlu: 'Fotografia ca limbaj: unghiuri diferite, aceeași poveste', icon: '📸', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-fotografia-ca-limbaj'] };
export const CAPITOLE = ['Pornim', 'Unghiuri diferite', 'Povestea în cadre', 'Atelierul', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const et = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
const IMG = (k, img, x, y, m, h) => ({ k, img, x, y, m, h });

// căsuța, privită din patru unghiuri
const FEREASTRA = (x, y) => `<rect x="${x}" y="${y}" width="30" height="28" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/><line x1="${x + 15}" y1="${y}" x2="${x + 15}" y2="${y + 28}" stroke="#1e3a8a" stroke-width="2"/>`;
const casa = (v) => svg(
  '<rect width="300" height="200" rx="10" fill="#e0f2fe"/>' +
    (v === 'fata' ? '<rect x="70" y="96" width="160" height="90" fill="#fde68a" stroke="#92400e" stroke-width="2"/><polygon points="58,98 242,98 150,36" fill="#b91c1c"/><rect x="186" y="46" width="18" height="34" fill="#57534e"/>' + FEREASTRA(88, 116) + FEREASTRA(182, 116) + '<rect x="134" y="130" width="32" height="56" fill="#7c2d12"/>' : '') +
    (v === 'spate' ? '<rect x="70" y="96" width="160" height="90" fill="#fde68a" stroke="#92400e" stroke-width="2"/><polygon points="58,98 242,98 150,36" fill="#b91c1c"/><rect x="96" y="46" width="18" height="34" fill="#57534e"/>' + FEREASTRA(96, 120) + FEREASTRA(174, 120) : '') +
    (v === 'lateral' ? '<rect x="40" y="100" width="220" height="86" fill="#fcd34d" stroke="#92400e" stroke-width="2"/><rect x="30" y="56" width="240" height="46" fill="#b91c1c"/>' + [70, 110, 150, 190, 230].map((x) => `<line x1="${x}" y1="56" x2="${x}" y2="102" stroke="#7f1d1d" stroke-width="2"/>`).join('') + '<rect x="200" y="30" width="18" height="28" fill="#57534e"/>' + FEREASTRA(80, 124) + FEREASTRA(190, 124) : '') +
    (v === 'sus' ? '<rect x="40" y="10" width="220" height="180" fill="#86efac"/><rect x="70" y="50" width="160" height="100" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/><rect x="70" y="100" width="160" height="50" fill="#b91c1c"/><line x1="70" y1="100" x2="230" y2="100" stroke="#7f1d1d" stroke-width="4"/><rect x="186" y="62" width="18" height="18" fill="#57534e"/><rect x="134" y="150" width="32" height="40" fill="#d6d3d1"/>' : ''),
  300, 200,
);
const PATRU = [
  IMG('f', casa('fata'), 165, 95, 220, 147), IMG('sp', casa('spate'), 459, 95, 220, 147), IMG('l', casa('lateral'), 165, 260, 220, 147), IMG('su', casa('sus'), 459, 260, 220, 147),
  et('ef', 'din față', 290, 40, 16), et('esp', 'din spate', 584, 40, 16), et('el', 'lateral', 290, 205, 16), et('esu', 'de sus', 584, 205, 16),
];
// cele trei feluri de cadre: plan general, plan mediu, prim-plan
const copil = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-60" r="16" fill="#f6c79f"/><path d="M-14 -66 Q0 -84 14 -66 Q8 -76 0 -76 Q-8 -76 -14 -66 Z" fill="#7c2d12"/><circle cx="-5" cy="-60" r="2" fill="#111827"/><circle cx="5" cy="-60" r="2" fill="#111827"/><path d="M-6 -52 Q0 -46 6 -52" stroke="#111827" stroke-width="2" fill="none"/><rect x="-16" y="-42" width="32" height="40" rx="6" fill="#2563eb"/><path d="M-10 -2 V30 M10 -2 V30" stroke="#334155" stroke-width="8"/></g>`;
const cadru = (tip) => svg(
  '<rect width="200" height="150" fill="#bae6fd"/>' +
    (tip === 'general' ? '<rect y="110" width="200" height="40" fill="#86efac"/><circle cx="40" cy="84" r="22" fill="#16a34a"/><rect x="37" y="100" width="6" height="14" fill="#78350f"/><circle cx="160" cy="80" r="26" fill="#15803d"/><rect x="157" y="100" width="6" height="14" fill="#78350f"/>' + copil(100, 112, 0.45) : '') +
    (tip === 'mediu' ? '<rect y="120" width="200" height="30" fill="#86efac"/>' + copil(100, 160, 1.3) : '') +
    (tip === 'prim' ? `<circle cx="100" cy="85" r="62" fill="#f6c79f"/><path d="M38 70 Q100 -10 162 70 Q140 30 100 30 Q60 30 38 70 Z" fill="#7c2d12"/><circle cx="78" cy="84" r="7" fill="#111827"/><circle cx="122" cy="84" r="7" fill="#111827"/><path d="M76 112 Q100 134 124 112" stroke="#111827" stroke-width="5" fill="none"/>` : '') +
    '<rect x="2" y="2" width="196" height="146" fill="none" stroke="#111827" stroke-width="4"/>',
  200, 150,
);
const CADRE = [IMG('g', cadru('general'), 110, 140, 180, 135), IMG('m', cadru('mediu'), 312, 140, 180, 135), IMG('p', cadru('prim'), 514, 140, 180, 135), et('cg', 'plan general: unde?', 110, 240, 16), et('cm', 'plan mediu: cine?', 312, 240, 16), et('cp', 'prim-plan: ce simte?', 514, 240, 16)];
// povestea „Semințele”, în patru cadre
const SEMINTE = svg(
  '<rect width="560" height="150" rx="8" fill="#fef3c7"/>' +
    [0, 1, 2, 3].map((i) => `<rect x="${10 + i * 138}" y="10" width="126" height="110" fill="#bae6fd" stroke="#111827" stroke-width="3"/>`).join('') +
    '<rect x="11" y="80" width="124" height="39" fill="#a16207"/><path d="M20 80 V60 M40 80 V60 M60 80 V60 M80 80 V60 M100 80 V60 M120 80 V60 M14 66 H130" stroke="#92400e" stroke-width="3"/>' +
    '<rect x="149" y="80" width="124" height="39" fill="#a16207"/><ellipse cx="211" cy="60" rx="40" ry="20" fill="#f6c79f"/><circle cx="200" cy="58" r="3" fill="#78350f"/><circle cx="214" cy="62" r="3" fill="#78350f"/><circle cx="224" cy="56" r="3" fill="#78350f"/><circle cx="208" cy="96" r="3" fill="#78350f"/>' +
    '<rect x="287" y="96" width="124" height="23" fill="#a16207"/>' + copil(320, 96, 0.8) + '<path d="M336 52 h30 l16 -10 M346 52 v14 h20 v-14" stroke="#0f766e" stroke-width="5" fill="none"/><path d="M384 46 l6 14 M390 44 l8 12" stroke="#38bdf8" stroke-width="2"/><path d="M395 96 v-10" stroke="#16a34a" stroke-width="3"/>' +
    '<path d="M487 120 V40" stroke="#16a34a" stroke-width="8"/><path d="M487 90 q-30 -6 -36 -24 q26 2 36 24" fill="#22c55e"/>' + Array.from({ length: 8 }, (_, i) => `<ellipse cx="487" cy="22" rx="9" ry="20" fill="#facc15" transform="rotate(${i * 45} 487 40)"/>`).join('') + '<circle cx="487" cy="40" r="11" fill="#78350f"/>' +
    [1, 2, 3, 4].map((n, i) => `<text x="${73 + i * 138}" y="142" font-size="17" font-family="Arial" font-weight="700" fill="#111827" text-anchor="middle">${n}</text>`).join(''),
  560, 150,
);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi folosim fotografia ca pe o limbă: vom povesti fără niciun cuvânt, doar cu imagini alese cu grijă.', s: { obiecte: rand([['ap', '📷', 'fotografie'], ['cr', '✏️', 'schiță'], ['po', '📖', 'poveste']], 150, { m: 96 }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că o fotografie e doar o amintire. Cum poate să povestească?' },
  { c: 'B', poza: 'arata', t: 'Fotograful alege ce arată, de unde privește și ce lasă afară. Cine privește fotografia înțelege un mesaj. De exemplu, o umbrelă udă lângă ușă ne spune că a plouat și că cineva tocmai a venit acasă.', s: { obiecte: [{ k: 'u', e: '🌂', x: 230, y: 150, m: 100 }, { k: 'us', e: '🚪', x: 390, y: 150, m: 100 }], creta: [] } },
  { c: 'B', q: { text: 'O fotografie arată niște cizme pline de noroi, lângă ușă. Ce poveste spune?', var: ['cineva a venit de pe un drum noroios', 'e o zi de vară la plajă', 'nu spune nimic'], corect: 'cineva a venit de pe un drum noroios', bine: 'Corect! Câteva obiecte bine alese pot spune o poveste întreagă.', rau: 'Noroiul de pe cizme ne spune că cineva a mers pe un drum noroios și abia a intrat în casă.' } },

  // Unghiuri diferite
  { cap: 1, c: 'B', poza: 'arata', t: 'Același loc arată altfel din fiecare unghi. Privește căsuța. Din față vedem ușa și ferestrele. Din spate, ușa nu se mai vede. Dintr-o parte, lateral, vedem peretele lung și acoperișul. De sus, acoperișul pare un dreptunghi tăiat de coamă, ca pe o hartă.', s: { obiecte: PATRU } },
  { c: 'B', poza: 'arata', t: 'Privit de jos, un copac pare uriaș și puternic. Privit de sus, un loc ne arată cum sunt așezate lucrurile, ca un plan. Din față vedem bine chipurile, iar din spate vedem ce privesc personajele.', s: { obiecte: coloanaCuv([['u1', 'de jos: mare, puternic'], ['u2', 'de sus: ca o hartă'], ['u3', 'lateral: forma și mișcarea'], ['u4', 'din spate: ce privește personajul']], 80, { m: 20, bg: '#fef3c7', c: INCHIS }, 62) } },
  { c: 'B', q: { text: 'Ce vezi când privești o casă de sus?', var: ['acoperișul', 'ușa de la intrare', 'temelia'], corect: 'acoperișul', bine: 'Bravo! De sus vedem acoperișul și locul din jurul casei, ca pe o hartă.', rau: 'Ușa se vede din față, temelia e sub pământ. De sus vedem acoperișul.' }, s: { obiecte: PATRU } },
  { c: 'B', poza: 'arata', t: 'Unghiul schimbă și mesajul. Un copil fotografiat de jos pare un erou. Fotografiat de sus, pare mic și singur. Fotografiat din spate, privind spre mare, ne face să ne întrebăm la ce se gândește.', s: { obiecte: rand([['j', '🦸', 'de jos: erou'], ['s', '🧍', 'de sus: mic'], ['m', '🌊', 'din spate: ce privește?']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Vrei ca cine privește să se întrebe ce vede personajul. Din ce unghi îl fotografiezi?', var: ['din spate, privind în depărtare', 'din față, foarte de aproape', 'de sus, de foarte departe'], corect: 'din spate, privind în depărtare', bine: 'Corect! Din spate, privim în aceeași direcție cu personajul și ne întrebăm ce vede.', rau: 'Din spate, privim împreună cu personajul în depărtare și ne întrebăm ce vede el.' } },

  // Povestea în cadre
  { cap: 2, c: 'B', poza: 'arata', t: 'O poveste în imagini are început, desfășurare și încheiere. Înainte să fotografiem, o împărțim în cadre și le schițăm în dreptunghiuri, unul după altul. Aceasta este scenariul nostru desenat.', s: { obiecte: [], creta: ['început → desfășurare → încheiere', 'scenariul: cadrele schițate, în ordine'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Folosim trei feluri de cadre. Planul general arată tot locul: unde se petrece povestea. Planul mediu arată personajul: cine e acolo. Prim-planul arată de aproape fața sau un detaliu: ce simte personajul.', s: { creta: [], obiecte: CADRE } },
  { c: 'B', q: { text: 'Ce cadru arată cel mai bine ce simte personajul?', var: ['prim-planul', 'planul general', 'un cadru gol'], corect: 'prim-planul', bine: 'Bravo! De aproape vedem expresia feței.', rau: 'Planul general arată locul, unde personajul e mic. Ce simte el vedem în prim-plan.' }, s: { obiecte: CADRE } },
  { c: 'B', poza: 'arata', t: 'Iată povestea Semințele, în patru cadre. Unu: grădina, în plan general. Doi: mâinile cu semințe, în prim-plan. Trei: copilul udă straturile, din lateral. Patru: floarea crescută, privită de jos.', s: { obiecte: [IMG('sem', SEMINTE, 312, 160, 600, 161)] } },
  { c: 'C', poza: 'bucuros', t: 'În ultimul cadru, floarea privită de jos pare uriașă, ca un copac. Parcă spune: am crescut!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Fiecare cadru are unghiul lui, ales cu un scop. Așa povestea se înțelege fără niciun cuvânt.' },

  // Atelierul
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum îți faci propria poveste. Alege o întâmplare scurtă. Împarte o foaie, cu rigla, în patru dreptunghiuri. În fiecare schițează un cadru și notează dedesubt unghiul și planul. Apoi fotografiezi sau desenezi fiecare cadru.', s: { obiecte: [], creta: ['1. alegem întâmplarea', '2. foaia: patru dreptunghiuri, cu rigla', '3. schițăm cadrele; notăm unghiul și planul', '4. fotografiem sau desenăm'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Regulile fotografului: folosim aparatul foto, telefonul sau tableta unui adult, cu permisiunea lui. Fotografiem oamenii doar cu acordul lor. Nu publicăm fotografii cu colegii fără acordul lor și al părinților. Nu ne cățărăm pentru un unghi și nu privim spre soare prin aparat.', s: { creta: [], obiecte: rand([['a', '📷', 'aparatul unui adult'], ['ac', '🙋', 'cu acordul lor'], ['nu', '🚫', 'nu ne cățărăm']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Vrei să fotografiezi un coleg pentru povestea ta. Ce faci întâi?', var: ['îl întreb dacă e de acord', 'îl fotografiez pe ascuns', 'pun poza direct pe internet'], corect: 'îl întreb dacă e de acord', bine: 'Corect! Imaginea fiecăruia îi aparține. Întâi cerem acordul.', rau: 'Nu fotografiem pe nimeni pe ascuns și nu publicăm fără acord. Întâi îl întrebăm dacă e de acord.' } },
  { c: 'C', poza: 'bucuros', t: 'Povestea mea se numește Ghiozdanul pierdut. Primul cadru e clasa goală, de sus. Ultimul e ghiozdanul găsit, în prim-plan, sub o bancă!' },
  { c: 'B', q: { text: 'Vrei un cadru de sus cu ghiozdanul de pe podea. Cum lucrezi în siguranță?', var: ['țin aparatul deasupra lui, stând pe podea', 'mă urc pe un scaun care se clatină', 'mă cațăr pe dulap'], corect: 'țin aparatul deasupra lui, stând pe podea', bine: 'Bravo! Pentru un obiect mic, unghiul de sus se obține ușor, fără să te cațeri.', rau: 'Nu ne cățărăm niciodată pentru un unghi. Pentru un obiect mic ținem aparatul deasupra lui, stând pe podea.' } },
  { c: 'B', poza: 'bucuros', t: 'La final, colegii privesc cadrele tale în ordine și spun povestea cu cuvintele lor. Dacă au înțeles-o fără să le explici, imaginile tale au vorbit!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum povestim cu imagini.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fotografia ca limbaj', randuri: ['Fotografia povestește: alegem ce arătăm și de unde', 'Unghiuri: din față, din spate, lateral, de sus, de jos', 'Plan general: unde · plan mediu: cine · prim-plan: ce simte', 'Scenariul: cadrele schițate, în ordine', 'Fotografiem oamenii doar cu acordul lor'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'De sus vedem ca pe o hartă, de jos lucrurile par mari. Planul general arată unde, planul mediu cine, prim-planul ce simte. Fotografiem oamenii doar cu acordul lor.' });
  return [
    e('🏠 Privită de sus, o casă ne arată mai ales...', 'Ce ne arată mai ales o casă privită de sus?', 'acoperișul', ['ușa', 'ferestrele din față']),
    e('Un copac fotografiat de jos pare...', null, 'uriaș și puternic', ['mic și slab', 'culcat']),
    e('Cadrul care arată tot locul poveștii este...', null, 'planul general', ['prim-planul', 'planul mediu']),
    e('😊 Fața personajului, de aproape, o arătăm în...', 'În ce cadru arătăm fața personajului, de aproape?', 'prim-plan', ['plan general', 'cadrul gol']),
    e('Povestea împărțită în cadre schițate, în ordine, este...', null, 'scenariul', ['rama', 'legenda']),
    e('📷 Fotografiem un om doar...', 'Când fotografiem un om?', 'cu acordul lui', ['pe ascuns', 'oricând vrem']),
  ];
}
