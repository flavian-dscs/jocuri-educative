// Matematică și explorarea mediului, clasa pregătitoare: Ziua (dimineața, prânzul, seara, noaptea); ordinea evenimentelor dintr-o zi; ieri, azi, mâine. Profesor: Cifo.
import { FINAL, rand, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cp-ziua', titlu: 'Ziua: dimineața, prânzul, seara; ieri, azi, mâine', icon: '🌅', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-ziua-ieri-azi-maine'] };
export const CAPITOLE = ['Pornim', 'Părțile zilei', 'În ordine', 'Ieri, azi, mâine', 'Regula'];

const PARTI = rand([['p1', '🌅', 'dimineața'], ['p2', '🌞', 'prânzul'], ['p3', '🌇', 'seara'], ['p4', '🌙', 'noaptea']], 120, { m: 84 });
const unul = (e) => [{ k: 'd', e, x: 312, y: 150, m: 130 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm cum trece o zi și ce înseamnă ieri, azi și mâine.' },
  { c: 'C', poza: 'gandeste', t: 'O zi întreagă? De când mă trezesc până mă culc?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Ziua începe dimineața, când răsare soarele. La prânz, soarele e sus pe cer. Seara apune, iar noaptea dormim.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Dimineața ne trezim, ne spălăm pe dinți și luăm micul dejun.', s: { obiecte: [...cu(PARTI, 'p1', { lumina: true }), ...rand([['a1', '⏰'], ['a2', '🪥'], ['a3', '🥣']], 290, { m: 60 })] } },
  { c: 'B', q: { text: '🛏️ Când ne pregătim de culcare?', rostit: 'Când ne pregătim de culcare?', var: ['seara', 'dimineața', 'la prânz'], corect: 'seara', bine: 'Bravo! Seara ne pregătim de culcare.', rau: 'Ne culcăm seara, după ce apune soarele.' }, s: { obiecte: unul('🛏️') } },
  { c: 'B', q: { text: '🌞 Soarele e sus pe cer și luăm masa. Ce parte a zilei este?', rostit: 'Soarele e sus pe cer și luăm masa. Ce parte a zilei este?', var: ['prânzul', 'seara', 'noaptea'], corect: 'prânzul', bine: 'Corect! Este prânzul.', rau: 'Când soarele e cel mai sus pe cer, este prânzul.' }, s: { obiecte: unul('🍲') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Lucrurile dintr-o zi au o ordine. Întâi ne trezim, apoi mergem la școală, după aceea ne jucăm, iar seara ne culcăm.', s: { obiecte: rand([['o1', '⏰', '1. ne trezim'], ['o2', '🎒', '2. la școală'], ['o3', '⚽', '3. ne jucăm'], ['o4', '🛏️', '4. ne culcăm']], 150, { m: 72 }) } },
  { c: 'B', q: { text: 'Ce facem întâi?', rostit: 'Uite imaginile amestecate. Ce facem întâi?', var: ['ne trezim', 'ne culcăm', 'luăm cina'], corect: 'ne trezim', bine: 'Bravo! Întâi ne trezim.', rau: 'Ziua începe cu trezirea.' }, s: { obiecte: rand([['o4', '🛏️'], ['o5', '🍽️'], ['o1', '⏰']], 150, { m: 80 }) } },
  { c: 'B', q: { text: '🥣 Ce urmează după micul dejun?', rostit: 'Ce urmează după micul dejun?', var: ['mergem la școală', 'ne culcăm', 'ne trezim'], corect: 'mergem la școală', bine: 'Corect! După micul dejun mergem la școală.', rau: 'Ne-am trezit și am mâncat: acum mergem la școală.' }, s: { obiecte: unul('🥣') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ziua în care suntem acum se numește azi. Ziua de dinainte a fost ieri. Ziua care vine se numește mâine.', s: { obiecte: [...randCuv([['z1', 'ieri'], ['z2', 'azi'], ['z3', 'mâine']], 100, { m: 32 }), ...rand([['i1', '👵', 'la bunica'], ['i2', '🏫', 'la școală'], ['i3', '🎪', 'la circ']], 240, { m: 70 })] } },
  { c: 'C', poza: 'bucuros', t: 'Ieri am fost la bunica, azi sunt la școală, iar mâine merg la circ!' },
  { c: 'B', q: { text: 'Ziua de dinainte de azi se numește:', rostit: 'Ziua de dinainte de azi se numește cum?', var: ['ieri', 'mâine', 'azi'], corect: 'ieri', bine: 'Bravo! Ziua care a trecut se numește ieri.', rau: 'Ziua care a trecut deja se numește ieri.' }, s: { obiecte: randCuv([['z1', '?'], ['z2', 'azi'], ['z3', 'mâine']], 140, { m: 32 }) } },
  { c: 'B', q: { text: '🎂 Ana spune: „Mâine e ziua mea!” Când va fi ziua ei?', rostit: 'Ana spune: Mâine e ziua mea! Când va fi ziua ei?', var: ['în ziua de după azi', 'în ziua de dinainte', 'chiar acum'], corect: 'în ziua de după azi', bine: 'Corect! Mâine este ziua de după azi.', rau: 'Mâine înseamnă ziua care urmează după azi.' }, s: { obiecte: unul('🎂') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ziua are dimineață, prânz, seară și noapte. Ieri a trecut, azi este acum, mâine urmează.', s: { obiecte: [], card: { titlu: '⭐ Ziua', randuri: ['dimineața → prânzul → seara → noaptea', 'ieri – azi – mâine', 'Ieri a trecut, mâine urmează.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ziua: dimineața, prânzul, seara, noaptea. Ieri a trecut, azi este acum, mâine urmează.' });
  return [
    e('🌅 Soarele răsare. Ce parte a zilei este?', 'Soarele răsare. Ce parte a zilei este?', 'dimineața', ['seara', 'noaptea']),
    e('🌙 Stelele strălucesc pe cer. Ce parte a zilei este?', 'Stelele strălucesc pe cer. Ce parte a zilei este?', 'noaptea', ['prânzul', 'dimineața']),
    e('Ce vine după dimineață?', 'Ce vine după dimineață?', 'prânzul', ['seara', 'noaptea']),
    e('Ziua de după azi se numește:', 'Ziua de după azi se numește cum?', 'mâine', ['ieri', 'azi']),
    e('🌧️ Ieri a plouat. Când a plouat?', 'Ieri a plouat. Când a plouat?', 'în ziua de dinainte de azi', ['în ziua de după azi', 'chiar acum']),
    e('Ce facem seara?', 'Ce facem seara?', '🛏️ ne pregătim de culcare', ['🎒 plecăm la școală', '🥣 luăm micul dejun']),
  ];
}
