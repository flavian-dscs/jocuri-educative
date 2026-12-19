// Limba și literatura română, clasa a III-a: „Mai spune o dată!” – de ce nu înțelegem un mesaj (zgomot, prea
// repede, prea încet, un cuvânt necunoscut, o informație lipsă) și ce facem: nu ne prefacem că am înțeles, cerem
// politicos să se repete, mai rar sau mai tare, întrebăm ce înseamnă un cuvânt, întrebăm exact partea care lipsește,
// verificăm repetând cu vorbele noastre. Când nu suntem înțeleși: repetăm calm, explicăm altfel, cu un exemplu.
// Ascultarea atentă. Continuă cl2-cerem-informatii (cererea de lămuriri). Profesor: Bipo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-nu-am-inteles', titlu: 'Mai spune o dată! Când nu înțelegem un mesaj', icon: '👂', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-nu-am-inteles'] };
export const CAPITOLE = ['Pornim', 'De ce nu înțelegem', 'Ce putem face', 'Când vorbim noi', 'Regula'];

const MOTIVE = rand([['zg', '🔊', 'zgomot'], ['rp', '🐇', 'prea repede'], ['in', '🤫', 'prea încet'], ['cn', '❓', 'cuvânt nou'], ['ml', '🧩', 'lipsește ceva']], 170, { m: 70 });
const CERERI = [
  { k: 'c1', w: 'Poți să repeți, te rog?', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 70 },
  { k: 'c2', w: 'Puteți repeta, vă rog?', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 140 },
  { k: 'c3', w: 'Poți să vorbești puțin mai rar?', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 230 },
  { k: 'c4', w: 'Poți să vorbești puțin mai tare?', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 300 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Ți s-a întâmplat să nu înțelegi ce ți-a spus cineva? Tuturor ni se întâmplă! Azi învățăm ce facem atunci, ca să aflăm totuși mesajul.', s: { obiecte: [{ k: 'ur', e: '👂', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Mie mi se întâmplă în pauză, când e gălăgie.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Zgomotul e un motiv. Alteori, cel care vorbește spune prea repede sau prea încet. Sau folosește un cuvânt pe care nu îl cunoaștem. Sau mesajul e incomplet: lipsește o informație importantă.', s: { obiecte: MOTIVE } },
  { c: 'B', q: { text: 'Colegul îți spune: Ne întâlnim mâine la poarta școlii. Ce informație lipsește?', rostit: null, var: ['ora', 'locul', 'ziua'], corect: 'ora', bine: 'Bravo! Știi ziua și locul, dar nu știi la ce oră.', rau: 'Mâine este ziua, la poarta școlii este locul. Lipsește ora.' }, s: { obiecte: cu(MOTIVE, 'ml', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul lucru: nu ne prefacem că am înțeles. E nevoie de curaj ca să spui că n-ai înțeles, și e foarte bine să o faci. Apoi cerem politicos: Poți să repeți, te rog? Sau, unui adult: Puteți repeta, vă rog?', s: { obiecte: cu(CERERI, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă cineva vorbește prea repede sau prea încet, îi spunem exact asta: Poți să vorbești puțin mai rar? Poți să vorbești puțin mai tare, te rog?', s: { obiecte: cu(CERERI, ['c3', 'c4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Prietenul îți povestește ceva foarte repede. Ce îi spui?', rostit: null, var: ['Poți să vorbești mai rar?', 'Ce?', 'Taci puțin!'], corect: 'Poți să vorbești mai rar?', bine: 'Corect! Îi spui politicos ce te-ar ajuta să înțelegi.', rau: 'Ce? nu îl ajută să știe ce să schimbe. Îi cerem politicos: Poți să vorbești mai rar?' } },
  { c: 'B', poza: 'arata', t: 'Când nu cunoaștem un cuvânt, întrebăm chiar despre el: Ce înseamnă cuvântul clepsidră? Doamna ne explică: este un ceas vechi, cu nisip, care măsoară timpul.', s: { obiecte: [{ k: 'clp', e: '⏳', x: 312, y: 150, m: 130 }, { k: 'clpw', w: 'clepsidră', box: true, bg: '#fde68a', m: 30, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Iar când lipsește o informație, nu întrebăm doar: Ce? Întrebăm exact partea care lipsește: La ce oră ne întâlnim? Așa celălalt știe ce să repete.' },
  { c: 'B', q: { text: 'Ai auzit: Excursia este joi, la ora… și a sunat clopoțelul. Ce întrebi?', rostit: 'Ai auzit: excursia este joi, la ora, și a sunat clopoțelul. Ce întrebi?', var: ['La ce oră e excursia?', 'Ce?', 'Care excursie?'], corect: 'La ce oră e excursia?', bine: 'Bravo! Întrebi exact ce lipsește.', rau: 'Știm că excursia e joi. Lipsește ora, deci întrebăm: La ce oră e excursia?' }, s: { obiecte: [{ k: 'cl', e: '🔔', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Ca să fim siguri că am înțeles, putem repeta mesajul cu vorbele noastre: Deci ne întâlnim joi, la ora opt, la poarta școlii. Am înțeles bine? Celălalt confirmă sau ne corectează.', s: { obiecte: [{ k: 'ver', w: 'Am înțeles bine?', box: true, bg: '#bbf7d0', m: 30, x: 312, y: 170 }] } },
  { c: 'C', poza: 'bucuros', t: 'Așa nu mai greșesc ora excursiei!' },
  { c: 'B', q: { text: 'Cum verifici că ai înțeles bine un mesaj?', rostit: null, var: ['îl repet cu vorbele mele', 'dau din cap', 'plec repede'], corect: 'îl repet cu vorbele mele', bine: 'Corect! Dacă am greșit ceva, celălalt ne corectează imediat.', rau: 'Repetăm mesajul cu vorbele noastre și întrebăm: Am înțeles bine?' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori noi vorbim și ceilalți nu ne înțeleg. Atunci nu ne supărăm. Repetăm calm, mai rar, sau spunem altfel: cu alte cuvinte ori cu un exemplu.', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'De exemplu, dacă un copil mai mic nu înțelege cuvântul anotimp, îi explicăm: anotimpul este o parte a anului, cum sunt vara sau iarna.', s: { obiecte: rand([['pr', '🌸', 'primăvara'], ['va', '☀️', 'vara'], ['to', '🍂', 'toamna'], ['ia', '❄️', 'iarna']], 170, { m: 80 }) } },
  { c: 'B', q: { text: 'Colegul nu înțelege ce îi spui. Ce faci?', rostit: null, var: ['explic altfel, calm', 'mă supăr', 'plec'], corect: 'explic altfel, calm', bine: 'Bravo! Cu alte cuvinte sau cu un exemplu, mesajul ajunge mai ușor.', rau: 'Nu ne supărăm. Explicăm calm, altfel, poate cu un exemplu.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Și, ca să înțelegem din prima, ascultăm atent: privim persoana care vorbește, nu o întrerupem și punem întrebarea după ce a terminat de vorbit.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce facem când nu înțelegem un mesaj.', s: { obiecte: [], card: { titlu: '⭐ Mai spune o dată!', randuri: ['Nu ne prefacem că am înțeles: cerem politicos să se repete.', 'Cerem să se vorbească mai rar sau mai tare.', 'Întrebăm exact ce lipsește sau ce înseamnă un cuvânt.', 'Repetăm cu vorbele noastre: Am înțeles bine?'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Cerem politicos să se repete și întrebăm exact ce nu am înțeles.' });
  return [
    e('Nu ai auzit ce a spus doamna învățătoare. Ce spui?', null, 'Puteți repeta, vă rog?', ['Ce?', 'Nu contează.']),
    e('Nu știi ce înseamnă un cuvânt. Ce faci?', null, 'întreb ce înseamnă', ['mă prefac că știu', 'îl sar']),
    e('Ai auzit: Ne vedem mâine la ora cinci… Ce lipsește?', 'Ai auzit: ne vedem mâine la ora cinci. Ce informație lipsește?', 'locul', ['ora', 'nimic']),
    e('Cum verifici că ai înțeles?', null, 'Am înțeles bine?', ['Gata!', 'Mai târziu.']),
    e('Cineva nu te înțelege. Ce faci?', null, 'explic cu un exemplu', ['strig mai tare', 'renunț']),
    e('Când punem o întrebare celui care vorbește?', null, 'după ce termină', ['în mijlocul frazei', 'niciodată']),
  ];
}
