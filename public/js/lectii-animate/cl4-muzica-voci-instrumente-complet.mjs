// Muzică și mișcare, clasa a IV-a (varianta Completă): Vocile oamenilor și instrumentele muzicale, pe larg – timbrul
// („culoarea” sunetului); sunete din mediul înconjurător; vocea de copil, de femeie, de bărbat; vocile corului (soprane
// și alto, tenori și bași); vocea băieților se îngroașă când cresc; de la jucăriile muzicale la orchestră: familiile după
// felul în care scot sunetul (coarde, suflători de lemn, suflători de alamă, percuție), dirijorul și așezarea orchestrei;
// exersăm: ghicitori de timbru, ordonăm după înălțime; capcane: timbrul nu e tăria, flautul e suflător de lemn deși e din
// metal, pianul are coarde lovite de ciocănele, tare nu înseamnă jos; aplicăm: taraful popular și orchestra clasei.
// Varianta De bază: cl4-muzica-voci-instrumente. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-voci-instrumente-complet', baza: 'cl4-muzica-voci-instrumente', titlu: 'Vocile oamenilor și instrumentele muzicale', icon: '🎻', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-voci-instrumente'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const ALBT = (k, w, x, y, m = 20) => ({ k, w, m, c: '#ffffff', x, y });
const MEDIU = [ob('m1', '🌧️', 'ploaia', 100), ob('m2', '🔔', 'clopotul', 245), ob('m3', '🐕', 'cățelul', 390), ob('m4', '👣', 'pașii', 530)];
const VOCI = (lum = -1) => [['v1', '👧', 'copil', 'cea mai înaltă', 90], ['v2', '👩', 'femeie', 'înaltă, plină', 175], ['v3', '👨', 'bărbat', 'cea mai joasă', 260]].flatMap(([k, e, l, d, y], i) => [
  { ...ob(k, e, '', 120, y, 60), lumina: i === lum },
  et(`${k}n`, l, 240, y, i === lum ? GALBEN : '#fffbea'),
  ALBT(`${k}d`, d, 430, y, 22),
]);
// Vocile corului, de sus în jos
const COR = (lum = []) => [['c1', 'soprane', 'femei, copii: cele mai înalte', ROZ], ['c2', 'alto', 'femei, copii: mai joase', ROZ], ['c3', 'tenori', 'bărbați: mai înalte', ALBASTRU], ['c4', 'bași', 'bărbați: cele mai joase', ALBASTRU]].flatMap(([k, a, b, bg], i) => [
  { ...et(`${k}a`, a, 120, 70 + i * 72, bg), lumina: lum.includes(i) }, ALBT(`${k}b`, b, 390, 70 + i * 72, 21),
]);
const FAMILII = [['f1', 'Coarde', 'cu arcușul sau ciupite', 'vioară, violă, violoncel, contrabas', GALBEN], ['f2', 'Suflători de lemn', 'suflăm', 'flaut, clarinet, oboi, fagot', VERDE], ['f3', 'Suflători de alamă', 'suflăm, cu buzele vibrând', 'trompetă, corn, trombon, tubă', ALBASTRU], ['f4', 'Percuție', 'lovim', 'timpane, tobe, xilofon, talgere', ROZ]];
const familii = (lum = -1, cum = false) => FAMILII.flatMap(([k, a, c, b, bg], i) => [{ ...et(`${k}a`, a, 130, 70 + i * 72, bg, 20), lumina: i === lum }, ALBT(`${k}b`, cum ? c : b, 420, 70 + i * 72)]);
// Așezarea orchestrei, privită de sus: dirijorul jos, coardele în față, percuția în spate.
const SCENA = [et('s4', 'percuție', 312, 60, ROZ), et('s3', 'suflători de alamă', 312, 115, ALBASTRU), et('s2', 'suflători de lemn', 312, 170, VERDE), et('s1a', 'viori', 150, 230), et('s1b', 'violoncele, contrabași', 470, 230), ob('dir', '🙋', 'dirijorul', 312, 300, 44)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Închide ochii și ascultă: poți ghici cine vorbește sau ce sună, fără să vezi? Azi aflăm ce ne ajută să recunoaștem vocile și instrumentele.', s: { obiecte: [ob('ur', '👂', '', 312, 160, 130)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu o recunosc pe bunica la telefon din primul cuvânt!' },
  { c: 'B', poza: 'arata', t: 'Fiecare voce și fiecare instrument are o culoare a sunetului, numai a lui. Însușirea aceasta se numește timbru. Chiar dacă o vioară și un flaut cântă aceeași notă, le deosebim după timbru.', s: { obiecte: [ob('ur', '👂', '', 160, 160, 110), et('tb', 'timbrul = culoarea sunetului', 410, 160)] } },
  { c: 'B', q: { text: 'Vioara și flautul cântă aceeași notă. După ce le deosebim?', var: ['după timbru', 'după înălțime', 'după durată'], corect: 'după timbru', bine: 'Corect! Nota e aceeași, dar culoarea sunetului diferă.', rau: 'Înălțimea e aceeași, pentru că e aceeași notă. Le deosebim după timbru, culoarea sunetului.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Și sunetele din jur au timbru: ploaia răpăie, clopotul răsună lung, cățelul latră scurt, pașii tropăie. Muzicienii le imită uneori cu instrumentele.', s: { obiecte: MEDIU } },
  { c: 'B', poza: 'arata', t: 'Vocea omului este primul instrument. Vocea de copil este cea mai înaltă și mai subțire. Vocea de femeie este tot înaltă, dar mai plină. Vocea de bărbat este cea mai joasă și mai groasă.', s: { obiecte: VOCI() } },
  { c: 'C', poza: 'gandeste', t: 'Fratele meu mai mare are acum o voce mai groasă decât anul trecut!' },
  { c: 'B', poza: 'bucuros', t: 'Așa crește vocea băieților: când se fac mari, ea coboară și se îngroașă, devenind treptat voce de bărbat. La copii mici, fetele și băieții au voci asemănătoare.', s: { obiecte: VOCI(2) } },
  { c: 'B', poza: 'arata', t: 'Într-un cor mare, vocile se împart pe grupe. Sopranele au vocile cele mai înalte, iar altistele cântă puțin mai jos. Tenorii sunt bărbații cu voci mai înalte, iar bașii au vocile cele mai joase.', s: { obiecte: COR() } },
  { c: 'B', q: { text: 'Care grupă din cor are vocile cele mai joase?', var: ['bașii', 'sopranele', 'tenorii'], corect: 'bașii', bine: 'Bravo! Bașii sunt bărbații cu cele mai joase voci.', rau: 'Sopranele sunt cele mai înalte. Dintre bărbați, tenorii cântă mai sus, iar bașii cel mai jos.' }, s: { obiecte: COR([3]) } },
  { c: 'B', poza: 'arata', t: 'Primele instrumente ale copiilor sunt jucăriile muzicale: clopoțeii, tobița, maracasul, triangulul. Apoi vin instrumentele adevărate, iar cele mai multe cântă împreună în orchestră.', s: { obiecte: [ob('j1', '🔔', 'clopoței', 110), ob('j2', '🥁', 'tobiță', 250), et('j3', 'maracas', 380, 150, '#fffbea'), et('j4', 'triangul', 510, 150, '#fffbea')] } },
  { c: 'B', poza: 'arata', t: 'Orchestra are patru familii de instrumente. Coardele: vioara, viola, violoncelul, contrabasul. Suflătorii de lemn: flautul, clarinetul, oboiul, fagotul. Suflătorii de alamă: trompeta, cornul, trombonul, tuba. Și percuția: timpanele, tobele, xilofonul, talgerele.', s: { obiecte: familii() } },
  { c: 'B', poza: 'arata', t: 'Familiile se deosebesc prin felul în care scot sunetul. La coarde, frecăm coardele cu arcușul sau le ciupim. La suflători, suflăm. La alamă, buzele vibrează pe muștiuc. La percuție, lovim.', s: { obiecte: familii(-1, true) } },
  { c: 'B', poza: 'arata', t: 'Orchestra o conduce dirijorul, cu mâinile și adesea cu o baghetă. El arată timpii, nuanțele și când intră fiecare instrument. Coardele stau în față, aproape de el, iar percuția, de obicei, în spate.', s: { obiecte: SCENA } },
  { c: 'B', q: { text: 'La ce familie scoatem sunetul lovind instrumentul?', var: ['percuția', 'coardele', 'suflătorii de lemn'], corect: 'percuția', bine: 'Corect! Tobele, timpanele și xilofonul se lovesc.', rau: 'La coarde frecăm sau ciupim, la suflători suflăm. Lovim instrumentele de percuție.' }, s: { obiecte: familii(3, true) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Ghicitori de timbru! Ascultă descrierea și ghicește instrumentul. Prima: sunetul este lung și lin, cântat cu un arcuș, iar instrumentul se ține sub bărbie.', s: { obiecte: [ob('g', '❓', '', 312, 160, 110)] } },
  { c: 'B', q: { text: 'Lung și lin, cu arcuș, ținut sub bărbie. Ce instrument este?', var: ['vioara', 'trompeta', 'toba'], corect: 'vioara', bine: 'Bravo! Vioara se ține sub bărbie și se cântă cu arcușul.', rau: 'Trompeta se suflă, toba se lovește. Instrumentul cu arcuș, ținut sub bărbie, este vioara.' } },
  { c: 'B', q: { text: 'Strălucitor și puternic, de metal, suflat, cu trei pistoane. Ce instrument este?', var: ['trompeta', 'violoncelul', 'xilofonul'], corect: 'trompeta', bine: 'Corect! Trompeta are un sunet strălucitor și puternic.', rau: 'Instrumentul de metal, suflat, cu sunet strălucitor, este trompeta, din familia alămurilor.' } },
  { c: 'B', poza: 'arata', t: 'Acum ordonăm după înălțime. Regula: instrumentul mai mare sună, de obicei, mai jos. Vioara sună sus, violoncelul mai jos, contrabasul cel mai jos. La fel, trompeta sună mai sus decât tuba.', s: { obiecte: [ob('i1', '🎻', 'vioara: sus', 130, 170, 60), ob('i2', '🎻', 'violoncelul', 312, 170, 100), ob('i3', '🎻', 'contrabasul: jos', 494, 170, 140)] } },
  { c: 'B', q: { text: 'Care sună mai jos: trompeta sau tuba?', var: ['tuba', 'trompeta', 'la fel'], corect: 'tuba', bine: 'Bravo! Tuba e mult mai mare, deci sună mai jos.', rau: 'Tuba este mult mai mare decât trompeta, iar instrumentul mai mare sună, de obicei, mai jos.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: timbrul nu este tăria. Dacă vioara cântă încet sau tare, tot vioară se aude. Tăria se schimbă, timbrul rămâne.' },
  { c: 'B', poza: 'arata', t: 'A doua capcană: flautul face parte din suflătorii de lemn, deși azi se face de obicei din metal. Odinioară era din lemn. Și, spre deosebire de alămuri, la flaut buzele nu vibrează pe un muștiuc.', s: { obiecte: familii(1) } },
  { c: 'C', poza: 'gandeste', t: 'Eu l-aș fi pus la alamă, pentru că strălucește ca metalul!' },
  { c: 'B', poza: 'arata', t: 'A treia capcană: pianul pare doar un instrument cu clape. Dar în interiorul lui sunt coarde. Când apăsăm o clapă, un ciocănel lovește coarda și o face să sune.', s: { obiecte: [ob('pi', '🎹', 'clapa → ciocănelul → coarda', 312, 160, 110)] } },
  { c: 'B', q: { text: 'Un copil strigă foarte tare. Vocea lui devine o voce joasă, de bas?', var: ['nu, rămâne înaltă', 'da, devine bas', 'devine voce de femeie'], corect: 'nu, rămâne înaltă', bine: 'Corect! Tare nu înseamnă jos. Vocea copilului rămâne înaltă, doar că e mai puternică.', rau: 'Tăria și înălțimea sunt lucruri diferite. Vocea copilului rămâne înaltă, chiar dacă strigă tare.' } },
  { c: 'B', q: { text: 'Din ce familie face parte flautul?', var: ['suflătorii de lemn', 'suflătorii de alamă', 'percuția'], corect: 'suflătorii de lemn', bine: 'Bravo, ai evitat capcana! Flautul e suflător de lemn.', rau: 'Deși azi e de obicei din metal, flautul face parte din suflătorii de lemn.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La noi, la sate și la nunți, cântă adesea taraful: o formație mică de muzică populară, cu vioară, țambal, acordeon și contrabas. Fiecare instrument are rolul lui: vioara cântă melodia, celelalte o însoțesc.', s: { obiecte: [ob('t1', '🎻', 'vioara: melodia', 140, 150, 80), et('t2', 'țambal', 312, 120, '#fffbea'), et('t3', 'acordeon', 312, 185, '#fffbea'), ob('t4', '🎻', 'contrabasul', 484, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'Acum facem orchestra clasei! Grupa clopoțeilor sună la sfârșitul fiecărui vers. Grupa tobițelor bate timpul tare. Grupa vocilor cântă melodia. Iar un coleg este dirijorul și arată cine intră.', s: { obiecte: [ob('o1', '🔔', 'clopoțeii', 110, 150, 70), ob('o2', '🥁', 'tobițele', 250, 150, 70), ob('o3', '👧👦', 'vocile', 390, 150, 60), ob('o4', '🙋', 'dirijorul', 530, 150, 70)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau să fiu dirijor! Ridic mâna, și intră toată orchestra!' },
  { c: 'B', q: { text: 'În orchestra clasei, cine arată când intră fiecare grupă?', var: ['dirijorul', 'grupa tobițelor', 'publicul'], corect: 'dirijorul', bine: 'Corect! Dirijorul conduce orchestra.', rau: 'Orchestra are nevoie de cineva care să arate intrările și timpii: dirijorul.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre voci și instrumente.', s: { obiecte: [], card: { titlu: '⭐ Voci și instrumente', randuri: ['Timbrul este culoarea sunetului: după el recunoaștem cine cântă.', 'Voci: copil (cea mai înaltă), femeie, bărbat (cea mai joasă).', 'În cor: soprane și alto, tenori și bași.', 'Orchestra: coarde, suflători de lemn, suflători de alamă, percuție.', 'Instrumentul mai mare sună, de obicei, mai jos.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Timbrul e culoarea sunetului. Orchestra are coarde, suflători de lemn, suflători de alamă și percuție. Instrumentul mai mare sună, de obicei, mai jos.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Culoarea sunetului, după care recunoaștem cine cântă, este...', null, 'timbrul', ['tempoul', 'măsura']),
    e('În cor, vocile cele mai înalte sunt...', null, 'sopranele', ['bașii', 'tenorii']),
    e('Tenorii sunt...', null, 'bărbați cu voci mai înalte', ['femei cu voci joase', 'copii']),
    e('Clarinetul face parte din...', null, 'suflătorii de lemn', ['coarde', 'percuție']),
    e('Trombonul face parte din...', null, 'suflătorii de alamă', ['suflătorii de lemn', 'coarde']),
    e('La instrumentele cu coarde, sunetul se scoate...', null, 'cu arcușul sau ciupind coardele', ['numai suflând', 'numai lovind']),
    e('În pian, când apăsăm o clapă...', null, 'un ciocănel lovește o coardă', ['suflă un tub', 'sună un clopoțel']),
    e('Dacă vioara cântă mai încet, timbrul ei...', null, 'rămâne același', ['devine de flaut', 'dispare']),
    e('Formația mică de muzică populară, cu vioară și țambal, se numește...', null, 'taraf', ['cor', 'orchestră simfonică']),
  ];
}
