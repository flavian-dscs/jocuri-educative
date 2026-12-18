// Matematică, clasa a III-a (varianta Completă): Ora și citirea ceasului – părțile ceasului (cadranul, orarul,
// minutarul, secundarul), minutele din cinci în cinci și la minut, ora scrisă cu două puncte, „și un sfert”,
// „și jumătate”, „fără un sfert”, „fără zece”, ziua de 24 de ore pe ceasul digital (miezul nopții, prânzul, scădem 12),
// durata unei activități în doi pași, prin ora fixă; capcanele (orarul aproape de cifra următoare, cifra minutarului
// nu e numărul de minute, o oră are 60 de minute, nu 100), alegerea unității potrivite (secundă, minut, oră) și
// aplicații (mersul trenului, întârzierea). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-ceasul-complet', baza: 'cl3-ceasul', titlu: 'Citim ceasul la minut', icon: '🕰️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-ceasul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// ceasul cu cele 60 de liniuțe ale minutelor: orarul roșu, minutarul albastru, iar cu `sec`, secundarul verde
const ceas = (ora, min = 0, sec = null) => {
  const R = Math.PI / 180, P = (r, u) => [(120 + r * Math.sin(u)).toFixed(1), (120 - r * Math.cos(u)).toFixed(1)];
  const a = ((ora % 12) + min / 60) * 30 * R, b = min * 6 * R;
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><circle cx="120" cy="120" r="98" fill="#fff" stroke="#f59e0b" stroke-width="8"/>';
  for (let i = 0; i < 60; i++) { const [x1, y1] = P(i % 5 ? 87 : 81, i * 6 * R), [x2, y2] = P(93, i * 6 * R); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${i % 5 ? '#94a3b8' : '#334155'}" stroke-width="${i % 5 ? 1.5 : 3}"/>`; }
  for (let i = 1; i <= 12; i++) { const [x, y] = P(66, i * 30 * R); s += `<text x="${x}" y="${(+y + 7).toFixed(1)}" font-size="20" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${i}</text>`; }
  const [mx, my] = P(80, b), [hx, hy] = P(48, a);
  s += `<line x1="120" y1="120" x2="${mx}" y2="${my}" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/><line x1="120" y1="120" x2="${hx}" y2="${hy}" stroke="#dc2626" stroke-width="9" stroke-linecap="round"/>`;
  if (sec !== null) { const [sx, sy] = P(88, sec * 6 * R); s += `<line x1="120" y1="120" x2="${sx}" y2="${sy}" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round"/>`; }
  s += '<circle cx="120" cy="120" r="7" fill="#1e293b"/></svg>';
  return `data:image/svg+xml,${encodeURIComponent(s)}`;
};
const C = (ora, min, x = 312, k = 'ceas', m = 260, sec = null) => ({ k, img: ceas(ora, min, sec), x, y: 165, m, h: m });
const digital = (w, x = 312, y = 170, k = 'dig', m = 64) => ({ k, w, box: true, bg: '#0f172a', c: '#4ade80', m, x, y });
const et = (k, w, x, y, bg = '#fde68a', m = 26) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg despre ceas: cum se numesc părțile lui, cum îl citim la minut, cum socotim cât durează o activitate și ce unitate de timp alegem.' },
  { c: 'C', poza: 'gandeste', t: 'Știu să citesc ora fixă și jumătatea. Dar când limbile stau oriunde, mă încurc.', s: { obiecte: [C(10, 37)] } },
  { c: 'B', poza: 'arata', t: 'Atunci pornim de la părțile ceasului. Fața lui, cu cifrele de la unu la doisprezece, se numește cadran. Limba mică arată ora și se numește orar. Limba mare arată minutele și se numește minutar.', s: { obiecte: [C(10, 37, 230), et('e1', 'cadranul', 500, 100, '#fde68a', 24), et('e2', 'orarul: ora', 500, 165, '#fecaca', 24), et('e3', 'minutarul: minutele', 500, 230, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'Unele ceasuri au și o limbă subțire, care se mișcă repede: secundarul. El face un tur complet într-un minut, adică în șaizeci de secunde.', s: { obiecte: [C(10, 37, 230, 'ceas', 260, 12), et('e1', 'cadranul', 500, 100, '#fde68a', 24), et('e2', 'orarul: ora', 500, 165, '#fecaca', 24), et('e3', 'minutarul: minutele', 500, 230, '#bfdbfe', 24), et('e4', 'secundarul: secundele', 500, 295, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Ce arată minutarul, adică limba mare?', var: ['minutele', 'ora', 'secundele'], corect: 'minutele', bine: 'Corect! Minutarul arată minutele, orarul arată ora, iar secundarul, secundele.', rau: 'Numele ne ajută: minutarul arată minutele. Ora o arată orarul, limba mică.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Între două cifre de pe cadran sunt cinci liniuțe mici, adică cinci minute. Când minutarul arată spre unu, au trecut cinci minute. Spre doi, zece minute. Spre trei, cincisprezece. Numărăm din cinci în cinci.', s: { obiecte: [C(9, 15, 200, 'ceas', 250)], creta: ['spre 1: 5 minute', 'spre 2: 10 minute', 'spre 3: 15 minute', 'spre 6: 30 de minute', 'spre 12: ora fixă'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Ca să citim la minut, numărăm din cinci în cinci până la ultima cifră depășită, apoi adăugăm liniuțele mici. Aici minutarul a trecut de șapte, adică de treizeci și cinci, plus două liniuțe: treizeci și șapte de minute.', s: { obiecte: [C(10, 37, 230), et('e1', '35 + 2 = 37 min', 490, 165, '#bfdbfe', 24)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Orarul a trecut de zece, dar n-a ajuns la unsprezece. Deci ora este zece. Ceasul arată zece și treizeci și șapte de minute. Scriem ora, două puncte, apoi minutele.', s: { obiecte: [C(10, 37, 230), et('e1', '10:37', 490, 165, '#fde68a', 44)] } },
  { c: 'B', q: { text: 'Cât arată ceasul?', var: ['5 și 14', '3 și 25', '5 și 11'], corect: '5 și 14', bine: 'Bravo! Orarul a trecut de cinci. Minutarul a trecut de doi, adică de zece minute, plus patru liniuțe: paisprezece.', rau: 'Orarul, limba mică, a trecut de cinci: ora cinci. Minutarul a trecut de doi, adică de zece minute, și mai are patru liniuțe: paisprezece.' }, s: { obiecte: [C(5, 14)] } },
  { c: 'B', poza: 'arata', t: 'Minutele le putem spune și altfel. Cincisprezece minute sunt un sfert de oră, iar treizeci de minute, o jumătate de oră. La opt și patruzeci și cinci mai e un sfert până la nouă, așa că spunem: nouă fără un sfert.', s: { obiecte: [C(8, 45, 230), et('e1', 'nouă fără un sfert', 490, 165, '#fde68a', 22)] } },
  { c: 'B', poza: 'arata', t: 'La fel, la opt și cincizeci spunem nouă fără zece, pentru că mai sunt zece minute până la ora nouă. Iar opt și cincisprezece este opt și un sfert.', s: { obiecte: [], creta: ['8:15 = opt și un sfert', '8:30 = opt și jumătate', '8:45 = nouă fără un sfert', '8:50 = nouă fără zece'], cretaY: 110 } },
  { c: 'B', q: { text: 'Ceasul arată 6:45. Cum mai spunem?', rostit: 'Ceasul arată șase și patruzeci și cinci de minute. Cum mai spunem?', var: ['șapte fără un sfert', 'șase și un sfert', 'șase fără un sfert'], corect: 'șapte fără un sfert', bine: 'Corect! Mai sunt cincisprezece minute, un sfert de oră, până la ora șapte.', rau: 'De la patruzeci și cinci la șaizeci mai sunt cincisprezece minute, un sfert de oră. Urmează ora șapte, deci spunem șapte fără un sfert.' }, s: { obiecte: [C(6, 45)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'O zi are douăzeci și patru de ore, iar orarul face două ture pe cadran. Ceasul digital numără mai departe după prânz: treisprezece, paisprezece și tot așa. Ca să aflăm ora de pe cadran, scădem doisprezece.', s: { obiecte: [digital('08:00', 170, 120, 'd1', 48), digital('20:00', 454, 120, 'd2', 48), et('e1', 'dimineața', 170, 200, '#bfdbfe', 22), et('e2', 'seara: 20 − 12 = 8', 454, 200, '#bfdbfe', 22)] } },
  { c: 'B', poza: 'arata', t: 'Prânzul este ora doisprezece. La miezul nopții, ceasul digital arată zero ore și zero minute, iar ziua o ia de la capăt.', s: { obiecte: [digital('12:00', 170, 140, 'd1', 48), digital('00:00', 454, 140, 'd2', 48), et('e1', 'prânzul', 170, 220, '#fde68a', 22), et('e2', 'miezul nopții', 454, 220, '#fde68a', 22)] } },
  { c: 'B', q: { text: 'Ceasul digital arată 19:25. Ce arată ceasul cu limbi?', rostit: 'Ceasul digital arată nouăsprezece și douăzeci și cinci de minute. Ce arată ceasul cu limbi?', var: ['7 și 25', '9 și 25', '19 și 25'], corect: '7 și 25', bine: 'Bravo! Nouăsprezece minus doisprezece egal șapte: șapte și douăzeci și cinci, seara.', rau: 'Cadranul are doar douăsprezece ore, deci scădem: nouăsprezece minus doisprezece egal șapte. Minutele rămân aceleași: douăzeci și cinci.' }, s: { obiecte: [digital('19:25')] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum citești tu, iar eu te ajut. Uite ceasul. Ce oră este?', s: { obiecte: [C(3, 58)] } },
  { c: 'C', poza: 'gandeste', t: 'Orarul e aproape de patru, deci e ora patru. Minutarul a trecut de unsprezece cu trei liniuțe: cincizeci și opt de minute. Patru și cincizeci și opt!' },
  { c: 'B', poza: 'arata', t: 'Minutele sunt bune, dar atenție la orar! E foarte aproape de patru, însă încă nu a ajuns. La patru și cincizeci și opt, orarul ar fi aproape de cinci. Ceasul arată trei și cincizeci și opt, adică patru fără două minute.', s: { obiecte: [C(3, 58, 230), et('e1', '3:58', 490, 165, '#fde68a', 44)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Orarul arată ultima cifră pe care a depășit-o, nu cifra de care e mai aproape.' },
  { c: 'B', poza: 'arata', t: 'Acum calculăm o durată. Ana începe temele la cinci și douăzeci și termină la șase și cinci. Mergem în doi pași, prin ora fixă: până la ora șase, apoi după ea.', s: { obiecte: [C(5, 20, 170, 'c1', 210), C(6, 5, 454, 'c2', 210)], creta: ['5:20 → 6:00 = 40 min', '6:00 → 6:05 = 5 min'], cretaY: 300 } },
  { c: 'B', q: { text: 'Câte minute au durat temele Anei?', var: [45, 85, 15], corect: 45, bine: 'Corect! Patruzeci de minute până la ora șase, plus încă cinci: patruzeci și cinci de minute.', rau: 'Patruzeci de minute până la ora șase, plus încă cinci minute după ea: patruzeci și cinci. Nu scădem ca la numerele obișnuite, pentru că o oră are șaizeci de minute, nu o sută.' }, s: { creta: ['5:20 → 6:00 = 40 min', '6:00 → 6:05 = 5 min', '40 + 5 = ?'], cretaY: 290 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: minutarul arată spre o cifră, dar noi citim minute. Când minutarul e pe patru, nu au trecut patru minute, ci douăzeci. Înmulțim cifra cu cinci.', s: { obiecte: [C(1, 20, 200, 'ceas', 250)], creta: ['spre 4: 4 × 5 = 20 min', 'spre 9: 9 × 5 = 45 min'], cretaY: 140 } },
  { c: 'B', q: { text: 'Minutarul arată spre cifra 8. Câte minute au trecut de la ora fixă?', rostit: 'Minutarul arată exact spre cifra opt. Câte minute au trecut de la ora fixă?', var: [40, 8, 35], corect: 40, bine: 'Bravo! Opt ori cinci egal patruzeci de minute.', rau: 'Fiecare cifră înseamnă cinci minute. Opt ori cinci egal patruzeci de minute.' }, s: { obiecte: [C(2, 40)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: o oră are șaizeci de minute, nu o sută. Șapte și cincizeci, plus douăzeci de minute, nu fac șapte și șaptezeci! Zece minute ne duc la ora opt, iar încă zece, la opt și zece.', s: { obiecte: [], creta: ['greșit: 7:50 + 20 min = 7:70', 'corect: 7:50 → 8:00 → 8:10'], cretaY: 150 } },
  { c: 'B', q: { text: 'Este 9:45. Cât va arăta ceasul peste 30 de minute?', rostit: 'Este nouă și patruzeci și cinci. Cât va arăta ceasul peste treizeci de minute?', var: ['10 și 15', '9 și 75', '10 și 45'], corect: '10 și 15', bine: 'Corect! Cincisprezece minute până la ora zece, apoi încă cincisprezece: zece și cincisprezece.', rau: 'Mergem prin ora fixă: cincisprezece minute până la zece, apoi încă cincisprezece. Ceasul arată zece și cincisprezece.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: alegem unitatea potrivită. Pentru lucruri foarte scurte, ca o clipire, folosim secunde. Pentru activități scurte, ca spălatul pe dinți, minute. Pentru activități lungi, ca un film sau ziua de școală, ore.', s: { obiecte: [{ k: 'u1', e: '👁️', m: 80, x: 130, y: 150, l: 'clipitul: secunde' }, { k: 'u2', e: '🪥', m: 80, x: 312, y: 150, l: 'dinții: minute' }, { k: 'u3', e: '🎬', m: 80, x: 494, y: 150, l: 'filmul: ore' }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum un program adevărat. Trenul spre bunici pleacă la ora zece și cincisprezece și ajunge la ora treisprezece și cincisprezece.', s: { obiecte: [{ k: 'tren', e: '🚆', m: 90, x: 312, y: 90 }, et('e1', 'pleacă: 10:15', 312, 190, '#bbf7d0', 26), et('e2', 'sosește: 13:15', 312, 250, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Cât durează călătoria?', var: ['trei ore', 'două ore', 'patru ore'], corect: 'trei ore', bine: 'Bravo! Minutele sunt aceleași, cincisprezece, iar de la zece la treisprezece sunt trei ore.', rau: 'Minutele sunt aceleași la plecare și la sosire. De la ora zece la ora treisprezece trec trei ore.' } },
  { c: 'B', q: { text: 'Trenul are 20 de minute întârziere. La ce oră ajunge?', rostit: 'Trenul are douăzeci de minute întârziere. La ce oră ajunge?', var: ['13 și 35', '13 și 20', '14 și 15'], corect: '13 și 35', bine: 'Corect! Cincisprezece plus douăzeci egal treizeci și cinci: treisprezece și treizeci și cinci.', rau: 'Adunăm cele douăzeci de minute la ora de sosire: treisprezece și cincisprezece devine treisprezece și treizeci și cinci.' } },
  { c: 'C', poza: 'bucuros', t: 'Cu ceasul și puțin calcul, îmi pot face programul zilei: când încep, cât durează și când termin!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum citim ceasul și cum socotim timpul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ceasul', randuri: ['Orarul arată ora. Minutarul arată minutele.', 'O oră are 60 de minute. Un minut are 60 de secunde.', 'O zi are 24 de ore. După prânz, scădem 12 pentru cadran.', 'Durata: mergem în doi pași, prin ora fixă.', 'Alegem secunde, minute sau ore, după cât durează.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O oră are șaizeci de minute. Mergi în doi pași, prin ora fixă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește limba mică a ceasului?', null, 'orarul', ['minutarul', 'secundarul'], 'Limba mică arată ora.'),
    b('Câte minute are o oră?', null, 60, [100, 24], 'Minutarul face un tur complet, cu toate liniuțele.'),
    b('Minutarul arată spre cifra 6. Câte minute au trecut?', 'Minutarul arată spre cifra șase. Câte minute au trecut de la ora fixă?', 30, [6, 60], 'Fiecare cifră de pe cadran înseamnă cinci minute.'),
    // mediu
    e('Ceasul digital arată 22:10. Ce arată ceasul cu limbi?', 'Ceasul digital arată douăzeci și două și zece minute. Ce arată ceasul cu limbi?', '10 și 10', ['2 și 10', '12 și 10'], 'După prânz, scazi doisprezece din oră. Minutele rămân la fel.'),
    e('Cum mai spunem ora 4:45?', 'Cum mai spunem ora patru și patruzeci și cinci?', 'cinci fără un sfert', ['patru și un sfert', 'patru fără un sfert'], 'Câte minute mai sunt până la ora următoare?'),
    e('În ce unitate măsurăm cât durează o clipire?', null, 'secunde', ['minute', 'ore'], 'O clipire trece foarte, foarte repede.'),
    // de gândire
    e('Filmul începe la 18:40 și durează 50 de minute. La ce oră se termină?', 'Filmul începe la optsprezece și patruzeci și durează cincizeci de minute. La ce oră se termină?', '19 și 30', ['18 și 90', '19 și 10']),
    e('Antrenamentul ține de la 16:35 la 17:20. Câte minute durează?', 'Antrenamentul ține de la șaisprezece și treizeci și cinci până la șaptesprezece și douăzeci. Câte minute durează?', 45, [85, 55]),
  ];
}
