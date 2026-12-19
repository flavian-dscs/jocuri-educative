// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Figurile plane și axa de simetrie, pe larg:
// recapitularea figurilor (pătrat, dreptunghi, triunghi, cerc, semicerc) după laturi, definiția axei și testul îndoirii,
// câte axe are fiecare figură (pătratul 4, dreptunghiul 2, triunghiul „acoperiș” 1, triunghiul cu laturi diferite 0,
// cercul nenumărate, semicercul 1), pata de culoare și decupajul din foaia îndoită, capcanele (două părți egale nu
// înseamnă axă, axa trece prin mijloc), simetria în natură și în jurul nostru. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-figuri-simetrie-complet', baza: 'cl2-figuri-simetrie', titlu: 'Semicercul și axa de simetrie', icon: '🦋', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-figuri-semicerc-simetrie'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w = 100, h = 100) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// o linie punctată (axa sau o linie de încercat), de la (x1, y1) la (x2, y2)
const GALBEN = '#fde68a', ROSU = '#f87171', ALBASTRU = '#93c5fd';
const axa = (x1, y1, x2, y2, c = GALBEN) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3" stroke-dasharray="7 5"/>`;
const eticheta = (t, x, y, c) => `<text x="${x}" y="${y}" font-size="12" font-family="Arial" font-weight="700" text-anchor="middle" fill="${c}">${t}</text>`;

// pătratul (laturile de la 14 la 86, mijlocul în 50, 50); axele: v = verticală, o = orizontală, d1 și d2 = diagonalele
const AXE_PATRAT = { v: [50, 2, 50, 98], o: [2, 50, 98, 50], d1: [6, 6, 94, 94], d2: [94, 6, 6, 94] };
const patrat = (axe = []) => svg(`<rect x="14" y="14" width="72" height="72" fill="#3b82f6" stroke="#fff" stroke-width="4"/>${axe.map((a) => axa(...AXE_PATRAT[a])).join('')}`);
// dreptunghiul (de la 14 la 146 și de la 26 la 86; mijlocul în 80, 56), cu linii [x1, y1, x2, y2, culoare, eticheta]
const DIAG = [6, 22.4, 154, 89.6]; // prelungirea diagonalei care trece prin colțurile (14, 26) și (146, 86)
const dreptunghi = (linii = []) => svg(`<rect x="14" y="26" width="132" height="60" fill="#22c55e" stroke="#fff" stroke-width="4"/>${linii.map(([x1, y1, x2, y2, c, et]) => axa(x1, y1, x2, y2, c) + (et ? eticheta(et, x1, 13, c) : '')).join('')}`, 160, 112);
const DR_V = [80, 18, 80, 104], DR_O = [4, 56, 156, 56], DR_STANGA = [50, 18, 50, 104];
// semicercul (centrul în 50, 50, raza 44): axa verticală și o linie culcată, la jumătatea înălțimii
const semi = (v = false, o = false) => svg(`<path d="M6,50 A44,44 0 0 1 94,50 Z" fill="#ef4444" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>${v ? axa(50, 0, 50, 54) : ''}${o ? axa(0, 28, 100, 28, ROSU) : ''}`, 100, 54);
// triunghiul ca un acoperiș (două laturi egale, axa verticală) și triunghiul cu toate laturile diferite
const TRI_ACOPERIS = (cuAxa) => svg(`<polygon points="50,10 90,86 10,86" fill="#f59e0b" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>${cuAxa ? axa(50, 2, 50, 96) : ''}`);
const TRI_STRAMB = svg('<polygon points="12,86 92,86 32,16" fill="#a855f7" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>');
// cercul (centrul în 50, 50, raza 40): patru dintre axele lui (toate trec prin mijloc) sau o linie care NU trece prin mijloc
const capete = (grade) => { const a = (grade * Math.PI) / 180, dx = 48 * Math.cos(a), dy = 48 * Math.sin(a); return [50 - dx, 50 - dy, 50 + dx, 50 + dy].map((v) => +v.toFixed(1)); };
const cerc = (fel) => svg(`<circle cx="50" cy="50" r="40" fill="#ec4899" stroke="#fff" stroke-width="4"/>${fel === 'axe' ? [0, 45, 90, 135].map((g) => axa(...capete(g))).join('') + '<circle cx="50" cy="50" r="3" fill="#fff"/>' : ''}${fel === 'alaturi' ? axa(6, 26, 94, 26, ROSU) + '<circle cx="50" cy="50" r="3" fill="#fff"/>' : ''}`);
// o frunză simetrică, cu nervurile oglindite
const FRUNZA = svg(`<path d="M50,8 C84,34 84,78 50,104 C16,78 16,34 50,8 Z" fill="#22c55e" stroke="#fff" stroke-width="3"/><path d="M50,40 L66,30 M50,40 L34,30 M50,64 L70,52 M50,64 L30,52 M50,86 L64,76 M50,86 L36,76" stroke="#bbf7d0" stroke-width="2.5" fill="none"/><line x1="50" y1="104" x2="50" y2="116" stroke="#15803d" stroke-width="4"/>${axa(50, 2, 50, 118)}`, 100, 120);
// pata de culoare: jumătatea din stânga, apoi aceeași, oglindită peste îndoitură
const PATA_JUM = '<path d="M50,30 C40,16 20,20 20,38 C20,52 32,56 26,68 C22,82 40,88 50,74 Z" fill="#a855f7"/><circle cx="34" cy="40" r="6" fill="#fde68a"/>';
const PATA = svg(`<rect x="4" y="6" width="92" height="88" rx="4" fill="#f8fafc"/>${PATA_JUM}<g transform="translate(100,0) scale(-1,1)">${PATA_JUM}</g>${axa(50, 2, 50, 98, '#64748b')}`);
// inima (aceeași formă ca în lecția de bază), cu axa ei
const INIMA = svg(`<path d="M50,90 C20,68 4,50 4,31 C4,15 16,6 28,6 C38,6 46,12 50,22 C54,12 62,6 72,6 C84,6 96,15 96,31 C96,50 80,68 50,90 Z" fill="#ec4899" stroke="#fff" stroke-width="3"/>${axa(50, 0, 50, 100)}`);
// fluturele cu câte patru buline pe aripile din fiecare parte (oglindite față de axă)
const BULINE = [[20, 30, 5], [32, 44, 5], [30, 64, 4.5], [38, 76, 4.5]];
const FLUTURE = svg(`<ellipse cx="29" cy="36" rx="24" ry="22" fill="#a855f7" stroke="#fff" stroke-width="2"/><ellipse cx="71" cy="36" rx="24" ry="22" fill="#a855f7" stroke="#fff" stroke-width="2"/><ellipse cx="34" cy="69" rx="17" ry="16" fill="#f59e0b" stroke="#fff" stroke-width="2"/><ellipse cx="66" cy="69" rx="17" ry="16" fill="#f59e0b" stroke="#fff" stroke-width="2"/>${BULINE.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${100 - x}" cy="${y}" r="${r}" fill="#fff"/>`).join('')}<rect x="46" y="20" width="8" height="64" rx="4" fill="#fb923c"/><path d="M48,22 Q42,10 35,7 M52,22 Q58,10 65,7" stroke="#fde68a" stroke-width="2.5" fill="none"/>${axa(50, 0, 50, 100)}`);
const LITERA = (l) => svg(`<text x="50" y="84" font-size="92" font-family="Arial" font-weight="700" text-anchor="middle" fill="#fde68a">${l}</text>`);

const fig = (k, img, x, y, m, h, alt = {}) => ({ k, img, x, y, m, h: h || m, ...alt });
const scris = (k, w, x = 312, y = 340, bg = GALBEN) => ({ k, w, box: true, bg, m: 24, x, y });
// cele cinci figuri plane, pe un rând
const FIGURI = (lum = []) => [
  fig('pat', patrat(), 72, 150, 96, 96, { l: 'pătrat' }),
  fig('dr', dreptunghi(), 200, 150, 140, 98, { l: 'dreptunghi' }),
  fig('tri', TRI_ACOPERIS(false), 330, 150, 96, 96, { l: 'triunghi' }),
  fig('cerc', cerc(), 446, 150, 96, 96, { l: 'cerc' }),
  fig('semi', semi(), 560, 160, 100, 54, { l: 'semicerc' }),
].map((o) => (lum.includes(o.k) ? { ...o, lumina: true } : o));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi recapitulăm figurile plane și căutăm la fiecare axa de simetrie. O să îndoim, o să decupăm și o să facem pete de culoare!' },
  { c: 'C', poza: 'gandeste', t: 'Știu figurile: pătratul, dreptunghiul, triunghiul, cercul și semicercul. Dar cum le deosebesc repede?', s: { obiecte: FIGURI(), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ne uităm la laturi. Pătratul are patru laturi egale. Dreptunghiul are patru laturi: două lungi și două scurte. Triunghiul are trei laturi.', s: { obiecte: FIGURI(['pat', 'dr', 'tri']) } },
  { c: 'B', poza: 'arata', t: 'Cercul nu are laturi drepte, are doar o margine rotundă. Semicercul este jumătate de cerc: are o margine curbă și o latură dreaptă.', s: { obiecte: FIGURI(['cerc', 'semi']) } },
  { c: 'B', q: { text: 'Ce figură are o margine curbă și o latură dreaptă?', var: ['semicercul', 'cercul', 'triunghiul'], corect: 'semicercul', bine: 'Bravo! Semicercul are sus o margine curbă, ca un pod, iar jos o latură dreaptă.', rau: 'Cercul are doar margine rotundă, iar triunghiul are doar laturi drepte. Semicercul le are pe amândouă: o margine curbă și o latură dreaptă.' }, s: { obiecte: FIGURI() } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum, cuvântul cel nou. Axa de simetrie este linia care împarte o figură în două jumătăți care se acoperă perfect când îndoim figura pe acea linie. Uite axa unei frunze.', s: { obiecte: [fig('frunza', FRUNZA, 200, 175, 190, 228), scris('def', 'axa de simetrie', 450, 175)] } },
  { c: 'B', poza: 'arata', t: 'Cum verificăm? Facem testul îndoirii. Îndoim figura pe linie. Dacă o jumătate o acoperă exact pe cealaltă, fără bucăți care ies în afară, linia este axă de simetrie.', s: { obiecte: [fig('frunza', FRUNZA, 200, 175, 190, 228), scris('def', 'testul îndoirii', 450, 175)] } },
  { c: 'B', poza: 'arata', t: 'Facem testul la pătrat. Îl îndoim de sus în jos, pe mijloc: jumătățile se acoperă. Îl îndoim și de la stânga la dreapta: se acoperă din nou. Avem deja două axe.', s: { obiecte: [fig('pat', patrat(['v', 'o']), 312, 175, 250)] } },
  { c: 'B', poza: 'arata', t: 'Pătratul se poate îndoi și pe diagonală, de la un colț la colțul opus. Colțurile ajung exact unul peste altul. Așa că pătratul are patru axe de simetrie.', s: { obiecte: [fig('pat', patrat(['v', 'o', 'd1', 'd2']), 312, 175, 250)] } },
  { c: 'B', q: { text: 'Câte axe de simetrie are dreptunghiul?', var: [2, 4, 1], corect: 2, bine: 'Corect! O axă verticală și una orizontală, amândouă prin mijloc. Pe diagonală, colțurile dreptunghiului nu se acoperă.', rau: 'Dreptunghiul are două axe: una verticală și una orizontală, prin mijloc. Pe diagonală nu merge: colțurile ies în afară.' }, s: { obiecte: [fig('dr', dreptunghi(), 312, 175, 320, 224)] } },
  { c: 'B', poza: 'arata', t: 'Iată cele două axe ale dreptunghiului. Acum, triunghiurile. Triunghiul ca un acoperiș are două laturi la fel de lungi. Axa lui coboară din vârf drept la mijlocul laturii de jos.', s: { obiecte: [fig('dr', dreptunghi([[...DR_V, GALBEN], [...DR_O, GALBEN]]), 170, 175, 260, 182), fig('tri', TRI_ACOPERIS(true), 470, 175, 200)] } },
  { c: 'B', poza: 'arata', t: 'Dar un triunghi cu toate laturile diferite nu are nicio axă. Oricum l-am îndoi, jumătățile nu se acoperă.', s: { obiecte: [fig('tri', TRI_ACOPERIS(true), 170, 175, 200, 200, { l: 'o axă' }), fig('tri2', TRI_STRAMB, 450, 175, 200, 200, { l: 'nicio axă' })] } },
  { c: 'B', poza: 'arata', t: 'Cercul este campionul! Orice linie dreaptă care trece prin mijlocul lui este axă de simetrie. Are atât de multe axe, încât nu le putem număra. Spunem că are nenumărate axe.', s: { obiecte: [fig('cerc', cerc('axe'), 312, 175, 260)] } },
  { c: 'B', q: { text: 'Ce figură are cele mai multe axe de simetrie?', var: ['cercul', 'pătratul', 'dreptunghiul'], corect: 'cercul', bine: 'Bravo! Cercul are nenumărate axe. Pătratul are patru, iar dreptunghiul are două.', rau: 'Pătratul are patru axe, iar dreptunghiul are două. Cercul are mult mai multe: orice linie care trece prin mijlocul lui.' }, s: { obiecte: [fig('cerc', cerc(), 120, 175, 150), fig('pat', patrat(), 312, 175, 150), fig('dr', dreptunghi(), 504, 175, 190, 133)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Uite un semicerc cu două linii punctate: una în picioare și una culcată. Tu spui care dintre ele sunt axe de simetrie.', s: { obiecte: [fig('semi', semi(true, true), 312, 175, 320, 173)] } },
  { c: 'C', poza: 'gandeste', t: 'Amândouă! Semicercul are două axe, la fel ca dreptunghiul.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Linia în picioare este axă: jumătățile se acoperă. Dar dacă îndoim pe linia culcată, sus rămâne o bucată rotunjită, iar jos una lată. Nu se acoperă. Semicercul are o singură axă.', s: { obiecte: [fig('semi', semi(true), 312, 175, 320, 173)] } },
  { c: 'B', q: { text: 'Care linie este axă de simetrie a dreptunghiului?', var: ['linia A', 'linia B', 'linia C'], corect: 'linia A', bine: 'Corect! Linia A trece chiar prin mijloc. Linia B este prea la stânga, iar linia C este pe diagonală.', rau: 'Facem testul îndoirii. Pe linia B rămân o parte mică și una mare. Pe linia C, colțurile ies în afară. Doar linia A, de la mijloc, este axă.' }, s: { obiecte: [fig('dr', dreptunghi([[...DR_V, GALBEN, 'A'], [...DR_STANGA, ALBASTRU, 'B'], [...DIAG, ROSU, 'C']]), 312, 180, 380, 266)] } },
  { c: 'B', poza: 'arata', t: 'Un joc cu simetria: punem o pată de vopsea lângă îndoitura unei foi. Îndoim foaia, apăsăm și o deschidem. Pata s-a copiat de partea cealaltă, ca în oglindă!', s: { obiecte: [fig('pata', PATA, 312, 175, 260)] } },
  { c: 'C', poza: 'bucuros', t: 'La fel pot decupa o inimă! Îndoi foaia și tai doar o jumătate de inimă, lângă îndoitură. Când deschid foaia, inima e întreagă.', s: { obiecte: [fig('pata', INIMA, 312, 175, 240)] } },
  { c: 'B', q: { text: 'Aripile din stânga au 4 buline. Câte buline are tot fluturele?', rostit: 'Fluturele este simetric. Pe aripile din stânga sunt patru buline. Câte buline are tot fluturele?', var: [8, 4, 6], corect: 8, bine: 'Bravo! De partea cealaltă a axei sunt tot patru buline. Patru plus patru egal opt, adică dublul lui patru.', rau: 'Fluturele este simetric, deci și aripile din dreapta au patru buline. Patru plus patru egal opt.' }, s: { obiecte: [fig('fl', FLUTURE, 312, 175, 270)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: două părți la fel de mari nu înseamnă mereu axă. Diagonala taie dreptunghiul în două triunghiuri la fel. Dar la îndoire, ele nu se acoperă: colțurile ies în afară.', s: { obiecte: [fig('dr', dreptunghi([[...DIAG, ROSU]]), 312, 175, 380, 266)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: axa trece chiar prin mijlocul figurii. O linie mai la stânga lasă o parte mică și una mare. Acolo nu este axă.', s: { obiecte: [fig('dr', dreptunghi([[...DR_STANGA, ROSU]]), 312, 175, 380, 266)] } },
  { c: 'B', q: { text: 'Este linia punctată o axă de simetrie a cercului?', rostit: 'Linia punctată nu trece prin mijlocul cercului. Este ea o axă de simetrie?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! La cerc, axa trece mereu prin mijloc. Linia aceasta taie o bucată mică și una mare.', rau: 'Linia nu trece prin mijlocul cercului, așa că taie o bucată mică și una mare. Ele nu se acoperă, deci linia nu este axă.' }, s: { obiecte: [fig('cerc', cerc('alaturi'), 312, 175, 260)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Simetria este peste tot în jurul nostru: la frunze, la fluturi, la fulgii de zăpadă, la fața unui om. Meșterii populari o folosesc la covoare, la ii și la ouăle încondeiate.', s: { obiecte: [fig('frunza', FRUNZA, 130, 165, 110, 132), { k: 'fl2', e: '🦋', m: 100, x: 312, y: 165 }, { k: 'fulg', e: '❄️', m: 100, x: 494, y: 165 }] } },
  { c: 'B', q: { text: 'Care NU are axă de simetrie?', var: ['litera L', 'fulgul de zăpadă', 'litera A'], corect: 'litera L', bine: 'Bravo! Oricum am îndoi litera L, jumătățile nu se acoperă. Litera A și fulgul de zăpadă au axe.', rau: 'Litera A are o axă verticală, iar fulgul de zăpadă are chiar mai multe. Litera L nu are nicio axă.' }, s: { obiecte: [fig('l1', LITERA('L'), 130, 165, 150), { k: 'fulg', e: '❄️', m: 100, x: 312, y: 165 }, fig('l2', LITERA('A'), 494, 165, 150)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Caut o linie prin mijloc și fac testul îndoirii. Dacă jumătățile se acoperă exact, am găsit o axă de simetrie.', s: { obiecte: [fig('semi', semi(true), 312, 175, 300, 162)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am descoperit despre figuri și axa de simetrie.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Figurile și axa de simetrie', randuri: ['Axa de simetrie împarte figura în două jumătăți care se acoperă la îndoire.', 'Pătratul are patru axe, dreptunghiul are două.', 'Triunghiul ca un acoperiș și semicercul au câte o axă.', 'Cercul are nenumărate axe, toate prin mijlocul lui.', 'Verificăm mereu cu testul îndoirii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fă testul îndoirii: dacă jumătățile se acoperă exact, linia este axă de simetrie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte axe de simetrie are pătratul?', null, 4, [2, 1], 'Două axe prin mijloc și două pe diagonale.'),
    b('Câte axe de simetrie are semicercul?', null, 1, [2, 0], 'Doar linia din mijloc, în picioare, împarte semicercul în două jumătăți la fel.'),
    b('Ce figură are trei laturi?', null, 'triunghiul', ['pătratul', 'semicercul'], 'Numără laturile drepte ale fiecărei figuri.'),
    // mediu
    e('Linia care împarte figura în două jumătăți care se acoperă se numește…', 'Cum se numește linia care împarte figura în două jumătăți care se acoperă la îndoire?', 'axă de simetrie', ['latură', 'margine']),
    e('Îndoim dreptunghiul pe diagonală. Jumătățile se acoperă?', null, 'nu', ['da'], 'Pe diagonală, colțurile dreptunghiului ies în afară.'),
    e('Câte axe de simetrie are un triunghi cu toate laturile diferite?', null, 0, [1, 3], 'Oricum îl îndoi, jumătățile nu se acoperă.'),
    // de gândire
    e('🦋 Aripile din stânga au 5 buline. Câte buline are tot fluturele?', 'Fluturele este simetric. Aripile din stânga au cinci buline. Câte buline are tot fluturele?', 10, [5, 6], 'De partea cealaltă a axei sunt la fel de multe buline.'),
    e('Două semicercuri lipite pe latura dreaptă formează…', 'Ce figură formează două semicercuri lipite pe latura lor dreaptă?', 'un cerc', ['un pătrat', 'un triunghi'], 'Semicercul este jumătate de cerc.'),
  ];
}
