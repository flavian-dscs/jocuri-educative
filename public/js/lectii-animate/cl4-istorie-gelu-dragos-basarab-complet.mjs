// Istorie, clasa a IV-a (varianta Completă): Figuri legendare – Gelu, Dragoș, Basarab, pe larg. Voievod, domn; sursele:
// cronici (Anonymus – „Faptele ungurilor”, Grigore Ureche – letopisețul Moldovei, Cronica pictată de la Viena), legendă și
// fapt istoric; Gelu în Transilvania, alături de Glad (Banat) și Menumorut (Crișana); Dragoș și legenda descălecatului
// (bourul, Molda, râul Moldova, capul de bour), Bogdan face din Moldova o țară de sine stătătoare (1359); Basarab I,
// Întemeietorul, Posada (1330), Cronica pictată; exersăm: axa timpului (pe la 900, 1330, 1359), secolul, legendă sau fapt;
// capcane: legenda nu e dovadă, Dragoș nu e primul domn de sine stătător, Țara Românească nu e România de azi; aplicăm:
// capul de bour și acvila pe stema României de azi, legenda locului natal. Fără descrieri de lupte.
// Varianta De bază: cl4-istorie-gelu-dragos-basarab. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-gelu-dragos-basarab-complet', baza: 'cl4-istorie-gelu-dragos-basarab', titlu: 'Figuri legendare: Gelu, Dragoș, Basarab', icon: '🛡️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-gelu-dragos-basarab'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim
const START = [ob('s1', '🛡️', 'Gelu', 112, 140, 90), ob('s2', '🐂', 'Dragoș', 312, 140, 90), ob('s3', '🦅', 'Basarab', 512, 140, 90), et('s4', 'conducători din vremuri de demult', 312, 290, '#fde68a', 20)];
const TITLURI = [et('t1', 'VOIEVOD: conducătorul ținutului și al oastei', 312, 90, '#fde68a', 19), et('t2', 'DOMN: conducătorul unei țări de sine stătătoare', 312, 170, '#bbf7d0', 19), et('t3', 'CNEZ: conducătorul unui sat sau al unei văi', 312, 250, '#ffffff', 19)];

// Descoperim
const SURSE = [ob('c1', '📜', 'Faptele ungurilor: Anonymus', 112, 130, 80), ob('c2', '📖', 'letopisețul lui Grigore Ureche', 312, 130, 80), ob('c3', '🖼️', 'Cronica pictată de la Viena', 512, 130, 80), et('c4', 'CRONICĂ: întâmplările scrise în ordinea lor', 312, 290, '#fde68a', 19)];
const LEGENDA = [ob('l1', '🐉', 'legendă: sâmbure de adevăr', 170, 130, 90), ob('l2', '🔎', 'fapt istoric: dovedit', 460, 130, 90), et('l3', 'istoricul compară mai multe surse', 312, 290, '#bbf7d0', 20)];
const TREI = [et('g1', 'Menumorut: Crișana', 160, 90, '#ffffff', 19), et('g2', 'Gelu: Transilvania', 400, 130, '#fde68a', 22), et('g3', 'Glad: Banat', 180, 220, '#ffffff', 19), et('g4', 'voievozi pomeniți de Anonymus', 312, 310, '#bbf7d0', 19)];
const DRAGOS = [ob('d1', '🏔️', 'Maramureș', 100, 130, 80), { k: 'd2', w: '➜', x: 210, y: 130, m: 40, c: '#86efac' }, ob('d3', '🐂', 'urmărind un bour', 320, 130, 80), { k: 'd4', w: '➜', x: 430, y: 130, m: 40, c: '#86efac' }, ob('d5', '🏞️', 'râul Moldova', 535, 130, 80), et('d6', 'legenda descălecatului', 312, 290, '#fde68a', 20)];
const MOLDA = [ob('m1', '🐕', 'cățeaua Molda', 112, 130, 80), ob('m2', '🏞️', 'râul Moldova', 312, 130, 80), ob('m3', '🐂', 'capul de bour pe stemă', 512, 130, 80), et('m4', 'de aici, numele țării: MOLDOVA', 312, 290, '#bbf7d0', 20)];
const BOGDAN = [ob('o1', '🏔️', 'Bogdan, tot din Maramureș', 170, 130, 90), ob('o2', '🏳️', 'Moldova de sine stătătoare', 460, 130, 90), et('o3', '1359: Moldova nu mai ascultă de alt rege', 312, 290, '#bbf7d0', 19)];
const BASARAB = [ob('b1', '🦅', 'Basarab I, Întemeietorul', 170, 130, 90), ob('b2', '🏞️', 'între Carpați și Dunăre', 460, 130, 90), et('b3', 'a unit ținuturile într-o țară: Țara Românească', 312, 290, '#fde68a', 18)];
const POSADA = [ob('p1', '⛰️', 'Posada, 1330', 112, 130, 80), ob('p2', '🖼️', 'Cronica pictată', 312, 130, 80), ob('p3', '🏳️', 'țară de sine stătătoare', 512, 130, 80), et('p4', 'o întâmplare desenată de un pictor al vremii', 312, 290, '#fffbea', 18)];

// Exersăm: axa 800 – 1500, pas de un secol
const X1 = 60, P1 = 80, x1 = (an) => Math.round(X1 + ((an - 800) / 100) * P1);
const AXA = { k: 'axa', img: axaImg(['800', '900', '1000', '1100', '1200', '1300', '1400', '1500'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const GE = (l = false) => pe('gelu', '🛡️', 'pe la 900', x1(900), l), BA = (l = false) => pe('bas', '🦅', '1330', x1(1330) - 8, l), BO = (l = false) => pe('bog', '🐂', '1359', x1(1359) + 8, l, 150);
const LEG = [et('x1', 'pe la 900: Gelu, în Transilvania', 312, 36, '#fffbea', 16), et('x2', '1330: Basarab, la Posada', 312, 72, '#fffbea', 16), et('x3', '1359: Bogdan, Moldova de sine stătătoare', 312, 108, '#fffbea', 16)];

// Capcane și Aplicăm
const HARTA = [et('h1', 'Țara Românească', 200, 130, '#bfdbfe', 20), et('h2', 'Moldova', 440, 90, '#bbf7d0', 20), et('h3', 'Transilvania', 300, 60, '#fde68a', 20), et('h4', 'România de azi le cuprinde pe toate', 312, 250, '#ffffff', 19)];
const STEMA = [ob('st1', '🦅', 'acvila: Țara Românească', 170, 130, 90), ob('st2', '🐂', 'capul de bour: Moldova', 460, 130, 90), et('st3', 'pe stema României de azi', 312, 290, '#fde68a', 20)];
const LOCUL = [ob('lo1', '👵', 'întrebăm bunicii', 112, 130, 80), ob('lo2', '🏞️', 'de unde vine numele locului?', 312, 130, 80), ob('lo3', '📚', 'căutăm la bibliotecă', 512, 130, 80), et('lo4', 'legenda locului meu', 312, 290, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi deschidem cronici vechi și îi cunoaștem pe trei conducători de demult: Gelu, Dragoș și Basarab. Pe unii îi știm din istorie, pe alții mai ales din legende.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Erau regi, ca în povești?' },
  { c: 'B', poza: 'arata', t: 'La noi, conducătorii se numeau altfel. Voievodul conducea un ținut și oastea care îl apăra. Domnul conducea o țară de sine stătătoare. Iar cnezul conducea un sat sau o vale.', s: { obiecte: TITLURI } },
  { c: 'B', q: { text: 'Cine conducea o țară de sine stătătoare?', var: ['domnul', 'cnezul', 'cronicarul'], corect: 'domnul', bine: 'Corect! Domnul conducea întreaga țară. Cnezul conducea doar un sat sau o vale.', rau: 'Cnezul conducea un sat, iar cronicarul scria cronici. Țara o conducea domnul.' }, s: { obiecte: cu(TITLURI, 't2', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Despre ei aflăm din cronici, cărți vechi în care întâmplările erau scrise în ordinea lor. Una dintre cele mai vechi cronici are chiar imagini pictate: Cronica pictată de la Viena.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'Unele povești din cronici sunt legende: au un sâmbure de adevăr, dar nu putem dovedi fiecare amănunt. Altele sunt fapte istorice, pe care le confirmă mai multe surse. Istoricul le compară cu grijă.', s: { obiecte: LEGENDA } },
  { c: 'B', poza: 'arata', t: 'Cronica numită Faptele ungurilor a fost scrisă acum mai bine de opt sute de ani, de un autor care nu și-a scris numele. Îi spunem Anonymus. El povestește despre Gelu, un voievod român din Transilvania, care conducea românii și slavii.', s: { obiecte: SURSE.slice(0, 1).concat(et('c5', 'Gelu: voievod al românilor și slavilor', 312, 290, '#fde68a', 19)) } },
  { c: 'B', poza: 'arata', t: 'Tot Anonymus pomenește alți doi voievozi: Glad, în Banat, și Menumorut, în Crișana. Când au sosit oștile ungurilor, Gelu și-a apărat cu curaj ținutul. Până la urmă, ungurii au ajuns stăpâni acolo, dar cronica arată că românii trăiau în Transilvania, cu voievozii lor.', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Ce voievod pomenit de Anonymus conducea în Banat?', var: ['Glad', 'Gelu', 'Dragoș'], corect: 'Glad', bine: 'Bravo! Glad era în Banat, Menumorut în Crișana, iar Gelu în Transilvania.', rau: 'Gelu era în Transilvania, iar Dragoș e legat de Moldova. În Banat conducea Glad.' }, s: { obiecte: cu(TREI, 'g3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În Moldova, cronicarul Grigore Ureche povestește legenda lui Dragoș, un voievod din Maramureș. Dragoș a pornit pe urmele unui bour, un taur sălbatic, mare, cu coarne lungi, și l-a urmărit peste munți, până pe valea unui râu.', s: { obiecte: DRAGOS } },
  { c: 'B', poza: 'arata', t: 'Locul i-a plăcut atât de mult, încât a rămas acolo cu oamenii lui. Așezarea într-un ținut nou se numea descălecat. Râul a primit numele cățelei lui, Molda, iar ținutul s-a numit Moldova. Capul de bour a ajuns pe stema țării.', s: { obiecte: MOLDA } },
  { c: 'B', poza: 'arata', t: 'Mai târziu, alt voievod din Maramureș, Bogdan, a trecut și el munții. În anul o mie trei sute cincizeci și nouă, el a făcut din Moldova o țară de sine stătătoare, care nu mai asculta de regele Ungariei.', s: { obiecte: BOGDAN } },
  { c: 'B', q: { text: 'Cine a făcut din Moldova o țară de sine stătătoare?', var: ['Bogdan', 'Dragoș', 'Gelu'], corect: 'Bogdan', bine: 'Corect! Dragoș apare în legenda descălecatului, dar Bogdan a făcut Moldova de sine stătătoare.', rau: 'Dragoș e eroul legendei descălecatului. Moldova a devenit țară de sine stătătoare sub Bogdan.' }, s: { obiecte: BOGDAN } },
  { c: 'B', poza: 'arata', t: 'La sud de Carpați, Basarab I a unit ținuturile dintre munți și Dunăre într-o singură țară: Țara Românească. De aceea i se spune Întemeietorul.', s: { obiecte: BASARAB } },
  { c: 'B', poza: 'arata', t: 'În o mie trei sute treizeci, regele Ungariei a venit cu o oaste mare, ca să-l supună. La Posada, într-un loc strâmt între munți, oastea lui Basarab a câștigat. Întâmplarea apare și în imaginile Cronicii pictate. De atunci, Țara Românească a fost de sine stătătoare.', s: { obiecte: POSADA } },
  { c: 'B', q: { text: 'De ce i se spune lui Basarab I „Întemeietorul”?', var: ['a unit ținuturile într-o țară', 'a scris prima cronică', 'a venit din Maramureș'], corect: 'a unit ținuturile într-o țară', bine: 'Bravo! A unit ținuturile dintre Carpați și Dunăre în Țara Românească.', rau: 'Din Maramureș au venit Dragoș și Bogdan. Basarab a unit ținuturile dintre Carpați și Dunăre: a întemeiat Țara Românească.' }, s: { obiecte: BASARAB } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Așezăm acum întâmplările pe axa timpului, cu pasul de un secol. Gelu a trăit pe la anul nouă sute, după povestirea lui Anonymus.', s: { obiecte: [AXA, ...GE(true), LEG[0]] } },
  { c: 'C', poza: 'gandeste', t: 'Pun și eu: Posada, în o mie trei sute treizeci, iar Moldova de sine stătătoare, în o mie trei sute cincizeci și nouă. Sunt aproape, în același secol!', s: { obiecte: [AXA, ...GE(), ...BA(true), ...BO(true), ...LEG] } },
  { c: 'B', q: { text: 'Anul 1330 face parte din secolul:', rostit: 'Anul o mie trei sute treizeci face parte din secolul:', var: ['al paisprezecelea', 'al treisprezecelea', 'al treilea'], corect: 'al paisprezecelea', bine: 'Corect! Tăiem ultimele două cifre, rămâne treisprezece, adunăm unu: secolul al paisprezecelea.', rau: 'Tăiem ultimele două cifre: rămâne treisprezece. Adunăm unu și obținem secolul al paisprezecelea.' }, s: { obiecte: [AXA, ...GE(), ...BA(true), ...BO(), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la Posada (1330) până când Moldova a devenit de sine stătătoare (1359)?', rostit: 'Câți ani au trecut de la Posada, în o mie trei sute treizeci, până când Moldova a devenit de sine stătătoare, în o mie trei sute cincizeci și nouă?', var: [29, 39, 19], corect: 29, bine: 'Bravo! O mie trei sute cincizeci și nouă minus o mie trei sute treizeci fac douăzeci și nouă de ani.', rau: 'Scădem: o mie trei sute cincizeci și nouă minus o mie trei sute treizeci fac douăzeci și nouă de ani.' }, s: { obiecte: [AXA, ...GE(), ...BA(true), ...BO(true), ...LEG] } },
  { c: 'B', q: { text: '„Dragoș a urmărit un bour până pe valea râului Moldova.” Este:', var: ['o legendă', 'un fapt dovedit'], corect: 'o legendă', bine: 'Corect! Este povestea descălecatului, o legendă. Are un sâmbure de adevăr, dar amănuntele nu se pot dovedi.', rau: 'Nimeni nu poate dovedi povestea bourului și a cățelei Molda. Este o legendă, povestită de cronicari.' }, s: { obiecte: DRAGOS } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: legenda nu este o dovadă. Poate că numele râului Moldova e mai vechi decât Dragoș! Legenda ne spune însă ceva adevărat: oameni din Maramureș au trecut munții și au ajutat la întemeierea Moldovei.', s: { obiecte: LEGENDA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Dragoș este eroul descălecatului, dar Moldova a devenit țară de sine stătătoare abia sub Bogdan. Nu-i încurcăm pe cei doi voievozi din Maramureș!', s: { obiecte: BOGDAN } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Țara Românească nu este același lucru cu România de azi. Țara Românească era doar ținutul dintre Carpați și Dunăre. România de azi cuprinde și Moldova, și Transilvania, și alte ținuturi.', s: { obiecte: HARTA } },
  { c: 'B', q: { text: 'Țara Românească întemeiată de Basarab este:', var: ['o parte din România de azi', 'toată România de azi', 'o țară din afara Europei'], corect: 'o parte din România de azi', bine: 'Bravo! Era ținutul dintre Carpați și Dunăre, adică doar o parte din România de azi.', rau: 'Țara Românească era doar ținutul dintre Carpați și Dunăre. România de azi cuprinde mai multe ținuturi istorice.' }, s: { obiecte: cu(HARTA, 'h1', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Legendele trăiesc și azi. Uită-te la stema României: pe ea găsești acvila, semnul Țării Românești, și capul de bour, semnul Moldovei. Stema apare pe documente și pe clădirile instituțiilor.', s: { obiecte: STEMA } },
  { c: 'B', q: { text: 'Ce semn al Moldovei găsim pe stema României de azi?', var: ['capul de bour', 'o corabie', 'un castel'], corect: 'capul de bour', bine: 'Corect! Bourul din legenda lui Dragoș a ajuns până pe stema de azi a țării.', rau: 'Semnul Moldovei este capul de bour, din legenda lui Dragoș.' }, s: { obiecte: cu(STEMA, 'st2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Și satul bunicilor mei are o legendă despre numele lui! O s-o întreb pe bunica.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Multe locuri au legende despre nume. Întreabă bunicii, caută la bibliotecă și scrie legenda locului tău. Apoi gândește-te, ca un istoric: ce ar putea fi adevărat în ea?', s: { obiecte: LOCUL } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre cei trei conducători.', s: { obiecte: [], card: { titlu: '⭐ Gelu, Dragoș, Basarab', randuri: ['Voievod: conduce ținutul și oastea. Domn: conduce țara.', 'Gelu: voievod al românilor din Transilvania (Anonymus).', 'Dragoș: legenda descălecatului; Bogdan: Moldova de sine stătătoare, 1359.', 'Basarab I, Întemeietorul: Țara Românească; Posada, 1330.', 'Legenda are un sâmbure de adevăr, dar nu e dovadă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gelu: Transilvania. Dragoș și Bogdan: Moldova. Basarab: Țara Românească.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce animal urmărea Dragoș în legendă?', null, 'un bour', ['un urs', 'un lup'], 'Dragoș urmărea un bour, un taur sălbatic.'),
    b('Cine a întemeiat Țara Românească?', null, 'Basarab I', ['Gelu', 'Dragoș'], 'Basarab I este numit Întemeietorul.'),
    b('Ce cronicar povestește legenda lui Dragoș?', null, 'Grigore Ureche', ['Anonymus', 'Herodot'], 'Grigore Ureche a scris letopisețul Moldovei.'),
    // mediu
    e('Cine conducea în Crișana, după Anonymus?', null, 'Menumorut', ['Glad', 'Bogdan'], 'Menumorut în Crișana, Glad în Banat, Gelu în Transilvania.'),
    e('În ce an a devenit Moldova țară de sine stătătoare?', null, 1359, [1330, 1600], 'Sub Bogdan, în o mie trei sute cincizeci și nouă.'),
    e('Ce este o cronică?', null, 'o carte cu întâmplări în ordinea lor', ['o hartă a lumii', 'o poezie de dragoste'], 'Cronicarii scriau întâmplările importante, una după alta.'),
    // de gândire
    e('Ce poate fi adevărat în legenda lui Dragoș?', null, 'au venit oameni din Maramureș', ['cățeaua a numit râul', 'bourul vorbea'], 'Legenda păstrează amintirea venirii unor oameni din Maramureș.'),
    e('Posada (1330) și Moldova de sine stătătoare (1359) sunt în același secol?', 'Posada, din o mie trei sute treizeci, și Moldova de sine stătătoare, din o mie trei sute cincizeci și nouă, sunt în același secol?', 'da, al paisprezecelea', ['nu', 'da, al treisprezecelea'], 'Ambii ani sunt între o mie trei sute unu și o mie patru sute.'),
  ];
}
