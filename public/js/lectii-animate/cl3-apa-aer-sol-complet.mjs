// Științe ale naturii, clasa a III-a (varianta Completă): Pământul – mediu de viață. Factorii de mediu (apa, aerul, solul,
// lumina, căldura); aerul: amestec de gaze (azot, oxigen, puțin dioxid de carbon, vapori), schimbul de gaze al oamenilor
// și al plantelor, frunza care face bule la soare; solul: alcătuire (pietricele, nisip, argilă, humus, apă, aer,
// viețuitoare), cum se formează, sol nisipos, argilos, cu humus, cernoziomul; apa: cât e sărată și cât e dulce, ape de
// suprafață și subterane, izvoare, lacuri naturale și de acumulare, ape minerale; exersăm: pâlniile cu nisip și cu pământ,
// cactusul și roșia; capcanele (apa limpede nu e potabilă, apa de mare nu potolește setea, aerul nu e doar oxigen, ghețarii
// au apă dulce); aplicăm: drumul apei de la râu la robinet și înapoi, locul pentru grădina școlii. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-apa-aer-sol-complet', baza: 'cl3-apa-aer-sol', titlu: 'Apa, aerul și solul. Sursele de apă', icon: '🌍', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-apa-aer-sol'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const FACTORI = [...rand([['f1', '💧', 'apa'], ['f2', '💨', 'aerul'], ['f3', '🟫', 'solul'], ['f4', '☀️', 'lumina'], ['f5', '🌡️', 'căldura']], 130, { m: 70 }), et('f6', 'FACTORI DE MEDIU: de ei depinde viața', 312, 290, '#bbf7d0', 24)];
const PLANTE = [ob('pl1', '🥀', 'fără apă: se ofilește', 200, 150, 110), ob('pl2', '🌿', 'în întuneric: se îngălbenește', 424, 150, 110)];
const AER = [
  et('az', 'AZOT: cam 4 părți din 5', 312, 70, '#bfdbfe', 26),
  et('ox', 'OXIGEN: cam o parte din 5', 312, 150, '#bbf7d0', 26),
  et('rest', 'puțin dioxid de carbon și vapori de apă', 312, 230, '#f8fafc', 22),
  et('am', 'aerul = un amestec de gaze', 312, 320, '#fde68a', 24),
];
const SCHIMB = [
  ob('om', '🧒', 'ia oxigen, dă dioxid de carbon', 170, 130, 100),
  ob('co', '🌳', 'la lumină: ia dioxid de carbon, dă oxigen', 454, 130, 100),
  et('sc', 'pădurile împrospătează aerul', 312, 300, '#bbf7d0', 24),
];
const FRUNZA = [ob('fr1', '🍃', 'frunză proaspătă', 130, 150, 90), ob('fr2', '🥛', 'într-un pahar cu apă', 312, 150, 90), ob('fr3', '☀️', 'câteva ore la soare', 494, 150, 90), et('fr4', 'pe frunză apar bule mici de gaz', 312, 310, '#f8fafc', 22)];
const SOL = [
  et('sl1', 'pietricele, nisip, argilă: din roci mărunțite', 312, 60, '#fde68a', 20),
  et('sl2', 'humus: resturi putrezite de frunze și viețuitoare', 312, 130, '#a3e635', 20),
  et('sl3', 'apă și aer între firișoare', 312, 200, '#bfdbfe', 20),
  et('sl4', 'viețuitoare: râme, insecte, unele foarte mici', 312, 270, '#fecdd3', 20),
  ob('sl5', '🪱', '', 312, 350, 50),
];
const FORMARE = rand([['fo1', '⛰️', 'roca'], ['fo2', '🌡️', 'soare, ger, apă, rădăcini'], ['fo3', '🪨', 'bucăți mici'], ['fo4', '🟫', 'sol, după sute de ani']], 150, { m: 70 });
const TIPURI = [
  ob('ti1', '🏖️', 'nisipos', 110, 110, 76), et('ti1t', 'apa trece repede', 110, 210, '#fde68a', 18),
  ob('ti2', '🧱', 'argilos', 312, 110, 76), et('ti2t', 'ține apa, face noroi', 312, 210, '#fed7aa', 18),
  ob('ti3', '🌱', 'cu mult humus', 514, 110, 76), et('ti3t', 'fertil, bun de grădină', 514, 210, '#bbf7d0', 18),
  et('ti4', 'cernoziomul: solul negru și fertil din câmpii', 312, 320, '#d6b896', 20),
];
const PAHARE = [
  et('pa1', '100 de pahare cu toată apa Pământului', 312, 50, '#f8fafc', 22),
  et('pa2', '97: apă sărată, în mări și oceane', 312, 130, '#c7d2fe', 24),
  et('pa3', '3: apă dulce', 312, 210, '#bfdbfe', 24),
  et('pa4', 'din ea, cea mai mare parte: înghețată în ghețari', 312, 290, '#e0f2fe', 20),
];
const SURSE = [
  et('s0', 'APE DE SUPRAFAȚĂ', 170, 50, '#bfdbfe', 22), et('s9', 'APE SUBTERANE', 454, 50, '#d6b896', 22),
  et('s1', 'pâraie și râuri', 170, 130, '#e0f2fe'), et('s2', 'lacuri', 170, 200, '#e0f2fe'), et('s3', 'mări și oceane', 170, 270, '#e0f2fe'),
  et('s4', 'apa de sub pământ', 454, 130, '#f5f0e6'), et('s5', 'o scoatem prin fântâni', 454, 200, '#f5f0e6'), et('s6', 'iese singură prin izvoare', 454, 270, '#f5f0e6'),
];
const LACURI = [ob('la1', '🏞️', 'lac natural', 130, 130, 90), ob('la2', '🧱', 'lac de acumulare: baraj', 312, 130, 90), ob('la3', '🫧', 'izvor de apă minerală', 494, 130, 90), et('la4', 'exemplu: lacul Vidraru, pe Argeș', 312, 290, '#bfdbfe', 22)];
const PALNII = (txt1 = '', txt2 = '') => [
  ob('pn1', '🏖️', 'pâlnia cu nisip', 170, 120, 100), ob('pn2', '🟫', 'pâlnia cu pământ cu humus', 454, 120, 100),
  ...(txt1 ? [et('pn3', txt1, 170, 270, '#fde68a', 20), et('pn4', txt2, 454, 270, '#bbf7d0', 20)] : [et('pn5', 'turnăm câte un pahar de apă', 312, 290, '#f8fafc', 22)]),
];
const PLANTARE = [ob('pt1', '🌵', 'cactusul', 170, 140, 110), ob('pt2', '🍅', 'roșia', 454, 140, 110), et('pt3', 'Ce sol îi trebuie fiecăreia?', 312, 310, '#f8fafc', 22)];
const DRUM = [
  ob('dr1', '🏞️', 'râu, lac, puț', 70, 110, 56), ob('dr2', '🏭', 'stația de tratare', 190, 110, 56), ob('dr3', '🚰', 'robinetul', 310, 110, 56),
  ob('dr4', '🕳️', 'canalizarea', 430, 110, 56), ob('dr5', '🏭', 'stația de epurare', 550, 110, 56),
  et('dr6', 'tratare: o face bună de băut', 190, 260, '#bbf7d0', 18), et('dr7', 'epurare: curăță apa murdară', 490, 260, '#bfdbfe', 18),
];
const GRADINA = rand([['g1', '☀️', 'loc însorit'], ['g2', '🟫', 'sol cu humus'], ['g3', '🪱', 'râme'], ['g4', '💧', 'apă aproape']], 150, { m: 74 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Apa, aerul și solul se numesc factori de mediu, pentru că de ei depinde viața oricărei plante și a oricărui animal. Azi îi cercetăm ca oamenii de știință, cu experimente.', s: { obiecte: FACTORI } },
  { c: 'C', poza: 'gandeste', t: 'Știu că avem nevoie de aer ca să respirăm și de apă ca să bem. Dar de sol de ce avem nevoie?' },
  { c: 'B', poza: 'arata', t: 'Din sol cresc plantele care ne hrănesc pe noi și pe animale. Lumina și căldura soarelui sunt și ele factori de mediu. Dacă lipsește unul, viața are de suferit: o plantă fără apă se ofilește, iar una ținută în întuneric se îngălbenește.', s: { obiecte: PLANTE } },
  { c: 'B', q: { text: 'Care dintre acestea este un factor de mediu?', var: ['lumina soarelui', 'televizorul', 'bicicleta'], corect: 'lumina soarelui', bine: 'Bravo! Lumina, căldura, apa, aerul și solul sunt factori de mediu.', rau: 'Televizorul și bicicleta sunt făcute de om. Lumina soarelui este un factor de mediu, de care depind plantele.' }, s: { obiecte: FACTORI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Aerul este un amestec de gaze. Cea mai mare parte, cam patru părți din cinci, este azot. Cam o parte din cinci este oxigen, gazul de care avem nevoie ca să respirăm. Mai sunt puțin dioxid de carbon și vapori de apă.', s: { obiecte: AER } },
  { c: 'B', poza: 'arata', t: 'Oamenii și animalele iau oxigen din aer și dau afară dioxid de carbon. Plantele, la lumină, fac invers: iau dioxid de carbon și dau oxigen. Așa, pădurile împrospătează aerul pe care îl respirăm.', s: { obiecte: SCHIMB } },
  { c: 'B', q: { text: 'Ce gaz dau plantele în aer, la lumină?', var: ['oxigen', 'fum', 'dioxid de carbon'], corect: 'oxigen', bine: 'Corect! Plantele iau dioxid de carbon și dau oxigen, de care avem nevoie noi.', rau: 'Noi dăm afară dioxid de carbon. Plantele, la lumină, îl iau și dau în schimb oxigen.' }, s: { obiecte: SCHIMB } },
  { c: 'B', poza: 'arata', t: 'Poți vedea asta cu ochii tăi. Pune o frunză proaspătă într-un pahar cu apă și lasă-l câteva ore la soare. Pe frunză apar bule mici de gaz, iar o parte din ele sunt oxigen.', s: { obiecte: FRUNZA } },
  { c: 'B', poza: 'arata', t: 'Acum, solul: stratul afânat de la suprafața uscatului, în care cresc plantele. El are pietricele, nisip și argilă, adică roci mărunțite, plus humus, apă și aer. În sol trăiesc și o mulțime de viețuitoare, de la râme la unele atât de mici încât nu le vezi.', s: { obiecte: SOL } },
  { c: 'B', poza: 'arata', t: 'Solul se formează foarte încet. Soarele, gerul, apa și rădăcinile sfărâmă rocile în bucăți tot mai mici, timp de sute de ani. Frunzele și viețuitoarele moarte putrezesc și formează humusul, care face solul fertil.', s: { obiecte: FORMARE } },
  { c: 'B', poza: 'arata', t: 'Solurile nu sunt toate la fel. Solul nisipos lasă apa să treacă repede și se usucă ușor. Solul argilos ține apa și se face noroi lipicios. Solul negru și foarte fertil din câmpiile noastre, plin de humus, se numește cernoziom.', s: { obiecte: TIPURI } },
  { c: 'B', q: { text: 'Ce sol ține apa și se face noroi lipicios?', var: ['argilos', 'nisipos', 'pietros'], corect: 'argilos', bine: 'Bravo! Argila are firișoare foarte fine, care țin apa strâns.', rau: 'Nisipul lasă apa să treacă repede. Solul argilos o ține și se face noroi lipicios.' }, s: { obiecte: TIPURI } },
  { c: 'B', poza: 'arata', t: 'Acum, apa. Imaginează-ți o sută de pahare cu toată apa Pământului. Cam nouăzeci și șapte sunt cu apă sărată, din mări și oceane. Doar trei sunt cu apă dulce, iar cea mai mare parte din ea e înghețată în ghețari.', s: { obiecte: PAHARE } },
  { c: 'B', poza: 'arata', t: 'Apele de suprafață se văd: pâraie, râuri, lacuri, mări. Apele subterane stau sub pământ, unde se adună apa de ploaie strecurată prin sol. Ajungem la ele prin fântâni, sau ies singure la suprafață, prin izvoare.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'Unele lacuri sunt naturale. Altele sunt făcute de oameni, cu un baraj pe un râu, și se numesc lacuri de acumulare, ca lacul Vidraru. Unele izvoare dau apă minerală, cu săruri luate din roci. România are foarte multe astfel de izvoare.', s: { obiecte: LACURI } },
  { c: 'B', q: { text: 'Cum se numește un lac făcut de oameni cu un baraj?', var: ['lac de acumulare', 'lac natural', 'izvor'], corect: 'lac de acumulare', bine: 'Corect! Barajul oprește râul, iar apa se adună în spatele lui. Din ea se face și curent.', rau: 'Lacul făcut de oameni, cu un baraj pe un râu, se numește lac de acumulare.' }, s: { obiecte: LACURI } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum facem împreună un experiment. Într-o pâlnie punem nisip, în alta pământ de grădină cu humus. Turnăm în fiecare câte un pahar de apă. Prin care crezi că trece apa mai repede?', s: { obiecte: PALNII() } },
  { c: 'C', poza: 'gandeste', t: 'Prin nisip! Grăunțele lui sunt mari, iar între ele sunt spații largi.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Prin nisip, apa curge repede și aproape toată. Pământul cu humus ține o parte din apă, ca un burete. De aceea, plantele din solul cu humus au apă mai multe zile după ploaie.', s: { obiecte: PALNII('apa trece repede', 'apa e ținută ca de un burete') } },
  { c: 'B', poza: 'arata', t: 'Acum aplici tu ce ai văzut. Unde ai planta un cactus și unde o roșie?', s: { obiecte: PLANTARE } },
  { c: 'C', poza: 'gandeste', t: 'Cactusul în pământul cu humus, că e mai bun, iar roșia în nisip.' },
  { c: 'B', poza: 'arata', t: 'Invers! Cactusul vine din deșert, iar rădăcinile lui putrezesc dacă stau mult în apă, așa că îi place solul nisipos. Roșia are nevoie de multă apă și hrană, deci de un sol cu humus.' },
  { c: 'B', q: { text: 'De ce se usucă repede solul nisipos după ploaie?', var: ['lasă apa să treacă', 'are prea mult humus', 'e prea rece'], corect: 'lasă apa să treacă', bine: 'Bravo! Între grăunțele mari de nisip apa se scurge repede, mai jos.', rau: 'Solul nisipos are grăunțe mari, cu spații largi între ele. Apa trece repede prin el și se scurge.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: apa limpede nu înseamnă apă potabilă. Apa de băut e curățată, dezinfectată și verificată. Nici dintr-un izvor necunoscut nu bem, decât dacă un panou arată că apa e potabilă.', s: { obiecte: [ob('c1', '🚰', 'potabilă: verificată', 200, 150, 110), ob('c2', '🏞️', 'limpede, dar neverificată', 424, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: apa de mare nu potolește setea. Sarea din ea îl face pe om și mai însetat, chiar dacă e înconjurat de apă. Ca s-o poți bea, apa de mare trebuie întâi desărată, în fabrici speciale.', s: { obiecte: [ob('m1', '🌊', 'apă sărată', 200, 150, 110), ob('m2', '🏭', 'desărare în fabrică', 424, 150, 110)] } },
  { c: 'B', q: { text: 'Un naufragiat pe o plută are doar apă de mare. Poate s-o bea?', var: ['nu, îl însetează', 'da, e tot apă', 'da, dacă e rece'], corect: 'nu, îl însetează', bine: 'Corect! Sarea din apa de mare îi face mai multă sete și îi face rău.', rau: 'Apa de mare e prea sărată. Cine o bea devine și mai însetat.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: aerul nu este doar oxigen. Cea mai mare parte din el e azot. Și încă una: ghețarii, chiar dacă unii stau lângă oceane, sunt din apă dulce, făcută din zăpadă tasată.', s: { obiecte: [ob('a1', '💨', 'aerul: mai ales azot', 200, 150, 110), ob('a2', '🏔️', 'ghețarul: apă dulce', 424, 150, 110)] } },
  { c: 'B', q: { text: 'Ce gaz este cel mai mult în aer?', var: ['azotul', 'oxigenul', 'vaporii de apă'], corect: 'azotul', bine: 'Bravo! Azotul înseamnă cam patru părți din cinci din aer. Oxigenul, cam o parte din cinci.', rau: 'Mulți cred că e oxigenul, dar cel mai mult în aer este azotul, cam patru părți din cinci.' }, s: { obiecte: AER } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum urmărim drumul apei până la robinetul tău. Apa e luată dintr-un râu, dintr-un lac sau din adânc, prin puțuri. La stația de tratare e curățată și verificată, apoi curge prin conducte până la noi.', s: { obiecte: cu(DRUM, ['dr1', 'dr2', 'dr3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După ce o folosim, apa murdară pleacă prin canalizare la stația de epurare. Acolo e curățată, apoi e trimisă înapoi în râu. Așa, aceeași apă e folosită din nou și din nou.', s: { obiecte: cu(DRUM, ['dr4', 'dr5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde e făcută apa bună de băut, înainte să ajungă la robinet?', var: ['la stația de tratare', 'la stația de epurare', 'în canalizare'], corect: 'la stația de tratare', bine: 'Corect! Tratarea face apa potabilă. Epurarea curăță apa murdară, după ce am folosit-o.', rau: 'Stația de epurare curăță apa murdară, după folosire. Apa de băut se pregătește la stația de tratare.' }, s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Ultima misiune: clasa vrea o grădină de legume în curtea școlii. Alegem un loc însorit, cu sol afânat și închis la culoare, plin de humus și de râme, aproape de o sursă de apă pentru udat.', s: { obiecte: GRADINA } },
  { c: 'B', q: { text: 'Care loc e cel mai bun pentru grădina de legume?', var: ['însorit, cu humus', 'umbrit, cu nisip', 'pe beton, la soare'], corect: 'însorit, cu humus', bine: 'Bravo! Legumele au nevoie de lumină, de apă și de un sol fertil, cu humus.', rau: 'Legumele au nevoie de lumină și de un sol fertil. Locul bun e însorit, cu sol plin de humus.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Apa, aerul și solul lucrează împreună. Dacă unul lipsește sau e poluat, plantele, animalele și oamenii au de suferit.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am cercetat azi.', s: { obiecte: [], card: { titlu: '⭐ Apa, aerul și solul', randuri: ['Apa, aerul, solul, lumina și căldura sunt factori de mediu.', 'Aerul e un amestec de gaze: mai ales azot, apoi oxigen.', 'Solul: roci mărunțite, humus, apă, aer și viețuitoare. Humusul îl face fertil.', 'Apa e mai ales sărată. Apa dulce: ape de suprafață și ape subterane.', 'Apa potabilă vine de la stația de tratare. Nu bem apă neverificată.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Aerul e un amestec de gaze. Solul are roci mărunțite, humus, apă și aer. Apa dulce e de suprafață sau subterană.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care este o apă subterană?', null, 'apa din fântână', ['apa din lac', 'apa din mare'], 'Fântâna ajunge la apa de sub pământ.'),
    b('Apa mărilor și a oceanelor este...', null, 'sărată', ['dulce', 'potabilă'], 'Mările și oceanele au apă sărată, care nu se bea.'),
    b('Ce dau plantele în aer, la lumină?', null, 'oxigen', ['fum', 'praf'], 'Plantele iau dioxid de carbon și dau oxigen.'),
    // mediu
    e('Ce face solul fertil?', null, 'humusul', ['nisipul', 'pietricelele'], 'Humusul se formează din resturi putrezite de plante și animale și hrănește plantele.'),
    e('Ce este lacul Vidraru?', null, 'un lac de acumulare', ['o mare', 'un ghețar'], 'Lacul Vidraru s-a format în spatele unui baraj, pe râul Argeș.'),
    e('Unde se curăță apa murdară din canalizare?', null, 'la stația de epurare', ['la stația de tratare', 'la fântână'], 'Stația de epurare curăță apa murdară. Stația de tratare face apa bună de băut.'),
    // de gândire
    e('Dacă toată apa Pământului ar fi 100 de pahare, cam câte ar fi cu apă sărată?', 'Dacă toată apa Pământului ar fi o sută de pahare, cam câte ar fi cu apă sărată?', 97, [50, 3, 30], 'Aproape toată apa Pământului e în mări și oceane.'),
    e('În ce sol plantezi un cactus?', null, 'în sol nisipos', ['în argilă udă', 'într-o baltă'], 'Cactusul vine din deșert. Rădăcinile lui nu suportă apa care stă pe loc.'),
  ];
}
