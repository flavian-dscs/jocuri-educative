// Limba și literatura română, clasa a III-a: cererea simplă (directă) și cererea politicoasă – scara politeții
// (te rog, poți să…?, ai putea…?, aș dori), tonul și privirea, cererea potrivită persoanei, cererea clară
// (ce vreau și de ce), cum răspundem la o cerere (acceptăm, refuzăm politicos, mulțumim). Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-cererea', titlu: 'Cererea simplă și cererea politicoasă', icon: '🙏', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-cererea-politicoasa'] };
export const CAPITOLE = ['Pornim', 'Simplă sau politicoasă', 'Scara politeții', 'Cui îi cerem', 'Regula'];

// două coloane: cererea simplă (stânga) și cererea politicoasă (dreapta)
const DOUA = [
  { k: 'h1', w: 'Cererea simplă', m: 24, c: '#fde68a', x: 160, y: 50 },
  { k: 'h2', w: 'Cererea politicoasă', m: 24, c: '#fde68a', x: 450, y: 50 },
  { k: 'a1', w: 'Închide ușa!', box: true, m: 22, x: 160, y: 140 },
  { k: 'b1', w: 'Te rog, închide ușa!', box: true, bg: '#bbf7d0', m: 20, x: 450, y: 140 },
  { k: 'a2', w: 'Dă-mi o foaie!', box: true, m: 22, x: 160, y: 240 },
  { k: 'b2', w: 'Îmi dai o foaie, te rog?', box: true, bg: '#bbf7d0', m: 20, x: 450, y: 240 },
];
// scara politeții: de jos (cererea simplă) în sus (cea mai politicoasă)
const SCARA = [
  { k: 'sc', e: '🪜', x: 60, y: 210, m: 90 },
  ...[['s1', 'Dă-mi caietul!'], ['s2', 'Dă-mi caietul, te rog!'], ['s3', 'Poți să-mi dai caietul?'], ['s4', 'Ai putea să-mi dai caietul, te rog?']]
    .map(([k, w], i) => ({ k, w, box: true, m: 20, bg: ['#fecaca', '#fde68a', '#bfdbfe', '#bbf7d0'][i], x: 260 + i * 25, y: 340 - i * 85 })),
];
const scena = (e, w, m = 22) => [{ k: 'em', e, x: 312, y: 130, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 290 }];
const PERSOANE = [
  { k: 'p1', e: '🧒', l: 'colegul', x: 160, y: 100, m: 80 },
  { k: 'p2', e: '👩‍🏫', l: 'bibliotecara', x: 464, y: 100, m: 80 },
  ...coloanaCuv([['f1', 'Îmi împrumuți radiera, te rog?']], 250, { m: 18, x: 160 }),
  ...coloanaCuv([['f2', 'Ați putea să-mi recomandați o carte?']], 250, { m: 18, x: 464 }),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi de mult cuvintele te rog și vă rog. Azi aflăm că aceeași dorință se poate cere în mai multe feluri și alegem felul cel mai potrivit.' },
  { c: 'C', poza: 'gandeste', t: 'Dar nu e de ajuns să spun te rog la sfârșit?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uneori e de ajuns, alteori nu. Cererea simplă spune direct ce vrem: Închide ușa! Dă-mi o foaie! E scurtă, dar poate suna ca o poruncă.', s: { obiecte: cu(DOUA, ['a1', 'a2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cererea politicoasă cere același lucru, dar cu respect. Adaugă te rog sau se transformă într-o întrebare: Îmi dai o foaie, te rog? Celălalt simte că îl rugăm, nu că îi poruncim.', s: { obiecte: cu(DOUA, ['b1', 'b2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care cerere este politicoasă?', var: ['Poți să mă ajuți?', 'Ajută-mă repede!', 'Hai, mișcă-te!'], corect: 'Poți să mă ajuți?', bine: 'Bravo! O întrebare blândă sună ca o rugăminte.', rau: 'Ajută-mă repede sună ca o poruncă. Politicos întrebăm: Poți să mă ajuți?' }, s: { obiecte: DOUA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Privește scara politeții. Jos e cererea simplă. Cu fiecare treaptă, cererea devine mai blândă. Sus de tot stă: Ai putea să-mi dai caietul, te rog?', s: { obiecte: SCARA } },
  { c: 'B', poza: 'arata', t: 'Pe treptele de sus găsim cuvintele cele mai politicoase: ați putea, aș dori, ați fi amabil să. Le folosim cu adulții, cu persoanele pe care nu le cunoaștem, la magazin sau la bibliotecă.', s: { obiecte: [...cu(SCARA, 's4', { lumina: true })] } },
  { c: 'B', q: { text: '„… să-mi arătați drumul spre gară, vă rog?”', rostit: 'Ce cuvinte încep politicos cererea: ceva, să-mi arătați drumul spre gară, vă rog?', var: ['Ați putea', 'Arată-mi', 'Hai'], corect: 'Ați putea', bine: 'Corect! Ați putea să-mi arătați drumul? Așa întrebăm un adult necunoscut.', rau: 'Unui adult necunoscut îi spunem: Ați putea să-mi arătați drumul spre gară, vă rog?' }, s: { obiecte: scena('🚉', 'Ați putea să-mi arătați drumul?') } },
  { c: 'B', poza: 'arata', t: 'Și tonul contează. Aceleași cuvinte, spuse răstit și fără să privim persoana, nu mai sună politicos. Vorbim calm, ne uităm la cel rugat și zâmbim.', s: { obiecte: scena('🙂👀', 'calm, cu privirea, cu zâmbet') } },
  { c: 'C', poza: 'bucuros', t: 'Deci și fața și vocea mea vorbesc odată cu cuvintele!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cererea se potrivește cu persoana. Colegului îi spunem: Îmi împrumuți radiera, te rog? Doamnei bibliotecare îi spunem: Ați putea să-mi recomandați o carte?', s: { obiecte: PERSOANE } },
  { c: 'B', q: { text: 'Îi ceri vânzătoarei o pâine. Ce spui?', var: ['Aș dori o pâine, vă rog.', 'Dă-mi o pâine!', 'Vreau pâine.'], corect: 'Aș dori o pâine, vă rog.', bine: 'Perfect! Aș dori și vă rog arată respect.', rau: 'Unui adult îi cerem politicos: Aș dori o pâine, vă rog.' }, s: { obiecte: scena('🥖', 'La brutărie') } },
  { c: 'B', poza: 'arata', t: 'O cerere bună este și clară. Spunem exact ce dorim și, dacă e nevoie, de ce: Doamnă învățătoare, vă rog să-mi dați voie să plec mai devreme, pentru că merg la dentist.', s: { obiecte: scena('🦷', 'Vă rog să-mi dați voie…, pentru că…', 20) } },
  { c: 'B', q: { text: 'Care cerere este mai clară?', var: ['Îmi dai creionul roșu, te rog?', 'Dă-mi chestia aia, te rog.'], corect: 'Îmi dai creionul roșu, te rog?', bine: 'Bravo! Colegul știe exact ce să-ți dea.', rau: 'Chestia aia nu spune nimic. Cerem clar: Îmi dai creionul roșu, te rog?' }, s: { obiecte: [{ k: 'em', e: '🖍️', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Și cum răspundem la o cerere? Dacă putem, acceptăm cu plăcere: Sigur, poftim! Dacă nu putem, refuzăm politicos și spunem de ce: Îmi pare rău, acum am nevoie de ea.', s: { obiecte: randCuv([['r1', 'Sigur, poftim!'], ['r2', 'Îmi pare rău, acum nu pot.']], 200, { m: 22 }) } },
  { c: 'C', poza: 'bucuros', t: 'Și când primesc ce am cerut, spun: Mulțumesc frumos! Iar celălalt îmi răspunde: Cu plăcere!', s: { obiecte: randCuv([['r1', 'Mulțumesc frumos!'], ['r2', 'Cu plăcere!']], 200, { m: 26, bg: '#bbf7d0' }) } },
  { c: 'B', q: { text: 'Colegul îți spune: Mulțumesc pentru radieră! Ce răspunzi?', var: ['Cu plăcere!', 'Bine că știi.', 'Și ce?'], corect: 'Cu plăcere!', bine: 'Bravo! Cu plăcere încheie frumos o cerere.', rau: 'La mulțumesc răspundem: Cu plăcere!' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum cerem politicos.', s: { obiecte: [], card: { titlu: '⭐ Cererea politicoasă', randuri: ['Cererea simplă: Dă-mi! Cea politicoasă: Îmi dai, te rog?', 'Adulților: Ați putea…? Aș dori…, vă rog.', 'Cerem clar, calm, cu zâmbet, și mulțumim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cererea politicoasă roagă, nu poruncește: te rog, vă rog, ați putea, aș dori.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care cerere este politicoasă?', null, 'Îmi dai apa, te rog?', ['Dă-mi apa!', 'Apa, repede!']),
    e('Ce cerere e cea mai politicoasă?', null, 'Ați putea să mă ajutați?', ['Ajutați-mă!', 'Hai, ajutați!']),
    e('Ceri o carte la bibliotecă. Ce spui?', null, 'Aș dori această carte.', ['Dați-mi cartea!', 'Vreau cartea.']),
    e('Care cerere este clară?', null, 'Îmi dai rigla, te rog?', ['Dă-mi aia, te rog.', 'Dă-mi ceva.'], 'Spunem exact ce dorim.'),
    e('Cum refuzi politicos o cerere?', null, 'Îmi pare rău, nu pot.', ['Nu și gata!', 'Lasă-mă!']),
    e('Ce spui după ce primești ce ai cerut?', null, 'Mulțumesc frumos!', ['Era și timpul!', 'Nimic.'], 'După ce primim, mulțumim.'),
  ];
}
