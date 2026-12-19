// Științe ale naturii, clasa a IV-a: Soarele – sursă de căldură și lumină (viața plantelor și a animalelor, circuitul apei),
// siguranța (nu privim direct la Soare, nici prin ochelari de soare obișnuiți; ne ferim pielea); mișcările Pământului: rotația
// în jurul axei (cam 24 de ore, de la vest spre est, ziua și noaptea, Soarele răsare la est și apune la vest) și revoluția în
// jurul Soarelui, pe orbită (365 de zile și un sfert, un an); modelul cu lanterna și globul. Anotimpurile: altă lecție.
// Profesor: Labo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-soarele-zi-noapte', titlu: 'Soarele și mișcările Pământului: ziua și noaptea', icon: '🌗', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-soarele-zi-noapte'] };
export const CAPITOLE = ['Pornim', 'Lumină și căldură', 'Rotația', 'Revoluția', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, bg, m, x, y, ...(c ? { c } : {}) });
const ob = (k, e, l, x, y = 150, m = 84, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });

const DOUA = [ob('pm', '🌍', 'Pământul', 312, 130, 120), et('m1', '↻ se rotește în jurul axei sale', 170, 290, '#bbf7d0', 18), et('m2', '◯ se învârte în jurul Soarelui', 460, 290, '#bfdbfe', 18)];
const SURSA = [ob('soare', '☀️', 'Soarele: sursă de lumină și căldură', 160, 150, 150), ob('luna', '🌕', 'Luna: doar luminată', 470, 150, 70)];
const VIATA = [
  ob('soare', '☀️', '', 312, 60, 70),
  ob('v1', '🌱', 'plantele își fac hrana', 90, 200, 70), ob('v2', '🐄', 'animalele mănâncă plante', 240, 200, 70),
  ob('v3', '💧', 'apa se evaporă', 390, 200, 70), ob('v4', '🌡️', 'aerul și solul se încălzesc', 540, 200, 70),
  et('vv', 'Fără Soare, pe Pământ n-ar exista viață.', 312, 330, '#fde68a', 20),
];
const OCHI = [ob('soare', '☀️', '', 110, 140, 100), ob('o1', '👀', '', 280, 140, 70, { tai: true }), ob('o2', '🕶️', 'nici cu ochelari de soare', 420, 140, 70, { tai: true }), ob('o3', '🔭', 'nici prin binoclu', 550, 140, 60, { tai: true }), et('oo', 'Nu ne uităm niciodată direct la Soare!', 312, 300, '#fecdd3', 22)];
const PIELE = [ob('p1', '👒', 'pălărie', 100, 150, 76), ob('p2', '🧴', 'cremă de protecție', 240, 150, 76), ob('p3', '🚰', 'apă', 384, 150, 76), ob('p4', '🌳', 'umbră', 524, 150, 76)];
const AXA = [
  { k: 'axa', w: '│', x: 312, y: 180, m: 260, c: '#fca5a5' },
  ob('glob', '🌍', '', 312, 180, 150),
  { k: 'rot', w: '↻', x: 312, y: 180, m: 200, c: '#fef9c3' },
  et('pn', 'Polul Nord', 470, 50, '#bfdbfe', 20), et('ps', 'Polul Sud', 470, 320, '#e0e7ff', 20),
];
// modelul cu lanterna și globul; `stea` = locul steluței lipite pe România
const MODEL = (stea, alt = []) => [
  ob('lan', '🔦', 'lanterna = Soarele', 80, 150, 90),
  { k: 'raze', w: '〰〰', x: 185, y: 150, m: 36, c: '#fef08a' },
  ob('glob', '🌍', 'globul = Pământul', 360, 150, 150),
  { k: 'stea', e: '⭐', m: 30, ...stea },
  et('zi', 'ZI', 300, 300, '#fde047', 22), et('no', 'NOAPTE', 430, 300, '#1e3a8a', 22, '#ffffff'),
  ...alt,
];
const CER = [
  et('est', 'EST', 70, 330, '#fed7aa', 22), ob('r1', '🌅', 'răsărit', 120, 250, 70),
  ob('r2', '☀️', 'amiază', 312, 80, 80), ob('r3', '🌇', 'apus', 504, 250, 70), et('vest', 'VEST', 554, 330, '#fed7aa', 22),
  et('sens', 'Pământul se rotește de la vest spre est.', 312, 380, '#bbf7d0', 18),
];
// orbita: puncte pe o elipsă în jurul Soarelui
const orbita = () => Array.from({ length: 16 }, (_, i) => ({ k: `o${i}`, w: '•', m: 16, c: '#94a3b8', x: Math.round(312 + 230 * Math.cos((i * Math.PI) / 8)), y: Math.round(185 + 130 * Math.sin((i * Math.PI) / 8)) }));
const REVOLUTIE = [...orbita(), ob('soare', '☀️', 'Soarele', 312, 185, 100), ob('pm', '🌍', 'Pământul', 542, 185, 50), et('ro', 'orbita', 312, 30, '#f8fafc', 18)];
const COMPAR = [
  et('h1', 'ROTAȚIA', 160, 60, '#bbf7d0', 24), et('h2', 'REVOLUȚIA', 464, 60, '#bfdbfe', 24),
  et('a1', 'în jurul axei', 160, 140, '#f8fafc', 20), et('b1', 'în jurul Soarelui', 464, 140, '#f8fafc', 20),
  et('a2', 'cam 24 de ore', 160, 210, '#f8fafc', 20), et('b2', '365 de zile și un sfert', 464, 210, '#f8fafc', 20),
  et('a3', 'ziua și noaptea', 160, 280, '#fde68a', 20), et('b3', 'anul', 464, 280, '#fde68a', 20),
  et('an', 'anotimpurile: într-o altă lecție', 312, 360, '#e9d5ff', 18),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm de ce Soarele este atât de important pentru viață și cum se mișcă Pământul nostru. Din mișcările lui vin ziua, noaptea și anul.', s: { obiecte: [ob('soare', '☀️', 'Soarele', 180, 150, 130), ob('pm', '🌍', 'Pământul', 450, 150, 100)] } },
  { c: 'C', poza: 'gandeste', t: 'Știu că Pământul se mișcă. Dar de ce eu nu simt nimic?' },
  { c: 'B', poza: 'arata', t: 'Pentru că ne mișcăm odată cu el, lin, fără zdruncinături, ca într-un tren foarte liniștit. Pământul face două mișcări în același timp: se rotește în jurul axei sale și se învârte în jurul Soarelui.', s: { obiecte: DOUA } },

  // Lumină și căldură
  { cap: 1, c: 'B', poza: 'arata', t: 'Soarele este o stea: un corp ceresc care produce singur lumină și căldură. De aceea spunem că el este o sursă de lumină și de căldură. Luna și planetele nu au lumina lor: ele sunt doar luminate de Soare.', s: { obiecte: SURSA } },
  { c: 'B', poza: 'arata', t: 'Lumina și căldura Soarelui țin viața pe Pământ. Plantele își fac hrana în frunze, cu ajutorul luminii, iar animalele și oamenii se hrănesc cu plante. Căldura Soarelui încălzește aerul, solul și apa și pune în mișcare circuitul apei în natură.', s: { obiecte: VIATA } },
  { c: 'B', q: { text: 'Ce s-ar întâmpla cu plantele fără lumina Soarelui?', var: ['nu și-ar mai putea face hrana', 'ar crește mai repede', 'ar înflori mai des'], corect: 'nu și-ar mai putea face hrana', bine: 'Bravo! Plantele își fac hrana doar la lumină. Fără ele, nici animalele n-ar avea ce mânca.', rau: 'Plantele își fac hrana în frunze, cu ajutorul luminii. Fără lumina Soarelui, s-ar ofili și ar muri.' } },
  { c: 'B', poza: 'arata', t: 'Lumina Soarelui este atât de puternică, încât ne poate răni ochii pentru totdeauna. De aceea nu ne uităm niciodată direct la Soare. Nici prin ochelari de soare obișnuiți, nici prin binoclu sau lupă.', s: { obiecte: OCHI } },
  { c: 'B', poza: 'arata', t: 'Ne ferim și pielea. Vara, în mijlocul zilei, purtăm pălărie, ne dăm cu cremă de protecție solară, bem apă și stăm cât mai mult la umbră.', s: { obiecte: PIELE } },
  { c: 'B', q: { text: 'Poți privi direct la Soare prin ochelari de soare obișnuiți?', var: ['nu, niciodată', 'da, puțin', 'da, dacă sunt negri'], corect: 'nu, niciodată', bine: 'Corect! Ochelarii de soare ne apără doar de lumina din jur. Ei nu ne apără ochii dacă ne uităm direct la Soare.', rau: 'Ochelarii de soare obișnuiți nu ne apără ochii de lumina directă a Soarelui. Nu ne uităm niciodată direct la el.' } },

  // Rotația
  { cap: 2, c: 'B', poza: 'arata', t: 'Prima mișcare se numește rotație. Pământul se rotește în jurul axei sale, o linie închipuită care trece prin Polul Nord și prin Polul Sud. O rotație completă durează cam douăzeci și patru de ore: o zi întreagă.', s: { obiecte: AXA, creta: ['rotația: cam 24 de ore'], cretaY: 375 } },
  { c: 'B', poza: 'arata', t: 'Facem modelul cu lanterna și globul, într-o cameră întunecată, cu un adult. Lanterna este Soarele. Ea luminează doar jumătatea globului dinspre ea: acolo este zi. Pe cealaltă jumătate, în umbră, este noapte.', s: { obiecte: MODEL({ x: 300, y: 150 }), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Lipesc o steluță pe România și rotesc globul încet. Steluța trece din lumină în umbră, apoi iar în lumină!', s: { obiecte: MODEL({ x: 420, y: 150 }) } },
  { c: 'B', poza: 'arata', t: 'Exact așa trecem și noi prin zi și prin noapte. Pământul se rotește de la vest spre est. De aceea, dimineața, Soarele ne apare la est, urcă pe cer până la amiază și seara apune la vest. Soarele doar pare că se plimbă: de fapt, ne rotim noi.', s: { obiecte: CER } },
  { c: 'B', q: { text: 'Steluța de pe glob trece din umbră în lumină. Ce moment al zilei este pentru ea?', var: ['răsăritul', 'apusul', 'miezul nopții'], corect: 'răsăritul', bine: 'Bravo! Când locul nostru intră în lumina Soarelui, la noi răsare Soarele.', rau: 'Trecerea din umbră în lumină este răsăritul. Apusul este trecerea din lumină în umbră.' }, s: { obiecte: MODEL({ x: 300, y: 150, lumina: true }) } },
  { c: 'B', q: { text: 'Cât durează o rotație completă a Pământului?', var: ['cam douăzeci și patru de ore', 'cam douăsprezece ore', 'un an'], corect: 'cam douăzeci și patru de ore', bine: 'Corect! O rotație durează cam douăzeci și patru de ore, o zi întreagă, cu zi și cu noapte.', rau: 'Douăsprezece ore ar fi doar o parte din zi. O rotație completă durează cam douăzeci și patru de ore.' } },

  // Revoluția
  { cap: 3, c: 'B', poza: 'arata', t: 'A doua mișcare se numește revoluție. Pământul se învârte în jurul Soarelui, pe un drum numit orbită. Un ocol complet durează trei sute șaizeci și cinci de zile și un sfert: acesta este un an.', s: { obiecte: REVOLUTIE } },
  { c: 'B', poza: 'arata', t: 'În model, purtăm globul încet în jurul lanternei, pe un cerc mare, și în același timp îl rotim mereu. Un ocol întreg în jurul lanternei înseamnă un an. În acest timp, globul se rotește de trei sute șaizeci și cinci de ori.', s: { obiecte: REVOLUTIE, creta: ['1 an = 365 de zile și un sfert'], cretaY: 375 } },
  { c: 'B', q: { text: 'Cât durează revoluția Pământului în jurul Soarelui?', var: ['un an', 'o zi', 'o lună'], corect: 'un an', bine: 'Bravo! Un ocol complet în jurul Soarelui durează un an: trei sute șaizeci și cinci de zile și un sfert.', rau: 'O zi durează rotația. Ocolul complet în jurul Soarelui, adică revoluția, durează un an.' } },
  { c: 'B', poza: 'arata', t: 'Ține minte diferența. Rotația este învârtirea în jurul axei proprii și ne dă ziua și noaptea. Revoluția este drumul în jurul Soarelui și ne dă anul. Despre anotimpuri, care țin și ele de drumul acesta, aflăm într-o altă lecție.', s: { obiecte: COMPAR, creta: [] } },
  { c: 'B', q: { text: 'Cam câte rotații face Pământul într-un an?', var: [365, 12, 24], corect: 365, bine: 'Perfect! Câte o rotație în fiecare zi, deci cam trei sute șaizeci și cinci de rotații într-un an.', rau: 'Pământul face o rotație în fiecare zi. Un an are trei sute șaizeci și cinci de zile, deci cam tot atâtea rotații.' } },
  { c: 'C', poza: 'bucuros', t: 'Deci în fiecare zi mă rotesc o dată cu Pământul, iar de la o zi de naștere la următoarea, Pământul face un ocol întreg în jurul Soarelui!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Soare și mișcările Pământului.', s: { obiecte: [], card: { titlu: '⭐ Soarele și mișcările Pământului', randuri: ['Soarele este o stea, sursă de lumină și căldură.', 'Nu privim direct la Soare, nici prin ochelari de soare.', 'Rotația: în jurul axei, cam 24 de ore, ziua și noaptea.', 'Revoluția: în jurul Soarelui, 365 de zile și un sfert, un an.', 'Soarele răsare la est și apune la vest.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Rotația, în jurul axei, durează cam o zi și ne dă ziua și noaptea. Revoluția, în jurul Soarelui, durează un an.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este Soarele pentru Pământ?', null, 'sursă de lumină și căldură', ['un satelit', 'o planetă'], 'Soarele este o stea: produce singur lumină și căldură.'),
    e('Ce mișcare a Pământului ne dă ziua și noaptea?', null, 'rotația', ['revoluția']),
    e('Ce mișcare a Pământului durează un an?', null, 'revoluția', ['rotația']),
    e('În ce parte apune Soarele?', null, 'la vest', ['la est', 'la nord'], 'Soarele răsare la est și apune la vest, pentru că Pământul se rotește de la vest spre est.'),
    e('Cum se numește drumul Pământului în jurul Soarelui?', null, 'orbită', ['axă', 'pol'], 'Pământul se învârte în jurul Soarelui pe orbita lui.'),
    e('Este bine să privești Soarele prin binoclu?', null, 'nu, niciodată', ['da, puțin', 'da, dimineața'], 'Binoclul strânge și mai multă lumină și ne poate răni ochii pentru totdeauna.'),
  ];
}
