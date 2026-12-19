// Limba și literatura română, clasa a IV-a: textul narativ – firul întâmplărilor: cele patru momente (la început, cum
// era totul; problema care schimbă totul; încercările personajelor; rezolvarea și finalul, ce s-a schimbat); fiecare
// întâmplare o aduce pe următoarea (proba firului: dacă scoatem o întâmplare importantă, firul se rupe); povestim pe
// scurt după fir (cine voia, dar, așa că, în final). Merge mai departe de cl3-textul-narativ și cl3-ordinea-intamplarilor.
// Text original: „Steagul clasei”, de Bipo. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-textul-narativ', titlu: 'Textul narativ: firul întâmplărilor', icon: '🧵', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-textul-narativ'] };
export const CAPITOLE = ['Pornim', 'Firul poveștii', 'Ce leagă întâmplările', 'Povestim pe scurt', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Steagul clasei', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Clasa a IV-a pregătea un steag verde pentru crosul de sâmbătă.'],
    ['r1', 'Vineri, Irina l-a luat acasă, ca să-i coasă o stea galbenă.'],
    ['r2', 'Pe drum s-a oprit în parc și l-a uitat pe o bancă.'],
    ['r3', 'Seara, s-a întors după el, dar banca era goală.'],
    ['r4', 'Irina și mama ei au lipit un anunț la poarta parcului.'],
    ['r5', 'A doua zi, paznicul parcului a sunat: găsise steagul!'],
    ['r6', 'La cros, steagul cu stea a fluturat în fruntea clasei.'],
  ], 80, { m: 16 }, 44),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const MARGELE = [
  { k: 'ata', e: '🧵', x: 312, y: 100, m: 90 },
  ...rand([['b1', '🔴', 'întâi'], ['b2', '🟡', 'apoi'], ['b3', '🟢', 'apoi'], ['b4', '🔵', 'la final']], 260, { m: 60 }),
];
const FIR = coloanaCuv([
  ['m1', '🏡 La început: cum era totul'],
  ['m2', '⚡ Problema: ceva schimbă totul'],
  ['m3', '🔍 Încercările personajelor'],
  ['m4', '🏁 Rezolvarea și finalul'],
], 80, { m: 22, bg: '#e0f2fe' }, 76);
const LANT = [
  ...coloanaCuv([
    ['l1', 'Irina uită steagul în parc.'],
    ['l2', 'Seara, banca e goală.'],
    ['l3', 'Irina și mama lipesc un anunț.'],
    ['l4', 'Paznicul sună: a găsit steagul.'],
  ], 50, { m: 20, bg: '#bbf7d0' }, 92),
  { k: 's1', e: '⬇️', x: 312, y: 96, m: 26 },
  { k: 's2', e: '⬇️', x: 312, y: 188, m: 26 },
  { k: 's3', e: '⬇️', x: 312, y: 280, m: 26 },
];
const SCURT = coloanaCuv([
  ['f1', 'Cine? Ce voia?'],
  ['f2', 'dar … (problema)'],
  ['f3', 'așa că … (încercările)'],
  ['f4', 'În final … (rezolvarea)'],
], 70, { m: 22, bg: '#fde68a' }, 78);
const SCURT_IRINA = coloanaCuv([
  ['f1', 'Irina voia să ducă steagul la cros,'],
  ['f2', 'dar l-a uitat pe o bancă în parc,'],
  ['f3', 'așa că a lipit un anunț împreună cu mama.'],
  ['f4', 'În final, paznicul a găsit steagul.'],
], 70, { m: 20, bg: '#bbf7d0' }, 78);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja că textul narativ povestește o întâmplare, cu personaje, loc și timp. Azi urmărim firul întâmplărilor: cum se leagă ele, de la început până la final.' },
  { c: 'C', poza: 'gandeste', t: 'Firul? Ca un fir de ață?' },
  { c: 'B', poza: 'arata', t: 'Chiar așa! Întâmplările unei povești sunt înșirate ca mărgelele pe o ață. Fiecare își are locul ei, iar dacă rupi ața, mărgelele se risipesc.', s: { obiecte: MARGELE } },
  { c: 'B', poza: 'arata', t: 'Ascultă povestea Steagul clasei. Clasa a patra pregătea un steag verde pentru crosul de sâmbătă. Vineri, Irina l-a luat acasă, ca să-i coasă o stea galbenă. Pe drum s-a oprit în parc și l-a uitat pe o bancă.', s: { obiecte: lumina(['r0', 'r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Seara, s-a întors după el, dar banca era goală. Irina și mama ei au lipit un anunț la poarta parcului. A doua zi, paznicul parcului a sunat: găsise steagul! La cros, steagul cu stea a fluturat în fruntea clasei.', s: { obiecte: lumina(['r3', 'r4', 'r5', 'r6']) } },
  { c: 'C', poza: 'bucuros', t: 'Noroc cu anunțul! Fără el, paznicul n-ar fi știut cui să dea steagul.' },

  // Firul poveștii
  { cap: 1, c: 'B', poza: 'arata', t: 'Aproape orice poveste urmează același fir, în patru momente. La început aflăm cum era totul. Apoi apare o problemă. Urmează încercările personajelor. La final vin rezolvarea și finalul.', s: { obiecte: FIR } },
  { c: 'B', poza: 'arata', t: 'La început, totul e liniștit. Clasa pregătește steagul, iar Irina îl ia acasă să-i coasă o stea. Aflăm cine, unde și când, adică tot ce ne trebuie ca să pornim.', s: { obiecte: lumina(['r0', 'r1']) } },
  { c: 'B', q: { text: 'Care este problema din poveste?', rostit: null, var: ['Irina uită steagul în parc', 'Irina coase o stea', 'clasa merge la cros'], corect: 'Irina uită steagul în parc', bine: 'Corect! Problema strică liniștea de la început. De aici pornește toată căutarea.', rau: 'Problema este întâmplarea care strică liniștea: Irina uită steagul pe o bancă în parc. De aici pornește tot.' }, s: { obiecte: lumina(['r2', 'r3']) } },
  { c: 'B', poza: 'arata', t: 'După problemă, personajele nu stau cu mâinile în sân. Irina se întoarce în parc, apoi lipește un anunț împreună cu mama. Acestea sunt încercările.', s: { obiecte: lumina(['r3', 'r4']) } },
  { c: 'B', q: { text: 'Irina și mama ei lipesc un anunț. Ce moment al firului este?', rostit: null, var: ['o încercare', 'începutul', 'finalul'], corect: 'o încercare', bine: 'Bravo! Lipind anunțul, Irina și mama încearcă să rezolve problema.', rau: 'Anunțul vine după problemă și înainte de rezolvare. Este o încercare de a găsi steagul.' }, s: { obiecte: lumina('r4') } },
  { c: 'B', q: { text: 'Cum se rezolvă problema?', rostit: null, var: ['paznicul găsește steagul', 'Irina coase alt steag', 'crosul se amână'], corect: 'paznicul găsește steagul', bine: 'Corect! Paznicul găsește steagul și o sună pe mama Irinei. Problema s-a rezolvat.', rau: 'Al șaselea rând spune că paznicul parcului a găsit steagul. Așa se rezolvă problema.' }, s: { obiecte: lumina('r5') } },
  { c: 'B', poza: 'arata', t: 'Acum compară finalul cu începutul. La început, steagul era simplu, verde. La final, are o stea și flutură în fruntea clasei. Finalul ne arată ce s-a schimbat.', s: { obiecte: lumina(['r0', 'r6']) } },

  // Ce leagă întâmplările
  { cap: 2, c: 'B', poza: 'arata', t: 'Întâmplările nu stau una lângă alta la întâmplare. Fiecare o aduce pe următoarea. Irina uită steagul, de aceea banca e goală seara. Nu-l găsește, așa că lipește un anunț.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Hai să facem proba firului. Scoatem anunțul din poveste. Ce se întâmplă? Paznicul găsește un steag, dar nu știe al cui e. Firul s-a rupt! Deci anunțul este o întâmplare importantă.', s: { obiecte: cu(LANT, 'l3', { tai: true, bg: '#fecdd3' }) } },
  { c: 'B', q: { text: 'De ce au lipit Irina și mama un anunț?', rostit: null, var: ['steagul nu mai era pe bancă', 'era ziua parcului', 'le plăceau anunțurile'], corect: 'steagul nu mai era pe bancă', bine: 'Bravo! Întâmplarea de dinainte a adus-o pe aceasta: banca era goală, așa că au lipit un anunț.', rau: 'Uită-te la întâmplarea de dinainte: seara, banca era goală. De aceea au lipit anunțul.' }, s: { obiecte: LANT } },

  // Povestim pe scurt
  { cap: 3, c: 'B', poza: 'arata', t: 'Când povestim pe scurt, păstrăm doar firul. Ne ajută patru întrebări: Cine ce voia? Dar ce s-a întâmplat? Așa că ce a făcut? Și cum s-a terminat, în final?', s: { obiecte: SCURT } },
  { c: 'B', poza: 'arata', t: 'Iată povestea noastră, pe scurt. Irina voia să ducă steagul la cros, dar l-a uitat pe o bancă în parc, așa că a lipit un anunț împreună cu mama. În final, paznicul a găsit steagul.', s: { obiecte: SCURT_IRINA } },
  { c: 'C', poza: 'gandeste', t: 'Toată povestea a încăput în două propoziții!' },
  { c: 'B', poza: 'bucuros', t: 'Da, pentru că am păstrat doar firul. Detaliile frumoase, ca steaua galbenă, rămân pentru povestirea pe larg.' },
  { c: 'B', q: { text: 'Puiul de vrabie voia să zboare, dar aripile lui erau încă slabe. Ce potrivim după „așa că”?', rostit: 'Puiul de vrabie voia să zboare, dar aripile lui erau încă slabe. Ce potrivim după așa că?', var: ['a exersat zilnic pe gard', 'avea penele gri', 'era vară'], corect: 'a exersat zilnic pe gard', bine: 'Bravo! După așa că vin încercările: puiul exersează ca să-și întărească aripile.', rau: 'După așa că spunem ce face personajul ca să rezolve problema: puiul a exersat zilnic pe gard.' }, s: { obiecte: [{ k: 'pui', e: '🐦', x: 312, y: 120, m: 100 }, { k: 'pw', w: 'Puiul voia să zboare, dar aripile erau slabe, așa că …', box: true, bg: '#fde68a', m: 18, x: 312, y: 270 }] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte firul întâmplărilor.', s: { obiecte: [], card: { titlu: '⭐ Firul întâmplărilor', randuri: ['La început aflăm cum era totul.', 'Apare o problemă care schimbă totul.', 'Personajele încearcă s-o rezolve.', 'La final: rezolvarea și ce s-a schimbat.', 'Fiecare întâmplare o aduce pe următoarea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Firul: la început, problema, încercările, rezolvarea și finalul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce apare după începutul liniștit al unei povești?', null, 'o problemă', ['finalul', 'titlul']),
    e('Ursulețul voia miere, dar stupul era sus, în vârful copacului. Ce moment al firului este partea cu stupul?', null, 'problema', ['începutul', 'finalul'], 'Stupul greu de ajuns strică planul ursulețului: este problema.'),
    e('Ce fac de obicei personajele după ce apare problema?', null, 'încearcă s-o rezolve', ['pleacă din poveste', 'nu mai fac nimic']),
    e('Ana și-a pierdut cheia, de aceea a așteptat la vecina ei. De ce a așteptat la vecină?', null, 'și-a pierdut cheia', ['îi era foame', 'era ziua vecinei'], 'Fiecare întâmplare o aduce pe următoarea.'),
    e('Cum recunoaștem o întâmplare importantă pentru fir?', null, 'fără ea, firul se rupe', ['e cea mai lungă', 'e scrisă prima'], 'Facem proba firului: o scoatem și vedem dacă povestea mai are sens.'),
    e('Ce păstrăm când povestim pe scurt?', null, 'firul întâmplărilor', ['toate detaliile', 'doar titlul'], 'Pe scurt: cine ce voia, dar, așa că, în final.'),
  ];
}
