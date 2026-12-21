// Educație civică, clasa a IV-a: Însemnele Uniunii Europene – drapelul european (douăsprezece stele aurii în cerc, pe fond
// albastru; cercul înseamnă unitate, iar numărul stelelor nu arată numărul țărilor), imnul european („Oda bucuriei”, din
// Simfonia a IX-a de Ludwig van Beethoven, fără cuvinte), Ziua Europei (9 mai) și deviza „Unită în diversitate”.
// Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-insemnele-ue', titlu: 'Însemnele Uniunii Europene: drapelul, imnul european, Ziua Europei', icon: '⭐', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-insemnele-ue'] };
export const CAPITOLE = ['Pornim', 'Drapelul european', 'Imnul european', 'Ziua Europei și deviza', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const stea = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.38 : r; return `${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`; }).join(' ');
const UE = svg(`<rect width="150" height="100" fill="#003399"/>${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<polygon points="${stea(75 + 33 * Math.sin(a), 50 - 33 * Math.cos(a), 6.5)}" fill="#ffcc00"/>`; }).join('')}`, 150, 100);
const steag = (k, x, y, m = 150, l) => ({ k, img: UE, x, y, m, h: Math.round((m * 2) / 3), ...(l ? { l } : {}) });

const TREI = [ob('i1', '🏳️', 'drapelul', 130, 140, 90), ob('i2', '🎼', 'imnul', 312, 140, 90), ob('i3', '📅', 'Ziua Europei', 494, 140, 90),
  et('i4', 'Însemnele Uniunii Europene', 312, 280, '#bfdbfe', 22)];
const DRAPEL = [steag('ue', 190, 150, 240), et('d1', '12 stele aurii', 470, 80, '#fde68a', 21), et('d2', 'așezate în cerc', 470, 145, '#fde68a', 21), et('d3', 'pe fond albastru', 470, 210, '#bfdbfe', 21)];
const SENS = [steag('ue', 190, 150, 200), et('s1', 'cercul: unitate, prietenie', 460, 100, '#bbf7d0', 19), et('s2', '12: număr care arată', 460, 170, '#fde68a', 19), et('s3', 'plinătatea, nu țările!', 460, 220, '#fde68a', 19)];
const IMN = [ob('im', '🎼', '', 312, 70, 80), et('im1', '„Oda bucuriei”', 312, 160, '#fde68a', 28), et('im2', 'muzica: Ludwig van Beethoven', 312, 230, '#ffffff', 20), et('im3', 'fără cuvinte', 312, 290, '#bbf7d0', 20)];
const ZIUA = [ob('z1', '📅', '9 mai: Ziua Europei', 170, 140, 100), ob('z2', '🤝', 'Unită în diversitate', 454, 140, 100)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Ai învățat însemnele României. Azi aflăm că și Uniunea Europeană are însemnele ei: drapelul, imnul și Ziua Europei.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Drapelul cu stele l-am văzut la primărie. Dar n-am știut că Uniunea are și un imn!' },

  // Drapelul european
  { cap: 1, c: 'B', poza: 'arata', t: 'Să începem cu drapelul. Are douăsprezece stele aurii, așezate în cerc, pe un fond albastru.', s: { obiecte: DRAPEL } },
  { c: 'B', poza: 'arata', t: 'Cercul de stele înseamnă unitate și prietenie între popoarele Europei. Iar numărul douăsprezece arată plinătatea, ceva întreg. Atenție: nu arată numărul țărilor! Oricâte țări ar fi în Uniune, stelele rămân douăsprezece.', s: { obiecte: SENS } },
  { c: 'B', poza: 'arata', t: 'Drapelul european îl vezi pe clădirile publice din România, alături de drapelul țării noastre. Nu în locul lui, ci lângă el.' },
  { c: 'B', q: { text: 'Câte stele are drapelul Uniunii Europene?', var: [12, 27, 10], corect: 12, bine: 'Corect! Douăsprezece stele aurii, în cerc.', rau: 'Douăzeci și șapte sunt țările de acum, dar stelele nu arată țările. Drapelul are douăsprezece stele.' }, s: { obiecte: [steag('ue', 312, 150, 240)] } },
  { c: 'B', q: { text: 'Ce înseamnă cercul de stele?', var: ['unitate și prietenie', 'numărul țărilor', 'o hartă a Europei'], corect: 'unitate și prietenie', bine: 'Bravo! Cercul arată popoare care stau împreună, ca într-o horă.', rau: 'Stelele nu sunt o hartă și nu numără țările. Cercul înseamnă unitate și prietenie.' }, s: { obiecte: SENS } },

  // Imnul european
  { cap: 2, c: 'B', poza: 'arata', t: 'Imnul european este Oda bucuriei. Muzica e compusă de Ludwig van Beethoven, un mare compozitor, și face parte din Simfonia a noua.', s: { obiecte: IMN } },
  { c: 'C', poza: 'gandeste', t: 'Și în ce limbă se cântă, dacă în Uniune sunt atâtea limbi?' },
  { c: 'B', poza: 'arata', t: 'Bună întrebare! Imnul european nu are cuvinte. Este doar muzică, pe care o înțelege oricine, oricare i-ar fi limba. Îl ascultăm cu respect, ca și imnul nostru.', s: { obiecte: cu(IMN, 'im3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește imnul european?', var: ['Oda bucuriei', 'Deșteaptă-te, române!', 'Hora Unirii'], corect: 'Oda bucuriei', bine: 'Corect! Oda bucuriei, de Ludwig van Beethoven.', rau: 'Deșteaptă-te, române! este imnul României. Imnul european este Oda bucuriei.' }, s: { obiecte: IMN } },

  // Ziua Europei și deviza
  { cap: 3, c: 'B', poza: 'arata', t: 'Ziua Europei se sărbătorește pe nouă mai. În această zi, în anul o mie nouă sute cincizeci, s-a propus ca țările Europei să lucreze împreună, pentru pace. Așa a început drumul Uniunii.', s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Ce sărbătorim pe 9 mai?', rostit: 'Ce sărbătorim pe nouă mai?', var: ['Ziua Europei', 'Ziua Națională a României', 'Ziua Copilului'], corect: 'Ziua Europei', bine: 'Bravo! Pe nouă mai este Ziua Europei.', rau: 'Ziua Națională a României este pe întâi decembrie, iar Ziua Copilului, pe întâi iunie. Pe nouă mai este Ziua Europei.' }, s: { obiecte: ZIUA } },
  { c: 'B', poza: 'arata', t: 'Uniunea are și o deviză, adică o propoziție scurtă care spune ce crede: Unită în diversitate. Înseamnă că popoarele sunt diferite, cu limbi și tradiții diferite, dar lucrează împreună.', s: { obiecte: cu(ZIUA, 'z2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă Unită în diversitate?', var: ['împreună, deși suntem diferiți', 'toți trebuie să fim la fel', 'fiecare singur'], corect: 'împreună, deși suntem diferiți', bine: 'Corect! Ca o clasă în care fiecare e altfel, dar lucrăm împreună.', rau: 'Nimeni nu trebuie să fie la fel ca ceilalți. Deviza înseamnă: împreună, deși suntem diferiți.' } },
  { c: 'C', poza: 'bucuros', t: 'De nouă mai, la școală, facem desene cu drapelul european și aflăm despre alte țări!' },
  { c: 'B', poza: 'bucuros', t: 'Ce frumos! Așa sărbătorești Ziua Europei: afli cum trăiesc copiii din alte țări și descoperi cât de multe avem în comun.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte însemnele Uniunii Europene.', s: { obiecte: [], card: { titlu: '⭐ Însemnele Uniunii Europene', randuri: ['Drapelul: douăsprezece stele aurii în cerc, pe fond albastru.', 'Stelele nu arată numărul țărilor. Cercul înseamnă unitate.', 'Imnul: Oda bucuriei, de Ludwig van Beethoven, fără cuvinte.', 'Ziua Europei: 9 mai.', 'Deviza: Unită în diversitate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Drapelul european: douăsprezece stele aurii în cerc, pe albastru. Imnul: Oda bucuriei. Ziua Europei: nouă mai.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce culoare are fondul drapelului european?', null, 'albastru', ['roșu', 'verde']),
    e('Cum sunt așezate stelele pe drapelul european?', null, 'în cerc', ['în rând', 'în pătrat']),
    e('Cine a compus muzica imnului european?', null, 'Ludwig van Beethoven', ['Anton Pann', 'Andrei Mureșanu'], 'Oda bucuriei este de Ludwig van Beethoven.'),
    e('Ce sărbătorim pe 9 mai?', 'Ce sărbătorim pe nouă mai?', 'Ziua Europei', ['Ziua Copilului', 'Ziua Națională'], 'Pe nouă mai este Ziua Europei.'),
    e('Dacă intră o țară nouă în Uniune, câte stele va avea drapelul?', null, 'tot douăsprezece', ['una în plus', 'cu una mai puțin'], 'Stelele rămân douăsprezece, oricâte țări ar fi.'),
    e('Care este deviza Uniunii Europene?', null, 'Unită în diversitate', ['Toți la fel', 'Fiecare pentru el'], 'Unită în diversitate: împreună, deși suntem diferiți.'),
  ];
}
