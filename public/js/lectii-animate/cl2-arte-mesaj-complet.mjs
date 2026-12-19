// Arte vizuale și abilități practice, clasa a II-a (varianta Completă): mesajul vizual – mesajul practic (scurt, clar,
// înțeles la fel de toți; pictograme, indicatoare, etichete, semnul din metrou „Nu vă sprijiniți de uși”, lumina roșie
// a semaforului) și mesajul artistic (tablouri, sculpturi, ilustrații; „Maci” de Ștefan Luchian, ciobănașii lui Nicolae
// Grigorescu); cele trei întrebări care le deosebesc; capcane (desen frumos nu înseamnă mesaj artistic, nu există un singur
// răspuns la un tablou, semnul încărcat); aplicăm: afișul care le îmbină, pictograma pentru ușa clasei (foarfecă cu vârf
// rotund, cu un adult). Varianta De bază: cl2-arte-mesaj. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-mesaj-complet', baza: 'cl2-arte-mesaj', titlu: 'Mesaj practic și mesaj artistic', icon: '🪧', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-mesaj-practic-artistic'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const INCHIS = '#1f2937';
const et = (k, w, x, y, bg = '#fef3c7', m = 22) => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
const PRACTIC = '#bae6fd';
const ARTISTIC = '#fbcfe8';

const CALITATI = coloanaCuv([['c1', 'scurt'], ['c2', 'clar'], ['c3', 'înțeles la fel de toți']], 200, { bg: PRACTIC, c: INCHIS, m: 24 }, 64);
const INTREBARI = coloanaCuv([['i1', 'Îmi spune ce să fac?'], ['i2', 'E la fel pentru toți?'], ['i3', 'Îmi trezește o emoție?']], 110, { bg: '#e0f2fe', c: INCHIS, m: 24 }, 76);
const ROSU = [
  { k: 'semafor', e: '🚦', x: 170, y: 120, m: 100 },
  et('semaforL', 'Stai!', 170, 250, PRACTIC, 26),
  { k: 'maci', e: '🌺', x: 454, y: 120, m: 100 },
  et('maciL', 'Maci, de Ștefan Luchian', 454, 250, ARTISTIC, 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi aflăm pe larg cum ne vorbesc imaginile. Unele ne spun ce să facem, altele ne fac să simțim ceva.', s: { obiecte: [{ k: 'ochi', e: '👀', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Azi-dimineață, la semafor, lumina roșie mi-a spus să stau pe loc. Fără niciun cuvânt!', s: { obiecte: [{ k: 'semafor', e: '🚦', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Exact! Lumina roșie a fost un mesaj. Un mesaj transmis prin imagini, culori și semne se numește mesaj vizual. Azi învățăm să citim astfel de mesaje.', s: { obiecte: [{ k: 'semafor', e: '🚦', x: 312, y: 120, m: 110 }, et('def', 'Mesaj vizual: un mesaj transmis prin imagini', 312, 280, '#fef3c7', 24)] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul fel de mesaj este mesajul practic. El ne dă o informație sau ne spune ce să facem. Lumina roșie înseamnă: Stai! Toată lumea o înțelege la fel.', s: { obiecte: [{ k: 'semafor', e: '🚦', x: 312, y: 110, m: 110 }, et('def', 'Mesaj practic: ne informează, ne spune ce să facem', 312, 280, PRACTIC, 24)] } },
  { c: 'B', poza: 'arata', t: 'Un mesaj practic bun are trei calități. Este scurt, este clar și este înțeles la fel de toți. Șoferul, bunica și tu înțelegeți la fel semnul de oprire.', s: { obiecte: [{ k: 'stop', e: '🛑', x: 312, y: 90, m: 100 }, ...CALITATI] } },
  { c: 'B', poza: 'arata', t: 'Desenele simple care țin locul cuvintelor se numesc pictograme. Le înțeleg și copiii mici, care nu știu încă să citească, și turiștii care vorbesc altă limbă.', s: { obiecte: rand([['wc', '🚻', 'toaletă'], ['parcare', '🅿️', 'parcare'], ['rampa', '♿', 'acces cu scaun rulant'], ['info', 'ℹ️', 'informații']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'De ce înțelege și un turist pictograma pentru toaletă?', var: ['nu are nevoie de cuvinte', 'e scrisă în engleză', 'e colorată frumos'], corect: 'nu are nevoie de cuvinte', bine: 'Corect! Pictograma e un desen simplu, pe care îl înțelege oricine, în orice limbă.', rau: 'Pictograma ține locul cuvintelor. De aceea o înțelege oricine, chiar dacă vorbește altă limbă.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea fel este mesajul artistic. Îl găsim în tablouri, în sculpturi și în ilustrațiile din cărți. Artistul nu ne dă o regulă. El ne trezește o emoție și ne face să ne gândim.', s: { obiecte: [...rand([['tablou', '🖼️', 'tablou'], ['statuie', '🗿', 'sculptură'], ['carte', '📖', 'ilustrație']], 120, { m: 90 }), et('def', 'Mesaj artistic: ne trezește o emoție', 312, 300, ARTISTIC, 24)] } },
  { c: 'B', poza: 'arata', t: 'Pictorul Ștefan Luchian a pictat maci, florile roșii de câmp. Roșul macilor nu ne spune să ne oprim. Ne face să simțim vara, căldura și bucuria.', s: { obiecte: ROSU } },
  { c: 'B', q: { text: 'La semafor, roșul înseamnă Stai. În tabloul cu maci, același roșu ne trezește...', var: ['o emoție', 'o regulă', 'o amendă'], corect: 'o emoție', bine: 'Bravo! Aceeași culoare poate fi un mesaj practic la semafor și un mesaj artistic într-un tablou.', rau: 'Tabloul cu maci nu ne dă o regulă. Roșul lui ne trezește o emoție: bucurie, căldură de vară.' } },
  { c: 'B', poza: 'arata', t: 'Mesajul artistic îl simte fiecare în felul lui. Nicolae Grigorescu a pictat ciobănași cu oile, pe pajiște. Unul simte liniștea câmpului, altul se gândește la bunici, la țară.', s: { obiecte: [...rand([['cioban', '🧑‍🌾', 'ciobănaș'], ['oi', '🐑', 'oile'], ['pajiste', '🌾', 'pajiștea']], 120, { m: 90 }), et('gr', 'Nicolae Grigorescu: ciobănași, sate, câmpuri', 312, 290, ARTISTIC, 22)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum citim împreună câteva imagini. Ca să deosebești cele două mesaje, pune-ți pe rând trei întrebări.', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Primul exemplu: în metrou, pe ușă, este un semn cu o mână tăiată. Lângă el scrie: Nu vă sprijiniți de uși.', s: { obiecte: [{ k: 'metrou', e: '🚇', x: 170, y: 140, m: 110 }, { k: 'mana', e: '✋', x: 454, y: 140, m: 110, tai: true }, et('scris', 'Nu vă sprijiniți de uși', 312, 300, PRACTIC, 26)] } },
  { c: 'C', poza: 'gandeste', t: 'Îmi spune ce să fac și toți îl înțeleg la fel. Este un mesaj practic!' },
  { c: 'B', poza: 'bucuros', t: 'Corect! Semnul ne apără de un pericol: ușa se deschide și ne poate prinde mâna. Al doilea exemplu: ilustrația unei cărți, cu o pădure fermecată în lumina lunii.', s: { obiecte: rand([['carte', '📖', 'carte de povești'], ['padure', '🌲', 'pădure'], ['luna', '🌙', 'lună']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Ilustrația cu pădurea fermecată are un mesaj...', var: ['artistic', 'practic'], corect: 'artistic', bine: 'Bravo! Nu îți spune ce să faci. Te face să simți mister și curiozitate pentru poveste.', rau: 'Ilustrația nu dă o regulă. Ne trezește emoții, mister și curiozitate, deci are un mesaj artistic.' } },
  { c: 'B', poza: 'arata', t: 'Al treilea exemplu: eticheta unui borcan cu miere, cu o albină desenată. Desenul ne spune repede ce este în borcan. Și acesta este un mesaj practic.', s: { obiecte: rand([['miere', '🍯', 'borcan cu miere'], ['albina', '🐝', 'eticheta']], 150, { m: 110 }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că orice desen frumos are un mesaj artistic. Omulețul verde care fuge spre ușă e un desen, dar ne arată pe unde ieșim. Deci e un mesaj practic.', s: { obiecte: [{ k: 'iesire', e: '🏃', x: 230, y: 140, m: 100 }, { k: 'usa', e: '🚪', x: 394, y: 140, m: 100 }, et('ie', 'Ieșire: mesaj practic', 312, 290, PRACTIC, 24)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că la un tablou există un singur răspuns corect. Dacă prietenul tău simte altceva decât tine, nu greșește. Spuneți-vă unul altuia ce vedeți și ce simțiți.', s: { obiecte: [{ k: 'tablou', e: '🖼️', x: 312, y: 110, m: 110 }, et('eu', 'Eu simt bucurie.', 170, 280, ARTISTIC, 22), et('el', 'Colegul simte dor.', 454, 280, ARTISTIC, 22)] } },
  { c: 'B', q: { text: 'La același tablou, tu simți bucurie, iar colegul simte dor. Cine are dreptate?', var: ['amândoi', 'doar eu', 'doar colegul'], corect: 'amândoi', bine: 'Exact! Mesajul artistic îl simte fiecare în felul lui. Amândoi aveți dreptate.', rau: 'La un tablou nu există o singură emoție corectă. Fiecare simte în felul lui, deci amândoi au dreptate.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un mesaj practic încărcat. Un semn cu multe desene mici și cuvinte lungi nu se înțelege dintr-o privire. Mesajul practic trebuie să fie simplu.', s: { obiecte: [et('greu', 'Semn plin de desene și cuvinte', 312, 130, '#fecaca', 24), et('usor', 'Un desen simplu, ușor de înțeles', 312, 260, '#bbf7d0', 24)].map((o) => (o.k === 'greu' ? { ...o, tai: true } : o)) } },
  { c: 'B', q: { text: 'Un semn de lângă drum are multe desene mici și cuvinte lungi. Ce nu e bine la el?', var: ['nu e clar', 'e prea scurt', 'e prea simplu'], corect: 'nu e clar', bine: 'Corect! Șoferul trece repede și nu are timp să citească tot. Un semn bun e clar dintr-o privire.', rau: 'Un semn încărcat nu e clar. Mesajul practic trebuie să fie scurt și simplu, ca să-l înțelegem repede.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Uneori cele două mesaje se îmbină. Afișul unui spectacol ne spune ce, unde și când. Dar are și desene vesele, care ne fac să vrem să venim.', s: { obiecte: [{ k: 'afis', e: '🎭', x: 312, y: 80, m: 90 }, ...coloanaCuv([['a1', 'Ce: Spectacolul de iarnă'], ['a2', 'Unde: sala de sport'], ['a3', 'Când: vineri, la ora 12']], 180, { bg: PRACTIC, c: INCHIS, m: 24 }, 64)] } },
  { c: 'B', poza: 'arata', t: 'Proiectul tău: un semn pentru ușa clasei, care să spună Vorbim încet. Desenează o pictogramă simplă, cu contur gros și o singură culoare puternică.', s: { obiecte: [{ k: 'liniste', e: '🤫', x: 312, y: 130, m: 130 }, et('pr', 'Semn pentru ușă: Vorbim încet', 312, 290, PRACTIC, 24)] } },
  { c: 'B', poza: 'arata', t: 'Dacă decupezi cartonul, folosește o foarfecă cu vârf rotund și lucrează cu un adult lângă tine. Ține foarfeca închisă când nu tai și dă-o colegului cu mânerul înainte.', s: { obiecte: [{ k: 'foarfeca', e: '✂️', x: 312, y: 130, m: 110 }, et('sig', 'Foarfecă cu vârf rotund, cu un adult lângă tine', 312, 290, '#fde68a', 22)] } },
  { c: 'C', poza: 'bucuros', t: 'Am desenat o față cu degetul la buze. Colegii au înțeles fără să citească nimic!' },
  { c: 'B', q: { text: 'Semnul tău pentru ușa clasei trebuie să fie...', var: ['simplu și clar', 'plin de detalii', 'fără niciun desen'], corect: 'simplu și clar', bine: 'Bravo! Un mesaj practic bun se înțelege dintr-o privire, de către toți.', rau: 'Semnul pentru ușă e un mesaj practic. El trebuie să fie simplu și clar, ca să-l înțeleagă toți.' } },
  { c: 'B', poza: 'bucuros', t: 'Apoi pictează pentru tine locul tău preferat, cu culorile care îți plac. Acest desen va avea un mesaj artistic. Pune-le alături și arată-le familiei ce mesaj are fiecare.', s: { obiecte: [{ k: 'liniste', e: '🤫', x: 170, y: 130, m: 100 }, et('pr', 'mesaj practic', 170, 260, PRACTIC, 24), { k: 'loc', e: '🏞️', x: 454, y: 130, m: 100 }, et('ar', 'mesaj artistic', 454, 260, ARTISTIC, 24)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ne vorbesc imaginile.', s: { obiecte: [], card: { titlu: '⭐ Mesajul unei imagini', randuri: ['Mesaj vizual: transmis prin imagini', 'Practic: ne informează, la fel pentru toți', 'Pictograma ține locul cuvintelor', 'Artistic: ne trezește o emoție', 'Fiecare simte opera în felul lui'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mesajul practic ne informează și e înțeles la fel de toți. Mesajul artistic ne trezește o emoție, iar fiecare o simte altfel.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🚦 Lumina roșie a semaforului are un mesaj...', 'Lumina roșie a semaforului ce fel de mesaj are?', 'practic', ['artistic'], 'Lumina roșie ne spune ce să facem: stăm pe loc.'),
    b('Desenele simple care țin locul cuvintelor se numesc...', null, 'pictograme', ['tablouri', 'sculpturi']),
    b('Mesajul artistic ne trezește...', null, 'o emoție', ['o regulă', 'o amendă']),
    // mediu
    e('Un mesaj transmis prin imagini se numește...', null, 'mesaj vizual', ['mesaj vocal', 'mesaj scris']),
    e('🌺 Tabloul cu maci al lui Ștefan Luchian are un mesaj...', 'Tabloul cu maci al lui Ștefan Luchian ce fel de mesaj are?', 'artistic', ['practic'], 'Un tablou nu ne dă o regulă, ci ne trezește o emoție.'),
    e('Semnul din metrou care ne cere să nu ne sprijinim de uși ne...', null, 'apără de pericol', ['face să râdem', 'arată un tablou'], 'Semnul ne spune ce să facem, ca să nu ne prindă ușa.'),
    // de gândire
    e('Afișul unui spectacol, cu ora, locul și desene vesele, are...', null, 'ambele mesaje', ['doar mesaj artistic', 'niciun mesaj'], 'Ora și locul ne informează, iar desenele ne bucură și ne cheamă.'),
    e('Doi copii simt altceva la același tablou. Asta este...', null, 'firesc', ['o greșeală', 'interzis'], 'Mesajul artistic îl simte fiecare în felul lui.'),
  ];
}
