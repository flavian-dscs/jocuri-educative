// Muzică și mișcare, clasa a IV-a (varianta Integrală): Cântăm expresiv: nuanțe, tempo, gesturi — toată lecția de la
// școală, spusă concis. Ce știm deja: tare și încet, repede și rar; caracterul cântecului (de leagăn, vesel, de marș).
// Nuanțele, adică dinamica (pp, p, mf, f, ff; crescendo și decrescendo, cu semnele lor). Tempoul (lent, moderat, rapid;
// Adagio, Moderato, Allegro; accelerează, rărește), potrivit cu caracterul. Mimica și gesturile (mișcări care ilustrează
// textul). Cum cântăm corect: ținuta, respirația la sfârșitul versului, dicția, pornim împreună. Cântarea în colectiv,
// în grupuri (alternativ) și individual (solistul; solist și cor). Sceneta muzicală: planul de interpretare pentru „Iarnă
// albă” (cântec original de Noti). Capcane: tare nu e repede, forte nu e țipat, crescendo nu e accelerează, piano și
// pianul, grimasele. Semnele crescendo și decrescendo sunt desenate (SVG).
// Varianta De bază: cl4-muzica-cantam-expresiv. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-cantam-expresiv-integral', baza: 'cl4-muzica-cantam-expresiv', titlu: 'Cântăm expresiv: nuanțe, tempo, gesturi', icon: '🎤', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-cantam-expresiv'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Nuanțele', 'Tempoul', 'Mimica și gesturile', 'Cum cântăm corect', 'Împreună sau singur', 'Sceneta muzicală', 'Capcane', 'Fișa lecției'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const ALBT = (k, w, x, y, m = 18) => ({ k, w, m, c: '#ffffff', x, y });
const CARACTER = [ob('c1', '🌙', 'de leagăn: liniștit', 110, 140, 70), ob('c2', '🎉', 'vesel', 250, 140, 70), ob('c3', '🥁', 'de marș: hotărât', 390, 140, 70), ob('c4', '🍂', 'duios', 530, 140, 70)];
// Scara nuanțelor: de la foarte încet la foarte tare
const NUANTE = [['pp', 'pianissimo', 'foarte încet'], ['p', 'piano', 'încet'], ['mf', 'mezzoforte', 'potrivit de tare'], ['f', 'forte', 'tare'], ['ff', 'fortissimo', 'foarte tare']];
const nuante = (lum = []) => NUANTE.flatMap(([s, n, d], i) => [
  { k: `n${i}`, w: s, box: true, bg: lum.includes(i) ? GALBEN : '#fffbea', m: 24 + i * 6, x: 80 + i * 116, y: 150, lumina: lum.includes(i) },
  ALBT(`nn${i}`, n, 80 + i * 116, 215), ALBT(`nd${i}`, d, 80 + i * 116, 245, 16),
]);
// Semnele crescendo (se deschide) și decrescendo (se închide), 240 × 60
const furca = (deschide) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 60">${deschide ? '<path d="M10 30 L230 8 M10 30 L230 52"' : '<path d="M10 8 L230 30 M10 52 L230 30"'} stroke="${GALBEN}" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`)}`;
const FURCI = [{ k: 'cr', img: furca(true), m: 240, h: 60, x: 170, y: 140 }, { k: 'de', img: furca(false), m: 240, h: 60, x: 454, y: 140 }, et('crn', 'crescendo: tot mai tare', 170, 210), et('den', 'decrescendo: tot mai încet', 454, 210, ALBASTRU)];
const TEMPO = [['t1', '🐌', 'lent', 'Adagio'], ['t2', '🚶', 'moderat', 'Moderato'], ['t3', '🏃', 'rapid', 'Allegro']].flatMap(([k, e, l, it], i) => [ob(k, e, l, 120 + i * 192, 140), et(`${k}i`, it, 120 + i * 192, 240, '#fffbea', 22)]);
const SCHIMBA = [et('a1', 'accelerează: tot mai repede', 312, 120, ROZ, 24), et('a2', 'rărește: tot mai rar', 312, 210, ALBASTRU, 24)];
const FETE = [ob('f1', '😄', 'vesel', 120, 150, 80), ob('f2', '😌', 'duios', 312, 150, 80), ob('f3', '💪', 'hotărât', 504, 150, 80)];
const GESTURI = [ob('g1', '❄️', 'fulgii: degetele coboară', 120, 140, 70), ob('g2', '🛷', 'sania: ne legănăm', 312, 140, 70), ob('g3', '🙌', 'refrenul: brațele sus', 504, 140, 70)];
const TINUTA = [ob('t1', '🧍', 'spatele drept', 110, 130, 70), ob('t2', '👃', 'aer pe nas, liniștit', 250, 130, 70), ob('t3', '👄', 'cuvinte clare', 390, 130, 70), ob('t4', '👂', 'îi ascultăm pe ceilalți', 530, 130, 70), et('t5', 'respirăm la sfârșitul versului', 312, 270, GALBEN, 22)];
const MODURI = [ob('m1', '👥', 'în colectiv: toți', 110, 140, 70), ob('m2', '🔁', 'în grupuri: pe rând', 312, 140, 70), ob('m3', '🙋', 'individual: solistul', 514, 140, 70)];
// Planul de interpretare pentru „Iarnă albă”: partea, nuanța, tempoul, gestul
const PLAN = [['Strofa 1', 'p', 'moderat', 'fulgi: degetele coboară'], ['Refren', 'f', 'moderat', 'toți, brațele sus'], ['Strofa 2', 'mf', 'moderat', 'ne legănăm ca în sanie'], ['Refren final', 'cresc.', 'rărește la sfârșit', 'o plecăciune']];
const plan = (cate = 4, lum = -1) => [
  ...['Partea', 'Nuanța', 'Tempoul', 'Gestul'].map((w, j) => ({ k: `ph${j}`, w, m: 18, c: GALBEN, x: [80, 205, 330, 500][j], y: 50 })),
  ...PLAN.slice(0, cate).flatMap(([a, b, c, d], i) => [
    { ...et(`p${i}a`, a, 80, 105 + i * 64, i % 2 ? ALBASTRU : GALBEN, 18), lumina: i === lum },
    et(`p${i}b`, b, 205, 105 + i * 64, '#fffbea', 20), ALBT(`p${i}c`, c, 330, 105 + i * 64, 17), ALBT(`p${i}d`, d, 500, 105 + i * 64, 17),
  ]),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi parcurgem toată lecția despre cântatul expresiv: nuanțele, tempoul, mimica și gesturile, cum cântăm corect, împreună sau singuri, și o scenetă muzicală.', s: { obiecte: [ob('mic', '🎤', '', 312, 160, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu cânt toate cântecele la fel: tare și repede, ca să se termine mai repede!' },
  { c: 'B', poza: 'arata', t: 'Atunci un cântec de leagăn n-ar adormi pe nimeni! A cânta expresiv înseamnă a arăta, prin felul în care cânți, ce simte cântecul.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi de mult că sunetul poate fi tare sau încet, iar muzica poate merge repede sau rar. Știi și că fiecare cântec are un caracter: liniștit ca un cântec de leagăn, vesel, hotărât ca un marș sau duios.', s: { obiecte: CARACTER } },
  { c: 'C', poza: 'gandeste', t: 'Deci același fel de a cânta nu se potrivește la toate cântecele.' },
  { c: 'B', q: { text: 'Ce caracter are, de obicei, un cântec de leagăn?', var: ['liniștit', 'hotărât', 'zgomotos'], corect: 'liniștit', bine: 'Corect! Cântecul de leagăn e liniștit și duios, ca să adoarmă copilul.', rau: 'Marșul e hotărât. Cântecul de leagăn e liniștit, ca să adoarmă copilul.' }, s: { obiecte: CARACTER } },
  { c: 'B', q: { text: 'Ce înseamnă să cânți expresiv?', var: ['să arăți caracterul cântecului', 'să cânți cât mai tare', 'să cânți cât mai repede'], corect: 'să arăți caracterul cântecului', bine: 'Bravo! Cu nuanțe, tempo, mimică și gesturi.', rau: 'A cânta expresiv nu înseamnă doar tare sau repede. Înseamnă să arăți caracterul cântecului.' } },

  // Nuanțele
  { cap: 2, c: 'B', poza: 'arata', t: 'Tăria sunetului se arată prin nuanțe, iar toate nuanțele, împreună, formează dinamica. Numele lor sunt cuvinte italienești, scrise prescurtat. Piano înseamnă încet, mezzoforte, potrivit de tare, forte, tare.', s: { obiecte: nuante([1, 2, 3]) } },
  { c: 'B', poza: 'arata', t: 'Când litera e scrisă de două ori, mergem și mai departe: pianissimo înseamnă foarte încet, iar fortissimo, foarte tare.', s: { obiecte: nuante([0, 4]) } },
  { c: 'B', q: { text: 'Ce înseamnă pianissimo?', var: ['foarte încet', 'foarte tare', 'potrivit de tare'], corect: 'foarte încet', bine: 'Bravo! Pianissimo e cea mai încetă dintre nuanțele noastre.', rau: 'Piano înseamnă încet, iar pianissimo, cu litera scrisă de două ori, foarte încet.' }, s: { obiecte: nuante([0]) } },
  { c: 'B', poza: 'arata', t: 'Nuanța se poate schimba treptat. Semnul care se deschide este crescendo: tot mai tare. Semnul care se închide este decrescendo: tot mai încet.', s: { obiecte: FURCI } },
  { c: 'B', q: { text: 'Semnul se închide, ca un cioc. Ce facem?', var: ['cântăm tot mai încet', 'cântăm tot mai tare', 'ne oprim'], corect: 'cântăm tot mai încet', bine: 'Bravo! Este decrescendo.', rau: 'Semnul care se închide este decrescendo: sunetul devine tot mai încet.' }, s: { obiecte: FURCI } },
  { c: 'B', q: { text: 'Care nuanță e mai tare: mezzoforte sau forte?', var: ['forte', 'mezzoforte', 'sunt la fel'], corect: 'forte', bine: 'Corect! Mezzoforte e potrivit de tare, forte e tare.', rau: 'Mezzoforte înseamnă potrivit de tare. Forte e mai tare.' }, s: { obiecte: nuante([2, 3]) } },

  // Tempoul
  { cap: 3, c: 'B', poza: 'arata', t: 'Viteza cântecului este tempoul. Poate fi lent, moderat sau rapid. La începutul partiturii, compozitorii îl scriu adesea în italiană: Adagio înseamnă lent, Moderato, moderat, iar Allegro, rapid și vioi.', s: { obiecte: TEMPO } },
  { c: 'B', poza: 'arata', t: 'Tempoul se poate schimba treptat: muzica accelerează, adică se grăbește, sau rărește, adică încetinește. Multe cântece se răresc puțin la sfârșit, ca un tren care oprește în gară.', s: { obiecte: SCHIMBA } },
  { c: 'B', poza: 'arata', t: 'Tempoul se alege după caracter: cântecul de leagăn e lent, cântecul de joacă e rapid, iar marșul are tempoul pașilor, moderat.', s: { obiecte: CARACTER } },
  { c: 'B', q: { text: 'Ce tempo se potrivește unui marș?', var: ['moderat, ca pașii', 'foarte lent', 'cât mai rapid'], corect: 'moderat, ca pașii', bine: 'Corect! Marșul merge în tempoul pașilor.', rau: 'La marș pășim în ritmul muzicii, deci tempoul e moderat, ca mersul.' }, s: { obiecte: TEMPO } },
  { c: 'B', q: { text: 'Pe partitură scrie Allegro. Cum cântăm?', var: ['rapid și vioi', 'foarte lent', 'foarte încet'], corect: 'rapid și vioi', bine: 'Corect! Allegro înseamnă rapid și vioi.', rau: 'Allegro este un termen de tempo și înseamnă rapid, vioi. Lent ar fi Adagio.' }, s: { obiecte: TEMPO } },
  { c: 'B', q: { text: 'Cum se încheie frumos multe cântece?', var: ['rărind puțin la sfârșit', 'accelerând cât mai tare', 'oprindu-se brusc la jumătate'], corect: 'rărind puțin la sfârșit', bine: 'Bravo! O mică rărire la final sună ca un punct pus frumos.', rau: 'Multe cântece se încheie rărind puțin, ca trenul care oprește încet în gară.' } },

  // Mimica și gesturile
  { cap: 4, c: 'B', poza: 'arata', t: 'Cântăm și cu fața. Mimica, adică expresia feței, arată caracterul: zâmbet la cântecul vesel, privire blândă la cel duios, chip hotărât la marș.', s: { obiecte: FETE } },
  { c: 'B', poza: 'arata', t: 'Gesturile și mișcările de dans ilustrează textul: degetele coboară ca fulgii, corpul se leagănă ca o sanie, brațele se ridică la refrenul vesel. Ele se fac în ritmul cântecului.', s: { obiecte: GESTURI } },
  { c: 'C', poza: 'gandeste', t: 'Pot să fac și eu gesturi inventate de mine?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Doar să se potrivească cu textul și cu ritmul, iar toată clasa să le facă la fel.' },
  { c: 'B', q: { text: 'Ce gest se potrivește cu versul despre fulgii care cad ușor?', var: ['degetele coboară încet', 'bătăi puternice din picioare', 'salturi mari'], corect: 'degetele coboară încet', bine: 'Corect! Gestul arată ce spune versul.', rau: 'Fulgii cad ușor, deci gestul e blând: degetele coboară încet.' }, s: { obiecte: GESTURI } },

  // Cum cântăm corect
  { cap: 5, c: 'B', poza: 'arata', t: 'Ca să sune frumos, avem grijă de ținută: spatele drept, umerii relaxați, capul sus. Tragem aer liniștit, pe nas, fără să ridicăm umerii.', s: { obiecte: TINUTA } },
  { c: 'B', poza: 'arata', t: 'Respirăm la sfârșitul versului, nu în mijlocul cuvântului. Pronunțăm clar fiecare cuvânt, deschizând bine gura: aceasta este dicția. Și pornim toți deodată, la semnul dirijorului.', s: { obiecte: TINUTA } },
  { c: 'B', q: { text: 'Unde respirăm în versul: Fulgii cad din cer ușor?', var: ['după ușor, la sfârșitul versului', 'după ful', 'între cad și din'], corect: 'după ușor, la sfârșitul versului', bine: 'Bravo! Respirăm la sfârșitul versului.', rau: 'Nu rupem cuvintele și nici versul. Respirăm după ultimul cuvânt, ușor.' } },
  { c: 'B', q: { text: 'Cum stăm când cântăm?', var: ['cu spatele drept și umerii relaxați', 'aplecați în față', 'cu umerii ridicați'], corect: 'cu spatele drept și umerii relaxați', bine: 'Corect! Așa aerul intră ușor, iar vocea sună liber.', rau: 'Aplecați sau încordați, respirăm greu. Stăm drept, cu umerii relaxați.' } },

  // Împreună sau singur
  { cap: 6, c: 'B', poza: 'arata', t: 'Cântăm în mai multe feluri. În colectiv, toată clasa cântă aceeași melodie. În grupuri, cântăm pe rând: o grupă începe, alta îi răspunde. Individual, cântă un singur copil: solistul.', s: { obiecte: MODURI } },
  { c: 'B', poza: 'arata', t: 'Le putem și combina: solistul cântă strofa, iar toată clasa intră la refren. Când cântăm împreună, ne ascultăm unii pe alții, ca vocile să sune ca una singură.', s: { obiecte: MODURI } },
  { c: 'C', poza: 'bucuros', t: 'Ca la serbare: eu am cântat strofa singur, iar toți colegii au intrat la refren!' },
  { c: 'B', q: { text: 'Un copil cântă singur strofa. Cum se numește?', var: ['solist', 'dirijor', 'cor'], corect: 'solist', bine: 'Corect! Solistul cântă singur.', rau: 'Dirijorul conduce, corul cântă în grup. Cine cântă singur este solistul.' } },
  { c: 'B', q: { text: 'Grupa fetelor cântă un vers, grupa băieților îi răspunde. Cum cântăm?', var: ['în grupuri, pe rând', 'individual', 'toți deodată'], corect: 'în grupuri, pe rând', bine: 'Bravo! Grupele cântă alternativ, ca într-un dialog.', rau: 'Când o grupă începe și alta îi răspunde, cântăm în grupuri, pe rând.' } },

  // Sceneta muzicală
  { cap: 7, c: 'B', poza: 'arata', t: 'O scenetă muzicală îmbină cântecul, mișcarea și puțin joc de teatru. Facem întâi un plan de interpretare pentru cântecul meu, Iarnă albă. Prima strofă vorbește despre fulgi care cad ușor, deci o cântăm piano.', s: { obiecte: plan(1, 0) } },
  { c: 'B', q: { text: 'Refrenul e vesel și îl cântă toată clasa. Ce nuanță alegem?', var: ['forte', 'pianissimo', 'piano'], corect: 'forte', bine: 'Bravo! Un refren vesel, cântat de toți, merge forte. Dar fără să țipăm!', rau: 'Refrenul vesel, cântat de toată clasa, se potrivește cu forte, adică tare, cu voce frumoasă.' }, s: { obiecte: plan(2, 1) } },
  { c: 'B', poza: 'arata', t: 'A doua strofă, cu sania, o cântăm mezzoforte și ne legănăm. La ultimul refren facem un crescendo, iar la sfârșit rărim puțin și facem o plecăciune.', s: { obiecte: plan(4, 3) } },
  { c: 'B', q: { text: 'La ultimul refren am scris cresc. Ce înseamnă?', rostit: 'La ultimul refren am scris crescendo. Ce înseamnă?', var: ['tot mai tare', 'tot mai repede', 'tot mai încet'], corect: 'tot mai tare', bine: 'Corect! Crescendo: sunetul crește treptat.', rau: 'Cresc. este prescurtarea de la crescendo: tot mai tare. Repede ține de tempo.' } },
  { c: 'B', poza: 'arata', t: 'Acum jucăm sceneta! Un solist cântă prima strofă, iar colegii arată fulgii. Toată clasa cântă refrenul, cu brațele sus. Alt solist cântă strofa cu sania, apoi refrenul final, crescendo, și plecăciunea.', s: { obiecte: [ob('s1', '🙋', 'solistul: strofa', 160, 150, 80), ob('s2', '👧👦👧👦', 'clasa: refrenul', 450, 150, 50)] } },
  { c: 'C', poza: 'bucuros', t: 'Fulgi, sanie, refren și plecăciune! A fost o adevărată scenetă muzicală.' },

  // Capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Prima capcană: tare nu înseamnă repede. Nuanța e tăria, tempoul e viteza. Un cântec poate fi lent și tare, ca un imn, sau rapid și încet, ca niște pași de șoricel.', s: { obiecte: [et('c1', 'nuanța = tăria', 180, 150, GALBEN, 26), et('c2', 'tempoul = viteza', 444, 150, ALBASTRU, 26)] } },
  { c: 'B', poza: 'arata', t: 'A doua: forte nu înseamnă țipat. Forte e plin și puternic, dar curat. A treia: crescendo schimbă doar tăria, nu viteza. Pentru mai repede avem alt cuvânt: accelerează.' },
  { c: 'B', poza: 'arata', t: 'A patra: piano, nuanța, nu e același lucru cu pianul, instrumentul, deși cuvintele seamănă. A cincea: mimica nu înseamnă grimase. Fața arată ce simte cântecul, fără să ne strâmbăm.', s: { obiecte: [ob('pi', '🎹', 'pianul: instrument', 180, 150, 90), et('pn', 'piano: încet', 444, 150, '#fffbea', 26)] } },
  { c: 'B', q: { text: 'Un cântec lent poate fi cântat forte?', var: ['da, nuanța și tempoul sunt diferite', 'nu, lent înseamnă mereu încet', 'nu, forte înseamnă repede'], corect: 'da, nuanța și tempoul sunt diferite', bine: 'Corect! Lent spune viteza, forte spune tăria.', rau: 'Tempoul și nuanța sunt lucruri diferite. Un cântec poate fi lent și forte în același timp.' } },
  { c: 'B', q: { text: 'Ce înseamnă să cântăm forte?', var: ['tare, dar cu voce frumoasă', 'să țipăm cât putem', 'să cântăm repede'], corect: 'tare, dar cu voce frumoasă', bine: 'Bravo! Tare, plin, dar curat.', rau: 'Când țipăm, vocea se strică. Forte înseamnă tare, cu voce frumoasă.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Cântăm expresiv: arătăm caracterul cântecului.', 'Nuanțe: pianissimo, piano, mezzoforte, forte, fortissimo.', 'Crescendo: tot mai tare. Decrescendo: tot mai încet.', 'Tempo: Adagio lent, Moderato moderat, Allegro rapid. Accelerează, rărește.', 'Mimica și gesturile arată ce spune cântecul.', 'Stăm drept, respirăm la sfârșitul versului, pronunțăm clar.', 'Cântăm în colectiv, în grupuri sau individual, ca solist.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['nuanță: tăria sunetului în muzică', 'dinamica: toate nuanțele unei piese', 'tempo: viteza muzicii', 'mimica: expresia feței', 'dicția: pronunțarea clară a cuvintelor', 'scenetă: scurtă piesă cu cântec și mișcare'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'A cânta expresiv înseamnă a arăta caracterul cântecului prin nuanțe, tempo, mimică și gesturi.',
    'Nuanțele (dinamica): pp – foarte încet, p – încet, mf – potrivit de tare, f – tare, ff – foarte tare.',
    'Crescendo (semnul se deschide): tot mai tare. Decrescendo (semnul se închide): tot mai încet.',
    'Tempoul este viteza: Adagio – lent, Moderato – moderat, Allegro – rapid. Muzica poate accelera sau rări.',
    'Nuanța e tăria, tempoul e viteza: un cântec poate fi lent și tare. Forte nu înseamnă țipat.',
    'Cântăm cu spatele drept, respirăm pe nas la sfârșitul versului și pronunțăm clar.',
    'Cântăm în colectiv (toți), în grupuri (pe rând) sau individual (solistul).',
  ],
  cuvinte: [
    { cuvant: 'nuanță', sens: 'tăria sunetului în muzică' },
    { cuvant: 'tempo', sens: 'viteza muzicii' },
    { cuvant: 'mimica', sens: 'expresia feței' },
    { cuvant: 'dicția', sens: 'pronunțarea clară a cuvintelor când cântăm' },
    { cuvant: 'solist', sens: 'cel care cântă singur' },
    { cuvant: 'scenetă', sens: 'scurtă piesă cu cântec, mișcare și joc de teatru' },
  ],
  intrebari: [
    { q: 'Ce înseamnă piano și forte?', r: 'Piano înseamnă încet, forte înseamnă tare.' },
    { q: 'Ce arată semnul crescendo?', r: 'Că sunetul devine tot mai tare.' },
    { q: 'Unde respirăm când cântăm?', r: 'La sfârșitul versului, pe nas, fără să ridicăm umerii.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Nuanțele arată tăria: p încet, mf potrivit, f tare. Tempoul arată viteza: Adagio lent, Moderato, Allegro rapid. Crescendo: tot mai tare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Piano înseamnă...', null, 'încet', ['tare', 'repede'], 'Piano: încet. Forte: tare.'),
    e('Forte înseamnă...', null, 'tare', ['încet', 'lent'], 'Piano: încet. Forte: tare.'),
    e('Viteza muzicii se numește...', null, 'tempo', ['nuanță', 'timbru']),
    e('Un cântec de leagăn se cântă de obicei...', null, 'lent și încet', ['rapid și tare', 'cu strigăte'], 'Cântecul de leagăn e liniștit: lent și încet.'),
    // mediu
    e('Nuanța mezzoforte înseamnă...', null, 'potrivit de tare', ['foarte încet', 'foarte repede']),
    e('Fortissimo înseamnă...', null, 'foarte tare', ['foarte încet', 'foarte lent']),
    e('Semnul care se deschide se numește...', null, 'crescendo', ['decrescendo', 'Adagio'], 'Semnul care se deschide: crescendo, tot mai tare.'),
    e('Adagio înseamnă...', null, 'lent', ['rapid', 'tare']),
    e('Cel care cântă singur o strofă se numește...', null, 'solist', ['dirijor', 'refren']),
    // de gândire
    e('Când muzica se grăbește treptat, spunem că...', null, 'accelerează', ['rărește', 'crește în tărie']),
    e('Nuanța arată...', null, 'tăria', ['viteza', 'înălțimea'], 'Nuanța e tăria, tempoul e viteza.'),
    e('Respirăm când cântăm...', null, 'la sfârșitul versului', ['în mijlocul cuvântului', 'după fiecare silabă'], 'Nu rupem cuvintele: respirăm la sfârșitul versului.'),
    e('Expresia feței când cântăm se numește...', null, 'mimică', ['dicție', 'dinamică'], 'Mimica: expresia feței. Dicția: pronunțarea clară.'),
    e('Două grupe cântă pe rând, una îi răspunde celeilalte. Cântăm...', null, 'în grupuri', ['individual', 'în colectiv, toți deodată'], 'În grupuri cântăm pe rând, ca într-un dialog.'),
  ];
}
