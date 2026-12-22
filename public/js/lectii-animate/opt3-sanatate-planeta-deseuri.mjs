// Educație pentru sănătate (opțional), clasa a III-a: Pentru o planetă sănătoasă (obiectele noi devin deșeuri; deșeurile pot deveni obiecte noi: reducem, refolosim, reciclăm, compostăm). Profesor: Trusi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-planeta-deseuri', titlu: 'Pentru o planetă sănătoasă: deșeurile pot deveni obiecte noi', icon: '♻️', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-planeta-deseuri'] };
export const CAPITOLE = ['Pornim', 'Obiectele devin deșeuri', 'Reducem și refolosim', 'Reciclăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const TREI_R = [
  { k: 'red', e: '📉', l: 'reducem', x: 150, y: 120, m: 100 },
  { k: 'ref', e: '🔁', l: 'refolosim', x: 312, y: 120, m: 100 },
  { k: 'rec', e: '♻️', l: 'reciclăm', x: 474, y: 120, m: 100 },
];
const NOI = coloanaCuv([['n1', '📰 hârtia veche → hârtie nouă, caiete'], ['n2', '🧴 sticlele de plastic → fibre, sticle noi'], ['n3', '🫙 sticla → borcane și sticle noi'], ['n4', '🥫 dozele de metal → doze noi'], ['n5', '🍂 resturile de legume → compost']], 50, { m: 22, bg: '#bbf7d0' }, 62);
const pubela = (k, bg, c, l, x) => ({ k, box: true, w: '🗑️', bg, c, l, x, y: 270, m: 46 });
const PUBELE = [pubela('galben', '#fdd835', '#333', 'plastic, metal', 78), pubela('albastru', '#1e88e5', '#fff', 'hârtie', 234), pubela('verde', '#43a047', '#fff', 'sticlă', 390), pubela('maro', '#795548', '#fff', 'resturi', 546)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi aflăm cum ajutăm planeta să fie sănătoasă. Pentru că o planetă sănătoasă înseamnă și oameni sănătoși.' },
  { c: 'C', poza: 'gandeste', t: 'Ce legătură are sănătatea mea cu gunoiul?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice obiect nou devine, cândva, deșeu. Ambalajul de la sandviș devine deșeu în câteva minute. Un tricou, după câțiva ani. O jucărie stricată, când nu o mai putem repara.', s: { obiecte: rand([['a', '🥪', 'câteva minute'], ['t', '👕', 'câțiva ani'], ['j', '🧸', 'stricată']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Deșeurile aruncate oriunde murdăresc pământul, apa și aerul. Plasticul nu putrezește, ci stă în natură sute de ani. Animalele se pot încurca în el sau îl pot înghiți.', s: { obiecte: [{ k: 'p', e: '🛍️', x: 200, y: 140, m: 110, l: 'plasticul rămâne' }, { k: 't', e: '🐢', x: 430, y: 140, m: 110, l: 'animalele suferă' }] } },
  { c: 'B', poza: 'arata', t: 'Gunoaiele adunate atrag șoareci și insecte care pot aduce boli. Iar gunoaiele arse fac un fum care ne îmbolnăvește. Așa e legată sănătatea planetei de sănătatea noastră.', s: { obiecte: rand([['g', '🗑️', 'gunoi adunat'], ['s', '🐀', 'șoareci'], ['f', '💨', 'fum']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce se întâmplă cu plasticul aruncat în natură?', var: ['rămâne acolo sute de ani', 'dispare într-o zi', 'se transformă în flori'], corect: 'rămâne acolo sute de ani', bine: 'Corect! De aceea plasticul nu îl aruncăm niciodată în natură.', rau: 'Plasticul nu putrezește repede. Rămâne în natură sute de ani.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Avem trei arme pentru o planetă curată. Le spunem cei trei R: reducem, refolosim, reciclăm.', s: { obiecte: TREI_R } },
  { c: 'B', poza: 'arata', t: 'Reducem înseamnă să facem mai puține deșeuri. Luăm la cumpărături o sacoșă de pânză. Bem apă dintr-o sticlă pe care o umplem din nou. Cumpărăm doar ce ne trebuie.', s: { obiecte: [...cu(TREI_R, 'red', { lumina: true }), et('r1', '👜 sacoșă de pânză  🚰 sticlă reumplută', 312, 280, '#fde68a', 22)] } },
  { c: 'B', q: { text: 'Mergi la cumpărături. Ce iei ca să faci mai puține deșeuri?', var: ['o sacoșă de pânză', 'multe pungi noi de plastic', 'nimic, cer pungi noi de fiecare dată'], corect: 'o sacoșă de pânză', bine: 'Bravo! Sacoșa de pânză se folosește de multe ori.', rau: 'Fiecare pungă nouă devine repede deșeu. O sacoșă de pânză se folosește de multe ori.' }, s: { obiecte: TREI_R } },
  { c: 'B', poza: 'arata', t: 'Refolosim înseamnă să mai folosim un obiect, în loc să-l aruncăm. Un borcan devine suport pentru creioane. Hainele care nu ne mai vin le dăm altor copii. Jucăriile le reparăm.', s: { obiecte: [...cu(TREI_R, 'ref', { lumina: true }), et('r2', '🫙 borcan → suport de creioane', 312, 280, '#fde68a', 22)] } },
  { c: 'B', q: { text: 'Care dintre acestea înseamnă să refolosești?', var: ['faci din borcan un suport de creioane', 'arunci borcanul la gunoi', 'cumperi un borcan nou'], corect: 'faci din borcan un suport de creioane', bine: 'Bravo! Borcanul primește o viață nouă.', rau: 'A refolosi înseamnă să dai unui obiect încă o întrebuințare, în loc să-l arunci.' }, s: { obiecte: TREI_R } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Reciclăm înseamnă că deșeurile merg la fabrici, unde sunt transformate în materiale pentru obiecte noi. Așa, deșeurile chiar pot deveni obiecte noi!', s: { obiecte: [...cu(TREI_R, 'rec', { lumina: true }), et('r3', 'deșeu → fabrică → obiect nou', 312, 280, '#bbf7d0', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Și ce obiecte noi se pot face din deșeuri?' },
  { c: 'B', poza: 'arata', t: 'Din hârtia veche se face hârtie nouă. Din sticlele de plastic se fac fibre pentru haine sau sticle noi. Sticla și metalul se pot topi și refolosi de foarte multe ori. Iar resturile de legume devin compost, un îngrășământ pentru plante.', s: { obiecte: NOI } },
  { c: 'B', poza: 'arata', t: 'Ca reciclarea să meargă, sortăm deșeurile. Galben pentru plastic și metal, albastru pentru hârtie, verde pentru sticlă, maro pentru resturile de mâncare.', s: { obiecte: [{ k: 'r', e: '♻️', x: 312, y: 110, m: 100 }, ...PUBELE] } },
  { c: 'B', q: { text: 'În ce pubelă pui cutia de carton?', var: ['albastră', 'verde', 'maro'], corect: 'albastră', bine: 'Corect! Hârtia și cartonul merg la albastru.', rau: 'Pubela verde e pentru sticlă, iar cea maro pentru resturi. Cartonul merge la albastru.' }, s: { obiecte: [{ k: 'c', e: '📦', x: 312, y: 110, m: 100 }, ...PUBELE] } },
  { c: 'B', q: { text: 'În ce pubelă pui sticla de plastic goală?', var: ['galbenă', 'albastră', 'maro'], corect: 'galbenă', bine: 'Corect! Plasticul și metalul merg la galben.', rau: 'Pubela albastră e pentru hârtie, iar cea maro pentru resturi. Plasticul merge la galben.' }, s: { obiecte: [{ k: 's', e: '🧴', x: 312, y: 110, m: 100 }, ...PUBELE] } },
  { c: 'B', poza: 'arata', t: 'Unele sticle și doze au pe ele simbolul de returnare. Pe acestea le duci înapoi la magazin și primești banii de garanție. Iar bateriile și aparatele stricate merg la puncte speciale de colectare, nu la gunoi.', s: { obiecte: rand([['s', '🧴', 'înapoi la magazin'], ['b', '🔋', 'baterii'], ['a', '📟', 'aparate stricate']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Unde ducem bateriile folosite?', var: ['la un punct special de colectare', 'la coșul din clasă', 'în pădure'], corect: 'la un punct special de colectare', bine: 'Perfect! Bateriile au substanțe care nu trebuie să ajungă în natură.', rau: 'Bateriile au substanțe care fac rău naturii. Le ducem la puncte speciale de colectare.' } },
  { c: 'C', poza: 'gandeste', t: 'Și eu ce pot face chiar de azi?' },
  { c: 'B', poza: 'arata', t: 'Activitate: alege un ambalaj curat de acasă, de exemplu o cutie de carton sau un borcan. Cu ajutorul unui adult, transformă-l într-un obiect nou: un suport de creioane, un ghiveci sau o cutie pentru comori. Decorează-l cum îți place!', s: { obiecte: rand([['c', '📦', 'cutie'], ['f', '🎨', 'decorăm'], ['o', '✏️', 'suport nou']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am făcut un suport de creioane dintr-o cutie! Arată ca nou.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: o planetă sănătoasă înseamnă oameni sănătoși. Iar deșeurile pot deveni obiecte noi!', s: { obiecte: [], card: { titlu: '⭐ Pentru o planetă sănătoasă', randuri: ['Reducem: mai puține deșeuri', 'Refolosim: dăm obiectelor o viață nouă', 'Reciclăm: sortăm pe culori', 'Bateriile – la puncte speciale'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Reducem, refolosim, reciclăm. Așa deșeurile devin obiecte noi, iar planeta rămâne sănătoasă.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Orice obiect nou devine cândva...', 'deșeu', ['stea', 'apă']),
    e('Cei trei R sunt...', 'reducem, refolosim, reciclăm', ['râdem, rupem, risipim', 'rătăcim, rostogolim, răsturnăm']),
    e('👜 Sacoșa de pânză ne ajută să...', 'reducem deșeurile', ['facem mai mult gunoi', 'poluăm']),
    e('Hainele care nu ne mai vin le...', 'dăm altor copii', ['ardem', 'aruncăm în râu']),
    e('📰 Din hârtia veche se face...', 'hârtie nouă', ['sticlă', 'metal']),
    e('🍂 Resturile de legume devin...', 'compost pentru plante', ['plastic', 'baterii']),
    e('🫙 Borcanul de sticlă merge la pubela...', 'verde', ['albastră', 'maro']),
    e('🥫 Doza de metal merge la pubela...', 'galbenă', ['verde', 'maro']),
    e('🔋 Bateriile folosite le ducem...', 'la un punct de colectare', ['la gunoiul obișnuit', 'în parc']),
    e('Gunoaiele adunate oriunde...', 'atrag animale care aduc boli', ['fac aerul curat', 'nu deranjează pe nimeni']),
  ];
}
