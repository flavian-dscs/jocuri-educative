// Opțional „Start în aventura cunoașterii Universului”, clasa a III-a: Dincolo de Sistemul Solar – stelele (nașterea
// și viața lor după mărime), constelațiile (Carul Mare, Steaua Polară), galaxiile (Calea Lactee) și exoplanetele. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-univers-stele-galaxii', titlu: 'Dincolo de Sistemul Solar: stele, constelații, galaxii, exoplanete', icon: '🌌', clasa: 3, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-aventura-universului-exoplanete-galaxii-constelatii'] };
export const CAPITOLE = ['Pornim', 'Viața unei stele', 'Constelațiile', 'Galaxiile', 'Exoplanetele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, m, x, y, bg, ...(c ? { c } : {}) });
const NASTERE = [
  { k: 'neb', e: '🌫️', l: 'nebuloasa', x: 110, y: 160, m: 110 },
  { k: 's1', w: '→', x: 215, y: 160, m: 50, c: '#fef9c3' },
  { k: 'ghem', e: '🔥', l: 'gazul se adună', x: 312, y: 160, m: 90 },
  { k: 's2', w: '→', x: 410, y: 160, m: 50, c: '#fef9c3' },
  { k: 'stea', e: '⭐', l: 'o stea nouă', x: 514, y: 160, m: 110 },
];
const VIATA = [
  et('mica', 'stea mică: arde încet, trăiește foarte mult', 312, 70, '#fde68a', 22),
  et('ca', 'stea ca Soarele: gigantă roșie → pitică albă', 312, 170, '#fed7aa', 22),
  et('mare', 'stea foarte mare: se termină cu o supernovă 💥', 312, 270, '#fecdd3', 22),
];
const st = (k, x, y, m = 34) => ({ k, e: '⭐', x, y, m });
const CARUL = [
  st('c1', 380, 190), st('c2', 470, 175), st('c3', 480, 260), st('c4', 390, 270),
  st('o1', 300, 165), st('o2', 225, 145), st('o3', 150, 160),
  et('lcar', 'carul', 432, 330, '#1e3a8a', 18, '#ffffff'), et('loi', 'oiștea', 225, 210, '#1e3a8a', 18, '#ffffff'),
];
const POLARA = [...CARUL, { k: 'sus', w: '↑', x: 470, y: 100, m: 60, c: '#fef9c3' }, { k: 'polara', e: '🌟', l: 'Steaua Polară: nordul', x: 465, y: 40, m: 44 }];
const GALAXIE = [{ k: 'gal', e: '🌌', l: 'Calea Lactee', x: 200, y: 160, m: 170 }, { k: 'aici', w: '← noi suntem aici, pe un braț', x: 450, y: 160, m: 20, c: '#fef9c3' }];
const TRANZIT = [
  { k: 'stea', e: '🌟', x: 200, y: 160, m: 160 },
  { k: 'exo', e: '🟤', l: 'exoplaneta', x: 200, y: 160, m: 36 },
  et('lum', 'lumina scade puțin', 470, 120, '#fde68a', 22),
  { k: 'tel', e: '🔭', l: 'telescopul', x: 470, y: 250, m: 80 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi zburăm dincolo de Sistemul Solar, printre stele, constelații și galaxii.' },
  { c: 'C', poza: 'gandeste', t: 'Stelele sunt niște luminițe mici, lipite pe cer?', s: { obiecte: rand([['a', '✨', ''], ['b', '⭐', ''], ['c', '✨', '']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Ni se par mici pentru că sunt foarte, foarte departe. De fapt, fiecare stea este un soare: o minge uriașă de gaz fierbinte, care strălucește. Și Soarele nostru este o stea.', s: { obiecte: [{ k: 'soare', e: '☀️', l: 'Soarele: o stea', x: 312, y: 150, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Soarele ni se pare cel mai mare și cel mai luminos doar pentru că este steaua cea mai apropiată de noi.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Stelele se nasc în nori uriași de gaz și praf, numiți nebuloase. Încet, încet, gazul se adună într-un ghem, se încălzește tot mai tare și începe să strălucească. S-a născut o stea!', s: { obiecte: NASTERE } },
  { c: 'B', poza: 'arata', t: 'Viața unei stele depinde de mărimea ei. O stea mică arde încet și trăiește foarte mult. O stea uriașă strălucește puternic, dar își consumă repede gazul.', s: { obiecte: VIATA.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'O stea ca Soarele, la bătrânețe, se umflă și devine o gigantă roșie. Apoi din ea rămâne o stea mică și albă, numită pitică albă. Nu-ți face griji: Soarele mai are de strălucit miliarde de ani.', s: { obiecte: VIATA.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'O stea foarte mare își încheie viața cu o explozie uriașă, numită supernovă. Din praful ei se pot naște apoi alte stele și planete.', s: { obiecte: VIATA } },
  { c: 'B', q: { text: 'Ce este Soarele?', var: ['o stea', 'o planetă', 'o cometă'], corect: 'o stea', bine: 'Bravo! Soarele este o stea, cea mai apropiată de noi.', rau: 'Planetele nu au lumina lor. Soarele strălucește singur: este o stea.' } },
  { c: 'B', q: { text: 'Unde se nasc stelele?', var: ['în nori de gaz și praf', 'pe planete', 'în oceane'], corect: 'în nori de gaz și praf', bine: 'Corect! Stelele se nasc în nebuloase, nori uriași de gaz și praf.', rau: 'Stelele nu se nasc pe planete. Ele se nasc în nebuloase, nori de gaz și praf.' }, s: { obiecte: NASTERE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Demult, oamenii au unit stelele de pe cer cu linii închipuite și au văzut în ele figuri: animale, eroi, obiecte. Aceste grupuri de stele se numesc constelații.', s: { obiecte: CARUL } },
  { c: 'B', poza: 'arata', t: 'Una dintre cele mai ușor de găsit este Ursa Mare. Șapte stele strălucitoare din ea formează Carul Mare: patru fac carul, iar trei fac oiștea.', s: { obiecte: cu(CARUL, ['c1', 'c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pornește de la cele două stele din capătul carului, opus oiștii. Mergi în linie dreaptă, cam de cinci ori distanța dintre ele, și ajungi la Steaua Polară. Ea arată mereu spre nord și i-a ajutat pe călători să nu se rătăcească.', s: { obiecte: cu(POLARA, ['c2', 'c3', 'polara'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este o constelație?', var: ['un grup de stele cu o figură închipuită', 'o singură stea foarte mare', 'o planetă cu inele'], corect: 'un grup de stele cu o figură închipuită', bine: 'Bravo! De exemplu, Carul Mare face parte din constelația Ursa Mare.', rau: 'O constelație nu este o singură stea. Este un grup de stele în care oamenii au închipuit o figură.' }, s: { obiecte: POLARA } },
  { c: 'C', poza: 'gandeste', t: 'Pot să caut și eu Carul Mare pe cer?' },
  { c: 'B', poza: 'arata', t: 'Sigur! Într-o seară senină, ieși cu un adult într-un loc mai întunecat. Lasă-ți ochii câteva minute să se obișnuiască cu întunericul și caută cele șapte stele în formă de car. Acasă, poți face o constelație dintr-un carton negru, în care un adult te ajută să faci găurele.', s: { obiecte: [{ k: 'carton', e: '⬛', x: 220, y: 160, m: 150 }, { k: 'lant', e: '🔦', l: 'cu lanterna', x: 460, y: 160, m: 90 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Stelele nu sunt împrăștiate la întâmplare. Ele stau în grupuri uriașe, de miliarde de stele, numite galaxii.', s: { obiecte: [{ k: 'gal', e: '🌌', x: 312, y: 160, m: 180 }] } },
  { c: 'B', poza: 'arata', t: 'Galaxia noastră se numește Calea Lactee. Are forma unei spirale, ca un vârtej, iar Sistemul Solar se află pe unul dintre brațele ei.', s: { obiecte: GALAXIE } },
  { c: 'B', poza: 'arata', t: 'Într-o noapte foarte întunecată, departe de orașe, ea se vede pe cer ca o dungă albicioasă, ca un drum de lapte. De aici îi vine numele. Bunicii noștri o numeau și Calea Robilor.' },
  { c: 'B', poza: 'arata', t: 'În Univers sunt miliarde de galaxii. Cea mai apropiată galaxie mare de noi se numește Andromeda.', s: { obiecte: rand([['g1', '🌌', 'Calea Lactee'], ['g2', '🌀', 'Andromeda']], 160, { m: 130 }) } },
  { c: 'B', q: { text: 'Cum se numește galaxia noastră?', var: ['Calea Lactee', 'Andromeda', 'Carul Mare'], corect: 'Calea Lactee', bine: 'Corect! Noi trăim în galaxia Calea Lactee.', rau: 'Andromeda este o galaxie vecină, iar Carul Mare este un grup de stele. Galaxia noastră este Calea Lactee.' }, s: { obiecte: GALAXIE } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Și alte stele au planete care se învârt în jurul lor. Ele se numesc exoplanete. Oamenii de știință au descoperit deja mii de exoplanete.', s: { obiecte: [{ k: 'stea', e: '🌟', x: 312, y: 160, m: 110 }, { k: 'orb', w: '◯', x: 312, y: 160, m: 260, c: '#fde68a' }, { k: 'exo', e: '🟤', l: 'exoplaneta', x: 440, y: 160, m: 40 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cum le găsesc, dacă stelele sunt atât de departe?' },
  { c: 'B', poza: 'arata', t: 'Când o planetă trece prin fața stelei ei, lumina stelei scade puțin, pentru o vreme. Telescoapele observă această mică scădere a luminii și așa aflăm că acolo este o planetă.', s: { obiecte: TRANZIT } },
  { c: 'B', poza: 'arata', t: 'Cercetătorii caută mai ales planete ca Pământul: nici prea aproape de steaua lor, nici prea departe, ca să poată avea apă lichidă. Până acum, nu știm încă dacă pe vreuna dintre ele există viață.', s: { obiecte: [et('cald', 'prea cald 🔥', 130, 160, '#fecdd3'), et('bine', 'potrivit 💧🌍', 312, 160, '#bbf7d0', 26), et('rece', 'prea rece 🧊', 494, 160, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Ce este o exoplanetă?', var: ['o planetă care se învârte în jurul altei stele', 'o stea care explodează', 'un satelit al Pământului'], corect: 'o planetă care se învârte în jurul altei stele', bine: 'Perfect! Exoplanetele se învârt în jurul altor stele, nu în jurul Soarelui.', rau: 'Steaua care explodează este o supernovă. Exoplaneta este o planetă care se învârte în jurul altei stele.' }, s: { obiecte: TRANZIT } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce se află dincolo de Sistemul Solar!', s: { obiecte: [], card: { titlu: '⭐ Stele și galaxii', randuri: ['Stelele sunt sori foarte îndepărtați. Soarele este o stea.', 'Stelele se nasc în nebuloase; cele foarte mari trăiesc mai puțin.', 'Constelația: un grup de stele cu o figură închipuită.', 'Noi trăim în galaxia Calea Lactee.', 'Exoplanetele se învârt în jurul altor stele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Stelele sunt sori îndepărtați. Ele formează constelații pe cer și stau în galaxii. Exoplanetele se învârt în jurul altor stele.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care este steaua cea mai apropiată de Pământ?', 'Soarele', ['Steaua Polară', 'Luna'], 'Soarele este steaua cea mai apropiată de noi. Luna nu este o stea.'),
    e('Norii uriași de gaz și praf în care se nasc stelele se numesc...', 'nebuloase', ['galaxii', 'comete']),
    e('Cum se numește explozia uriașă a unei stele foarte mari?', 'supernovă', ['curcubeu', 'eclipsă']),
    e('Ce devine Soarele la bătrânețe, la final?', 'o pitică albă', ['o planetă', 'o cometă'], 'Soarele va deveni o gigantă roșie, apoi o pitică albă, peste miliarde de ani.'),
    e('Spre ce punct cardinal arată Steaua Polară?', 'nord', ['sud', 'est'], 'Steaua Polară arată mereu spre nord.'),
    e('Carul Mare face parte din constelația...', 'Ursa Mare', ['Andromeda', 'Calea Lactee']),
    e('Ce formă are galaxia noastră?', 'de spirală', ['de cub', 'de triunghi'], 'Calea Lactee are forma unei spirale, ca un vârtej.'),
    e('Cum mai numeau bunicii Calea Lactee?', 'Calea Robilor', ['Carul Mic', 'Steaua Polară']),
    e('O planetă care se învârte în jurul altei stele este o...', 'exoplanetă', ['galaxie', 'nebuloasă']),
    e('Cum află cercetătorii că o stea are o planetă?', 'lumina stelei scade puțin', ['steaua se stinge', 'steaua cântă'], 'Când planeta trece prin fața stelei, lumina stelei scade puțin.'),
  ];
}
