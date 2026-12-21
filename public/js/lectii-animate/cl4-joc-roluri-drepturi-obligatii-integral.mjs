// Joc și mișcare, clasa a IV-a (varianta Integrală): roluri, drepturi și obligații în jocurile de mișcare — toată
// lecția, spusă concis. Ce știm deja: regulile jocului, echipa, fair-play-ul; ce este un rol. Rolurile de conducere și
// atribuțiile lor (căpitanul, arbitrul, conducătorul jocului), conducerea ca răspundere. Rolul de executant și
// subordonarea (sarcina îndeplinită în joc, părerea spusă după joc; și căpitanul se subordonează arbitrului).
// Participantul egal (aceleași reguli, aceleași șanse, rolurile pe rând). Drepturile (condiții egale, regulile
// dinainte, respectul, oprirea la durere, orice rol pe rând) și obligațiile (regulile, respectul față de toți,
// sarcina, materialele), legate în perechi. Constituirea echipelor (număr egal, amestecate, numărare, căpitanii aleși
// prin tragere la sorți sau pe rând, rezervele rotite, copilul în plus) — cu calcul. Exersăm: Vizitiul și doi cai
// (cu eșarfe), Mingea la căpitan cu sarcini. Capcane. Varianta De bază: cl4-joc-roluri-drepturi-obligatii. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-roluri-drepturi-obligatii-integral', baza: 'cl4-joc-roluri-drepturi-obligatii', titlu: 'Roluri, drepturi și obligații în joc', icon: '🧢', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-joc-miscare-roluri-drepturi-obligatii'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Rolurile de conducere', 'Executantul și subordonarea', 'Participanți egali', 'Drepturi și obligații', 'Formăm echipele', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['cond', '🧢', 'conducător'], ['exe', '🏃', 'executant'], ['egal', '🤝', 'participant egal']], 170, { m: 90, cls: 'ingust' });
const STIM = coloanaCuv([['s1', '📜 regulile jocului'], ['s2', '🧑‍🤝‍🧑 echipa: jucăm împreună'], ['s3', '🤝 fair-play: joc cinstit, cu respect']], 110, { m: 24, bg: '#dcfce7' }, 72);
const ROLURI = [
  et('r0', 'Roluri de conducere', 312, 45, '#bfdbfe', 22),
  ob('cap', '🧢', 'căpitanul', 110, 140, 60), ob('arb', '🧑‍⚖️', 'arbitrul', 312, 140, 60), ob('con', '📣', 'conducătorul jocului', 514, 140, 60),
  et('r1', 'Rolul de executant', 312, 250, '#bbf7d0', 22),
  ob('exe', '🏃', 'îndeplinește sarcina primită', 312, 315, 44),
];
const CAPITAN = coloanaCuv([['c1', 'conduce echipa, împarte sarcinile'], ['c2', 'încurajează colegii'], ['c3', 'vorbește cu arbitrul pentru echipă'], ['c4', 'salută adversarii la început și la final']], 80, { m: 22, bg: '#bfdbfe' }, 64);
const ARBITRU = coloanaCuv([['a1', '🧑‍⚖️ arbitrul: urmărește regulile, ține scorul'], ['a2', '⚖️ hotărăște drept, pentru ambele echipe'], ['a3', '📣 conducătorul: explică, pornește, oprește'], ['a4', '⏱️ are grijă de timp și de siguranță']], 80, { m: 21, bg: '#fde68a' }, 64);
const SCARA = coloanaCuv([['l1', '🧑‍🏫 profesorul'], ['l2', '🧑‍⚖️ arbitrul'], ['l3', '🧢 căpitanul'], ['l4', '🏃 executanții']], 70, { m: 24, bg: '#e0e7ff' }, 66);
const DREPTURI = coloanaCuv([['d1', 'să joc în condiții egale'], ['d2', 'să știu regulile dinainte'], ['d3', 'să fiu respectat'], ['d4', 'să mă opresc dacă mă doare'], ['d5', 'să am, pe rând, orice rol']], 70, { m: 22, bg: '#bbf7d0' }, 60);
const OBLIGATII = coloanaCuv([['o1', 'să respect regulile'], ['o2', 'să respect colegii, adversarii, arbitrul'], ['o3', 'să-mi fac sarcina în echipă'], ['o4', 'să am grijă de materiale']], 90, { m: 23, bg: '#bfdbfe' }, 64);
const PERECHI = [
  et('p1', 'Drept: să joc', 170, 80, '#bbf7d0', 21), et('q1', 'Obligație: să-i las și pe alții', 450, 80, '#bfdbfe', 21),
  et('p2', 'Drept: să fiu respectat', 170, 170, '#bbf7d0', 21), et('q2', 'Obligație: să-i respect pe alții', 450, 170, '#bfdbfe', 21),
  et('p3', 'Drept: să știu regulile', 170, 260, '#bbf7d0', 21), et('q3', 'Obligație: să le respect', 450, 260, '#bfdbfe', 21),
];
const NUMARARE = [
  ...Array.from({ length: 8 }, (_, i) => ({ k: `n${i}`, e: i % 2 ? '👧' : '🧒', m: 44, x: 60 + i * 72, y: 170, l: i % 2 ? '2' : '1' })),
  et('t', 'Ne numărăm: 1, 2, 1, 2…', 312, 60, '#fde68a', 24),
  et('e1', 'cei cu 1 → echipa Albastră', 170, 290, '#bfdbfe', 19), et('e2', 'cei cu 2 → echipa Roșie', 454, 290, '#fecaca', 19),
];
const VIZITIU = [
  ob('c1', '🐴', 'cal', 230, 140, 70), ob('c2', '🐴', 'cal', 394, 140, 70),
  { k: 'h', w: '\\          /', c: '#f59e0b', m: 34, x: 312, y: 210 },
  ob('viz', '🧑', 'vizitiul: dă comenzile', 312, 280, 60),
  ...[0, 1].map((i) => ({ k: `j${i}`, e: '🔺', m: 34, x: 100 + i * 430, y: 60 })),
];
const COMENZI = coloanaCuv([['k1', '⬅️ la stânga'], ['k2', '➡️ la dreapta'], ['k3', '🐢 mai încet'], ['k4', '✋ stop']], 80, { m: 26, bg: '#fde68a' }, 66);
const SARCINI = [
  ob('cap', '🧢', 'căpitanul', 312, 60, 60),
  et('s1', 'apărători: 2', 140, 180, '#bfdbfe', 21), et('s2', 'mijlocași: 2', 312, 180, '#fde68a', 21), et('s3', 'atacanți: 2', 484, 180, '#fecaca', 21),
  et('s4', 'la pauză: schimbăm sarcinile', 312, 290, '#bbf7d0', 21),
];
const GRESELI = coloanaCuv([['x1', '❌ căpitanul poruncește, joacă singur'], ['x2', '❌ executantul face ce vrea'], ['x3', '❌ ne alegem doar prietenii'], ['x4', '❌ același copil e mereu rezervă'], ['x5', '❌ schimbăm regulile în timpul jocului'], ['x6', '❌ arbitrul ține cu o echipă']], 55, { m: 20, bg: '#fee2e2' }, 52);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Într-un joc fiecare are un rol: unii conduc, alții execută, dar toți sunt participanți egali. Azi învățăm toată lecția despre roluri, drepturi și obligații în joc și despre cum formăm echipele.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu vreau să fiu mereu căpitan! Căpitanul face ce vrea, nu?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Hai să vedem! Întâi ne amintim ce știm: orice joc are reguli, iar în jocurile pe echipe jucăm împreună, pentru același scop. Și știm ce e fair-play-ul: jocul cinstit, cu respect pentru toți.', s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Un rol este treaba pe care o ai tu în joc. Ca într-o piesă de teatru, unde fiecare actor are rolul lui, și în joc fiecare copil are o sarcină a lui.' },
  { c: 'B', q: { text: 'Ce este un rol în joc?', var: ['treaba pe care o am eu în joc', 'mingea cu care jucăm', 'locul unde se ține jocul'], corect: 'treaba pe care o am eu în joc', bine: 'Corect! Fiecare are un rol, adică o sarcină a lui.', rau: 'Rolul nu e un obiect sau un loc. Este treaba pe care o ai tu în joc: căpitan, arbitru sau executant.' } },

  // Rolurile de conducere
  { cap: 2, c: 'B', poza: 'arata', t: 'Rolurile sunt de două feluri. Rolurile de conducere le au căpitanul, arbitrul și conducătorul jocului. Rolul de executant îl au jucătorii care îndeplinesc sarcinile.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Căpitanul conduce echipa și împarte sarcinile. Își încurajează colegii, vorbește cu arbitrul în numele echipei și salută adversarii la început și la final.', s: { obiecte: CAPITAN } },
  { c: 'B', poza: 'arata', t: 'Arbitrul urmărește respectarea regulilor, ține scorul și hotărăște când nu suntem de acord. El e drept cu ambele echipe. Conducătorul jocului explică regulile, pornește și oprește jocul, are grijă de timp și de siguranța tuturor.', s: { obiecte: ARBITRU } },
  { c: 'B', poza: 'arata', t: 'Deci căpitanul nu face ce vrea. Conducerea e o răspundere: are mai multă grijă de ceilalți, nu mai multe drepturi decât ei.', s: { obiecte: cu(ROLURI, ['cap', 'arb', 'con'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cine urmărește respectarea regulilor și ține scorul?', var: ['arbitrul', 'executantul', 'spectatorul'], corect: 'arbitrul', bine: 'Corect! Arbitrul are grijă ca jocul să fie cinstit.', rau: 'Executantul își face sarcina în echipă. Regulile și scorul le urmărește arbitrul.' }, s: { obiecte: ARBITRU } },
  { c: 'B', q: { text: 'Ce face un căpitan bun?', var: ['împarte sarcinile și își încurajează colegii', 'ține mingea doar pentru el', 'ceartă pe cine greșește'], corect: 'împarte sarcinile și își încurajează colegii', bine: 'Bravo! Așa conduce un căpitan: cu grijă și respect.', rau: 'Un căpitan care joacă singur sau ceartă strică echipa. Căpitanul bun împarte sarcinile și încurajează.' }, s: { obiecte: CAPITAN } },

  // Executantul și subordonarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Rolul de executant înseamnă să îndeplinești sarcina primită: apără, pasează, adu mingea. În timpul jocului, executantul ascultă de căpitan. Aceasta se numește subordonare.', s: { obiecte: cu(ROLURI, ['r1', 'exe'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Subordonare nu înseamnă că taci pentru totdeauna. Îți faci sarcina în joc, iar după joc sau la pauză îți spui părerea, calm. Un căpitan bun ascultă și ideile echipei.' },
  { c: 'B', poza: 'arata', t: 'Și cei care conduc se subordonează cuiva. Executanții ascultă de căpitan, căpitanul respectă deciziile arbitrului, iar toți ascultă de profesor.', s: { obiecte: SCARA } },
  { c: 'C', poza: 'gandeste', t: 'Deci și căpitanul trebuie să asculte de cineva? Atunci nimeni nu face doar ce vrea!' },
  { c: 'B', q: { text: 'Căpitanul îți cere să aperi, dar tu voiai să ataci. Ce faci?', var: ['apăr acum și îmi spun părerea după joc', 'atac oricum', 'mă supăr și stau pe loc'], corect: 'apăr acum și îmi spun părerea după joc', bine: 'Corect! Echipa merge bine când fiecare își face sarcina.', rau: 'Dacă fiecare face ce vrea, echipa se destramă. Îndeplinim sarcina, iar după joc ne spunem părerea.' } },
  { c: 'B', q: { text: 'Ascultarea de căpitan în timpul jocului se numește...', var: ['subordonare', 'conducere', 'eliminare'], corect: 'subordonare', bine: 'Corect! Executantul se subordonează căpitanului.', rau: 'Conducerea e treaba căpitanului. Când executantul ascultă de căpitan, vorbim despre subordonare.' } },

  // Participanți egali
  { cap: 4, c: 'B', poza: 'arata', t: 'Și totuși, toți suntem participanți egali. Căpitanul nu e mai important decât executantul. Toți respectăm aceleași reguli și toți avem dreptul la minge.' },
  { c: 'B', poza: 'arata', t: 'Participant egal înseamnă și aceleași șanse: joacă și cei rapizi, și cei mai lenți, și colegii noi. Iar rolurile se schimbă: azi ești căpitan, mâine executant, poimâine arbitru. Fiecare rol te învață altceva.', s: { obiecte: START } },
  { c: 'B', q: { text: 'Un coleg aleargă mai încet. Ce drept are în joc?', var: ['același drept de a juca ca toți', 'doar să privească', 'să fie mereu rezervă'], corect: 'același drept de a juca ca toți', bine: 'Corect! Toți suntem participanți egali.', rau: 'Viteza nu schimbă drepturile. Fiecare copil e participant egal și joacă la fel ca ceilalți.' } },
  { c: 'B', q: { text: 'De ce schimbăm rolurile de la un joc la altul?', var: ['ca fiecare să încerce orice rol', 'ca să ne certăm', 'ca să câștige mereu aceiași'], corect: 'ca fiecare să încerce orice rol', bine: 'Bravo! Fiecare învață și să conducă, și să execute.', rau: 'Rolurile se schimbă ca toți să aibă aceleași șanse și să învețe și să conducă, și să execute.' } },

  // Drepturi și obligații
  { cap: 5, c: 'B', poza: 'arata', t: 'Un drept este ceva ce ți se cuvine. Drepturile fiecărui participant: să joace în condiții egale, să afle regulile dinainte, să fie respectat, să se oprească dacă se lovește și să aibă, pe rând, orice rol.', s: { obiecte: DREPTURI } },
  { c: 'B', poza: 'arata', t: 'O obligație este ceva ce trebuie să faci. Obligațiile fiecărui participant: să respecte regulile, să-i respecte pe colegi, pe adversari și pe arbitru, să-și facă sarcina în echipă și să aibă grijă de materiale.', s: { obiecte: OBLIGATII } },
  { c: 'B', poza: 'arata', t: 'Drepturile și obligațiile merg în pereche. Am dreptul să joc, deci am obligația să-i las și pe alții. Am dreptul să fiu respectat, deci îi respect și eu pe ceilalți.', s: { obiecte: PERECHI } },
  { c: 'C', poza: 'bucuros', t: 'Și în parc am dreptul să mă dau în leagăn, dar și obligația să las și alți copii, pe rând!' },
  { c: 'B', q: { text: 'Ai dreptul să cunoști regulile dinainte. Ce obligație vine cu el?', var: ['să le respect', 'să le schimb', 'să le ascund de alții'], corect: 'să le respect', bine: 'Bravo! Le aflăm ca să le respectăm.', rau: 'Regulile se anunță dinainte ca toți să le respecte. Nu le schimbăm și nu le ascundem.' }, s: { obiecte: cu(PERECHI, ['p3', 'q3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este o obligație a jucătorului?', var: ['să aibă grijă de materiale', 'să fie mereu căpitan', 'să câștige'], corect: 'să aibă grijă de materiale', bine: 'Corect! Mingile, jaloanele și cercurile sunt ale tuturor.', rau: 'Nimeni nu e obligat să câștige sau să fie căpitan. Obligațiile sunt regulile, respectul, sarcina și grija pentru materiale.' }, s: { obiecte: cu(OBLIGATII, 'o4', { lumina: true }) } },

  // Formăm echipele
  { cap: 6, c: 'B', poza: 'arata', t: 'Participăm și la formarea echipelor. Echipele au același număr de jucători și sunt amestecate, nu doar cu prieteni. Ne numărăm unu, doi, unu, doi. Cei cu unu fac o echipă, cei cu doi, cealaltă.', s: { obiecte: NUMARARE } },
  { c: 'B', poza: 'arata', t: 'Căpitanii îi alegem prin tragere la sorți sau pe rând, ca fiecare să ajungă căpitan. Dacă rămâne un copil în plus, el poate fi arbitru. Rezervele intră prin rotație, ca toți să joace la fel de mult.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă avem un coleg nou, pe care nu-l alege nimeni?' },
  { c: 'B', poza: 'arata', t: 'Tocmai de aceea ne numărăm și nu ne alegem. Așa nimeni nu rămâne ultimul ales, iar colegul nou intră în echipă ca oricare altul.' },
  { c: 'B', q: { text: 'Suntem 23 de copii, iar un coleg e arbitru. Câți jucători are fiecare echipă?', rostit: 'Suntem douăzeci și trei de copii, iar un coleg e arbitru. Câți jucători are fiecare echipă?', var: [11, 12, 23], corect: 11, bine: 'Corect! Rămân douăzeci și doi de jucători, adică două echipe de câte unsprezece.', rau: 'Fără arbitru rămân douăzeci și doi de jucători. Douăzeci și doi împărțit la doi fac unsprezece.' } },
  { c: 'B', q: { text: 'În echipă sunt 6 copii. La fiecare oră de sport, alt copil e căpitan. După câte ore a fost fiecare căpitan o dată?', rostit: 'În echipă sunt șase copii. La fiecare oră de sport, alt copil e căpitan. După câte ore a fost fiecare căpitan o dată?', var: [6, 3, 12], corect: 6, bine: 'Corect! Șase copii, șase ore, câte un căpitan.', rau: 'Fiecare oră are un singur căpitan. Ca șase copii să fie fiecare căpitan o dată, ne trebuie șase ore.' } },

  // Exersăm împreună
  { cap: 7, c: 'B', poza: 'arata', t: 'Primul joc: Vizitiul și doi cai, în varianta clasei. Doi copii sunt caii și aleargă unul lângă altul. Vizitiul, în spatele lor, ține două eșarfe, iar fiecare cal ține de celălalt capăt al unei eșarfe, ca de niște hățuri.', s: { obiecte: VIZITIU } },
  { c: 'B', poza: 'arata', t: 'Comenzile le stabilim înainte de start: la stânga, la dreapta, mai încet, stop. Vizitiul le spune clar și din timp. Caii le ascultă și aleargă în același ritm, ocolind jaloanele, fără să tragă de eșarfe.', s: { obiecte: COMENZI } },
  { c: 'B', poza: 'arata', t: 'După fiecare tură schimbăm rolurile, până când fiecare a fost vizitiu și cal. La final spunem ce ne-a fost mai ușor: să conducem sau să executăm?', s: { obiecte: cu(VIZITIU, 'viz', { lumina: true }) } },
  { c: 'B', q: { text: 'Ești vizitiu și vezi un jalon în față. Când dai comanda?', var: ['din timp, înainte de jalon', 'când caii au trecut de el', 'nu dau nicio comandă'], corect: 'din timp, înainte de jalon', bine: 'Corect! Comanda dată din timp îi lasă pe cai să se întoarcă în siguranță.', rau: 'Caii au nevoie de timp să se întoarcă. Comanda se dă din timp, înainte de jalon.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea joc: Mingea la căpitan cu sarcini. Căpitanul împarte echipa: doi apărători, doi mijlocași, doi atacanți. Fiecare își face sarcina. La pauză, căpitanul ascultă ideile echipei și schimbă sarcinile, ca fiecare să încerce alt rol.', s: { obiecte: SARCINI } },
  { c: 'B', q: { text: 'Ce face un căpitan bun la pauză?', var: ['ascultă echipa și schimbă sarcinile', 'îi ceartă pe cei care au greșit', 'joacă el în toate rolurile'], corect: 'ascultă echipa și schimbă sarcinile', bine: 'Bravo! Fiecare încearcă alt rol, iar echipa are încredere în căpitan.', rau: 'Cearta și jocul de unul singur strică echipa. Căpitanul bun ascultă și schimbă sarcinile cinstit.' }, s: { obiecte: cu(SARCINI, 's4', { lumina: true }) } },

  // Capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: căpitanul care poruncește, țipă sau păstrează mingea doar pentru el. A doua: executantul care face ce vrea, nu ce s-a stabilit în echipă.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: căpitanii își aleg doar prietenii, iar unii copii rămân mereu ultimii aleși. A patra: același copil stă mereu pe bancă, ca rezervă.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: schimbăm regulile în timpul jocului, pentru că pierdem. Regulile se schimbă doar înainte de joc sau la pauză, cu acordul tuturor. A șasea: arbitrul ține cu o echipă, deși trebuie să fie drept cu toți.', s: { obiecte: cu(GRESELI, ['x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Echipa ta pierde și cineva vrea să schimbe regulile. Ce spui?', var: ['Regulile le schimbăm doar înainte de joc sau la pauză.', 'Da, schimbăm, ca să câștigăm.', 'Atunci nu mai jucăm.'], corect: 'Regulile le schimbăm doar înainte de joc sau la pauză.', bine: 'Bravo! Așa jocul rămâne cinstit pentru ambele echipe.', rau: 'Regulile schimbate în timpul jocului nu sunt cinstite. Le putem schimba doar înainte de joc sau la pauză, cu acordul tuturor.' } },
  { c: 'B', q: { text: 'De ce nu e corect ca același copil să fie mereu rezervă?', var: ['pentru că toți au dreptul să joace la fel', 'pentru că banca e tare', 'e corect, dacă e mai lent'], corect: 'pentru că toți au dreptul să joace la fel', bine: 'Corect! Dreptul de a juca în condiții egale e al tuturor.', rau: 'Fiecare are dreptul să joace în condiții egale, oricât de repede aleargă. Rezervele se schimbă prin rotație.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre roluri, drepturi și obligații în joc.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Conducere: căpitanul, arbitrul, conducătorul jocului', 'Conducătorul are mai multă răspundere, nu mai multe drepturi', 'Executantul își face sarcina (subordonare), apoi își spune părerea', 'Toți suntem participanți egali; rolurile se schimbă pe rând', 'Drepturile vin în pereche cu obligațiile', 'Echipe egale și amestecate; rezervele se rotesc', 'Regulile se schimbă doar înainte de joc sau la pauză'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['rol: treaba pe care o ai în joc', 'executant: cel care îndeplinește sarcina', 'subordonare: ascult de cel care conduce', 'drept: ce mi se cuvine', 'obligație: ce trebuie să fac', 'rotație: pe rând, fiecare'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Rolurile de conducere: căpitanul (conduce echipa, împarte sarcinile, încurajează), arbitrul (urmărește regulile, ține scorul, hotărăște drept) și conducătorul jocului (explică, pornește și oprește jocul, are grijă de timp).',
    'Executantul îndeplinește sarcina primită și ascultă de căpitan în timpul jocului (subordonare). Părerea și-o spune calm, după joc sau la pauză.',
    'Toți suntem participanți egali: aceleași reguli, aceleași șanse, iar rolurile se schimbă pe rând.',
    'Drepturi: să joc în condiții egale, să știu regulile dinainte, să fiu respectat, să mă opresc dacă mă doare, să am pe rând orice rol.',
    'Obligații: să respect regulile, să-i respect pe colegi, pe adversari și pe arbitru, să-mi fac sarcina, să am grijă de materiale.',
    'Echipele sunt egale ca număr și amestecate (ne numărăm unu, doi); rezervele intră prin rotație.',
    'Regulile se schimbă doar înainte de joc sau la pauză, cu acordul tuturor.',
  ],
  cuvinte: [
    { cuvant: 'rol', sens: 'treaba pe care o are cineva în joc' },
    { cuvant: 'executant', sens: 'jucătorul care îndeplinește sarcina primită' },
    { cuvant: 'subordonare', sens: 'a asculta de cel care conduce' },
    { cuvant: 'drept', sens: 'ceea ce ți se cuvine' },
    { cuvant: 'obligație', sens: 'ceea ce trebuie să faci' },
    { cuvant: 'rotație', sens: 'schimbarea pe rând, ca fiecare să ajungă la fel' },
  ],
  intrebari: [
    { q: 'Care sunt rolurile de conducere într-un joc?', r: 'Căpitanul, arbitrul și conducătorul jocului.' },
    { q: 'Ce face executantul dacă nu e de acord cu sarcina primită?', r: 'O îndeplinește în joc și își spune calm părerea după joc sau la pauză.' },
    { q: 'Ce obligație vine cu dreptul de a fi respectat?', r: 'Obligația de a-i respecta și eu pe ceilalți.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Căpitanul, arbitrul și conducătorul jocului au roluri de conducere, iar executantul îndeplinește sarcina primită. Toți sunt participanți egali. Drepturile vin în pereche cu obligațiile. Echipele sunt egale și amestecate, iar rolurile și rezervele se rotesc.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cine împarte sarcinile în echipă?', null, 'căpitanul', ['arbitrul', 'spectatorul']),
    e('Cine urmărește respectarea regulilor?', null, 'arbitrul', ['executantul', 'rezerva']),
    e('Cine pornește și oprește jocul?', null, 'conducătorul jocului', ['rezerva', 'spectatorul']),
    e('🧢 Echipele corecte le formăm...', 'Cum formăm echipele corecte?', 'prin numărare: unu, doi', ['alegându-ne prietenii', 'după cine e mai înalt']),
    // mediu
    e('Ascultarea de căpitan în timpul jocului se numește...', null, 'subordonare', ['conducere', 'eliminare'], 'Executantul se subordonează căpitanului în timpul jocului și își spune părerea după joc.'),
    e('Dreptul de a fi respectat vine cu obligația...', null, 'să-i respect pe ceilalți', ['să câștig', 'să fiu căpitan'], 'Drepturile și obligațiile merg în pereche.'),
    e('Care este un drept al jucătorului?', null, 'să se oprească dacă îl doare', ['să schimbe regulile când vrea', 'să fie mereu căpitan'], 'Sănătatea e mai importantă decât jocul: oricine se poate opri dacă se lovește.'),
    e('Căpitanul se subordonează...', null, 'arbitrului și profesorului', ['nimănui', 'doar prietenilor lui'], 'Și cei care conduc ascultă de cineva: căpitanul respectă deciziile arbitrului.'),
    e('Regulile unui joc se pot schimba...', null, 'înainte de joc sau la pauză, cu acordul tuturor', ['oricând pierdem', 'când vrea căpitanul'], 'În timpul jocului regulile rămân aceleași pentru toți.'),
    // de gândire
    e('25 de copii, 1 arbitru, 2 echipe egale. Câți jucători are o echipă?', 'Douăzeci și cinci de copii, un arbitru și două echipe egale. Câți jucători are o echipă?', 12, [13, 11], 'Fără arbitru rămân douăzeci și patru de jucători. Împărțit la doi, fac doisprezece.'),
    e('O echipă de 8 copii are un căpitan nou la fiecare joc. După câte jocuri a fost fiecare căpitan?', 'O echipă de opt copii are un căpitan nou la fiecare joc. După câte jocuri a fost fiecare căpitan o dată?', 8, [4, 16], 'Câte un căpitan pe joc: opt copii au nevoie de opt jocuri.'),
    e('Echipa are 7 jucători pe teren și 2 rezerve. Ce e corect?', 'Echipa are șapte jucători pe teren și două rezerve. Ce e corect?', 'rezervele intră prin rotație', ['rezervele stau tot jocul', 'rezervele pleacă acasă'], 'Prin rotație, fiecare joacă la fel de mult.'),
    e('Arbitrul e prieten cu o echipă. Ce trebuie să facă?', null, 'să fie drept cu ambele echipe', ['să-și ajute prietenii', 'să nu mai fluiere'], 'Arbitrul hotărăște la fel pentru toți, oricine ar fi prietenii lui.'),
  ];
}
