// Științe ale naturii, clasa a IV-a: Plutirea corpurilor în apă – predicție, experiment, concluzie (tabelul cu șase corpuri);
// nu doar greutatea decide: comparăm corpul cu apa care i-ar lua locul (mărul greu plutește, cheia se scufundă; bușteanul
// și pietricica); forma contează (bila de plastilină se scufundă, bărcuța din aceeași plastilină plutește; vaporul de fier);
// apa sărată împinge mai tare (oul proaspăt plutește); vesta de salvare; siguranța la apă (doar cu un adult, nu ne jucăm
// lângă apă adâncă, colacul nu e echipament de salvare). Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-plutirea-corpurilor', titlu: 'Plutirea corpurilor în apă', icon: '🛶', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-plutirea-corpurilor'] };
export const CAPITOLE = ['Pornim', 'Plutește sau se scufundă?', 'Forma contează', 'Apa sărată și siguranța', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (s, vb) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${s}</svg>`)}`;
// un vas de sticlă cu apă; apa începe la 44/140 din înălțime, fundul e la 133/140
const vasImg = (apa) => svg(
  `<rect x="11" y="44" width="178" height="89" rx="6" fill="${apa}" opacity=".8"/><path d="M11 44 H189" stroke="#e0f2fe" stroke-width="3"/>` +
  '<path d="M8 6 V128 Q8 136 16 136 H184 Q192 136 192 128 V6" fill="none" stroke="#f1f5f9" stroke-width="5"/>',
  '0 0 200 140');
const APA_DULCE = vasImg('#60a5fa');
const APA_SARATA = vasImg('#a5b4fc');
// vasul centrat în (x, y), lat de w; sus(y) = locul unui corp care plutește, jos(y) = al unuia scufundat
const vas = (k, x, y, w = 220, img = APA_DULCE) => ({ k, img, m: w, h: Math.round(w * 0.7), x, y });
const sus = (y, w = 220) => Math.round(y - w * 0.35 + (44 * w) / 200 - 3);
const jos = (y, w = 220, m = 44) => Math.round(y - w * 0.35 + (133 * w) / 200 - m / 2 - 6);
const BILA = svg('<circle cx="50" cy="50" r="44" fill="#ef4444" stroke="#7f1d1d" stroke-width="4"/>', '0 0 100 100');
const BARCUTA = svg('<path d="M4 20 H96 Q90 58 50 60 Q10 58 4 20 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="4"/>', '0 0 100 64');

const PEC = [
  et('p1', 'PREDICȚIE', 104, 110, '#fde68a', 22), { k: 'ps1', w: '➜', x: 208, y: 110, m: 34, c: '#fde68a' },
  et('p2', 'EXPERIMENT', 312, 110, '#bfdbfe', 22), { k: 'ps2', w: '➜', x: 416, y: 110, m: 34, c: '#fde68a' },
  et('p3', 'CONCLUZIE', 520, 110, '#bbf7d0', 22),
  et('p4', 'ce cred', 104, 175, '#f8fafc', 16), et('p5', 'încerc și observ', 312, 175, '#f8fafc', 16), et('p6', 'ce am aflat', 520, 175, '#f8fafc', 16),
  ob('p7', '🧑‍🔬', '', 200, 300, 70), ob('p8', '🪣', 'lighean cu apă', 400, 300, 70),
];
// tabelul experimentului: corpul, predicția, rezultatul
const CORPURI = ['dopul de plută', 'cheia de metal', 'mărul', 'creionul de lemn', 'moneda', 'piatra'];
const REZ = ['plutește', 'se scufundă', 'plutește', 'plutește', 'se scufundă', 'se scufundă'];
const tabel = (cuRezultat) => [
  et('th0', 'Corpul', 130, 50, '#bfdbfe', 17), et('th1', 'Predicția', 330, 50, '#bfdbfe', 17), et('th2', 'Rezultatul', 510, 50, '#bfdbfe', 17),
  ...CORPURI.flatMap((c, i) => [
    et(`tc${i}`, c, 130, 100 + i * 48, '#f8fafc', 17),
    et(`tp${i}`, '?', 330, 100 + i * 48, '#fef9c3', 17),
    ...(cuRezultat ? [et(`tr${i}`, REZ[i], 510, 100 + i * 48, REZ[i] === 'plutește' ? '#bbf7d0' : '#fecaca', 17)] : []),
  ]),
];
const TABEL = tabel(false);
const REZULTATE = tabel(true);
const MAR_CHEIE = [
  vas('v1', 160, 140), ob('m1', '🍎', '', 160, sus(140), 44),
  vas('v2', 464, 140), ob('m2', '🔑', '', 464, jos(140), 44),
  et('m3', 'mai ușor decât apa', 160, 260, '#bbf7d0', 17), et('m4', 'plutește', 160, 310, '#bbf7d0', 18),
  et('m5', 'mai greu decât apa', 464, 260, '#fecaca', 17), et('m6', 'se scufundă', 464, 310, '#fecaca', 18),
  et('m7', 'apa: o bucată la fel de mare, din locul corpului', 312, 370, '#fde68a', 17),
];
const BUSTEAN = [
  vas('v1', 312, 150, 360), ob('b1', '🪵', '', 230, sus(150, 360) - 4, 80), ob('b2', '🪨', '', 420, jos(150, 360, 22), 22),
  et('b3', 'bușteanul: sute de kilograme, plutește', 312, 315, '#bbf7d0', 17),
  et('b4', 'pietricica: câteva grame, se scufundă', 312, 370, '#fecaca', 17),
];
const PLASTILINA = (forma) => [
  vas('v1', 160, 150), vas('v2', 464, 150),
  forma === 'bila' ? { k: 'pl', img: BILA, m: 44, h: 44, x: 160, y: jos(150) } : { k: 'pl', img: BARCUTA, m: 110, h: 70, x: 464, y: sus(150) - 6 },
  ...(forma === 'bila' ? [et('pt1', 'bila: se scufundă', 160, 290, '#fecaca', 18)] : [et('pt1', 'bila: se scufundă', 160, 290, '#fecaca', 18), et('pt2', 'bărcuța: plutește', 464, 290, '#bbf7d0', 18)]),
  et('pt3', 'aceeași bucată de plastilină', 312, 360, '#fde68a', 18),
];
const IMPINGE = [...PLASTILINA('barca'), { k: 'pi', w: '⬆', x: 464, y: 225, m: 40, c: '#fde68a' }].map((o) => (o.k === 'pt3' ? { ...o, w: 'bărcuța cu aer ocupă mult loc: apa o împinge în sus' } : o));
const VAPOR = [
  vas('v1', 312, 150, 360), ob('vp', '🚢', '', 312, sus(150, 360) - 22, 100),
  et('vp1', 'fier, dar cu mult aer înăuntru', 312, 315, '#bbf7d0', 18),
  et('vp2', 'plin cu apă, s-ar scufunda', 312, 370, '#fecaca', 18),
];
const OUL = (sarat) => [
  vas('v1', 160, 150), vas('v2', 464, 150, 220, APA_SARATA),
  ob('o1', '🥚', '', 160, jos(150), 44),
  ob('o2', '🥚', '', 464, sarat ? sus(150) : jos(150), 44),
  ob('o3', '🧂', '', 560, 40, 40),
  et('o4', 'apă de la robinet', 160, 290, '#bfdbfe', 17), et('o5', 'apă cu multă sare', 464, 290, '#c7d2fe', 17),
];
const OU_EXPLIC = [...OUL(true), et('o6', 'apa sărată împinge mai tare în sus', 312, 360, '#fde68a', 18)];
const VESTA = [
  vas('v1', 160, 160), ob('ve1', '🦺', '', 160, sus(160) - 2, 54),
  et('ve2', 'spumă ușoară sau aer', 440, 90, '#fde68a', 18),
  et('ve3', 'mult loc, greutate mică', 440, 160, '#fde68a', 18),
  et('ve4', 'capul rămâne deasupra apei', 440, 230, '#bbf7d0', 18),
];
const SIGURANTA = [
  et('si1', '👀 la apă, doar cu un adult care te privește', 312, 70, '#bbf7d0', 18),
  et('si2', '🚫 nu ne jucăm lângă apă adâncă', 312, 140, '#fecaca', 18),
  et('si3', '🦺 în barcă, mereu cu vesta de salvare', 312, 210, '#bbf7d0', 18),
  et('si4', '⚠️ colacul e o jucărie, nu te salvează', 312, 280, '#fecaca', 18),
  et('si5', '🧽 experimentele: cu un adult, ștergem apa vărsată', 312, 350, '#f8fafc', 17),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi laboratorul nostru este un lighean cu apă. Aflăm de ce unele corpuri plutesc, iar altele se scufundă. Experimentele le facem doar cu un adult lângă noi.' },
  { c: 'C', poza: 'gandeste', t: 'Asta știu deja: lucrurile ușoare plutesc, iar cele grele se scufundă!', s: { obiecte: [ob('i1', '🪶', 'ușor: plutește?', 180, 150, 80), ob('i2', '🪨', 'greu: se scufundă?', 450, 150, 80)] } },
  { c: 'B', poza: 'arata', t: 'Hai să verificăm, ca cercetătorii! Întâi facem o predicție, adică spunem ce credem că se va întâmpla. Apoi facem experimentul și observăm. La final tragem concluzia: ce am aflat.', s: { obiecte: PEC } },
  { c: 'B', q: { text: 'Ce face un cercetător înainte de experiment?', var: ['o predicție', 'concluzia', 'nimic'], corect: 'o predicție', bine: 'Bravo! Predicția spune ce credem. Experimentul ne arată dacă am avut dreptate.', rau: 'Înainte de experiment facem o predicție. Concluzia vine la sfârșit, după ce observăm.' }, s: { obiecte: cu(PEC, 'p1', { lumina: true }) } },

  // Plutește sau se scufundă?
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe tablă sunt șase corpuri: un dop de plută, o cheie de metal, un măr, un creion de lemn, o monedă și o piatră. Pentru fiecare, scrie întâi predicția ta: plutește sau se scufundă?', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Mărul e mai greu decât cheia. Ce face mărul în apă?', var: ['plutește', 'se scufundă'], corect: 'plutește', bine: 'Bravo! Deși e mai greu decât cheia, mărul plutește. Are în el mult aer, printre celule.', rau: 'Surpriză: mărul plutește, deși e mai greu decât cheia! Are în el mult aer, printre celule.' }, s: { obiecte: cu(TABEL, 'tc2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Iată rezultatele experimentului. Dopul de plută, mărul și creionul de lemn plutesc. Cheia, moneda și piatra se scufundă. Compară-le cu predicțiile tale.', s: { obiecte: REZULTATE } },
  { c: 'B', poza: 'arata', t: 'Mărul e greu, dar plutește. Deci nu greutatea singură decide. Imaginează-ți o bucată de apă la fel de mare ca mărul: mărul e mai ușor decât ea, așa că plutește. Cheia e mai grea decât apa din locul ei, așa că se scufundă.', s: { obiecte: MAR_CHEIE } },
  { c: 'C', poza: 'gandeste', t: 'Atunci și un buștean uriaș plutește, chiar dacă e foarte greu?' },
  { c: 'B', poza: 'arata', t: 'Exact! Un buștean de sute de kilograme plutește pe râu, iar o pietricică de câteva grame se scufundă. Lemnul e mai ușor decât apa care i-ar lua locul, iar piatra e mai grea.', s: { obiecte: BUSTEAN } },
  { c: 'B', q: { text: 'Pui în apă o pietricică mică, cât un bob de mazăre. Ce face?', var: ['se scufundă', 'plutește'], corect: 'se scufundă', bine: 'Corect! E ușoară, dar piatra e mai grea decât apa din locul ei. Se scufundă, oricât de mică ar fi.', rau: 'Mărimea nu ajută: piatra e mai grea decât apa care i-ar lua locul, deci și pietricica se scufundă.' }, s: { obiecte: cu(BUSTEAN, 'b2', { lumina: true }) } },

  // Forma contează
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, un experiment cu plastilină. Facem din ea o bilă și o punem ușor în apă. Bila se scufundă la fund.', s: { obiecte: PLASTILINA('bila') } },
  { c: 'B', poza: 'arata', t: 'Din aceeași bucată de plastilină modelăm o bărcuță, cu fundul lat și pereții subțiri. O așezăm ușor pe apă și plutește! Plastilina e aceeași. S-a schimbat doar forma.', s: { obiecte: PLASTILINA('barca') } },
  { c: 'C', poza: 'gandeste', t: 'Cum așa? Bărcuța are aceeași greutate ca bila!' },
  { c: 'B', poza: 'arata', t: 'Bărcuța e goală pe dinăuntru, plină cu aer, deci ocupă mult loc în apă. Apa împinge în sus orice corp pus în ea, iar pe bărcuța lată o împinge destul de tare ca s-o țină. Bila e strânsă și ocupă puțin loc.', s: { obiecte: IMPINGE } },
  { c: 'B', poza: 'arata', t: 'Tot așa plutesc și vapoarele uriașe de fier. Au forma unei cutii mari, pline cu aer. Dar dacă un vapor sau o barcă se umple cu apă, se scufundă.', s: { obiecte: VAPOR } },
  { c: 'B', q: { text: 'De ce plutește un vapor făcut din fier?', var: ['e gol, plin cu aer', 'fierul e ușor', 'apa e caldă'], corect: 'e gol, plin cu aer', bine: 'Bravo! Fierul singur se scufundă, dar vaporul gol, cu aer înăuntru, plutește datorită formei lui.', rau: 'Fierul e greu și se scufundă. Vaporul plutește pentru că e gol pe dinăuntru, plin cu aer, ca bărcuța de plastilină.' }, s: { obiecte: cu(VAPOR, 'vp1', { lumina: true }) } },

  // Apa sărată și siguranța
  { cap: 3, c: 'B', poza: 'arata', t: 'Un ou crud, proaspăt, pus în apă de la robinet se scufundă. În al doilea vas dizolvăm multă sare, lingură cu lingură, și amestecăm. Punem oul acolo și el plutește!', s: { obiecte: OUL(true) } },
  { c: 'B', poza: 'arata', t: 'Un pahar de apă sărată cântărește mai mult decât un pahar de apă dulce. De aceea apa sărată împinge corpurile mai tare în sus. Și oamenii plutesc mai ușor în apa mării decât în apa unui râu.', s: { obiecte: OU_EXPLIC } },
  { c: 'B', q: { text: 'În ce vas plutește oul proaspăt?', var: ['în apa cu multă sare', 'în apa de la robinet'], corect: 'în apa cu multă sare', bine: 'Corect! Apa sărată împinge mai tare în sus și ține oul la suprafață.', rau: 'În apa de la robinet oul se scufundă. În apa cu multă sare, care împinge mai tare, plutește.' }, s: { obiecte: cu(OU_EXPLIC, 'o2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Vesta de salvare folosește tot ce am aflat. E plină cu spumă ușoară sau cu aer, deci ocupă mult loc și cântărește puțin. Apa o împinge în sus și îți ține capul deasupra apei.', s: { obiecte: VESTA } },
  { c: 'B', poza: 'arata', t: 'Și regula cea mai importantă: la apă mergem doar cu un adult care ne privește tot timpul. Nu ne jucăm lângă apă adâncă. În barcă purtăm mereu vesta, iar colacul și aripioarele sunt jucării, nu ne țin în siguranță.', s: { obiecte: SIGURANTA } },
  { c: 'B', q: { text: 'Colegii te cheamă la joacă pe malul unui lac adânc. Ce faci?', var: ['merg doar cu un adult', 'merg fără adult, atent', 'intru puțin în apă'], corect: 'merg doar cu un adult', bine: 'Bravo! Lângă apa adâncă mergem doar cu un adult care ne supraveghează. Malul poate fi alunecos.', rau: 'Lângă apă adâncă nu mergem fără un adult, oricât de atenți am fi. Malul poate fi alunecos.' }, s: { obiecte: cu(SIGURANTA, 'si1', { lumina: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am descoperit în laboratorul cu apă.', s: { obiecte: [], card: { titlu: '⭐ Plutirea corpurilor', randuri: ['Plutește corpul mai ușor decât apa care i-ar lua locul.', 'Nu doar greutatea contează, ci și materialul și forma.', 'Plastilina: bila se scufundă, bărcuța plutește.', 'Apa sărată împinge mai tare: oul plutește.', 'La apă, doar cu un adult; în barcă, cu vesta de salvare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Un corp plutește dacă e mai ușor decât apa care i-ar lua locul. Contează materialul și forma.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce face un dop de plută pus în apă?', null, 'plutește', ['se scufundă']),
    e('Ce face o cheie de metal pusă în apă?', null, 'se scufundă', ['plutește']),
    e('Ce schimbăm la plastilină ca să plutească?', null, 'forma', ['culoarea', 'greutatea'], 'Bila se scufundă, dar bărcuța din aceeași plastilină plutește: contează forma.'),
    e('Ce dizolvăm în apă ca oul proaspăt să plutească?', null, 'multă sare', ['apă rece', 'nisip'], 'Apa cu multă sare împinge mai tare în sus și ține oul la suprafață.'),
    e('Care este ordinea pașilor unui cercetător?', null, 'predicție, experiment, concluzie', ['concluzie, experiment, predicție', 'experiment, concluzie, predicție'], 'Întâi spunem ce credem, apoi încercăm și observăm, la final spunem ce am aflat.'),
    e('Ce porți mereu într-o barcă?', null, 'vesta de salvare', ['ochelari de soare', 'aripioarele'], 'Vesta de salvare îți ține capul deasupra apei. Aripioarele și colacul sunt doar jucării.'),
  ];
}
