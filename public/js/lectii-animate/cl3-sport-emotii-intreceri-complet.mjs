// Educație fizică, clasa a III-a (varianta Completă): Emoțiile în întreceri – emoțiile de bază în sport (bucurie,
// teamă, furie, dezamăgire) și semnele lor în corp; termometrul emoției; respirația în pătrat, vorba bună din gând și
// rutina de start; trecem peste greșeli (Următoarea fază!), încurajarea precisă și încurajarea după greșeală;
// capcanele (strigătele, cearta cu arbitrul, renunțarea înainte de final); consolarea colegului; finalul corect
// (Joc frumos!), cele trei întrebări după înfrângere și recordul personal. Profesor: Iepu.
import { FINAL, coloanaCuv, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-emotii-intreceri-complet', baza: 'cl3-sport-emotii-intreceri', titlu: 'Emoții în întreceri: câștig, pierd, încurajez', icon: '💛', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-emotii-incurajare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const EMOTII = rand([['bu', '😀', 'bucurie'], ['te', '😨', 'teamă'], ['fu', '😠', 'furie'], ['de', '😞', 'dezamăgire']], 150, { m: 80 });
const SEMNE = rand([['inima', '💓', 'inima bate repede'], ['flut', '🦋', 'fluturi în stomac'], ['maini', '🤲', 'mâinile tremură']], 140, { m: 80 });
const FURIE = rand([['f1', '😡', 'fața se înroșește'], ['f2', '✊', 'pumnii se strâng'], ['f3', '📢', 'vreau să strig']], 140, { m: 80 });
const TERMO = [
  et('t5', '5 · nu mă mai pot opri', 312, 60, '#fca5a5', 21),
  et('t4', '4 · strig, vreau să arunc ceva', 312, 125, '#fdba74', 21),
  et('t3', '3 · mă înfurii: STOP, respir!', 312, 190, '#fde68a', 21),
  et('t2', '2 · mă enervez puțin', 312, 255, '#d9f99d', 21),
  et('t1', '1 · liniște, calm', 312, 320, '#bbf7d0', 21),
];
const GAND = [
  { ...et('g1', 'Sigur greșesc.', 312, 110, '#fee2e2', 26), tai: true },
  et('g2', 'Am exersat, pot să încerc.', 312, 220, '#bbf7d0', 26),
];
const RUTINA = coloanaCuv([['r1', '1. respir lent de trei ori'], ['r2', '2. îmi scutur ușor brațele'], ['r3', '3. mă gândesc doar la primul pas']], 110, { m: 23, bg: '#e0f2fe' }, 80);
const STAFETA = [
  ...[0, 1, 2, 3].map((i) => ({ k: `s${i}`, e: i === 2 ? '🧒' : '👤', m: 48, x: 200 + i * 70, y: 190, ...(i === 2 ? { lumina: true, l: 'tu' } : {}) })),
  { k: 'bat', e: '🏃', m: 60, x: 520, y: 190, l: 'colegul vine' },
];
const INCURAJ = coloanaCuv([['v1', 'Bună pasă, Ana!'], ['v2', 'Ai alergat până la capăt, Mihai!'], ['v3', 'Nu-i nimic, Dan, următoarea e a ta!']], 100, { m: 23, bg: '#bbf7d0' }, 80);
const GRESELI = coloanaCuv([['x1', '❌ strig la coechipieri'], ['x2', '❌ mă cert cu arbitrul'], ['x3', '❌ renunț înainte de final'], ['x4', '❌ râd de cel care a pierdut']], 80, { m: 22, bg: '#fee2e2' }, 74);
const INTREBARI = coloanaCuv([['i1', 'Ce a mers bine?'], ['i2', 'Ce am învățat?'], ['i3', 'Ce exersez data viitoare?']], 100, { m: 25, bg: '#e0f2fe' }, 80);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Într-o întrecere nu lucrează doar mușchii, ci și emoțiile. Azi învățăm să le recunoaștem, să le liniștim și să le folosim, înainte, în timpul și după o întrecere.', s: { obiecte: [{ k: 'd', e: '💛', x: 312, y: 160, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că sportivii buni nu au emoții.' },
  { c: 'B', poza: 'arata', t: 'Toți sportivii au emoții, chiar și campionii. Diferența e că au învățat ce să facă cu ele. Emoțiile nu sunt bune sau rele: contează ce facem când le simțim.', s: { obiecte: EMOTII } },
  { c: 'B', q: { text: 'Te-ai pregătit mult pentru un meci, iar echipa a pierdut. Ce emoție simți?', var: ['dezamăgire', 'bucurie', 'plictiseală'], corect: 'dezamăgire', bine: 'Corect! Dezamăgirea apare când așteptam altceva. E firească și trece.', rau: 'Când așteptam să câștigăm și am pierdut, simțim dezamăgire. E o emoție firească.' }, s: { obiecte: cu(EMOTII, 'de', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Emoțiile se simt în corp. Înainte de start inima bate repede, simți fluturi în stomac, iar mâinile tremură puțin. Așa se pregătește corpul de efort: trimite mai mult sânge spre mușchi.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Furia se simte altfel. Fața se înroșește, pumnii se strâng și vrei să strigi. Dacă o recunoști devreme, o poți opri înainte să faci ceva ce regreți.', s: { obiecte: FURIE } },
  { c: 'B', poza: 'arata', t: 'Ne putem imagina un termometru al emoției, de la unu, liniște deplină, până la cinci, când nu te mai poți opri. Când ajungi la trei, e momentul să spui stop în gând și să respiri, înainte să urce mai sus.', s: { obiecte: cu(TERMO, 't3', { lumina: true }) } },
  { c: 'B', q: { text: 'Termometrul tău a ajuns la trei și simți că urcă. Ce faci?', var: ['mă opresc și respir', 'strig la arbitru', 'arunc mingea'], corect: 'mă opresc și respir', bine: 'Bravo! La trei încă te poți opri ușor. Mai sus e mult mai greu.', rau: 'La trei spunem stop în gând și respirăm, ca furia să nu urce mai sus.' } },
  { c: 'B', poza: 'arata', t: 'O tehnică bună e respirația în pătrat. Inspiri numărând până la patru, ții aerul până la patru, expiri până la patru și aștepți până la patru. Faci asta de trei ori și inima se liniștește.', s: { obiecte: [], creta: ['inspir 4 · țin 4', 'expir 4 · aștept 4', 'de 3 ori'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua tehnică e vorba bună din gând. În loc de Sigur greșesc, îți spui: Am exersat, pot să încerc. Vorbele din gând schimbă felul în care ne mișcăm.', s: { obiecte: GAND, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Sportivii au și o rutină de start, aceeași de fiecare dată. De exemplu: respir lent de trei ori, îmi scutur ușor brațele și mă gândesc doar la primul pas. Rutina îi spune corpului: știu ce am de făcut.', s: { obiecte: RUTINA } },
  { c: 'B', q: { text: 'Care vorbă din gând te ajută înainte de start?', var: ['am exersat, pot', 'sigur greșesc', 'n-o să-mi iasă'], corect: 'am exersat, pot', bine: 'Corect! O vorbă bună îți dă curaj și te ajută să te concentrezi.', rau: 'Ne ajută vorba bună: Am exersat, pot să încerc. Gândurile negre ne fac să greșim mai des.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să exersăm. Ești la ștafeta clasei, al treilea copil din coloană. Colegii strigă, iar inima îți bate tare. Spune-mi ce faci.', s: { obiecte: STAFETA } },
  { c: 'C', poza: 'gandeste', t: 'Mă uit la toți și mă gândesc că o să scap bastonul. Îmi spun că o să pierdem din cauza mea.' },
  { c: 'B', poza: 'arata', t: 'Te înțeleg, dar hai să schimbăm trei lucruri. Privește doar colegul care vine spre tine, nu toată sala. Respiră lent de câteva ori. Și spune-ți în gând: Întind mâna, prind bastonul, alerg.', s: { obiecte: cu(STAFETA, 'bat', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În timpul jocului apar greșeli. Un sportiv bun nu se oprește să se certe cu el însuși. Își spune: Următoarea fază! și se întoarce repede în joc, ca o greșeală să nu aducă alta.', s: { obiecte: [], creta: ['Am greșit? Următoarea fază!'], cretaY: 180 } },
  { c: 'B', poza: 'arata', t: 'Încurajarea precisă spune numele colegului și fapta lui bună: Bună pasă, Ana! Ai alergat până la capăt, Mihai! Îi încurajăm și după o greșeală: Nu-i nimic, Dan, următoarea e a ta!', s: { obiecte: INCURAJ, creta: [] } },
  { c: 'B', q: { text: 'Care încurajare îi spune colegului exact ce a făcut bine?', var: ['bună apărare, Ioana', 'hai odată', 'iar ai greșit'], corect: 'bună apărare, Ioana', bine: 'Bravo! Ioana află exact ce a făcut bine și va repeta.', rau: 'Încurajarea precisă spune numele și fapta: Bună apărare, Ioana!' } },
  { c: 'B', q: { text: 'Ai scăpat mingea, iar adversarii au marcat. Ce îți spui în gând?', var: ['următoarea fază', 'nu mai joc', 'e vina altora'], corect: 'următoarea fază', bine: 'Corect! Te întorci repede în joc și te gândești la ce urmează.', rau: 'Ne spunem: Următoarea fază! Supărarea lungă ne face să greșim din nou.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată capcanele emoțiilor în întrecere. I se pot întâmpla oricui, dar le putem evita dacă le cunoaștem.', s: { obiecte: GRESELI } },
  { c: 'B', poza: 'arata', t: 'Arbitrul poate greși, ca orice om, dar decizia lui rămâne. Nu-l contrazicem în cor și nu-l jignim. La noi în clasă, dacă ceva nu e clar, căpitanul întreabă calm, iar jocul continuă.', s: { obiecte: cu(GRESELI, 'x2', { lumina: true }) } },
  { c: 'B', q: { text: 'Arbitrul a fluierat un fault pe care tu nu l-ai văzut. Ce faci?', var: ['accept decizia', 'mă cert cu el', 'părăsesc terenul'], corect: 'accept decizia', bine: 'Bravo! Fără arbitru acceptat de toți, jocul nu poate continua.', rau: 'Acceptăm decizia arbitrului. Dacă ceva nu e clar, căpitanul întreabă calm.' } },
  { c: 'B', poza: 'arata', t: 'O capcană mai ascunsă e renunțarea: Pierdem oricum, nu mai alerg. Echipa are nevoie de tine până la fluierul final. Iar scorul se poate schimba până în ultima clipă!', s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă un coleg plânge după o greșeală, nu râdem și nu-l certăm. Mergem lângă el și îi spunem: Se întâmplă oricui, continuăm împreună! Uneori ajunge și o bătaie ușoară pe umăr.', s: { obiecte: cu(GRESELI, ['x1', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg plânge pentru că a pierdut cursa. Ce îi spui?', var: ['se întâmplă oricui', 'nu mai plânge', 'ai pierdut'], corect: 'se întâmplă oricui', bine: 'Corect! Îi arăți că nu e singur și că echipa e lângă el.', rau: 'Îl consolăm: Se întâmplă oricui, continuăm împreună! Așa își revine mai repede.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La final, câștigătorii se bucură fără să-i jignească pe ceilalți. Echipele se aliniază, își strâng mâna și își spun: Joc frumos! Așa se încheie orice întrecere corectă.', s: { obiecte: [{ k: 'cupa', e: '🏆', m: 100, x: 200, y: 160 }, { k: 'mana', e: '🤝', m: 100, x: 430, y: 160, l: 'Joc frumos!' }] } },
  { c: 'B', poza: 'arata', t: 'Când pierdem, după ce ne liniștim, ne punem trei întrebări. Ce a mers bine? Ce am învățat? Ce exersez data viitoare? Așa înfrângerea devine o lecție.', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Mai e un fel de a câștiga: recordul personal. Radu a alergat cincizeci de metri în zece secunde luna trecută, iar azi în nouă secunde. Trei colegi au ajuns înaintea lui, dar el și-a bătut recordul cu o secundă.', s: { obiecte: [{ k: 'med', e: '🏅', m: 90, x: 312, y: 110, l: 'recordul personal' }], creta: ['luna trecută: 10 secunde', 'azi: 9 secunde', '10 − 9 = 1 secundă mai repede'], cretaY: 220 } },
  { c: 'B', q: { text: 'Luna trecută: 12 sărituri cu coarda fără greșeală. Azi: 20. Cu cât și-a îmbunătățit recordul?', rostit: 'Luna trecută, douăsprezece sărituri cu coarda fără greșeală. Azi, douăzeci. Cu cât și-a îmbunătățit recordul?', var: [8, 6, 32], corect: 8, bine: 'Bravo! Douăzeci minus douăsprezece fac opt sărituri în plus.', rau: 'Facem diferența: douăzeci minus douăsprezece fac opt.' }, s: { obiecte: [{ k: 'med', e: '🪢', m: 90, x: 312, y: 110, l: 'sărituri cu coarda' }], creta: ['luna trecută: 12', 'azi: 20', '20 − 12 = ?'], cretaY: 220 } },
  { c: 'C', poza: 'bucuros', t: 'Deci pot să pierd cursa și totuși să câștig ceva!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Te compari cu tine, cu ce puteai face ieri, nu cu alții. Fiecare copil are ritmul lui. Notează-ți recordurile și bucură-te de fiecare pas înainte.', s: { obiecte: [{ k: 'med', e: '🏅', m: 110, x: 312, y: 160 }], creta: [] } },
  { c: 'B', q: { text: 'Echipa ta a câștigat la scor mare. Ce le spui adversarilor?', var: ['joc frumos', 'ați fost slabi', 'nimic'], corect: 'joc frumos', bine: 'Corect! Fără adversari n-ar exista întrecere. Îi respectăm și când pierd.', rau: 'Le strângem mâna și le spunem: Joc frumos! Nu jignim pe nimeni.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce facem cu emoțiile în întreceri.', s: { obiecte: [], card: { titlu: '⭐ Emoțiile în întreceri', randuri: ['Toți sportivii au emoții; contează ce fac cu ele', 'Înainte: respir în pătrat și îmi spun o vorbă bună', 'În joc: Următoarea fază! și încurajez precis', 'Accept decizia arbitrului și nu renunț până la final', 'La final: Joc frumos! Când pierd, mă întreb ce am învățat'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Înainte de start respirăm în pătrat și ne spunem o vorbă bună. În joc trecem repede peste greșeli și încurajăm precis. Acceptăm decizia arbitrului, iar la final spunem Joc frumos și ne întrebăm ce am învățat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Înainte de start simt fluturi în stomac. Este ceva...', null, 'firesc', ['periculos', 'rușinos'], 'Emoțiile dinaintea startului sunt firești: așa se pregătește corpul de efort.'),
    b('Am greșit o pasă. Îmi spun în gând...', null, 'următoarea fază', ['nu mai joc', 'e vina lui'], 'După o greșeală ne spunem Următoarea fază și ne întoarcem repede în joc.'),
    b('La final, echipele își spun...', null, 'joc frumos', ['ați fost slabi', 'nimic'], 'La final ne strângem mâna și spunem Joc frumos, indiferent de scor.'),
    // mediu
    e('La respirația în pătrat, fiecare parte durează câte...', null, 'patru timpi', ['un timp', 'zece timpi'], 'Inspir patru timpi, țin patru, expir patru și aștept patru.'),
    e('Termometrul emoției a urcat la trei. E momentul să...', null, 'mă opresc și respir', ['strig', 'arunc mingea'], 'La trei spunem stop în gând și respirăm, ca furia să nu urce mai sus.'),
    e('Nu sunt de acord cu fluierul arbitrului. Eu...', null, 'accept decizia', ['mă cert', 'plec de pe teren'], 'Decizia arbitrului rămâne. Dacă ceva nu e clar, căpitanul întreabă calm.'),
    // de gândire
    e('🏅 Luna trecută: 15 abdomene. Azi: 19. Recordul personal a crescut cu...', 'Luna trecută, cincisprezece abdomene. Azi, nouăsprezece. Cu cât a crescut recordul personal?', 4, [3, 34], 'Facem diferența: nouăsprezece minus cincisprezece fac patru.'),
    e('Care încurajare este precisă?', null, 'bună pasă, Ana', ['bravo', 'hai odată'], 'Încurajarea precisă spune numele colegului și fapta lui bună.'),
  ];
}
