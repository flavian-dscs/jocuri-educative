// Limba și literatura română, clasa a III-a (varianta Completă): numărul substantivului – definiția (arată dacă
// substantivul denumește o singură ființă, un singur lucru sau fenomen, sau mai multe); singular și plural, proba cu
// un, o / doi, două, mulți; terminațiile pluralului (-i, -e, -uri); schimbări de sunete în interior (masă – mese,
// floare – flori) și la sfârșit, înainte de i (brad – brazi, urs – urși, elefant – elefanți, poveste – povești);
// capcane: aceeași formă la singular și plural (ardei, pui, nume), substantive doar cu plural (ochelari, zori) sau
// doar cu singular (sete, curaj), scrierea cu doi și trei i (copii – copiii), potrivirea cuvintelor din jur la plural;
// aplicăm: trecem la plural o listă de cumpărături. Varianta De bază: cl3-numarul. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-numarul-complet', baza: 'cl3-numarul', titlu: 'Unul sau mai mulți: singular și plural', icon: '🔢', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-numarul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// perechi pe două coloane: singular (stânga) și plural (dreapta)
const perechi = (lista, titluri = ['singular', 'plural'], m = 26) => [
  { k: 'h1', w: titluri[0], m: 24, c: '#fde68a', x: 170, y: 45 },
  { k: 'h2', w: titluri[1], m: 24, c: '#fde68a', x: 454, y: 45 },
  ...lista.flatMap(([a, b], i) => [
    { k: `a${i}`, w: a, box: true, m, x: 170, y: 115 + i * 72 },
    { k: `s${i}`, w: '→', m: 30, c: '#fff', x: 312, y: 115 + i * 72 },
    { k: `b${i}`, w: b, box: true, bg: '#bfdbfe', m, x: 454, y: 115 + i * 72 },
  ]),
];
const DEFINITIE = [
  { k: 'def', w: 'Numărul arată: unul singur sau mai mulți?', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 50 },
  { k: 'n1', e: '☁️', x: 170, y: 160, m: 80 },
  { k: 'n2', e: '☁️☁️☁️', x: 454, y: 160, m: 70 },
  { k: 'n3', w: 'singular: un nor', box: true, m: 24, x: 170, y: 280 },
  { k: 'n4', w: 'plural: trei nori', box: true, bg: '#bfdbfe', m: 24, x: 454, y: 280 },
];
const PROBA = [
  { k: 'u', w: 'un, o → singular', box: true, bg: '#bbf7d0', m: 28, x: 312, y: 80 },
  { k: 'd', w: 'doi, două, mulți → plural', box: true, bg: '#bfdbfe', m: 28, x: 312, y: 180 },
  { k: 'ex', w: 'o frunză, două frunze', box: true, m: 26, x: 312, y: 300 },
];
// trei coloane, câte una pentru fiecare terminație
const TERMINATII = [
  ...['-i', '-e', '-uri'].map((w, i) => ({ k: `t${i}`, w, box: true, bg: '#fde68a', m: 32, x: 110 + i * 202, y: 55 })),
  ...[['nor → nori', 'ușă → uși'], ['frunză → frunze', 'caiet → caiete'], ['drum → drumuri', 'lucru → lucruri']].flatMap((col, i) =>
    col.map((w, j) => ({ k: `e${i}${j}`, w, box: true, m: 20, x: 110 + i * 202, y: 160 + j * 90 }))),
];
const INTERIOR = perechi([['masă', 'mese'], ['fată', 'fete'], ['floare', 'flori'], ['școală', 'școli']]);
const CONSOANE = [
  ...perechi([['brad', 'brazi'], ['urs', 'urși'], ['elefant', 'elefanți']]),
  { k: 'reg', w: 'd → z   s → ș   t → ț', box: true, bg: '#fde68a', m: 24, x: 312, y: 340 },
];
const INCEARCA = perechi([['student', '?'], ['poartă', '?'], ['cuib', '?']]);
const LISTA = (plural) => [
  { k: 'lt', w: plural ? '🛒 Lista, la plural' : '🛒 Lista mamei', m: 26, c: '#fde68a', x: 312, y: 40 },
  ...[['un pepene', 'doi pepeni'], ['o pâine', 'două pâini'], ['un ou', 'zece ouă'], ['o lămâie', 'trei lămâi']].map(([a, b], i) => ({ k: `l${i}`, w: plural ? b : a, box: true, bg: plural ? '#bfdbfe' : '#fff', m: 26, x: 312, y: 115 + i * 72, lumina: plural && (i === 2 || i === 3) })),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Ai învățat ce este substantivul. Azi aflăm pe larg cum ne arată el câte ființe sau lucruri sunt și cum scriem corect pluralul.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că spunem o carte, două cărți. Dar de ce se schimbă și a în ă?' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bună întrebare! Azi descoperim și asta. Uite, pe raft stă o carte, iar lângă ea, un teanc de cărți.', s: { obiecte: [{ k: 'n1', e: '📕', x: 170, y: 160, m: 110 }, { k: 'n2', e: '📚', x: 454, y: 160, m: 110 }, { k: 'n3', w: 'o carte', box: true, m: 26, x: 170, y: 300 }, { k: 'n4', w: 'trei cărți', box: true, bg: '#bfdbfe', m: 26, x: 454, y: 300 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată definiția. Numărul substantivului arată dacă el denumește o singură ființă, un singur lucru sau fenomen, ori mai multe. Când e unul singur, substantivul este la singular. Când sunt mai multe, este la plural.', s: { obiecte: DEFINITIE } },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm numărul, facem proba. Punem în față un sau o: dacă se potrivește, cuvântul e la singular. Dacă se potrivește doi, două sau mulți, e la plural. O frunză, două frunze.', s: { obiecte: PROBA } },
  { c: 'B', q: { text: 'Cuvântul „frunze” este la…', rostit: 'Cuvântul frunze este la singular sau la plural?', var: ['plural', 'singular'], corect: 'plural', bine: 'Bravo! Spunem două frunze, deci e la plural.', rau: 'Spunem două frunze, nu o frunze. Deci este la plural.' }, s: { obiecte: [{ k: 'em', e: '🍂🍂🍂', x: 312, y: 130, m: 90 }, { k: 'fr', w: 'frunze', box: true, m: 40, x: 312, y: 280 }] } },
  { c: 'B', poza: 'arata', t: 'Pluralul se formează mai ales prin schimbarea sfârșitului. Cele mai dese terminații sunt i, e și uri. Nor, nori. Frunză, frunze. Drum, drumuri.', s: { obiecte: TERMINATII } },
  { c: 'B', q: { text: 'Pluralul lui „lucru” este…', rostit: 'Care este pluralul cuvântului lucru?', var: ['lucruri', 'lucri', 'lucre'], corect: 'lucruri', bine: 'Corect! Un lucru, multe lucruri, cu terminația uri.', rau: 'Spunem: un lucru, multe lucruri. Terminația este uri.' }, s: { obiecte: TERMINATII } },
  { c: 'B', poza: 'arata', t: 'La unele cuvinte se schimbă și sunetele din interior. A devine e: masă, mese; fată, fete. Oa devine o: floare, flori; școală, școli.', s: { obiecte: INTERIOR } },
  { c: 'B', poza: 'arata', t: 'Se pot schimba și consoanele de la sfârșit, înainte de i. D devine z: brad, brazi. S devine ș: urs, urși. T devine ț: elefant, elefanți.', s: { obiecte: CONSOANE } },
  { c: 'B', q: { text: 'Pluralul lui „pod” este…', rostit: 'Care este pluralul cuvântului pod?', var: ['poduri', 'pozi', 'pode'], corect: 'poduri', bine: 'Bravo! Un pod, două poduri. Aici nu apare i, deci d rămâne d.', rau: 'Spunem: un pod, două poduri. D devine z doar înainte de i, ca la brad, brazi.' }, s: { obiecte: [{ k: 'em', e: '🌉', x: 312, y: 160, m: 130 }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu. Spune pluralul acestor cuvinte: student, poartă, cuib.', s: { obiecte: INCEARCA } },
  { c: 'C', poza: 'gandeste', t: 'Studenți, poarte și cuiburi.' },
  { c: 'B', poza: 'arata', t: 'Două din trei! Studenți și cuiburi sunt corecte. Dar spunem o poartă, două porți: oa devine o, iar t devine ț. Verifică mereu cu două în față: două porți.', s: { obiecte: perechi([['student', 'studenți'], ['poartă', 'porți'], ['cuib', 'cuiburi']]).map((o) => (o.k === 'b1' ? { ...o, lumina: true, bg: '#fde68a' } : o)) } },
  { c: 'B', q: { text: 'Pluralul lui „poveste” este…', rostit: 'Care este pluralul cuvântului poveste?', var: ['povești', 'povesti', 'povestii'], corect: 'povești', bine: 'Corect! St devine șt înainte de i: o poveste, două povești.', rau: 'Spunem: o poveste, două povești. St devine șt înainte de i.' }, s: { obiecte: [{ k: 'em', e: '📖', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Un ajutor: dacă nu știi sigur pluralul, spune cuvântul cu doi sau două în față și ascultă cum sună. Urechea te ajută, iar dicționarul îți dă răspunsul sigur.' },
  { c: 'B', q: { text: 'Bunica a pus pe masă două pâini și un borcan cu miere. Care substantiv este la plural?', rostit: null, var: ['pâini', 'borcan', 'masă'], corect: 'pâini', bine: 'Bravo! Două pâini: sunt mai multe, deci plural. Masă și borcan sunt la singular.', rau: 'Spunem două pâini, deci pâini e la plural. Masă și borcan denumesc câte un singur lucru.' }, s: { obiecte: [{ k: 'em', e: '🍞🍞🍯', x: 312, y: 160, m: 110 }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: unele substantive au aceeași formă la singular și la plural. Un ardei, doi ardei. Un pui, mulți pui. Un nume, două nume. Ne dăm seama după cuvântul din fața lor.', s: { obiecte: perechi([['un ardei', 'doi ardei'], ['un pui', 'mulți pui'], ['un nume', 'două nume']]) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: unele substantive au doar plural, ca ochelari, tăiței sau zori. Altele au doar singular, ca sete, foame sau curaj. Nu spunem un ochelar, ci o pereche de ochelari.', s: { obiecte: [{ k: 'dp', w: 'doar plural: ochelari, tăiței, zori', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 110 }, { k: 'ds', w: 'doar singular: sete, foame, curaj', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Care substantiv are doar singular?', rostit: null, var: ['curaj', 'ochi', 'pom'], corect: 'curaj', bine: 'Corect! Nu putem spune doi curaji. Curajul nu se numără.', rau: 'Spunem doi ochi, doi pomi, dar nu putem spune doi curaji. Curaj are doar singular.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: scrierea cu mai mulți i. Un copil, doi copii: la plural scriem doi i. Când vorbim despre copii anume, pe care îi știm, spunem copiii și scriem trei i: copiii din clasa mea.', s: { obiecte: [{ k: 'i1', w: 'un copil', box: true, m: 28, x: 312, y: 70 }, { k: 'i2', w: 'niște copii  (doi i)', box: true, bg: '#bfdbfe', m: 28, x: 312, y: 180 }, { k: 'i3', w: 'copiii din clasa mea  (trei i)', box: true, bg: '#fde68a', m: 28, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Niște copii se joacă în parc. Cum scriem cuvântul copii aici?', rostit: null, var: ['cu doi i', 'cu trei i', 'cu un i'], corect: 'cu doi i', bine: 'Bravo! Niște copii, oarecare: doi i.', rau: 'Niște copii înseamnă copii oarecare, nu anume. Se scrie cu doi i.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: când substantivul trece la plural, se schimbă și cuvintele din jurul lui. Băiatul harnic citește. Băieții harnici citesc.', s: { obiecte: perechi([['Băiatul', 'Băieții'], ['harnic', 'harnici'], ['citește.', 'citesc.']]) } },
  { c: 'B', q: { text: 'Trecem la plural: „Câinele mic latră.”', rostit: 'Cum spunem la plural propoziția: câinele mic latră?', var: ['Câinii mici latră.', 'Câinii mic latră.', 'Câinele mici latră.'], corect: 'Câinii mici latră.', bine: 'Perfect! Câinii mici latră: și mic a devenit mici.', rau: 'La plural spunem: Câinii mici latră. Se schimbă și câinele, și mic.' }, s: { obiecte: [{ k: 'em', e: '🐕🐕', x: 312, y: 160, m: 120 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La cumpărături! Mama a scris o listă cu câte un lucru din fiecare. Dar avem nevoie de mai multe. Hai să trecem lista la plural.', s: { obiecte: LISTA(false) } },
  { c: 'C', poza: 'bucuros', t: 'Doi pepeni, două pâini, zece ouă și trei lămâi!', s: { obiecte: LISTA(true) } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Ai observat? Ou devine ouă, cu o terminație specială. Iar lămâie pierde sfârșitul și devine lămâi.' },
  { c: 'B', q: { text: 'Mama mai scrie pe listă: cireșe. Care este singularul?', rostit: null, var: ['cireașă', 'cireșă', 'cireașe'], corect: 'cireașă', bine: 'Bravo! O cireașă, două cireșe: ea devine e, ca la seară, seri.', rau: 'Spunem o cireașă, două cireșe. La plural, ea devine e.' }, s: { obiecte: [{ k: 'em', e: '🍒', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Când scrii o listă, un bilet sau o compunere, verifică fiecare plural cu doi sau două în față. Așa scrii corect și te înțelege oricine.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte numărul substantivului.', s: { obiecte: [], card: { titlu: '⭐ Numărul substantivului', randuri: ['Singular: o singură ființă sau un singur lucru.', 'Plural: mai multe ființe sau lucruri.', 'Pluralul are de obicei i, e sau uri la sfârșit.', 'Se pot schimba și sunete: masă, mese; brad, brazi.', 'Unele au doar plural, altele doar singular.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Un, o: singular. Doi, două, mulți: plural.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  const pl = (s, corect, alte, ajutor) => e(`Pluralul lui „${s}” este…`, `Care este pluralul cuvântului ${s}?`, corect, alte, ajutor);
  return [
    // ușor
    { ...pl('pom', 'pomi', ['pome', 'pomuri']), nivel: 'baza' },
    b('„Mere” este la…', 'Cuvântul mere este la singular sau la plural?', 'plural', ['singular']),
    { ...pl('caiet', 'caiete', ['caieți', 'caieturi']), nivel: 'baza' },
    // mediu
    pl('urs', 'urși', ['ursi', 'ursuri'], 'Înainte de i, s devine ș.'),
    pl('seară', 'seri', ['seare', 'searăuri'], 'Ea și ă se schimbă la plural.'),
    e('Care substantiv are aceeași formă la singular și la plural?', null, 'ardei', ['brad', 'floare'], 'Spune-l cu un și cu doi în față.'),
    // de gândire
    e('Care substantiv are doar plural?', null, 'zori', ['ochi', 'nori'], 'Încearcă să spui cuvântul cu un în față.'),
    e('Trecem la plural: „Fluturele alb zboară.”', 'Cum spunem la plural propoziția: fluturele alb zboară?', 'Fluturii albi zboară.', ['Fluturii alb zboară.', 'Fluturele albi zboară.'], 'La plural se schimbă și cuvintele din jurul substantivului.'),
  ];
}
