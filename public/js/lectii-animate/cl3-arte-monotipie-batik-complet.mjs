// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): monotipia și batikul – imprimarea (ca la
// ștampilă, dar o singură dată); matrița și imprimeul; trei feluri de monotipie (directă, prin ștergere, prin desen pe
// spatele foii); imprimarea fantomă; batikul din Indonezia (pânză de bumbac, țantingul), vopsirea cu rezervă, culorile
// de la deschis la închis, crăpăturile cerii; ceara fierbinte, flacăra și fierul de călcat doar la adult; batikul pe
// hârtie cu lumânarea neaprinsă și acuarela; capcane (culoarea uscată, foaia mișcată, guașa care acoperă ceara);
// aplicăm: oul încondeiat pe hârtie, în straturi, ca meșterii cu chișița. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-monotipie-batik-complet', baza: 'cl3-arte-monotipie-batik', titlu: 'Monotipia și batikul', icon: '🖼️', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-monotipie-batik'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const IMPRIMARE = rand([['stamp', '🔖', 'ștampila: de multe ori'], ['mana', '🖐️', 'amprenta palmei'], ['mono', '🖼️', 'monotipia: o singură dată']], 150, { m: 90 });
const TRUSA = [
  { k: 'tm', w: 'monotipie', box: true, bg: '#bfdbfe', m: 22, x: 170, y: 40 },
  { k: 'tb', w: 'batik pe hârtie', box: true, bg: '#fde68a', m: 22, x: 454, y: 40 },
  ...coloanaCuv([['m1', 'matriță netedă'], ['m2', 'rulou de cauciuc'], ['m3', 'guașă groasă'], ['m4', 'hârtie']], 110, { m: 20 }, 62, 170),
  ...coloanaCuv([['b1', 'creioane cerate'], ['b2', 'lumânare neaprinsă'], ['b3', 'acuarelă'], ['b4', 'pensulă lată']], 110, { m: 20 }, 62, 454),
];
const MATRITA = [
  { k: 'mat', e: '🔲', l: 'matrița: pe ea pictăm', x: 170, y: 150, m: 110 },
  { k: 'imp', e: '📄', l: 'imprimeul: iese pe hârtie', x: 454, y: 150, m: 110 },
];
const METODE = coloanaCuv([
  ['me1', '1. Directă: pictez pe matriță și imprim'],
  ['me2', '2. Prin ștergere: șterg culoarea, rămâne alb'],
  ['me3', '3. Pe spatele foii: desenez cu creionul'],
], 90, { m: 21 }, 90);
const FANTOMA = [
  { k: 'p1', w: 'prima imprimare', box: true, bg: '#2563eb', c: '#ffffff', m: 24, x: 170, y: 150 },
  { k: 'p2', w: 'imprimarea fantomă', box: true, bg: '#bfdbfe', c: '#1e3a8a', m: 24, x: 454, y: 150 },
  { k: 'pl', w: 'a doua iese palidă, alta', m: 22, x: 312, y: 280, c: '#fde68a' },
];
const BATIK = rand([['panza', '🧣', 'pânză de bumbac'], ['tant', '🫖', 'țanting: cănuță cu cioc'], ['ceara', '🕯️', 'ceară topită']], 150, { m: 90 });
const STRATURI = [
  { k: 'st0', w: 'ceară: rămâne alb', box: true, bg: '#ffffff', c: '#1f2937', m: 22, x: 312, y: 60 },
  { k: 'st1', w: 'vopsea galbenă, apoi ceară', box: true, bg: '#facc15', c: '#1f2937', m: 22, x: 312, y: 140 },
  { k: 'st2', w: 'vopsea roșie, apoi ceară', box: true, bg: '#dc2626', c: '#ffffff', m: 22, x: 312, y: 220 },
  { k: 'st3', w: 'vopsea închisă, la sfârșit', box: true, bg: '#1f2937', c: '#ffffff', m: 22, x: 312, y: 300 },
];
const PESTE = [
  { k: 'mpeste', e: '🐟', l: 'pe matriță: spre stânga', x: 170, y: 150, m: 110 },
  { k: 'fpeste', e: '🐟', l: 'pe foaie: spre dreapta', x: 454, y: 150, m: 110 },
];
const CAPCANE = coloanaCuv([['c1', 'culoarea s-a uscat: nu se imprimă'], ['c2', 'foaia mișcată: imagine mânjită'], ['c3', 'guașa groasă acoperă ceara'], ['c4', 'ceara pusă ușor: prea puțină']], 80, { m: 21, bg: '#fee2e2' }, 72);
const OUL = coloanaCuv([['o1', '1. Decupez un ou din carton alb'], ['o2', '2. Desenez cu lumânarea, apoi galben'], ['o3', '3. Desenez iar, apoi roșu'], ['o4', '4. Desenez iar, apoi culoare închisă']], 80, { m: 21 }, 72);
const MOTIVE = rand([['mo1', '⭐', 'steaua'], ['mo2', '🌀', 'calea rătăcită'], ['mo3', '🌾', 'spicul de grâu']], 150, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi aflăm pe larg două tehnici în care culoarea face lucruri surprinzătoare: monotipia și batikul.' },
  { c: 'B', poza: 'arata', t: 'Monotipia este o imprimare. A imprima înseamnă a trece culoarea de pe o suprafață pe alta, prin apăsare. Ștampila și amprenta palmei sunt tot imprimări.', s: { obiecte: IMPRIMARE } },
  { c: 'C', poza: 'gandeste', t: 'Atunci care e diferența dintre ștampilă și monotipie?' },
  { c: 'B', poza: 'bucuros', t: 'Ștampila o apeși de multe ori și iese mereu la fel. Monotipia iese o singură dată. Mono înseamnă unu, iar tipie vine dintr-un cuvânt grecesc care înseamnă urmă apăsată, adică imprimare.', s: { obiecte: cu(IMPRIMARE, 'mono', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Iată ce ne trebuie. Pentru batik pe hârtie folosim creioane cerate sau o lumânare albă, neaprinsă. Ceara topită, flacăra și fierul de călcat le folosește doar un adult.', s: { obiecte: TRUSA } },
  { c: 'B', q: { text: 'Cine lucrează cu ceara topită și cu fierul de călcat?', var: ['doar un adult', 'orice copil', 'colegul de bancă'], corect: 'doar un adult', bine: 'Corect! Ceara fierbinte și fierul de călcat ard. Noi lucrăm cu ceara rece, din creioane și lumânare.', rau: 'Ceara topită și fierul de călcat ard, așa că le folosește doar un adult. Noi folosim ceara rece.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Placa pe care pictăm se numește matriță. Ce iese pe hârtie se numește imprimeu. Matrița e doar unealta, iar lucrarea noastră este imprimeul.', s: { obiecte: MATRITA } },
  { c: 'B', poza: 'arata', t: 'Primul fel este monotipia directă. Pictăm repede pe matriță, punem foaia, o frecăm cu palma sau cu dosul unei linguri de lemn și o ridicăm de la un colț.', s: { obiecte: cu(METODE, 'me1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea fel este prin ștergere. Întindem cu ruloul un strat subțire de culoare peste toată matrița. Apoi ștergem un desen cu un bețișor sau cu o cârpă. Unde am șters, hârtia rămâne albă.', s: { obiecte: cu(METODE, 'me2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al treilea fel: punem foaia peste matrița acoperită cu culoare și desenăm cu creionul pe spatele foii. Unde am apăsat, culoarea s-a prins pe față, ca o linie moale.', s: { obiecte: cu(METODE, 'me3', { lumina: true }) } },
  { c: 'B', q: { text: 'La monotipia prin ștergere, locurile șterse ies pe hârtie...', var: ['albe', 'negre', 'colorate'], corect: 'albe', bine: 'Bravo! Unde nu mai e culoare pe matriță, hârtia rămâne albă. Desenul apare alb pe fond colorat.', rau: 'Unde am șters culoarea, nu mai are ce să treacă pe hârtie. De aceea, locurile acelea ies albe.' }, s: { obiecte: cu(METODE, 'me2', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'Dacă mai punem o foaie pe aceeași matriță, iese o imagine palidă și diferită. Artiștii o numesc imprimare fantomă. De aceea spunem că monotipia e unică.', s: { obiecte: FANTOMA } },
  { c: 'B', q: { text: 'De ce spunem că o monotipie este unică?', var: ['a doua iese altfel', 'e foarte mare', 'are o ramă'], corect: 'a doua iese altfel', bine: 'Corect! Pe matriță rămâne prea puțină culoare, iar a doua imprimare iese palidă și diferită.', rau: 'O monotipie iese așa o singură dată. A doua imprimare, cea fantomă, iese palidă și diferită.' } },
  { c: 'B', poza: 'arata', t: 'Batikul vine din Indonezia și este o comoară a lumii, ocrotită de UNESCO. Meșterii desenează pe pânză de bumbac cu ceară topită, turnată dintr-o cănuță mică cu cioc subțire, numită țanting.', s: { obiecte: BATIK } },
  { c: 'B', poza: 'arata', t: 'Locul acoperit cu ceară nu primește vopsea. El se numește rezervă, iar tehnica se numește vopsire cu rezervă. Ceara respinge apa, așa că vopseaua nu intră sub ea.', s: { obiecte: cu(BATIK, 'ceara', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru mai multe culori, meșterul vopsește de la deschis la închis. Întâi pune ceară pe ce rămâne alb și vopsește galben. Apoi pune ceară pe ce rămâne galben și vopsește roșu. La sfârșit, o culoare închisă.', s: { obiecte: STRATURI } },
  { c: 'B', q: { text: 'În ce ordine pune meșterul vopselele la batik?', var: ['întâi deschis, apoi închis', 'întâi închis, apoi deschis', 'în orice ordine'], corect: 'întâi deschis, apoi închis', bine: 'Corect! O culoare închisă nu mai poate fi acoperită de una deschisă. De aceea începem cu galbenul.', rau: 'Ordinea e de la deschis la închis. Peste negru, galbenul nu s-ar mai vedea.' }, s: { obiecte: STRATURI } },
  { c: 'B', poza: 'arata', t: 'Când pânza e mototolită, ceara crapă, iar vopseaua intră în crăpături. Apar vinișoare fine, ca niște fire de păr. La sfârșit, adultul scoate ceara cu fierul de călcat, între foi de ziar.' },

  // Exersăm împreună
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Am pictat un pește pe matriță cu acuarelă, am așteptat să se usuce și apoi am pus foaia. Nu s-a imprimat nimic!' },
  { c: 'B', poza: 'arata', t: 'Două lucruri n-au mers. Acuarela e prea apoasă și curge, iar culoarea uscată nu mai trece pe hârtie. Folosim guașă groasă și imprimăm repede, cât e udă.' },
  { c: 'B', poza: 'arata', t: 'Ține minte și oglinda. Peștele pictat spre stânga pe matriță va înota spre dreapta pe foaie.', s: { obiecte: PESTE } },
  { c: 'B', q: { text: 'Vrei ca pe foaie un pește să înoate spre stânga. Cum îl pictezi pe matriță?', var: ['spre dreapta', 'spre stânga', 'în sus'], corect: 'spre dreapta', bine: 'Bravo! Imprimeul iese ca în oglindă, deci pictăm peștele invers.', rau: 'Imaginea se întoarce ca în oglindă. Ca să înoate spre stânga pe foaie, îl pictăm spre dreapta pe matriță.' } },
  { c: 'C', poza: 'gandeste', t: 'Acum fac un batik pe hârtie, cu lumânarea. Dar desenez alb pe alb și nu văd nimic!' },
  { c: 'B', poza: 'arata', t: 'Un truc: schițezi întâi foarte ușor, cu creionul, apoi treci apăsat cu lumânarea peste linii. Când pictezi cu acuarelă, desenul apare alb.', s: { obiecte: [{ k: 'fulg', e: '❄️', l: 'apare după acuarelă', x: 312, y: 150, m: 130, lumina: true }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană, la monotipie: foaia mișcată. Dacă alunecă în timp ce o frecăm, imaginea iese dublă și mânjită. Ținem foaia nemișcată cu o mână.', s: { obiecte: cu(CAPCANE, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană, la batik pe hârtie: guașa groasă. Ea acoperă tot, chiar și ceara, iar desenul dispare. Folosim acuarelă diluată, care alunecă de pe ceară.', s: { obiecte: cu(CAPCANE, 'c3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai pictat cu guașă groasă și desenul de ceară nu se mai vede. De ce?', var: ['guașa acoperă ceara', 'ceara s-a topit', 'hârtia e prea albă'], corect: 'guașa acoperă ceara', bine: 'Corect! Guașa e groasă și acoperitoare. Acuarela diluată e transparentă și alunecă de pe ceară.', rau: 'Guașa groasă acoperă și ceara. Pentru batik pe hârtie folosim acuarelă diluată.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ceara pusă prea ușor. Dacă abia atingem hârtia, rămâne prea puțină ceară și acuarela intră și pe linii. Apăsăm bine cu creionul cerat sau cu lumânarea.', s: { obiecte: cu(CAPCANE, 'c4', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La noi, ideea batikului se folosește la ouăle încondeiate. Meșterii pun ceara pe ou cu chișița, un bețișor cu un tub mic de metal. Motivele au nume frumoase: steaua, calea rătăcită, spicul de grâu.', s: { obiecte: MOTIVE } },
  { c: 'B', q: { text: 'Ce au în comun țantingul și chișița?', var: ['pun ceara pe desen', 'taie pânza', 'amestecă vopseaua'], corect: 'pun ceara pe desen', bine: 'Bravo! Amândouă desenează cu ceară topită, ca vopseaua să nu intre acolo.', rau: 'Țantingul la batik și chișița la ouă au același rol: pun ceara pe desen.' } },
  { c: 'B', poza: 'arata', t: 'Facem și noi un ou încondeiat, pe hârtie, fără ceară fierbinte. Decupăm un ou din carton alb, cu foarfeca cu vârf rotunjit. Desenăm motive cu lumânarea neaprinsă și pictăm totul galben.', s: { obiecte: cu(OUL, ['o1', 'o2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După ce galbenul se usucă, desenăm alte motive cu lumânarea, peste galben, și pictăm roșu. Apoi încă o dată, și la sfârșit pictăm cu o culoare închisă.', s: { obiecte: cu(OUL, ['o3', 'o4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Motivele desenate cu lumânarea peste galben vor ieși...', var: ['galbene', 'albe', 'roșii'], corect: 'galbene', bine: 'Corect! Ceara a păstrat galbenul de dedesubt, iar roșul n-a mai intrat acolo.', rau: 'Ceara păstrează culoarea care era sub ea. Peste galben, motivele rămân galbene.' }, s: { obiecte: STRATURI } },
  { c: 'C', poza: 'bucuros', t: 'Oul meu are linii albe, galbene și roșii, pe fond închis, ca ouăle din Bucovina!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre monotipie și batik.', s: { obiecte: [], card: { titlu: '⭐ Monotipia și batikul', randuri: ['Monotipia: imprimăm de pe matriță o singură dată, ca în oglindă.', 'Se face direct, prin ștergere sau desenând pe spatele foii.', 'Batikul: ceara face rezervă, iar vopseaua colorează restul.', 'Culorile se pun de la deschis la închis.', 'Ceara topită și fierul de călcat le folosește doar un adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Monotipia iese o singură dată, ca în oglindă. La batik, ceara oprește vopseaua.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Placa pe care pictăm la monotipie se numește...', null, 'matriță', ['paletă', 'șevalet'], 'Matrița este placa netedă pe care pictăm.'),
    b('La monotipie, imaginea iese...', null, 'ca în oglindă', ['la fel', 'mai mare'], 'Foaia se pune peste matriță, deci imaginea se întoarce.'),
    b('🔥 Cu fierul de călcat scoate ceara...', 'Cine scoate ceara cu fierul de călcat?', 'doar un adult', ['orice copil', 'colegul'], 'Fierul de călcat și ceara fierbinte ard.'),
    // mediu
    e('Locul acoperit cu ceară, unde vopseaua nu intră, se numește...', null, 'rezervă', ['matriță', 'fantomă'], 'Ceara face rezervă: păstrează culoarea de dedesubt.'),
    e('Peste desenul de ceară pe hârtie pictăm cu...', null, 'acuarelă diluată', ['guașă groasă', 'aracet'], 'Acuarela diluată alunecă de pe ceară.'),
    e('🥚 Unealta cu care se pune ceara pe ouă se numește...', 'Cum se numește unealta cu care se pune ceara pe ouă?', 'chișiță', ['țanting', 'rulou'], 'Chișița pune ceara pe ou. Țantingul o pune pe pânză, la batik.'),
    // de gândire
    e('La batik, ai vopsit pânza întâi în negru. Mai poți obține apoi galben?', null, 'nu', ['da', 'doar cu sare'], 'Culorile se pun de la deschis la închis. Peste negru, galbenul nu se mai vede.'),
    e('La monotipia prin ștergere, desenul apare...', null, 'alb pe fond colorat', ['colorat pe fond alb', 'negru pe negru'], 'Unde ștergem culoarea, hârtia rămâne albă.'),
  ];
}
