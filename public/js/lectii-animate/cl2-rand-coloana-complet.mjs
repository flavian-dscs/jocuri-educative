// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Localizăm obiecte în tabele, pe larg:
// de ce spunem locul exact, rândurile (orizontale, de sus în jos) și coloanele (verticale, de la stânga la dreapta),
// căsuța de la întâlnirea unui rând cu o coloană, câte căsuțe are un tabel (rânduri ori coloane), ordinea „întâi rândul,
// apoi coloana”, capcanele (ordinea inversată, numărarea de jos, același rând / aceeași coloană), deplasări cu pași
// (la dreapta, în jos), poziția față de un reper (deasupra, la stânga, între), locurile din sala de teatru, un mesaj secret. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-rand-coloana-complet', baza: 'cl2-rand-coloana', titlu: 'Unde se află? Rânduri și coloane', icon: '🗺️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-localizare-rand-coloana'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', ALBASTRU = '#bfdbfe';
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// tabelul are R rânduri și C coloane; numerele coloanelor sunt sus, ale rândurilor în stânga;
// rândul `r` și coloana `c` pot fi colorate
const R = 4, C = 5, CEL = 62, M = 40, LAT = M + C * CEL, INA = M + R * CEL;
const CX = 190, CY = 205; // centrul tabelului pe tablă
const grila = ({ r = 0, c = 0 } = {}) => {
  let s = '';
  if (r) s += `<rect x="${M}" y="${M + (r - 1) * CEL}" width="${C * CEL}" height="${CEL}" fill="${GALBEN}" fill-opacity="0.35"/>`;
  if (c) s += `<rect x="${M + (c - 1) * CEL}" y="${M}" width="${CEL}" height="${R * CEL}" fill="#93c5fd" fill-opacity="0.35"/>`;
  for (let i = 0; i <= R; i++) s += `<line x1="${M}" y1="${M + i * CEL}" x2="${LAT}" y2="${M + i * CEL}" stroke="#e2e8f0" stroke-width="3"/>`;
  for (let i = 0; i <= C; i++) s += `<line x1="${M + i * CEL}" y1="${M}" x2="${M + i * CEL}" y2="${INA}" stroke="#e2e8f0" stroke-width="3"/>`;
  for (let i = 1; i <= C; i++) s += `<text x="${M + (i - 0.5) * CEL}" y="30" font-size="24" font-family="Arial" font-weight="700" text-anchor="middle" fill="#93c5fd">${i}</text>`;
  for (let i = 1; i <= R; i++) s += `<text x="20" y="${M + (i - 0.5) * CEL + 8}" font-size="24" font-family="Arial" font-weight="700" text-anchor="middle" fill="${GALBEN}">${i}</text>`;
  return svg(s, LAT, INA);
};
const tabel = (sel) => ({ k: 'grila', img: grila(sel), x: CX, y: CY, m: LAT, h: INA });
// centrul căsuței de pe rândul r, coloana c
const loc = (r, c) => ({ x: Math.round(CX - LAT / 2 + M + (c - 0.5) * CEL), y: Math.round(CY - INA / 2 + M + (r - 0.5) * CEL) });
// jucăriile din tabel: [cheie, emoji, rând, coloană]
const JUCARII = [['balon', '🎈', 1, 1], ['zmeu', '🪁', 1, 4], ['urs', '🧸', 2, 3], ['cadou', '🎁', 2, 4], ['toba', '🥁', 2, 5], ['tren', '🚂', 3, 2], ['minge', '⚽', 3, 4], ['racheta', '🚀', 4, 1], ['catel', '🐶', 4, 4]];
const jucarii = (lum = [], doar = null) => JUCARII.filter(([k]) => !doar || doar.includes(k)).map(([k, e, r, c]) => ({ k, e, m: 42, ...loc(r, c), lumina: lum.includes(k) }));
// cartonașele din dreapta tabelului
const eticheta = (w, y = 110, bg = GALBEN, m = 24) => ({ k: 'et', w, box: true, bg, m, x: 500, y });
const eticheta2 = (w, y = 190, bg = ALBASTRU, m = 24) => ({ k: 'et2', w, box: true, bg, m, x: 500, y });
const eticheta3 = (w, y = 270, bg = '#bbf7d0', m = 24) => ({ k: 'et3', w, box: true, bg, m, x: 500, y });
// locurile pentru mesajul secret, în dreapta tabelului
const COD = (lum) => [
  eticheta('rândul 3, coloana 3', 80, GALBEN, 20), eticheta2('rândul 1, coloana 2', 150, ALBASTRU, 20),
  eticheta3('rândul 2, coloana 3', 220, '#bbf7d0', 20), { k: 'et4', w: 'rândul 2, coloana 1', box: true, bg: '#fecaca', m: 20, x: 500, y: 290 },
].map((o) => ({ ...o, lumina: lum }));
// sala de teatru: scena sus, 4 rânduri cu câte 5 scaune; Dan stă pe rândul 3, locul 2
const SALA = [
  { k: 'scena', w: '🎭 scena', box: true, bg: '#fecaca', m: 22, x: CX, y: 20 },
  ...Array.from({ length: R * C }, (_, i) => {
    const r = Math.floor(i / C) + 1, c = (i % C) + 1;
    return { k: `sc${r}_${c}`, e: r === 3 && c === 2 ? '🧒' : '💺', m: 38, ...loc(r, c), lumina: r === 3 && c === 2 };
  }),
];
// mesajul secret: literele din tabel
const LITERE = ['TAPOL', 'EVRIS', 'BUMCA', 'NODEZ'];
const litere = (lum = []) => LITERE.flatMap((rand, r) => [...rand].map((l, c) => ({ k: `l${r + 1}_${c + 1}`, w: l, m: 34, ...loc(r + 1, c + 1), c: lum.includes(`${r + 1}_${c + 1}`) ? '#86efac' : '#fff' })));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg să spunem exact unde se află un lucru. Folosim rânduri, coloane și repere.' },
  { c: 'C', poza: 'gandeste', t: 'De ce îmi trebuie asta? Eu văd unde e un lucru.' },
  { c: 'B', poza: 'arata', t: 'Tu vezi, dar cum îi explici unui prieten, la telefon, unde e cadoul? Îi spui: pe al doilea raft, în a patra cutie de la stânga. Așa îl găsește oricine, fără să caute peste tot.', s: { obiecte: [tabel(), ...jucarii(['cadou'], ['cadou'])], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite un tabel. Rândurile stau culcate, orizontal, ca rândurile din caiet. Le numărăm de sus în jos.', s: { obiecte: [tabel({ r: 1 }), eticheta('rândul 1 ↔')] } },
  { c: 'B', poza: 'arata', t: 'Coloanele stau în picioare, vertical, ca niște stâlpi. Le numărăm de la stânga la dreapta, cum citim.', s: { obiecte: [tabel({ c: 1 }), eticheta2('coloana 1 ↕')] } },
  { c: 'B', poza: 'arata', t: 'Fiecare căsuță este la întâlnirea unui rând cu o coloană. Spunem întâi rândul, apoi coloana. Ursulețul stă pe rândul doi, coloana trei.', s: { obiecte: [tabel({ r: 2, c: 3 }), ...jucarii(['urs'], ['urs']), eticheta('rândul 2'), eticheta2('coloana 3')] } },
  { c: 'B', q: { text: 'Câte rânduri și câte coloane are tabelul?', var: ['patru rânduri, cinci coloane', 'cinci rânduri, patru coloane', 'patru rânduri, patru coloane'], corect: 'patru rânduri, cinci coloane', bine: 'Bravo! Numerele din stânga arată patru rânduri, iar cele de sus arată cinci coloane.', rau: 'Rândurile le numărăm în stânga, de sus în jos: sunt patru. Coloanele le numărăm sus, de la stânga la dreapta: sunt cinci.' }, s: { obiecte: [tabel()] } },
  { c: 'B', poza: 'arata', t: 'Câte căsuțe are tabelul? Sunt patru rânduri, fiecare cu câte cinci căsuțe. Patru ori cinci egal douăzeci de căsuțe.', s: { obiecte: [tabel(), eticheta('4 rânduri'), eticheta2('câte 5 căsuțe'), eticheta3('4 × 5 = 20')] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună, pe tabelul cu jucării. Eu spun locul, tu cauți jucăria. Apoi invers.', s: { obiecte: [tabel(), ...jucarii()] } },
  { c: 'B', q: { text: 'Ce se află pe rândul 3, coloana 4?', rostit: 'Ce se află pe rândul trei, coloana patru?', var: ['mingea', 'cățelul', 'trenulețul'], corect: 'mingea', bine: 'Corect! Coborâm pe rândul trei, apoi mergem până la coloana patru: acolo e mingea.', rau: 'Întâi rândul: coborâm până la rândul trei. Apoi coloana: numărăm de la stânga până la patru. Acolo este mingea.' }, s: { obiecte: [tabel({ r: 3, c: 4 }), ...jucarii(), eticheta('rândul 3'), eticheta2('coloana 4')] } },
  { c: 'C', poza: 'gandeste', t: 'Acum spun eu! Racheta este pe rândul unu, coloana patru.', s: { obiecte: [tabel(), ...jucarii(['racheta'])] } },
  { c: 'B', poza: 'arata', t: 'Ai inversat ordinea! Ai spus întâi coloana. Pe rândul unu, coloana patru, este zmeul. Racheta este pe rândul patru, coloana unu.', s: { obiecte: [tabel({ r: 4, c: 1 }), ...jucarii(['racheta', 'zmeu']), eticheta('rândul 4'), eticheta2('coloana 1')] } },
  { c: 'B', q: { text: 'Unde este trenulețul?', rostit: 'Pe ce rând și pe ce coloană este trenulețul?', var: ['rândul trei, coloana doi', 'rândul doi, coloana trei', 'rândul trei, coloana trei'], corect: 'rândul trei, coloana doi', bine: 'Perfect! Întâi rândul trei, apoi coloana doi.', rau: 'Numărăm rândurile de sus: trenulețul este pe rândul trei. Apoi coloanele de la stânga: este pe coloana doi.' }, s: { obiecte: [tabel(), ...jucarii(['tren'])] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană ai văzut-o: ordinea inversată. A doua capcană: numărăm rândurile de jos în sus. Rândul unu este mereu sus, ca primul rând din caiet.', s: { obiecte: [tabel({ r: 1 }), ...jucarii(['balon', 'zmeu']), eticheta('rândul 1: sus')] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: același rând și aceeași coloană. Mingea și trenulețul sunt pe același rând, rândul trei. Mingea și cățelul sunt pe aceeași coloană, coloana patru.', s: { obiecte: [tabel({ r: 3, c: 4 }), ...jucarii(['minge', 'tren', 'catel']), eticheta('același rând: 3'), eticheta2('aceeași coloană: 4')] } },
  { c: 'B', q: { text: 'Ce jucărie este pe aceeași coloană cu racheta?', var: ['balonul', 'cățelul', 'trenulețul'], corect: 'balonul', bine: 'Bravo! Racheta este pe coloana unu. Urcăm pe aceeași coloană până sus și găsim balonul.', rau: 'Racheta este pe coloana unu. Pe coloana unu, sus, este balonul. Cățelul este pe același rând cu racheta, nu pe aceeași coloană.' }, s: { obiecte: [tabel(), ...jucarii(['racheta'])] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Putem spune și un drum, cu pași: la dreapta, la stânga, în sus, în jos. Robotul pornește de pe rândul unu, coloana doi. Merge două căsuțe la dreapta, apoi una în jos.', s: { obiecte: [tabel(), ...jucarii(), { k: 'robot', e: '🤖', m: 42, ...loc(1, 2), lumina: true }, eticheta('2 la dreapta'), eticheta2('1 în jos')] } },
  { c: 'B', q: { text: 'Unde ajunge robotul?', rostit: 'Robotul merge două căsuțe la dreapta, apoi una în jos. La ce jucărie ajunge?', var: ['la cadou', 'la zmeu', 'la tobă'], corect: 'la cadou', bine: 'Corect! După doi pași la dreapta ajunge la zmeu, iar un pas în jos îl duce la cadou.', rau: 'De pe coloana doi, doi pași la dreapta îl duc pe coloana patru, la zmeu. Un pas în jos: rândul doi, coloana patru, adică la cadou.' } },
  { c: 'B', poza: 'arata', t: 'Putem spune locul și fără numere, față de un reper. Reperul este lucrul față de care spunem locul. Mingea este deasupra cățelului. Cadoul este între ursuleț și tobă.', s: { obiecte: [tabel(), ...jucarii(['minge', 'catel', 'cadou', 'urs', 'toba']), eticheta('deasupra'), eticheta2('între')] } },
  { c: 'B', q: { text: 'Ce se află la stânga cadoului?', var: ['ursulețul', 'toba', 'zmeul'], corect: 'ursulețul', bine: 'Bravo! Pe același rând, chiar lângă cadou, în stânga, stă ursulețul.', rau: 'Rămânem pe rândul cadoului și ne uităm spre stânga: acolo este ursulețul. Toba e la dreapta, iar zmeul e deasupra.' }, s: { obiecte: [tabel(), ...jucarii(['cadou'])] } },
  { c: 'B', poza: 'arata', t: 'Și la teatru folosim rânduri. Pe bilet scrie rândul și locul. Rândurile se numără de la scenă, iar locul este ca o coloană.', s: { obiecte: [tabel(), ...SALA, eticheta('bilet:'), eticheta2('rândul ?'), eticheta3('locul ?')] } },
  { c: 'B', q: { text: 'Pe ce rând și pe ce loc stă Dan?', var: ['rândul trei, locul doi', 'rândul doi, locul trei', 'rândul doi, locul doi'], corect: 'rândul trei, locul doi', bine: 'Corect! Dan stă pe rândul trei de la scenă, pe locul doi de la stânga.', rau: 'Numărăm rândurile de la scenă: Dan e pe rândul trei. Apoi locurile de la stânga: stă pe locul doi.' } },
  { c: 'B', poza: 'arata', t: 'La final, un mesaj secret! Fiecare literă are locul ei în tabel. Citim literele de la locurile scrise în dreapta și aflăm cuvântul.', s: { obiecte: [tabel(), ...litere(), ...COD(false)] } },
  { c: 'B', q: { text: 'Ce cuvânt se ascunde?', var: ['mare', 'rame', 'mere'], corect: 'mare', bine: 'Bravo! Literele sunt M, A, R, E: cuvântul este mare.', rau: 'Rândul trei, coloana trei: M. Rândul unu, coloana doi: A. Rândul doi, coloana trei: R. Rândul doi, coloana unu: E. Cuvântul este mare.' }, s: { obiecte: [tabel(), ...litere(['3_3', '1_2', '2_3', '2_1']), ...COD(true)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi rândul, numărat de sus, apoi coloana, numărată de la stânga. Și pot folosi repere: deasupra, dedesubt, la stânga, la dreapta, între.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum găsim un loc într-un tabel.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Unde se află?', randuri: ['Rândurile sunt orizontale, numărate de sus în jos.', 'Coloanele sunt verticale, numărate de la stânga la dreapta.', 'Spunem întâi rândul, apoi coloana.', 'Căsuțe în tabel: rânduri ori coloane, 4 × 5 = 20.', 'Repere: deasupra, dedesubt, la stânga, la dreapta, între.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Rândurile sunt orizontale, numărate de sus. Coloanele sunt verticale, numărate de la stânga. Spunem întâi rândul, apoi coloana.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Rândurile unui tabel sunt…', 'Cum sunt rândurile unui tabel?', 'orizontale', ['verticale', 'oblice']),
    b('Coloanele le numărăm…', 'Cum numărăm coloanele unui tabel?', 'de la stânga la dreapta', ['de sus în jos', 'de la dreapta la stânga']),
    b('Ce spunem întâi: rândul sau coloana?', null, 'rândul', ['coloana']),
    // mediu
    e('Un tabel are 3 rânduri și 6 coloane. Câte căsuțe are?', 'Un tabel are trei rânduri și șase coloane. Câte căsuțe are?', 18, [9, 36], 'Fiecare rând are câte o căsuță pe fiecare coloană. Înmulțim rândurile cu coloanele.'),
    e('Ești pe rândul 3, coloana 2. Urci 2 căsuțe. Unde ajungi?', 'Ești pe rândul trei, coloana doi. Urci două căsuțe. Unde ajungi?', 'rândul unu, coloana doi', ['rândul cinci, coloana doi', 'rândul trei, coloana patru'], 'Când urci, rămâi pe aceeași coloană, iar numărul rândului scade.'),
    e('🎟️ Pe bilet: rândul 6, locul 9. Ce număr arată locul?', 'Pe bilet scrie: rândul șase, locul nouă. Ce număr arată locul?', 9, [6, 15], 'Pe bilet, întâi este rândul, apoi locul.'),
    // de gândire
    e('Robotul e pe rândul 2, coloana 1. Merge 3 la dreapta și 2 în jos. Unde ajunge?', 'Robotul este pe rândul doi, coloana unu. Merge trei căsuțe la dreapta și două în jos. Unde ajunge?', 'rândul patru, coloana patru', ['rândul cinci, coloana trei', 'rândul patru, coloana trei'], 'La dreapta crește numărul coloanei. În jos crește numărul rândului.'),
    e('Mingea e pe rândul 2, coloana 3. Unde e căsuța de pe rândul 1, coloana 3, față de minge?', 'Mingea este pe rândul doi, coloana trei. Unde se află căsuța de pe rândul unu, coloana trei, față de minge?', 'deasupra mingii', ['dedesubtul mingii', 'la stânga mingii'], 'Rândul unu este mai sus decât rândul doi, pe aceeași coloană.'),
  ];
}
