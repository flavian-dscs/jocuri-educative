// Educație fizică, clasa a II-a (varianta Completă): În echipă – ce este o echipă, rolurile (căpitan, portar, jucători,
// rezerve) și rotirea lor; incluziunea (toți joacă, colegul nou, fiecare are punctul lui tare); comunicarea cu vorbe
// scurte, cu semne stabilite dinainte și cu privirea, ascultarea pe rând, vorbele bune; deciziile: regulile stabilite
// împreună, votul și majoritatea (voturi numărate în grupe de câte cinci), cei care au pierdut votul joacă după planul
// ales, căpitanul care ascultă, tragerea la sorți, decizia rapidă în joc; emoțiile (teama de dinainte de start, bucuria,
// dezamăgirea, furia) și semnele lor în corp, respirația ca un balon, ce facem după o înfrângere; capcane (vina pe coleg,
// cearta cu arbitrul, doar cu prietenii, batjocura); fair-play: recunoaștem greșeala, ajutăm adversarul, felicităm.
// Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-echipa-complet', baza: 'cl2-sport-echipa', titlu: 'În echipă: comunicăm, decidem, felicităm', icon: '🤝', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/sotron/', programa: ['2-educatie-fizica-echipa-decizii-emotii'] };
export const CAPITOLE = ['Pornim', 'Comunicăm', 'Decidem împreună', 'Emoțiile', 'Capcane și fair-play', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 40, x0 = 312) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(x0 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol) }));
};

const ROLURI = rand([['cap', '🧢', 'căpitanul'], ['port', '🧤', 'portarul'], ['juc', '🏃', 'jucătorii'], ['rez', '🪑', 'rezervele']], 130, { m: 80 });
const VORBE = coloanaCuv([['v1', 'Aici!'], ['v2', 'Liber!'], ['v3', 'Pasă, Ana!']], 100, { m: 28, bg: '#e0f2fe' }, 75);
const SEMNE = rand([['mana', '✋', 'dă-mi mingea'], ['deget', '👉', 'acolo aruncăm'], ['palme', '🫳', 'mai încet, ne liniștim']], 140, { m: 90 });
const BUNE = coloanaCuv([['b1', '✅ Bravo! Bună pasă!'], ['b2', '✅ Nu-i nimic, data viitoare!'], ['b3', '❌ strigăm la coleg'], ['b4', '❌ râdem de greșeli']], 80, { m: 24 }, 75).map((o, i) => ({ ...o, bg: i < 2 ? '#dcfce7' : '#fee2e2' }));
const REGULI = coloanaCuv([['r1', 'De unde pornim?'], ['r2', 'Până unde alergăm?'], ['r3', 'Cum câștigăm?']], 110, { m: 26 }, 75);
// voturile: șase mâini pentru un plan, trei pentru celălalt
const VOT = [
  ...grupe('va', '🙋', 6, 110, 40, 312), et('pa', 'Pase scurte', 312, 190, '#bbf7d0', 24),
  ...grupe('vb', '🙋', 3, 260, 40, 312), et('pb', 'Aruncări de departe', 312, 340, '#bfdbfe', 24),
];
const EMOTII = rand([['teama', '😬', 'emoții la start'], ['bucurie', '😄', 'bucurie'], ['dez', '😞', 'dezamăgire'], ['furie', '😠', 'furie']], 130, { m: 80 });
const CORP = coloanaCuv([['k1', '😠 furie: pumni strânși, fața roșie'], ['k2', '😬 teamă: inima bate repede'], ['k3', '😄 bucurie: zâmbim, sărim']], 110, { m: 24, bg: '#fef3c7' }, 75);
const BALON = coloanaCuv([['o1', 'Trag aer pe nas: 1, 2, 3, 4'], ['o2', 'Suflu încet pe gură'], ['o3', 'De trei ori, apoi: Fac tot ce pot!']], 110, { m: 24, bg: '#e0f2fe' }, 75);
const CAPCANE = coloanaCuv([['c1', '❌ E vina ta că am pierdut!'], ['c2', '❌ Arbitrul a greșit, nu mai joc!'], ['c3', '❌ Joc doar cu prietenii mei.'], ['c4', '❌ Ha-ha, ați pierdut!']], 80, { m: 22, bg: '#fee2e2' }, 75);
const FAIR = rand([['f1', '🙋', 'recunosc greșeala'], ['f2', '🤲', 'ajut adversarul'], ['f3', '🤝', 'strâng mâna']], 130, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm pe larg cum devenim o echipă adevărată: cum vorbim, cum luăm decizii, ce facem cu emoțiile și cum ne purtăm cu adversarii.', s: { obiecte: [{ k: 'd', e: '🤝', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'O echipă înseamnă mai mulți copii cu același scop. Fiecare are un rol: căpitanul, portarul, jucătorii de pe teren și rezervele. Toate rolurile sunt importante și se schimbă de la un joc la altul.', s: { obiecte: ROLURI } },
  { c: 'C', poza: 'gandeste', t: 'Dar ca să câștigăm, n-ar trebui să joace doar cei care aleargă repede?' },
  { c: 'B', poza: 'bucuros', t: 'Nu. Fiecare are punctul lui tare: unul pasează bine, altul apără bine, altul vede tot terenul. Și fiecare devine mai bun doar dacă joacă. De aceea, la noi joacă toți.' },
  { c: 'B', q: { text: 'Un coleg nou stă singur pe margine. Ce face echipa?', var: ['îl chemăm în joc', 'îl lăsăm acolo', 'râdem de el'], corect: 'îl chemăm în joc', bine: 'Corect! Îl chemăm, îi spunem regulile și îi pasăm mingea. Așa echipa crește.', rau: 'Într-o echipă bună nu rămâne nimeni pe dinafară. Îl chemăm în joc și îi explicăm regulile.' } },

  // Comunicăm
  { cap: 1, c: 'B', poza: 'arata', t: 'Echipa vorbește în trei feluri: cu vorbe, cu semne și cu privirea. În joc vorbim scurt: Aici! Liber! Sau spunem numele colegului căruia îi pasăm.', s: { obiecte: VORBE } },
  { c: 'B', poza: 'arata', t: 'Semnele le stabilim înainte de joc. Mâna ridicată înseamnă dă-mi mingea. Degetul arătător spre poartă înseamnă acolo aruncăm. Palmele în jos înseamnă mai încet, ne liniștim.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Și ascultăm. Când vorbește căpitanul sau profesorul, ne uităm spre cel care vorbește și nu întrerupem. La pauză, fiecare își spune ideea pe rând.', s: { obiecte: [{ k: 'ureche', e: '👂', x: 312, y: 130, m: 110 }, et('asc', 'Ascult, apoi vorbesc pe rând', 312, 270, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Vorbele bune ne dau putere: Bravo! Bună pasă! Nu-i nimic, data viitoare! Vorbele care rănesc nu au loc în echipă: nu strigăm la coleg și nu râdem de greșeli.', s: { obiecte: BUNE } },
  { c: 'B', q: { text: 'E gălăgie mare și colegul nu te aude. Cum îi ceri mingea?', var: ['ridic mâna', 'mă așez jos', 'închid ochii'], corect: 'ridic mâna', bine: 'Bravo! Mâna ridicată e semnul stabilit pentru dă-mi mingea.', rau: 'Când nu ne aude, folosim semnul stabilit: mâna ridicată înseamnă dă-mi mingea.' }, s: { obiecte: cu(SEMNE, 'mana', { lumina: true }) } },

  // Decidem împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte de o întrecere stabilim împreună regulile: de unde pornim, până unde alergăm și cum câștigăm. Le spunem cu voce tare și le respectăm toți, până la final.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Când avem păreri diferite, votăm. Fiecare spune ideea lui, apoi ridicăm mâna. Câștigă ideea cu mai multe voturi, adică ideea majorității.', s: { obiecte: [{ k: 'vot', e: '🙋', x: 312, y: 130, m: 110 }, et('maj', 'majoritatea = cei mai mulți', 312, 270, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Echipa are nouă copii. Pentru planul Pase scurte ridică mâna șase copii, iar pentru planul Aruncări de departe, trei. Numără mâinile pe grupe de câte cinci.', s: { obiecte: VOT } },
  { c: 'B', q: { text: 'Câte voturi are planul Pase scurte?', var: [6, 5, 3], corect: 6, bine: 'Corect! O grupă de cinci și încă una: șase. Șase voturi sunt mai multe decât trei, deci câștigă planul Pase scurte.', rau: 'Avem o grupă de cinci mâini și încă una. Cinci și cu unu fac șase.' } },
  { c: 'C', poza: 'gandeste', t: 'Și cei trei care au vrut aruncări de departe?' },
  { c: 'B', poza: 'bucuros', t: 'Joacă din toată inima după planul ales. Așa face o echipă. Căpitanul are grijă să asculte ideile tuturor, iar data viitoare poate câștigă și ideea lor.' },
  { c: 'B', poza: 'arata', t: 'Unele decizii se iau repede, în joc: dacă un coleg e liber și mai aproape de poartă, îi pasăm lui. Iar când nu știm cine începe, tragem la sorți cu o monedă. Așa e corect pentru toți.', s: { obiecte: [{ k: 'moneda', e: '🪙', x: 312, y: 140, m: 110, l: 'tragem la sorți' }] } },
  { c: 'B', q: { text: 'Echipele nu se înțeleg cine începe jocul. Ce e corect?', var: ['tragem la sorți', 'începe cine strigă', 'nu mai jucăm'], corect: 'tragem la sorți', bine: 'Bravo! Moneda nu ține cu nimeni, deci tragerea la sorți e corectă pentru ambele echipe.', rau: 'Tragem la sorți cu o monedă. Așa nicio echipă nu e favorizată.' } },

  // Emoțiile
  { cap: 3, c: 'B', poza: 'arata', t: 'În sport simțim multe emoții. Înainte de start avem emoții. Când câștigăm simțim bucurie, iar când pierdem, dezamăgire sau chiar furie. Toate emoțiile sunt firești.', s: { obiecte: EMOTII } },
  { c: 'B', poza: 'arata', t: 'Corpul ne arată emoția. La furie strângem pumnii și ni se înroșește fața. La teamă inima bate repede. Dacă recunoaștem emoția, o putem liniști.', s: { obiecte: CORP } },
  { c: 'C', poza: 'gandeste', t: 'Înainte de concurs mi-e teamă că o să greșesc.' },
  { c: 'B', poza: 'bucuros', t: 'Respiră ca un balon: tragi aer pe nas cât numeri până la patru, apoi îl sufli încet pe gură. De trei ori. Apoi îți spui în gând: Fac tot ce pot!', s: { obiecte: BALON } },
  { c: 'B', poza: 'arata', t: 'Când am pierdut: respir, spun ce simt unui coleg sau profesorului, apoi mă gândesc ce pot face mai bine data viitoare. Nu arunc mingea și nu plec fără să salut.', s: { obiecte: coloanaCuv([['p1', 'Respir adânc'], ['p2', 'Spun ce simt'], ['p3', 'Mă gândesc ce fac mai bine']], 110, { m: 26, bg: '#dcfce7' }, 75) } },
  { c: 'B', q: { text: 'Ai pierdut și simți furie. Ce faci întâi?', var: ['respir adânc', 'arunc mingea', 'strig la arbitru'], corect: 'respir adânc', bine: 'Corect! Respirația liniștește corpul. Apoi spui în cuvinte ce simți.', rau: 'Întâi respirăm adânc, ca un balon. Apoi spunem ce simțim, fără să aruncăm sau să strigăm.' } },

  // Capcane și fair-play
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, capcanele. Dăm vina pe un coleg. Ne certăm cu arbitrul și vrem să plecăm. Vrem să jucăm doar cu prietenii. Râdem de cei care au pierdut. Toate acestea strică echipa.', s: { obiecte: CAPCANE } },
  { c: 'B', poza: 'arata', t: 'Fair-play înseamnă joc cinstit. Recunoaștem când am greșit, ajutăm adversarul căzut să se ridice și strângem mâna la final, oricare ar fi scorul.', s: { obiecte: FAIR } },
  { c: 'B', q: { text: 'Ai atins mingea cu mâna, iar arbitrul n-a văzut. Ce faci?', var: ['recunosc greșeala', 'tac', 'râd'], corect: 'recunosc greșeala', bine: 'Minunat! Asta e fair-play: jucăm cinstit, chiar și când nu vede nimeni.', rau: 'Fair-play înseamnă să recunoaștem greșeala, chiar dacă arbitrul n-a văzut.' }, s: { obiecte: cu(FAIR, 'f1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Echipa Fulgerelor a pierdut cu trei la cinci. Tudor, căpitanul, a dat cu piciorul în minge și a strigat la colegi: E vina voastră!', s: { obiecte: [{ k: 'fulger', e: '⚡', x: 312, y: 120, m: 100, l: 'Fulgerele' }], creta: ['Fulgerele 3 – Stelele 5'], cretaY: 260 } },
  { c: 'B', q: { text: 'Ce ar fi trebuit să facă Tudor?', var: ['să felicite adversarii', 'să certe echipa', 'să plece'], corect: 'să felicite adversarii', bine: 'Corect! Un căpitan bun respiră, felicită adversarii și își încurajează echipa.', rau: 'Un căpitan bun nu dă vina pe colegi. Felicită adversarii și își încurajează echipa.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu le-aș spune colegilor: Am jucat împreună. Data viitoare reușim! Și Stelelor: Ați jucat bine!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum devenim o echipă adevărată.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Împreună, ca o echipă', randuri: ['Toți joacă, fiecare are un rol', 'Vorbe scurte și bune, semne stabilite', 'Votăm, iar majoritatea decide', 'Emoțiile: respir și spun ce simt', 'Fair-play: felicităm adversarii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În echipă joacă toți. Vorbim scurt și frumos și folosim semne stabilite. Votăm, iar majoritatea decide. Când pierdem respirăm adânc și spunem ce simțim. Fair-play înseamnă joc cinstit și felicitarea adversarilor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Vreau mingea. Strig scurt...', null, 'Aici!', ['Pleacă!', 'Nu!']),
    b('Colegul a ratat o pasă. Îi spunem...', null, 'nu-i nimic', ['iar ai greșit', 'nu mai juca']),
    b('La final, adversarilor le...', null, 'strângem mâna', ['întoarcem spatele', 'strigăm']),
    // mediu
    e('Când avem păreri diferite, câștigă ideea...', null, 'majorității', ['căpitanului', 'celui care strigă'], 'Votăm, iar ideea cu cele mai multe voturi câștigă.'),
    e('😬 Înainte de start inima îmi bate tare. Ce fac?', 'Înainte de start inima îmi bate tare. Ce fac?', 'respir ca un balon', ['fug acasă', 'nu mai alerg'], 'Tragem aer pe nas cât numărăm până la patru și îl suflăm încet pe gură.'),
    e('Ca să alegem corect cine începe jocul, noi...', null, 'tragem la sorți', ['ne certăm', 'strigăm tare'], 'Moneda nu ține cu nicio echipă, deci tragerea la sorți e corectă.'),
    // de gândire
    e('Din 10 copii, 7 votează un plan, iar restul altul. Câți votează altul?', 'Din zece copii, șapte votează un plan, iar restul altul. Câți votează celălalt plan?', 3, [7, 17], 'Din zece scădem șapte.'),
    e('Colegul are piciorul rănit și nu poate alerga azi. Ce rol primește?', null, 'arbitru', ['niciun rol', 'pleacă acasă'], 'În echipă toți au un rol. Un coleg care azi nu poate alerga poate fi arbitru sau poate ține scorul.'),
  ];
}
