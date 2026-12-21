// Geografie, clasa a IV-a (varianta Completă): Uniunea Europeană, pe larg. De ce s-au unit țările (pace după război,
// colaborare); începutul din 1957, cu șase țări (Belgia, Franța, Germania, Italia, Luxemburg, Țările de Jos); creșterea până
// la 27 de state membre; România membră din 1 ianuarie 2007, odată cu Bulgaria; vecinii noștri membri (Ungaria, Bulgaria)
// și nemembri (Serbia, Republica Moldova, Ucraina); instituții (Parlamentul European, ales de cetățeni; Bruxelles);
// simbolurile: drapelul (12 stele aurii în cerc – unitate și armonie), imnul „Oda bucuriei” (Beethoven), deviza „Unită în
// diversitate”, Ziua Europei (9 mai), moneda euro (nu în toate țările; România: leul); avantaje: libera circulație a
// oamenilor și a mărfurilor, studii, proiecte cu fonduri europene. Exersăm: socotim anii. Capcane: 12 stele ≠ 27 de țări,
// nu peste tot se plătește în euro, Europa ≠ Uniunea Europeană. Aplicăm: Ziua Europei la școală.
// Varianta De bază: cl4-geografie-uniunea-europeana. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-uniunea-europeana-complet', baza: 'cl4-geografie-uniunea-europeana', titlu: 'Uniunea Europeană', icon: '🇪🇺', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-geografie-uniunea-europeana'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

const stea = (cx, cy, r) => `<polygon fill="#facc15" points="${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.4 : r; return `${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`; }).join(' ')}"/>`;
const DRAPEL = svg(`<rect width="300" height="200" fill="#1d4ed8"/>${Array.from({ length: 12 }, (_, i) => stea(150 + 66 * Math.cos((i * Math.PI) / 6), 100 + 66 * Math.sin((i * Math.PI) / 6), 13)).join('')}`, 300, 200);
const STEAG = (x = 312, y = 150, m = 240) => ({ k: 'drapel', img: DRAPEL, x, y, m, h: Math.round((m * 2) / 3) });
const DE_CE = [ob('d1', '🕊️', 'pace', 110, 130, 74), ob('d2', '🤝', 'colaborare', 250, 130, 74), ob('d3', '📦', 'negoț ușor', 390, 130, 74), ob('d4', '🌳', 'grijă de natură', 530, 130, 74), et('d5', 'după un război mare, țările au vrut să nu mai fie războaie între ele', 312, 270, '#fef3c7', 15)];
const INCEPUT = [et('i0', '1957: primele 6 țări', 312, 50, '#fde68a', 22), et('i1', 'Belgia · Franța · Germania', 312, 115, '#fef3c7', 19), et('i2', 'Italia · Luxemburg · Țările de Jos', 312, 165, '#fef3c7', 19), et('i3', '2007: România și Bulgaria', 312, 235, '#fde68a', 21), et('i4', 'azi: 27 de state membre', 312, 300, '#bbf7d0', 21)];
const VECINI = [et('v0', 'VECINII NOȘTRI', 312, 45, '#e5e7eb', 21), et('v1', '✅ Ungaria – membră', 170, 120, '#bbf7d0', 19), et('v2', '✅ Bulgaria – membră', 454, 120, '#bbf7d0', 19), et('v3', '⏳ Serbia', 140, 220, '#fef3c7', 19), et('v4', '⏳ Republica Moldova', 312, 220, '#fef3c7', 19), et('v5', '⏳ Ucraina', 484, 220, '#fef3c7', 19), ALB('v6', '⏳ = vor să intre, dar nu sunt încă membre', 312, 290, 17)];
const INSTITUTII = [ob('p1', '🗳️', 'Parlamentul European: ales de cetățeni', 170, 130, 80), ob('p2', '🏢', 'Bruxelles, Belgia: multe instituții', 454, 130, 80), et('p3', 'și românii aleg membri ai Parlamentului European', 312, 270, '#fef3c7', 17)];
const SIMBOLURI = [STEAG(140, 110, 170), ob('s2', '🎼', 'imnul: „Oda bucuriei”', 460, 110, 70), et('s3', 'deviza: „Unită în diversitate”', 200, 260, '#fef3c7', 18), et('s4', '9 mai: Ziua Europei', 470, 260, '#fef3c7', 18)];
const BANI = [ob('b1', '💶', 'euro: în multe țări din UE', 200, 140, 90), ob('b2', '🇷🇴', 'România: leul', 424, 140, 90)];
const NOI = [ob('n1', '🧳', 'călătorim ușor', 100, 120, 62), ob('n2', '🎓', 'putem studia', 250, 120, 62), ob('n3', '💼', 'putem lucra', 390, 120, 62), ob('n4', '📦', 'mărfurile circulă ușor', 530, 120, 62), et('n5', 'proiecte cu fonduri europene: drumuri, școli, spitale', 312, 260, '#fef3c7', 18)];
const ZIUA = [ob('z1', '🎨', 'desenăm drapelul', 110, 120, 66), ob('z2', '🎼', 'cântăm „Oda bucuriei”', 312, 120, 66), ob('z3', '🗺️', 'harta cu statele membre', 514, 120, 66), et('z4', '9 mai: Ziua Europei la școală', 312, 260, '#fde68a', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi descoperim o mare familie de țări europene, din care face parte și România: Uniunea Europeană. Aflăm cum a apărut, ce simboluri are și ce înseamnă pentru noi.', s: { obiecte: [ob('s1', '🇷🇴', '', 220, 160, 110), STEAG(420, 160, 180)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe clădirea primăriei sunt trei steaguri: al României, al orașului și unul albastru, cu stele. De ce e acolo și cel albastru?' },
  { c: 'B', poza: 'arata', t: 'Cel albastru este drapelul Uniunii Europene. Arată că România este stat membru al Uniunii Europene, alături de alte țări din Europa.', s: { obiecte: [STEAG()] } },
  { c: 'B', q: { text: 'Ce arată drapelul albastru cu stele de pe clădiri?', var: ['că România face parte din Uniunea Europeană', 'că acolo e o piscină', 'că e noapte'], corect: 'că România face parte din Uniunea Europeană', bine: 'Corect! Drapelul european arată că suntem membri ai Uniunii Europene.', rau: 'Drapelul albastru cu stele aurii este al Uniunii Europene. El arată că România este stat membru.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'De ce s-au unit țările? După un război mare și greu, mai multe țări din Europa au hotărât să lucreze împreună, ca să nu mai existe războaie între ele. Au vrut pace, negoț ușor și grijă comună pentru oameni și natură.', s: { obiecte: DE_CE } },
  { c: 'B', poza: 'arata', t: 'Un pas important a fost făcut în anul o mie nouă sute cincizeci și șapte, când șase țări au semnat la Roma o înțelegere de colaborare: Belgia, Franța, Germania, Italia, Luxemburg și Țările de Jos. Cu timpul, s-au alăturat tot mai multe. Azi, Uniunea Europeană are douăzeci și șapte de state membre.', s: { obiecte: cu(INCEPUT, ['i0', 'i1', 'i2', 'i4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'România a devenit membră la întâi ianuarie, două mii șapte, în aceeași zi cu Bulgaria.', s: { obiecte: cu(INCEPUT, 'i3', { lumina: true }) } },
  { c: 'B', q: { text: 'Câte state membre are azi Uniunea Europeană?', var: [27, 6, 12], corect: 27, bine: 'Corect! Douăzeci și șapte de state membre.', rau: 'Șase au fost la început, iar douăsprezece sunt stelele de pe drapel. Azi sunt douăzeci și șapte de state membre.' }, s: { obiecte: INCEPUT } },
  { c: 'B', poza: 'arata', t: 'Dintre vecinii noștri, Ungaria și Bulgaria sunt membre ale Uniunii Europene. Serbia, Republica Moldova și Ucraina nu sunt încă membre, dar și-au dorit să intre.', s: { obiecte: VECINI } },
  { c: 'B', q: { text: 'Care dintre vecinii României este membru al Uniunii Europene?', var: ['Ungaria', 'Serbia', 'Ucraina'], corect: 'Ungaria', bine: 'Bravo! Ungaria și Bulgaria sunt membre.', rau: 'Serbia și Ucraina nu sunt încă membre. Ungaria și Bulgaria fac parte din Uniunea Europeană.' }, s: { obiecte: VECINI } },
  { c: 'B', poza: 'arata', t: 'Uniunea are instituții care iau hotărâri pentru toți. Parlamentul European este ales de cetățenii tuturor țărilor membre, deci și de români. Multe instituții europene se află la Bruxelles, în Belgia.', s: { obiecte: INSTITUTII } },
  { c: 'C', poza: 'gandeste', t: 'Deci, când sunt alegeri pentru Parlamentul European, votează și părinții mei!' },
  { c: 'B', poza: 'arata', t: 'Simbolurile Uniunii: drapelul albastru cu douăsprezece stele aurii, în cerc, care înseamnă unitate și armonie între popoare. Imnul este „Oda bucuriei”, o muzică scrisă de Beethoven. Deviza este „Unită în diversitate”, iar pe nouă mai sărbătorim Ziua Europei.', s: { obiecte: SIMBOLURI } },
  { c: 'B', q: { text: 'Ce înseamnă deviza „Unită în diversitate”?', var: ['țări diferite lucrează împreună', 'toate țările vorbesc aceeași limbă', 'fiecare țară lucrează singură'], corect: 'țări diferite lucrează împreună', bine: 'Corect! Fiecare țară își păstrează limba și obiceiurile, dar lucrăm împreună.', rau: 'Țările își păstrează limbile și obiceiurile. Deviza înseamnă că, deși sunt diferite, lucrează împreună.' }, s: { obiecte: cu(SIMBOLURI, 's3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Multe țări din Uniune folosesc aceeași monedă, euro. România folosește leul. Pentru noi, Uniunea înseamnă că putem călători, studia și lucra mai ușor în celelalte țări membre, că mărfurile circulă ușor și că multe drumuri, școli și spitale au fost construite cu fonduri europene.', s: { obiecte: NOI } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum socotim împreună pe axa timpului. Uniunea a început în o mie nouă sute cincizeci și șapte, iar România a intrat în două mii șapte. Câți ani au trecut între ele?', s: { obiecte: [et('a1', '1957 ━━━━━━━━━━━━━━━ 2007', 312, 120, '#fde68a', 26), et('a2', '2007 − 1957 = ?', 312, 220, '#fef3c7', 26)] } },
  { c: 'C', poza: 'gandeste', t: 'Două mii șapte minus o mie nouă sute cincizeci și șapte. O mie nouă sute cincizeci și șapte plus cincizeci fac două mii șapte. Deci au trecut cincizeci de ani, o jumătate de secol!' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Cincizeci de ani înseamnă cinci decenii, adică o jumătate de secol.' },
  { c: 'B', q: { text: 'Câte țări noi s-au alăturat de la primele 6 până la cele 27 de azi?', rostit: 'Câte țări noi s-au alăturat de la primele șase până la cele douăzeci și șapte de azi?', var: [21, 33, 20], corect: 21, bine: 'Bravo! Douăzeci și șapte minus șase fac douăzeci și unu.', rau: 'Scădem: douăzeci și șapte minus șase fac douăzeci și unu de țări noi.' } },
  { c: 'B', q: { text: 'Ce sărbătorim pe 9 mai?', rostit: 'Ce sărbătorim pe nouă mai?', var: ['Ziua Europei', 'Ziua Națională a României', 'Anul Nou'], corect: 'Ziua Europei', bine: 'Corect! Pe nouă mai este Ziua Europei.', rau: 'Ziua Națională a României e pe întâi decembrie. Pe nouă mai sărbătorim Ziua Europei.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cele douăsprezece stele de pe drapel nu arată numărul țărilor! Numărul lor a rămas mereu același, chiar dacă au intrat țări noi. Douăsprezece înseamnă desăvârșire și unitate.', s: { obiecte: [STEAG(200, 150, 220), et('c1', '12 stele', 470, 110, '#fde68a', 24), et('c2', '27 de state', 470, 190, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Stelele de pe drapelul european arată:', var: ['unitatea și armonia popoarelor', 'numărul țărilor membre', 'numărul capitalelor'], corect: 'unitatea și armonia popoarelor', bine: 'Corect! Sunt douăsprezece stele, oricâte țări ar fi.', rau: 'Sunt douăsprezece stele, dar douăzeci și șapte de state. Stelele arată unitatea și armonia, nu numărul țărilor.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu în toate țările Uniunii se plătește în euro. În România plătim cu lei. Când mergi într-o țară care folosește euro, schimbi banii.', s: { obiecte: BANI } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Europa nu este același lucru cu Uniunea Europeană. Europa este un continent. Uniunea Europeană este un grup de țări de pe acest continent. Unele țări europene, ca Serbia, Elveția sau Norvegia, nu fac parte din ea.', s: { obiecte: [et('e1', 'EUROPA: un continent', 312, 110, '#bbf7d0', 23), et('e2', 'UNIUNEA EUROPEANĂ: 27 de țări de pe el', 312, 190, '#bfdbfe', 21), ALB('e3', 'nu sunt membre: Serbia, Elveția, Norvegia…', 312, 260, 18)] } },
  { c: 'B', q: { text: 'Care propoziție este adevărată?', var: ['Toate țările Uniunii sunt în Europa, dar nu toate țările Europei sunt în Uniune.', 'Toate țările Europei sunt în Uniunea Europeană.', 'Toate țările Uniunii plătesc în euro.'], corect: 'Toate țările Uniunii sunt în Europa, dar nu toate țările Europei sunt în Uniune.', bine: 'Bravo! Serbia, Elveția și Norvegia sunt în Europa, dar nu în Uniune.', rau: 'Unele țări europene, ca Serbia sau Norvegia, nu sunt în Uniune. Iar România plătește cu lei, nu cu euro.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum pregătim Ziua Europei la școală. Putem desena drapelul, putem asculta „Oda bucuriei” și putem face o hartă cu statele membre, în care să colorăm România.', s: { obiecte: ZIUA } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez drapelul! Cerc de douăsprezece stele aurii pe albastru. Și pun lângă el steagul României.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Și caută prin localitatea ta plăcuțe albastre cu stele, puse pe școli, drumuri sau parcuri. Ele arată că acolo s-a lucrat și cu bani europeni. Câte găsești?', s: { obiecte: cu(NOI, 'n5', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe o plăcuță de la un drum nou vezi drapelul european. Ce înseamnă?', var: ['drumul a fost făcut și cu bani europeni', 'drumul duce numai în Belgia', 'acolo e granița'], corect: 'drumul a fost făcut și cu bani europeni', bine: 'Corect! Plăcuța arată că proiectul a primit fonduri europene.', rau: 'Plăcuța cu drapelul european arată că lucrarea a fost făcută și cu fonduri europene.' } },

  { c: 'C', poza: 'bucuros', t: 'Cred că am văzut o astfel de plăcuță la parcul nou din cartier. Mâine mă uit mai atent!' },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat.', s: { obiecte: [], card: { titlu: '⭐ Uniunea Europeană', randuri: ['Țări europene unite pentru pace și colaborare; din 1957, cu 6 țări.', 'Azi: 27 de state. România: membră din 1 ianuarie 2007.', 'Drapelul: 12 stele aurii în cerc (nu numărul țărilor).', '„Oda bucuriei”, „Unită în diversitate”, 9 mai: Ziua Europei.', 'Euro în multe țări; în România: leul. Europa ≠ Uniunea Europeană.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'România: în Uniunea Europeană din două mii șapte. Drapelul: douăsprezece stele aurii în cerc. Azi: douăzeci și șapte de state.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('În ce an a intrat România în Uniunea Europeană?', null, 2007, [1989, 2017]),
    b('Ce monedă folosește România?', null, 'leul', ['euro', 'lira'], 'În multe țări din Uniune se plătește în euro, dar la noi, în lei.'),
    b('Imnul Uniunii Europene este:', null, '„Oda bucuriei”', ['„Deșteaptă-te, române!”', '„Hora Unirii”']),
    // mediu
    e('Unde se află multe instituții ale Uniunii Europene?', null, 'la Bruxelles, în Belgia', ['la București', 'la Belgrad'], 'Bruxelles este capitala Belgiei.'),
    e('Cine alege Parlamentul European?', null, 'cetățenii țărilor membre', ['doar copiii', 'doar regii'], 'Fiecare țară membră își alege reprezentanții.'),
    e('Ce vecin al României NU este încă membru al Uniunii?', null, 'Serbia', ['Ungaria', 'Bulgaria'], 'Ungaria și Bulgaria sunt membre; Serbia nu este încă.'),
    // de gândire
    e('Câți ani au trecut de la 1957 la 2007?', 'Câți ani au trecut de la o mie nouă sute cincizeci și șapte la două mii șapte?', 50, [40, 60], 'Scădem: două mii șapte minus o mie nouă sute cincizeci și șapte.'),
    e('Dacă intră o țară nouă în Uniune, câte stele va avea drapelul?', null, 'tot 12', ['28', '13'], 'Numărul stelelor nu se schimbă: ele arată unitatea, nu numărul țărilor.'),
    e('Norvegia este în Europa. Este membră a Uniunii Europene?', null, 'nu', ['da'], 'Nu toate țările din Europa fac parte din Uniunea Europeană.'),
  ];
}
