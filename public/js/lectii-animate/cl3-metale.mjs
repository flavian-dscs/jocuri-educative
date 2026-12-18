// Științe ale naturii, clasa a III-a: Proprietățile metalelor (luciu, conductibilitate, rezistență, maleabilitate, topire, ruginire) și utilizările unor metale: fier, oțel, aluminiu, cupru, aur, argint, mercur. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-metale', titlu: 'Metalele: proprietăți și folosințe', icon: '🔩', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-metale'] };
export const CAPITOLE = ['Pornim', 'Ce au în comun', 'Topire și modelare', 'Fiecare metal', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
const TABEL = [
  et('h1', 'Metalul', 160, 60, '#bfdbfe', 24), et('h2', 'Ce facem din el', 430, 60, '#bfdbfe', 24),
  et('a1', 'fierul, oțelul', 160, 125, '#f8fafc'), et('a2', 'poduri, șine, unelte', 430, 125, '#f8fafc'),
  et('b1', 'aluminiul', 160, 185, '#f8fafc'), et('b2', 'doze, folie, avioane', 430, 185, '#f8fafc'),
  et('c1', 'cuprul', 160, 245, '#f8fafc'), et('c2', 'fire electrice', 430, 245, '#f8fafc'),
  et('d1', 'aurul, argintul', 160, 305, '#f8fafc'), et('d2', 'bijuterii, monede', 430, 305, '#f8fafc'),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi intrăm în atelierul metalelor. Aflăm cum le recunoaștem și de ce le folosim peste tot.' },
  { c: 'C', poza: 'bucuros', t: 'Lingura, cheia și moneda mea sunt toate din metal!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Metalele au câteva proprietăți comune. Prima: sunt lucioase. Un metal curat sau lustruit strălucește în lumină. Spunem că are luciu metalic.', s: { obiecte: [...rand([['m1', '🥄', 'lingura'], ['m2', '🔑', 'cheia'], ['m3', '🪙', 'moneda']], 130, { m: 80 }), et('lu', 'luciu metalic', 312, 300, '#fef08a', 26)] } },
  { c: 'B', poza: 'arata', t: 'A doua: metalele conduc bine căldura. Dacă lași o linguriță de metal într-un ceai fierbinte, coada ei se încălzește repede. De aceea oalele au mânere de lemn sau de plastic.', s: { obiecte: [...rand([['k1', '☕', 'lingurița se încălzește'], ['k2', '🍳', 'mâner de plastic']], 140, { m: 90 }), et('cc', 'conduc căldura', 312, 300, '#fecaca', 26)] } },
  { c: 'B', poza: 'arata', t: 'A treia: metalele conduc electricitatea, așa cum știi deja. Firele din interiorul cablurilor sunt din cupru, un metal roșiatic, iar învelișul lor este din plastic.', s: { obiecte: [{ k: 'cab', e: '🔌', x: 312, y: 130, m: 110 }, et('ce', 'conduc electricitatea', 312, 300, '#bfdbfe', 26)] } },
  { c: 'B', q: { text: 'De ce au oalele mânere de lemn sau de plastic?', var: ['ca să nu ne ardem', 'ca să fie frumoase', 'ca să fie grele'], corect: 'ca să nu ne ardem', bine: 'Bravo! Metalul conduce căldura, lemnul și plasticul nu. Așa ne apărăm mâinile.', rau: 'Metalul oalei se încălzește tare. Lemnul și plasticul nu conduc bine căldura, deci nu ne ardem.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Metalele sunt tari și rezistente, dar pot fi modelate. Pot fi bătute în foi subțiri sau trase în fire lungi. Așa se fac folia de aluminiu din bucătărie și sârma.', s: { obiecte: rand([['f1', '🔨', 'bătut'], ['f2', '📃', 'foi subțiri'], ['f3', '➰', 'fire de sârmă']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'La temperaturi foarte mari, metalele se topesc și devin lichide. În fabrici, metalul topit este turnat în forme, iar când se răcește, se întărește exact în forma dorită.', s: { obiecte: rand([['t1', '🔥', 'încălzim'], ['t2', '➡️'], ['t3', '🫗', 'metal topit'], ['t4', '➡️'], ['t5', '⚙️', 'piesa nouă']], 150, { m: 66 }) } },
  { c: 'C', poza: 'gandeste', t: 'Atunci toate metalele sunt solide, cât timp nu le încălzim?' },
  { c: 'B', poza: 'arata', t: 'Aproape toate. Mercurul este singurul metal lichid la temperatura camerei. Era folosit în termometrele vechi, dar e otrăvitor. Dacă se sparge un astfel de termometru, nu îl atingem și chemăm imediat un adult.', s: { obiecte: [{ k: 'ter', e: '🌡️', l: 'termometru vechi cu mercur', x: 312, y: 140, m: 110 }, et('at', 'nu atingem, chemăm un adult', 312, 300, '#fecaca', 24)] } },
  { c: 'B', q: { text: 'Ce se întâmplă cu un metal încălzit foarte tare?', var: ['se topește', 'se evaporă imediat', 'arde ca lemnul'], corect: 'se topește', bine: 'Corect! Metalul se topește, devine lichid și poate fi turnat în forme.', rau: 'La temperaturi foarte mari, metalul se topește și devine lichid.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Fiecare metal are folosințele lui. Fierul este tare: din el se fac poduri, șine și unelte. Amestecat cu puțin cărbune, devine oțel, și mai rezistent.', s: { obiecte: TABEL.filter((o) => /^[ha]/.test(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Aluminiul este ușor: din el se fac dozele de suc, folia și piese de avion. Cuprul este în firele electrice. Aurul și argintul sunt rare și strălucitoare: din ele se fac bijuterii și monede de colecție.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Din ce metal ușor se fac dozele de suc?', var: ['aluminiu', 'aur', 'mercur'], corect: 'aluminiu', bine: 'Bravo! Aluminiul este ușor și nu ruginește, de aceea e bun pentru doze.', rau: 'Dozele de suc sunt din aluminiu, un metal ușor.' } },
  { c: 'B', poza: 'arata', t: 'Fierul are un dușman: umezeala. Lăsat în ploaie, el ruginește și se fărâmițează încet. De aceea gardurile și podurile de fier se vopsesc. Aurul, în schimb, nu ruginește niciodată.', s: { obiecte: rand([['r1', '⛓️', 'fierul ruginește'], ['r2', '🖌️', 'îl vopsim'], ['r3', '💍', 'aurul nu ruginește']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce i se întâmplă fierului lăsat mult timp în ploaie?', var: ['ruginește', 'se topește', 'strălucește mai tare'], corect: 'ruginește', bine: 'Corect! Apa și aerul fac fierul să ruginească. Vopseaua îl apără.', rau: 'Fierul ruginește la umezeală. De aceea îl vopsim.' } },
  { c: 'B', poza: 'arata', t: 'Metalele se pot recicla de multe ori. O doză aruncată în containerul galben poate fi topită și transformată într-o doză nouă, într-o bicicletă sau într-o bucată de avion.' },
  { c: 'C', poza: 'bucuros', t: 'Deci doza de suc nu e un simplu gunoi. E metal care poate primi o viață nouă!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce au în comun metalele și cum le folosim.', s: { obiecte: [], card: { titlu: '⭐ Metalele', randuri: ['Au luciu metalic.', 'Conduc căldura și electricitatea.', 'Sunt tari, dar pot fi bătute în foi și trase în fire.', 'Fierul ruginește la umezeală, aurul nu.', 'Se pot recicla de multe ori.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Metalele strălucesc și conduc căldura și electricitatea. Fierul ruginește, aluminiul e ușor, cuprul e în fire.' });
  return [
    e('Ce proprietate au metalele?', null, 'conduc căldura', ['sunt transparente', 'sunt moi ca plastilina']),
    e('Din ce metal sunt firele din cablurile electrice?', null, 'cupru', ['aur', 'mercur']),
    e('Care metal este lichid la temperatura camerei?', null, 'mercurul', ['fierul', 'aluminiul']),
    e('Care metal ruginește?', null, 'fierul', ['aurul', 'aluminiul']),
    e('Ce metal este atras de magnet?', null, 'fierul', ['aluminiul', 'cuprul']),
    e('De ce se vopsesc podurile de fier?', null, 'ca să nu ruginească', ['ca să fie ușoare', 'ca să conducă']),
  ];
}
