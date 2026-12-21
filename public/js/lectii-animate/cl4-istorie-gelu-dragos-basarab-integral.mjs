// Istorie, clasa a IV-a (varianta Integrală): Figuri legendare – Gelu, Dragoș, Basarab — toată lecția de la școală, spusă
// concis. Ce știm deja: viața în sate, „țările” de pe văi (Țara Hațegului, Țara Oltului, Țara Maramureșului); cnez,
// voievod, domn; cnezat, voievodat; țară de sine stătătoare. Cronici și legende: cronica, cronicarul, Cronica pictată de
// la Viena, legendă și fapt istoric, opere literare. Gelu, Glad și Menumorut în „Faptele ungurilor” (Anonymus).
// Dragoș și Bogdan: legenda descălecatului (bourul, Molda, râul și țara Moldova, capul de bour), Grigore Ureche; Bogdan,
// Moldova de sine stătătoare (1359). Basarab I, Întemeietorul: voievodatele lui Litovoi și Seneslau (1247), legenda lui
// Negru Vodă, Posada (1330), Carol Robert de Anjou, Cronica pictată. Exersăm: axa timpului, secolul, legendă sau fapt.
// Capcane: legenda nu e dovadă, Dragoș și Bogdan, Negru Vodă și Basarab, Țara Românească nu e România de azi.
// Aplicăm: acvila și capul de bour pe stema României, legenda locului natal. Fără descrieri de lupte.
// Varianta De bază: cl4-istorie-gelu-dragos-basarab. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-gelu-dragos-basarab-integral', baza: 'cl4-istorie-gelu-dragos-basarab', titlu: 'Figuri legendare: Gelu, Dragoș, Basarab', icon: '🛡️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-gelu-dragos-basarab'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Cronici și legende', 'Gelu, Glad și Menumorut', 'Dragoș și Bogdan', 'Basarab I, Întemeietorul', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const SAGEATA = (k, x, y) => ({ k, w: '➜', x, y, m: 40, c: '#86efac' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim și Ce știm deja
const START = [ob('s1', '🛡️', 'Gelu', 112, 140, 90), ob('s2', '🐂', 'Dragoș', 312, 140, 90), ob('s3', '🦅', 'Basarab', 512, 140, 90), et('s4', 'conducători din vremuri de demult', 312, 290, '#fde68a', 20)];
const TARI_MICI = [ob('m1', '🏘️', 'sate pe văi', 112, 130, 80), ob('m2', '⛰️', 'la adăpostul munților', 312, 130, 80), ob('m3', '🌲', 'și al pădurilor', 512, 130, 80), et('m4', 'Țara Hațegului, Țara Oltului, Țara Maramureșului', 312, 290, '#fffbea', 17)];
const TITLURI = [et('t1', 'CNEZ: conduce un sat sau o vale (cnezat)', 312, 70, '#ffffff', 19), et('t2', 'VOIEVOD: conduce un ținut și oastea (voievodat)', 312, 150, '#fde68a', 19), et('t3', 'DOMN: conduce o țară de sine stătătoare', 312, 230, '#bbf7d0', 19), et('t4', 'DE SINE STĂTĂTOARE = independentă', 312, 310, '#fffbea', 18)];

// Cronici și legende
const SURSE = [ob('c1', '📜', 'cronica', 112, 130, 80), ob('c2', '✍️', 'cronicarul', 312, 130, 80), ob('c3', '🖼️', 'Cronica pictată de la Viena', 512, 130, 80), et('c4', 'CRONICĂ: întâmplările scrise în ordinea lor', 312, 290, '#fde68a', 19)];
const LEGENDA = [ob('l1', '🐉', 'legendă: sâmbure de adevăr', 112, 130, 80), ob('l2', '🔎', 'fapt istoric: dovedit', 312, 130, 80), ob('l3', '📖', 'operă literară: imaginată', 512, 130, 80), et('l4', 'istoricul compară mai multe surse', 312, 290, '#bbf7d0', 20)];

// Gelu, Glad și Menumorut
const ANONYMUS = [ob('a1', '📜', '„Faptele ungurilor”', 160, 130, 90), ob('a2', '❓', 'Anonymus: autor fără nume', 464, 130, 90), et('a3', 'scrisă acum peste 800 de ani; despre anii 900', 312, 290, '#fde68a', 18)];
const GELU = [ob('g1', '🛡️', 'Gelu, voievod', 112, 130, 80), ob('g2', '👥', 'al românilor și slavilor', 312, 130, 80), ob('g3', '💎', 'ținut bogat: aur, sare', 512, 130, 80), et('g4', 'Transilvania: Gelu își apără ținutul', 312, 290, '#fde68a', 19)];
const TREI = [et('g5', 'Menumorut: Crișana', 160, 90, '#ffffff', 19), et('g6', 'Gelu: Transilvania', 400, 130, '#fde68a', 22), et('g7', 'Glad: Banat', 180, 210, '#ffffff', 19), et('g8', 'românii aveau voievozii lor', 312, 310, '#bbf7d0', 19)];

// Dragoș și Bogdan
const DRAGOS = [ob('d1', '🏔️', 'Maramureș', 100, 130, 80), SAGEATA('d2', 210, 130), ob('d3', '🐂', 'urmărind un bour', 320, 130, 80), SAGEATA('d4', 430, 130), ob('d5', '🏞️', 'râul Moldova', 535, 130, 80), et('d6', 'BOUR: taur sălbatic, azi dispărut', 312, 290, '#fde68a', 20)];
const MOLDA = [ob('o1', '🐕', 'cățeaua Molda', 112, 130, 80), ob('o2', '🏞️', 'râul Moldova', 312, 130, 80), ob('o3', '🐂', 'capul de bour pe stemă', 512, 130, 80), et('o4', 'DESCĂLECAT: așezare într-un ținut nou', 312, 270, '#bbf7d0', 19), et('o5', 'Grigore Ureche: Letopisețul Țării Moldovei', 312, 320, '#fffbea', 17)];
const BOGDAN = [ob('b1', '🏔️', 'Bogdan, tot din Maramureș', 160, 130, 90), ob('b2', '🏳️', 'Moldova de sine stătătoare', 464, 130, 90), et('b3', '1359: Moldova nu mai ascultă de regele Ungariei', 312, 290, '#bbf7d0', 18)];

// Basarab I
const INAINTE = [et('i1', '1247: un document pomenește', 312, 70, '#fffbea', 19), et('i2', 'voievozii Litovoi și Seneslau', 312, 120, '#fffbea', 19), et('i3', 'mai multe voievodate și cnezate între Carpați și Dunăre', 312, 210, '#ffffff', 17), et('i4', 'Basarab I le unește: Țara Românească', 312, 290, '#fde68a', 20)];
const BASARAB = [ob('ba1', '🦅', 'Basarab I, Întemeietorul', 160, 130, 90), ob('ba2', '🏞️', 'între Carpați și Dunăre', 464, 130, 90), et('ba3', 'a unit ținuturile într-o țară: Țara Românească', 312, 290, '#fde68a', 18)];
const NEGRU = [ob('ng1', '🏰', 'Țara Făgărașului', 160, 130, 90), ob('ng2', '🐎', 'Negru Vodă „descalecă”', 464, 130, 90), et('ng3', 'legenda descălecatului Țării Românești', 312, 290, '#fecaca', 19)];
const POSADA = [ob('p1', '🤝', 'Basarab cere pace', 112, 130, 80), ob('p2', '⛰️', 'Posada, 1330', 312, 130, 80), ob('p3', '🖼️', 'Cronica pictată', 512, 130, 80), et('p4', 'regele Ungariei: Carol Robert de Anjou', 312, 270, '#fffbea', 18), et('p5', 'Țara Românească: de sine stătătoare', 312, 320, '#bbf7d0', 18)];

// Exersăm: axa 800 – 1500, pas de un secol
const X1 = 60, P1 = 80, x1 = (an) => Math.round(X1 + ((an - 800) / 100) * P1);
const AXA = { k: 'axa', img: axaImg(['800', '900', '1000', '1100', '1200', '1300', '1400', '1500'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const GE = (l = false) => pe('gelu', '🛡️', 'pe la 900', x1(900), l), BA = (l = false) => pe('bas', '🦅', '1330', x1(1330) - 8, l), BO = (l = false) => pe('bog', '🐂', '1359', x1(1359) + 8, l, 150);
const LEG = [et('x1', 'pe la 900: Gelu, în Transilvania', 312, 36, '#fffbea', 16), et('x2', '1330: Basarab, la Posada', 312, 72, '#fffbea', 16), et('x3', '1359: Bogdan, Moldova de sine stătătoare', 312, 108, '#fffbea', 16)];

// Capcane și Aplicăm
const PERECHI = [et('pp1', 'Dragoș: legenda descălecatului', 312, 70, '#fffbea', 19), et('pp2', 'Bogdan: Moldova de sine stătătoare', 312, 120, '#bbf7d0', 19), et('pp3', 'Negru Vodă: legenda Țării Românești', 312, 210, '#fffbea', 19), et('pp4', 'Basarab I: întemeietorul adevărat', 312, 260, '#bbf7d0', 19)];
const HARTA = [et('h1', 'Țara Românească', 200, 130, '#bfdbfe', 20), et('h2', 'Moldova', 440, 90, '#bbf7d0', 20), et('h3', 'Transilvania', 300, 60, '#fde68a', 20), et('h4', 'România de azi le cuprinde pe toate', 312, 250, '#ffffff', 19)];
const STEMA = [ob('st1', '🦅', 'acvila: Țara Românească', 160, 130, 90), ob('st2', '🐂', 'capul de bour: Moldova', 464, 130, 90), et('st3', 'amândouă, pe stema României de azi', 312, 290, '#fde68a', 20)];
const LOCUL = [ob('lo1', '👵', 'întrebăm bunicii', 112, 130, 80), ob('lo2', '🏞️', 'de unde vine numele locului?', 312, 130, 80), ob('lo3', '📚', 'căutăm la bibliotecă', 512, 130, 80), et('lo4', 'legenda locului meu', 312, 290, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre trei conducători de demult: Gelu, Dragoș și Basarab. Pe unii îi știm din istorie, pe alții mai ales din legende.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Erau regi, ca în povești?' },
  { c: 'B', poza: 'arata', t: 'La noi, conducătorii aveau alte nume. Ca să le înțelegem, ne întoarcem puțin în timp.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum mai bine de o mie de ani, strămoșii noștri trăiau în sate, pe văi, la adăpostul munților și al pădurilor. Satele dintr-o vale formau o mică țară, de exemplu Țara Hațegului, Țara Oltului sau Țara Maramureșului.', s: { obiecte: TARI_MICI } },
  { c: 'B', poza: 'arata', t: 'Cnezul conducea un sat sau o vale, numită cnezat. Voievodul conducea un ținut mai mare, numit voievodat, și oastea care îl apăra. Domnul conducea o țară de sine stătătoare, adică independentă, care nu asculta de regele altei țări.', s: { obiecte: TITLURI } },
  { c: 'B', q: { text: 'Cine conducea o țară de sine stătătoare?', var: ['domnul', 'cnezul', 'cronicarul'], corect: 'domnul', bine: 'Corect! Domnul conducea întreaga țară. Cnezul conducea doar un sat sau o vale.', rau: 'Cnezul conducea un sat, iar cronicarul scria cronici. Țara o conducea domnul.' }, s: { obiecte: cu(TITLURI, 't3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce era un voievodat?', var: ['ținutul condus de un voievod', 'o carte veche', 'o cetate de lemn'], corect: 'ținutul condus de un voievod', bine: 'Bravo! Voievodatul era ținutul condus de un voievod.', rau: 'Voievodatul era ținutul condus de un voievod, mai mare decât un cnezat.' }, s: { obiecte: cu(TITLURI, 't2', { lumina: true }) } },

  // Cronici și legende
  { cap: 2, c: 'B', poza: 'arata', t: 'Despre acești conducători aflăm din cronici, cărți vechi în care întâmplările sunt scrise în ordinea lor. Cel care scrie o cronică se numește cronicar. O cronică veche are chiar imagini pictate: Cronica pictată de la Viena.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'Unele povești din cronici sunt legende: au un sâmbure de adevăr, dar nu putem dovedi fiecare amănunt. Altele sunt fapte istorice, pe care le confirmă mai multe surse. Iar scriitorii de mai târziu au scris despre ei opere literare, cu întâmplări imaginate.', s: { obiecte: LEGENDA } },
  { c: 'C', poza: 'gandeste', t: 'Și cum deosebim o legendă de un fapt istoric?' },
  { c: 'B', poza: 'arata', t: 'Căutăm mai multe surse. Dacă mai multe documente și cronici, scrise de oameni diferiți, spun același lucru, avem un fapt istoric. Dacă povestea apare doar într-un singur loc și are întâmplări de necrezut, e probabil o legendă.', s: { obiecte: cu(LEGENDA, 'l4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este o legendă?', var: ['o poveste cu un sâmbure de adevăr', 'un fapt dovedit de mai multe surse', 'o hartă veche'], corect: 'o poveste cu un sâmbure de adevăr', bine: 'Corect! Legenda are un sâmbure de adevăr, dar amănuntele nu se pot dovedi.', rau: 'Un fapt dovedit de mai multe surse este un fapt istoric. Legenda e o poveste cu un sâmbure de adevăr.' }, s: { obiecte: cu(LEGENDA, 'l1', { lumina: true }) } },

  // Gelu, Glad și Menumorut
  { cap: 3, c: 'B', poza: 'arata', t: 'O cronică numită Faptele ungurilor a fost scrisă acum mai bine de opt sute de ani. Autorul nu și-a scris numele, așa că îi spunem Anonymus, adică fără nume. Cronica povestește ce s-a întâmplat pe la anul nouă sute, când ungurii au venit în Câmpia Panonică.', s: { obiecte: ANONYMUS } },
  { c: 'B', poza: 'arata', t: 'Anonymus scrie despre Gelu, un voievod român din Transilvania, care conducea românii și slavii. Ținutul lui era bogat, cu aur în râuri și cu sare. Când au sosit oștile ungurilor, Gelu și-a apărat cu curaj ținutul, dar până la urmă ungurii au ajuns stăpâni acolo.', s: { obiecte: GELU } },
  { c: 'B', poza: 'arata', t: 'Tot Anonymus pomenește alți doi voievozi: Glad, în Banat, și Menumorut, în Crișana. Cronica arată că românii trăiau în aceste ținuturi și aveau voievozii lor.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Dar Anonymus scria despre unguri. De ce e important pentru istoria noastră?' },
  { c: 'B', poza: 'arata', t: 'Pentru că, povestind cum au venit ungurii, ne arată că românii erau deja acolo, cu voievozii lor. Este una dintre cele mai vechi scrieri despre românii din Transilvania.', s: { obiecte: cu(TREI, 'g8', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce voievod pomenit de Anonymus conducea în Banat?', var: ['Glad', 'Gelu', 'Dragoș'], corect: 'Glad', bine: 'Bravo! Glad era în Banat, Menumorut în Crișana, iar Gelu în Transilvania.', rau: 'Gelu era în Transilvania, iar Dragoș e legat de Moldova. În Banat conducea Glad.' }, s: { obiecte: cu(TREI, 'g7', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine a scris cronica „Faptele ungurilor”?', rostit: 'Cine a scris cronica Faptele ungurilor?', var: ['Anonymus, un autor fără nume', 'Grigore Ureche', 'Gelu'], corect: 'Anonymus, un autor fără nume', bine: 'Corect! Autorul nu și-a scris numele, așa că îi spunem Anonymus.', rau: 'Grigore Ureche a scris letopisețul Moldovei. Faptele ungurilor a fost scrisă de un autor fără nume, numit Anonymus.' }, s: { obiecte: ANONYMUS } },

  // Dragoș și Bogdan
  { cap: 4, c: 'B', poza: 'arata', t: 'Peste munți, spre răsărit, s-a născut Moldova. Cronicarul Grigore Ureche povestește legenda lui Dragoș, un voievod din Maramureș. Dragoș a pornit pe urmele unui bour, un taur sălbatic, mare, cu coarne lungi, care azi nu mai există. L-a urmărit peste munți, până pe valea unui râu.', s: { obiecte: DRAGOS } },
  { c: 'B', poza: 'arata', t: 'Locul i-a plăcut atât de mult, încât a rămas acolo cu oamenii lui. Așezarea într-un ținut nou se numea descălecat. Râul a primit numele cățelei lui, Molda, iar ținutul s-a numit Moldova. Capul de bour a ajuns pe stema țării.', s: { obiecte: MOLDA } },
  { c: 'B', q: { text: 'Ce înseamnă „descălecat”?', rostit: 'Ce înseamnă descălecat?', var: ['așezarea într-un ținut nou', 'o luptă mare', 'o cronică pictată'], corect: 'așezarea într-un ținut nou', bine: 'Bravo! Dragoș a descălecat, adică s-a așezat cu oamenii lui într-un ținut nou.', rau: 'Descălecatul înseamnă așezarea într-un ținut nou, cum a făcut Dragoș în Moldova.' }, s: { obiecte: cu(MOLDA, 'o4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai târziu, alt voievod din Maramureș, Bogdan, a trecut și el munții. În anul o mie trei sute cincizeci și nouă, el a făcut din Moldova o țară de sine stătătoare, care nu mai asculta de regele Ungariei. De aceea, Bogdan este socotit întemeietorul Moldovei.', s: { obiecte: BOGDAN } },
  { c: 'B', q: { text: 'Cine a făcut din Moldova o țară de sine stătătoare?', var: ['Bogdan', 'Dragoș', 'Gelu'], corect: 'Bogdan', bine: 'Corect! Dragoș apare în legenda descălecatului, dar Bogdan a făcut Moldova de sine stătătoare.', rau: 'Dragoș e eroul legendei descălecatului. Moldova a devenit țară de sine stătătoare sub Bogdan.' }, s: { obiecte: BOGDAN } },
  { c: 'B', q: { text: 'Ce semn a ajuns pe stema Moldovei, după legendă?', var: ['capul de bour', 'acvila', 'un leu'], corect: 'capul de bour', bine: 'Bravo! Bourul din legenda lui Dragoș a ajuns pe stema Moldovei.', rau: 'Acvila e semnul Țării Românești. Moldova are pe stemă capul de bour.' }, s: { obiecte: cu(MOLDA, 'o3', { lumina: true }) } },

  // Basarab I, Întemeietorul
  { cap: 5, c: 'B', poza: 'arata', t: 'La sud de Carpați, între munți și Dunăre, erau mai multe voievodate și cnezate. Un document din o mie două sute patruzeci și șapte pomenește voievozii Litovoi și Seneslau. La începutul secolului al paisprezecelea, Basarab întâi a unit aceste ținuturi într-o singură țară: Țara Românească.', s: { obiecte: INAINTE } },
  { c: 'B', poza: 'arata', t: 'De aceea, lui Basarab i se spune Întemeietorul. El a fost primul domn al Țării Românești.', s: { obiecte: BASARAB } },
  { c: 'C', poza: 'gandeste', t: 'Și Țara Românească are o legendă cu descălecat, ca Moldova?' },
  { c: 'B', poza: 'arata', t: 'Da! Legenda spune că Negru Vodă a coborât din Țara Făgărașului și a întemeiat țara. Istoricii îl socotesc însă pe Basarab adevăratul întemeietor, pentru că el apare în documentele vremii.', s: { obiecte: NEGRU } },
  { c: 'B', poza: 'arata', t: 'În o mie trei sute treizeci, regele Ungariei, Carol Robert de Anjou, a venit cu o oaste mare, ca să-l supună. Basarab i-a propus pace, dar regele nu a vrut. La întoarcere, la Posada, într-un loc strâmt între munți, oastea lui Basarab a câștigat. De atunci, Țara Românească a fost de sine stătătoare. Întâmplarea apare și în imaginile Cronicii pictate.', s: { obiecte: POSADA } },
  { c: 'B', q: { text: 'De ce i se spune lui Basarab I „Întemeietorul”?', rostit: 'De ce i se spune lui Basarab întâi Întemeietorul?', var: ['a unit ținuturile într-o țară', 'a scris prima cronică', 'a venit urmărind un bour'], corect: 'a unit ținuturile într-o țară', bine: 'Bravo! A unit ținuturile dintre Carpați și Dunăre în Țara Românească.', rau: 'Bourul ține de legenda lui Dragoș. Basarab a unit ținuturile dintre Carpați și Dunăre: a întemeiat Țara Românească.' }, s: { obiecte: BASARAB } },
  { c: 'B', q: { text: 'Ce s-a întâmplat după Posada, în 1330?', rostit: 'Ce s-a întâmplat după Posada, în o mie trei sute treizeci?', var: ['Țara Românească a devenit de sine stătătoare', 'Moldova s-a unit cu Transilvania', 'Gelu a devenit rege'], corect: 'Țara Românească a devenit de sine stătătoare', bine: 'Corect! Regele Ungariei nu a mai putut supune Țara Românească.', rau: 'După Posada, Țara Românească a devenit de sine stătătoare. Celelalte variante nu s-au întâmplat atunci.' }, s: { obiecte: cu(POSADA, 'p5', { lumina: true }) } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Așezăm acum întâmplările pe axa timpului, cu pasul de un secol. Gelu a trăit pe la anul nouă sute, după povestirea lui Anonymus.', s: { obiecte: [AXA, ...GE(true), LEG[0]] } },
  { c: 'C', poza: 'gandeste', t: 'Pun și eu: Posada, în o mie trei sute treizeci, iar Moldova de sine stătătoare, în o mie trei sute cincizeci și nouă. Sunt aproape, în același secol!', s: { obiecte: [AXA, ...GE(), ...BA(true), ...BO(true), ...LEG] } },
  { c: 'B', q: { text: 'Anul 1330 face parte din secolul:', rostit: 'Anul o mie trei sute treizeci face parte din secolul:', var: ['al paisprezecelea', 'al treisprezecelea', 'al treilea'], corect: 'al paisprezecelea', bine: 'Corect! Tăiem ultimele două cifre, rămâne treisprezece, adunăm unu: secolul al paisprezecelea.', rau: 'Tăiem ultimele două cifre: rămâne treisprezece. Adunăm unu și obținem secolul al paisprezecelea.' }, s: { obiecte: [AXA, ...GE(), ...BA(true), ...BO(), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la Posada (1330) până când Moldova a devenit de sine stătătoare (1359)?', rostit: 'Câți ani au trecut de la Posada, în o mie trei sute treizeci, până când Moldova a devenit de sine stătătoare, în o mie trei sute cincizeci și nouă?', var: [29, 39, 19], corect: 29, bine: 'Bravo! O mie trei sute cincizeci și nouă minus o mie trei sute treizeci fac douăzeci și nouă de ani.', rau: 'Scădem: o mie trei sute cincizeci și nouă minus o mie trei sute treizeci fac douăzeci și nouă de ani.' }, s: { obiecte: [AXA, ...GE(), ...BA(true), ...BO(true), ...LEG] } },
  { c: 'B', q: { text: '„Dragoș a urmărit un bour până pe valea râului Moldova.” Este:', rostit: 'Dragoș a urmărit un bour până pe valea râului Moldova. Este:', var: ['o legendă', 'un fapt dovedit'], corect: 'o legendă', bine: 'Corect! Este povestea descălecatului, o legendă. Are un sâmbure de adevăr, dar amănuntele nu se pot dovedi.', rau: 'Nimeni nu poate dovedi povestea bourului și a cățelei Molda. Este o legendă, povestită de cronicari.' }, s: { obiecte: DRAGOS } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: legenda nu este o dovadă. Poate că numele râului Moldova e mai vechi decât Dragoș! Legenda ne spune însă ceva adevărat: oameni din Maramureș au trecut munții și au ajutat la întemeierea Moldovei.', s: { obiecte: LEGENDA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu încurcăm perechile. Dragoș e eroul legendei, dar Moldova a devenit de sine stătătoare sub Bogdan. Negru Vodă e eroul unei legende, dar întemeietorul Țării Românești este Basarab întâi.', s: { obiecte: PERECHI } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Țara Românească nu este același lucru cu România de azi. Țara Românească era doar ținutul dintre Carpați și Dunăre. România de azi cuprinde și Moldova, și Transilvania, și alte ținuturi.', s: { obiecte: HARTA } },
  { c: 'B', q: { text: 'Țara Românească întemeiată de Basarab este:', var: ['o parte din România de azi', 'toată România de azi', 'o țară din afara Europei'], corect: 'o parte din România de azi', bine: 'Bravo! Era ținutul dintre Carpați și Dunăre, adică doar o parte din România de azi.', rau: 'Țara Românească era doar ținutul dintre Carpați și Dunăre. România de azi cuprinde mai multe ținuturi istorice.' }, s: { obiecte: cu(HARTA, 'h1', { lumina: true }) } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Legendele trăiesc și azi. Pe stema României găsești acvila, semnul Țării Românești, și capul de bour, semnul Moldovei. Stema apare pe documente și pe clădirile instituțiilor.', s: { obiecte: STEMA } },
  { c: 'B', q: { text: 'Ce semn al Moldovei găsim pe stema României de azi?', var: ['capul de bour', 'o corabie', 'un castel'], corect: 'capul de bour', bine: 'Corect! Bourul din legenda lui Dragoș a ajuns până pe stema de azi a țării.', rau: 'Semnul Moldovei este capul de bour, din legenda lui Dragoș.' }, s: { obiecte: cu(STEMA, 'st2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Și satul bunicilor mei are o legendă despre numele lui! O s-o întreb pe bunica.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Întreabă bunicii, caută la bibliotecă și scrie legenda locului tău. Apoi gândește-te, ca un istoric: ce ar putea fi adevărat în ea?', s: { obiecte: LOCUL } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre Gelu, Dragoș și Basarab.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Cnez: conduce un sat. Voievod: un ținut și oastea. Domn: o țară de sine stătătoare.', 'Aflăm din cronici; legenda are un sâmbure de adevăr, dar nu e dovadă.', 'Anonymus, „Faptele ungurilor”: Gelu (Transilvania), Glad (Banat), Menumorut (Crișana).', 'Dragoș din Maramureș: legenda descălecatului, bourul, Molda (Grigore Ureche).', 'Bogdan: Moldova de sine stătătoare, 1359.', 'Basarab I, Întemeietorul: Țara Românească; Posada, 1330.', 'Pe stema României: acvila (Țara Românească) și capul de bour (Moldova).'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['voievod: conducătorul unui ținut și al oastei', 'cronică: carte cu întâmplări scrise în ordinea lor', 'legendă: poveste cu un sâmbure de adevăr', 'descălecat: așezare într-un ținut nou, întemeierea unei țări', 'de sine stătătoare: independentă'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Cnezul conducea un sat sau o vale, voievodul un ținut și oastea, iar domnul o țară de sine stătătoare.',
    'Despre conducătorii de demult aflăm din cronici. Legenda are un sâmbure de adevăr, dar nu este o dovadă.',
    'Anonymus, în „Faptele ungurilor”, scrie despre voievozii români Gelu (Transilvania), Glad (Banat) și Menumorut (Crișana).',
    'Legenda lui Dragoș, povestită de Grigore Ureche: bourul, cățeaua Molda, râul și țara Moldova.',
    'Bogdan a făcut din Moldova o țară de sine stătătoare în 1359.',
    'Basarab I, Întemeietorul, a unit ținuturile dintre Carpați și Dunăre în Țara Românească; după Posada (1330), țara a fost de sine stătătoare.',
    'Acvila și capul de bour se află azi pe stema României.',
  ],
  cuvinte: [
    { cuvant: 'voievod', sens: 'conducătorul unui ținut și al oastei' },
    { cuvant: 'cnez', sens: 'conducătorul unui sat sau al unei văi' },
    { cuvant: 'cronică', sens: 'carte veche cu întâmplări scrise în ordinea lor' },
    { cuvant: 'legendă', sens: 'poveste cu un sâmbure de adevăr' },
    { cuvant: 'descălecat', sens: 'așezarea într-un ținut nou și întemeierea unei țări' },
    { cuvant: 'de sine stătătoare', sens: 'independentă, care nu ascultă de altă țară' },
  ],
  intrebari: [
    { q: 'Ce povestește legenda lui Dragoș?', r: 'Dragoș a urmărit un bour din Maramureș până pe valea unui râu, numit Moldova după cățeaua Molda.' },
    { q: 'Cine a întemeiat Țara Românească și ce s-a întâmplat în 1330?', r: 'Basarab I; la Posada, oastea lui a câștigat, iar țara a devenit de sine stătătoare.' },
    { q: 'Ce voievozi pomenește Anonymus?', r: 'Gelu (Transilvania), Glad (Banat) și Menumorut (Crișana).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gelu: Transilvania. Dragoș și Bogdan: Moldova. Basarab: Țara Românească.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce animal urmărea Dragoș în legendă?', null, 'un bour', ['un urs', 'un lup'], 'Dragoș urmărea un bour, un taur sălbatic.'),
    e('Cine a întemeiat Țara Românească?', null, 'Basarab I', ['Gelu', 'Dragoș'], 'Basarab I este numit Întemeietorul.'),
    e('Cine conducea un sat sau o vale?', null, 'cnezul', ['domnul', 'regele'], 'Cnezul conducea un cnezat: un sat sau o vale.'),
    e('În ce ținut era voievod Gelu?', null, 'în Transilvania', ['în Moldova', 'în Banat'], 'Gelu era voievod al românilor și slavilor din Transilvania.'),
    // mediu
    e('Ce cronicar povestește legenda lui Dragoș?', null, 'Grigore Ureche', ['Anonymus', 'Ion Creangă'], 'Grigore Ureche a scris Letopisețul Țării Moldovei.'),
    e('Cine conducea în Crișana, după Anonymus?', null, 'Menumorut', ['Glad', 'Bogdan'], 'Menumorut în Crișana, Glad în Banat, Gelu în Transilvania.'),
    e('În ce an a devenit Moldova țară de sine stătătoare?', null, 1359, [1330, 1600], 'Sub Bogdan, în o mie trei sute cincizeci și nouă.'),
    e('Ce este o cronică?', null, 'o carte cu întâmplări în ordinea lor', ['o hartă a lumii', 'o poezie de dragoste'], 'Cronicarii scriau întâmplările importante, una după alta.'),
    e('Cine este eroul legendei descălecatului Țării Românești?', null, 'Negru Vodă', ['Dragoș', 'Menumorut'], 'Legenda spune că Negru Vodă a coborât din Țara Făgărașului.'),
    e('Ce cronică are imagini cu întâmplarea de la Posada?', null, 'Cronica pictată de la Viena', ['Faptele ungurilor', 'Letopisețul Țării Moldovei'], 'Cronica pictată de la Viena are imagini pictate.'),
    // de gândire
    e('Ce poate fi adevărat în legenda lui Dragoș?', null, 'au venit oameni din Maramureș', ['cățeaua a numit râul', 'bourul vorbea'], 'Legenda păstrează amintirea venirii unor oameni din Maramureș.'),
    e('Posada (1330) și Moldova de sine stătătoare (1359) sunt în același secol?', 'Posada, din o mie trei sute treizeci, și Moldova de sine stătătoare, din o mie trei sute cincizeci și nouă, sunt în același secol?', 'da, al paisprezecelea', ['nu', 'da, al treisprezecelea'], 'Ambii ani sunt între o mie trei sute unu și o mie patru sute.'),
    e('De ce e importantă cronica lui Anonymus pentru istoria noastră?', null, 'arată că românii aveau voievozi în Transilvania', ['povestește legenda bourului', 'descrie ocolul Pământului'], 'Anonymus scrie despre voievozii români Gelu, Glad și Menumorut.'),
  ];
}
