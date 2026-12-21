// Istorie, clasa a IV-a: Mihai Viteazul. Domn al Țării Românești din 1593; Călugăreni (1595), unde a mers chiar el în
// fruntea oștenilor; intrarea în Alba Iulia (1599) și Moldova (1600): prima unire a celor trei țări românești, titlul „domn
// al Țării Românești, al Ardealului și a toată Țara Moldovei”, sigiliul cu trei steme; unirea a durat puțin, dar a rămas
// un exemplu (Marea Unire, 1918); Nicolae Bălcescu, statuia din București. Fără descrieri de lupte. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-mihai-viteazul', titlu: 'Mihai Viteazul', icon: '⚔️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-mihai-viteazul'] };
export const CAPITOLE = ['Pornim', 'Domn al Țării Românești', 'Prima unire', 'Amintirea lui Mihai', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '⚔️', 'Mihai Viteazul', 312, 130, 120), et('s2', 'viteaz = curajos', 312, 290, '#fde68a', 24)];
const DOMN = [ob('d1', '👑', 'domn din 1593', 170, 130, 90), ob('d2', '🏞️', 'Țara Românească', 460, 130, 90), et('d3', 'Mihai Viteazul, domn al Țării Românești', 312, 290, '#fde68a', 19)];
const CALUGARENI = [ob('c1', '🌉', 'podul de la Călugăreni', 170, 130, 90), ob('c2', '💪', 'Mihai, în fruntea oștenilor', 460, 130, 90), et('c3', 'Călugăreni, 1595: țara apărată cu mult curaj', 312, 290, '#fde68a', 18)];
const TARI = (lum = []) => [
  et('t1', 'Transilvania (Ardealul)', 250, 70, '#fde68a', 20), et('t2', 'Moldova', 500, 110, '#bbf7d0', 20), et('t3', 'Țara Românească', 300, 180, '#bfdbfe', 20),
].map((o) => (lum.includes(o.k) ? { ...o, lumina: true } : o));
const ANI = [et('a1', '1593: domn al Țării Românești', 312, 260, '#fffbea', 17), et('a2', '1599: intră în Alba Iulia', 312, 295, '#fffbea', 17), et('a3', '1600: și Moldova', 312, 330, '#fffbea', 17)];
const SIGILIU = [ob('g1', '🦅', 'Țara Românească', 112, 130, 80), ob('g2', '🐂', 'Moldova', 312, 130, 80), ob('g3', '🏰', 'Transilvania', 512, 130, 80), et('g4', 'sigiliul lui Mihai: trei steme într-unul', 312, 290, '#fde68a', 20)];
const TITLU = [et('ti', '„domn al Țării Românești, al Ardealului', 312, 120, '#fffbea', 19), et('ti2', 'și a toată Țara Moldovei”', 312, 170, '#fffbea', 19), et('ti3', '1600: prima unire a celor trei țări', 312, 270, '#bbf7d0', 21)];
const AMINTIRE = [ob('m1', '📖', 'Nicolae Bălcescu, o carte despre Mihai', 170, 130, 90), ob('m2', '🗽', 'statuia din București', 460, 130, 90), et('m3', 'un exemplu pentru Marea Unire din 1918', 312, 290, '#bbf7d0', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi îl cunoaștem pe un domn al cărui nume spune totul: Mihai Viteazul. Viteaz înseamnă curajos.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut statuia lui în București, călare pe un cal! Ce a făcut el atât de important?' },
  { c: 'B', poza: 'arata', t: 'Mihai a fost primul domn care a unit cele trei țări locuite de români: Țara Românească, Transilvania și Moldova. Să vedem cum s-a întâmplat.', s: { obiecte: TARI() } },

  // Domn al Țării Românești
  { cap: 1, c: 'B', poza: 'arata', t: 'Mihai a devenit domn al Țării Românești în anul o mie cinci sute nouăzeci și trei. Pe atunci, țara trebuia să plătească Imperiului Otoman sume tot mai mari de bani. Mihai a hotărât să-și elibereze țara.', s: { obiecte: DOMN } },
  { c: 'B', poza: 'arata', t: 'În o mie cinci sute nouăzeci și cinci, o oaste otomană foarte mare a intrat în țară. La Călugăreni, lângă un pod îngust, Mihai a pornit chiar el în fruntea oștenilor și i-a îmbărbătat. Țara a fost apărată cu mult curaj.', s: { obiecte: CALUGARENI } },
  { c: 'B', q: { text: 'Ce înseamnă cuvântul „viteaz”?', var: ['curajos', 'bătrân', 'bogat'], corect: 'curajos', bine: 'Corect! Mihai a fost numit Viteazul pentru curajul lui.', rau: 'Viteaz înseamnă curajos. Mihai a primit acest nume pentru curajul lui.' }, s: { obiecte: START } },
  { c: 'B', q: { text: 'Unde a pornit Mihai chiar el în fruntea oștenilor, în 1595?', rostit: 'Unde a pornit Mihai chiar el în fruntea oștenilor, în o mie cinci sute nouăzeci și cinci?', var: ['la Călugăreni', 'la Vaslui', 'la Rovine'], corect: 'la Călugăreni', bine: 'Bravo! La Călugăreni, Mihai a fost în fruntea oștenilor lui.', rau: 'Vasluiul e legat de Ștefan cel Mare, iar Rovine de Mircea cel Bătrân. Mihai a fost la Călugăreni.' }, s: { obiecte: CALUGARENI } },

  // Prima unire
  { cap: 2, c: 'B', poza: 'arata', t: 'Mihai visa ca românii din cele trei țări să fie împreună. În o mie cinci sute nouăzeci și nouă, a trecut munții și a intrat în Alba Iulia, cetatea de scaun a Transilvaniei.', s: { obiecte: [...TARI(['t1']), ...ANI.slice(0, 2)] } },
  { c: 'B', poza: 'arata', t: 'În anul o mie șase sute a ajuns și în Moldova. Pentru prima dată, cele trei țări aveau același conducător. Mihai se numea domn al Țării Românești, al Ardealului și a toată Țara Moldovei. Ardeal este un alt nume pentru Transilvania.', s: { obiecte: [...TARI(['t1', 't2', 't3']), ...ANI] } },
  { c: 'B', poza: 'arata', t: 'Mihai și-a făcut și un sigiliu nou, cu care întărea documentele. Pe el erau stemele celor trei țări, împreună: acvila, capul de bour și stema Transilvaniei.', s: { obiecte: SIGILIU } },
  { c: 'B', q: { text: 'În ce an a unit Mihai Viteazul cele trei țări?', rostit: 'În ce an a unit Mihai Viteazul cele trei țări?', var: [1600, 1859, 1918], corect: 1600, bine: 'Corect! În o mie șase sute, Mihai a fost domn al celor trei țări.', rau: 'O mie opt sute cincizeci și nouă e Unirea Principatelor, iar o mie nouă sute optsprezece e Marea Unire. Mihai a unit cele trei țări în o mie șase sute.' }, s: { obiecte: TITLU } },
  { c: 'B', q: { text: 'Ce alt nume are Transilvania?', var: ['Ardeal', 'Dobrogea', 'Oltenia'], corect: 'Ardeal', bine: 'Bravo! Transilvania se mai numește și Ardeal.', rau: 'Dobrogea și Oltenia sunt alte ținuturi. Transilvania se mai numește Ardeal.' }, s: { obiecte: TARI(['t1']) } },

  // Amintirea lui Mihai
  { cap: 3, c: 'B', poza: 'arata', t: 'Unirea lui Mihai nu a durat mult. Cei care conduceau țările vecine nu voiau o țară românească mare și puternică, iar cele trei țări s-au despărțit din nou.', s: { obiecte: TARI() } },
  { c: 'C', poza: 'gandeste', t: 'Atunci a fost totul degeaba?' },
  { c: 'B', poza: 'arata', t: 'Deloc! Fapta lui a rămas ca un vis și un exemplu pentru români. Peste mai bine de două sute de ani, istoricul Nicolae Bălcescu a scris o carte despre el. Iar la Marea Unire, din o mie nouă sute optsprezece, oamenii își aminteau de Mihai.', s: { obiecte: AMINTIRE } },
  { c: 'B', q: { text: 'De ce este important Mihai Viteazul pentru români?', var: ['a unit primul cele trei țări', 'a întemeiat Moldova', 'a construit Castelul Peleș'], corect: 'a unit primul cele trei țări', bine: 'Corect! A fost primul care a unit Țara Românească, Transilvania și Moldova.', rau: 'Moldova a fost întemeiată mai demult, iar Peleșul l-a construit regele Carol I. Mihai a unit primul cele trei țări.' }, s: { obiecte: TITLU } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Mihai Viteazul.', s: { obiecte: [], card: { titlu: '⭐ Mihai Viteazul', randuri: ['Domn al Țării Românești din 1593.', 'Călugăreni, 1595: în fruntea oștenilor, cu mult curaj.', '1599 – 1600: prima unire a Țării Românești, Transilvaniei și Moldovei.', 'Unirea a durat puțin, dar a rămas un exemplu pentru români.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mihai Viteazul a unit primul cele trei țări, în o mie șase sute.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce țară a condus întâi Mihai Viteazul?', null, 'Țara Românească', ['Moldova', 'Transilvania'], 'Mihai a devenit domn al Țării Românești în o mie cinci sute nouăzeci și trei.'),
    e('În ce oraș a intrat Mihai în Transilvania, în 1599?', 'În ce oraș a intrat Mihai în Transilvania, în o mie cinci sute nouăzeci și nouă?', 'Alba Iulia', ['Suceava', 'Constanța'], 'Alba Iulia era cetatea de scaun a Transilvaniei.'),
    e('Câte țări a unit Mihai Viteazul?', null, 3, [2, 5], 'Țara Românească, Transilvania și Moldova.'),
    e('Ce era pe sigiliul lui Mihai?', null, 'stemele celor trei țări', ['un vapor', 'o hartă a lumii'], 'Sigiliul avea împreună stemele celor trei țări.'),
    e('Cine a scris o carte despre Mihai Viteazul?', null, 'Nicolae Bălcescu', ['Grigore Ureche', 'Anonymus'], 'Istoricul Nicolae Bălcescu a scris despre Mihai.'),
    e('A durat mult unirea lui Mihai?', null, 'nu, a durat puțin', ['da, sute de ani', 'da, până azi'], 'Unirea lui Mihai a durat puțin, dar a rămas un exemplu.'),
  ];
}
