// Matematică și explorarea mediului, clasa a II-a: Figurile plane; semicercul; axa de simetrie (inima, fluturele, litera A, pătratul, dreptunghiul). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-figuri-simetrie', titlu: 'Semicercul și axa de simetrie', icon: '🦋', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-figuri-semicerc-simetrie'] };
export const CAPITOLE = ['Pornim', 'Semicercul', 'Axa de simetrie', 'Încearcă tu', 'Regula'];

const svg = (corp, w = 100, h = 100) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// linia punctată (axa), de la (x1, y1) la (x2, y2)
const axa = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fde68a" stroke-width="3" stroke-dasharray="7 5"/>`;
const CERC_TAIAT = svg(`<circle cx="50" cy="50" r="44" fill="#ef4444" stroke="#fff" stroke-width="4"/>${axa(2, 50, 98, 50)}`);
const SEMI = (jos = false, cuAxa = false) => svg(`<path d="${jos ? 'M6,4 A44,44 0 0 0 94,4 Z' : 'M6,50 A44,44 0 0 1 94,50 Z'}" fill="#ef4444" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>${cuAxa ? axa(50, 0, 50, 54) : ''}`, 100, 54);
const INIMA = (cuAxa) => svg(`<path d="M50,90 C20,68 4,50 4,31 C4,15 16,6 28,6 C38,6 46,12 50,22 C54,12 62,6 72,6 C84,6 96,15 96,31 C96,50 80,68 50,90 Z" fill="#ec4899" stroke="#fff" stroke-width="3"/>${cuAxa ? axa(50, 0, 50, 100) : ''}`);
const FLUTURE = (cuAxa) => svg(`<ellipse cx="29" cy="36" rx="24" ry="22" fill="#a855f7" stroke="#fff" stroke-width="2"/><ellipse cx="71" cy="36" rx="24" ry="22" fill="#a855f7" stroke="#fff" stroke-width="2"/><ellipse cx="34" cy="69" rx="17" ry="16" fill="#f59e0b" stroke="#fff" stroke-width="2"/><ellipse cx="66" cy="69" rx="17" ry="16" fill="#f59e0b" stroke="#fff" stroke-width="2"/><circle cx="27" cy="33" r="7" fill="#fde68a"/><circle cx="73" cy="33" r="7" fill="#fde68a"/><rect x="46" y="20" width="8" height="64" rx="4" fill="#fb923c"/><path d="M48,22 Q42,10 35,7 M52,22 Q58,10 65,7" stroke="#fde68a" stroke-width="2.5" fill="none"/>${cuAxa ? axa(50, 0, 50, 100) : ''}`);
const LITERA = (l, cuAxa) => svg(`<text x="50" y="84" font-size="92" font-family="Arial" font-weight="700" text-anchor="middle" fill="#fde68a">${l}</text>${cuAxa ? axa(50, 0, 50, 100).replace('#fde68a', '#f472b6') : ''}`);
const PATRAT = svg(`<rect x="14" y="14" width="72" height="72" fill="#3b82f6" stroke="#fff" stroke-width="4"/>${axa(50, 2, 50, 98)}${axa(2, 50, 98, 50)}${axa(6, 6, 94, 94)}${axa(94, 6, 6, 94)}`);
const DREPTUNGHI = (diag) => svg(`<rect x="14" y="20" width="132" height="60" fill="#22c55e" stroke="#fff" stroke-width="4"/>${diag ? axa(6, 16, 154, 84) : axa(80, 6, 80, 94) + axa(4, 50, 156, 50)}`, 160, 100);

const fig = (k, img, x, y, m, h, alt = {}) => ({ k, img, x, y, m, h: h || m, ...alt });
const card = (k, w, x = 470, y = 140, bg) => ({ k, w, box: true, m: 26, x, y, bg });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi întâlnim o figură nouă, semicercul, și descoperim o linie fermecată: axa de simetrie.' },
  { c: 'C', poza: 'gandeste', t: 'Știu cercul, pătratul, dreptunghiul și triunghiul. Dar ce este semicercul?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Tăiem un cerc exact pe mijloc, cu o linie dreaptă. Fiecare jumătate este un semicerc. Semi înseamnă jumătate.', s: { obiecte: [fig('cerc', CERC_TAIAT, 170, 170, 200), fig('s1', SEMI(), 460, 130, 180, 97), fig('s2', SEMI(true), 460, 250, 180, 97)] } },
  { c: 'B', poza: 'arata', t: 'Semicercul are o margine curbă și o latură dreaptă. Seamănă cu soarele care răsare deasupra mării.', s: { obiecte: [fig('s1', SEMI(), 200, 160, 240, 130), { k: 'ex', e: '🌅', m: 110, x: 470, y: 150 }, card('cd', 'Semicercul: jumătate de cerc', 312, 320)] } },
  { c: 'B', q: { text: 'Câte semicercuri fac un cerc?', var: [2, 4, 1], corect: 2, bine: 'Bravo! Două semicercuri, puse unul lângă altul, fac un cerc.', rau: 'Semicercul este o jumătate de cerc. Două jumătăți fac un întreg: două semicercuri fac un cerc.' }, s: { obiecte: [fig('s1', SEMI(), 312, 140, 200, 108), fig('s2', SEMI(true), 312, 250, 200, 108)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, un truc. Îndoim o inimă de hârtie exact pe mijloc. Cele două jumătăți se suprapun perfect!', s: { obiecte: [fig('f1', INIMA(true), 200, 170, 220)] } },
  { c: 'B', poza: 'arata', t: 'Linia de îndoire se numește axă de simetrie. De o parte și de alta a ei, figura are două jumătăți la fel, ca în oglindă.', s: { obiecte: [fig('f1', INIMA(true), 200, 170, 220), card('cd', 'axa de simetrie', 470, 170, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Și fluturele are o axă de simetrie: aripile din stânga sunt la fel cu aripile din dreapta.', s: { obiecte: [fig('f1', FLUTURE(true), 200, 170, 230), card('cd', 'stânga = dreapta', 470, 170, '#fde68a')] } },
  { c: 'B', q: { text: 'Are litera A o axă de simetrie?', var: ['da', 'nu'], corect: 'da', bine: 'Da! O linie verticală, pe mijloc, o împarte în două jumătăți la fel.', rau: 'Are! Dacă o îndoim pe mijloc, de sus în jos, cele două jumătăți se suprapun.' }, s: { obiecte: [fig('f1', LITERA('A'), 312, 170, 220)] } },
  { c: 'B', poza: 'arata', t: 'Iată axa literei A. Partea din stânga se oglindește în partea din dreapta.', s: { obiecte: [fig('f1', LITERA('A', true), 312, 170, 220)] } },
  { c: 'B', q: { text: 'Care literă are axă de simetrie?', var: ['litera M', 'litera F', 'litera R'], corect: 'litera M', bine: 'Corect! Litera M are o axă verticală, pe mijloc. Literele F și R nu se pot îndoi în două jumătăți la fel.', rau: 'Îndoim pe mijloc: la litera M, jumătățile se potrivesc. La F și la R, nu se potrivesc.' }, s: { obiecte: [fig('l1', LITERA('M'), 130, 160, 150), fig('l2', LITERA('F'), 312, 160, 150), fig('l3', LITERA('R'), 494, 160, 150)] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și pătratul are axă de simetrie?', s: { obiecte: [fig('pat', PATRAT, 180, 170, 220)] } },
  { c: 'B', poza: 'arata', t: 'Are chiar patru! Una verticală, una orizontală și două pe diagonale. Dreptunghiul are doar două: una verticală și una orizontală.', s: { obiecte: [fig('pat', PATRAT, 150, 160, 200), fig('dr', DREPTUNGHI(false), 440, 160, 260, 163), card('c1', 'pătratul: 4 axe', 150, 320), card('c2', 'dreptunghiul: 2 axe', 440, 320)] } },
  { c: 'B', q: { text: 'Este linia punctată o axă de simetrie?', rostit: 'Îndoim dreptunghiul pe diagonală. Este linia punctată o axă de simetrie?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Pe diagonală, colțurile dreptunghiului nu se suprapun. Nu este axă de simetrie.', rau: 'Dacă îndoim dreptunghiul pe diagonală, colțurile nu se potrivesc unul peste altul. Deci nu este axă de simetrie.' }, s: { obiecte: [fig('dr', DREPTUNGHI(true), 312, 170, 320, 200)] } },
  { c: 'B', q: { text: 'Câte axe de simetrie are semicercul?', var: [1, 2, 0], corect: 1, bine: 'Bravo! Una singură: linia verticală care trece prin mijlocul lui.', rau: 'Semicercul se poate îndoi în două jumătăți la fel într-un singur fel: pe linia verticală din mijloc.' }, s: { obiecte: [fig('s1', SEMI(), 312, 170, 260, 140)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Dacă îndoi figura și jumătățile se potrivesc perfect, ai găsit axa de simetrie.', s: { obiecte: [fig('s1', SEMI(false, true), 312, 170, 260, 140)] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am descoperit azi.', s: { obiecte: [], card: { titlu: '⭐ Semicercul și simetria', randuri: ['Semicercul este jumătate de cerc.', 'Axa de simetrie împarte figura în două jumătăți la fel.', 'Au axă de simetrie: inima, fluturele, litera A.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Semicercul este jumătate de cerc. Axa de simetrie împarte figura în două jumătăți la fel, ca în oglindă.' });
  return [
    e('Semicercul este…', null, 'jumătate de cerc', ['un sfert de cerc', 'un cerc întreg']),
    e('Câte axe de simetrie are pătratul?', null, 4, [1, 2]),
    e('Câte axe de simetrie are dreptunghiul?', null, 2, [4, 1]),
    e('Care literă are axă de simetrie?', null, 'litera A', ['litera F', 'litera G']),
    e('🦋 Aripile fluturelui, de o parte și de alta a axei, sunt…', 'Aripile fluturelui, de o parte și de alta a axei de simetrie, sunt…', 'la fel', ['diferite']),
    e('O pizza rotundă tăiată exact pe mijloc. Ce formă are o jumătate?', null, 'semicerc', ['triunghi', 'pătrat']),
  ];
}
