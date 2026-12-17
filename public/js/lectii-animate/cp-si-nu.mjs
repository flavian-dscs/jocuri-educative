// Matematică și explorarea mediului, clasa pregătitoare: Observații cu operatorii logici „și”, „nu”. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-si-nu', titlu: 'Jocuri cu „și” și „nu”', icon: '🔀', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-si-nu'] };
export const CAPITOLE = ['Pornim', 'Și', 'Nu', 'În joacă', 'Regula'];

const FORME = [['f1', '🔴'], ['f2', '🟥'], ['f3', '🔵'], ['f4', '🟦'], ['f5', '🟡']].map(([k, e], i) => ({ k, e, x: 100 + i * 106, y: 150, m: 70 }));
const aprinde = (chei) => FORME.map((o) => (chei.includes(o.k) ? { ...o, lumina: true } : { ...o, m: 54 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi ne jucăm cu două cuvinte mici, dar puternice: și, nu.' },
  { c: 'C', poza: 'gandeste', t: 'Și? Nu? Ce au ele special?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite cinci forme. Care sunt roșii și rotunde? Cuvântul și cere amândouă lucrurile: să fie roșie și să fie rotundă. Doar cercul roșu!', s: { obiecte: aprinde(['f1']) } },
  { c: 'B', q: { text: 'Care formă este albastră și pătrată?', var: ['🟦', '🔵', '🟥'], corect: '🟦', bine: 'Bravo! Pătratul albastru este și albastru, și pătrat.', rau: 'Trebuie să fie amândouă: albastră și pătrată. Pătratul albastru.' }, s: { obiecte: FORME } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cuvântul nu schimbă totul. Arată formele care nu sunt roșii: cercul albastru, pătratul albastru și cercul galben.', s: { obiecte: aprinde(['f3', 'f4', 'f5']) } },
  { c: 'B', q: { text: 'Câte forme nu sunt rotunde?', var: [2, 3, 5], corect: 2, bine: 'Corect! Două pătrate nu sunt rotunde.', rau: 'Rotunde sunt cele trei cercuri. Nu sunt rotunde cele două pătrate.' }, s: { obiecte: FORME } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să ne jucăm în clasă! Ridică mâna cine are ghiozdan și penar!', s: { obiecte: [{ k: 'g', e: '🎒', x: 170, y: 150, m: 90 }, { k: 'p', e: '✏️', x: 454, y: 150, m: 90 }, { k: 'si', w: 'și', box: true, m: 30, x: 312, y: 150, bg: '#fde68a' }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu am și ghiozdan, și penar, așa că ridic mâna!' },
  { c: 'B', q: { text: 'Ana are o pisică, dar nu are câine. Ce este adevărat?', var: ['Ana are pisică și nu are câine.', 'Ana are câine.', 'Ana nu are pisică.'], corect: 'Ana are pisică și nu are câine.', bine: 'Bravo! Ai ascultat cu atenție și pe și, și pe nu.', rau: 'Ana are pisică și nu are câine.' }, s: { obiecte: [{ k: 'a', e: '🐱', x: 220, y: 150, m: 90 }, { k: 'b', e: '🐶', x: 404, y: 150, m: 90, tai: true }] } },
  { c: 'B', q: { text: 'Ce animal zboară și face ouă?', var: ['vrabia', 'câinele', 'peștele'], corect: 'vrabia', bine: 'Corect! Vrabia zboară și face ouă.', rau: 'Peștele face icre, dar nu zboară. Vrabia zboară și face ouă.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Ce fruct nu este galben?', var: ['🍓 căpșuna', '🍌 banana', '🍋 lămâia'], corect: '🍓 căpșuna', bine: 'Bravo! Căpșuna este roșie, nu galbenă.', rau: 'Banana și lămâia sunt galbene. Căpșuna nu este.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: și cere ca amândouă lucrurile să fie adevărate. Nu arată ce nu este așa.', s: { obiecte: [], card: { titlu: '⭐ Și, nu', randuri: ['ȘI: amândouă trebuie să fie adevărate.', 'NU: ce nu este așa.', 'Roșu și rotund: 🔴'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'ȘI: amândouă lucrurile deodată. NU: tot ce nu este așa.' });
  return [
    e('Care formă este roșie și pătrată?', null, '🟥', ['🔴', '🟦']),
    e('Ce nu este fruct?', null, '🥕 morcovul', ['🍎 mărul', '🍐 para']),
    e('Care animal are aripi și înoată?', null, '🦆 rața', ['🐟 peștele', '🐶 câinele']),
    e('Care număr nu este mai mare decât 5?', 'Care număr nu este mai mare decât cinci?', 3, [7, 9]),
    e('Care formă este galbenă și rotundă?', null, '🟡', ['🟨', '🔵']),
    e('🔵🔵🔴🟡 Câte forme nu sunt albastre?', 'Două cercuri albastre, unul roșu și unul galben. Câte forme nu sunt albastre?', 2, [1, 3]),
  ];
}
