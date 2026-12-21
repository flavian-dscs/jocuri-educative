// Istorie, clasa a IV-a (varianta Completă): Eroi ai Primului Război Mondial, pe larg. Eroul; războiul mondial
// (1914 – 1918), două tabere, România alături de Franța, Anglia și Rusia, pentru unirea cu Transilvania (1916); anii grei,
// capitala la Iași; vara lui 1917: Mărăști, Mărășești, Oituz, generalul Eremia Grigorescu și „Pe aici nu se trece!”;
// Ecaterina Teodoroiu (Vădeni, Gorj; soră de caritate, apoi sublocotenent; casa memorială din Târgu Jiu), regina Maria
// („mama răniților”), cercetașii, surorile de caritate; pacea și Marea Unire; exersăm: axa 1914 – 1918, cine ce a făcut;
// capcane: „mondial” nu înseamnă toate țările, România intră abia în 1916, eroii nu sunt doar soldați; aplicăm: eroii de
// azi (pompieri, medici, salvamontiști), purtarea la monumentul eroilor, întrebăm bunicii. Fără descrieri de lupte și fără
// moarte descrisă. Varianta De bază: cl4-istorie-eroi-primul-razboi. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-eroi-primul-razboi-complet', baza: 'cl4-istorie-eroi-primul-razboi', titlu: 'Eroi ai Primului Război Mondial', icon: '🎖️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-eroi-primul-razboi'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim
const START = [ob('s1', '🎖️', 'eroi', 200, 140, 100), ob('s2', '🕊️', 'pace și unire', 430, 140, 100), et('s3', 'Primul Război Mondial: 1914 – 1918', 312, 290, '#fde68a', 21)];
const EROU = [ob('h1', '💪', 'curaj', 112, 130, 80), ob('h2', '🤝', 'pentru ceilalți', 312, 130, 80), ob('h3', '🛡️', 'nu se dă bătut', 512, 130, 80), et('h4', 'EROUL: face ceva greu și curajos pentru alții', 312, 290, '#bbf7d0', 19)];

// Descoperim
const TABERE = [et('t1', 'Franța, Anglia, Rusia... și România', 312, 90, '#bbf7d0', 20), et('t2', 'Germania, Austro-Ungaria...', 312, 170, '#fecaca', 20), et('t3', 'Transilvania era atunci în Austro-Ungaria', 312, 270, '#fffbea', 18)];
const INTRARE = [ob('r1', '🇷🇴', 'România intră în 1916', 170, 130, 90), ob('r2', '🤝', 'pentru unirea cu Transilvania', 460, 130, 90), et('r3', 'un război pentru unirea tuturor românilor', 312, 290, '#fde68a', 19)];
const GREU = [ob('g1', '🏙️', 'capitala se mută la Iași', 170, 130, 90), ob('g2', '❄️', 'iarnă grea, lipsuri', 460, 130, 90), et('g3', 'ani grei, dar oamenii nu s-au dat bătuți', 312, 290, '#fecaca', 19)];
const VARA = [ob('v1', '🛡️', 'Mărăști', 112, 130, 80), ob('v2', '🛡️', 'Mărășești', 312, 130, 80), ob('v3', '🛡️', 'Oituz', 512, 130, 80), et('v4', 'vara lui 1917: „Pe aici nu se trece!”', 312, 290, '#fde68a', 21)];
const GRIGORESCU = [ob('w1', '🎖️', 'generalul Eremia Grigorescu', 170, 130, 90), ob('w2', '🗣️', '„Pe aici nu se trece!”', 460, 130, 90), et('w3', 'cuvinte care au dat curaj tuturor', 312, 290, '#bbf7d0', 20)];
const ECATERINA = [ob('e1', '🏡', 'Vădeni, Gorj', 112, 130, 80), ob('e2', '🩹', 'soră de caritate', 312, 130, 80), ob('e3', '🎖️', 'sublocotenent', 512, 130, 80), et('e4', 'Ecaterina Teodoroiu, „eroina de la Jiu”', 312, 290, '#fde68a', 20)];
const MARIA = [ob('m1', '👑', 'regina Maria', 170, 130, 90), ob('m2', '🏥', 'prin spitale, alături de soldați', 460, 130, 90), et('m3', '„mama răniților”', 312, 290, '#bbf7d0', 22)];
const AJUTOR = [ob('c1', '🧒', 'cercetașii', 112, 130, 80), ob('c2', '🩹', 'surorile de caritate', 312, 130, 80), ob('c3', '🧑‍🌾', 'oamenii de acasă', 512, 130, 80), et('c4', 'fiecare a ajutat cum a putut', 312, 290, '#bbf7d0', 21)];
const PACE = [ob('p1', '🕊️', 'toamna lui 1918: pacea', 170, 130, 90), ob('p2', '🇷🇴', 'Marea Unire', 460, 130, 90), et('p3', 'visul pentru care au luptat s-a împlinit', 312, 290, '#fde68a', 20)];

// Exersăm: axa 1914 – 1919, pas de un an
const X1 = 50, P1 = 105, x1 = (an) => Math.round(X1 + (an - 1914) * P1);
const AXA = { k: 'axa', img: axaImg(['1914', '1915', '1916', '1917', '1918', '1919'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const A14 = (l = false) => pe('a14', '🌍', 'începe războiul', x1(1914), l), A16 = (l = false) => pe('a16', '🇷🇴', 'România intră', x1(1916), l), A17 = (l = false) => pe('a17', '🛡️', 'Mărășești', x1(1917), l), A18 = (l = false) => pe('a18', '🕊️', 'pacea, Unirea', x1(1918), l);
const CINE = [et('o1', 'Ecaterina Teodoroiu', 150, 60, '#ffffff', 18), et('o2', 'regina Maria', 150, 130, '#ffffff', 18), et('o3', 'cercetașii', 150, 200, '#ffffff', 18), et('o4', 'eroina de la Jiu', 470, 60, '#bbf7d0', 18), et('o5', 'mama răniților', 470, 130, '#bbf7d0', 18), et('o6', 'scrisori și ajutor în spitale', 470, 200, '#bbf7d0', 17)];

// Capcane și Aplicăm
const AZI = [ob('z1', '🚒', 'pompierii', 112, 130, 80), ob('z2', '🧑‍⚕️', 'medicii', 312, 130, 80), ob('z3', '⛑️', 'salvamontiștii', 512, 130, 80), et('z4', 'eroi de azi, printre noi', 312, 290, '#bbf7d0', 22)];
const MONUMENT = [ob('n1', '🗿', 'monumentul eroilor', 112, 130, 80), ob('n2', '💐', 'aducem flori', 312, 130, 80), ob('n3', '🤫', 'vorbim încet, cu respect', 512, 130, 80), et('n4', 'la monumentul eroilor', 312, 290, '#fde68a', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi vorbim despre Primul Război Mondial, o vreme foarte grea, și despre oamenii curajoși care au ajutat țara să treacă prin ea. Ei au visat la pace și la unirea tuturor românilor.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Erou e doar cel care merge la război?' },
  { c: 'B', poza: 'arata', t: 'Nu doar el. Eroul este orice om care face ceva greu și curajos pentru ceilalți. Vom vedea azi soldați, dar și o regină, surori medicale și chiar copii care au fost eroi.', s: { obiecte: EROU } },
  { c: 'B', q: { text: 'Cine poate fi un erou?', var: ['oricine face ceva curajos pentru alții', 'doar un rege', 'doar cine are o sabie'], corect: 'oricine face ceva curajos pentru alții', bine: 'Corect! Eroismul înseamnă curaj și grijă pentru ceilalți, nu un titlu.', rau: 'Nu trebuie să fii rege sau soldat. Erou e oricine face ceva greu și curajos pentru ceilalți.' }, s: { obiecte: EROU } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul Război Mondial a durat din o mie nouă sute paisprezece până în o mie nouă sute optsprezece. Țările lumii s-au împărțit în două tabere. Într-o tabără erau Franța, Anglia și Rusia, în cealaltă, Germania și Austro-Ungaria. Transilvania era atunci în Austro-Ungaria.', s: { obiecte: TABERE } },
  { c: 'B', poza: 'arata', t: 'În o mie nouă sute șaisprezece, România a intrat în război alături de Franța, Anglia și Rusia. Scopul ei era ca românii din Transilvania să se poată uni cu cei din România.', s: { obiecte: INTRARE } },
  { c: 'B', q: { text: 'De ce a intrat România în război?', var: ['pentru unirea cu Transilvania', 'ca să descopere America', 'ca să construiască un castel'], corect: 'pentru unirea cu Transilvania', bine: 'Bravo! România voia ca toți românii să trăiască într-o singură țară.', rau: 'Scopul României era unirea cu Transilvania, unde trăiau mulți români.' }, s: { obiecte: INTRARE } },
  { c: 'B', poza: 'arata', t: 'Au urmat ani foarte grei. Bucureștiul a fost ocupat, iar regele, guvernul și mulți oameni s-au mutat la Iași. Iarna a fost grea, cu frig și lipsuri. Dar oamenii s-au ajutat între ei și nu și-au pierdut speranța.', s: { obiecte: GREU } },
  { c: 'B', poza: 'arata', t: 'În vara lui o mie nouă sute șaptesprezece, soldații români au arătat cât de hotărâți sunt. La Mărăști, la Mărășești și la Oituz, au apărat ce mai rămăsese liber din țară.', s: { obiecte: VARA } },
  { c: 'B', poza: 'arata', t: 'La Mărășești, soldații conduși de generalul Eremia Grigorescu au avut un îndemn: Pe aici nu se trece! Aceste cuvinte au dat curaj întregii țări și au rămas până azi un semn al hotărârii.', s: { obiecte: GRIGORESCU } },
  { c: 'B', q: { text: 'Ce general este legat de îndemnul „Pe aici nu se trece!”?', var: ['Eremia Grigorescu', 'Carol Davila', 'Mihai Viteazul'], corect: 'Eremia Grigorescu', bine: 'Corect! Generalul Eremia Grigorescu și soldații lui, la Mărășești.', rau: 'Davila a fost medic, iar Mihai Viteazul a trăit cu trei sute de ani mai devreme. Îndemnul e legat de generalul Eremia Grigorescu.' }, s: { obiecte: GRIGORESCU } },
  { c: 'B', poza: 'arata', t: 'Ecaterina Teodoroiu era o tânără din satul Vădeni, din Gorj. La început a fost soră de caritate și îi îngrijea pe soldații bolnavi și răniți. Apoi a cerut să fie alături de soldați, ca să-și apere țara. Pentru curajul ei a primit gradul de sublocotenent, lucru foarte rar pentru o femeie atunci.', s: { obiecte: ECATERINA } },
  { c: 'B', poza: 'arata', t: 'Regina Maria mergea prin spitale, îmbrăcată ca o soră medicală, vorbea cu soldații și le dădea curaj. Oamenii o iubeau și îi spuneau mama răniților.', s: { obiecte: MARIA } },
  { c: 'B', poza: 'arata', t: 'Mulți alții au ajutat: surorile de caritate îi îngrijeau pe bolnavi, oamenii de acasă munceau și pentru cei plecați, iar cercetașii, copii și tineri, duceau scrisori și ajutau în spitale și în gări.', s: { obiecte: AJUTOR } },
  { c: 'B', q: { text: 'Ce făcea Ecaterina Teodoroiu înainte să fie alături de soldați?', var: ['era soră de caritate', 'era regină', 'era profesoară de muzică'], corect: 'era soră de caritate', bine: 'Bravo! La început îi îngrijea pe soldații bolnavi și răniți.', rau: 'Regină era Maria. Ecaterina Teodoroiu a fost la început soră de caritate.' }, s: { obiecte: cu(ECATERINA, 'e2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În toamna lui o mie nouă sute optsprezece, războiul s-a încheiat, iar pacea a venit. Și s-a împlinit visul pentru care se străduiseră atât de mult: Marea Unire.', s: { obiecte: PACE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Așezăm faptele pe axa timpului. De data asta, între două liniuțe vecine este un singur an. Războiul începe în o mie nouă sute paisprezece, iar România intră în o mie nouă sute șaisprezece.', s: { obiecte: [AXA, ...A14(true), ...A16(true)] } },
  { c: 'C', poza: 'gandeste', t: 'Pun și eu: Mărășești, în o mie nouă sute șaptesprezece, și pacea cu Marea Unire, în o mie nouă sute optsprezece.', s: { obiecte: [AXA, ...A14(), ...A16(), ...A17(true), ...A18(true)] } },
  { c: 'B', q: { text: 'Câți ani a durat Primul Război Mondial (1914 – 1918)?', rostit: 'Câți ani a durat Primul Război Mondial, din o mie nouă sute paisprezece până în o mie nouă sute optsprezece?', var: ['cam patru ani', 'cam un an', 'cam zece ani'], corect: 'cam patru ani', bine: 'Corect! O mie nouă sute optsprezece minus o mie nouă sute paisprezece fac patru.', rau: 'Scădem: o mie nouă sute optsprezece minus o mie nouă sute paisprezece fac patru. Războiul a durat cam patru ani.' }, s: { obiecte: [AXA, ...A14(true), ...A16(), ...A17(), ...A18(true)] } },
  { c: 'B', q: { text: 'Anul 1917 face parte din secolul:', rostit: 'Anul o mie nouă sute șaptesprezece face parte din secolul:', var: ['al douăzecilea', 'al nouăsprezecelea', 'al optsprezecelea'], corect: 'al douăzecilea', bine: 'Bravo! Tăiem ultimele două cifre, rămâne nouăsprezece, adunăm unu: al douăzecilea.', rau: 'Tăiem ultimele două cifre: rămâne nouăsprezece. Adunăm unu și obținem secolul al douăzecilea.' } },
  { c: 'B', poza: 'arata', t: 'Acum potrivim fiecare erou cu fapta lui: Ecaterina Teodoroiu, regina Maria și cercetașii.', s: { obiecte: CINE } },
  { c: 'B', q: { text: 'Cui i se spunea „mama răniților”?', var: ['reginei Maria', 'Ecaterinei Teodoroiu', 'cercetașilor'], corect: 'reginei Maria', bine: 'Corect! Regina Maria mergea prin spitale și le dădea curaj soldaților.', rau: 'Ecaterina este eroina de la Jiu. Mama răniților i se spunea reginei Maria.' }, s: { obiecte: cu(CINE, ['o2', 'o5'], { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: mondial nu înseamnă că au luptat toate țările lumii. Înseamnă că au fost amestecate foarte multe țări, de pe mai multe continente.', s: { obiecte: TABERE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: războiul a început în o mie nouă sute paisprezece, dar România a intrat în el abia în o mie nouă sute șaisprezece. Nu încurcăm cei doi ani.', s: { obiecte: [AXA, ...A14(true), ...A16(true)] } },
  { c: 'B', q: { text: 'În 1914, România era deja în război?', rostit: 'În o mie nouă sute paisprezece, România era deja în război?', var: ['nu, a intrat abia peste doi ani', 'da, de la început'], corect: 'nu, a intrat abia peste doi ani', bine: 'Corect! Războiul a început în o mie nouă sute paisprezece, dar România a intrat în o mie nouă sute șaisprezece.', rau: 'România a așteptat doi ani. A intrat în război abia în o mie nouă sute șaisprezece.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: eroii nu au fost doar soldații. Au fost și surorile care îngrijeau bolnavii, regina, oamenii care munceau acasă și copiii cercetași. Fiecare a avut partea lui de curaj.', s: { obiecte: AJUTOR } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Și azi avem eroi printre noi: pompierii, medicii, salvamontiștii și toți cei care îi ajută pe alții, chiar și cu riscuri. Ei au același curaj și aceeași grijă pentru ceilalți.', s: { obiecte: AZI } },
  { c: 'B', poza: 'arata', t: 'Când mergi la monumentul eroilor din localitatea ta, poți aduce o floare. Vorbim încet și cu respect, nu ne cățărăm pe el și nu aruncăm nimic în jur. Citește numele scrise pe el: au fost oameni din satul sau orașul tău.', s: { obiecte: MONUMENT } },
  { c: 'B', q: { text: 'Ești cu clasa la monumentul eroilor. Ce faci?', var: ['ascult și vorbesc încet, cu respect', 'mă cațăr pe el', 'alerg și strig în jurul lui'], corect: 'ascult și vorbesc încet, cu respect', bine: 'Foarte bine! Așa le arătăm eroilor recunoștința noastră.', rau: 'Monumentul eroilor e un loc de respect. Acolo ascultăm și vorbim încet.' }, s: { obiecte: MONUMENT } },
  { c: 'C', poza: 'bucuros', t: 'O să-i întreb pe bunici dacă știu povești despre străbunicii lor din vremea aceea!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre eroii Primului Război Mondial.', s: { obiecte: [], card: { titlu: '⭐ Eroi ai Primului Război Mondial', randuri: ['Războiul: 1914 – 1918; România intră în 1916, pentru unire.', 'Capitala se mută la Iași; oamenii nu se dau bătuți.', 'Vara lui 1917: Mărăști, Mărășești, Oituz – „Pe aici nu se trece!”', 'Ecaterina Teodoroiu, regina Maria, surorile, cercetașii: toți eroi.', '1918: pacea și Marea Unire.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Eroii au avut curaj și s-au gândit la ceilalți.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cine a fost „eroina de la Jiu”?', null, 'Ecaterina Teodoroiu', ['regina Maria', 'Ana Davila'], 'Ecaterina Teodoroiu, din Gorj.'),
    b('Ce cuvinte au rămas de la Mărășești?', null, 'Pe aici nu se trece!', ['Suntem independenți!', 'Pământ!'], 'Pe aici nu se trece! a fost îndemnul de la Mărășești.'),
    b('Cine îi vizita pe soldați prin spitale?', null, 'regina Maria', ['Mihai Viteazul', 'Ștefan cel Mare'], 'Regina Maria era numită mama răniților.'),
    // mediu
    e('În ce oraș s-au mutat regele și guvernul în anii grei?', null, 'Iași', ['Constanța', 'Timișoara'], 'Bucureștiul a fost ocupat, așa că s-au mutat la Iași.'),
    e('În ce tabără a intrat România?', null, 'alături de Franța, Anglia și Rusia', ['alături de Germania', 'în nicio tabără'], 'România a intrat alături de Franța, Anglia și Rusia.'),
    e('Ce grad a primit Ecaterina Teodoroiu?', null, 'sublocotenent', ['general', 'regină'], 'Pentru curajul ei, a primit gradul de sublocotenent.'),
    // de gândire
    e('Care dintre aceștia este un erou de azi?', null, 'un pompier care salvează oameni', ['cineva care se laudă mult', 'cineva care strică băncile din parc'], 'Eroul face ceva greu și curajos pentru ceilalți.'),
    e('Ce s-a întâmplat în același an cu sfârșitul războiului?', null, 'Marea Unire', ['Unirea Principatelor', 'independența'], 'În o mie nouă sute optsprezece: pacea și Marea Unire.'),
  ];
}
