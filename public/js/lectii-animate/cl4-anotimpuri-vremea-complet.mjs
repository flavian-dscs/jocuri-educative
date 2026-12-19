// Științe ale naturii, clasa a IV-a (varianta Completă): Anotimpurile și modificările vremii, pe larg – drumul Pământului
// în jurul Soarelui (un an) cu axa înclinată mereu spre aceeași parte, cele patru poziții (iunie, septembrie, decembrie,
// martie); razele aproape drepte și razele oblice, dovada cu umbra de la prânz; lungimea zilei, solstițiile și
// echinocțiile, începutul anotimpurilor în calendar și la astronomi; vremea și vremea obișnuită a fiecărui anotimp în
// România; exersăm: termometrul (scara, temperaturile sub zero, adăpostul meteorologic), diferența de temperatură numărată
// pe scară, trecând prin zero; capcanele (nu distanța față de Soare, anotimpurile inverse în Australia, ziua cea mai lungă
// nu e cea mai caldă, vremea nu e totuna cu anotimpul, termometrul la soare); aplicăm: jurnalul vremii pe o săptămână de
// ianuarie, nopțile senine, prognoza. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-anotimpuri-vremea-complet', baza: 'cl4-anotimpuri-vremea', titlu: 'Anotimpurile și modificările vremii', icon: '🌦️', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-anotimpuri-vremea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, c = '#1e293b', anc = 'middle') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" text-anchor="${anc}" fill="${c}">${t}</text>`;
const f1 = (v) => Math.round(v * 10) / 10;

// Pământul văzut din lateral: axa înclinată cu cam 23 de grade, mereu spre aceeași parte (spre Steaua Polară).
// soare: direcția spre Soare ('d' dreapta, 's' stânga, 'j' jos, 'u' sus); jumătatea dinspre Soare e luminată.
// La iunie și decembrie, punctul roșu e un loc ca România (45° nord), pe meridianul de amiază.
const T = (23.5 * Math.PI) / 180, NX = Math.sin(T), NY = -Math.cos(T), EX = Math.cos(T), EY = Math.sin(T);
const pamant = (cx, cy, soare, r = 24) => {
  const umbra = { d: `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} Z`, s: `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} Z`, j: `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`, u: `M ${cx - r} ${cy} A ${r} ${r} 0 0 0 ${cx + r} ${cy} Z` }[soare];
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#3b82f6"/><path d="${umbra}" fill="#0f172a" opacity="0.6"/>`;
  s += `<line x1="${f1(cx - r * EX)}" y1="${f1(cy - r * EY)}" x2="${f1(cx + r * EX)}" y2="${f1(cy + r * EY)}" stroke="#e2e8f0" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  s += `<line x1="${f1(cx - 40 * NX)}" y1="${f1(cy - 40 * NY)}" x2="${f1(cx + 40 * NX)}" y2="${f1(cy + 40 * NY)}" stroke="#ffffff" stroke-width="3"/>`;
  s += txt(f1(cx + 50 * NX), f1(cy + 50 * NY + 5), 'N', 13, '#ffffff');
  if (soare === 'd' || soare === 's') {
    const sg = soare === 'd' ? 1 : -1, c45 = Math.SQRT1_2;
    s += `<circle cx="${f1(cx + r * c45 * (sg * EX + NX))}" cy="${f1(cy + r * c45 * (sg * EY + NY))}" r="5" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/>`;
  }
  return s;
};
const ORBITA_IMG = svg(
  '<rect width="560" height="330" rx="14" fill="#1e293b"/>' +
  '<ellipse cx="280" cy="165" rx="215" ry="108" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 6"/>' +
  '<circle cx="280" cy="165" r="48" fill="#fde68a" opacity="0.35"/><circle cx="280" cy="165" r="35" fill="#facc15"/>' + txt(280, 171, 'Soarele', 14) +
  pamant(65, 165, 'd') + pamant(495, 165, 's') + pamant(280, 57, 'j') + pamant(280, 273, 'u') +
  txt(72, 228, 'IUNIE', 16, '#fde047') + txt(72, 247, 'vară la noi', 14, '#ffffff') +
  txt(482, 228, 'DECEMBRIE', 16, '#93c5fd') + txt(482, 247, 'iarnă la noi', 14, '#ffffff') +
  txt(322, 40, 'MARTIE', 16, '#f9a8d4', 'start') + txt(322, 59, 'primăvară la noi', 14, '#ffffff', 'start') +
  txt(322, 288, 'SEPTEMBRIE', 16, '#fdba74', 'start') + txt(322, 307, 'toamnă la noi', 14, '#ffffff', 'start') +
  '<circle cx="24" cy="314" r="5" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/>' + txt(35, 319, 'România', 13, '#ffffff', 'start') +
  '<line x1="470" y1="306" x2="470" y2="322" stroke="#ffffff" stroke-width="3"/>' + txt(478, 319, 'axa', 13, '#ffffff', 'start'),
  560, 330,
);
const ORBITA = [{ k: 'orb', img: ORBITA_IMG, x: 312, y: 200, m: 560, h: 330 }];

// Razele la prânz, la noi: vara Soarele urcă la cam 69 de grade, iarna doar la cam 22 de grade; aceeași lumină cade pe o pată
// de peste două ori mai mare iarna.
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

// Umbra unui copil la prânz: vara e scurtă (Soarele sus), iarna e mai lungă decât copilul (Soarele jos).
const copil = (x) => `<rect x="${x - 7}" y="124" width="14" height="56" rx="5" fill="#2563eb"/><circle cx="${x}" cy="113" r="11" fill="#fbbf24"/>`;
const UMBRA_IMG = svg(
  '<rect width="560" height="230" rx="14" fill="#e0f2fe"/>' +
  '<rect x="8" y="180" width="264" height="42" fill="#86efac"/><rect x="288" y="180" width="264" height="42" fill="#f1f5f9"/>' +
  '<line x1="280" y1="10" x2="280" y2="222" stroke="#94a3b8" stroke-width="2"/>' +
  '<circle cx="95" cy="58" r="16" fill="#facc15" stroke="#f59e0b" stroke-width="3"/>' +
  '<line x1="104" y1="81" x2="137" y2="180" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4"/>' +
  '<rect x="110" y="176" width="27" height="8" rx="3" fill="#334155"/>' + copil(110) +
  '<circle cx="306" cy="96" r="16" fill="#facc15" stroke="#f59e0b" stroke-width="3"/>' +
  '<line x1="326" y1="104" x2="513" y2="180" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4"/>' +
  '<rect x="340" y="176" width="173" height="8" rx="3" fill="#334155"/>' + copil(340) +
  txt(180, 32, 'VARA, la prânz', 17) + txt(180, 52, 'umbră scurtă', 15, '#334155') +
  txt(440, 32, 'IARNA, la prânz', 17) + txt(440, 52, 'umbră lungă', 15, '#334155') +
  txt(140, 208, 'Soarele e sus', 14) + txt(420, 208, 'Soarele e jos', 14),
  560, 230,
);
const UMBRA = [{ k: 'umb', img: UMBRA_IMG, x: 312, y: 170, m: 560, h: 230 }];

// Cât ține ziua (partea galbenă) într-o zi întreagă de 24 de ore, la noi, în cele patru zile speciale ale anului.
const ZILE_IMG = (() => {
  const X0 = 150, L = 360, px = L / 24;
  let s = '<rect width="560" height="270" rx="14" fill="#ffffff"/>' + txt(280, 28, 'Cât ține ziua la noi (din 24 de ore)', 18);
  [['20 martie', 6, 18, 'ziua ≈ 12 ore'], ['21 iunie', 4.25, 19.75, 'ziua ≈ 15 ore și jumătate'], ['23 septembrie', 6, 18, 'ziua ≈ 12 ore'], ['21 decembrie', 7.5, 16.5, 'ziua ≈ 9 ore']].forEach(([zi, a, b, e], i) => {
    const y = 44 + i * 48;
    s += txt(X0 - 10, y + 23, zi, 15, '#1e293b', 'end');
    s += `<rect x="${X0}" y="${y}" width="${L}" height="34" rx="6" fill="#1e3a8a"/><rect x="${X0 + a * px}" y="${y}" width="${(b - a) * px}" height="34" fill="#facc15"/>`;
    s += txt(X0 + ((a + b) / 2) * px, y + 23, e, 14);
  });
  for (const h of [0, 6, 12, 18, 24]) s += `<line x1="${X0 + h * px}" y1="240" x2="${X0 + h * px}" y2="248" stroke="#475569" stroke-width="2"/>` + txt(X0 + h * px, 264, `ora ${h}`, 13, '#475569');
  return svg(s, 560, 270);
})();
const ZILE = [{ k: 'zile', img: ZILE_IMG, x: 312, y: 175, m: 560, h: 270 }];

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
const TERMO = (k, v, x, eticheta, y = 180) => [{ k, img: termometru(v), x, y, m: 110, h: 271 }, et(`${k}e`, eticheta, x, 360, '#fde68a', 20)];

const START = [...rand([['a1', '🌸', 'primăvara'], ['a2', '☀️', 'vara'], ['a3', '🍂', 'toamna'], ['a4', '❄️', 'iarna']], 130, { m: 70 }), et('a5', 'De ce? Cum se schimbă vremea? Cum o măsurăm?', 312, 290, '#bbf7d0', 20)];
const SPECIALE = [
  et('z0', 'Zilele speciale ale anului', 312, 45, '#bbf7d0', 24),
  et('z1', '20 martie: echinocțiul de primăvară, zi = noapte', 312, 115, '#fbcfe8', 19),
  et('z2', '21 iunie: solstițiul de vară, ziua cea mai lungă', 312, 175, '#fde68a', 19),
  et('z3', '23 septembrie: echinocțiul de toamnă, zi = noapte', 312, 235, '#fed7aa', 19),
  et('z4', '21 decembrie: solstițiul de iarnă, ziua cea mai scurtă', 312, 295, '#bfdbfe', 19),
  et('z5', 'În calendar, primăvara începe la 1 martie.', 312, 365, '#f8fafc', 18),
];
const VS = [
  et('w1', '☀️ VARA', 160, 50, '#fde68a', 24), et('w2', '❄️ IARNA', 464, 50, '#bfdbfe', 24),
  et('w3', 'raze aproape drepte', 160, 130, '#fef3c7', 20), et('w4', 'raze oblice', 464, 130, '#e0f2fe', 20),
  et('w5', 'zile lungi', 160, 200, '#fef3c7', 20), et('w6', 'zile scurte', 464, 200, '#e0f2fe', 20),
  et('w7', '= căldură multă', 160, 290, '#fecdd3', 22), et('w8', '= frig', 464, 290, '#bfdbfe', 22),
];
const VREMEA = [
  et('v0', 'VREMEA = starea aerului într-un loc și într-un moment', 312, 50, '#bbf7d0', 19),
  ...rand([['v1', '🌡️', 'temperatura'], ['v2', '☁️', 'norii'], ['v3', '🌧️', 'precipitațiile'], ['v4', '🌬️', 'vântul']], 180, { m: 64 }),
  et('v5', 'se schimbă de la o oră la alta', 312, 320, '#f8fafc', 20),
];
const PV = [
  et('p0', '🌸 PRIMĂVARA', 160, 50, '#fbcfe8', 22), et('p1', '☀️ VARA', 464, 50, '#fde68a', 22),
  et('p2', 'se încălzește treptat', 160, 120, '#f8fafc', 18), et('p3', 'cald, zile de caniculă', 464, 120, '#f8fafc', 18),
  et('p4', 'vreme schimbătoare, ploi', 160, 180, '#f8fafc', 18), et('p5', 'averse, furtuni, grindină', 464, 180, '#f8fafc', 18),
  et('p6', 'uneori ninge în aprilie', 160, 240, '#f8fafc', 18), et('p7', 'uneori secetă', 464, 240, '#f8fafc', 18),
];
const TI = [
  et('q0', '🍂 TOAMNA', 160, 50, '#fed7aa', 22), et('q1', '❄️ IARNA', 464, 50, '#bfdbfe', 22),
  et('q2', 'se răcește', 160, 120, '#f8fafc', 18), et('q3', 'ger, sub zero grade', 464, 120, '#f8fafc', 18),
  et('q4', 'ceață, ploi mărunte', 160, 180, '#f8fafc', 18), et('q5', 'ninsoare, polei', 464, 180, '#f8fafc', 18),
  et('q6', 'prima brumă', 160, 240, '#f8fafc', 18), et('q7', 'crivăț și viscol, în est', 464, 240, '#f8fafc', 18),
];
const ADAPOST = [
  ob('ad', '🏠', 'adăpostul meteorologic', 150, 150, 110),
  et('a1', 'alb, cu pereți ca jaluzelele', 430, 90, '#f8fafc', 19),
  et('a2', 'la umbră, la cam 2 m de sol', 430, 160, '#f8fafc', 19),
  et('a3', 'citit la ore fixe', 430, 230, '#f8fafc', 19),
];
const DOUA_T = [...TERMO('t1', -3, 160, 'ora 8: −3 °C'), ...TERMO('t2', 5, 464, 'ora 12: 5 °C')];
// termometrele micșorate și coborâte, ca să încapă calculul cu creta
const DOUA_T_MIC = [{ ...DOUA_T[0], x: 200, y: 320, m: 60, h: 148 }, { ...DOUA_T[2], x: 424, y: 320, m: 60, h: 148 }];
const DISTANTA = [
  ob('d1', '☀️', '', 312, 80, 80),
  et('d2', 'începutul lui ianuarie: Pământul e cel mai APROAPE de Soare', 312, 190, '#bfdbfe', 18),
  et('d3', 'începutul lui iulie: Pământul e cel mai DEPARTE de Soare', 312, 250, '#fde68a', 18),
  et('d4', 'Totuși, la noi e iarnă în ianuarie!', 312, 330, '#fecdd3', 22),
];
const AUSTRALIA = [
  ob('u1', '🎄', 'Crăciunul la noi: iarnă', 170, 140, 110),
  ob('u2', '🏖️', 'Crăciunul în Australia: vară', 454, 140, 110),
  et('u3', 'jumătatea de sud: anotimpurile sunt invers', 312, 310, '#bbf7d0', 20),
];
const INTARZIERE = [
  ob('i1', '🍲', 'se încălzește încet', 140, 130, 100),
  et('i2', 'ziua cea mai lungă: iunie', 440, 90, '#fde68a', 20),
  et('i3', 'cele mai calde zile: iulie, august', 440, 160, '#fecdd3', 20),
  et('i4', 'cele mai reci zile: ianuarie', 440, 230, '#bfdbfe', 20),
];
const SOARE_UMBRA = [
  ob('s1', '🌡️', 'în soare: 30 °C', 170, 140, 100),
  ob('s2', '🌡️', 'la umbră: 22 °C', 454, 140, 100),
  et('s3', 'temperatura aerului se măsoară la umbră', 312, 310, '#bbf7d0', 20),
];
const XS = [90, 230, 380, 530];
const rnd = (i, a, b, c, d, bg = '#f8fafc') => [et(`j${i}a`, a, XS[0], 50 + i * 60, bg, 20), et(`j${i}b`, b, XS[1], 50 + i * 60, bg, 20), et(`j${i}c`, c, XS[2], 50 + i * 60, bg, 20), et(`j${i}d`, d, XS[3], 50 + i * 60, bg, 20)];
const JURNAL = [
  ...rnd(0, 'Ziua', 'Cerul', 'Ora 8', 'Ora 12', '#bfdbfe'),
  ...rnd(1, 'luni', '❄️', '−3 °C', '0 °C'),
  ...rnd(2, 'marți', '☁️', '−1 °C', '2 °C'),
  ...rnd(3, 'miercuri', '☀️', '−7 °C', '1 °C'),
  ...rnd(4, 'joi', '🌫️', '−2 °C', '0 °C'),
  ...rnd(5, 'vineri', '❄️', '−4 °C', '−1 °C'),
];
const PROGNOZA = [
  ob('g0', '📺', 'prognoza pentru weekend', 312, 70, 70),
  et('g1', 'sâmbătă: ❄️ ninsoare, între −10 °C și −2 °C', 312, 170, '#bfdbfe', 20),
  et('g2', 'duminică: ☀️ senin, între −8 °C și 1 °C', 312, 230, '#fde68a', 20),
  et('g3', '🧤 haine groase, căciulă, mănuși', 312, 320, '#bbf7d0', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cercetăm pe larg anotimpurile: de ce există, de ce vara zilele sunt lungi și cum se schimbă vremea. La final vei citi un jurnal al vremii, ca un meteorolog.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Știu că ziua și noaptea vin din rotirea Pământului în jurul axei. Dar anotimpurile de unde vin?' },
  { c: 'B', poza: 'arata', t: 'Pământul mai face o mișcare: înconjoară Soarele. Un ocol întreg durează un an, cam trei sute șaizeci și cinci de zile. În acest timp trec, pe rând, toate cele patru anotimpuri.', s: { obiecte: ORBITA } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Secretul este axa Pământului. Ea nu stă dreaptă, ci înclinată, cam cu un sfert dintr-un unghi drept. Și, pe tot drumul, rămâne aplecată spre aceeași parte a cerului, spre Steaua Polară.', s: { obiecte: ORBITA } },
  { c: 'B', poza: 'arata', t: 'Urmărește Pământul pe desen. În iunie, jumătatea de nord, cu România, e aplecată spre Soare: e vară. În decembrie, e aplecată în partea opusă: e iarnă. În martie și în septembrie nu e aplecată nici spre Soare, nici invers: e primăvară, apoi toamnă.', s: { obiecte: ORBITA } },
  { c: 'B', q: { text: 'În decembrie, jumătatea de nord a Pământului e aplecată...', rostit: 'În decembrie, cum e aplecată jumătatea de nord a Pământului?', var: ['în partea opusă Soarelui', 'spre Soare'], corect: 'în partea opusă Soarelui', bine: 'Bravo! De aceea, în decembrie, la noi e iarnă.', rau: 'Spre Soare e aplecată în iunie, când e vară. În decembrie e aplecată în partea opusă, iar la noi e iarnă.' }, s: { obiecte: ORBITA } },
  { c: 'B', poza: 'arata', t: 'Înclinarea schimbă felul în care cad razele. Vara, la prânz, Soarele urcă sus pe cer, iar razele cad aproape drept, adunate pe o pată mică. Iarna, Soarele rămâne jos, iar razele cad oblic, întinse pe o pată mare.', s: { obiecte: RAZE } },
  { c: 'B', poza: 'arata', t: 'La noi, iarna, aceeași lumină se întinde pe o suprafață de peste două ori mai mare decât vara. Așa că fiecare bucată de pământ primește de peste două ori mai puțină căldură.', s: { obiecte: cu(RAZE, 'raze', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Poți verifica asta cu propria umbră. Vara, la prânz, Soarele e sus și umbra ta e scurtă. Iarna, la prânz, Soarele e jos și umbra ta e de câteva ori mai lungă, mai lungă chiar decât ești tu de înalt.', s: { obiecte: UMBRA } },
  { c: 'B', q: { text: 'La prânz, umbra unui copac e mult mai lungă decât copacul. Ce anotimp e, cel mai probabil?', var: ['iarna', 'vara'], corect: 'iarna', bine: 'Corect! Umbra lungă la prânz arată că Soarele e jos pe cer, așa cum e iarna.', rau: 'Vara, la prânz, Soarele e sus și umbrele sunt scurte. O umbră foarte lungă la prânz arată un Soare jos, de iarnă.' }, s: { obiecte: UMBRA } },
  { c: 'B', poza: 'arata', t: 'Înclinarea axei schimbă și lungimea zilei. Când jumătatea noastră e aplecată spre Soare, Soarele stă mai mult pe cer. Pe douăzeci și unu iunie, ziua ține la noi cam cincisprezece ore și jumătate, iar pe douăzeci și unu decembrie, doar cam nouă ore.', s: { obiecte: ZILE } },
  { c: 'B', poza: 'arata', t: 'Ziua cea mai lungă și ziua cea mai scurtă se numesc solstiții: solstițiul de vară și solstițiul de iarnă. Pe la douăzeci martie și douăzeci și trei septembrie, ziua e egală cu noaptea: acestea sunt echinocțiile. Astronomii încep primăvara la echinocțiu, iar în calendarul nostru, primăvara începe la întâi martie.', s: { obiecte: SPECIALE } },
  { c: 'B', q: { text: 'Cum se numește ziua în care ziua e egală cu noaptea?', var: ['echinocțiu', 'solstițiu', 'eclipsă'], corect: 'echinocțiu', bine: 'Bravo! Avem două echinocții pe an: unul primăvara și unul toamna.', rau: 'Solstițiul e ziua cea mai lungă sau cea mai scurtă. Ziua egală cu noaptea se numește echinocțiu.' }, s: { obiecte: cu(SPECIALE, ['z1', 'z3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Vara se adună deci două lucruri: raze care cad aproape drept și zile lungi, în care Soarele încălzește mai multe ore. Iarna, razele oblice și zilele scurte aduc frigul.', s: { obiecte: VS } },
  { c: 'B', poza: 'arata', t: 'Așa se schimbă și vremea. Vremea este starea aerului într-un loc și într-un moment: temperatura, norii, precipitațiile, adică ploaia sau ninsoarea, și vântul. Ea se poate schimba chiar de la o oră la alta.', s: { obiecte: VREMEA } },
  { c: 'B', poza: 'arata', t: 'Fiecare anotimp are însă, an de an, vremea lui obișnuită. În România, primăvara se încălzește treptat, dar vremea e schimbătoare: soare, ploi, uneori chiar ninsoare în aprilie. Vara e cald, cu zile de caniculă, averse și furtuni cu grindină.', s: { obiecte: PV } },
  { c: 'B', poza: 'arata', t: 'Toamna se răcește, vin ceața, ploile mărunte și prima brumă. Iarna aduce gerul, ninsoarea și poleiul, iar în estul țării crivățul poate stârni viscol.', s: { obiecte: TI } },
  { c: 'B', q: { text: 'Dimineața, iarba e albă de brumă, iar frunzele copacilor se îngălbenesc. Ce anotimp e?', var: ['toamna', 'vara', 'primăvara'], corect: 'toamna', bine: 'Corect! Prima brumă și frunzele îngălbenite sunt semne de toamnă.', rau: 'Vara nu e brumă, iar primăvara frunzele sunt noi și verzi. Bruma și frunzele galbene arată toamna.' }, s: { obiecte: TI } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm ca meteorologii. Termometrul are o scară în grade Celsius. Zero grade e temperatura la care îngheață apa. Sub zero scriem cu minus: minus trei grade înseamnă trei grade sub zero.', s: { obiecte: [...TERMO('t1', -3, 160, '−3 °C: sub zero'), et('tx', 'peste zero: urcăm', 440, 120, '#fecdd3', 20), et('ty', 'sub zero: scriem cu minus', 440, 200, '#bfdbfe', 20)] } },
  { c: 'B', poza: 'arata', t: 'Meteorologii țin termometrul într-un adăpost alb, cu pereți ca jaluzelele, la umbră și la cam doi metri de sol. Așa măsoară temperatura aerului, nu pe cea a razelor de soare. Îl citesc la ore fixe, ca să poată compara zilele.', s: { obiecte: ADAPOST } },
  { c: 'B', poza: 'arata', t: 'Exersăm împreună. Într-o dimineață de ianuarie, la ora opt, termometrul arată minus trei grade. La prânz arată cinci grade. Cu câte grade s-a încălzit aerul?', s: { obiecte: DOUA_T } },
  { c: 'C', poza: 'gandeste', t: 'Număr pe scară. De la minus trei până la zero sunt trei grade, iar de la zero până la cinci, încă cinci. În total, opt grade!', s: { obiecte: DOUA_T_MIC, creta: ['de la −3 °C la 0 °C: 3 grade', 'de la 0 °C la 5 °C: 5 grade', '3 + 5 = 8 grade'], cretaY: 40 } },
  { c: 'B', poza: 'arata', t: 'Perfect! Când trecem de sub zero peste zero, numărăm în două bucăți: până la zero și de la zero în sus. Așa aflăm cât de mult s-a schimbat vremea într-o zi.' },
  { c: 'B', q: { text: 'Noaptea: −2 °C. Ziua: 4 °C. Cu câte grade s-a încălzit aerul?', rostit: 'Noaptea au fost minus două grade, iar ziua patru grade. Cu câte grade s-a încălzit aerul?', var: ['șase grade', 'două grade', 'patru grade'], corect: 'șase grade', bine: 'Bravo! Două grade până la zero și încă patru peste zero fac șase grade.', rau: 'Numărăm în două bucăți: de la minus două la zero sunt două grade, apoi de la zero la patru, încă patru. În total, șase grade.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: anotimpurile nu vin din apropierea sau depărtarea de Soare. Drumul Pământului e aproape un cerc. Mai mult, la începutul lui ianuarie, Pământul e cel mai aproape de Soare, iar la noi e tocmai iarnă!', s: { obiecte: DISTANTA, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Încă o dovadă: în jumătatea de sud a Pământului, anotimpurile sunt invers. Când la noi e iarnă, în Australia e vară, iar copiii de acolo petrec Crăciunul la plajă. Dacă ar conta distanța, ar fi iarnă peste tot deodată.', s: { obiecte: AUSTRALIA } },
  { c: 'B', q: { text: 'La noi e iulie, în plină vară. Ce anotimp e în Australia?', var: ['iarnă', 'vară', 'primăvară'], corect: 'iarnă', bine: 'Corect! În iulie, jumătatea de sud e aplecată în partea opusă Soarelui, așa că acolo e iarnă.', rau: 'Jumătatea de sud are anotimpurile invers față de noi. Când la noi e vară, în Australia e iarnă.' }, s: { obiecte: AUSTRALIA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ziua cea mai lungă, din iunie, nu este și cea mai caldă. Pământul și apele se încălzesc încet, ca o oală mare pe foc. De aceea, la noi, cele mai calde zile vin de obicei în iulie și august, iar cele mai reci, în ianuarie.', s: { obiecte: INTARZIERE } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: vremea nu e totuna cu anotimpul. O zi rece, cu lapoviță, în aprilie, nu înseamnă că s-a întors iarna. Și încă ceva: termometrul pus în soare se încălzește singur și arată mai mult decât are aerul.', s: { obiecte: SOARE_UMBRA } },
  { c: 'B', q: { text: 'Termometrul din soare arată 30 °C, iar cel de la umbră 22 °C. Cât are aerul?', rostit: 'Termometrul din soare arată treizeci de grade, iar cel de la umbră douăzeci și două de grade. Câte grade are aerul?', var: ['douăzeci și două de grade', 'treizeci de grade'], corect: 'douăzeci și două de grade', bine: 'Bravo! Temperatura aerului se citește la umbră. Termometrul din soare a fost încălzit direct de raze.', rau: 'Razele încălzesc chiar termometrul. Temperatura aerului se citește pe termometrul de la umbră: douăzeci și două de grade.' }, s: { obiecte: SOARE_UMBRA } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. O clasă a ținut, o săptămână din ianuarie, un jurnal al vremii. În fiecare zi, la ora opt și la ora douăsprezece, elevii au citit termometrul de la umbră și au desenat simbolul cerului.', s: { obiecte: JURNAL } },
  { c: 'B', q: { text: 'În ce zi s-a încălzit aerul cel mai mult, de la ora 8 la ora 12?', rostit: 'În ce zi s-a încălzit aerul cel mai mult, de la ora opt la ora douăsprezece?', var: ['miercuri', 'luni', 'vineri'], corect: 'miercuri', bine: 'Corect! Miercuri, de la minus șapte la un grad, aerul s-a încălzit cu opt grade. În celelalte zile, doar cu două sau trei grade.', rau: 'Numărăm pe scară pentru fiecare zi. Miercuri, de la minus șapte la un grad, sunt opt grade, cel mai mult din săptămână.' }, s: { obiecte: cu(JURNAL, ['j3a', 'j3c', 'j3d'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Simbolul ne explică de ce. Miercuri a fost senin. Fără nori, căldura pământului fuge noaptea spre cer, așa că dimineața a fost cea mai geroasă. Ziua, soarele a încălzit apoi aerul mai mult decât în zilele cu nori.', s: { obiecte: cu(JURNAL, ['j3b'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Meteorologii adună observații din toată țara și fac prognoza vremii. Pe harta lor vezi aceleași simboluri pe care le-ai desenat tu. Când prognoza arată fulgi și minus zece grade, știi ce ai de făcut.', s: { obiecte: PROGNOZA } },
  { c: 'C', poza: 'bucuros', t: 'Haine groase, căciulă și mănuși! Și îmi fac și eu un jurnal: termometrul la umbră, citit la aceeași oră, plus simbolul cerului.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte de ce avem anotimpuri și cum observăm vremea.', s: { obiecte: [], card: { titlu: '⭐ Anotimpurile și vremea', randuri: ['Avem anotimpuri pentru că axa Pământului e înclinată, nu din cauza distanței.', 'Vara: raze aproape drepte și zile lungi. Iarna: raze oblice și zile scurte.', 'Solstițiile: ziua cea mai lungă și cea mai scurtă. Echinocțiile: zi egală cu noaptea.', 'Vremea se schimbă de la o zi la alta; fiecare anotimp are vremea lui.', 'Termometrul stă la umbră; notăm la aceeași oră, în jurnalul vremii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Anotimpurile vin din axa înclinată a Pământului: vara razele cad aproape drept și zilele sunt lungi, iarna razele cad oblic și zilele sunt scurte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cât durează drumul Pământului în jurul Soarelui?', null, 'un an', ['o zi', 'o lună'], 'Un ocol complet în jurul Soarelui durează un an, cam trei sute șaizeci și cinci de zile.'),
    b('Cum cad razele Soarelui iarna, la prânz?', null, 'oblic', ['aproape drept', 'de jos în sus']),
    b('Unde ținem termometrul ca să aflăm temperatura aerului?', null, 'la umbră', ['în soare', 'în buzunar'], 'În soare, razele încălzesc chiar termometrul și arată prea mult.'),
    // mediu
    e('Cum se numește ziua cea mai lungă a anului?', null, 'solstițiul de vară', ['solstițiul de iarnă', 'echinocțiul de toamnă'], 'Solstițiul de vară, pe la douăzeci și unu iunie, are ziua cea mai lungă.'),
    e('Când la noi e iarnă, ce anotimp e în Australia?', null, 'vară', ['iarnă', 'toamnă'], 'Jumătatea de sud a Pământului are anotimpurile invers față de noi.'),
    e('−9 °C sau −3 °C: care e mai rece?', 'Minus nouă grade sau minus trei grade: care e mai rece?', 'minus nouă grade', ['minus trei grade'], 'Cu cât numărul de după minus e mai mare, cu atât e mai jos pe termometru și mai frig.'),
    // de gândire
    e('Dimineața: −4 °C. La prânz: 3 °C. Cu câte grade s-a încălzit aerul?', 'Dimineața au fost minus patru grade, iar la prânz trei grade. Cu câte grade s-a încălzit aerul?', 'șapte grade', ['trei grade', 'un grad'], 'Numărăm în două bucăți: de la minus patru la zero sunt patru grade, apoi încă trei până la trei grade.'),
    e('În iulie, Pământul e cel mai departe de Soare. De ce e totuși cald la noi?', null, 'razele cad aproape drept', ['Soarele e mai mare', 'norii încălzesc aerul'], 'Vara jumătatea noastră e aplecată spre Soare: razele cad aproape drept și zilele sunt lungi.'),
  ];
}
