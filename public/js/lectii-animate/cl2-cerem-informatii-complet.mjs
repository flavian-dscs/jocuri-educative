// Comunicare în limba română, clasa a II-a (varianta Completă): cerem și dăm informații, pe larg – ce este o informație;
// cuvintele de întrebare și ce cere fiecare (cine, ce, unde, când, cât, cum, de ce); întrebarea clară; pașii politicoși
// (mă scuzați, întrebarea, ascultăm, mulțumim) și pe cine întrebăm (persoana care știe); răspunsul precis și complet;
// indicațiile de drum pas cu pas, cu repere; cerem lămuriri și repetăm ca să verificăm; capcane: răspunsul ghicit,
// informațiile private (adresa, școala, parola, când suntem singuri acasă) pe care nu le spunem necunoscuților, nici pe
// internet; aplicăm: ne-am pierdut într-un magazin, numărul de urgență 112 (ce spunem operatorului, apelul din greșeală).
// Varianta De bază: cl2-cerem-informatii. Dialoguri originale. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-cerem-informatii-complet', baza: 'cl2-cerem-informatii', titlu: 'Cerem și dăm informații', icon: '❓', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-cerem-dam-informatii'] };
export const CAPITOLE = ['Pornim', 'Întrebăm', 'Răspundem', 'Capcane', 'Aplicăm', 'Regula'];

const scena = (e, w, m = 24) => [{ k: 'em', e, x: 312, y: 120, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 280 }];
const CUV1 = [
  ...randCuv([['c1', 'Cine?'], ['c2', 'Ce?'], ['c3', 'Unde?'], ['c4', 'Când?']], 90, { m: 26, bg: '#fde68a' }),
  ...randCuv([['l1', 'o persoană'], ['l2', 'un lucru'], ['l3', 'un loc'], ['l4', 'un timp']], 170, { m: 18, bg: '#e0f2fe' }),
];
const CUV2 = [
  ...randCuv([['c5', 'Cât?'], ['c6', 'Cum?'], ['c7', 'De ce?']], 90, { m: 26, bg: '#fde68a' }),
  ...randCuv([['l5', 'o cantitate, un preț'], ['l6', 'felul în care'], ['l7', 'motivul']], 170, { m: 18, bg: '#e0f2fe' }),
];
const PASII = coloanaCuv([
  ['p1', '1. Mă scuzați,'],
  ['p2', '2. întrebarea, clar'],
  ['p3', '3. ascultăm până la capăt'],
  ['p4', '4. Mulțumesc!'],
], 90, { m: 24, bg: '#fde68a' }, 70);
const CINE = rand([['inv', '👩‍🏫', 'la școală'], ['vanz', '🧑‍💼', 'la magazin'], ['bibl', '📚', 'la bibliotecă'], ['pol', '👮', 'pe stradă']], 160, { m: 80 });
const DRUM = coloanaCuv([
  ['d1', '1. Întâi mergi drept până la semafor.'],
  ['d2', '2. Apoi treci pe trecerea de pietoni.'],
  ['d3', '3. Cofetăria e la dreapta, lângă farmacie.'],
], 120, { m: 21 }, 80);
const PRIVAT = [
  { k: 'lac', e: '🔒', x: 312, y: 60, m: 60 },
  ...coloanaCuv([['x1', 'adresa de acasă'], ['x2', 'școala la care învăț'], ['x3', 'parola'], ['x4', 'când nu sunt adulți acasă']], 130, { m: 22, bg: '#fecaca' }, 60),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să cerem informații și să le dăm. O informație este un lucru pe care vrem să-l aflăm: o oră, un loc, un preț.' },
  { c: 'C', poza: 'gandeste', t: 'Eu întreb des! Dar uneori nu primesc răspunsul de care am nevoie.' },

  // Întrebăm
  { cap: 1, c: 'B', poza: 'arata', t: 'Atunci alegem cu grijă cuvântul de întrebare. Fiecare cere altă informație. Cine cere o persoană. Ce cere un lucru. Unde cere un loc. Când cere un timp.', s: { obiecte: CUV1 } },
  { c: 'B', poza: 'arata', t: 'Cât cere o cantitate sau un preț. Cum cere felul în care se face ceva. Iar De ce cere motivul, adică pricina.', s: { obiecte: CUV2 } },
  { c: 'B', q: { text: 'Vrei să afli de ce s-a amânat excursia. Cu ce cuvânt întrebi?', var: ['De ce?', 'Unde?', 'Cât?'], corect: 'De ce?', bine: 'Bravo! De ce cere motivul: De ce s-a amânat excursia?', rau: 'Motivul îl aflăm cu De ce: De ce s-a amânat excursia?' }, s: { obiecte: cu(CUV2, ['c7', 'l7'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O întrebare clară spune exact ce vrem să aflăm. Nu întrebăm: Unde e aia? Cel întrebat nu știe ce e aia. Întrebăm: Unde este sala de sport?', s: { obiecte: [{ k: 'r1', w: 'Unde e aia?', box: true, tai: true, m: 28, x: 312, y: 120 }, { k: 'r2', w: 'Unde este sala de sport?', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Când cerem o informație unui adult, avem patru pași. Cerem atenția: Mă scuzați. Punem întrebarea clar. Ascultăm răspunsul până la capăt. La sfârșit, mulțumim.', s: { obiecte: PASII } },
  { c: 'B', q: { text: 'Ai primit informația de care aveai nevoie. Ce spui la sfârșit?', var: ['Mulțumesc!', 'Gata.', 'Bine, pa!'], corect: 'Mulțumesc!', bine: 'Corect! Omul și-a făcut timp pentru noi, așa că îi mulțumim.', rau: 'Ultimul pas este mulțumirea: Mulțumesc!' }, s: { obiecte: cu(PASII, 'p4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Întrebăm persoana care știe. La școală, doamna învățătoare sau secretara. La magazin, vânzătoarea. La bibliotecă, bibliotecara. Pe stradă, un polițist.', s: { obiecte: CINE } },
  { c: 'B', q: { text: 'La bibliotecă, vrei o carte despre dinozauri. Pe cine întrebi?', var: ['pe bibliotecară', 'pe un copil mic', 'pe nimeni'], corect: 'pe bibliotecară', bine: 'Bravo! Bibliotecara știe unde stă fiecare carte.', rau: 'Întrebăm persoana care știe. La bibliotecă, ea este bibliotecara.' }, s: { obiecte: cu(CINE, 'bibl', { lumina: true }) } },

  // Răspundem
  { cap: 2, c: 'B', poza: 'arata', t: 'Când dăm o informație, răspunsul este precis și complet. Precis înseamnă exact. Complet înseamnă că nu lipsește nimic important. La întrebarea: Când pleacă autobuzul? nu spunem: Curând.', s: { obiecte: [{ k: 'em', e: '🚌', x: 312, y: 70, m: 70 }, { k: 'r1', w: 'Curând.', box: true, tai: true, m: 26, x: 312, y: 180 }, { k: 'r2', w: 'La ora opt, din stația de lângă școală.', box: true, bg: '#bbf7d0', m: 21, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Spunem: Autobuzul pleacă la ora opt, din stația de lângă școală. Acum știm și când, și de unde. Un răspuns bun răspunde chiar la ce s-a întrebat.' },
  { c: 'B', poza: 'arata', t: 'Drumul îl explicăm pas cu pas, cu întâi, apoi, la sfârșit. Ne ajută reperele, adică lucruri ușor de văzut: un semafor, o farmacie, un copac mare.', s: { obiecte: DRUM } },
  { c: 'B', q: { text: 'Cineva caută parcul. Care indicație este mai bună?', var: ['După semafor, la dreapta.', 'Pe acolo, undeva.', 'Nu e departe.'], corect: 'După semafor, la dreapta.', bine: 'Perfect! Ai dat un reper, semaforul, și o direcție, la dreapta.', rau: 'Pe acolo nu ajută. Spunem un reper și o direcție: După semafor, la dreapta.' }, s: { obiecte: [{ k: 'em', e: '🚦🌳', x: 312, y: 160, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă am uitat o parte din drum?', s: { obiecte: cu(DRUM, 'd2', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Atunci ceri o lămurire. Spui exact ce parte nu ai înțeles: Puteți repeta, vă rog? După semafor merg la stânga sau la dreapta? Apoi repeți tu drumul, ca să verifici.', s: { obiecte: scena('🔁', 'Puteți repeta, vă rog?') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: răspunsul ghicit. Dacă nu știi, nu inventa, ca să nu trimiți pe cineva pe drumul greșit. Spune sincer: Nu știu, dar puteți întreba la secretariat.', s: { obiecte: scena('🤷', 'Nu știu, dar puteți întreba la secretariat.', 20) } },
  { c: 'B', q: { text: 'Cineva te întreabă unde e cabinetul medical, dar tu nu știi. Ce spui?', var: ['Nu știu. Întrebați la secretariat.', 'Pe acolo, cred.', 'Nu vă spun.'], corect: 'Nu știu. Întrebați la secretariat.', bine: 'Bravo! Ai spus adevărul și l-ai trimis la cineva care știe.', rau: 'Nu ghicim. Spunem sincer că nu știm și arătăm cine poate ajuta.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: informațiile private. Unui necunoscut nu îi spunem adresa, școala la care învățăm, parola sau când suntem singuri acasă. Nici pe internet: în jocuri, în mesaje sau în comentarii.', s: { obiecte: PRIVAT } },
  { c: 'B', poza: 'arata', t: 'Dacă un necunoscut insistă, spunem scurt: Nu pot să vă spun. Plecăm și povestim totul unui părinte. Pe internet, închidem jocul și chemăm un adult din familie.', s: { obiecte: cu(PRIVAT, ['x1', 'x2', 'x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Într-un joc pe internet, cineva îți scrie: Spune-mi parola și primești un premiu! Ce faci?', var: ['închid și anunț un părinte', 'îi spun parola', 'îi spun adresa'], corect: 'închid și anunț un părinte', bine: 'Bravo! Parola nu o dăm nimănui pe internet. Premiul promis e doar o capcană.', rau: 'Parola, adresa și școala nu le spunem necunoscuților. Închidem jocul și anunțăm un părinte.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o situație adevărată. Ești într-un magazin mare și nu-ți mai vezi părinții. Rămâi pe loc și nu pleci cu nimeni. Ceri ajutor unei persoane care lucrează acolo: casiera sau paznicul.', s: { obiecte: [{ k: 'em', e: '🏬', x: 160, y: 140, m: 110 }, { k: 'cas', e: '🧑‍💼', l: 'casiera', x: 464, y: 140, m: 100 }] } },
  { c: 'C', poza: 'gandeste', t: 'Mă scuzați, m-am pierdut de mama. Mă puteți ajuta, vă rog?' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai spus clar ce s-a întâmplat. Îi spui casierei numele tău și numele mamei, iar ea o cheamă la microfon. Adresa nu e nevoie s-o spui.' },
  { c: 'B', q: { text: 'Te-ai pierdut în magazin. Pe cine rogi să te ajute?', var: ['pe casieră', 'pe un necunoscut', 'pe nimeni'], corect: 'pe casieră', bine: 'Corect! Casiera lucrează acolo și știe ce să facă.', rau: 'Cerem ajutor unei persoane care lucrează în magazin, de exemplu casiera.' } },
  { c: 'B', poza: 'arata', t: 'Cea mai importantă informație este numărul de urgență: unu, unu, doi. Îl sunăm doar la un pericol adevărat: un incendiu, un accident, cineva care nu se mai trezește.', s: { obiecte: [{ k: 'em', e: '🚒🚑🚓', x: 312, y: 120, m: 80 }, { k: 'fr', w: '📞 112', box: true, bg: '#fecdd3', m: 44, x: 312, y: 280 }] } },
  { c: 'B', poza: 'arata', t: 'Operatorul de la unu, unu, doi trimite ajutorul. Lui îi spunem ce s-a întâmplat și unde suntem. Iar dacă am sunat din greșeală, nu închidem. Spunem: Am sunat din greșeală, îmi cer scuze.' },
  { c: 'B', q: { text: 'Operatorul de la 112 te întreabă unde ești. Ce faci?', rostit: 'Operatorul de la unu, unu, doi te întreabă unde ești. Ce faci?', var: ['îi spun unde sunt', 'închid telefonul', 'nu îi spun'], corect: 'îi spun unde sunt', bine: 'Bravo! Operatorul nu e un necunoscut oarecare: el trimite ajutorul, deci trebuie să știe unde.', rau: 'La urgență, operatorul trebuie să știe unde suntem, ca să trimită ajutorul. Îi spunem.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum punem o întrebare bună și cum dăm un răspuns bun.', s: { obiecte: [], card: { titlu: '⭐ Cerem și dăm informații', randuri: ['Întrebăm clar: cine, ce, unde, când, cât, cum, de ce.', 'Mă scuzați, întrebarea, ascultăm, mulțumim.', 'Răspundem precis și complet; drumul, pas cu pas.', 'Nu știm? Spunem sincer. Nu am înțeles? Cerem lămuriri.', 'Necunoscuților nu le spunem adresa, școala, parola. Urgență: 112.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întrebăm clar și politicos, iar răspundem precis și complet.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cu ce cuvânt întrebi despre un loc?', null, 'Unde?', ['Când?', 'Cine?'], 'Unde cere un loc: Unde este școala?'),
    b('Ce cuvânt cere motivul?', null, 'De ce?', ['Cât?', 'Unde?'], 'De ce cere motivul: De ce plângi?'),
    b('Ce spui după ce primești informația?', null, 'Mulțumesc!', ['Gata!', 'Ce?']),
    // mediu
    e('Unde e sala de sport? Ce răspuns e precis?', null, 'La parter, după cantină.', ['Pe acolo.', 'Undeva jos.'], 'Un răspuns precis spune locul exact, cu un reper.'),
    e('Nu știi unde e cabinetul medical. Ce faci?', null, 'spun sincer că nu știu', ['inventez un drum', 'arăt la întâmplare'], 'Nu ghicim: spunem sincer și arătăm cine poate ajuta.'),
    e('Cui NU îi spui la ce școală înveți?', 'Cui nu îi spui la ce școală înveți?', 'unui necunoscut', ['doamnei învățătoare', 'bunicii'], 'Școala și adresa nu le spunem necunoscuților, nici pe internet.'),
    // de gândire
    e('Pe internet, un necunoscut îți cere adresa. Ce faci?', null, 'anunț un părinte', ['îi scriu adresa', 'îi dau parola'], 'Adresa și parola nu le dăm pe internet. Închidem și chemăm un adult.'),
    e('Ai sunat la 112 din greșeală. Ce faci?', 'Ai sunat la unu, unu, doi din greșeală. Ce faci?', 'spun că am greșit', ['închid repede', 'sun din nou'], 'Nu închidem: îi spunem operatorului că am sunat din greșeală.'),
  ];
}
