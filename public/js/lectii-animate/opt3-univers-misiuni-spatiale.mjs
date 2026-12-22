// Opțional „Start în aventura cunoașterii Universului”, clasa a III-a: Misiuni spațiale – axa cronologică (primul satelit,
// primul om în spațiu, oamenii pe Lună, Voyager, Hubble, Stația Spațială Internațională, Rosetta, James Webb) și scopurile lor. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-univers-misiuni-spatiale', titlu: 'Misiuni spațiale: ISS, Voyager, Hubble, Rosetta, James Webb', icon: '🚀', clasa: 3, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-aventura-universului-misiuni-spatiale'] };
export const CAPITOLE = ['Pornim', 'Primii pași', 'Voyager și Hubble', 'Stația Spațială', 'Rosetta și Webb', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, m, x, y, bg, ...(c ? { c } : {}) });
// Axa cronologică: anul sus, desenul jos.
const AXA = [
  ['a57', '1957', '🛰️'], ['a61', '1961', '🧑‍🚀'], ['a69', '1969', '🌕'], ['a77', '1977', '📡'],
  ['a90', '1990', '🔭'], ['a00', '2000', '🏠'], ['a14', '2014', '☄️'], ['a21', '2021', '✨'],
].flatMap(([k, an, e], i) => {
  const x = 45 + i * 76;
  return [et(k, an, x, 210, '#fde68a', 17), { k: `${k}e`, e, x, y: 280, m: 44 }];
});
const LINIE = { k: 'linie', w: '━━━━━━━━━━━━━━━━━━━━▶', x: 312, y: 170, m: 30, c: '#e2e8f0' };
const axaPana = (n) => [LINIE, ...AXA.slice(0, n * 2)];
const VOYAGER = [{ k: 'voy', e: '📡', l: 'Voyager', x: 120, y: 160, m: 100 }, { k: 'jup', e: '🟠', l: 'Jupiter', x: 300, y: 160, m: 70 }, { k: 'sat', e: '🪐', l: 'Saturn', x: 410, y: 160, m: 70 }, { k: 'ura', e: '🔵', l: 'Uranus', x: 500, y: 160, m: 46 }, { k: 'nep', e: '🔵', l: 'Neptun', x: 575, y: 160, m: 46 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi călătorim în timp și construim o axă a misiunilor spațiale, de la primul satelit până la cele mai noi telescoape.' },
  { c: 'C', poza: 'gandeste', t: 'Cine trimite aceste misiuni în spațiu?' },
  { c: 'B', poza: 'arata', t: 'Misiunile sunt pregătite de agenții spațiale. Două dintre cele mai cunoscute sunt NASA, agenția Statelor Unite, și ESA, Agenția Spațială Europeană. Și România face parte din ESA.', s: { obiecte: [et('nasa', 'NASA – Statele Unite', 312, 110, '#bfdbfe', 26), et('esa', 'ESA – Europa (și România)', 312, 220, '#bbf7d0', 26)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Totul a început în anul o mie nouă sute cincizeci și șapte, cu primul satelit artificial, care se învârtea în jurul Pământului.', s: { obiecte: axaPana(1) } },
  { c: 'B', poza: 'arata', t: 'Patru ani mai târziu, în o mie nouă sute șaizeci și unu, primul om a zburat în spațiu și a înconjurat Pământul.', s: { obiecte: axaPana(2) } },
  { c: 'B', poza: 'arata', t: 'În o mie nouă sute șaizeci și nouă, doi astronauți au pășit pentru prima dată pe Lună. Au adus înapoi roci lunare, pe care oamenii de știință le studiază și azi.', s: { obiecte: cu(axaPana(3), ['a69', 'a69e'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce s-a întâmplat în anul 1969?', rostit: 'Ce s-a întâmplat în anul o mie nouă sute șaizeci și nouă?', var: ['primii oameni au pășit pe Lună', 'a fost lansat telescopul Hubble', 'a fost lansat primul satelit'], corect: 'primii oameni au pășit pe Lună', bine: 'Bravo! Atunci oamenii au pășit pentru prima dată pe Lună.', rau: 'Primul satelit a fost mai devreme, Hubble mult mai târziu. Atunci au pășit primii oameni pe Lună.' }, s: { obiecte: axaPana(3) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În o mie nouă sute șaptezeci și șapte au pornit sondele Voyager unu și Voyager doi. Ele au trecut pe lângă Jupiter și Saturn, iar Voyager doi le-a vizitat și pe Uranus și Neptun.', s: { obiecte: VOYAGER } },
  { c: 'B', poza: 'arata', t: 'Sondele Voyager sunt acum cele mai îndepărtate obiecte construite de oameni. Ele duc cu ele un disc aurit, cu sunete și imagini de pe Pământ: muzică, salutări în multe limbi și sunete din natură.', s: { obiecte: [{ k: 'voy', e: '📡', l: 'Voyager', x: 200, y: 160, m: 110 }, { k: 'disc', e: '📀', l: 'discul aurit', x: 440, y: 160, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'În o mie nouă sute nouăzeci, telescopul spațial Hubble a fost pus pe orbită în jurul Pământului. Deasupra aerului, el vede stelele mult mai clar și ne-a trimis imagini minunate cu galaxii și nebuloase.', s: { obiecte: cu(axaPana(5), ['a90', 'a90e'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce misiune duce cu ea un disc aurit cu sunete de pe Pământ?', var: ['Voyager', 'Hubble', 'Rosetta'], corect: 'Voyager', bine: 'Corect! Sondele Voyager duc discul aurit tot mai departe în spațiu.', rau: 'Hubble este un telescop, iar Rosetta a mers la o cometă. Discul aurit este pe sondele Voyager.' }, s: { obiecte: VOYAGER } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Stația Spațială Internațională este o casă și un laborator care se învârte în jurul Pământului. A fost construită bucată cu bucată de mai multe țări, care lucrează împreună.', s: { obiecte: [{ k: 'iss', e: '🛰️', l: 'Stația Spațială Internațională', x: 312, y: 150, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Din anul două mii, pe stație locuiesc mereu astronauți. Ei fac experimente cu plante, despre corpul omenesc și despre materiale noi. Stația înconjoară Pământul de mai multe ori pe zi!', s: { obiecte: cu(axaPana(6), ['a00', 'a00e'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să văd stația de pe Pământ?' },
  { c: 'B', poza: 'arata', t: 'Da! În unele seri, stația se vede cu ochiul liber, ca un punct luminos care trece repede pe cer, fără să clipească. Un adult poate afla dinainte când trece pe deasupra orașului vostru.', s: { obiecte: [{ k: 'cer', w: '· · ✦ · · ·  ──▶', x: 312, y: 110, m: 40, c: '#fef9c3' }, { k: 'copil', e: '🧒', l: 'privim cu un adult', x: 312, y: 260, m: 90 }] } },
  { c: 'B', q: { text: 'Ce este Stația Spațială Internațională?', var: ['un laborator care se învârte în jurul Pământului', 'o stea nouă', 'un rover de pe Marte'], corect: 'un laborator care se învârte în jurul Pământului', bine: 'Bravo! Pe ea locuiesc și lucrează astronauți din mai multe țări.', rau: 'Stația nu este o stea și nici un rover. Este o casă și un laborator pe orbită.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Sonda Rosetta, a Agenției Spațiale Europene, a călătorit zece ani până la o cometă. În două mii paisprezece, landerul ei, numit Philae, a coborât pe cometă. A fost prima aterizare pe o cometă!', s: { obiecte: [{ k: 'ros', e: '🛰️', l: 'Rosetta', x: 170, y: 120, m: 90 }, { k: 'cometa', e: '☄️', l: 'cometa', x: 440, y: 200, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Telescopul spațial James Webb a fost lansat în două mii douăzeci și unu. Are o oglindă uriașă, din mai multe bucăți aurite, care s-a desfăcut în spațiu ca o floare.', s: { obiecte: cu(axaPana(8), ['a21', 'a21e'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Telescopul Webb vede o lumină pe care ochii noștri nu o pot vedea, numită lumină infraroșie. Așa privește prin norii de praf și vede galaxii foarte îndepărtate, formate demult.', s: { obiecte: [{ k: 'webb', e: '✨', l: 'James Webb', x: 200, y: 160, m: 110 }, { k: 'gal', e: '🌌', l: 'galaxii îndepărtate', x: 440, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Ce a reușit misiunea Rosetta?', var: ['a trimis un lander pe o cometă', 'a dus oameni pe Lună', 'a fost primul satelit'], corect: 'a trimis un lander pe o cometă', bine: 'Corect! Landerul Philae a fost primul care a coborât pe o cometă.', rau: 'Oamenii au ajuns pe Lună cu alte misiuni. Rosetta a trimis landerul Philae pe o cometă.' } },
  { c: 'C', poza: 'bucuros', t: 'Facem și noi axa misiunilor, pe o fâșie lungă de hârtie?' },
  { c: 'B', poza: 'arata', t: 'Da! Trage o linie lungă și împarte-o în bucăți egale, câte una pentru fiecare zece ani. Scrie anul fiecărei misiuni și desenează lângă el satelitul, racheta sau telescopul. Dedesubt, notează ce scop a avut misiunea.', s: { obiecte: axaPana(8) } },
  { c: 'B', q: { text: 'Care dintre aceste misiuni a fost prima, în timp?', var: ['primul satelit artificial', 'telescopul James Webb', 'sonda Rosetta'], corect: 'primul satelit artificial', bine: 'Bravo! Primul satelit artificial deschide axa misiunilor spațiale.', rau: 'Rosetta și James Webb sunt misiuni noi. Totul a început cu primul satelit artificial.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte axa misiunilor spațiale!', s: { obiecte: [], card: { titlu: '⭐ Misiuni spațiale', randuri: ['1957: primul satelit artificial', '1969: primii oameni pe Lună', '1977: sondele Voyager; 1990: telescopul Hubble', 'Din 2000: astronauți mereu pe Stația Spațială', '2014: Philae pe o cometă; 2021: telescopul James Webb'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Primul satelit, oamenii pe Lună, Voyager, Hubble, Stația Spațială, Rosetta, James Webb: așa merge axa misiunilor.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce agenție spațială are sediul în Statele Unite?', 'NASA', ['ESA', 'Hubble']),
    e('Din ce agenție spațială face parte România?', 'ESA', ['NASA', 'Voyager'], 'România face parte din Agenția Spațială Europeană, ESA.'),
    e('Ce s-a lansat primul în spațiu?', 'un satelit artificial', ['un telescop', 'o stație spațială']),
    e('Ce planete a vizitat doar Voyager doi?', 'Uranus și Neptun', ['Marte și Venus', 'Mercur și Venus'], 'Ambele sonde au trecut pe lângă Jupiter și Saturn, iar Voyager doi a vizitat și Uranus și Neptun.'),
    e('Hubble este...', 'un telescop spațial', ['un rover', 'o cometă']),
    e('Pe Stația Spațială Internațională locuiesc...', 'astronauți din mai multe țări', ['animale sălbatice', 'nimeni']),
    e('Cum arată stația spațială pe cerul serii?', 'un punct luminos care trece repede', ['o pată roșie', 'un curcubeu'], 'Stația se vede ca un punct luminos care nu clipește și trece repede.'),
    e('Cum se numește landerul care a coborât pe o cometă?', 'Philae', ['Voyager', 'Hubble']),
    e('Ce fel de lumină vede telescopul James Webb?', 'lumina infraroșie', ['doar lumina lunii', 'lumina becurilor']),
    e('În ce an au pășit primii oameni pe Lună?', '1969', ['1957', '2021'], 'Primii oameni au pășit pe Lună în o mie nouă sute șaizeci și nouă.'),
  ];
}
