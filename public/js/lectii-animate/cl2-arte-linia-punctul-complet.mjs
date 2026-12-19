// Arte vizuale și abilități practice, clasa a II-a (varianta Completă): ce exprimă linia și punctul – punctul care devine
// linie; linia orizontală, verticală, oblică, frântă și curbă; linia groasă și linia subțire; punctul în pictură (pictura
// din puncte mici de culoare, pointilismul lui Georges Seurat), în grafică (puncte dese pentru umbră, rare pentru lumină,
// textură) și în sculptură, ceramică, ouă încondeiate; efectul spațial al punctului după mărime, distanță și luminozitate;
// capcane (linii alese la întâmplare, puncte toate la fel, carioca apăsată); aplicăm: o noapte de vară desenată numai din
// linii și puncte. Varianta De bază: cl2-arte-linia-punctul. Profesor: Penso.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-linia-punctul-complet', baza: 'cl2-arte-linia-punctul', titlu: 'Ce exprimă linia și punctul', icon: '✒️', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-linia-punctul-in-opere'] };
export const CAPITOLE = ['Pornim', 'Liniile', 'Punctele', 'Aproape și departe', 'Capcane și aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const TUS = '#1e293b';
const foaie = (corp, w, h) => svg(`<rect width="${w}" height="${h}" rx="8" fill="#f8fafc"/>${corp}`, w, h);
const tras = (d, g = 5) => `<path d="${d}" stroke="${TUS}" stroke-width="${g}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const punct = (x, y, r, f = TUS) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const et = (k, w, x, y, bg = '#fef3c7', m = 20) => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
// vb = mărimea foii desenate (viewBox), m × h = mărimea pe tablă
const desen = (k, corp, x, y, l, m = 120, h = 90, vb = [120, 90]) => ({ k, img: foaie(corp, vb[0], vb[1]), m, h, x, y, l });

// cele cinci linii, fiecare cu ce exprimă
const LINII = [
  ['lo', tras('M12 45 H108'), 'orizontală', 'liniște'],
  ['lv', tras('M60 8 V82'), 'verticală', 'putere'],
  ['lb', tras('M18 80 L102 10'), 'oblică', 'mișcare'],
  ['lf', tras('M8 65 L28 25 L48 65 L68 25 L88 65 L108 25'), 'frântă', 'agitație'],
  ['lc', tras('M8 45 Q23 20 38 45 T68 45 T98 45 T118 45'), 'curbă', 'blândețe'],
];
// primele `n` linii, așezate pe un rând
const linii = (n) => LINII.slice(0, n).flatMap(([k, corp, l, sens], i) => {
  const x = Math.round((624 * (i + 1)) / (n + 1));
  return [desen(k, corp, x, 150, l, n > 3 ? 105 : 130, n > 3 ? 80 : 100), et(k + 's', sens, x, 280, '#fef3c7', 20)];
});
const PUNCT_LINIE = foaie(punct(30, 50, 7) + punct(70, 50, 7) + punct(110, 50, 7) + punct(150, 50, 7) + tras('M210 50 H390', 7), 420, 100);
const GROASA_SUBTIRE = [desen('gr', tras('M15 45 H225', 14), 170, 150, 'groasă: puternică, aproape', 240, 90, [240, 90]), desen('su', tras('M15 45 H225', 2), 454, 150, 'subțire: gingașă, departe', 240, 90, [240, 90])];
// punctele dese fac umbra, cele rare fac lumina
const GRAFICA = (() => {
  let s = '';
  for (let x = 12; x < 500; x += Math.max(6, 30 - x / 20)) for (let y = 12; y < 80; y += Math.max(6, 30 - x / 20)) s += punct(x, y + ((x * 7) % 5), 2.6);
  return foaie(s, 520, 90);
})();
// pictura din puncte de culoare
// un peisaj făcut numai din puncte de culoare: cer albastru, soare galben, deal verde
const POINTILISM = foaie(Array.from({ length: 17 * 11 }, (_, i) => {
  const c = i % 17, r = Math.floor(i / 17), x = 14 + c * 17 + (r % 2) * 8, y = 14 + r * 17;
  const soare = (x - 230) ** 2 + (y - 55) ** 2 < 32 ** 2;
  const deal = y > 120 + 30 * Math.sin(x / 60);
  const f = soare ? ((c + r) % 3 ? '#facc15' : '#f97316') : deal ? ((c * 3 + r) % 4 ? '#22c55e' : '#a3e635') : ((c + r * 2) % 4 ? '#60a5fa' : '#bfdbfe');
  return punct(x, y, 6.5, f);
}).join(''), 310, 200);
// efectul spațial: mărimea, distanța dintre puncte, luminozitatea
const MARIME = foaie([40, 30, 22, 15, 10, 6].map((r, i) => punct(50 + i * 85 - i * i * 3, 60, r)).join(''), 480, 120);
const DISTANTA = foaie([0, 110, 200, 270, 325, 365, 395, 418].map((x, i) => punct(30 + x, 60, 14 - i * 1.4)).join(''), 480, 120);
const LUMINA = foaie(['#dc2626', '#e86a6a', '#d4a5a5', '#cbd5e1'].map((f, i) => punct(70 + i * 110, 60, 26, f)).join(''), 480, 120);
// baloane: unul aproape, mare și viu; altele departe, mici, înghesuite și șterse
const BALOANE = foaie(
  `<rect width="480" height="220" fill="#e0f2fe"/>` +
    punct(110, 120, 55, '#dc2626') + tras('M110 175 V215', 3) +
    [[300, 70, 16, '#e88a8a'], [335, 62, 13, '#d9a3a3'], [362, 70, 11, '#cdb6b6'], [384, 64, 9, '#cbd5e1'], [402, 70, 7, '#cbd5e1']].map(([x, y, r, f]) => punct(x, y, r, f)).join(''),
  480, 220,
);
// noaptea de vară: orizont, stele rare, licurici deși, copac aproape și copaci departe
const NOAPTE = svg(
  `<rect width="520" height="260" rx="8" fill="#0f172a"/>` +
    [[60, 40, 4], [150, 70, 3], [240, 30, 5], [330, 60, 2.5], [420, 35, 3.5], [480, 80, 2]].map(([x, y, r]) => punct(x, y, r, '#fde68a')).join('') +
    `<path d="M0 190 H520" stroke="#94a3b8" stroke-width="4"/>` +
    `<path d="M90 250 V120" stroke="#a3e635" stroke-width="12" stroke-linecap="round"/>` +
    [300, 330, 352, 370, 384, 395].map((x, i) => `<path d="M${x} 190 V${160 + i * 4}" stroke="#65a30d" stroke-width="${4 - i * 0.5}" stroke-linecap="round"/>`).join('') +
    Array.from({ length: 30 }, (_, i) => punct(180 + (i * 37) % 90, 110 + (i * 53) % 60, 2.2, '#bef264')).join(''),
  520, 260,
);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi aflăm pe larg cum vorbesc linia și punctul în desene, în tablouri și chiar în sculpturi.' },
  { c: 'C', poza: 'gandeste', t: 'Punctul e doar un semn mic. Ce poate să spună el?' },
  { c: 'B', poza: 'arata', t: 'Poate spune multe! Punctul e cel mai mic semn pe care îl lași pe foaie. Dacă îl tragi mai departe, el devine linie. Din puncte și linii pornește orice desen.', s: { obiecte: [{ k: 'pl', img: PUNCT_LINIE, m: 420, h: 100, x: 312, y: 150 }, et('pp', 'punct', 180, 270, '#fef3c7', 24), et('pli', 'linie', 440, 270, '#fef3c7', 24)] } },

  // Liniile
  { cap: 1, c: 'B', poza: 'arata', t: 'Linia orizontală stă culcată, ca orizontul mării sau o câmpie. Ne dă liniște, odihnă și echilibru.', s: { obiecte: linii(1) } },
  { c: 'B', poza: 'arata', t: 'Linia verticală stă în picioare, ca un brad sau un turn. Ea arată putere și înălțare, ca și cum ar crește spre cer.', s: { obiecte: linii(2) } },
  { c: 'B', q: { text: 'Ce linie alegi pentru un turn înalt și puternic?', var: ['verticală', 'orizontală', 'curbă'], corect: 'verticală', bine: 'Corect! Linia verticală urcă spre cer și arată putere.', rau: 'Turnul stă drept, în picioare. Linia verticală arată înălțare și putere.' } },
  { c: 'B', poza: 'arata', t: 'Linia oblică e aplecată. Pare că alunecă sau că se mișcă: o pârtie de sanie, ploaia luată de vânt.', s: { obiecte: linii(3) } },
  { c: 'B', poza: 'arata', t: 'Linia frântă își schimbă brusc drumul, în colțuri. Ea arată agitație, furie sau pericol, ca fulgerul. Linia curbă se unduiește blând, ca valurile sau un leagăn. Ea arată calm și joacă.', s: { obiecte: linii(5) } },
  { c: 'B', q: { text: 'Desenezi un copil foarte supărat. Ce linii pui în jurul lui?', var: ['frânte, în zigzag', 'curbe, blânde', 'orizontale, liniștite'], corect: 'frânte, în zigzag', bine: 'Bravo! Liniile frânte arată agitația și furia, ca niște mici fulgere.', rau: 'Supărarea e agitată. Liniile frânte, în zigzag, arată cel mai bine agitația și furia.' } },
  { c: 'B', poza: 'arata', t: 'Contează și grosimea. O linie groasă, apăsată, pare puternică și aproape de noi. O linie subțire, abia atinsă, pare gingașă sau departe.', s: { obiecte: GROASA_SUBTIRE } },

  // Punctele
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, punctul în pictură. Unii pictori au așezat mii de puncte mici de culoare, unul lângă altul. De aproape vezi puncte, iar de departe ele se unesc într-o imagine.', s: { obiecte: [{ k: 'poi', img: POINTILISM, m: 310, h: 200, x: 312, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Această pictură din puncte se numește pointilism. Așa a pictat pictorul francez Georges Seurat, de exemplu, oameni la plimbare într-un parc.', s: { obiecte: [{ k: 'poi', img: POINTILISM, m: 240, h: 155, x: 312, y: 120 }, et('poiL', 'Pointilism: pictura din puncte de culoare', 312, 300, '#fef3c7', 22)] } },
  { c: 'B', q: { text: 'Cum se numește pictura făcută din puncte mici de culoare?', var: ['pointilism', 'colaj', 'gravură'], corect: 'pointilism', bine: 'Corect! Pointilismul vine de la cuvântul punct.', rau: 'Pictura din puncte mici de culoare se numește pointilism. Seamănă cu cuvântul punct.' } },
  { c: 'B', poza: 'arata', t: 'În grafică, adică în desenul cu creion sau cu tuș, punctele dese fac umbra, iar punctele rare fac lumina. Tot din puncte desenăm și blana unui pui sau nisipul.', s: { obiecte: [{ k: 'gra', img: GRAFICA, m: 520, h: 90, x: 312, y: 150 }, et('gl', 'lumină', 90, 250, '#fef9c3', 22), et('gu', 'umbră', 530, 250, '#cbd5e1', 22)] } },
  { c: 'B', poza: 'arata', t: 'Și în sculptură găsim puncte. Pe vasele de lut, pe lemnul sculptat sau pe ouăle încondeiate, meșterii fac puncte adâncite sau ieșite în afară. Ele decorează și prind lumina.', s: { obiecte: [{ k: 'vas', e: '🏺', x: 170, y: 140, m: 100, l: 'vas de lut' }, { k: 'ou', e: '🥚', x: 454, y: 140, m: 100, l: 'ou încondeiat' }] } },
  { c: 'B', q: { text: 'Într-un desen cu tuș, unde pui punctele cele mai dese?', var: ['în umbră', 'în lumină', 'pe margine'], corect: 'în umbră', bine: 'Bravo! Punctele dese fac locul mai închis, adică umbra.', rau: 'Punctele dese întunecă foaia, deci le punem în umbră. Cele rare lasă lumina.' } },

  // Aproape și departe
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum un secret: punctul ne arată ce e aproape și ce e departe. Primul ajutor este mărimea. Punctul mare pare aproape, iar punctul mic pare departe.', s: { obiecte: [{ k: 'sp', img: MARIME, m: 480, h: 120, x: 312, y: 150 }, et('spa', 'aproape', 90, 260), et('spd', 'departe', 530, 260)] } },
  { c: 'B', poza: 'arata', t: 'Al doilea ajutor este distanța dintre puncte. Gândește-te la un șir de copaci care se îndepărtează. Copacii par tot mai mici și tot mai înghesuiți.', s: { obiecte: [{ k: 'sp', img: DISTANTA, m: 480, h: 120, x: 312, y: 150 }, et('spa', 'aproape: rari', 90, 260), et('spd', 'departe: înghesuiți', 510, 260)] } },
  { c: 'B', poza: 'arata', t: 'Al treilea ajutor este luminozitatea. Un punct viu colorat sare în ochi și pare în față. Un punct șters, cenușiu, pare departe, ca în ceață.', s: { obiecte: [{ k: 'sp', img: LUMINA, m: 480, h: 120, x: 312, y: 150 }, et('spa', 'viu: aproape', 90, 260), et('spd', 'șters: departe', 520, 260)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci baloanele care zboară departe le fac mici, înghesuite și mai șterse?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Iar balonul din față îl faci mare și viu colorat. Așa, pe o foaie plată, apare adâncimea.', s: { obiecte: [{ k: 'bal', img: BALOANE, m: 480, h: 220, x: 312, y: 170 }] } },
  { c: 'B', q: { text: 'Care punct pare cel mai aproape de noi?', var: ['mare și viu colorat', 'mic și șters', 'mic și cenușiu'], corect: 'mare și viu colorat', bine: 'Corect! Mărimea și culoarea vie aduc punctul în față.', rau: 'Punctele mici și șterse par departe. Cel mare și viu colorat pare aproape.' } },

  // Capcane și aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Atenție la capcane! Dacă desenezi un lac liniștit cu linii frânte, apa pare furtunoasă. Iar dacă toate punctele sunt la fel de mari și de rare, desenul pare plat, ca un covor.', s: { obiecte: [et('x1', 'Linii alese la întâmplare', 312, 120, '#fecaca', 24), et('x2', 'Puncte toate la fel', 312, 250, '#fecaca', 24)] } },
  { c: 'B', poza: 'arata', t: 'Încă o capcană: carioca apăsată tare, ca să faci puncte repede. Vârful se strică, iar hârtia se rupe. Atinge foaia ușor, punct cu punct, ca o ploaie măruntă.', s: { obiecte: [{ k: 'cari', e: '🖊️', x: 312, y: 140, m: 110 }, et('x3', 'Atingem foaia ușor', 312, 280, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Proiectul tău: o noapte de vară numai din linii și puncte. Orizontul e o linie orizontală lungă. Stelele sunt puncte rare, iar licuricii sunt un nor de puncte dese. Copacul din față e gros, iar cei din depărtare sunt mici și înghesuiți.', s: { obiecte: [{ k: 'noapte', img: NOAPTE, m: 520, h: 260, x: 312, y: 180 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am făcut stele mari și stele mici. Cele mici par mai departe, sus pe cer!' },
  { c: 'B', q: { text: 'În desenul tău, copacii din depărtare sunt...', var: ['mici și înghesuiți', 'mari și rari', 'groși și apăsați'], corect: 'mici și înghesuiți', bine: 'Bravo! Ce e departe pare mic și strâns laolaltă.', rau: 'Copacii din depărtare îi facem mici, subțiri și înghesuiți. Cel din față e mare și gros.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: fiecare linie și fiecare punct spune ceva. Alege-le după ce vrei să simtă cel care privește.', s: { obiecte: [], card: { titlu: '⭐ Linia și punctul vorbesc', randuri: ['Orizontală: liniște. Verticală: putere', 'Frântă: agitație. Curbă: blândețe', 'Punctele dese fac umbră, cele rare lumină', 'Punct mare și viu: pare aproape', 'Punct mic și șters: pare departe'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Orizontala liniștește, verticala arată putere, frânta agitație, curba blândețe. Punctul mare și viu pare aproape, cel mic și șters pare departe.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Linia culcată, ca orizontul mării, ne dă...', null, 'liniște', ['agitație', 'frică']),
    b('⚡ Fulgerul îl desenăm cu o linie...', 'Cu ce fel de linie desenăm fulgerul?', 'frântă', ['orizontală', 'curbă']),
    b('🌊 Valurile blânde le desenăm cu linii...', 'Cu ce fel de linii desenăm valurile blânde?', 'curbe', ['frânte', 'verticale']),
    // mediu
    e('Când tragi punctul mai departe, el devine...', null, 'linie', ['pată', 'cerc'], 'Punctul care pornește la drum lasă o linie.'),
    e('Într-un desen cu tuș, punctele dese arată...', null, 'umbra', ['lumina', 'cerul gol'], 'Punctele dese întunecă foaia, cele rare lasă lumina.'),
    e('Pictura făcută din puncte mici de culoare se numește...', null, 'pointilism', ['colaj', 'gravură'], 'Numele ei seamănă cu cuvântul punct.'),
    // de gândire
    e('🎈 Ce balon pare cel mai departe?', 'Ce balon pare cel mai departe?', 'mic și șters', ['mare și viu', 'mare și roșu']),
    e('Un șir de copaci care se îndepărtează pare tot mai...', null, 'înghesuit', ['rar', 'gros'], 'Ce e departe pare mic și strâns laolaltă.'),
  ];
}
