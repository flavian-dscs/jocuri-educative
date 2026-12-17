// Comunicare în limba română, clasa I: dialoguri pe stradă (semafor, trecere, cerem ajutor când ne-am
// rătăcit), în natură (nu rupem, nu aruncăm) și despre igiena personală (mâini, haine, strănutul). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-dialog-strada-igiena', titlu: 'Dialog: pe stradă, în natură și despre igienă', icon: '🚸', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-dialog-strada-igiena'] };
export const CAPITOLE = ['Pornim', 'Pe stradă', 'În natură', 'Igiena', 'Regula'];

const scena = (e, w, m = 28) => [{ k: 'em', e, x: 312, y: 130, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 280 }];
const doi = (e1, e2, w, m = 26) => [{ k: 'em', e: e1, x: 200, y: 140, m: 100 }, { k: 'e2', e: e2, x: 424, y: 140, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 290 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ieșim la plimbare: purtăm dialoguri pe stradă, în natură și vorbim despre igienă.' },
  { c: 'C', poza: 'bucuros', t: 'Ce bine, îmi plac plimbările!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe stradă mergem mereu cu un adult. Ascultă un dialog. Copilul întreabă: De ce ne oprim? Tata răspunde: Pentru că semaforul e roșu.', s: { obiecte: doi('🚦', '👨🧒', 'De ce ne oprim?') } },
  { c: 'C', poza: 'gandeste', t: 'Și unde traversăm strada?' },
  { c: 'B', poza: 'arata', t: 'Doar pe trecerea de pietoni, când semaforul pentru pietoni e verde. Ne uităm întâi în stânga, apoi în dreapta.', s: { obiecte: doi('🚸', '🟢', 'Traversăm pe trecere, la verde.') } },
  { c: 'B', q: { text: 'Semaforul pentru pietoni e roșu. Ce faci?', var: ['aștept', 'traversez în fugă', 'mă joc pe stradă'], corect: 'aștept', bine: 'Bravo! La roșu așteptăm pe trotuar.', rau: 'La roșu așteptăm pe trotuar, până se face verde.' }, s: { obiecte: [{ k: 'em', e: '🚦', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă ne-am rătăcit de părinți, cerem ajutor unui polițist sau unei vânzătoare dintr-un magazin: Vă rog, m-am pierdut de mama. Mă puteți ajuta?', s: { obiecte: doi('👮', '🏪', 'Vă rog, mă puteți ajuta?') } },
  { c: 'B', q: { text: 'Te-ai pierdut de părinți în parc. Cui ceri ajutor?', var: ['unui polițist', 'unui câine', 'nimănui'], corect: 'unui polițist', bine: 'Corect! Polițistul ne ajută să ne găsim părinții.', rau: 'Cerem ajutor unui polițist sau unei vânzătoare dintr-un magazin.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În natură vorbim despre ce vedem și cum o păstrăm curată. Copilul: Mamă, pot să rup o floare? Mama: Mai bine o fotografiem, ca s-o vadă și alții.', s: { obiecte: doi('🌷', '📷', 'Nu rupem florile.') } },
  { c: 'C', poza: 'bucuros', t: 'Am pus ambalajul de la biscuiți în rucsac, până găsim un coș de gunoi!', s: { obiecte: doi('🎒', '🗑️', 'Gunoiul merge la coș.') } },
  { c: 'B', q: { text: 'Colegul vrea să arunce sticla în iarbă. Ce îi spui?', var: ['Pune-o la coș!', 'Arunc-o mai departe!', 'Nu-mi pasă.'], corect: 'Pune-o la coș!', bine: 'Bravo! Natura rămâne curată.', rau: 'Îi spunem prietenos: Pune-o la coș! Natura trebuie păstrată curată.' }, s: { obiecte: [{ k: 'em', e: '🌳', x: 312, y: 160, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când ajungem acasă, ne spălăm pe mâini, mai ales după ce am mângâiat animale sau ne-am jucat cu pământ. Hainele murdare merg la spălat.', s: { obiecte: doi('🧼', '👕', 'Mâini curate, haine curate.') } },
  { c: 'B', poza: 'arata', t: 'Când strănutăm sau tușim, ne acoperim gura cu un șervețel sau cu cotul. Celălalt ne spune: Sănătate! Noi răspundem: Mulțumesc!', s: { obiecte: doi('🤧', '💪', 'Sănătate! – Mulțumesc!') } },
  { c: 'B', q: { text: 'Colegul a strănutat. Ce îi spui?', var: ['Sănătate!', 'Poftă bună!', 'Noapte bună!'], corect: 'Sănătate!', bine: 'Corect! Iar el îți răspunde: Mulțumesc!', rau: 'Când cineva strănută, îi spunem: Sănătate!' } },
  { c: 'B', q: { text: 'Cu ce ne acoperim gura când strănutăm?', var: ['cu cotul', 'cu nimic', 'cu mâna colegului'], corect: 'cu cotul', bine: 'Bravo! Cu cotul sau cu un șervețel.', rau: 'Ne acoperim gura cu un șervețel sau cu cotul, ca să nu împrăștiem microbii.' }, s: { obiecte: [{ k: 'em', e: '🤧', x: 312, y: 160, m: 130 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne purtăm afară și cum avem grijă de noi.', s: { obiecte: [], card: { titlu: '⭐ Afară și acasă', randuri: ['Pe stradă: cu un adult, pe trecere, la verde.', 'În natură: nu rupem, nu aruncăm gunoaie.', 'Mâini spălate, șervețel la strănut.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pe stradă suntem prudenți, natura o păstrăm curată, iar de corp avem grijă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Unde traversăm strada?', null, 'pe trecerea de pietoni', ['oriunde', 'printre mașini']),
    e('Copilul întreabă: De ce ne oprim? Ce răspunde tata?', 'Copilul întreabă: de ce ne oprim? Ce răspunde tata?', 'Pentru că e roșu.', ['Pentru că plouă.', 'Pentru că da.']),
    e('Ce facem cu ambalajul în parc?', null, 'îl punem la coș', ['îl aruncăm în iarbă', 'îl îngropăm']),
    e('Când ne spălăm pe mâini?', null, 'după ce mângâiem animale', ['doar de ziua noastră', 'niciodată']),
    e('Cineva îți spune: Sănătate! Ce răspunzi?', 'Cineva îți spune: Sănătate! Ce răspunzi?', 'Mulțumesc!', ['La mulți ani!', 'Pa!']),
    e('Cine ne ajută dacă ne-am rătăcit?', null, 'un polițist', ['un străin din mașină', 'un câine']),
  ];
}
