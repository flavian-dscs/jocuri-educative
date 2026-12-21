// Muzică și mișcare, clasa a IV-a (varianta Integrală): Vocile oamenilor și instrumentele muzicale — toată lecția de la
// școală, spusă concis. Ce știm deja: înălțimea, durata, tăria sunetului. Timbrul („culoarea” sunetului); sunetele din
// mediul înconjurător. Vocea de copil, de femeie, de bărbat; vocea băieților se îngroașă când cresc; grija pentru voce.
// Cântăm împreună: solistul, duetul, corul și vocile lui (soprane, alto, tenori, bași). De la jucăriile muzicale (și cele
// făcute de noi) la orchestră: familiile după felul în care scot sunetul, pianul, dirijorul și așezarea orchestrei;
// instrumentul mai mare sună, de obicei, mai jos. Instrumente populare românești (nai, fluier, bucium, cobză, țambal),
// taraful, fanfara. Exersăm: ghicitori de timbru, orchestra clasei. Capcane: timbrul nu e tăria, flautul, tare nu e jos.
// Varianta De bază: cl4-muzica-voci-instrumente. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-voci-instrumente-integral', baza: 'cl4-muzica-voci-instrumente', titlu: 'Vocile oamenilor și instrumentele muzicale', icon: '🎻', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-voci-instrumente'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Timbrul', 'Vocile oamenilor', 'Cântăm împreună: corul', 'De la jucării la orchestră', 'Instrumente populare', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const ALBT = (k, w, x, y, m = 20) => ({ k, w, m, c: '#ffffff', x, y });
const INSUSIRI = (cu = false) => [
  et('i1', 'înălțimea: înalt sau jos', 312, 70, '#fffbea', 22), et('i2', 'durata: lung sau scurt', 312, 140, '#fffbea', 22), et('i3', 'tăria: tare sau încet', 312, 210, '#fffbea', 22),
  ...(cu ? [{ ...et('i4', 'timbrul: culoarea sunetului', 312, 290, GALBEN, 24), lumina: true }] : []),
];
const MEDIU = [ob('m1', '🌧️', 'ploaia', 100), ob('m2', '🔔', 'clopotul', 245), ob('m3', '🐕', 'cățelul', 390), ob('m4', '👣', 'pașii', 530)];
const VOCI = (lum = -1) => [['v1', '👧', 'copil', 'cea mai înaltă', 90], ['v2', '👩', 'femeie', 'înaltă, plină', 175], ['v3', '👨', 'bărbat', 'cea mai joasă', 260]].flatMap(([k, e, l, d, y], i) => [
  { ...ob(k, e, '', 120, y, 60), lumina: i === lum },
  et(`${k}n`, l, 240, y, i === lum ? GALBEN : '#fffbea'),
  ALBT(`${k}d`, d, 430, y, 22),
]);
const IMPREUNA = [ob('a1', '🙋', 'solistul: singur', 110, 150, 70), ob('a2', '👫', 'duetul: doi', 312, 150, 70), ob('a3', '👧👦👩👨', 'corul: mulți', 514, 150, 50)];
// Vocile corului, de sus în jos
const COR = (lum = []) => [['c1', 'soprane', 'femei, copii: cele mai înalte', ROZ], ['c2', 'alto', 'femei, copii: mai joase', ROZ], ['c3', 'tenori', 'bărbați: mai înalte', ALBASTRU], ['c4', 'bași', 'bărbați: cele mai joase', ALBASTRU]].flatMap(([k, a, b, bg], i) => [
  { ...et(`${k}a`, a, 120, 70 + i * 72, bg), lumina: lum.includes(i) }, ALBT(`${k}b`, b, 390, 70 + i * 72, 21),
]);
const JUCARII = [ob('j1', '🔔', 'clopoței', 100, 120, 64), ob('j2', '🥁', 'tobiță', 245, 120, 64), et('j3', 'maracas', 390, 120, '#fffbea'), et('j4', 'triangul', 530, 120, '#fffbea'), et('j5', 'cutie cu boabe = maracas', 312, 250, VERDE, 22)];
const FAMILII = [['f1', 'Coarde', 'cu arcușul sau ciupite', 'vioară, violă, violoncel, contrabas', GALBEN], ['f2', 'Suflători de lemn', 'suflăm', 'flaut, clarinet, oboi, fagot', VERDE], ['f3', 'Suflători de alamă', 'suflăm, cu buzele vibrând', 'trompetă, corn, trombon, tubă', ALBASTRU], ['f4', 'Percuție', 'lovim', 'timpane, tobe, xilofon, talgere', ROZ]];
const familii = (lum = -1, cum = false) => FAMILII.flatMap(([k, a, c, b, bg], i) => [{ ...et(`${k}a`, a, 130, 70 + i * 72, bg, 20), lumina: i === lum }, ALBT(`${k}b`, cum ? c : b, 420, 70 + i * 72)]);
// Așezarea orchestrei, privită de sus: dirijorul jos, coardele în față, percuția în spate.
const SCENA = [et('s4', 'percuție', 312, 60, ROZ), et('s3', 'suflători de alamă', 312, 115, ALBASTRU), et('s2', 'suflători de lemn', 312, 170, VERDE), et('s1a', 'viori', 150, 230), et('s1b', 'violoncele, contrabași', 470, 230), ob('dir', '🙋', 'dirijorul', 312, 300, 44)];
const MARIMI = [ob('i1', '🎻', 'vioara: sus', 130, 170, 60), ob('i2', '🎻', 'violoncelul', 312, 170, 100), ob('i3', '🎻', 'contrabasul: jos', 494, 170, 140)];
const POPULARE_SUFLAT = [et('p1', 'naiul: tuburi de lungimi diferite', 312, 80, VERDE, 22), et('p2', 'fluierul: tub de lemn, cu găuri', 312, 160, VERDE, 22), et('p3', 'buciumul: tub lung, la păstori', 312, 240, VERDE, 22)];
const POPULARE_COARDE = [et('p4', 'cobza: coarde ciupite', 312, 100, GALBEN, 24), et('p5', 'țambalul: coarde lovite cu ciocănele', 312, 190, GALBEN, 22)];
const FORMATII = [ob('t1', '🎻', 'taraful: muzică populară', 160, 130, 80), ob('t2', '🎺', 'fanfara: alamă și percuție', 464, 130, 80), ALBT('t3', 'vioară, țambal, acordeon, contrabas', 160, 260, 17), ALBT('t4', 'cântă adesea în aer liber', 464, 260, 17)];
const CLASA = [ob('o1', '🔔', 'clopoțeii', 110, 150, 70), ob('o2', '🥁', 'tobițele', 250, 150, 70), ob('o3', '👧👦', 'vocile', 390, 150, 60), ob('o4', '🙋', 'dirijorul', 530, 150, 70)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi parcurgem toată lecția despre vocile oamenilor și instrumentele muzicale: de la sunetele din jur până la orchestră.', s: { obiecte: [ob('ur', '👂', '', 312, 160, 130)] } },
  { c: 'C', poza: 'gandeste', t: 'Cu ochii închiși, cum pot ghici ce sună?' },
  { c: 'B', poza: 'arata', t: 'Ascultând cu atenție. Fiecare sunet are ceva numai al lui. Întâi ne amintim ce știm despre sunete.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja trei însușiri ale sunetului. Înălțimea: sunetul e înalt sau jos. Durata: e lung sau scurt. Tăria: e tare sau încet.', s: { obiecte: INSUSIRI() } },
  { c: 'B', q: { text: 'Un sunet ține mult, altul ține puțin. Prin ce se deosebesc?', var: ['prin durată', 'prin înălțime', 'prin tărie'], corect: 'prin durată', bine: 'Corect! Lung sau scurt ține de durată.', rau: 'Înălțimea spune înalt sau jos, tăria spune tare sau încet. Lung sau scurt este durata.' } },
  { c: 'B', q: { text: 'Cânți întâi încet, apoi tare. Ce schimbi?', var: ['tăria', 'durata', 'înălțimea'], corect: 'tăria', bine: 'Bravo! Tare sau încet ține de tăria sunetului.', rau: 'Încet și tare sunt despre tăria sunetului, nu despre durată sau înălțime.' } },

  // Timbrul
  { cap: 2, c: 'B', poza: 'arata', t: 'Azi aflăm a patra însușire: timbrul, adică culoarea sunetului. După timbru recunoaștem cine cântă sau ce sună, chiar fără să vedem.', s: { obiecte: INSUSIRI(true) } },
  { c: 'B', poza: 'arata', t: 'Vioara și flautul pot cânta aceeași notă, la fel de lung și la fel de tare. Și totuși le deosebim imediat, pentru că au timbru diferit.', s: { obiecte: [ob('v', '🎻', 'vioara', 180, 150, 90), et('eg', '=', 312, 150, '#fffbea', 30), ob('f', '🪈', 'flautul', 444, 150, 90)] } },
  { c: 'B', q: { text: 'Vioara și flautul cântă aceeași notă. După ce le deosebim?', var: ['după timbru', 'după înălțime', 'după durată'], corect: 'după timbru', bine: 'Corect! Nota e aceeași, dar culoarea sunetului diferă.', rau: 'Înălțimea e aceeași, pentru că e aceeași notă. Le deosebim după timbru, culoarea sunetului.' } },
  { c: 'B', poza: 'arata', t: 'Și sunetele din jur au timbru. Ploaia răpăie, clopotul răsună lung, cățelul latră, pașii tropăie. Pe fiecare îl recunoaștem după timbrul lui.', s: { obiecte: MEDIU } },
  { c: 'C', poza: 'bucuros', t: 'Atunci de asta o recunosc pe bunica la telefon din primul cuvânt!' },
  { c: 'B', q: { text: 'Cu ochii închiși, recunoști vocea mamei. După ce?', var: ['după timbru', 'după tempo', 'după măsură'], corect: 'după timbru', bine: 'Bravo! Fiecare voce are timbrul ei.', rau: 'Tempoul și măsura țin de muzică. O voce o recunoaștem după timbru, culoarea ei.' } },

  // Vocile oamenilor
  { cap: 3, c: 'B', poza: 'arata', t: 'Vocea omului este primul instrument muzical. Vocea de copil este cea mai înaltă și mai subțire. Vocea de femeie este tot înaltă, dar mai plină. Vocea de bărbat este cea mai joasă și mai groasă.', s: { obiecte: VOCI() } },
  { c: 'C', poza: 'gandeste', t: 'Fratele meu mai mare are acum o voce mai groasă decât anul trecut!' },
  { c: 'B', poza: 'bucuros', t: 'Așa crește vocea băieților: când se fac mari, ea coboară și se îngroașă, devenind treptat voce de bărbat. E ceva firesc. La copii mici, fetele și băieții au voci asemănătoare.', s: { obiecte: VOCI(2) } },
  { c: 'B', q: { text: 'Care voce este, de obicei, cea mai joasă?', var: ['vocea de bărbat', 'vocea de copil', 'vocea de femeie'], corect: 'vocea de bărbat', bine: 'Bravo! Vocea de bărbat este cea mai joasă și mai groasă.', rau: 'Vocea de copil e cea mai înaltă, apoi vine vocea de femeie. Cea mai joasă este vocea de bărbat.' } },
  { c: 'B', poza: 'arata', t: 'Vocea trebuie îngrijită. Nu țipăm, nu forțăm vocea când suntem răgușiți și cântăm cu glas firesc, nu strigat.', s: { obiecte: [ob('g', '🗣️', 'glas firesc, fără țipete', 312, 150, 100)] } },
  { c: 'B', q: { text: 'Care voce este, de obicei, cea mai înaltă?', var: ['vocea de copil', 'vocea de bărbat', 'vocea de femeie'], corect: 'vocea de copil', bine: 'Corect! Vocea de copil e cea mai înaltă și mai subțire.', rau: 'Vocea de bărbat e cea mai joasă. Cea mai înaltă și subțire este vocea de copil.' }, s: { obiecte: VOCI(0) } },

  // Cântăm împreună: corul
  { cap: 4, c: 'B', poza: 'arata', t: 'Cine cântă singur se numește solist. Doi cântăreți care cântă împreună formează un duet. Mai mulți oameni care cântă împreună formează un cor, condus de un dirijor.', s: { obiecte: IMPREUNA } },
  { c: 'B', poza: 'arata', t: 'Într-un cor mare, vocile se împart pe grupe. Sopranele au vocile cele mai înalte, iar altistele cântă puțin mai jos. Tenorii sunt bărbații cu voci mai înalte, iar bașii au vocile cele mai joase.', s: { obiecte: COR() } },
  { c: 'B', q: { text: 'Care grupă din cor are vocile cele mai joase?', var: ['bașii', 'sopranele', 'tenorii'], corect: 'bașii', bine: 'Bravo! Bașii sunt bărbații cu cele mai joase voci.', rau: 'Sopranele sunt cele mai înalte. Dintre bărbați, tenorii cântă mai sus, iar bașii cel mai jos.' }, s: { obiecte: COR([3]) } },
  { c: 'B', q: { text: 'Doi copii cântă împreună un cântec. Cum se numește?', var: ['duet', 'cor', 'orchestră'], corect: 'duet', bine: 'Corect! Doi cântăreți formează un duet.', rau: 'Corul are mulți cântăreți. Doi cântăreți împreună formează un duet.' }, s: { obiecte: IMPREUNA } },

  // De la jucării la orchestră
  { cap: 5, c: 'B', poza: 'arata', t: 'Primele instrumente ale copiilor sunt jucăriile muzicale: clopoțeii, tobița, maracasul, triangulul. Poți face și tu unul: o cutie închisă, cu boabe de fasole, sună ca un maracas.', s: { obiecte: JUCARII } },
  { c: 'B', poza: 'arata', t: 'Cele mai multe instrumente cântă împreună în orchestră, în patru familii. Coardele: vioara, viola, violoncelul, contrabasul. Suflătorii de lemn: flautul, clarinetul, oboiul, fagotul. Suflătorii de alamă: trompeta, cornul, trombonul, tuba. Percuția: timpanele, tobele, xilofonul, talgerele.', s: { obiecte: familii() } },
  { c: 'B', poza: 'arata', t: 'Familiile se deosebesc prin felul în care scot sunetul. La coarde, frecăm coardele cu arcușul sau le ciupim. La suflători, suflăm, iar la alămuri buzele vibrează pe muștiuc. La percuție, lovim.', s: { obiecte: familii(-1, true) } },
  { c: 'B', q: { text: 'La ce familie scoatem sunetul lovind instrumentul?', var: ['percuția', 'coardele', 'suflătorii de lemn'], corect: 'percuția', bine: 'Corect! Tobele, timpanele și xilofonul se lovesc.', rau: 'La coarde frecăm sau ciupim, la suflători suflăm. Lovim instrumentele de percuție.' }, s: { obiecte: familii(3, true) } },
  { c: 'B', poza: 'arata', t: 'Pianul pare doar un instrument cu clape. Dar în interiorul lui sunt coarde. Când apăsăm o clapă, un ciocănel lovește coarda și o face să sune.', s: { obiecte: [ob('pi', '🎹', 'clapa → ciocănelul → coarda', 312, 160, 110)] } },
  { c: 'B', poza: 'arata', t: 'Orchestra o conduce dirijorul, cu mâinile și adesea cu o baghetă. El arată timpii, nuanțele și intrările. Coardele stau în față, aproape de el, iar percuția, de obicei, în spate.', s: { obiecte: SCENA } },
  { c: 'B', q: { text: 'Din ce familie face parte trompeta?', var: ['suflătorii de alamă', 'coardele', 'percuția'], corect: 'suflătorii de alamă', bine: 'Corect! Trompeta se suflă, iar buzele vibrează pe muștiuc.', rau: 'Trompeta se cântă suflând, iar corpul ei e din alamă. Face parte din suflătorii de alamă.' }, s: { obiecte: familii(2) } },
  { c: 'B', poza: 'arata', t: 'O regulă utilă: instrumentul mai mare sună, de obicei, mai jos. Vioara sună sus, violoncelul mai jos, contrabasul cel mai jos. La fel, trompeta sună mai sus decât tuba.', s: { obiecte: MARIMI } },
  { c: 'B', q: { text: 'Care sună mai jos: trompeta sau tuba?', var: ['tuba', 'trompeta', 'la fel'], corect: 'tuba', bine: 'Bravo! Tuba e mult mai mare, deci sună mai jos.', rau: 'Tuba este mult mai mare decât trompeta, iar instrumentul mai mare sună, de obicei, mai jos.' } },

  // Instrumente populare
  { cap: 6, c: 'B', poza: 'arata', t: 'Și muzica populară românească are instrumentele ei. Naiul are tuburi de lungimi diferite, lipite unul lângă altul, și se cântă suflând. Fluierul e un tub de lemn, cu găuri. Buciumul e un tub foarte lung, folosit de păstori la munte.', s: { obiecte: POPULARE_SUFLAT } },
  { c: 'B', poza: 'arata', t: 'Cobza are coarde pe care le ciupim. Țambalul are multe coarde întinse pe o cutie, lovite cu două ciocănele.', s: { obiecte: POPULARE_COARDE } },
  { c: 'B', q: { text: 'Ce instrument popular are tuburi de lungimi diferite, lipite unul lângă altul?', var: ['naiul', 'cobza', 'țambalul'], corect: 'naiul', bine: 'Corect! Naiul se cântă suflând, pe rând, în tuburile lui.', rau: 'Cobza și țambalul au coarde. Instrumentul cu tuburi lipite este naiul.' }, s: { obiecte: POPULARE_SUFLAT } },
  { c: 'B', poza: 'arata', t: 'La sate și la nunți cântă taraful: o formație mică, cu vioară, țambal, acordeon și contrabas. Vioara cântă melodia, celelalte o însoțesc. Fanfara are suflători de alamă și percuție și cântă adesea în aer liber.', s: { obiecte: FORMATII } },
  { c: 'B', q: { text: 'Cum se numește formația mică de muzică populară, cu vioară și țambal?', var: ['taraf', 'cor', 'duet'], corect: 'taraf', bine: 'Bravo! Taraful cântă la sate, la nunți și la sărbători.', rau: 'Corul are cântăreți, duetul are doi. Formația cu vioară, țambal și acordeon este taraful.' } },
  { c: 'B', q: { text: 'Cum scoate sunetul țambalul?', var: ['coardele sunt lovite cu ciocănele', 'coardele sunt frecate cu arcușul', 'suflăm în el'], corect: 'coardele sunt lovite cu ciocănele', bine: 'Corect! Ca la pian, coardele sunt lovite, dar aici chiar de mâna cântărețului.', rau: 'Țambalul are coarde, iar cântărețul le lovește cu două ciocănele.' }, s: { obiecte: POPULARE_COARDE } },

  // Exersăm împreună
  { cap: 7, c: 'B', poza: 'arata', t: 'Ghicitori de timbru! Sunetul este lung și lin, cântat cu un arcuș, iar instrumentul se ține sub bărbie.', s: { obiecte: [ob('g', '❓', '', 312, 160, 110)] } },
  { c: 'B', q: { text: 'Lung și lin, cu arcuș, ținut sub bărbie. Ce instrument este?', var: ['vioara', 'trompeta', 'toba'], corect: 'vioara', bine: 'Bravo! Vioara se ține sub bărbie și se cântă cu arcușul.', rau: 'Trompeta se suflă, toba se lovește. Instrumentul cu arcuș, ținut sub bărbie, este vioara.' } },
  { c: 'B', q: { text: 'Strălucitor și puternic, de metal, suflat, cu buzele vibrând. Ce instrument este?', var: ['trompeta', 'violoncelul', 'xilofonul'], corect: 'trompeta', bine: 'Corect! Trompeta are un sunet strălucitor și puternic.', rau: 'Instrumentul de metal, suflat, cu sunet strălucitor, este trompeta, din familia alămurilor.' } },
  { c: 'B', poza: 'arata', t: 'Acum facem orchestra clasei! Clopoțeii sună la sfârșitul fiecărui vers. Tobițele bat timpul tare. Vocile cântă melodia. Iar un coleg este dirijorul și arată cine intră.', s: { obiecte: CLASA } },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau să fiu dirijor! Ridic mâna, și intră toată orchestra!' },

  // Capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Prima capcană: timbrul nu este tăria. Dacă vioara cântă încet sau tare, tot vioară se aude. A doua: flautul face parte din suflătorii de lemn, deși azi se face de obicei din metal. Odinioară era din lemn, iar la el buzele nu vibrează pe muștiuc.', s: { obiecte: familii(1) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un copil strigă foarte tare, vocea lui devine joasă?' },
  { c: 'B', q: { text: 'Un copil strigă foarte tare. Vocea lui devine o voce joasă, de bas?', var: ['nu, rămâne înaltă', 'da, devine bas', 'devine voce de femeie'], corect: 'nu, rămâne înaltă', bine: 'Corect! Tare nu înseamnă jos. Vocea copilului rămâne înaltă, doar că e mai puternică.', rau: 'Tăria și înălțimea sunt lucruri diferite. Vocea copilului rămâne înaltă, chiar dacă strigă tare.' } },
  { c: 'B', q: { text: 'Din ce familie face parte flautul?', var: ['suflătorii de lemn', 'suflătorii de alamă', 'percuția'], corect: 'suflătorii de lemn', bine: 'Bravo, ai evitat capcana! Flautul e suflător de lemn.', rau: 'Deși azi e de obicei din metal, flautul face parte din suflătorii de lemn.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Timbrul este culoarea sunetului: după el recunoaștem cine cântă.', 'Voci: copil (cea mai înaltă), femeie, bărbat (cea mai joasă).', 'Solistul cântă singur, duetul în doi, corul în grup mare.', 'În cor: soprane și alto, tenori și bași.', 'Orchestra: coarde, suflători de lemn, suflători de alamă, percuție.', 'Instrumentul mai mare sună, de obicei, mai jos.', 'Instrumente populare: nai, fluier, bucium, cobză, țambal.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['timbru: culoarea sunetului', 'solist: cel care cântă singur', 'duet: doi cântăreți împreună', 'dirijor: conduce corul sau orchestra', 'taraf: formație mică de muzică populară', 'fanfară: formație de alămuri și percuție'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Sunetul are înălțime, durată, tărie și timbru. Timbrul este culoarea sunetului: după el recunoaștem cine cântă sau ce sună.',
    'Vocea de copil e cea mai înaltă, vocea de femeie e înaltă și plină, vocea de bărbat e cea mai joasă.',
    'Solistul cântă singur, duetul are doi cântăreți, corul are mulți. Corul și orchestra sunt conduse de dirijor.',
    'Vocile corului: soprane și alto (femei, copii), tenori și bași (bărbați).',
    'Orchestra are patru familii: coarde, suflători de lemn, suflători de alamă, percuție.',
    'Instrumentul mai mare sună, de obicei, mai jos (contrabasul mai jos decât vioara, tuba mai jos decât trompeta).',
    'Instrumente populare românești: naiul, fluierul, buciumul (suflat), cobza (coarde ciupite), țambalul (coarde lovite).',
  ],
  cuvinte: [
    { cuvant: 'timbru', sens: 'culoarea sunetului' },
    { cuvant: 'solist', sens: 'cel care cântă singur' },
    { cuvant: 'duet', sens: 'doi cântăreți care cântă împreună' },
    { cuvant: 'dirijor', sens: 'cel care conduce corul sau orchestra' },
    { cuvant: 'taraf', sens: 'formație mică de muzică populară' },
    { cuvant: 'fanfară', sens: 'formație de suflători de alamă și percuție' },
  ],
  intrebari: [
    { q: 'Ce este timbrul?', r: 'Culoarea sunetului, după care recunoaștem cine cântă sau ce sună.' },
    { q: 'Care sunt cele patru familii de instrumente ale orchestrei?', r: 'Coardele, suflătorii de lemn, suflătorii de alamă și percuția.' },
    { q: 'Numește două instrumente populare românești.', r: 'De exemplu: naiul și țambalul (sau fluierul, buciumul, cobza).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Timbrul e culoarea sunetului. Orchestra are coarde, suflători de lemn, suflători de alamă și percuție. Instrumentul mai mare sună, de obicei, mai jos.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Culoarea sunetului, după care recunoaștem cine cântă, este...', null, 'timbrul', ['tempoul', 'măsura']),
    e('Cea mai înaltă voce este, de obicei, vocea de...', null, 'copil', ['bărbat', 'femeie'], 'Copil: cea mai înaltă. Femeie: înaltă, plină. Bărbat: cea mai joasă.'),
    e('Cel care cântă singur se numește...', null, 'solist', ['dirijor', 'duet'], 'Solistul cântă singur, duetul în doi, corul în grup.'),
    e('Vioara face parte din familia...', null, 'coardelor', ['percuției', 'suflătorilor de alamă']),
    // mediu
    e('Cel care conduce orchestra se numește...', null, 'dirijor', ['solist', 'compozitor']),
    e('În cor, vocile cele mai înalte sunt...', null, 'sopranele', ['bașii', 'tenorii'], 'Sopranele și altistele: voci de femei sau copii. Tenorii și bașii: bărbați.'),
    e('Clarinetul face parte din...', null, 'suflătorii de lemn', ['coarde', 'percuție']),
    e('Trombonul face parte din...', null, 'suflătorii de alamă', ['suflătorii de lemn', 'coarde']),
    e('Naiul este un instrument...', null, 'de suflat, cu tuburi', ['cu coarde ciupite', 'de percuție'], 'Naiul are tuburi de lungimi diferite, lipite unul lângă altul.'),
    // de gândire
    e('În pian, când apăsăm o clapă...', null, 'un ciocănel lovește o coardă', ['suflă un tub', 'sună un clopoțel'], 'În interiorul pianului sunt coarde, lovite de ciocănele.'),
    e('Dacă vioara cântă mai încet, timbrul ei...', null, 'rămâne același', ['devine de flaut', 'dispare'], 'Tăria se schimbă, timbrul rămâne.'),
    e('Care instrument sună mai jos?', null, 'contrabasul', ['vioara', 'triangulul'], 'Instrumentul mai mare sună, de obicei, mai jos.'),
    e('Formația cu suflători de alamă și percuție se numește...', null, 'fanfară', ['taraf', 'cor'], 'Fanfara are alămuri și percuție; taraful cântă muzică populară, cu vioară și țambal.'),
    e('Flautul, deși azi e din metal, face parte din...', null, 'suflătorii de lemn', ['suflătorii de alamă', 'percuție'], 'Odinioară flautul era din lemn, iar buzele nu vibrează pe muștiuc.'),
  ];
}
