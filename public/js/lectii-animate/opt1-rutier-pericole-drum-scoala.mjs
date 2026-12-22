// Opțional „Educație pentru prevenirea riscului rutier”, clasa I: Pericole pe drumul spre școală – mașini parcate,
// porți și garaje, intersecții, neatenția, vremea și întunericul; harta drumului cu semne de atenție. Profesor: Semi.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-rutier-pericole-drum-scoala', titlu: 'Pericole pe drumul spre școală', icon: '🎒', clasa: 1, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-prevenirea-riscului-rutier-riscuri-pieton'] };
export const CAPITOLE = ['Pornim', 'Locuri de atenție', 'Vremea și lumina', 'Drumul meu', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi ne facem detectivi și căutăm pe drumul spre școală locurile unde trebuie să fim mai atenți.', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 220, y: 170, m: 110 }, { k: 'gh', e: '🎒', x: 410, y: 170, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Pe drumul meu sunt pericole?' },
  { c: 'B', poza: 'arata', t: 'Pe orice drum sunt locuri unde trebuie să fim mai atenți. Dacă le cunoaștem, ne ferim de ele și ajungem la școală în siguranță.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul loc: mașinile parcate. Dacă ieși dintre ele pe stradă, șoferii nu te văd, iar tu nu vezi mașinile care vin.', s: { obiecte: [{ k: 'p1', e: '🚙', x: 200, y: 160, m: 100 }, { k: 'p2', e: '🚐', x: 420, y: 160, m: 100 }, { k: 'om', e: '🧒', x: 310, y: 180, m: 60, tai: true }] } },
  { c: 'B', poza: 'arata', t: 'Al doilea loc: porțile curților și garajele. De acolo pot ieși mașini, uneori cu spatele. Când treci prin dreptul lor, privește și ascultă.', s: { obiecte: [{ k: 'casa', e: '🏠', x: 180, y: 150, m: 110 }, { k: 'masina', e: '🚗', x: 360, y: 210, m: 80, lumina: true }, { k: 'ureche', e: '👂', x: 500, y: 150, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Al treilea loc: intersecțiile. Acolo vin mașini din mai multe părți, iar unele întorc la stânga sau la dreapta.', s: { obiecte: [{ k: 'cruce', w: '✚', x: 312, y: 175, m: 240, c: '#607d8b' }, { k: 'm1', e: '🚗', x: 140, y: 190, m: 54 }, { k: 'm2', e: '🚕', x: 300, y: 70, m: 54 }] } },
  { c: 'B', q: { text: 'De ce nu ieșim pe stradă dintre mașinile parcate?', var: ['șoferii nu ne văd', 'mașinile sunt murdare', 'e prea frumos acolo'], corect: 'șoferii nu ne văd', bine: 'Corect! Dintre mașinile parcate nu ne văd șoferii, iar noi nu vedem drumul.', rau: 'Mașinile parcate ne ascund. Șoferii nu ne văd, iar noi nu vedem mașinile care vin.' } },
  { c: 'B', poza: 'arata', t: 'Unele pericole vin chiar de la noi: când alergăm după minge, când ne uităm în telefon sau când ascultăm muzică în căști, nu mai suntem atenți la drum.', s: { obiecte: rand([['minge', '⚽'], ['tel', '📱'], ['casti', '🎧']], 170, { m: 90, tai: true }) } },
  { c: 'B', q: { text: 'Mingea ta s-a rostogolit pe stradă. Ce faci?', var: ['rog un adult să o ia', 'fug repede după ea', 'sar în stradă'], corect: 'rog un adult să o ia', bine: 'Bravo! Nu alergăm după minge pe stradă. Cerem ajutorul unui adult.', rau: 'Mingea poate aștepta. Noi rămânem pe trotuar și cerem ajutorul unui adult.' }, s: { obiecte: [{ k: 'minge', e: '⚽', x: 312, y: 170, m: 100 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și vremea ne poate încurca. Pe ploaie, pe ceață sau pe zăpadă, șoferii văd mai greu, iar mașinile se opresc mai greu.', s: { obiecte: rand([['ploaie', '🌧️', 'ploaie'], ['ceata', '🌫️', 'ceață'], ['zapada', '❄️', 'zăpadă']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Iarna, dimineața și seara este întuneric. Ca să te vadă șoferii, poartă haine deschise la culoare și ceva care strălucește în lumina farurilor: o bandă sau o vestă reflectorizantă.', s: { obiecte: [{ k: 'luna', e: '🌙', x: 120, y: 90, m: 70 }, { k: 'vesta', e: '🦺', l: 'reflectorizant', x: 312, y: 180, m: 120 }, { k: 'far', e: '🚗', x: 510, y: 200, m: 80 }] } },
  { c: 'B', q: { text: 'Ce porți ca să te vadă șoferii pe întuneric?', var: ['o vestă sau o bandă reflectorizantă', 'haine negre', 'nimic special'], corect: 'o vestă sau o bandă reflectorizantă', bine: 'Corect! Lucrurile reflectorizante strălucesc în lumina farurilor.', rau: 'Hainele negre nu se văd pe întuneric. O vestă sau o bandă reflectorizantă strălucește în lumina farurilor.' } },
  { c: 'C', poza: 'gandeste', t: 'Și iarna, pe gheață? Eu alunec!', s: { obiecte: [{ k: 'gheata', e: '🧊', x: 312, y: 170, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Pe gheață mergem încet, cu pași mici, și ne ținem bine de mâna adultului. Nu ne dăm pe gheață lângă stradă.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cel mai sigur drum nu este mereu cel mai scurt. Alege, împreună cu părinții, drumul cu trotuare și cu treceri de pietoni, chiar dacă e puțin mai lung.', s: { obiecte: [{ k: 'casa', e: '🏠', x: 100, y: 200, m: 80 }, { k: 'drum', w: '· · · 🦓 · · ·', x: 312, y: 200, m: 32, c: '#fef9c3' }, { k: 'scoala', e: '🏫', x: 524, y: 200, m: 80 }] } },
  { c: 'B', q: { text: 'Care este cel mai bun drum spre școală?', var: ['cel cu trotuare și treceri de pietoni', 'oricare, dacă e scurt', 'cel cu cele mai multe mașini'], corect: 'cel cu trotuare și treceri de pietoni', bine: 'Bravo! Drumul cel mai sigur are trotuare și treceri de pietoni.', rau: 'Nu contează doar să fie scurt. Cel mai bun drum are trotuare și treceri de pietoni.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: mergi pe drumul spre școală împreună cu un părinte și caută locurile unde trebuie să fii mai atent. Acasă, desenează drumul și pune un semn de atenție în fiecare loc.', s: { obiecte: [{ k: 'harta', e: '🗺️', x: 200, y: 170, m: 110 }, { k: 'semn', e: '⚠️', x: 360, y: 170, m: 80 }, { k: 'creion', e: '✏️', x: 490, y: 170, m: 80 }] } },
  { c: 'C', poza: 'bucuros', t: 'Fac harta drumului meu, cu semne de atenție!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce face un detectiv al siguranței!', s: { obiecte: [], card: { titlu: '⭐ Drumul spre școală', randuri: ['Nu ies dintre mașinile parcate', 'Atenție la porți, garaje și intersecții', 'Nu alerg după minge pe stradă', 'Pe întuneric port ceva reflectorizant', 'Aleg drumul cu trotuare și treceri'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Atenție la mașinile parcate, la porți, la garaje și la intersecții. Nu alerga pe stradă și poartă ceva reflectorizant pe întuneric.' });
  return [
    e('Dintre mașinile parcate, șoferii...', 'nu te văd', ['te văd foarte bine', 'te salută']),
    e('Din porți și garaje pot ieși...', 'mașini', ['avioane', 'vapoare']),
    e('Mingea a ajuns pe stradă. Ce faci?', 'cer ajutorul unui adult', ['fug după ea', 'sar după ea']),
    e('Pe stradă, telefonul...', 'stă în ghiozdan', ['îl țin în fața ochilor', 'mă joc pe el']),
    e('Pe ceață, șoferii văd...', 'mai greu', ['mai bine', 'la fel ca ziua']),
    e('Pe întuneric, ca să te vadă șoferii, porți...', 'ceva reflectorizant', ['haine negre', 'ochelari de soare']),
    e('Pe gheață, mergi...', 'încet, cu pași mici', ['în fugă', 'alunecând de joacă']),
    e('Cel mai bun drum spre școală are...', 'trotuare și treceri de pietoni', ['multe mașini', 'cele mai multe curbe']),
    e('În intersecții, mașinile vin...', 'din mai multe părți', ['dintr-o singură parte', 'niciodată']),
  ];
}
