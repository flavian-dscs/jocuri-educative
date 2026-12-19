// Limba și literatura română, clasa a IV-a: când se petrece acțiunea – trecutul, prezentul și viitorul pe axa
// timpului (față de clipa în care vorbim); indiciile de timp (ieri, demult; acum, azi; mâine, la vară) și verbul
// care arată singur timpul; mai multe forme ale aceluiași timp (voi merge / o să merg; am mers / mergeam);
// mutăm o propoziție dintr-un timp în altul schimbând verbul. Pas înainte față de cl3-verbul (cele trei timpuri).
// Exemple originale, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-timpul', titlu: 'Când se petrece acțiunea? Trecut, prezent, viitor', icon: '⏳', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-timpul'] };
export const CAPITOLE = ['Pornim', 'Indiciile de timp', 'Mai multe forme', 'Schimbăm timpul', 'Regula'];

const C_TR = '#e0f2fe', C_PR = '#bbf7d0', C_VI = '#fde68a';
const AXA = [
  { k: 'ax', w: '──────────────────────────────', m: 26, c: '#94a3b8', x: 312, y: 100 },
  { k: 't1', w: 'TRECUT', box: true, bg: C_TR, m: 22, x: 110, y: 55 },
  { k: 't2', w: 'PREZENT', box: true, bg: C_PR, m: 22, x: 312, y: 55 },
  { k: 't3', w: 'VIITOR', box: true, bg: C_VI, m: 22, x: 514, y: 55 },
  { k: 'acum', e: '📍', l: 'acum', x: 312, y: 112, m: 34 },
];
const MASINA = [...AXA, { k: 'cl', e: '⏳', x: 312, y: 260, m: 110 }];
const RADU = [...AXA, ...coloanaCuv([
  ['r1', 'Anul trecut, Radu a plantat un măr.'],
  ['r2', 'Acum, Radu udă mărul.'],
  ['r3', 'La toamnă, Radu va culege mere.'],
], 200, { m: 20 }, 62)];
const radu = (k) => cu(cu(cu(RADU, 'r1', { bg: C_TR }), 'r2', { bg: C_PR }), 'r3', { bg: C_VI }).map((o) => (o.k === k ? { ...o, lumina: true } : o));
const INDICII = [
  ...AXA.slice(0, 4),
  ...coloanaCuv([['i1', 'ieri'], ['i2', 'alaltăieri'], ['i3', 'demult'], ['i4', 'anul trecut']], 140, { m: 18, bg: C_TR }, 52, 110),
  ...coloanaCuv([['i5', 'azi'], ['i6', 'acum'], ['i7', 'în această clipă']], 140, { m: 18, bg: C_PR }, 52, 312),
  ...coloanaCuv([['i8', 'mâine'], ['i9', 'poimâine'], ['i10', 'peste o săptămână']], 140, { m: 18, bg: C_VI }, 52, 514),
];
const FARA = [
  ...AXA.slice(0, 4),
  { k: 'v1', w: 'am cântat', box: true, bg: C_TR, m: 24, x: 110, y: 160 },
  { k: 'v2', w: 'cânt', box: true, bg: C_PR, m: 24, x: 312, y: 160 },
  { k: 'v3', w: 'voi cânta', box: true, bg: C_VI, m: 24, x: 514, y: 160 },
  { k: 'v4', e: '🎤', x: 312, y: 280, m: 80 },
];
const VIITOR = [
  { k: 'h', w: 'VIITOR: două forme, același timp', box: true, bg: C_VI, m: 22, x: 312, y: 50 },
  { k: 'f1', w: 'voi merge', l: 'forma îngrijită', box: true, m: 26, x: 170, y: 130 },
  { k: 'f2', w: 'o să merg', l: 'forma de zi cu zi', box: true, m: 26, x: 454, y: 130 },
  { k: 'f3', w: 'vei citi', box: true, m: 22, x: 170, y: 250 },
  { k: 'f4', w: 'o să citești', box: true, m: 22, x: 454, y: 250 },
  { k: 'f5', w: 'va ninge', box: true, m: 22, x: 170, y: 320 },
  { k: 'f6', w: 'o să ningă', box: true, m: 22, x: 454, y: 320 },
];
const TRECUT = [
  { k: 'h', w: 'TRECUT: mai multe forme', box: true, bg: C_TR, m: 22, x: 312, y: 50 },
  { k: 'f1', w: 'am mers', l: 'o acțiune încheiată', box: true, m: 26, x: 170, y: 130 },
  { k: 'f2', w: 'mergeam', l: 'o acțiune care dura', box: true, m: 26, x: 454, y: 130 },
  { k: 'f3', w: 'Era odată un împărat', box: true, bg: '#fef9c3', m: 22, x: 312, y: 250 },
  { k: 'f4', w: 'care avea trei feciori.', box: true, bg: '#fef9c3', m: 22, x: 312, y: 310 },
];
const MUT = [
  { k: 'm2', w: 'Ana citește o poveste.', l: 'prezent', box: true, bg: C_PR, m: 24, x: 312, y: 70 },
  { k: 'm1', w: 'Ana a citit o poveste.', l: 'trecut', box: true, bg: C_TR, m: 24, x: 312, y: 180 },
  { k: 'm3', w: 'Ana va citi o poveste.', l: 'viitor', box: true, bg: C_VI, m: 24, x: 312, y: 290 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne urcăm într-o mașină a timpului făcută din cuvinte. Verbele ne spun când se petrece o acțiune.', s: { obiecte: MASINA } },
  { c: 'C', poza: 'gandeste', t: 'Știu de anul trecut că sunt trei timpuri: trecut, prezent și viitor. Ce mai e de aflat?' },
  { c: 'B', poza: 'arata', t: 'Le știi deja, foarte bine! Anul acesta mergem mai departe. Găsim indiciile de timp, cunoaștem mai multe forme ale aceluiași timp și mutăm o propoziție dintr-un timp în altul.' },
  { c: 'B', poza: 'arata', t: 'Privește axa timpului. În mijloc este clipa în care vorbim, adică acum. Ce s-a întâmplat înainte stă în stânga, la trecut. Ce se va întâmpla după stă în dreapta, la viitor.', s: { obiecte: AXA } },
  { c: 'B', poza: 'arata', t: 'Urmărim un măr pe axă. Anul trecut, Radu a plantat un măr. Acum, Radu udă mărul. La toamnă, Radu va culege mere.', s: { obiecte: radu('r2') } },
  { c: 'B', q: { text: 'Radu va culege mere. Când se petrece acțiunea?', rostit: null, var: ['în viitor', 'în trecut', 'acum'], corect: 'în viitor', bine: 'Bravo! Va culege arată ceva ce încă nu s-a întâmplat. Merele se culeg abia la toamnă.', rau: 'Va culege arată ceva ce încă nu s-a întâmplat: merele se culeg abia la toamnă. Acțiunea este în viitor.' }, s: { obiecte: radu('r3') } },

  // Indiciile de timp
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe lângă verb, ne ajută și cuvintele care spun când: ieri, acum, mâine. Le numim indicii de timp. Le așezăm și pe ele pe axă.', s: { obiecte: INDICII } },
  { c: 'B', poza: 'arata', t: 'Ieri, alaltăieri, demult și anul trecut ne duc în trecut. Azi, acum și în această clipă ne țin în prezent. Mâine, poimâine și peste o săptămână ne duc în viitor.', s: { obiecte: cu(INDICII, ['i1', 'i5', 'i8'], { lumina: true }) } },
  { c: 'B', q: { text: 'În ce coloană pui indiciul „odinioară”?', rostit: 'În ce coloană pui cuvântul odinioară?', var: ['trecut', 'prezent', 'viitor'], corect: 'trecut', bine: 'Corect! Odinioară înseamnă demult, cu mult timp în urmă. Îl găsim des în povești.', rau: 'Odinioară înseamnă demult, cu mult timp în urmă. Este un indiciu de trecut.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă propoziția nu are niciun indiciu, cum îmi dau seama?' },
  { c: 'B', poza: 'arata', t: 'Atunci ne uităm doar la verb. Am cântat, cânt și voi cânta spun singure când are loc acțiunea, fără ieri sau mâine.', s: { obiecte: FARA } },
  { c: 'B', q: { text: 'Mama a pregătit cina. În ce timp este verbul?', rostit: null, var: ['trecut', 'prezent', 'viitor'], corect: 'trecut', bine: 'Bravo! Nu e niciun indiciu, dar verbul a pregătit ne arată că cina e gata: acțiunea s-a încheiat.', rau: 'Verbul a pregătit ne arată că acțiunea s-a încheiat deja. Este la trecut, chiar fără cuvântul ieri.' }, s: { obiecte: [{ k: 'cina', e: '🍲', x: 312, y: 120, m: 100 }, { k: 'pc', w: 'Mama a pregătit cina.', box: true, m: 28, x: 312, y: 270 }] } },

  // Mai multe forme
  { cap: 2, c: 'B', poza: 'arata', t: 'Un timp poate avea mai multe forme. Viitorul îl spunem îngrijit: voi merge. Dar îl spunem și ca acasă: o să merg. Amândouă arată că acțiunea va avea loc.', s: { obiecte: VIITOR } },
  { c: 'B', q: { text: 'O să ningă. În ce timp este verbul?', rostit: null, var: ['viitor', 'prezent', 'trecut'], corect: 'viitor', bine: 'Corect! O să ningă înseamnă același lucru ca va ninge. Este forma de viitor din vorbirea de zi cu zi.', rau: 'O să ningă înseamnă același lucru ca va ninge: zăpada încă nu a venit. Este viitor.' }, s: { obiecte: cu(VIITOR, ['f5', 'f6'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și trecutul are mai multe forme. Am mers spune o acțiune încheiată. Mergeam arată o acțiune care dura, ca în povești: Era odată un împărat care avea trei feciori.', s: { obiecte: TRECUT } },
  { c: 'B', q: { text: 'Bunicul citea seara lângă sobă. În ce timp este verbul?', rostit: null, var: ['trecut', 'prezent', 'viitor'], corect: 'trecut', bine: 'Bravo! Citea arată o acțiune din trecut care dura, seară de seară. Este o altă formă a trecutului.', rau: 'Citea arată ceva ce se petrecea demult și dura, seară de seară. Este tot trecut, ca a citit.' }, s: { obiecte: [{ k: 'sob', e: '📖', x: 312, y: 120, m: 100 }, { k: 'pc', w: 'Bunicul citea seara lângă sobă.', box: true, m: 24, x: 312, y: 270 }] } },

  // Schimbăm timpul
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum mutăm o propoziție pe axă. Pornim de la prezent: Ana citește o poveste. Ca s-o ducem în trecut, schimbăm verbul: Ana a citit o poveste.', s: { obiecte: cu(MUT.slice(0, 2), 'm1', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Iar în viitor devine: Ana va citi o poveste. Sau, ca acasă: Ana o să citească o poveste!', s: { obiecte: cu(MUT, 'm3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Exact! Restul propoziției rămâne la fel, doar verbul se schimbă. Dacă adăugăm un indiciu, el trebuie să se potrivească cu verbul: ieri a citit, mâine va citi.' },
  { c: 'B', q: { text: 'Cum spui la trecut: „Copiii construiesc un castel de nisip”?', rostit: 'Cum spui la trecut: Copiii construiesc un castel de nisip?', var: ['au construit', 'vor construi', 'construiesc'], corect: 'au construit', bine: 'Perfect! Copiii au construit un castel de nisip: castelul e gata, acțiunea s-a încheiat.', rau: 'La trecut spunem ce s-a încheiat: copiii au construit. Vor construi este viitor, iar construiesc este prezent.' }, s: { obiecte: [{ k: 'cas', e: '🏰', x: 312, y: 120, m: 100 }, { k: 'pc', w: 'Copiii construiesc un castel de nisip.', box: true, bg: C_PR, m: 22, x: 312, y: 270 }] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum aflăm când se petrece acțiunea.', s: { obiecte: [], card: { titlu: '⭐ Când se petrece acțiunea?', randuri: ['Trecut: înainte de acum. Prezent: acum. Viitor: după.', 'Indiciile de timp ajută: ieri, acum, mâine.', 'Verbul singur arată timpul: am cântat, cânt, voi cânta.', 'Viitorul: voi merge sau o să merg.', 'Ca să schimbăm timpul, schimbăm verbul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne uităm la verb și la indiciile de timp: ieri, acum, mâine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ieri am fost la bazin. În ce timp este verbul?', null, 'trecut', ['prezent', 'viitor'], 'Indiciul ieri și verbul am fost arată ceva încheiat.'),
    e('Care cuvânt este un indiciu de viitor?', null, 'poimâine', ['alaltăieri', 'acum'], 'Poimâine este ziua de după mâine.'),
    e('O să plouă. În ce timp este verbul?', null, 'viitor', ['prezent', 'trecut'], 'O să plouă înseamnă la fel ca va ploua.'),
    e('Cum spui la viitor: Eu pictez un peisaj?', null, 'voi picta', ['am pictat', 'pictam'], 'Viitorul arată ce se va întâmpla: voi picta.'),
    e('Care propoziție arată ce se petrece acum?', null, 'Acum desenez.', ['Ieri am desenat.', 'Mâine voi desena.']),
    e('Ce cuvânt se potrivește? „___ vom merge la mare.”', 'Ce cuvânt se potrivește la începutul propoziției: vom merge la mare?', 'La vară', ['Ieri', 'Anul trecut'], 'Vom merge este la viitor, deci și indiciul trebuie să fie de viitor.'),
  ];
}
