// Matematică și explorarea mediului, clasa I: Jocuri cu „și”, „sau”, „nu” (forme, numere, propoziții adevărate). Profesor: Cifo.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-si-sau-nu', titlu: 'Jocuri cu „și”, „sau”, „nu”', icon: '🔀', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-si-sau-nu'] };
export const CAPITOLE = ['Pornim', 'Și', 'Sau', 'Nu', 'Regula'];

// șase forme: cerc și pătrat, în roșu, albastru și galben
const FORME = [['rc', '🔴'], ['rp', '🟥'], ['bc', '🔵'], ['bp', '🟦'], ['gc', '🟡'], ['gp', '🟨']].map(([k, e], i) => ({ k, e, x: 80 + i * 93, y: 150, m: 64 }));
const aprinde = (chei) => FORME.map((o) => (chei.includes(o.k) ? { ...o, lumina: true } : { ...o, m: 46 }));
const cuvant = (w) => ({ k: 'cuv', w, box: true, m: 30, x: 312, y: 280, bg: '#fde68a' });
const NUMERE = randCuv(Array.from({ length: 10 }, (_, i) => [`x${i + 1}`, String(i + 1)]), 150, { m: 26 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi ne jucăm cu trei cuvinte mici: și, sau, nu. Ele ne ajută să alegem corect.' },
  { c: 'C', poza: 'gandeste', t: 'Cuvântul sau e nou pentru mine. Ce face?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi ne amintim. Cuvântul și cere ca amândouă lucrurile să fie adevărate. Roșie și rotundă: doar cercul roșu.', s: { obiecte: [...aprinde(['rc']), cuvant('roșie ȘI rotundă')] } },
  { c: 'B', q: { text: 'Care formă este galbenă și pătrată?', var: ['pătratul galben', 'cercul galben', 'pătratul albastru'], corect: 'pătratul galben', bine: 'Bravo! Pătratul galben este și galben, și pătrat.', rau: 'Trebuie să fie amândouă deodată: galbenă și pătrată. Este pătratul galben.' }, s: { obiecte: FORME } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cuvântul sau e mai ușor de mulțumit. Roșie sau rotundă: alegem toate formele roșii și toate formele rotunde. Ajunge să se potrivească un singur lucru.', s: { obiecte: [...aprinde(['rc', 'rp', 'bc', 'gc']), cuvant('roșie SAU rotundă')] } },
  { c: 'B', poza: 'arata', t: 'Cercul roșu se potrivește la amândouă, așa că este ales și el. Avem patru forme: cercul roșu, pătratul roșu, cercul albastru și cercul galben.' },
  { c: 'B', q: { text: 'Câte forme sunt albastre sau pătrate?', var: [4, 2, 3], corect: 4, bine: 'Bravo! Cercul albastru și cele trei pătrate: patru forme. Pătratul albastru îl numărăm o singură dată.', rau: 'Albastre sunt cercul albastru și pătratul albastru. Pătrate mai sunt cel roșu și cel galben. În total, patru forme.' }, s: { obiecte: FORME } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cuvântul nu întoarce totul pe dos. Forme care nu sunt rotunde: toate pătratele.', s: { obiecte: [...aprinde(['rp', 'bp', 'gp']), cuvant('NU rotundă')] } },
  { c: 'B', q: { text: 'Câte forme nu sunt roșii?', var: [4, 2, 6], corect: 4, bine: 'Corect! Formele albastre și cele galbene: patru forme.', rau: 'Roșii sunt doar două forme. Celelalte patru, albastre și galbene, nu sunt roșii.' }, s: { obiecte: FORME } },
  { c: 'B', poza: 'arata', t: 'Ne jucăm și cu numere! Din numerele de la unu la zece le alegem pe cele mai mici decât trei sau mai mari decât opt: unu, doi, nouă și zece.', s: { obiecte: NUMERE.map((o) => (['x1', 'x2', 'x9', 'x10'].includes(o.k) ? { ...o, lumina: true, bg: '#fde68a' } : o)) } },
  { c: 'B', q: { text: 'Câte numere de la 1 la 10 nu sunt mai mari decât 7?', rostit: 'Câte numere de la unu la zece nu sunt mai mari decât șapte?', var: [7, 3, 8], corect: 7, bine: 'Corect! De la unu până la șapte sunt șapte numere.', rau: 'Mai mari decât șapte sunt opt, nouă și zece. Celelalte, de la unu la șapte, sunt șapte numere.' }, s: { obiecte: NUMERE } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Cu și trebuie amândouă, cu sau ajunge una, iar nu le alege pe celelalte.' },
  { c: 'B', q: { text: 'Ana spune: am o pisică sau un câine. Ana are doar o pisică. A spus adevărul?', var: ['da', 'nu'], corect: 'da', bine: 'Bravo! Cu sau ajunge să fie adevărat un singur lucru: Ana are pisică.', rau: 'Cu sau ajunge un singur lucru adevărat. Ana are pisică, deci a spus adevărul.' }, s: { obiecte: [{ k: 'a', e: '🐱', x: 220, y: 150, m: 90 }, { k: 'b', e: '🐶', x: 404, y: 150, m: 90, tai: true }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: și cere amândouă, sau cere măcar una, iar nu arată ce nu este așa.', s: { obiecte: [], card: { titlu: '⭐ Și, sau, nu', randuri: ['ȘI: amândouă trebuie să fie adevărate.', 'SAU: măcar una să fie adevărată.', 'NU: tot ce nu este așa.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'ȘI: amândouă deodată. SAU: măcar una. NU: tot ce nu este așa.' });
  return [
    e('Care formă este albastră și rotundă?', null, 'cercul albastru', ['pătratul albastru', 'cercul roșu']),
    e('🔴🟥🔵🟦 Câte forme sunt roșii sau rotunde?', 'Cerc roșu, pătrat roșu, cerc albastru, pătrat albastru. Câte forme sunt roșii sau rotunde?', 3, [2, 4]),
    e('Ce animal nu zboară?', null, 'calul', ['vrabia', 'fluturele']),
    e('Care număr este mai mic decât 3 sau mai mare decât 9?', 'Care număr este mai mic decât trei sau mai mare decât nouă?', 10, [5, 7]),
    e('Care număr nu este mai mic decât 20?', 'Care număr nu este mai mic decât douăzeci?', 25, [15, 8]),
    e('Ce fruct este roșu și mic?', null, 'cireașa', ['lămâia', 'banana']),
  ];
}
