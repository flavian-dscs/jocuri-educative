// Științe ale naturii, clasa a III-a (varianta Completă): Stările apei și circuitul apei – cele trei stări (vaporii din
// aer nu se văd); topirea și solidificarea (zero grade); vaporizarea în două feluri: evaporarea (lentă, la suprafață, la
// orice temperatură; mai repede la căldură, vânt și suprafață mare) și fierberea (în toată apa, la o sută de grade, doar
// cu un adult); condensarea (oglinda, roua, sticla rece); circuitul: evaporare și transpirația plantelor, condensare în
// nori (picături și cristale de gheață), precipitații (ploaie, ninsoare, lapoviță, grindină), scurgere, infiltrare, ape
// subterane și izvoare; capcanele (norii nu sunt vapori, ploaia nu e sărată, roua nu cade din cer, ceața e un nor jos);
// aplicăm: castronul cu folie și gheață, de ce păstrăm apa curată. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-circuitul-apei-complet', baza: 'cl3-circuitul-apei', titlu: 'Stările apei și circuitul apei în natură', icon: '🔄', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-circuitul-apei'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const STARI = [
  ob('sg', '🧊', 'solidă: gheață, zăpadă', 110, 110, 84),
  ob('sl', '💧', 'lichidă: râuri, ploaie', 312, 110, 84),
  ob('sv', '💨', 'gazoasă: vapori', 514, 110, 84),
];
const TOPIRE = [...STARI, et('t1', 'topire →', 211, 240, '#fecdd3'), et('t2', '← solidificare', 211, 310, '#bfdbfe'), et('g0', 'apa îngheață la 0 °C', 312, 375, '#bfdbfe', 20)];
const TRECERI = [...STARI, et('t1', 'topire →', 211, 240, '#fecdd3'), et('t2', '← solidificare', 211, 310, '#bfdbfe'), et('t3', 'vaporizare →', 413, 240, '#fecdd3'), et('t4', '← condensare', 413, 310, '#bfdbfe')];
const VAPORIZARE = [
  et('vz', 'VAPORIZAREA: din lichid în vapori', 312, 50, '#fecdd3', 24),
  ob('v1', '👕', '', 170, 150, 80), et('v1t', 'evaporarea: încet, la suprafață', 170, 250, '#fde68a', 18), et('v1u', 'la orice temperatură', 170, 300, '#f8fafc', 18),
  ob('v2', '🫕', '', 454, 150, 80), et('v2t', 'fierberea: în toată apa, cu bule', 454, 250, '#fde68a', 18), et('v2u', 'la 100 °C, doar cu un adult', 454, 300, '#f8fafc', 18),
];
const RUFE = [ob('r1', '👕', 'întins: se usucă repede', 170, 150, 90), ob('r2', '🧺', 'strâns grămadă: încet', 454, 150, 90), et('r3', 'mai repede: căldură, vânt, suprafață mare', 312, 300, '#bbf7d0', 20)];
const CONDENS = [['c1', '🪞', 'oglinda din baie'], ['c2', '🌿', 'roua pe iarbă'], ['c3', '🍾', 'sticla din frigider']].map(([k, e, l], i) => ob(k, e, l, 130 + i * 182, 150, 84));
// circuitul apei pe tablă: soarele, marea, norii, ploaia, muntele, solul, râul
const CIRCUIT = [
  ob('cs', '☀️', '', 60, 50, 60),
  ob('cm', '🌊', 'marea', 110, 340, 70),
  ob('ct', '🌳', '', 230, 330, 50),
  et('c1', '1. evaporare ↑', 140, 210, '#fecdd3', 20),
  ob('cn', '☁️', 'norii', 320, 60, 76),
  et('c2', '2. condensare', 320, 140, '#e5e7eb', 20),
  ob('cp', '🌧️', '', 500, 60, 64),
  et('c3', '3. precipitații ↓', 510, 140, '#bfdbfe', 20),
  ob('cr', '🏔️', 'muntele', 520, 250, 64),
  et('c4', '4. scurgere în râuri', 400, 330, '#bbf7d0', 18),
  et('c5', 'infiltrare în sol ↓', 530, 375, '#fde68a', 16),
];
const pana = (chei) => CIRCUIT.filter((o) => chei.includes(o.k));
const AMESTEC = [et('m1', 'precipitații', 160, 110, '#bfdbfe', 24), et('m2', 'evaporare', 464, 110, '#fecdd3', 24), et('m3', 'scurgere în râuri', 160, 220, '#bbf7d0', 24), et('m4', 'formarea norilor', 464, 220, '#e5e7eb', 24)];
const ORDINE = [et('m2', '1. evaporare', 312, 60, '#fecdd3', 24), et('m4', '2. formarea norilor', 312, 140, '#e5e7eb', 24), et('m1', '3. precipitații', 312, 220, '#bfdbfe', 24), et('m3', '4. scurgere în râuri', 312, 300, '#bbf7d0', 24)];
const CASTRON = [
  ob('k1', '🥣', 'apă caldă de la robinet', 312, 260, 110),
  et('k2', 'folie transparentă', 312, 175, '#f8fafc', 20),
  ob('k3', '🧊', 'gheață pe folie', 312, 90, 60),
  ob('k4', '☀️', '', 520, 70, 60),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Știai că apa din paharul tău este foarte veche? Aceeași apă a fost, de-a lungul timpului, val în mare, nor pe cer și fulg de zăpadă. Azi îi urmărim călătoria, pas cu pas.' },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă apa călătorește mereu, de ce nu se termină? Și unde se duce apa din bălți?' },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm, ne amintim că apa are trei stări. Solidă: gheața, zăpada, grindina. Lichidă: apa din râuri și ploaia. Gazoasă: vaporii de apă, care se află în aer, dar nu se văd.', s: { obiecte: STARI } },
  { c: 'B', q: { text: 'În ce stare este apa din aerul pe care îl respirăm?', var: ['gazoasă', 'lichidă', 'solidă'], corect: 'gazoasă', bine: 'Corect! În aer există mereu vapori de apă. Nu îi vedem, dar ei sunt acolo.', rau: 'În aer, apa se află sub formă de vapori, adică în stare gazoasă. Vaporii nu se văd.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Apa își schimbă starea când se încălzește sau se răcește. Gheața încălzită se topește: aceasta este topirea. Apa răcită tare îngheață: aceasta este solidificarea. Apa curată îngheață la zero grade.', s: { obiecte: TOPIRE } },
  { c: 'B', poza: 'arata', t: 'Trecerea apei lichide în vapori se numește vaporizare. Ea are loc în două feluri. Evaporarea se face încet, doar la suprafața apei, chiar și la temperatura camerei. Fierberea se face în toată apa, cu bule mari, la o sută de grade.', s: { obiecte: VAPORIZARE } },
  { c: 'B', poza: 'arata', t: 'Fierberea o facem doar cu un adult, pentru că apa fierbinte și aburul ard pielea. Evaporarea însă o vezi peste tot: rufele se usucă, bălțile dispar după ploaie, iar pământul din ghiveci se usucă.', s: { obiecte: cu(VAPORIZARE, ['v1', 'v1t'], { lumina: true }) } },
  { c: 'B', q: { text: 'După o zi însorită, balta de pe trotuar a dispărut. Ce s-a întâmplat cu apa?', var: ['s-a evaporat', 'a înghețat', 's-a condensat'], corect: 's-a evaporat', bine: 'Bravo! Apa a trecut în vapori și a plecat în aer. Nu a dispărut, doar că nu o mai vedem.', rau: 'Căldura soarelui a transformat apa din baltă în vapori. Apa s-a evaporat și a plecat în aer.' } },
  { c: 'B', poza: 'arata', t: 'Evaporarea merge mai repede când e cald, când bate vântul și când apa e întinsă pe o suprafață mare. De aceea un prosop întins se usucă mai repede decât unul strâns grămadă.', s: { obiecte: RUFE } },
  { c: 'B', poza: 'arata', t: 'Drumul invers se numește condensare: vaporii se răcesc și redevin picături de apă. Așa apar picăturile pe oglinda din baie, roua pe iarbă dimineața și picăturile pe o sticlă scoasă din frigider.', s: { obiecte: CONDENS } },
  { c: 'B', q: { text: 'Scoți o sticlă rece din frigider și pe ea apar picături. De unde vin?', var: ['din vaporii din aer', 'din interiorul sticlei', 'din gheața din frigider'], corect: 'din vaporii din aer', bine: 'Corect! Vaporii din aer ating sticla rece, se răcesc și se condensează în picături.', rau: 'Apa nu trece prin sticlă. Vaporii din aerul camerei se răcesc pe sticla rece și se condensează.' }, s: { obiecte: TRECERI } },
  { c: 'B', poza: 'arata', t: 'Acum punem totul cap la cap. Soarele încălzește apa mărilor, a lacurilor și a râurilor, iar apa se evaporă. Și plantele dau vapori prin frunze. Aceasta se numește transpirația plantelor.', s: { obiecte: pana(['cs', 'cm', 'ct', 'c1']) } },
  { c: 'B', poza: 'arata', t: 'Vaporii urcă, iar sus aerul e rece. Acolo ei se condensează în picături foarte mici sau, unde e foarte frig, în cristale mici de gheață. Nenumărate picături plutesc împreună și formează un nor.', s: { obiecte: pana(['cs', 'cm', 'ct', 'c1', 'cn', 'c2']) } },
  { c: 'B', poza: 'arata', t: 'Picăturile din nor se unesc, devin prea grele și cad. Apa care cade din nori se numește precipitații: ploaia, ninsoarea, lapovița și grindina. Dacă aerul e foarte rece, în loc de picături cad fulgi de zăpadă.', s: { obiecte: pana(['cs', 'cm', 'ct', 'c1', 'cn', 'c2', 'cp', 'c3', 'cr']) } },
  { c: 'B', poza: 'arata', t: 'Apa căzută pe pământ pleacă pe două drumuri. O parte se scurge pe pante, în pâraie și râuri: aceasta este scurgerea. Altă parte pătrunde în sol, adică se infiltrează, și formează apele subterane, din care se hrănesc izvoarele și fântânile.', s: { obiecte: CIRCUIT } },
  { c: 'B', poza: 'arata', t: 'Râurile duc apa înapoi în lacuri și în mări, iar soarele o încălzește din nou. Circuitul nu are început și nici sfârșit. De aceea apa de pe Pământ nu se termină: se mută mereu dintr-un loc în altul.', s: { obiecte: cu(CIRCUIT, ['c1', 'c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește pătrunderea apei de ploaie în sol?', var: ['infiltrare', 'evaporare', 'condensare'], corect: 'infiltrare', bine: 'Bravo! Apa se infiltrează în sol și ajunge în apele subterane, care hrănesc izvoarele.', rau: 'Când apa pătrunde în sol, spunem că se infiltrează. Aceasta este infiltrarea.' }, s: { obiecte: cu(CIRCUIT, 'c5', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ordonezi tu etapele. Am amestecat cartonașele: precipitații, evaporare, scurgere în râuri, formarea norilor. Care este ordinea, dacă pornim de la apa mării?', s: { obiecte: AMESTEC } },
  { c: 'C', poza: 'gandeste', t: 'Întâi evaporarea, apoi precipitațiile, apoi norii, apoi râurile.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Ai inversat două etape. Nu poate ploua fără nori: întâi vaporii se condensează în nori, abia apoi cad precipitațiile. Ordinea este: evaporare, nori, precipitații, scurgere în râuri.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Ce urmează imediat după formarea norilor?', var: ['precipitațiile', 'evaporarea', 'infiltrarea'], corect: 'precipitațiile', bine: 'Corect! Picăturile din nori se unesc, devin grele și cad: acestea sunt precipitațiile.', rau: 'După ce se formează norii, picăturile din ei se unesc și cad. Urmează precipitațiile.' }, s: { obiecte: ORDINE } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: norii nu sunt făcuți din vapori. Vaporii nu se văd! Norii se văd tocmai pentru că sunt făcuți din picături mici de apă sau din cristale de gheață, deja condensate.', s: { obiecte: [ob('n1', '☁️', 'picături și cristale de gheață', 312, 150, 130)] } },
  { c: 'B', q: { text: 'Din ce sunt făcuți norii pe care îi vedem pe cer?', var: ['picături și cristale', 'vapori invizibili', 'fum'], corect: 'picături și cristale', bine: 'Bravo! Norii sunt picături mici de apă și cristale de gheață. De aceea îi putem vedea.', rau: 'Vaporii nu se văd. Norii se văd pentru că sunt făcuți din picături mici de apă și cristale de gheață.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: apa mării este sărată, dar ploaia nu e sărată. Când apa se evaporă, sarea rămâne în mare. În aer urcă doar apa, fără sare.', s: { obiecte: [ob('sa1', '🌊', 'marea: apă sărată', 170, 150, 100), ob('sa2', '🌧️', 'ploaia: fără sare', 454, 150, 100)] } },
  { c: 'B', poza: 'arata', t: 'Poți verifica acasă. Pune pe o farfurie puțină apă în care ai amestecat o linguriță de sare și las-o la soare. După câteva zile, apa se evaporă, iar pe farfurie rămân cristale albe de sare.', s: { obiecte: [ob('fa', '🍽️', 'apă cu sare, la soare', 200, 150, 100), ob('fs', '🧂', 'rămâne sarea', 444, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: roua nu cade din cer. Ea se formează chiar pe iarbă, noaptea, când vaporii din aer ating frunzele răcite. Iar ceața este, de fapt, un nor care stă jos, lângă pământ.', s: { obiecte: [ob('ro', '🌿', 'roua: condensare pe iarbă', 200, 150, 100), ob('ce', '🌫️', 'ceața: un nor jos', 444, 150, 100)] } },
  { c: 'B', q: { text: 'Cum se formează roua?', var: ['prin condensare', 'prin topire', 'prin evaporare'], corect: 'prin condensare', bine: 'Corect! Vaporii din aer se răcesc pe iarba rece și devin picături. Roua nu cade din nori.', rau: 'Roua apare când vaporii din aer ating iarba rece și devin picături. Aceasta este condensarea.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Construim, cu ajutorul unui adult, un mic circuit al apei. Punem apă caldă de la robinet într-un castron și îl acoperim cu folie transparentă. Pe folie așezăm câteva cuburi de gheață, apoi punem castronul la soare.', s: { obiecte: CASTRON } },
  { c: 'B', poza: 'arata', t: 'După puțin timp, pe partea de jos a foliei apar picături. Apa s-a evaporat, apoi vaporii s-au condensat pe folia rece, ca într-un nor. Când picăturile se adună, cad înapoi în castron, ca o ploaie mică.', s: { obiecte: [...CASTRON, et('k5', 'picături sub folie', 150, 175, '#bfdbfe', 18)] } },
  { c: 'B', q: { text: 'Ce rol are gheața de pe folie?', var: ['răcește folia', 'încălzește apa', 'face sare'], corect: 'răcește folia', bine: 'Bravo! Gheața face folia rece, ca aerul de sus, unde se formează norii. Pe folia rece, vaporii se condensează mai repede.', rau: 'Gheața răcește folia, ca aerul rece de sus. Pe folia rece, vaporii se condensează în picături.' } },
  { c: 'B', poza: 'arata', t: 'De ce e bine să știm toate acestea? Apa murdară aruncată într-un râu nu dispare. Ea curge mai departe, spre mare, sau se infiltrează spre izvoare și fântâni, de unde bem și noi.' },
  { c: 'C', poza: 'bucuros', t: 'Deci apa pe care o bem azi a fost cândva nor sau ploaie. Trebuie să o păstrăm curată!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte stările apei și drumul ei în natură.', s: { obiecte: [], card: { titlu: '⭐ Stările și circuitul apei', randuri: ['Apa are trei stări: solidă, lichidă și gazoasă.', 'Topire, solidificare, vaporizare, condensare.', 'Vaporizarea: evaporare la suprafață sau fierbere în toată apa.', 'Circuitul: evaporare, nori, precipitații, scurgere și infiltrare, apoi din nou.', 'Soarele pune în mișcare circuitul apei.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Apa se evaporă, vaporii se condensează în nori, din nori cad precipitații, iar apa se scurge sau se infiltrează și ajunge din nou în mare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește trecerea apei lichide în gheață?', null, 'solidificare', ['topire', 'condensare'], 'Apa răcită tare îngheață: aceasta este solidificarea.'),
    b('Cum se numește apa care cade din nori?', null, 'precipitații', ['vapori', 'izvoare'], 'Ploaia, ninsoarea, lapovița și grindina sunt precipitații.'),
    b('Ce încălzește apa mărilor și pornește circuitul?', null, 'Soarele', ['Luna', 'gheața'], 'Căldura Soarelui face apa să se evapore.'),
    // mediu
    e('Unde se usucă mai repede un prosop ud?', null, 'întins, la soare', ['strâns, la umbră', 'într-o pungă'], 'Evaporarea merge mai repede la căldură, la vânt și pe o suprafață mare.'),
    e('Evaporarea și fierberea sunt două feluri de...', null, 'vaporizare', ['condensare', 'solidificare'], 'Vaporizarea este trecerea din lichid în vapori: încet, prin evaporare, sau prin fierbere.'),
    e('Din ce se hrănesc izvoarele?', null, 'din apele subterane', ['direct din nori', 'din apa mării'], 'Apa de ploaie se infiltrează în sol și formează apele subterane.'),
    // de gândire
    e('De ce ploaia nu este sărată, deși apa mării este?', null, 'sarea rămâne în mare', ['norii mănâncă sarea', 'ploaia vine din râuri'], 'Când apa se evaporă, în aer urcă doar apa. Sarea rămâne în urmă.'),
    e('Iarna, pe geamul rece, în interiorul camerei, apar picături. De ce?', null, 'vaporii se condensează', ['plouă în cameră', 'geamul se topește'], 'Vaporii din aerul cald al camerei ating geamul rece și devin picături.'),
  ];
}
