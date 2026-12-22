// Opțional „Comunicare relațională”, clasa a III-a: Relațiile de subordonare/coordonare – autoritate versus putere,
// dominant/dominat; diferențierea între relațiile colegiale și relațiile amicale. Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-comunicare-coleg-sau-prieten', titlu: 'Coleg sau prieten? Autoritate și putere', icon: '🤝', clasa: 3, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-comunicare-relationala-coleg-sau-prieten'] };
export const CAPITOLE = ['Pornim', 'Coleg sau prieten', 'Sus-jos sau alături', 'Autoritate sau putere', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const CP = [
  { k: 'coleg', e: '🧑‍🤝‍🧑', l: 'COLEGUL', x: 170, y: 90, m: 80 },
  { k: 'prieten', e: '💞', l: 'PRIETENUL', x: 454, y: 90, m: 80 },
  et('c1', 'învățăm în aceeași clasă', 170, 200, '#bfdbfe', 19),
  et('c2', 'ne respectăm, colaborăm', 170, 260, '#bfdbfe', 19),
  et('p1', 'ne alegem unul pe altul', 454, 200, '#fecdd3', 19),
  et('p2', 'avem încredere, ne sprijinim', 454, 260, '#fecdd3', 19),
];
const RELATII = [
  et('sub', '⬆️⬇️ SUBORDONARE: unul conduce', 312, 70, '#fde68a', 22),
  et('sub2', 'elev – învățătoare, copil – părinte, jucător – antrenor', 312, 130, '#ffffff', 18),
  et('coord', '⬅️➡️ COORDONARE: suntem alături', 312, 220, '#bbf7d0', 22),
  et('coord2', 'colegi, frați, prieteni', 312, 280, '#ffffff', 18),
];
const AP = [
  { k: 'aut', e: '🧭', l: 'AUTORITATE', x: 170, y: 100, m: 90 },
  { k: 'put', e: '👊', l: 'DOMINARE', x: 454, y: 100, m: 90 },
  et('a1', 'ajută, ascultă, e respectată', 170, 250, '#bbf7d0', 19),
  et('d1', 'forțează, amenință, sperie', 454, 250, '#fecdd3', 19),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. În fiecare zi ești în multe relații: cu colegii, cu prietenii, cu învățătoarea, cu părinții. Azi le punem puțină ordine.', s: { obiecte: rand([['r1', '🧑‍🤝‍🧑', 'colegi'], ['r2', '💞', 'prieteni'], ['r3', '👩‍🏫', 'învățătoarea'], ['r4', '👨‍👩‍👧', 'familia']], 150, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Toți colegii mei sunt și prietenii mei, nu?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu neapărat! Un coleg este cineva cu care înveți în aceeași clasă. Nu l-ai ales tu, dar lucrați împreună, vă respectați și vă ajutați.', s: { obiecte: cu(CP, ['coleg', 'c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un prieten este cineva pe care îl alegi și care te alege. Aveți încredere unul în altul, vă plac lucruri asemănătoare și vă sprijiniți la bine și la greu.', s: { obiecte: cu(CP, ['prieten', 'p1', 'p2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'E normal să ai câțiva prieteni și mai mulți colegi. Un coleg poate deveni prieten. Dar pe toți colegii îi respectăm, chiar dacă nu suntem prieteni cu toții.', s: { obiecte: CP } },
  { c: 'C', poza: 'gandeste', t: 'Cu Alex stau în bancă, dar ne plac lucruri diferite. Nu suntem prieteni, dar ne ajutăm mereu.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Și o relație colegială bună este prețioasă. Vă respectați și lucrați bine împreună.' },
  { c: 'B', q: { text: 'Ce îl face pe cineva prietenul tău?', var: ['ne alegem și avem încredere', 'stăm în aceeași clasă', 'avem același ghiozdan'], corect: 'ne alegem și avem încredere', bine: 'Corect! Prietenia se alege și se construiește cu încredere.', rau: 'Să stăm în aceeași clasă ne face colegi. Prietenii se aleg și au încredere unul în altul.' }, s: { obiecte: CP } },
  { c: 'B', q: { text: 'Ce le datorăm tuturor colegilor, chiar dacă nu ne sunt prieteni?', var: ['respect', 'cadouri', 'secrete'], corect: 'respect', bine: 'Bravo! Respectul îl datorăm tuturor.', rau: 'Prietenii îi alegem, dar respectul îl datorăm tuturor colegilor.' }, s: { obiecte: CP } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Relațiile mai pot fi de două feluri. În relațiile de subordonare, unul conduce și are mai multă responsabilitate, iar celălalt îl urmează.', s: { obiecte: cu(RELATII, ['sub', 'sub2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În relațiile de coordonare, suntem alături, la același nivel. Hotărâm împreună și ne împărțim sarcinile.', s: { obiecte: cu(RELATII, ['coord', 'coord2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci acasă, cu mama și tata, sunt într-o relație de subordonare?' },
  { c: 'B', poza: 'arata', t: 'Da. Părinții au grijă de tine și răspund pentru tine. Asta nu înseamnă că nu ești ascultat. Iar cu frații tăi ești într-o relație de coordonare.', s: { obiecte: RELATII } },
  { c: 'B', q: { text: 'Tu și colegul de bancă faceți un proiect. Ce fel de relație este?', var: ['de coordonare', 'de subordonare'], corect: 'de coordonare', bine: 'Bravo! Sunteți alături, la același nivel, și lucrați împreună.', rau: 'Între colegi suntem la același nivel. Asta este o relație de coordonare.' }, s: { obiecte: RELATII } },
  { c: 'B', q: { text: 'Antrenorul îi spune echipei cum să se încălzească. Ce fel de relație este?', var: ['de subordonare', 'de coordonare'], corect: 'de subordonare', bine: 'Perfect! Antrenorul conduce, iar jucătorii îl urmează.', rau: 'Antrenorul are rolul de a conduce. Asta este o relație de subordonare.' }, s: { obiecte: RELATII } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Dar cel care conduce poate să facă orice vrea?' },
  { c: 'B', poza: 'arata', t: 'Nu. Aici e important să deosebim autoritatea de putere. Autoritatea vine din grijă, din ce știi și din respect. Celălalt te urmează de bunăvoie, pentru că îl ajuți.', s: { obiecte: cu(AP, ['aut', 'a1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Puterea folosită ca să domini este altceva. Cineva îl obligă pe altul prin frică, amenințări sau forță. Atunci apare o relație de tip dominant și dominat.', s: { obiecte: cu(AP, ['put', 'd1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dominantul impune mereu ce vrea el. Dominatul tace și face ce i se cere, chiar dacă nu vrea. O astfel de relație nu e sănătoasă pentru niciunul dintre ei.', s: { obiecte: [{ k: 'dom', e: '🧍', l: 'dominant', x: 220, y: 120, m: 120 }, { k: 'dmt', e: '🧎', l: 'dominat', x: 404, y: 170, m: 90 }] } },
  { c: 'B', q: { text: 'Învățătoarea vă explică răbdătoare și vă ascultă întrebările. Ce are ea?', var: ['autoritate', 'dominare', 'frică'], corect: 'autoritate', bine: 'Bravo! Autoritatea ajută, ascultă și este respectată.', rau: 'Când cineva conduce cu grijă și ascultă, are autoritate.' }, s: { obiecte: AP } },
  { c: 'B', q: { text: 'Un copil mai mare îi cere mereu altuia gustarea și îl amenință. Ce este asta?', var: ['dominare', 'autoritate', 'prietenie'], corect: 'dominare', bine: 'Corect! E o relație dominant și dominat. Copilul amenințat are dreptul să ceară ajutorul unui adult.', rau: 'Amenințarea nu este autoritate. Este dominare. Copilul amenințat poate cere ajutorul unui adult.' }, s: { obiecte: AP } },
  { c: 'B', poza: 'arata', t: 'Dacă cineva te amenință sau te forțează, nu e vina ta. Spune-i unui adult de încredere: învățătoarei, părinților. Asta nu e pârâre, este protecție.', s: { obiecte: [et('aj', '🛡️ Spun unui adult de încredere', 312, 150, '#bbf7d0', 28)] } },
  { c: 'C', poza: 'bucuros', t: 'Deci și eu pot avea autoritate, când sunt căpitanul echipei și îi ascult pe toți!' },
  { c: 'B', poza: 'arata', t: 'Exact! Activitate: fă un tabel cu două coloane, colegi și prieteni. Scrie la prieteni de ce îi alegi. Apoi gândește-te: cu ce colegi ai vrea să te cunoști mai bine?', s: { obiecte: [et('t1', '🧑‍🤝‍🧑 Colegi', 170, 120, '#bfdbfe', 26), et('t2', '💞 Prieteni', 454, 120, '#fecdd3', 26)] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: respect pentru toți, prietenie cu cei pe care îi alegi și autoritate, nu dominare.', s: { obiecte: [], card: { titlu: '⭐ Relațiile mele', randuri: ['🧑‍🤝‍🧑 Colegii: îi respect și colaborez', '💞 Prietenii: ne alegem, avem încredere', '🧭 Autoritatea ajută și ascultă', '👊 Dominarea forțează: spun unui adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Colegii îi respectăm, prietenii îi alegem. Autoritatea ajută și ascultă. Dominarea forțează și sperie.' });
  return [
    e('Un coleg este cineva...', 'cu care învăț în aceeași clasă', ['pe care nu-l salut', 'cu care nu vorbesc']),
    e('Un prieten este cineva...', 'pe care îl aleg și în care am încredere', ['pe care îl comand', 'de care mă tem']),
    e('Pe colegii care nu ne sunt prieteni îi...', 'respectăm', ['ignorăm', 'jignim']),
    e('Elev și învățătoare: ce relație e?', 'de subordonare', ['de coordonare']),
    e('Doi frați care strâng jucăriile împreună: ce relație e?', 'de coordonare', ['de subordonare']),
    e('Autoritatea vine din...', 'grijă, cunoaștere și respect', ['frică', 'amenințări']),
    e('Cine amenință ca să obțină ceva este...', 'dominant', ['un bun căpitan', 'un prieten']),
    e('Dacă cineva te amenință, ce faci?', 'spun unui adult de încredere', ['tac mereu', 'amenințăm și noi']),
    e('Un bun căpitan de echipă...', 'îi ascultă pe toți', ['strigă la toți', 'decide singur mereu']),
  ];
}
