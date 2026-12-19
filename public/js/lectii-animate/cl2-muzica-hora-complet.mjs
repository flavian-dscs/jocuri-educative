// Muzică și mișcare, clasa a II-a (varianta Completă): Hora – dansul popular se mai numește joc; cercul, mâinile prinse
// ușor, rotirea spre dreapta (privit de sus, invers decât acele ceasornicului); pasul de bază (pas cu dreptul spre
// dreapta, alăturăm stângul), intrarea spre mijloc cu mâinile sus și ieșirea; fiecare vers cu mișcarea lui, pe o
// horă cu versuri originale („Mână-n mână, hai la joc”); sincronizarea mișcărilor în perechi (jocul oglinzii, palme
// cu perechea); capcane (tragem de mână, pornim cu stângul spre dreapta, alergăm); aplicăm: Hora Unirii (versuri de
// Vasile Alecsandri, 1856, muzica de Alexandru Flechtenmacher; primele patru versuri), hora clasei organizată
// împreună, strigături originale, jocurile din zona noastră. Varianta De bază: cl2-muzica-hora. Profesor: Noti.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-hora-complet', baza: 'cl2-muzica-hora', titlu: 'Hora clasei: pași, perechi și Hora Unirii', icon: '⭕', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['2-muzica-hora-dans-popular'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ALB = '#bfdbfe';
const VERDE = '#bbf7d0';
const GALBEN = '#fde68a';
const ROZ = '#fecdd3';

const CERC = [{ k: 'cerc', e: '⭕', x: 312, y: 170, m: 200 }, { k: 'copii', e: '🧑‍🤝‍🧑', x: 312, y: 170, m: 70 }];
const ROTIRE = [{ k: 'cerc', e: '⭕', x: 230, y: 170, m: 200 }, { k: 'copii', e: '🔄', x: 230, y: 170, m: 70 }, { k: 'sens', w: 'spre dreapta', box: true, bg: GALBEN, m: 26, x: 490, y: 130 }, { k: 'ceas', w: 'invers decât ceasul', box: true, bg: ALB, m: 24, x: 490, y: 220 }];
const PAS = coloanaCuv([['p1', '➡️ un pas cu dreptul spre dreapta'], ['p2', '👣 alăturăm stângul'], ['p3', 'mici, egali, pe bătaia muzicii']], 110, { m: 26 }, 90).map((o, i) => ({ ...o, bg: [GALBEN, ALB, VERDE][i] }));
const MIJLOC = [{ k: 'cerc', e: '⭕', x: 312, y: 150, m: 170 }, { k: 'copii', e: '🙌', x: 312, y: 150, m: 70 }, { k: 'm1', w: 'spre mijloc: mâinile sus', box: true, bg: GALBEN, m: 24, x: 312, y: 300 }, { k: 'm2', w: 'înapoi: mâinile jos', box: true, bg: ALB, m: 24, x: 312, y: 360 }];
// Hora clasei, pe versuri originale: fiecare vers are mișcarea lui.
const VERSURI = [['v1', 'Mână-n mână, hai la joc,', '➡️ spre dreapta'], ['v2', 'hora crește loc cu loc!', '➡️ spre dreapta'], ['v3', 'Spre mijloc, ca o floare,', '🙌 spre mijloc'], ['v4', 'înapoi, roată mare!', '👐 înapoi']];
const VERS = VERSURI.map(([k, w], i) => ({ k, w, box: true, bg: '#ffffff', m: 26, x: 312, y: 70 + i * 72 }));
const VERS_MISC = [...VERS.map((o) => ({ ...o, x: 220 })), ...VERSURI.map(([k, , w], i) => ({ k: `mi${k}`, w, m: 22, c: GALBEN, x: 500, y: 70 + i * 72 }))];
const PERECHE = [{ k: 'a', e: '🧒', m: 90, x: 210, y: 150 }, { k: 'oglinda', e: '🪞', m: 60, x: 312, y: 150 }, { k: 'b', e: '🧒', m: 90, x: 414, y: 150 }, { k: 'sinc', w: 'aceleași mișcări, în același timp', box: true, bg: VERDE, m: 24, x: 312, y: 300 }];
const PALME = coloanaCuv([['pa1', '👏 batem o dată din palme'], ['pa2', '🙌 batem palmele cu perechea'], ['pa3', '🔁 de patru ori, apoi ne învârtim']], 110, { m: 24 }, 90).map((o, i) => ({ ...o, bg: [GALBEN, ALB, VERDE][i] }));
const UNIREA = [
  { k: 'steag', e: '🇷🇴', m: 70, x: 312, y: 50 },
  ...coloanaCuv([['u1', 'Hai să dăm mână cu mână'], ['u2', 'cei cu inima română,'], ['u3', 'să-nvârtim hora frăției'], ['u4', 'pe pământul României!']], 120, { m: 24, bg: GALBEN }, 58),
  { k: 'autori', w: 'versuri: Vasile Alecsandri', m: 20, c: ALB, x: 312, y: 345 },
  { k: 'compozitor', w: 'muzica: Alexandru Flechtenmacher', m: 20, c: ALB, x: 312, y: 380 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja că hora se joacă în cerc, de mâini, spre dreapta. Azi învățăm pașii mai bine, jucăm în perechi și organizăm împreună hora clasei.', s: { obiecte: CERC } },
  { c: 'C', poza: 'gandeste', t: 'De ce spune bunica că merge la joc, când merge la horă?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că dansul popular se mai numește joc. Hora este cel mai cunoscut joc românesc. Se joacă în toate zonele țării, la sărbători, la nunți și la serbări.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne așezăm în cerc, cu fața spre mijloc. Ne prindem de mâini cu vecinul din stânga și cu cel din dreapta. Ținem mâna ușor, fără să strângem și fără să tragem.', s: { obiecte: CERC.map((o) => ({ ...o, lumina: true })) } },
  { c: 'B', poza: 'arata', t: 'Cercul se rotește spre dreapta. Dacă ne-ai privi de sus, ai vedea că hora merge invers decât acele ceasului.', s: { obiecte: ROTIRE } },
  { c: 'B', q: { text: 'Privită de sus, cum se rotește hora?', var: ['invers decât ceasul', 'ca acele ceasului', 'nu se rotește'], corect: 'invers decât ceasul', bine: 'Corect! Pășim spre dreapta, iar privit de sus cercul merge invers decât acele ceasului.', rau: 'Hora pășește spre dreapta. Privit de sus, cercul se rotește invers decât acele ceasului.' }, s: { obiecte: ROTIRE } },
  { c: 'B', poza: 'arata', t: 'Pasul de bază e simplu. Faci un pas mic cu piciorul drept spre dreapta. Apoi aduci piciorul stâng lângă el. Un pas, alăturăm. Un pas, alăturăm.', s: { obiecte: PAS } },
  { c: 'B', poza: 'arata', t: 'A doua mișcare: intrăm toți spre mijloc, cu câțiva pași mici și cu mâinile ridicate. Apoi ieșim înapoi, cu mâinile coborâte. Cercul se strânge și se lărgește, ca o floare.', s: { obiecte: MIJLOC } },
  { c: 'B', q: { text: 'Când intrăm spre mijlocul cercului, ce fac mâinile?', var: ['se ridică', 'se coboară', 'se desprind'], corect: 'se ridică', bine: 'Bravo! Spre mijloc cu mâinile sus, înapoi cu mâinile jos.', rau: 'Când intrăm spre mijloc, ridicăm mâinile prinse. Când ieșim înapoi, le coborâm.' }, s: { obiecte: MIJLOC } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hora clasei o jucăm pe un cântec inventat de mine. Ascultă versurile și bate ușor din palme pe bătăile lor.', s: { obiecte: VERS } },
  { c: 'B', poza: 'arata', t: 'Fiecare vers are mișcarea lui. Pe primele două versuri pășim spre dreapta. Pe al treilea intrăm spre mijloc, cu mâinile sus. Pe al patrulea ieșim înapoi, în cercul mare.', s: { obiecte: VERS_MISC } },
  { c: 'C', poza: 'gandeste', t: 'Eu am intrat spre mijloc chiar de la primul vers, iar cercul s-a strâmbat.' },
  { c: 'B', poza: 'arata', t: 'Se întâmplă des. Mișcarea se schimbă doar când se schimbă versul. Cântecul îți spune singur unde să mergi: abia la cuvintele spre mijloc intri în cerc.', s: { obiecte: cu(VERS_MISC, ['v3', 'miv3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe versul Spre mijloc, ca o floare, ce facem?', var: ['intrăm spre mijloc', 'pășim spre dreapta', 'ieșim înapoi'], corect: 'intrăm spre mijloc', bine: 'Corect! Pe versul al treilea intrăm spre mijloc, cu mâinile sus.', rau: 'Versul ne spune singur: spre mijloc. Intrăm spre mijlocul cercului, cu mâinile sus.' }, s: { obiecte: cu(VERS, ['v3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La unele jocuri dansăm în perechi, față în față. Cei doi fac aceleași mișcări, în același timp. Asta se numește sincronizare.', s: { obiecte: PERECHE } },
  { c: 'B', poza: 'arata', t: 'Încercăm jocul oglinzii. Unul din pereche face o mișcare rară cu brațele, iar celălalt o face odată cu el, ca în oglindă. Apoi schimbați rolurile.', s: { obiecte: cu(PERECHE, ['oglinda'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum un joc în perechi, pe bătaia muzicii. Batem o dată din palme, apoi batem palmele cu perechea. Repetăm de patru ori. La sfârșit, ne prindem de braț și ne învârtim ușor.', s: { obiecte: PALME } },
  { c: 'B', q: { text: 'Ce înseamnă să te sincronizezi cu perechea?', var: ['aceleași mișcări, deodată', 'mișcări diferite', 'să ajungi primul'], corect: 'aceleași mișcări, deodată', bine: 'Bravo! Voi doi vă mișcați la fel și în același timp.', rau: 'Sincronizarea înseamnă aceleași mișcări, în același timp, ca în oglindă.' }, s: { obiecte: PERECHE } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: tragem de mâna vecinului sau ne grăbim. Cercul se strâmbă și se poate rupe. Facem pași cât ai vecinilor și ținem mâna ușor.', s: { obiecte: [{ k: 'k1', w: 'mâna ținută ușor ✔️', box: true, bg: VERDE, m: 28, x: 312, y: 120 }, { k: 'k2', w: 'tragem de vecin ✖️', box: true, bg: ROZ, m: 28, x: 312, y: 240 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: pornim spre dreapta cu piciorul stâng. Atunci picioarele se încurcă unul cu altul. Spre dreapta pornim cu dreptul, apoi alăturăm stângul.', s: { obiecte: [{ k: 'k1', w: 'spre dreapta: pornim cu dreptul ✔️', box: true, bg: VERDE, m: 26, x: 312, y: 120 }, { k: 'k2', w: 'spre dreapta cu stângul ✖️', box: true, bg: ROZ, m: 26, x: 312, y: 240 }] } },
  { c: 'B', q: { text: 'Pornim spre dreapta. Primul pas îl face piciorul...', var: ['drept', 'stâng'], corect: 'drept', bine: 'Corect! Dreptul pornește, stângul se alătură.', rau: 'Spre dreapta pornește piciorul drept. Piciorul stâng vine după el și se alătură.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: hora nu e o întrecere. Nu alergăm și nu sărim. Înainte de joc, facem loc liber: fără ghiozdane și fără scaune în calea cercului.', s: { obiecte: [{ k: 'k1', w: 'nu alergăm', box: true, bg: ROZ, m: 28, x: 312, y: 120 }, { k: 'k2', w: 'loc liber în jurul cercului', box: true, bg: VERDE, m: 28, x: 312, y: 240 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Cea mai cunoscută horă a noastră este Hora Unirii. Versurile le-a scris poetul Vasile Alecsandri, iar muzica a compus-o Alexandru Flechtenmacher.', s: { obiecte: UNIREA } },
  { c: 'B', poza: 'arata', t: 'Ascultă primele versuri: Hai să dăm mână cu mână, cei cu inima română, să-nvârtim hora frăției pe pământul României! O jucăm de Ziua Unirii, pe douăzeci și patru ianuarie.', s: { obiecte: cu(UNIREA, ['u1', 'u2', 'u3', 'u4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cine a compus muzica Horei Unirii?', var: ['Alexandru Flechtenmacher', 'Vasile Alecsandri', 'Johann Strauss tatăl'], corect: 'Alexandru Flechtenmacher', bine: 'Corect! Muzica este de Alexandru Flechtenmacher, iar versurile de Vasile Alecsandri.', rau: 'Vasile Alecsandri a scris versurile. Muzica a compus-o Alexandru Flechtenmacher.' }, s: { obiecte: UNIREA } },
  { c: 'B', poza: 'arata', t: 'Acum organizăm împreună hora clasei. Alegem cântecul și mișcările. Alegem un conducător al horei, care pornește primul. Și inventăm strigături, versuri vesele strigate în joc.', s: { obiecte: coloanaCuv([['o1', '🎵 alegem cântecul'], ['o2', '🙋 alegem conducătorul horei'], ['o3', '📣 inventăm strigături']], 110, { m: 26 }, 90).map((o, i) => ({ ...o, bg: [GALBEN, ALB, VERDE][i] })) } },
  { c: 'C', poza: 'bucuros', t: 'Am inventat și eu o strigătură: Hop așa, încă o dată, să se-audă hora toată!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Strigătura se spune vesel, pe bătaia muzicii, fără să ne oprim din joc. Fiecare zonă a țării are jocurile ei. Întreabă-i pe bunici ce joc se joacă la voi și îl învățăm la clasă.', s: { obiecte: [{ k: 's1', w: 'Hop așa, încă o dată,', box: true, bg: GALBEN, m: 28, x: 312, y: 140 }, { k: 's2', w: 'să se-audă hora toată!', box: true, bg: GALBEN, m: 28, x: 312, y: 220 }] } },
  { c: 'B', q: { text: 'Cine alege cântecul și mișcările pentru hora clasei?', var: ['toată clasa, împreună', 'doar cel mai înalt', 'nimeni'], corect: 'toată clasa, împreună', bine: 'Corect! Hora clasei o pregătim toți împreună, ca să ne bucurăm toți.', rau: 'Hora clasei o organizăm împreună: toată clasa alege cântecul, mișcările și conducătorul.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum jucăm hora.', s: { obiecte: [], card: { titlu: '⭐ Hora clasei', randuri: ['În cerc, de mâini, spre dreapta', 'Un pas cu dreptul, alăturăm stângul', 'Spre mijloc cu mâinile sus', 'În perechi: aceleași mișcări, deodată', 'Hora Unirii: Alecsandri și Flechtenmacher'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Hora se joacă în cerc, de mâini, spre dreapta: un pas cu dreptul, alăturăm stângul. Spre mijloc intrăm cu mâinile sus.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('⭕ Hora se joacă...', 'Cum se joacă hora?', 'în cerc, de mâini', ['în coloană', 'pe scaune'], 'Ne prindem de mâini și facem un cerc.'),
    b('Dansul popular se mai numește...', null, 'joc', ['marș', 'concert'], 'Oamenii spun că merg la joc sau că joacă hora.'),
    b('Spre mijlocul cercului intrăm cu mâinile...', null, 'sus', ['jos', 'la spate'], 'Spre mijloc cu mâinile sus, înapoi cu mâinile jos.'),
    // mediu
    e('Spre dreapta, primul pas îl face piciorul...', null, 'drept', ['stâng'], 'Dreptul pornește, stângul se alătură.'),
    e('Muzica Horei Unirii a compus-o...', null, 'Alexandru Flechtenmacher', ['Johann Strauss tatăl', 'Ion Creangă'], 'Versurile sunt de Vasile Alecsandri, iar muzica de Alexandru Flechtenmacher.'),
    e('Aceleași mișcări, în același timp, cu perechea, înseamnă...', null, 'sincronizare', ['întrecere', 'pauză'], 'Ca în jocul oglinzii: amândoi vă mișcați la fel și deodată.'),
    // de gândire
    e('Vecinul trage tare de mână și aleargă. Ce se poate întâmpla?', null, 'se rupe cercul', ['hora e mai frumoasă', 'nimic'], 'Ținem mâna ușor și facem pași cât ai vecinilor.'),
    e('Pe versul Înapoi, roată mare, cercul...', null, 'se lărgește', ['se strânge', 'se oprește'], 'Spre mijloc cercul se strânge, înapoi se lărgește, ca o floare.'),
  ];
}
