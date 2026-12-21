// Istorie, clasa a IV-a: Eroi ai Primului Război Mondial. Războiul mondial (1914 – 1918, multe țări); România intră în
// 1916, ca să unească ținuturile locuite de români; anii grei, mutarea la Iași; vara lui 1917: Mărăști, Mărășești, Oituz,
// „Pe aici nu se trece!”; eroi: Ecaterina Teodoroiu, „eroina de la Jiu”, întâi soră de caritate, apoi sublocotenent;
// regina Maria, „mama răniților”; cercetașii; eroul = om care face ceva greu și curajos pentru ceilalți; cinstirea:
// monumentele, Ziua Eroilor, ansamblul lui Brâncuși de la Târgu Jiu; pacea și Marea Unire. Fără descrieri de lupte și
// fără moarte descrisă. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-eroi-primul-razboi', titlu: 'Eroi ai Primului Război Mondial', icon: '🎖️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-eroi-primul-razboi'] };
export const CAPITOLE = ['Pornim', 'Un război mare', 'Eroi și eroine', 'Cum îi cinstim', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🎖️', 'eroi', 200, 140, 100), ob('s2', '🕊️', 'pace și unire', 430, 140, 100), et('s3', 'Primul Război Mondial: 1914 – 1918', 312, 290, '#fde68a', 21)];
const EROU = [ob('h1', '💪', 'curaj', 112, 130, 80), ob('h2', '🤝', 'pentru ceilalți', 312, 130, 80), ob('h3', '🛡️', 'apără țara', 512, 130, 80), et('h4', 'EROUL: face ceva greu și curajos pentru alții', 312, 290, '#bbf7d0', 19)];
const RAZBOI = [ob('r1', '🌍', 'multe țări din lume', 170, 130, 90), ob('r2', '🇷🇴', 'România intră în 1916', 460, 130, 90), et('r3', 'scopul: unirea tuturor românilor', 312, 290, '#fde68a', 21)];
const GREU = [ob('g1', '🏙️', 'capitala se mută la Iași', 170, 130, 90), ob('g2', '❄️', 'iarnă grea, lipsuri', 460, 130, 90), et('g3', 'ani grei, dar oamenii nu s-au dat bătuți', 312, 290, '#fecaca', 19)];
const VARA = [ob('v1', '🛡️', 'Mărăști', 112, 130, 80), ob('v2', '🛡️', 'Mărășești', 312, 130, 80), ob('v3', '🛡️', 'Oituz', 512, 130, 80), et('v4', 'vara lui 1917: „Pe aici nu se trece!”', 312, 290, '#fde68a', 21)];
const ECATERINA = [ob('e1', '🩹', 'întâi: soră de caritate', 170, 130, 90), ob('e2', '🎖️', 'apoi: sublocotenent', 460, 130, 90), et('e3', 'Ecaterina Teodoroiu, „eroina de la Jiu”', 312, 290, '#fde68a', 20)];
const MARIA = [ob('m1', '👑', 'regina Maria', 170, 130, 90), ob('m2', '🏥', 'prin spitale, alături de soldați', 460, 130, 90), et('m3', '„mama răniților”', 312, 290, '#bbf7d0', 22)];
const CERCETASI = [ob('c1', '🧒', 'cercetașii: copii și tineri', 170, 130, 90), ob('c2', '✉️', 'duceau scrisori, ajutau în spitale', 460, 130, 90), et('c3', 'și copiii au fost de ajutor', 312, 290, '#bbf7d0', 21)];
const CINSTE = [ob('k1', '🗿', 'monumentele eroilor', 112, 130, 80), ob('k2', '🕯️', 'Ziua Eroilor', 312, 130, 80), ob('k3', '🏛️', 'Brâncuși, la Târgu Jiu', 512, 130, 80), et('k4', 'cum îi cinstim pe eroi', 312, 290, '#fde68a', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi vorbim despre o vreme grea, Primul Război Mondial, și despre oamenii curajoși din acea vreme, pe care îi numim eroi.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Cine poate fi numit erou?' },
  { c: 'B', poza: 'arata', t: 'Eroul este un om care face ceva greu și curajos pentru ceilalți: își apără țara, îi ajută pe cei în nevoie, nu se dă bătut. Un erou se gândește întâi la alții, apoi la el.', s: { obiecte: EROU } },
  { c: 'B', q: { text: 'Ce face un erou?', var: ['ceva greu și curajos pentru alții', 'doar ce îi place lui', 'se laudă mereu'], corect: 'ceva greu și curajos pentru alții', bine: 'Corect! Eroul se gândește la ceilalți și are curaj.', rau: 'Eroul nu se gândește doar la el. Face ceva greu și curajos pentru ceilalți.' }, s: { obiecte: EROU } },

  // Un război mare
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul Război Mondial a început în o mie nouă sute paisprezece și s-a încheiat în o mie nouă sute optsprezece. I se spune mondial pentru că au fost amestecate în el multe țări din lume.', s: { obiecte: RAZBOI } },
  { c: 'B', poza: 'arata', t: 'România a intrat în război în o mie nouă sute șaisprezece. Scopul ei era ca toți românii, și cei din Transilvania, să trăiască într-o singură țară.', s: { obiecte: cu(RAZBOI, 'r3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Au urmat ani grei. Bucureștiul a fost ocupat, iar regele, guvernul și mulți oameni s-au mutat la Iași. A fost o iarnă grea, cu frig și lipsuri. Dar oamenii nu și-au pierdut speranța.', s: { obiecte: GREU } },
  { c: 'B', poza: 'arata', t: 'În vara lui o mie nouă sute șaptesprezece, la Mărăști, Mărășești și Oituz, soldații români au apărat cu mult curaj ce mai rămăsese liber din țară. Cuvintele lor au rămas celebre: Pe aici nu se trece!', s: { obiecte: VARA } },
  { c: 'B', q: { text: 'În ce an a intrat România în Primul Război Mondial?', var: [1916, 1914, 1877], corect: 1916, bine: 'Bravo! România a intrat în război în o mie nouă sute șaisprezece.', rau: 'Războiul a început în o mie nouă sute paisprezece, dar România a intrat în o mie nouă sute șaisprezece.' }, s: { obiecte: RAZBOI } },
  { c: 'B', q: { text: 'Ce cuvinte au rămas celebre de la Mărășești?', var: ['Pe aici nu se trece!', 'Pământ!', 'Hai să dăm mână cu mână!'], corect: 'Pe aici nu se trece!', bine: 'Corect! Pe aici nu se trece! arată hotărârea soldaților români.', rau: 'Hai să dăm mână cu mână e din Hora Unirii. La Mărășești, soldații au spus: Pe aici nu se trece!' }, s: { obiecte: VARA } },

  // Eroi și eroine
  { cap: 2, c: 'B', poza: 'arata', t: 'O eroină a acelor ani a fost Ecaterina Teodoroiu, o tânără din Gorj. La început a fost soră de caritate, adică îi îngrijea pe soldații bolnavi și răniți. Apoi a cerut să fie alături de soldați, ca să-și apere țara.', s: { obiecte: ECATERINA } },
  { c: 'B', poza: 'arata', t: 'Pentru curajul ei a primit gradul de sublocotenent, ceea ce era foarte rar pentru o femeie în acea vreme. Este numită eroina de la Jiu.', s: { obiecte: cu(ECATERINA, 'e2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Regina Maria mergea prin spitale, îmbrăcată ca o soră medicală, și îi îmbărbăta pe soldați. Oamenii o iubeau și îi spuneau mama răniților.', s: { obiecte: MARIA } },
  { c: 'B', poza: 'arata', t: 'Au ajutat și copiii! Cercetașii, copii și tineri, duceau scrisori, ajutau în spitale și în gări. Fiecare a făcut ce a putut.', s: { obiecte: CERCETASI } },
  { c: 'C', poza: 'bucuros', t: 'Deci și un copil poate fi de ajutor într-o vreme grea!' },
  { c: 'B', q: { text: 'Cine a fost numită „eroina de la Jiu”?', var: ['Ecaterina Teodoroiu', 'regina Maria', 'Ana Davila'], corect: 'Ecaterina Teodoroiu', bine: 'Bravo! Ecaterina Teodoroiu, o tânără curajoasă din Gorj.', rau: 'Regina Maria era mama răniților. Eroina de la Jiu este Ecaterina Teodoroiu.' }, s: { obiecte: ECATERINA } },
  { c: 'B', q: { text: 'De ce i se spunea reginei Maria „mama răniților”?', var: ['îi vizita și îi îmbărbăta în spitale', 'conducea corăbii', 'scria cronici'], corect: 'îi vizita și îi îmbărbăta în spitale', bine: 'Corect! Regina mergea prin spitale și le dădea curaj soldaților.', rau: 'Regina Maria mergea prin spitale și îi îmbărbăta pe soldați. De aceea i se spunea mama răniților.' }, s: { obiecte: MARIA } },

  // Cum îi cinstim
  { cap: 3, c: 'B', poza: 'arata', t: 'Războiul s-a încheiat în toamna lui o mie nouă sute optsprezece, iar pacea a venit, în sfârșit. Tot atunci s-a înfăptuit visul pentru care luptaseră: Marea Unire.' },
  { c: 'B', poza: 'arata', t: 'Pe eroi îi cinstim și azi. Aproape fiecare sat și oraș are un monument al eroilor. De Ziua Eroilor, oamenii aduc flori. La Târgu Jiu, sculptorul Constantin Brâncuși a creat un ansamblu de sculpturi închinat eroilor, cu Coloana fără sfârșit.', s: { obiecte: CINSTE } },
  { c: 'B', q: { text: 'Cum îi cinstim pe eroi?', var: ['ducem flori la monumentul eroilor', 'uităm de ei', 'ne jucăm pe monument'], corect: 'ducem flori la monumentul eroilor', bine: 'Bravo! Așa le arătăm eroilor recunoștința noastră.', rau: 'Monumentul eroilor e un loc de respect. Îi cinstim aducând flori și amintindu-ne de ei.' }, s: { obiecte: CINSTE } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre eroii Primului Război Mondial.', s: { obiecte: [], card: { titlu: '⭐ Eroi ai Primului Război Mondial', randuri: ['Războiul: 1914 – 1918; România intră în 1916, pentru unire.', 'Vara lui 1917: Mărăști, Mărășești, Oituz – „Pe aici nu se trece!”', 'Ecaterina Teodoroiu, regina Maria, cercetașii: curaj și ajutor.', 'Îi cinstim: monumente, Ziua Eroilor, Brâncuși la Târgu Jiu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Eroii au avut curaj și s-au gândit la ceilalți.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Când s-a încheiat Primul Război Mondial?', null, 1918, [1914, 1877], 'Războiul a durat din o mie nouă sute paisprezece până în o mie nouă sute optsprezece.'),
    e('Unde s-au mutat regele și guvernul în anii grei ai războiului?', null, 'la Iași', ['la Constanța', 'la Cluj'], 'Bucureștiul a fost ocupat, iar regele și guvernul s-au mutat la Iași.'),
    e('Din ce județ era Ecaterina Teodoroiu?', null, 'Gorj', ['Constanța', 'Suceava'], 'Ecaterina Teodoroiu era din Gorj, de pe Valea Jiului.'),
    e('Ce făcea o soră de caritate?', null, 'îngrijea bolnavii și răniții', ['construia poduri', 'conducea țara'], 'Sora de caritate îngrijea soldații bolnavi și răniți.'),
    e('Cine a creat Coloana fără sfârșit, la Târgu Jiu?', null, 'Constantin Brâncuși', ['Nicolae Grigorescu', 'Anghel Saligny'], 'Sculptorul Constantin Brâncuși a creat ansamblul de la Târgu Jiu.'),
    e('Cum ajutau cercetașii în vremea războiului?', null, 'duceau scrisori și ajutau în spitale', ['construiau castele', 'pictau biserici'], 'Cercetașii, copii și tineri, au fost de mare ajutor.'),
  ];
}
