// Muzică și mișcare, clasa a III-a (varianta Completă): Dansuri populare – în limba satului, dansul se numește joc; așezările
// (cerc, perechi, șir); hora lentă (cerc mare, brațele la umeri, spre dreapta, adică invers decât acele ceasornicului,
// conducătorul jocului la capătul din dreapta); Ciuleandra (joc în cerc, din Muntenia: pornește rar, accelerează, pașii
// devin mai mici și mai deși); strigăturile (una originală); Brașoveanca (vioaie, din ținutul Brașovului, în perechi la clasă);
// taraful care cântă la joc; figura de opt timpi; capcane: pornim după ce simțim timpii, nu alergăm, hora lentă e solemnă,
// Ciuleandra față de Brașoveanca; aplicăm: costumul popular, alte jocuri (sârba, călușul), spectacolul clasei, siguranța.
// Desenele sunt cartonașe și emoji, ca în varianta De bază. Profesor: Noti.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-dansuri-populare-complet', baza: 'cl3-muzica-dansuri-populare', titlu: 'Dansuri populare: hora lentă, Ciuleandra, Brașoveanca', icon: '💃', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['3-muzica-dansuri-populare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const cart = (k, w, x, y, bg, m = 24) => ({ k, w, box: true, m, x, y, ...(bg ? { bg } : {}) });

const DANSURI = [['d1', 'hora lentă', ALBASTRU], ['d2', 'Ciuleandra', ROZ], ['d3', 'Brașoveanca', GALBEN]];
const dansuri = (lum) => coloanaCuv(DANSURI.map(([k, w]) => [k, w]), 100, { m: 30 }, 90).map((o, i) => ({ ...o, bg: DANSURI[i][2], ...(lum === o.k ? { lumina: true } : {}) }));
// Viteza Ciuleandrei: de la rar la foarte iute; pașii devin mai mici.
const VITEZA = [['v1', '🐢', 'rar'], ['v2', '🚶', 'mai repede'], ['v3', '🏃', 'tot mai repede'], ['v4', '⚡', 'foarte iute']];
const viteza = (lum) => rand(VITEZA, 150, { m: 70 }).map((o) => (o.k === lum ? { ...o, lumina: true } : o));
// Figura de opt timpi a horei de clasă: patru pași spre dreapta, doi spre mijloc, doi înapoi.
const FIGURA = ['➡️', '➡️', '➡️', '➡️', '⬆️', '⬆️', '⬇️', '⬇️'];
const figura = (lum = []) => FIGURA.flatMap((e, i) => [
  { k: `fg${i}`, e, m: 44, x: 52 + i * 74, y: 150, ...(lum.includes(i) ? { lumina: true } : {}) },
  { k: `fn${i}`, w: String(i + 1), m: 24, c: GALBEN, x: 52 + i * 74, y: 215 },
]);
const LEG_FIG = [cart('lf1', '1–4: spre dreapta', 130, 300, ALBASTRU, 20), cart('lf2', '5–6: spre mijloc', 330, 300, VERDE, 20), cart('lf3', '7–8: înapoi', 510, 300, ROZ, 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Cunoști deja hora lentă, Ciuleandra și Brașoveanca. Azi le învățăm mai temeinic: cum numărăm pașii, cine conduce jocul și cum ascultăm muzica în timp ce dansăm.', s: { obiecte: dansuri() } },
  { c: 'C', poza: 'gandeste', t: 'Bunica spune că merge la joc, nu la dans. De ce?' },
  { c: 'B', poza: 'arata', t: 'Pentru că în limba satului, dansul popular se numește joc. Jocurile s-au învățat din generație în generație: copiii priveau și dansau alături de cei mari. Nu le-a inventat o singură persoană, ci le-a creat poporul.', s: { obiecte: [cart('joc', 'dans popular = joc', 312, 90, GALBEN, 30), ...rand([['bu', '👵', 'bunicii'], ['pa', '🧑', 'părinții'], ['co', '🧒', 'copiii']], 240, { m: 80 })] } },
  { c: 'B', q: { text: 'Cum se mai numește dansul popular, în limba satului?', var: ['joc', 'concert', 'marș'], corect: 'joc', bine: 'Corect! Oamenii spun că merg la joc sau că joacă hora.', rau: 'În limba satului, dansul popular se numește joc. De aceea spunem că jucăm hora.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Jocurile populare au câteva așezări. În cerc, toți se țin de mână și privesc spre mijloc. În perechi, doi parteneri joacă împreună. În șir, dansatorii stau unul lângă altul, ca un lanț deschis.', s: { obiecte: rand([['cerc', '⭕', 'în cerc'], ['per', '👫', 'în perechi'], ['sir', '🧑‍🤝‍🧑', 'în șir']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Hora lentă se joacă în cerc mare, cu mâinile prinse și brațele îndoite, ridicate până la umeri. Cercul se rotește spre dreapta, adică invers decât acele ceasornicului. Pașii sunt mici, rari și egali, câte un pas pe timp.', s: { obiecte: [{ k: 'cerc2', e: '⭕', m: 200, x: 312, y: 170 }, { k: 'sens', e: '🔄', m: 70, x: 312, y: 170 }, { k: 'dr', w: 'spre dreapta', m: 24, c: GALBEN, x: 312, y: 340 }] } },
  { c: 'B', poza: 'arata', t: 'Uneori hora rămâne deschisă, cu două capete. Dansatorul din capătul din dreapta este conducătorul jocului: el arată drumul, strânge cercul spre mijloc sau îl lărgește. Ceilalți îl urmează și păstrează pasul.', s: { obiecte: [...rand([['h1', '🧍'], ['h2', '🧍'], ['h3', '🧍'], ['h4', '🧍'], ['h5', '🙋']], 160, { m: 70 }), { k: 'cond', w: 'conducătorul ➜', m: 22, c: GALBEN, x: 400, y: 260 }] } },
  { c: 'B', q: { text: 'Hora lentă se rotește spre...', var: ['dreapta', 'stânga', 'nicăieri'], corect: 'dreapta', bine: 'Corect! Pășim spre dreapta, adică invers decât acele ceasornicului.', rau: 'Hora se rotește spre dreapta. Privit de sus, cercul merge invers decât acele ceasornicului.' } },
  { c: 'B', poza: 'arata', t: 'Ciuleandra este un joc vechi din Muntenia, jucat tot în cerc, cu mâinile prinse. Pornește rar, aproape ca o horă lentă. Apoi muzica accelerează treptat, iar pașii devin tot mai mărunți și mai iuți, până la un final vijelios.', s: { obiecte: viteza() } },
  { c: 'B', poza: 'arata', t: 'În timpul jocului, dansatorii strigă versuri vesele, spuse ritmat, pe timpi. Ele se numesc strigături. Uite una nouă, inventată de noi pentru Ciuleandra: Iute, iute, mai ușor, nu călca pe-al meu picior!', s: { obiecte: [{ k: 'strig', e: '📣', m: 80, x: 312, y: 90 }], creta: ['Iute, iute, mai ușor,', 'Nu călca pe-al meu picior!'], cretaY: 200 } },
  { c: 'B', q: { text: 'Ce sunt strigăturile?', var: ['versuri strigate ritmat', 'pașii horei', 'costume populare'], corect: 'versuri strigate ritmat', bine: 'Corect! Strigăturile sunt versuri vesele, spuse tare și ritmat, în timpul jocului.', rau: 'Strigăturile sunt versuri scurte, strigate ritmat, pe timpi, în timp ce dansăm.' } },
  { c: 'B', poza: 'arata', t: 'Brașoveanca este un joc din Transilvania, din ținutul Brașovului, vioi și voios. Are tempo rapid, iar pașii îi numărăm câte doi: unu, doi. În varianta noastră pentru clasă, perechile bat din palme, pășesc în ritm și se învârt, prinse de braț.', s: { obiecte: [{ k: 'munti', e: '🏔️', m: 90, x: 312, y: 90 }, ...rand([['p1', '🧍', 'partener'], ['p2', '👏', 'unu, doi'], ['p3', '🧍', 'partener']], 250, { m: 70 })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Jocurile sunt însoțite de un taraf, adică de un grup de lăutari. Vioara cântă melodia, țambalul și acordeonul o îmbogățesc, iar contrabasul ține timpii. Dansatorii ascultă mai ales timpii, ca să pășească toți deodată.', s: { obiecte: rand([['vi', '🎻', 'vioara'], ['ta', '🎶', 'țambalul'], ['ac', '🪗', 'acordeonul'], ['cb', '🎻', 'contrabasul']], 170, { m: 70 }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Un grup de pași care se repetă se numește figură. Pentru hora clasei facem o figură de opt timpi: patru pași spre dreapta, doi pași spre mijloc, cu brațele ridicate, și doi pași înapoi.', s: { obiecte: [...figura(), ...LEG_FIG] } },
  { c: 'C', poza: 'bucuros', t: 'Unu, doi, trei, patru, spre dreapta. Cinci, șase, spre mijloc. Șapte, opt, înapoi! Am pornit cu piciorul stâng.' },
  { c: 'B', poza: 'arata', t: 'Numărătoarea e perfectă! Doar piciorul trebuie schimbat: spre dreapta pornim cu dreptul, ca să nu ne încurcăm picioarele cu ale vecinului. Încearcă din nou: dreptul face primul pas, pe timpul unu.', s: { obiecte: [...figura([0]), ...LEG_FIG] } },
  { c: 'B', q: { text: 'Figura are patru pași spre dreapta, doi spre mijloc și doi înapoi. Câți timpi are?', var: ['opt', 'șase', 'patru'], corect: 'opt', bine: 'Corect! Patru, plus doi, plus doi: opt timpi, câte un pas pe fiecare timp.', rau: 'Adunăm pașii: patru spre dreapta, doi spre mijloc, doi înapoi. Sunt opt pași, deci opt timpi.' } },
  { c: 'B', poza: 'arata', t: 'Acum Ciuleandra. Pornim rar, cu pași egali spre dreapta. Când muzica accelerează, nu facem pașii mai mari, ci mai mici și mai deși. Așa cercul nu se rupe și nimeni nu e tras de mână.', s: { obiecte: [...viteza('v3'), cart('mic', 'mai repede = pași mai mici', 312, 300, GALBEN, 26)] } },
  { c: 'B', q: { text: 'Muzica Ciuleandrei accelerează. Cum devin pașii?', var: ['mai mici, mai deși', 'mai mari', 'mai rari'], corect: 'mai mici, mai deși', bine: 'Bravo! Pașii mici ne lasă să ținem tempoul fără să ne împiedicăm.', rau: 'Când muzica se grăbește, facem pași mai mici și mai deși, nu mai mari. Așa nu ne împiedicăm.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: pornim înainte de muzică. Întâi ascultăm câteva bătăi ale muzicii, simțim timpii, apoi pornim toți deodată, pe timpul unu.', s: { obiecte: [{ k: 'urec', e: '👂', m: 90, x: 200, y: 160, l: 'ascultăm timpii' }, { k: 'start', e: '👣', m: 90, x: 424, y: 160, l: 'pornim pe unu' }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: alergatul. La finalul Ciuleandrei, unii copii aleargă și trag cercul după ei. Pașii iuți rămân pași, nu fugă, iar mâinile se țin ușor, fără smucituri.', s: { obiecte: [{ k: 'fuga', e: '🏃', m: 90, x: 200, y: 160, l: 'nu alergăm' }, { k: 'mana', e: '🤝', m: 90, x: 424, y: 160, l: 'mâna ușor' }] } },
  { c: 'B', q: { text: 'La finalul Ciuleandrei, vecinul tău trage tare de mână. Ce îi spui?', var: ['să țină ușor', 'să tragă mai tare', 'să plece'], corect: 'să țină ușor', bine: 'Corect! Îi spunem frumos să ne țină ușor. Așa nimeni nu cade și jocul rămâne o bucurie.', rau: 'Îi spunem blând să țină ușor de mână. Smuciturile pot rupe cercul și pot face pe cineva să cadă.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: hora lentă nu e o horă obosită. E rară, dar solemnă: spatele drept, capul sus, pași hotărâți. Lent nu înseamnă moale.', s: { obiecte: [cart('k1', 'rar și solemn ✔️', 312, 130, VERDE, 30), cart('k2', 'moale și obosit ✖️', 312, 240, ROZ, 30)] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: Ciuleandra și Brașoveanca sunt amândouă iuți, dar în feluri diferite. Ciuleandra pornește rar și accelerează până la final. Brașoveanca e vioaie de la început și își păstrează tempoul.', s: { obiecte: [cart('k3', 'Ciuleandra: rar ➜ foarte iute', 312, 130, ROZ, 26), cart('k4', 'Brașoveanca: vioaie tot timpul', 312, 240, GALBEN, 26)] } },
  { c: 'B', q: { text: 'Care joc își păstrează tempoul vioi de la început până la sfârșit?', var: ['Brașoveanca', 'Ciuleandra', 'hora lentă'], corect: 'Brașoveanca', bine: 'Corect! Brașoveanca e vioaie tot timpul. Ciuleandra pornește rar și abia apoi accelerează.', rau: 'Ciuleandra își schimbă tempoul, iar hora lentă e rară. Brașoveanca e vioaie de la început până la sfârșit.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La serbare, dansatorii poartă costum popular. Fetele au ie, fotă sau catrință și brâu. Băieții au cămașă, brâu, vestă și pălărie. Fiecare zonă a țării are cusături și culori proprii, după care recunoști de unde vine costumul.', s: { obiecte: rand([['ie', '👚', 'ie'], ['fota', '👗', 'fotă'], ['brau', '🎀', 'brâu'], ['pal', '👒', 'pălărie']], 170, { m: 70 }) } },
  { c: 'B', poza: 'arata', t: 'Țara noastră are sute de jocuri populare. Sârba e iute, jucată în șir sau în cerc. Călușul e jucat de un grup de bărbați, cu sărituri și bețe, și a fost trecut de UNESCO în patrimoniul cultural al omenirii.', s: { obiecte: rand([['sar', '🔁', 'sârba'], ['cal', '🤸', 'călușul'], ['har', '🗺️', 'fiecare zonă']], 170, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Acum plănuim spectacolul clasei. Începem cu hora lentă, două figuri. Urmează Ciuleandra, care accelerează până la final. Încheiem cu Brașoveanca, în perechi. Între jocuri ne oprim o clipă și ascultăm muzica nouă.', s: { obiecte: coloanaCuv([['sp1', '1. hora lentă: două figuri'], ['sp2', '2. Ciuleandra: rar ➜ iute'], ['sp3', '3. Brașoveanca: în perechi']], 100, { m: 26 }, 90).map((o, i) => ({ ...o, bg: DANSURI[i][2] })) } },
  { c: 'B', q: { text: 'De ce ascultăm muzica o clipă înainte de fiecare joc?', var: ['ca să simțim timpii', 'ca să ne odihnim', 'ca să vorbim'], corect: 'ca să simțim timpii', bine: 'Corect! Fiecare joc are alt tempo. Ascultăm întâi, ca să pornim toți deodată.', rau: 'Fiecare joc are alt tempo. Ascultăm câteva bătăi, simțim timpii și apoi pornim împreună.' } },
  { c: 'B', poza: 'arata', t: 'Înainte de spectacol ne încălzim gleznele și genunchii, facem loc liber, fără bănci și ghiozdane în cale, și purtăm încălțări care nu alunecă. Cine obosește iese liniștit din cerc, iar vecinii își prind mâinile și închid cercul.', s: { obiecte: rand([['r1', '🤸', 'încălzire'], ['r2', '↔️', 'loc liber'], ['r3', '👟', 'încălțări bune']], 170, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă greșesc pasul în fața tuturor?' },
  { c: 'B', poza: 'bucuros', t: 'Zâmbești și continui. Asculți timpii, te uiți la conducătorul jocului și intri din nou pe timpul unu. Jocul popular e o bucurie comună, nu un concurs.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre jocurile populare.', s: { obiecte: [], card: { titlu: '⭐ Jocuri populare', randuri: ['Dansul popular se numește joc: în cerc, în perechi sau în șir', 'Hora lentă: rară, solemnă, spre dreapta', 'Ciuleandra: pornește rar și accelerează, cu pași tot mai mici', 'Brașoveanca: vioaie, în perechi, cu bătăi din palme', 'Pornim pe timpul unu și ne ținem ușor de mână'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('În limba satului, dansul popular se numește...', null, 'joc', ['marș', 'concert'], 'Oamenii spun că merg la joc sau că joacă hora.'),
    e('Versurile vesele, spuse ritmat în timpul jocului, se numesc...', null, 'strigături', ['colinde', 'refrene'], 'Strigăturile se spun tare și ritmat, pe timpi, în timp ce dansăm.'),
    e('Grupul de lăutari care cântă la joc se numește...', null, 'taraf', ['cor', 'ceată'], 'Taraful are vioară, țambal, acordeon, contrabas.'),
    // mediu
    e('Hora lentă se rotește...', null, 'spre dreapta', ['spre stânga', 'pe loc'], 'Pășim spre dreapta, adică invers decât acele ceasornicului.'),
    e('Un grup de pași care se repetă în dans se numește...', null, 'figură', ['strofă', 'refren'], 'În dans, figura se repetă, așa cum strofele se repetă în cântec.'),
    e('O figură are șase pași spre dreapta și doi pe loc. Câți timpi are?', null, 'opt', ['șase', 'zece'], 'Facem câte un pas pe fiecare timp. Adunăm pașii.'),
    // de gândire
    e('Muzica Ciuleandrei accelerează. Pașii devin...', null, 'mai mici, mai deși', ['mai mari', 'mai rari'], 'Ca să ținem tempoul fără să alergăm, facem pași mai mici.'),
    e('Ai greșit pasul la serbare. Ce faci?', null, 'intri iar pe unu', ['te oprești din joc', 'tragi de vecin'], 'Asculți timpii, te uiți la conducătorul jocului și continui.'),
  ];
}
