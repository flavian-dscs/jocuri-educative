// Opțional „De-a arhitectura”, clasa a III-a: Cum funcționează o localitate mare (orașul: cartiere, transport în comun,
// servicii, rețele ascunse, primăria) și o localitate mică (satul: case cu curte, agricultură, comuna); cum se ajută între ele. Profesor: Penso.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-arhitectura-oras-sat', titlu: 'Cum funcționează un oraș și cum funcționează un sat', icon: '🏙️', clasa: 3, materie: 'de-a-arhitectura', mascota: 'penso', catalog: null, joc: '/games/quiz-arena/', programa: ['3-de-a-arhitectura-oras-si-sat'] };
export const CAPITOLE = ['Pornim', 'Orașul', 'Satul', 'Împreună', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ORAS = [{ k: 'bloc', e: '🏢', l: 'blocuri', x: 110, y: 130, m: 80 }, { k: 'auto', e: '🚌', l: 'autobuz', x: 260, y: 130, m: 80 }, { k: 'tram', e: '🚋', l: 'tramvai', x: 400, y: 130, m: 80 }, { k: 'spital', e: '🏥', l: 'spital', x: 530, y: 130, m: 80 }];
const SERVICII = [{ k: 'teatru', e: '🎭', l: 'teatru', x: 110, y: 130, m: 80 }, { k: 'muzeu', e: '🏛️', l: 'muzeu', x: 260, y: 130, m: 80 }, { k: 'fab', e: '🏭', l: 'fabrică', x: 400, y: 130, m: 80 }, { k: 'mag', e: '🏬', l: 'magazine', x: 530, y: 130, m: 80 }];
const RETELE = [
  et('r1', '💧 apă', 110, 110, '#bfdbfe', 24), et('r2', '🚽 canalizare', 312, 110, '#e2e8f0', 24), et('r3', '⚡ curent', 514, 110, '#fde68a', 24),
  et('r4', '🔥 gaze', 200, 220, '#fecdd3', 24), et('r5', '🌐 internet', 424, 220, '#bbf7d0', 24),
];
const SAT = [{ k: 'casa', e: '🏡', l: 'casă cu curte', x: 110, y: 130, m: 80 }, { k: 'gradina', e: '🥕', l: 'grădină', x: 260, y: 130, m: 80 }, { k: 'tractor', e: '🚜', l: 'câmp', x: 400, y: 130, m: 80 }, { k: 'vaca', e: '🐄', l: 'animale', x: 530, y: 130, m: 80 }];
const SCHIMB = [{ k: 'sat', e: '🏡', l: 'satul', x: 120, y: 160, m: 110 }, et('spre', '🥛 🍎 🥔 →', 312, 110, '#bbf7d0', 26), et('inapoi', '← 🏥 🎓 🧰', 312, 220, '#bfdbfe', 26), { k: 'oras', e: '🏙️', l: 'orașul', x: 504, y: 160, m: 110 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. O localitate este ca un ceas cu multe rotițe: fiecare parte face ceva și toate lucrează împreună. Azi vedem cum funcționează un oraș și cum funcționează un sat.' },
  { c: 'C', poza: 'gandeste', t: 'Eu știu că orașul e mare și satul e mic. Mai e și altă diferență?' },
  { c: 'B', poza: 'bucuros', t: 'Sunt multe! Hai să le descoperim pe rând.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Orașul este o localitate mare, cu mulți locuitori. Ca să încapă toți, multe clădiri sunt înalte, cu multe etaje. Orașul e împărțit în cartiere.', s: { obiecte: cu(ORAS, 'bloc', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Distanțele sunt mari, așa că orașul are transport în comun: autobuze, tramvaie, iar în unele orașe și metrou. Așa mulți oameni ajung la școală și la serviciu fără să ia fiecare mașina.', s: { obiecte: cu(ORAS, ['auto', 'tram'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În oraș găsim multe servicii: spitale, licee, universități, teatre, muzee, magazine mari. Acolo sunt și fabrici și birouri unde lucrează oamenii.', s: { obiecte: SERVICII } },
  { c: 'B', poza: 'arata', t: 'Pe sub străzi, și uneori pe stâlpi, trec drumuri la care nu ne gândim: țevile de apă, canalizarea, cablurile de curent și de internet, țevile de gaze. Ele se numesc rețele și duc ce ne trebuie în fiecare casă.', s: { obiecte: RETELE } },
  { c: 'B', q: { text: 'De ce are orașul autobuze și tramvaie?', var: ['ca mulți oameni să călătorească ușor', 'ca să facă zgomot', 'ca să nu meargă nimeni pe jos'], corect: 'ca mulți oameni să călătorească ușor', bine: 'Corect! Transportul în comun duce mulți oameni deodată, pe distanțe mari.', rau: 'Transportul în comun nu e pentru zgomot. El îi duce pe mulți oameni deodată, pe distanțe mari.' }, s: { obiecte: ORAS } },
  { c: 'B', q: { text: 'Ce ascund străzile orașului sub ele?', var: ['țevi și cabluri pentru case', 'comori îngropate', 'nimic'], corect: 'țevi și cabluri pentru case', bine: 'Bravo! Rețelele aduc apa, curentul și gazele în case.', rau: 'Sub străzi sunt rețelele: țevi și cabluri care aduc în case apa, curentul și gazele.' }, s: { obiecte: RETELE } },
  { c: 'B', poza: 'arata', t: 'Cine are grijă de toate acestea? Primăria orașului, condusă de primar, împreună cu consiliul local. Ei se ocupă de străzi, de parcuri, de transport și de curățenie.', s: { obiecte: [{ k: 'prim', e: '🏛️', l: 'primăria', x: 312, y: 150, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și gunoiul cine îl strânge?' },
  { c: 'B', poza: 'arata', t: 'Mașinile de salubritate trec regulat și duc gunoiul la locuri special amenajate. Ce se poate recicla, sortat de noi acasă, merge la reciclare.', s: { obiecte: [{ k: 'cam', e: '🚛', l: 'mașina de salubritate', x: 220, y: 160, m: 110 }, { k: 'rec', e: '♻️', l: 'reciclare', x: 440, y: 160, m: 100 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Satul este o localitate mică. Casele au de obicei curte și grădină. Locuitorii sunt mai puțini și mulți se cunosc între ei.', s: { obiecte: cu(SAT, 'casa', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La sat, mulți oameni lucrează pământul: cultivă grâu, porumb, legume, au livezi și cresc animale. Unii păstrează meșteșuguri vechi, ca olăritul sau țesutul.', s: { obiecte: SAT } },
  { c: 'B', poza: 'arata', t: 'Și satul are o școală, un magazin, un cabinet medical. Satul face parte dintr-o comună, care are o primărie. Primarul și consiliul local au grijă de drumuri, de școli și de iluminat.', s: { obiecte: [{ k: 'sc', e: '🏫', l: 'școală', x: 150, y: 140, m: 90 }, { k: 'mag', e: '🏪', l: 'magazin', x: 312, y: 140, m: 90 }, { k: 'prim', e: '🏛️', l: 'primăria comunei', x: 474, y: 140, m: 90 }] } },
  { c: 'B', q: { text: 'Cu ce se ocupă mulți oameni de la sat?', var: ['lucrează pământul și cresc animale', 'conduc tramvaie', 'lucrează în metrou'], corect: 'lucrează pământul și cresc animale', bine: 'Corect! Satul ne dă multe dintre alimentele noastre.', rau: 'La sat nu sunt tramvaie sau metrou. Mulți oameni lucrează pământul și cresc animale.' }, s: { obiecte: SAT } },
  { c: 'C', poza: 'gandeste', t: 'Atunci laptele și merele din magazinul de la oraș vin de la sat?' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Multe dintre ele, da! Satul trimite spre oraș lapte, fructe, legume și cereale. Orașul le oferă sătenilor spitale mari, licee, universități și unelte făcute în fabrici.', s: { obiecte: SCHIMB } },
  { c: 'B', poza: 'arata', t: 'Drumurile și căile ferate leagă satele de orașe. Fără ele, rotițele ceasului nu s-ar mai învârti împreună.', s: { obiecte: [{ k: 'drum', e: '🛣️', l: 'drumul', x: 200, y: 160, m: 110 }, { k: 'tren', e: '🚆', l: 'trenul', x: 424, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Cum se ajută satul și orașul între ele?', var: ['satul dă alimente, orașul dă servicii', 'nu au nevoie unul de altul', 'își iau clădirile unul de la altul'], corect: 'satul dă alimente, orașul dă servicii', bine: 'Perfect! Satul și orașul au nevoie unul de celălalt.', rau: 'Satul și orașul au nevoie unul de altul: satul dă alimente, orașul dă servicii.' }, s: { obiecte: SCHIMB } },
  { c: 'B', poza: 'arata', t: 'Acum, o activitate! Fă două coloane pe o foaie: localitatea mea și cealaltă localitate. Scrie în prima ce găsești în localitatea ta. În a doua scrie ce găsești doar la oraș sau doar la sat.', s: { obiecte: [et('c1', 'localitatea mea', 170, 80, '#fde68a', 24), et('c2', 'cealaltă localitate', 454, 80, '#bfdbfe', 24)], creta: ['🏫 ...  🏪 ...', '🌳 ...  🚌 ...'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Apoi întreabă-i pe părinți sau pe bunici: ce le place la oraș? Ce le place la sat? Fiecare loc are lucruri bune.' },
  { c: 'C', poza: 'bucuros', t: 'Eu stau la oraș, dar vara merg la bunici la sat. Mie îmi plac amândouă!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum funcționează localitățile!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Orașul și satul', randuri: ['Orașul: mulți locuitori, clădiri înalte, transport în comun, multe servicii.', 'Satul: case cu curte, agricultură, mai puțini locuitori.', 'Satul și orașul se ajută unul pe altul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Orașul e mare, cu multe servicii. Satul e mic, cu case cu curte și agricultură.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Unde găsim mai des blocuri înalte?', 'la oraș', ['la sat', 'în pădure']),
    e('Tramvaiul și autobuzul sunt...', 'transport în comun', ['mașini personale', 'unelte agricole'], 'Transportul în comun duce mulți oameni deodată.'),
    e('Țevile de apă și cablurile de curent formează...', 'rețele', ['cartiere', 'livezi'], 'Rețelele duc apa, curentul și gazele în case.'),
    e('Satele fac parte dintr-o...', 'comună', ['capitală', 'stradă'], 'Comuna are o primărie care are grijă de sate.'),
    e('Cu ce se ocupă mulți oameni de la sat?', 'cu agricultura', ['cu conducerea tramvaiului', 'cu metroul']),
    e('Ce trimite satul spre oraș?', 'alimente: lapte, fructe, legume', ['tramvaie', 'blocuri'], 'Satul dă alimente, orașul dă servicii.'),
    e('Ce leagă satele de orașe?', 'drumurile și căile ferate', ['norii', 'gardurile'], 'Pe drumuri și pe calea ferată circulă oameni și mărfuri.'),
    e('Un oraș mare este împărțit în...', 'cartiere', ['ogoare', 'grădini de legume'], 'Orașul are mai multe cartiere.'),
    e('O casă de la sat are de obicei...', 'curte și grădină', ['zece etaje', 'stație de metrou'], 'La sat, casele au de obicei curte și grădină.'),
  ];
}
