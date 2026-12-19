// Științe ale naturii, clasa a IV-a: Ciclul de viață al animalelor – etapele (naștere sau ieșire din ou, creștere,
// maturitate, reproducere; apoi îmbătrânirea) și de ce le spunem „ciclu”; exemple lucrate: găina și pisica;
// metamorfoza fluturelui (ou, larvă, pupă, adult) și a broaștei (ou, mormoloc, broscuță, broască); pui care seamănă
// sau nu seamănă cu părinții; durata vieții diferă; ouăle din cuib și puii sălbatici nu se ating. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ciclul-viata-animale', titlu: 'Ciclul de viață al animalelor', icon: '🐣', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-ciclul-viata-animale'] };
export const CAPITOLE = ['Pornim', 'Etapele vieții', 'Metamorfoza', 'Comparăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
// un ciclu cu patru etape, așezate în cerc (sus, dreapta, jos, stânga), cu săgeți în sensul acelor de ceasornic;
// o etapă este [emoji, eticheta] sau [null, null, textul cartonașului]
const POZ = [[312, 62], [500, 190], [312, 318], [124, 190]];
const SAG = [['↘', 430, 108], ['↙', 430, 272], ['↖', 194, 272], ['↗', 194, 108]];
const ciclu = (p, etape, lum = []) => [
  ...etape.map(([e, l, w], i) => ({ ...(e ? ob(`${p}${i}`, e, l, POZ[i][0], POZ[i][1], 62) : et(`${p}${i}`, w, POZ[i][0], POZ[i][1], '#d9f99d', 20)), ...(lum.includes(i) ? { lumina: true } : {}) })),
  ...SAG.map(([w, x, y], i) => ({ k: `${p}s${i}`, w, x, y, m: 34, c: '#16a34a' })),
  { k: `${p}c`, w: '🔄', x: 312, y: 190, m: 46 },
];

const ETAPE = [[null, null, '🐣 naștere sau ieșire din ou'], [null, null, '📏 creștere'], [null, null, '💪 maturitate'], [null, null, '🥚 reproducere']];
const GENERAL = (lum = []) => ciclu('g', ETAPE, lum);
const NASTERE = [
  et('n1', 'se nasc vii', 170, 60, '#bbf7d0', 24), ob('n1e', '🐈🐄🐇', '', 170, 160, 56), et('n1l', 'pisica, vaca, iepurele', 170, 260, '#dcfce7', 18),
  et('n2', 'ies din ou', 454, 60, '#fde68a', 24), ob('n2e', '🐔🐢🐟🐸🦋', '', 454, 160, 48), et('n2l', 'păsări, țestoase, pești, broaște', 454, 260, '#fef3c7', 17),
];
const GAINA = (lum = []) => ciclu('h', [['🥚', 'oul, clocit'], ['🐣', 'puiul iese din ou'], ['🐥', 'puiul crește'], ['🐔', 'găina adultă']], lum);
const PISICA = ciclu('p', [['🐱', 'pisoii se nasc'], ['🥛', 'sug lapte, cresc'], ['🐈', 'pisica adultă'], ['🐾', 'are la rândul ei pui']]);
const FLUTURE = (lum = []) => ciclu('f', [['🥚', 'oul, pe frunză'], ['🐛', 'larva: omida'], [null, null, 'pupa: crisalida'], ['🦋', 'adultul: fluturele']], lum);
const BROASCA = (lum = []) => ciclu('b', [['🫧', 'ouăle, în apă'], [null, null, 'mormolocul'], [null, null, 'broscuța'], ['🐸', 'broasca adultă']], lum);
const COMPARA = [
  et('c1', 'seamănă cu părinții', 160, 50, '#bbf7d0', 22),
  ob('c1a', '🐴', 'mânzul', 90, 160, 70), ob('c1b', '🐱', 'pisoiul', 230, 160, 70), ob('c1c', '🐥', 'puiul de găină', 160, 280, 70),
  et('c2', 'se transformă', 464, 50, '#fde68a', 22),
  ob('c2a', '🐛', 'omida devine fluture', 464, 160, 70), et('c2b', 'mormolocul devine broască', 464, 280, '#d9f99d', 18),
];
const CUIB = [ob('cb', '🪺', 'un cuib cu ouă', 170, 150, 120), ob('cv', '👀', 'privim de departe', 400, 110, 60), ob('cn', '🚫', 'nu luăm ouăle, nu atingem puii', 400, 250, 60)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Fiecare animal are povestea vieții lui: se naște, crește, devine adult și are pui. Azi aflăm cum se numește această poveste și de ce oamenii de știință o desenează ca pe un cerc.' },
  { c: 'C', poza: 'gandeste', t: 'Ca pe un cerc? Mie mi se pare că viața merge doar înainte, ca un drum.' },
  { c: 'B', poza: 'arata', t: 'Pentru un singur animal, așa e: merge înainte, de la naștere la bătrânețe. Dar puii lui o iau de la capăt, prin aceleași etape, apoi puii puilor, și tot așa. Un șir de etape care se repetă se numește ciclu. Așa ajungem la ciclul de viață.', s: { obiecte: GENERAL() } },

  // Etapele vieții
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima etapă este nașterea. Unele animale se nasc vii, din corpul mamei: pisica, vaca, iepurele. Altele ies din ou: păsările, țestoasele, peștii, broaștele și insectele.', s: { obiecte: NASTERE } },
  { c: 'B', poza: 'arata', t: 'Urmează creșterea. Puiul mănâncă, se face mai mare și învață de la părinți să-și caute hrana și să se ferească de pericole. Mamiferele își hrănesc puii mici cu lapte, iar multe păsări le aduc hrană în cuib.', s: { obiecte: GENERAL([1]) } },
  { c: 'B', poza: 'arata', t: 'Când a crescut destul, animalul ajunge la maturitate: a devenit adult. Un animal adult se poate înmulți, adică poate avea pui. Aceasta este etapa de reproducere.', s: { obiecte: GENERAL([2, 3]) } },
  { c: 'B', poza: 'arata', t: 'Mai târziu, animalul îmbătrânește și, într-o zi, moare. Dar puii lui au crescut și au, la rândul lor, pui. Așa, ciclul nu se oprește, iar viața merge mai departe.', s: { obiecte: GENERAL([0, 1, 2, 3]) } },
  { c: 'B', q: { text: 'În ce etapă poate un animal să aibă pui?', var: ['la maturitate', 'imediat după naștere', 'cât e pui mic'], corect: 'la maturitate', bine: 'Bravo! Abia când e adult, la maturitate, un animal se poate înmulți.', rau: 'Un pui abia născut nu poate avea pui. Abia la maturitate, când a devenit adult, animalul se poate înmulți.' }, s: { obiecte: GENERAL() } },
  { c: 'B', poza: 'arata', t: 'Primul exemplu: găina. Ea depune ouă și le clocește cam trei săptămâni, adică le ține calde sub corpul ei. Apoi puiul sparge coaja cu ciocul și iese, acoperit cu puf.', s: { obiecte: GAINA([0, 1]) } },
  { c: 'B', poza: 'arata', t: 'Puiul crește, iar în locul pufului îi apar pene. În câteva luni devine o găină adultă, care depune la rândul ei ouă. Așa se închide cercul: ou, pui, pui crescut, găină.', s: { obiecte: GAINA([2, 3]) } },
  { c: 'B', poza: 'arata', t: 'Al doilea exemplu: pisica. Ea nu face ouă: pisoii se nasc vii. În primele zile au ochii închiși și sug lapte de la mama lor. Apoi se joacă, învață să vâneze și, cam pe la un an, devin pisici adulte.', s: { obiecte: PISICA } },
  { c: 'B', q: { text: 'Care animal se naște viu, nu iese din ou?', var: ['pisica', 'găina', 'broasca'], corect: 'pisica', bine: 'Corect! Pisoii se nasc vii și sug lapte de la mama lor. Găina și broasca depun ouă.', rau: 'Găina și broasca depun ouă. Pisoii se nasc vii, din corpul mamei, și sug lapte.' } },

  // Metamorfoza
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Puiul de găină și pisoiul seamănă cu părinții lor. Dar fluturele? Puiul lui nu seamănă deloc cu el!' },
  { c: 'B', poza: 'arata', t: 'Bine observat! Ciclul fluturelui are patru etape: ou, larvă, pupă și adult. Fluturele depune ouă pe frunze. Din fiecare ou iese o larvă, adică omida, care mănâncă frunze și crește foarte repede.', s: { obiecte: FLUTURE([0, 1]) } },
  { c: 'B', poza: 'arata', t: 'Când a crescut destul, omida se prinde de o creangă și devine pupă, numită la fluture crisalidă. Înăuntru, corpul ei se schimbă de tot. La sfârșit, crisalida se deschide și iese fluturele adult, cu aripi.', s: { obiecte: FLUTURE([2, 3]) } },
  { c: 'B', poza: 'arata', t: 'O schimbare atât de mare a formei corpului se numește metamorfoză. Fluturele adult nu mai crește: zboară din floare în floare și depune ouă. Iar ciclul începe din nou.', s: { obiecte: FLUTURE() } },
  { c: 'B', q: { text: 'Ce etapă urmează după larvă, în ciclul fluturelui?', var: ['pupa', 'oul', 'fluturele adult'], corect: 'pupa', bine: 'Bravo! Omida devine pupă, adică crisalidă, iar din ea iese fluturele.', rau: 'Ordinea este: ou, larvă, pupă, adult. După larvă, adică după omidă, urmează pupa.' }, s: { obiecte: FLUTURE() } },
  { c: 'B', poza: 'arata', t: 'Și broasca trece prin metamorfoză. Din ouăle depuse în apă ies mormolocii, cu coadă și branhii. Le cresc picioarele, coada dispare, iar broscuța iese pe mal. Broasca adultă se întoarce în apă să depună ouă, și ciclul se reia.', s: { obiecte: BROASCA() } },
  { c: 'B', q: { text: 'Care este etapa dintre mormoloc și broasca adultă?', var: ['broscuța', 'omida', 'oul'], corect: 'broscuța', bine: 'Corect! Mormolocului îi cresc picioarele, coada dispare și devine broscuță. Apoi crește și se face broască.', rau: 'Ordinea este: ou, mormoloc, broscuță, broască. Omida face parte din ciclul fluturelui.' }, s: { obiecte: BROASCA([2]) } },

  // Comparăm
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum comparăm. Mânzul, pisoiul și puiul de găină seamănă cu părinții de când se nasc: ei doar cresc. Omida și mormolocul nu seamănă deloc cu părinții: ei se transformă prin metamorfoză.', s: { obiecte: COMPARA } },
  { c: 'B', q: { text: 'Care pui NU seamănă cu părinții lui?', rostit: 'Care pui nu seamănă cu părinții lui?', var: ['mormolocul', 'mânzul', 'pisoiul'], corect: 'mormolocul', bine: 'Bravo! Mormolocul are coadă și branhii, ca un pește mic. Abia după metamorfoză arată ca o broască.', rau: 'Mânzul și pisoiul seamănă cu părinții de mici. Mormolocul nu seamănă cu broasca: el se transformă.' }, s: { obiecte: COMPARA } },
  { c: 'B', poza: 'arata', t: 'Toate aceste cicluri au aceleași momente mari: nașterea sau ieșirea din ou, creșterea, maturitatea și reproducerea. Diferă drumul și durata. Mulți fluturi trăiesc ca adulți doar câteva săptămâni, pe când un cal poate trăi peste douăzeci de ani.', s: { obiecte: [ob('d1', '🦋', 'câteva săptămâni ca adult', 170, 150, 100), ob('d2', '🐴', 'peste 20 de ani', 454, 150, 100)] } },
  { c: 'B', poza: 'arata', t: 'Primăvara poți vedea cuiburi cu ouă sau cu pui. Le privim doar de departe și nu luăm niciodată ouăle din cuib: din ele nu s-ar mai naște puii. Iar dacă găsești un pui de animal sălbatic, nu-l atingi: părinții lui sunt, de obicei, prin apropiere.', s: { obiecte: CUIB } },
  { c: 'B', q: { text: 'Găsești un cuib cu ouă într-un tufiș. Ce faci?', var: ['îl privesc de departe', 'iau un ou acasă', 'mut cuibul'], corect: 'îl privesc de departe', bine: 'Bravo! Așa, pasărea se întoarce liniștită să-și clocească ouăle.', rau: 'Ouăle nu se iau, iar cuibul nu se mută: pasărea l-ar putea părăsi. Îl privim doar de departe.' }, s: { obiecte: cu(CUIB, 'cv', { lumina: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte etapele din viața animalelor.', s: { obiecte: [], card: { titlu: '⭐ Ciclul de viață al animalelor', randuri: ['Etapele: naștere sau ieșire din ou, creștere, maturitate, reproducere.', 'Etapele se repetă la pui: de aceea e un ciclu.', 'Fluturele: ou, larvă, pupă, adult.', 'Broasca: ou, mormoloc, broscuță, broască.', 'Unii pui seamănă cu părinții, alții se transformă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Etapele ciclului de viață: naștere sau ieșire din ou, creștere, maturitate, reproducere. Fluturele și broasca trec prin metamorfoză.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum se numește șirul de etape din viața unui animal, care se repetă la pui?', 'ciclul de viață', ['metamorfoza', 'migrația'], 'Etapele se repetă la fiecare generație, ca un cerc: acesta e ciclul de viață.'),
    e('Ce iese din oul fluturelui?', 'larva, adică omida', ['pupa', 'fluturele'], 'Din ou iese larva (omida), apoi urmează pupa și fluturele adult.'),
    e('Care este ordinea corectă în viața broaștei?', 'ou, mormoloc, broscuță, broască', ['mormoloc, ou, broscuță, broască', 'ou, broscuță, mormoloc, broască'], 'Din ou iese mormolocul, care devine broscuță, apoi broască adultă.'),
    e('Care pui seamănă cu părinții de când se naște?', 'mânzul', ['omida', 'mormolocul'], 'Omida și mormolocul se transformă. Mânzul seamănă cu calul de când se naște.'),
    e('Cum se numește transformarea mare a corpului, ca la fluture?', 'metamorfoză', ['hibernare', 'migrație'], 'Metamorfoza este schimbarea mare a formei corpului, ca la fluture și la broască.'),
    e('Cât timp clocește găina ouăle, cam?', 'trei săptămâni', ['două zile', 'un an'], 'Găina își ține ouăle calde cam trei săptămâni, până ies puii.'),
  ];
}
