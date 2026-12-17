// Matematică și explorarea mediului, clasa I: Scheletul omului; rolul lui (susține, protejează, ajută la mișcare). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-scheletul', titlu: 'Scheletul omului', icon: '🦴', clasa: 1, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-matematica-scheletul'] };
export const CAPITOLE = ['Pornim', 'Ce este scheletul', 'Oasele importante', 'Mișcarea', 'Regula'];

const et = (k, w, x, y, alt = {}) => ({ k, w, box: true, m: 22, x, y, bg: '#fde68a', ...alt });
const SCHELET = [{ k: 'sch', e: '🩻', x: 312, y: 195, m: 220 }, et('e1', 'craniul', 140, 80), et('e2', 'coastele', 140, 170), et('e3', 'coloana vertebrală', 484, 170), et('e4', 'oasele picioarelor', 484, 320)];
const lum = (chei) => SCHELET.map((o) => (chei.includes(o.k) ? { ...o, lumina: true } : o));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi descoperim ce se ascunde sub piele: oasele noastre, care formează scheletul.' },
  { c: 'C', poza: 'gandeste', t: 'Când îmi apăs brațul, simt ceva tare înăuntru. Ce este?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sunt oasele! Toate oasele din corp, împreună, formează scheletul. Un om mare are peste două sute de oase.', s: { obiecte: SCHELET } },
  { c: 'B', poza: 'arata', t: 'Scheletul susține corpul, ca bețele unui cort. Fără schelet, am fi moi ca o păpușă de cârpă.', s: { obiecte: rand([['c1', '⛺', 'cortul are bețe'], ['c2', '🩻', 'corpul are oase']], 160, { m: 110 }) } },
  { c: 'B', q: { text: 'Cum se numesc toate oasele corpului, împreună?', var: ['scheletul', 'mușchii', 'pielea'], corect: 'scheletul', bine: 'Bravo! Toate oasele, împreună, formează scheletul.', rau: 'Oasele, toate la un loc, formează scheletul.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Oasele capului formează craniul. Craniul este ca o cască tare: el protejează creierul.', s: { obiecte: lum(['e1']) } },
  { c: 'B', poza: 'arata', t: 'În piept avem coastele. Ele fac o cușcă de oase care apără inima și plămânii.', s: { obiecte: lum(['e2']) } },
  { c: 'B', poza: 'arata', t: 'Pe spate avem coloana vertebrală. Ea ține spatele drept și este făcută din multe oase mici, puse unul peste altul. Ele se numesc vertebre.', s: { obiecte: lum(['e3']) } },
  { c: 'B', q: { text: 'Ce os protejează creierul?', var: ['craniul', 'coastele', 'genunchiul'], corect: 'craniul', bine: 'Corect! Craniul este casca tare a creierului.', rau: 'Creierul stă în cap, apărat de craniu.' }, s: { obiecte: SCHELET } },
  { c: 'B', q: { text: 'Ce apără coastele?', var: ['inima și plămânii', 'urechile', 'degetele'], corect: 'inima și plămânii', bine: 'Bravo! Coastele fac o cușcă pentru inimă și plămâni.', rau: 'Coastele sunt în piept și apără inima și plămânii.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Oasele se întâlnesc în locuri numite articulații. Datorită lor ne putem îndoi genunchiul, cotul și degetele.', s: { obiecte: rand([['a1', '🦵', 'genunchiul'], ['a2', '💪', 'cotul'], ['a3', '✋', 'degetele']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Mușchii sunt prinși de oase și trag de ele. Așa mergem, sărim și apucăm lucruri.', s: { obiecte: rand([['m1', '🚶', 'mergem'], ['m2', '🤸', 'sărim'], ['m3', '🤲', 'apucăm']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Când îndoim cotul, se mișcă tot brațul!' },
  { c: 'B', q: { text: 'Unde se îndoaie piciorul?', var: ['la genunchi', 'la craniu', 'la coaste'], corect: 'la genunchi', bine: 'Corect! Genunchiul este o articulație.', rau: 'Piciorul se îndoaie la genunchi, o articulație.' } },
  { c: 'B', poza: 'arata', t: 'Ca oasele să crească puternice, bem lapte, mâncăm brânză și iaurt, ne mișcăm mult și stăm drept în bancă.', s: { obiecte: rand([['s1', '🥛', 'lapte'], ['s2', '🧀', 'brânză'], ['s3', '⚽', 'mișcare'], ['s4', '🪑', 'stăm drept']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce ne ajută să avem oase puternice?', var: ['laptele și mișcarea', 'doar bomboanele', 'statul strâmb'], corect: 'laptele și mișcarea', bine: 'Bravo! Laptele, brânza și mișcarea întăresc oasele.', rau: 'Oasele cresc puternice cu lapte, brânză și multă mișcare.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: scheletul susține corpul, apără organele și, împreună cu mușchii, ne ajută să ne mișcăm.', s: { obiecte: [], card: { titlu: '⭐ Scheletul', randuri: ['Susține corpul și ne ajută să ne mișcăm.', 'Craniul apără creierul.', 'Coastele apără inima și plămânii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Scheletul susține corpul. Craniul apără creierul, coastele apără inima și plămânii.' });
  return [
    e('Ce formează toate oasele corpului, împreună?', 'scheletul', ['inima', 'pielea']),
    e('Ce os este ca o cască pentru creier?', 'craniul', ['coasta', 'vertebra']),
    e('Ce oase apără inima și plămânii?', 'coastele', ['oasele degetelor', 'craniul']),
    e('Ce ne ține spatele drept?', 'coloana vertebrală', ['stomacul', 'urechea']),
    e('Cum se numește locul unde se îndoaie două oase?', 'articulația', ['craniul', 'coasta']),
    e('Ce mâncăm pentru oase puternice?', 'lapte și brânză', ['doar dulciuri', 'doar chipsuri']),
  ];
}
