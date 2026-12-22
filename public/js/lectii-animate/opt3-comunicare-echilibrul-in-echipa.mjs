// Opțional „Comunicare relațională”, clasa a III-a: Lucrul în echipă – raporturile echilibrate: dominant/dominat,
// iluzia atotputerniciei infantile, autoritate, autoritarism, putere; poziționarea – responsabilizare, angajament;
// jocuri de strategie de echipă. Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-comunicare-echilibrul-in-echipa', titlu: 'Lucrul în echipă: dominant, dominat sau echilibrat?', icon: '🧩', clasa: 3, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-comunicare-relationala-echilibrul-in-echipa'] };
export const CAPITOLE = ['Pornim', 'Dominant sau dominat', 'Autoritate și autoritarism', 'Echipa echilibrată', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const TREI = [
  { k: 'dom', e: '📢', l: 'dominantul', x: 110, y: 110, m: 90 },
  { k: 'dmt', e: '🤐', l: 'dominatul', x: 312, y: 110, m: 90 },
  { k: 'ech', e: '⚖️', l: 'echilibrat', x: 514, y: 110, m: 90 },
  et('d1', 'decide singur', 110, 250, '#fecdd3', 20),
  et('d2', 'tace și execută', 312, 250, '#e5e7eb', 20),
  et('d3', 'vorbește și ascultă', 514, 250, '#bbf7d0', 20),
];
const AAP = coloanaCuv([['aut', '🧭 AUTORITATE: conduce ascultând'], ['autm', '📣 AUTORITARISM: impune și strigă'], ['put', '🔋 PUTERE: poți face ceva, bine sau rău']], 100, { m: 22, bg: '#bfdbfe' }, 80);
const ROLURI = rand([['r1', '📐', 'arhitectul'], ['r2', '🧱', 'constructorul'], ['r3', '⏱️', 'cronometrorul'], ['r4', '🎤', 'purtătorul de cuvânt']], 150, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Ai lucrat vreodată într-o echipă unde unul hotăra tot, iar ceilalți doar tăceau?', s: { obiecte: [{ k: 'ech', e: '🧑‍🤝‍🧑', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Da, la proiectul cu planetele. Andrei a făcut totul cum a vrut el. Noi doar am colorat.' },
  { c: 'B', poza: 'arata', t: 'Azi vedem cum arată o echipă echilibrată, în care fiecare are un loc și o voce.', s: { obiecte: TREI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când eram foarte mici, credeam că lumea se învârte în jurul nostru și că totul trebuie să fie cum vrem noi. Asta se numește iluzia atotputerniciei.', s: { obiecte: [{ k: 'bebe', e: '👶', x: 312, y: 120, m: 120 }, et('il', '👑 Totul trebuie să fie cum vreau eu!', 312, 280, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'Pe măsură ce creștem, înțelegem că și ceilalți au dorințe, idei și nevoi, la fel de importante ca ale noastre.' },
  { c: 'B', poza: 'arata', t: 'În echipă, cine rămâne cu iluzia atotputerniciei devine dominant: hotărăște singur și nu-i ascultă pe ceilalți.', s: { obiecte: cu(TREI, ['dom', 'd1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cel care tace mereu și face doar ce i se spune, chiar dacă nu e de acord, devine dominat. Ideile lui se pierd.', s: { obiecte: cu(TREI, ['dmt', 'd2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Într-o relație echilibrată, fiecare vorbește și fiecare ascultă. Ideile tuturor sunt puse pe masă.', s: { obiecte: cu(TREI, ['ech', 'd3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg spune: „Facem cum zic eu, voi doar colorați!” Cum se poartă?', rostit: 'Un coleg spune: Facem cum zic eu, voi doar colorați! Cum se poartă?', var: ['dominant', 'dominat', 'echilibrat'], corect: 'dominant', bine: 'Corect! Hotărăște singur și nu ascultă. Se poartă dominant.', rau: 'Cine hotărăște singur și nu-i ascultă pe ceilalți se poartă dominant.' }, s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Ai o idee bună, dar taci ca să nu te cerți. Cum te porți?', var: ['dominat', 'dominant', 'echilibrat'], corect: 'dominat', bine: 'Da. Când taci mereu, ideile tale se pierd. Data viitoare, spune-le!', rau: 'Când tăcem mereu și renunțăm la ideile noastre, ne purtăm dominat.' }, s: { obiecte: TREI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Orice echipă are nevoie de cineva care să coordoneze. Dar contează cum conduce. Să deosebim trei cuvinte.', s: { obiecte: AAP } },
  { c: 'B', poza: 'arata', t: 'Autoritatea înseamnă să conduci ascultând. Căpitanul cu autoritate cere părerea tuturor, explică, ajută. Ceilalți îl urmează de bunăvoie.', s: { obiecte: cu(AAP, 'aut', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Autoritarismul înseamnă să impui: strigi, dai ordine, nu asculți pe nimeni. Ceilalți te urmează din teamă sau deloc.', s: { obiecte: cu(AAP, 'autm', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Puterea înseamnă că poți face sau hotărî ceva. Ea poate fi folosită bine, pentru echipă, sau rău, doar pentru tine. Alegerea e a ta.', s: { obiecte: cu(AAP, 'put', { lumina: true }) } },
  { c: 'B', q: { text: 'Căpitanul strigă: „Tăceți și faceți ce zic!” Ce este asta?', rostit: 'Căpitanul strigă: Tăceți și faceți ce zic! Ce este asta?', var: ['autoritarism', 'autoritate'], corect: 'autoritarism', bine: 'Bravo! A impune strigând este autoritarism.', rau: 'Autoritatea ascultă. Când impui și strigi, e autoritarism.' }, s: { obiecte: AAP } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Într-o echipă echilibrată, fiecare se poziționează: își spune părerea cu respect. Nu tace și nu strigă.', s: { obiecte: coloanaCuv([['p', '🙋 Mă poziționez: îmi spun părerea'], ['r', '🎒 Mă responsabilizez: îmi asum o sarcină'], ['a', '🤝 Mă angajez: mă țin de cuvânt']], 100, { m: 22, bg: '#bbf7d0' }, 80) } },
  { c: 'B', poza: 'arata', t: 'Apoi se responsabilizează: își asumă o sarcină. Și se angajează: se ține de cuvânt până la capăt, chiar și când e greu.' },
  { c: 'C', poza: 'gandeste', t: 'Și cum ne împărțim sarcinile ca să fie corect?' },
  { c: 'B', poza: 'arata', t: 'Dați fiecăruia un rol, iar data viitoare schimbați rolurile. Așa, fiecare încearcă și să conducă, și să urmeze.', s: { obiecte: ROLURI } },
  { c: 'B', q: { text: 'Ai promis că aduci cartoanele pentru proiect. Ce înseamnă angajamentul?', var: ['le aduc, cum am promis', 'uit, nu contează', 'le aduce altcineva'], corect: 'le aduc, cum am promis', bine: 'Perfect! Angajamentul înseamnă să te ții de cuvânt.', rau: 'Angajamentul înseamnă să faci ce ai promis. Echipa se bazează pe tine.' } },
  { c: 'B', poza: 'arata', t: 'Hai să jucăm un joc de strategie: turnul de hârtie! În echipe de câte patru, aveți zece foi și bandă adezivă. Aveți câteva minute să faceți un plan, apoi construiți cel mai înalt turn.', s: { obiecte: [{ k: 'turn', e: '🗼', x: 312, y: 130, m: 130 }, et('reg', '📄 zece foi · planificăm · construim', 312, 290, '#fde68a', 22)] } },
  { c: 'B', poza: 'arata', t: 'Fiecare are un rol: arhitectul desenează planul, constructorul lipește, cronometrorul ține timpul, iar purtătorul de cuvânt prezintă turnul. La a doua rundă, schimbați rolurile!', s: { obiecte: ROLURI } },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau să fiu prima dată arhitect, apoi purtător de cuvânt!' },
  { c: 'B', q: { text: 'După joc, ce întrebare arată o echipă echilibrată?', var: ['Toți și-au putut spune ideile?', 'Cine a strigat mai tare?', 'Cine a făcut totul singur?'], corect: 'Toți și-au putut spune ideile?', bine: 'Minunat! O echipă echilibrată are grijă ca toți să fie ascultați.', rau: 'Într-o echipă echilibrată contează ca fiecare să-și poată spune ideile.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: o echipă bună nu are stăpâni și servitori, ci colegi care vorbesc și ascultă.', s: { obiecte: [], card: { titlu: '⭐ Echipa echilibrată', randuri: ['⚖️ Nici dominant, nici dominat: echilibrat', '🧭 Autoritate da, autoritarism nu', '🙋 Îmi spun părerea și îi ascult pe ceilalți', '🤝 Îmi asum o sarcină și mă țin de cuvânt'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În echipa echilibrată fiecare vorbește și ascultă. Autoritatea ascultă, autoritarismul impune. Ne asumăm sarcini și ne ținem de cuvânt.' });
  return [
    e('Cine hotărăște singur și nu ascultă se poartă...', 'dominant', ['echilibrat', 'dominat']),
    e('Cine tace mereu și renunță la idei se poartă...', 'dominat', ['dominant', 'echilibrat']),
    e('Iluzia atotputerniciei este să crezi că...', 'totul trebuie să fie cum vrei tu', ['toți au dreptate', 'nu știi nimic']),
    e('Autoritatea înseamnă să conduci...', 'ascultând', ['strigând', 'amenințând']),
    e('A impune strigând se numește...', 'autoritarism', ['autoritate', 'angajament']),
    e('Puterea poate fi folosită...', 'bine sau rău', ['doar bine', 'doar rău']),
    e('A te ține de cuvânt se numește...', 'angajament', ['autoritarism', 'iluzie']),
    e('De ce schimbăm rolurile în echipă?', 'ca fiecare să încerce tot', ['ca să ne certăm', 'ca să conducă unul mereu']),
    e('Într-o echipă echilibrată...', 'fiecare vorbește și ascultă', ['vorbește doar unul', 'nu vorbește nimeni']),
  ];
}
