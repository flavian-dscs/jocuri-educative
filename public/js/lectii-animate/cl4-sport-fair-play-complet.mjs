// Educație fizică, clasa a IV-a (varianta Aprofundată): Fair-play. Ce înseamnă (joc cinstit, respect pentru reguli,
// coechipieri, adversari, arbitri, spectatori); formele lui în întreceri (regulile și decizia arbitrului, fără trișat
// și fără simulare, recunoaștem greșeala, mingea trimisă afară pentru un jucător lovit și dată înapoi, jucăm până la
// final) și în activitățile fără clasament; încurajarea coechipierilor; felicitarea adversarilor, câștigătorul modest și
// învinsul care felicită; premiul de fair-play; fete și băieți: aceleași șanse, fără sporturi „de fete” sau „de băieți”,
// fără vorbe jignitoare; exersăm pe situații; capcane; aplicăm: turneul clasei cu reguli de fair-play. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-fair-play-complet', baza: 'cl4-sport-fair-play', titlu: 'Fair-play: respect pentru coechipieri, adversari și arbitri', icon: '🤝', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-fair-play'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y, m = 80) => ({ k, e, l, x, y, m, cls: 'ingust' });
const RESPECT = [ob('re', '📜', 'regulile', 104, 110), ob('co', '🧑‍🤝‍🧑', 'coechipierii', 260, 110), ob('ad', '🤝', 'adversarii', 416, 110), ob('ar', '🧑‍⚖️', 'arbitrii', 520, 250), ob('sp', '👏', 'spectatorii', 208, 250)];
const INTRECERE = coloanaCuv([['i1', '✅ respect regulile și arbitrul'], ['i2', '✅ nu trișez, nu simulez'], ['i3', '✅ recunosc greșeala mea'], ['i4', '✅ ajut adversarul căzut'], ['i5', '✅ joc până la final']], 60, { m: 21, bg: '#dcfce7' }, 62);
const FARA = coloanaCuv([['a1', '🔁 îmi aștept rândul'], ['a2', '⚽ împart mingile și materialele'], ['a3', '🤲 ajut colegul care învață mai greu'], ['a4', '🙂 nu râd de greșeli']], 80, { m: 22, bg: '#e0f2fe' }, 66);
const INCURAJ = coloanaCuv([['n1', '„Bună pasă, Ana!”'], ['n2', '„Nu-i nimic, Dan, mai încercăm!”'], ['n3', '👏 aplauze · ✋ bate palma · 👍']], 90, { m: 22, bg: '#fef9c3' }, 72);
const FINALUL = coloanaCuv([['f1', '🧍🧍🧍 ne aliniem'], ['f2', '🤝 strângem mâna'], ['f3', '„Felicitări! Joc frumos!”'], ['f4', '👏 aplaudăm adversarii']], 80, { m: 22, bg: '#e0f2fe' }, 66);
const GRESELI = coloanaCuv([['x1', '❌ trișez dacă nu vede arbitrul'], ['x2', '❌ pasez doar prietenilor'], ['x3', '❌ râd de cei care au pierdut'], ['x4', '❌ mă las bătut, nu mai alerg'], ['x5', '❌ fair-play doar când câștig']], 60, { m: 20, bg: '#fee2e2' }, 62);
const TURNEU = coloanaCuv([['t1', '1. Echipe mixte, trase la sorți'], ['t2', '2. Salutul la început'], ['t3', '3. Regulile și arbitrul, respectate'], ['t4', '4. Felicitări la final'], ['t5', '5. Un gest frumos al adversarului']], 60, { m: 20, bg: '#fef9c3' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja să încurajezi colegii pe nume și să strângi mâna adversarilor la final. Azi aflăm ce înseamnă, de fapt, fair-play, cum îl arătăm în întreceri și în joacă și cum jucăm împreună, fete și băieți, cu același respect.', s: { obiecte: [ob('fp', '🤝', 'fair-play', 312, 160, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Fair-play înseamnă doar să nu faci fault, nu?' },
  { c: 'B', poza: 'arata', t: 'E mult mai mult. Fair-play e felul în care te porți cu toți cei din jocul tău, chiar și atunci când nu te vede nimeni.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Fair-play sunt două cuvinte englezești, citite fer plei, care înseamnă joc cinstit. Cine are fair-play respectă regulile, coechipierii, adversarii, arbitrii și spectatorii.', s: { obiecte: RESPECT } },
  { c: 'B', poza: 'arata', t: 'În întreceri, fair-play înseamnă să respecți regulile și decizia arbitrului, să nu trișezi și să nu simulezi un fault. Simularea înseamnă să te prefaci că ai fost lovit, ca să păcălești arbitrul.', s: { obiecte: cu(INTRECERE, ['i1', 'i2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai înseamnă să recunoști greșeala ta, chiar dacă arbitrul n-a văzut-o. De exemplu, spui: Mingea a ieșit de la mine. Și îl ajuți să se ridice pe un adversar care a căzut.', s: { obiecte: cu(INTRECERE, ['i3', 'i4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este simularea?', var: ['te prefaci că ai fost lovit', 'joci foarte bine', 'încurajezi un coleg'], corect: 'te prefaci că ai fost lovit', bine: 'Corect! Simularea încearcă să păcălească arbitrul, deci nu e fair-play.', rau: 'Simularea înseamnă să te prefaci că ai fost lovit, ca să păcălești arbitrul. Nu e fair-play.' } },
  { c: 'B', poza: 'arata', t: 'Un gest cunoscut la fotbal: când un jucător s-a lovit și rămâne jos, echipa cu mingea o trimite afară, ca să poată fi ajutat. După ce jocul reîncepe, adversarii le dau mingea înapoi.', s: { obiecte: [ob('fot', '⚽', 'mingea trimisă afară', 200, 150, 100), ob('inap', '🔄', 'și dată înapoi', 424, 150, 100)] } },
  { c: 'C', poza: 'gandeste', t: 'De ce le dau mingea înapoi?' },
  { c: 'B', poza: 'arata', t: 'Pentru că cealaltă echipă a renunțat la minge ca să-i ajute coechipierul. Ar fi nedrept să profite de gestul lor frumos.' },
  { c: 'B', poza: 'arata', t: 'Fair-play înseamnă și să joci până la final, cu toată puterea, chiar dacă scorul e mare. Așa îți respecți și adversarul, și echipa.', s: { obiecte: cu(INTRECERE, 'i5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Fair-play arătăm și când nu e nicio întrecere: la încălzire, la exercițiile în perechi, la jocurile fără clasament. Ne așteptăm rândul, împărțim materialele, îl ajutăm pe cel care învață mai greu și nu râdem de greșeli.', s: { obiecte: FARA } },
  { c: 'B', q: { text: 'La exercițiile în perechi, colegul tău nu reușește o mișcare. Ce faci?', var: ['îi arăt din nou, cu răbdare', 'râd de el', 'îmi caut alt coleg'], corect: 'îi arăt din nou, cu răbdare', bine: 'Bravo! Și fără clasament, fair-play înseamnă să ne ajutăm.', rau: 'Fair-play arătăm și în joacă: îl ajuți cu răbdare, fără să râzi.' } },
  { c: 'B', poza: 'arata', t: 'Pe coechipieri îi încurajăm cu numele lor și cu fapta bună. După o greșeală le spunem o vorbă bună, nu le facem reproșuri. Ajută și gesturile: aplauzele, bătutul palmei, degetul mare ridicat.', s: { obiecte: INCURAJ } },
  { c: 'B', q: { text: 'Colegul tău a ratat o pasă ușoară. Ce îi spui?', var: ['Nu-i nimic, Dan, mai încercăm!', 'Din cauza ta pierdem!', 'Nu-ți mai dau mingea.'], corect: 'Nu-i nimic, Dan, mai încercăm!', bine: 'Bravo! O vorbă bună îl ajută să joace mai bine.', rau: 'Reproșurile îl întristează și îl fac să greșească din nou. O vorbă bună, cu numele lui, îl ajută.' } },
  { c: 'B', poza: 'arata', t: 'La final, echipele se aliniază, își strâng mâna și își spun: Felicitări, joc frumos! Câștigătorul se bucură fără să râdă de nimeni. Învinsul îl felicită sincer pe cel care a câștigat.', s: { obiecte: FINALUL } },
  { c: 'B', poza: 'arata', t: 'Multe competiții dau și un premiu de fair-play, echipei care s-a purtat cel mai frumos. La unele competiții de copii, arbitrul poate arăta chiar un cartonaș verde, pentru un gest de fair-play.', s: { obiecte: [ob('ver', '🟩', 'cartonașul verde', 200, 150, 100), ob('pre', '🏆', 'premiul de fair-play', 424, 150, 100)] } },
  { c: 'B', poza: 'arata', t: 'Fetele și băieții au aceleași șanse la ora de sport. Jucăm în echipe mixte, pasăm oricui e liber și oricine poate fi căpitan. Nu există sporturi doar de fete sau doar de băieți.', s: { obiecte: [ob('fb', '👧👦', 'aceleași șanse', 312, 160, 110)] } },
  { c: 'B', poza: 'arata', t: 'La competițiile oficiale, fetele și băieții concurează de multe ori separat, pentru că, pe măsură ce cresc, corpul lor se dezvoltă diferit. Dar respectul e același. Și nu folosim vorbe care jignesc, ca Joci ca o fată.' },
  { c: 'B', q: { text: 'Care propoziție respectă diferențele de gen?', var: ['Oricine poate juca fotbal sau dans.', 'Fotbalul e doar pentru băieți.', 'Fetele nu pot fi căpitani.'], corect: 'Oricine poate juca fotbal sau dans.', bine: 'Corect! Fiecare copil alege sportul care îi place.', rau: 'Nu există sporturi doar de fete sau doar de băieți. Oricine poate alege sportul care îi place.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să judecăm câteva situații. La minibaschet, Mara atinge mingea ultima înainte să iasă din teren. Arbitrul dă mingea echipei ei.', s: { obiecte: [ob('bas', '🏀', 'mingea a ieșit', 312, 160, 110)] } },
  { c: 'B', q: { text: 'Ce face Mara, dacă are fair-play?', var: ['spune că mingea a ieșit de la ea', 'tace și joacă mai departe', 'se ceartă cu adversarii'], corect: 'spune că mingea a ieșit de la ea', bine: 'Bravo! Recunoaște greșeala, iar arbitrul poate corecta decizia.', rau: 'Cine are fair-play își recunoaște greșeala, chiar dacă arbitrul n-a văzut.' } },
  { c: 'B', poza: 'arata', t: 'Acum altă situație. La ștafetă, echipa lui Victor pierde la mare distanță. Victor vrea să se oprească din alergat.' },
  { c: 'C', poza: 'bucuros', t: 'Eu i-aș spune: Hai, Victor, alergăm până la capăt! Așa respectăm și echipa, și adversarii.' },
  { c: 'B', q: { text: 'Adversarul tău câștigă cursa. Ce gest e de fair-play?', var: ['îl felicit și îi strâng mâna', 'spun că a avut noroc', 'plec fără să spun nimic'], corect: 'îl felicit și îi strâng mâna', bine: 'Corect! Felicitarea sinceră arată respect.', rau: 'Fair-play înseamnă să-l feliciți sincer pe cel care a câștigat și să-i strângi mâna.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Unii cred că pot trișa când nu vede arbitrul. Alții pasează doar prietenilor lor.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unii câștigători râd de cei care au pierdut. Unii jucători se lasă bătuți și nu mai aleargă. Iar alții au fair-play doar când câștigă.', s: { obiecte: cu(GRESELI, ['x3', 'x4', 'x5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Arbitrul nu se uită, iar tu poți tăia traseul. Ce faci?', var: ['parcurg tot traseul', 'tai traseul, nu vede nimeni', 'mă opresc din joc'], corect: 'parcurg tot traseul', bine: 'Bravo! Fair-play înseamnă să fii cinstit și când nu te vede nimeni.', rau: 'Un câștig prin trișat nu e un câștig adevărat. Parcurgi tot traseul, chiar dacă nu te vede nimeni.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă arbitrul a greșit decizia împotriva noastră?' },
  { c: 'B', poza: 'arata', t: 'Și arbitrii greșesc uneori. Acceptăm decizia. Doar căpitanul poate întreba, calm și politicos, iar jocul continuă.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să pregătim turneul clasei cu reguli de fair-play. Facem echipe mixte, prin tragere la sorți, începem cu un salut, respectăm regulile și arbitrul și ne felicităm la final.', s: { obiecte: TURNEU } },
  { c: 'B', poza: 'arata', t: 'O idee frumoasă: după fiecare meci, fiecare echipă spune un gest frumos al adversarilor. La sfârșitul turneului dăm premiul de fair-play.', s: { obiecte: cu(TURNEU, 't5', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum facem echipele corect pentru turneu?', var: ['mixte, prin tragere la sorți', 'doar băieți cu băieți', 'cei mai buni într-o echipă'], corect: 'mixte, prin tragere la sorți', bine: 'Corect! Așa echipele sunt echilibrate și nimeni nu e ales ultimul.', rau: 'Echipele mixte, trase la sorți, sunt echilibrate și nimeni nu se simte lăsat la urmă.' } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, când te uiți la un meci cu familia, caută gesturile de fair-play și povestește-le la ora de sport.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă fair-play.', s: { obiecte: [], card: { titlu: '⭐ Fair-play', randuri: ['Joc cinstit, cu respect pentru toți', 'Regulile și decizia arbitrului, respectate', 'Nu trișez, nu simulez, îmi recunosc greșeala', 'Fair-play și în joacă, nu doar în întreceri', 'Încurajez coechipierii, felicit adversarii', 'Fete și băieți: aceleași șanse, același respect'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fair-play înseamnă joc cinstit: respectăm regulile și arbitrul, nu trișăm și nu simulăm, ne recunoaștem greșelile, încurajăm coechipierii, felicităm adversarii și le dăm tuturor aceleași șanse.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Fair-play înseamnă...', null, 'joc cinstit', ['joc rapid', 'joc fără arbitru']),
    b('Un adversar a căzut. Ce faci?', null, 'îl ajut să se ridice', ['trec mai departe', 'râd de el']),
    b('La final, adversarilor le spunem...', null, 'Felicitări, joc frumos!', ['Ați avut noroc!', 'Data viitoare vă batem!']),
    // mediu
    e('Să te prefaci că ai fost lovit se numește...', null, 'simulare', ['încurajare', 'avantaj']),
    e('La fotbal, un jucător s-a lovit. Echipa cu mingea...', null, 'trimite mingea afară', ['atacă repede', 'cere penalti'], 'Mingea trimisă afară oprește jocul ca jucătorul să fie ajutat. Apoi adversarii o dau înapoi.'),
    e('Fair-play arătăm...', null, 'și în întreceri, și în joacă', ['doar în meciuri', 'doar când câștigăm']),
    e('„Joci ca o fată!” este...', 'Joci ca o fată. Ce fel de vorbă este?', 'o vorbă care jignește', ['o încurajare', 'o regulă']),
    // de gândire
    e('Echipa ta pierde la mare diferență. Ce e fair-play?', null, 'joc până la final', ['mă opresc din joc', 'mă cert cu arbitrul'], 'Jucând până la final îți respecți echipa și adversarii.'),
    e('Adversarii au trimis mingea afară ca să fie ajutat colegul tău. Ce faceți voi?', null, 'le dăm mingea înapoi', ['atacăm repede', 'păstrăm mingea'], 'Ar fi nedrept să profităm de gestul lor frumos.'),
    e('De ce concurează uneori separat fetele și băieții la competițiile oficiale?', null, 'corpul lor se dezvoltă diferit', ['fetele nu au voie să facă sport', 'băieții nu au voie să danseze'], 'Odată cu creșterea, corpul fetelor și al băieților se dezvoltă diferit. Respectul rămâne același.'),
  ];
}
