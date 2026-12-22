// Opțional „Educație pentru prevenirea riscului rutier”, clasa a IV-a: Excursia clasei
// (riscurile circulației în grup, evitarea lor, norme de conduită preventivă la deplasarea pe trotuar spre un muzeu). Profesor: Semi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-rutier-riscuri-in-grup', titlu: 'Excursia clasei: riscuri și reguli de siguranță în grup', icon: '🏛️', clasa: 4, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-prevenirea-riscului-rutier-riscuri-in-grup'] };
export const CAPITOLE = ['Pornim', 'Riscurile grupului', 'Cum le evităm', 'Dacă rămân în urmă', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const RISCURI = [
  et('r1', '🤼 ne împingem: cineva ajunge pe carosabil', 312, 60, '#fecdd3', 22),
  et('r2', '🐌 cineva rămâne în urmă', 312, 125, '#fecdd3', 22),
  et('r3', '🙈 ne luăm după alții, fără să ne uităm', 312, 190, '#fecdd3', 22),
  et('r4', '🔊 gălăgie: nu auzim adultul', 312, 255, '#fecdd3', 22),
  et('r5', '📱 privim în telefon sau prin vitrine', 312, 320, '#fecdd3', 22),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi pregătim împreună excursia clasei la muzeu, pe jos, pe trotuarele orașului.', s: { obiecte: [{ k: 'muzeu', e: '🏛️', x: 450, y: 150, m: 130 }, { k: 'grup', e: '👫👬👭', x: 170, y: 170, m: 60 }] } },
  { c: 'C', poza: 'bucuros', t: 'Abia aștept! Vreau să văd scheletul de dinozaur din muzeu.' },
  { c: 'B', poza: 'arata', t: 'Ca să ajungem toți acolo și înapoi cu bine, ne gândim dinainte la ce ar putea merge rău pe drum. Asta înseamnă să fii prevăzător.', s: { obiecte: [{ k: 'gand', e: '🤔', x: 200, y: 160, m: 110 }, et('prev', 'mă gândesc dinainte', 430, 160, '#fde68a', 26)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată riscurile unui grup pe stradă. Copiii se pot împinge, iar cineva poate ajunge pe carosabil. Cineva poate rămâne în urmă. Iar unii se iau după alții, fără să se uite singuri.', s: { obiecte: RISCURI.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Gălăgia ne împiedică să auzim ce spune adultul. Iar dacă ne uităm în telefon sau prin vitrine, nu mai suntem atenți la drum și la colegi.', s: { obiecte: RISCURI } },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă să te iei după alții?' },
  { c: 'B', poza: 'arata', t: 'Înseamnă că un coleg pornește pe stradă, iar tu pornești după el fără să te uiți. Poate că el a greșit. Chiar și în grup, fiecare se uită singur și ascultă doar semnalul adultului.', s: { obiecte: cu(RISCURI, 'r3', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg din grup pornește să traverseze. Ce faci?', var: ['aștept semnalul adultului', 'pornesc imediat după el', 'alerg să-l întrec'], corect: 'aștept semnalul adultului', bine: 'Corect! În grup ascultăm doar semnalul adultului și ne uităm și noi.', rau: 'Poate colegul a greșit. Nu ne luăm după alții: așteptăm semnalul adultului.' }, s: { obiecte: RISCURI } },
  { c: 'B', q: { text: 'De ce este periculos să ne împingem în grup?', var: ['cineva poate ajunge pe carosabil', 'ajungem mai repede', 'facem mai mult loc'], corect: 'cineva poate ajunge pe carosabil', bine: 'Bravo! Pe trotuar, o îmbrânceală poate împinge un coleg pe stradă.', rau: 'Îmbrânceala nu ne ajută să ajungem mai repede. Un coleg poate fi împins pe carosabil.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, regulile care ne feresc de aceste riscuri. Înainte de plecare, doamna învățătoare stabilește traseul cel mai sigur, cu treceri de pietoni și semafoare. Purtăm veste reflectorizante, ca grupul să fie văzut ușor.', s: { obiecte: [{ k: 'harta', e: '🗺️', x: 180, y: 160, m: 110 }, { k: 'vesta', e: '🦺', x: 430, y: 160, m: 110 }, et('tr', 'traseul sigur', 180, 280, '#bbf7d0'), et('vz', 'grup ușor de văzut', 430, 280, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Pe drum mergem în coloană, câte doi, cu perechea noastră. Vorbim încet, ca să auzim adultul. Telefonul stă în ghiozdan.', s: { obiecte: [et('n1', '👫 cu perechea mea', 312, 80, '#bbf7d0', 24), et('n2', '🤫 vorbim încet', 312, 170, '#bbf7d0', 24), et('n3', '🎒 telefonul în ghiozdan', 312, 260, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'La fiecare trecere ne oprim, adultul ne numără și ne dă semnalul. Când ieșim din muzeu, așteptăm toți pe trotuar, departe de bordură, până ne strângem și suntem numărați.', s: { obiecte: [{ k: 'muzeu', e: '🏛️', x: 170, y: 150, m: 110 }, et('nr', '🔢 ne numărăm', 430, 110, '#bfdbfe', 24), et('dep', 'departe de bordură', 430, 210, '#bfdbfe', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un coleg se tot joacă și împinge pe trotuar?' },
  { c: 'B', poza: 'arata', t: 'Îi spui politicos să se oprească. Dacă nu te ascultă, îi spui adultului. Asta nu înseamnă să pârăști, ci să ai grijă de siguranța tuturor.', s: { obiecte: [et('p1', '🗣️ îi spun politicos', 312, 110, '#bbf7d0', 26), et('p2', '🧑 apoi îi spun adultului', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'De ce vorbim încet când mergem în grup pe stradă?', var: ['ca să auzim ce spune adultul', 'ca să nu obosim', 'ca să ne vadă șoferii'], corect: 'ca să auzim ce spune adultul', bine: 'Corect! Pe stradă, indicațiile adultului ne țin în siguranță.', rau: 'Când e gălăgie, nu mai auzim indicațiile. Vorbim încet, ca să auzim adultul.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Dar dacă mă uit la ceva și grupul pleacă fără mine?' },
  { c: 'B', poza: 'arata', t: 'Întâi: rămâi calm și oprește-te pe loc, pe trotuar. Nu traversa strada singur ca să-i cauți pe ceilalți. Adulții observă repede că lipsești și vin după tine.', s: { obiecte: [et('d1', '1. rămân calm', 312, 80, '#bbf7d0', 26), et('d2', '2. stau pe loc, pe trotuar', 312, 170, '#bbf7d0', 26), et('d3', '3. nu traversez singur', 312, 260, '#fecdd3', 26)] } },
  { c: 'B', poza: 'arata', t: 'Dacă trebuie, ceri ajutorul unui polițist sau al unui angajat dintr-un magazin ori de la muzeu. E bine să ai în buzunar un bilețel cu numele școlii și cu numărul de telefon al doamnei învățătoare.', s: { obiecte: [{ k: 'pol', e: '👮', x: 150, y: 160, m: 100 }, { k: 'muzeu', e: '🏛️', x: 312, y: 160, m: 100 }, { k: 'bilet', e: '📝', x: 474, y: 160, m: 100 }, et('cine', 'polițistul, angajatul, bilețelul', 312, 280, '#bfdbfe', 22)] } },
  { c: 'B', q: { text: 'Ai rămas în urma grupului. Ce faci?', var: ['stau pe loc, pe trotuar, și aștept', 'traversez singur să-i caut', 'plec singur spre casă'], corect: 'stau pe loc, pe trotuar, și aștept', bine: 'Bravo! Adulții te găsesc repede dacă nu pleci din locul acela.', rau: 'Dacă pleci singur, ești mai greu de găsit, iar traversarea singur pe un drum necunoscut e riscantă. Stai pe loc, pe trotuar.' } },
  { c: 'B', poza: 'arata', t: 'Ca să nu se întâmple asta, fiecare are grijă de perechea lui. Dacă perechea ta lipsește, spui imediat adultului.', s: { obiecte: [{ k: 'pereche', e: '👫', x: 200, y: 160, m: 120 }, et('spun', '🗣️ spun imediat adultului', 440, 160, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenați în clasă harta drumului de la școală până la un muzeu sau o bibliotecă din apropiere. Însemnați trecerile de pietoni și locurile unde grupul se oprește și se numără. Fiecare scrie pe un bilețel numele școlii.', s: { obiecte: [{ k: 'harta', e: '🗺️', x: 180, y: 160, m: 120 }, et('a1', '🦓 trecerile de pietoni', 440, 110, '#bbf7d0', 22), et('a2', '🔢 locurile de numărare', 440, 210, '#bbf7d0', 22)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu am grijă de perechea mea, iar ea are grijă de mine. Așa ajungem toți la dinozaur!' },
  { c: 'B', q: { text: 'Perechea ta nu mai este lângă tine. Ce faci?', var: ['spun imediat adultului', 'nu spun nimic', 'mă duc singur s-o caut'], corect: 'spun imediat adultului', bine: 'Corect! Adultul oprește grupul și o caută împreună cu ceilalți adulți.', rau: 'Dacă pleci s-o cauți, se pot pierde doi copii. Spunem imediat adultului.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile de siguranță din excursie!', s: { obiecte: [], card: { titlu: '⭐ Excursia în siguranță', randuri: ['Merg cu perechea mea, în coloană', 'Nu mă iau după alții: aștept semnalul adultului', 'Vorbesc încet și las telefonul în ghiozdan', 'Dacă rămân în urmă, stau pe loc, pe trotuar', 'Dacă lipsește perechea mea, spun adultului'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'În grup suntem atenți, ascultăm adultul și avem grijă de perechea noastră.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cine alege traseul excursiei?', 'învățătorul', ['copilul cel mai rapid', 'oricine']),
    e('Cu cine mergi în coloană?', 'cu perechea mea', ['singur, în față', 'cu cine apuc']),
    e('Ce purtăm ca grupul să fie văzut?', 'veste reflectorizante', ['haine negre', 'pălării mari']),
    e('Unde ținem telefonul pe drum?', 'în ghiozdan', ['în mână, cu ochii pe el', 'pe trotuar']),
    e('Un coleg pornește pe stradă. Tu...', 'aștepți semnalul adultului', ['pornești după el', 'alergi']),
    e('Ai rămas în urmă. Ce faci?', 'stai pe loc, pe trotuar', ['traversezi singur', 'pleci acasă']),
    e('Pe cine poți ruga să te ajute dacă te-ai pierdut?', 'un polițist', ['un câine', 'nimeni']),
    e('Ce e bine să ai în buzunar în excursie?', 'un bilețel cu numele școlii', ['o minge', 'nimic']),
    e('Ieșim din muzeu. Unde așteptăm?', 'pe trotuar, departe de bordură', ['pe carosabil', 'pe bordură']),
    e('De ce e periculoasă gălăgia în grup?', 'nu auzim adultul', ['ne obosește picioarele', 'ne udă hainele']),
  ];
}
