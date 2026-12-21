// Joc și mișcare, clasa a IV-a (varianta Completă): roluri, drepturi și obligații în joc – rolurile de conducere
// (căpitanul, arbitrul, conducătorul jocului) și atribuțiile lor; rolul de executant și subordonarea în timpul jocului
// (sarcina îndeplinită, părerea spusă după joc); participantul egal; drepturile (condiții egale, regulile dinainte,
// respectul, oprirea la durere, șansa de a avea orice rol) și obligațiile (regulile, respectul, sarcina, materialele),
// legate între ele; constituirea echipelor (numărarea, numărul egal, rotirea rezervelor); Vizitiul și doi cai (cu
// eșarfe) și Mingea la căpitan cu sarcini date de căpitan – variante de clasă; capcane (căpitanul care poruncește sau
// joacă singur, executantul care nu ascultă, alegerea prietenilor, același copil rezervă, regulile schimbate în joc,
// arbitrul care ține cu o echipă); aplicăm: împărțirea clasei în echipe și rotirea căpitanilor (calcul) și drepturi
// și obligații la școală și acasă. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-roluri-drepturi-obligatii-complet', baza: 'cl4-joc-roluri-drepturi-obligatii', titlu: 'Roluri, drepturi și obligații în joc', icon: '🧢', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-joc-miscare-roluri-drepturi-obligatii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['cond', '🧢', 'conducător'], ['exe', '🏃', 'executant'], ['egal', '🤝', 'participant egal']], 170, { m: 90 });
const ROLURI = [
  et('r0', 'Roluri de conducere', 312, 45, '#bfdbfe', 22),
  ob('cap', '🧢', 'căpitanul: împarte sarcinile', 110, 140, 60), ob('arb', '🧑‍⚖️', 'arbitrul: urmărește regulile', 312, 140, 60), ob('con', '📣', 'conducătorul jocului: pornește, oprește', 514, 140, 60),
  et('r1', 'Rolul de executant', 312, 250, '#bbf7d0', 22),
  ob('exe', '🏃', 'îndeplinește sarcina primită', 312, 315, 44),
];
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Într-un joc fiecare are un rol: unii conduc, alții execută, dar toți sunt participanți egali. Azi aflăm pe larg ce face fiecare rol și ce drepturi și obligații are orice jucător.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu vreau să fiu mereu căpitan! Căpitanul face ce vrea, nu?' },
  { c: 'B', poza: 'arata', t: 'Aici e o mică greșeală. Căpitanul nu face ce vrea, ci are mai multă grijă de ceilalți. Și la noi rolurile se schimbă: azi ești căpitan, mâine executant. Fiecare rol învață altceva.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Rolurile de conducere: căpitanul conduce echipa și împarte sarcinile. Arbitrul urmărește regulile și hotărăște când nu suntem de acord. Conducătorul jocului pornește și oprește jocul și are grijă de timp.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Rolul de executant înseamnă să îndeplinești sarcina primită: apără, pasează, adu mingea. În timpul jocului executantul ascultă de căpitan. Aceasta se numește subordonare. După joc, își poate spune părerea, calm.', s: { obiecte: cu(ROLURI, ['r1', 'exe'], { lumina: true }) } },
  { c: 'B', q: { text: 'Căpitanul îți cere să aperi, dar tu voiai să ataci. Ce faci?', var: ['apăr acum și îmi spun părerea după joc', 'atac oricum', 'mă supăr și stau pe loc'], corect: 'apăr acum și îmi spun părerea după joc', bine: 'Corect! Echipa merge bine când fiecare își face sarcina.', rau: 'Dacă fiecare face ce vrea, echipa se destramă. Îndeplinim sarcina, iar după joc ne spunem părerea.' } },
  { c: 'B', poza: 'arata', t: 'Și totuși, toți suntem participanți egali. Căpitanul nu e mai important decât executantul. Toți respectăm aceleași reguli și toți avem dreptul la minge.' },
  { c: 'B', poza: 'arata', t: 'Drepturile fiecărui participant: să joace în condiții egale, să afle regulile dinainte, să fie respectat, să se oprească dacă se lovește și să aibă, pe rând, orice rol.', s: { obiecte: DREPTURI } },
  { c: 'B', poza: 'arata', t: 'Obligațiile fiecărui participant: să respecte regulile, să-i respecte pe colegi, pe adversari și pe arbitru, să-și facă sarcina în echipă și să aibă grijă de materiale.', s: { obiecte: OBLIGATII } },
  { c: 'B', poza: 'arata', t: 'Drepturile și obligațiile merg în pereche. Am dreptul să joc, deci am obligația să-i las și pe alții. Am dreptul să fiu respectat, deci îi respect și eu pe ceilalți.', s: { obiecte: PERECHI } },
  { c: 'B', q: { text: 'Ai dreptul să cunoști regulile dinainte. Ce obligație vine cu el?', var: ['să le respect', 'să le schimb', 'să le ascund de alții'], corect: 'să le respect', bine: 'Bravo! Le aflăm ca să le respectăm.', rau: 'Regulile se anunță dinainte ca toți să le respecte. Nu le schimbăm și nu le ascundem.' }, s: { obiecte: cu(PERECHI, ['p3', 'q3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Constituirea echipelor: echipele au același număr de jucători și sunt amestecate, nu doar cu prieteni. Ne numărăm unu, doi, unu, doi. Cei cu unu fac o echipă, cei cu doi, cealaltă.', s: { obiecte: NUMARARE } },
  { c: 'B', q: { text: 'Suntem 23 de copii, iar un coleg e arbitru. Câți jucători are fiecare echipă?', rostit: 'Suntem douăzeci și trei de copii, iar un coleg e arbitru. Câți jucători are fiecare echipă?', var: [11, 12, 23], corect: 11, bine: 'Corect! Rămân douăzeci și doi de jucători, adică două echipe de câte unsprezece.', rau: 'Fără arbitru rămân douăzeci și doi de jucători. Douăzeci și doi împărțit la doi fac unsprezece.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul joc: Vizitiul și doi cai, în varianta clasei. Doi copii sunt caii și aleargă unul lângă altul. Vizitiul, în spatele lor, ține două eșarfe, iar fiecare cal ține de celălalt capăt al unei eșarfe, ca de niște hățuri.', s: { obiecte: VIZITIU } },
  { c: 'B', poza: 'arata', t: 'Comenzile le stabilim înainte de start: la stânga, la dreapta, mai încet, stop. Vizitiul le spune clar și la timp. Caii le ascultă și aleargă în același ritm, ocolind jaloanele, fără să tragă de eșarfe.', s: { obiecte: COMENZI } },
  { c: 'C', poza: 'gandeste', t: 'Dacă vizitiul spune stânga prea târziu, caii trec pe lângă jalon!' },
  { c: 'B', poza: 'arata', t: 'Exact, de aceea conducerea e o răspundere. După fiecare tură schimbăm rolurile, până când fiecare a fost vizitiu și cal. Iar la final spunem ce ne-a fost mai ușor: să conducem sau să executăm?', s: { obiecte: VIZITIU } },
  { c: 'B', q: { text: 'Ești vizitiu și vezi un jalon în față. Când dai comanda?', var: ['din timp, înainte de jalon', 'când caii au trecut de el', 'nu dau nicio comandă'], corect: 'din timp, înainte de jalon', bine: 'Corect! Comanda dată din timp îi lasă pe cai să se întoarcă în siguranță.', rau: 'Caii au nevoie de timp să se întoarcă. Comanda se dă din timp, înainte de jalon.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea joc: Mingea la căpitan cu sarcini. Căpitanul împarte echipa: doi apărători, doi mijlocași, doi atacanți. Fiecare își face sarcina. La pauză, căpitanul schimbă sarcinile, ca fiecare să încerce alt rol.', s: { obiecte: SARCINI } },
  { c: 'B', poza: 'arata', t: 'Căpitanul ascultă și ideile echipei. Dacă un apărător spune: Eu alerg repede, aș putea ataca după pauză, căpitanul ține cont. Așa conduce un căpitan bun: cu respect, nu cu porunci.', s: { obiecte: cu(SARCINI, 's4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face un căpitan bun la pauză?', var: ['ascultă echipa și schimbă sarcinile', 'îi ceartă pe cei care au greșit', 'joacă el în toate rolurile'], corect: 'ascultă echipa și schimbă sarcinile', bine: 'Bravo! Fiecare încearcă alt rol, iar echipa are încredere în căpitan.', rau: 'Cearta și jocul de unul singur strică echipa. Căpitanul bun ascultă și schimbă sarcinile cinstit.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: căpitanul care poruncește, țipă sau păstrează mingea doar pentru el. A doua: executantul care face ce vrea, nu ce s-a stabilit în echipă.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: căpitanii își aleg doar prietenii, iar unii copii rămân mereu ultimii aleși. A patra: același copil stă mereu pe bancă, ca rezervă. Rezervele se schimbă prin rotație, ca toți să joace la fel de mult.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce nu e corect ca același copil să fie mereu rezervă?', var: ['pentru că toți au dreptul să joace la fel', 'pentru că banca e tare', 'e corect, dacă e mai lent'], corect: 'pentru că toți au dreptul să joace la fel', bine: 'Corect! Dreptul de a juca în condiții egale e al tuturor.', rau: 'Fiecare are dreptul să joace în condiții egale, oricât de repede aleargă. Rezervele se schimbă prin rotație.' } },
  { c: 'B', poza: 'arata', t: 'A cincea: schimbăm regulile în timpul jocului, pentru că pierdem. Regulile se schimbă doar înainte de joc sau la pauză, cu acordul tuturor. A șasea: arbitrul ține cu o echipă. Arbitrul trebuie să fie drept cu toți.', s: { obiecte: cu(GRESELI, ['x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Echipa ta pierde și cineva vrea să schimbe regulile. Ce spui?', var: ['Regulile le schimbăm doar înainte de joc sau la pauză.', 'Da, schimbăm, ca să câștigăm.', 'Atunci nu mai jucăm.'], corect: 'Regulile le schimbăm doar înainte de joc sau la pauză.', bine: 'Bravo! Așa jocul rămâne cinstit pentru ambele echipe.', rau: 'Regulile schimbate în timpul jocului nu sunt cinstite. Le putem schimba doar înainte de joc sau la pauză, cu acordul tuturor.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să rotim căpitanii. În echipa noastră sunt șase copii. La fiecare oră de sport, alt copil este căpitan.', s: { obiecte: [ob('ech', '🧑‍🤝‍🧑', 'echipa: 6 copii', 312, 150, 100)], creta: ['6 copii', '1 căpitan pe oră'], cretaY: 260 } },
  { c: 'B', q: { text: 'După câte ore de sport a fost fiecare copil căpitan o dată?', rostit: 'Șase copii, câte un căpitan pe oră. După câte ore de sport a fost fiecare copil căpitan o dată?', var: [6, 3, 12], corect: 6, bine: 'Corect! Șase copii, șase ore, câte un căpitan.', rau: 'Fiecare oră are un singur căpitan. Ca șase copii să fie fiecare căpitan o dată, ne trebuie șase ore.' } },
  { c: 'B', poza: 'arata', t: 'Drepturile și obligațiile sunt peste tot. La școală ai dreptul să înveți, iar obligația să-i lași și pe colegi să învețe. Acasă ai dreptul să te joci, iar obligația să strângi jucăriile după joc.', s: { creta: [], obiecte: [ob('sc', '🏫', 'la școală', 200, 170, 90), ob('ac', '🏠', 'acasă', 424, 170, 90)] } },
  { c: 'C', poza: 'bucuros', t: 'Și în parc am dreptul să mă dau în leagăn, dar și obligația să las și alți copii, pe rând!' },
  { c: 'B', q: { text: 'În parc, la leagăn, așteaptă mai mulți copii. Ce e corect?', var: ['ne dăm pe rând', 'stau cât vreau eu', 'cel mai mare are prioritate'], corect: 'ne dăm pe rând', bine: 'Corect! Dreptul meu vine cu obligația de a-i lăsa și pe ceilalți.', rau: 'Toți au același drept la leagăn. Ne dăm pe rând, câte puțin.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte rolurile, drepturile și obligațiile din joc.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Roluri, drepturi, obligații', randuri: ['Conducătorul are mai multă răspundere, nu mai multe drepturi', 'Executantul își face sarcina, apoi își spune părerea', 'Toți suntem participanți egali', 'Drepturile vin în pereche cu obligațiile', 'Echipe egale, amestecate; rezervele se rotesc', 'Regulile se schimbă doar înainte de joc sau la pauză'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Căpitanul, arbitrul și conducătorul jocului au roluri de conducere, iar executantul îndeplinește sarcina primită. Toți sunt participanți egali. Drepturile vin în pereche cu obligațiile. Echipele sunt egale și amestecate, iar rolurile și rezervele se rotesc.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cine împarte sarcinile în echipă?', null, 'căpitanul', ['arbitrul', 'spectatorul']),
    b('Cine urmărește respectarea regulilor?', null, 'arbitrul', ['executantul', 'rezerva']),
    b('🧢 Echipele corecte le formăm...', 'Cum formăm echipele corecte?', 'prin numărare: unu, doi', ['alegându-ne prietenii', 'după cine e mai înalt']),
    // mediu
    e('Ascultarea de căpitan în timpul jocului se numește...', null, 'subordonare', ['conducere', 'eliminare'], 'Executantul se subordonează căpitanului în timpul jocului și își spune părerea după joc.'),
    e('Dreptul de a fi respectat vine cu obligația...', null, 'să-i respect pe ceilalți', ['să câștig', 'să fiu căpitan'], 'Drepturile și obligațiile merg în pereche.'),
    e('Regulile unui joc se pot schimba...', null, 'înainte de joc sau la pauză, cu acordul tuturor', ['oricând pierdem', 'când vrea căpitanul'], 'În timpul jocului regulile rămân aceleași pentru toți.'),
    // de gândire
    e('25 de copii, 1 arbitru, 2 echipe egale. Câți jucători are o echipă?', 'Douăzeci și cinci de copii, un arbitru și două echipe egale. Câți jucători are o echipă?', 12, [13, 11], 'Fără arbitru rămân douăzeci și patru de jucători. Împărțit la doi, fac doisprezece.'),
    e('O echipă de 8 copii are un căpitan nou la fiecare joc. După câte jocuri a fost fiecare căpitan?', 'O echipă de opt copii are un căpitan nou la fiecare joc. După câte jocuri a fost fiecare căpitan o dată?', 8, [4, 16], 'Câte un căpitan pe joc: opt copii au nevoie de opt jocuri.'),
    e('Echipa are 7 jucători pe teren și 2 rezerve. Ce e corect?', 'Echipa are șapte jucători pe teren și două rezerve. Ce e corect?', 'rezervele intră prin rotație', ['rezervele stau tot jocul', 'rezervele pleacă acasă'], 'Prin rotație, fiecare joacă la fel de mult.'),
  ];
}
