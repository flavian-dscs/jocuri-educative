// Științe ale naturii, clasa a III-a (varianta Completă): Omul – activitate și odihnă: activitatea fizică și cea
// intelectuală; oboseala fizică și cea mintală; odihna pasivă (somnul) și odihna activă (schimbarea activității);
// ce se întâmplă în somn; câte ore dormim la fiecare vârstă; ceasul din corp și lumina ecranelor; exersăm: calculăm
// orele de somn, alegem odihna potrivită, poziția corectă la învățat; capcanele (ecranul nu e odihnă, învățatul fără
// pauză, somnul recuperat la sfârșit de săptămână); aplicăm: verificăm și reparăm programul zilei lui Dan, o oră de
// mișcare pe zi. Profesor: Labo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-activitate-odihna-complet', baza: 'cl3-activitate-odihna', titlu: 'Activitate și odihnă: somnul și programul zilei', icon: '😴', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-activitate-odihna'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['s1', '📚', 'învățăm'], ['s2', '⚽', 'ne mișcăm'], ['s3', '🛌', 'ne odihnim']], 150, { m: 96 });
const TIPURI = [
  et('h1', 'activitate FIZICĂ', 160, 60, '#bbf7d0', 20), et('h2', 'activitate INTELECTUALĂ', 464, 60, '#bfdbfe', 20),
  et('f1', '🏃 alergăm, înotăm', 160, 135, '#f8fafc'), et('f2', '💃 dansăm', 160, 200, '#f8fafc'), et('f3', '🧹 facem curat', 160, 265, '#f8fafc'),
  et('i1', '📖 citim, scriem', 464, 135, '#f8fafc'), et('i2', '🧮 rezolvăm probleme', 464, 200, '#f8fafc'), et('i3', '🎨 desenăm', 464, 265, '#f8fafc'),
  et('lu', 'lucrează mai ales mușchii', 160, 345, '#bbf7d0', 20), et('lm', 'lucrează mai ales mintea', 464, 345, '#bfdbfe', 20),
];
const OBOSEALA = [
  et('h1', 'oboseala FIZICĂ', 160, 60, '#fecdd3', 24), et('h2', 'oboseala MINTALĂ', 464, 60, '#fecdd3', 24),
  et('f1', 'picioare grele', 160, 140, '#f8fafc'), et('f2', 'mușchi care dor', 160, 210, '#f8fafc'), et('f3', 'respirăm repede', 160, 280, '#f8fafc'),
  et('i1', 'căscăm des', 464, 140, '#f8fafc'), et('i2', 'ne distragem ușor', 464, 210, '#f8fafc'), et('i3', 'greșim lucruri simple', 464, 280, '#f8fafc'),
  et('sm', 'Oboseala este un semnal: corpul cere odihnă.', 312, 360, '#fde68a', 20),
];
const ODIHNA = [
  et('h1', 'odihnă PASIVĂ', 160, 70, '#bfdbfe', 26), et('h2', 'odihnă ACTIVĂ', 464, 70, '#bbf7d0', 26),
  ob('p1', '🛌', 'somnul', 110, 190, 76), ob('p2', '🪑', 'stăm liniștiți', 220, 190, 76),
  ob('a1', '🔄', 'schimbăm activitatea', 464, 190, 76),
  et('dp', 'corpul stă', 160, 320, '#f8fafc'), et('da', 'corpul face altceva', 464, 320, '#f8fafc'),
];
const SOMN = [
  ob('dz', '🛌', '', 312, 80, 100),
  ...coloanaCuv([['s1', '📏 corpul crește'], ['s2', '💪 mușchii se refac'], ['s3', '🛡️ corpul se apără mai bine de boli'], ['s4', '🧠 creierul ordonează ce am învățat']], 170, { m: 22, bg: '#bbf7d0' }, 58),
];
const ORE = [
  et('h1', 'Vârsta', 180, 60, '#bfdbfe', 24), et('h2', 'Ore de somn', 444, 60, '#bfdbfe', 24),
  et('a1', '👶 bebeluș', 180, 130, '#f8fafc'), et('a2', 'peste 12 ore', 444, 130, '#f8fafc'),
  et('b1', '🧒 6–12 ani', 180, 200, '#bbf7d0'), et('b2', '9–12 ore', 444, 200, '#bbf7d0'),
  et('c1', '🧑 adolescent', 180, 270, '#f8fafc'), et('c2', '8–10 ore', 444, 270, '#f8fafc'),
  et('d1', '🧔 adult', 180, 340, '#f8fafc'), et('d2', '7–9 ore', 444, 340, '#f8fafc'),
];
const CEAS = [
  ob('c1', '🌅', 'lumina dimineții: ne trezim', 150, 120, 90), ob('c2', '🌙', 'întunericul serii: ne e somn', 474, 120, 90),
  ob('c3', '📱', '', 312, 280, 70), et('c4', 'lumina ecranului păcălește ceasul din corp', 312, 360, '#fecdd3', 20),
];
const CALC = [ob('lu', '🌙', 'culcare 21:30', 160, 90, 80), ob('so', '⏰', 'trezire 7:00', 464, 90, 80)];
const CALC_REZ = { obiecte: CALC, creta: ['21:30 → 24:00: 2 ore și 30 de minute', '24:00 → 7:00: 7 ore', 'total: 9 ore și 30 de minute'], cretaY: 200 };
const SCHIMB = [
  et('a1', '📖 am citit mult', 160, 100, '#bfdbfe', 24), { k: 's1', w: '➜', x: 312, y: 100, m: 44, c: '#16a34a' }, et('a2', '🤸 puțină mișcare', 470, 100, '#bbf7d0', 24),
  et('b1', '⚽ am alergat mult', 160, 240, '#bbf7d0', 24), { k: 's2', w: '➜', x: 312, y: 240, m: 44, c: '#16a34a' }, et('b2', '🧩 un puzzle liniștit', 470, 240, '#bfdbfe', 24),
];
const POZITIE = coloanaCuv([['p1', '🪑 spatele drept, tălpile pe podea'], ['p2', '💡 lumina din stânga, dacă scrii cu dreapta'], ['p3', '📖 cartea la cam 30 cm de ochi'], ['p4', '⏱️ o pauză scurtă la o jumătate de oră']], 80, { m: 22, bg: '#f8fafc' }, 76);
const ECRAN = [ob('e1', '📺', 'ochii lucrează', 160, 120, 90), ob('e2', '🧠', 'mintea lucrează', 464, 120, 90), et('e3', 'Ecranul nu este odihnă.', 312, 250, '#fecdd3', 26), et('e4', 'la 20 de minute: privim departe 20 de secunde', 312, 340, '#bbf7d0', 20)];
const ORAR = [ob('o1', '🗓️', '', 312, 80, 90), et('o2', 'luni–duminică: culcare și trezire cam la aceeași oră', 312, 200, '#bbf7d0', 20), et('o3', 'somn până la prânz: ceasul din corp se dă peste cap', 312, 290, '#fecdd3', 20)];
const rd = (k, ora, ce, i, bg = '#ffffff') => [et(`${k}o`, ora, 110, 40 + i * 54, '#fde68a', 20), et(`${k}c`, ce, 380, 40 + i * 54, bg, 20)];
const DAN = [
  ...rd('p1', '7:00', 'trezirea, micul dejun', 0),
  ...rd('p2', '8:00', 'școala', 1),
  ...rd('p3', '13:00', 'prânzul', 2),
  ...rd('p4', '14:00', 'teme 3 ore, fără pauză', 3),
  ...rd('p5', '17:00', 'tabletă până la cină', 4),
  ...rd('p6', '20:00', 'cina', 5),
  ...rd('p7', '23:00', 'somnul', 6),
];
const DAN_BUN = [
  ...rd('p1', '7:00', 'trezirea, micul dejun', 0),
  ...rd('p2', '8:00', 'școala', 1),
  ...rd('p3', '13:00', 'prânzul și puțină odihnă', 2),
  ...rd('p4', '14:30', 'teme, cu pauze scurte', 3, '#bbf7d0'),
  ...rd('p5', '17:00', 'o oră de joacă afară', 4, '#bbf7d0'),
  ...rd('p6', '19:00', 'cina, timp cu familia', 5),
  ...rd('p7', '21:00', 'somnul', 6, '#bbf7d0'),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Toată ziua corpul tău lucrează: învață, se joacă, aleargă. Azi aflăm pe larg cum obosește, cum se odihnește și cum ne facem un program al zilei sănătos.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că odihna înseamnă doar să dormi. Mai sunt și alte feluri de odihnă?' },
  { c: 'B', poza: 'arata', t: 'Da, mai sunt. Dar mai întâi să vedem ce face corpul peste zi. Orice lucru pe care îl facem, de la citit la alergat, se numește activitate.', s: { obiecte: START } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Activitatea fizică folosește mai ales mușchii: alergăm, înotăm, dansăm, facem curat. Activitatea intelectuală folosește mai ales mintea: citim, scriem, rezolvăm probleme, desenăm.', s: { obiecte: TIPURI } },
  { c: 'B', q: { text: 'Rezolvi o problemă de matematică. Ce fel de activitate este?', var: ['intelectuală', 'fizică'], corect: 'intelectuală', bine: 'Bravo! La o problemă lucrează mai ales mintea, deci activitatea este intelectuală.', rau: 'La o problemă de matematică lucrează mai ales mintea. Este o activitate intelectuală.' }, s: { obiecte: TIPURI } },
  { c: 'B', poza: 'arata', t: 'După o vreme, orice activitate obosește. Oboseala fizică se simte în mușchi: picioarele sunt grele și ne dor. Oboseala mintală se simte altfel: căscăm, ne distragem ușor și greșim lucruri simple.', s: { obiecte: OBOSEALA } },
  { c: 'B', poza: 'arata', t: 'Oboseala nu este un lucru rău, ci un semnal al corpului. Odihna poate fi pasivă, când dormim sau stăm liniștiți. Poate fi și activă, când schimbăm activitatea.', s: { obiecte: ODIHNA } },
  { c: 'B', poza: 'arata', t: 'Cea mai importantă odihnă pasivă este somnul. În somn corpul crește, mușchii se refac, iar corpul se apără mai bine de boli. Creierul pune în ordine ce am învățat, ca pe niște cărți așezate în raft.', s: { obiecte: SOMN } },
  { c: 'B', q: { text: 'Ce face creierul în timpul somnului?', var: ['ordonează ce am învățat', 'se oprește de tot', 'uită tot'], corect: 'ordonează ce am învățat', bine: 'Corect! Creierul nu se oprește în somn: pune în ordine lecțiile zilei, ca să le ținem minte.', rau: 'Creierul lucrează și în somn: așază în ordine ce am învățat peste zi. De aceea somnul ne ajută la școală.' }, s: { obiecte: SOMN } },
  { c: 'B', poza: 'arata', t: 'Câte ore dormim depinde de vârstă. Un bebeluș doarme peste douăsprezece ore pe zi, iar un adult cam opt ore. Copiii de vârsta ta au nevoie de nouă până la douăsprezece ore în fiecare noapte.', s: { obiecte: ORE } },
  { c: 'B', poza: 'arata', t: 'În corp avem un fel de ceas, care ne spune când să fim treji și când să dormim. Lumina dimineții ne trezește, iar întunericul serii ne aduce somnul. Lumina puternică a ecranelor îl păcălește: creierul crede că e încă zi.', s: { obiecte: CEAS } },
  { c: 'B', q: { text: 'De ce adormim greu după ce stăm seara pe tabletă?', var: ['lumina păcălește creierul', 'tableta e grea', 'ne este foame'], corect: 'lumina păcălește creierul', bine: 'Bravo! Lumina ecranului îi spune creierului că e zi, așa că somnul vine mai târziu.', rau: 'Lumina puternică a ecranului păcălește ceasul din corp: creierul crede că e încă zi. De aceea lăsăm ecranele cu o oră înainte de culcare.' }, s: { obiecte: CEAS } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum calculăm împreună. Ana se culcă la nouă și jumătate seara și se trezește la șapte dimineața. Câte ore doarme? Numără întâi până la miezul nopții, apoi de la miezul nopții până dimineața.', s: { obiecte: CALC } },
  { c: 'C', poza: 'gandeste', t: 'Până la miezul nopții sunt două ore și jumătate. Apoi încă șapte ore, până la trezire. În total, nouă ore și jumătate.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ana doarme nouă ore și jumătate, deci doarme destul. Uite calculul tău scris pe tablă.', s: CALC_REZ },
  { c: 'B', q: { text: 'Matei se culcă la ora 23 și se trezește la ora 7. Doarme destul?', rostit: 'Matei se culcă la unsprezece seara și se trezește la șapte dimineața. Doarme destul?', var: ['nu, doar opt ore', 'da, zece ore'], corect: 'nu, doar opt ore', bine: 'Bravo! De la unsprezece seara la șapte dimineața sunt doar opt ore. Lui Matei îi trebuie cel puțin nouă.', rau: 'Numărăm: o oră până la miezul nopții, apoi șapte ore. Sunt doar opt ore, prea puțin pentru un copil.' } },
  { c: 'B', poza: 'arata', t: 'Exersăm și odihna activă. Dacă ai citit mult, ai obosit mintea, deci faci puțină mișcare. Dacă ai alergat mult, ai obosit mușchii, deci alegi ceva liniștit, cum ar fi un puzzle.', s: { obiecte: SCHIMB, creta: [] } },
  { c: 'B', q: { text: 'După antrenamentul de fotbal, ce odihnă activă e potrivită?', var: ['citești liniștit', 'alergi încă o oră', 'sari coarda'], corect: 'citești liniștit', bine: 'Corect! După fotbal au obosit mușchii. O activitate liniștită îi lasă să se refacă.', rau: 'Alergatul și săritul obosesc tot mușchii. După fotbal, odihna activă potrivită este o activitate liniștită, cum e cititul.' }, s: { obiecte: SCHIMB, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când înveți, poziția contează. Stai cu spatele drept și cu tălpile pe podea. Dacă scrii cu mâna dreaptă, lumina vine din stânga, ca să nu-ți faci umbră pe caiet. Cartea stă la cam treizeci de centimetri de ochi.', s: { obiecte: POZITIE } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: mulți cred că statul la televizor sau pe tabletă este odihnă. Dar la ecran ochii și mintea lucrează tot timpul. Dacă stai totuși la ecran, la fiecare douăzeci de minute privește ceva departe, cam douăzeci de secunde.', s: { obiecte: ECRAN } },
  { c: 'B', q: { text: 'Ce te odihnește mai bine după teme?', var: ['o plimbare afară', 'un joc pe tabletă'], corect: 'o plimbare afară', bine: 'Bravo! Plimbarea schimbă activitatea și odihnește mintea, iar aerul curat îți face bine.', rau: 'La tabletă ochii și mintea lucrează mai departe. O plimbare afară este adevărata odihnă activă.' }, s: { obiecte: ECRAN } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cine învață ore întregi fără pauză nu învață mai mult. Mintea obosită reține greu și face greșeli. Cu pauze scurte, înveți mai bine în același timp.', s: { obiecte: [ob('ca', '📚', '', 312, 110, 100), et('c1', '3 ore fără pauză: greșeli și oboseală', 312, 240, '#fecdd3', 22), et('c2', 'pauze scurte: mintea rămâne limpede', 312, 320, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: somnul pierdut nu se recuperează dormind până la prânz duminică. Așa se dă peste cap ceasul din corp, iar luni dimineața te trezești greu. Te culci și te trezești cam la aceleași ore în fiecare zi.', s: { obiecte: ORAR } },
  { c: 'B', q: { text: 'Care obicei ajută ceasul din corp?', var: ['aceleași ore de somn', 'somn până la prânz', 'culcare la miezul nopții'], corect: 'aceleași ore de somn', bine: 'Corect! Când ne culcăm și ne trezim mereu cam la aceleași ore, corpul se obișnuiește și adormim ușor.', rau: 'Somnul până la prânz și culcarea târzie încurcă ceasul din corp. Îl ajută orele de somn mereu aceleași.' }, s: { obiecte: ORAR } },
  { c: 'C', poza: 'gandeste', t: 'Atunci și în vacanță e bine să mă culc cam la aceeași oră. Altfel, prima zi de școală e grea.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Uite programul lui Dan într-o zi de școală. Hai să-l verificăm ca niște cercetători. Are destul somn, destulă mișcare și pauze?', s: { obiecte: DAN } },
  { c: 'C', poza: 'gandeste', t: 'Dan doarme doar opt ore, de la unsprezece la șapte. Face teme trei ore fără pauză. Și nu iese deloc afară!', s: { obiecte: cu(DAN, ['p4c', 'p5c', 'p7c'], { bg: '#fecdd3' }) } },
  { c: 'B', poza: 'bucuros', t: 'Ai găsit toate problemele! Îl reparăm: teme cu pauze scurte, apoi joacă afară, iar la culcare, ora nouă. Medicii spun că un copil are nevoie de cel puțin o oră de mișcare pe zi.', s: { obiecte: DAN_BUN } },
  { c: 'B', q: { text: 'Câtă mișcare îi trebuie zilnic unui copil?', var: ['cel puțin o oră', 'zece minute', 'deloc'], corect: 'cel puțin o oră', bine: 'Bravo! Cel puțin o oră de mișcare pe zi întărește mușchii, inima și oasele.', rau: 'Un copil are nevoie de cel puțin o oră de mișcare în fiecare zi: joacă afară, sport, plimbare.' }, s: { obiecte: DAN_BUN } },
  { c: 'B', poza: 'arata', t: 'Un program bun alternează activitatea cu odihna. Are mese la ore regulate, timp pentru familie și pentru joacă. Fă-ți și tu unul și lipește-l pe ușa camerei!', s: { obiecte: cu(DAN_BUN, ['p3c', 'p6c'], { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat azi despre activitate și odihnă.', s: { obiecte: [], card: { titlu: '⭐ Activitate și odihnă', randuri: ['Activitatea poate fi fizică, cu mușchii, sau intelectuală, cu mintea.', 'Odihna pasivă: somnul. Odihna activă: schimbăm activitatea.', 'Copiii au nevoie de nouă până la douăsprezece ore de somn pe noapte.', 'Ne culcăm și ne trezim la aceleași ore, fără ecrane seara.', 'În fiecare zi: cel puțin o oră de mișcare și pauze când învățăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Somnul este odihna pasivă cea mai bună. Ziua ne odihnim schimbând activitatea și făcând pauze.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Alergatul este o activitate:', null, 'fizică', ['intelectuală'], 'La alergat lucrează mai ales mușchii, deci activitatea este fizică.'),
    b('Care este cea mai importantă odihnă pasivă?', null, 'somnul', ['jocul pe tabletă', 'temele']),
    b('De câte ore de somn are nevoie un copil de nouă ani?', null, 'nouă până la douăsprezece', ['patru sau cinci', 'cel mult șase'], 'Copiii de vârsta ta au nevoie de nouă până la douăsprezece ore de somn.'),
    // mediu
    e('Ai citit o oră. Ce odihnă activă alegi?', null, 'puțină mișcare', ['încă o carte', 'un joc pe tabletă'], 'După ce a lucrat mintea, mișcarea este odihna activă potrivită.'),
    e('De ce lăsăm ecranele cu o oră înainte de somn?', null, 'păcălesc ceasul corpului', ['se strică tableta', 'fac zgomot'], 'Lumina ecranelor îi spune creierului că e încă zi, așa că adormim greu.'),
    e('Scrii cu mâna dreaptă. De unde vine lumina?', null, 'din stânga', ['din dreapta', 'din spate'], 'Lumina din stânga nu face umbră peste mâna dreaptă care scrie.'),
    // de gândire
    e('Ioana se culcă la 21:00 și se trezește la 6:30. Câte ore doarme?', 'Ioana se culcă la nouă seara și se trezește la șase și jumătate dimineața. Câte ore doarme?', 'nouă ore și jumătate', ['opt ore', 'zece ore și jumătate'], 'Trei ore până la miezul nopții, apoi șase ore și jumătate. În total, nouă ore și jumătate.'),
    e('Victor doarme 12 ore sâmbăta și 7 ore în celelalte zile. Ce sfat îi dai?', 'Victor doarme douăsprezece ore sâmbăta și șapte ore în celelalte zile. Ce sfat îi dai?', 'aceleași ore zilnic', ['mai mult sâmbăta', 'mai puțin somn'], 'Somnul nu se recuperează la sfârșit de săptămână. Ne culcăm la aceleași ore în fiecare zi.'),
  ];
}
