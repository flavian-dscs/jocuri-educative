// Educație fizică, clasa a III-a (varianta Completă): Parcursuri aplicative și ștafete pe echipe – cele trei familii
// de deprinderi (locomoție, manipulare, stabilitate); deprinderile de stabilitate cu numele lor exacte (îndoirea,
// întinderea, răsucirea, întoarcerea, balansarea); pozițiile fundamentale (stând, pe genunchi, șezând, culcat,
// atârnat) și pozițiile derivate; cum construim un parcurs aplicativ sigur și cum numim stațiile; ștafeta cu mingea
// pe deasupra capului și printre picioare; echipe egale și ture egale; capcanele predării; oprirea la durere sau
// amețeală; aplicăm: un punctaj simplu pentru clasă (locul la sosire și penalizările), cu fair-play. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-stafete-pe-echipe-complet', baza: 'cl3-sport-stafete-pe-echipe', titlu: 'Parcursuri și ștafete pe echipe', icon: '🏁', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-parcursuri-stafete'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const TREI = [et('v1', 'rapid', 130, 170, '#bbf7d0', 30), et('v2', 'corect', 312, 170, '#bfdbfe', 30), et('v3', 'în siguranță', 494, 170, '#fde68a', 30)];
const FAM = coloanaCuv([['f1', 'Locomoție: ne deplasăm'], ['f2', 'Manipulare: lucrăm cu un obiect'], ['f3', 'Stabilitate: ne controlăm corpul']], 110, { m: 24 }, 90);
const STAB = coloanaCuv([['d1', 'Îndoirea: ne aplecăm'], ['d2', 'Întinderea: ne lungim în sus'], ['d3', 'Răsucirea: se rotește trunchiul'], ['d4', 'Întoarcerea: se rotește tot corpul'], ['d5', 'Balansarea: ca un pendul']], 70, { m: 22, bg: '#e0f2fe' }, 64);
const POZ = [
  et('pf', 'Poziții fundamentale', 312, 60, '#fde68a', 22),
  ...[['p1', 'stând', 70], ['p2', 'pe genunchi', 188], ['p3', 'șezând', 308], ['p4', 'culcat', 420], ['p5', 'atârnat', 540]].map(([k, w, x]) => et(k, w, x, 130, '#fef9c3', 20)),
  et('pd', 'Poziții derivate', 312, 230, '#bbf7d0', 22),
  ...[['q1', 'stând depărtat', 125], ['q2', 'ghemuit', 312], ['q3', 'culcat facial', 495]].map(([k, w, x]) => et(k, w, x, 300, '#dcfce7', 20)),
];
const PARC = coloanaCuv([['s1', 'Slalom printre jaloane: locomoție'], ['s2', 'Pe linie, brațele lateral: stabilitate'], ['s3', 'Târâre pe sub coardă: locomoție'], ['s4', 'Aruncare în cerc: manipulare']], 90, { m: 22 }, 72);
const MINGE = [
  et('m1', 'pe deasupra capului: întindere', 312, 70, '#bbf7d0', 22),
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `k${i}`, e: '🧍', m: 60, x: 120 + i * 96, y: 195 })),
  { k: 'mg', e: '🏐', m: 40, x: 168, y: 140 },
  et('m2', 'printre picioare: îndoire', 312, 320, '#bfdbfe', 22),
];
const GRESELI = coloanaCuv([['x1', '❌ pornesc înainte de predare'], ['x2', '❌ arunc obiectul spre coleg'], ['x3', '❌ tai drumul pe lângă jalon'], ['x4', '❌ alerg cu privirea în jos']], 80, { m: 22, bg: '#fee2e2' }, 72);
const ECHIPE = rand([['r', '🟥', 'Roșii'], ['a', '🟦', 'Albaștrii'], ['v', '🟩', 'Verzii'], ['g', '🟨', 'Galbenii']], 290, { m: 60 });
const PUNCT = coloanaCuv([['l1', 'Locul 1: 4 puncte'], ['l2', 'Locul 2: 3 puncte'], ['l3', 'Locul 3: 2 puncte'], ['l4', 'Locul 4: 1 punct'], ['pen', 'Fiecare greșeală: minus 1 punct']], 70, { m: 22 }, 64);
const REZ = coloanaCuv([['z1', 'Roșii: locul 1, 2 greșeli'], ['z2', 'Albaștrii: locul 2, nicio greșeală'], ['z3', 'Verzii: locul 3, nicio greșeală'], ['z4', 'Galbenii: locul 4, 1 greșeală']], 90, { m: 22, bg: '#f1f5f9' }, 72);
const SCOR = coloanaCuv([['z1', 'Roșii: 4 − 2 = 2 puncte'], ['z2', 'Albaștrii: 3 puncte'], ['z3', 'Verzii: 2 puncte'], ['z4', 'Galbenii: 1 − 1 = 0 puncte']], 90, { m: 22, bg: '#f1f5f9' }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja ștafeta simplă, ștafeta cu obiect și ștafeta în suveică. Azi aflăm din ce deprinderi se construiește un parcurs, ce sunt pozițiile fundamentale și cum organizăm o întrecere dreaptă, cu punctaj.', s: { obiecte: [{ k: 'd', e: '🏁', x: 312, y: 160, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că la ștafetă contează doar cine aleargă mai repede.' },
  { c: 'B', poza: 'arata', t: 'Viteza contează, dar un parcurs cere mai mult: să sari, să te apleci, să prinzi mingea. Câștigă echipa rapidă, corectă și atentă la siguranță. De aceea, înainte de orice întrecere, ne încălzim.', s: { obiecte: TREI } },
  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Mișcările dintr-un parcurs fac parte din trei familii de deprinderi. Prima este locomoția: ne deplasăm dintr-un loc în altul. Mersul, alergarea, săritura, târârea și cățărarea sunt deprinderi de locomoție.', s: { obiecte: cu(FAM, 'f1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua familie este manipularea: lucrăm cu un obiect. Aruncăm, prindem, lovim, rostogolim sau transportăm o minge. A treia este stabilitatea: ne controlăm corpul pe loc, fără să ne deplasăm mult.', s: { obiecte: cu(FAM, ['f2', 'f3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Arunci mingea în coș. Ce fel de deprindere folosești?', var: ['manipulare', 'locomoție', 'stabilitate'], corect: 'manipulare', bine: 'Corect! Lucrezi cu un obiect, mingea, deci folosești o deprindere de manipulare.', rau: 'Când aruncăm, prindem sau lovim un obiect, folosim deprinderi de manipulare.' } },
  { c: 'B', poza: 'arata', t: 'Deprinderile de stabilitate au nume exacte. Îndoirea: aplecăm trunchiul sau îndoim genunchii. Întinderea: ne lungim corpul spre sus, uneori până ajungem pe vârfuri.', s: { obiecte: cu(STAB, ['d1', 'd2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Răsucirea: trunchiul se rotește spre o parte, iar bazinul și picioarele rămân pe loc. Întoarcerea: tot corpul își schimbă direcția, ca la comanda La stânga. Balansarea: brațul sau piciorul se mișcă înainte și înapoi, ca un pendul.', s: { obiecte: cu(STAB, ['d3', 'd4', 'd5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Picioarele stau pe loc, iar trunchiul se rotește spre dreapta. Ce deprindere este?', var: ['răsucirea', 'întoarcerea', 'balansarea'], corect: 'răsucirea', bine: 'Bravo! La răsucire se rotește doar trunchiul. La întoarcere își schimbă direcția tot corpul, cu tot cu picioare.', rau: 'Când picioarele rămân pe loc și se rotește doar trunchiul, avem o răsucire. La întoarcere se mută tot corpul.' } },
  { c: 'B', poza: 'arata', t: 'Orice mișcare pornește dintr-o poziție. Pozițiile fundamentale sunt: stând, pe genunchi, șezând, culcat și atârnat. Din ele se formează pozițiile derivate, de exemplu stând depărtat, ghemuit sau culcat facial.', s: { obiecte: POZ } },
  { c: 'B', poza: 'arata', t: 'Atârnatul îl facem doar la sală, la spalier sau la bară, cu profesorul lângă noi, niciodată singuri acasă. La parcurs, poziția ne spune cum trecem o stație: pe sub o coardă joasă ne târâm din culcat facial.', s: { obiecte: cu(POZ, ['p5', 'q3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea este o poziție derivată?', var: ['stând depărtat', 'stând', 'culcat'], corect: 'stând depărtat', bine: 'Corect! Stând depărtat pornește din poziția stând, doar că picioarele se depărtează.', rau: 'Stând și culcat sunt poziții fundamentale. Stând depărtat este derivată din stând: picioarele se depărtează.' } },
  { c: 'B', poza: 'arata', t: 'Un parcurs aplicativ bun leagă toate cele trei familii. Iată unul: alergăm printre jaloane, trecem pe o linie cu brațele lateral, ne târâm pe sub coardă și aruncăm mingea într-un cerc.', s: { obiecte: PARC } },
  { c: 'B', poza: 'arata', t: 'Între stații lăsăm loc liber, iar pe jos nu stă nimic tare. Fiecare echipă are culoarul ei, ca să nu ne ciocnim. La jalonul de întoarcere, toți îl ocolim pe aceeași parte, cum stabilește profesorul.', s: { obiecte: cu(PARC, ['s1', 's4'], { lumina: true }) } },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu. La a doua stație treci pe o linie trasă pe podea, cu brațele lateral, fără să calci alături. Ce fel de deprindere exersezi acolo?', s: { obiecte: cu(PARC, 's2', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Locomoție, pentru că merg înainte.' },
  { c: 'B', poza: 'arata', t: 'Te deplasezi, e adevărat, dar greul stației este să-ți ții echilibrul. De aceea o punem la stabilitate. La multe stații familiile se amestecă, iar noi numim stația după ce exersăm cel mai mult.' },
  { c: 'B', poza: 'arata', t: 'O ștafetă nouă: mingea pe deasupra capului și printre picioare. Echipa stă în coloană. Primul dă mingea pe deasupra capului, următorul o dă printre picioare, și tot așa, pe rând, până la ultimul.', s: { obiecte: MINGE } },
  { c: 'B', poza: 'arata', t: 'Ultimul copil primește mingea, aleargă cu ea în fața coloanei și o trimite din nou înapoi. Ștafeta se termină când primul copil ajunge iar în față.', s: { obiecte: cu(MINGE, 'k4', { lumina: true }) } },
  { c: 'B', q: { text: 'La ștafeta cu mingea pe deasupra capului și printre picioare, ce deprinderi de stabilitate folosim?', var: ['întinderea și îndoirea', 'răsucirea și balansarea', 'doar întoarcerea'], corect: 'întinderea și îndoirea', bine: 'Exact! Pe deasupra capului ne întindem, iar printre picioare ne îndoim. O ștafetă bună exersează mai multe deprinderi deodată.', rau: 'Când dăm mingea pe deasupra capului ne întindem, iar când o dăm printre picioare ne îndoim.' } },
  { c: 'B', q: { text: 'Echipa ta are cinci copii, iar celelalte au câte șase. Cum facem întrecerea corectă?', var: ['un coleg mai aleargă', 'echipa mică pleacă prima', 'nu schimbăm nimic'], corect: 'un coleg mai aleargă', bine: 'Corect! Toate echipele trebuie să facă același număr de ture, așa că un coleg ales de echipă mai aleargă o dată.', rau: 'Fiecare echipă trebuie să facă același număr de ture. De aceea, în echipa mai mică, un coleg aleargă de două ori.' } },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele ștafetei. Prima: pornim înainte să primim palma sau obiectul. A doua: aruncăm obiectul spre coleg, în loc să-l punem în mâna lui.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alte greșeli: tăiem drumul pe lângă jalon, ca să ajungem mai repede, sau alergăm cu privirea în jos și nu vedem colegii. Ocolim jalonul întreg și privim înainte.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul îți aruncă bastonul de la câțiva pași. Este o predare corectă?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Un obiect aruncat poate cădea sau poate lovi pe cineva. Îl punem în palma colegului.', rau: 'Nu este corect. Obiectul se predă din mână în mână, ca să nu cadă și să nu lovească pe nimeni.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mă împiedic și mă doare glezna?' },
  { c: 'B', poza: 'arata', t: 'Te oprești, ieși de pe traseu și spui imediat profesorului. La fel faci dacă amețești sau simți o durere. Nicio victorie nu e mai importantă decât sănătatea, iar între ture bem apă.', s: { obiecte: [{ k: 'stop', e: '🛑', m: 100, x: 312, y: 150, l: 'mă opresc și spun unui adult' }] } },
  { c: 'B', q: { text: 'În mijlocul ștafetei simți că amețești. Ce faci?', var: ['mă opresc și spun', 'termin repede tura', 'nu spun nimic'], corect: 'mă opresc și spun', bine: 'Bravo! Te oprești și spui unui adult. Echipa așteaptă, iar sănătatea vine întâi.', rau: 'La amețeală sau durere ne oprim imediat și spunem profesorului. Nicio întrecere nu e mai importantă.' } },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Organizăm o întrecere în clasă. Avem douăzeci și patru de copii și facem patru echipe egale. Echipele le formăm prin numărătoare sau prin tragere la sorți, nu după cine aleargă mai repede.', s: { obiecte: ECHIPE, creta: ['24 de copii, 4 echipe', '24 : 4 = ?'], cretaY: 90 } },
  { c: 'C', poza: 'bucuros', t: 'Douăzeci și patru împărțit la patru fac șase. Șase copii în fiecare echipă!', s: { obiecte: ECHIPE, creta: ['24 de copii, 4 echipe', '24 : 4 = 6'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Folosim un punctaj simplu, stabilit pentru clasa noastră, nu o regulă oficială. Locul întâi primește patru puncte, al doilea trei, al treilea două, iar al patrulea unul. Fiecare greșeală, ca o stație sărită sau o predare greșită, scade un punct.', s: { obiecte: PUNCT, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Iată rezultatele. Roșii au sosit primii, dar au făcut două greșeli. Albaștrii au sosit pe locul al doilea, fără greșeli. Verzii au sosit pe locul al treilea, tot fără greșeli, iar Galbenii pe locul al patrulea, cu o greșeală.', s: { obiecte: REZ } },
  { c: 'B', q: { text: 'Cine câștigă întrecerea?', var: ['Albaștrii', 'Roșii', 'Verzii'], corect: 'Albaștrii', bine: 'Corect! Albaștrii au trei puncte. Roșii au patru minus două, adică două puncte, la fel ca Verzii. Câștigă echipa rapidă și corectă.', rau: 'Să calculăm: Roșii au patru minus două, adică două puncte. Albaștrii au trei puncte, fără greșeli, deci Albaștrii câștigă.' } },
  { c: 'B', poza: 'bucuros', t: 'La final, echipele își dau mâna și se felicită. Echipa care a pierdut nu caută un vinovat, ci discută ce poate face mai bine data viitoare. Acasă poți exersa, lângă un perete și într-un loc liber, îndoiri, întinderi și răsuciri ușoare.', s: { obiecte: cu(SCOR, 'z2', { lumina: true }) } },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte familiile de deprinderi, pozițiile și regulile unei ștafete corecte.', s: { obiecte: [], card: { titlu: '⭐ Parcursuri și ștafete', randuri: ['Trei familii de deprinderi: locomoție, manipulare, stabilitate', 'Stabilitatea: îndoire, întindere, răsucire, întoarcere, balansare', 'Poziții fundamentale: stând, pe genunchi, șezând, culcat, atârnat', 'Pornesc după predare și predau din mână în mână', 'Echipe egale, ture egale; câștigăm rapid și corect'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Locomoția ne deplasează, manipularea lucrează cu un obiect, iar stabilitatea ne controlează corpul pe loc. La ștafetă pornim doar după predare, iar obiectul se dă din mână în mână. Echipele au același număr de ture.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Alergarea, săritura și târârea sunt deprinderi de...', null, 'locomoție', ['manipulare', 'stabilitate']),
    b('Aruncarea și prinderea mingii sunt deprinderi de...', null, 'manipulare', ['locomoție', 'stabilitate']),
    b('La ștafeta cu obiect, obiectul se predă...', null, 'din mână în mână', ['aruncat de departe', 'rostogolit pe jos']),
    // mediu
    e('Picioarele stau pe loc, trunchiul se rotește. Aceasta este...', null, 'răsucirea', ['întoarcerea', 'balansarea'], 'La răsucire se rotește doar trunchiul. La întoarcere își schimbă direcția tot corpul.'),
    e('Brațul se mișcă înainte și înapoi, ca un pendul. Aceasta este...', null, 'balansarea', ['îndoirea', 'întinderea'], 'Balansarea seamănă cu mișcarea unui pendul: înainte și înapoi.'),
    e('Care este o poziție fundamentală?', null, 'pe genunchi', ['stând depărtat', 'ghemuit'], 'Pozițiile fundamentale sunt stând, pe genunchi, șezând, culcat și atârnat. Stând depărtat și ghemuit sunt derivate.'),
    // de gândire
    e('24 de copii fac 4 echipe egale. Câți copii are fiecare echipă?', 'Douăzeci și patru de copii fac patru echipe egale. Câți copii are fiecare echipă?', 6, [4, 8], 'Împărțim douăzeci și patru de copii la patru echipe: fiecare echipă are șase copii.'),
    e('O echipă a sosit pe locul 1 (4 puncte), dar a făcut 2 greșeli. Câte puncte are?', 'O echipă a sosit pe primul loc, cu patru puncte, dar a făcut două greșeli. Câte puncte are?', 2, [4, 6], 'Fiecare greșeală scade un punct: patru minus două fac două puncte.'),
  ];
}
