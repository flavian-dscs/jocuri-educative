// Educație fizică, clasa a IV-a (varianta Completă / Integrală): toată lecția despre fair-play, spusă concis.
// Ce știm deja (strângem mâna la final, încurajarea precisă, simularea nu e fair-play). Ce este fair-play-ul: joc
// cinstit, respect pentru reguli, coechipieri, adversari, arbitri, spectatori și pentru tine însuți. Fair-play în
// întreceri: regulile și decizia arbitrului, fără trișat și fără simulare, recunoașterea greșelii, ajutorul pentru
// adversarul căzut, mingea trimisă afară și dată înapoi, jocul până la final. Fair-play în activitățile fără clasament.
// Încurajarea coechipierilor și felicitarea adversarilor (câștigătorul modest, învinsul care felicită, premiul de
// fair-play). Fete și băieți împreună (CS 3.1): aceleași șanse, fără sporturi „de fete” sau „de băieți”, fără vorbe
// jignitoare, de ce concurează uneori separat; respectul pentru orice diferență. Capcane. Aplicăm: turneul clasei.
// Variantele: cl4-sport-fair-play (De bază) și -complet (Aprofundată). Programa: 4-educatie-fizica-fair-play.
// Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-fair-play-integral', baza: 'cl4-sport-fair-play', titlu: 'Fair-play: respect pentru coechipieri, adversari și arbitri', icon: '🤝', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-fair-play'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este fair-play-ul', 'Fair-play în întreceri', 'Fair-play în joacă', 'Încurajăm și felicităm', 'Fete și băieți, împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y, m = 80) => ({ k, e, l, x, y, m, cls: 'ingust' });
const STIM = coloanaCuv([['k1', '🤝 la final strângem mâna'], ['k2', '„Bună apărare, Ioana!”'], ['k3', '❌ simularea nu e fair-play']], 90, { m: 22, bg: '#fef9c3' }, 72);
const RESPECT = [ob('re', '📜', 'regulile', 104, 110), ob('co', '🧑‍🤝‍🧑', 'coechipierii', 260, 110), ob('ad', '🤝', 'adversarii', 416, 110), ob('ar', '🧑‍⚖️', 'arbitrii', 520, 250), ob('sp', '👏', 'spectatorii', 208, 250)];
const INTRECERE = coloanaCuv([['i1', '✅ respect regulile și arbitrul'], ['i2', '✅ nu trișez, nu simulez'], ['i3', '✅ recunosc greșeala mea'], ['i4', '✅ ajut adversarul căzut'], ['i5', '✅ joc până la final']], 60, { m: 21, bg: '#dcfce7' }, 62);
const FARA = coloanaCuv([['a1', '🔁 îmi aștept rândul'], ['a2', '⚽ împart mingile și materialele'], ['a3', '🤲 ajut colegul care învață mai greu'], ['a4', '🙂 nu râd de greșeli'], ['a5', '🧹 strângem materialele împreună']], 60, { m: 21, bg: '#e0f2fe' }, 62);
const INCURAJ = coloanaCuv([['n1', '„Bună pasă, Ana!”'], ['n2', '„Nu-i nimic, Dan, mai încercăm!”'], ['n3', '👏 aplauze · ✋ bate palma · 👍']], 90, { m: 22, bg: '#fef9c3' }, 72);
const FINALUL = coloanaCuv([['f1', '🧍🧍🧍 ne aliniem'], ['f2', '🤝 strângem mâna'], ['f3', '„Felicitări! Joc frumos!”'], ['f4', '👏 aplaudăm adversarii']], 80, { m: 22, bg: '#e0f2fe' }, 66);
const GRESELI = coloanaCuv([['x1', '❌ trișez dacă nu vede arbitrul'], ['x2', '❌ pasez doar prietenilor'], ['x3', '❌ râd de cei care au pierdut'], ['x4', '❌ mă las bătut, nu mai alerg'], ['x5', '❌ fair-play doar când câștig']], 60, { m: 20, bg: '#fee2e2' }, 62);
const TURNEU = coloanaCuv([['t1', '1. Echipe mixte, trase la sorți'], ['t2', '2. Salutul la început'], ['t3', '3. Regulile și arbitrul, respectate'], ['t4', '4. Felicitări la final'], ['t5', '5. Un gest frumos al adversarului']], 60, { m: 20, bg: '#fef9c3' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi parcurgem toată lecția despre fair-play: ce înseamnă, cum îl arătăm în întreceri și în joacă, cum încurajăm coechipierii, cum felicităm adversarii și cum jucăm împreună, fete și băieți, cu același respect.', s: { obiecte: [ob('fp', '🤝', 'fair-play', 312, 160, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Am auzit cuvântul ăsta la meciuri. Dar ce înseamnă, de fapt?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai făcut deja fair-play, chiar dacă nu i-ai spus așa. Știi că la final ne strângem mâna, că încurajăm un coleg spunându-i pe nume ce a făcut bine și că simularea, adică prefăcătoria, nu e corectă.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Care încurajare îi spune colegului exact ce a făcut bine?', var: ['Bună apărare, Ioana!', 'Hai, mă!', 'Grăbește-te!'], corect: 'Bună apărare, Ioana!', bine: 'Corect! Numele colegului și fapta lui bună.', rau: 'Încurajarea precisă spune numele colegului și ce a făcut bine: Bună apărare, Ioana!' } },
  { c: 'B', q: { text: 'Ce facem la finalul unei întreceri?', var: ['ne strângem mâna', 'plecăm repede', 'ne certăm pe scor'], corect: 'ne strângem mâna', bine: 'Bravo! Și ne spunem: Joc frumos!', rau: 'La final, echipele își strâng mâna și își spun: Joc frumos!' } },

  // Ce este fair-play-ul
  { cap: 2, c: 'B', poza: 'arata', t: 'Fair-play sunt două cuvinte englezești, citite fer plei. Înseamnă joc cinstit. E felul în care te porți cu toți cei din jocul tău, chiar și când nu te vede nimeni.', s: { obiecte: [ob('fp', '🤝', 'fair-play = joc cinstit', 312, 160, 120)] } },
  { c: 'B', poza: 'arata', t: 'Cine are fair-play respectă regulile, coechipierii, adversarii, arbitrii și spectatorii. Și se respectă pe sine: joacă cinstit ca să fie mândru de ce a reușit.', s: { obiecte: RESPECT } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu e de ajuns să nu faci fault?' },
  { c: 'B', poza: 'arata', t: 'Nu. Poți respecta toate regulile și totuși să râzi de un coleg sau să nu-i pasezi niciodată. Fair-play înseamnă reguli respectate plus purtare frumoasă.' },
  { c: 'B', q: { text: 'Ce înseamnă fair-play?', var: ['joc cinstit, cu respect pentru toți', 'să câștigi oricum', 'să nu faci niciodată fault, atât'], corect: 'joc cinstit, cu respect pentru toți', bine: 'Corect! Reguli respectate și purtare frumoasă.', rau: 'Fair-play e mai mult decât lipsa faultului: înseamnă joc cinstit, cu respect pentru toți.' } },

  // Fair-play în întreceri
  { cap: 3, c: 'B', poza: 'arata', t: 'În întreceri, fair-play înseamnă întâi să respecți regulile și decizia arbitrului. Nu trișezi: pornești doar la semnal, parcurgi tot traseul și nu simulezi, adică nu te prefaci că ai fost lovit.', s: { obiecte: cu(INTRECERE, ['i1', 'i2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai înseamnă să-ți recunoști greșeala, chiar dacă arbitrul n-a văzut-o, de exemplu: Mingea a ieșit de la mine. Și să ajuți un adversar care a căzut să se ridice.', s: { obiecte: cu(INTRECERE, ['i3', 'i4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Arbitrul n-a văzut că mingea a ieșit de la tine. Ce faci?', var: ['spun că a ieșit de la mine', 'tac', 'spun că a fost adversarul'], corect: 'spun că a ieșit de la mine', bine: 'Bravo! Cinstea contează și când nu te vede nimeni.', rau: 'Fair-play înseamnă să-ți recunoști greșeala, chiar dacă arbitrul n-a văzut-o.' } },
  { c: 'B', poza: 'arata', t: 'Un gest cunoscut la fotbal: când un jucător s-a lovit și rămâne jos, echipa cu mingea o trimite afară, ca să poată fi ajutat. După ce jocul reîncepe, adversarii le dau mingea înapoi.', s: { obiecte: [ob('fot', '⚽', 'mingea trimisă afară', 200, 150, 100), ob('inap', '🔄', 'și dată înapoi', 424, 150, 100)] } },
  { c: 'C', poza: 'gandeste', t: 'De ce le dau mingea înapoi?' },
  { c: 'B', poza: 'arata', t: 'Pentru că cealaltă echipă a renunțat la minge ca să-i ajute coechipierul. Ar fi nedrept să profite de gestul lor frumos.' },
  { c: 'B', poza: 'arata', t: 'Fair-play înseamnă și să joci până la final, cu toată puterea, chiar dacă scorul e mare. Așa îți respecți și adversarul, și echipa.', s: { obiecte: cu(INTRECERE, 'i5', { lumina: true }) } },
  { c: 'B', q: { text: 'Adversarii au trimis mingea afară ca să fie ajutat colegul tău. Ce faceți voi?', var: ['le dăm mingea înapoi', 'atacăm repede', 'păstrăm mingea'], corect: 'le dăm mingea înapoi', bine: 'Corect! Răspundem la un gest frumos cu un gest frumos.', rau: 'Adversarii au renunțat la minge ca să vă ajute. Le-o dați înapoi, altfel ar fi nedrept.' } },

  // Fair-play în joacă
  { cap: 4, c: 'B', poza: 'arata', t: 'Fair-play arătăm și când nu e nicio întrecere: la încălzire, la exercițiile în perechi, la jocurile fără clasament și la antrenament.', s: { obiecte: FARA } },
  { c: 'B', poza: 'arata', t: 'Ne așteptăm rândul, împărțim mingile și materialele, îl ajutăm cu răbdare pe cel care învață mai greu, nu râdem de greșeli și strângem împreună materialele la final.', s: { obiecte: cu(FARA, ['a1', 'a2', 'a3', 'a4', 'a5'], { lumina: true }) } },
  { c: 'B', q: { text: 'La exercițiile în perechi, colegul tău nu reușește o mișcare. Ce faci?', var: ['îi arăt din nou, cu răbdare', 'râd de el', 'îmi caut alt coleg'], corect: 'îi arăt din nou, cu răbdare', bine: 'Bravo! Și fără clasament, fair-play înseamnă să ne ajutăm.', rau: 'Fair-play arătăm și în joacă: îl ajuți cu răbdare, fără să râzi.' } },
  { c: 'B', q: { text: 'Sunt doar trei mingi pentru șase copii. Ce e corect?', var: ['ne jucăm pe rând, câte doi', 'le iau eu pe toate', 'le dau doar prietenilor'], corect: 'ne jucăm pe rând, câte doi', bine: 'Corect! Împărțim materialele, ca toți să se poată juca.', rau: 'Materialele se împart: lucrăm câte doi, pe rând, ca fiecare să aibă o minge.' } },

  // Încurajăm și felicităm
  { cap: 5, c: 'B', poza: 'arata', t: 'Pe coechipieri îi încurajăm cu numele lor și cu fapta bună. După o greșeală le spunem o vorbă bună, nu le facem reproșuri. Ajută și gesturile: aplauzele, bătutul palmei, degetul mare ridicat.', s: { obiecte: INCURAJ } },
  { c: 'B', q: { text: 'Colegul tău a ratat o pasă ușoară. Ce îi spui?', var: ['Nu-i nimic, Dan, mai încercăm!', 'Din cauza ta pierdem!', 'Nu-ți mai dau mingea.'], corect: 'Nu-i nimic, Dan, mai încercăm!', bine: 'Bravo! O vorbă bună îl ajută să joace mai bine.', rau: 'Reproșurile îl întristează și îl fac să greșească din nou. O vorbă bună, cu numele lui, îl ajută.' } },
  { c: 'B', poza: 'arata', t: 'La final, echipele se aliniază, își strâng mâna și își spun: Felicitări, joc frumos! Apoi aplaudă adversarii și publicul.', s: { obiecte: FINALUL } },
  { c: 'B', poza: 'arata', t: 'Câștigătorul se bucură, dar fără să râdă de nimeni, și îl felicită pe adversar pentru efort. Învinsul îl felicită sincer pe câștigător, chiar dacă e trist. Amândoi au fair-play.' },
  { c: 'B', poza: 'arata', t: 'Multe competiții dau un premiu de fair-play, echipei care s-a purtat cel mai frumos. La unele competiții de copii, arbitrul poate arăta chiar un cartonaș verde, pentru un gest de fair-play.', s: { obiecte: [ob('ver', '🟩', 'cartonașul verde', 200, 150, 100), ob('pre', '🏆', 'premiul de fair-play', 424, 150, 100)] } },
  { c: 'B', q: { text: 'Echipa ta a pierdut. Ce faci la final?', var: ['îi felicit pe câștigători', 'spun că au avut noroc', 'plec fără să salut'], corect: 'îi felicit pe câștigători', bine: 'Corect! Felicitarea sinceră arată că ești un sportiv adevărat.', rau: 'Și învinsul are fair-play: îi felicită sincer pe câștigători, chiar dacă e trist.' } },

  // Fete și băieți, împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'La ora de sport, fetele și băieții au aceleași șanse. Jucăm în echipe mixte, pasăm oricui e liber și oricine poate fi căpitan sau arbitru.', s: { obiecte: [ob('fb', '👧👦', 'aceleași șanse', 312, 160, 110)] } },
  { c: 'B', poza: 'arata', t: 'Nu există sporturi doar de fete sau doar de băieți. Fetele joacă fotbal și rugby, băieții fac gimnastică și dans. Fiecare alege ce îi place. Și nu folosim vorbe care jignesc, ca Joci ca o fată.' },
  { c: 'C', poza: 'gandeste', t: 'Atunci de ce, la competițiile mari, fetele și băieții concurează separat?' },
  { c: 'B', poza: 'arata', t: 'Pentru că, pe măsură ce cresc, corpul fetelor și al băieților se dezvoltă diferit. Separat, întrecerea e mai dreaptă. Dar respectul e același pentru toți.' },
  { c: 'B', poza: 'arata', t: 'Fair-play înseamnă să respectăm orice diferență: unii aleargă mai încet, alții sunt mai mici, alții învață mai greu o mișcare. Fiecare are ritmul lui și merită aceleași șanse.' },
  { c: 'B', q: { text: 'Care propoziție respectă diferențele de gen?', var: ['Oricine poate juca fotbal sau dans.', 'Fotbalul e doar pentru băieți.', 'Fetele nu pot fi căpitani.'], corect: 'Oricine poate juca fotbal sau dans.', bine: 'Corect! Fiecare copil alege sportul care îi place.', rau: 'Nu există sporturi doar de fete sau doar de băieți. Oricine poate alege sportul care îi place.' } },
  { c: 'B', q: { text: 'O colegă e liberă, aproape de poartă. Tu ai mingea. Ce faci?', var: ['îi pasez', 'caut un băiat', 'șutez de departe'], corect: 'îi pasez', bine: 'Bravo! Pasăm coechipierului liber, fată sau băiat.', rau: 'În echipă, toți au aceleași șanse. Pasezi coechipierului liber, fie fată, fie băiat.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. Unii cred că pot trișa când nu vede arbitrul. Alții pasează doar prietenilor. Unii câștigători râd de cei care au pierdut.', s: { obiecte: cu(GRESELI, ['x1', 'x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unii jucători se lasă bătuți și nu mai aleargă. Iar alții au fair-play doar când câștigă și se supără când pierd.', s: { obiecte: cu(GRESELI, ['x4', 'x5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Arbitrul nu se uită, iar tu poți tăia traseul. Ce faci?', var: ['parcurg tot traseul', 'tai traseul, nu vede nimeni', 'mă opresc din joc'], corect: 'parcurg tot traseul', bine: 'Bravo! Fair-play înseamnă să fii cinstit și când nu te vede nimeni.', rau: 'Un câștig prin trișat nu e un câștig adevărat. Parcurgi tot traseul, chiar dacă nu te vede nimeni.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă arbitrul a greșit decizia împotriva noastră?' },
  { c: 'B', poza: 'arata', t: 'Și arbitrii greșesc uneori. Acceptăm decizia. Doar căpitanul poate întreba, calm și politicos, iar jocul continuă.' },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Să pregătim turneul clasei cu reguli de fair-play. Facem echipe mixte, prin tragere la sorți, începem cu un salut, respectăm regulile și arbitrul și ne felicităm la final.', s: { obiecte: TURNEU } },
  { c: 'B', poza: 'arata', t: 'După fiecare meci, fiecare echipă spune un gest frumos al adversarilor. La sfârșitul turneului, clasa dă premiul de fair-play.', s: { obiecte: cu(TURNEU, 't5', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum facem echipele corect pentru turneu?', var: ['mixte, prin tragere la sorți', 'doar băieți cu băieți', 'cei mai buni într-o echipă'], corect: 'mixte, prin tragere la sorți', bine: 'Corect! Așa echipele sunt echilibrate și nimeni nu e ales ultimul.', rau: 'Echipele mixte, trase la sorți, sunt echilibrate și nimeni nu se simte lăsat la urmă.' } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, când te uiți la un meci cu familia, caută gesturile de fair-play și povestește-le la ora de sport.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată, ca să ții minte tot.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Fair-play înseamnă joc cinstit, cu respect pentru toți.', 'Respectăm regulile, coechipierii, adversarii, arbitrii și spectatorii.', 'Nu trișăm, nu simulăm, ne recunoaștem greșeala.', 'Ajutăm adversarul căzut și jucăm până la final.', 'Fair-play și în joacă: rândul, materialele, răbdarea.', 'Încurajăm coechipierii; la final, felicităm adversarii.', 'Fete și băieți: aceleași șanse, același respect.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele de ținut minte.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['fair-play: joc cinstit, cu respect', 'a trișa: a înșela, a nu respecta regulile', 'simulare: te prefaci că ai fost lovit', 'adversar: cel cu care te întreci', 'echipă mixtă: cu fete și băieți'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Fair-play înseamnă joc cinstit, cu respect pentru reguli, coechipieri, adversari, arbitri și spectatori.',
    'În întreceri: respectăm decizia arbitrului, nu trișăm, nu simulăm și ne recunoaștem greșeala.',
    'Ajutăm adversarul căzut; la fotbal, mingea trimisă afară pentru un jucător lovit se dă înapoi.',
    'Fair-play arătăm și în activitățile fără clasament: așteptăm rândul, împărțim materialele, ne ajutăm.',
    'Încurajăm coechipierii cu numele lor și fapta bună; după o greșeală spunem o vorbă bună.',
    'La final ne strângem mâna și felicităm adversarii; câștigătorul nu râde de nimeni.',
    'Fetele și băieții au aceleași șanse; nu există sporturi „de fete” sau „de băieți”.',
  ],
  cuvinte: [
    { cuvant: 'fair-play', sens: 'joc cinstit, cu respect pentru toți (se citește „fer plei”)' },
    { cuvant: 'a trișa', sens: 'a înșela, a nu respecta regulile jocului' },
    { cuvant: 'simulare', sens: 'prefăcătoria că ai fost lovit, ca să păcălești arbitrul' },
    { cuvant: 'adversar', sens: 'sportivul sau echipa cu care te întreci' },
    { cuvant: 'echipă mixtă', sens: 'echipă cu fete și băieți' },
  ],
  intrebari: [
    { q: 'Ce înseamnă fair-play?', r: 'Joc cinstit, cu respect pentru reguli, coechipieri, adversari și arbitri.' },
    { q: 'Ce faci dacă mingea a ieșit de la tine, dar arbitrul n-a văzut?', r: 'Recunosc că a ieșit de la mine.' },
    { q: 'Cum îți feliciți adversarii la final?', r: 'Le strâng mâna, le spun „Felicitări, joc frumos!” și îi aplaud.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fair-play înseamnă joc cinstit: respectăm regulile și arbitrul, nu trișăm și nu simulăm, ne recunoaștem greșelile, încurajăm coechipierii, felicităm adversarii și le dăm tuturor aceleași șanse.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Fair-play înseamnă...', null, 'joc cinstit', ['joc rapid', 'joc fără arbitru']),
    b('Un adversar a căzut. Ce faci?', null, 'îl ajut să se ridice', ['trec mai departe', 'râd de el']),
    b('La final, adversarilor le spunem...', null, 'Felicitări, joc frumos!', ['Ați avut noroc!', 'Data viitoare vă batem!']),
    b('Poate o fată să fie căpitanul echipei?', null, 'da, ca oricine', ['nu, niciodată'], 'Fetele și băieții au aceleași șanse la ora de sport.'),
    // mediu
    e('Să te prefaci că ai fost lovit se numește...', null, 'simulare', ['încurajare', 'avantaj']),
    e('Fair-play arătăm...', null, 'și în întreceri, și în joacă', ['doar în meciuri', 'doar când câștigăm']),
    e('Cum încurajezi un coleg care a greșit?', null, 'cu numele lui și o vorbă bună', ['îi fac reproșuri', 'nu-i mai pasez']),
    e('O echipă cu fete și băieți se numește...', null, 'echipă mixtă', ['echipă de rezervă', 'echipă adversă']),
    e('„Joci ca o fată!” este...', 'Joci ca o fată. Ce fel de vorbă este?', 'o vorbă care jignește', ['o încurajare', 'o regulă']),
    // de gândire
    e('Echipa ta pierde la mare diferență. Ce e fair-play?', null, 'joc până la final', ['mă opresc din joc', 'mă cert cu arbitrul'], 'Jucând până la final îți respecți echipa și adversarii.'),
    e('Adversarii au trimis mingea afară ca să fie ajutat colegul tău. Ce faceți voi?', null, 'le dăm mingea înapoi', ['atacăm repede', 'păstrăm mingea'], 'Ar fi nedrept să profităm de gestul lor frumos.'),
    e('De ce concurează uneori separat fetele și băieții la competițiile mari?', null, 'corpul lor se dezvoltă diferit', ['fetele nu au voie să facă sport', 'băieții nu au voie să danseze'], 'Odată cu creșterea, corpul fetelor și al băieților se dezvoltă diferit. Respectul rămâne același.'),
    e('Arbitrul nu vede, iar tu poți tăia traseul. Ce faci?', null, 'parcurg tot traseul', ['tai traseul', 'mă opresc'], 'Fair-play înseamnă să fii cinstit și când nu te vede nimeni.'),
  ];
}
