// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Deșertul, Polul Nord și Polul Sud. Ce înseamnă
// că o viețuitoare este adaptată; deșertul (plouă foarte rar, Sahara, ziua fierbinte și noaptea rece); cactusul (tulpina
// cu apă, țepii sunt frunzele lui, rădăcini întinse aproape de suprafață); cămila (corabia deșertului, bea mult deodată,
// picioare late, gene lungi, nări care se închid; o cocoașă în Africa, două în Asia); fenecul și animalele de noapte; oaza
// cu palmieri curmali; Arctica (ocean înghețat, noaptea polară), ursul polar (blană, grăsime, piele neagră, vânează foci),
// vulpea polară (albă iarna), morsa; Antarctica (continent sub gheață, cel mai rece loc), plantele mici ale ținuturilor
// reci, pinguinul imperial (tatăl ține oul pe labe); capcanele (cocoașa are grăsime, nu apă; ursul și pinguinul nu se
// întâlnesc; Antarctica e un deșert înghețat); aplicăm: pinguinii de pe sloi, bagajul pentru deșert și pentru poli.
// Varianta De bază: cl2-desertul-polii. Profesor: Labo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-desertul-polii-complet', baza: 'cl2-desertul-polii', titlu: 'Deșertul, Polul Nord și Polul Sud', icon: '🏜️', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-desertul-polii'] };
export const CAPITOLE = ['Pornim', 'Deșertul', 'Polii', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
const ob = (k, e, l, x, y, m = 80, alt = {}) => ({ k, e, l, x, y, m, ...alt });
const sir = (e, n) => Array.from({ length: Math.ceil(n / 5) }, (_, i) => e.repeat(Math.min(5, n - i * 5))).join(' ');

// globul cu cele trei locuri
const GLOB = [
  ob('glob', '🌍', '', 312, 200, 150),
  et('n', 'Polul Nord: ursul polar', 312, 45, '#bfdbfe'),
  et('d', 'deșertul: cămila', 520, 200, '#fde68a'),
  et('s', 'Polul Sud: pinguinii', 312, 360, '#e0e7ff'),
];
// cactusul și părțile lui
const CACTUS = [
  ob('cac', '🌵', 'cactusul', 180, 170, 150),
  et('c1', 'tulpina: ține apa', 450, 90, '#bbf7d0'), et('c2', 'țepii: frunzele lui', 450, 170, '#bbf7d0'), et('c3', 'rădăcini întinse', 450, 250, '#bbf7d0'),
];
// ursul și pinguinul, la capete opuse
const OPUSE = [
  ob('glob', '🌍', '', 312, 200, 150),
  ob('urs', '🐻‍❄️', '', 312, 55, 64), et('n', 'Polul Nord', 140, 55, '#bfdbfe'),
  ob('ping', '🐧', '', 312, 350, 64), et('s', 'Polul Sud', 140, 350, '#e0e7ff'),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cercetăm pe larg trei locuri foarte greu de locuit: deșertul fierbinte, Polul Nord și Polul Sud. Aflăm cum reușesc plantele și animalele să trăiască acolo.' },
  { c: 'C', poza: 'gandeste', t: 'La noi e cald vara și frig iarna. Acolo cum e?' },
  { c: 'B', poza: 'arata', t: 'Uită-te pe glob. Polii sunt la cele două capete ale Pământului: Polul Nord sus, Polul Sud jos. Acolo e frig aproape tot anul. Marile deșerturi calde sunt mai aproape de mijlocul Pământului.', s: { obiecte: GLOB, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un cuvânt nou: adaptat. O plantă sau un animal este adaptat când corpul și felul lui de viață se potrivesc cu locul în care trăiește. E ca la tine: iarna porți haine groase, iar vara haine subțiri.', s: { obiecte: rand([['i', '🧥', 'iarna'], ['v', '👕', 'vara']], 150, { m: 100 }), creta: ['adaptat = potrivit cu locul în care trăiește'], cretaY: 320 } },
  { c: 'B', q: { text: 'Ce înseamnă că un animal este adaptat?', var: ['se potrivește locului', 'este foarte mare', 'este foarte rar'], corect: 'se potrivește locului', bine: 'Bravo! Corpul lui și felul lui de viață se potrivesc cu locul în care trăiește.', rau: 'Adaptat înseamnă potrivit locului. Un animal adaptat la frig are, de exemplu, blană deasă.' } },

  // Deșertul
  { cap: 1, c: 'B', poza: 'arata', t: 'Deșertul este un loc în care plouă foarte rar. În unele deșerturi nu plouă chiar câțiva ani la rând. Cel mai mare deșert cald este Sahara, în Africa.', s: { obiecte: [ob('sol', '☀️', '', 480, 80, 80), ob('des', '🏜️', 'Sahara', 260, 160, 140)], creta: ['deșertul: plouă foarte rar', 'Sahara: cel mai mare deșert cald, în Africa'], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'Ziua, Soarele arde puternic și nisipul se încinge. Noaptea, cerul e fără nori, căldura fuge repede, iar în deșert se face frig.', s: { obiecte: [ob('zi', '☀️', 'ziua: foarte cald', 190, 150, 100), ob('no', '🌙', 'noaptea: frig', 434, 150, 100)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cactusul își ține apa în tulpina lui groasă, ca un burete. Țepii sunt, de fapt, frunzele lui: prin ei pierde foarte puțină apă. Rădăcinile se întind aproape de suprafață și adună repede apa unei ploi scurte.', s: { obiecte: CACTUS } },
  { c: 'B', q: { text: 'Ce sunt, de fapt, țepii cactusului?', var: ['frunzele lui', 'florile lui', 'rădăcinile lui'], corect: 'frunzele lui', bine: 'Corect! Frunzele subțiri ca un ac pierd foarte puțină apă.', rau: 'Țepii sunt frunzele cactusului. Fiind subțiri, prin ei se pierde foarte puțină apă.' } },
  { c: 'B', poza: 'arata', t: 'Cămila este numită corabia deșertului, pentru că duce oameni și poveri prin nisip. Poate merge multe zile fără apă. Când găsește apă, bea foarte mult deodată, chiar și o sută de litri.', s: { obiecte: [ob('cam', '🐫', 'cămila', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Picioarele ei late nu se afundă în nisip. Genele lungi îi apără ochii, iar nările se pot închide când bate vântul cu nisip. Cămila cu o cocoașă trăiește în Africa, iar cea cu două cocoașe, în Asia.', s: { obiecte: [ob('cam', '🐫', '', 170, 170, 130), et('k1', 'picioare late', 450, 80), et('k2', 'gene lungi', 450, 150), et('k3', 'nări care se închid', 450, 220), et('k4', 'una sau două cocoașe', 450, 290)] } },
  { c: 'B', poza: 'arata', t: 'Multe animale ale deșertului stau ziua ascunse în vizuini, la umbră, și ies noaptea, când e răcoare. Fenecul, o vulpe mică a deșertului, are urechi foarte mari, prin care scapă de căldură.', s: { obiecte: [ob('fen', '🦊', 'fenecul: urechi mari', 190, 160, 110), ob('viz', '🕳️', 'ziua, în vizuină', 434, 160, 100)] } },
  { c: 'B', poza: 'arata', t: 'Oaza este un loc din deșert unde apa ajunge la suprafață, dintr-un izvor sau dintr-o fântână. În jurul ei cresc palmieri curmali, iar oamenii și cămilele se opresc să se odihnească.', s: { obiecte: [ob('oaz', '🏝️', 'oaza', 200, 160, 130), ob('pal', '🌴', 'palmierul curmal', 440, 160, 100)], creta: ['oaza = loc cu apă și verdeață în deșert'], cretaY: 320 } },
  { c: 'B', q: { text: 'Cum se numește un loc cu apă și verdeață în deșert?', var: ['oaza', 'duna', 'vizuina'], corect: 'oaza', bine: 'Bravo! În oază apa iese la suprafață și cresc palmieri.', rau: 'Locul cu apă și palmieri din deșert se numește oază.' } },

  // Polii
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum mergem departe, spre nord. La Polul Nord se află Arctica. Acolo nu e uscat, ci un ocean acoperit cu gheață care plutește. Iarna, Soarele nu răsare deloc luni întregi.', s: { obiecte: [et('gh', 'gheață care plutește', 312, 120, '#e0f2fe', 26), et('oc', 'Oceanul Arctic', 312, 230, '#93c5fd', 26)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Aici trăiește ursul polar. Are blana deasă și albă, iar sub ea, un strat gros de grăsime. Pielea de sub blană este neagră. Înoată foarte bine și vânează foci.', s: { obiecte: rand([['urs', '🐻‍❄️', 'ursul polar'], ['foca', '🦭', 'foca']], 160, { m: 120 }) } },
  { c: 'C', poza: 'bucuros', t: 'Pot să încerc? Și vulpea polară trăiește acolo. Ea e albă tot anul!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Vulpea polară este albă iarna, ca să nu se vadă pe zăpadă. Vara, când zăpada se topește, blana ei devine cafenie. Tot în nord trăiește morsa, care are doi colți lungi.', s: { obiecte: [ob('vp', '🦊', 'vulpea polară', 190, 150, 100), et('v1', 'iarna: albă', 190, 270, '#e0f2fe'), et('v2', 'vara: cafenie', 190, 330, '#fde68a'), ob('mor', '🦭', 'morsa: colți lungi', 450, 150, 100)] } },
  { c: 'B', q: { text: 'De ce este albă iarna blana vulpii polare?', var: ['ca să nu se vadă', 'ca să se vadă', 'din întâmplare'], corect: 'ca să nu se vadă', bine: 'Corect! Pe zăpadă, blana albă o ascunde și vânează mai ușor.', rau: 'Blana albă o ascunde pe zăpadă. Vara se face cafenie, ca pământul.' } },
  { c: 'B', poza: 'arata', t: 'La celălalt capăt al Pământului este Polul Sud. Acolo se află Antarctica: un continent, adică uscat, acoperit cu un strat uriaș de gheață. În unele locuri, gheața e mai groasă decât sunt de înalți munții noștri. Este cel mai rece loc de pe Pământ.', s: { obiecte: [ob('ant', '🏔️', 'Antarctica: uscat sub gheață', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Pe gheață nu crește nimic, iar la poli nu sunt copaci. Doar pe stâncile fără gheață și în ținuturile reci din jurul polilor cresc mușchi și plante mici, lipite de pământ, ferite de vânt.', s: { obiecte: [ob('pl1', '🌱', 'mușchi, plante mici', 190, 160, 100), ob('pl2', '🌲', 'fără copaci', 434, 160, 100, { tai: true })] } },
  { c: 'B', poza: 'arata', t: 'Pinguinii nu zboară, dar înoată foarte repede. Pinguinul imperial este cel mai mare. Toată iarna, tatăl ține oul pe labe, sub o cută caldă de piele, iar mama pleacă la mare după hrană.', s: { obiecte: [ob('pi', '🐧', 'pinguinul imperial', 190, 160, 130), et('p1', 'tatăl ține oul pe labe', 450, 120, '#e0e7ff'), et('p2', 'mama aduce hrană', 450, 210, '#e0e7ff')] } },
  { c: 'B', q: { text: 'Cine ține oul pinguinului imperial pe labe?', var: ['tatăl', 'mama', 'ursul polar'], corect: 'tatăl', bine: 'Bravo! Tatăl îl încălzește toată iarna, până se întoarce mama.', rau: 'La pinguinul imperial, tatăl ține oul pe labe, iar mama aduce hrană de la mare.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cocoașa cămilei nu este plină cu apă! În ea este grăsime, o rezervă de hrană. Când cămila flămânzește mult, cocoașa se micșorează și se lasă pe o parte.', s: { obiecte: [ob('cam', '🐫', '', 200, 160, 130), et('g1', 'grăsime', 450, 120, '#bbf7d0', 26), et('g2', 'apă', 450, 210, '#fecaca', 26), { k: 'gx', w: '✗', x: 520, y: 210, m: 40, c: '#dc2626' }] } },
  { c: 'B', q: { text: 'Ce are cămila în cocoașă?', var: ['grăsime', 'apă', 'nisip'], corect: 'grăsime', bine: 'Corect! Grăsimea din cocoașă e hrana ei de rezervă.', rau: 'Mulți cred că e apă, dar în cocoașă este grăsime, o rezervă de hrană.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: în unele desene, ursul polar stă lângă pinguini. În realitate, ei nu se întâlnesc niciodată. Ursul polar trăiește în nord, iar pinguinii trăiesc în sud.', s: { obiecte: OPUSE } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: deșert înseamnă loc în care cade foarte puțină apă, nu neapărat loc cu nisip. Multe deșerturi sunt pietroase. Chiar și Antarctica este un deșert, unul înghețat, pentru că acolo ninge foarte puțin.', s: { obiecte: [ob('d1', '🏜️', 'deșert cald', 190, 160, 110), ob('d2', '🏔️', 'deșert înghețat', 434, 160, 110)], creta: ['deșert = loc unde cade foarte puțină apă'], cretaY: 320 } },
  { c: 'B', q: { text: 'De ce este și Antarctica un deșert?', var: ['ninge foarte puțin', 'e foarte cald', 'are cămile'], corect: 'ninge foarte puțin', bine: 'Bravo! Acolo cade foarte puțină zăpadă, iar gheața groasă s-a adunat încet, în foarte mulți ani.', rau: 'Deșert înseamnă loc unde cade foarte puțină apă. În Antarctica ninge foarte puțin.' } },

  // Aplicăm
  { cap: 4, c: 'B', q: { text: 'Pe un sloi de gheață stau 8 pinguini. 3 pinguini sar în apă după pește. Câți rămân pe sloi?', rostit: 'Pe un sloi de gheață stau opt pinguini. Trei pinguini sar în apă după pește. Câți rămân pe sloi?', var: [5, 11, 3], corect: 5, bine: 'Corect! Opt minus trei egal cinci pinguini.', rau: 'Pinguinii care sar pleacă de pe sloi, deci scădem. Opt minus trei egal cinci.' }, s: { obiecte: [{ k: 'pp', e: sir('🐧', 8), x: 312, y: 130, m: 50 }, et('sl', 'sloiul de gheață', 312, 220, '#e0f2fe', 24)], creta: ['8 − 3 = ?'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Acum facem bagajul. Pentru deșert luăm multă apă, o pălărie și o haină groasă pentru noapte, când se face frig. Pentru poli luăm haine groase, mănuși și ochelari de soare, pentru că zăpada albă strălucește tare.', s: { obiecte: coloanaCuv([['b1', 'deșert: apă, pălărie, haină pentru noapte'], ['b2', 'poli: haine groase, mănuși, ochelari']], 130, { m: 22, bg: '#fde68a' }, 100), creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: plantele și animalele din deșert și de la poli sunt adaptate locului în care trăiesc.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Deșertul și polii', randuri: ['Deșertul: plouă foarte rar; cactusul, cămila.', 'Cocoașa cămilei are grăsime, nu apă.', 'Polul Nord: ocean înghețat; ursul polar.', 'Polul Sud: Antarctica; pinguinii.', 'Ursul polar și pinguinul nu se întâlnesc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Deșertul e foarte uscat. Ursul polar trăiește la Polul Nord, iar pinguinii la Polul Sud. Fiecare viețuitoare e adaptată locului ei.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum este deșertul?', null, 'foarte uscat', ['foarte ploios', 'plin de lacuri']),
    b('Unde își ține cactusul apa?', null, 'în tulpină', ['în flori', 'în țepi'], 'Tulpina groasă a cactusului ține apa, ca un burete.'),
    b('Unde trăiesc pinguinii?', null, 'la Polul Sud', ['la Polul Nord', 'în deșert']),
    // mediu
    e('Ce are cămila în cocoașă?', null, 'grăsime', ['apă', 'nisip'], 'În cocoașă este grăsime, o rezervă de hrană.'),
    e('Cum se numește vulpea deșertului cu urechi mari?', null, 'fenecul', ['vulpea polară', 'morsa'], 'Fenecul scapă de căldură prin urechile lui mari.'),
    e('Ce se află sub gheața de la Polul Nord?', null, 'un ocean', ['un continent', 'un deșert'], 'La Polul Nord, gheața plutește pe ocean. La Polul Sud, stă pe uscat.'),
    // de gândire
    e('O caravană are 4 cămile. Fiecare duce 3 saci. Câți saci duc în total?', 'O caravană are patru cămile. Fiecare duce trei saci. Câți saci duc în total?', 12, [7, 9], 'Patru cămile a câte trei saci: trei plus trei plus trei plus trei, adică patru ori trei.'),
    e('De ce nu vânează ursul polar pinguini?', null, 'trăiesc la poli opuși', ['pinguinii zboară', 'îi e frică de ei'], 'Ursul polar e la Polul Nord, iar pinguinii la Polul Sud. Ei nu se întâlnesc.'),
  ];
}
