// Opțional „Educație pentru prevenirea riscului rutier”, clasa a III-a: Pericole în autobuz, tramvai și metrou
// (în stație, în vehicul, la coborâre, lângă șinele de tramvai, pe peronul de metrou) și cum le evităm. Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-rutier-riscuri-transport-comun', titlu: 'Pericole în autobuz, tramvai și metrou', icon: '⚠️', clasa: 3, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-prevenirea-riscului-rutier-riscuri-transport-comun'] };
export const CAPITOLE = ['Pornim', 'În stație', 'În vehicul', 'La coborâre', 'Tramvai și metrou', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const ZEBRA = { k: 'zebra', box: true, w: '▮ ▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 520, y: 200, m: 36 };
const OPRIT = [{ k: 'bus', e: '🚌', x: 280, y: 160, m: 140 }, { k: 'copil', e: '🧒', x: 120, y: 260, m: 70 }, et('fata', '🚫 nu prin față', 280, 60, '#fecdd3'), et('spate', '🚫 nu prin spate', 280, 300, '#fecdd3'), ZEBRA];
const PERON = [{ k: 'metro', e: '🚇', x: 312, y: 80, m: 100 }, et('linie', '— — linia de siguranță — —', 312, 190, '#fde047', 24), { k: 'copil', e: '🧒', x: 312, y: 290, m: 80 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi aflăm ce pericole pot apărea când călătorim cu autobuzul, tramvaiul sau metroul și, mai ales, cum le ocolim.', s: { obiecte: [{ k: 'bus', e: '🚌', x: 160, y: 170, m: 100 }, { k: 'tram', e: '🚊', x: 312, y: 170, m: 100 }, { k: 'metro', e: '🚇', x: 464, y: 170, m: 100 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că în autobuz nu se poate întâmpla nimic. Stau și mă uit pe geam.' },
  { c: 'B', poza: 'arata', t: 'Călătoria este sigură când respectăm regulile. Dar un călător neatent se poate împiedica sau se poate dezechilibra. Un călător prevăzător știe unde trebuie să fie atent.', s: { obiecte: [et('prev', '🧠 călătorul prevăzător', 312, 120, '#bbf7d0', 28), et('stie', 'știe unde să fie atent', 312, 230, '#ffffff', 24)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'În stație, pericolul este marginea trotuarului. Cine se joacă sau se împinge poate ajunge pe carosabil, chiar când vine autobuzul. De aceea așteptăm departe de bordură.', s: { obiecte: [{ k: 'statie', e: '🚏', x: 140, y: 150, m: 100 }, { k: 'copil', e: '🧒', x: 300, y: 150, m: 80 }, et('bord', 'departe de bordură', 300, 270, '#bbf7d0'), { k: 'bus', e: '🚌', x: 500, y: 250, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Alt pericol este alergatul după autobuzul care pleacă. Poți aluneca sau poți ieși pe stradă fără să te uiți. Nu merită! Mai bine aștepți următorul autobuz.', s: { obiecte: [{ k: 'fuga', e: '🏃', x: 200, y: 170, m: 100, tai: true }, { k: 'bus', e: '🚌', x: 440, y: 170, m: 110 }] } },
  { c: 'B', q: { text: 'Autobuzul tău tocmai pleacă din stație. Ce faci?', var: ['aștept următorul autobuz', 'alerg după el', 'bat cu mâna în ușă'], corect: 'aștept următorul autobuz', bine: 'Bravo! Va veni un alt autobuz. Siguranța e mai importantă decât graba.', rau: 'Alergând după autobuz poți aluneca sau poți ieși pe stradă. Mai sigur este să aștepți următorul.' }, s: { obiecte: [{ k: 'statie', e: '🚏', x: 312, y: 170, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În vehicul, șoferul poate frâna brusc, ca să ocolească un pericol de pe drum. Cine nu se ține de nimic se poate dezechilibra. De aceea stăm pe scaun sau ne ținem bine de bară.', s: { obiecte: [{ k: 'bus', e: '🚌', x: 200, y: 170, m: 120 }, et('frana', 'frânare bruscă', 440, 120, '#fecdd3'), et('bara', '✊ mă țin de bară', 440, 230, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Ușile se închid automat. Dacă stai lângă ele sau te sprijini de ele, îți poți prinde mâna, haina sau ghiozdanul. Ne îndepărtăm de uși.', s: { obiecte: [{ k: 'usa', e: '🚪', x: 200, y: 170, m: 130 }, et('dep', 'departe de uși', 440, 170, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Nu scoatem mâna sau capul pe geam. Pe lângă vehicul trec alte mașini, iar pe marginea drumului sunt stâlpi și copaci.', s: { obiecte: [{ k: 'mana', e: '🖐️', x: 200, y: 170, m: 100, tai: true }, { k: 'geam', e: '🪟', x: 420, y: 170, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Când e aglomerat, stăm aproape de adultul cu care călătorim, ca să nu ne despărțim. Iar ghiozdanul îl ținem în față sau jos, lângă picioare.', s: { obiecte: [{ k: 'adult', e: '🧑', x: 250, y: 170, m: 120 }, { k: 'copil', e: '🧒', x: 370, y: 200, m: 90 }, { k: 'ghioz', e: '🎒', x: 470, y: 260, m: 60 }] } },
  { c: 'B', q: { text: 'De ce ne ținem de bară când stăm în picioare?', var: ['ca să nu ne dezechilibrăm la frânare', 'ca să ne jucăm', 'ca să deschidem ușa'], corect: 'ca să nu ne dezechilibrăm la frânare', bine: 'Corect! Bara ne ține în echilibru când vehiculul frânează.', rau: 'Bara nu este pentru joacă. Ne ținem de ea ca să nu ne dezechilibrăm dacă vehiculul frânează.' }, s: { obiecte: [] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și la coborâre? Pot să sar de pe treaptă, ca să ajung mai repede?' },
  { c: 'B', poza: 'arata', t: 'Nu. Coborâm doar după ce vehiculul s-a oprit de tot, pe trepte, ținându-ne de bară. Ne uităm și după bicicliști sau trotinete care pot trece pe lângă stație.', s: { obiecte: [{ k: 'trepte', e: '🪜', x: 180, y: 170, m: 100 }, et('oprit', 'cobor după oprire', 420, 110, '#bbf7d0'), et('bici', '🚲 mă uit în jur', 420, 230, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Cel mai mare pericol după coborâre este traversarea prin fața sau prin spatele autobuzului oprit. Autobuzul te ascunde: tu nu vezi mașinile, iar șoferii nu te văd pe tine.', s: { obiecte: OPRIT } },
  { c: 'B', poza: 'arata', t: 'De aceea așteptăm ca autobuzul să plece. Abia apoi mergem la cea mai apropiată trecere de pietoni și traversăm atenți.', s: { obiecte: [{ k: 'copil', e: '🧒', x: 300, y: 200, m: 80 }, { ...ZEBRA, x: 470 }, et('astept', 'aștept să plece', 312, 70, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Ai coborât din autobuz și vrei să traversezi. Ce faci?', var: ['aștept să plece și trec pe zebră', 'trec prin fața autobuzului', 'trec prin spatele autobuzului'], corect: 'aștept să plece și trec pe zebră', bine: 'Perfect! Așa te văd șoferii și îi vezi și tu pe ei.', rau: 'Autobuzul oprit te ascunde de mașini. Aștepți să plece și traversezi pe trecerea de pietoni.' }, s: { obiecte: OPRIT } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Tramvaiul merge pe șine și nu poate ocoli pe nimeni. Nici nu se poate opri pe loc. De aceea nu ne jucăm lângă șine și traversăm liniile doar pe trecerea de pietoni.', s: { obiecte: [{ k: 'tram', e: '🚊', x: 180, y: 170, m: 120 }, et('oc', 'nu poate ocoli', 430, 120, '#fecdd3'), et('op', 'nu oprește pe loc', 430, 230, '#fecdd3')] } },
  { c: 'B', poza: 'arata', t: 'La metrou, pe marginea peronului este o linie de siguranță. Stăm în spatele ei până când trenul oprește și ușile se deschid.', s: { obiecte: PERON } },
  { c: 'B', poza: 'arata', t: 'Pe scara rulantă stăm liniștiți, ne ținem de mâna curentă și nu ne jucăm. Ne uităm atent când urcăm pe ea și când coborâm de pe ea.', s: { obiecte: [et('scara', '↗ scara rulantă', 312, 110, '#bfdbfe', 28), et('mana', '✊ mă țin de mâna curentă', 312, 230, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Unde stai pe peron cât aștepți metroul?', var: ['în spatele liniei de siguranță', 'chiar pe marginea peronului', 'pe linia de siguranță'], corect: 'în spatele liniei de siguranță', bine: 'Bravo! Departe de margine ești în siguranță.', rau: 'Marginea peronului nu e un loc sigur. Așteptăm în spatele liniei de siguranță.' }, s: { obiecte: PERON } },
  { c: 'B', q: { text: 'De ce trebuie să fim foarte atenți lângă șinele de tramvai?', var: ['tramvaiul nu ne poate ocoli', 'tramvaiul merge încet', 'tramvaiul ne vede mereu'], corect: 'tramvaiul nu ne poate ocoli', bine: 'Corect! Tramvaiul merge doar pe șine și nu poate ocoli.', rau: 'Tramvaiul nu poate ieși de pe șine ca să ocolească pe cineva și nici nu oprește pe loc.' }, s: { obiecte: [{ k: 'tram', e: '🚊', x: 312, y: 170, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Activitate: împreună cu un adult, desenați o hartă a traseului tău cu autobuzul, tramvaiul sau metroul. Marcați cu roșu locurile unde trebuie să fii atent și scrieți lângă fiecare ce faci ca să fii în siguranță.', s: { obiecte: [{ k: 'harta', e: '🗺️', x: 200, y: 170, m: 110 }, { k: 'creion', e: '🖍️', x: 420, y: 170, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Pe harta mea marchez stația, ușile și trecerea de pietoni. Acum știu cum să fiu prevăzător!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ocolim pericolele!', s: { obiecte: [], card: { titlu: '⭐ Călătorul prevăzător', randuri: ['Aștept departe de bordură și nu alerg după autobuz', 'Mă țin de bară și stau departe de uși', 'Cobor doar după ce vehiculul s-a oprit', 'Nu traversez prin fața sau prin spatele lui', 'La metrou stau în spatele liniei de siguranță'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Călătorul prevăzător așteaptă departe de bordură, se ține de bară, coboară după oprire și traversează doar pe trecerea de pietoni.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('În stație, așteptăm...', 'departe de bordură', ['pe marginea trotuarului', 'pe carosabil']),
    e('Autobuzul a plecat fără tine. Ce faci?', 'aștept următorul', ['alerg după el', 'îi fac semn să se întoarcă']),
    e('Vehiculul frânează brusc. Ce te ajută?', 'să mă țin de bară', ['să stau lângă ușă', 'să mă plimb']),
    e('De ce stăm departe de uși?', 'se închid automat', ['sunt murdare', 'sunt reci'], 'Ușile se deschid și se închid singure. Stăm departe de ele.'),
    e('Unde ținem mâinile în timpul mersului?', 'înăuntru', ['pe geam, afară', 'pe uși']),
    e('Când coborâm din autobuz?', 'după ce s-a oprit de tot', ['cât timp încă merge', 'când vreau eu']),
    e('De ce nu traversăm prin fața autobuzului oprit?', 'șoferii nu ne văd', ['e prea lung', 'e voie doar seara'], 'Autobuzul oprit ne ascunde. Așteptăm să plece și trecem pe zebră.'),
    e('Tramvaiul poate ocoli un pieton?', 'nu, merge doar pe șine', ['da, oricând', 'da, dacă claxonează'], 'Tramvaiul merge doar pe șine. Nu poate ocoli și nu oprește pe loc.'),
    e('Pe peronul metroului stăm...', 'în spatele liniei de siguranță', ['pe marginea peronului', 'pe linia de siguranță'], 'Așteptăm metroul în spatele liniei de siguranță.'),
    e('Pe scara rulantă ne ținem de...', 'mâna curentă', ['ghiozdanul altcuiva', 'nimic']),
  ];
}
