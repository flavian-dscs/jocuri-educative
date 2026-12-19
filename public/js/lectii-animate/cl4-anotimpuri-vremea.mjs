// Științe ale naturii, clasa a IV-a: Anotimpurile și modificările vremii – de ce avem anotimpuri (axa înclinată a
// Pământului în drumul lui în jurul Soarelui, nu distanța față de Soare); razele care cad aproape drept vara și oblic
// iarna (experimentul cu lanterna); lungimea zilei vara și iarna; ce este vremea și cum e ea în fiecare anotimp, în
// România; observarea vremii: termometrul la umbră, temperaturile sub zero, simbolurile meteo, jurnalul vremii. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-anotimpuri-vremea', titlu: 'Anotimpurile și modificările vremii', icon: '🌦️', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-anotimpuri-vremea'] };
export const CAPITOLE = ['Pornim', 'De ce avem anotimpuri', 'Ziua și vremea', 'Observăm vremea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, c = '#1e293b', anc = 'middle') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" text-anchor="${anc}" fill="${c}">${t}</text>`;

// Pământul văzut din lateral: axa înclinată cu cam 23 de grade, mereu spre aceeași parte; jumătatea dinspre Soare e luminată.
// soare: +1 dacă Soarele e la dreapta, -1 dacă e la stânga. Punctul roșu: un loc ca România (45° nord), pe meridianul de amiază.
const T = (23.5 * Math.PI) / 180, NX = Math.sin(T), NY = -Math.cos(T), EX = Math.cos(T), EY = Math.sin(T);
const f1 = (v) => Math.round(v * 10) / 10;
const pamant = (cx, cy, soare, r = 28) => {
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#3b82f6"/>`;
  s += `<path d="M ${cx} ${cy - r} A ${r} ${r} 0 0 ${soare > 0 ? 0 : 1} ${cx} ${cy + r} Z" fill="#0f172a" opacity="0.6"/>`;
  s += `<line x1="${f1(cx - r * EX)}" y1="${f1(cy - r * EY)}" x2="${f1(cx + r * EX)}" y2="${f1(cy + r * EY)}" stroke="#e2e8f0" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  s += `<line x1="${f1(cx - 46 * NX)}" y1="${f1(cy - 46 * NY)}" x2="${f1(cx + 46 * NX)}" y2="${f1(cy + 46 * NY)}" stroke="#ffffff" stroke-width="3"/>`;
  s += txt(f1(cx + 57 * NX), f1(cy + 57 * NY + 5), 'N', 14, '#ffffff');
  const c45 = Math.SQRT1_2, ex = soare * EX, ey = soare * EY;
  s += `<circle cx="${f1(cx + r * (c45 * ex + c45 * NX))}" cy="${f1(cy + r * (c45 * ey + c45 * NY))}" r="5" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/>`;
  return s;
};
const ORBITA_IMG = svg(
  '<rect width="560" height="300" rx="14" fill="#1e293b"/>' +
  '<ellipse cx="280" cy="150" rx="215" ry="95" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 6"/>' +
  '<line x1="236" y1="150" x2="100" y2="150" stroke="#fde047" stroke-width="2" stroke-dasharray="4 4"/>' +
  '<line x1="324" y1="150" x2="460" y2="150" stroke="#fde047" stroke-width="2" stroke-dasharray="4 4"/>' +
  '<circle cx="280" cy="150" r="52" fill="#fde68a" opacity="0.35"/><circle cx="280" cy="150" r="38" fill="#facc15"/>' +
  txt(280, 156, 'Soarele', 15) +
  pamant(65, 150, 1) + pamant(495, 150, -1) +
  txt(72, 218, 'IUNIE', 17, '#fde047') + txt(72, 238, 'vară la noi', 15, '#ffffff') +
  txt(480, 218, 'DECEMBRIE', 17, '#93c5fd') + txt(480, 238, 'iarnă la noi', 15, '#ffffff') +
  '<circle cx="190" cy="283" r="5" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/>' + txt(202, 288, 'România', 14, '#ffffff', 'start') +
  '<line x1="300" y1="276" x2="300" y2="294" stroke="#ffffff" stroke-width="3"/>' + txt(310, 288, 'axa Pământului', 14, '#ffffff', 'start'),
  560, 300,
);
const ORBITA = [{ k: 'orb', img: ORBITA_IMG, x: 312, y: 190, m: 560, h: 300 }];

// Razele la prânz: vara cad aproape drept (pata e mică), iarna cad oblic (aceeași lumină pe o pată cam de două ori mai mare).
const RAZE_IMG = svg(
  '<rect width="560" height="290" rx="14" fill="#e0f2fe"/>' +
  '<rect x="8" y="250" width="264" height="32" fill="#86efac"/><rect x="288" y="250" width="264" height="32" fill="#f1f5f9"/>' +
  '<line x1="280" y1="10" x2="280" y2="282" stroke="#94a3b8" stroke-width="2"/>' +
  '<polygon points="82.4,146.6 129.2,129.5 173,250 120,250" fill="#fde047" opacity="0.75"/>' +
  '<circle cx="96" cy="110" r="20" fill="#facc15" stroke="#f59e0b" stroke-width="3"/>' +
  '<rect x="120" y="246" width="53" height="8" fill="#ea580c"/>' +
  '<polygon points="357.5,216.2 378.7,170.9 548,250 430,250" fill="#fde047" opacity="0.75"/>' +
  '<circle cx="341" cy="181" r="18" fill="#facc15" stroke="#f59e0b" stroke-width="3"/>' +
  '<rect x="430" y="246" width="118" height="8" fill="#fb923c"/>' +
  txt(160, 34, 'VARA: Soarele sus', 18) + txt(160, 56, 'razele cad aproape drept', 15, '#334155') +
  txt(420, 34, 'IARNA: Soarele jos', 18) + txt(420, 56, 'razele cad oblic', 15, '#334155') +
  txt(140, 274, 'pată mică: încălzește mult', 14) + txt(420, 274, 'pată mare: încălzește puțin', 14),
  560, 290,
);
const RAZE = [{ k: 'raze', img: RAZE_IMG, x: 312, y: 190, m: 560, h: 290 }];

// Cât ține ziua (partea galbenă) într-o zi întreagă de 24 de ore, la noi.
const ZILE_IMG = (() => {
  const X0 = 140, L = 360, px = L / 24;
  let s = '<rect width="560" height="230" rx="14" fill="#ffffff"/>' + txt(280, 30, 'Cât ține ziua la noi (din 24 de ore)', 18);
  [['21 iunie', 4.25, 19.75, 'ziua ≈ 15 ore și jumătate'], ['20 martie', 6, 18, 'ziua ≈ 12 ore'], ['21 decembrie', 7.5, 16.5, 'ziua ≈ 9 ore']].forEach(([zi, a, b, et], i) => {
    const y = 52 + i * 50;
    s += txt(X0 - 10, y + 24, zi, 15, '#1e293b', 'end');
    s += `<rect x="${X0}" y="${y}" width="${L}" height="34" rx="6" fill="#1e3a8a"/>`;
    s += `<rect x="${X0 + a * px}" y="${y}" width="${(b - a) * px}" height="34" fill="#facc15"/>`;
    s += txt(X0 + ((a + b) / 2) * px, y + 23, et, 14);
  });
  for (const h of [0, 6, 12, 18, 24]) s += `<line x1="${X0 + h * px}" y1="200" x2="${X0 + h * px}" y2="208" stroke="#475569" stroke-width="2"/>` + txt(X0 + h * px, 224, `ora ${h}`, 13, '#475569');
  return svg(s, 560, 230);
})();
const ZILE = [{ k: 'zile', img: ZILE_IMG, x: 312, y: 170, m: 560, h: 230 }];

// Termometrul cu scara de la -10 la 30 de grade; coloana roșie urcă până la valoare.
const termometru = (v) => {
  const y = (t) => 270 - (t + 10) * 6;
  let s = '<rect width="130" height="320" rx="14" fill="#ffffff"/>' + txt(65, 20, '°C', 15);
  s += '<rect x="58" y="24" width="18" height="252" rx="9" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>';
  s += `<rect x="62" y="${y(v)}" width="10" height="${290 - y(v)}" fill="#ef4444"/><circle cx="67" cy="292" r="17" fill="#ef4444" stroke="#64748b" stroke-width="2"/>`;
  for (let t = -10; t <= 30; t++) {
    const mare = t % 5 === 0;
    s += `<line x1="80" y1="${y(t)}" x2="${mare ? 96 : 88}" y2="${y(t)}" stroke="${t === 0 ? '#2563eb' : '#334155'}" stroke-width="${mare ? 2 : 1}"/>`;
    if (mare) s += txt(52, y(t) + 5, t < 0 ? `−${-t}` : t, 14, t === 0 ? '#2563eb' : '#1e293b', 'end');
  }
  return svg(s, 130, 320);
};
const TERMO = (k, v, x, eticheta, y = 185) => [{ k, img: termometru(v), x, y, m: 110, h: 271 }, et(`${k}e`, eticheta, x, 360, '#fde68a', 20)];

const ANOTIMPURI = rand([['a1', '🌸', 'primăvara'], ['a2', '☀️', 'vara'], ['a3', '🍂', 'toamna'], ['a4', '❄️', 'iarna']], 140, { m: 74 });
const MIT = [...ANOTIMPURI, et('mi', 'Iarna, Pământul e chiar puțin mai APROAPE de Soare!', 312, 300, '#fecdd3', 20)];
const LANTERNA = [
  ob('l1', '🔦', 'drept: pată mică, puternică', 170, 140, 100),
  ob('l2', '🔦', 'înclinat: pată mare, palidă', 454, 140, 100),
  et('l3', 'aceeași lumină, pe o suprafață mai mare', 312, 310, '#bfdbfe', 20),
];
const VREMEA = [
  et('v0', 'VREMEA = cum e aerul într-un loc, într-un moment', 312, 50, '#bbf7d0', 20),
  ...[['v1', '🌡️', 'cald, rece'], ['v2', '☁️', 'senin, noros'], ['v3', '🌧️', 'ploaie, zăpadă'], ['v4', '🌬️', 'vânt']].map(([k, e, l], i) => ob(k, e, l, [80, 230, 392, 550][i], 190, 64)),
];
// cele patru anotimpuri, câte un sfert de tablă: titlul și două rânduri
const IN_RO = [['🌸 primăvara', '#fbcfe8', 'se încălzește treptat', 'vreme schimbătoare, ploi'], ['☀️ vara', '#fde68a', 'cald, uneori caniculă', 'averse și furtuni'], ['🍂 toamna', '#fed7aa', 'se răcește, ceață', 'ploi mărunte, brumă'], ['❄️ iarna', '#bfdbfe', 'ger, ninsoare, polei', 'uneori viscol']]
  .flatMap(([t, bg, a, b], i) => {
    const x = i % 2 ? 464 : 160, y = i < 2 ? 45 : 225;
    return [et(`r${i}`, t, x, y, bg, 22), et(`r${i}0`, a, x, y + 58, '#f8fafc', 18), et(`r${i}1`, b, x, y + 116, '#f8fafc', 18)];
  });
const SIMBOLURI = [
  ...rand([['s1', '☀️', 'senin'], ['s2', '⛅', 'parțial noros'], ['s3', '☁️', 'noros']], 110, { m: 70 }),
  ...rand([['s4', '🌧️', 'ploaie'], ['s5', '❄️', 'ninsoare'], ['s6', '🌬️', 'vânt']], 270, { m: 70 }),
];
const XS = [90, 230, 380, 530];
const rnd = (i, a, b, c, d, bg = '#f8fafc') => [et(`j${i}a`, a, XS[0], 50 + i * 60, bg, 20), et(`j${i}b`, b, XS[1], 50 + i * 60, bg, 20), et(`j${i}c`, c, XS[2], 50 + i * 60, bg, 20), et(`j${i}d`, d, XS[3], 50 + i * 60, bg, 20)];
const JURNAL = [
  ...rnd(0, 'Ziua', 'Cerul', 'Ora 8', 'Vântul', '#bfdbfe'),
  ...rnd(1, 'luni', '☀️', '8 °C', 'slab'),
  ...rnd(2, 'marți', '⛅', '10 °C', 'slab'),
  ...rnd(3, 'miercuri', '🌧️', '7 °C', 'puternic'),
  ...rnd(4, 'joi', '☁️', '9 °C', 'slab'),
  ...rnd(5, 'vineri', '☀️', '13 °C', 'fără vânt'),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Știi deja că anul are patru anotimpuri, fiecare cu câte trei luni. Azi aflăm de ce se schimbă anotimpurile și cum se schimbă vremea de la unul la altul.', s: { obiecte: ANOTIMPURI } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că vara e cald pentru că Pământul se apropie de Soare. Nu e așa?' },
  { c: 'B', poza: 'arata', t: 'Mulți oameni cred asta, dar nu e adevărat! Distanța până la Soare se schimbă foarte puțin în timpul anului. Ba chiar, la începutul lui ianuarie, în mijlocul iernii noastre, Pământul e puțin mai aproape de Soare decât în iulie.', s: { obiecte: MIT } },

  // De ce avem anotimpuri
  { cap: 1, c: 'B', poza: 'arata', t: 'Pământul face un drum în jurul Soarelui, care durează un an. În tot acest timp, axa lui, linia închipuită dintre Polul Nord și Polul Sud, stă înclinată, mereu spre aceeași parte.', s: { obiecte: ORBITA } },
  { c: 'B', poza: 'arata', t: 'Privește desenul. În iunie, jumătatea de nord a Pământului, unde e și România, este aplecată spre Soare: la noi e vară. În decembrie, aceeași jumătate stă aplecată în partea opusă Soarelui: la noi e iarnă.', s: { obiecte: ORBITA } },
  { c: 'B', q: { text: 'De ce avem anotimpuri?', var: ['axa Pământului e înclinată', 'Pământul se apropie de Soare', 'Soarele se stinge iarna'], corect: 'axa Pământului e înclinată', bine: 'Bravo! Axa înclinată face ca jumătatea noastră să fie aplecată când spre Soare, când în partea opusă.', rau: 'Distanța până la Soare se schimbă foarte puțin. Anotimpurile vin din axa înclinată a Pământului.' }, s: { obiecte: ORBITA } },
  { c: 'B', poza: 'arata', t: 'Când jumătatea noastră e aplecată spre Soare, la prânz Soarele urcă sus pe cer și razele lui cad aproape drept. Iarna, Soarele rămâne jos, iar razele cad oblic, adică pieziș.', s: { obiecte: RAZE } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă, cu o lanternă și o foaie. Ține lanterna drept deasupra foii: pata de lumină e mică și strălucitoare. Înclin-o: pata se lățește și devine palidă. Aceeași lumină se întinde pe o suprafață mai mare, deci fiecare bucată primește mai puțină.', s: { obiecte: LANTERNA } },
  { c: 'B', q: { text: 'Iarna, razele Soarelui cad oblic. Ce se întâmplă?', var: ['încălzesc mai puțin', 'încălzesc mai mult', 'nu mai ajung la noi'], corect: 'încălzesc mai puțin', bine: 'Corect! Razele oblice se întind pe o suprafață mare, așa că fiecare bucată de pământ primește mai puțină căldură.', rau: 'Razele oblice ajung la noi, dar se întind pe o suprafață mai mare, ca pata lanternei înclinate. De aceea încălzesc mai puțin.' }, s: { obiecte: RAZE } },

  // Ziua și vremea
  { cap: 2, c: 'B', poza: 'arata', t: 'Înclinarea axei schimbă și lungimea zilei. Vara, la noi, Soarele stă pe cer cam cincisprezece ore și jumătate. Iarna, doar cam nouă ore. În martie și în septembrie, ziua și noaptea sunt aproape egale.', s: { obiecte: ZILE } },
  { c: 'B', poza: 'arata', t: 'Deci vara se adună două lucruri: razele cad mai drept, iar Soarele încălzește mai multe ore. Iarna e invers: raze oblice și zile scurte. De aceea e frig.', s: { obiecte: ZILE } },
  { c: 'B', q: { text: 'Cam câte ore stă Soarele pe cer iarna, la noi?', var: ['cam nouă ore', 'cam cincisprezece ore', 'douăzeci și patru de ore'], corect: 'cam nouă ore', bine: 'Bravo! Iarna ziua e scurtă, cam nouă ore, iar noaptea e lungă.', rau: 'Cincisprezece ore și jumătate ține ziua vara. Iarna, Soarele stă pe cer doar cam nouă ore.' }, s: { obiecte: ZILE } },
  { c: 'B', poza: 'arata', t: 'Așa se schimbă și vremea. Vremea înseamnă cum e aerul într-un loc, într-un anumit moment: cald sau rece, senin sau noros, cu ploaie, ninsoare sau vânt. Ea se schimbă de la o zi la alta.', s: { obiecte: VREMEA } },
  { c: 'B', poza: 'arata', t: 'Fiecare anotimp are însă vremea lui obișnuită. La noi, primăvara se încălzește, cu vreme schimbătoare și ploi dese. Vara e cald, cu averse și furtuni. Toamna se răcește și apar ceața și bruma. Iarna vin gerul, ninsoarea și poleiul.', s: { obiecte: IN_RO } },
  { c: 'B', q: { text: 'În ce anotimp sunt mai dese, la noi, furtunile cu fulgere și tunete?', var: ['vara', 'iarna', 'toamna târziu'], corect: 'vara', bine: 'Corect! Vara aerul e foarte cald, urcă repede și formează nori de furtună.', rau: 'Iarna și toamna târziu e prea rece pentru norii mari de furtună. Furtunile cu fulgere sunt dese vara.' }, s: { obiecte: cu(IN_RO, ['r1', 'r11'], { lumina: true }) } },

  // Observăm vremea
  { cap: 3, c: 'B', poza: 'arata', t: 'Vremea se poate observa și măsura. Temperatura aerului o măsurăm cu termometrul, în grade Celsius. Îl punem la umbră, nu în bătaia soarelui, și îl citim mereu la aceeași oră.', s: { obiecte: [...TERMO('t1', 12, 160, '12 °C: peste zero'), et('tu', 'la umbră, la aceeași oră', 440, 180, '#bbf7d0', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar iarna, când e ger, termometrul coboară sub zero. Cum citesc atunci?' },
  { c: 'B', poza: 'arata', t: 'Zero grade e temperatura la care îngheață apa. Sub zero scriem cu minus în față: minus cinci grade înseamnă cinci grade sub zero. Cu cât numărul de după minus e mai mare, cu atât e mai frig.', s: { obiecte: [...TERMO('t1', 12, 160, '12 °C: peste zero'), ...TERMO('t2', -5, 440, '−5 °C: sub zero')] } },
  { c: 'B', q: { text: '−8 °C sau −2 °C: care e mai rece?', rostit: 'Minus opt grade sau minus două grade: care e mai rece?', var: ['minus opt grade', 'minus două grade'], corect: 'minus opt grade', bine: 'Bravo! Minus opt înseamnă opt grade sub zero, deci mai jos pe termometru și mai frig.', rau: 'Minus două grade e aproape de zero. Minus opt e mult mai jos pe termometru, deci mai rece.' } },
  { c: 'B', poza: 'arata', t: 'Ca să nu scriem mult, folosim simboluri meteo, aceleași pe care le vezi la prognoza vremii: soarele pentru senin, norul pentru noros, norul cu picături pentru ploaie, fulgul pentru ninsoare.', s: { obiecte: SIMBOLURI } },
  { c: 'B', poza: 'arata', t: 'Observațiile le scriem într-un jurnal al vremii. Iată jurnalul unei săptămâni de aprilie: ziua, cerul, temperatura de la ora opt și vântul.', s: { obiecte: JURNAL } },
  { c: 'B', q: { text: 'Care a fost cea mai caldă dimineață din jurnal?', var: ['vineri', 'luni', 'miercuri'], corect: 'vineri', bine: 'Corect! Vineri termometrul a arătat treisprezece grade, cel mai mult din săptămână.', rau: 'Comparăm coloana cu temperaturile: vineri sunt treisprezece grade, mai mult decât în orice altă zi.' }, s: { obiecte: cu(JURNAL, ['j5a', 'j5c'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Îmi fac și eu un jurnal al vremii! Pun termometrul la umbră și notez în fiecare dimineață, la aceeași oră.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte de ce avem anotimpuri și cum observăm vremea.', s: { obiecte: [], card: { titlu: '⭐ Anotimpurile și vremea', randuri: ['Avem anotimpuri pentru că axa Pământului e înclinată.', 'Vara: razele cad aproape drept și zilele sunt lungi.', 'Iarna: razele cad oblic și zilele sunt scurte.', 'Vremea se schimbă de la o zi la alta; fiecare anotimp are vremea lui.', 'O observăm cu termometrul la umbră, cu simboluri și în jurnalul vremii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Anotimpurile vin din axa înclinată a Pământului. Vara razele cad aproape drept și zilele sunt lungi, iarna razele cad oblic și zilele sunt scurte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('De ce avem anotimpuri?', null, 'axa Pământului e înclinată', ['Pământul se apropie de Soare', 'Soarele se stinge iarna']),
    e('Cum cad razele Soarelui vara, la prânz?', null, 'aproape drept', ['foarte oblic', 'nu cad deloc'], 'Vara, la prânz, Soarele e sus pe cer, iar razele cad aproape drept.'),
    e('În ce anotimp sunt zilele cele mai scurte?', null, 'iarna', ['vara', 'primăvara'], 'Iarna Soarele stă pe cer doar cam nouă ore.'),
    e('Cu ce instrument măsurăm temperatura aerului?', null, 'termometrul', ['girueta', 'pluviometrul'], 'Termometrul arată temperatura în grade Celsius.'),
    e('Unde punem termometrul ca să aflăm temperatura aerului?', null, 'la umbră', ['în bătaia soarelui', 'lângă calorifer'], 'În soare termometrul se încălzește singur și arată mai mult decât are aerul.'),
    e('Ce simbol meteo desenăm pentru o zi cu ninsoare?', null, 'un fulg', ['un soare', 'un nor cu picături'], 'Fulgul înseamnă ninsoare, norul cu picături înseamnă ploaie, soarele înseamnă senin.'),
  ];
}
