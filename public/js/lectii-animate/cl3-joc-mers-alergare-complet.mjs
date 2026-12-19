// Joc și mișcare, clasa a III-a (varianta Completă): mersul corect (spatele drept, brațul opus piciorului), feluri
// de mers din încălzire (pas adăugat lateral); diferența dintre mers și alergare (faza de zbor); feluri de alergare;
// startul din picioare și startul greșit; dozarea efortului; ștafeta cu baston (varianta clasei), ștafeta în suveică,
// Vizitiul și căluțul cu comenzi, Șoarecele și pisica; capcanele (oprirea bruscă la sosire, junghiul); aplicăm:
// distanța alergată de o echipă la ștafetă și revenirea după efort. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-mers-alergare-complet', baza: 'cl3-joc-mers-alergare', titlu: 'Jocuri și ștafete cu mers și alergare', icon: '🏃', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-mers-alergare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const cerc = (n, e = '🧒', cx = 312, cy = 200, rx = 200, ry = 140) =>
  Array.from({ length: n }, (_, i) => ({ k: `c${i}`, e, m: 42, x: Math.round(cx + rx * Math.cos((2 * Math.PI * i) / n)), y: Math.round(cy + ry * Math.sin((2 * Math.PI * i) / n)) }));

const INCALZIRE = coloanaCuv([['i1', 'Mers pe vârfuri, apoi pe călcâie'], ['i2', 'Mers cu genunchii sus'], ['i3', 'Mers ghemuit, câțiva pași'], ['i4', 'Pas adăugat lateral'], ['i5', 'Alergare ușoară']], 70, { m: 22 }, 66);
const MERS = [
  { k: 'om', e: '🚶', m: 120, x: 170, y: 200 },
  et('p1', 'spatele drept', 440, 90, '#dcfce7'), et('p2', 'privirea înainte', 440, 160, '#dcfce7'),
  et('p3', 'piciorul drept, brațul stâng', 440, 230, '#bfdbfe'), et('p4', 'piciorul stâng, brațul drept', 440, 300, '#bfdbfe'),
];
const ZBOR = [
  et('zm', 'MERS: mereu un picior pe sol', 312, 90, '#dcfce7', 24),
  et('za', 'ALERGARE: o clipă cu ambele picioare în aer', 312, 200, '#fde68a', 22),
  et('zf', 'faza de zbor', 312, 290, '#fecaca', 26),
];
const FELURI = coloanaCuv([['a1', 'Alergare ușoară: o ținem mult timp'], ['a2', 'Alergare de viteză: scurtă și rapidă'], ['a3', 'Alergare cu schimbări de direcție'], ['a4', 'Alergare în slalom, printre jaloane']], 80, { m: 22, bg: '#e0f2fe' }, 76);
const START = [
  { k: 'om', e: '🏃', m: 120, x: 200, y: 200 },
  et('s1', 'un picior în față, unul în spate', 440, 100, '#fef9c3', 20), et('s2', 'genunchii ușor îndoiți', 440, 170, '#fef9c3', 20),
  et('s3', 'corpul puțin aplecat înainte', 440, 240, '#fef9c3', 20), et('s4', 'brațul opus piciorului din față, în față', 440, 310, '#fef9c3', 18),
];
const COMENZI = [et('c1', 'Pe locuri!', 140, 90, '#bbf7d0', 26), et('c2', 'Atenție!', 312, 90, '#fde68a', 26), et('c3', 'Start!', 484, 90, '#fecaca', 26)];
const BASTON = [
  { k: 'vine', e: '🏃', m: 90, x: 170, y: 210, l: 'sosește' },
  et('bst', 'baston', 270, 150, '#fecaca', 20),
  { k: 'asteapta', e: '🧍', m: 90, x: 430, y: 210, l: 'palma deschisă, înapoi' },
  et('lin', 'linia de predare', 340, 320, '#f1f5f9', 20),
];
const SUVEICA = [
  ...[0, 1, 2].map((i) => ({ k: `a${i}`, e: '🧒', m: 46, x: 60 + i * 50, y: 200 })),
  ...[0, 1, 2].map((i) => ({ k: `b${i}`, e: '👧', m: 46, x: 564 - i * 50, y: 200 })),
  { k: 'fug', e: '🏃', m: 50, x: 312, y: 150 },
  et('sv', 'grupa A ⟷ grupa B, față în față', 312, 320, '#e0f2fe', 20),
];
const VIZITIU = [{ k: 'cal', e: '🐴', m: 90, x: 230, y: 170, l: 'căluțul' }, { k: 'cerc', w: '⭕', m: 90, x: 300, y: 170 }, { k: 'viz', e: '🧒', m: 90, x: 400, y: 170, l: 'vizitiul' }, et('hii', 'Hii! pornim', 200, 320, '#bbf7d0'), et('ho', 'Ho! ne oprim', 424, 320, '#fecaca')];
const SOARECE = [...cerc(10), { k: 'soarece', e: '🐭', m: 60, x: 312, y: 200 }, { k: 'pisica', e: '🐱', m: 60, x: 590, y: 60 }];
const GRESELI = coloanaCuv([['x1', '❌ pornesc înainte de semnal'], ['x2', '❌ alerg cu privirea în jos'], ['x3', '❌ tai culoarul altei echipe'], ['x4', '❌ mă opresc brusc la sosire']], 80, { m: 22, bg: '#fee2e2' }, 72);
const STAFETA = [
  et('start', 'START', 120, 40, '#fde68a', 20),
  ...[0, 1, 2].map((i) => ({ k: `a${i}`, e: '🧒', m: 46, x: 60 + i * 50, y: 130 })),
  ...[0, 1, 2].map((i) => ({ k: `b${i}`, e: '👧', m: 46, x: 60 + i * 50, y: 260 })),
  { k: 'ja', e: '🔺', m: 50, x: 540, y: 130 },
  { k: 'jb', e: '🔺', m: 50, x: 540, y: 260 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja ștafeta cu bătaia palmei și jocurile Poșta merge, Vizitiul și căluțul, Șoarecele și pisica. Azi aflăm cum se merge și cum se aleargă corect, cum predăm un baston de ștafetă și cum ne împărțim puterile.', s: { obiecte: [{ k: 'm', e: '🏃', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar mersul și alergarea le știm de când eram la grădiniță!' },
  { c: 'B', poza: 'arata', t: 'Le știm, dar le putem face mai bine. Cine ține spatele drept și mișcă brațele corect obosește mai greu și se lovește mai rar. Mai întâi, ca întotdeauna, ne încălzim, într-un loc liber, cu un adult de față.', s: { obiecte: INCALZIRE } },
  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'La mersul corect ținem spatele drept și privim înainte, nu în pământ. Brațele se mișcă pe lângă corp, alternativ: când pășește piciorul drept, vine în față brațul stâng.', s: { obiecte: MERS } },
  { c: 'B', q: { text: 'Pășești cu piciorul stâng înainte. Ce braț vine în față?', var: ['brațul drept', 'brațul stâng', 'niciunul'], corect: 'brațul drept', bine: 'Corect! Brațul opus piciorului ne ține echilibrul. Așa merg și aleargă oamenii, fără să se gândească.', rau: 'Brațul care vine în față este cel opus piciorului. Piciorul stâng merge împreună cu brațul drept.' }, s: { obiecte: cu(MERS, 'p4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În încălzire folosim mai multe feluri de mers: pe vârfuri, pe călcâie, cu genunchii sus și câțiva pași ghemuit. Pasul adăugat lateral înseamnă că pășim într-o parte și alipim celălalt picior, fără să încrucișăm picioarele.', s: { obiecte: cu(INCALZIRE, 'i4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Care e diferența dintre mers și alergare? La mers, mereu un picior atinge pământul. La alergare există o clipă în care ambele picioare sunt în aer, iar clipa aceasta se numește faza de zbor.', s: { obiecte: ZBOR } },
  { c: 'B', q: { text: 'Ce are alergarea și nu are mersul?', var: ['faza de zbor', 'mișcarea brațelor', 'pașii'], corect: 'faza de zbor', bine: 'Bravo! Și o alergare foarte înceată are faza de zbor, de aceea rămâne alergare.', rau: 'Brațe și pași au amândouă. Doar alergarea are faza de zbor, o clipă cu ambele picioare în aer.' }, s: { obiecte: cu(ZBOR, 'zf', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alergăm în mai multe feluri. Alergarea ușoară o putem ține mult timp, iar alergarea de viteză e scurtă și foarte rapidă. În jocuri alergăm des cu schimbări de direcție sau în slalom, printre jaloane.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Ce fel de alergare putem ține cel mai mult timp?', var: ['alergarea ușoară', 'alergarea de viteză', 'sprintul spre jalon'], corect: 'alergarea ușoară', bine: 'Corect! Alergarea ușoară o ținem mult pentru că nu ne cheltuim toată puterea deodată.', rau: 'Alergarea de viteză ține doar câteva secunde. Alergarea ușoară o putem ține mult timp.' }, s: { obiecte: cu(FELURI, 'a1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La alergarea ușoară respirăm ritmic și alegem un pas pe care îl putem ține. Cine pornește prea repede obosește repede. Asta înseamnă să ne dozăm efortul.' },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Pentru alergarea de viteză folosim startul din picioare. Comenzile starterului sunt: Pe locuri!, Atenție!, Start! Acum încearcă tu: ce poziție iei la Atenție?', s: { obiecte: COMENZI } },
  { c: 'C', poza: 'gandeste', t: 'Un picior în față, unul în spate, genunchii puțin îndoiți și brațul de aceeași parte cu piciorul din față, în față!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Brațul din față este cel opus piciorului din față, ca la mers. Corpul e puțin aplecat înainte, iar privirea merge spre linia de sosire.', s: { obiecte: cu(START, 's4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pornim doar la comanda Start. Cine pleacă înainte face start greșit, iar startul se repetă pentru toți.' },
  { c: 'B', poza: 'arata', t: 'La ștafeta cu baston, bastonul trece din mână în mână. Cel care așteaptă stă în spatele liniei, cu brațul întins înapoi și palma deschisă. Colegul care sosește îi pune bastonul ferm în palmă.', s: { obiecte: BASTON } },
  { c: 'B', q: { text: 'În varianta clasei noastre, când pornește colegul care așteaptă bastonul?', var: ['când îl are în palmă', 'când îl vede pe coleg', 'la jumătatea turei'], corect: 'când îl are în palmă', bine: 'Corect! Pornește abia când simte bastonul în palmă. Așa bastonul nu cade și nimeni nu pleacă înainte.', rau: 'În varianta noastră, colegul pornește abia când simte bastonul în palmă.' }, s: { obiecte: cu(BASTON, 'bst', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Altă formă este ștafeta în suveică. Echipa se împarte în două grupe, așezate față în față, la capetele culoarului. Alergătorul traversează, predă colegului din grupa de vizavi, apoi trece la coada acelei grupe.', s: { obiecte: SUVEICA } },
  { c: 'B', q: { text: 'La ștafeta în suveică, unde merge alergătorul după ce predă?', var: ['la coada grupei de vizavi', 'înapoi la grupa lui', 'pe bancă'], corect: 'la coada grupei de vizavi', bine: 'Bravo! Așa alergătorii trec mereu dintr-o parte în alta, ca suveica la războiul de țesut.', rau: 'După predare, alergătorul rămâne pe partea unde a ajuns și trece la coada grupei de vizavi.' } },
  { c: 'B', poza: 'arata', t: 'La Vizitiul și căluțul, perechea aleargă împreună, cu cercul ca hățuri. În varianta noastră, vizitiul dă comenzi scurte: Hii, pentru pornire, și Ho, pentru oprire, iar căluțul ascultă. La întoarcere schimbă rolurile.', s: { obiecte: VIZITIU } },
  { c: 'B', poza: 'arata', t: 'La Șoarecele și pisica, cercul ține mâinile și îl ajută pe șoricel: ridică brațele pentru el și le coboară în fața pisicii. Stabilim dinainte cât durează urmărirea, de exemplu un minut, apoi alegem alți doi jucători.', s: { obiecte: cu(SOARECE, ['c0', 'c1'], { lumina: true }) } },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: pornim înainte de semnal sau de predare. A doua: alergăm cu privirea în jos și nu vedem colegii. A treia: tăiem culoarul altei echipe.', s: { obiecte: cu(GRESELI, ['x1', 'x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra: ne oprim brusc pe linia de sosire. Corpul are avânt și putem cădea sau lovi pe cineva. Trecem de linie în viteză și încetinim treptat, în câțiva pași.', s: { obiecte: cu(GRESELI, 'x4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai trecut în viteză linia de sosire. Ce faci?', var: ['încetinesc treptat', 'mă opresc brusc', 'mă arunc pe jos'], corect: 'încetinesc treptat', bine: 'Corect! Încetinim în câțiva pași, în linie dreaptă, fără să ne întoarcem brusc spre colegi.', rau: 'Oprirea bruscă ne poate dezechilibra. După linie încetinim treptat, în câțiva pași.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mă înțeapă ceva în coaste când alerg?' },
  { c: 'B', poza: 'arata', t: 'Acela e junghiul. Încetinești, mergi la pas și respiri adânc, cu o expirație lungă. Dacă durerea nu trece sau amețești, te oprești, te așezi și îi spui profesorului.' },
  { c: 'B', q: { text: 'În timpul alergării simți un junghi în coaste. Ce faci?', var: ['încetinesc și respir adânc', 'alerg mai repede', 'nu spun nimic'], corect: 'încetinesc și respir adânc', bine: 'Bravo! Iar dacă durerea nu trece, te oprești și spui profesorului.', rau: 'La junghi încetinim, mergem la pas și respirăm adânc. Dacă nu trece, spunem profesorului.' } },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Organizăm o ștafetă pe terenul școlii, cu patru echipe a câte șase copii. Fiecare copil aleargă până la jalon, la cincisprezece metri, îl ocolește și se întoarce.', s: { obiecte: STAFETA, creta: ['dus 15 m, întors 15 m', '15 + 15 = 30 m de fiecare copil'], cretaY: 340 } },
  { c: 'C', poza: 'gandeste', t: 'Deci un copil aleargă treizeci de metri. Dar câți metri aleargă toată echipa?' },
  { c: 'B', q: { text: 'Șase copii aleargă câte treizeci de metri. Câți metri aleargă echipa?', var: [180, 36, 120], corect: 180, bine: 'Corect! Șase ori treizeci fac o sută optzeci de metri. Toate echipele aleargă aceeași distanță, deci întrecerea e dreaptă.', rau: 'Înmulțim: șase copii ori treizeci de metri fac o sută optzeci de metri.' }, s: { obiecte: STAFETA, creta: ['6 × 30 = ?'], cretaY: 340 } },
  { c: 'B', poza: 'arata', t: 'După ștafetă urmează revenirea după efort. Mergem încet un minut sau două, respirăm adânc și bem apă. Revenirea liniștește inima și respirația.', s: { obiecte: [{ k: 'apa', e: '💧', m: 90, x: 220, y: 160 }, { k: 'mers', e: '🚶', m: 90, x: 404, y: 160 }], creta: ['6 × 30 = 180 m'], cretaY: 320 } },
  { c: 'B', poza: 'bucuros', t: 'Acasă poți exersa, pe loc, mersul cu brațul opus piciorului și respirația liniștită. Alergăm doar afară, în locuri sigure, departe de stradă, cu un adult de față.' },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum mergem, cum alergăm și cum jucăm corect ștafeta.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Mers și alergare în joc', randuri: ['Spatele drept, privirea înainte, brațul opus piciorului', 'Alergarea are faza de zbor, mersul nu', 'Start: Pe locuri, Atenție, Start; nu pornim înainte', 'La ștafetă pornim după predare, din mână în mână', 'După sosire încetinim treptat, apoi revenim după efort'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mergem cu spatele drept și cu brațul opus piciorului. Alergarea are faza de zbor. La ștafetă pornim doar după predare, iar după sosire încetinim treptat. Ne încălzim înainte și revenim după efort.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Înainte de jocurile cu alergare facem...', null, 'încălzirea', ['un pui de somn', 'temele']),
    b('La mers, când pășește piciorul drept, vine în față brațul...', null, 'stâng', ['drept'], 'Brațul care vine în față este cel opus piciorului.'),
    b('La ștafetă, următorul alergător pornește...', null, 'după predare', ['când vrea', 'înainte de start']),
    // mediu
    e('Clipa în care ambele picioare sunt în aer se numește...', null, 'faza de zbor', ['faza de mers', 'pauza'], 'La alergare există o clipă cu ambele picioare în aer: faza de zbor. Mersul nu o are.'),
    e('Cine pleacă înainte de comanda Start face...', null, 'start greșit', ['start bun', 'o ștafetă'], 'Pornim doar la comanda Start. Cine pleacă înainte face start greșit, iar startul se repetă.'),
    e('La ștafeta în suveică, alergătorul predă colegului...', null, 'din grupa de vizavi', ['din spatele lui', 'de pe bancă'], 'La suveică, grupele stau față în față, iar alergătorul predă colegului din grupa de vizavi.'),
    // de gândire
    e('Ai trecut în viteză de linia de sosire. Ce faci?', null, 'încetinesc treptat', ['mă opresc brusc', 'mă întorc brusc'], 'După sosire încetinim treptat, în câțiva pași, ca să nu cădem și să nu lovim pe nimeni.'),
    e('Fiecare copil aleargă 20 m dus și 20 m întors. Echipa are 5 copii. Câți metri aleargă echipa?', 'Fiecare copil aleargă douăzeci de metri dus și douăzeci de metri întors. Echipa are cinci copii. Câți metri aleargă echipa?', 200, [100, 40], 'Un copil aleargă douăzeci plus douăzeci, adică patruzeci de metri. Cinci copii ori patruzeci de metri fac două sute de metri.'),
  ];
}
