// Joc și mișcare, clasa a III-a (varianta Completă): cele trei feluri de comunicare în joc (verbală, nonverbală,
// prin semnale); semnale auditive și vizuale, semnalul de liniște, semnalul de oprire; contactul vizual și semnele
// echipei; mesajul bun în joc (scurt, la timp, cu numele colegului, cu privirea); jocul Telefonul fără fir;
// Ghidul și călătorul cu comenzi stabilite; capcanele (strigăm toți, semne nestabilite, critica, colegul căzut
// ridicat brusc); încurajarea concretă; aplicăm: Mingea la căpitan (varianta clasei) și jocul original
// Mesagerii tăcuți. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-comunicare-semnale-complet', baza: 'cl3-joc-comunicare-semnale', titlu: 'Semnale, semne și sprijin în joc', icon: '🙌', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-comunicare-semnale-sprijin'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ECHIPA = rand([['e1', '🧒'], ['e2', '👧'], ['e3', '🧒'], ['e4', '👧']], 180, { m: 80 });
const TREI = coloanaCuv([['v', 'Verbală: cuvinte scurte'], ['n', 'Nonverbală: gesturi, privire, mimică'], ['s', 'Semnale stabilite dinainte']], 100, { m: 24 }, 100);
const FELURI = [
  et('ta', 'Auditive: le auzim', 160, 60, '#bfdbfe'),
  et('a1', 'fluierul', 160, 140, '#dbeafe'), et('a2', 'bătaia din palme', 160, 210, '#dbeafe'), et('a3', 'tamburina', 160, 280, '#dbeafe'),
  et('tv', 'Vizuale: le vedem', 464, 60, '#bbf7d0'),
  et('v1', 'stegulețul', 464, 140, '#dcfce7'), et('v2', 'mâna ridicată', 464, 210, '#dcfce7'), et('v3', 'cartonașul colorat', 464, 280, '#dcfce7'),
];
const PRIVIRE = [{ k: 'p1', e: '🧒', m: 90, x: 170, y: 200, l: 'cu mingea' }, { k: 'ochi', e: '👀', m: 60, x: 312, y: 120 }, { k: 'p2', e: '👧', m: 90, x: 454, y: 200, l: 'colegul' }, { k: 'mg', e: '⚽', m: 40, x: 225, y: 260 }];
const SEMNE = rand([['mana', '🤚', 'pasează-mi'], ['arata', '👉', 'acolo e liber'], ['pumn', '✊', 'în apărare']], 170, { m: 90 });
const MINGE_SUS = [{ k: 'p1', e: '🏃', m: 80, x: 170, y: 260 }, { k: 'p2', e: '🏃', m: 80, x: 454, y: 260 }, { k: 'mg', e: '🏐', m: 60, x: 312, y: 90 }];
const MESAJ = coloanaCuv([['r1', 'scurt'], ['r2', 'la timp'], ['r3', 'cu numele colegului'], ['r4', 'cu privirea']], 90, { m: 26, bg: '#e0f2fe' }, 72);
const TELEFON = [
  et('t1', 'Ocolește jalonul albastru și revino!', 312, 70, '#bbf7d0', 20),
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `k${i}`, e: i % 2 ? '👧' : '🧒', m: 56, x: 112 + i * 100, y: 200 })),
  et('t2', 'Ocolește balonul și vino?', 312, 330, '#fee2e2', 20),
];
const GHID = [{ k: 'g', e: '🧒', m: 90, x: 230, y: 170, l: 'ghidul' }, { k: 'cal', e: '🙈', m: 90, x: 390, y: 170, l: 'călătorul' }, et('cmd', 'pas mic · stop · stânga · dreapta · obstacol', 312, 320, '#fef9c3', 20)];
const GRESELI = coloanaCuv([['x1', '❌ strigăm toți deodată'], ['x2', '❌ folosim semne nestabilite'], ['x3', '❌ criticăm colegul care greșește'], ['x4', '❌ ridicăm brusc colegul căzut']], 80, { m: 22, bg: '#fee2e2' }, 72);
const VORBE = [
  et('b0', 'Vorbe care ajută', 160, 60, '#bbf7d0'),
  et('b1', 'Bine ai prins!', 160, 140, '#dcfce7'), et('b2', 'Frumoasă pasă!', 160, 210, '#dcfce7'), et('b3', 'Nu-i nimic, încearcă iar!', 160, 280, '#dcfce7', 19),
  et('r0', 'Vorbe care rănesc', 464, 60, '#fecaca'),
  et('r1', 'Iar ai greșit!', 464, 140, '#fee2e2'), et('r2', 'Din cauza ta!', 464, 210, '#fee2e2'), et('r3', 'Nu mai juca!', 464, 280, '#fee2e2'),
];
const AJUTOR = coloanaCuv([['a1', 'Facem semnalul de oprire'], ['a2', 'Ne apropiem încet'], ['a3', 'Întrebăm: Ești bine?'], ['a4', 'Chemăm profesorul']], 80, { m: 24 }, 76);
const CAPITAN = [
  { k: 'cerc1', w: '⭕', m: 100, x: 60, y: 200 }, { k: 'cap1', e: '🧍', m: 46, x: 60, y: 200, l: 'căpitan roșu' },
  { k: 'cerc2', w: '⭕', m: 100, x: 564, y: 200 }, { k: 'cap2', e: '🧍', m: 46, x: 564, y: 200, l: 'căpitan albastru' },
  ...[[200, 110], [330, 200], [210, 300]].map(([x, y], i) => ({ k: `r${i}`, e: '🧒', m: 46, x, y, l: 'roșu' })),
  ...[[420, 110], [270, 200], [420, 300]].map(([x, y], i) => ({ k: `b${i}`, e: '👧', m: 46, x, y, l: 'albastru' })),
  { k: 'mg', e: '🏐', m: 34, x: 355, y: 175 },
];
const MESAGERI = [
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `k${i}`, e: i % 2 ? '👧' : '🧒', m: 56, x: 100 + i * 100, y: 230 })),
  et('cart', '3 sărituri pe loc', 500, 100, '#fef9c3', 22),
  et('fara', 'fără cuvinte, doar gesturi', 200, 100, '#e0f2fe', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja că fluierul scurt pornește jocul, iar brațele încrucișate deasupra capului îl opresc. Azi aflăm pe larg cum comunicăm în joc, prin cuvinte, prin gesturi și prin semnale, și cum ne sprijinim colegii.', s: { obiecte: [{ k: 'm', e: '🙌', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie să vorbim în joc? Nu e de ajuns să alergăm?' },
  { c: 'B', poza: 'arata', t: 'O echipă în care nimeni nu comunică seamănă cu o orchestră fără dirijor. Fiecare știe ce face el, dar nu și ce fac ceilalți. Când ne înțelegem din priviri și din semne, pasăm mai bine și nu ne ciocnim.', s: { obiecte: ECHIPA } },
  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'În joc comunicăm în trei feluri. Comunicarea verbală folosește cuvinte scurte, ca Aici, Liber sau Înapoi. Comunicarea nonverbală folosește gesturile, privirea și expresia feței, adică mimica.', s: { obiecte: cu(TREI, ['v', 'n'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al treilea fel sunt semnalele: înțelegeri stabilite dinainte, care spun tuturor același lucru deodată. Le stabilim înainte de joc, le repetăm cu toată clasa și nu le schimbăm în timpul jocului.', s: { obiecte: cu(TREI, 's', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Semnalele sunt de două feluri. Pe cele auditive le auzim: fluierul, bătaia din palme, tamburina. Pe cele vizuale le vedem: stegulețul, mâna ridicată, un cartonaș colorat.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Care dintre acestea este un semnal vizual?', var: ['stegulețul ridicat', 'fluierul', 'bătaia din palme'], corect: 'stegulețul ridicat', bine: 'Corect! Stegulețul îl vedem, nu îl auzim. Semnalele vizuale ajută acolo unde e prea mult zgomot.', rau: 'Fluierul și bătaia din palme le auzim, deci sunt semnale auditive. Stegulețul ridicat îl vedem: este un semnal vizual.' }, s: { obiecte: cu(FELURI, 'v1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un semnal folositor în sală este mâna ridicată a profesorului. Cine o vede ridică și el mâna și tace, până se liniștește toată clasa. Așa nimeni nu mai strigă ca să fie auzit.', s: { obiecte: [{ k: 'mana', e: '✋', m: 110, x: 312, y: 150, l: 'mâna sus: facem liniște' }] } },
  { c: 'B', poza: 'arata', t: 'Cel mai important rămâne semnalul de oprire: brațele încrucișate deasupra capului. Îl poate face oricine vede un pericol, iar jocul se oprește pe loc. Nu îl folosim niciodată în glumă.', s: { obiecte: [{ k: 'x', e: '🙅', m: 130, x: 312, y: 160, lumina: true }], creta: ['Brațe încrucișate sus: STOP JOC'], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'Și privirea e un mesaj. Înainte să pasez, caut ochii colegului, iar o privire scurtă îi spune că mingea pleacă spre el. Asta se numește contact vizual.', s: { obiecte: PRIVIRE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Echipa își poate stabili și semne proprii. Mâna întinsă spre mine înseamnă pasează-mi, degetul care arată un loc înseamnă acolo e liber, iar pumnul strâns înseamnă ne întoarcem în apărare.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Colegul întinde mâna spre el și te privește. Ce îți spune?', var: ['pasează-mi mingea', 'oprește jocul', 'întoarce-te în apărare'], corect: 'pasează-mi mingea', bine: 'Bravo! Mâna întinsă cere mingea, iar privirea arată că e pregătit s-o prindă.', rau: 'Mâna întinsă înseamnă pasează-mi mingea. Pumnul strâns cere apărarea, iar brațele încrucișate sus opresc jocul.' }, s: { obiecte: cu(SEMNE, 'mana', { lumina: true }) } },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să exersăm. Doi colegi aleargă după aceeași minge înaltă și se pot ciocni. Ce ar putea face ca să nu se întâmple asta?', s: { obiecte: MINGE_SUS } },
  { c: 'C', poza: 'gandeste', t: 'Strigăm amândoi A mea, ca să știe toți că venim!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Dacă strigă amândoi, ciocnirea rămâne. Strigă doar cel care ajunge primul, A mea, iar celălalt se oprește și îl lasă. Jucătorii de volei fac la fel.', s: { obiecte: cu(MINGE_SUS, 'p1', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul a strigat primul A mea. Tu ce faci?', var: ['mă opresc și îl las', 'sar și eu', 'strig mai tare'], corect: 'mă opresc și îl las', bine: 'Corect! Un singur jucător merge la minge, iar tu rămâi aproape, în caz că mingea scapă.', rau: 'Cine strigă primul merge la minge. Tu te oprești și îl lași, ca să nu vă ciocniți.' } },
  { c: 'B', poza: 'arata', t: 'Un mesaj bun în joc are patru calități: e scurt, vine la timp, începe cu numele colegului și e însoțit de privire. De exemplu, strigăm scurt: Ana, liber în stânga! Un mesaj lung ajunge prea târziu.', s: { obiecte: MESAJ } },
  { c: 'B', poza: 'arata', t: 'Jocul Telefonul fără fir ne arată de ce. Copiii stau în rând, iar primul șoptește un mesaj la urechea vecinului, care îl șoptește mai departe. Ultimul îl spune cu voce tare și, de obicei, mesajul a ieșit cu totul altfel!', s: { obiecte: TELEFON } },
  { c: 'B', q: { text: 'De ce se schimbă mesajul la Telefonul fără fir?', var: ['e lung și șoptit', 'e prea scurt', 'e spus de profesor'], corect: 'e lung și șoptit', bine: 'Exact! Un mesaj lung, spus încet, se pierde pe drum. În joc folosim mesaje scurte, spuse clar.', rau: 'Mesajul lung și șoptit se schimbă din om în om. De aceea, în joc, mesajele sunt scurte și clare.' }, s: { obiecte: cu(TELEFON, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La Ghidul și călătorul, mesajele clare țin de siguranță. Ghidul și călătorul stabilesc înainte câteva comenzi: pas mic, stop, stânga, dreapta, obstacol. Ghidul ține mâna pe umărul călătorului și merge încet, într-un spațiu liber.', s: { obiecte: GHID } },
  { c: 'B', q: { text: 'La Ghidul și călătorul, călătorul se sperie. Ce poate face?', var: ['se oprește și deschide ochii', 'aleargă înainte', 'tace și merge'], corect: 'se oprește și deschide ochii', bine: 'Corect! Călătorul se poate opri oricând și poate da jos eșarfa. Încrederea se câștigă fără să fie forțată.', rau: 'Călătorul are voie să se oprească oricând și să deschidă ochii. Ghidul îl așteaptă și îl liniștește.' } },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: strigăm toți deodată și nu mai înțelege nimeni nimic. A doua: folosim un semn pe care nu l-am stabilit, iar colegul ghicește greșit.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: criticăm colegul care a greșit, în loc să-l încurajăm. A patra: ridicăm brusc un coleg căzut sau îl tragem de mână, și îi putem face și mai mult rău.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Încurajarea bună spune exact ce a mers bine, de exemplu Bine ai prins! Când colegul greșește, îi spunem ce poate încerca: Data viitoare, privește-mă înainte de pasă. Vorbele urâte nu ajută pe nimeni să joace mai bine.', s: { obiecte: VORBE } },
  { c: 'B', q: { text: 'Colegul a scăpat mingea. Ce îi spui?', var: ['Nu-i nimic, încearcă iar!', 'Iar ai greșit!', 'Nu mai juca!'], corect: 'Nu-i nimic, încearcă iar!', bine: 'Bravo! Așa îi dai curaj. Un coleg încurajat joacă mai liniștit și greșește mai rar.', rau: 'Vorbele care rănesc nu ajută pe nimeni. Îi spunem că nu e nimic și că poate încerca iar.' }, s: { obiecte: cu(VORBE, 'b3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă un coleg cade, facem semnalul de oprire și ne apropiem încet. Îl întrebăm dacă e bine și chemăm profesorul. Nu îl ridicăm noi și nu îl mișcăm: profesorul hotărăște dacă se poate ridica.', s: { obiecte: AJUTOR } },
  { c: 'B', q: { text: 'Un coleg a căzut și se ține de genunchi. Ce NU facem?', rostit: 'Un coleg a căzut și se ține de genunchi. Ce nu facem?', var: ['îl ridicăm brusc', 'chemăm profesorul', 'oprim jocul'], corect: 'îl ridicăm brusc', bine: 'Corect! Nu îl ridicăm și nu îl tragem. Oprim jocul, îl întrebăm cum se simte și chemăm profesorul.', rau: 'Oprirea jocului și chemarea profesorului sunt bune. Nu îl ridicăm brusc, pentru că l-am putea răni mai tare.' }, s: { obiecte: cu(AJUTOR, 'a4', { lumina: true }) } },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm totul la Mingea la căpitan. Sunt două echipe, iar căpitanul fiecăreia stă într-un cerc desenat la capătul terenului. Coechipierii îi trimit mingea prin pase, iar când căpitanul o prinde în cerc, echipa primește un punct.', s: { obiecte: CAPITAN } },
  { c: 'B', poza: 'arata', t: 'În varianta clasei noastre nu alergăm cu mingea în mâini și nu smulgem mingea din mâinile altcuiva. Dacă în echipă e un coleg nou, îi arătăm semnele înainte de joc și îi pasăm și lui.', s: { obiecte: cu(CAPITAN, ['cerc1', 'cerc2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ai mingea. Un coleg e liber, dar privește în altă parte. Ce faci?', var: ['îi strig numele', 'arunc oricum', 'țin mingea mult'], corect: 'îi strig numele', bine: 'Bravo! Îi strigi numele, el se întoarce, vă priviți și abia apoi pasezi. Așa mingea nu se pierde.', rau: 'O pasă fără contact vizual se pierde ușor. Îi strigi numele, vă priviți, apoi pasezi.' } },
  { c: 'B', poza: 'arata', t: 'Acum un joc al clasei noastre: Mesagerii tăcuți. Echipa stă în coloană. Ultimul copil primește un cartonaș cu o mișcare, de exemplu trei sărituri pe loc, și o transmite spre față doar prin gesturi.', s: { obiecte: MESAGERI } },
  { c: 'B', poza: 'arata', t: 'Fiecare atinge ușor umărul colegului din față, iar acesta se întoarce și privește gesturile. Primul copil face mișcarea, iar echipa primește un punct dacă mesajul a ajuns corect. Câștigă echipa care s-a înțeles cel mai bine, nu cea mai grăbită.', s: { obiecte: cu(MESAGERI, 'k0', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Un gest clar, făcut încet, spune cât o propoziție întreagă.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! La final, echipele își dau palma și se felicită. Acasă poți juca Mesagerii tăcuți cu familia, pe loc, fără alergare prin casă.' },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum comunicăm în joc și cum ne sprijinim colegii.', s: { obiecte: [], card: { titlu: '⭐ Comunicăm și ne sprijinim', randuri: ['Comunicăm prin cuvinte, prin gesturi și prin semnale', 'Semnalele auditive le auzim, pe cele vizuale le vedem', 'Brațe încrucișate sus: oprim tot jocul', 'Mesaj scurt, la timp, cu numele colegului și cu privirea', 'Încurajăm colegii, iar la o căzătură chemăm profesorul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Comunicăm prin cuvinte, prin gesturi și prin semnale. Semnalele auditive le auzim, pe cele vizuale le vedem. Brațele încrucișate deasupra capului opresc jocul. Un mesaj bun e scurt, vine la timp, începe cu numele colegului și e însoțit de privire.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Fluierul și bătaia din palme sunt semnale...', null, 'auditive', ['vizuale', 'scrise']),
    b('Brațele încrucișate deasupra capului înseamnă...', null, 'oprim jocul', ['am marcat', 'pasează-mi']),
    b('Înainte de pasă, căutăm la coleg...', null, 'privirea', ['pantofii', 'tricoul'], 'Înainte de pasă căutăm privirea colegului. Asta se numește contact vizual.'),
    // mediu
    e('Gesturile, privirea și mimica formează comunicarea...', null, 'nonverbală', ['verbală', 'scrisă'], 'Comunicarea verbală folosește cuvinte. Gesturile, privirea și mimica formează comunicarea nonverbală.'),
    e('Doi colegi aleargă după aceeași minge. Merge la ea cel care...', null, 'strigă primul', ['împinge mai tare', 'nu se uită'], 'Cine strigă primul A mea merge la minge, iar celălalt se oprește, ca să nu se ciocnească.'),
    e('La Telefonul fără fir, mesajul lung și șoptit...', null, 'se schimbă', ['rămâne la fel', 'devine mai clar'], 'Un mesaj lung și șoptit se schimbă din om în om. În joc folosim mesaje scurte și clare.'),
    // de gândire
    e('Un coleg a căzut. Care e ordinea corectă?', null, 'oprim, întrebăm, chemăm', ['ridicăm, alergăm, râdem', 'jucăm, apoi chemăm'], 'Facem semnalul de oprire, îl întrebăm dacă e bine și chemăm profesorul. Nu îl ridicăm noi.'),
    e('La Mingea la căpitan, echipa a reușit 3 pase la căpitan în prima parte și 4 în a doua. Câte puncte are?', 'La Mingea la căpitan, echipa a reușit trei pase la căpitan în prima parte și patru în a doua. Câte puncte are?', 7, [6, 12], 'Fiecare pasă prinsă de căpitan în cerc aduce un punct: trei plus patru fac șapte puncte.'),
  ];
}
