// Opțional „De-a arhitectura”, clasa a III-a: Regulile localităților – cine stabilește regulile urbane (primăria, consiliul
// local, urbaniștii, părerea cetățenilor), comportamentul în spațiul public, joc de rol pentru (re)amenajarea unui spațiu public. Profesor: Penso.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-arhitectura-reguli', titlu: 'Regulile localităților și spațiul public', icon: '📜', clasa: 3, materie: 'de-a-arhitectura', mascota: 'penso', catalog: null, joc: '/games/quiz-arena/', programa: ['3-de-a-arhitectura-regulile-localitatilor'] };
export const CAPITOLE = ['Pornim', 'Regulile construirii', 'Spațiul public', 'Jocul de rol', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const REGULI = [['r1', '🏭 fabricile, departe de case'], ['r2', '🏢 cât de înalte pot fi clădirile'], ['r3', '🌳 unde rămân parcuri'], ['r4', '🚶 trotuare pentru pietoni']].map(([k, w], i) => et(k, w, 312, 70 + i * 75, '#ffffff', 24));
const CINE = [{ k: 'prim', e: '🏛️', l: 'primăria', x: 130, y: 140, m: 90 }, { k: 'urb', e: '🗺️', l: 'urbaniștii', x: 312, y: 140, m: 90 }, { k: 'cet', e: '🙋', l: 'cetățenii', x: 494, y: 140, m: 90 }];
const PURTARE = [
  et('b1', '🗑️ gunoiul la coș', 170, 80, '#bbf7d0', 22), et('b2', '🪑 păstrăm băncile întregi', 454, 80, '#bbf7d0', 22),
  et('b3', '🤫 vorbim fără să deranjăm', 170, 170, '#bbf7d0', 22), et('b4', '🌷 nu rupem florile', 454, 170, '#bbf7d0', 22),
  et('b5', '🧱 nu desenăm pe ziduri', 312, 260, '#fecdd3', 22),
];
const ROLURI = [
  { k: 'pr', e: '🧑‍💼', l: 'primarul', x: 100, y: 120, m: 70 }, { k: 'ur', e: '📐', l: 'urbanistul', x: 240, y: 120, m: 70 }, { k: 'co', e: '🧒', l: 'copiii', x: 384, y: 120, m: 70 },
  { k: 'bu', e: '👴', l: 'bunicii', x: 524, y: 120, m: 70 }, { k: 'pa', e: '👩', l: 'părinții', x: 170, y: 260, m: 70 }, { k: 'va', e: '🧑‍🍳', l: 'vânzătorul', x: 454, y: 260, m: 70 },
];
const AMENAJARE = [
  { k: 'cop', e: '🌳', l: 'copaci, umbră', x: 100, y: 110, m: 70 }, { k: 'ban', e: '🪑', l: 'bănci', x: 240, y: 110, m: 70 }, { k: 'joc', e: '🛝', l: 'loc de joacă', x: 384, y: 110, m: 70 },
  { k: 'cos', e: '🗑️', l: 'coșuri', x: 524, y: 110, m: 70 }, { k: 'lum', e: '💡', l: 'lumină seara', x: 200, y: 260, m: 70 }, { k: 'ramp', e: '♿', l: 'rampe', x: 424, y: 260, m: 70 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Într-un joc, totul merge bine când toți respectă regulile. La fel e și într-o localitate. Azi aflăm ce reguli au localitățile și cum ne purtăm în locurile tuturor.' },
  { c: 'C', poza: 'gandeste', t: 'Localitățile au reguli? Eu știam doar de regulile clasei.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Există reguli despre construire. Ele spun, de exemplu, că fabricile stau departe de case, cât de înalte pot fi clădirile, unde rămân parcuri și că pe fiecare stradă trebuie trotuare.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Fără reguli, cineva ar putea construi o fabrică zgomotoasă lângă școală sau un bloc înalt care să lase o grădină fără soare. Regulile ne țin pe toți în siguranță și în armonie.' },
  { c: 'B', q: { text: 'De ce stau fabricile departe de case?', var: ['ca oamenii să aibă liniște și aer curat', 'ca să se plimbe muncitorii', 'ca să fie greu de găsit'], corect: 'ca oamenii să aibă liniște și aer curat', bine: 'Corect! Regulile protejează sănătatea și liniștea locuitorilor.', rau: 'Nu e vorba de plimbare sau de ascuns. Fabricile stau departe ca oamenii să aibă liniște și aer curat.' }, s: { obiecte: cu(REGULI, 'r1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cine face regulile? Urbaniștii pregătesc planul localității. Primăria și consiliul local îl discută și îl aprobă. Iar cetățenii sunt întrebați și își pot spune părerea.', s: { obiecte: CINE } },
  { c: 'B', poza: 'arata', t: 'Cine vrea să construiască o casă trebuie să ceară mai întâi o aprobare de la primărie, numită autorizație de construire. Așa se verifică dacă respectă regulile.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cineva nu respectă regulile?' },
  { c: 'B', poza: 'arata', t: 'Atunci primăria îi poate da o amendă sau îi poate cere să repare ce a greșit. Dar cel mai bine este să respectăm regulile de la început.' },
  { c: 'B', q: { text: 'Cine aprobă planul unei localități?', var: ['primăria și consiliul local', 'fiecare vecin cum vrea', 'nimeni'], corect: 'primăria și consiliul local', bine: 'Bravo! Ei aprobă planul, după ce ascultă și părerea cetățenilor.', rau: 'Dacă fiecare ar face cum vrea, ar fi dezordine. Planul îl aprobă primăria și consiliul local.' }, s: { obiecte: CINE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Spațiul public este al tuturor: străzile, parcurile, piețele, locurile de joacă. Pentru că e al tuturor, avem grijă de el împreună.', s: { obiecte: [{ k: 'parc', e: '🏞️', x: 312, y: 150, m: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Uite cum ne purtăm în spațiul public. Aruncăm gunoiul la coș. Păstrăm băncile și leagănele întregi. Vorbim fără să-i deranjăm pe ceilalți. Nu rupem florile și nu desenăm pe ziduri.', s: { obiecte: PURTARE } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă un singur copil aruncă o hârtie pe jos, ce se întâmplă?' },
  { c: 'B', poza: 'arata', t: 'O hârtie pare puțin. Dar dacă fiecare ar arunca una, parcul s-ar umple de gunoaie. Ce facem noi, fiecare, se adună. Și binele se adună la fel!', s: { obiecte: [{ k: 'h', e: '📄', x: 200, y: 160, m: 70 }, { k: 'multe', e: '📄📄📄📄', x: 430, y: 160, m: 60 }] } },
  { c: 'B', q: { text: 'Ai mâncat un covrig în parc și ai rămas cu punga. Ce faci?', var: ['o arunc la coș', 'o las pe bancă', 'o ascund după copac'], corect: 'o arunc la coș', bine: 'Bravo! Așa parcul rămâne curat pentru toți.', rau: 'Punga lăsată pe bancă sau după copac murdărește parcul. O aruncăm la coș.' }, s: { obiecte: PURTARE } },
  { c: 'B', poza: 'bucuros', t: 'Putem face și mai mult. Putem planta flori cu clasa, putem strânge frunzele din curtea școlii, iar dacă vedem un leagăn stricat, îi rugăm pe părinți să anunțe primăria.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, un joc de rol! Imaginați-vă că în cartier există un teren gol. Primăria vrea să-l amenajeze și îi întreabă pe locuitori ce vor acolo.', s: { obiecte: [et('teren', 'terenul gol', 312, 150, '#e2e8f0', 40)] } },
  { c: 'B', poza: 'arata', t: 'Împărțiți rolurile: primarul, urbanistul, copiii, bunicii, părinții și vânzătorul din colț. Fiecare spune ce i-ar plăcea și de ce.', s: { obiecte: ROLURI } },
  { c: 'C', poza: 'bucuros', t: 'Noi, copiii, vrem un loc de joacă! Dar bunicii vor bănci la umbră, iar vânzătorul vrea loc de parcare.' },
  { c: 'B', poza: 'arata', t: 'Asta e partea cea mai interesantă: să găsiți o soluție bună pentru cât mai mulți. Urbanistul desenează, toți discută, iar la final votați. Poate iese un loc de joacă, cu bănci la umbră și cu biciclete parcate pe margine.' },
  { c: 'B', poza: 'arata', t: 'Un spațiu public bine amenajat are copaci pentru umbră, bănci, coșuri de gunoi, lumină seara și rampe pentru cărucioarele bebelușilor și pentru scaunele cu rotile.', s: { obiecte: AMENAJARE } },
  { c: 'B', q: { text: 'De ce pune urbanistul rampe în parc?', var: ['ca să intre ușor cărucioarele și scaunele cu rotile', 'ca să alunece copiii pe ele', 'ca să fie mai greu de mers'], corect: 'ca să intre ușor cărucioarele și scaunele cu rotile', bine: 'Corect! Spațiul public trebuie să fie bun pentru toți.', rau: 'Rampele nu sunt tobogane. Ele ajută cărucioarele și scaunele cu rotile să intre ușor.' }, s: { obiecte: cu(AMENAJARE, 'ramp', { lumina: true }) } },
  { c: 'B', q: { text: 'În joc, fiecare vrea altceva pe teren. Ce e de făcut?', var: ['discutăm și găsim o soluție bună pentru mulți', 'câștigă cine strigă mai tare', 'nu mai facem nimic'], corect: 'discutăm și găsim o soluție bună pentru mulți', bine: 'Perfect! Așa se iau deciziile bune pentru o comunitate.', rau: 'Strigătul nu rezolvă nimic. Discutăm, ascultăm și găsim o soluție bună pentru cât mai mulți.' } },
  { c: 'B', poza: 'arata', t: 'Acasă, desenează cum ai amenaja tu un loc din cartierul tău. Ce ai păstra? Ce ai schimba? Pune copaci, bănci și un loc pentru fiecare vârstă.', s: { obiecte: [{ k: 'des', e: '✏️', x: 220, y: 160, m: 100 }, { k: 'plan', e: '🗺️', x: 420, y: 160, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile localității!', s: { obiecte: [], card: { titlu: '⭐ Regulile localității', randuri: ['Regulile urbane ne țin în siguranță și în armonie.', 'Spațiul public e al tuturor: avem grijă de el.', 'Deciziile bune se iau discutând și ascultându-i pe toți.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Spațiul public e al tuturor. Regulile se stabilesc împreună și se respectă.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Spațiul public este...', 'al tuturor', ['doar al primarului', 'al nimănui']),
    e('Cine vrea să construiască o casă cere de la primărie o...', 'autorizație de construire', ['diplomă', 'carte poștală'], 'Autorizația arată că respectă regulile.'),
    e('Cine pregătește planul localității?', 'urbaniștii', ['pompierii', 'bucătarii'], 'Urbaniștii pregătesc planul, primăria și consiliul local îl aprobă.'),
    e('În parc, gunoiul îl punem...', 'la coș', ['pe iarbă', 'sub bancă']),
    e('Ce NU facem în spațiul public?', 'desenăm pe ziduri', ['aruncăm gunoiul la coș', 'păstrăm băncile întregi']),
    e('La ce folosesc copacii într-un parc?', 'fac umbră și aer curat', ['încurcă drumul', 'fac zgomot'], 'Copacii dau umbră și aer curat.'),
    e('Rampele ajută...', 'cărucioarele și scaunele cu rotile', ['doar bicicletele de curse', 'mașinile mari'], 'Spațiul public trebuie să fie bun pentru toți.'),
    e('Cum se iau deciziile bune într-o comunitate?', 'discutând și ascultându-i pe toți', ['strigând', 'fără să întrebi pe nimeni']),
    e('O hârtie aruncată de fiecare ar face parcul...', 'plin de gunoaie', ['mai frumos', 'mai verde'], 'Ce facem fiecare se adună.'),
  ];
}
