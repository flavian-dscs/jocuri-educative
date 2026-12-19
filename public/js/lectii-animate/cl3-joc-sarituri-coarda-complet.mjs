// Joc și mișcare, clasa a III-a (varianta Completă): jocuri cu sărituri și coardă – desprinderea de pe ambele
// picioare și de pe un picior (piciorul de bătaie, elanul, balansul brațelor); coarda proprie: alegerea lungimii
// (mânerele la subraț), rotirea din încheieturi, săritura joasă, pe ambele picioare sau alternativ; siguranța cu
// coarda; ștafeta cu sărituri, cu o regulă de clasă anunțată dinainte; Elasticul cu figuri (înăuntru, afară, pe
// elastic) și o numărătoare originală; Ferește-ți picioarele fără eliminare, cu penalizări numărate cinstit; capcane
// (aterizarea țeapănă, rotirea din tot brațul, săritura prea înaltă, suprafața alunecoasă, greșeala ascunsă);
// aplicăm: jurnalul de progres la coardă (calcul) și jocul original Pârâul care crește. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-sarituri-coarda-complet', baza: 'cl3-joc-sarituri-coarda', titlu: 'Jocuri cu sărituri: Elasticul și coarda', icon: '🦘', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/elasticul/', programa: ['3-joc-miscare-sarituri-coarda'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const START = rand([['p2', '👣', 'ambele picioare'], ['p1', '🦶', 'un picior'], ['co', '🪢', 'coarda']], 170, { m: 90 });
const INCALZIRE = coloanaCuv([['i1', 'Mers și alergare ușoară'], ['i2', 'Rotiri de glezne'], ['i3', 'Rotiri de genunchi'], ['i4', 'Câteva sărituri mici, pe loc']], 90, { m: 24, bg: '#dcfce7' }, 70);
const DESPR = [
  et('amb', 'de pe ambele picioare', 160, 90, '#bfdbfe', 24),
  { k: 'ea', e: '🏀', m: 70, x: 160, y: 200, l: 'ca mingea' },
  et('unu', 'de pe un picior', 464, 90, '#bbf7d0', 24),
  { k: 'eu', e: '🏃', m: 70, x: 464, y: 200, l: 'cu elan' },
];
const LUNGIME = [
  et('l1', 'Calc cu ambele picioare pe mijlocul corzii', 312, 70, '#fde68a', 22),
  { k: 'om', e: '🧍', m: 120, x: 312, y: 210 },
  et('l2', 'Mânerele ajung la subraț', 312, 340, '#bbf7d0', 22),
];
const TEHNICA = coloanaCuv([['t1', 'Coatele lângă corp'], ['t2', 'Rotim din încheieturi'], ['t3', 'Sărim jos, pe vârfuri'], ['t4', 'Genunchii moi']], 90, { m: 26 }, 72);
const FELURI = [
  et('f1', 'pe ambele picioare deodată', 312, 110, '#bfdbfe', 24),
  et('f2', 'alternativ, ca alergarea pe loc', 312, 210, '#bbf7d0', 24),
  { k: 'sar', e: '🪢', m: 60, x: 312, y: 320 },
];
const STAFETA = [
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `e${i}`, e: i % 2 ? '👧' : '🧒', m: 44, x: 60, y: 90 + i * 55 })),
  et('dus', 'dus: pe un picior →', 300, 130, '#bbf7d0', 20),
  et('intors', '← întors: pe ambele picioare', 300, 270, '#bfdbfe', 20),
  { k: 'mij', w: '┃', c: '#f59e0b', m: 60, x: 330, y: 200, l: 'semnul de la mijloc' },
  { k: 'jalon', e: '🔺', m: 50, x: 570, y: 200 },
];
const ELASTIC = [
  { k: 't1', e: '🧍', m: 80, x: 90, y: 210 },
  { k: 'el', w: '══════════════', c: '#db2777', m: 28, x: 312, y: 260 },
  { k: 't2', e: '🧍', m: 80, x: 534, y: 210 },
  { k: 'sar', e: '🤸', m: 70, x: 312, y: 190 },
];
const FIGURI = rand([['g1', '⬇️', 'înăuntru'], ['g2', '⬅️', 'afară'], ['g3', '👣', 'pe elastic'], ['g4', '⬅️', 'afară']], 330, { m: 46 });
const FERESTE = [
  ...Array.from({ length: 10 }, (_, i) => ({ k: `c${i}`, e: '🧒', m: 40, x: Math.round(312 + 200 * Math.cos((2 * Math.PI * i) / 10)), y: Math.round(200 + 140 * Math.sin((2 * Math.PI * i) / 10)) })),
  { k: 'prof', e: '🧑‍🏫', m: 60, x: 312, y: 190 },
  { k: 'coarda', w: '〰〰〰〰', c: '#92400e', m: 26, x: 420, y: 230 },
];
const GRESELI = coloanaCuv([['x1', '❌ aterizez cu picioarele întinse'], ['x2', '❌ rotesc coarda din tot brațul'], ['x3', '❌ sar foarte sus la coardă'], ['x4', '❌ sar pe gresie sau pe iarbă udă'], ['x5', '❌ ascund o greșeală']], 70, { m: 22, bg: '#fee2e2' }, 66);
const JURNAL = [
  et('j0', 'Jurnalul Anei: sărituri fără greșeală', 312, 50, '#fde68a', 22),
  { k: 'ana', e: '👧', m: 60, x: 560, y: 60 },
];
const PARAU = [
  { k: 'm1', w: '〰〰〰〰〰〰〰〰〰〰', c: '#92400e', m: 26, x: 312, y: 150 },
  { k: 'apa', w: 'pârâul', c: '#2563eb', m: 30, x: 312, y: 200 },
  { k: 'm2', w: '〰〰〰〰〰〰〰〰〰〰', c: '#92400e', m: 26, x: 312, y: 250 },
  { k: 'sar', e: '🏃', m: 60, x: 312, y: 340 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja Elasticul, Ferește-ți picioarele și coarda lungă. Azi învățăm din ce picior ne desprindem, cum sărim corect la coarda proprie și cum facem o ștafetă cu sărituri. Și, ca de fiecare dată, jucăm cinstit.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu sar cum îmi vine, nu mă gândesc din ce picior.' },
  { c: 'B', poza: 'arata', t: 'La joacă merge și așa, dar o săritură gândită e mai lungă, mai înaltă și mai sigură. Înainte de orice sărituri ne încălzim: mers, alergare ușoară, rotiri de glezne și de genunchi.', s: { obiecte: INCALZIRE } },
  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice săritură începe cu desprinderea, adică momentul în care picioarele părăsesc solul. Ne putem desprinde de pe ambele picioare deodată, ca o minge, sau de pe un singur picior, ca atunci când alergăm.', s: { obiecte: DESPR } },
  { c: 'B', poza: 'arata', t: 'De pe ambele picioare sărim pe loc, la coardă sau în lungime de pe loc. Brațele se balansează întâi înapoi, apoi înainte și în sus, și ne ajută să zburăm mai departe.', s: { obiecte: cu(DESPR, ['amb', 'ea'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'De pe un picior ne desprindem după câțiva pași de elan, ca atunci când trecem peste un pârâu. Piciorul de pe care ne desprindem se numește piciorul de bătaie. Celălalt picior și brațele se avântă înainte.', s: { obiecte: cu(DESPR, ['unu', 'eu'], { lumina: true }) } },
  { c: 'B', q: { text: 'Sari peste o băltoacă după trei pași de alergare. De pe ce te desprinzi?', var: ['de pe un picior', 'de pe ambele picioare', 'de pe mâini'], corect: 'de pe un picior', bine: 'Corect! După elan ne desprindem de pe piciorul de bătaie, iar celălalt picior zboară înainte.', rau: 'Când sărim după câțiva pași de alergare, ne desprindem de pe un singur picior, piciorul de bătaie.' } },
  { c: 'B', poza: 'arata', t: 'Acum coarda proprie. Ca s-o alegem, călcăm cu ambele picioare pe mijlocul ei și ridicăm mânerele: ele trebuie să ajungă cam la subraț. Coarda prea lungă se agață de picioare, iar cea prea scurtă ne lovește.', s: { obiecte: LUNGIME } },
  { c: 'B', poza: 'arata', t: 'Coatele stau lângă corp, iar coarda o rotim din încheieturile mâinilor, nu din tot brațul. Sărim jos, doar cât să treacă coarda, pe vârfuri, cu genunchii moi.', s: { obiecte: TEHNICA } },
  { c: 'B', q: { text: 'Din ce rotim coarda proprie?', var: ['din încheieturi', 'din umeri', 'din genunchi'], corect: 'din încheieturi', bine: 'Bravo! Rotirea din încheieturi e mică și rapidă, iar brațele nu obosesc.', rau: 'Coarda o rotim din încheieturile mâinilor, cu coatele lângă corp. Rotirea din tot brațul ne obosește repede.' }, s: { obiecte: cu(TEHNICA, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Sunt două feluri simple de a sări la coardă. Pe ambele picioare deodată, la fiecare rotire. Sau alternativ, de pe un picior pe celălalt, ca și cum am alerga pe loc.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Coarda o folosim doar pentru sărit. Nu ne legăm cu ea, nu o punem în jurul gâtului și nu o rotim lângă colegi. Între doi săritori lăsăm loc liber, cât două corzi întinse.', s: { obiecte: cu(FELURI, 'sar', { lumina: true }) } },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum o ștafetă cu sărituri, pe echipe de câte cinci. Până la jalon sărim pe un picior, iar la întoarcere sărim pe ambele picioare, ca mingea. Apoi batem palma cu următorul coleg.', s: { obiecte: STAFETA } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă obosesc pe un picior la jumătatea drumului?' },
  { c: 'B', poza: 'arata', t: 'În ștafeta noastră poți schimba piciorul o singură dată, la semnul de la mijloc. Aceasta e o regulă stabilită de noi, pentru clasă. Important e ca toate echipele s-o afle înainte de start și s-o respecte la fel.', s: { obiecte: cu(STAFETA, 'mij', { lumina: true }) } },
  { c: 'B', q: { text: 'În ștafeta noastră, cum sărim la întoarcere?', var: ['pe ambele picioare', 'pe un picior', 'în genunchi'], corect: 'pe ambele picioare', bine: 'Corect! La dus pe un picior, la întors pe ambele, ca mingea.', rau: 'La dus sărim pe un picior, iar la întoarcere pe ambele picioare.' }, s: { obiecte: cu(STAFETA, 'intors', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum Elasticul, cu figuri. Săritorul sare înăuntru, cu ambele picioare între elastice. Apoi sare afară, apoi pe elastic, cu câte un picior pe fiecare parte, și iar afară.', s: { obiecte: [...ELASTIC, ...FIGURI] } },
  { c: 'B', poza: 'arata', t: 'Figurile le sărim pe numărătoarea noastră: Unu, doi, înăuntru noi, trei, patru, afară iar, cinci, șase, pe elastic, șapte, opt, un salt fantastic!', s: { obiecte: [{ k: 'sar', e: '🤸', m: 60, x: 312, y: 70 }], creta: ['Unu, doi, înăuntru noi,', 'trei, patru, afară iar,', 'cinci, șase, pe elastic,', 'șapte, opt, un salt fantastic!'], cretaY: 160 } },
  { c: 'B', poza: 'arata', t: 'Două reguli de fair-play. Cei care țin elasticul îl țin drept și nemișcat, nu îl mișcă intenționat ca să greșească săritorul. Iar săritorul care calcă greșit recunoaște singur și ia locul unuia dintre cei care țin elasticul.' },
  { c: 'B', q: { text: 'Ții elasticul pentru colegul care sare. Ce e corect?', var: ['îl țin nemișcat', 'îl mișc puțin', 'îl las să cadă'], corect: 'îl țin nemișcat', bine: 'Bravo! Un elastic nemișcat e corect pentru fiecare săritor.', rau: 'Elasticul îl ținem drept și nemișcat. Dacă îl mișcăm, săritorul greșește din cauza noastră, iar jocul nu mai e cinstit.' } },
  { c: 'B', poza: 'arata', t: 'La Ferește-ți picioarele, profesorul rotește coarda jos, pe lângă podea. Cine e atins primește un punct de penalizare și rămâne în joc. Fiecare își numără singur punctele, cinstit, iar la final câștigă cine are cele mai puține.', s: { obiecte: FERESTE, creta: [] } },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: aterizăm țepeni, cu picioarele întinse. Genunchii și spatele primesc atunci toată lovitura. A doua: rotim coarda din tot brațul și obosim repede.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: sărim foarte sus la coarda proprie. Ne ajunge o săritură mică, doar cât să treacă coarda. A patra: sărim pe gresie, pe parchet lucios sau pe iarbă udă, unde alunecăm.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce nu sărim foarte sus la coarda proprie?', var: ['obosim și aterizăm greu', 'coarda se rupe', 'e interzis'], corect: 'obosim și aterizăm greu', bine: 'Corect! O săritură joasă ne lasă să sărim mult timp, iar aterizarea e moale.', rau: 'Săritura foarte înaltă ne obosește repede și aterizăm greu. Sărim doar cât să treacă coarda.' } },
  { c: 'B', poza: 'arata', t: 'Dacă te doare glezna, amețești sau nu-ți mai ajunge aerul, te oprești imediat, ieși din joc și îi spui profesorului. Între ture bem câteva guri de apă și ne odihnim puțin.', s: { obiecte: [{ k: 'stop', e: '🛑', m: 100, x: 312, y: 160, l: 'mă opresc și spun unui adult' }] } },
  { c: 'B', q: { text: 'Te doare glezna la Elasticul. Ce faci?', var: ['mă opresc și spun', 'sar mai departe', 'nu spun nimic'], corect: 'mă opresc și spun', bine: 'Bravo! Te oprești și îi spui profesorului. Sănătatea e mai importantă decât orice joc.', rau: 'La durere ne oprim imediat și îi spunem profesorului. Nu continuăm jocul.' } },
  { c: 'B', poza: 'arata', t: 'Ultima capcană e de fair-play: să spun că n-am atins elasticul, deși l-am atins. Jocul merge doar dacă fiecare își recunoaște greșelile. O victorie câștigată prin păcăleală nu bucură pe nimeni.', s: { obiecte: cu(GRESELI, 'x5', { lumina: true }) } },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Hai să ne urmărim progresul la coarda proprie. Ana a numărat câte sărituri face fără să se încurce. Luni a făcut douăzeci și patru, miercuri treizeci și una, iar vineri treizeci și opt.', s: { obiecte: JURNAL, creta: ['Luni: 24 de sărituri', 'Miercuri: 31 de sărituri', 'Vineri: 38 de sărituri'], cretaY: 130 } },
  { c: 'B', q: { text: 'Cu câte sărituri a progresat Ana de luni până vineri?', rostit: 'De la douăzeci și patru la treizeci și opt de sărituri. Cu câte sărituri a progresat Ana?', var: [14, 7, 38], corect: 14, bine: 'Corect! Treizeci și opt minus douăzeci și patru fac paisprezece sărituri în plus.', rau: 'Facem scăderea: treizeci și opt minus douăzeci și patru fac paisprezece. Ana a progresat cu paisprezece sărituri.' } },
  { c: 'C', poza: 'bucuros', t: 'De luni la miercuri a progresat cu șapte sărituri, iar de miercuri la vineri tot cu șapte! Și se compară doar cu ea însăși, nu cu colegii.', s: { obiecte: JURNAL, creta: ['Luni: 24, miercuri: 31, vineri: 38', '31 − 24 = 7', '38 − 31 = 7', '38 − 24 = 14'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Acum un joc inventat de noi: Pârâul care crește. Două corzi întinse pe podea sunt malurile pârâului. Sărim peste el de pe un picior, după câțiva pași de elan, și aterizăm pe ambele picioare.', s: { obiecte: PARAU, creta: [] } },
  { c: 'B', poza: 'arata', t: 'După fiecare tură, profesorul depărtează puțin corzile. Nu iese nimeni din joc: cine calcă în apă încearcă din nou la tura următoare, iar colegii îl încurajează. Fiecare alege lățimea la care sare.', s: { obiecte: cu(cu(PARAU, 'm1', { y: 130 }), 'm2', { y: 270 }) } },
  { c: 'B', q: { text: 'La Pârâul care crește, cine calcă în apă...', var: ['încearcă din nou', 'iese din joc', 'pierde echipa'], corect: 'încearcă din nou', bine: 'Corect! La noi nimeni nu e eliminat. Încercăm din nou și ne încurajăm.', rau: 'Nimeni nu iese din joc. Cine calcă în apă încearcă din nou la tura următoare.' } },
  { c: 'B', poza: 'arata', t: 'Acasă exersezi fără coardă: stai lângă un perete, cu o mână sprijinită de el, te ridici încet pe vârfuri și cobori încet, de zece ori. Așa întărești gleznele pentru sărituri.', s: { obiecte: [{ k: 'perete', w: '▌', c: '#94a3b8', m: 200, x: 250, y: 200 }, { k: 'om', e: '🧍', m: 120, x: 330, y: 200 }] } },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum sărim corect, în siguranță și cinstit.', s: { obiecte: [], card: { titlu: '⭐ Sărituri și coardă', randuri: ['Ne desprindem de pe ambele picioare sau de pe piciorul de bătaie', 'Aterizăm pe vârfuri, cu genunchii ușor îndoiți', 'Coarda: mânerele la subraț, rotim din încheieturi', 'Sărim jos, pe o suprafață care nu alunecă', 'Ne recunoaștem greșelile și ne comparăm doar cu noi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne desprindem de pe ambele picioare sau, după elan, de pe piciorul de bătaie. Aterizăm pe vârfuri, cu genunchii îndoiți. Coarda o alegem cu mânerele la subraț și o rotim din încheieturi. Ținem elasticul nemișcat și ne recunoaștem greșelile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('După o săritură aterizăm întâi pe...', null, 'vârfuri', ['călcâie', 'genunchi']),
    b('Coarda proprie o rotim din...', null, 'încheieturi', ['umeri', 'coate']),
    b('Ca să alegi coarda potrivită, mânerele ajung la...', null, 'subraț', ['genunchi', 'creștetul capului']),
    // mediu
    e('Sari peste un pârâu după câțiva pași de elan. Te desprinzi de pe...', null, 'un picior', ['ambele picioare', 'mâini'], 'După elan ne desprindem de pe un singur picior, piciorul de bătaie.'),
    e('Piciorul de pe care ne desprindem se numește piciorul de...', null, 'bătaie', ['sprijin', 'alergare'], 'Piciorul de pe care ne desprindem la săritură se numește piciorul de bătaie.'),
    e('Cei care țin elasticul îl țin...', null, 'drept și nemișcat', ['mișcându-l', 'cât mai strâmb'], 'Elasticul ținut nemișcat e corect pentru fiecare săritor. Asta e fair-play.'),
    // de gândire
    e('Luni ai făcut 18 sărituri la coardă, vineri 33. Cu câte ai progresat?', 'Luni ai făcut optsprezece sărituri la coardă, vineri treizeci și trei. Cu câte ai progresat?', 15, [13, 51], 'Facem scăderea: treizeci și trei minus optsprezece fac cincisprezece sărituri.'),
    e('Ai sărit de 3 ori câte 25 de sărituri. Câte sărituri ai făcut în total?', 'Ai sărit de trei ori câte douăzeci și cinci de sărituri. Câte sărituri ai făcut în total?', 75, [28, 65], 'De trei ori câte douăzeci și cinci înseamnă trei ori douăzeci și cinci, adică șaptezeci și cinci de sărituri.'),
  ];
}
