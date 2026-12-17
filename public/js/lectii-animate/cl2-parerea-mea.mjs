// Comunicare în limba română, clasa a II-a: deosebim faptul de părere, susținem părerea cu motive
// (în primul rând, în al doilea rând), suntem sau nu de acord politicos, propunem o idee și formulăm o solicitare. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-parerea-mea', titlu: 'Părerea mea: idee, opinie, solicitare', icon: '💡', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-parerea-mea'] };
export const CAPITOLE = ['Pornim', 'Fapt sau părere', 'De acord sau nu', 'Idee și solicitare', 'Regula'];

const FP = [
  { k: 'fa', w: 'FAPT', box: true, bg: '#bfdbfe', m: 28, x: 170, y: 70 },
  { k: 'pa', w: 'PĂRERE', box: true, bg: '#fde68a', m: 28, x: 454, y: 70 },
  { k: 'fa1', e: '🌨️', x: 170, y: 170, m: 80 },
  { k: 'pa1', e: '😍', x: 454, y: 170, m: 80 },
  { k: 'fa2', w: 'Afară ninge.', box: true, m: 22, x: 170, y: 290 },
  { k: 'pa2', w: 'Zăpada e cea mai frumoasă!', box: true, m: 20, x: 454, y: 290 },
];
const MOTIVE = coloanaCuv([
  ['m0', 'Cred că ar trebui să avem mai mult sport.'],
  ['m1', 'În primul rând, mișcarea ne face sănătoși.'],
  ['m2', 'În al doilea rând, învățăm să lucrăm în echipă.'],
], 110, { m: 20 }, 85);
const ACORD = randCuv([['da', 'Sunt de acord, pentru că…'], ['nu', 'Nu sunt de acord, pentru că…']], 140, { m: 18 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja să spui: Eu cred că, pentru că. Azi învățăm să deosebim o părere de un fapt, să o susținem cu motive și să propunem idei.' },
  { c: 'C', poza: 'gandeste', t: 'Care e diferența dintre o părere și un fapt?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un fapt este adevărat pentru toți și se poate verifica: Afară ninge. O părere este ce crede fiecare: Zăpada e cea mai frumoasă! Altcuiva poate nu-i place zăpada.', s: { obiecte: FP } },
  { c: 'B', q: { text: 'Ce propoziție este o părere?', var: ['Merele sunt delicioase.', 'Merele cresc în pomi.', 'Mărul are semințe.'], corect: 'Merele sunt delicioase.', bine: 'Bravo! Delicioase e părerea cuiva. Altcuiva poate nu-i plac merele.', rau: 'Că merele cresc în pomi putem verifica, e un fapt. Delicioase e o părere.' }, s: { obiecte: [{ k: 'em', e: '🍎', x: 312, y: 160, m: 130 }] } },
  { c: 'B', q: { text: 'Ce propoziție este un fapt?', var: ['Săptămâna are șapte zile.', 'Lunea e plictisitoare.', 'Vinerea e minunată.'], corect: 'Săptămâna are șapte zile.', bine: 'Corect! Oricine poate număra zilele săptămânii.', rau: 'Șapte zile are săptămâna pentru toți, e un fapt. Plictisitoare e o părere.' }, s: { obiecte: [{ k: 'em', e: '📅', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'O părere e mai puternică dacă are motive. Ascultă: Cred că ar trebui să avem mai mult sport. În primul rând, mișcarea ne face sănătoși. În al doilea rând, învățăm să lucrăm în echipă.', s: { obiecte: MOTIVE } },
  { c: 'C', poza: 'bucuros', t: 'Eu cred că ar trebui să citim o poveste în fiecare zi. În primul rând, aflăm cuvinte noi. În al doilea rând, ne liniștim.', s: { obiecte: cu(MOTIVE, ['m1', 'm2'], { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când auzim părerea altcuiva, putem fi de acord sau nu. Spunem: Sunt de acord, pentru că… sau: Nu sunt de acord, pentru că…', s: { obiecte: [...ACORD.map((o) => ({ ...o, bg: o.k === 'da' ? '#bbf7d0' : '#fecdd3' })), { k: 'em', e: '🧒💬👧', x: 312, y: 280, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Nu spunem: Ce prostie! Spunem părerea noastră fără să jignim. Ne putem chiar schimba părerea, dacă auzim un motiv bun.', s: { obiecte: [{ k: 'r1', w: 'Ce prostie!', box: true, tai: true, m: 28, x: 312, y: 120 }, { k: 'r2', w: 'Eu cred altfel, pentru că…', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'Colegul spune: Vara e cel mai bun anotimp. Tu crezi altfel. Ce spui?', var: ['Eu prefer iarna.', 'Ce prostie!', 'Taci, nu știi!'], corect: 'Eu prefer iarna.', bine: 'Bravo! Ți-ai spus părerea fără să-l jignești. Acum spune-i și de ce.', rau: 'Spunem politicos ce credem: Eu prefer iarna, pentru că…' }, s: { obiecte: [{ k: 'em', e: '☀️', x: 200, y: 160, m: 110 }, { k: 'e2', e: '❄️', x: 424, y: 160, m: 110 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'O idee este o propunere pentru toți. O începem cu: Am o idee! Hai să… sau: Ce-ar fi să…? De exemplu: Ce-ar fi să plantăm flori în curtea școlii?', s: { obiecte: [{ k: 'em', e: '💡🌷', x: 312, y: 110, m: 90 }, ...randCuv([['i1', 'Am o idee! Hai să…'], ['i2', 'Ce-ar fi să…?']], 270, { m: 22 })] } },
  { c: 'C', poza: 'bucuros', t: 'Am o idee! Ce-ar fi să facem un colț de lectură în clasă? Fiecare aduce o carte de acasă.', s: { obiecte: [{ k: 'em', e: '📚🛋️', x: 312, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Cum propui o idee colegilor?', var: ['Ce-ar fi să…?', 'Faceți cum zic eu!', 'Nu vreau nimic.'], corect: 'Ce-ar fi să…?', bine: 'Corect! O propunere îi invită pe toți să se gândească.', rau: 'O idee o propunem, nu o impunem: Ce-ar fi să…?' } },
  { c: 'B', poza: 'arata', t: 'O solicitare este o cerere serioasă, pentru noi sau pentru clasă. Spunem clar ce dorim și de ce: Doamnă învățătoare, vă rugăm să facem o expoziție cu desene, pentru că vrem să le arătăm părinților.', s: { obiecte: coloanaCuv([['s1', 'Doamnă învățătoare,'], ['s2', 'vă rugăm să facem o expoziție,'], ['s3', 'pentru că vrem să o vadă părinții.']], 120, { m: 20 }, 80) } },
  { c: 'B', q: { text: 'Ce are în plus o solicitare bună?', var: ['motivul', 'un strigăt', 'o glumă'], corect: 'motivul', bine: 'Bravo! Când spunem de ce, cererea e mai ușor de înțeles.', rau: 'O solicitare bună spune și motivul, cu pentru că.' }, s: { obiecte: [{ k: 's3', w: 'pentru că…', box: true, bg: '#fde68a', lumina: true, m: 30, x: 312, y: 200 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum spunem ce gândim.', s: { obiecte: [], card: { titlu: '⭐ Părerea mea', randuri: ['Fapt: se poate verifica. Părere: ce cred eu.', 'Părerea are motive: în primul rând…', 'Idee: Ce-ar fi să…? Solicitare: …, pentru că…'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Faptul se poate verifica, părerea o susținem cu motive, iar ideile le propunem politicos.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce propoziție este o părere?', null, 'Pisicile sunt drăguțe.', ['Pisica are patru labe.', 'Pisica bea lapte.']),
    e('Ce propoziție este un fapt?', null, 'Apa îngheață la frig.', ['Iarna e minunată.', 'Gheața e plictisitoare.']),
    e('Cu ce cuvinte spui primul motiv?', null, 'În primul rând', ['La revedere', 'Te rog frumos']),
    e('Nu ești de acord cu un coleg. Ce spui?', null, 'Eu cred altfel.', ['Ce prostie!', 'Taci!']),
    e('Cum începe o idee pentru toți?', null, 'Ce-ar fi să…?', ['Dă-mi!', 'Nu vreau.']),
    e('Ce cuvinte arată motivul unei solicitări?', null, 'pentru că', ['bună ziua', 'pa']),
  ];
}
