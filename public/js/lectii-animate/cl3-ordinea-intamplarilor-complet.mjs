// Limba și literatura română, clasa a III-a (varianta Completă): ordinea întâmplărilor și planul simplu de idei –
// fragmentul (o parte din text care spune o singură întâmplare; începe de obicei cu alineat); ideea principală
// (o propoziție scurtă, cu cuvintele noastre: cine și ce face); planul simplu de idei; ordinea în timp și
// cuvintele care o arată (mai întâi, apoi, după trei zile, între timp, a doua zi); legătura cauză – efect
// (pentru că, de aceea); capcane: ideea prea lungă, detaliul luat drept idee, dialogul copiat, „între timp”;
// aplicăm: ordonăm ideile unei întâmplări amestecate și povestim după plan.
// Text original: „Bobul de fasole”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-ordinea-intamplarilor-complet', baza: 'cl3-ordinea-intamplarilor', titlu: 'Ordinea întâmplărilor și planul de idei', icon: '🥧', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-ordinea-intamplarilor'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// Cele patru fragmente ale textului, fiecare cu culoarea lui.
const CULORI = ['#bfdbfe', '#bbf7d0', '#fde68a', '#fbcfe8'];
const RANDURI = [
  ['r0', 'Luni, doamna învățătoare le-a dat elevilor câte un bob de fasole.', 0],
  ['r1', 'Tudor l-a pus într-un pahar cu vată udă, pe pervaz.', 0],
  ['r2', 'După trei zile, bobul a crăpat și a scos un colț alb.', 1],
  ['r3', 'Apoi, Tudor a plecat la bunici și a uitat de pahar.', 2],
  ['r4', 'Când s-a întors, vata era uscată, iar firul se ofilise.', 2],
  ['r5', 'Băiatul l-a udat imediat, iar a doua zi planta s-a îndreptat.', 3],
  ['r6', '– De acum, am grijă de tine în fiecare zi! a promis Tudor.', 3],
];
const TEXT = [
  { k: 'titlu', w: 'Bobul de fasole', x: 312, y: 34, m: 26, c: '#fde68a' },
  ...coloanaCuv(RANDURI.map(([k, w]) => [k, w]), 80, { m: 15 }, 44),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const FRAGMENTE = TEXT.map((o) => {
  const r = RANDURI.find(([k]) => k === o.k);
  return r ? { ...o, bg: CULORI[r[2]] } : o;
});
const fragment = (n) => FRAGMENTE.map((o) => {
  const r = RANDURI.find(([k]) => k === o.k);
  return r && r[2] === n ? { ...o, lumina: true } : o;
});
const IDEI = [
  ['i1', 'Tudor pune un bob de fasole la încolțit.'],
  ['i2', 'Bobul încolțește.'],
  ['i3', 'Tudor uită de plantă și ea se ofilește.'],
  ['i4', 'Băiatul salvează planta și promite să aibă grijă de ea.'],
];
const PLAN = [
  { k: 'tit', w: 'Planul simplu de idei', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 45 },
  ...coloanaCuv(IDEI.map(([k, w], i) => [k, `${i + 1}. ${w}`]), 120, { m: 17 }, 70).map((o, i) => ({ ...o, bg: CULORI[i] })),
];
const ideea = (w) => ({ k: 'id', w, box: true, bg: '#bbf7d0', m: 19, x: 312, y: 382 });
const GRESIT = [
  { k: 'g1', w: '✗ Luni, doamna învățătoare le-a dat elevilor câte un bob,', box: true, bg: '#fecaca', m: 17, x: 312, y: 90 },
  { k: 'g1b', w: 'iar Tudor l-a pus într-un pahar cu vată udă, pe pervaz.', box: true, bg: '#fecaca', m: 17, x: 312, y: 140 },
  { k: 'g2', w: '✓ Tudor pune un bob de fasole la încolțit.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 260 },
];
const DETALIU = [
  { k: 'g1', w: '✗ Paharul era pe pervaz.', box: true, bg: '#fecaca', m: 22, x: 312, y: 110 },
  { k: 'g2', w: '✓ Tudor pune un bob de fasole la încolțit.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 260 },
];
const INTRE = [
  { k: 'b1', e: '👵', l: 'Tudor e la bunici', m: 80, x: 170, y: 130 },
  { k: 'b2', e: '🥛', l: 'vata se usucă', m: 80, x: 454, y: 130 },
  { k: 'b3', w: 'între timp = în același timp', box: true, bg: '#fde68a', m: 24, x: 312, y: 290 },
  { k: 'b4', w: 'apoi = după aceea', box: true, bg: '#e0f2fe', m: 22, x: 312, y: 355 },
];
const AMESTEC = [
  { k: 'am', w: 'Concursul de desen: ideile s-au amestecat!', box: true, bg: '#fecaca', m: 22, x: 312, y: 45 },
  ...coloanaCuv([['c3', 'Trimitem desenul la concurs.'], ['c1', 'Aflăm de un concurs de desen.'], ['c4', 'Primim o diplomă.'], ['c2', 'Lucrăm la desen o săptămână.']], 125, { m: 22 }, 70),
];
const ORDONAT = [
  { k: 'am', w: 'Povestim după plan', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 45 },
  ...coloanaCuv([['c1', 'Mai întâi, aflăm de un concurs de desen.'], ['c2', 'Apoi lucrăm la desen o săptămână.'], ['c3', 'După aceea, trimitem desenul la concurs.'], ['c4', 'În cele din urmă, primim o diplomă.']], 125, { m: 20, bg: '#dcfce7' }, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Când povestești un film unui prieten, nu spui fiecare cuvânt. Spui ce este important, în ordine. Azi învățăm să facem asta cu orice text.' },
  { c: 'C', poza: 'gandeste', t: 'Adică spunem doar ce contează, pe scurt?' },
  { c: 'B', poza: 'arata', t: 'Exact! Ascultă întâmplarea Bobul de fasole. Luni, doamna învățătoare le-a dat elevilor câte un bob de fasole. Tudor l-a pus într-un pahar cu vată udă, pe pervaz. După trei zile, bobul a crăpat și a scos un colț alb.', s: { obiecte: lumina(['r0', 'r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Apoi, Tudor a plecat la bunici și a uitat de pahar. Când s-a întors, vata era uscată, iar firul se ofilise. Băiatul l-a udat imediat, iar a doua zi planta s-a îndreptat. De acum, am grijă de tine în fiecare zi! a promis Tudor.', s: { obiecte: lumina(['r3', 'r4', 'r5', 'r6']) } },
  { c: 'C', poza: 'bucuros', t: 'Noroc că Tudor s-a întors la timp! Planta a avut nevoie de apă.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Un text se împarte în fragmente. Un fragment este o parte din text care spune o singură întâmplare. În cărți, un fragment nou începe de obicei cu alineat: rândul pornește puțin mai la dreapta.', s: { obiecte: FRAGMENTE } },
  { c: 'B', poza: 'arata', t: 'Textul nostru are patru fragmente. Le-am colorat diferit. În primul, Tudor primește bobul și îl pune în pahar. În al doilea, bobul încolțește.', s: { obiecte: fragment(0) } },
  { c: 'B', poza: 'arata', t: 'Pentru fiecare fragment găsim ideea principală. Ea este o propoziție scurtă care spune ce este cel mai important. Ne întrebăm: despre cine este vorba și ce face?', s: { obiecte: fragment(0) } },
  { c: 'B', poza: 'arata', t: 'Ideea primului fragment: Tudor pune un bob de fasole la încolțit. Nu mai spunem că era luni, nici că vata era udă. Acestea sunt detalii.', s: { obiecte: [...fragment(0), ideea('Tudor pune un bob de fasole la încolțit.')] } },
  { c: 'B', q: { text: 'Care este ideea principală a fragmentului al doilea?', rostit: null, var: ['Bobul încolțește.', 'Au trecut trei zile.', 'Colțul este alb.'], corect: 'Bobul încolțește.', bine: 'Bravo! Cele trei zile și culoarea albă sunt detalii. Important este că bobul a încolțit.', rau: 'Trei zile și colțul alb sunt detalii. Ce s-a întâmplat important? Bobul încolțește.' }, s: { obiecte: fragment(1) } },
  { c: 'B', poza: 'arata', t: 'Ideile principale, scrise în ordine, una sub alta, formează planul simplu de idei. Ordinea ideilor este ordinea întâmplărilor din text.', s: { obiecte: cu(PLAN, ['i3', 'i4'], { w: '...' }) } },
  { c: 'B', poza: 'arata', t: 'Ordinea în timp o arată niște cuvinte ajutătoare: după trei zile, apoi, când s-a întors, a doua zi. Ele ne spun cum curge timpul în poveste.', s: { obiecte: lumina(['r2', 'r3', 'r4', 'r5']) } },
  { c: 'B', poza: 'arata', t: 'Întâmplările se și leagă una de alta. Pentru că Tudor a plecat și nu a udat vata, firul s-a ofilit. De aceea, când s-a întors, l-a udat imediat. Una o aduce pe cealaltă.', s: { obiecte: lumina(['r3', 'r4', 'r5']) } },
  { c: 'B', q: { text: 'De ce s-a ofilit firul de fasole?', rostit: null, var: ['vata s-a uscat', 'era prea frig', 'l-a rupt cineva'], corect: 'vata s-a uscat', bine: 'Corect! Tudor a plecat, nimeni nu a udat vata, iar planta a rămas fără apă.', rau: 'Textul spune: vata era uscată. Fără apă, firul s-a ofilit. O întâmplare a adus-o pe cealaltă.' }, s: { obiecte: lumina('r4') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu ideea fragmentului al treilea. Spune-o pe scurt.', s: { obiecte: fragment(2) } },
  { c: 'C', poza: 'gandeste', t: 'Când s-a întors de la bunici, Tudor a văzut că vata era uscată și că firul se ofilise.' },
  { c: 'B', poza: 'arata', t: 'Ai spus ce s-a întâmplat, dar e prea lung: aproape tot fragmentul. Ideea principală este mai scurtă: Tudor uită de plantă și ea se ofilește.', s: { obiecte: [...fragment(2), ideea('Tudor uită de plantă și ea se ofilește.')] } },
  { c: 'B', poza: 'arata', t: 'Ultimul fragment are și vorbele lui Tudor. În plan nu copiem dialogul. Spunem cu cuvintele noastre ce a făcut și ce a promis.', s: { obiecte: fragment(3) } },
  { c: 'B', q: { text: 'Care idee se potrivește ultimului fragment?', rostit: null, var: ['Tudor salvează planta.', 'Tudor pleacă la bunici.', 'Bobul încolțește.'], corect: 'Tudor salvează planta.', bine: 'Bravo! Tudor udă planta și o salvează. Apoi promite să aibă grijă de ea.', rau: 'În ultimul fragment, Tudor udă planta și ea se îndreaptă. Ideea: Tudor salvează planta.' }, s: { obiecte: fragment(3) } },
  { c: 'B', poza: 'bucuros', t: 'Iată planul simplu de idei, întreg. Patru propoziții scurte, și știm toată întâmplarea!', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'Ce idee vine imediat după: Bobul încolțește?', rostit: null, var: ['Tudor uită de plantă.', 'Tudor salvează planta.', 'Tudor pune bobul.'], corect: 'Tudor uită de plantă.', bine: 'Corect! După ce bobul încolțește, Tudor pleacă la bunici și uită de el.', rau: 'Urmărește planul: bobul încolțește, apoi Tudor pleacă și uită de plantă.' }, s: { obiecte: cu(PLAN, 'i2', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ideea prea lungă. Dacă scrii toate rândurile fragmentului, nu ai făcut o idee, ci ai copiat textul.', s: { obiecte: GRESIT } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: detaliul luat drept idee. Paharul era pe pervaz este adevărat, dar nu este cel mai important lucru din fragment.', s: { obiecte: DETALIU } },
  { c: 'B', q: { text: 'Care este o idee principală, nu un detaliu?', rostit: null, var: ['Bobul încolțește.', 'Paharul era pe pervaz.', 'Colțul era alb.'], corect: 'Bobul încolțește.', bine: 'Bravo! Fără încolțire, nu ar exista povestea. Pervazul și culoarea sunt detalii.', rau: 'Pervazul și colțul alb sunt detalii. Faptul important este că bobul încolțește.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: între timp nu înseamnă apoi. Apoi înseamnă după aceea. Între timp înseamnă în același timp. Tudor era la bunici. Între timp, vata se usca pe pervaz.', s: { obiecte: INTRE } },
  { c: 'B', q: { text: 'Tudor era la bunici. Între timp, vata se usca. Când se usca vata?', rostit: null, var: ['cât Tudor era plecat', 'după ce s-a întors', 'înainte de luni'], corect: 'cât Tudor era plecat', bine: 'Perfect! Între timp arată două lucruri petrecute în același timp.', rau: 'Între timp înseamnă în același timp: vata se usca cât Tudor era la bunici.' }, s: { obiecte: cu(INTRE, 'b3', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Planul ne ajută să povestim. Iată o întâmplare din viața de școală, Concursul de desen. Ideile s-au amestecat. Le punem în ordine?', s: { obiecte: AMESTEC } },
  { c: 'B', q: { text: 'Care idee vine prima?', rostit: null, var: ['Aflăm de concurs.', 'Trimitem desenul.', 'Primim o diplomă.'], corect: 'Aflăm de concurs.', bine: 'Bravo! Nu putem lucra la desen până nu aflăm de concurs.', rau: 'Mai întâi trebuie să aflăm de concurs. Abia apoi lucrăm la desen și îl trimitem.' }, s: { obiecte: cu(AMESTEC, 'c1', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Știu ordinea! Aflăm de concurs, lucrăm la desen, îl trimitem, iar la sfârșit primim diploma.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum povestim după plan, cu cuvintele noastre, și legăm ideile cu mai întâi, apoi, după aceea, în cele din urmă.', s: { obiecte: ORDONAT } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum facem planul simplu de idei.', s: { obiecte: [], card: { titlu: '⭐ Planul simplu de idei', randuri: ['Împărțim textul în fragmente.', 'Ideea principală spune pe scurt cine și ce face.', 'Fără detalii și fără dialog copiat.', 'Ideile, în ordine, formează planul simplu.', 'O întâmplare o aduce pe alta: pentru că, de aceea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ideea principală spune pe scurt ce este cel mai important dintr-un fragment.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește o parte din text care spune o singură întâmplare?', null, 'fragment', ['titlu', 'autor']),
    b('Ce formează ideile principale scrise în ordine?', null, 'planul de idei', ['un dialog', 'o poezie']),
    b('Ce cuvinte arată sfârșitul unei întâmplări?', null, 'în cele din urmă', ['mai întâi', 'între timp']),
    // mediu
    e('Care este o idee principală bine scrisă?', null, 'Ana găsește un cățel.', ['Era marți seara.', 'Cățelul avea botul negru.'], 'Ideea principală spune cine și ce face, fără detalii.'),
    e('Ce înseamnă între timp?', null, 'în același timp', ['după aceea', 'la început'], 'Între timp arată două lucruri petrecute deodată.'),
    e('Pentru că a uitat umbrela, Mara s-a udat. De ce s-a udat Mara?', null, 'a uitat umbrela', ['s-a jucat cu apa', 'a căzut în lac'], 'Cuvintele pentru că ne arată de ce s-a întâmplat ceva.'),
    // de gândire
    e('Ce facem cu vorbele personajelor când scriem planul?', null, 'le spunem pe scurt', ['le copiem întocmai', 'le scriem primele'], 'În plan nu copiem dialogul. Spunem cu cuvintele noastre.'),
    e('Ideile sunt amestecate: Ajunge la bunici. Își face bagajul. Călătorește cu trenul. Care idee vine a doua?', null, 'Călătorește cu trenul.', ['Ajunge la bunici.', 'Își face bagajul.'], 'Mai întâi își face bagajul, apoi călătorește, la sfârșit ajunge.'),
  ];
}
