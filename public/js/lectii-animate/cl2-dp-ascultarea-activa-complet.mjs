// Dezvoltare personală, clasa a II-a (varianta Completă): Ascultarea activă, pe larg – a auzi, a asculta, a asculta activ;
// semnele ascultării active (contactul vizual, postura, expresia feței și semnele mici, nu întrerupem, arătăm că am
// înțeles: spunem cu vorbele noastre sau punem o întrebare); exersăm pe povestea Sarei; capcanele (ne prefacem că
// ascultăm, trecem repede la noi, ne gândim doar la răspuns) și o notă incluzivă (fiecare ascultă în felul lui);
// aplicăm: volumul vocii (șoapta, vocea de bancă, de clasă, de afară), tonul, ascultarea la telefon și obiectul
// vorbitorului în cerc. Profesor: Inimi.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-dp-ascultarea-activa-complet', baza: 'cl2-dp-ascultarea-activa', titlu: 'Ascultarea activă', icon: '👂', clasa: 2, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-dezvoltare-ascultarea-activa'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });

const TREPTE = coloanaCuv([
  ['a1', '👂 a auzi: sunetul ajunge la ureche'],
  ['a2', '🧠 a asculta: sunt cu mintea acolo'],
  ['a3', '💬 a asculta activ: arăt că înțeleg'],
], 90, { m: 22, bg: '#e0f2fe' }, 90);
const SEMNE = coloanaCuv([
  ['s1', '👀 privesc spre vorbitor'],
  ['s2', '🧍 mă întorc spre el, nu mă foiesc'],
  ['s3', '🙂 dau din cap: aha, da'],
  ['s4', '✋ nu întrerup'],
  ['s5', '💬 arăt că am înțeles'],
], 60, { m: 22, bg: '#f8fafc' }, 66);
const semn = (chei) => cu(SEMNE, chei, { lumina: true, bg: '#bbf7d0' });
const VOCI = coloanaCuv([
  ['v1', '🤫 șoapta: la bibliotecă'],
  ['v2', '🗣️ vocea de bancă: cu colegul'],
  ['v3', '📢 vocea de clasă: în fața clasei'],
  ['v4', '⚽ vocea de afară: pe terenul de joacă'],
], 70, { m: 22, bg: '#e0f2fe' }, 80);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi învățăm pe larg ascultarea activă: cum ascultăm cu adevărat și cum îi arătăm celuilalt că l-am înțeles.', s: { obiecte: [{ k: 'ur', e: '👂', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am o întrebare. Dacă aud tot ce spune cineva, înseamnă că ascult?' },
  { c: 'B', poza: 'arata', t: 'Nu întotdeauna. A auzi înseamnă că sunetele ajung la urechi. A asculta înseamnă să fii cu mintea la cel care vorbește. Iar a asculta activ înseamnă să-i și arăți că îl înțelegi.', s: { obiecte: TREPTE } },
  { c: 'B', q: { text: 'Cineva drag îți povestește ceva, iar tu te gândești la joc. Ce faci?', var: ['aud, dar nu ascult', 'ascult activ'], corect: 'aud, dar nu ascult', bine: 'Corect! Vorbele ajung la urechi, dar mintea e la joc. Asta înseamnă doar a auzi.', rau: 'Dacă mintea e la joc, doar auzi. Ca să asculți, trebuie să fii cu mintea la cel care vorbește.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultarea activă are câteva semne pe care le vede vorbitorul. Primul este contactul vizual: ne uităm spre fața celui care vorbește. Nu pe geam și nu în caiet.', s: { obiecte: semn('s1') } },
  { c: 'B', poza: 'arata', t: 'Al doilea semn este postura, adică felul în care stă corpul nostru. Ne întoarcem spre vorbitor, stăm liniștiți și lăsăm jos ce avem în mâini.', s: { obiecte: semn(['s1', 's2']) } },
  { c: 'B', poza: 'arata', t: 'Al treilea semn: expresia feței și semnele mici. Zâmbim când auzim ceva vesel, dăm din cap sau spunem încet: aha, da, înțeleg. Așa vorbitorul știe că suntem cu el.', s: { obiecte: semn(['s1', 's2', 's3']) } },
  { c: 'B', q: { text: 'Ce este postura?', var: ['felul în care stăm', 'tonul vocii', 'o întrebare'], corect: 'felul în care stăm', bine: 'Bravo! Postura este felul în care stă corpul. Când stăm întorși spre vorbitor, el vede că îl ascultăm.', rau: 'Postura înseamnă felul în care stăm: întorși spre vorbitor, liniștiți, cu mâinile libere.' } },
  { c: 'B', poza: 'arata', t: 'Al patrulea semn: nu întrerupem. Așteptăm până termină celălalt. În clasă, dacă vrem să spunem ceva, ridicăm mâna și așteptăm să primim cuvântul.', s: { obiecte: semn(['s1', 's2', 's3', 's4']) } },
  { c: 'B', poza: 'arata', t: 'Al cincilea semn: arătăm că am înțeles. Putem spune cu vorbele noastre ce am auzit, începând cu: Deci tu spui că. Sau punem o întrebare chiar despre ce ne-a povestit.', s: { obiecte: [...coloanaCuv([['r1', '— Am fost la bunici și am cules cireșe.'], ['r2', '— Deci ai stat la bunici. Erau dulci cireșele?']], 120, { m: 20 }, 100).map((o, i) => ({ ...o, bg: i ? '#bbf7d0' : '#fde68a' })), et('reg', 'spun cu vorbele mele + întreb', 312, 330, '#e0f2fe', 20)] } },
  { c: 'B', q: { text: 'Andrei spune: Am fost la mare cu familia. Ce răspuns arată că ai ascultat?', var: ['Ce ați văzut acolo?', 'Eu am o bicicletă nouă.', 'Hai la fotbal!'], corect: 'Ce ați văzut acolo?', bine: 'Bravo! Întrebarea e chiar despre ce a povestit Andrei. Așa vede că îți pasă.', rau: 'Un răspuns bun e despre ce a spus Andrei, de exemplu: Ce ați văzut acolo? Celelalte schimbă vorba.' }, s: { obiecte: [{ k: 'mare', e: '🏖️', x: 312, y: 160, m: 130 }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum exersăm. Ascultă ce povestește Sara: Ieri, pisica mea s-a urcat în cireș și n-a mai știut să coboare. Tata a adus scara și a luat-o în brațe.', s: { obiecte: [{ k: 'pis', e: '🐈', l: 'pisica Sarei', x: 160, y: 150, m: 100 }, { k: 'cir', e: '🌳', l: 'cireșul', x: 312, y: 150, m: 100 }, { k: 'sc', e: '🪜', l: 'scara', x: 464, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Spune-i Sarei cu vorbele tale ce s-a întâmplat. Începe cu: Deci.', s: { obiecte: [{ k: 'pis', e: '🐈', x: 160, y: 130, m: 90 }, { k: 'cir', e: '🌳', x: 312, y: 130, m: 90 }, { k: 'sc', e: '🪜', x: 464, y: 130, m: 90 }, et('deci', 'Deci ...', 312, 310, '#fde68a', 30)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci pisica ta s-a urcat în copac și nu a mai putut să coboare. Tatăl tău a salvat-o cu o scară.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai spus ce e mai important, cu vorbele tale, fără să repeți cuvânt cu cuvânt. Acum Sara știe că ai fost cu mintea la povestea ei.', s: { obiecte: semn('s5') } },
  { c: 'B', q: { text: 'Ce întrebare îi poți pune Sarei după povestea ei?', var: ['S-a speriat pisica?', 'Ce ai mâncat azi?', 'Unde e penarul?'], corect: 'S-a speriat pisica?', bine: 'Corect! Întrebarea e despre pisică, deci arată că ai ascultat povestea Sarei.', rau: 'O întrebare potrivită e despre ce a povestit Sara: S-a speriat pisica? Celelalte nu au legătură cu povestea.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ne prefacem că ascultăm. Dăm din cap, dar ne gândim la altceva. Vorbitorul simte asta. Dacă ne-a fugit gândul, spunem sincer: Scuze, poți să repeți?', s: { obiecte: [{ k: 'gand', e: '💭', l: 'mă gândesc la altceva', x: 312, y: 140, m: 110 }, et('sc', 'Scuze, poți să repeți?', 312, 310, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: trecem repede la noi. Colegul spune că i s-a pierdut câinele, iar noi sărim imediat: Și eu am un câine! Întâi îl ascultăm până la capăt și îl întrebăm ce s-a întâmplat.', s: { obiecte: [{ k: 'gand', e: '🐶', l: 'câinele pierdut', x: 312, y: 120, m: 100 }, et('sc', 'Și eu am un câine!', 160, 300, '#fecaca', 22), et('bn', 'Și ce s-a întâmplat apoi?', 464, 300, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Mara spune că i-e greu de când s-a mutat prietena ei. Ce îi spui?', var: ['Îți e dor de ea?', 'Și eu am o prietenă.', 'Hai să ne jucăm!'], corect: 'Îți e dor de ea?', bine: 'Foarte frumos! Întrebarea arată că te gândești la ce simte Mara, nu la tine.', rau: 'Întâi ne gândim la Mara: Îți e dor de ea? Despre noi sau despre joacă vorbim mai târziu.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ne gândim doar la ce vom răspunde și nu mai ascultăm restul. Răbdare! Răspunsul îl pregătim după ce celălalt a terminat.', s: { obiecte: [{ k: 'gand', e: '🤔', l: 'mă grăbesc să răspund', x: 312, y: 140, m: 110 }, et('sc', 'Întâi ascult, apoi răspund.', 312, 310, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Și ceva important. Unor copii le e greu să privească în ochi. Ei pot asculta foarte bine privind spre gură sau spre mâini. Fiecare ascultă în felul lui, iar noi nu judecăm pe nimeni.', s: { obiecte: [{ k: 'gand', e: '🙂', l: 'privesc spre față', x: 200, y: 140, m: 100 }, { k: 'man', e: '👐', l: 'sau spre mâini', x: 424, y: 140, m: 100 }, et('sc', 'Fiecare ascultă în felul lui.', 312, 310, '#fbcfe8', 24)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Când e rândul nostru să vorbim, contează volumul vocii. Avem șoapta, vocea de bancă, vocea de clasă și vocea de afară. Le alegem după loc.', s: { obiecte: VOCI } },
  { c: 'B', q: { text: 'Lucrezi în pereche cu colegul de bancă. Ce voce folosești?', var: ['vocea de bancă', 'vocea de afară', 'strigătul'], corect: 'vocea de bancă', bine: 'Corect! Vă auziți voi doi, iar ceilalți colegi pot lucra liniștiți.', rau: 'Când lucrăm în pereche, folosim vocea de bancă: ne aude doar colegul, iar ceilalți pot lucra.' }, s: { obiecte: cu(VOCI, 'v2', { lumina: true, bg: '#bbf7d0' }) } },
  { c: 'B', poza: 'arata', t: 'Contează și tonul, adică felul în care sună vorbele. Aceeași rugăminte poate suna prietenos sau răstit. Un ton calm îi face pe ceilalți să ne asculte cu drag.', s: { obiecte: [et('t1', '🙂 Îmi dai creionul, te rog?', 312, 120, '#bbf7d0', 26), et('t2', '😠 Dă-mi creionul!', 312, 250, '#fecaca', 26)] } },
  { c: 'B', poza: 'arata', t: 'La telefon, cel care vorbește nu ne vede. Atunci arătăm că ascultăm prin vorbe: da, înțeleg, și ce a mai fost? Și nu facem altceva în timp ce vorbim.', s: { obiecte: [{ k: 'tel', e: '📞', l: 'la telefon', x: 312, y: 130, m: 110 }, et('da', 'Da, înțeleg. Și ce a mai fost?', 312, 300, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Când discutăm în cerc, ne ajută obiectul vorbitorului. Poate fi o jucărie sau o minge mică. Vorbește doar cine îl ține, ceilalți ascultă, apoi îl dă mai departe.', s: { obiecte: [{ k: 'urs', e: '🧸', l: 'obiectul vorbitorului', x: 312, y: 140, m: 120 }, et('reg', 'Vorbește doar cine îl ține.', 312, 310, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'În cerc, Radu ține obiectul vorbitorului. Ce fac ceilalți?', var: ['ascultă', 'vorbesc toți', 'strigă'], corect: 'ascultă', bine: 'Bravo! Când Radu termină, dă obiectul mai departe și vine rândul altcuiva.', rau: 'Cine ține obiectul vorbește, iar ceilalți ascultă. Fiecare își așteaptă rândul.' } },
  { c: 'C', poza: 'bucuros', t: 'Diseară, acasă, ascult până la capăt ce îmi povestește cineva drag. Apoi pun o întrebare despre ziua lui.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: ascultăm cu urechile, cu ochii, cu tot corpul și cu mintea.', s: { obiecte: [], card: { titlu: '⭐ Ascultarea activă', randuri: ['Privesc spre cel care vorbește.', 'Mă întorc spre el și nu mă foiesc.', 'Nu întrerup, aștept să termine.', 'Spun cu vorbele mele sau pun o întrebare.', 'Aleg vocea potrivită locului.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ascultăm activ: privim spre vorbitor, stăm întorși spre el, nu întrerupem și arătăm că am înțeles.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Când cineva vorbește, mă uit...', null, 'spre fața lui', ['pe geam', 'în caiet'], 'Contactul vizual înseamnă să privim spre cel care vorbește.'),
    b('Ce facem când colegul vorbește?', null, 'așteptăm să termine', ['îl întrerupem', 'vorbim peste el']),
    b('Postura este...', null, 'felul în care stăm', ['tonul vocii', 'o întrebare'], 'Postura este felul în care stă corpul nostru.'),
    // mediu
    e('🤫 Ce voce folosim la bibliotecă?', 'Ce voce folosim la bibliotecă?', 'șoapta', ['vocea de afară', 'strigătul'], 'Alegem vocea după loc: la bibliotecă vorbim în șoaptă.'),
    e('Colegul spune: Mi s-a rupt creionul. Ce arată că ai ascultat?', null, 'Vrei unul de la mine?', ['Eu am multe creioane.', 'Ce frumos e afară!'], 'Răspunsul bun e chiar despre ce a spus colegul.'),
    e('Ți-a fugit gândul și n-ai auzit. Ce spui?', null, 'Poți să repeți?', ['Nu-mi pasă.', 'Gata, am înțeles.'], 'Spunem sincer că ne-a fugit gândul și rugăm să ni se repete.'),
    // de gândire
    e('Vorbești la telefon cu cineva drag. Cum arăți că asculți?', null, 'spun: da, înțeleg', ['tac tot timpul', 'mă joc pe tabletă'], 'La telefon nu ne vede nimeni, așa că arătăm prin vorbe că ascultăm.'),
    e('În cerc, cine are voie să vorbească?', null, 'cine ține obiectul', ['cine strigă tare', 'toți deodată'], 'Vorbește doar cine ține obiectul vorbitorului, apoi îl dă mai departe.'),
  ];
}
