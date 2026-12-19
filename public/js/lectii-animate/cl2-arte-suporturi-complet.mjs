// Arte vizuale și abilități practice, clasa a II-a (varianta Completă): suportul și culorile potrivite lui. Experimentul
// „ce se întâmplă dacă” (acuarela pe sticlă); acuarela (transparentă), guașa și tempera (acoperitoare), acrilicele (nu se
// mai spală după uscare), uleiul (doar pictorii adulți); pânza pe șasiu; sticla (culori speciale, doar cu un adult,
// margini șlefuite, culcată pe prosop; icoanele pe sticlă de la Nicula); lemnul netezit de adult; ceramica (lut ars,
// Horezu, gaița); alegem materialele după scop; capcanele (lemnul aspru, farfuria pictată doar ca decor, pensula uitată
// cu acrilic); aplicăm: expoziția clasei cu bilețele. Varianta De bază: cl2-arte-suporturi. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-suporturi-complet', baza: 'cl2-arte-suporturi', titlu: 'Pictăm pe pânză, sticlă, lemn și ceramică', icon: '🪵', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-suporturi-pictura'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const SUPORTURI = rand([['hartie', '📄', 'hârtie'], ['panza', '🖼️', 'pânză'], ['sticla', '🫙', 'sticlă'], ['lemn', '🪵', 'lemn'], ['ceramica', '🍽️', 'ceramică']], 130, { m: 70 });
const CULORI = [
  et('cu1', 'acuarele', 120, 90, '#bfdbfe'), et('cu2', 'guașe', 312, 90, '#fecaca'), et('cu3', 'tempera', 504, 90, '#fde68a'),
  et('cu4', 'acrilice', 210, 170, '#bbf7d0'), et('cu5', 'ulei', 414, 170, '#ddd6fe'),
];
const EXPERIMENT = [{ k: 'sticla', e: '🫙', l: 'sticlă', m: 100, x: 190, y: 140 }, { k: 'pic', e: '💧', l: 'acuarela se strânge în picături', m: 80, x: 434, y: 140 }];
const FISA = (y0 = 70) => coloanaCuv([
  ['f1', 'acuarela: transparentă, cu multă apă'],
  ['f2', 'guașa și tempera: groase, acoperitoare'],
  ['f3', 'acrilicele: după uscare nu se spală'],
  ['f4', 'uleiul: doar pictorii adulți'],
], y0, { m: 21 }, 72);
const PANZA = [{ k: 'panza', e: '🖼️', l: 'pânza, întinsă pe șasiu', m: 120, x: 312, y: 150 }];
const STICLA = [{ k: 'sticla', e: '🫙', l: 'borcan cu margini netede', m: 90, x: 150, y: 110 }, ...coloanaCuv([['st1', 'culori speciale pentru sticlă'], ['st2', 'un adult lângă noi'], ['st3', 'sticla culcată pe un prosop']], 90, { m: 21 }, 70, 420)];
const NICULA = [{ k: 'icoana', e: '🖼️', l: 'icoană pe sticlă, de la Nicula', m: 110, x: 312, y: 150 }];
const LEMN = rand([['lemn', '🪵', 'lemn netezit de adult'], ['lingura', '🥄', 'lingură'], ['cutie', '📦', 'cutiuță']], 150, { m: 90 });
const HOREZU = rand([['ceramica', '🍽️', 'farfurie de lut'], ['cocos', '🐓', 'cocoșul de Horezu'], ['vas', '🏺', 'vas']], 150, { m: 90 });
const ALEG = coloanaCuv([['al1', '1. Ce vreau să fac?'], ['al2', '2. Ce suport aleg?'], ['al3', '3. Ce culori merg pe el?']], 110, { m: 24 }, 80);
const CAPCANE = coloanaCuv([['k1', 'lemn aspru: așchii și culoare pătată'], ['k2', 'farfuria pictată: doar decor'], ['k3', 'pensula uitată: perii se întăresc']], 110, { m: 21, bg: '#fee2e2' }, 80);
const EXPOZITIE = [
  { k: 'lingura', e: '🥄', m: 90, x: 150, y: 120 },
  et('b1', 'Suport: lemn netezit', 420, 80, '#fef9c3', 21), et('b2', 'Culori: acrilice', 420, 140, '#fef9c3', 21), et('b3', 'De ce: acoperă bine lemnul', 420, 200, '#fef9c3', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi aflăm pe larg pe ce putem picta și cu ce culori. La sfârșit vei ști să alegi materialele potrivite pentru o lucrare.' },
  { c: 'B', poza: 'arata', t: 'Lucrul pe care pictăm se numește suport. Hârtia e suportul pe care îl știi cel mai bine. Dar putem picta și pe pânză, pe sticlă, pe lemn și pe ceramică.', s: { obiecte: SUPORTURI } },
  { c: 'B', poza: 'arata', t: 'Și culorile sunt de mai multe feluri: acuarele, guașe, tempera, acrilice și ulei. Fiecare se potrivește cu anumite suporturi.', s: { obiecte: CULORI } },
  { c: 'C', poza: 'gandeste', t: 'Nu pot picta peste tot cu acuarele?' },
  { c: 'B', poza: 'arata', t: 'Hai să vedem ce se întâmplă dacă punem acuarelă pe sticlă. Apa nu intră în sticlă. Culoarea se strânge în picături, curge, iar după uscare se ia cu degetul.', s: { obiecte: EXPERIMENT } },
  { c: 'B', q: { text: 'Ce se întâmplă cu acuarela pusă pe sticlă?', var: ['se strânge și curge', 'se prinde foarte bine', 'se face mai groasă'], corect: 'se strânge și curge', bine: 'Corect! Sticla nu suge apa, așa că acuarela nu se prinde de ea.', rau: 'Sticla nu suge apa. Acuarela se strânge în picături, curge și se șterge ușor.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Acuarela are multă apă și este transparentă: prin ea se vede hârtia. Îi place hârtia groasă, care suge apa.', s: { obiecte: cu(FISA(), 'f1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Guașa și tempera sunt groase și acoperitoare: acoperă ce e dedesubt. Le folosim pe hârtie și pe carton.', s: { obiecte: cu(FISA(), 'f2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acrilicele acoperă bine și, după ce se usucă, nu se mai spală cu apă. Merg pe pânză, pe lemn și pe ceramică. Purtăm un șorț vechi.', s: { obiecte: cu(FISA(), 'f3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Culorile în ulei le folosesc pictorii adulți, pe pânză. Se usucă foarte încet și se curăță cu lichide care miros puternic. De aceea, noi nu lucrăm cu ele.', s: { obiecte: cu(FISA(), 'f4', { lumina: true }) } },
  { c: 'B', q: { text: 'Care culoare este transparentă și are multă apă?', var: ['acuarela', 'guașa', 'acrilicul'], corect: 'acuarela', bine: 'Bravo! Prin acuarelă se vede hârtia de dedesubt.', rau: 'Acuarela este transparentă. Guașa și acrilicul sunt acoperitoare.' } },
  { c: 'B', poza: 'arata', t: 'Pânza este un material țesut, întins bine pe o ramă de lemn numită șasiu. Pe pânză sunt pictate multe tablouri din muzee, ca acelea ale lui Nicolae Grigorescu.', s: { obiecte: PANZA } },
  { c: 'B', poza: 'arata', t: 'Pe sticlă pictăm cu culori speciale pentru sticlă și doar cu un adult lângă noi. Adultul ne dă un borcan cu marginile netede. Îl ținem culcat pe un prosop moale.', s: { obiecte: STICLA } },
  { c: 'B', poza: 'arata', t: 'La Nicula, în Transilvania, meșterii pictau icoane pe spatele sticlei. Noi le privim prin sticlă, din față, iar culorile rămân ocrotite.', s: { obiecte: NICULA } },
  { c: 'B', poza: 'arata', t: 'Lemnul îl netezește întâi un adult, cu hârtie abrazivă, ca să nu avem așchii. Apoi pictăm cu acrilice linguri, cutiuțe sau păsări de lemn.', s: { obiecte: LEMN } },
  { c: 'B', poza: 'arata', t: 'Ceramica este lut ars în cuptor. La Horezu, meșterii pictează farfuriile de lut cu un corn mic, numit gaiță, apoi le ard. Pe ele apar cocoși, spirale și flori.', s: { obiecte: HOREZU } },
  { c: 'B', q: { text: 'Cum se numește rama de lemn pe care întindem pânza?', var: ['șasiu', 'godeu', 'gaiță'], corect: 'șasiu', bine: 'Corect! Pânza se întinde bine pe șasiu, ca să nu facă valuri.', rau: 'Rama pe care se întinde pânza se numește șasiu. Gaița este cornul meșterilor de la Horezu.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum alegem împreună. Întâi ne întrebăm ce vrem să facem. Apoi alegem suportul. La urmă alegem culorile care merg pe el.', s: { obiecte: ALEG } },
  { c: 'C', poza: 'gandeste', t: 'Vreau să-i fac bunicii un suport de creioane dintr-un borcan.', s: { obiecte: [{ k: 'sticla', e: '🫙', l: 'borcan', m: 100, x: 220, y: 150 }, { k: 'creioane', e: '🖍️', l: 'pentru creioane', m: 90, x: 404, y: 150 }] } },
  { c: 'B', q: { text: 'Cu ce pictăm borcanul?', var: ['culori pentru sticlă', 'acuarele', 'creioane cerate'], corect: 'culori pentru sticlă', bine: 'Corect! Și lucrăm cu un adult lângă noi, cu borcanul culcat pe un prosop.', rau: 'Pe sticlă se prind doar culorile speciale pentru sticlă. Și lucrăm cu un adult lângă noi.' } },
  { c: 'C', poza: 'gandeste', t: 'Și pentru o felicitare cu un peisaj de iarnă, transparent și ușor?' },
  { c: 'B', q: { text: 'Ce alegem pentru felicitarea cu peisaj transparent?', var: ['hârtie și acuarele', 'sticlă și ulei', 'lemn și acrilice'], corect: 'hârtie și acuarele', bine: 'Bravo! Acuarela e transparentă, iar hârtia groasă îi suge apa.', rau: 'Pentru un peisaj transparent alegem hârtie groasă și acuarele.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: lemnul aspru. Pe el apar așchii, iar culoarea iese pătată. Adultul îl netezește întâi și șterge praful cu o cârpă.', s: { obiecte: cu(CAPCANE, 'k1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: farfuria pictată de noi cu acrilice este doar pentru decor. Nu punem mâncare în ea și nu bem din cana pictată. Culorile noastre nu sunt făcute pentru mâncare.', s: { obiecte: cu(CAPCANE, 'k2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: pensula uitată cu acrilic pe ea. După uscare, perii se întăresc ca un bețișor. O spălăm cu apă și săpun imediat ce terminăm.', s: { obiecte: cu(CAPCANE, 'k3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai pictat cu acrilice o farfurie de ceramică. Ce faci cu ea?', var: ['o păstrez ca decor', 'mănânc din ea', 'o spăl la mașină'], corect: 'o păstrez ca decor', bine: 'Corect! Farfuria pictată de noi împodobește casa, dar nu o folosim la masă.', rau: 'Culorile acrilice nu sunt pentru mâncare. Farfuria pictată de noi rămâne doar decor.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Facem o mică expoziție în clasă. Fiecare copil alege un suport: o pânză mică, o lingură de lemn, un borcan sau o farfurie de ceramică.', s: { obiecte: SUPORTURI } },
  { c: 'B', poza: 'arata', t: 'Lângă lucrare punem un bilețel: pe ce am pictat, cu ce culori și de ce le-am ales. Așa vizitatorii înțeleg cum am lucrat.', s: { obiecte: EXPOZITIE } },
  { c: 'B', q: { text: '🥄 Pe o lingură de lemn netezită pictăm cu...', rostit: 'Cu ce culori pictăm pe o lingură de lemn netezită?', var: ['acrilice', 'acuarele', 'ulei'], corect: 'acrilice', bine: 'Bravo! Acrilicele acoperă bine lemnul și nu se spală după uscare.', rau: 'Pe lemn folosim acrilice. Acuarela ar intra în lemn și ar ieși ștearsă, iar uleiul e pentru pictorii adulți.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu am pictat o lingură cu flori. Pe bilețel am scris: lemn netezit și acrilice!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre suporturi și culori.', s: { obiecte: [], card: { titlu: '⭐ Suporturi și culori', randuri: ['Suportul este lucrul pe care pictăm.', 'Pe hârtie: acuarele, guașe sau tempera.', 'Pe pânză, lemn și ceramică: acrilice.', 'Pe sticlă: culori speciale, doar cu un adult.', 'Alegem culorile după suport și după scop.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fiecare suport are culorile lui. Pe hârtie: acuarele și guașe. Pe pânză, lemn și ceramică: acrilice. Pe sticlă: culori speciale, cu un adult.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Lucrul pe care pictăm se numește...', null, 'suport', ['șorț', 'godeu'], 'Hârtia, pânza, sticla, lemnul și ceramica sunt suporturi.'),
    b('Pe sticlă pictăm cu un adult și cu culori...', null, 'speciale', ['de apă', 'de ceară'], 'Pe sticlă se prind doar culorile speciale pentru sticlă.'),
    b('Ceramica este...', null, 'lut ars în cuptor', ['sticlă topită', 'lemn vopsit'], 'Lutul ars în cuptor devine tare: așa se face ceramica.'),
    // mediu
    e('Culoarea transparentă, prin care se vede hârtia, este...', null, 'acuarela', ['guașa', 'acrilicul'], 'Acuarela are multă apă și este transparentă.'),
    e('După uscare nu se mai spală cu apă culorile...', null, 'acrilice', ['acuarele', 'guașe'], 'Acrilicele se întăresc la uscare. De aceea spălăm pensula imediat.'),
    e('🎨 Culorile în ulei le folosesc...', 'Cine folosește culorile în ulei?', 'pictorii adulți', ['copiii mici', 'toată clasa'], 'Uleiul se curăță cu lichide care miros puternic, așa că îl folosesc doar adulții.'),
    // de gândire
    e('Vrei să pictezi o cutiuță de lemn aspru. Ce face întâi adultul?', null, 'o netezește', ['o udă', 'o vopsește negru'], 'Adultul netezește lemnul cu hârtie abrazivă, ca să nu avem așchii.'),
    e('Ai pictat o cană cu acrilice. Poți bea ceai din ea?', null, 'nu, e doar decor', ['da, oricând'], 'Culorile noastre nu sunt făcute pentru mâncare și băutură.'),
  ];
}
