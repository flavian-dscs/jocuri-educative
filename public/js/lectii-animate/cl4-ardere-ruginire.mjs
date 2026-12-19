// Științe ale naturii, clasa a IV-a: Transformări în care apar materiale noi și care nu se mai întorc: arderea (material,
// căldură și aer; lumânarea sub pahar, doar demonstrată de un adult; copiii nu aprind focul), ruginirea (fier, apă și aer;
// vopseaua și uleiul o previn), putrezirea (frunzele, compostul), alterarea alimentelor (mucegaiul; frigiderul o încetinește,
// nu o oprește), coacerea (pâinea și prăjitura la cuptor; fructele care se coc). Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ardere-ruginire', titlu: 'Ardere, ruginire, putrezire, alterare, coacere', icon: '🔥', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-ardere-ruginire-putrezire'] };
export const CAPITOLE = ['Pornim', 'Arderea și ruginirea', 'Putrezire și alterare', 'Coacerea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y, w = '➜') => ({ k, w, x, y, m: 36, c: '#16a34a' });

const NOU = [
  et('n0', 'SE ÎNTORC', 130, 50, '#bbf7d0', 20), ob('n1', '🧊', 'gheață', 70, 140, 60), sag('n2', 130, 140, '⇄'), ob('n3', '💧', 'apă', 190, 140, 60),
  et('n4', 'NU SE MAI ÎNTORC: materiale noi', 430, 50, '#fecaca', 20),
  ob('n5', '🪵', 'lemn', 350, 140, 60), sag('n6', 430, 140), ob('n7', '🌫️', 'cenușă și fum', 510, 140, 60),
  ob('n8', '🥣', 'aluat', 350, 260, 60), sag('n9', 430, 260), ob('n10', '🍞', 'pâine', 510, 260, 60),
];
const ARDERE = [ob('a1', '🔥', 'flacără: căldură și lumină', 312, 110, 110), ...[['a2', '🪵', 'lemnul', 130], ['a3', '📄', 'hârtia', 312], ['a4', '🕯️', 'ceara', 494]].map(([k, e, l, x]) => ob(k, e, l, x, 280, 66))];
const TRIUNGHI = [
  ob('tr1', '🪵', 'un material care arde', 312, 80, 76), ob('tr2', '🌡️', 'căldură, ca să pornească', 150, 270, 76), ob('tr3', '💨', 'aer', 474, 270, 76),
  et('tr4', 'lipsește unul? focul se stinge', 312, 370, '#fecaca', 19),
];
const LUMANARE = [
  ob('lu1', '🕯️', 'lumânarea arde', 170, 130, 100), ob('lu2', '🫙', 'acoperită cu un pahar: se stinge', 454, 130, 100),
  et('lu3', 'doar adultul aprinde, noi privim de departe', 312, 300, '#fecaca', 20),
];
const INTERZIS = [
  { ...ob('iz1', '🔥', 'chibrituri', 110, 140, 80), tai: true }, { ...ob('iz2', '🔥', 'brichete', 312, 140, 80), tai: true }, { ...ob('iz3', '🕯️', 'lumânări aprinse', 514, 140, 80), tai: true },
  et('iz4', 'COPIII NU APRIND FOCUL!', 312, 300, '#fecaca', 28),
];
const RUGINA = [
  ob('rg1', '🔩', 'fierul', 110, 130, 76), sag('rg2', 211, 130, '+'), ob('rg3', '💧', 'apa', 312, 130, 76), sag('rg4', 413, 130, '+'), ob('rg5', '💨', 'aerul', 514, 130, 76),
  et('rg6', 'RUGINA: material nou, maro-roșcat, sfărâmicios', 312, 290, '#fdba74', 20),
];
const APARAM = [ob('ap1', '🖌️', 'vopsea, ca la garduri', 170, 140, 100), ob('ap2', '🚲', 'ulei, ca la lanțul bicicletei', 454, 140, 100), et('ap3', 'apa și aerul nu mai ajung la fier', 312, 300, '#bbf7d0', 21)];
const PUTREZIRE = [
  ob('pu1', '🍂', 'frunze căzute', 110, 130, 76), ob('pu2', '🍄', 'ciuperci și bacterii', 312, 130, 76), ob('pu3', '🟫', 'pământ hrănitor: compost', 514, 130, 76),
  et('pu4', 'PUTREZIREA: resturile se descompun', 312, 290, '#e5e7eb', 21),
];
const ALTERARE = [
  ob('al1', '🍞', 'pâine cu mucegai', 110, 130, 76), ob('al2', '🥛', 'lapte acrit', 312, 130, 76), ob('al3', '🍓', 'fructe înmuiate', 514, 130, 76),
  et('al4', 'ALTERAREA: alimentele se strică', 312, 290, '#fecaca', 21),
];
const FRIGIDER = [ob('fr1', '☀️', 'la căldură: se strică repede', 170, 140, 100), ob('fr2', '❄️', 'în frigider: se strică mai încet', 454, 140, 100), et('fr3', 'frigiderul încetinește, nu oprește', 312, 300, '#bfdbfe', 21)];
const CUPTOR = [ob('cu1', '🥣', 'aluat moale', 130, 140, 80), sag('cu2', 221, 140), ob('cu3', '🔥', 'cuptorul: îl folosește adultul', 312, 140, 80), sag('cu4', 403, 140), ob('cu5', '🍞', 'pâine cu coajă rumenă', 494, 140, 80), et('cu6', 'COACEREA la cuptor', 312, 300, '#fde68a', 22)];
const FRUCTE = [
  ob('fc1', '🍏', 'măr verde, acru', 130, 130, 76), sag('fc2', 221, 130), ob('fc3', '🍎', 'măr copt, dulce', 312, 130, 76),
  ob('fc4', '🍌', 'banana: din verde, galbenă', 494, 130, 76), et('fc5', 'fructele coapte: altă culoare, mai moi, mai dulci', 312, 290, '#bbf7d0', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Anul trecut am văzut că gheața se topește și apoi îngheață la loc. Azi descoperim transformări care nu se mai întorc: arderea, ruginirea, putrezirea, alterarea și coacerea.' },
  { c: 'C', poza: 'gandeste', t: 'Cum adică nu se mai întorc?' },
  { c: 'B', poza: 'arata', t: 'În aceste transformări apar materiale noi. Lemnul ars devine cenușă și fum, iar din cenușă nu mai putem face lemn. Aluatul copt devine pâine și nu mai redevine aluat.', s: { obiecte: NOU } },
  { c: 'B', q: { text: 'Care schimbare nu se mai poate întoarce?', var: ['lemnul ars', 'apa înghețată', 'ciocolata topită'], corect: 'lemnul ars', bine: 'Corect! Din cenușă nu mai putem face lemn. Gheața și ciocolata topită pot reveni cum erau.', rau: 'Gheața se poate topi, iar ciocolata se poate întări la loc. Lemnul ars a devenit cenușă și fum: nu se mai întoarce.' } },

  // Arderea și ruginirea
  { cap: 1, c: 'B', poza: 'arata', t: 'Arderea este transformarea în care un material arde cu flacără și dă căldură și lumină. Ard lemnul, hârtia, ceara lumânării și gazul din aragaz. După ardere rămân cenușă, fum și gaze pe care nu le vedem.', s: { obiecte: ARDERE } },
  { c: 'B', poza: 'arata', t: 'Focul are nevoie de trei lucruri: un material care arde, căldură ca să pornească și aer. Dacă îi lipsește unul dintre ele, focul se stinge.', s: { obiecte: TRIUNGHI } },
  { c: 'B', poza: 'arata', t: 'Un adult ne arată un experiment, iar noi privim de la distanță. Aprinde o lumânare pe o farfurie și o acoperă cu un pahar de sticlă. După puțin timp, flacăra se stinge: sub pahar nu mai este aer bun pentru ardere.', s: { obiecte: LUMANARE } },
  { c: 'B', q: { text: 'De ce s-a stins lumânarea acoperită cu paharul?', var: ['nu mai avea aer', 's-a udat', 's-a terminat ceara'], corect: 'nu mai avea aer', bine: 'Bravo! Arderea are nevoie de aer. Sub pahar, aerul bun pentru ardere s-a terminat repede.', rau: 'Ceara nu se terminase și nimic nu s-a udat. Sub pahar, flăcării i s-a terminat aerul, iar fără aer nu există ardere.' }, s: { obiecte: LUMANARE } },
  { c: 'B', poza: 'arata', t: 'Regula noastră este foarte clară: copiii nu aprind focul. Chibriturile, brichetele și lumânările aprinse sunt doar pentru adulți. Dacă vezi un foc, te îndepărtezi și anunți imediat un adult.', s: { obiecte: INTERZIS } },
  { c: 'B', poza: 'arata', t: 'Ruginirea se petrece încet, fără flacără. Fierul lăsat în ploaie se acoperă cu rugină, un material nou, maro-roșcat, care se fărâmițează. Ca să ruginească, fierul are nevoie de apă și de aer, împreună.', s: { obiecte: RUGINA } },
  { c: 'C', poza: 'gandeste', t: 'Atunci bicicleta nu trebuie lăsată afară, în ploaie!' },
  { c: 'B', poza: 'arata', t: 'Exact! O ținem la adăpost și o ștergem când se udă. Ca fierul să nu ruginească, îl acoperim, ca apa și aerul să nu ajungă la el: cu vopsea, ca la garduri, sau cu ulei, ca la lanțul bicicletei.', s: { obiecte: APARAM } },
  { c: 'B', q: { text: 'Ce îi trebuie fierului ca să ruginească?', var: ['apă și aer', 'doar lumină', 'foc'], corect: 'apă și aer', bine: 'Corect! Fierul ruginește când apa și aerul ajung la el în același timp.', rau: 'Fierul ruginește când are apă și aer în același timp. De aceea îl acoperim cu vopsea sau cu ulei.' }, s: { obiecte: RUGINA } },

  // Putrezire și alterare
  { cap: 2, c: 'B', poza: 'arata', t: 'Putrezirea este descompunerea resturilor de plante și de animale: frunze căzute, fructe uitate, crengi. Lucrează ciupercile și bacteriile, viețuitoare atât de mici că le vedem doar la microscop. La sfârșit rămâne un pământ hrănitor, numit compost.', s: { obiecte: PUTREZIRE } },
  { c: 'B', poza: 'arata', t: 'Alterarea înseamnă stricarea alimentelor. Pe pâinea uitată apare mucegai, laptele se acrește, iar fructele se înmoaie și miros urât. Și aici lucrează viețuitoare foarte mici, cel mai repede la căldură și la umezeală.', s: { obiecte: ALTERARE } },
  { c: 'B', poza: 'arata', t: 'Frigiderul încetinește alterarea: la rece, micile viețuitoare lucrează mai încet. Dar nu o oprește, așa că și în frigider alimentele se strică după o vreme. Mâncarea stricată nu se gustă: se aruncă.', s: { obiecte: FRIGIDER } },
  { c: 'B', q: { text: 'Unde se strică mai repede o cutie de lapte deschisă?', var: ['pe masă, vara', 'în frigider'], corect: 'pe masă, vara', bine: 'Bravo! Căldura grăbește alterarea. În frigider, laptele se strică mai încet.', rau: 'La căldură, micile viețuitoare lucrează repede. Laptele lăsat pe masă, vara, se strică mult mai repede decât cel din frigider.' }, s: { obiecte: FRIGIDER } },
  { c: 'C', poza: 'gandeste', t: 'Dacă pâinea are doar o pată de mucegai, pot tăia partea verde și mânca restul?' },
  { c: 'B', poza: 'arata', t: 'Nu, pâinea mucegăită se aruncă toată. Mucegaiul are fire subțiri care intră adânc în pâine, chiar acolo unde nu se vede nimic. Nici nu o mirosim de aproape.' },

  // Coacerea
  { cap: 3, c: 'B', poza: 'arata', t: 'Coacerea la cuptor transformă aluatul de pâine sau de prăjitură. El crește, se întărește și capătă o coajă rumenă, cu gust și miros nou. Pâinea coaptă nu mai redevine aluat. Cuptorul îl folosește doar un adult.', s: { obiecte: CUPTOR } },
  { c: 'B', poza: 'arata', t: 'Se coc și fructele, în pom sau în cămară. Mărul verde și acru devine roșu și dulce, iar banana verde devine galbenă. Fructele coapte au altă culoare, sunt mai moi, mai dulci și mai parfumate.', s: { obiecte: FRUCTE } },
  { c: 'B', q: { text: 'Ce se întâmplă cu o banană verde lăsată câteva zile pe masă?', var: ['se coace', 'ruginește', 'se dizolvă'], corect: 'se coace', bine: 'Corect! Banana se coace: devine galbenă, mai moale și mai dulce.', rau: 'Doar fierul ruginește, iar dizolvarea are loc în apă. Banana verde se coace: devine galbenă și dulce.' }, s: { obiecte: cu(FRUCTE, 'fc4', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! În toate aceste transformări apar materiale noi, care nu se mai întorc cum erau.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele cinci transformări și regula focului.', s: { obiecte: [], card: { titlu: '⭐ Transformări care nu se mai întorc', randuri: ['Arderea are nevoie de material, căldură și aer.', 'Fierul cu apă și aer ruginește; vopseaua și uleiul îl apără.', 'Putrezirea face compost; alterarea strică alimentele, iar frigiderul o încetinește.', 'Coacerea: aluatul devine pâine, fructele devin dulci.', 'Copiii nu aprind focul!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În ardere, ruginire, putrezire, alterare și coacere apar materiale noi, care nu se mai întorc.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce rămâne după ce lemnul arde?', null, 'cenușă și fum', ['gheață', 'aluat'], 'Lemnul ars devine cenușă, fum și gaze.'),
    e('Cine are voie să aprindă chibriturile?', null, 'doar un adult', ['orice copil', 'colegul de bancă'], 'Copiii nu aprind focul. Chibriturile și brichetele sunt doar pentru adulți.'),
    e('Cum ferim lanțul bicicletei de rugină?', null, 'îl ungem cu ulei', ['îl lăsăm în ploaie', 'îl udăm des'], 'Uleiul nu lasă apa și aerul să ajungă la fier.'),
    e('Ce încetinește alterarea alimentelor?', null, 'frigiderul', ['soarele', 'căldura din bucătărie'], 'La rece, micile viețuitoare lucrează mai încet.'),
    e('Frunzele căzute devin, cu timpul, pământ hrănitor. Cum se numește transformarea?', null, 'putrezire', ['ruginire', 'coacere'], 'Ciupercile și bacteriile descompun frunzele: ele putrezesc.'),
    e('Aluatul pus în cuptor devine pâine. Ce transformare este?', null, 'coacere', ['topire', 'ruginire'], 'Coacerea transformă aluatul în pâine, iar pâinea nu mai redevine aluat.'),
  ];
}
