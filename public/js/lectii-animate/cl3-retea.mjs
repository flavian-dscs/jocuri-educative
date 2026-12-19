// Matematică, clasa a III-a: Rețeaua și coordonatele (litera coloanei, numărul rândului: B3); găsim un loc, aflăm coordonatele, urmăm un traseu cu săgeți. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-retea', titlu: 'Harta comorii: coordonatele într-o rețea', icon: '🗺️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-localizare-retea'] };
export const CAPITOLE = ['Pornim', 'Coordonatele', 'Găsim locul', 'Traseul', 'Regula'];

// rețeaua 5 × 4: coloanele A–E (sus), rândurile 1–4 (în stânga, de sus în jos); o coloană și un rând pot fi colorate
const LIT = ['A', 'B', 'C', 'D', 'E'];
const CEL = 64, M = 40;
const grila = ({ r = 0, c = '' } = {}) => {
  const ci = LIT.indexOf(c) + 1;
  let s = '';
  if (r) s += `<rect x="${M}" y="${M + (r - 1) * CEL}" width="${5 * CEL}" height="${CEL}" fill="#fde68a" fill-opacity="0.35"/>`;
  if (ci) s += `<rect x="${M + (ci - 1) * CEL}" y="${M}" width="${CEL}" height="${4 * CEL}" fill="#93c5fd" fill-opacity="0.35"/>`;
  for (let i = 0; i <= 4; i++) s += `<line x1="${M}" y1="${M + i * CEL}" x2="${M + 5 * CEL}" y2="${M + i * CEL}" stroke="#e2e8f0" stroke-width="3"/>`;
  for (let i = 0; i <= 5; i++) s += `<line x1="${M + i * CEL}" y1="${M}" x2="${M + i * CEL}" y2="${M + 4 * CEL}" stroke="#e2e8f0" stroke-width="3"/>`;
  LIT.forEach((l, i) => (s += `<text x="${M + (i + 0.5) * CEL}" y="30" font-size="24" font-family="Arial" font-weight="700" text-anchor="middle" fill="#93c5fd">${l}</text>`));
  for (let i = 1; i <= 4; i++) s += `<text x="20" y="${M + (i - 0.5) * CEL + 8}" font-size="24" font-family="Arial" font-weight="700" text-anchor="middle" fill="#fde68a">${i}</text>`;
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 370 306">${s}</svg>`)}`;
};
// rețeaua stă cu centrul în (210, 200); centrul căsuței din coloana c, rândul r:
const loc = (c, r) => ({ x: 97 + CEL * LIT.indexOf(c), y: 119 + CEL * (r - 1) });
const retea = (sel) => ({ k: 'grila', img: grila(sel), x: 210, y: 200, m: 370, h: 306 });
const HARTA = [['cort', '⛺', 'B', 1], ['casa', '🏠', 'D', 1], ['copac', '🌳', 'A', 2], ['lac', '🦆', 'B', 3], ['floare', '🌻', 'D', 3], ['piatra', '🪨', 'A', 4], ['comoara', '💎', 'E', 4]];
const harta = (lum = []) => HARTA.map(([k, e, c, r]) => ({ k, e, m: 42, ...loc(c, r), lumina: lum.includes(k) }));
const et = (w, y = 120, bg = '#fde68a', k = 'et') => ({ k, w, box: true, bg, m: 21, x: 512, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Anul trecut ai găsit locuri într-un tabel, spunând rândul și coloana. Azi citim o hartă adevărată, cu coordonate.' },
  { c: 'C', poza: 'gandeste', t: 'Coordonate? Sună ca la piloți și la căpitanii de vapoare!', s: { obiecte: [{ k: 'vapor', e: '🧭', m: 120, x: 312, y: 160 }] } },
  { cap: 1, c: 'B', poza: 'bucuros', t: 'Chiar așa le folosesc și ei! Uite harta comorii. Coloanele au litere: A, B, C, D, E. Rândurile au numere: unu, doi, trei, patru.', s: { obiecte: [retea(), ...harta(), et('coloane: litere', 120, '#bfdbfe'), et('rânduri: numere', 200, '#fde68a', 'et2')] } },
  { c: 'B', poza: 'arata', t: 'Fiecare căsuță are un nume: litera coloanei și numărul rândului. Căsuța din coloana B și de pe rândul trei se numește B trei. Acolo este lacul cu rățuște.', s: { obiecte: [retea({ c: 'B', r: 3 }), ...harta(['lac']), et('B3', 120, '#bbf7d0'), et('coloana B', 200, '#bfdbfe', 'et2'), et('rândul 3', 260, '#fde68a', 'et3')] } },
  { c: 'B', poza: 'arata', t: 'Litera și numărul se numesc coordonate. Spunem mereu întâi litera, apoi numărul. Așa, oricine citește harta ajunge exact în același loc.', s: { obiecte: [retea(), ...harta(), et('întâi litera', 120, '#bfdbfe'), et('apoi numărul', 200, '#fde68a', 'et2')] } },
  { c: 'B', q: { text: 'Ce se află în căsuța D1?', rostit: 'Ce se află în căsuța D unu?', var: ['casa', 'floarea', 'cortul'], corect: 'casa', bine: 'Bravo! Coloana D, rândul unu: acolo este casa.', rau: 'Coborâm pe coloana D și ne oprim pe rândul unu, primul de sus: acolo este casa.' }, s: { obiecte: [retea(), ...harta()] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum invers: știm lucrul și căutăm coordonatele. De la copac urcăm pe coloană până sus și citim litera A. Apoi mergem pe rând spre stânga și citim numărul doi. Copacul este în A doi.', s: { obiecte: [retea({ c: 'A', r: 2 }), ...harta(['copac']), et('A2', 120, '#bbf7d0')] } },
  { c: 'B', q: { text: 'În ce coloană se află floarea?', rostit: 'În ce coloană se află floarea? Alege litera.', var: ['D', 'C', 'B'], corect: 'D', bine: 'Corect! Deasupra florii, sus, scrie litera D.', rau: 'Urcăm de la floare până sus, pe coloana ei: acolo scrie litera D.' }, s: { obiecte: [retea(), ...harta(['floare'])] } },
  { c: 'B', q: { text: 'Pe ce rând se află comoara?', var: [4, 3, 1], corect: 4, bine: 'Bravo! Comoara este pe ultimul rând, rândul patru. Coordonatele ei sunt E patru.', rau: 'Mergem de la comoară spre stânga, pe rândul ei: acolo scrie patru.' }, s: { obiecte: [retea(), ...harta(['comoara'])] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă spun întâi numărul și apoi litera? Tot acolo ajung?', s: { obiecte: [retea(), ...harta()] } },
  { c: 'B', poza: 'arata', t: 'Ca să nu ne încurcăm, ne-am înțeles cu toții: întâi litera, apoi numărul. La fel se joacă șahul și la fel se citesc hărțile din atlas.', s: { obiecte: [retea(), ...harta(), et('E4 ✔', 120, '#bbf7d0')] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe hartă ne putem și deplasa. O săgeată spre dreapta înseamnă o căsuță la dreapta. Pornim de la cort, din B unu, mergem două căsuțe la dreapta și ajungem la casă, în D unu.', s: { obiecte: [retea({ r: 1 }), ...harta(['cort', 'casa']), et('B1 → → D1', 120, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Pornim de la copac. O căsuță la dreapta, una în jos. Unde ajungem?', rostit: 'Pornim de la copac. Mergem o căsuță la dreapta și apoi una în jos. Unde ajungem?', var: ['la lac', 'la cort', 'la piatră'], corect: 'la lac', bine: 'Bravo! Din A doi mergem în B doi, apoi coborâm în B trei, la lac.', rau: 'Din A doi, o căsuță la dreapta ajungem în B doi. Una în jos: B trei, la lac.' }, s: { obiecte: [retea(), ...harta(['copac']), et('→ ↓', 120, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Un drum scris cu săgeți se numește traseu. Pirații și-au notat traseul spre comoară, pornind de la cort: trei săgeți în jos, apoi trei săgeți la dreapta.', s: { obiecte: [retea({ c: 'B' }), ...harta(['cort']), et('↓ ↓ ↓', 120, '#bbf7d0'), et('→ → →', 200, '#bbf7d0', 'et2')] } },
  { c: 'B', q: { text: 'De la cort: ↓ ↓ ↓ → → →. Unde ajungem?', rostit: 'Pornim de la cort. Coborâm trei căsuțe, apoi mergem trei căsuțe la dreapta. Unde ajungem?', var: ['la comoară', 'la piatră', 'la floare'], corect: 'la comoară', bine: 'Ai găsit comoara! Din B unu coborâm în B patru, apoi la dreapta până în E patru.', rau: 'Din B unu coborâm trei căsuțe, în B patru. Apoi trei la dreapta: C, D, E. Suntem în E patru, la comoară.' }, s: { obiecte: [retea({ r: 4 }), ...harta(['comoara']), et('↓ ↓ ↓ → → →', 120, '#bbf7d0')] } },
  { c: 'C', poza: 'bucuros', t: 'Comoara e a noastră! Litera arată coloana, numărul arată rândul, iar săgețile arată drumul.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum citim o hartă cu coordonate.', s: { obiecte: [], card: { titlu: '⭐ Coordonatele', randuri: ['Coloanele au litere, rândurile au numere.', 'Spunem întâi litera coloanei, apoi numărul rândului.', 'Săgețile arată traseul, căsuță cu căsuță.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Litera arată coloana, numărul arată rândul. Spunem întâi litera, apoi numărul.' });
  return [
    e('Pe harta noastră, coloanele sunt notate cu…', null, 'litere', ['numere', 'culori']),
    e('La coordonatele C4, care este coloana?', 'La coordonatele C patru, care este coloana?', 'C', ['D', 'A']),
    e('La coordonatele C4, care este rândul?', 'La coordonatele C patru, care este rândul?', 4, [3, 2]),
    e('Ești în B2 și mergi 2 căsuțe la dreapta. În ce coloană ajungi?', 'Ești în B doi și mergi două căsuțe la dreapta. În ce coloană ajungi?', 'D', ['C', 'A']),
    e('Ești în A1 și cobori 3 căsuțe. Pe ce rând ajungi?', 'Ești în A unu și cobori trei căsuțe. Pe ce rând ajungi?', 4, [3, 2]),
    e('Ce spunem întâi la coordonate?', null, 'litera coloanei', ['numărul rândului']),
  ];
}
