// Opțional „Comunicare relațională”, clasa a IV-a: Elaborarea proiectului (aliați, resurse, limite, constrângeri);
// prezentarea proiectului (activ-activ, activ-pasiv, pasiv-pasiv, pasiv-activ). Profesor: Inimi.
// Programa nu detaliază cele patru tipuri de prezentare; aici: primul cuvânt = cel care prezintă, al doilea = publicul.
import { coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-comunicare-proiectul-nostru', titlu: 'Proiectul nostru: aliați, resurse, limite și prezentare', icon: '🛠️', clasa: 4, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-comunicare-relationala-proiectul-nostru'] };
export const CAPITOLE = ['Pornim', 'Aliați și resurse', 'Limite și constrângeri', 'Prezentarea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PATRU = [
  et('aliati', '🤝 ALIAȚI: cine ne ajută?', 170, 90, '#bbf7d0', 21),
  et('resurse', '🧰 RESURSE: ce avem?', 454, 90, '#bfdbfe', 21),
  et('limite', '🚧 LIMITE: ce nu putem?', 170, 220, '#fecdd3', 21),
  et('constr', '📏 CONSTRÂNGERI: reguli', 454, 220, '#fde68a', 20),
];
const ALIATI = [{ k: 'inv', e: '👩‍🏫', l: 'învățătoarea', x: 110, y: 150, m: 80 }, { k: 'bib', e: '📚', l: 'bibliotecara', x: 250, y: 150, m: 80 }, { k: 'par', e: '👪', l: 'părinții', x: 390, y: 150, m: 80 }, { k: 'col', e: '🧒', l: 'alte clase', x: 530, y: 150, m: 80 }];
const RESURSE = [{ k: 'carti', e: '📚', l: 'cărți donate', x: 110, y: 150, m: 80 }, { k: 'raft', e: '🗄️', l: 'un raft vechi', x: 250, y: 150, m: 80 }, { k: 'hartie', e: '🏷️', l: 'etichete', x: 390, y: 150, m: 80 }, { k: 'timp', e: '⏰', l: 'timpul nostru', x: 530, y: 150, m: 80 }];
const PREZ = [
  et('aa', '🔥 activ-activ: toți participă', 312, 45, '#bbf7d0', 22),
  et('ap', '🎤 activ-pasiv: publicul doar ascultă', 312, 112, '#fde68a', 22),
  et('pa', '🔍 pasiv-activ: publicul descoperă', 312, 179, '#bfdbfe', 22),
  et('pp', '😴 pasiv-pasiv: de evitat', 312, 246, '#fecdd3', 22),
  et('leg', 'primul: cine prezintă · al doilea: publicul', 312, 315, '#ffffff', 17),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi construim un proiect împreună. Un proiect este un plan prin care transformăm o idee în faptă.' },
  { c: 'C', poza: 'bucuros', t: 'Clasa noastră vrea să facă un colț de schimb de cărți pe holul școlii!' },
  { c: 'B', poza: 'arata', t: 'Minunată idee! Ca să elaborăm proiectul, ne punem patru întrebări. Cine ne ajută? Ce avem? Ce nu putem face? Ce reguli trebuie să respectăm?', s: { obiecte: PATRU } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Aliații sunt oamenii care ne sprijină: doamna învățătoare, bibliotecara, părinții, colegii din alte clase. Un aliat crede în proiect și ne ajută.', s: { obiecte: ALIATI } },
  { c: 'B', poza: 'arata', t: 'Resursele sunt ce avem la îndemână: cărți donate, un raft vechi, hârtie pentru etichete, timpul nostru și ideile fiecăruia.', s: { obiecte: RESURSE } },
  { c: 'B', q: { text: 'Bibliotecara se oferă să vă ajute să sortați cărțile. Ce este ea pentru proiect?', var: ['un aliat', 'o resursă', 'o constrângere'], corect: 'un aliat', bine: 'Corect! Oamenii care ne sprijină sunt aliați.', rau: 'Bibliotecara este un om care ne ajută. Ea este un aliat.' }, s: { obiecte: PATRU } },
  { c: 'B', q: { text: 'Raftul vechi primit de la școală este...', var: ['o resursă', 'un aliat', 'o limită'], corect: 'o resursă', bine: 'Bravo! Lucrurile pe care le avem sunt resurse.', rau: 'Raftul nu este un om, ci un lucru pe care îl avem. Este o resursă.' }, s: { obiecte: PATRU } },
  { c: 'C', poza: 'bucuros', t: 'Avem mulți aliați! Și fiecare vine cu ceva.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Limitele sunt lucrurile pe care nu le putem face. Nu putem cumpăra rafturi noi și nu putem rămâne singuri pe hol după ore, fără un adult.', s: { obiecte: cu(PATRU, 'limite', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Constrângerile sunt regulile și condițiile de care ținem cont. Proiectul trebuie gata până la sfârșitul lunii, conducerea școlii trebuie să fie de acord, iar holul trebuie să rămână liber pentru trecere.', s: { obiecte: cu(PATRU, 'constr', { lumina: true }) } },
  { c: 'B', q: { text: 'Proiectul trebuie terminat până la sfârșitul lunii. Ce este aceasta?', var: ['o constrângere', 'un aliat', 'o resursă'], corect: 'o constrângere', bine: 'Perfect! Termenul este o condiție de care trebuie să ținem cont.', rau: 'Termenul nu ne ajută și nu e un lucru pe care îl avem. Este o condiție: o constrângere.' }, s: { obiecte: PATRU } },
  { c: 'B', poza: 'arata', t: 'Când știm de la început limitele și constrângerile, nu avem surprize neplăcute. Le punem în plan și împărțim sarcinile: cine ce face și până când.', s: { obiecte: coloanaCuv([['s1', '🧒 Cine?'], ['s2', '📝 Ce face?'], ['s3', '📅 Până când?']], 90, { m: 26, bg: '#fde68a' }, 85) } },
  { c: 'C', poza: 'gandeste', t: 'Eu fac etichetele, Ana scrie anunțul, iar Radu numără cărțile până vineri.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'La final, prezentăm proiectul. Contează cine e activ: cei care prezintă și publicul. Așa apar patru feluri de prezentare. Primul cuvânt e despre cei care prezintă, al doilea despre public.', s: { obiecte: PREZ } },
  { c: 'B', poza: 'arata', t: 'Activ-activ: cei care prezintă vorbesc cu entuziasm, iar publicul participă: răspunde la întrebări, încearcă, propune. Toată lumea e implicată.', s: { obiecte: cu(PREZ, 'aa', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Activ-pasiv: cei care prezintă vorbesc mult, iar publicul doar ascultă. Pasiv-activ: cei care prezintă lasă publicul să descopere singur, de exemplu să răsfoiască cărțile de pe raft.', s: { obiecte: cu(PREZ, ['ap', 'pa'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pasiv-pasiv: cel care prezintă citește încet de pe foaie, fără să ridice privirea, iar publicul se plictisește. Pe acesta îl evităm!', s: { obiecte: cu(PREZ, 'pp', { lumina: true }) } },
  { c: 'B', q: { text: 'Prezentați proiectul cu entuziasm și le cereți colegilor să aleagă o carte de pe raft și să spună ce i-a atras. Ce fel de prezentare este?', var: ['activ-activ', 'pasiv-pasiv', 'activ-pasiv'], corect: 'activ-activ', bine: 'Minunat! Și voi, și publicul sunteți activi.', rau: 'Voi vorbiți cu entuziasm, iar colegii participă. Amândouă părțile sunt active: activ-activ.' }, s: { obiecte: PREZ } },
  { c: 'B', q: { text: 'Care fel de prezentare îl evităm?', var: ['pasiv-pasiv', 'activ-activ', 'pasiv-activ'], corect: 'pasiv-pasiv', bine: 'Corect! Când nimeni nu e implicat, proiectul nu ajunge la public.', rau: 'Evităm prezentarea în care nici cel care prezintă, nici publicul nu sunt implicați: pasiv-pasiv.' }, s: { obiecte: PREZ } },
  { c: 'B', poza: 'arata', t: 'Câteva sfaturi pentru prezentare: privește publicul, vorbește tare și clar, arată imagini sau obiecte și lasă timp pentru întrebări.', s: { obiecte: coloanaCuv([['t1', '👀 privesc publicul'], ['t2', '🔊 vorbesc tare și clar'], ['t3', '🖼️ arăt imagini, obiecte'], ['t4', '❓ las timp pentru întrebări']], 60, { m: 24, bg: '#bbf7d0' }, 72) } },
  { c: 'B', poza: 'arata', t: 'Activitate: alegeți în familie un mic proiect pentru casă, de exemplu un colț cu plante sau o seară de jocuri. Scrieți aliații, resursele, limitele și constrângerile. Apoi prezentați-l, activ-activ!', s: { obiecte: PATRU } },
  { c: 'C', poza: 'bucuros', t: 'Facem o grădină pe pervaz! Aliat: bunica. Resurse: ghivece vechi și semințe.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum construim și cum prezentăm un proiect.', s: { obiecte: [], card: { titlu: '⭐ Proiectul nostru', randuri: ['🤝 Aliați: cine ne ajută', '🧰 Resurse: ce avem', '🚧 Limite și constrângeri: ce nu putem și ce reguli respectăm', '🔥 Prezentăm activ-activ: și publicul participă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Aliații ne ajută, resursele sunt ce avem, limitele sunt ce nu putem, constrângerile sunt regulile. Prezentăm activ-activ.' });
  return [
    e('Un proiect transformă o idee în...', 'faptă', ['vis', 'ceartă']),
    e('Părinții care ne ajută sunt...', 'aliați', ['resurse', 'limite']),
    e('Hârtia și cărțile donate sunt...', 'resurse', ['aliați', 'constrângeri']),
    e('Nu putem cumpăra rafturi noi. Ce este aceasta?', 'o limită', ['o resursă', 'un aliat']),
    e('Holul trebuie să rămână liber. Ce este aceasta?', 'o constrângere', ['o resursă', 'un aliat']),
    e('Publicul doar ascultă. Prezentarea este...', 'activ-pasiv', ['activ-activ', 'pasiv-activ']),
    e('Publicul descoperă singur, la standuri. Prezentarea este...', 'pasiv-activ', ['pasiv-pasiv', 'activ-pasiv']),
    e('Cea mai bună prezentare este...', 'activ-activ', ['pasiv-pasiv', 'fără public']),
    e('Când prezint, eu...', 'privesc publicul', ['citesc fără să ridic privirea', 'vorbesc foarte încet']),
  ];
}
