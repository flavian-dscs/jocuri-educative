// Educație fizică, clasa a III-a (varianta Completă): săritura în lungime cu elan, procedeul ghemuit (semnul de elan,
// ultimii pași, bătaia pe piciorul de bătaie, linia de bătaie, zborul, aterizarea, măsurarea, încercarea nereușită);
// aruncarea mingii de oină de pe loc, la distanță (priza, poziția, aruncarea azvârlită, linia, măsurarea); capcane și
// siguranță; jocul de oină: echipa la bătaie și echipa la prindere, plus o variantă simplificată pentru clasă. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-saritura-lungime-oina-complet', baza: 'cl3-sport-saritura-lungime-oina', titlu: 'Săritura în lungime cu elan și aruncarea oinei', icon: '🦘', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-atletism-saritura-aruncare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const SIGUR = coloanaCuv([['g1', 'nisip afânat, greblat, fără pietre'], ['g2', 'culoarul de elan liber'], ['g3', 'sărim pe rând, la semnal'], ['g4', 'ieșim din groapă prin față']], 90, { m: 21, bg: '#fef9c3' }, 70);
const FAZE = [['e', 'elanul'], ['b', 'bătaia'], ['z', 'zborul'], ['a', 'aterizarea']].map(([k, w], i) => ({ k, w, box: true, m: 21, bg: '#bfdbfe', x: 85 + i * 152, y: 70 }));
const PISTA = [
  { k: 'semn', w: 'semnul de elan', box: true, m: 18, bg: '#fde68a', x: 90, y: 250 },
  { k: 'prag', w: 'prag', box: true, m: 20, bg: '#ffffff', x: 380, y: 250 },
  { k: 'groapa', e: '🏖️', m: 80, l: 'groapa', x: 530, y: 240 },
  { k: 'om', e: '🏃', m: 70, x: 200, y: 170 },
];
const OINA = coloanaCuv([['o1', 'mingea ținută cu degetele'], ['o2', 'lateral, piciorul opus în față'], ['o3', 'brațul întins înapoi'], ['o4', 'brațul trece pe deasupra umărului'], ['o5', 'mingea pleacă înainte și în sus']], 80, { m: 20, bg: '#bbf7d0' }, 62);
const GRESELI = coloanaCuv([['x1', '❌ încetinesc înainte de prag'], ['x2', '❌ privesc în jos, la prag'], ['x3', '❌ aterizez cu genunchii întinși'], ['x4', '❌ arunc oina doar din braț']], 80, { m: 21, bg: '#fee2e2' }, 72);
const ECHIPE = [
  { k: 'bat', w: 'echipa la bătaie', box: true, m: 22, bg: '#fde68a', x: 170, y: 90 },
  { k: 'prin', w: 'echipa la prindere', box: true, m: 22, bg: '#bbf7d0', x: 454, y: 90 },
  { k: 'bat2', e: '🏏', m: 70, l: 'lovește, apoi aleargă', x: 170, y: 200 },
  { k: 'prin2', e: '🧤', m: 70, l: 'prinde și atinge alergătorul', x: 454, y: 200 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi lucrăm la două probe de atletism: săritura în lungime cu elan, în procedeul ghemuit, și aruncarea mingii de oină la distanță. La final aflăm cum se joacă oina, sportul național al românilor.', s: { obiecte: [{ k: 'd', e: '🦘', x: 312, y: 160, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Știu să sar de pe loc. De ce am nevoie de elan?' },
  { c: 'B', poza: 'arata', t: 'Elanul îți dă viteză, iar viteza se transformă în lungime. Cu elan sari mult mai departe decât de pe loc. Dar trebuie să-ți potrivești pașii, ca să ajungi exact la locul de bătaie.' },
  { c: 'B', poza: 'arata', t: 'Siguranța mai întâi. Sărim doar într-o groapă cu nisip afânat și greblat, fără pietre, pe rând și la semnalul profesorului. Ne încălzim gleznele și genunchii. Acasă nu sărim cu elan: imităm mișcările doar pe loc.', s: { obiecte: SIGUR } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Săritura în lungime cu elan are patru faze: elanul, bătaia, zborul și aterizarea. Le învățăm pe rând, apoi le legăm.', s: { obiecte: [...FAZE, ...PISTA] } },
  { c: 'B', poza: 'arata', t: 'Elanul pornește de la un semn pus pe pistă, numit semnul de elan. De la el alergăm mereu același număr de pași, tot mai repede. Așa ajungem de fiecare dată la prag cu același picior.', s: { obiecte: cu([...FAZE, ...PISTA], ['e', 'semn'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe ultimii pași nu încetinim. Ultimul pas este puțin mai scurt și mai rapid, ca să ne putem desprinde înainte și în sus. Privirea rămâne înainte, nu în jos, la prag.', s: { obiecte: cu([...FAZE, ...PISTA], 'e', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Bătaia se face pe un singur picior, numit piciorul de bătaie, cu talpa așezată energic pe prag. Marginea pragului dinspre groapă este linia de bătaie. Celălalt genunchi urcă înainte și în sus, iar brațele ne ajută.', s: { obiecte: cu([...FAZE, ...PISTA], ['b', 'prag'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum afli care este piciorul tău de bătaie?', var: ['cu el sar peste o baltă', 'e mereu stângul', 'e piciorul mai lung'], corect: 'cu el sar peste o baltă', bine: 'Corect! Piciorul cu care te desprinzi firesc când sari peste o baltă este de obicei piciorul tău de bătaie.', rau: 'Piciorul de bătaie nu e același la toți. Îl afli văzând cu ce picior te desprinzi când sari peste o baltă.' } },
  { c: 'B', poza: 'arata', t: 'Zborul în procedeul ghemuit: după bătaie, genunchiul din față rămâne sus, iar piciorul de bătaie vine lângă el. Ambii genunchi urcă spre piept, ca o minge, iar brațele merg înainte.', s: { obiecte: cu([...FAZE, ...PISTA], 'z', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Înainte de aterizare, picioarele se întind înainte. Atingem nisipul cu ambele tălpi deodată și îndoim genunchii, ca să amortizăm. Corpul și brațele merg înainte, ca să nu cădem pe spate.', s: { obiecte: cu([...FAZE, ...PISTA], 'a', { lumina: true }) } },
  { c: 'B', q: { text: 'În zbor, la procedeul ghemuit, unde ajung genunchii?', var: ['spre piept', 'întinși în spate', 'depărtați lateral'], corect: 'spre piept', bine: 'Bravo! Corpul se strânge ca o minge, apoi picioarele se întind înainte pentru aterizare.', rau: 'În procedeul ghemuit ambii genunchi urcă spre piept. De aici vine numele: ne ghemuim în aer.' } },
  { c: 'B', poza: 'arata', t: 'Săritura se măsoară de la linia de bătaie, în linie dreaptă, până la urma din nisip cea mai apropiată de prag. Dacă după aterizare ieșim din groapă înapoi, peste urmele noastre, încercarea nu se măsoară. De aceea ieșim prin față.', s: { obiecte: [{ k: 'prag', w: 'prag', box: true, m: 20, bg: '#ffffff', x: 110, y: 170 }, { k: 'urma', e: '👣', m: 70, l: 'urma cea mai apropiată', x: 430, y: 170 }], creta: ['de la linia de bătaie până la urma cea mai apropiată'], cretaY: 300 } },
  { c: 'B', q: { text: 'Ai sărit frumos, dar ai ieșit din groapă înapoi, peste urme. Ce se întâmplă?', var: ['nu se măsoară', 'se măsoară dublu', 'primesc un bonus'], corect: 'nu se măsoară', bine: 'Corect! Ieșirea înapoi strică urmele, de aceea încercarea nu se măsoară. Ieșim prin față.', rau: 'Dacă ieși înapoi peste urme, încercarea nu se măsoară. Ieși mereu prin partea din față a gropii.' } },
  { c: 'B', poza: 'arata', t: 'Acum, aruncarea mingii de oină de pe loc. Mingea o ținem cu degetele, nu lipită de palmă. Stăm lateral față de direcția aruncării, cu piciorul opus mâinii care aruncă în față, iar brațul cu mingea e întins înapoi.', s: { obiecte: cu(OINA, ['o1', 'o2', 'o3'], { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Aruncarea pornește din picioare: împingem din piciorul din spate, răsucim șoldul și trunchiul spre față. Brațul trece îndoit pe deasupra umărului și se întinde. Mingea pleacă înainte și în sus, nici razant cu solul, nici drept spre cer.', s: { obiecte: cu(OINA, ['o4', 'o5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe unde trece brațul la aruncarea mingii de oină?', var: ['pe deasupra umărului', 'pe lângă șold', 'prin fața pieptului'], corect: 'pe deasupra umărului', bine: 'Bravo! Este o aruncare azvârlită: brațul trece pe deasupra umărului, ca un bici.', rau: 'Mingea de oină se aruncă azvârlit, cu brațul trecut pe deasupra umărului.' } },
  { c: 'B', poza: 'arata', t: 'Aruncăm din spatele liniei de aruncare și nu o depășim nici după ce mingea a plecat. Se măsoară de la linie până unde atinge mingea prima dată solul. Mingile se adună doar la semnal, toți odată, după ce a aruncat toată grupa.', s: { obiecte: [{ k: 'lin', w: 'linia de aruncare', box: true, m: 20, bg: '#ffffff', x: 130, y: 170 }, { k: 'oina', e: '⚾', m: 50, l: 'prima atingere a solului', x: 470, y: 200 }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Pornești de la semnul de elan. Spune-mi cum faci săritura, de la primul pas până la aterizare.', s: { obiecte: PISTA } },
  { c: 'C', poza: 'gandeste', t: 'Alerg repede, dar înainte de prag încetinesc, ca să nu-l calc. Bat cu ambele picioare și aterizez pe un picior.' },
  { c: 'B', poza: 'arata', t: 'Am trei lucruri de corectat. Pe ultimii pași nu încetinim, altfel pierdem viteza adunată. Bătaia se face pe un singur picior, nu pe ambele. Iar aterizarea se face pe ambele picioare, cu genunchii îndoiți.', s: { obiecte: cu([...FAZE, ...PISTA], ['b', 'a'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ai călcat de două ori peste linia de bătaie. Ce schimbi?', var: ['mut semnul de elan înapoi', 'alerg mai repede', 'închid ochii'], corect: 'mut semnul de elan înapoi', bine: 'Corect! Dacă pașii te duc prea departe, muți semnul de elan puțin înapoi și păstrezi același număr de pași.', rau: 'Dacă depășești linia, elanul e prea lung pentru pașii tăi. Muți semnul de elan puțin înapoi.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată capcanele celor două probe. Uită-te bine la ele: pe unele le facem fără să ne dăm seama.', s: { obiecte: GRESELI } },
  { c: 'B', poza: 'arata', t: 'Cine se uită în jos, la prag, își strică pașii și sare în jos, nu înainte. Privirea rămâne înainte. Iar la oină, cine aruncă doar din braț aruncă aproape și își poate trage umărul.', s: { obiecte: cu(GRESELI, ['x2', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg aterizează cu genunchii întinși. Ce îi spui?', var: ['să îndoaie genunchii', 'să sară mai sus', 'e bine așa'], corect: 'să îndoaie genunchii', bine: 'Bravo! Genunchii îndoiți amortizează căderea, ca niște arcuri.', rau: 'Cu genunchii întinși, lovitura aterizării trece prin picioare și doare. Genunchii se îndoaie la aterizare.' }, s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă te doare glezna, genunchiul sau umărul, te oprești și îi spui profesorului. Nu continuăm cu durere. Între încercări facem pauze și bem apă.', s: { obiecte: [{ k: 'apa', e: '💧', m: 90, x: 200, y: 170 }, { k: 'stop', e: '✋', m: 90, l: 'mă opresc și spun', x: 430, y: 170 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aruncarea mingii de oină ne pregătește pentru jocul de oină, sportul național al românilor. În jocul oficial joacă două echipe a câte unsprezece jucători, pe un teren dreptunghiular.', s: { obiecte: [{ k: 'teren', e: '🏟️', m: 110, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'O echipă este la bătaie, iar cealaltă la prindere. Jucătorul de la bătaie lovește mingea cu bastonul, apoi aleargă până la capătul celălalt al terenului și înapoi. Echipa de la prindere încearcă să prindă mingea și să-l atingă cu ea pe alergător.', s: { obiecte: ECHIPE } },
  { c: 'B', q: { text: 'Cum se numește echipa care lovește mingea cu bastonul?', var: ['echipa la bătaie', 'echipa la prindere', 'echipa de rezervă'], corect: 'echipa la bătaie', bine: 'Corect! Echipa la bătaie lovește și aleargă, iar echipa la prindere prinde mingea și încearcă să atingă alergătorii.', rau: 'Echipa care lovește mingea cu bastonul este echipa la bătaie.' }, s: { obiecte: cu(ECHIPE, ['bat', 'bat2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Regulile oficiale ale oinei au mai multe feluri de puncte și schimbări de echipe. În clasă jucăm o variantă simplificată: minge moale, lovim mingea cu palma, alergăm până la un con și înapoi, iar echipele schimbă rolurile după ce a lovit fiecare jucător.', s: { obiecte: [{ k: 'v1', e: '🟡', m: 70, l: 'minge moale', x: 120, y: 170 }, { k: 'v2', e: '✋', m: 70, l: 'lovim cu palma', x: 312, y: 170 }, { k: 'v3', e: '🔺', m: 70, l: 'până la con și înapoi', x: 504, y: 170 }], creta: ['varianta simplificată pentru clasă'], cretaY: 40 } },
  { c: 'B', q: { text: 'În varianta de clasă, cum atingi alergătorul cu mingea?', var: ['ușor, sub talie', 'tare, spre cap', 'cu mingea în mână'], corect: 'ușor, sub talie', bine: 'Bravo! Aruncăm ușor, sub talie, cu mingea moale. Niciodată spre cap.', rau: 'Alergătorul îl atingem cu o aruncare ușoară, sub talie, cu mingea moale, niciodată spre cap.' } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare, când alerg până la con, mă feresc de minge și mă întorc repede!' },
  { c: 'B', poza: 'bucuros', t: 'Așa e! Iar când ești la prindere, pasezi mingea colegului mai apropiat de alergător. În oină, ca în orice joc, câștigă echipa care colaborează.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat despre săritură și despre oină.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Sărim și aruncăm', randuri: ['Elan de la semn, fără să încetinesc la prag', 'Bătaia pe un picior, zbor ghemuit', 'Aterizez pe ambele picioare și ies prin față', 'Oina: lateral, braț pe deasupra umărului, nu calc linia', 'Jocul de oină: echipa la bătaie și echipa la prindere'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Săritura are elan, bătaie pe un picior, zbor ghemuit și aterizare pe ambele picioare. Se măsoară de la linia de bătaie până la urma cea mai apropiată. Mingea de oină se aruncă azvârlit, pe deasupra umărului, fără să depășim linia.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte faze are săritura în lungime cu elan?', null, 'patru', ['două', 'șase'], 'Fazele sunt: elanul, bătaia, zborul și aterizarea.'),
    b('De unde pornește elanul?', null, 'de la semnul de elan', ['de oriunde', 'din groapă'], 'Elanul pornește mereu de la același semn, cu același număr de pași.'),
    b('Oina este sportul național al...', null, 'românilor', ['englezilor', 'japonezilor'], 'Oina este sportul național al românilor.'),
    // mediu
    e('Pe ultimii pași dinaintea bătăii...', null, 'nu încetinesc', ['mă opresc', 'merg pe jos'], 'Pe ultimii pași păstrăm viteza, iar ultimul pas e puțin mai scurt și mai rapid.'),
    e('Cum ieșim din groapă după aterizare?', null, 'prin față', ['înapoi, peste urme', 'în fugă, pe culoar'], 'Ieșim prin partea din față a gropii. Ieșirea înapoi strică urmele și încercarea nu se măsoară.'),
    e('Mingea de oină o ținem...', null, 'cu degetele', ['lipită de palmă', 'cu pumnul strâns'], 'Mingea de oină se ține cu degetele, nu lipită de palmă.'),
    // de gândire
    e('Ai ajuns la prag cu piciorul greșit. Ce verifici?', null, 'numărul de pași', ['culoarea pragului', 'nisipul'], 'Dacă ajungi cu alt picior, nu ai alergat același număr de pași de la semnul de elan.'),
    e('Ai sărit, apoi ai căzut cu mâna în spate. Până unde se măsoară?', null, 'până la urma mâinii', ['până la vârfuri', 'până la călcâie'], 'Se măsoară până la urma cea mai apropiată de prag, aici urma mâinii. De aceea ducem corpul înainte la aterizare.'),
  ];
}
