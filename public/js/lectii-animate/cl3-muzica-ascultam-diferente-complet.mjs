// Muzică și mișcare, clasa a III-a (varianta Completă): Ascultăm ca un detectiv – ascultarea repetată și fișa de ascultare
// cu patru rânduri (tempo, nuanță, instrumente, ce se schimbă); tempoul simțit în bătăi (lent, moderat, rapid; accelerează,
// rărește); nuanțele scrise prescurtat (p, mf, f; cresc., decresc.); timbrul; familiile de instrumente după felul în care
// scot sunetul; solist, orchestră, taraf; capcane: rapid nu înseamnă tare, piano instrumentul și piano nuanța, crescendo nu
// înseamnă accelerează, vioară și violoncel; aplicăm: Dimineața, din Peer Gynt, și Ciocârlia (populară).
// Piese din domeniul public: În grota regelui munților și Dimineața (Edvard Grieg, Peer Gynt), Lebăda (Camille Saint-Saëns,
// Carnavalul animalelor), Ciocârlia (populară). Desenele sunt cartonașe și emoji, ca în varianta De bază. Profesor: Noti.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-ascultam-diferente-complet', baza: 'cl3-muzica-ascultam-diferente', titlu: 'Ascultăm ca un detectiv: tempo, nuanțe, instrumente', icon: '🔎', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['3-muzica-ascultam-diferente'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const cart = (k, w, x, y, bg, m = 24) => ({ k, w, box: true, m, x, y, ...(bg ? { bg } : {}) });

// Fișa de ascultare: patru rânduri (tempo, nuanța, instrumentele, ce se schimbă). '?' = încă necompletat.
const fisa = (v = ['?', '?', '?', '?'], titlu) => [
  ...(titlu ? [{ k: 'ft', w: titlu, m: 28, c: GALBEN, x: 312, y: 48 }] : []),
  ...[['f1', '⏱️ Tempo'], ['f2', '🔊 Nuanța'], ['f3', '🎻 Instrumentele'], ['f4', '🔄 Ce se schimbă']].flatMap(([k, a], i) => [
    { k: `${k}a`, w: a, box: true, bg: ALBASTRU, m: 21, x: 140, y: 115 + i * 75 },
    { k: `${k}b`, w: v[i], box: true, bg: v[i] === '?' ? '#fffbea' : VERDE, m: 21, x: 440, y: 115 + i * 75 },
  ]),
];
// Familiile de instrumente: numele, exemple și cum se naște sunetul.
const FAMILII = [['cor', 'Coarde', 'coarda vibrează: arcuș, ciupit', GALBEN], ['suf', 'Suflat', 'aerul vibrează în tub', ALBASTRU], ['per', 'Percuție', 'lovim instrumentul', ROZ], ['cla', 'Clape', 'clapa mișcă un ciocănel', VERDE]];
const familii = (lum) => FAMILII.flatMap(([k, a, b, bg], i) => [
  { k: `${k}a`, w: a, box: true, bg, m: 24, x: 130, y: 70 + i * 85, ...(lum === k ? { lumina: true } : {}) },
  { k: `${k}b`, w: b, m: 22, c: '#ffffff', x: 410, y: 70 + i * 85 },
]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi ascultăm muzica precum un detectiv adevărat. Urmărim trei indicii, viteza, tăria și instrumentele, și le notăm într-o fișă.', s: { obiecte: [{ k: 'lupa', e: '🔎', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar eu ascult muzică în fiecare zi. Ce e nou când asculți ca un detectiv?' },
  { c: 'B', poza: 'arata', t: 'Când ascultăm doar pentru plăcere, multe lucruri trec pe lângă noi. Detectivul ascultă de mai multe ori. Prima dată ascultă toată piesa, apoi urmărește câte un singur indiciu și îl notează.', s: { obiecte: [cart('p1', '1. ascultăm toată piesa', 312, 100, GALBEN), cart('p2', '2. urmărim câte un indiciu', 312, 185, ALBASTRU), cart('p3', '3. notăm în fișă', 312, 270, VERDE)] } },
  { c: 'B', poza: 'arata', t: 'Iată fișa de ascultare. Are patru rânduri: tempoul, nuanța, instrumentele și ce se schimbă pe parcurs. Ultimul rând e foarte important, pentru că muzica rareori stă pe loc.', s: { obiecte: fisa() } },
  { c: 'B', q: { text: 'Ce face un detectiv al muzicii la prima ascultare?', var: ['ascultă toată piesa', 'completează fișa', 'oprește muzica'], corect: 'ascultă toată piesa', bine: 'Corect! Întâi ascultăm toată piesa, ca să ne facem o idee. Indiciile le urmărim pe rând, la ascultările următoare.', rau: 'La prima ascultare ascultăm toată piesa, fără grabă. Abia apoi urmărim indiciile, unul câte unul, și completăm fișa.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul indiciu este tempoul, adică viteza muzicii. Îl simți dacă bați ușor din picior odată cu muzica. Dacă bătăile sunt rare, tempoul e lent. Dacă sunt potrivite, e moderat. Dacă sunt dese, e rapid.', s: { obiecte: rand([['lent', '🐌', 'lent: bătăi rare'], ['mod', '🚶', 'moderat'], ['rap', '🏃', 'rapid: bătăi dese']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Tempoul se poate schimba chiar în timpul piesei. Când muzica se grăbește treptat, spunem că accelerează. Când încetinește treptat, spunem că rărește. Multe piese răresc la final, ca un tren care oprește în gară.', s: { obiecte: [cart('a1', 'accelerează: tot mai repede', 312, 100, ROZ, 26), cart('a2', 'rărește: tot mai rar', 312, 190, ALBASTRU, 26), { k: 'tren', e: '🚂', m: 80, x: 312, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'Al doilea indiciu este nuanța, adică tăria sunetului. Muzicienii folosesc cuvinte italiene și le scriu prescurtat. Piano, încet, se scrie cu litera p. Mezzoforte, potrivit de tare, se scrie cu literele m și f. Forte, tare, se scrie cu litera f.', s: { obiecte: [cart('n1', 'p = piano: încet', 312, 100, ALBASTRU, 28), cart('n2', 'mf = mezzoforte: potrivit', 312, 185, GALBEN, 28), cart('n3', 'f = forte: tare', 312, 270, ROZ, 28)] } },
  { c: 'B', poza: 'arata', t: 'Și nuanța se poate schimba treptat. Crescendo înseamnă că muzica devine tot mai tare. Decrescendo înseamnă că devine tot mai încetă. Pe partitură, compozitorul le scrie uneori prescurtat.', s: { obiecte: [cart('c1', 'cresc. = crescendo: tot mai tare 📈', 312, 130, ROZ, 24), cart('c2', 'decresc. = decrescendo: tot mai încet 📉', 312, 240, ALBASTRU, 24)] } },
  { c: 'B', q: { text: 'Muzica devine treptat tot mai rapidă. Ce indiciu s-a schimbat?', var: ['tempoul', 'nuanța', 'instrumentul'], corect: 'tempoul', bine: 'Corect! Viteza muzicii este tempoul. Când crește treptat, spunem că muzica accelerează.', rau: 'Viteza muzicii este tempoul. Nuanța arată cât de tare sună, nu cât de repede merge.' } },
  { c: 'B', poza: 'arata', t: 'Al treilea indiciu este timbrul, adică glasul propriu al fiecărui instrument. Recunoști vocea unui prieten la telefon, chiar dacă nu-l vezi. La fel recunoaștem după timbru vioara, flautul sau toba.', s: { obiecte: [{ k: 'ureche', e: '👂', m: 100, x: 312, y: 110 }, ...rand([['i1', '🎻', 'vioara'], ['i2', '🪈', 'flautul'], ['i3', '🥁', 'toba']], 280, { m: 70 })] } },
  { c: 'B', poza: 'arata', t: 'Instrumentele se grupează în familii, după felul în care scot sunetul. La cele cu coarde vibrează coarda, frecată cu arcușul sau ciupită. La cele de suflat vibrează aerul din tub. La percuție lovim instrumentul. La pian, clapa mișcă un ciocănel care lovește o coardă.', s: { obiecte: familii() } },
  { c: 'B', q: { text: 'Cum scoate sunet flautul?', var: ['vibrează aerul suflat', 'îl lovim cu bețe', 'frecăm cu arcușul'], corect: 'vibrează aerul suflat', bine: 'Corect! Flautul face parte din familia instrumentelor de suflat: în tubul lui vibrează aerul.', rau: 'Flautul este un instrument de suflat. Aerul suflat vibrează în tubul lui și așa apare sunetul.' }, s: { obiecte: familii('suf') } },
  { c: 'B', poza: 'arata', t: 'Instrumentele pot cânta singure sau împreună. Cine cântă singur este solist. Multe instrumente diferite, conduse de un dirijor, formează o orchestră. Muzica populară o cântă adesea un taraf: vioara, țambalul, acordeonul, cobza și contrabasul.', s: { obiecte: rand([['solist', '🎻', 'solist'], ['orch', '🎼', 'orchestră'], ['taraf', '🪕', 'taraf']], 170, { m: 90 }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Exersăm pe piesa În grota regelui munților, scrisă de compozitorul norvegian Edvard Grieg. Ascult-o întâi toată. Apoi spune-mi ce s-a întâmplat cu viteza și cu tăria.', s: { obiecte: [{ k: 'munte', e: '⛰️', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'bucuros', t: 'La început merge rar și încet, ca pe vârfuri. La sfârșit aleargă și se aude foarte tare!' },
  { c: 'B', poza: 'arata', t: 'Ai observat bine! Acum spune-o cu termenii detectivului: tempoul accelerează, iar nuanța crește în crescendo, de la piano la forte. Mai e un indiciu: melodia o încep instrumentele joase cu coarde, ciupite, împreună cu fagotul, un instrument de suflat.', s: { obiecte: fisa(['lent ➜ rapid', 'p ➜ f', 'coarde ciupite, fagot', 'accelerează și crește'], 'În grota regelui munților') } },
  { c: 'B', q: { text: 'La Grieg, muzica devine tot mai tare și tot mai rapidă. Ce termeni folosim?', var: ['crescendo, accelerează', 'decrescendo, rărește', 'piano, lent'], corect: 'crescendo, accelerează', bine: 'Bravo! Tăria crește, deci crescendo. Viteza crește, deci muzica accelerează.', rau: 'Muzica devine tot mai tare, deci avem crescendo. Devine și tot mai rapidă, deci accelerează.' } },
  { c: 'B', poza: 'arata', t: 'Acum altă piesă: Lebăda, din Carnavalul animalelor, de Camille Saint-Saëns. Violoncelul cântă o melodie lungă și legată, iar pianul îl însoțește cu sunete care curg ca apa. Ce trecem în fișă?', s: { obiecte: [{ k: 'lebada', e: '🦢', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Tempo lent, nuanță piano, violoncel și pian. Dar la rândul cu ce se schimbă nu știu ce să scriu.' },
  { c: 'B', poza: 'bucuros', t: 'Scrii chiar asta: aproape nimic nu se schimbă. Muzica plutește liniștit de la început până la sfârșit, ca lebăda pe lac. Și acesta este un indiciu: unele piese își păstrează caracterul tot timpul.', s: { obiecte: fisa(['lent', 'p', 'violoncel și pian', 'aproape nimic'], 'Lebăda') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: rapid nu înseamnă tare, iar lent nu înseamnă încet. O piesă poate fi rapidă și foarte încetă, ca o șoaptă grăbită. Tempoul și nuanța sunt două indicii separate.', s: { obiecte: [cart('k1', 'rapid ≠ tare', 312, 130, GALBEN, 34), cart('k2', 'lent ≠ încet', 312, 240, ALBASTRU, 34)] } },
  { c: 'B', q: { text: 'Muzica e foarte rapidă, dar se aude încet. Ce trecem în fișă?', var: ['rapid, piano', 'rapid, forte', 'lent, piano'], corect: 'rapid, piano', bine: 'Corect! Viteza merge la tempo, tăria merge la nuanță. Rapid și piano pot sta împreună.', rau: 'Tempoul și nuanța se notează separat. Muzica e rapidă, deci tempo rapid, și încetă, deci nuanța piano.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cuvântul piano are două înțelesuri. Pianul este un instrument cu clape. Piano, ca nuanță, înseamnă încet. Iar pianul poate cânta și forte, foarte tare!', s: { obiecte: [{ k: 'pian', e: '🎹', m: 90, x: 170, y: 160, l: 'pianul: instrument' }, { k: 'soapta', e: '🤫', m: 90, x: 454, y: 160, l: 'piano: încet' }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: crescendo și accelerează nu sunt același lucru. Crescendo privește tăria, accelerează privește viteza. La Grieg apar împreună, dar o piesă poate crește în tărie fără să se grăbească deloc.', s: { obiecte: [cart('k3', 'crescendo ➜ tăria', 312, 130, ROZ, 30), cart('k4', 'accelerează ➜ viteza', 312, 240, GALBEN, 30)] } },
  { c: 'B', q: { text: 'În fișă, la rândul Nuanța, cineva a scris rapid. Ce a greșit?', var: ['rapid ține de tempo', 'nimic', 'rapid e un instrument'], corect: 'rapid ține de tempo', bine: 'Corect! Rapid spune cât de repede merge muzica, deci se scrie la tempo. La nuanță scriem piano, mezzoforte sau forte.', rau: 'Rapid arată viteza, deci ține de tempo. La nuanță scriem cât de tare sună: piano, mezzoforte sau forte.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: instrumentele din aceeași familie se încurcă ușor. Vioara și violoncelul au amândouă coarde și arcuș. Vioara e mică, o ținem sub bărbie și cântă sus. Violoncelul e mare, stă între genunchi și cântă jos, cu glas adânc.', s: { obiecte: [{ k: 'vioara', e: '🎻', m: 70, x: 170, y: 160, l: 'vioara: mică, sus' }, { k: 'vcel', e: '🎻', m: 140, x: 454, y: 160, l: 'violoncelul: mare, jos' }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum lucrezi ca un detectiv adevărat. Ascultă Dimineața, din muzica scrisă de Grieg pentru piesa de teatru Peer Gynt. Răsare soarele: melodia o cântă întâi flautul, apoi îi răspunde oboiul, pe rând, ca într-o discuție.', s: { obiecte: [{ k: 'soare', e: '🌅', m: 110, x: 312, y: 110 }, ...rand([['fl', '🪈', 'flautul'], ['ob', '🎶', 'oboiul']], 280, { m: 70 })] } },
  { c: 'B', q: { text: 'După flaut și oboi intră toată orchestra, iar muzica urcă până la forte. Ce scriem la Nuanța?', var: ['crescendo', 'decrescendo', 'mereu piano'], corect: 'crescendo', bine: 'Corect! Muzica pornește piano și crește treptat până la forte, ca lumina soarelui care răsare.', rau: 'Muzica pornește încet și ajunge la forte. Când tăria crește treptat, avem un crescendo.' } },
  { c: 'B', poza: 'bucuros', t: 'Iată fișa completă. Tempoul e moderat și liniștit, nuanța pornește piano și crește, iar instrumentele se adaugă unul câte unul, ca razele soarelui. Un detectiv bun spune mereu și de ce a ales fiecare răspuns.', s: { obiecte: fisa(['moderat', 'p ➜ f, crescendo', 'flaut, oboi ➜ orchestra', 'se adaugă instrumente'], 'Dimineața') } },
  { c: 'B', poza: 'arata', t: 'Și muzica populară are indiciile ei. Ciocârlia se cântă la nai sau la vioară, cu un taraf care o însoțește. Solistul imită cântecul păsării cu sunete înalte, foarte iuți, care parcă zboară.', s: { obiecte: [{ k: 'pasare', e: '🐦', m: 100, x: 312, y: 110 }, ...rand([['nai', '🎵', 'nai sau vioară'], ['tr', '🪕', 'taraful']], 280, { m: 70 })] } },
  { c: 'B', q: { text: 'Ce indiciu ne arată că solistul imită o pasăre în Ciocârlia?', var: ['sunetele înalte și iuți', 'sunetele joase și rare', 'tobele puternice'], corect: 'sunetele înalte și iuți', bine: 'Bravo! Ciocârlia cântă sus, în zbor, iar naiul sau vioara o imită cu sunete înalte și iuți.', rau: 'O pasăre mică cântă sus și repede. De aceea solistul folosește sunete înalte și foarte iuți.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ascultă un detectiv al muzicii.', s: { obiecte: [], card: { titlu: '⭐ Ascultăm ca un detectiv', randuri: ['Ascultăm de mai multe ori și notăm în fișă', 'Tempoul: lent, moderat, rapid; muzica accelerează sau rărește', 'Nuanța: piano, mezzoforte, forte; crescendo sau decrescendo', 'Timbrul este glasul propriu al fiecărui instrument', 'Familii: coarde, suflat, percuție, clape'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Glasul propriu al unui instrument se numește...', null, 'timbru', ['tempo', 'nuanță'], 'După timbru recunoaștem instrumentul, așa cum recunoaștem vocea unui prieten.'),
    e('Nuanța scrisă cu litera f înseamnă...', null, 'tare', ['încet', 'repede'], 'Litera f vine de la forte, adică tare. Litera p vine de la piano, adică încet.'),
    e('Un muzician care cântă singur este...', null, 'solist', ['dirijor', 'taraf'], 'Solistul cântă singur. Orchestra și taraful sunt grupuri de muzicieni.'),
    // mediu
    e('Muzica încetinește treptat la final. Spunem că...', null, 'rărește', ['accelerează', 'crește'], 'Când muzica se grăbește, accelerează. Când încetinește, rărește.'),
    e('La pian, sunetul apare când...', null, 'un ciocănel lovește coarda', ['suflăm în tub', 'frecăm cu arcușul'], 'Pianul are clape. Clapa mișcă un ciocănel, iar ciocănelul lovește o coardă.'),
    e('Vioara, țambalul, cobza și contrabasul cântă împreună într-un...', null, 'taraf', ['cor', 'duet'], 'Taraful este grupul de lăutari care cântă muzică populară.'),
    // de gândire
    e('O piesă este lentă, dar foarte tare. În fișă scriem...', null, 'lent, forte', ['lent, piano', 'rapid, forte'], 'Tempoul și nuanța se notează separat: viteza la tempo, tăria la nuanță.'),
    e('Muzica devine tot mai tare, dar nu se grăbește. Avem...', null, 'crescendo', ['accelerează', 'decrescendo'], 'Crescendo privește tăria. Accelerează privește viteza.'),
  ];
}
