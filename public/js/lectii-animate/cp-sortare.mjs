// Matematică și explorarea mediului, clasa pregătitoare: Colectarea și gruparea datelor; sortăm obiecte după un criteriu (culoare, formă, mărime). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sortare', titlu: 'Grupăm obiectele după culoare, formă și mărime', icon: '🧺', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-sortare-un-criteriu'] };
export const CAPITOLE = ['Pornim', 'După culoare', 'După formă', 'După mărime', 'Regula'];

// aceleași șase forme, așezate în feluri diferite (cheile rămân, așa că formele se mută pe tablă)
const F = { rc: '🔴', bc: '🔵', gc: '🟡', rp: '🟥', bp: '🟦', gp: '🟨' };
const pune = (poz) => Object.entries(poz).map(([k, [x, y]]) => ({ k, e: F[k], x, y, m: 60 }));
const AMESTEC = pune({ rc: [100, 150], bp: [185, 150], gc: [270, 150], rp: [355, 150], bc: [440, 150], gp: [525, 150] });
const CULOARE = pune({ rc: [140, 110], rp: [140, 200], bc: [312, 110], bp: [312, 200], gc: [484, 110], gp: [484, 200] });
const FORMA = pune({ rc: [180, 110], bc: [312, 110], gc: [444, 110], rp: [180, 230], bp: [312, 230], gp: [444, 230] });
const eticheta = (k, w, x, y) => ({ k, w, box: true, m: 20, x, y, bg: '#fde68a' });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi facem ordine: grupăm obiectele după culoare, după formă sau după mărime.' },
  { c: 'C', poza: 'gandeste', t: 'Ca atunci când strângem jucăriile în cutii?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Uite niște forme amestecate. Le grupăm după culoare: roșiile la un loc, albastrele la alt loc, galbenele la alt loc.', s: { obiecte: AMESTEC } },
  { c: 'B', poza: 'arata', t: 'Gata! Am făcut trei grupuri. În fiecare grup, toate formele au aceeași culoare.', s: { obiecte: [...CULOARE, eticheta('e1', 'roșii', 140, 290), eticheta('e2', 'albastre', 312, 290), eticheta('e3', 'galbene', 484, 290)] } },
  { c: 'B', q: { text: 'Câte grupuri am făcut după culoare?', var: [2, 3, 6], corect: 3, bine: 'Bravo! Trei grupuri: roșu, albastru și galben.', rau: 'Numără grupurile: roșu, albastru, galben. Sunt trei.' } },
  { cap: 2, c: 'B', q: { text: 'Am grupat din nou. După ce am grupat acum?', var: ['după formă', 'după culoare', 'după mărime'], corect: 'după formă', bine: 'Corect! Sus sunt cercurile, jos sunt pătratele.', rau: 'Uită-te la forme: sus sunt toate rotunde, jos toate pătrate.' }, s: { obiecte: FORMA } },
  { c: 'B', poza: 'arata', t: 'Aceleași forme, grupate altfel: cercurile sus, pătratele jos. Contează după ce alegem să grupăm.', s: { obiecte: [...FORMA, eticheta('e1', 'cercuri', 70, 110), eticheta('e2', 'pătrate', 70, 230)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem grupa și după mărime: stelele mari la un loc, stelele mici la alt loc.', s: { obiecte: [
    { k: 's1', e: '⭐', x: 120, y: 120, m: 90 }, { k: 's2', e: '⭐', x: 230, y: 120, m: 90 }, { k: 's3', e: '⭐', x: 175, y: 230, m: 90 },
    { k: 's4', e: '⭐', x: 410, y: 130, m: 40 }, { k: 's5', e: '⭐', x: 480, y: 130, m: 40 }, { k: 's6', e: '⭐', x: 445, y: 210, m: 40 },
    eticheta('e1', 'mari', 175, 320), eticheta('e2', 'mici', 445, 320)] } },
  { c: 'B', q: { text: 'Grupăm fructele. Ce nu are loc în grup?', rostit: 'Grupăm fructele: măr, banană, mașină, pară. Ce nu are loc în grup?', var: ['🚗 mașina', '🍌 banana', '🍐 para'], corect: '🚗 mașina', bine: 'Bravo! Mașina nu este fruct.', rau: 'Mărul, banana și para sunt fructe. Mașina nu este.' }, s: { obiecte: [{ k: 'f1', e: '🍎', x: 150, y: 150, m: 70 }, { k: 'f2', e: '🍌', x: 260, y: 150, m: 70 }, { k: 'f3', e: '🚗', x: 370, y: 150, m: 70 }, { k: 'f4', e: '🍐', x: 480, y: 150, m: 70 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: alegem un singur criteriu, culoarea, forma sau mărimea, și punem la un loc tot ce seamănă.', s: { obiecte: [], card: { titlu: '⭐ Grupăm obiectele', randuri: ['după culoare, formă sau mărime', 'Într-un grup, toate seamănă.', 'Alegem un singur criteriu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Uită-te ce au la fel: culoarea, forma sau mărimea.' });
  return [
    e('Grupăm după culoare. Cu cine stă 🍓?', 'Grupăm după culoare. Cu cine stă căpșuna roșie?', '🍎 mărul roșu', ['🍌 banana galbenă', '🥒 castravetele verde']),
    e('Grupăm după formă. Cu cine stă ⚽?', 'Grupăm după formă. Cu cine stă mingea rotundă?', '🏀 altă minge rotundă', ['📦 cutia', '📘 cartea']),
    e('Grupăm după mărime. Cu cine stă 🐘?', 'Grupăm după mărime. Cu cine stă elefantul?', '🦒 girafa', ['🐭 șoricelul', '🐜 furnica']),
    e('🟥🔴 | 🟦🔵  După ce am grupat?', 'Pătratul roșu și cercul roșu stau împreună, pătratul albastru și cercul albastru stau împreună. După ce am grupat?', 'după culoare', ['după formă', 'după mărime']),
    e('🔴🔵 | 🟥🟦  După ce am grupat?', 'Cercurile stau împreună, pătratele stau împreună. După ce am grupat?', 'după formă', ['după culoare', 'după mărime']),
    e('🔴🔵🔴🔵 Câte grupuri facem după culoare?', 'Avem cercuri roșii și cercuri albastre. Câte grupuri facem după culoare?', 2, [4, 1]),
  ];
}
