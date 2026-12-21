// Științe ale naturii, clasa a IV-a (varianta Integrală): Circuite electrice simple — toată lecția de la școală, spusă concis.
// Ce știm deja: aparatele transformă curentul în lumină, căldură, mișcare, sunet; sursele (bateria, priza și centralele
// electrice). Regulile de siguranță (doar baterii mici, niciodată priza, cablurile stricate, firele căzute, apa). Piesele
// circuitului (sursa cu borne, conductorii de legătură, consumatorul — becul cu filament —, întrerupătorul). Circuitul
// închis și deschis; schema circuitului. Conductori și izolatori (metalele, grafitul; plasticul, cauciucul, lemnul uscat,
// sticla, hârtia, porțelanul); apa și corpul conduc. Capcane (ambele fire la aceeași bornă, firul prins de înveliș,
// scurtcircuitul). Aplicăm: lanterna, căutarea defectului, stâlpii, economisirea energiei.
// Desenele de circuit sunt SVG, cu firele trase cap la cap. Varianta De bază: cl4-circuite-electrice. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-circuite-electrice-integral', baza: 'cl4-circuite-electrice', titlu: 'Circuite electrice simple. Materiale care conduc curentul electric', icon: '💡', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-circuite-electrice'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Siguranța mai întâi', 'Piesele circuitului', 'Circuit închis, circuit deschis', 'Conductori și izolatori', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri (obiectele stau la ~150 px)

// ---------- desenul circuitului (SVG) ----------
// Firele (class="f") se leagă doar cap la cap. Bateria: borna minus (150,218), borna plus (288,218).
// Becul: contactele (180,100) și (260,100). <desc> spune ce fel de circuit este: inchis sau deschis.
const svg = (corp, stare) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 250"><desc>${stare}</desc>${corp}</svg>`)}`;
const ROSU = '#f87171', ALBASTRU = '#93c5fd', LUMINA = '#fde047';
const fir = (puncte, c) => `<polyline class="f" points="${puncte}" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
const BATERIE = '<g class="bat" data-plus="288,218" data-minus="150,218"><rect x="150" y="200" width="104" height="36" rx="6" fill="#374151"/><rect x="246" y="200" width="36" height="36" rx="6" fill="#f59e0b"/><rect x="282" y="209" width="6" height="18" rx="2" fill="#d1d5db"/><text x="172" y="227" font-size="26" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">−</text><text x="264" y="227" font-size="24" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">+</text></g>';
const raze = (cx, cy, r1, r2) => [-90, -45, -135, -10, -170].map((a) => {
  const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  return `<line x1="${Math.round(cx + r1 * c)}" y1="${Math.round(cy + r1 * s)}" x2="${Math.round(cx + r2 * c)}" y2="${Math.round(cy + r2 * s)}" stroke="${LUMINA}" stroke-width="4" stroke-linecap="round"/>`;
}).join('');
// lumina: 0 = stins, 1 = aprins, 0.5 = aprins slab
const bec = (lumina) => `<g class="bec" data-a="180,100" data-b="260,100">${lumina === 1 ? raze(220, 44, 38, 52) : ''}<circle cx="220" cy="44" r="30" fill="${lumina ? LUMINA : '#e5e7eb'}"${lumina === 0.5 ? ' fill-opacity="0.45"' : ''} stroke="#f8fafc" stroke-width="2"/><polyline points="210,72 212,50 216,42 220,50 224,42 228,50 230,72" fill="none" stroke="#92400e" stroke-width="2"/><rect x="206" y="70" width="28" height="20" rx="3" fill="#9ca3af"/><rect x="180" y="91" width="80" height="18" rx="5" fill="#6b7280"/><circle cx="180" cy="100" r="5" fill="#e5e7eb"/><circle cx="260" cy="100" r="5" fill="#e5e7eb"/></g>`;
const intrerupator = (inchis) => `<rect x="76" y="106" width="78" height="10" rx="3" fill="#a16207"/>${inchis ? '<line class="f" x1="85" y1="100" x2="145" y2="100" stroke="#e5e7eb" stroke-width="6" stroke-linecap="round"/>' : '<line class="f" x1="85" y1="100" x2="134" y2="66" stroke="#e5e7eb" stroke-width="6" stroke-linecap="round"/>'}<circle cx="85" cy="100" r="6" fill="#facc15"/><circle cx="145" cy="100" r="6" fill="#facc15"/>`;
const CLESTI = '<rect x="310" y="210" width="14" height="16" rx="2" fill="#111827" stroke="#f87171" stroke-width="2"/><rect x="364" y="210" width="14" height="16" rx="2" fill="#111827" stroke="#f87171" stroke-width="2"/>';
// stanga: 'fir' | 'desprins' | 'inchis' | 'deschis' (întrerupătorul) | 'plus' (firul becului dus tot la borna plus);
// dreapta: 'fir' | 'gol' | obiectul din pauză { conduce, c }
const circuit = ({ stanga = 'fir', dreapta = 'fir', stare, lumina = stare === 'inchis' ? 1 : 0 }) => {
  let c = '';
  if (stanga === 'fir') c += fir('150,218 50,218 50,100 180,100', ALBASTRU);
  if (stanga === 'desprins') c += fir('150,218 50,218 50,100 140,100 152,124', ALBASTRU);
  if (stanga === 'plus') c += fir('180,100 50,100 50,244 296,244 296,218 288,218', ALBASTRU);
  if (stanga === 'inchis' || stanga === 'deschis') c += fir('150,218 50,218 50,100 85,100', ALBASTRU) + fir('145,100 180,100', ALBASTRU) + intrerupator(stanga === 'inchis');
  if (dreapta === 'fir') c += fir('288,218 400,218 400,100 260,100', ROSU);
  else {
    c += fir('288,218 318,218', ROSU) + fir('370,218 400,218 400,100 260,100', ROSU);
    if (dreapta !== 'gol') c += `<line class="${dreapta.conduce ? 'f' : 'iz'}" x1="318" y1="218" x2="370" y2="218" stroke="${dreapta.c}" stroke-width="14" stroke-linecap="round"/>`;
    c += CLESTI;
  }
  return { k: 'circ', img: svg(c + BATERIE + bec(lumina), stare), m: 440, h: 250, x: 312, y: 150 };
};
// schema circuitului, desenată cu semne: bateria (linia lungă = plus, linia scurtă = minus), becul (cerc cu X), întrerupătorul
const schema = (inchis) => {
  const stare = inchis ? 'inchis' : 'deschis';
  const t = (x, y, s) => `<text x="${x}" y="${y}" font-size="24" font-family="Arial" font-weight="700" fill="#f8fafc" text-anchor="middle">${s}</text>`;
  const c = fir('208,220 60,220 60,40 120,40', '#f8fafc') + fir('170,40 250,40', '#f8fafc') + fir('310,40 380,40 380,220 232,220', '#f8fafc')
    + (inchis ? '<line class="f" x1="120" y1="40" x2="170" y2="40" stroke="#f8fafc" stroke-width="6" stroke-linecap="round"/>' : '<line class="f" x1="120" y1="40" x2="162" y2="12" stroke="#f8fafc" stroke-width="6" stroke-linecap="round"/>')
    + '<circle cx="120" cy="40" r="6" fill="#facc15"/><circle cx="170" cy="40" r="6" fill="#facc15"/>'
    + `<g class="bat" data-plus="232,220" data-minus="208,220"><line x1="208" y1="206" x2="208" y2="234" stroke="#f8fafc" stroke-width="8"/><line x1="232" y1="194" x2="232" y2="246" stroke="#f8fafc" stroke-width="3"/>${t(252, 202, '+')}${t(190, 202, '−')}</g>`
    + `<g class="bec" data-a="250,40" data-b="310,40"><circle cx="280" cy="40" r="30" fill="${inchis ? LUMINA : 'none'}" stroke="#f8fafc" stroke-width="4"/><line x1="259" y1="19" x2="301" y2="61" stroke="${inchis ? '#1f2937' : '#f8fafc'}" stroke-width="4"/><line x1="301" y1="19" x2="259" y2="61" stroke="${inchis ? '#1f2937' : '#f8fafc'}" stroke-width="4"/></g>`;
  return { k: 'circ', img: svg(c, stare), m: 440, h: 250, x: 312, y: 145 };
};
const eticheta = (w, bg, y = 330) => et('et', w, 312, y, bg, 22);

// ---------- tabla ----------
const START = [ob('s1', '💡', null, 312, 130, 130), et('s2', 'Circuite electrice simple', 312, 280, '#fde68a', 26)];
const APARATE = [
  ob('a1', '💡', 'becul: lumină', 90, 130, 70), ob('a2', '♨️', 'fierul de călcat: căldură', 240, 130, 70), ob('a3', '🌀', 'ventilatorul: mișcare', 390, 130, 70), ob('a4', '🔔', 'soneria: sunet', 530, 130, 70),
  et('a5', 'aparatele transformă curentul electric', 312, 290, '#fde68a', 20),
];
const SURSE = [
  ob('b1', '🔋', 'bateria: curent slab', 150, 110, 80), ob('b2', '🔌', 'priza: curent puternic', 470, 110, 80),
  ob('c1', '💧', 'hidrocentrala', 110, 250, 56), ob('c2', '🌬️', 'centrala eoliană', 250, 250, 56), ob('c3', '☀️', 'panourile solare', 390, 250, 56), ob('c4', '🏭', 'termocentrala', 530, 250, 56),
];
const REGULI = [
  et('r0', 'Regulile de siguranță', 312, 40, '#bbf7d0', 26),
  et('r1', '🔋 Doar baterii mici, cu un adult', 312, 100, '#f8fafc', 20),
  et('r2', '🚫 Niciodată priza; nu băgăm nimic în ea', 312, 155, '#fecaca', 20),
  et('r3', '✂️ Cablul rupt: nu-l folosim, spunem unui adult', 312, 210, '#fecaca', 20),
  et('r4', '🔌 Ștecherul îl scoate un adult, nu de cablu', 312, 265, '#f8fafc', 20),
  et('r5', '⚠️ De firele căzute nu ne apropiem', 312, 320, '#fecaca', 20),
];
const PIESE = [
  ob('p1', '🔋', 'sursa de curent', 90, 110, 70), ob('p2', '➰', 'conductorii de legătură', 240, 110, 70), ob('p3', '💡', 'consumatorul', 390, 110, 70), ob('p4', '🔘', 'întrerupătorul', 530, 110, 70),
  et('d1', 'bateria: 2 borne, plus (+) și minus (−)', 312, 250, '#f8fafc', 19),
  et('d2', 'firele: cupru, învelit în plastic', 312, 305, '#f8fafc', 19),
];
const BEC = [ob('bc', '💡', null, 170, 160, 150), et('f1', 'filamentul: un fir foarte subțire', 444, 90, '#fde68a', 19), et('f2', 'contactul 1: pe filet, lateral', 444, 160, '#f8fafc', 19), et('f3', 'contactul 2: jos, la vârf', 444, 220, '#f8fafc', 19), et('f4', 'alți consumatori: motorașul, soneria', 444, 290, '#bbf7d0', 17)];
const INCHIS = [circuit({ stare: 'inchis' }), eticheta('circuit închis: becul luminează', '#bbf7d0')];
const DESPRINS = [circuit({ stanga: 'desprins', stare: 'deschis' }), eticheta('circuit deschis: un fir s-a desprins', '#fecaca')];
const INTR_INCHIS = [circuit({ stanga: 'inchis', stare: 'inchis' }), eticheta('întrerupătorul închis: circuit închis', '#bbf7d0')];
const INTR_DESCHIS = [circuit({ stanga: 'deschis', stare: 'deschis' }), eticheta('lamela ridicată: circuit deschis', '#fecaca')];
const SCHEMA = [schema(true), et('s1', 'schema circuitului: un circuit închis', 312, 300, '#bbf7d0', 20), et('s2', 'baterie: linie lungă (+) și scurtă (−) · bec: cerc cu X', 312, 355, '#f8fafc', 17)];
const SCHEMA_DESCHIS = [schema(false), et('s1', 'întrerupătorul ridicat: circuit deschis', 312, 300, '#fecaca', 20)];
const GOL = [circuit({ dreapta: 'gol', stare: 'deschis' }), eticheta('capetele nu se ating: circuit deschis', '#fecaca')];
const AGRAFA = [circuit({ dreapta: { conduce: true, c: '#cbd5e1' }, stare: 'inchis' }), ob('ob', '📎', null, 344, 268, 40), eticheta('agrafa de metal: conductor', '#bbf7d0')];
const RIGLA = [circuit({ dreapta: { conduce: false, c: '#60a5fa' }, stare: 'deschis' }), ob('ob', '📏', null, 344, 268, 40), eticheta('rigla de plastic: izolator', '#fecaca')];
const GRAFIT = [circuit({ dreapta: { conduce: true, c: '#4b5563' }, stare: 'inchis', lumina: 0.5 }), ob('ob', '✏️', null, 344, 268, 40), eticheta('grafitul: conductor, dar slab', '#bbf7d0')];
const TABEL = [
  et('h1', 'CONDUCTORI', 160, 45, '#bbf7d0', 24), et('h2', 'IZOLATORI', 464, 45, '#fecaca', 24),
  et('a1', 'fierul, cuprul', 160, 110, '#f8fafc', 20), et('a2', 'plasticul, cauciucul', 464, 110, '#f8fafc', 20),
  et('b1', 'aluminiul, oțelul', 160, 165, '#f8fafc', 20), et('b2', 'lemnul uscat, hârtia', 464, 165, '#f8fafc', 20),
  et('c1', 'grafitul din creion', 160, 220, '#f8fafc', 20), et('c2', 'sticla, porțelanul', 464, 220, '#f8fafc', 20),
  et('d1', 'apa de la robinet, corpul omului', 160, 285, '#fde68a', 17), et('d2', 'țesăturile uscate', 464, 285, '#f8fafc', 20),
];
const APA = [ob('ap', '🚰', 'apa de la robinet', 160, 120, 90), ob('mn', '✋', 'mâinile: doar uscate', 464, 120, 90), et('w1', 'apa și corpul nostru conduc curentul!', 312, 260, '#fecaca', 21), et('w2', 'niciun aparat din priză lângă cadă sau chiuvetă', 312, 315, '#bfdbfe', 18)];
const CABLU = [ob('cb', '🔌', null, 160, 120, 100), ob('sr', '🪛', 'mâner izolator', 464, 120, 90), et('c1', 'în interior: cupru, conductor', 312, 255, '#fde68a', 20), et('c2', 'învelișul: plastic, izolator', 312, 310, '#bfdbfe', 20)];
const AMBELE_PLUS = [circuit({ stanga: 'plus', stare: 'deschis' }), eticheta('ambele fire la borna plus: circuit deschis', '#fecaca', 340)];
const INVELIS = [ob('fi', '➰', null, 312, 110, 100), et('v1', 'capătul firului: cupru curat, fără plastic', 312, 230, '#bbf7d0', 21), et('v2', 'prins de plastic: circuitul rămâne deschis', 312, 290, '#fecaca', 21)];
const SCURT = [ob('bt', '🔋', null, 312, 110, 100), et('x1', 'NU legăm o bornă direct de cealaltă!', 312, 230, '#fecaca', 22), et('x2', 'scurtcircuit: firul se încinge, bateria se strică', 312, 290, '#fecaca', 20)];
const LANTERNA = [
  ob('ln', '🔦', 'lanterna', 312, 100, 100),
  et('l1', 'bateriile = sursa', 160, 225, '#f8fafc', 19), et('l2', 'lamelele de metal = conductorii', 464, 225, '#f8fafc', 19),
  et('l3', 'becul = consumatorul', 160, 285, '#f8fafc', 19), et('l4', 'butonul = întrerupătorul', 464, 285, '#f8fafc', 19),
  et('l5', 'nu merge? bateriile, contactele, becul ars', 312, 345, '#fecaca', 18),
];
// un stâlp de lemn cu traversă și doi izolatori albi; fiecare fir (văzut din capăt, ca un punct roșu) stă pe izolatorul lui
const STALP_IMG = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 230"><rect x="92" y="34" width="16" height="196" fill="#a16207"/><rect x="24" y="46" width="152" height="12" rx="3" fill="#a16207"/><rect x="40" y="26" width="16" height="22" rx="5" fill="#f8fafc"/><rect x="144" y="26" width="16" height="22" rx="5" fill="#f8fafc"/><circle cx="48" cy="22" r="7" fill="#f87171"/><circle cx="152" cy="22" r="7" fill="#f87171"/></svg>')}`;
const STALP = [{ k: 'st', img: STALP_IMG, m: 200, h: 230, x: 150, y: 170 }, et('s1', 'izolatori de sticlă sau porțelan', 430, 90, '#bfdbfe', 20), et('s2', 'curentul nu trece în stâlp', 430, 150, '#f8fafc', 20), ob('pa', '🐦', 'pasărea atinge un singur fir', 430, 260, 60)];
const ECONOMIE = [ob('e1', '💡', 'stingem lumina', 110, 120, 70), ob('e2', '📺', 'oprim ce nu folosim', 312, 120, 70), ob('e3', '☀️', 'folosim lumina zilei', 514, 120, 70), et('e4', 'economisim energia electrică', 312, 280, '#bbf7d0', 24)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre circuitele electrice simple: de unde vine curentul, din ce piese e făcut un circuit, cum îl desenăm și ce materiale lasă curentul să treacă.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Seara apăs pe întrerupător și se face lumină. Dar cum ajunge curentul la bec?' },
  { c: 'B', poza: 'arata', t: 'Curentul electric curge doar pe un drum închis, numit circuit electric. Hai să-l descoperim pas cu pas.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Aparatele electrice transformă curentul în altceva. Becul îl transformă în lumină, fierul de călcat în căldură, ventilatorul în mișcare, iar soneria în sunet.', s: { obiecte: APARATE } },
  { c: 'B', q: { text: 'În ce transformă ventilatorul curentul electric?', var: ['în mișcare', 'în lumină', 'în sunet'], corect: 'în mișcare', bine: 'Corect! Elicea ventilatorului se învârte: curentul devine mișcare.', rau: 'Becul dă lumină, soneria dă sunet. Ventilatorul se învârte, deci transformă curentul în mișcare.' }, s: { obiecte: cu(APARATE, 'a3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Curentul vine dintr-o sursă. Lanterna și telecomanda au baterii, cu un curent slab. Aparatele mari se pun în priză. Curentul din priză e foarte puternic și vine pe fire lungi de la centralele electrice: hidrocentrale, centrale eoliene, panouri solare sau termocentrale.', s: { obiecte: SURSE } },
  { c: 'B', q: { text: 'Care aparat funcționează de obicei cu baterii?', var: ['telecomanda', 'frigiderul', 'mașina de spălat'], corect: 'telecomanda', bine: 'Bravo! Telecomanda are baterii mici. Frigiderul și mașina de spălat iau curent de la priză.', rau: 'Frigiderul și mașina de spălat sunt aparate mari: se pun în priză. Telecomanda merge cu baterii.' } },

  // Siguranța mai întâi
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte de orice experiment, regulile. Lucrăm doar cu baterii mici și doar cu un adult. Nu facem niciodată experimente cu priza și nu băgăm nimic în ea: curentul de acolo poate răni foarte grav.', s: { obiecte: cu(REGULI, ['r1', 'r2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un aparat cu cablul rupt nu îl folosim: îl arătăm unui adult. Ștecherul îl scoate tot un adult, trăgând de ștecher, nu de cablu.', s: { obiecte: cu(REGULI, ['r3', 'r4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă văd pe stradă un fir căzut de pe stâlp?' },
  { c: 'B', poza: 'arata', t: 'Nu te apropii de el și nu-l atingi, nici cu un băț. Te îndepărtezi și anunți un adult, care sună la unu-unu-doi.', s: { obiecte: cu(REGULI, 'r5', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg vrea să bage o agrafă în priză, ca să vadă ce se întâmplă. Ce îi spui?', var: ['niciodată, e foarte periculos', 'încearcă, dar cu grijă', 'doar cu mănuși'], corect: 'niciodată, e foarte periculos', bine: 'Bravo! În priză nu băgăm nimic. Agrafa o testăm doar cu o baterie mică.', rau: 'Nici cu grijă, nici cu mănuși: curentul din priză poate răni foarte grav. Testăm doar cu baterii mici.' }, s: { obiecte: REGULI } },

  // Piesele circuitului
  { cap: 3, c: 'B', poza: 'arata', t: 'Un circuit simplu are patru piese. Sursa de curent este bateria, numită și pilă electrică. Ea are două borne, adică două capete de legătură: plus și minus. Conductorii de legătură sunt firele: sârmă de cupru învelită în plastic.', s: { obiecte: cu(PIESE, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Consumatorul folosește curentul: becul, un motoraș sau o sonerie. Întrerupătorul deschide și închide drumul curentului.', s: { obiecte: cu(PIESE, ['p3', 'p4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Becul are înăuntru filamentul, un fir foarte subțire care se încinge și luminează. Are două contacte: unul pe filet și unul jos, la vârf. Curentul intră pe unul și iese pe celălalt.', s: { obiecte: BEC } },
  { c: 'B', q: { text: 'Cum se numesc capetele de legătură ale bateriei?', var: ['borne', 'filamente', 'lamele'], corect: 'borne', bine: 'Corect! Bateria are două borne: plus și minus.', rau: 'Filamentul este în bec. Capetele bateriei se numesc borne: plus și minus.' }, s: { obiecte: PIESE } },
  { c: 'B', q: { text: 'Ce rol are becul într-un circuit?', var: ['consumator', 'sursă de curent', 'întrerupător'], corect: 'consumator', bine: 'Bravo! Becul folosește curentul și îl transformă în lumină.', rau: 'Sursa este bateria. Becul folosește curentul, deci este consumator.' }, s: { obiecte: cu(PIESE, 'p3', { lumina: true }) } },

  // Circuit închis, circuit deschis
  { cap: 4, c: 'B', poza: 'arata', t: 'Legăm un fir de la borna minus la bec și alt fir de la bec înapoi la borna plus. Drumul e complet, fără nicio pauză. Acesta este un circuit închis: becul luminează.', s: { obiecte: INCHIS } },
  { c: 'B', poza: 'arata', t: 'Dacă un fir se desprinde, drumul are o întrerupere. Circuitul este deschis, iar becul se stinge.', s: { obiecte: DESPRINS } },
  { c: 'B', poza: 'arata', t: 'Întrerupătorul face asta fără să desfacem firele. Lamela apăsată închide circuitul, lamela ridicată îl deschide. Întrerupătorul de pe perete face la fel cu becul din tavan.', s: { obiecte: INTR_INCHIS } },
  { c: 'B', q: { text: 'Becul e stins, iar lamela întrerupătorului e ridicată. Ce faci ca să se aprindă?', var: ['închid întrerupătorul', 'mai pun un fir lângă', 'scot bateria'], corect: 'închid întrerupătorul', bine: 'Bravo! Apăsăm lamela, drumul devine complet și becul se aprinde.', rau: 'Lamela ridicată lasă o pauză în drum. Închidem întrerupătorul și becul se aprinde.' }, s: { obiecte: INTR_DESCHIS } },
  { c: 'B', poza: 'arata', t: 'Circuitul se poate desena simplu, cu semne. Bateria e o linie lungă, pentru plus, și una scurtă, pentru minus. Becul e un cerc cu un X. Întrerupătorul e o linie care se poate ridica. Acest desen se numește schema circuitului.', s: { obiecte: SCHEMA } },
  { c: 'B', q: { text: 'În schema circuitului, ce înseamnă cercul cu un X?', var: ['becul', 'bateria', 'întrerupătorul'], corect: 'becul', bine: 'Corect! Cercul cu X este becul. Bateria e o linie lungă și una scurtă.', rau: 'Bateria se desenează cu o linie lungă și una scurtă. Cercul cu X este becul.' }, s: { obiecte: SCHEMA } },
  { c: 'B', q: { text: 'În schemă, întrerupătorul este ridicat. Ce face becul?', var: ['e stins: circuitul e deschis', 'luminează: circuitul e închis'], corect: 'e stins: circuitul e deschis', bine: 'Bravo! Întrerupătorul ridicat lasă o pauză, deci circuitul e deschis.', rau: 'Când întrerupătorul e ridicat, drumul are o pauză. Circuitul e deschis, iar becul e stins.' }, s: { obiecte: SCHEMA_DESCHIS } },

  // Conductori și izolatori
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum circuitul devine detector. Lăsăm o pauză între doi clești mici și punem obiecte între ei. Dacă becul se aprinde, curentul trece prin obiect.', s: { obiecte: GOL } },
  { c: 'B', poza: 'arata', t: 'Agrafa de metal aprinde becul. Materialele care lasă curentul să treacă se numesc conductori electrici.', s: { obiecte: AGRAFA } },
  { c: 'B', poza: 'arata', t: 'Rigla de plastic nu aprinde becul. Materialele care nu lasă curentul să treacă se numesc izolatori electrici.', s: { obiecte: RIGLA } },
  { c: 'C', poza: 'gandeste', t: 'Dar mina creionului? Ea nu e din metal.' },
  { c: 'B', poza: 'arata', t: 'Mina e din grafit, iar becul se aprinde, dar slab. Grafitul este conductor, însă mai slab decât metalele.', s: { obiecte: GRAFIT } },
  { c: 'B', poza: 'arata', t: 'Așa am aflat: metalele, ca fierul, cuprul, aluminiul și oțelul, sunt conductori. Plasticul, cauciucul, lemnul uscat, hârtia, sticla, porțelanul și țesăturile uscate sunt izolatori.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Ce obiect aprinde becul, pus între clești?', var: ['un cui de fier', 'o gumă de șters', 'o lingură de lemn'], corect: 'un cui de fier', bine: 'Bravo! Cuiul e de metal, iar metalele sunt conductori.', rau: 'Cauciucul și lemnul uscat sunt izolatori. Cuiul de fier e metal, deci conductor.' }, s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'Atenție: apa de la robinet conduce curentul, la fel și corpul nostru. De aceea atingem aparatele doar cu mâinile uscate și nu folosim aparate din priză lângă cadă sau chiuvetă.', s: { obiecte: APA } },
  { c: 'B', poza: 'arata', t: 'Acum înțelegem cablul: în interior, cuprul conduce curentul. Învelișul de plastic e izolator și ne apără. Tot așa, uneltele electricienilor au mânere izolatoare, din plastic sau din cauciuc.', s: { obiecte: CABLU } },
  { c: 'B', q: { text: 'De ce au uneltele electricienilor mânere de plastic sau de cauciuc?', var: ['sunt izolatori', 'sunt conductori', 'sunt mai colorate'], corect: 'sunt izolatori', bine: 'Corect! Plasticul și cauciucul nu lasă curentul să treacă spre mână.', rau: 'Plasticul și cauciucul sunt izolatori: opresc curentul să ajungă la mâna electricianului.' }, s: { obiecte: CABLU } },
  { c: 'B', q: { text: 'De ce nu atingem întrerupătorul cu mâna udă?', var: ['apa conduce curentul', 'apa strică vopseaua', 'mâna alunecă'], corect: 'apa conduce curentul', bine: 'Bravo! Prin mâna udă, curentul din casă ar putea trece prin corp.', rau: 'Motivul e altul: apa de la robinet conduce curentul, iar curentul din casă ar putea trece prin corp.' }, s: { obiecte: APA } },

  // Capcane
  { cap: 6, c: 'B', poza: 'arata', t: 'Prima capcană: un elev a legat ambele fire ale becului la borna plus. Becul nu se aprinde! Drumul trebuie să plece de la o bornă și să se întoarcă la cealaltă.', s: { obiecte: AMBELE_PLUS } },
  { c: 'B', q: { text: 'Ambele fire ale becului sunt legate la aceeași bornă. Ce se întâmplă?', var: ['becul nu se aprinde', 'becul luminează tare', 'becul luminează slab'], corect: 'becul nu se aprinde', bine: 'Corect! Drumul nu se întoarce la cealaltă bornă, deci circuitul nu e complet.', rau: 'Curentul are nevoie de un drum de la o bornă la cealaltă. Cu ambele fire la aceeași bornă, becul rămâne stins.' }, s: { obiecte: AMBELE_PLUS } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: capetele firelor trebuie să fie fără înveliș. Dacă prindem firul de partea cu plastic, plasticul izolează și circuitul rămâne deschis.', s: { obiecte: INVELIS } },
  { c: 'B', poza: 'arata', t: 'A treia: nu legăm niciodată un fir direct de la o bornă la cealaltă, fără consumator. Asta se numește scurtcircuit: firul se încinge și ne putem frige, iar bateria se strică.', s: { obiecte: SCURT } },
  { c: 'B', q: { text: 'De ce nu legăm un fir direct de la o bornă la cealaltă?', var: ['firul se încinge și bateria se strică', 'becul ar lumina mai frumos', 'nu se întâmplă nimic'], corect: 'firul se încinge și bateria se strică', bine: 'Bravo! Acesta este scurtcircuitul și nu îl facem niciodată.', rau: 'Fără consumator, firul se încinge, iar bateria se strică. Asta se numește scurtcircuit.' }, s: { obiecte: SCURT } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Lanterna este un circuit simplu: bateriile sunt sursa, lamelele de metal sunt conductorii, becul este consumatorul, iar butonul este întrerupătorul. Dacă nu merge, verificăm bateriile, contactele și becul. La un bec ars, filamentul s-a rupt și circuitul s-a deschis.', s: { obiecte: LANTERNA } },
  { c: 'B', q: { text: 'Lanterna are baterii noi, puse corect, dar nu luminează. Ce poate fi?', var: ['becul e ars', 'bateriile sunt prea noi', 'carcasa e de plastic'], corect: 'becul e ars', bine: 'Corect! Filamentul rupt lasă o pauză în drum: circuitul e deschis.', rau: 'Bateriile noi sunt bune, iar carcasa de plastic e normală. Probabil filamentul becului s-a rupt.' }, s: { obiecte: LANTERNA } },
  { c: 'B', poza: 'arata', t: 'Pe stâlpi, firele stau pe piese de sticlă sau de porțelan. Ele sunt izolatori și nu lasă curentul să treacă în stâlp.', s: { obiecte: STALP } },
  { c: 'C', poza: 'gandeste', t: 'Atunci de ce păsările de pe fire nu pățesc nimic?' },
  { c: 'B', poza: 'arata', t: 'Pasărea atinge un singur fir și nu atinge pământul, așa că prin ea curentul nu are drum. Un om lângă un fir căzut stă pe pământ, iar curentul poate trece prin el. De aceea nu ne apropiem.', s: { obiecte: cu(STALP, 'pa', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Curentul electric nu trebuie risipit. Îl economisim: stingem lumina când ieșim din cameră, oprim aparatele pe care nu le folosim și ne bucurăm de lumina zilei.', s: { obiecte: ECONOMIE } },
  { c: 'B', q: { text: 'Cum economisești energia electrică acasă?', var: ['sting lumina când ies din cameră', 'las televizorul pornit toată noaptea', 'aprind toate becurile ziua'], corect: 'sting lumina când ies din cameră', bine: 'Bravo! Un bec stins când nu e nevoie de el înseamnă energie economisită.', rau: 'Aparatele pornite degeaba risipesc energia. Stingem lumina când ieșim din cameră.' }, s: { obiecte: ECONOMIE } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Circuitul simplu: sursa, conductorii de legătură, consumatorul, întrerupătorul.', 'Bateria are două borne: plus și minus.', 'Circuit închis: drum complet, becul luminează. Circuit deschis: drumul are o pauză.', 'Schema: bateria e o linie lungă și una scurtă, becul e un cerc cu X.', 'Conductori: metalele, grafitul. Izolatori: plasticul, cauciucul, lemnul uscat, sticla.', 'Apa de la robinet și corpul omului conduc curentul.', 'Doar baterii mici! Niciodată priza, niciodată scurtcircuit.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['bornă: capătul de legătură al bateriei', 'consumator: piesa care folosește curentul', 'întrerupător: deschide și închide circuitul', 'conductor: lasă curentul să treacă', 'izolator: nu lasă curentul să treacă', 'scurtcircuit: bornele legate direct, fără consumator'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Circuitul electric simplu are: sursa de curent (bateria), conductorii de legătură (firele), consumatorul (becul) și întrerupătorul.',
    'Bateria are două borne: plus (+) și minus (−).',
    'Circuit închis: drumul curentului e complet, becul luminează. Circuit deschis: drumul are o întrerupere, becul e stins.',
    'Schema circuitului: bateria = o linie lungă și una scurtă; becul = un cerc cu X; întrerupătorul = o linie care se ridică.',
    'Conductori electrici: metalele (fier, cupru, aluminiu), grafitul. Izolatori: plasticul, cauciucul, lemnul uscat, hârtia, sticla, porțelanul.',
    'Apa de la robinet și corpul omului conduc curentul.',
    'Siguranța: doar baterii mici, cu un adult; niciodată priza; nu ne apropiem de firele căzute; nu facem scurtcircuit.',
  ],
  cuvinte: [
    { cuvant: 'bornă', sens: 'capătul de legătură al bateriei (plus sau minus)' },
    { cuvant: 'consumator', sens: 'piesa care folosește curentul (becul, motorașul, soneria)' },
    { cuvant: 'întrerupător', sens: 'piesa care deschide și închide circuitul' },
    { cuvant: 'conductor electric', sens: 'material care lasă curentul să treacă' },
    { cuvant: 'izolator electric', sens: 'material care nu lasă curentul să treacă' },
    { cuvant: 'scurtcircuit', sens: 'bornele legate direct, fără consumator; este periculos' },
  ],
  intrebari: [
    { q: 'Care sunt piesele unui circuit electric simplu?', r: 'Sursa de curent, conductorii de legătură, consumatorul și întrerupătorul.' },
    { q: 'Ce este un circuit deschis?', r: 'Un circuit în care drumul curentului are o întrerupere; becul nu luminează.' },
    { q: 'Dă două exemple de conductori și două de izolatori.', r: 'Conductori: fierul, cuprul. Izolatori: plasticul, cauciucul.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Curentul trece doar pe un drum complet, de la o bornă la cealaltă. Metalele sunt conductori, plasticul și cauciucul sunt izolatori.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care piesă a circuitului este sursa de curent?', null, 'bateria', ['becul', 'firul'], 'Bateria dă curentul. Firele îl duc, iar becul îl folosește.'),
    e('În ce transformă becul curentul electric?', null, 'în lumină', ['în mișcare', 'în sunet'], 'Becul luminează: transformă curentul în lumină și în căldură.'),
    e('În ce fel de circuit luminează becul?', null, 'în circuitul închis', ['în circuitul deschis', 'în niciunul'], 'Becul luminează doar când drumul curentului este complet.'),
    e('Care obiect este conductor electric?', null, 'cheia de metal', ['paharul de sticlă', 'guma de șters'], 'Metalele lasă curentul să treacă. Sticla și cauciucul sunt izolatori.'),
    // mediu
    e('Care material este izolator electric?', null, 'plasticul', ['cuprul', 'aluminiul'], 'Plasticul nu lasă curentul să treacă. De aceea învelim firele în plastic.'),
    e('La ce folosește întrerupătorul?', null, 'deschide și închide circuitul', ['produce curent', 'încălzește firele'], 'Întrerupătorul face sau desface drumul curentului, fără să desfacem firele.'),
    e('Cum se desenează bateria în schema circuitului?', null, 'o linie lungă și una scurtă', ['un cerc cu X', 'o linie care se ridică'], 'Linia lungă este plusul, linia scurtă este minusul. Cercul cu X este becul.'),
    e('Ce material conduce curentul, deși nu este metal?', null, 'grafitul din creion', ['plasticul', 'cauciucul'], 'Mina creionului, din grafit, aprinde slab becul: este un conductor mai slab.'),
    e('Vezi un fir căzut de pe stâlp. Ce faci?', null, 'mă îndepărtez și anunț un adult', ['îl mut cu un băț', 'îl ating ușor'], 'Un fir căzut poate fi foarte periculos. Nu ne apropiem și anunțăm imediat un adult.'),
    e('Din ce sunt făcute firele electrice?', null, 'cupru învelit în plastic', ['plastic învelit în cupru', 'lemn învelit în hârtie'], 'Cuprul, în interior, conduce curentul. Plasticul de afară este izolator și ne apără.'),
    // de gândire
    e('Ambele fire ale becului sunt legate la aceeași bornă. Se aprinde becul?', null, 'nu, drumul nu e complet', ['da, foarte tare', 'da, dar slab'], 'Drumul curentului trebuie să plece de la o bornă și să se întoarcă la cealaltă.'),
    e('De ce sunt prinse firele de pe stâlpi de piese din porțelan sau sticlă?', null, 'sunt izolatori', ['sunt conductori', 'sunt mai frumoase'], 'Porțelanul și sticla nu lasă curentul să treacă în stâlp.'),
    e('De ce nu folosim uscătorul de păr lângă cada plină?', null, 'apa conduce curentul', ['apa răcește aerul', 'cada e prea mică'], 'Apa de la robinet conduce curentul. Curentul din priză ar putea trece prin apă și prin corp.'),
    e('Ce se întâmplă la un scurtcircuit?', null, 'firul se încinge, bateria se strică', ['becul luminează mai tare', 'bateria se încarcă'], 'Bornele legate direct, fără consumator: firul se încinge, iar bateria se strică.'),
  ];
}
