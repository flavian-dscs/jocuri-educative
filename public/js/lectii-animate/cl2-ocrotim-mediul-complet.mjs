// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Ocrotim mediile de viață. Ce înseamnă a ocroti;
// reguli în pădure (potecile marcate, liniștea, nu rupem crengi și nu stricăm cuiburi, din pădure luăm doar fotografii);
// plante ocrotite (floarea de colț, bujorul de munte) și animale ocrotite (zimbrul, capra neagră, ursul brun); rezervații
// naturale și parcuri naționale (Retezat, primul parc național din România); la picnic luăm gunoiul cu noi (plasticul
// rămâne sute de ani); folosim mai puțin, refolosim, reciclăm; containerele: galben (plastic și metal), albastru (hârtie
// și carton), verde (sticlă), maro (resturi de mâncare și de plante); capcanele (focul doar cu un adult și stins complet,
// cioburile, fumul în pădure, resturile de mâncare atrag animalele, gunoiul nu se arde și nu se îngroapă); aplicăm:
// sticle și doze la containerul galben. Varianta De bază: cl2-ocrotim-mediul. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-ocrotim-mediul-complet', baza: 'cl2-ocrotim-mediul', titlu: 'Ocrotim natura: în pădure și la picnic', icon: '🏕️', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-ocrotim-mediul'] };
export const CAPITOLE = ['Pornim', 'În pădure', 'Gunoiul și reciclarea', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#bbf7d0', m = 22) => ({ k, w, box: true, m, x, y, bg });
const ob = (k, e, l, x, y, m = 80, alt = {}) => ({ k, e, l, x, y, m, ...alt });
const sir = (e, n) => Array.from({ length: Math.ceil(n / 5) }, (_, i) => e.repeat(Math.min(5, n - i * 5))).join(' ');

// containerele pentru colectarea separată
const CONT = [
  et('cg', 'galben', 90, 80, '#fde047', 24), et('cg2', 'plastic, metal', 90, 140, '#fef9c3', 20),
  et('ca', 'albastru', 240, 80, '#60a5fa', 24), et('ca2', 'hârtie, carton', 240, 140, '#dbeafe', 20),
  et('cv', 'verde', 390, 80, '#4ade80', 24), et('cv2', 'sticlă', 390, 140, '#dcfce7', 20),
  et('cm', 'maro', 540, 80, '#b45309', 24), et('cm2', 'resturi de mâncare', 540, 140, '#fde68a', 18),
];
const cont = (chei) => cu(CONT, chei, { lumina: true });
const OBICEIURI = ['1. folosim mai puțin', '2. refolosim', '3. reciclăm'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm pe larg cum ocrotim natura: în pădure, la picnic și acasă, când aruncăm gunoiul.' },
  { c: 'C', poza: 'bucuros', t: 'Clasa noastră merge sâmbătă în excursie la munte! Abia aștept.' },
  { c: 'B', poza: 'arata', t: 'Atunci pregătim excursia ca niște prieteni ai naturii. Natura este casa plantelor și a animalelor. A ocroti înseamnă a avea grijă de ceva, ca să nu se strice.', s: { obiecte: rand([['n1', '🌲', 'pădurea'], ['n2', '🦌', 'animalele'], ['n3', '🌼', 'florile']], 150, { m: 90 }), creta: ['a ocroti = a avea grijă, a apăra'], cretaY: 320 } },
  { c: 'B', q: { text: 'Ce înseamnă să ocrotim natura?', var: ['să avem grijă de ea', 'să o schimbăm', 'să stăm departe de ea'], corect: 'să avem grijă de ea', bine: 'Bravo! Avem grijă de plante, de animale, de apă și de aer.', rau: 'A ocroti înseamnă a avea grijă de ceva. Putem merge în natură, dar avem grijă de ea.' } },

  // În pădure
  { cap: 1, c: 'B', poza: 'arata', t: 'În pădure mergem doar pe potecile marcate. Semnele colorate de pe copaci și de pe pietre ne arată drumul. Așa nu călcăm plantele mici și nu ne rătăcim.', s: { obiecte: [ob('pc', '🌲', 'poteca marcată', 200, 150, 120), et('mk', 'semn pe copac', 440, 110, '#fecaca'), et('mk2', 'ne arată drumul', 440, 190, '#fde68a')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Vorbim încet și nu punem muzică tare, ca să nu speriem animalele. Nu rupem crengi, nu scrijelim scoarța copacilor și nu stricăm cuiburile sau mușuroaiele de furnici.', s: { obiecte: rand([['r1', '🤫', 'vorbim încet'], ['r2', '🌿', 'nu rupem crengi'], ['r3', '🪺', 'nu stricăm cuiburi']], 150, { m: 84 }) } },
  { c: 'B', poza: 'arata', t: 'Din pădure luăm acasă doar fotografii și amintiri. Florile le lăsăm să crească: o floare ruptă se ofilește repede, iar albinele rămân fără hrană.', s: { obiecte: [ob('fo', '📷', 'luăm fotografii', 190, 150, 100), ob('fl', '🌸', 'lăsăm florile', 434, 150, 100)] } },
  { c: 'B', q: { text: 'Ce aduci acasă din pădure?', var: ['fotografii', 'flori rupte', 'un pui de animal'], corect: 'fotografii', bine: 'Corect! Fotografiile și amintirile nu strică nimic în pădure.', rau: 'Florile și puii rămân în pădure. Acasă aducem doar fotografii și amintiri.' } },
  { c: 'B', poza: 'arata', t: 'Unele plante sunt rare și sunt ocrotite prin lege. Sus pe munte cresc floarea de colț și bujorul de munte. Pe ele nu le culegem niciodată.', s: { obiecte: [ob('fc', '🌼', 'floarea de colț', 190, 150, 110), ob('bm', '🌺', 'bujorul de munte', 434, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'Și unele animale sunt ocrotite. Zimbrul este cel mai mare animal sălbatic de uscat din Europa. Capra neagră sare pe stâncile munților, iar ursul brun trăiește în pădurile Carpaților.', s: { obiecte: rand([['z1', '🦬', 'zimbrul'], ['z2', '🐐', 'capra neagră'], ['z3', '🐻', 'ursul brun']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Locurile în care natura este ocrotită prin lege se numesc rezervații naturale și parcuri naționale. Primul parc național din România este Parcul Național Retezat.', s: { obiecte: [ob('pn', '🏞️', 'Parcul Național Retezat', 312, 140, 130)], creta: ['rezervație naturală, parc național = loc ocrotit prin lege'], cretaY: 320 } },
  { c: 'B', q: { text: 'Ce faci când vezi bujorul de munte?', var: ['îl las să crească', 'îl rup', 'îl duc acasă'], corect: 'îl las să crească', bine: 'Bravo! Bujorul de munte e ocrotit: îl privim, dar nu-l rupem.', rau: 'Bujorul de munte e o plantă ocrotită. Îl privim și îl lăsăm să crească.' }, s: { obiecte: [ob('bm', '🌺', 'bujorul de munte', 312, 150, 120)], creta: [] } },

  // Gunoiul și reciclarea
  { cap: 2, c: 'B', poza: 'arata', t: 'La picnic strângem tot gunoiul în saci și îl luăm cu noi, până la primul coș. Plasticul lăsat în natură nu putrezește: rămâne acolo sute de ani și poate răni animalele.', s: { obiecte: rand([['k1', '🧺', 'picnicul'], ['k2', '🛍️', 'sacul cu gunoi'], ['k3', '🗑️', 'coșul']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Acasă ajutăm natura cu trei obiceiuri bune. Primul: folosim mai puțin, de exemplu o sacoșă de pânză în loc de multe pungi. Al doilea: refolosim, de exemplu un borcan gol devine suport de creioane.', s: { obiecte: [ob('o1', '👜', 'sacoșa de pânză', 190, 140, 100), ob('o2', '🫙', 'borcanul refolosit', 434, 140, 100)], creta: OBICEIURI.slice(0, 2), cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Al treilea obicei este reciclarea. A recicla înseamnă a face lucruri noi din lucruri vechi. Din hârtie veche se face hârtie nouă, iar din sticle vechi se fac sticle noi.', s: { obiecte: [ob('rc', '♻️', 'reciclăm', 312, 140, 120)], creta: OBICEIURI, cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Ca să putem recicla, punem gunoiul în containere diferite. Galben pentru plastic și metal, albastru pentru hârtie și carton, verde pentru sticlă, iar maro pentru resturile de mâncare și de plante.', s: { obiecte: CONT, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc? Doza goală de suc o pun la albastru, cu hârtia, pentru că e ușoară.' },
  { c: 'B', poza: 'arata', t: 'Nu chiar! Doza de suc este din metal, deci merge la galben, cu plasticul și metalul. Contează din ce este făcut obiectul, nu cât de ușor este.', s: { obiecte: [...cont(['cg', 'cg2']), ob('dz', '🥫', 'doza: metal', 90, 260, 70)] } },
  { c: 'B', q: { text: 'În ce container pui un ziar vechi?', var: ['albastru', 'verde', 'galben'], corect: 'albastru', bine: 'Corect! Ziarul e din hârtie, iar hârtia merge la albastru.', rau: 'Ziarul este din hârtie. Hârtia și cartonul merg în containerul albastru.' }, s: { obiecte: [...CONT, ob('zr', '📰', 'ziarul', 312, 260, 70)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: focul. Focul îl face doar un adult, numai în locurile amenajate. La plecare, adultul îl stinge complet, cu apă, până nu mai iese deloc fum. Un foc uitat poate aprinde toată pădurea.', s: { obiecte: [ob('foc', '🔥', '', 190, 150, 100), ob('ad', '🧑', 'doar un adult', 330, 150, 90), ob('ap', '🪣', 'stins cu apă', 480, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'Nici cioburile de sticlă nu le lăsăm în iarbă: Soarele, trecând prin ele, poate aprinde iarba uscată. Dacă vezi fum în pădure, anunți imediat un adult, iar el sună la unu-unu-doi.', s: { obiecte: [ob('cb', '🍾', 'nu lăsăm sticle', 190, 150, 90), ob('fm', '💨', 'fum: anunț un adult', 434, 150, 90)], creta: ['Urgență: 112'], cretaY: 320 } },
  { c: 'B', q: { text: 'Ce faci dacă vezi fum în pădure?', var: ['anunț un adult', 'merg să văd', 'nu spun nimic'], corect: 'anunț un adult', bine: 'Bravo! Adultul sună la numărul de urgență, iar pompierii vin repede.', rau: 'Nu ne apropiem de foc. Anunțăm imediat un adult, care sună la unu-unu-doi.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nici resturile de mâncare nu le lăsăm în natură. Animalele sălbatice se îmbolnăvesc de mâncarea oamenilor și se obișnuiesc să vină după ea. Așa ajung și urșii lângă corturi și case.', s: { obiecte: [ob('rm', '🍗', '', 190, 150, 90, { tai: true }), ob('ur', '🐻', 'ursul vine după mâncare', 434, 150, 100)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: gunoiul nu se arde și nu se îngroapă. Plasticul ars face un fum otrăvitor, iar cel îngropat rămâne în pământ sute de ani.', s: { obiecte: rand([['g1', '🔥', 'nu ardem gunoiul'], ['g2', '🕳️', 'nu îl îngropăm']], 150, { m: 100 }).map((o) => ({ ...o, tai: true })) } },
  { c: 'B', q: { text: 'Ce faci cu sticla de plastic goală, la picnic?', var: ['o iau cu mine', 'o ard în foc', 'o îngrop'], corect: 'o iau cu mine', bine: 'Corect! Acasă o punem în containerul galben, ca să fie reciclată.', rau: 'Plasticul nu se arde și nu se îngroapă. Îl luăm cu noi și îl punem la galben.' } },

  // Aplicăm
  { cap: 4, c: 'B', q: { text: 'La picnic, copiii au strâns 7 sticle de plastic și 6 doze. Câte bucăți pun în containerul galben?', rostit: 'La picnic, copiii au strâns șapte sticle de plastic și șase doze. Câte bucăți pun în containerul galben?', var: [13, 7, 6], corect: 13, bine: 'Bravo! Și plasticul, și metalul merg la galben: șapte plus șase egal treisprezece.', rau: 'Sticlele de plastic și dozele de metal merg toate la galben. Șapte plus șase egal treisprezece.' }, s: { obiecte: [{ k: 'st', e: sir('🧴', 7), x: 312, y: 90, m: 44 }, { k: 'dz2', e: sir('🥫', 6), x: 312, y: 190, m: 44 }, et('cg', 'galben: plastic și metal', 312, 270, '#fde047')], creta: ['7 + 6 = ?'], cretaY: 340 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Merg pe potecă, vorbesc încet, iau gunoiul cu mine și acasă îl pun în containerul potrivit.', s: { obiecte: CONT, creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: în natură suntem musafiri, iar acasă ajutăm natura sortând gunoiul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ocrotim natura', randuri: ['În pădure: pe potecă, în liniște, fără flori rupte.', 'Plantele și animalele ocrotite: nu le deranjăm.', 'Gunoiul îl luăm cu noi; nu îl ardem.', 'Galben: plastic, metal. Albastru: hârtie. Verde: sticlă.', 'Focul îl face doar un adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În natură suntem musafiri: păstrăm liniștea, nu stricăm nimic și luăm gunoiul cu noi. Acasă îl punem în containerul potrivit.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Pe unde mergem în pădure?', null, 'pe potecile marcate', ['prin iarba înaltă', 'oriunde vrem']),
    b('Ce plantă ocrotită crește sus pe munte?', null, 'floarea de colț', ['păpădia', 'urzica'], 'Floarea de colț este ocrotită prin lege și nu se culege.'),
    b('Ce înseamnă a recicla?', null, 'lucruri noi din vechi', ['a arunca totul', 'a ascunde gunoiul'], 'A recicla înseamnă a face lucruri noi din lucruri vechi.'),
    // mediu
    e('În ce container pui o doză goală de suc?', null, 'galben', ['albastru', 'verde'], 'Doza este din metal. Plasticul și metalul merg la galben.'),
    e('În ce container pui o cutie de carton?', null, 'albastru', ['galben', 'maro'], 'Hârtia și cartonul merg la albastru.'),
    e('Care este primul parc național din România?', null, 'Retezat', ['Delta Dunării', 'Câmpia Română'], 'Parcul Național Retezat a fost primul parc național din țară.'),
    // de gândire
    e('Elevii plantează 3 rânduri a câte 5 puieți. Câți puieți plantează?', 'Elevii plantează trei rânduri a câte cinci puieți. Câți puieți plantează?', 15, [8, 10], 'Trei rânduri a câte cinci: cinci, zece, cincisprezece. Adică trei ori cinci.'),
    e('De ce nu lăsăm resturi de mâncare în pădure?', null, 'îmbolnăvesc animalele', ['cresc flori din ele', 'le ia vântul'], 'Mâncarea oamenilor îmbolnăvește animalele sălbatice și le aduce lângă oameni.'),
  ];
}
