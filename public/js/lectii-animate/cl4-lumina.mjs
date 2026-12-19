// Științe ale naturii, clasa a IV-a: Surse de lumină (naturale și artificiale; Luna nu e sursă); lumina merge în linie
// dreaptă (cartoanele cu găuri); corpuri transparente, translucide, opace; umbra (în spatele corpului opac, în partea opusă
// sursei; pe ecran, mai mare când corpul e mai aproape de sursă); curcubeul (lumina albă are mai multe culori; ordinea:
// roșu, portocaliu, galben, verde, albastru, indigo, violet; Soarele în spate, ploaia în față); culorile obiectelor; vedem un
// corp când lumina de la el ajunge în ochi; vizibilitatea seara (vesta reflectorizantă); siguranța: nu privim spre Soare
// sau spre un laser. Desenele cu umbre sunt calculate (raza care trece pe lângă marginea corpului). Profesor: Labo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-lumina', titlu: 'Lumina: surse, umbra, curcubeul și culorile', icon: '🌈', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-lumina'] };
export const CAPITOLE = ['Pornim', 'Umbra', 'Curcubeul și culorile', 'Vedem și suntem văzuți', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, bg, m, x, y, ...(c ? { c } : {}) });
const ob = (k, e, l, x, y = 150, m = 84, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 15, c = '#f8fafc', anc = 'middle') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" text-anchor="${anc}" fill="${c}">${t}</text>`;
const f1 = (v) => Math.round(v * 10) / 10;
const bec = (id, x, y) => `<circle cx="${x}" cy="${y}" r="26" fill="#fde047" opacity="0.3"/><circle id="${id}" cx="${x}" cy="${y}" r="14" fill="#facc15" stroke="#f59e0b" stroke-width="3"/>`;
const imagine = (k, img, h, y = 190) => [{ k, img, x: 312, y, m: 560, h }];

// Lumina merge în linie dreaptă: lanterna, trei cartoane cu câte o gaură și ochiul. `mutat`: cartonul din mijloc e ridicat.
const cartoane = (mutat) => {
  const Y = 150, X = [180, 290, 400];
  let s = '<rect width="560" height="270" rx="14" fill="#1e293b"/>';
  const stop = mutat ? X[1] - 6 : 486;
  s += `<line x1="56" y1="${Y}" x2="${stop}" y2="${Y}" stroke="#fde047" stroke-width="6"/>`;
  X.forEach((x, i) => {
    const g = mutat && i === 1 ? Y - 45 : Y; // gaura cartonului
    s += `<rect x="${x - 6}" y="40" width="12" height="${g - 10 - 40}" fill="#d6a76b"/><rect x="${x - 6}" y="${g + 10}" width="12" height="${230 - g - 10}" fill="#d6a76b"/>`;
  });
  s += bec('sursa', 56, Y) + txt(56, 200, 'lanterna');
  s += `<ellipse cx="510" cy="${Y}" rx="22" ry="14" fill="#f8fafc"/><circle cx="502" cy="${Y}" r="8" fill="#1d4ed8"/>` + txt(510, 200, 'ochiul');
  s += txt(290, 258, mutat ? 'Un carton mutat: lumina se oprește.' : 'Găurile pe aceeași linie: lumina trece.', 16, mutat ? '#fca5a5' : '#bbf7d0');
  return svg(s, 560, 270);
};

// Umbra pe masă: lampa la (lx, ly), o cutie opacă cu baza la bx și înălțimea H. Umbra ține de la cutie până unde raza care
// trece pe lângă colțul de sus al cutiei atinge masa, deci mereu în partea opusă lămpii.
const MASA = 220;
const panouMasa = (id, x0, lx, ly, bx, H, umbra = true) => {
  const sus = MASA - H, xc = bx + (lx < bx ? 9 : -9); // colțul de sus dinspre umbră
  const xs = f1(lx + ((xc - lx) * (MASA - ly)) / (sus - ly));
  let s = `<rect x="${x0 + 6}" y="${MASA}" width="268" height="16" rx="3" fill="#a16207"/>`;
  if (umbra) {
    s += `<polygon points="${xc},${sus} ${xs},${MASA} ${xc},${MASA}" fill="#0f172a" opacity="0.7"/>`;
    s += `<line x1="${lx}" y1="${ly}" x2="${xs}" y2="${MASA}" stroke="#fde047" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    s += `<rect id="umbra-${id}" x="${Math.min(xc, xs)}" y="${MASA - 3}" width="${f1(Math.abs(xs - xc))}" height="6" fill="#0f172a"/>`;
  } else s += txt(bx + (lx < bx ? 60 : -60), MASA - 12, '?', 30, '#fde047');
  s += `<rect id="corp-${id}" x="${bx - 9}" y="${sus}" width="18" height="${H}" rx="3" fill="#2563eb"/>`;
  s += bec(`sursa-${id}`, lx, ly);
  return s;
};
const masa = (stanga, dreapta) => svg(
  '<rect width="560" height="270" rx="14" fill="#1e293b"/><line x1="280" y1="12" x2="280" y2="258" stroke="#475569" stroke-width="2"/>' +
  (stanga ? panouMasa('a', 0, 40, 70, 130, 60) + txt(140, 258, 'lampa în stânga: umbra în dreapta', 14) : '') +
  (dreapta === null ? '' : panouMasa('b', 280, 520, 70, 430, 60, dreapta) + txt(420, 258, dreapta ? 'lampa în dreapta: umbra în stânga' : 'lampa în dreapta: unde e umbra?', 14)),
  560, 270,
);

// Umbra pe ecran: lanterna în stânga, un cartonaș opac la x = ox, ecranul (peretele) în dreapta. Umbra se află prelungind
// razele care trec pe la marginile cartonașului (triunghiuri asemenea): cu cât cartonașul e mai aproape de lanternă, cu atât
// umbra e mai mare.
const LAN_X = 56, ECRAN_X = 516;
const bandaEcran = (id, ox, y0, h, eticheta) => {
  const Y = y0 + h / 2, H = Math.round(h * 0.2), con = h / 2 - 8;
  const k = (ECRAN_X - LAN_X) / (ox - 3 - LAN_X), sus = f1(Y - (H / 2) * k), jos = f1(Y + (H / 2) * k); // marginea dinspre lanternă: ox - 3
  return (
    `<polygon points="${LAN_X},${Y} ${ECRAN_X},${Y - con} ${ECRAN_X},${Y + con}" fill="#fef08a" opacity="0.3"/>` +
    `<polygon points="${ox - 3},${Y - H / 2} ${ECRAN_X},${sus} ${ECRAN_X},${jos} ${ox - 3},${Y + H / 2}" fill="#0f172a" opacity="0.85"/>` +
    `<line x1="${LAN_X}" y1="${Y}" x2="${ECRAN_X}" y2="${sus}" stroke="#fde047" stroke-width="1.5" stroke-dasharray="5 4"/>` +
    `<line x1="${LAN_X}" y1="${Y}" x2="${ECRAN_X}" y2="${jos}" stroke="#fde047" stroke-width="1.5" stroke-dasharray="5 4"/>` +
    `<rect x="${ECRAN_X}" y="${y0 + 4}" width="16" height="${h - 8}" fill="#e2e8f0"/>` +
    `<rect x="${ECRAN_X}" y="${Y - con}" width="16" height="${2 * con}" fill="#fef08a"/>` +
    `<rect id="umbra-${id}" x="${ECRAN_X}" y="${sus}" width="16" height="${f1(jos - sus)}" fill="#0f172a"/>` +
    `<rect id="corp-${id}" x="${ox - 3}" y="${Y - H / 2}" width="6" height="${H}" fill="#b45309"/>` +
    bec(`sursa-${id}`, LAN_X, Y) + txt(ECRAN_X - 8, Y + 5, 'umbra', 14, '#f8fafc', 'end') + txt(250, y0 + 20, eticheta, 15, '#fde68a')
  );
};
const ECRAN = svg(
  '<rect width="560" height="300" rx="14" fill="#1e293b"/><line x1="10" y1="150" x2="550" y2="150" stroke="#475569" stroke-width="2"/>' +
  bandaEcran('departe', 380, 0, 150, 'cartonașul departe de lanternă') + bandaEcran('aproape', 190, 150, 150, 'cartonașul aproape de lanternă'),
  560, 300,
);

// Curcubeul: arce de la roșu (afară, sus) la violet (înăuntru, jos) și lista culorilor, în aceeași ordine.
const CULORI = [['roșu', '#ef4444'], ['portocaliu', '#f97316'], ['galben', '#facc15'], ['verde', '#22c55e'], ['albastru', '#3b82f6'], ['indigo', '#4338ca'], ['violet', '#8b5cf6']];
const CURCUBEU_IMG = (() => {
  const cx = 200, cy = 250;
  let s = '<rect width="560" height="280" rx="14" fill="#bae6fd"/><rect x="0" y="250" width="560" height="30" fill="#86efac"/>';
  CULORI.forEach(([n, c], i) => {
    const r = 172 - i * 12;
    s += `<path id="arc-${i}" data-culoare="${n}" d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${c}" stroke-width="12"/>`;
    s += `<rect x="410" y="${34 + i * 30}" width="22" height="22" rx="4" fill="${c}"/>` + txt(442, 51 + i * 30, `${i + 1}. ${n}`, 16, '#0f172a', 'start');
  });
  return svg(s, 560, 280);
})();

const SURSE = [
  et('h1', 'SURSE NATURALE', 160, 40, '#bbf7d0', 20), et('h2', 'SURSE ARTIFICIALE', 464, 40, '#bfdbfe', 20),
  ob('n1', '☀️', 'Soarele', 90, 130, 60), ob('n2', '✨', 'stelele', 230, 130, 56), ob('n3', '⚡', 'fulgerul', 90, 260, 56), ob('n4', '🪲', 'licuriciul', 230, 260, 56),
  ob('a1', '💡', 'becul', 394, 130, 56), ob('a2', '🔦', 'lanterna', 534, 130, 56), ob('a3', '🕯️', 'lumânarea', 394, 260, 56), ob('a4', '🚦', 'semaforul', 534, 260, 56),
];
const CORPURI = [
  et('h1', 'TRANSPARENTE', 110, 40, '#e0f2fe', 18), et('h2', 'TRANSLUCIDE', 312, 40, '#fef9c3', 18), et('h3', 'OPACE', 514, 40, '#e5e7eb', 18),
  ob('t1', '🪟', 'geamul', 110, 120, 54), ob('t2', '💧', 'apa limpede', 110, 230, 54),
  et('u1', 'hârtia de calc', 312, 120, '#f8fafc', 18), et('u2', 'sticla mată', 312, 230, '#f8fafc', 18),
  ob('o1', '📚', 'cartea', 514, 120, 54), ob('o2', '✋', 'mâna', 514, 230, 54),
  et('z', 'trece aproape toată · trece o parte · nu trece deloc', 312, 340, '#fde68a', 17),
];
const ROSIA = [ob('so', '☀️', 'lumina albă: toate culorile', 100, 120, 70), { k: 's1', w: '➜', x: 230, y: 120, m: 50, c: '#fde047' }, ob('ro', '🍅', '', 330, 120, 90), { k: 's2', w: '➜', x: 430, y: 120, m: 50, c: '#ef4444' }, ob('oc', '👁️', 'vedem roșu', 530, 120, 70), et('z', 'Roșia trimite înapoi mai ales lumina roșie.', 312, 290, '#fecdd3', 20)];
const VEDEM = [
  ob('v1', '💡', 'sursa', 90, 110, 70), { k: 's1', w: '➜', x: 200, y: 110, m: 50, c: '#fde047' }, ob('v2', '📖', 'cartea luminată', 312, 110, 76), { k: 's2', w: '➜', x: 424, y: 110, m: 50, c: '#fde047' }, ob('v3', '👁️', 'ochiul', 534, 110, 70),
  et('z1', 'Vedem un corp când lumina de la el ajunge în ochi.', 312, 260, '#bbf7d0', 20), et('z2', 'În întuneric deplin nu vedem nimic.', 312, 330, '#e5e7eb', 20),
];
const STRADA = [
  ob('m', '🚗', 'farurile', 110, 120, 90), { k: 's1', w: '➜', x: 230, y: 100, m: 46, c: '#fde047' }, { k: 's2', w: '⬅', x: 230, y: 150, m: 46, c: '#fde047' },
  ob('p1', '🦺', 'vesta: o vezi de departe', 370, 130, 80), ob('p2', '🧥', 'haina închisă: abia se vede', 530, 130, 70, { tai: true }),
  et('z', 'Vesta trimite lumina farurilor înapoi, spre șofer.', 312, 310, '#fde68a', 20),
];
const OCHI = [ob('o1', '☀️', 'nu privim spre Soare', 160, 130, 90, { tai: true }), et('o2', 'laser', 464, 130, '#fecaca', 34, '#b91c1c'), { k: 'o3', w: '✖', x: 464, y: 130, m: 90, c: '#ef4444' }, et('z', 'Lumina puternică poate răni ochii pentru totdeauna.', 312, 300, '#fecdd3', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cercetăm lumina: de unde vine, cum se formează umbra și curcubeul și de ce vedem lucrurile din jur. La final aflăm cum ne ajută lumina să fim văzuți pe stradă, seara.', s: { obiecte: [ob('i1', '☀️', '', 110, 150, 80), ob('i2', '🔦', '', 250, 150, 80), ob('i3', '🌈', '', 390, 150, 80), ob('i4', '🦺', '', 520, 150, 80)] } },
  { c: 'C', poza: 'gandeste', t: 'Lumina vine de la Soare și de la bec. Mai sunt și alte lucruri care ne dau lumină?' },
  { c: 'B', poza: 'arata', t: 'Sunt multe! Corpurile care produc singure lumină se numesc surse de lumină. Unele sunt naturale: Soarele, stelele, fulgerul, chiar și licuriciul. Altele sunt făcute de om, adică artificiale: becul, lanterna, lumânarea, semaforul.', s: { obiecte: SURSE } },
  { c: 'B', q: { text: 'Care dintre acestea NU este o sursă de lumină?', rostit: 'Care dintre acestea nu este o sursă de lumină?', var: ['Luna', 'Soarele', 'lanterna'], corect: 'Luna', bine: 'Bravo! Luna nu produce lumină. Strălucește pentru că o luminează Soarele, la fel ca o minge prinsă în lumina lanternei.', rau: 'Soarele și lanterna produc singure lumină. Luna doar primește lumina Soarelui și o trimite mai departe, deci nu este o sursă.' } },
  { c: 'B', poza: 'arata', t: 'Lumina pleacă de la sursă în toate părțile și merge în linie dreaptă. Facem o probă: așezăm trei cartoane, fiecare cu o gaură mică, iar în față punem o lanternă. Când găurile sunt pe aceeași linie, lumina trece prin toate și ajunge la ochi.', s: { obiecte: imagine('drum', cartoane(false), 270) } },
  { c: 'B', q: { text: 'Am ridicat cartonul din mijloc. Mai ajunge lumina la ochi?', var: ['nu, se oprește', 'da, ocolește cartonul'], corect: 'nu, se oprește', bine: 'Corect! Lumina merge doar în linie dreaptă. Nu poate coti pe după carton ca să găsească gaura.', rau: 'Lumina nu cotește. Merge drept, se lovește de carton și se oprește acolo.' }, s: { obiecte: imagine('drum', cartoane(true), 270) } },

  // Umbra
  { cap: 1, c: 'B', poza: 'arata', t: 'În drumul ei, lumina întâlnește diferite corpuri. Prin corpurile transparente trece aproape toată și vedem clar prin ele. Prin cele translucide trece doar o parte, iar prin ele vedem neclar. Corpurile opace nu lasă deloc lumina să treacă.', s: { obiecte: CORPURI } },
  { c: 'B', q: { text: 'Prin perdeaua subțire de la fereastră se vede, dar neclar. Ce fel de corp este perdeaua?', var: ['translucid', 'transparent', 'opac'], corect: 'translucid', bine: 'Bravo! Perdeaua subțire lasă să treacă doar o parte din lumină, așa că vedem prin ea, dar neclar.', rau: 'Prin geamul transparent am vedea clar, iar prin peretele opac n-am vedea nimic. Perdeaua prin care vedem neclar este translucidă.' } },
  { c: 'B', poza: 'arata', t: 'În spatele unui corp opac, lumina nu poate ajunge. Locul întunecat de acolo se numește umbră. Pentru că lumina merge drept, umbra se află mereu în partea opusă sursei. Uite: lampa este în stânga cutiei, iar umbra cade în dreapta.', s: { obiecte: imagine('masa', masa(true, null), 270) } },
  { c: 'B', q: { text: 'Mutăm lampa în dreapta cutiei. Unde cade acum umbra?', var: ['în stânga cutiei', 'în dreapta cutiei', 'sub lampă'], corect: 'în stânga cutiei', bine: 'Bravo! Umbra fuge mereu în partea opusă sursei de lumină.', rau: 'Lumina vine acum din dreapta, așa că locul unde nu ajunge este în stânga cutiei. Umbra stă mereu în partea opusă sursei.' }, s: { obiecte: imagine('masa', masa(true, false), 270) } },
  { c: 'B', poza: 'arata', t: 'Iată: cu lampa în dreapta, umbra cade în stânga cutiei. Umbra are și forma conturului corpului. De aceea, cu mâinile puse în fața lanternei, putem face pe perete umbra unui iepure sau a unei rațe.', s: { obiecte: imagine('masa', masa(true, true), 270) } },
  { c: 'B', poza: 'arata', t: 'Acum ținem un cartonaș între lanternă și perete. Peretele pe care cade umbra se numește ecran. Când cartonașul stă departe de lanternă, umbra lui de pe ecran este mică. Când îl apropiem de lanternă, umbra crește mult.', s: { obiecte: [...imagine('ecran', ECRAN, 300, 190), et('ec', 'ecranul (peretele) ↑', 520, 370, '#e2e8f0', 16)] } },
  { c: 'C', poza: 'bucuros', t: 'De aceea, la teatrul de umbre, păpușa ținută aproape de lampă apare uriașă pe pânză!' },
  { c: 'B', q: { text: 'Vrei ca umbra iepurașului de hârtie să fie mai mare pe perete. Ce faci?', var: ['îl apropii de lanternă', 'îl apropii de perete', 'îl vopsești negru'], corect: 'îl apropii de lanternă', bine: 'Corect! Aproape de sursă, iepurașul oprește mai multă lumină, iar umbra de pe perete crește.', rau: 'Lângă perete, umbra se face mai mică. Ca s-o mărești, apropii iepurașul de lanternă.' } },

  // Curcubeul și culorile
  { cap: 2, c: 'B', poza: 'arata', t: 'Lumina Soarelui ni se pare albă, dar ea este alcătuită din mai multe culori. Când Soarele luminează picăturile de ploaie, ele despart lumina albă în culorile ei, iar pe cer apare curcubeul. Îl vedem când avem Soarele în spate și ploaia în față.', s: { obiecte: imagine('cb', CURCUBEU_IMG, 280) } },
  { c: 'B', poza: 'arata', t: 'Culorile curcubeului sunt mereu în aceeași ordine. Pe marginea de afară, sus, este roșul. Urmează portocaliul, galbenul, verdele, albastrul, indigoul, iar înăuntru, jos, este violetul.' },
  { c: 'B', q: { text: 'În curcubeu, ce culoare vine imediat după galben?', var: ['verde', 'albastru', 'portocaliu'], corect: 'verde', bine: 'Bravo! Roșu, portocaliu, galben, verde, albastru, indigo, violet.', rau: 'Portocaliul este înainte de galben. După galben vine verdele: roșu, portocaliu, galben, verde, albastru, indigo, violet.' } },
  { c: 'B', poza: 'arata', t: 'Și obiectele au culori datorită luminii. O roșie primește lumina albă, cu toate culorile, dar trimite înapoi, spre ochii noștri, mai ales lumina roșie. De aceea o vedem roșie. Seara, când lumina e slabă, abia mai deosebim culorile.', s: { obiecte: ROSIA } },

  // Vedem și suntem văzuți
  { cap: 3, c: 'B', poza: 'arata', t: 'Vedem un corp doar când lumina pornită de la el ajunge în ochii noștri. Lumina becului ne vine direct în ochi. Lumina care cade pe o carte se întoarce de pe ea spre ochi: așa vedem cartea. În întuneric deplin nu vedem nimic.', s: { obiecte: VEDEM } },
  { c: 'B', q: { text: 'Într-o cameră fără nicio lumină, vezi mingea roșie de pe covor?', var: ['nu, n-o văd', 'da, pentru că e roșie'], corect: 'nu, n-o văd', bine: 'Corect! Fără lumină, de pe minge nu pornește nicio lumină spre ochii tăi, deci n-o vezi, oricât de roșie ar fi.', rau: 'Mingea nu produce lumină. Ca s-o vedem, trebuie să cadă lumină pe ea și să se întoarcă spre ochi. În întuneric deplin, n-o vezi.' } },
  { c: 'B', poza: 'arata', t: 'Seara, pe stradă, șoferul îl vede pe un pieton doar dacă lumina farurilor se întoarce de pe el spre ochii lui. Hainele închise la culoare întorc foarte puțină lumină. Vesta reflectorizantă și benzile de pe ghiozdan o trimit înapoi puternic, iar șoferul ne vede de departe.', s: { obiecte: STRADA } },
  { c: 'B', poza: 'arata', t: 'Și o regulă de siguranță foarte importantă. Nu privim niciodată direct spre Soare și nici spre lumina unui laser. Lumina lor puternică poate răni ochii pentru totdeauna. Iar un laser nu îl îndreptăm niciodată spre ochii cuiva.', s: { obiecte: OCHI } },
  { c: 'C', poza: 'bucuros', t: 'Când merg seara cu bicicleta, îmi pun vesta reflectorizantă. Așa mă vede șoferul de departe!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre lumină.', s: { obiecte: [], card: { titlu: '⭐ Lumina', randuri: ['Sursele de lumină sunt naturale sau artificiale.', 'Lumina merge drept; umbra e în partea opusă sursei.', 'Aproape de sursă, umbra de pe ecran e mai mare.', 'Curcubeul: roșu, portocaliu, galben, verde, albastru, indigo, violet.', 'Vedem un corp când lumina de la el ajunge în ochi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Lumina merge în linie dreaptă. Umbra stă în partea opusă sursei, iar vedem un corp când lumina de la el ajunge în ochi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care dintre acestea este o sursă naturală de lumină?', null, 'fulgerul', ['becul', 'lanterna'], 'Becul și lanterna sunt făcute de om, deci sunt surse artificiale.'),
    e('Prin care dintre aceste corpuri NU trece lumina?', 'Prin care dintre aceste corpuri nu trece lumina?', 'cartonul', ['geamul', 'apa limpede'], 'Cartonul este opac: nu lasă lumina să treacă.'),
    e('Lampa este în stânga unui copac mic. În ce parte cade umbra lui?', null, 'în dreapta', ['în stânga', 'deasupra'], 'Umbra stă mereu în partea opusă sursei de lumină.'),
    e('Cum devine umbra de pe ecran când apropii cartonașul de lanternă?', null, 'mai mare', ['mai mică', 'la fel'], 'Aproape de lanternă, cartonașul oprește mai multă lumină și umbra crește.'),
    e('Ce culoare are marginea de sus, din afară, a curcubeului?', null, 'roșu', ['violet', 'verde'], 'Curcubeul: roșu, portocaliu, galben, verde, albastru, indigo, violet.'),
    e('Ce te ajută să fii văzut seara pe stradă?', null, 'vesta reflectorizantă', ['o haină neagră', 'o umbrelă'], 'Vesta trimite lumina farurilor înapoi, spre ochii șoferului.'),
  ];
}
