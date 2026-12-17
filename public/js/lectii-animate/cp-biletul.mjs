// Comunicare în limba română, clasa pregătitoare: Biletul – un mesaj scurt pentru cineva care nu e de față:
// cui îi scriem, ce îi transmitem, de la cine. „Scris” cu desene, semne, linii curbe și frânte; „citim”
// biletul altcuiva. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cp-biletul', titlu: 'Biletul', icon: '📝', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-biletul'] };
export const CAPITOLE = ['Pornim', 'Ce este', 'Părțile', 'Citim bilete', 'Regula'];

const bilet = (randuri, lumina = null) => [
  { k: 'ic', e: '📝', x: 120, y: 190, m: 100 },
  ...coloanaCuv(randuri.map((r, i) => [`b${i}`, r]), 100, { x: 390, m: 30 }, 80).map((o, i) => ({ ...o, lumina: lumina === i })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Ce faci dacă vrei să-i spui ceva mamei, dar ea nu e acasă?' },
  { c: 'C', poza: 'gandeste', t: 'O sun la telefon? Sau… îi las un mesaj pe masă?' },
  { cap: 1, c: 'B', poza: 'bucuros', t: 'Bravo! Îi lași un bilet. Biletul este un mesaj scurt, scris pe o hârtie, pentru cineva care nu este lângă noi.', s: { obiecte: [{ k: 'b', e: '📝', x: 312, y: 160, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Biletul are trei părți. Întâi, cui îi scriem: Mama. Apoi, mesajul scurt. La sfârșit, de la cine este.', s: { obiecte: bilet(['Mama,', 'sunt la bunica 👵', 'Ana'], 0) } },
  { c: 'B', poza: 'arata', t: 'Mesajul trebuie să fie scurt și clar: unde suntem, ce am făcut sau ce rugăminte avem.', s: { obiecte: bilet(['Mama,', 'sunt la bunica 👵', 'Ana'], 1) } },
  { c: 'B', poza: 'arata', t: 'Dacă nu știm încă să scriem cu litere, desenăm! O săgeată spre o casă cu o bunicuță înseamnă: am plecat la bunica. Putem folosi și linii curbe sau frânte, ca un drum.', s: { obiecte: [...randCuv([['d', '👧 ➡️ 〰️ 🏡 👵']], 160, { m: 50 })] } },
  { c: 'B', q: { text: 'Biletul este…', rostit: 'Biletul este…', var: ['un mesaj scurt', 'o poveste lungă', 'o carte'], corect: 'un mesaj scurt', bine: 'Corect! Biletul e un mesaj scurt.', rau: 'Biletul este un mesaj scurt, pe o hârtie.' }, s: { obiecte: [{ k: 'b', e: '📝', x: 312, y: 160, m: 120 }] } },
  { cap: 3, c: 'B', q: { text: 'Citește biletul desenat: 👦 ➡️ ⚽ 🌳', rostit: 'Citește biletul desenat: un băiat, o săgeată, o minge și un copac.', var: ['Sunt în parc, la fotbal.', 'Dorm acasă.', 'Sunt la școală.'], corect: 'Sunt în parc, la fotbal.', bine: 'Bravo! Băiatul a plecat la fotbal, în parc.', rau: 'Mingea și copacul arată parcul: Sunt în parc, la fotbal.' }, s: { obiecte: randCuv([['d', '👦 ➡️ ⚽ 🌳']], 160, { m: 54 }) } },
  { c: 'B', q: { text: 'Citește biletul desenat: 🙏 🥛 🍞', rostit: 'Citește biletul desenat: două mâini care se roagă, lapte și pâine.', var: ['Te rog, cumpără lapte și pâine.', 'Am mâncat tot.', 'Nu-mi place laptele.'], corect: 'Te rog, cumpără lapte și pâine.', bine: 'Corect! Mâinile împreunate înseamnă te rog.', rau: 'Mâinile împreunate înseamnă te rog: cumpără lapte și pâine.' }, s: { obiecte: randCuv([['d', '🙏 🥛 🍞']], 160, { m: 54 }) } },
  { c: 'B', q: { text: 'Ce scriem la sfârșitul biletului?', rostit: 'Ce scriem la sfârșitul biletului?', var: ['numele nostru', 'o poveste', 'nimic'], corect: 'numele nostru', bine: 'Perfect! Așa se știe de la cine este biletul.', rau: 'La sfârșit scriem numele nostru, ca să se știe de la cine e biletul.' }, s: { obiecte: bilet(['Tata,', 'te iubesc ❤️', '…?'], 2) } },
  { c: 'B', poza: 'arata', t: 'Acum lasă și tu un bilet cuiva din familie, cu desene și semne. Apoi „citește-l” cu voce tare împreună cu el!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: biletul e un mesaj scurt pentru cineva care nu e lângă noi. Spunem cui îi scriem, mesajul și de la cine este.', s: { obiecte: [], card: { titlu: '⭐ Biletul', randuri: ['1. Cui îi scriem: Mama,', '2. Mesajul scurt (cu desene)', '3. De la cine: numele meu'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Biletul spune pe scurt cui, ce și de la cine.' });
  return [
    e('Cui lăsăm un bilet?', 'Cui lăsăm un bilet?', 'cuiva care nu e lângă noi', ['cuiva care stă lângă noi', 'nimănui']),
    e('Cum este mesajul din bilet?', 'Cum este mesajul dintr-un bilet?', 'scurt și clar', ['foarte lung', 'fără înțeles']),
    e('Citește: 👧 ➡️ 🏫', 'Citește biletul: o fetiță, o săgeată și o școală.', 'Sunt la școală.', ['Sunt la piscină.', 'Mă culc.']),
    e('Ce scriem la începutul biletului?', 'Ce scriem la începutul biletului?', 'cui îi scriem', ['numele nostru', 'o urare']),
    e('Citește: 🙏 🐶 🚶', 'Citește biletul: te rog, un cățel și un omuleț care merge.', 'Te rog, plimbă cățelul.', ['Cățelul doarme.', 'Nu am cățel.']),
    e('Ce ne arată numele de la sfârșit?', 'Ce ne arată numele de la sfârșitul biletului?', 'de la cine e biletul', ['cui îi scriem', 'unde suntem']),
  ];
}
