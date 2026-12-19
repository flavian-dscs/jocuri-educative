// Limba și literatura română, clasa a IV-a (varianta Completă): sensul unui cuvânt aflat din context, pe larg –
// termenii: sensul (înțelesul), contextul (cuvintele din jur și situația de comunicare: unde suntem, cine vorbește,
// despre ce), a deduce; ascultătorul atent (situația, rețin cuvântul, ascult până la capăt, leg indiciile); situațiile
// previzibile (cabinetul medical, magazinul, radioul, școala); indiciul din forma cuvântului (ne-potriviți); trei
// feluri de a explica sensul (cuvânt cu același sens, opusul negat, explicația „este un… care…”) și proba înlocuirii;
// capcane: sensul cel mai cunoscut în locul celui din mesaj (termen), expresiile care nu se înțeleg cuvânt cu cuvânt
// (a-și lua inima în dinți, a fi numai ochi și urechi), explicația vagă sau în cerc; când indiciile nu ajung, întrebăm
// politicos sau căutăm în dicționar; aplicăm pe prezentarea unui ghid la muzeul satului (vatră, război de țesut, tindă).
// Varianta De bază: cl4-sensul-din-context. Mesaje originale, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sensul-din-context-complet', baza: 'cl4-sensul-din-context', titlu: 'Sensul unui cuvânt aflat din context', icon: '🔍', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-sensul-din-context'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// mesajul ascultat: sursa (emoji + loc) și unul sau două rânduri (separate cu „|”), apoi, opțional, sensul găsit
const mesaj = (e, loc, w, sens = null) => ({
  obiecte: [
    { k: 'sursa', e, l: loc, x: 312, y: 55, m: 56 },
    ...w.split('|').map((r, i, t) => ({ k: `r${i}`, w: r.trim(), box: true, m: 20, x: 312, y: t.length === 1 ? 165 : 145 + i * 58 })),
    ...(sens ? [{ k: 'sens', w: sens, box: true, bg: '#bbf7d0', m: 21, x: 312, y: 315 }] : []),
  ],
});
const CABINET = 'Vă rog să așteptați puțin în sala de așteptare. | Doamna doctor vă consultă imediat.';
const PASII = coloanaCuv([
  ['p1', 'Mă gândesc unde sunt și cine vorbește.'],
  ['p2', 'Rețin cuvântul nou și ascult până la capăt.'],
  ['p3', 'Leg indiciile și deduc sensul.'],
], 110, { m: 21, bg: '#e0f2fe' }, 80);
const SITUATII = [
  { k: 'si1', e: '🚉', l: 'la gară', x: 110, y: 110, m: 60 },
  { k: 'si2', e: '📻', l: 'la radio', x: 245, y: 110, m: 60 },
  { k: 'si3', e: '🩺', l: 'la doctor', x: 380, y: 110, m: 60 },
  { k: 'si4', e: '🛒', l: 'la magazin', x: 515, y: 110, m: 60 },
  { k: 'sit', w: 'Știu unde sunt, știu la ce cuvinte să mă aștept.', box: true, bg: '#fde68a', m: 20, x: 312, y: 280 },
];
const POLEI = 'La munte, drumurile sunt acoperite cu polei. | Circulați încet: roțile pot aluneca pe gheață!';
const FORMA = [
  { k: 'f0', w: 'Pantofii erau nepotriviți: prea mari pentru Ana.', box: true, m: 20, x: 312, y: 80 },
  { k: 'f1', w: 'ne', box: true, bg: '#fecdd3', m: 30, x: 230, y: 200 },
  { k: 'f2', w: '+', m: 30, x: 290, y: 200 },
  { k: 'f3', w: 'potriviți', box: true, bg: '#bbf7d0', m: 30, x: 380, y: 200 },
  { k: 'f4', w: 'nepotriviți = care nu se potrivesc', box: true, bg: '#fde68a', m: 21, x: 312, y: 310 },
];
const FELURI = coloanaCuv([
  ['e1', 'un cuvânt cu același sens: a consulta = a examina'],
  ['e2', 'opusul, cu nu: nepotriviți = care nu se potrivesc'],
  ['e3', 'este un… care…: poleiul este un strat de gheață care…'],
], 100, { m: 18, bg: '#e0f2fe' }, 85);
const ANUNT = 'Mâine, clasa a IV-a merge în excursie la munte. | Luați o pelerină de ploaie și tot echipamentul.';
const TERMEN = [
  { k: 't1', w: 'Proiectul se predă în termen de trei zile.', box: true, m: 20, x: 312, y: 80 },
  { k: 't1s', w: 'timpul dat pentru ceva', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 140 },
  { k: 't2', w: '5 + 3 = 8: 5 și 3 sunt termenii adunării.', box: true, m: 20, x: 312, y: 240 },
  { k: 't2s', w: 'numerele care se adună', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 300 },
];
const MUZEU = [
  { k: 'titlu', w: 'Ghidul de la muzeul satului', x: 312, y: 36, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['g0', 'Din curte, pășim întâi în tindă,'],
    ['g1', 'iar de acolo intrăm în camera cea mare.'],
    ['g2', 'În colț vedeți vatra, adică locul unde se făcea focul.'],
    ['g3', 'Lângă fereastră stă războiul de țesut:'],
    ['g4', 'pe el, bunicile țeseau covoare și ștergare.'],
  ], 95, { m: 18 }, 58),
];
const lumina = (chei) => cu(MUZEU, chei, { lumina: true, bg: '#fde68a' });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg cum aflăm sensul unui cuvânt dintr-un mesaj ascultat. Vom deduce, vom explica și vom ocoli câteva capcane.' },
  { c: 'B', poza: 'arata', t: 'Imaginează-ți că ești la cabinetul medical. Asistenta îți spune: Vă rog să așteptați puțin în sala de așteptare. Doamna doctor vă consultă imediat.', s: mesaj('🩺', 'la cabinetul medical', CABINET) },
  { c: 'C', poza: 'gandeste', t: 'A consulta… Cred că doamna doctor se uită la mine, mă ascultă și vede ce mă doare.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! A consulta înseamnă aici a examina un bolnav. Te-au ajutat locul în care ești și persoana care vorbește. Toate acestea fac parte din context.', s: mesaj('🩺', 'la cabinetul medical', CABINET, 'a consulta = a examina un bolnav') },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Să numim exact lucrurile. Sensul unui cuvânt este înțelesul lui. Contextul înseamnă cuvintele din jur, dar și situația: unde suntem, cine vorbește și despre ce. A deduce înseamnă a afla ceva gândind, pornind de la indicii.', s: { obiecte: [{ k: 'd1', w: 'SENSUL = înțelesul cuvântului', box: true, bg: '#fde68a', m: 22, x: 312, y: 80 }, { k: 'd2', w: 'CONTEXTUL = cuvintele din jur și situația', box: true, bg: '#e0f2fe', m: 22, x: 312, y: 180 }, { k: 'd3', w: 'A DEDUCE = a afla gândind, din indicii', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 280 }] } },
  { c: 'B', poza: 'arata', t: 'Când citim, putem reveni la un rând. Când ascultăm, nu. De aceea, un ascultător atent face trei lucruri, ca în schema de pe tablă.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Multe situații de zi cu zi sunt previzibile. La gară, la radio, la doctor sau la magazin auzim cam aceleași cuvinte. Dacă știi unde ești, poți ghici mai ușor ce înseamnă un cuvânt nou.', s: { obiecte: SITUATII } },
  { c: 'B', q: { text: 'La magazin, casiera spune: „Păstrați bonul! Fără bon nu putem schimba produsul.” Ce este bonul?', rostit: 'La magazin, casiera spune: Păstrați bonul! Fără bon nu putem schimba produsul. Ce este bonul?', var: ['hârtia care arată ce ai cumpărat', 'restul de bani', 'punga de cumpărături'], corect: 'hârtia care arată ce ai cumpărat', bine: 'Bravo! Suntem la casă și schimbăm un produs. Avem nevoie de hârtia care arată ce am cumpărat și cât am plătit: bonul.', rau: 'Gândește-te la situație: ca să schimbi un produs, trebuie să arăți că l-ai cumpărat acolo. Bonul este hârtia care arată ce ai cumpărat.' }, s: { obiecte: cu(SITUATII, 'si4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum un anunț la radio, iarna. La munte, drumurile sunt acoperite cu polei. Circulați încet: roțile pot aluneca pe gheață!', s: mesaj('📻', 'la radio, iarna', POLEI) },
  { c: 'B', q: { text: 'Ce este poleiul?', rostit: null, var: ['un strat subțire de gheață', 'un drum de munte', 'o mașină mare'], corect: 'un strat subțire de gheață', bine: 'Corect! Indiciile: e iarnă, drumurile sunt acoperite, roțile alunecă pe gheață. Poleiul este un strat subțire de gheață pe drum.', rau: 'Ascultă și propoziția a doua: roțile pot aluneca pe gheață. Poleiul este un strat subțire de gheață pe drum.' }, s: mesaj('📻', 'la radio, iarna', POLEI, 'polei = strat subțire de gheață pe drum') },
  { c: 'B', poza: 'arata', t: 'Un indiciu ne dă uneori chiar forma cuvântului. În cuvântul nou se ascunde un cuvânt cunoscut. Pantofii erau nepotriviți: prea mari pentru Ana.', s: { obiecte: FORMA.slice(0, 1) } },
  { c: 'B', q: { text: 'Pantofii erau nepotriviți: prea mari pentru Ana. Ce înseamnă nepotriviți?', rostit: null, var: ['care nu se potrivesc', 'foarte frumoși', 'foarte noi'], corect: 'care nu se potrivesc', bine: 'Bravo! În nepotriviți se ascunde potriviți, iar ne la început înseamnă nu. Contextul confirmă: erau prea mari.', rau: 'Desparte cuvântul: ne și potriviți. Ne la început înseamnă nu. Pantofii prea mari nu se potrivesc.' }, s: { obiecte: FORMA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Deducerea e doar jumătate din treabă. Cealaltă jumătate: explicăm sensul cu vorbele noastre. Avem trei feluri de explicații, scrise pe tablă.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'A treia e cea mai folosită. Spunem întâi ce fel de lucru este, apoi prin ce se deosebește. Poleiul este un strat subțire de gheață, care acoperă drumul iarna.', s: { obiecte: cu(FELURI, 'e3', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'Acum încearcă tu. Doamna învățătoare anunță: Mâine, clasa a patra merge în excursie la munte. Luați o pelerină de ploaie și tot echipamentul.', s: mesaj('🏫', 'la școală', ANUNT) },
  { c: 'C', poza: 'gandeste', t: 'Pelerina este… ceva de ploaie.' },
  { c: 'B', poza: 'arata', t: 'E un început, dar e prea vag: și umbrela e ceva de ploaie! Spune ce fel de lucru este și cum e. Pelerina este o haină largă, fără mâneci, pe care o pui peste haine, ca să nu te ude ploaia.', s: mesaj('🏫', 'la școală', ANUNT, 'pelerina = o haină largă, fără mâneci, de ploaie') },
  { c: 'B', q: { text: 'Care este cea mai bună explicație pentru echipament?', rostit: null, var: ['lucrurile de care ai nevoie', 'ceva de excursie', 'o haină de ploaie'], corect: 'lucrurile de care ai nevoie', bine: 'Bravo! Echipamentul înseamnă toate lucrurile de care ai nevoie pentru o activitate. Ceva de excursie e prea vag, iar haina e doar o parte.', rau: 'Echipamentul nu e un singur lucru. Înseamnă toate lucrurile de care ai nevoie pentru o activitate: haine, încălțăminte, rucsac.' } },
  { c: 'B', poza: 'arata', t: 'Verificăm mereu cu proba înlocuirii. Luați o pelerină de ploaie și toate lucrurile de care aveți nevoie. Propoziția are sens, deci explicația e bună.', s: mesaj('🏫', 'la școală', 'Mâine, clasa a IV-a merge în excursie la munte. | Luați o pelerină și toate lucrurile de care aveți nevoie.', 'proba înlocuirii: are sens!') },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: alegem sensul pe care îl știm cel mai bine, nu pe cel din mesaj. Cuvântul termen are mai multe sensuri. La matematică, termenii sunt numerele care se adună. Dar ce înseamnă în propoziția de sus?', s: { obiecte: TERMEN.filter((o) => o.k !== 't1s') } },
  { c: 'B', q: { text: 'Proiectul se predă în termen de trei zile. Ce înseamnă aici termen?', rostit: null, var: ['timpul dat pentru ceva', 'un număr care se adună', 'un cuvânt nou'], corect: 'timpul dat pentru ceva', bine: 'Corect! Aici nu suntem la adunare: proiectul trebuie predat în trei zile. Termenul este timpul dat pentru ceva.', rau: 'Nu e sensul de la matematică. Proiectul trebuie predat în trei zile: termenul este timpul dat pentru ceva.' }, s: { obiecte: TERMEN } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: expresiile. Unele grupuri de cuvinte au un sens doar împreună. Ioanei îi era teamă să recite la serbare, dar și-a luat inima în dinți și a urcat pe scenă.', s: mesaj('🎭', 'la serbare', 'Ioanei îi era teamă să recite la serbare, | dar și-a luat inima în dinți și a urcat pe scenă.') },
  { c: 'C', poza: 'bucuros', t: 'Nimeni nu-și ține inima în dinți! Îi era teamă, dar a urcat totuși. Înseamnă că și-a făcut curaj.', s: mesaj('🎭', 'la serbare', 'Ioanei îi era teamă să recite la serbare, | dar și-a luat inima în dinți și a urcat pe scenă.', 'a-și lua inima în dinți = a-și face curaj') },
  { c: 'B', q: { text: 'La ora de științe, Paul era numai ochi și urechi: nu voia să piardă nimic. Ce înseamnă numai ochi și urechi?', rostit: null, var: ['foarte atent', 'foarte obosit', 'foarte speriat'], corect: 'foarte atent', bine: 'Bravo! Expresia nu se înțelege cuvânt cu cuvânt. Contextul ne-a ajutat: nu voia să piardă nimic, deci era foarte atent.', rau: 'Nu luăm expresia cuvânt cu cuvânt. Paul nu voia să piardă nimic: era foarte atent.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: explicația vagă sau în cerc. Peronul este ceva de la gară e prea vag. Peronul este un peron mare e în cerc: repetă cuvântul. O explicație bună poate lua locul cuvântului în propoziție.', s: { obiecte: [{ k: 'x1', w: 'Peronul este ceva de la gară.', box: true, m: 21, tai: true, x: 312, y: 80 }, { k: 'x2', w: 'Peronul este un peron mare.', box: true, m: 21, tai: true, x: 312, y: 160 }, { k: 'x3', w: 'Peronul este locul de lângă linie, de unde urcăm în tren.', box: true, bg: '#bbf7d0', m: 19, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Și dacă indiciile nu ajung? Nu ghicim la întâmplare. Întrebăm politicos: Ce înseamnă acest cuvânt, vă rog? Sau căutăm mai târziu în dicționar.', s: { obiecte: [{ k: 'i1', e: '🙋', x: 180, y: 140, m: 80 }, { k: 'i2', e: '📖', x: 444, y: 140, m: 80 }, { k: 'i3', w: 'întrebăm politicos', box: true, bg: '#e0f2fe', m: 21, x: 180, y: 270 }, { k: 'i4', w: 'căutăm în dicționar', box: true, bg: '#e0f2fe', m: 21, x: 444, y: 270 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Suntem în vizită la muzeul satului, într-o casă veche. Ascultă ghidul: Din curte, pășim întâi în tindă, iar de acolo intrăm în camera cea mare.', s: { obiecte: MUZEU } },
  { c: 'B', poza: 'arata', t: 'Ghidul continuă: În colț vedeți vatra, adică locul unde se făcea focul. Lângă fereastră stă războiul de țesut: pe el, bunicile țeseau covoare și ștergare.' },
  { c: 'B', q: { text: 'Ce este vatra?', rostit: null, var: ['locul unde se făcea focul', 'o fereastră mică', 'un covor vechi'], corect: 'locul unde se făcea focul', bine: 'Corect! Ghidul ne-a explicat singur, după cuvântul adică.', rau: 'După cuvântul adică vine explicația: vatra este locul din casă unde se făcea focul.' }, s: { obiecte: lumina('g2') } },
  { c: 'B', q: { text: 'Ce este aici războiul de țesut?', rostit: null, var: ['o unealtă pentru țesut', 'o luptă între oameni', 'o jucărie veche'], corect: 'o unealtă pentru țesut', bine: 'Bravo! Ai ocolit capcana: aici războiul nu e o luptă. Bunicile țeseau pe el covoare, deci e o unealtă de lemn pentru țesut.', rau: 'Atenție la capcana sensului cunoscut! Bunicile țeseau pe el covoare. Aici, războiul este o unealtă de lemn pentru țesut.' }, s: { obiecte: lumina(['g3', 'g4']) } },
  { c: 'B', q: { text: 'Ce este tinda?', rostit: null, var: ['încăperea de la intrare', 'camera cea mare', 'grădina din spate'], corect: 'încăperea de la intrare', bine: 'Corect! Din curte pășim întâi în tindă, apoi în camera cea mare. Deci tinda este încăperea de la intrarea în casă.', rau: 'Urmărește drumul: din curte, întâi în tindă, apoi în camera cea mare. Tinda este încăperea de la intrare.' }, s: { obiecte: lumina(['g0', 'g1']) } },
  { c: 'C', poza: 'bucuros', t: 'Explic și eu: tinda este o încăpere mică, de la intrarea în casă, prin care treci spre camera cea mare.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai spus ce fel de lucru este și prin ce se deosebește. Acum folosește cuvintele noi și tu, când povestești acasă despre vizita la muzeu.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre sensul din context.', s: { obiecte: [], card: { titlu: '⭐ Sensul din context', randuri: ['Contextul: cuvintele din jur și situația.', 'Deducem din indicii și ascultăm până la capăt.', 'Explicăm sensul clar, cu vorbele noastre.', 'Proba: explicația ia locul cuvântului.', 'Atenție la sensul cunoscut și la expresii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te unde ești, cine vorbește și ce spun cuvintele din jur.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('La radio: Mâine vor cădea averse, adică ploi scurte și puternice. Ce sunt aversele?', null, 'ploi scurte și puternice', ['zile cu soare', 'vânturi reci'], 'După adică vine explicația.'),
    b('Ce înseamnă a deduce sensul unui cuvânt?', null, 'a-l afla gândind, din indicii', ['a-l copia din carte', 'a-l uita repede']),
    b('La magazin: Azi, cărțile sunt la reducere și costă mai puțin. Ce înseamnă reducere?', null, 'un preț mai mic', ['un raft nou', 'o carte groasă'], 'Ascultă până la capăt: costă mai puțin.'),
    // mediu
    e('Rochia era necălcată, plină de cute. Ce înseamnă necălcată?', null, 'care nu a fost călcată', ['foarte nouă', 'foarte scumpă'], 'Desparte cuvântul: ne la început înseamnă nu.'),
    e('Care este cea mai bună explicație pentru vatră?', null, 'locul din casă unde se face focul', ['ceva dintr-o casă veche', 'o vatră mare'], 'O explicație bună nu e vagă și nu repetă cuvântul.'),
    e('Andrei a dat din colț în colț când l-a întrebat doamna de tema uitată. Ce înseamnă expresia?', null, 'nu știa ce să răspundă', ['a alergat prin clasă', 'a făcut curățenie'], 'Expresia nu se înțelege cuvânt cu cuvânt. Ce simte cineva care și-a uitat tema?'),
    // de gândire
    e('Copiii au plantat puieți de stejar, iar peste ani vor crește copaci înalți. Ce sunt puieții?', null, 'copaci tineri, mici', ['semințe de flori', 'frunze uscate'], 'Ascultă până la capăt: din ei vor crește copaci înalți.'),
    e('În care propoziție operație înseamnă calcul?', null, 'Adunarea este o operație.', ['Bunicul a avut o operație.', 'Operația a durat o oră.'], 'Caută propoziția despre matematică.'),
  ];
}
