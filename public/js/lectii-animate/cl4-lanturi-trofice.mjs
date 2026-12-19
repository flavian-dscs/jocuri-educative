// Științe ale naturii, clasa a IV-a: Relații de hrănire – producătorii (plantele își fac singure hrana), consumatorii
// (ierbivore, carnivore, omnivore), descompunătorii (ciupercile și viețuitoarele foarte mici; râmele ajută); lanțul trofic
// și săgeata „este mâncat de”; lanțuri din pajiște, pădure și apă; ce se întâmplă dacă dispare sau slăbește o verigă.
// Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-lanturi-trofice', titlu: 'Cine pe cine mănâncă? Lanțuri trofice simple', icon: '🦊', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-lanturi-trofice'] };
export const CAPITOLE = ['Pornim', 'Cine produce, cine consumă', 'Lanțul trofic', 'O verigă lipsă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
// un lanț trofic pe tablă: verigile la distanțe egale, cu o săgeată între ele; [emoji sau null, eticheta]
const lant = (p, verigi, y = 160, m = 70) => {
  const dx = 624 / verigi.length;
  return verigi.flatMap(([e, l], i) => [
    e ? ob(`${p}${i}`, e, l, Math.round(dx * (i + 0.5)), y, m) : et(`${p}${i}`, l, Math.round(dx * (i + 0.5)), y, '#dbeafe', 18),
    ...(i < verigi.length - 1 ? [{ k: `${p}s${i}`, w: '➜', x: Math.round(dx * (i + 1)), y, m: 34, c: '#16a34a' }] : []),
  ]);
};

const PRODUCATOR = [
  ob('pl', '🌿', 'iarba', 170, 170, 130),
  ob('so', '☀️', 'lumină', 400, 80, 56), ob('ap', '💧', 'apă', 480, 170, 56), ob('ae', '💨', 'aer', 400, 260, 56),
  et('pd', 'PRODUCĂTORII: plantele', 312, 350, '#bbf7d0', 22),
];
const CONSUMATORI = [
  et('c1', 'ierbivore', 112, 50, '#bbf7d0'), et('c2', 'carnivore', 312, 50, '#fecaca'), et('c3', 'omnivore', 512, 50, '#fde68a'),
  ob('c1a', '🐇', 'iepurele', 112, 140, 60), ob('c1b', '🦌', 'căprioara', 112, 240, 60), ob('c1c', '🦗', 'lăcusta', 112, 335, 50),
  ob('c2a', '🐺', 'lupul', 312, 140, 60), ob('c2b', '🦉', 'bufnița', 312, 240, 60), ob('c2c', '🐟', 'știuca', 312, 335, 50),
  ob('c3a', '🐻', 'ursul', 512, 140, 60), ob('c3b', '🐗', 'mistrețul', 512, 240, 60), ob('c3c', '🧒', 'omul', 512, 335, 50),
];
const DESCOMPUNATORI = [
  ob('d1', '🍂', 'frunze căzute', 112, 130, 80), ob('d2', '🍄', 'ciupercile', 312, 130, 80), ob('d3', '🪱', 'râmele ajută', 512, 130, 80),
  et('d4', 'DESCOMPUNĂTORII: resturile devin pământ hrănitor', 312, 290, '#e5e7eb', 19),
];
const PAJISTE = lant('pj', [['🌿', 'iarba'], ['🐇', 'iepurele'], ['🦊', 'vulpea']], 150, 90);
const SAGEATA = [...PAJISTE, et('sg', '➜ se citește: „este mâncat de”', 312, 300, '#bbf7d0', 22)];
const PADURE = lant('pd', [['🌳', 'ghindele stejarului'], ['🐁', 'șoarecele de pădure'], ['🦉', 'bufnița']], 150, 84);
const APA = lant('ap', [['🌿', 'algele'], [null, 'puricii de apă'], ['🐟', 'peștișorii'], ['🐟', 'știuca']], 160, 70).map((o) => (o.k === 'ap3' ? { ...o, m: 100 } : o));
const LIPSA = [
  ob('l1', '🌿', 'iarba: mâncată toată', 112, 150, 80), ob('l2', '🐇', 'iepuri foarte mulți', 312, 150, 80),
  ob('l3', '🦊', 'vulpile: lipsesc', 512, 150, 80), et('l4', 'o verigă lipsă schimbă tot lanțul', 312, 300, '#fecaca', 20),
].map((o) => (o.k === 'l3' ? { ...o, tai: true } : o));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Fiecare viețuitoare are nevoie de hrană. Azi aflăm cine pe cine mănâncă în natură și cum se leagă viețuitoarele între ele, ca verigile unui lanț.' },
  { c: 'C', poza: 'gandeste', t: 'Eu mănânc pâine și mere. Iepurele mănâncă iarbă. Dar iarba ce mănâncă?' },

  // Cine produce, cine consumă
  { cap: 1, c: 'B', poza: 'arata', t: 'Iarba nu mănâncă nimic! Plantele își fac singure hrana, în frunzele verzi, cu lumina soarelui, cu apă și cu aer. De aceea le numim producători: ele produc hrana.', s: { obiecte: PRODUCATOR } },
  { c: 'B', poza: 'arata', t: 'Animalele nu-și pot face singure hrana. O iau mâncând plante sau alte animale, de aceea le numim consumatori. Ele sunt de trei feluri.', s: { obiecte: CONSUMATORI.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Ierbivorele mănâncă plante: iepurele, căprioara, lăcusta. Carnivorele mănâncă alte animale: lupul, bufnița, știuca. Omnivorele mănâncă și plante, și animale: ursul, mistrețul și omul.', s: { obiecte: CONSUMATORI } },
  { c: 'B', q: { text: 'Ursul mănâncă zmeură, miere, rădăcini și pești. Ce fel de consumator este?', var: ['omnivor', 'ierbivor', 'carnivor'], corect: 'omnivor', bine: 'Bravo! Ursul mănâncă și plante, și animale, deci este omnivor.', rau: 'Zmeura și rădăcinile sunt plante, iar peștii sunt animale. Cine mănâncă de toate este omnivor.' }, s: { obiecte: cu(CONSUMATORI, 'c3a', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai există o echipă, mai puțin văzută: descompunătorii. Ciupercile și viețuitoare atât de mici că nu le vedem cu ochiul liber transformă frunzele căzute și resturile de plante și animale în pământ hrănitor. Râmele le ajută.', s: { obiecte: DESCOMPUNATORI } },
  { c: 'B', q: { text: 'Ce fac descompunătorii cu frunzele căzute?', var: ['le transformă în pământ', 'le duc în cuib', 'le fac din nou verzi'], corect: 'le transformă în pământ', bine: 'Corect! Frunzele devin pământ hrănitor, din care plantele cresc din nou.', rau: 'Descompunătorii transformă frunzele căzute în pământ hrănitor. Din el, plantele iau hrană pentru creștere.' }, s: { obiecte: cu(DESCOMPUNATORI, 'd2', { lumina: true }) } },

  // Lanțul trofic
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum legăm viețuitoarele. Pe pajiște, iarba este mâncată de iepure, iar iepurele este mâncat de vulpe. Așa se formează un lanț trofic, adică un lanț al hranei.', s: { obiecte: PAJISTE } },
  { c: 'B', poza: 'arata', t: 'Între verigi desenăm o săgeată, care se citește este mâncat de. Săgeata pleacă de la hrană și arată spre cel care o mănâncă.', s: { obiecte: SAGEATA } },
  { c: 'C', poza: 'bucuros', t: 'Deci săgeata merge pe drumul hranei: de la iarbă la iepure și de la iepure la vulpe!' },
  { c: 'B', q: { text: 'Spre cine arată săgeata dintre iepure și vulpe?', var: ['spre vulpe', 'spre iepure'], corect: 'spre vulpe', bine: 'Bravo! Iepurele este mâncat de vulpe, deci săgeata arată spre vulpe.', rau: 'Săgeata arată mereu spre cel care mănâncă. Iepurele este mâncat de vulpe, deci săgeata arată spre vulpe.' }, s: { obiecte: cu(SAGEATA, 'pjs1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și pădurea are lanțurile ei. Ghindele stejarului sunt mâncate de șoarecele de pădure, iar șoarecele este mâncat de bufniță. Prima verigă este mereu o plantă, adică un producător.', s: { obiecte: PADURE } },
  { c: 'B', poza: 'arata', t: 'În apă, lanțul pornește de la alge. Ele sunt mâncate de purici de apă, animale cât un vârf de ac. Aceștia sunt mâncați de peștișori, iar peștișorii, de știucă.', s: { obiecte: APA } },
  { c: 'B', q: { text: 'Care este prima verigă a lanțului din apă?', var: ['algele', 'știuca', 'peștișorii'], corect: 'algele', bine: 'Corect! Algele sunt plante: își fac singure hrana, deci încep lanțul.', rau: 'Orice lanț începe cu un producător. În apă, producătorii sunt algele.' }, s: { obiecte: cu(APA, 'ap0', { lumina: true }) } },

  // O verigă lipsă
  { cap: 3, c: 'B', poza: 'arata', t: 'Ce se întâmplă dacă dispare o verigă? Să ne închipuim că de pe o pajiște pleacă toate vulpile. Iepurii nu mai sunt vânați și se înmulțesc foarte mult.', s: { obiecte: LIPSA.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Atât de mulți iepuri mănâncă toată iarba. Apoi nu le mai ajunge hrana nici lor. Vulpea nu este rea: așa își hrănește puii și ține numărul iepurilor în echilibru.', s: { obiecte: LIPSA } },
  { c: 'C', poza: 'gandeste', t: 'Deci fiecare verigă are rolul ei, chiar și vânătorii!' },
  { c: 'B', q: { text: 'O secetă usucă iarba pajiștii. Ce se întâmplă cu iepurii?', var: ['nu mai au hrană', 'au mai multă hrană', 'nu se schimbă nimic'], corect: 'nu mai au hrană', bine: 'Bravo! Fără iarbă, iepurii rămân fără hrană. Apoi și vulpile găsesc mai puțini iepuri.', rau: 'Iepurii mănâncă iarbă. Dacă iarba se usucă, ei rămân fără hrană, iar apoi și vulpile.' }, s: { obiecte: PAJISTE } },
  { c: 'B', poza: 'arata', t: 'Așa e: când o verigă slăbește, se simte în tot lanțul, de la un capăt la altul. De aceea ocrotim și plantele, și animalele, chiar și pe cele care nu ne plac.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum se leagă viețuitoarele prin hrană.', s: { obiecte: [], card: { titlu: '⭐ Lanțul trofic', randuri: ['Producătorii: plantele își fac singure hrana.', 'Consumatorii: ierbivore, carnivore, omnivore.', 'Descompunătorii fac din resturi pământ hrănitor.', 'Săgeata înseamnă „este mâncat de”: iarbă → iepure → vulpe.', 'Dacă lipsește o verigă, se schimbă tot lanțul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Lanțul începe cu o plantă, adică un producător. Săgeata se citește: este mâncat de, și arată spre cel care mănâncă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care dintre acestea este producător?', null, 'trifoiul', ['iepurele', 'vulpea'], 'Plantele își fac singure hrana: ele sunt producătorii.'),
    e('Cum se numește un animal care mănâncă doar plante?', null, 'ierbivor', ['carnivor', 'omnivor'], 'Ierbivorele mănâncă plante, carnivorele mănâncă animale, omnivorele mănâncă de toate.'),
    e('Care animal este carnivor?', null, 'lupul', ['căprioara', 'lăcusta'], 'Lupul mănâncă alte animale. Căprioara și lăcusta mănâncă plante.'),
    e('Cum se citește săgeata dintr-un lanț trofic?', null, 'este mâncat de', ['îl mănâncă pe', 'trăiește lângă']),
    e('ghinde ➜ ? ➜ bufniță', 'Completează lanțul din pădure: ghindele sunt mâncate de cine, care apoi este mâncat de bufniță?', 'șoarecele', ['lupul', 'știuca'], 'Șoarecele de pădure mănâncă ghinde, iar bufnița prinde șoareci.'),
    e('Dacă dispar vulpile de pe o pajiște, ce se întâmplă cu iepurii?', null, 'se înmulțesc mult', ['dispar și ei', 'mănâncă vulpi'], 'Fără vulpi, iepurii nu mai sunt vânați și se înmulțesc foarte mult.'),
  ];
}
