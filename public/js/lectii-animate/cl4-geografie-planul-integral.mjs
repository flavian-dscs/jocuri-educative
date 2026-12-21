// Geografie, clasa a IV-a (varianta Integrală): Planul — toată lecția de la școală, spusă concis.
// Ce știm deja: orizontul apropiat, punctele cardinale (nordul sus), măsurarea în pași și în metri.
// Ce este planul (vedere din față și vedere de sus; desen micșorat, la fel pentru tot; schița și planul). Elementele
// planului (titlul, semnele, legenda, săgeata nordului, scara). Cum desenăm planul clasei (măsurăm în pași, alegem
// micșorarea pe caroiaj, pereții, ușa și ferestrele, mobilierul văzut de sus, legenda, nordul). Planul locuinței și al
// școlii (câte un plan pe nivel; planul de evacuare). Planul cartierului (străzi cu nume) și al localității (pătratele
// cu litere și cifre). Exersăm, capcane și planul camerei pe caroiaj. Varianta De bază: cl4-geografie-planul.
// Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-planul-integral', baza: 'cl4-geografie-planul', titlu: 'Planul clasei, al locuinței, al școlii și al localității', icon: '📐', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-planul'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este planul', 'Elementele planului', 'Cum desenăm planul clasei', 'Planul locuinței și al școlii', 'Planul cartierului și al localității', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 18, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const leg = (k, w, y, bg = '#ffffff') => et(k, w, 525, y, bg, 18);

const START = [ob('s1', '📐', '', 220, 150, 110), ob('s2', '📝', '', 420, 150, 110), et('s3', 'Planul', 312, 290, '#fde68a', 28)];
const STIM = [ob('k1', '🪑', 'clasa', 90, 110, 54), ob('k2', '🏫', 'școala', 240, 110, 54), ob('k3', '🏘️', 'cartierul', 390, 110, 54), ob('k4', '🏙️', 'localitatea', 540, 110, 54), et('k5', 'pe plan: N sus, S jos, E în dreapta, V în stânga', 312, 250, '#bfdbfe', 19)];
// aceeași masă: din față și de sus
const MASA = { k: 'masa', img: svg(`<rect x="40" y="70" width="170" height="16" fill="#a16207"/><rect x="52" y="86" width="12" height="80" fill="#a16207"/><rect x="186" y="86" width="12" height="80" fill="#a16207"/>${txt(125, 200, 'din față', 20, '#fde68a')}<rect x="320" y="50" width="170" height="110" fill="#a16207"/>${txt(405, 200, 'de sus: pe plan', 20, '#bbf7d0')}`, 540, 220), x: 312, y: 160, m: 540, h: 220 };
const SCHITA = [ob('h1', '✏️', 'schița: după ochi, fără măsurători', 200, 140, 80), ob('h2', '📏', 'planul: cu măsurători, micșorat la fel', 424, 140, 80)];
const ELEMENTE = [ob('e1', '🏷️', 'titlul', 70, 120, 52), ob('e2', '🟧', 'semnele', 190, 120, 52), ob('e3', '📋', 'legenda', 312, 120, 52), ob('e4', '🧭', 'nordul', 434, 120, 52), ob('e5', '📏', 'scara', 554, 120, 52), ALB('e6', 'scara: 1 cm pe plan = 1 m în realitate', 312, 270, 19)];
// planul clasei (desen 400 × 280); greșit = catedra uriașă
const banci = Array.from({ length: 9 }, (_, i) => `<rect x="${70 + (i % 3) * 100}" y="${110 + Math.floor(i / 3) * 55}" width="60" height="26" fill="#f59e0b"/>`).join('');
const clasa = (gresit = false) => ({ k: 'plan', img: svg(`<rect x="10" y="10" width="380" height="260" fill="#fefce8" stroke="#374151" stroke-width="6"/><rect x="130" y="14" width="140" height="10" fill="#16a34a"/>${gresit ? '<rect x="180" y="34" width="200" height="120" fill="#a16207"/>' : '<rect x="290" y="40" width="60" height="30" fill="#a16207"/>'}${banci}<rect x="6" y="60" width="9" height="50" fill="#38bdf8"/><rect x="6" y="170" width="9" height="50" fill="#38bdf8"/><rect x="384" y="200" width="12" height="50" fill="#fefce8"/><line x1="388" y1="250" x2="350" y2="214" stroke="#374151" stroke-width="3"/>`, 400, 280), x: 220, y: 185, m: 400, h: 280 });
const PLAN_CLASA = clasa();
const LEGENDA = [leg('lt', 'Planul clasei', 40, '#e0f2fe'), leg('l1', '🟩 tabla', 85), leg('l2', '🟫 catedra', 125), leg('l3', '🟧 o bancă', 165), leg('l4', '🟦 fereastra', 205), leg('l5', '╲ ușa', 245), leg('n', 'N ↑', 300, '#bfdbfe')];
const PASII = ['1. măsurăm lungimea și lățimea în pași', '2. alegem: 1 pătrățel = 1 pas (sau 2 pași)', '3. desenăm pereții, ușa, ferestrele', '4. desenăm mobilierul, văzut de sus', '5. titlul, legenda și săgeata nordului'];
// planul unei locuințe (desen 400 × 280)
const camera = (x, y, w, h, c, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#374151" stroke-width="5"/>${txt(x + w / 2, y + h / 2 + 6, t)}`;
const LOCUINTA = [{ k: 'plan', img: svg(camera(10, 10, 220, 150, '#fde68a', 'sufrageria') + camera(230, 10, 160, 150, '#bfdbfe', 'dormitorul') + camera(10, 160, 140, 110, '#bbf7d0', 'bucătăria') + camera(150, 160, 120, 110, '#e5e7eb', 'holul') + camera(270, 160, 120, 110, '#fecaca', 'baia'), 400, 280), x: 290, y: 185, m: 400, h: 280 }, et('n', 'N ↑', 560, 60, '#bfdbfe', 20)];
const ETAJE = [ob('e1', '🏫', 'școala', 130, 160, 100), et('e2', 'planul etajului 1', 430, 90, '#bfdbfe', 20), et('e3', 'planul parterului', 430, 170, '#bbf7d0', 20), et('e4', '🟩➜ planul de evacuare', 430, 260, '#dcfce7', 19)];
// planul unui cartier inventat (desen 400 × 280)
const bloc = (x, y) => `<rect x="${x}" y="${y}" width="60" height="80" fill="#94a3b8" stroke="#374151" stroke-width="2"/>`;
const CARTIER = { k: 'plan', img: svg(`<rect width="400" height="280" fill="#fefce8"/><rect x="0" y="118" width="400" height="28" fill="#d1d5db"/><rect x="186" y="0" width="28" height="280" fill="#d1d5db"/>${bloc(20, 20)}${bloc(100, 20)}${bloc(240, 20)}<rect x="320" y="20" width="60" height="80" fill="#c4b5fd" stroke="#374151" stroke-width="2"/>${txt(350, 66, 'magazin', 13)}<rect x="20" y="166" width="146" height="94" fill="#fdba74" stroke="#374151" stroke-width="2"/>${txt(93, 220, 'școala')}<rect x="234" y="166" width="146" height="94" fill="#86efac" stroke="#374151" stroke-width="2"/>${txt(307, 220, 'parcul')}${txt(95, 138, 'Str. Florilor', 14)}<text transform="translate(205 70) rotate(-90)" font-size="14" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">Str. Teilor</text>`, 400, 280), x: 220, y: 185, m: 400, h: 280 };
const LEG_CARTIER = [leg('lt', 'Legenda', 60, '#e0f2fe'), leg('c1', '⬜ stradă', 105), leg('c2', '⬛ bloc', 145), leg('c3', '🟩 parc', 185), leg('c4', '🟧 școală', 225), leg('n', 'N ↑', 290, '#bfdbfe')];
// planul unui oraș inventat, împărțit în pătrate: coloanele A–D, rândurile 1–3 (desen 400 × 290)
const ORAS = { k: 'oras', img: svg(`<rect width="400" height="290" fill="#fefce8"/>`
  + `<path d="M330 30 C 310 120, 360 190, 330 280" fill="none" stroke="#3b82f6" stroke-width="12"/>`
  + `<rect x="30" y="140" width="360" height="14" fill="#d1d5db"/><rect x="200" y="30" width="14" height="250" fill="#d1d5db"/>`
  + `<rect x="140" y="112" width="50" height="22" fill="#fca5a5" stroke="#374151" stroke-width="2"/>${txt(165, 128, 'gara', 13)}`
  + `<rect x="222" y="45" width="70" height="50" fill="#86efac"/>${txt(257, 76, 'parcul', 13)}`
  + `<rect x="45" y="205" width="62" height="40" fill="#c4b5fd" stroke="#374151" stroke-width="2"/>${txt(76, 230, 'spitalul', 12)}`
  + ['A', 'B', 'C', 'D'].map((l, i) => txt(75 + i * 90, 22, l, 18)).join('') + [1, 2, 3].map((n, i) => txt(16, 76 + i * 80, n, 18)).join('')
  + [0, 1, 2, 3, 4].map((i) => `<line x1="${30 + i * 90}" y1="30" x2="${30 + i * 90}" y2="270" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/>`).join('')
  + [0, 1, 2, 3].map((i) => `<line x1="30" y1="${30 + i * 80}" x2="390" y2="${30 + i * 80}" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/>`).join(''), 400, 290), x: 220, y: 185, m: 400, h: 290 };
const LEG_ORAS = [leg('lt', 'Planul orașului', 60, '#e0f2fe'), leg('o1', 'coloane: A, B, C, D', 110), leg('o2', 'rânduri: 1, 2, 3', 150), leg('o3', 'gara: în B2', 200, '#fde68a'), leg('n', 'N ↑', 290, '#bfdbfe')];
// planul camerei, pe caroiaj: 4 × 3 pătrățele, 1 pătrățel = 1 metru (desen 260 × 200)
const caroiaj = Array.from({ length: 5 }, (_, i) => `<line x1="${10 + i * 60}" y1="10" x2="${10 + i * 60}" y2="190" stroke="#cbd5e1" stroke-width="2"/>`).join('') + Array.from({ length: 4 }, (_, i) => `<line x1="10" y1="${10 + i * 60}" x2="250" y2="${10 + i * 60}" stroke="#cbd5e1" stroke-width="2"/>`).join('');
const CAMERA = { k: 'plan', img: svg(`<rect width="260" height="200" fill="#fefce8"/>${caroiaj}<rect x="10" y="10" width="240" height="180" fill="none" stroke="#374151" stroke-width="6"/><rect x="16" y="16" width="56" height="110" fill="#60a5fa"/><rect x="130" y="16" width="100" height="40" fill="#a16207"/><rect x="190" y="130" width="54" height="54" fill="#9ca3af"/><rect x="100" y="6" width="80" height="9" fill="#38bdf8"/><rect x="6" y="140" width="9" height="44" fill="#fefce8"/><line x1="10" y1="184" x2="42" y2="152" stroke="#374151" stroke-width="3"/>`, 260, 200), x: 190, y: 185, m: 312, h: 240 };
const LEG_CAMERA = [leg('lt', 'Camera Mariei', 60, '#e0f2fe'), leg('a1', '🟦 patul', 105), leg('a2', '🟫 biroul', 145), leg('a3', '⬜ dulapul', 185), leg('a4', '1 pătrățel = 1 m', 235, '#fde68a'), leg('n', 'N ↑', 290, '#bfdbfe')];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi. Azi parcurgem toată lecția despre plan: ce este, ce elemente are, cum desenăm planul clasei și cum citim planul locuinței, al școlii, al cartierului și al localității.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'La intrarea în spital am văzut un plan cu toate holurile. Scria pe el: aici ești tu. Așa am găsit cabinetul!' },
  { c: 'B', poza: 'bucuros', t: 'Asta face un plan bun: te ajută să găsești drumul într-un loc pe care nu-l cunoști.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja ce este orizontul apropiat: clasa, școala, cartierul sau satul și localitatea. Știi și punctele cardinale. Pe un desen văzut de sus, nordul e sus, sudul jos, estul în dreapta și vestul în stânga.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Pe un plan, nordul este sus. Unde este vestul?', var: ['în stânga', 'în dreapta', 'jos'], corect: 'în stânga', bine: 'Corect! Vestul e în stânga, estul în dreapta.', rau: 'Dacă nordul e sus, sudul e jos, estul în dreapta, iar vestul în stânga.' }, s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Mai știi să măsori o încăpere în pași. Pasul unui copil are cam jumătate de metru, deci doi pași fac cam un metru.', s: { obiecte: [ob('p', '👣', '2 pași ≈ 1 m', 312, 150, 90)] } },
  { c: 'B', q: { text: 'Holul are 10 pași de copil. Cam câți metri are?', rostit: 'Holul are zece pași de copil. Cam câți metri are?', var: [5, 10, 20], corect: 5, bine: 'Bravo! Doi pași fac un metru, deci zece pași fac cam cinci metri.', rau: 'Doi pași de copil fac cam un metru. Zece pași fac deci cam cinci metri.' } },

  // Ce este planul
  { cap: 2, c: 'B', poza: 'arata', t: 'Privește aceeași masă din două părți. Din față, vedem tăblia și picioarele. De sus, ca o pasăre, vedem doar un dreptunghi. Pe plan desenăm ce vedem de sus.', s: { obiecte: [MASA] } },
  { c: 'B', poza: 'arata', t: 'Planul este desenul unui loc văzut de sus și micșorat. Micșorăm de multe ori, dar la fel pentru toate lucrurile. Așa, formele și mărimile rămân potrivite între ele: banca rămâne mai mică decât catedra, iar catedra mai mică decât clasa.' },
  { c: 'B', poza: 'arata', t: 'Un desen făcut repede, după ochi, fără măsurători, se numește schiță. Planul se face cu măsurători, iar totul e micșorat la fel. Schița e bună ca să ne amintim un loc; planul e mai exact.', s: { obiecte: SCHITA } },
  { c: 'B', q: { text: 'Planul arată un loc văzut:', var: ['de sus', 'din față', 'din lateral'], corect: 'de sus', bine: 'Corect! Pe plan desenăm ce vede o pasăre de sus.', rau: 'Din față vedem picioarele mesei. Pe plan desenăm ce se vede de sus.' }, s: { obiecte: [MASA] } },
  { c: 'B', q: { text: 'Ce deosebește planul de o schiță?', var: ['planul e făcut cu măsurători', 'planul e colorat', 'schița e mai mare'], corect: 'planul e făcut cu măsurători', bine: 'Bravo! Schița e făcută după ochi, planul cu măsurători.', rau: 'Și schița poate fi colorată. Diferența: planul e făcut cu măsurători, micșorat la fel pentru tot.' }, s: { obiecte: SCHITA } },

  // Elementele planului
  { cap: 3, c: 'B', poza: 'arata', t: 'Un plan are mai multe elemente. Titlul spune ce loc arată. Semnele sunt figuri și culori care țin locul lucrurilor. Legenda explică semnele. Săgeata arată nordul. Scara spune cât de micșorat e locul, de exemplu: un centimetru pe plan înseamnă un metru în realitate.', s: { obiecte: ELEMENTE } },
  { c: 'B', poza: 'arata', t: 'Iată planul unei clase. Legenda spune ce înseamnă fiecare culoare. Tabla e pe peretele de nord, ferestrele pe peretele de vest, iar ușa în colțul de sud-est.', s: { obiecte: [PLAN_CLASA, ...LEGENDA] } },
  { c: 'B', q: { text: 'Câte bănci are clasa de pe plan?', var: [9, 6, 12], corect: 9, bine: 'Bravo! Trei rânduri a câte trei bănci fac nouă bănci.', rau: 'Numărăm dreptunghiurile portocalii: trei rânduri a câte trei, adică nouă bănci.' }, s: { obiecte: [PLAN_CLASA, ...cu(LEGENDA, 'l3', { lumina: true })] } },
  { c: 'B', q: { text: 'Pe ce perete al clasei sunt ferestrele?', var: ['pe peretele de vest', 'pe peretele de est', 'pe peretele de nord'], corect: 'pe peretele de vest', bine: 'Corect! Ferestrele albastre sunt în stânga planului, adică la vest.', rau: 'Ferestrele albastre sunt pe peretele din stânga. Pe plan, stânga înseamnă vest.' }, s: { obiecte: [PLAN_CLASA, ...cu(LEGENDA, 'l4', { lumina: true })] } },
  { c: 'B', q: { text: 'Ce element al planului explică ce înseamnă semnele?', var: ['legenda', 'titlul', 'săgeata nordului'], corect: 'legenda', bine: 'Bravo! Fără legendă, nimeni nu știe ce înseamnă culorile.', rau: 'Titlul spune ce loc e, săgeata arată nordul. Semnele le explică legenda.' }, s: { obiecte: cu(ELEMENTE, 'e3', { lumina: true }) } },

  // Cum desenăm planul clasei
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum desenăm împreună planul clasei. Avem cinci pași de lucru. Îi scriu pe tablă.', s: { obiecte: [], creta: PASII, cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Am măsurat clasa: are șaisprezece pași în lungime și doisprezece în lățime. Dacă un pătrățel din caiet înseamnă un pas, desenăm un dreptunghi de șaisprezece pe doisprezece pătrățele.', s: { creta: ['lungimea: 16 pași → 16 pătrățele', 'lățimea: 12 pași → 12 pătrățele'], cretaY: 120 } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă nu-mi încape pe pagină?' },
  { c: 'B', poza: 'arata', t: 'Atunci micșorăm mai mult: un pătrățel pentru doi pași. Lungimea devine opt pătrățele. Important este să folosim aceeași micșorare pentru tot planul.', s: { creta: ['1 pătrățel = 2 pași', '16 pași → 8 pătrățele'], cretaY: 120 } },
  { c: 'B', q: { text: 'Un pătrățel = 2 pași. Lățimea clasei are 12 pași. Câte pătrățele desenăm?', rostit: 'Un pătrățel înseamnă doi pași. Lățimea clasei are doisprezece pași. Câte pătrățele desenăm?', var: [6, 12, 24], corect: 6, bine: 'Bravo! Doisprezece pași împărțiți la doi fac șase pătrățele.', rau: 'Fiecare pătrățel ține locul a doi pași. Doisprezece împărțit la doi fac șase pătrățele.' } },
  { c: 'B', poza: 'arata', t: 'Pe pereți desenăm ușa și ferestrele. Mobilierul îl desenăm văzut de sus, cu figuri simple: băncile și catedra sunt dreptunghiuri, iar ușa se arată cu o linie oblică, pe unde se deschide.', s: { obiecte: [PLAN_CLASA, ...LEGENDA], creta: [] } },
  { c: 'B', q: { text: 'Ce adăugăm la sfârșit, după mobilier?', var: ['titlul, legenda și săgeata nordului', 'pereții clasei', 'nimic, am terminat'], corect: 'titlul, legenda și săgeata nordului', bine: 'Corect! Așa, oricine poate înțelege planul.', rau: 'Pereții îi desenăm primii. La sfârșit adăugăm titlul, legenda și săgeata nordului.' }, s: { obiecte: [], creta: PASII, cretaY: 60 } },

  // Planul locuinței și al școlii
  { cap: 5, c: 'B', poza: 'arata', t: 'Planul locuinței arată camerele și cum se leagă între ele: sufrageria, dormitorul, bucătăria, holul și baia. Pe el se văd și ușile dintre camere.', s: { obiecte: LOCUINTA, creta: [] } },
  { c: 'B', q: { text: 'Pe planul locuinței, ce cameră se află la nord de baie?', var: ['dormitorul', 'bucătăria', 'holul'], corect: 'dormitorul', bine: 'Bravo! Nordul e sus: deasupra băii este dormitorul.', rau: 'Nordul e sus pe plan. Deasupra băii este dormitorul. Holul e la vest de baie.' }, s: { obiecte: LOCUINTA } },
  { c: 'B', poza: 'arata', t: 'Școala are adesea mai multe niveluri: parterul și etajele. Facem câte un plan pentru fiecare nivel. Pe holuri vezi și planul de evacuare: săgețile verzi arată drumul cel mai scurt spre ieșire, în caz de pericol.', s: { obiecte: ETAJE } },
  { c: 'B', q: { text: 'O școală are parter și două etaje. De câte planuri are nevoie?', var: [3, 2, 1], corect: 3, bine: 'Corect! Câte un plan pentru parter și pentru fiecare etaj: trei planuri.', rau: 'Facem câte un plan pe nivel: parterul, etajul întâi și etajul al doilea. Trei planuri.' } },
  { c: 'B', q: { text: 'La ce folosește planul de evacuare al școlii?', var: ['să găsim repede ieșirea', 'să numărăm băncile', 'să aflăm orarul'], corect: 'să găsim repede ieșirea', bine: 'Bravo! Săgețile lui ne conduc repede afară, în siguranță.', rau: 'Planul de evacuare arată, cu săgeți, drumul spre ieșire, în caz de pericol.' }, s: { obiecte: cu(ETAJE, 'e4', { lumina: true }) } },

  // Planul cartierului și al localității
  { cap: 6, c: 'B', poza: 'arata', t: 'Planul cartierului arată străzile, cu numele lor, blocurile, școala, parcul și magazinele. Pe el nu mai desenăm băncile sau mesele, pentru că nu încap.', s: { obiecte: [CARTIER, ...LEG_CARTIER] } },
  { c: 'B', q: { text: 'Pe planul cartierului, ce se află la sud de Strada Florilor, în dreapta?', var: ['parcul', 'magazinul', 'un bloc'], corect: 'parcul', bine: 'Corect! Sudul e jos: sub Strada Florilor, în dreapta, este parcul.', rau: 'Sudul este jos pe plan. Sub Strada Florilor, în stânga e școala, iar în dreapta, parcul.' }, s: { obiecte: [CARTIER, ...cu(LEG_CARTIER, 'c3', { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Planul localității cuprinde și mai mult: toate cartierele, străzile principale, râul, gara, parcurile, primăria, spitalul. Cu cât locul e mai mare, cu atât îl micșorăm mai mult și păstrăm doar lucrurile importante.' },
  { c: 'B', poza: 'arata', t: 'Ca să găsim ușor un loc, planul orașului e împărțit în pătrate. Coloanele au litere, iar rândurile au numere. Gara este în pătratul B doi: coloana B, rândul doi.', s: { obiecte: [ORAS, ...LEG_ORAS] } },
  { c: 'B', q: { text: 'În ce pătrat se află parcul?', var: ['C1', 'B2', 'A3'], corect: 'C1', bine: 'Bravo! Parcul e în coloana C, pe rândul unu.', rau: 'Caută parcul verde: coloana lui are litera C, iar rândul are numărul unu. Pătratul C unu.' }, s: { obiecte: [ORAS, ...LEG_ORAS] } },
  { c: 'B', q: { text: 'Ce NU desenăm pe planul localității?', var: ['băncile din clase', 'străzile', 'râul'], corect: 'băncile din clase', bine: 'Corect! Pe planul unui loc mare păstrăm doar lucrurile importante.', rau: 'Străzile și râul sunt importante pe planul localității. Băncile sunt prea mici: nu le desenăm.' } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: unii copii desenează băncile din față, cu picioare. Acela e un desen obișnuit, nu un plan. Pe plan, banca e doar un dreptunghi, văzut de sus.', s: { obiecte: [MASA] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: mărimile trebuie să se potrivească între ele. Privește planul acesta: catedra e mai mare decât toate băncile la un loc! Pe un plan bun, catedra e doar puțin mai mare decât o bancă.', s: { obiecte: [clasa(true), ...LEGENDA] } },
  { c: 'B', q: { text: 'Ce este greșit pe acest plan?', var: ['catedra e prea mare', 'tabla e verde', 'băncile sunt portocalii'], corect: 'catedra e prea mare', bine: 'Bravo! Culorile le alegem noi, dar mărimile trebuie să fie potrivite între ele.', rau: 'Culorile le putem alege, dacă le explicăm în legendă. Greșeala e mărimea: catedra e mult prea mare.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un plan fără legendă și fără săgeata nordului. Cine îl citește nu știe ce înseamnă culorile și nici încotro e nordul.', s: { obiecte: [PLAN_CLASA] } },
  { c: 'B', poza: 'arata', t: 'Acum, planul unei camere. Camera Mariei are patru metri pe trei metri. Pe caroiaj, un pătrățel înseamnă un metru. Patul e lângă peretele de vest, biroul sub fereastra de nord, iar dulapul în colțul de sud-est.', s: { obiecte: [CAMERA, ...LEG_CAMERA] } },
  { c: 'B', q: { text: 'Câți metri are camera Mariei în lungime?', var: [4, 3, 12], corect: 4, bine: 'Bravo! Sunt patru pătrățele, iar fiecare înseamnă un metru.', rau: 'Numărăm pătrățelele pe lungime: patru. Un pătrățel înseamnă un metru, deci patru metri.' }, s: { obiecte: [CAMERA, ...cu(LEG_CAMERA, 'a4', { lumina: true })] } },
  { c: 'B', q: { text: 'În ce colț al camerei este ușa?', var: ['în colțul de sud-vest', 'în colțul de nord-est', 'în colțul de sud-est'], corect: 'în colțul de sud-vest', bine: 'Corect! Ușa e jos, în stânga: jos e sudul, stânga e vestul.', rau: 'Ușa este jos și în stânga. Pe plan, jos e sudul și stânga e vestul: colțul de sud-vest.' } },
  { c: 'C', poza: 'bucuros', t: 'Îmi măsor camera cu pașii, apoi o desenez pe caroiaj, cu titlu, legendă și cu nordul sus!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ca să afli unde e nordul în camera ta, amintește-ți pe unde intră soarele dimineața: acolo e estul.' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre plan.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Planul: desenul unui loc văzut de sus și micșorat la fel pentru tot.', 'Schița: desen după ochi, fără măsurători.', 'Elementele planului: titlul, semnele, legenda, săgeata nordului, scara.', 'Planul clasei: măsurăm în pași, alegem pătrățelele, desenăm de sus.', 'Școala: câte un plan pe nivel; planul de evacuare arată ieșirea.', 'Cartierul și localitatea: străzi cu nume; pătrate cu litere și numere.', 'Loc mai mare: micșorat mai mult, mai puține amănunte.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['plan: desenul unui loc văzut de sus, micșorat', 'schiță: desen făcut după ochi, fără măsurători', 'legendă: explicația semnelor', 'scară: arată de câte ori e micșorat locul', 'caroiaj: rețea de pătrățele pe care desenăm'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Planul este desenul unui loc văzut de sus și micșorat de același număr de ori pentru toate lucrurile.',
    'Schița este un desen făcut după ochi, fără măsurători; planul se face cu măsurători.',
    'Elementele planului: titlul, semnele, legenda (explică semnele), săgeata nordului (nordul sus), scara.',
    'Planul clasei: măsurăm în pași, alegem câți pași ține un pătrățel, desenăm pereții, ușa, ferestrele, mobilierul văzut de sus, apoi legenda și nordul.',
    'Pentru o clădire cu mai multe niveluri facem câte un plan pe nivel. Planul de evacuare arată drumul spre ieșire.',
    'Planul cartierului și al localității arată străzile cu numele lor și clădirile importante; planul orașului e împărțit în pătrate (litere și numere).',
    'Cu cât locul este mai mare, cu atât îl micșorăm mai mult și desenăm mai puține amănunte.',
  ],
  cuvinte: [
    { cuvant: 'plan', sens: 'desenul unui loc văzut de sus, micșorat' },
    { cuvant: 'schiță', sens: 'desen făcut după ochi, fără măsurători' },
    { cuvant: 'legendă', sens: 'explicația semnelor de pe plan sau de pe hartă' },
    { cuvant: 'scară', sens: 'arată de câte ori a fost micșorat locul' },
    { cuvant: 'caroiaj', sens: 'rețea de pătrățele pe care desenăm planul' },
  ],
  intrebari: [
    { q: 'Cum arată banca pe planul clasei?', r: 'Ca un dreptunghi, pentru că pe plan desenăm lucrurile văzute de sus.' },
    { q: 'Ce elemente trebuie să aibă un plan?', r: 'Titlul, semnele, legenda, săgeata nordului și scara.' },
    { q: 'Un pătrățel = 2 pași. Câte pătrățele desenăm pentru 14 pași?', r: '7 pătrățele (14 : 2 = 7).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Planul: văzut de sus, micșorat la fel peste tot, cu titlu, legendă și cu nordul sus.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Planul arată un loc văzut:', null, 'de sus', ['din față', 'din spate'], 'Pe plan desenăm ce vede o pasăre de sus.'),
    e('Ce explică legenda?', null, 'ce înseamnă semnele', ['cât de mare e clasa', 'cine învață acolo'], 'Legenda explică semnele și culorile.'),
    e('Pe plan, săgeata nordului arată:', null, 'în sus', ['în jos', 'spre stânga'], 'Pe plan, nordul este sus.'),
    e('Cum se numește desenul făcut după ochi, fără măsurători?', null, 'schiță', ['plan', 'legendă'], 'Schița se face după ochi; planul, cu măsurători.'),
    // mediu
    e('O școală cu parter și etaj are nevoie de:', null, 'două planuri', ['un singur plan', 'niciun plan'], 'Facem câte un plan pentru fiecare nivel.'),
    e('Un pătrățel = 1 pas. Camera are 10 pași. Câte pătrățele desenăm?', 'Un pătrățel înseamnă un pas. Camera are zece pași. Câte pătrățele desenăm?', 10, [5, 20], 'Fiecare pas devine un pătrățel.'),
    e('Un pătrățel = 2 pași. Holul are 20 de pași. Câte pătrățele desenăm?', 'Un pătrățel înseamnă doi pași. Holul are douăzeci de pași. Câte pătrățele desenăm?', 10, [20, 40], 'Împărțim numărul de pași la doi.'),
    e('Pe planul localității nu desenăm:', null, 'băncile din clase', ['străzile', 'râul'], 'Pe planul unui loc mare păstrăm doar lucrurile importante.'),
    e('Ce arată săgețile verzi de pe planul de evacuare?', null, 'drumul spre ieșire', ['drumul spre cantină', 'locul catedrei'], 'Planul de evacuare ne conduce afară, în siguranță.'),
    // de gândire
    e('Pe un plan, banca e mai mare decât clasa. Ce e greșit?', null, 'mărimile nu se potrivesc', ['culoarea băncii', 'nimic'], 'Mărimile de pe plan trebuie să fie potrivite între ele.'),
    e('Pe planul camerei, patul e lângă peretele din stânga. Spre ce punct cardinal e acel perete?', null, 'vest', ['est', 'nord'], 'Nordul e sus, deci stânga este vestul.'),
    e('Pe planul orașului, un loc din coloana D și rândul 2 este în pătratul:', 'Pe planul orașului, un loc din coloana D și rândul doi este în pătratul:', 'D2', ['B4', '2D'], 'Spunem întâi litera coloanei, apoi numărul rândului.'),
    e('Scara planului: 1 cm pe plan = 1 m. Clasa are pe plan 8 cm. Cât are în realitate?', 'Scara planului: un centimetru pe plan înseamnă un metru. Clasa are pe plan opt centimetri. Cât are în realitate?', '8 m', ['8 cm', '80 m'], 'Fiecare centimetru de pe plan înseamnă un metru în realitate.'),
  ];
}
