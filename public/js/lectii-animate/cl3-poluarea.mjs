// Științe ale naturii, clasa a III-a: Poluarea apei, a solului și a aerului – surse, efecte asupra viețuitoarelor și ce putem face (sortare, reciclare, transport, compost). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-poluarea', titlu: 'Poluarea aerului, a apei și a solului', icon: '🏭', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-poluarea'] };
export const CAPITOLE = ['Pornim', 'Aerul', 'Apa și solul', 'Ce putem face', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
const CONTAINERE = [
  { k: 'cg', e: '🗑️', x: 130, y: 120, m: 80 }, et('cgt', 'galben: plastic și metal', 130, 220, '#fef08a', 18),
  { k: 'ca', e: '🗑️', x: 312, y: 120, m: 80 }, et('cat', 'albastru: hârtie, carton', 312, 220, '#bfdbfe', 18),
  { k: 'cv', e: '🗑️', x: 494, y: 120, m: 80 }, et('cvt', 'verde: sticlă', 494, 220, '#bbf7d0', 18),
  et('bat', '🔋 bateriile: la centre de colectare', 312, 320, '#fecaca', 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi facem o anchetă a naturii. Căutăm ce murdărește aerul, apa și solul, și aflăm cum le putem apăra.' },
  { c: 'C', poza: 'gandeste', t: 'Am văzut un râu cu sticle de plastic pe mal. Asta e poluare?' },
  { c: 'B', poza: 'arata', t: 'Da. Poluarea înseamnă murdărirea mediului cu substanțe sau obiecte care fac rău oamenilor, plantelor și animalelor. Ce murdărește mediul se numește poluant.', s: { obiecte: [...rand([['ae', '💨', 'aerul'], ['ap', '💧', 'apa'], ['so', '🌱', 'solul']], 120, { m: 80 }), et('def', 'Poluarea = murdărirea mediului', 312, 300, '#fecaca', 26)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Aerul se poluează cu fumul de la fabrici și de la sobe, cu gazele care ies din țeava de eșapament a mașinilor și cu fumul de la gunoaiele arse.', s: { obiecte: rand([['p1', '🏭', 'fabrici'], ['p2', '🚗', 'mașini'], ['p3', '🔥', 'gunoaie arse']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'În orașele aglomerate, fumul și ceața se amestecă uneori într-un nor cenușiu, numit smog. Aerul poluat ne irită ochii și ne face să tușim, iar plantele cresc mai greu.', s: { obiecte: [{ k: 'oras', e: '🏙️', x: 312, y: 150, m: 130 }, { k: 'smog', e: '🌫️', x: 312, y: 80, m: 90 }, et('sm', 'smog = fum + ceață', 312, 300, '#e5e7eb', 26)] } },
  { c: 'B', q: { text: 'Care dintre acestea poluează aerul?', var: ['fumul de la fabrici', 'vântul', 'ploaia'], corect: 'fumul de la fabrici', bine: 'Bravo! Fumul de la fabrici duce în aer substanțe care ne fac rău.', rau: 'Vântul și ploaia sunt fenomene ale naturii. Fumul de la fabrici poluează aerul.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Apa se poluează când în râuri ajung ape murdare din fabrici și din orașe, gunoaie sau petrol. Pe apă, petrolul face o pată care lipește penele păsărilor și îi sufocă pe pești.', s: { obiecte: rand([['w1', '🚰', 'ape murdare'], ['w2', '🛢️', 'petrol'], ['w3', '🦆', 'păsări în pericol']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Solul se poluează cu gunoaie aruncate la întâmplare, cu baterii vechi și cu prea multe substanțe chimice puse pe câmp. O sticlă de plastic aruncată în iarbă rămâne acolo sute de ani.', s: { obiecte: [...rand([['s1', '🧴', 'plasticul'], ['s2', '🔋', 'bateriile'], ['s3', '🧪', 'substanțele chimice']], 130, { m: 80 }), et('ani', 'o sticlă de plastic: sute de ani în sol', 312, 290, '#fecaca', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă solul e poluat, ce se întâmplă cu legumele care cresc în el?' },
  { c: 'B', poza: 'arata', t: 'Foarte bună întrebare! Plantele iau din sol apa și ce este dizolvat în ea, deci și o parte din poluanți. Ploaia spală și fumul din aer până în sol. Aerul, apa și solul sunt legate între ele.', s: { obiecte: rand([['l1', '🌫️', 'aer poluat'], ['l2', '➡️'], ['l3', '🌧️', 'ploaie'], ['l4', '➡️'], ['l5', '🥕', 'sol și legume']], 160, { m: 66 }) } },
  { c: 'B', q: { text: 'Cât timp rămâne în sol o sticlă de plastic?', var: ['sute de ani', 'o săptămână', 'o lună'], corect: 'sute de ani', bine: 'Corect! Plasticul se descompune foarte greu, de aceea nu îl aruncăm în natură.', rau: 'Plasticul rămâne în sol sute de ani. De aceea îl ducem la reciclat.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Vestea bună este că fiecare dintre noi poate ajuta. Primul pas: aruncăm gunoiul la coș și îl sortăm, ca să poată fi reciclat.', s: { obiecte: CONTAINERE.filter((o) => o.k !== 'bat') } },
  { c: 'B', poza: 'arata', t: 'În containerul galben punem plasticul și metalul, în cel albastru hârtia și cartonul, iar în cel verde sticla. Bateriile vechi le ducem la magazinele care le colectează.', s: { obiecte: CONTAINERE } },
  { c: 'B', q: { text: '🧴 În ce container punem o sticlă goală de plastic?', rostit: 'În ce container punem o sticlă goală de plastic?', var: ['galben', 'albastru', 'verde'], corect: 'galben', bine: 'Bravo! Plasticul și metalul merg în containerul galben.', rau: 'Plasticul merge în containerul galben. Cel verde este pentru sticlă, cel albastru pentru hârtie.' } },
  { c: 'B', poza: 'arata', t: 'Pentru un aer mai curat, mergem pe jos sau cu bicicleta pe drumuri scurte, folosim autobuzul și plantăm copaci. Nu ardem niciodată frunze sau gunoaie.', s: { obiecte: rand([['a1', '🚲', 'bicicleta'], ['a2', '🚌', 'autobuzul'], ['a3', '🌳', 'copaci noi']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Pentru apă curată, nu aruncăm nimic în râuri și lacuri și nu turnăm ulei sau vopsea în chiuvetă. Uleiul folosit îl strângem într-o sticlă și îl ducem la colectare.' },
  { c: 'B', q: { text: 'Ce facem cu frunzele uscate din curte?', var: ['le punem la compost', 'le ardem', 'le aruncăm în râu'], corect: 'le punem la compost', bine: 'Bravo! Din frunzele puse la compost se face un îngrășământ bun pentru grădină, fără fum.', rau: 'Arderea frunzelor poluează aerul. Le punem la compost și devin îngrășământ.' } },
  { c: 'C', poza: 'bucuros', t: 'De azi sortez gunoiul acasă și le arăt și celorlalți cum se face!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: poluarea murdărește aerul, apa și solul, dar fiecare dintre noi le poate apăra.', s: { obiecte: [], card: { titlu: '⭐ Poluarea', randuri: ['Aerul: fum de la fabrici, mașini, gunoaie arse.', 'Apa: ape murdare, gunoaie, petrol.', 'Solul: gunoaie, baterii, prea multe substanțe chimice.', 'Ajutăm: sortăm, reciclăm, plantăm, mergem pe jos.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Poluarea murdărește aerul, apa și solul. Sortăm gunoiul, reciclăm și plantăm copaci.' });
  return [
    e('Ce poluează aerul?', null, 'gazele de la mașini', ['vântul', 'curcubeul']),
    e('Ce poluează apa unui râu?', null, 'petrolul', ['peștii', 'pietrele']),
    e('🔋 Unde ducem bateriile vechi?', 'Unde ducem bateriile vechi?', 'la centre de colectare', ['în pădure', 'în râu']),
    e('În containerul albastru punem:', null, 'hârtie și carton', ['sticlă', 'resturi de mâncare']),
    e('Cum se numește norul cenușiu de fum și ceață din orașe?', null, 'smog', ['curcubeu', 'rouă']),
    e('Ce ajută la un aer mai curat?', null, 'plantăm copaci', ['ardem frunze', 'mergem mereu cu mașina']),
  ];
}
