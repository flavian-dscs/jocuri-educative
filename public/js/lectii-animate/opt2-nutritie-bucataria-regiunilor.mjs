// Educație nutrițională (opțional), clasa a II-a: Mâncăruri tradiționale din regiunile României. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-nutritie-bucataria-regiunilor', titlu: 'Mâncăruri tradiționale din regiunile României', icon: '🗺️', clasa: 2, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-educatie-nutritionala-bucataria-regiunilor'] };
export const CAPITOLE = ['Pornim', 'Transilvania', 'Moldova', 'Dobrogea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const HARTA = [
  et('trans', '⛰️ Transilvania', 250, 150, '#bbf7d0', 26),
  et('mold', '🥧 Moldova', 480, 80, '#fde68a', 26),
  et('dobr', '🐟 Dobrogea', 500, 270, '#bfdbfe', 26),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi călătorim prin România și descoperim mâncăruri tradiționale din mai multe regiuni.', s: { obiecte: HARTA } },
  { c: 'C', poza: 'gandeste', t: 'Adică în fiecare regiune se mănâncă altceva?' },
  { c: 'B', poza: 'arata', t: 'Da! Oamenii au gătit mereu din ce creștea și trăia lângă ei. Așa s-au născut mâncărurile tradiționale ale fiecărei regiuni.', s: { obiecte: rand([['munte', '⛰️', 'munte'], ['camp', '🌾', 'câmpie'], ['mare', '🌊', 'mare']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Transilvania este o regiune cu munți și dealuri, în mijlocul țării.', s: { obiecte: cu(HARTA, 'trans', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aici sunt cunoscute tocănițele: mâncăruri cu carne și legume, gătite încet, cu sos gros.', s: { obiecte: [{ k: 'tocanita', e: '🍲', l: 'tocăniță', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Tot aici se fac jumările: bucățele mici de slănină, prăjite până devin crocante. Sunt foarte grase, așa că se mănâncă rar și puțin.', s: { obiecte: [{ k: 'jumari', e: '🥓', l: 'jumări', x: 230, y: 150, m: 100 }, et('rar', 'rar și puțin', 430, 150, '#fecdd3')] } },
  { c: 'B', q: { text: 'Ce mâncare tradițională este cunoscută în Transilvania?', var: ['tocănița', 'plăcinta poale-n brâu', 'ciorba de pește din Deltă'], corect: 'tocănița', bine: 'Corect! Tocănițele și jumările sunt cunoscute în Transilvania.', rau: 'În Transilvania sunt cunoscute tocănițele și jumările.' }, s: { obiecte: HARTA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Moldova se află în nord-estul țării. Este cunoscută pentru plăcintele ei gustoase.', s: { obiecte: cu(HARTA, 'mold', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cea mai cunoscută este plăcinta poale-n brâu, cu brânză dulce. Colțurile aluatului se împăturesc spre mijloc.', s: { obiecte: [{ k: 'placinta', e: '🥧', l: 'poale-n brâu', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar ce înseamnă poale-n brâu?' },
  { c: 'B', poza: 'arata', t: 'Poalele sunt partea de jos a unei fuste sau a unei cămăși lungi, iar brâul e cingătoarea de la mijloc. Plăcinta seamănă cu niște poale ridicate și prinse în brâu.', s: { obiecte: [{ k: 'fusta', e: '👗', l: 'poale', x: 200, y: 150, m: 100 }, { k: 'placinta', e: '🥧', l: 'plăcinta', x: 424, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Din ce regiune vine plăcinta poale-n brâu?', var: ['din Moldova', 'din Dobrogea', 'din Transilvania'], corect: 'din Moldova', bine: 'Bravo! Moldova e renumită pentru plăcintele ei.', rau: 'Plăcinta poale-n brâu este din Moldova.' }, s: { obiecte: HARTA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Dobrogea se află între Dunăre și Marea Neagră. Tot aici este și Delta Dunării.', s: { obiecte: cu(HARTA, 'dobr', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru că apa e aproape, aici se mănâncă mult pește: ciorbă de pește, pește la grătar sau saramură de pește.', s: { obiecte: rand([['ciorba', '🍲', 'ciorbă de pește'], ['gratar', '🐟', 'pește la grătar']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'În Dobrogea au trăit împreună oameni din multe popoare. De aceea, mâncarea are influențe balcanice, cum sunt plăcintele din foi subțiri, umplute cu brânză sau cu carne.', s: { obiecte: [{ k: 'foi', e: '🥟', l: 'plăcinte din foi subțiri', x: 312, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'De ce se mănâncă mult pește în Dobrogea?', var: ['pentru că e aproape de mare și de Dunăre', 'pentru că acolo nu cresc legume', 'pentru că peștele vine de la munte'], corect: 'pentru că e aproape de mare și de Dunăre', bine: 'Corect! Marea și Delta dau mult pește.', rau: 'Dobrogea e între Dunăre și Marea Neagră, de aceea se mănâncă mult pește.' }, s: { obiecte: HARTA } },
  { c: 'B', poza: 'arata', t: 'Fiecare regiune are comorile ei. Când călătorim, e frumos să gustăm mâncarea locului.', s: { obiecte: HARTA } },
  { c: 'B', q: { text: 'Ce sunt jumările?', var: ['bucățele de slănină prăjite', 'o plăcintă cu brânză', 'o salată de fructe'], corect: 'bucățele de slănină prăjite', bine: 'Bravo! Sunt crocante, dar foarte grase, așa că le mâncăm rar.', rau: 'Jumările sunt bucățele de slănină prăjite, din Transilvania.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: întreabă-ți bunicii sau părinții ce mâncare tradițională se face în zona voastră. Află cum se numește și desenează-o.', s: { obiecte: [{ k: 'bunica', e: '👵', x: 230, y: 150, m: 110 }, { k: 'desen', e: '🖍️', x: 420, y: 150, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Bunica mea face plăcintă cu dovleac. Pe ea o desenez!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Gusturile României', randuri: ['Transilvania: tocănițe, jumări', 'Moldova: plăcinta poale-n brâu', 'Dobrogea: pește, influențe balcanice', 'Fiecare regiune are mâncarea ei'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Transilvania: tocănițe, jumări. Moldova: plăcinte poale-n brâu. Dobrogea: pește.' });
  return [
    e('⛰️ Tocănițele sunt cunoscute mai ales în...', 'Transilvania', ['Dobrogea', 'Delta Dunării']),
    e('🥧 Plăcinta poale-n brâu este din...', 'Moldova', ['Transilvania', 'Dobrogea']),
    e('🐟 În Dobrogea se mănâncă mult...', 'pește', ['ciocolată', 'înghețată']),
    e('Dobrogea se află lângă...', 'Marea Neagră', ['munții înalți', 'Polul Nord']),
    e('Jumările sunt foarte...', 'grase', ['dulci', 'reci']),
    e('Plăcinta poale-n brâu are în ea...', 'brânză dulce', ['pește', 'jumări']),
    e('O tocăniță se face din carne și...', 'legume', ['bomboane', 'gem']),
    e('Mâncarea din Dobrogea are influențe...', 'balcanice', ['polare', 'de pe Lună']),
    e('Mâncărurile tradiționale s-au gătit din ce...', 'creștea aproape', ['venea de pe altă planetă', 'era în cutii']),
  ];
}
