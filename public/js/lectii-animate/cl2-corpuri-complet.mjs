// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Corpurile geometrice – figura plană și corpul;
// fața (partea plată) și câte fețe are fiecare corp: cubul (șase pătrate egale), cuboidul (șase dreptunghiuri, la fel două
// câte două), sfera (nicio față plată), cilindrul (două cercuri), conul (un cerc și un vârf); ce stă și ce se rostogolește
// (conul se rostogolește în cerc); desfășurarea cubului (mai multe desfășurări bune, „trenul” de șase pătrate care nu se
// închide) și a cuboidului; pașii construirii (desenăm, decupăm cu un adult, îndoim, lipim); capcanele (cinci pătrate:
// cutie fără capac; două rânduri de câte trei; cercul și sfera, fața și corpul; cilindrul și conul); aplicăm: robotul din
// cutii, câte pătrate trebuie pentru mai multe cuburi, ce corpuri se pot pune în turn. Varianta De bază: cl2-corpuri.
// Profesor: Cifo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-corpuri-complet', baza: 'cl2-corpuri', titlu: 'Corpurile geometrice', icon: '🧊', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-corpuri-desfasurare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Desfășurarea', 'Capcane', 'Aplicăm', 'Regula'];

// desene simple (SVG); vb = viewBox
const svg = (corp, vb = '0 0 120 120') => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${corp}</svg>`)}`;
// pătrățele de desfășurare: [coloană, rând], latura 28
const patrate = (lista, fill = '#93c5fd', stroke = '#1d4ed8') => `<g fill="${fill}" stroke="${stroke}" stroke-width="2">${lista.map(([c, r]) => `<rect x="${2 + c * 28}" y="${2 + r * 28}" width="28" height="28"/>`).join('')}</g>`;
const C = {
  cub: svg('<polygon points="20,40 70,40 70,100 20,100" fill="#3b82f6"/><polygon points="20,40 45,18 95,18 70,40" fill="#93c5fd"/><polygon points="70,40 95,18 95,78 70,100" fill="#1d4ed8"/>'),
  cuboid: svg('<polygon points="10,50 80,50 80,100 10,100" fill="#a855f7"/><polygon points="10,50 35,30 105,30 80,50" fill="#d8b4fe"/><polygon points="80,50 105,30 105,80 80,100" fill="#7e22ce"/>'),
  sfera: svg('<defs><radialGradient id="g" cx="35%" cy="35%"><stop offset="0" stop-color="#fecaca"/><stop offset="1" stop-color="#dc2626"/></radialGradient></defs><circle cx="60" cy="60" r="48" fill="url(#g)"/>'),
  cilindru: svg('<rect x="28" y="22" width="64" height="76" fill="#16a34a"/><ellipse cx="60" cy="98" rx="32" ry="10" fill="#16a34a"/><ellipse cx="60" cy="22" rx="32" ry="10" fill="#86efac"/>'),
  con: svg('<polygon points="60,10 22,96 98,96" fill="#f59e0b"/><ellipse cx="60" cy="96" rx="38" ry="11" fill="#d97706"/>'),
  patrat: svg('<rect x="15" y="15" width="90" height="90" fill="none" stroke="#93c5fd" stroke-width="5"/>'),
  cerc: svg('<circle cx="60" cy="60" r="45" fill="none" stroke="#fca5a5" stroke-width="5"/>'),
  // desfășurarea în cruce: un pătrat sus, patru în coloană... (cea din varianta De bază)
  cruce: svg(patrate([[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]]), '0 0 88 116'),
  // 1–4–1: patru în rând, unul sus la un capăt, unul jos la celălalt capăt
  scara: svg(patrate([[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]]), '0 0 116 88'),
  // trenul: șase pătrate într-un rând (nu se închide)
  tren: svg(patrate([[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]], '#fecaca', '#b91c1c'), '0 0 172 32'),
  // două rânduri de câte trei (nu se închide)
  bloc: svg(patrate([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], '#fecaca', '#b91c1c'), '0 0 88 60'),
  // doar cinci pătrate: cutie fără capac
  cinci: svg(patrate([[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], '#fde68a', '#b45309'), '0 0 88 88'),
  // desfășurarea cuboidului: patru dreptunghiuri în rând (30, 15, 30, 15 lățime, 24 înălțime) și două capace de 30 × 15
  desfCuboid: svg('<g fill="#d8b4fe" stroke="#7e22ce" stroke-width="2"><rect x="2" y="17" width="30" height="24"/><rect x="32" y="17" width="15" height="24"/><rect x="47" y="17" width="30" height="24"/><rect x="77" y="17" width="15" height="24"/><rect x="2" y="2" width="30" height="15"/><rect x="2" y="41" width="30" height="15"/></g>', '0 0 94 58'),
};
const corp = (k, x = 170, y = 150, alt = {}) => ({ k, img: C[k], x, y, m: 150, ...alt });
const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, bg, m: 20, x, y });
const exemple = (lista, y = 150) => lista.map(([k, e, l], i) => ({ k, e, l, x: 400 + i * 120, y, m: 80 }));
const PASII = coloanaCuv([
  ['p1', '1. Desenăm desfășurarea.'],
  ['p2', '2. Decupăm, cu un adult alături.'],
  ['p3', '3. Îndoim pe linii.'],
  ['p4', '4. Lipim urechiușele.'],
], 90, { m: 22, x: 400 }, 70);
const ROBOT = [
  corp('con', 190, 48, { m: 60 }),
  corp('cub', 190, 118, { m: 80 }),
  corp('cuboid', 190, 228, { m: 130 }),
  corp('cilindru', 95, 220, { m: 70, k: 'cil1', img: C.cilindru }),
  corp('cilindru', 285, 220, { m: 70, k: 'cil2', img: C.cilindru }),
  ...coloanaCuv([['r1', 'pălăria: con'], ['r2', 'capul: cub'], ['r3', 'corpul: cuboid'], ['r4', 'brațele: cilindri']], 80, { m: 20, x: 470 }, 65),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cercetăm pe larg corpurile geometrice. La sfârșit, vom construi chiar noi un cub din hârtie.' },
  { c: 'C', poza: 'gandeste', t: 'Care e diferența dintre un pătrat și un cub?' },
  { c: 'B', poza: 'arata', t: 'Pătratul este o figură plană: îl desenezi pe foaie și e subțire ca hârtia. Cubul este un corp: îl ții în mână, are grosime și ocupă loc.', s: { obiecte: [corp('patrat', 170, 140, { m: 140 }), et('lp', 'figură plană', 170, 290, '#bfdbfe'), corp('cub', 454, 140, { m: 150 }), et('lc', 'corp', 454, 290)] } },
  { c: 'B', q: { text: 'Care dintre acestea este un corp geometric?', var: ['cubul', 'pătratul', 'cercul'], corect: 'cubul', bine: 'Bravo! Cubul îl poți ține în mână. Pătratul și cercul sunt figuri plane, desenate pe foaie.', rau: 'Pătratul și cercul sunt figuri plane, desenate. Cubul îl ții în mână: el este un corp.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Corpurile au fețe. Fața este o parte plată a corpului: pe ea, corpul stă liniștit pe masă. Numără fețele cubului cu mine: sus, jos, în față, în spate, la stânga, la dreapta. Șase!', s: { obiecte: [corp('cub'), ...exemple([['zar', '🎲', 'zarul'], ['gheata', '🧊', 'cubul de gheață']])] } },
  { c: 'B', poza: 'arata', t: 'Toate cele șase fețe ale cubului sunt pătrate egale. De aceea zarul cade la fel pe oricare față.', s: { obiecte: [corp('cub'), ...exemple([['zar', '🎲', 'zarul'], ['f6', '6', 'fețe pătrate']])] } },
  { c: 'B', poza: 'arata', t: 'Cuboidul are tot șase fețe, dar ele sunt dreptunghiuri. Fețele lui sunt la fel două câte două: sus și jos, în față și în spate, la stânga și la dreapta.', s: { obiecte: [corp('cuboid'), ...exemple([['cutie', '📦', 'cutia'], ['caramida', '🧱', 'cărămida']])] } },
  { c: 'B', poza: 'arata', t: 'Sfera nu are nicio față plată. E rotundă peste tot, așa că se rostogolește în orice direcție și nu stă locului.', s: { obiecte: [corp('sfera'), ...exemple([['minge', '⚽', 'mingea'], ['portocala', '🍊', 'portocala']])] } },
  { c: 'B', poza: 'arata', t: 'Cilindrul are două fețe plate, sus și jos, și amândouă sunt cercuri. Între ele e rotunjit. Pus în picioare, stă. Culcat, se rostogolește drept înainte.', s: { obiecte: [corp('cilindru'), ...exemple([['conserva', '🥫', 'conserva'], ['toba', '🥁', 'toba']])] } },
  { c: 'B', poza: 'arata', t: 'Conul are o singură față plată: un cerc, jos. Sus se termină cu un vârf. Dacă îl culci, conul se rostogolește în cerc, în jurul vârfului.', s: { obiecte: [corp('con'), ...exemple([['inghetata', '🍦', 'cornetul'], ['circulatie', '🚧', 'conul de drum']])] } },
  { c: 'B', q: { text: 'Câte fețe plate are conul?', var: [1, 2, 0], corect: 1, bine: 'Corect! Conul are o singură față plată, cercul de jos. Sus are un vârf.', rau: 'Conul are o singură față plată: cercul de jos. Sus nu are față, ci un vârf.' }, s: { obiecte: [corp('con', 312, 150, { m: 160 })] } },

  // Desfășurarea
  { cap: 2, c: 'B', poza: 'arata', t: 'Dacă desfaci o cutie la lipituri și o întinzi pe masă, obții desfășurarea ei. Desfășurarea cubului are șase pătrate egale, câte unul pentru fiecare față.', s: { obiecte: [corp('cruce', 190, 160, { m: 200 }), { k: 'sag', w: '→', x: 330, y: 160, m: 50 }, corp('cub', 460, 160, { m: 150 })] } },
  { c: 'B', poza: 'arata', t: 'Ca să construim cubul, avem patru pași. Desenăm desfășurarea. O decupăm, cu foarfeca, cu un adult alături. O îndoim pe linii. Apoi lipim micile urechiușe lăsate pe margini.', s: { obiecte: [corp('cruce', 140, 190, { m: 200 }), ...PASII] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să încerc? Am desenat șase pătrate unul după altul, ca un tren!', s: { obiecte: [corp('tren', 312, 170, { m: 480, h: 90 })] } },
  { c: 'B', poza: 'arata', t: 'Bună încercare, dar trenul nu se închide! Când îl îndoi, patru pătrate fac un tub, iar ultimele două se pun peste primele. Sus și jos rămân goale.', s: { obiecte: [corp('tren', 312, 120, { m: 480, h: 90 }), et('nu', 'nu se închide', 312, 260, '#fecaca')] } },
  { c: 'B', poza: 'arata', t: 'Cubul are mai multe desfășurări bune. Uite încă una: patru pătrate în rând, unul sus la un capăt și unul jos la celălalt capăt. Și aceasta se închide!', s: { obiecte: [corp('cruce', 170, 170, { m: 200 }), et('da1', 'bună', 170, 330, '#bbf7d0'), corp('scara', 454, 170, { m: 230, h: 180 }), et('da2', 'bună', 454, 330, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Și cuboidul are o desfășurare: șase dreptunghiuri. Cele care stau față în față în cuboid sunt la fel, două câte două.', s: { obiecte: [corp('desfCuboid', 200, 160, { m: 250, h: 160 }), { k: 'sag', w: '→', x: 350, y: 160, m: 50 }, corp('cuboid', 470, 160, { m: 150 })] } },
  { c: 'B', q: { text: 'Ce figuri vezi în desfășurarea unei cutii de pantofi?', var: ['dreptunghiuri', 'cercuri', 'triunghiuri'], corect: 'dreptunghiuri', bine: 'Bravo! Cutia de pantofi este un cuboid, iar fețele cuboidului sunt dreptunghiuri.', rau: 'Cutia de pantofi este un cuboid. Desfăcută, are șase dreptunghiuri.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: o desfășurare cu doar cinci pătrate. Din ea iese o cutie fără capac! Cubul are nevoie de toate cele șase fețe.', s: { obiecte: [corp('cinci', 200, 160, { m: 200 }), { k: 'sag', w: '→', x: 350, y: 160, m: 50 }, { k: 'cutie', e: '🗃️', l: 'fără capac', x: 470, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Care desfășurare se închide într-un cub: A sau B?', var: ['A', 'B'], corect: 'A', bine: 'Corect! Crucea A se închide într-un cub. Două rânduri de câte trei pătrate nu se pot închide.', rau: 'Crucea A se închide într-un cub. Desfășurarea B, din două rânduri de câte trei pătrate, nu se închide: pătratele s-ar pune unul peste altul.' }, s: { obiecte: [corp('cruce', 170, 160, { m: 200 }), et('la', 'A', 170, 320, '#bfdbfe'), corp('bloc', 454, 160, { m: 200, h: 140 }), et('lb', 'B', 454, 320, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: figura și corpul. Mingea desenată pe foaie arată ca un cerc, dar mingea adevărată este o sferă. Fața de jos a conservei e un cerc, dar conserva întreagă e un cilindru.', s: { obiecte: [corp('cerc', 120, 130, { m: 110 }), { k: 'eg1', w: '≠', x: 210, y: 130, m: 40 }, corp('sfera', 300, 130, { m: 110 }), et('l1', 'cerc', 120, 230, '#bfdbfe'), et('l2', 'sferă', 300, 230), { k: 'conserva', e: '🥫', l: 'cilindru', x: 490, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Fața de jos a unei conserve este…', rostit: 'Ce figură este fața de jos a unei conserve?', var: ['un cerc', 'o sferă', 'un cilindru'], corect: 'un cerc', bine: 'Bravo! Fața este plată, deci este o figură plană: un cerc. Toată conserva este un cilindru.', rau: 'Fața de jos este plată, ca o ștampilă: un cerc. Cilindrul este conserva întreagă.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cilindrul și conul. Amândouă au fețe rotunde. Cilindrul are două cercuri și nu are vârf. Conul are un singur cerc și un vârf.', s: { obiecte: [corp('cilindru', 170, 150, { m: 150 }), et('l1', 'două cercuri', 170, 300, '#bbf7d0'), corp('con', 454, 150, { m: 150 }), et('l2', 'un cerc și un vârf', 454, 300)] } },
  { c: 'B', q: { text: 'Pălăria de clovn are jos un cerc și sus un vârf. Ce corp este?', var: ['conul', 'cilindrul', 'sfera'], corect: 'conul', bine: 'Perfect! Un cerc și un vârf: acesta este conul.', rau: 'Cilindrul nu are vârf. Un cerc jos și un vârf sus are conul.' }, s: { obiecte: [{ k: 'clovn', e: '🥳', x: 312, y: 150, m: 140 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum construim un robot din obiecte de prin casă. Pălăria e un con, capul e un cub, corpul e un cuboid, iar brațele sunt două role de hârtie, adică doi cilindri.', s: { obiecte: ROBOT } },
  { c: 'B', q: { text: 'Pentru un cub de hârtie ne trebuie 6 pătrate. Câte pătrate trebuie pentru 3 cuburi?', rostit: 'Pentru un cub de hârtie ne trebuie șase pătrate. Câte pătrate trebuie pentru trei cuburi? Trei ori șase, cât fac?', var: [18, 9, 12], corect: 18, bine: 'Bravo! Trei ori șase egal optsprezece. Fiecare cub are nevoie de șase pătrate.', rau: 'Fiecare cub are șase pătrate. Pentru trei cuburi: șase plus șase plus șase, adică trei ori șase egal optsprezece.' }, s: { obiecte: [{ k: 'cuburi', e: '🧊🧊🧊', x: 312, y: 110, m: 80 }], creta: ['3 × 6 = ?'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Corpurile ne ajută și la joacă, și la ordine. Cuburile și cuboizii au fețe plate, așa că îi punem ușor unul peste altul, într-un turn. Mingile se rostogolesc, de aceea le ținem într-un coș.', s: { obiecte: [{ k: 'turn', e: '🧱', l: 'stau în turn', x: 170, y: 150, m: 110 }, { k: 'cos', e: '🧺', l: 'stau în coș', x: 454, y: 150, m: 110 }], creta: [] } },
  { c: 'B', q: { text: 'Vrei să construiești un turn înalt. Ce corpuri alegi?', var: ['cuburi', 'sfere', 'conuri'], corect: 'cuburi', bine: 'Bravo! Cuburile au fețe plate și stau cuminți unul peste altul. Sferele s-ar rostogoli, iar pe vârful conului nu stă nimic.', rau: 'Alegem cuburi: au fețe plate și stau unul peste altul. Sferele se rostogolesc, iar conul are vârf.' } },
  { c: 'C', poza: 'bucuros', t: 'Acasă caut corpuri! Zarul este un cub, cutia de lapte e un cuboid, borcanul e un cilindru, iar mingea e o sferă.', s: { obiecte: [{ k: 'casa', e: '🎲🧃🫙⚽', x: 312, y: 160, m: 90 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte corpurile geometrice și desfășurarea lor.', s: { obiecte: [], card: { titlu: '⭐ Corpurile geometrice', randuri: ['Corpul îl ții în mână; figura plană o desenezi.', 'Cubul: 6 fețe pătrate. Cuboidul: 6 fețe dreptunghiuri.', 'Cilindrul: două cercuri. Conul: un cerc și un vârf.', 'Sfera nu are nicio față plată: se rostogolește oriunde.', 'Desfășurarea cubului: 6 pătrate, așezate să se închidă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cubul are fețe pătrate, cuboidul dreptunghiuri. Sfera nu are fețe plate. Cilindrul are două cercuri, conul un cerc și un vârf.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce corp are 6 fețe pătrate?', 'Ce corp are șase fețe pătrate?', 'cubul', ['cuboidul', 'conul']),
    b('Ce corp se rostogolește în orice direcție?', null, 'sfera', ['cubul', 'cuboidul'], 'Sfera e rotundă peste tot și nu are nicio față plată.'),
    b('Ce corp este o cutie de pantofi?', null, 'cuboid', ['cub', 'cilindru'], 'Fețele cutiei de pantofi sunt dreptunghiuri.'),
    // mediu
    e('Câte fețe plate are cilindrul?', null, 2, [1, 0], 'Gândește-te la o conservă: un capac sus și unul jos.'),
    e('Ce corp are un vârf și o față rotundă?', null, 'conul', ['cilindrul', 'sfera']),
    e('O desfășurare are doar 5 pătrate. Ce iese din ea?', 'O desfășurare are doar cinci pătrate. Ce iese din ea?', 'o cutie fără capac', ['un cub', 'o sferă'], 'Cubul are nevoie de șase fețe. Cu una lipsă, rămâne deschis.'),
    // de gândire
    e('Câte pătrate de hârtie trebuie pentru 4 cuburi?', 'Câte pătrate de hârtie trebuie pentru patru cuburi?', 24, [10, 20], 'Fiecare cub are șase pătrate. Înmulțește patru cu șase.'),
    e('Ce urmă lasă pe foaie fața de jos a unui con?', null, 'un cerc', ['un pătrat', 'un triunghi'], 'Fața de jos a conului este plată și rotundă.'),
  ];
}
