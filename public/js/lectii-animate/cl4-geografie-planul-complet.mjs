// Geografie, clasa a IV-a (varianta Completă): Planul, pe larg. Vedere din față și vedere de sus; planul = desen
// micșorat, cu proporțiile păstrate, cu semne explicate în legendă și cu nordul sus; planul clasei, al locuinței, al
// școlii (câte unul pe etaj), al cartierului (străzi cu nume) și al localității; exersăm: desenăm planul clasei pas cu
// pas (măsurăm în pași, un pătrățel pentru un pas sau pentru doi pași, conturul, ușa și ferestrele, mobilierul,
// legenda, nordul); capcane: desenul din față nu e plan, mărimile trebuie să se potrivească între ele, fără legendă și
// fără nord planul nu se înțelege; aplicăm: planul camerei mele pe caroiaj. Varianta De bază: cl4-geografie-planul.
// Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-planul-complet', baza: 'cl4-geografie-planul', titlu: 'Planul clasei, al locuinței, al școlii și al localității', icon: '📐', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-planul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 18, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const leg = (k, w, y, bg = '#ffffff') => et(k, w, 525, y, bg, 18);

// aceeași masă: din față și de sus
const MASA = { k: 'masa', img: svg(`<rect x="40" y="70" width="170" height="16" fill="#a16207"/><rect x="52" y="86" width="12" height="80" fill="#a16207"/><rect x="186" y="86" width="12" height="80" fill="#a16207"/>${txt(125, 200, 'din față', 20, '#fde68a')}<rect x="320" y="50" width="170" height="110" fill="#a16207"/>${txt(405, 200, 'de sus: planul', 20, '#bbf7d0')}`, 540, 220), x: 312, y: 170, m: 540, h: 220 };
// planul clasei (desen 400 × 280); greșit = catedra uriașă
const banci = Array.from({ length: 9 }, (_, i) => `<rect x="${70 + (i % 3) * 100}" y="${110 + Math.floor(i / 3) * 55}" width="60" height="26" fill="#f59e0b"/>`).join('');
const clasa = (gresit = false) => ({ k: 'plan', img: svg(`<rect x="10" y="10" width="380" height="260" fill="#fefce8" stroke="#374151" stroke-width="6"/><rect x="130" y="14" width="140" height="10" fill="#16a34a"/>${gresit ? '<rect x="180" y="34" width="200" height="120" fill="#a16207"/>' : '<rect x="290" y="40" width="60" height="30" fill="#a16207"/>'}${banci}<rect x="6" y="60" width="9" height="50" fill="#38bdf8"/><rect x="6" y="170" width="9" height="50" fill="#38bdf8"/><rect x="384" y="200" width="12" height="50" fill="#fefce8"/><line x1="388" y1="250" x2="350" y2="214" stroke="#374151" stroke-width="3"/>`, 400, 280), x: 220, y: 185, m: 400, h: 280 });
const PLAN_CLASA = clasa();
const LEGENDA = [leg('lt', 'Legenda', 50, '#e0f2fe'), leg('l1', '🟩 tabla', 95), leg('l2', '🟫 catedra', 135), leg('l3', '🟧 o bancă', 175), leg('l4', '🟦 fereastra', 215), leg('l5', '╲ ușa', 255), leg('n', 'N ↑', 305, '#bfdbfe')];
// planul unei locuințe (desen 400 × 280)
const camera = (x, y, w, h, c, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#374151" stroke-width="5"/>${txt(x + w / 2, y + h / 2 + 6, t)}`;
const LOCUINTA = { k: 'plan', img: svg(camera(10, 10, 220, 150, '#fde68a', 'sufrageria') + camera(230, 10, 160, 150, '#bfdbfe', 'dormitorul') + camera(10, 160, 140, 110, '#bbf7d0', 'bucătăria') + camera(150, 160, 120, 110, '#e5e7eb', 'holul') + camera(270, 160, 120, 110, '#fecaca', 'baia'), 400, 280), x: 312, y: 185, m: 400, h: 280 };
// planul unui cartier inventat (desen 400 × 280)
const bloc = (x, y) => `<rect x="${x}" y="${y}" width="60" height="80" fill="#94a3b8" stroke="#374151" stroke-width="2"/>`;
const CARTIER = { k: 'plan', img: svg(`<rect width="400" height="280" fill="#fefce8"/><rect x="0" y="118" width="400" height="28" fill="#d1d5db"/><rect x="186" y="0" width="28" height="280" fill="#d1d5db"/>${bloc(20, 20)}${bloc(100, 20)}${bloc(240, 20)}<rect x="320" y="20" width="60" height="80" fill="#c4b5fd" stroke="#374151" stroke-width="2"/>${txt(350, 66, 'magazin', 13)}<rect x="20" y="166" width="146" height="94" fill="#fdba74" stroke="#374151" stroke-width="2"/>${txt(93, 220, 'școala')}<rect x="234" y="166" width="146" height="94" fill="#86efac" stroke="#374151" stroke-width="2"/>${txt(307, 220, 'parcul')}${txt(95, 138, 'Str. Florilor', 14)}<text transform="translate(205 70) rotate(-90)" font-size="14" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">Str. Teilor</text>`, 400, 280), x: 220, y: 185, m: 400, h: 280 };
const LEG_CARTIER = [leg('lt', 'Legenda', 60, '#e0f2fe'), leg('c1', '⬜ stradă', 105), leg('c2', '⬛ bloc', 145), leg('c3', '🟩 parc', 185), leg('c4', '🟧 școală', 225), leg('n', 'N ↑', 290, '#bfdbfe')];
const ETAJE = [ob('e1', '🏫', 'școala', 140, 150, 100), et('e2', 'planul etajului 1', 440, 110, '#bfdbfe', 20), et('e3', 'planul parterului', 440, 190, '#bbf7d0', 20)];
// pașii desenării, pe tablă
const PASII = ['1. măsurăm în pași lungimea și lățimea', '2. alegem: 1 pătrățel = 1 pas', '3. desenăm pereții, ușa, ferestrele', '4. desenăm mobilierul, văzut de sus', '5. legenda și săgeata nordului'];
// planul camerei, pe caroiaj: 4 × 3 pătrățele, 1 pătrățel = 1 metru (desen 260 × 200)
const caroiaj = Array.from({ length: 5 }, (_, i) => `<line x1="${10 + i * 60}" y1="10" x2="${10 + i * 60}" y2="190" stroke="#cbd5e1" stroke-width="2"/>`).join('') + Array.from({ length: 4 }, (_, i) => `<line x1="10" y1="${10 + i * 60}" x2="250" y2="${10 + i * 60}" stroke="#cbd5e1" stroke-width="2"/>`).join('');
const CAMERA = { k: 'plan', img: svg(`<rect width="260" height="200" fill="#fefce8"/>${caroiaj}<rect x="10" y="10" width="240" height="180" fill="none" stroke="#374151" stroke-width="6"/><rect x="16" y="16" width="56" height="110" fill="#60a5fa"/><rect x="130" y="16" width="100" height="40" fill="#a16207"/><rect x="190" y="130" width="54" height="54" fill="#9ca3af"/><rect x="100" y="6" width="80" height="9" fill="#38bdf8"/><rect x="6" y="140" width="9" height="44" fill="#fefce8"/><line x1="10" y1="184" x2="42" y2="152" stroke="#374151" stroke-width="3"/>`, 260, 200), x: 190, y: 185, m: 312, h: 240 };
const LEG_CAMERA = [leg('lt', 'Legenda', 60, '#e0f2fe'), leg('a1', '🟦 patul', 105), leg('a2', '🟫 biroul', 145), leg('a3', '⬜ dulapul', 185), leg('a4', '1 pătrățel = 1 m', 235, '#fde68a'), leg('n', 'N ↑', 290, '#bfdbfe')];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Azi învățăm să citim și să desenăm planuri: ale clasei, ale locuinței, ale școlii și chiar ale localității.', s: { obiecte: [ob('g', '📐', '', 220, 160, 110), ob('h', '📝', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'La intrarea în spital am văzut un plan cu toate holurile. Scria pe el: aici ești tu. Așa am găsit cabinetul!' },
  { c: 'B', poza: 'arata', t: 'Asta face un plan bun: te ajută să găsești drumul într-un loc pe care nu-l cunoști. Hai să vedem cum se face.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Planul arată un loc văzut de sus, ca de o pasăre. Din față, masa are picioare. De sus, vedem doar un dreptunghi. Pe plan, desenăm dreptunghiul.', s: { obiecte: [MASA] } },
  { c: 'B', poza: 'arata', t: 'Planul e mult mai mic decât locul adevărat: îl micșorăm de multe ori, dar păstrăm formele și mărimile potrivite între ele. Folosim semne și culori, explicate în legendă. Și așezăm nordul sus.' },
  { c: 'B', q: { text: 'Ce NU trebuie să lipsească de pe un plan?', var: ['legenda', 'umbrele', 'oamenii'], corect: 'legenda', bine: 'Corect! Fără legendă, nimeni nu știe ce înseamnă semnele.', rau: 'Oamenii se mișcă și umbrele se schimbă, deci nu le desenăm. Legenda însă e obligatorie: ea explică semnele.' } },
  { c: 'B', poza: 'arata', t: 'Iată planul unei clase. Legenda spune ce înseamnă fiecare culoare. Tabla e pe peretele de nord, ferestrele pe cel de vest, iar ușa în colțul de sud-est.', s: { obiecte: [PLAN_CLASA, ...LEGENDA] } },
  { c: 'B', q: { text: 'Câte bănci are clasa de pe plan?', var: [9, 6, 12], corect: 9, bine: 'Bravo! Trei rânduri a câte trei bănci fac nouă bănci.', rau: 'Numărăm dreptunghiurile portocalii: trei rânduri a câte trei, adică nouă bănci.' }, s: { obiecte: [PLAN_CLASA, ...cu(LEGENDA, 'l3', { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Planul locuinței arată camerele și cum se leagă între ele. Iar școala are, adesea, mai multe etaje. De aceea facem câte un plan pentru fiecare etaj: unul pentru parter, unul pentru etajul întâi.', s: { obiecte: [LOCUINTA] } },
  { c: 'B', poza: 'arata', t: 'Pentru o școală cu etaj avem deci două planuri, așezate unul peste altul, ca etajele.', s: { obiecte: ETAJE } },
  { c: 'B', poza: 'arata', t: 'Planul cartierului arată străzile, cu numele lor, blocurile, școala, parcul și magazinele. Pe el nu mai desenăm băncile sau mesele, pentru că nu încap.', s: { obiecte: [CARTIER, ...LEG_CARTIER] } },
  { c: 'B', poza: 'arata', t: 'Planul localității cuprinde și mai mult: toate cartierele, râul, gara, parcurile. Cu cât locul e mai mare, cu atât îl micșorăm mai mult și păstrăm doar lucrurile importante.' },
  { c: 'B', q: { text: 'Pe planul cartierului, ce se află la sud de Strada Florilor, în dreapta?', var: ['parcul', 'magazinul', 'un bloc'], corect: 'parcul', bine: 'Corect! Sudul e jos: sub Strada Florilor, în dreapta, este parcul.', rau: 'Sudul este jos pe plan. Sub Strada Florilor, în stânga e școala, iar în dreapta, parcul.' }, s: { obiecte: [CARTIER, ...cu(LEG_CARTIER, 'c3', { lumina: true })] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum desenăm împreună planul clasei. Avem cinci pași de lucru. Îi scriu pe tablă.', s: { obiecte: [], creta: PASII, cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Am măsurat clasa: are șaisprezece pași în lungime și doisprezece în lățime. Dacă un pătrățel din caiet înseamnă un pas, desenăm un dreptunghi de șaisprezece pe doisprezece pătrățele.', s: { creta: ['lungimea: 16 pași → 16 pătrățele', 'lățimea: 12 pași → 12 pătrățele'], cretaY: 120 } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă nu-mi încape pe pagină?' },
  { c: 'B', poza: 'arata', t: 'Atunci micșorăm mai mult: un pătrățel pentru doi pași. Lungimea devine opt pătrățele. Important este să folosim aceeași micșorare pentru tot planul.', s: { creta: ['1 pătrățel = 2 pași', '16 pași → 8 pătrățele'], cretaY: 120 } },
  { c: 'B', q: { text: 'Un pătrățel = 2 pași. Lățimea clasei are 12 pași. Câte pătrățele desenăm?', rostit: 'Un pătrățel înseamnă doi pași. Lățimea clasei are doisprezece pași. Câte pătrățele desenăm?', var: [6, 12, 24], corect: 6, bine: 'Bravo! Doisprezece pași împărțiți la doi fac șase pătrățele.', rau: 'Fiecare pătrățel ține locul a doi pași. Doisprezece împărțit la doi fac șase pătrățele.' } },
  { c: 'B', q: { text: 'Ce desenăm la sfârșit, după mobilier?', var: ['legenda și săgeata nordului', 'pereții clasei', 'nimic, am terminat'], corect: 'legenda și săgeata nordului', bine: 'Corect! La sfârșit adăugăm legenda și nordul, ca oricine să înțeleagă planul.', rau: 'Pereții îi desenăm primii. La sfârșit adăugăm legenda și săgeata nordului.' }, s: { creta: PASII, cretaY: 70 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: unii copii desenează băncile din față, cu picioare. Acela este un desen obișnuit, nu un plan. Pe plan, banca e doar un dreptunghi, văzut de sus.', s: { obiecte: [MASA], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: mărimile trebuie să se potrivească între ele. Privește planul acesta: catedra e cât jumătate de clasă! Pe un plan bun, catedra e doar puțin mai mare decât o bancă.', s: { obiecte: [clasa(true), ...LEGENDA] } },
  { c: 'B', q: { text: 'Ce este greșit pe acest plan?', var: ['catedra e prea mare', 'tabla e verde', 'băncile sunt portocalii'], corect: 'catedra e prea mare', bine: 'Bravo! Culorile le alegem noi, dar mărimile trebuie să fie potrivite între ele.', rau: 'Culorile le putem alege cum vrem, dacă le explicăm în legendă. Greșeala e mărimea: catedra e mult prea mare.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un plan fără legendă și fără nord. Cine îl citește nu știe ce înseamnă culorile și nici încotro e nordul. Planul pare frumos, dar nu ajută pe nimeni.', s: { obiecte: [PLAN_CLASA] } },
  { c: 'B', q: { text: 'Pe un plan fără săgeata nordului nu putem afla:', var: ['punctele cardinale', 'câte bănci sunt', 'unde e tabla'], corect: 'punctele cardinale', bine: 'Corect! Băncile le putem număra, dar fără nord nu știm unde e estul sau vestul.', rau: 'Băncile și tabla le vedem pe desen. Fără săgeata nordului nu știm punctele cardinale.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, planul camerei tale. Iată exemplul Mariei. Camera ei are patru metri pe trei metri. Pe caroiaj, un pătrățel înseamnă un metru. Patul e lângă peretele de vest, biroul sub fereastra de nord, iar dulapul în colțul de sud-est.', s: { obiecte: [CAMERA, ...LEG_CAMERA] } },
  { c: 'B', q: { text: 'Câți metri are camera Mariei în lungime?', var: [4, 3, 12], corect: 4, bine: 'Bravo! Sunt patru pătrățele, iar fiecare înseamnă un metru.', rau: 'Numărăm pătrățelele pe lungime: patru. Un pătrățel înseamnă un metru, deci patru metri.' }, s: { obiecte: [CAMERA, ...cu(LEG_CAMERA, 'a4', { lumina: true })] } },
  { c: 'B', q: { text: 'În ce colț al camerei este ușa?', var: ['în colțul de sud-vest', 'în colțul de nord-est', 'în colțul de sud-est'], corect: 'în colțul de sud-vest', bine: 'Corect! Ușa e jos, în stânga: jos e sudul, stânga e vestul.', rau: 'Ușa este jos și în stânga. Pe plan, jos e sudul și stânga e vestul: colțul de sud-vest.' } },
  { c: 'C', poza: 'bucuros', t: 'Îmi măsor camera cu pașii, apoi o desenez pe caroiaj, cu legendă și cu nordul sus!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ca să afli unde e nordul în camera ta, amintește-ți pe unde răsare Soarele: acolo e estul.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile unui plan bun.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Planul', randuri: ['Arată un loc văzut de sus, micșorat.', 'Aceeași micșorare pentru tot planul; mărimi potrivite între ele.', 'Legenda explică semnele. Săgeata arată nordul, sus.', 'Clasă, locuință, școală (un plan pe etaj), cartier, localitate.', 'Loc mai mare → micșorat mai mult → mai puține amănunte.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Planul: văzut de sus, micșorat la fel peste tot, cu legendă și cu nordul sus.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Planul arată un loc văzut:', null, 'de sus', ['din față', 'din spate']),
    b('Ce explică legenda?', null, 'ce înseamnă semnele', ['cât de mare e clasa', 'cine învață acolo'], 'Legenda explică semnele și culorile.'),
    b('O școală cu parter și etaj are nevoie de:', null, 'două planuri', ['un singur plan', 'niciun plan'], 'Facem câte un plan pentru fiecare etaj.'),
    // mediu
    e('Un pătrățel = 1 pas. Camera are 10 pași. Câte pătrățele desenăm?', 'Un pătrățel înseamnă un pas. Camera are zece pași. Câte pătrățele desenăm?', 10, [5, 20], 'Fiecare pas devine un pătrățel.'),
    e('Un pătrățel = 2 pași. Holul are 20 de pași. Câte pătrățele desenăm?', 'Un pătrățel înseamnă doi pași. Holul are douăzeci de pași. Câte pătrățele desenăm?', 10, [20, 40], 'Împărțim numărul de pași la doi.'),
    e('Pe planul localității nu desenăm:', null, 'băncile din clase', ['străzile', 'râul'], 'Pe planul unui loc mare păstrăm doar lucrurile importante.'),
    // de gândire
    e('Pe un plan, banca e mai mare decât clasa. Ce e greșit?', null, 'mărimile nu se potrivesc', ['culoarea băncii', 'nimic'], 'Mărimile de pe plan trebuie să fie potrivite între ele.'),
    e('Pe planul camerei, patul e lângă peretele din stânga. Spre ce punct cardinal e acel perete?', null, 'vest', ['est', 'nord'], 'Nordul e sus, deci stânga este vestul.'),
  ];
}
