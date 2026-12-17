// Comunicare în limba română, clasa a II-a: repovestim oral un text citit (textul original „Ariciul și mărul”):
// pe scurt (doar ce e important) și pe larg (cu detaliile din text); spunem cu vorbele noastre ce au vorbit
// personajele, fără să le imităm replicile. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-repovestim', titlu: 'Repovestim un text citit, pe scurt și pe larg', icon: '🦔', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-repovestim-textul-citit'] };
export const CAPITOLE = ['Pornim', 'Textul', 'Ce au spus', 'Pe scurt, pe larg', 'Regula'];

const TITLU = { k: 'tit', w: 'Ariciul și mărul', box: true, bg: '#fde68a', m: 28, x: 312, y: 40 };
const TEXT = coloanaCuv([
  ['t1', 'Toamna, un arici a găsit un măr mare sub un pom.'],
  ['t2', 'Mărul era greu și ariciul nu-l putea duce.'],
  ['t3', '— Mă ajuți, veveriță? a întrebat ariciul.'],
  ['t4', '— Te ajut! a răspuns veverița.'],
  ['t5', 'Au dus mărul împreună și l-au împărțit frățește.'],
], 100, { m: 20 }, 62);
// replica din text (sus) și cum o repovestim (jos)
const replica = (a, b) => [
  { k: 'ra', w: a, box: true, m: 24, x: 312, y: 120 },
  { k: 'rs', w: '⬇', m: 36, c: '#fff', x: 312, y: 200 },
  { k: 'rb', w: b, box: true, bg: '#bbf7d0', m: 24, x: 312, y: 280 },
];
const SCURT = coloanaCuv([['s1', 'Un arici a găsit un măr prea greu.'], ['s2', 'Veverița l-a ajutat și l-au împărțit.']], 150, { m: 24, bg: '#bfdbfe' }, 90);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi citim un text în care personajele vorbesc între ele. Apoi îl repovestim: o dată pe scurt și o dată pe larg.' },
  { c: 'C', poza: 'gandeste', t: 'Pe scurt și pe larg? Care e diferența?' },
  { c: 'B', poza: 'bucuros', t: 'Pe scurt spunem doar ce este cel mai important. Pe larg păstrăm și detaliile din text. Mai întâi, citim: Ariciul și mărul.', s: { obiecte: [TITLU, { k: 'ar', e: '🦔🍎', x: 312, y: 200, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Toamna, un arici a găsit un măr mare sub un pom. Mărul era greu și ariciul nu-l putea duce.', s: { obiecte: [TITLU, ...TEXT.slice(0, 2)] } },
  { c: 'B', poza: 'arata', t: 'Mă ajuți, veveriță? a întrebat ariciul. Te ajut! a răspuns veverița. Au dus mărul împreună și l-au împărțit frățește.', s: { obiecte: [TITLU, ...TEXT] } },
  { c: 'B', q: { text: 'Cine l-a ajutat pe arici?', var: ['veverița', 'iepurele', 'ursul'], corect: 'veverița', bine: 'Bravo! Veverița l-a ajutat să ducă mărul.', rau: 'Citește din nou: veverița a răspuns că îl ajută.' }, s: { obiecte: [TITLU, ...cu(TEXT, ['t3', 't4'], { lumina: true })] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În text, personajele vorbesc. Când repovestim, nu le imităm vocile. Spunem noi ce au zis: Ariciul a rugat-o pe veveriță să-l ajute.', s: { obiecte: replica('— Mă ajuți, veveriță? a întrebat ariciul.', 'Ariciul a rugat-o pe veveriță să-l ajute.') } },
  { c: 'B', poza: 'arata', t: 'La fel cu răspunsul veveriței. În text: Te ajut! Când repovestim: Veverița a fost de acord să-l ajute.', s: { obiecte: replica('— Te ajut! a răspuns veverița.', 'Veverița a fost de acord să-l ajute.') } },
  { c: 'B', q: { text: 'Cum repovestim replica: — Mi-e foame! a spus ariciul.', rostit: 'Cum repovestim replica: mi-e foame, a spus ariciul.', var: ['Ariciului îi era foame.', 'Mie mi-e foame.', 'Ce foame!'], corect: 'Ariciului îi era foame.', bine: 'Corect! Spunem noi, cu vorbele noastre, ce a zis ariciul.', rau: 'Nu repetăm replica, ci spunem noi ce a zis personajul: ariciului îi era foame.' }, s: { obiecte: replica('— Mi-e foame! a spus ariciul.', '?') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Repovestim pe scurt, în două propoziții: Un arici a găsit un măr prea greu. Veverița l-a ajutat și l-au împărțit.', s: { obiecte: [{ ...TITLU, w: 'Pe scurt' }, ...SCURT] } },
  { c: 'B', poza: 'arata', t: 'Acum pe larg. Păstrăm și detaliile: când, unde, cum era mărul, ce și-au spus personajele. Te ascult!', s: { obiecte: [{ ...TITLU, w: 'Pe larg' }, ...cu(TEXT, ['t1', 't2', 't3', 't4', 't5'], { lumina: true })] } },
  { c: 'C', poza: 'bucuros', t: 'Toamna, un arici a găsit sub un pom un măr mare. Mărul era prea greu, așa că ariciul a rugat-o pe veveriță să-l ajute. Veverița a fost de acord. Au dus mărul împreună și l-au împărțit frățește.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai păstrat detaliile: toamna, sub un pom, un măr mare. Și ai spus cu vorbele tale ce au vorbit personajele.' },
  { c: 'B', q: { text: 'Ce detaliu apare doar în repovestirea pe larg?', var: ['toamna, sub un pom', 'veverița l-a ajutat'], corect: 'toamna, sub un pom', bine: 'Bravo! Când și unde sunt detalii pe care le păstrăm pe larg.', rau: 'Pe scurt am spus doar că veverița l-a ajutat. Toamna, sub un pom e un detaliu pentru repovestirea pe larg.' }, s: { obiecte: [{ ...TITLU, w: 'Pe scurt' }, ...SCURT] } },
  { c: 'B', q: { text: 'Ce spunem când repovestim pe scurt?', var: ['doar ce e important', 'fiecare cuvânt', 'alte întâmplări'], corect: 'doar ce e important', bine: 'Corect! Pe scurt, doar ce este cel mai important.', rau: 'Pe scurt spunem doar ce e important, fără detalii și fără întâmplări noi.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum repovestim un text citit.', s: { obiecte: [], card: { titlu: '⭐ Repovestim un text citit', randuri: ['Pe scurt: doar ce este cel mai important.', 'Pe larg: păstrăm și detaliile din text.', 'Spunem cu vorbele noastre ce au vorbit personajele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Amintește-ți textul Ariciul și mărul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce a găsit ariciul?', null, 'un măr mare', ['o nucă', 'o ciupercă']),
    e('Când s-a petrecut întâmplarea?', null, 'toamna', ['vara', 'iarna']),
    e('De ce a cerut ariciul ajutor?', null, 'mărul era greu', ['îi era frig', 'se rătăcise']),
    e('Cum repovestim: — Te ajut! a spus veverița.', 'Cum repovestim replica: te ajut, a spus veverița.', 'Veverița a acceptat.', ['Eu te ajut.', 'Te ajut!'], 'Spunem noi ce a zis personajul, nu repetăm replica.'),
    e('Ce păstrăm când repovestim pe larg?', null, 'și detaliile', ['doar titlul', 'doar sfârșitul'], 'Pe larg păstrăm și detaliile din text.'),
    e('Ce spunem când repovestim pe scurt?', null, 'doar ce e important', ['toate detaliile', 'alte întâmplări'], 'Pe scurt: doar ce este cel mai important.'),
  ];
}
