// Științe ale naturii, clasa a IV-a: Influența omului asupra mediului de viață – dispariția speciilor. Specia; specie pe
// cale de dispariție și specie dispărută (pasărea dodo); cauzele legate de om: vânătoarea excesivă, pescuitul excesiv
// (sturionii din Dunăre) și distrugerea habitatului; povești cu final fericit: zimbrul readus în Carpați, capra neagră
// ocrotită, pescuitul sturionilor interzis; ce putem face noi. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-disparitia-speciilor', titlu: 'Dispariția speciilor: vânătoarea și pescuitul excesiv', icon: '🦬', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-disparitia-speciilor'] };
export const CAPITOLE = ['Pornim', 'Ce înseamnă să dispară', 'De ce dispar', 'Povești cu final fericit', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('z0', '🦬', 'zimbrul', 200, 150, 120), ob('m0', '⛰️', 'Carpații', 430, 150, 110)];
const SPECII = [
  ob('s1', '🦬', 'specia zimbru', 112, 140, 90), ob('s2', '🐺', 'specia lup', 312, 140, 90), ob('s3', '🐻', 'specia urs brun', 512, 140, 90),
  et('s4', 'specie = un fel anume de viețuitoare', 312, 300, '#bbf7d0', 20),
];
const STARI = [
  et('st1', 'PE CALE DE DISPARIȚIE: au rămas foarte puține', 312, 110, '#fde68a', 19),
  et('st2', 'DISPĂRUTĂ: nu mai trăiește niciuna, nicăieri', 312, 220, '#fecaca', 19),
];
const DODO = [ob('d1', '🏝️', 'insula lui', 140, 150, 100), { ...ob('d2', '🦤', 'pasărea dodo', 330, 150, 110), tai: true }, ob('d3', '⛵', 'marinarii', 510, 150, 90)];
const VANAT = [
  { k: 'v1', e: '🦌🦌🦌🦌🦌 🦌🦌🦌🦌🦌', l: 'la început', x: 312, y: 70, m: 34 },
  { k: 'v2', e: '🦌🦌🦌🦌🦌', l: 'după câțiva ani', x: 312, y: 170, m: 34 },
  { k: 'v3', e: '🦌', l: 'tot mai puține', x: 312, y: 270, m: 34 },
  et('v4', 'se vânează mai multe decât se nasc', 312, 360, '#fecaca', 18),
];
const STURIONI = [
  ob('su1', '🐟', 'morunul', 112, 140, 90), ob('su2', '🐟', 'nisetrul', 312, 140, 74), ob('su3', '🐟', 'păstruga', 512, 140, 64),
  et('su4', 'sturionii din Dunăre: pescuiți prea mult', 312, 300, '#bfdbfe', 20),
];
const INCET = [
  ob('i1', '🐟', 'pește tânăr', 150, 150, 60), { k: 'i2', w: '➜', x: 290, y: 150, m: 34, c: '#16a34a' }, ob('i3', '🐟', 'face pui abia după mulți ani', 450, 150, 110),
  et('i4', 'prins prea devreme: nu mai apucă să aibă pui', 312, 310, '#fecaca', 19),
];
const HABITAT = [
  { ...ob('h1', '🌳', 'pădurea tăiată', 150, 150, 100), tai: true }, { ...ob('h2', '🏞️', 'balta secată', 330, 150, 100), tai: true }, ob('h3', '🦉', 'fără casă, fără hrană', 510, 150, 90),
  et('h4', 'habitat = locul de viață al unei specii', 312, 300, '#fde68a', 20),
];
const CAUZE = [
  et('c1', 'vânătoarea excesivă', 312, 90, '#fecaca', 22), et('c2', 'pescuitul excesiv', 312, 180, '#fecaca', 22), et('c3', 'distrugerea habitatului', 312, 270, '#fecaca', 22),
];
const ZIMBRU = [
  ob('zb1', '🏛️', 'câteva zeci, la grădini zoologice', 130, 140, 90), { k: 'zb2', w: '➜', x: 260, y: 140, m: 34, c: '#16a34a' },
  { k: 'zb3', e: '🦬🦬🦬🦬🦬', l: 'îngrijiți și înmulțiți', x: 450, y: 140, m: 46 },
];
const LIBERI = [
  { k: 'zb3', e: '🦬🦬🦬🦬🦬', l: 'liberi din nou în Carpați', x: 312, y: 130, m: 56 },
  et('zb4', 'Munții Țarcu · Vânători-Neamț', 312, 280, '#bbf7d0', 20),
];
const OCROTITE = [
  ob('o1', '🐐', 'capra neagră: ocrotită', 180, 150, 110), ob('o2', '🐟', 'sturionii: pescuit interzis', 450, 150, 110),
];
const AJUTAM = [
  ob('a1', '🪺', 'lăsăm cuiburile în pace', 112, 140, 80), ob('a2', '🚫', 'fără suveniruri din animale ocrotite', 312, 140, 80), ob('a3', '📢', 'povestim și altora', 512, 140, 80),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre animale care au fost cât pe ce să dispară și despre oamenii care le-au salvat. Vei vedea că și noi putem ajuta.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut un film cu zimbri în Carpați. Se spunea că, odată, la noi nu mai era niciunul. Cum s-a întâmplat?' },
  { c: 'B', poza: 'arata', t: 'Este o poveste cu final fericit, pe care o spunem spre sfârșit. Mai întâi învățăm două cuvinte importante: specie și dispariție.' },

  // Ce înseamnă să dispară
  { cap: 1, c: 'B', poza: 'arata', t: 'O specie este un fel anume de viețuitoare. Toți zimbrii formează o specie, toți lupii alta, iar toți urșii bruni alta. Puii unei specii seamănă cu părinții lor.', s: { obiecte: SPECII } },
  { c: 'B', poza: 'arata', t: 'O specie este pe cale de dispariție când au mai rămas foarte puține animale din ea. O specie este dispărută când nu mai trăiește niciun animal din ea, nicăieri pe Pământ.', s: { obiecte: STARI } },
  { c: 'B', poza: 'arata', t: 'Așa s-a întâmplat cu pasărea dodo. Trăia pe o insulă din Oceanul Indian, nu putea zbura și nu se temea de oameni. Marinarii au vânat-o, iar animalele aduse de ei i-au mâncat ouăle. Acum mai bine de trei sute de ani, a dispărut de tot.', s: { obiecte: DODO } },
  { c: 'B', q: { text: 'Ce înseamnă că o specie este dispărută?', var: ['nu mai există deloc', 'au rămas puține', 's-a ascuns bine'], corect: 'nu mai există deloc', bine: 'Corect! Din specia dispărută nu mai trăiește niciun animal, nicăieri. De aceea nu mai poate reveni.', rau: 'Când au rămas puține, specia e pe cale de dispariție. Dispărută înseamnă că nu mai există niciun animal din ea.' }, s: { obiecte: STARI } },

  // De ce dispar
  { cap: 2, c: 'B', poza: 'arata', t: 'Multe specii au ajuns în pericol din cauza oamenilor. Prima cauză este vânătoarea excesivă, adică prea multă. Când se vânează an de an mai multe animale decât se nasc, rămân tot mai puține.', s: { obiecte: VANAT } },
  { c: 'B', poza: 'arata', t: 'A doua cauză este pescuitul excesiv. În Dunăre trăiesc sturionii: morunul, nisetrul, păstruga. Icrele lor, numite caviar, sunt foarte scumpe, așa că au fost pescuiți prea mult. Acum sunt pe cale de dispariție.', s: { obiecte: STURIONI } },
  { c: 'B', poza: 'arata', t: 'Sturionii cresc încet și fac pui abia după mulți ani. Dacă sunt prinși înainte să apuce să aibă pui, nu mai are cine să-i înlocuiască.', s: { obiecte: INCET } },
  { c: 'B', q: { text: 'De ce sunt sturionii din Dunăre pe cale de dispariție?', var: ['au fost pescuiți prea mult', 'apa e prea rece', 'au plecat în alt râu'], corect: 'au fost pescuiți prea mult', bine: 'Bravo! Au fost pescuiți mai mulți decât se puteau naște, mai ales pentru icrele lor.', rau: 'Sturionii au fost pescuiți prea mult, pentru carne și pentru icre. Fiindcă fac pui târziu, nu s-au mai putut înlocui.' }, s: { obiecte: cu(STURIONI, 'su4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia cauză este distrugerea habitatului, adică a locului de viață al unei specii. Când se taie pădurile sau se seacă bălțile, animalele de acolo rămân fără casă și fără hrană.', s: { obiecte: HABITAT } },
  { c: 'C', poza: 'gandeste', t: 'Deci o specie ajunge în pericol dacă e vânată prea mult, pescuită prea mult sau dacă i se strică locul de viață.', s: { obiecte: CAUZE } },
  { c: 'B', q: { text: 'Se taie pădurea în care trăiește o specie de bufniță. Ce cauză este aceasta?', var: ['distrugerea habitatului', 'pescuitul excesiv', 'vânătoarea excesivă'], corect: 'distrugerea habitatului', bine: 'Corect! Bufnița nu a fost vânată, dar și-a pierdut locul de viață: habitatul.', rau: 'Nimeni nu a vânat bufnița, dar pădurea ei a dispărut. Asta este distrugerea habitatului.' }, s: { obiecte: cu(CAUZE, 'c3', { lumina: true }) } },

  // Povești cu final fericit
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, povestea zimbrului. Acum mai bine de o sută cincizeci de ani, zimbrii au dispărut din pădurile noastre, din cauza vânătorii. Mai târziu, zimbrii sălbatici au dispărut din toată Europa. Mai rămăseseră doar câteva zeci, în grădini zoologice.', s: { obiecte: ZIMBRU.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Oamenii de știință i-au îngrijit cu răbdare, iar zimbrii s-au înmulțit. Apoi au fost aduși din nou în Carpați.', s: { obiecte: ZIMBRU } },
  { c: 'B', poza: 'bucuros', t: 'Astăzi, zimbrii trăiesc iar liberi în munții și pădurile noastre, de exemplu în Munții Țarcu și lângă Vânători-Neamț.', s: { obiecte: LIBERI } },
  { c: 'B', poza: 'arata', t: 'Și capra neagră a fost vânată mult, iar numărul ei a scăzut. Acum este ocrotită prin lege. Iar pescuitul sturionilor în Dunăre este interzis, ca să se poată înmulți din nou.', s: { obiecte: OCROTITE } },
  { c: 'B', q: { text: 'Ce s-a întâmplat cu zimbrii în Carpați?', var: ['trăiesc din nou liberi', 'au dispărut pentru totdeauna', 'trăiesc doar în cărți'], corect: 'trăiesc din nou liberi', bine: 'Bravo! Datorită oamenilor care i-au îngrijit, zimbrii s-au întors în Carpați.', rau: 'Zimbrii au fost îngrijiți, s-au înmulțit și au fost aduși înapoi. Azi trăiesc din nou liberi în Carpați.' }, s: { obiecte: LIBERI } },
  { c: 'B', poza: 'arata', t: 'Și tu poți ajuta. Nu prinzi animale sălbatice și nu iei ouă din cuiburi. Nu cumperi suveniruri făcute din animale ocrotite. Și le povestești altora ce ai aflat.', s: { obiecte: AJUTAM } },
  { c: 'B', q: { text: 'Un prieten vrea să ia acasă ouăle dintr-un cuib. Ce îi spui?', var: ['să le lase acolo', 'să le ia pe toate', 'să ia doar unul'], corect: 'să le lase acolo', bine: 'Corect! Ouăle au nevoie de căldura păsării-mamă. Lăsate în cuib, din ele vor ieși pui.', rau: 'Ouăle luate din cuib nu mai ajung pui. Le lăsăm acolo, ca pasărea să le clocească.' }, s: { obiecte: cu(AJUTAM, 'a1', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Pot să fac un afiș despre zimbri pentru clasă, ca să afle și colegii povestea lor!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte de ce dispar speciile și cum le putem salva.', s: { obiecte: [], card: { titlu: '⭐ Dispariția speciilor', randuri: ['Specia: un fel anume de viețuitoare.', 'Dispărută: nu mai trăiește niciun animal din ea.', 'Cauze: vânătoare și pescuit excesiv, habitat distrus.', 'Le salvăm prin legi, ocrotire și grijă.', 'Zimbrul trăiește din nou liber în Carpați.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Speciile ajung în pericol prin vânătoare excesivă, pescuit excesiv și distrugerea habitatului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum se numește un fel anume de viețuitoare?', null, 'specie', ['habitat', 'lanț'], 'Toți zimbrii formează o specie, toți lupii alta.'),
    e('Dintr-o specie au rămas foarte puține animale. Cum este specia?', null, 'pe cale de dispariție', ['dispărută', 'foarte numeroasă'], 'Dispărută înseamnă că nu mai există deloc. Când au rămas puține, specia e pe cale de dispariție.'),
    e('Ce pasăre a dispărut pentru totdeauna?', null, 'dodo', ['barza', 'vrabia'], 'Pasărea dodo nu mai există de peste trei sute de ani.'),
    e('Ce pești din Dunăre au fost pescuiți prea mult?', null, 'sturionii', ['peștii de acvariu', 'rechinii'], 'Morunul, nisetrul și păstruga sunt sturioni. Au fost pescuiți prea mult, mai ales pentru icre.'),
    e('Ce animal trăiește din nou liber în Carpați?', null, 'zimbrul', ['pasărea dodo', 'mamutul'], 'Zimbrii au fost îngrijiți, s-au înmulțit și au fost aduși înapoi în Carpați.'),
    e('Se seacă o baltă cu broaște și păsări de apă. Ce cauză de dispariție este?', null, 'distrugerea habitatului', ['pescuitul excesiv', 'vânătoarea excesivă'], 'Balta este locul lor de viață, adică habitatul. Fără ea, rămân fără casă și fără hrană.'),
  ];
}
