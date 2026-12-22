// Opțional „Comunicare relațională”, clasa a II-a: Tipurile de mesaje verbale (pozitive, negative);
// emițătorul și receptorul. Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-comunicare-emitator-receptor', titlu: 'Mesaje pozitive și negative. Emițătorul și receptorul', icon: '📨', clasa: 2, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-comunicare-relationala-mesaje-emitator-receptor'] };
export const CAPITOLE = ['Pornim', 'Cine trimite', 'Mesaje bune', 'Schimbăm mesajul', 'Regula'];

const DRUM = [
  { k: 'em', e: '🧒', l: 'emițătorul', x: 110, y: 140, m: 96 },
  { k: 'mesaj', e: '💬', l: 'mesajul', x: 312, y: 120, m: 80 },
  { k: 'rec', e: '👧', l: 'receptorul', x: 514, y: 140, m: 96 },
];
const POZ = { k: 'poz', w: '😊 Ai desenat frumos!', box: true, bg: '#bbf7d0', m: 28, x: 312, y: 130 };
const NEG = { k: 'neg', w: '😞 Nu știi nimic!', box: true, bg: '#fecdd3', m: 28, x: 312, y: 240 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi vorbim despre mesaje: cine le trimite, cine le primește și cum ne fac să ne simțim.', s: { obiecte: [{ k: 'plic', e: '📨', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Mesaje? Ca acelea de pe telefon?' },
  { c: 'B', poza: 'arata', t: 'Și acelea. Dar un mesaj este orice spunem cuiva: o vorbă, o întrebare, o rugăminte, o poveste.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cel care spune mesajul se numește emițător. El trimite mesajul.', s: { obiecte: cu(DRUM, 'em', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cel care primește mesajul se numește receptor. El ascultă sau citește mesajul.', s: { obiecte: cu(DRUM, 'rec', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi rolurile se schimbă. Receptorul răspunde și devine emițător. Așa se face un dialog.', s: { obiecte: [{ ...DRUM[0], l: 'receptorul' }, { ...DRUM[1], e: '🔁' }, { ...DRUM[2], l: 'emițătorul' }] } },
  { c: 'B', q: { text: 'Mama îți spune: „Vino la masă!” Cine este emițătorul?', rostit: 'Mama îți spune: Vino la masă! Cine este emițătorul?', var: ['mama', 'eu', 'masa'], corect: 'mama', bine: 'Corect! Mama trimite mesajul, deci ea este emițătorul. Tu ești receptorul.', rau: 'Emițătorul este cel care spune mesajul. Aici, mama vorbește, iar tu asculți.' }, s: { obiecte: DRUM } },
  { c: 'B', q: { text: 'Cum se numește cel care primește mesajul?', var: ['receptor', 'emițător', 'mesaj'], corect: 'receptor', bine: 'Bravo! Cel care primește mesajul este receptorul.', rau: 'Cel care trimite este emițătorul. Cel care primește este receptorul.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Mesajele pot fi de două feluri. Mesajele pozitive încurajează, laudă sau mulțumesc. Ele ne bucură.', s: { obiecte: [POZ] } },
  { c: 'B', poza: 'arata', t: 'Mesajele negative critică urât, jignesc sau descurajează. Ele ne întristează sau ne supără.', s: { obiecte: [POZ, NEG] } },
  { c: 'C', poza: 'gandeste', t: 'Odată un coleg mi-a spus că desenez urât. M-am simțit rău toată ziua.' },
  { c: 'B', poza: 'arata', t: 'Te înțeleg. Vezi cât de mult contează un mesaj? Receptorul simte ce îi spunem. De aceea alegem cu grijă cuvintele.' },
  { c: 'B', q: { text: 'Care este un mesaj pozitiv?', var: ['Mulțumesc că m-ai ajutat!', 'Pleacă de aici!', 'Ești cel mai slab!'], corect: 'Mulțumesc că m-ai ajutat!', bine: 'Perfect! Mulțumirea este un mesaj pozitiv, care bucură.', rau: 'Mesajul pozitiv bucură. Celelalte două jignesc, deci sunt negative.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Un mesaj negativ se poate schimba într-unul pozitiv. În loc de nu știi nimic, putem spune: hai să lucrăm împreună!', s: { obiecte: [{ ...NEG, x: 312, y: 110 }, { k: 'sag', e: '⬇️', x: 312, y: 180, m: 50 }, { k: 'nou', w: '😊 Hai să lucrăm împreună!', box: true, bg: '#bbf7d0', m: 28, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Chiar și când nu ne place ceva, putem spune frumos. În loc de e urât, spunem: aș fi pus mai multă culoare aici.', s: { obiecte: coloanaCuv([['n1', '😞 E urât!'], ['p1', '😊 Aș pune mai multă culoare.']], 130, {}, 110) } },
  { c: 'B', q: { text: 'Cum spui mai frumos „Ce lent ești!”?', rostit: 'Cum spui mai frumos: Ce lent ești?', var: ['Te aștept, nu te grăbi!', 'Ești cel mai lent!', 'Nu mai vreau cu tine!'], corect: 'Te aștept, nu te grăbi!', bine: 'Minunat! Așa celălalt se simte ajutat, nu certat.', rau: 'Un mesaj pozitiv îl ajută pe celălalt. Te aștept, nu te grăbi sună prietenos.' }, s: { obiecte: [] } },
  { c: 'C', poza: 'bucuros', t: 'Atunci azi încerc să trimit doar mesaje care bucură!' },
  { c: 'B', poza: 'arata', t: 'Bună idee! Iată o provocare: azi spune trei mesaje pozitive celor din familie. Seara, observă cum s-au simțit.', s: { obiecte: rand([['m1', '💛', 'mulțumesc'], ['m2', '🌟', 'bravo'], ['m3', '🤗', 'mi-e drag']], 150, { m: 90 }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare mesaj ajunge la cineva care simte.', s: { obiecte: [], card: { titlu: '⭐ Mesajele', randuri: ['📤 Emițătorul trimite mesajul', '📥 Receptorul primește mesajul', '😊 Aleg mesaje pozitive, care bucură'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Emițătorul trimite mesajul, receptorul îl primește. Mesajele pozitive bucură, cele negative rănesc.' });
  return [
    e('Cel care trimite mesajul este...', 'emițătorul', ['receptorul', 'plicul']),
    e('Cel care primește mesajul este...', 'receptorul', ['emițătorul', 'poștașul']),
    e('„Bravo, ai reușit!” este un mesaj...', 'pozitiv', ['negativ'], 'Bravo, ai reușit! este un mesaj...'),
    e('„Ești cel mai slab!” este un mesaj...', 'negativ', ['pozitiv'], 'Ești cel mai slab! este un mesaj...'),
    e('Un mesaj pozitiv ne face să ne simțim...', 'bucuroși', ['triști', 'speriați']),
    e('Bunicul îți citește o poveste. Tu ești...', 'receptorul', ['emițătorul', 'cartea']),
    e('Când răspunzi, devii...', 'emițător', ['receptor', 'spectator']),
    e('În loc de „Nu știi nimic!” spunem...', 'Hai să lucrăm împreună!', ['Pleacă!', 'Ești slab!'], 'În loc de Nu știi nimic, spunem...'),
    e('Care mesaj este pozitiv?', 'Mulțumesc!', ['Lasă-mă!', 'Nu-mi pasă!']),
  ];
}
