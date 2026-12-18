// Științe ale naturii, clasa a III-a (varianta Completă): Fenomene ale naturii – vaporii din aer și condensarea
// (paharul rece); ploaia, ninsoarea, lapovița, grindina; ceața, roua, bruma, poleiul; vântul (aerul mai cald se ridică,
// briza de zi și de noapte); fulgerul ca descărcare electrică și tunetul; exersăm: instrumentele meteorologului
// (girueta, anemometrul, pluviometrul, termometrul), numele vântului după partea din care vine, crivățul și viscolul,
// distanța până la furtună numărând secundele; capcanele (vârful giruetei, fulgerul cade și de două ori în același loc,
// fulgerul lovește și unde nu plouă încă); aplicăm: pluviometrul făcut cu un adult, calendarul naturii, prognoza și
// codurile de vreme rea. Profesor: Labo.
// Sunetele (ploaie, vânt, tunet) sunt în /audio/sunete/natura/.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-fenomene-naturii-complet', baza: 'cl3-fenomene-naturii', titlu: 'Fenomenele naturii: cum se formează', icon: '⛈️', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-fenomene-naturii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const S = (n) => `natura/${n}.mp3`;
const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['s1', '🌧️', 'ploaia'], ['s2', '❄️', 'ninsoarea'], ['s3', '🌬️', 'vântul'], ['s4', '⚡', 'fulgerul']], 150, { m: 80 });
const VAPORI = [ob('v1', '💧', 'apa se evaporă', 130, 120, 80), ob('v2', '🌫️', 'vapori nevăzuți în aer', 312, 120, 80), ob('v3', '☁️', 'aerul se răcește', 494, 120, 80), et('v4', 'vaporii răciți devin picături sau cristale de gheață', 312, 300, '#bfdbfe', 20)];
const PAHAR = [ob('ph', '🥛', 'apă rece cu gheață', 220, 150, 120), ob('gh', '🧊', '', 220, 120, 40), ob('pc', '💧', 'picături pe partea de afară', 450, 150, 70), et('cd', 'CONDENSAREA: vaporii răciți devin apă', 312, 320, '#bbf7d0', 22)];
const NOR = [
  ob('n1', '☁️', '', 312, 60, 90),
  et('n2', 'picăturile se unesc și devin grele', 312, 150, '#e5e7eb'),
  ...rand([['n4', '🌧️', 'ploaie'], ['n5', '❄️', 'ninsoare: sub zero grade']], 270, { m: 70 }),
];
const LAPOVITA = [ob('fu', '❄️', 'fulg cu șase brațe', 160, 130, 100), ob('la', '🌨️', 'lapovița: ploaie și zăpadă', 464, 130, 100), et('ex', 'fulgi topiți doar pe jumătate', 312, 300, '#bfdbfe', 22)];
const GRINDINA = [ob('nf', '⛈️', 'nor de furtună', 140, 120, 90), { k: 'su', w: '⬆ ⬇ ⬆ ⬇', x: 312, y: 120, m: 36, c: '#2563eb' }, ob('gr', '🧊', 'boabe în straturi', 494, 120, 80), et('st', 'cresc strat după strat, ca o ceapă', 312, 300, '#fde68a', 22)];
const LANGA_SOL = [ob('c1', '🌫️', 'ceața', 90, 140, 76), ob('c2', '💧', 'roua', 236, 140, 76), ob('c3', '🥶', 'bruma', 388, 140, 76), ob('c4', '🧊', 'poleiul', 534, 140, 76), et('ls', 'se formează chiar lângă sol', 312, 300, '#bfdbfe', 22)];
const VANT = [ob('so', '☀️', '', 312, 50, 60), et('v1', 'aerul mai cald se ridică', 180, 150, '#fecdd3', 22), et('v2', 'aerul mai rece vine în locul lui', 380, 230, '#bfdbfe', 22), ob('v3', '🌬️', 'vântul: aer în mișcare', 312, 330, 60)];
const BRIZA = [
  et('h1', 'ZIUA', 170, 60, '#fde68a', 24), et('h2', 'NOAPTEA', 454, 60, '#bfdbfe', 24),
  ob('z1', '🌊', '', 100, 150, 70), { k: 'z2', w: '➜', x: 170, y: 150, m: 50, c: '#16a34a' }, ob('z3', '🏖️', '', 240, 150, 70),
  ob('n1', '🌊', '', 384, 150, 70), { k: 'n2', w: '⬅', x: 454, y: 150, m: 50, c: '#16a34a' }, ob('n3', '🏖️', '', 524, 150, 70),
  et('d1', 'dinspre mare spre uscat', 170, 280, '#f8fafc', 20), et('d2', 'dinspre uscat spre mare', 454, 280, '#f8fafc', 20),
];
const FULGER = [ob('f1', '⛈️', '', 160, 100, 100), et('f2', 'gheața se ciocnește și se încarcă', 420, 100, '#e5e7eb', 20), ob('f3', '⚡', 'fulgerul: descărcare electrică', 160, 260, 80), ob('f4', '🔊', 'tunetul: aerul încins bubuie', 450, 260, 80)];
const INSTR = [
  et('i1', '🚩 girueta: direcția vântului', 312, 70, '#bfdbfe', 22),
  et('i2', '🌀 anemometrul: viteza vântului', 312, 150, '#bfdbfe', 22),
  et('i3', '🫙 pluviometrul: câtă apă a căzut', 312, 230, '#bfdbfe', 22),
  et('i4', '🌡️ termometrul: temperatura aerului', 312, 310, '#bfdbfe', 22),
];
const NUME = [ob('n0', '🧭', '', 312, 80, 80), et('n1', 'vântul de nord vine DINSPRE nord', 312, 190, '#bbf7d0', 22), et('n2', 'crivățul: rece, iarna, dinspre nord-est', 312, 260, '#bfdbfe', 22), et('n3', 'viscolul: vânt puternic cu ninsoare', 312, 330, '#f8fafc', 22)];
const SECUNDE = [ob('s1', '⚡', 'vezi fulgerul', 120, 100, 80), et('s2', 'numeri până la 9', 312, 100, '#fde68a', 24), ob('s3', '🔊', 'auzi tunetul', 504, 100, 80)];
const SECUNDE_REZ = { obiecte: SECUNDE, creta: ['3 secunde = cam 1 km', '9 : 3 = 3, deci cam 3 km'], cretaY: 220 };
const GIRUETA = [{ k: 'vt', w: 'vântul ➡ ➡', x: 170, y: 140, m: 34, c: '#2563eb' }, ob('gi', '🐓', 'girueta: capul spre vânt', 420, 140, 100), et('gv', 'vârful arată DE UNDE vine vântul', 312, 300, '#fde68a', 22)];
const TURN = [ob('tu', '🗼', 'turnul înalt', 180, 150, 110), ob('fl', '⚡', 'lovit de multe ori', 430, 150, 90), et('mi', 'Fulgerul caută locurile înalte.', 312, 310, '#fecdd3', 24)];
const SIGUR = [
  et('z1', '🏠 în casă sau în mașina închisă', 312, 60, '#bbf7d0', 22),
  et('z2', '🏊 ieșim imediat din apă', 312, 130, '#bbf7d0', 22),
  et('z3', '🌳 nu stăm sub copacul singuratic', 312, 200, '#fecdd3', 22),
  et('z4', '🪟 în casă: departe de ferestre', 312, 270, '#fde68a', 22),
  et('z5', '🚿 fără duș sau baie pe furtună', 312, 340, '#fde68a', 22),
];
const PLUVIO = [ob('st', '🧴', 'sticla de plastic', 150, 130, 90), { k: 'sg', w: '➜', x: 312, y: 130, m: 50, c: '#16a34a' }, ob('pv', '🫙', 'pâlnie și bandă cu cm', 474, 130, 90), et('ad', '✂️ Tăiem sticla doar cu un adult.', 312, 290, '#fecdd3', 22), et('ln', 'afară, departe de copaci și acoperișuri', 312, 355, '#f8fafc', 20)];
const XS = [100, 250, 470];
const rnd = (i, a, b, c, bg = '#f8fafc') => [et(`r${i}a`, a, XS[0], 50 + i * 60, bg, 20), et(`r${i}b`, b, XS[1], 50 + i * 60, bg, 20), et(`r${i}c`, c, XS[2], 50 + i * 60, bg, 20)];
const CALENDAR = [
  ...rnd(0, 'Ziua', 'Vremea', 'Apă în pluviometru', '#bfdbfe'),
  ...rnd(1, 'luni', '☀️', '0 mm'),
  ...rnd(2, 'marți', '🌧️', '8 mm'),
  ...rnd(3, 'miercuri', '⛈️', '15 mm'),
  ...rnd(4, 'joi', '☁️', '2 mm'),
  ...rnd(5, 'vineri', '☀️', '0 mm'),
];
const CODURI = [ob('tv', '📺', 'prognoza meteo', 312, 80, 90), et('c1', 'cod galben', 120, 230, '#fde68a', 20), et('c2', 'cod portocaliu', 312, 230, '#fdba74', 20), et('c3', 'cod roșu', 504, 230, '#fca5a5', 20), et('c4', 'Ascultăm de sfaturile adulților.', 312, 330, '#bbf7d0', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Ploaia, zăpada, vântul și furtuna sunt fenomene ale naturii, adică schimbări pe care le vedem în jurul nostru. Azi aflăm pe larg cum se formează, cum le măsurăm și cum ne ferim de cele periculoase.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Știu că apa face un drum: se evaporă, formează nori și cade înapoi. Dar de unde știe norul dacă să dea ploaie sau zăpadă?' },
  { c: 'B', poza: 'arata', t: 'Totul ține de vapori și de temperatură. Aerul are mereu în el vapori de apă, pe care nu-i vedem. Când aerul se răcește, vaporii se transformă în picături mici sau în cristale de gheață.', s: { obiecte: VAPORI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Fă un experiment simplu și fără niciun pericol. Pune apă rece și câteva cuburi de gheață într-un pahar și așteaptă câteva minute. Pe partea de afară a paharului apar picături!', s: { obiecte: PAHAR } },
  { c: 'B', poza: 'arata', t: 'Picăturile nu trec prin sticlă, ci vin din aerul din cameră. Vaporii se răcesc lângă paharul rece și devin apă. Fenomenul se numește condensare, iar tot așa se formează norii, sus, unde aerul e rece.', s: { obiecte: PAHAR } },
  { c: 'B', q: { text: 'De unde vin picăturile de pe paharul rece?', var: ['din vaporii din aer', 'prin sticla paharului', 'din cuburile de gheață'], corect: 'din vaporii din aer', bine: 'Bravo! Vaporii din aer s-au răcit lângă pahar și s-au condensat în picături.', rau: 'Sticla nu lasă apa să treacă. Picăturile vin din vaporii din aer, care se condensează lângă paharul rece.' }, s: { obiecte: PAHAR } },
  { c: 'B', poza: 'arata', t: 'În nor, picăturile mici se unesc și, când devin prea grele, cad ca ploaie. Ascultă! Dacă aerul e sub zero grade până jos, la sol, cad fulgi de zăpadă. Adesea, chiar și ploaia de vară pornește din nor ca fulgi, care se topesc pe drum.', sunet: S('ploaie'), s: { obiecte: NOR } },
  { c: 'B', poza: 'arata', t: 'Fulgii de zăpadă sunt cristale de gheață cu șase colțuri sau șase brațe. Când fulgii se topesc doar pe jumătate în drum spre sol, cade un amestec de ploaie și zăpadă. Acesta se numește lapoviță.', s: { obiecte: LAPOVITA } },
  { c: 'B', poza: 'arata', t: 'Grindina cade din norii de furtună, mai ales vara. Curenții de aer urcă picăturile foarte sus, unde îngheață, iar boabele cresc strat după strat, ca o ceapă. Când devin prea grele, cad, chiar dacă jos e cald.', s: { obiecte: GRINDINA } },
  { c: 'B', q: { text: 'Cade un amestec de ploaie și zăpadă. Cum se numește?', var: ['lapoviță', 'grindină', 'brumă'], corect: 'lapoviță', bine: 'Corect! Lapovița vine din fulgi topiți doar pe jumătate.', rau: 'Grindina sunt boabe de gheață, iar bruma apare pe sol. Amestecul de ploaie și zăpadă este lapovița.' }, s: { obiecte: LAPOVITA } },
  { c: 'B', poza: 'arata', t: 'Unele fenomene se formează chiar lângă sol. Ceața este un nor jos, care atinge pământul. Roua sunt picăturile de pe iarba răcită peste noapte. Când e foarte frig, în locul rouăi apare bruma, un strat fin de gheață.', s: { obiecte: LANGA_SOL } },
  { c: 'B', poza: 'arata', t: 'Poleiul apare când plouă, dar pământul este înghețat. Picăturile îngheață imediat și fac un strat de gheață lucioasă. Pe polei mergem încet, cu pași mici.', s: { obiecte: LANGA_SOL } },
  { c: 'B', q: { text: 'Dimineața, iarba e acoperită cu un strat alb, fin, de gheață. Ce este?', var: ['bruma', 'roua', 'grindina'], corect: 'bruma', bine: 'Bravo! Bruma se formează din vapori, în nopțile foarte reci, direct ca gheață fină.', rau: 'Roua este apă, iar grindina cade din nori. Stratul fin de gheață de pe iarbă este bruma.' }, s: { obiecte: LANGA_SOL } },
  { c: 'B', poza: 'arata', t: 'Vântul este aer în mișcare. El pornește pentru că Soarele nu încălzește la fel peste tot. Unde aerul e mai cald, se ridică, iar aerul mai rece din jur vine în locul lui. Ascultă!', sunet: S('vant'), s: { obiecte: VANT } },
  { c: 'B', poza: 'arata', t: 'La mare vezi asta în fiecare zi. Ziua, plaja e mai caldă, așa că briza bate dinspre mare spre uscat. Noaptea, uscatul se răcește mai repede decât apa, iar briza își schimbă sensul.', s: { obiecte: BRIZA } },
  { c: 'B', q: { text: 'Noaptea, la mare, dinspre ce parte bate briza?', var: ['dinspre uscat', 'dinspre mare'], corect: 'dinspre uscat', bine: 'Corect! Noaptea apa e mai caldă decât uscatul, așa că briza bate dinspre uscat spre mare.', rau: 'Noaptea uscatul se răcește mai repede, iar aerul de deasupra mării e mai cald. Briza bate dinspre uscat.' }, s: { obiecte: BRIZA } },
  { c: 'B', poza: 'arata', t: 'În norii de furtună, boabele de gheață se ciocnesc și se încarcă cu electricitate. Când se adună prea multă, ea sare între nori sau între nor și pământ: fulgerul este o descărcare electrică uriașă. Aerul se încinge brusc și se dilată, iar bubuitul lui este tunetul.', sunet: S('tunet'), s: { obiecte: FULGER } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Exersăm cu instrumentele meteorologului. Girueta arată direcția vântului, iar anemometrul arată viteza lui. Pluviometrul adună apa de ploaie, iar termometrul arată temperatura aerului.', s: { obiecte: INSTR } },
  { c: 'B', poza: 'arata', t: 'Vântul poartă numele părții din care vine. Vântul de nord bate dinspre nord spre sud și aduce de obicei aer rece. În Moldova și în Bărăgan, iarna, bate crivățul, un vânt rece și puternic dinspre nord-est, care poate aduce viscol.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'Vântul bate dinspre sud spre nord. Cum se numește?', var: ['vânt de sud', 'vânt de nord'], corect: 'vânt de sud', bine: 'Bravo! Vântul poartă numele părții din care vine: dinspre sud, deci vânt de sud.', rau: 'Contează de unde vine vântul, nu încotro merge. Vine dinspre sud, deci este vânt de sud.' }, s: { obiecte: NUME } },
  { c: 'B', poza: 'arata', t: 'Acum numărăm împreună. Vezi un fulger și începi să numeri secundele. Auzi tunetul la nouă. Sunetul merge cam un kilometru în trei secunde: cât de departe e furtuna?', s: { obiecte: SECUNDE } },
  { c: 'C', poza: 'gandeste', t: 'Nouă împărțit la trei fac trei. Furtuna este la cam trei kilometri.', s: SECUNDE_REZ },
  { c: 'B', poza: 'arata', t: 'Corect! Dar trei kilometri înseamnă foarte aproape pentru un fulger. Regula e simplă: dacă auzi tunetul, intri în casă. Ieși abia după o jumătate de oră de la ultimul tunet.' },
  { c: 'B', q: { text: 'Între fulger și tunet numeri 12 secunde. Cât de departe e furtuna?', rostit: 'Între fulger și tunet numeri douăsprezece secunde. Cât de departe e furtuna?', var: ['cam patru kilometri', 'cam doisprezece kilometri', 'cam un kilometru'], corect: 'cam patru kilometri', bine: 'Perfect! Douăsprezece împărțit la trei fac patru: furtuna e la cam patru kilometri.', rau: 'La fiecare trei secunde, cam un kilometru. Douăsprezece împărțit la trei fac patru kilometri.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană e la giruetă. Vârful ei se întoarce spre partea din care vine vântul, nu spre cea în care pleacă. Dacă vârful arată spre nord, bate vântul de nord.', s: { obiecte: GIRUETA, creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: se spune că fulgerul nu cade de două ori în același loc. Nu e adevărat! Turnurile și clădirile înalte sunt lovite de mai multe ori în fiecare an. De aceea au pe acoperiș paratrăsnet, care duce fulgerul în pământ.', s: { obiecte: TURN } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: dacă încă nu plouă unde ești, fulgerul tot te poate lovi. El cade uneori la câțiva kilometri de nor. Iată regulile de siguranță pe furtună.', s: { obiecte: SIGUR } },
  { c: 'B', q: { text: 'Te prinde furtuna pe terenul de sport. Ce faci?', var: ['fugi într-o clădire', 'stai sub un copac', 'rămâi pe teren'], corect: 'fugi într-o clădire', bine: 'Bravo! Clădirea te apără. Copacul singuratic și terenul deschis sunt cele mai periculoase locuri.', rau: 'Fulgerul caută locurile înalte, ca un copac, iar pe teren tu ești cel mai înalt. Fugi într-o clădire.' }, s: { obiecte: SIGUR } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Hai să construim un pluviometru. Un adult taie partea de sus a unei sticle de plastic, iar noi o punem întoarsă, ca o pâlnie. Lipim pe sticlă o bandă cu centimetri și o așezăm afară, departe de copaci și de acoperișuri.', s: { obiecte: PLUVIO } },
  { c: 'B', poza: 'arata', t: 'În fiecare zi notăm într-un calendar al naturii vremea și câtă apă s-a adunat în pluviometru. Apoi golim sticla. Iată o săptămână de observații.', s: { obiecte: CALENDAR } },
  { c: 'B', q: { text: 'Care a fost cea mai ploioasă zi a săptămânii?', var: ['miercuri', 'marți', 'joi'], corect: 'miercuri', bine: 'Corect! Miercuri, la furtună, s-au adunat cincisprezece milimetri de apă, cel mai mult din toată săptămâna.', rau: 'Comparăm coloana cu apa: miercuri sunt cincisprezece milimetri, mai mult decât în orice altă zi.' }, s: { obiecte: CALENDAR } },
  { c: 'B', poza: 'arata', t: 'Meteorologii adună astfel de măsurători din toată țara și fac prognoza vremii. Când vine vreme rea, ei dau avertizări: cod galben, cod portocaliu sau cod roșu. Atunci ascultăm de sfaturile adulților.', s: { obiecte: CODURI } },
  { c: 'C', poza: 'bucuros', t: 'Seara mă uit la prognoză cu familia. Dacă anunță furtună, îmi iau haina de ploaie și știu unde să mă adăpostesc.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum se formează fenomenele naturii și cum ne păzim.', s: { obiecte: [], card: { titlu: '⭐ Fenomenele naturii', randuri: ['Condensarea: vaporii răciți devin picături. Așa apar norii, ceața și roua.', 'Din nori cad ploaie, zăpadă, lapoviță sau grindină.', 'Vântul este aer în mișcare și poartă numele părții din care vine.', 'Fulgerul e o descărcare electrică, iar tunetul e bubuitul aerului încins.', 'Auzi tunetul? Intră în casă și așteaptă o jumătate de oră după ultimul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Vaporii răciți formează nori, ceață și rouă. Vântul e aer în mișcare. Fulgerul e o descărcare electrică, iar tunetul e bubuitul lui.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numesc picăturile de pe iarbă, dimineața?', null, 'roua', ['bruma', 'grindina'], 'Roua sunt picăturile formate din vaporii răciți peste noapte.'),
    b('Ce instrument adună și măsoară apa de ploaie?', null, 'pluviometrul', ['girueta', 'anemometrul'], 'Pluviometrul adună ploaia, iar noi citim pe el câtă apă a căzut.'),
    b('Ce este fulgerul?', null, 'o descărcare electrică', ['o rază de soare', 'o ploaie de gheață']),
    // mediu
    e('Cum se numește ploaia care îngheață pe drum?', null, 'poleiul', ['bruma', 'lapovița'], 'Poleiul apare când picăturile de ploaie îngheață pe pământul înghețat.'),
    e('Ce vânt rece și puternic bate iarna în Bărăgan?', null, 'crivățul', ['briza', 'adierea'], 'Crivățul bate iarna dinspre nord-est și poate aduce viscol.'),
    e('Vârful giruetei arată spre est. Ce vânt bate?', null, 'vântul de est', ['vântul de vest'], 'Vârful giruetei arată partea din care vine vântul.'),
    // de gândire
    e('Numeri 15 secunde de la fulger la tunet. La ce distanță e furtuna?', 'Numeri cincisprezece secunde de la fulger la tunet. La ce distanță e furtuna?', 'cam cinci kilometri', ['cam cincisprezece kilometri', 'cam trei kilometri'], 'La fiecare trei secunde, cam un kilometru. Cincisprezece împărțit la trei fac cinci.'),
    e('Afară e cald, dar cade grindină. Cum este posibil?', null, 'îngheață sus, în nor', ['vine din mare', 'se topește zăpada'], 'Sus, în norul de furtună, e foarte frig. Boabele îngheață acolo și cad repede, înainte să se topească.'),
  ];
}
